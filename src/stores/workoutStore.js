import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useWorkoutStore = defineStore("workout", () => {
  const nivelActivo = ref("principiante");
  const inicioSesion = ref(null);
  const historialSeries = ref([]);

  const iniciarSesion = (nivel, ejerciciosTotales) => {
    nivelActivo.value = nivel;
    inicioSesion.value = Date.now();
    historialSeries.value = ejerciciosTotales.map((e) => ({
      grupo: e.grupo,
      ejercicio: e.nombre,
      completado: false,
      tiempo: null,
    }));
  };

  const registrarEjercicio = (grupo, ejercicio, completado) => {
    const idx = historialSeries.value.findIndex(
      (e) => e.ejercicio === ejercicio && e.grupo === grupo,
    );
    if (idx >= 0) {
      historialSeries.value[idx].completado = completado;
      historialSeries.value[idx].tiempo = completado
        ? Math.floor((Date.now() - (inicioSesion.value || Date.now())) / 1000)
        : null;
    }
  };

  const progresoGlobal = computed(() => {
    if (!historialSeries.value.length) return 0;
    const completados = historialSeries.value.filter(
      (e) => e.completado,
    ).length;
    return Math.round((completados / historialSeries.value.length) * 100);
  });

  const datosGrafica = computed(() => {
    const total = historialSeries.value.length;
    if (!total)
      return {
        labels: ["Inicio"],
        data: [0],
        colores: ["rgba(34,197,94,0.5)"],
      };

    const hechos = historialSeries.value
      .filter((e) => e.completado && e.tiempo !== null)
      .sort((a, b) => a.tiempo - b.tiempo);

    const grupoColores = {
      Pecho: "#3b82f6",
      Espalda: "#8b5cf6",
      Piernas: "#ec4899",
      "Hombros y brazos": "#14b8a6",
    };

    const labels = [
      "Inicio",
      ...hechos.map((e) =>
        e.ejercicio.length > 14 ? e.ejercicio.slice(0, 14) + "…" : e.ejercicio,
      ),
    ];
    const data = [
      0,
      ...hechos.map((_, i) => Math.round(((i + 1) / total) * 100)),
    ];
    const colores = [
      "#94a3b8",
      ...hechos.map((e) => grupoColores[e.grupo] || "#22c55e"),
    ];

    return { labels, data, colores };
  });

  const ejerciciosCompletados = computed(
    () => historialSeries.value.filter((e) => e.completado).length,
  );
  const totalEjercicios = computed(() => historialSeries.value.length);

  return {
    nivelActivo,
    iniciarSesion,
    registrarEjercicio,
    progresoGlobal,
    datosGrafica,
    ejerciciosCompletados,
    totalEjercicios,
    historialSeries,
  };
});
