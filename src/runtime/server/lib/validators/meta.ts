import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import type { H3Event } from 'h3'
import { computeSignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'

const META_SIGNATURE = 'X-Hub-Signature-256'.toLowerCase()

/**
 * Validates Meta webhooks on the Edge
 * @see {@link https://developers.facebook.com/docs/messenger-platform/webhooks#validate-payloads}
 * @param event RequestEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidMetaWebhook = async (event: RequestEvent | H3Event): Promise<boolean> => {
  const config = ensureConfiguration('meta')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event as RequestEvent)

  const signatureHeader = headers[META_SIGNATURE]

  if (!signatureHeader) return false
  const [prefix, webhookSignature] = signatureHeader.split('=')

  if (!body || prefix !== 'sha256' || !webhookSignature) return false

  const computedHash = await computeSignature(config.appSecret, HMAC_SHA256, body)
  return computedHash === webhookSignature
}
