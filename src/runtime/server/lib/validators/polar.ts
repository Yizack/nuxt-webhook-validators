import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifySignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const POLAR_SIGNATURE_ID = 'webhook-id'
const POLAR_SIGNATURE = 'webhook-signature'
const POLAR_SIGNATURE_TIMESTAMP = 'webhook-timestamp'
const DEFAULT_TOLERANCE = 300 // 5 minutes

/**
 * Validates Polar.sh webhooks on the Edge
 * @see {@link https://docs.polar.sh/api/webhooks#verify-signature}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidPolarWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('polar')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const webhookId = headers[POLAR_SIGNATURE_ID]
  const webhookSignature = headers[POLAR_SIGNATURE]
  const webhookTimestamp = headers[POLAR_SIGNATURE_TIMESTAMP]

  if (!body || !webhookId || !webhookSignature || !webhookTimestamp) return false

  // Validate the timestamp to ensure the request isn't too old
  const now = Math.floor(Date.now() / 1000)
  if (now - Number(webhookTimestamp) > DEFAULT_TOLERANCE) return false

  const payload = `${webhookId}.${webhookTimestamp}.${body}`

  for (const signatureEntry of webhookSignature.trim().split(/\s+/)) {
    const signature = signatureEntry.split(',')[1]
    if (!signature) continue

    if (await verifySignature(config.secretKey, HMAC_SHA256, payload, signature, { encoding: 'base64' })) return true
  }

  return false
}
