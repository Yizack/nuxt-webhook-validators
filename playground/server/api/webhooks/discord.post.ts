import { defineEventHandler, createError, readBody } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const isValidWebhook = await isValidDiscordWebhook(event)
  if (!isValidWebhook) throw createError({ status: 401, message: 'Unauthorized: webhook is not valid' })

  const body = await readBody(event) as { type: number }

  /**
   * The PING message is used during the initial webhook handshake, and is
   required to configure the webhook in the developer portal.
   @see https://discord.com/developers/docs/interactions/overview#setting-up-an-endpoint-acknowledging-ping-requests
   @see https://discord.com/developers/docs/resources/webhook
   */
  if (body.type === 1) return { type: body.type, isValidWebhook } // PING

  return { isValidWebhook }
})
