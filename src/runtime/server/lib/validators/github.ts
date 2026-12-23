import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { computeSignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const GITHUB_SIGNATURE = 'X-Hub-Signature-256'.toLowerCase()

/**
 * Validates GitHub webhooks on the Edge
 * @see {@link https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries#javascript-example}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidGitHubWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('github')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const header = headers[GITHUB_SIGNATURE]

  if (!body || !header) return false

  const parts = header.split('=')
  const webhookSignature = parts[1]

  const computedHash = await computeSignature(config.secretKey, HMAC_SHA256, body)
  return computedHash === webhookSignature
}

/**
 * Alias for backwards compatibility
 * @deprecated Use `isValidGitHubWebhook` instead
 */
export const isValidGithubWebhook = isValidGitHubWebhook
