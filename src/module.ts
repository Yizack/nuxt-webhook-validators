import { defineNuxtModule, createResolver, addServerImportsDir, resolveServerVariant } from '@nuxt/kit'
import { defu } from 'defu'
import pkg from '../package.json' with { type: 'json' }

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ModuleOptions {}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'webhook-validators',
    configKey: 'webhook',
    version: pkg.version,
    compatibility: {
      nuxt: '>=4.6.0',
    },
  },
  defaults: {},
  setup(options, nuxt) {
    const { resolve } = createResolver(import.meta.url)

    const bodyClonePath = resolveServerVariant({
      nuxt: resolve('./runtime/server/lib/utils/body-clone'),
      nitro2: resolve('./runtime/server/lib/utils/body-clone.legacy'),
    })

    if (bodyClonePath) {
      nuxt.options.alias['#nuxt-webhook-validators/body-clone'] = bodyClonePath
    }

    addServerImportsDir(resolve('./runtime/server/lib/validators'))

    const runtimeConfig = nuxt.options.runtimeConfig
    // Webhook settings
    runtimeConfig.webhook = defu(runtimeConfig.webhook, {})
    // Bitbucket Webhook
    runtimeConfig.webhook.bitbucket = defu(runtimeConfig.webhook.bitbucket, {
      secretKey: '',
    })
    // Brevo Webhook
    runtimeConfig.webhook.brevo = defu(runtimeConfig.webhook.brevo, {
      token: '',
    })
    // Cal.com Webhook
    runtimeConfig.webhook.calcom = defu(runtimeConfig.webhook.calcom, {
      secretKey: '',
    })
    // Discord Webhook
    runtimeConfig.webhook.discord = defu(runtimeConfig.webhook.discord, {
      publicKey: '',
    })
    // Docusign Webhook
    runtimeConfig.webhook.docusign = defu(runtimeConfig.webhook.docusign, {
      secretKey: '',
      username: '',
      password: '',
    })
    // Dropbox Webhook
    runtimeConfig.webhook.dropbox = defu(runtimeConfig.webhook.dropbox, {
      appSecret: '',
    })
    // Fourthwall Webhook
    runtimeConfig.webhook.fourthwall = defu(runtimeConfig.webhook.fourthwall, {
      secretKey: '',
    })
    // GitHub Webhook
    runtimeConfig.webhook.github = defu(runtimeConfig.webhook.github, {
      secretKey: '',
    })
    // GitLab Webhook
    runtimeConfig.webhook.gitlab = defu(runtimeConfig.webhook.gitlab, {
      secretToken: '',
    })
    // Heroku Webhook
    runtimeConfig.webhook.heroku = defu(runtimeConfig.webhook.heroku, {
      secretKey: '',
    })
    // Hygraph Webhook
    runtimeConfig.webhook.hygraph = defu(runtimeConfig.webhook.hygraph, {
      secretKey: '',
    })
    // Kick Webhook
    runtimeConfig.webhook.kick = defu(runtimeConfig.webhook.kick, {
      publicKey: '',
    })
    // MailChannels Webhook
    runtimeConfig.webhook.mailchannels = defu(runtimeConfig.webhook.mailchannels, {
      publicKey: '',
    })
    // Meta Webhook
    runtimeConfig.webhook.meta = defu(runtimeConfig.webhook.meta, {
      appSecret: '',
    })
    // Mux Webhook
    runtimeConfig.webhook.mux = defu(runtimeConfig.webhook.mux, {
      secretKey: '',
    })
    // Netlify Webhook
    runtimeConfig.webhook.netlify = defu(runtimeConfig.webhook.netlify, {
      secretKey: '',
    })
    // Paddle Webhook
    runtimeConfig.webhook.paddle = defu(runtimeConfig.webhook.paddle, {
      webhookId: '',
    })
    // PayPal Webhook
    runtimeConfig.webhook.paypal = defu(runtimeConfig.webhook.paypal, {
      clientId: '',
      secretKey: '',
      webhookId: '',
    })
    // Polar Webhook
    runtimeConfig.webhook.polar = defu(runtimeConfig.webhook.polar, {
      secretKey: '',
    })
    // Resend Webhook
    runtimeConfig.webhook.resend = defu(runtimeConfig.webhook.resend, {
      secretKey: '',
    })
    // Shopify Webhook
    runtimeConfig.webhook.shopify = defu(runtimeConfig.webhook.shopify, {
      secretKey: '',
    })
    // Slack Webhook
    runtimeConfig.webhook.slack = defu(runtimeConfig.webhook.slack, {
      secretKey: '',
    })
    // Stripe Webhook
    runtimeConfig.webhook.stripe = defu(runtimeConfig.webhook.stripe, {
      secretKey: '',
    })
    // Svix Webhook
    runtimeConfig.webhook.svix = defu(runtimeConfig.webhook.svix, {
      secretKey: '',
    })
    // Twitch Webhook
    runtimeConfig.webhook.twitch = defu(runtimeConfig.webhook.twitch, {
      secretKey: '',
    })
    // Vercel Webhook
    runtimeConfig.webhook.vercel = defu(runtimeConfig.webhook.vercel, {
      secretKey: '',
    })
  },
})
