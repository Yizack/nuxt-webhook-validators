import type { RequestEvent } from 'nuxt/server'
import { readRawBody, type H3Event } from 'h3'

export const readRawBodyClone = async (event: RequestEvent | H3Event): Promise<string | undefined> => {
  const body = await readRawBody(event as H3Event);
  (event as { _requestBody?: string })._requestBody = body
  return body
}

export const readBodyClone = async <T = unknown>(event: RequestEvent | H3Event): Promise<T | undefined> => {
  const rawBody = await readRawBodyClone(event)
  return rawBody ? JSON.parse(rawBody) as T : undefined
}
