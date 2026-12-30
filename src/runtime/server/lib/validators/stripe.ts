import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifySignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const DEFAULT_TOLERANCE = 300
const STRIPE_SIGNATURE = 'Stripe-Signature'.toLowerCase()

const extractHeaders = (header: string) => {
  const parts = header.split(',')
  let t = ''
  const v1: string[] = []
  for (const part of parts) {
    const [key, value] = part.split('=')
    if (value) {
      if (key === 't') t = value
      else if (key === 'v1') v1.push(value)
    }
  }
  if (!(t && v1.length)) return null
  return { t: Number.parseInt(t), v1 }
}

/**
 * Validates Stripe webhooks on the Edge
 * @see {@link https://docs.stripe.com/webhooks?verify=verify-manually}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidStripeWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('stripe')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const stripeSignature = headers[STRIPE_SIGNATURE]

  if (!body || !stripeSignature) return false

  const signatureHeaders = extractHeaders(stripeSignature)
  if (!signatureHeaders) return false
  const { t: webhookTimestamp, v1: webhookSignatures } = signatureHeaders

  if ((new Date().getTime() / 1000) - webhookTimestamp > DEFAULT_TOLERANCE) return false

  const payloadWithTime = `${webhookTimestamp}.${body}`

  for (const signature of webhookSignatures) {
    if (await verifySignature(config.secretKey, HMAC_SHA256, payloadWithTime, signature)) return true
  }

  return false
}
