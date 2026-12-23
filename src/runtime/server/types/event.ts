import type { RequestEvent } from 'nuxt/server'
import type { H3Event } from 'h3'

export type WebhookEvent = RequestEvent | H3Event
