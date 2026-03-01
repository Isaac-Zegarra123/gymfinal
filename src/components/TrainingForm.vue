<script setup>
import { ref } from "vue";
import { useGymStore } from "../stores/gymStore";

const gym = useGymStore();
const name = ref("");
const description = ref("");

const submit = async () => {
  if (!name.value.trim()) return;
  await gym.addTraining({ name: name.value, description: description.value });
  name.value = "";
  description.value = "";
};
</script>

<template>
  <input v-model="name" placeholder="Nombre" />
  <textarea v-model="description" placeholder="Descripción" />
  <button @click="submit">Guardar</button>
</template>
