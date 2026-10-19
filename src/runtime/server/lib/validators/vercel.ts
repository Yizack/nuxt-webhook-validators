import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import type { H3Event } from 'h3'
import { computeSignature, HMAC_SHA1, ensureConfiguration, readRawBodyClone } from '../utils'

const VERCEL_SIGNATURE = 'X-Vercel-Signature'.toLowerCase()

/**
 * Validates Vercel webhooks on the Edge
 * @see {@link https://vercel.com/docs/webhooks/webhooks-api#securing-webhooks}
 * @param event RequestEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidVercelWebhook = async (event: RequestEvent | H3Event): Promise<boolean> => {
  const config = ensureConfiguration('vercel')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event as RequestEvent)

  const header = headers[VERCEL_SIGNATURE]

  if (!body || !header) return false

  const bodySignature = await computeSignature(config.secretKey, HMAC_SHA1, body)
  return bodySignature === header
}
