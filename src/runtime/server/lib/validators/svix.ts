import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifySignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const SVIX_SIGNATURE_ID = 'svix-id'
const SVIX_SIGNATURE = 'svix-signature'
const SVIX_SIGNATURE_TIMESTAMP = 'svix-timestamp'

/**
 * Validates Svix webhooks on the Edge
 * @see {@link https://docs.svix.com/receiving/verifying-payloads/how-manual}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidSvixWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('svix')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const webhookId = headers[SVIX_SIGNATURE_ID]
  const webhookSignature = headers[SVIX_SIGNATURE]
  const webhookTimestamp = headers[SVIX_SIGNATURE_TIMESTAMP]

  if (!body || !webhookId || !webhookSignature || !webhookTimestamp) return false

  const payload = `${webhookId}.${webhookTimestamp}.${body}`
  const secretKey = config.secretKey.split('_')[1]

  if (!secretKey) return false
  const signatureEntries = webhookSignature.split(' ')

  for (const signatureEntry of signatureEntries) {
    const signature = signatureEntry.split(',')[1]
    if (!signature) continue
    const isValid = await verifySignature(secretKey, HMAC_SHA256, payload, signature, { encoding: 'base64', decodeKey: true })
    if (isValid) return true
  }

  return false
}
