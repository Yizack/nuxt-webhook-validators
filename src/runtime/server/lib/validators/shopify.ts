import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifySignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const SHOPIFY_SIGNATURE = 'X-Shopify-Hmac-Sha256'.toLowerCase()

/**
 * Validates Shopify webhooks on the Edge
 * @see {@link https://shopify.dev/docs/apps/build/webhooks}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidShopifyWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('shopify')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const webhookSignature = headers[SHOPIFY_SIGNATURE]

  if (!body || !webhookSignature) return false

  return verifySignature(config.secretKey, HMAC_SHA256, body, webhookSignature, { encoding: 'base64' })
}
