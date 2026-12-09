# 🌱 Clima Agrícola

Aplicación en **Nuxt 3 + TypeScript** con el pronóstico de 7 días para localidades agrícolas de la zona centro-sur de Chile, e indicadores útiles para el campo.

**🔗 Demo:** https://sebastianmelianx-2323.github.io/clima-agricola/

## Funcionalidades

- Pronóstico en tiempo real desde la API de [Open-Meteo](https://open-meteo.com) (gratuita, sin clave)
- **Riesgo de helada** según la temperatura mínima
- **Balance hídrico** (lluvia − evapotranspiración ET₀ FAO) con recomendación de riego
- **Ventanas para aplicar productos**: viento bajo 15 km/h y probabilidad de lluvia bajo 30 %
- Gráfico de barras hecho con **SVG puro** en un componente Vue

## Arquitectura

```
composables/useClima.ts       → llamada a la API, tipos e indicadores (lógica reutilizable)
components/TarjetaDia.vue     → tarjeta de cada día
components/GraficoBalance.vue → gráfico SVG lluvia vs. ET₀
app.vue                       → página principal
.github/workflows/deploy.yml  → compila y publica en GitHub Pages en cada push
```

## Ejecutar en local

```bash
npm install
npm run dev
```

## Despliegue

Se genera como sitio estático (`nuxt generate`) y se publica con **GitHub Actions**. En el repositorio: *Settings → Pages → Source: GitHub Actions*.

> Indicadores orientativos con fines educativos; no reemplazan la asesoría de un agrónomo.

---
Proyecto de portafolio de [Sebastián Melián](https://sebastianmelianx-2323.github.io).
