<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { niveles, rutinas } from "../../data/rutinas.js";
import { useWorkoutStore } from "../../stores/workoutStore";
import NivelSelector from "./NivelSelector.vue";
import GrupoCard from "./GrupoCard.vue";
import "../../assets/rutinas/PlanRutinas.css";

const nivelActivo = ref("principiante");
const workout = useWorkoutStore();

const nivelInfo = computed(() =>
  niveles.find((n) => n.key === nivelActivo.value),
);
const rutinaActiva = computed(() => rutinas[nivelActivo.value]);
const totalEjercicios = computed(() =>
  rutinaActiva.value.reduce((a, g) => a + g.ejercicios.length, 0),
);

const ejerciciosTotales = computed(() =>
  rutinaActiva.value.flatMap((g) =>
    g.ejercicios.map((e) => ({ grupo: g.grupo, nombre: e.nombre })),
  ),
);

const cargarNivel = () => {
  workout.iniciarSesion(nivelActivo.value, ejerciciosTotales.value);
};

onMounted(cargarNivel);
watch(nivelActivo, cargarNivel);

const cambiarNivel = (key) => {
  nivelActivo.value = key;
};
</script>

<template>
  <div>
    <div class="section-title">Plan de Entrenamiento</div>

    <NivelSelector
      :niveles="niveles"
      :nivel-activo="nivelActivo"
      @cambiar="cambiarNivel"
    />

    <div class="grupos-grid">
      <GrupoCard
        v-for="grupo in rutinaActiva"
        :key="grupo.grupo"
        :grupo="grupo"
      />
    </div>
  </div>
</template>
