<script setup lang="ts">
import { CIUDADES, mm, useClima } from "~/composables/useClima";

const { dias, cargando, error, cargar, resumen } = useClima();
const ciudadElegida = ref(CIUDADES.find((c) => c.nombre === "Chillán")!);

// Cada vez que cambia la ciudad, se vuelve a pedir el pronóstico
watch(ciudadElegida, (c) => cargar(c), { immediate: true });
</script>

<template>
  <div>
    <header class="cabecera">
      <div class="contenedor">
        <p class="etiqueta">🌱 Clima Agrícola</p>
        <h1>Pronóstico de 7 días para el campo</h1>
        <p class="bajada">
          Riesgo de helada, balance hídrico y días aptos para aplicar productos,
          con datos en tiempo real de <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a>.
        </p>

        <label class="selector">
          Localidad
          <select v-model="ciudadElegida">
            <option v-for="c in CIUDADES" :key="c.nombre" :value="c">{{ c.nombre }} ({{ c.region }})</option>
          </select>
        </label>
      </div>
    </header>

    <main class="contenedor">
      <p v-if="cargando" class="estado">Cargando pronóstico…</p>
      <p v-else-if="error" class="estado error">
        {{ error }} <button @click="cargar(ciudadElegida)">Reintentar</button>
      </p>

      <template v-else-if="dias.length">
        <!-- Resumen de la semana -->
        <section class="resumen">
          <article><span>Lluvia total</span><strong>{{ mm(resumen.totalLluvia) }} mm</strong></article>
          <article><span>Demanda del cultivo (ET₀)</span><strong>{{ mm(resumen.totalEt0) }} mm</strong></article>
          <article><span>Días con riesgo de helada</span><strong>{{ resumen.diasHelada }}</strong></article>
          <article><span>Días aptos para aplicar</span><strong>{{ resumen.diasAplicar }} / 7</strong></article>
        </section>

        <section class="panel recomendacion" :class="{ alerta: resumen.deficit > 15 }">
          <h2>💧 Riego</h2>
          <p>{{ resumen.recomendacion }}</p>
          <p class="nota">Balance semanal (lluvia − ET₀): <strong>{{ mm(-resumen.deficit) }} mm</strong></p>
        </section>

        <section class="panel">
          <h2>Lluvia vs. evapotranspiración</h2>
          <GraficoBalance :dias="dias" />
        </section>

        <section class="dias">
          <TarjetaDia v-for="(d, i) in dias" :key="d.fecha" :dia="d" :hoy="i === 0" />
        </section>

        <section class="panel metodologia">
          <h2>¿Cómo se calcula?</h2>
          <ul>
            <li><strong>Helada:</strong> alta si la mínima es ≤ 0 °C, media si es ≤ 3 °C.</li>
            <li><strong>ET₀ (evapotranspiración de referencia):</strong> agua que pierde un cultivo de referencia según el método FAO Penman-Monteith, entregada por Open-Meteo.</li>
            <li><strong>Apto para aplicar:</strong> viento máximo bajo 15 km/h y probabilidad de lluvia bajo 30 %.</li>
          </ul>
          <p class="nota">Indicadores orientativos con fines educativos. No reemplazan la asesoría de un agrónomo.</p>
        </section>
      </template>
    </main>

    <footer class="pie">
      Proyecto de portafolio de <a href="https://sebastianmelianx-2323.github.io">Sebastián Melián</a> · Nuxt 3 + Vue + TypeScript
    </footer>
  </div>
</template>
