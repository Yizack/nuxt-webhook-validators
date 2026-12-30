import { createHmac } from 'node:crypto'
import { describe, expect, it, vi } from 'vitest'
import type { RequestEvent } from 'nuxt/server'

const headers: Record<string, string> = {}

vi.mock('#nuxt-webhook-validators/body-clone', () => import('../src/runtime/server/lib/utils/body-clone'))

vi.mock('nuxt/server', () => ({
  getRequestHeaders: () => headers,
  useRuntimeConfig: () => ({
    webhook: {
      stripe: { secretKey: 'testStripeSecretKey' },
      polar: { secretKey: 'testPolarSecretKey' },
    },
  }),
  createError: (error: { message: string }) => new Error(error.message),
}))

const { isValidStripeWebhook } = await import('../src/runtime/server/lib/validators/stripe')
const { isValidPolarWebhook } = await import('../src/runtime/server/lib/validators/polar')

const body = 'testBody'

const stripeMac = (secret: string, timestamp: number) => createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex')

const polarMac = (secret: string, id: string, timestamp: number) => createHmac('sha256', secret).update(`${id}.${timestamp}.${body}`).digest('base64')

const eventFor = (payload: string): RequestEvent => {
  const req = new Request('http://localhost/hook', { method: 'POST', body: payload })
  return { req, url: new URL(req.url), res: { headers: new Headers() }, context: {} }
}

describe('signature rotation', () => {
  it('accepts one Stripe signature', async () => {
    const timestamp = Math.floor(Date.now() / 1000)
    const good = stripeMac('testStripeSecretKey', timestamp)
    headers['stripe-signature'] = `t=${timestamp},v1=${good}`
    await expect(isValidStripeWebhook(eventFor(body))).resolves.toBe(true)
  })

  it('accepts a Stripe signature when a second v1 does not match', async () => {
    const timestamp = Math.floor(Date.now() / 1000)
    const good = stripeMac('testStripeSecretKey', timestamp)
    headers['stripe-signature'] = `t=${timestamp},v1=${good},v1=${'ab'.repeat(32)}`
    await expect(isValidStripeWebhook(eventFor(body))).resolves.toBe(true)
  })

  it('accepts a Stripe signature when the first v1 does not match', async () => {
    const timestamp = Math.floor(Date.now() / 1000)
    const good = stripeMac('testStripeSecretKey', timestamp)
    headers['stripe-signature'] = `t=${timestamp},v1=${'ab'.repeat(32)},v1=${good}`
    await expect(isValidStripeWebhook(eventFor(body))).resolves.toBe(true)
  })

  it('still rejects a Stripe header when no v1 matches', async () => {
    const timestamp = Math.floor(Date.now() / 1000)
    headers['stripe-signature'] = `t=${timestamp},v1=${'aa'.repeat(32)},v1=${'bb'.repeat(32)}`
    await expect(isValidStripeWebhook(eventFor(body))).resolves.toBe(false)
  })

  it('accepts one Polar signature', async () => {
    const timestamp = Math.floor(Date.now() / 1000)
    const id = 'msg_test'
    const good = polarMac('testPolarSecretKey', id, timestamp)
    headers['webhook-id'] = id
    headers['webhook-timestamp'] = String(timestamp)
    headers['webhook-signature'] = `v1,${good}`
    await expect(isValidPolarWebhook(eventFor(body))).resolves.toBe(true)
  })

  it('accepts a Polar signature when a later one does not match', async () => {
    const timestamp = Math.floor(Date.now() / 1000)
    const id = 'msg_test'
    const good = polarMac('testPolarSecretKey', id, timestamp)
    headers['webhook-id'] = id
    headers['webhook-timestamp'] = String(timestamp)
    headers['webhook-signature'] = `v1,${good} v1,${'not-the-signature'}`
    await expect(isValidPolarWebhook(eventFor(body))).resolves.toBe(true)
  })

  it('accepts a Polar signature that is not the first one', async () => {
    const timestamp = Math.floor(Date.now() / 1000)
    const id = 'msg_test'
    const good = polarMac('testPolarSecretKey', id, timestamp)
    headers['webhook-id'] = id
    headers['webhook-timestamp'] = String(timestamp)
    headers['webhook-signature'] = `v1,not-the-signature v1,${good}`
    await expect(isValidPolarWebhook(eventFor(body))).resolves.toBe(true)
  })

  it('still rejects a Polar header when no signature matches', async () => {
    const timestamp = Math.floor(Date.now() / 1000)
    headers['webhook-id'] = 'msg_test'
    headers['webhook-timestamp'] = String(timestamp)
    headers['webhook-signature'] = 'v1,not-the-signature v1,also-wrong'
    await expect(isValidPolarWebhook(eventFor(body))).resolves.toBe(false)
  })
})
