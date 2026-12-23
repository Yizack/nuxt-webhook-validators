import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifyPublicSignature, ED25519, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const DISCORD_SIGNATURE = 'x-signature-ed25519'
const DISCORD_SIGNATURE_TIMESTAMP = 'x-signature-timestamp'

/**
 * Validates Discord webhooks on the Edge
 * @see {@link https://discord.com/developers/docs/interactions/overview#setting-up-an-endpoint-validating-security-request-headers}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidDiscordWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('discord')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const webhookSignature = headers[DISCORD_SIGNATURE]
  const webhookTimestamp = headers[DISCORD_SIGNATURE_TIMESTAMP]

  if (!body || !webhookSignature || !webhookTimestamp) return false

  const payloadWithTime = webhookTimestamp + body

  const isValid = await verifyPublicSignature(config.publicKey, ED25519, payloadWithTime, webhookSignature)
  return isValid
}
