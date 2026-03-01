<script setup>
// src/components/charts/ProgressChart.vue
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import Chart from "chart.js/auto";
import { useWorkoutStore } from "../../stores/workoutStore";
import "../../assets/charts/progresschart.css";

const canvas = ref(null);
const workout = useWorkoutStore();
let chartInstance = null;

const nivelLabels = {
  principiante: "Principiante",
  intermedio: "Intermedio",
  avanzado: "Avanzado",
};
const nivelColores = {
  principiante: "#22c55e",
  intermedio: "#f59e0b",
  avanzado: "#ef4444",
};

const crearGrafica = () => {
  if (!canvas.value) return;
  if (chartInstance) chartInstance.destroy();

  const { labels, data, colores } = workout.datosGrafica;
  const colorNivel = nivelColores[workout.nivelActivo] || "#22c55e";

  chartInstance = new Chart(canvas.value, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: `Progreso ${nivelLabels[workout.nivelActivo] || ""}`,
          data,
          borderColor: colorNivel,
          backgroundColor: colorNivel + "15",
          borderWidth: 2.5,
          pointBackgroundColor: colores,
          pointBorderColor: colores,
          pointRadius: 5,
          pointHoverRadius: 8,
          tension: 0.4,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 500 },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (items) => items[0].label,
            label: (item) => ` ${item.raw}% completado`,
          },
        },
      },
      scales: {
        y: {
          min: 0,
          max: 100,
          ticks: {
            color: "#94a3b8",
            font: { size: 11 },
            callback: (v) => v + "%",
          },
          grid: { color: "rgba(148,163,184,0.08)" },
        },
        x: {
          ticks: { color: "#94a3b8", font: { size: 9 }, maxRotation: 30 },
          grid: { display: false },
        },
      },
    },
  });
};

watch(
  () => workout.datosGrafica,
  (nuevos) => {
    if (!chartInstance) return;
    chartInstance.data.labels = nuevos.labels;
    chartInstance.data.datasets[0].data = nuevos.data;
    chartInstance.data.datasets[0].pointBackgroundColor = nuevos.colores;
    chartInstance.data.datasets[0].pointBorderColor = nuevos.colores;
    chartInstance.update("active");
  },
  { deep: true },
);

watch(() => workout.nivelActivo, crearGrafica);

onMounted(crearGrafica);
onBeforeUnmount(() => {
  if (chartInstance) chartInstance.destroy();
});
</script>

<template>
  <div class="chart-wrap">
    <!-- Stats en vivo -->
    <div class="chart-stats">
      <div class="stat">
        <span
          class="stat-valor"
          :style="{ color: nivelColores[workout.nivelActivo] }"
        >
          {{ workout.progresoGlobal }}%
        </span>
        <span class="stat-label">Progreso</span>
      </div>
      <div class="stat">
        <span class="stat-valor" style="color: #3b82f6">
          {{ workout.ejerciciosCompletados }}/{{ workout.totalEjercicios }}
        </span>
        <span class="stat-label">Ejercicios</span>
      </div>
      <div
        class="stat-nivel"
        :style="{ color: nivelColores[workout.nivelActivo] }"
      >
        {{ nivelLabels[workout.nivelActivo] }}
      </div>
    </div>
    <div class="chart-leyenda">
      <span
        v-for="(color, grupo) in grupoColores"
        :key="grupo"
        class="leyenda-item"
      >
        <span class="leyenda-dot" :style="{ background: color }"></span>
        {{ grupo }}
      </span>
    </div>

    <canvas ref="canvas"></canvas>

    <div v-if="!workout.ejerciciosCompletados" class="chart-vacio">
      <i class="fa-solid fa-chart-line"></i>
      Marca ejercicios para ver tu progreso
    </div>
  </div>
</template>

<script>
const grupoColores = {
  Pecho: "#3b82f6",
  Espalda: "#8b5cf6",
  Piernas: "#ec4899",
  "Hombros y brazos": "#14b8a6",
};
const nivelColores = {
  principiante: "#22c55e",
  intermedio: "#f59e0b",
  avanzado: "#ef4444",
};
</script>
