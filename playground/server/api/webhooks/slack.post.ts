import { defineEventHandler, createError, readBody } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  const isValidWebhook = await isValidSlackWebhook(event)

  const body = await readBody(event) as { challenge?: string }

  if (body.challenge) {
    return body.challenge
  }

  if (!isValidWebhook) throw createError({ status: 401, message: 'Unauthorized: webhook is not valid' })

  return { isValidWebhook }
})
