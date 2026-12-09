// Configuración de Nuxt
export default defineNuxtConfig({
  compatibilityDate: "2025-01-01",
  devtools: { enabled: false },

  // Sitio 100% estático: los datos del clima se piden desde el navegador
  ssr: false,

  css: ["~/assets/main.css"],

  app: {
    // En GitHub Pages el sitio vive en /clima-agricola/ (se define al generar)
    baseURL: process.env.NUXT_APP_BASE_URL || "/",
    head: {
      htmlAttrs: { lang: "es" },
      title: "Clima Agrícola · Pronóstico para el campo",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "Pronóstico de 7 días con indicadores agrícolas: riesgo de helada, balance hídrico y ventanas para aplicar." },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;800&display=swap" },
      ],
    },
  },
});
