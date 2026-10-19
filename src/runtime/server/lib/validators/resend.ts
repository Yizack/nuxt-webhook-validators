import type { RequestEvent } from 'nuxt/server'
import type { H3Event } from 'h3'
import { configContext } from '../utils'
import { isValidSvixWebhook } from './svix'

/**
 * Validates Resend webhooks on the Edge
 * @see {@link https://resend.com/docs/dashboard/webhooks/verify-webhooks-requests}
 * @param event RequestEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidResendWebhook = async (event: RequestEvent | H3Event): Promise<boolean> => {
  configContext.provider = 'resend'
  return isValidSvixWebhook(event)
}
