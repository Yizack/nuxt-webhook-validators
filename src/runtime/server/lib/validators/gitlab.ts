import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import type { H3Event } from 'h3'
import { ensureConfiguration, readRawBodyClone } from '../utils'

const GITLAB_TOKEN = 'X-Gitlab-Token'.toLowerCase()

/**
 * Validates GitLab webhooks on the Edge
 * @see {@link https://docs.gitlab.com/ee/user/project/integrations/webhooks.html}
 * @param event RequestEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidGitLabWebhook = async (event: RequestEvent | H3Event): Promise<boolean> => {
  const config = ensureConfiguration('gitlab')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event as RequestEvent)

  const header = headers[GITLAB_TOKEN]

  if (!body || !header) return false

  return header === config.secretToken
}
