import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import type { H3Event } from 'h3'
import { computeSignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'

const SHOPIFY_SIGNATURE = 'X-Shopify-Hmac-Sha256'.toLowerCase()

/**
 * Validates Shopify webhooks on the Edge
 * @see {@link https://shopify.dev/docs/apps/build/webhooks}
 * @param event RequestEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidShopifyWebhook = async (event: RequestEvent | H3Event): Promise<boolean> => {
  const config = ensureConfiguration('shopify')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event as RequestEvent)

  const webhookSignature = headers[SHOPIFY_SIGNATURE]

  if (!body || !webhookSignature) return false

  const computedBase64 = await computeSignature(config.secretKey, HMAC_SHA256, body, { encoding: 'base64' })
  return computedBase64 === webhookSignature
}
