import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { verifySignature, HMAC_SHA256, ensureConfiguration, readRawBodyClone, verifyBasicAuth } from '../utils'
import type { WebhookEvent } from '../../types/event'

const DOCUSIGN_SIGNATURE_PREFIX = 'X-Docusign-Signature-'.toLowerCase()
const DOCUSIGN_AUTHORIZATION = 'authorization'

/**
 * Validates Docusign webhooks on the Edge
 * @see {@link https://developers.docusign.com/platform/webhooks/connect/validate}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidDocusignWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('docusign', {
    matrix: [
      ['secretKey'],
      ['username', 'password'],
    ],
  })

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const webhookSignatures = Object.entries(headers)
    .filter(([key]) => {
      const k = key.toLowerCase()
      return k.startsWith(DOCUSIGN_SIGNATURE_PREFIX) && /^\d+$/.test(k.slice(DOCUSIGN_SIGNATURE_PREFIX.length))
    })
    .map(([, value]) => value)

  const basicAuth = headers[DOCUSIGN_AUTHORIZATION]

  if (!(basicAuth && config.username && config.password) && !config.secretKey) return false

  if (basicAuth && config.username && config.password
    && !verifyBasicAuth(basicAuth, config.username, config.password)
  ) return false

  if (config.secretKey) {
    if (!body || !webhookSignatures?.length) return false

    let hasValidSignature = false
    for (const signature of webhookSignatures) {
      hasValidSignature = await verifySignature(config.secretKey, HMAC_SHA256, body, signature, { encoding: 'base64' })
      if (hasValidSignature) break
    }
    if (!hasValidSignature) return false
  }

  return true
}
