import type { RequestEvent } from 'nuxt/server'
import { readRawBody, type H3Event } from 'h3'

export const readRawBodyClone = async (event: RequestEvent): Promise<string | undefined> => {
  const hasClone = 'clone' in (event.req ?? {}) // prepare h3 v2 support
  const body = hasClone ? await (event.req as unknown as Request).clone().text() : await readRawBody(event as unknown as H3Event)
  if (!hasClone) {
    (event as { _requestBody?: string })._requestBody = body
  }
  return body
}

export const readBodyClone = async <T = unknown>(event: RequestEvent): Promise<T | undefined> => {
  const rawBody = await readRawBodyClone(event)
  return rawBody ? JSON.parse(rawBody) as T : undefined
}
