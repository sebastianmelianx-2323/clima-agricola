<script setup lang="ts">
// Gráfico de barras hecho con SVG puro (sin librerías):
// barras azules = lluvia, barras naranjas = evapotranspiración (ET₀)
import type { DiaClima } from "~/composables/useClima";

const props = defineProps<{ dias: DiaClima[] }>();

const ANCHO = 640;
const ALTO = 200;
const MARGEN = 28;

const maximo = computed(() => Math.max(5, ...props.dias.flatMap((d) => [d.lluvia, d.et0])));
const anchoGrupo = computed(() => (ANCHO - MARGEN * 2) / Math.max(1, props.dias.length));
const escala = (mm: number) => (mm / maximo.value) * (ALTO - MARGEN * 2);
const etiqueta = (fecha: string) =>
  new Date(fecha + "T12:00").toLocaleDateString("es-CL", { weekday: "short" });
</script>

<template>
  <figure>
    <svg :viewBox="`0 0 ${ANCHO} ${ALTO}`" role="img" aria-label="Lluvia y evapotranspiración por día">
      <line :x1="MARGEN" :x2="ANCHO - MARGEN" :y1="ALTO - MARGEN" :y2="ALTO - MARGEN" class="eje" />
      <g v-for="(d, i) in dias" :key="d.fecha" :transform="`translate(${MARGEN + i * anchoGrupo}, 0)`">
        <rect
          :x="anchoGrupo * 0.18" :width="anchoGrupo * 0.3"
          :y="ALTO - MARGEN - escala(d.lluvia)" :height="escala(d.lluvia)"
          class="lluvia" rx="3"
        ><title>Lluvia: {{ d.lluvia }} mm</title></rect>
        <rect
          :x="anchoGrupo * 0.52" :width="anchoGrupo * 0.3"
          :y="ALTO - MARGEN - escala(d.et0)" :height="escala(d.et0)"
          class="et0" rx="3"
        ><title>ET₀: {{ d.et0 }} mm</title></rect>
        <text :x="anchoGrupo / 2" :y="ALTO - 8" text-anchor="middle">{{ etiqueta(d.fecha) }}</text>
      </g>
    </svg>
    <figcaption>
      <span class="clave lluvia-c"></span> Lluvia (mm)
      <span class="clave et0-c"></span> Evapotranspiración ET₀ (mm)
    </figcaption>
  </figure>
</template>

<style scoped>
svg { width: 100%; height: auto; }
.eje { stroke: var(--borde); }
.lluvia { fill: #3b82f6; }
.et0 { fill: #f59e0b; }
text { font-size: 12px; fill: var(--suave); text-transform: capitalize; }
figcaption { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; font-size: .85rem; color: var(--suave); }
.clave { width: 12px; height: 12px; border-radius: 3px; display: inline-block; margin-left: 10px; }
.lluvia-c { background: #3b82f6; }
.et0-c { background: #f59e0b; }
</style>
