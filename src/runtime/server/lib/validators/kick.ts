import { type RequestEvent, getRequestHeaders, useRuntimeConfig } from 'nuxt/server'
import type { H3Event } from 'h3'
import { verifyPublicSignature, RSASSA_PKCS1_v1_5_SHA256, stripPemHeaders, readRawBodyClone } from '../utils'

const KICK_MESSAGE_ID = 'Kick-Event-Message-Id'.toLowerCase()
const KICK_MESSAGE_TIMESTAMP = 'Kick-Event-Message-Timestamp'.toLowerCase()
const KICK_MESSAGE_SIGNATURE = 'Kick-Event-Signature'.toLowerCase()

/**
 * Validates Kick webhooks on the Edge
 * @see {@link https://docs.kick.com/events/webhook-security#webhook-sender-validation}
 * @param event RequestEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidKickWebhook = async (event: RequestEvent | H3Event): Promise<boolean> => {
  // const config = ensureConfiguration('kick') // No need to ensure kick configuration
  const config = useRuntimeConfig().webhook.kick

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event as RequestEvent)

  const messageId = headers[KICK_MESSAGE_ID]
  const messageTimestamp = headers[KICK_MESSAGE_TIMESTAMP]
  const messageSignature = headers[KICK_MESSAGE_SIGNATURE]

  if (!body || !messageId || !messageTimestamp || !messageSignature) return false

  const payload = `${messageId}.${messageTimestamp}.${body}`

  let publicKey = config.publicKey || undefined
  if (!publicKey) {
    const publicKeyResponse = await $fetch<{ data: { public_key: string } }>('/public/v1/public-key', {
      baseURL: 'https://api.kick.com',
    }).catch(() => null)
    publicKey = publicKeyResponse?.data?.public_key
  }
  if (!publicKey) return false
  publicKey = stripPemHeaders(publicKey)

  const isValid = await verifyPublicSignature(publicKey, RSASSA_PKCS1_v1_5_SHA256, payload, messageSignature, {
    encoding: 'base64',
    format: 'spki',
  })
  return isValid
}
