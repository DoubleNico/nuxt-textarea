import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/eslint", "@nuxtjs/tailwindcss", "@nuxt/icon", "nuxt-tiptap"],
  vite: {
    plugins: [tailwindcss()],
  },
  css: ["./app/assets/css/main.css"],

  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "Nuxt Textarea",
      meta: [
        {
          name: "description",
          content:
            "A powerful markdown editor built with Nuxt, Tiptap, and Tailwind CSS. Create, edit, and share beautiful documents with ease.",
        },
        { name: "format-detection", content: "telephone=no" },
      ],
      link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    },
  },
  ssr: true,
});
