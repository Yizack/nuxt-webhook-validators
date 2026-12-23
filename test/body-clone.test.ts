import { expect, it } from 'vitest'
import type { RequestEvent } from 'nuxt/server'
import { readRawBodyClone } from '../src/runtime/server/lib/utils/body-clone'

it('reads a cloned request body without consuming the original', async () => {
  const req = new Request('http://localhost', {
    method: 'POST',
    body: 'payload',
  })
  const event = {
    req,
    url: new URL(req.url),
    res: { headers: new Headers() },
    context: {},
  } satisfies RequestEvent

  await expect(readRawBodyClone(event)).resolves.toBe('payload')
  await expect(req.text()).resolves.toBe('payload')
})
