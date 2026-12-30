import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifySignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const META_SIGNATURE = 'X-Hub-Signature-256'.toLowerCase()

/**
 * Validates Meta webhooks on the Edge
 * @see {@link https://developers.facebook.com/docs/messenger-platform/webhooks#validate-payloads}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidMetaWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('meta')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const signatureHeader = headers[META_SIGNATURE]

  if (!signatureHeader) return false
  const [prefix, webhookSignature] = signatureHeader.split('=')

  if (!body || prefix !== 'sha256' || !webhookSignature) return false

  return verifySignature(config.appSecret, HMAC_SHA256, body, webhookSignature)
}
