import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifySignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const BITBUCKET_SIGNATURE = 'X-Hub-Signature'.toLowerCase()
const HMAC_PREFIX = 'sha256='

/**
 * Validates Bitbucket webhooks on the Edge
 * @see {@link https://support.atlassian.com/bitbucket-cloud/docs/manage-webhooks/#Validating-webhook-deliveries}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidBitbucketWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('bitbucket')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const signature = headers[BITBUCKET_SIGNATURE]

  if (!signature || !body) return false

  if (!signature.startsWith(HMAC_PREFIX)) return false

  return verifySignature(config.secretKey, HMAC_SHA256, body, signature.slice(HMAC_PREFIX.length))
}
