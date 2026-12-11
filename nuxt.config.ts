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
        // Vista previa al compartir (LinkedIn, WhatsApp, etc.)
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "es_CL" },
        { property: "og:site_name", content: "Sebastián Melián · Portafolio" },
        { property: "og:title", content: "Clima agrícola · Pronóstico para el campo" },
        { property: "og:description", content: "Pronóstico en tiempo real con riesgo de helada, balance hídrico y recomendación de riego. Nuxt 3 + TypeScript. Proyecto de portafolio de Sebastián Melián." },
        { property: "og:url", content: "https://sebastianmelianx-2323.github.io/clima-agricola/" },
        { property: "og:image", content: "https://sebastianmelianx-2323.github.io/clima-agricola/og.jpg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: "Clima agrícola · Pronóstico para el campo" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;600;800&display=swap" },
      ],
    },
  },
});
