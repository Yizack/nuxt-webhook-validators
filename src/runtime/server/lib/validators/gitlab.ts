import { type RequestEvent, getRequestHeaders } from 'nuxt/server'
import { ensureConfiguration, readRawBodyClone } from '../utils'
import type { WebhookEvent } from '../../types/event'

const GITLAB_TOKEN = 'X-Gitlab-Token'.toLowerCase()

/**
 * Validates GitLab webhooks on the Edge
 * @see {@link https://docs.gitlab.com/ee/user/project/integrations/webhooks.html}
 * @param event WebhookEvent
 * @returns {boolean} `true` if the webhook is valid, `false` otherwise
 */
export const isValidGitLabWebhook = async (event: WebhookEvent): Promise<boolean> => {
  const config = ensureConfiguration('gitlab')

  const headers = getRequestHeaders(event as RequestEvent)
  const body = await readRawBodyClone(event)

  const header = headers[GITLAB_TOKEN]

  if (!body || !header) return false

  return header === config.secretToken
}
