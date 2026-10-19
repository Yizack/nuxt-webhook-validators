export default defineNuxtConfig({
  modules: [
    '../src/module',
  ],
  devtools: { enabled: true },
  experimental: {
    nitroAutoImports: true,
  },
  compatibilityDate: '2026-08-02',
})
