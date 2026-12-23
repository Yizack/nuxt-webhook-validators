import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { ensureConfiguration, readRawBodyClone, validateSha256, verifyJwt } from '../utils'
import type { WebhookEvent } from '../../types/event'

const NETLIFY_SIGNATURE = 'X-Webhook-Signature'.toLowerCase()
const ISSUER = 'netlify'
const ALGORITHM = 'HS256'

/**
 * Validates Netlify webhooks on the Edge
 * @see {@link https://docs.netlify.com/deploy/deploy-notifications/#payload-signature}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidNetlifyWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('netlify')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const header = headers[NETLIFY_SIGNATURE]

  if (!body || !header) return false

  const decoded = await verifyJwt(header, config.secretKey, { issuer: ISSUER, algorithms: [ALGORITHM] })
  if (!decoded) return false

  return validateSha256(decoded.sha256, body)
}
