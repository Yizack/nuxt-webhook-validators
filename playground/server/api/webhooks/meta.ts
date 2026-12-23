import { defineEventHandler, createError, getQuery } from 'nuxt/server'

export default defineEventHandler(async (event) => {
  if (event.req.method === 'GET') {
    const query = getQuery(event)
    return query['hub.challenge']
  }

  if (event.req.method !== 'POST') throw createError({ status: 405, message: 'Method Not Allowed' })

  const isValidWebhook = await isValidMetaWebhook(event)

  if (!isValidWebhook) throw createError({ status: 401, message: 'Unauthorized: webhook is not valid' })

  return { isValidWebhook }
})
