<script setup>
// src/components/rutinas/NivelSelector.vue
import "../../assets/rutinas/NivelSelector.css";

defineProps({ niveles: Array, nivelActivo: String });
defineEmits(["cambiar"]);
</script>

<template>
  <div class="niveles">
    <button
      v-for="n in niveles"
      :key="n.key"
      class="nivel-card"
      :style="
        nivelActivo === n.key
          ? { background: n.color, borderColor: n.color, color: '#fff' }
          : { background: n.bg, borderColor: n.color, color: n.color }
      "
      @click="$emit('cambiar', n.key)"
    >
      <i
        :class="n.icono"
        :style="{
          fontSize: '24px',
          color: nivelActivo === n.key ? '#fff' : n.color,
        }"
      >
      </i>
      <span class="nivel-label">{{ n.label }}</span>
      <span
        class="nivel-desc"
        :style="
          nivelActivo === n.key
            ? { color: 'rgba(255,255,255,0.8)' }
            : { color: '#94a3b8' }
        "
      >
        {{ n.desc }}
      </span>
    </button>
  </div>
</template>
