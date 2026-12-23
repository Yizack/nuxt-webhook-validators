import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { $fetch } from 'ofetch'
import { ensureConfiguration, readBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const baseAPI = import.meta.dev ? 'https://api-m.sandbox.paypal.com/v1' : 'https://api-m.paypal.com/v1'

/**
 * Validates PayPal webhooks on the Edge
 * @see {@link https://developer.paypal.com/docs/api/webhooks/v1/#verify-webhook-signature_post}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidPaypalWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('paypal')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readBodyClone(event)

  if (!body || !headers) return false

  const basicAuth = btoa(`${config.clientId}:${config.secretKey}`)
  const endpoint = `${baseAPI}/notifications/verify-webhook-signature`

  const response = await $fetch<{ verification_status: string }>(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basicAuth}`,
    },
    body: {
      auth_algo: headers['paypal-auth-algo'],
      cert_url: headers['paypal-cert-url'],
      transmission_id: headers['paypal-transmission-id'],
      transmission_sig: headers['paypal-transmission-sig'],
      transmission_time: headers['paypal-transmission-time'],
      webhook_id: config.webhookId,
      webhook_event: body,
    },
  }).catch(() => null)

  if (!response) return false

  return response.verification_status === 'SUCCESS'
}
