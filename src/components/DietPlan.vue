<script setup>
defineProps({
  diet: Object,
});
</script>

<template>
  <div v-if="diet">
    <h3>{{ diet.name }}</h3>
    <p>{{ diet.description }}</p>
  </div>
</template>
