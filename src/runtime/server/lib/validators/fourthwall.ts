import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { computeSignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const FOURTHWALL_SIGNATURE = 'X-Fourthwall-Hmac-SHA256'.toLowerCase()

/**
 * Validates Fourthwall webhooks on the Edge
 * @see {@link https://docs.fourthwall.com/webhooks/signature-verification/}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidFourthwallWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('fourthwall')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const webhookSignature = headers[FOURTHWALL_SIGNATURE]

  if (!body || !webhookSignature) return false

  const computedHash = await computeSignature(config.secretKey, HMAC_SHA256, body, { encoding: 'base64' })
  return computedHash === webhookSignature
}
