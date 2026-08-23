// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-04-15',
  app: {
     head: {
       meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "format-detection", content: "telephone=no" },
      { name: "theme-color", content: "#080a0d" },
      { name: "application-name", content: "Damola Badmus Taiwo" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Damola Badmus Taiwo" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:image",
        content: "https://damola-badmus-taiwo.vercel.app/og.png",
      },
      {
        name: "twitter:image",
        content: "https://damola-badmus-taiwo.vercel.app/og.png",
      },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
    ],
  },
},
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  postcss: {
    plugins: {
      autoprefixer: {},
    },
  },
  devServer: {
    port: 3000, // default: 3000
    host: "0.0.0.0", // default: localhost
  },
  modules: [
    "@nuxt/image",
    "@nuxtjs/i18n",
  ],
  i18n: {
    baseUrl: "https://damola-badmus-taiwo.vercel.app",
    defaultLocale: "en",
    strategy: "prefix_except_default",
    locales: [
      { code: "en", name: "English", language: "en-GB", file: "en.json" },
      { code: "fr", name: "Français", language: "fr-FR", file: "fr.json" },
      { code: "es", name: "Español", language: "es-ES", file: "es.json" },
      { code: "de", name: "Deutsch", language: "de-DE", file: "de.json" },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "portfolio_locale",
      redirectOn: "root",
      fallbackLocale: "en",
    },
  },
  image: {
    format: ["webp"],
    quality: 82,
  },
  nitro: {
    compressPublicAssets: true,
    prerender: {
      concurrency: 1,
      routes: ["/", "/fr", "/es", "/de"],
    },
  },
})
