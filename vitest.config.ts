import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '#nuxt-webhook-validators/body-clone': resolve('src/runtime/server/lib/utils/body-clone.legacy.ts'),
    },
  },
})
