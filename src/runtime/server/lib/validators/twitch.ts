import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifySignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const TWITCH_MESSAGE_ID = 'Twitch-Eventsub-Message-Id'.toLowerCase()
const TWITCH_MESSAGE_TIMESTAMP = 'Twitch-Eventsub-Message-Timestamp'.toLowerCase()
const TWITCH_MESSAGE_SIGNATURE = 'Twitch-Eventsub-Message-Signature'.toLowerCase()
const HMAC_PREFIX = 'sha256='

/**
 * Validates Twitch webhooks on the Edge
 * @see {@link https://dev.twitch.tv/docs/eventsub/handling-webhook-events/#verifying-the-event-message}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidTwitchWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('twitch')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const message_id = headers[TWITCH_MESSAGE_ID]
  const message_timestamp = headers[TWITCH_MESSAGE_TIMESTAMP]
  const message_signature = headers[TWITCH_MESSAGE_SIGNATURE]

  if (!message_id || !message_timestamp || !message_signature) return false

  const message = message_id + message_timestamp + body

  if (!message_signature.startsWith(HMAC_PREFIX)) return false

  const signature = message_signature.slice(HMAC_PREFIX.length)
  return verifySignature(config.secretKey, HMAC_SHA256, message, signature)
}
