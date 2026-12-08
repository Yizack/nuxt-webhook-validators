import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import type { H3Event } from 'h3'
import { computeSignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone, safeEqual } from '../utils'

const POLAR_SIGNATURE_ID = 'webhook-id'
const POLAR_SIGNATURE = 'webhook-signature'
const POLAR_SIGNATURE_TIMESTAMP = 'webhook-timestamp'
const DEFAULT_TOLERANCE = 300 // 5 minutes

/**
 * Validates Polar.sh webhooks on the Edge
 * @see {@link https://docs.polar.sh/api/webhooks#verify-signature}
 * @param event RequestEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidPolarWebhook = async (event: RequestEvent | H3Event): Promise<boolean> => {
  const config = ensureConfiguration('polar')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event as RequestEvent)

  const webhookId = headers[POLAR_SIGNATURE_ID]
  const webhookSignature = headers[POLAR_SIGNATURE]
  const webhookTimestamp = headers[POLAR_SIGNATURE_TIMESTAMP]

  if (!body || !webhookId || !webhookSignature || !webhookTimestamp) return false

  // Validate the timestamp to ensure the request isn't too old
  const now = Math.floor(Date.now() / 1000)
  if (now - Number(webhookTimestamp) > DEFAULT_TOLERANCE) return false

  const payload = `${webhookId}.${webhookTimestamp}.${body}`

  const computedSignature = await computeSignature(config.secretKey, HMAC_SHA256, payload, { encoding: 'base64' })
  // Standard Webhooks sends a space-separated list so a secret can be rotated
  // without dropping in-flight events. Any one match is enough.
  return webhookSignature.split(' ').some((entry) => {
    const signature = entry.split(',')[1]
    return Boolean(signature) && safeEqual(computedSignature, signature)
  })
}
