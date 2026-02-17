export default defineNuxtConfig({
  compatibilityDate: '2025-02-17',
  devtools: { enabled: true },
  telemetry: false,
  future: { compatibilityVersion: 4 },
  vue: {
    compilerOptions: {
      isCustomElement: () => false,
    },
  },
  css: [
    '~/assets/styles/base/_normalize.css',
    '~/assets/styles/main.scss',
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/styles/abstracts/_variables.scss" as *;
            @use "~/assets/styles/abstracts/_mixins.scss" as *;
          `,
        },
      },
    },
  },
})
