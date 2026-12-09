// =====================================================================
// Composable: obtiene el pronóstico de Open-Meteo (API gratuita, sin clave)
// y calcula indicadores útiles para la agricultura.
// =====================================================================

export interface Ciudad {
  nombre: string;
  region: string;
  lat: number;
  lon: number;
}

export interface DiaClima {
  fecha: string;
  codigo: number;
  maxima: number;
  minima: number;
  lluvia: number;          // mm
  probLluvia: number;      // %
  et0: number;             // evapotranspiración de referencia (mm)
  viento: number;          // km/h
  balance: number;         // lluvia - et0 (mm)
  helada: "alta" | "media" | "baja";
  aptoAplicar: boolean;    // condiciones para aplicar productos o fumigar
}

export const CIUDADES: Ciudad[] = [
  { nombre: "Rancagua", region: "O'Higgins", lat: -34.17, lon: -70.74 },
  { nombre: "Curicó", region: "Maule", lat: -34.98, lon: -71.24 },
  { nombre: "Talca", region: "Maule", lat: -35.43, lon: -71.66 },
  { nombre: "Chillán", region: "Ñuble", lat: -36.61, lon: -72.1 },
  { nombre: "Concepción", region: "Biobío", lat: -36.83, lon: -73.05 },
  { nombre: "Los Ángeles", region: "Biobío", lat: -37.47, lon: -72.35 },
  { nombre: "Temuco", region: "La Araucanía", lat: -38.74, lon: -72.6 },
  { nombre: "Osorno", region: "Los Lagos", lat: -40.57, lon: -73.14 },
];

// Reglas simples y explicables (pensadas como apoyo, no como asesoría técnica)
function riesgoHelada(minima: number): DiaClima["helada"] {
  if (minima <= 0) return "alta";
  if (minima <= 3) return "media";
  return "baja";
}

export function useClima() {
  const dias = ref<DiaClima[]>([]);
  const cargando = ref(false);
  const error = ref("");

  async function cargar(ciudad: Ciudad) {
    cargando.value = true;
    error.value = "";
    try {
      const datos: any = await $fetch("https://api.open-meteo.com/v1/forecast", {
        query: {
          latitude: ciudad.lat,
          longitude: ciudad.lon,
          daily: [
            "weather_code",
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_sum",
            "precipitation_probability_max",
            "et0_fao_evapotranspiration",
            "wind_speed_10m_max",
          ].join(","),
          timezone: "America/Santiago",
          forecast_days: 7,
        },
      });

      const d = datos.daily;
      dias.value = d.time.map((fecha: string, i: number) => {
        const lluvia = d.precipitation_sum[i] ?? 0;
        const et0 = d.et0_fao_evapotranspiration[i] ?? 0;
        const viento = d.wind_speed_10m_max[i] ?? 0;
        const prob = d.precipitation_probability_max[i] ?? 0;
        return {
          fecha,
          codigo: d.weather_code[i],
          maxima: d.temperature_2m_max[i],
          minima: d.temperature_2m_min[i],
          lluvia,
          probLluvia: prob,
          et0,
          viento,
          balance: +(lluvia - et0).toFixed(1),
          helada: riesgoHelada(d.temperature_2m_min[i]),
          aptoAplicar: viento < 15 && prob < 30,
        };
      });
    } catch (e) {
      error.value = "No se pudo obtener el pronóstico. Revisa tu conexión e inténtalo de nuevo.";
      dias.value = [];
    } finally {
      cargando.value = false;
    }
  }

  // Resumen de la semana
  const resumen = computed(() => {
    const totalLluvia = dias.value.reduce((t, d) => t + d.lluvia, 0);
    const totalEt0 = dias.value.reduce((t, d) => t + d.et0, 0);
    const deficit = totalEt0 - totalLluvia;
    return {
      totalLluvia: +totalLluvia.toFixed(1),
      totalEt0: +totalEt0.toFixed(1),
      deficit: +deficit.toFixed(1),
      diasHelada: dias.value.filter((d) => d.helada !== "baja").length,
      diasAplicar: dias.value.filter((d) => d.aptoAplicar).length,
      recomendacion:
        deficit > 15 ? "Déficit hídrico alto: planifica riego durante la semana."
        : deficit > 5 ? "Déficit moderado: revisa la humedad del suelo antes de regar."
        : "La lluvia cubre la demanda del cultivo: probablemente no necesitas regar.",
    };
  });

  return { dias, cargando, error, cargar, resumen };
}

// 4.95 -> "5,0" (formato chileno con un decimal)
export const mm = (valor: number) => valor.toLocaleString("es-CL", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// Código de clima WMO → emoji y descripción
export function describirClima(codigo: number) {
  if (codigo === 0) return { icono: "☀️", texto: "Despejado" };
  if (codigo <= 2) return { icono: "🌤️", texto: "Parcial" };
  if (codigo === 3) return { icono: "☁️", texto: "Nublado" };
  if (codigo <= 48) return { icono: "🌫️", texto: "Niebla" };
  if (codigo <= 57) return { icono: "🌦️", texto: "Llovizna" };
  if (codigo <= 67) return { icono: "🌧️", texto: "Lluvia" };
  if (codigo <= 77) return { icono: "🌨️", texto: "Nieve" };
  if (codigo <= 82) return { icono: "🌧️", texto: "Chubascos" };
  return { icono: "⛈️", texto: "Tormenta" };
}
