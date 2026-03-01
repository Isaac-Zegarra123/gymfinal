<script setup>
import { ref, computed } from "vue";
import { useWorkoutStore } from "../../stores/workoutStore";
import "../../assets/rutinas/GrupoCard.css";

const props = defineProps({ grupo: Object });
const workout = useWorkoutStore();

const completados = ref(new Set());

const toggleCompletado = (ej) => {
  const nombre = ej.nombre;
  if (completados.value.has(nombre)) {
    completados.value.delete(nombre);
    completados.value = new Set(completados.value);
    workout.registrarEjercicio(props.grupo.grupo, nombre, false);
  } else {
    completados.value.add(nombre);
    completados.value = new Set(completados.value);
    workout.registrarEjercicio(props.grupo.grupo, nombre, true);
  }
};

const todosCompletados = computed(() =>
  props.grupo.ejercicios.every((e) => completados.value.has(e.nombre)),
);
const progreso = computed(() =>
  Math.round((completados.value.size / props.grupo.ejercicios.length) * 100),
);

const timerActivo = ref(false);
const timerEjercicio = ref("");
const segundosTotal = ref(60);
const segundosLeft = ref(60);
let intervalo = null;

const iniciarTimer = (ej) => {
  const segs = parseInt(ej.descanso);
  timerEjercicio.value = ej.nombre;
  segundosTotal.value = segs;
  segundosLeft.value = segs;
  timerActivo.value = true;
  clearInterval(intervalo);
  intervalo = setInterval(() => {
    if (segundosLeft.value <= 1) {
      segundosLeft.value = 0;
      timerActivo.value = false;
      timerEjercicio.value = "";
      clearInterval(intervalo);
    } else segundosLeft.value--;
  }, 1000);
};

const cancelarTimer = () => {
  clearInterval(intervalo);
  timerActivo.value = false;
  timerEjercicio.value = "";
};
const porcentajeTimer = computed(() =>
  ((segundosLeft.value / segundosTotal.value) * 100).toFixed(1),
);
</script>

<template>
  <div class="grupo-card" :class="{ 'grupo-completado': todosCompletados }">
    <div class="grupo-header" :style="{ borderLeftColor: grupo.color }">
      <i
        :class="grupo.icono"
        :style="{
          color: grupo.color,
          fontSize: '18px',
          width: '20px',
          textAlign: 'center',
        }"
      ></i>
      <span class="grupo-nombre">{{ grupo.grupo }}</span>
      <span
        class="grupo-progreso"
        :style="{ background: grupo.color + '20', color: grupo.color }"
      >
        {{ completados.size }}/{{ grupo.ejercicios.length }}
      </span>
    </div>

    <div class="barra-fondo">
      <div
        class="barra-fill"
        :style="{ width: progreso + '%', background: grupo.color }"
      ></div>
    </div>

    <div v-if="timerActivo" class="timer-banner">
      <div class="timer-info">
        <span
          ><i class="fa-solid fa-stopwatch" style="color: #22c55e"></i>
          Descansando — {{ timerEjercicio }}</span
        >
        <span
          class="timer-segundos"
          :class="{ 'timer-urgente': segundosLeft <= 5 }"
          >{{ segundosLeft }}s</span
        >
      </div>
      <div class="timer-barra-fondo">
        <div
          class="timer-barra-fill"
          :style="{ width: porcentajeTimer + '%' }"
          :class="{ 'timer-urgente-fill': segundosLeft <= 5 }"
        ></div>
      </div>
      <button class="btn-cancelar-timer" @click="cancelarTimer">
        <i class="fa-solid fa-xmark"></i> Cancelar
      </button>
    </div>

    <table class="tabla">
      <thead>
        <tr>
          <th></th>
          <th>Ejercicio</th>
          <th>Series</th>
          <th>Reps</th>
          <th>Descanso</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="ej in grupo.ejercicios"
          :key="ej.nombre"
          :class="{ 'fila-completada': completados.has(ej.nombre) }"
        >
          <td>
            <button
              class="btn-check"
              :class="{ checked: completados.has(ej.nombre) }"
              :style="
                completados.has(ej.nombre)
                  ? { background: grupo.color, borderColor: grupo.color }
                  : {}
              "
              @click="toggleCompletado(ej)"
            >
              <i class="fa-solid fa-check"></i>
            </button>
          </td>
          <td
            class="td-nombre"
            :class="{ tachado: completados.has(ej.nombre) }"
          >
            {{ ej.nombre }}
          </td>
          <td>
            <span class="badge-series">{{ ej.series }}</span>
          </td>
          <td>
            <span class="badge-reps">{{ ej.reps }}</span>
          </td>
          <td>
            <button
              class="btn-timer"
              :class="{
                'timer-en-curso': timerEjercicio === ej.nombre && timerActivo,
              }"
              @click="iniciarTimer(ej)"
            >
              <i class="fa-solid fa-clock"></i> {{ ej.descanso }}
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="todosCompletados" class="badge-completado">
      <i class="fa-solid fa-trophy"></i> ¡Grupo completado!
    </div>
  </div>
</template>
