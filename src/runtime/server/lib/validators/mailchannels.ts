import { type RequestEvent, getRequestHeaders, useRuntimeConfig } from 'nuxt/server'
import { $fetch } from 'ofetch'
import { verifyPublicSignature, ED25519, validateSha256, stripPemHeaders, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const MAILCHANNELS_CONTENT_DIGEST = 'content-digest'
const MAILCHANNELS_SIGNATURE = 'signature'
const MAILCHANNELS_SIGNATURE_INPUT = 'signature-input'
const DEFAULT_TOLERANCE = 300 // 5 minutes

const validateContentDigest = async (header: string, body: string) => {
  const match = header.match(/^(.*?)=:(.*?):$/)
  if (!match) return false

  const [, algorithm, hash] = match
  if (!algorithm || !hash) return false

  const normalizedAlgorithm = algorithm.replace('-', '').toLowerCase()

  if (!['sha256'].includes(normalizedAlgorithm)) return false
  return validateSha256(hash, body, { encoding: 'base64' })
}

const extractSignature = (signatureHeader: string, name: string): string | null => {
  const signatureMatch = signatureHeader.match(
    new RegExp(`(?:^|,\\s*)${name}=:([^:]+):(?=\\s*(?:,|$))`),
  )
  return signatureMatch && signatureMatch[1] ? signatureMatch[1] : null
}

const extractInputValues = (header: string) => {
  const regex = /^(\w+)=\(([^)]+)\);created=(\d+);alg="([^"]+)";keyid="([^"]+)"$/
  const match = header.match(regex)

  if (!match || match[2] !== '"content-digest"') return null

  return {
    name: match[1]!,
    parameters: header.slice(header.indexOf('=') + 1),
    timestamp: Number.parseInt(match[3] || '', 10),
    algorithm: match[4],
    keyId: match[5],
  }
}

/**
 * Validates MailChannels webhooks on the Edge
 * @see {@link https://docs.mailchannels.com/email-api/webhooks#verifying-message-signatures}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidMailChannelsWebhook = async (event: WebhookEvent): Promise<boolean> => {
  // const config = ensureConfiguration('mailchannels') // No need to ensure mailchannels configuration
  const config = useRuntimeConfig().webhook.mailchannels

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const contentDigest = headers[MAILCHANNELS_CONTENT_DIGEST]
  const messageSignature = headers[MAILCHANNELS_SIGNATURE]
  const signatureInput = headers[MAILCHANNELS_SIGNATURE_INPUT]

  if (!body || !contentDigest || !messageSignature || !signatureInput) return false

  if (!(await validateContentDigest(contentDigest, body))) return false

  const values = extractInputValues(signatureInput)
  if (!values) return false

  const signature = extractSignature(messageSignature, values.name)
  if (!signature) return false

  // Validate the timestamp to ensure the request isn't too old
  const now = Math.floor(Date.now() / 1000)
  if (now - values.timestamp > DEFAULT_TOLERANCE) return false

  const signingString = `"content-digest": ${contentDigest}
"@signature-params": ${values.parameters}`

  let publicKey = config.publicKey
  if (!publicKey) {
    const publicKeyResponse = await $fetch<{ id: string, key: string }>('/tx/v1/webhook/public-key', {
      baseURL: 'https://api.mailchannels.net',
      query: { id: values.keyId },
    }).catch(() => null)
    if (!publicKeyResponse) return false
    publicKey = publicKeyResponse.key
  }
  publicKey = stripPemHeaders(publicKey)

  const isValid = await verifyPublicSignature(publicKey, ED25519, signingString, signature, {
    encoding: 'base64',
    format: 'spki',
  })

  return isValid
}
