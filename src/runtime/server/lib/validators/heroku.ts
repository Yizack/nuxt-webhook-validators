import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifySignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const HEROKU_HMAC = 'Heroku-Webhook-Hmac-SHA256'.toLowerCase()

/**
 * Validates Heroku webhooks on the Edge
 * @see {@link https://devcenter.heroku.com/articles/app-webhooks#securing-webhook-requests}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidHerokuWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('heroku')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const header = headers[HEROKU_HMAC]

  if (!body || !header) return false

  const webhookSignature = header

  return verifySignature(config.secretKey, HMAC_SHA256, body, webhookSignature, { encoding: 'base64' })
}
