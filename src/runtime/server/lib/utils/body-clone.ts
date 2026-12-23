import type { RequestEvent } from 'nuxt/server'
import type { H3Event } from 'h3'

export const readRawBodyClone = async (event: RequestEvent | H3Event): Promise<string | undefined> => {
  return (event as RequestEvent).req.clone().text()
}

export const readBodyClone = async <T = unknown>(event: RequestEvent | H3Event): Promise<T | undefined> => {
  const rawBody = await readRawBodyClone(event)
  return rawBody ? JSON.parse(rawBody) as T : undefined
}
