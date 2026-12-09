<script setup lang="ts">
import { describirClima, mm, type DiaClima } from "~/composables/useClima";

const props = defineProps<{ dia: DiaClima; hoy: boolean }>();

const clima = computed(() => describirClima(props.dia.codigo));
const nombreDia = computed(() =>
  props.hoy
    ? "Hoy"
    : new Date(props.dia.fecha + "T12:00").toLocaleDateString("es-CL", { weekday: "short", day: "numeric" })
);
</script>

<template>
  <article class="tarjeta" :class="{ hoy }">
    <header>
      <h3>{{ nombreDia }}</h3>
      <span class="icono" :title="clima.texto">{{ clima.icono }}</span>
    </header>

    <p class="temps">
      <strong>{{ Math.round(dia.maxima) }}°</strong>
      <span>{{ Math.round(dia.minima) }}°</span>
    </p>

    <dl>
      <div><dt>Lluvia</dt><dd>{{ mm(dia.lluvia) }} mm · {{ dia.probLluvia }}%</dd></div>
      <div><dt>ET₀</dt><dd>{{ mm(dia.et0) }} mm</dd></div>
      <div><dt>Viento</dt><dd>{{ Math.round(dia.viento) }} km/h</dd></div>
    </dl>

    <ul class="alertas">
      <li :class="`helada-${dia.helada}`">❄ Helada: {{ dia.helada }}</li>
      <li :class="dia.aptoAplicar ? 'ok' : 'no'">
        {{ dia.aptoAplicar ? "✔ Apto para aplicar" : "✘ No aplicar" }}
      </li>
    </ul>
  </article>
</template>

<style scoped>
.tarjeta { background: var(--tarjeta); border: 1px solid var(--borde); border-radius: 14px; padding: 16px; display: grid; gap: 10px; }
.tarjeta.hoy { border: 2px solid var(--verde); }
header { display: flex; justify-content: space-between; align-items: center; }
h3 { font-size: 1rem; text-transform: capitalize; }
.icono { font-size: 1.8rem; }
.temps strong { font-size: 1.8rem; }
.temps span { color: var(--suave); margin-left: 6px; }
dl { display: grid; gap: 4px; font-size: .85rem; }
dl div { display: flex; justify-content: space-between; }
dt { color: var(--suave); }
.alertas { list-style: none; display: grid; gap: 4px; font-size: .8rem; font-weight: 600; }
.alertas li { padding: 3px 8px; border-radius: 6px; }
.helada-alta { background: #dbeafe; color: #1e40af; }
.helada-media { background: #e0f2fe; color: #0369a1; }
.helada-baja { background: #f1f5f9; color: #64748b; }
.ok { background: #dcfce7; color: #166534; }
.no { background: #fee2e2; color: #991b1b; }
</style>
