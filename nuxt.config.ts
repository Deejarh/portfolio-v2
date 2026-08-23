// https://nuxt.com/docs/api/configuration/nuxt-config
const appDescription = "Badmus Damola Taiwo is a Frontend engineer building fast, scalable web products across fintech, payments, consumer platforms, and AI."

export default defineNuxtConfig({
  compatibilityDate: '2025-04-15',
  app: {
     head: {
       title: "Badmus Damola Taiwo",
       meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "format-detection", content: "telephone=no" },
      { name: "theme-color", content: "#080a0d" },
      { name: "description", content: appDescription },
      { property: "og:title", content: "Damola Badmus Taiwo" },
      {
        property: "og:description",
        content: appDescription,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Badmus Damola Taiwo — Frontend Engineer" },
      { name: "twitter:description", content: appDescription },
      {
        property: "og:url",
        content: "https://damola-badmus-taiwo.vercel.app/",
      },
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
    ],
  },
},
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  devServer: {
    port: 3000, // default: 3000
    host: "0.0.0.0", // default: localhost
  },
  modules: [
    "@nuxt/image",
  ],
  image: {
    format: ["webp"],
    quality: 82,
  },
  nitro: {
    compressPublicAssets: true,
    prerender: {
      routes: ["/"],
    },
  },
})
