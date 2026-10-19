import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import type { H3Event } from 'h3'
import { computeSignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'

const DROPBOX_SIGNATURE = 'X-Dropbox-Signature'.toLowerCase()

/**
 * Validates Dropbox webhooks on the Edge
 * @see {@link https://www.dropbox.com/developers/reference/webhooks}
 * @param event RequestEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidDropboxWebhook = async (event: RequestEvent | H3Event): Promise<boolean> => {
  const config = ensureConfiguration('dropbox')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event as RequestEvent)

  const webhookSignature = headers[DROPBOX_SIGNATURE]

  if (!body || !webhookSignature) return false

  const computedHash = await computeSignature(config.appSecret, HMAC_SHA256, body)
  return computedHash === webhookSignature
}
