import { isValidSvixWebhook } from './svix'
import { configContext } from '../utils'
import type { WebhookEvent } from '../../types/event'

/**
 * Validates Resend webhooks on the Edge
 * @see {@link https://resend.com/docs/dashboard/webhooks/verify-webhooks-requests}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidResendWebhook = async (event: WebhookEvent): Promise<boolean> => {
  configContext.provider = 'resend'
  return isValidSvixWebhook(event)
}
