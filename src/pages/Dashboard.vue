<script setup>
// src/pages/Dashboard.vue
import { useAuthStore } from "../stores/authStore";
import { useRouter } from "vue-router";
import ProgressChart from "../components/charts/ProgressChart.vue";
import PlanRutinas from "../components/rutinas/PlanRutinas.vue";
import "../assets/Dashboard.css";

const auth = useAuthStore();
const router = useRouter();

const logout = async () => {
  await auth.logout();
  router.push("/login");
};
</script>

<template>
  <div v-if="auth.user" class="app">
    <nav class="navbar">
      <div class="navbar-brand">
        <i class="fa-solid fa-bolt" style="color: #facc15"></i>
        GymApp
      </div>
      <div class="navbar-right">
        <span class="user-email">
          <i
            class="fa-solid fa-user"
            style="font-size: 12px; color: #94a3b8"
          ></i>
          {{ auth.user.email }}
        </span>
        <router-link
          v-if="auth.user.role === 'admin'"
          to="/admin"
          class="btn-admin"
        >
          <i class="fa-solid fa-shield-halved"></i> Admin
        </router-link>
        <button class="btn-logout" @click="logout">
          <i class="fa-solid fa-right-from-bracket"></i> Salir
        </button>
      </div>
    </nav>

    <div class="container">
      <div class="hero">
        <div class="hero-chart">
          <h1>Bienvenido</h1>
          <p>Elige tu nivel y comienza tu entrenamiento de hoy</p>
          <h3>Tu progreso</h3>
          <ProgressChart />
        </div>
      </div>
      <PlanRutinas />
    </div>
  </div>
</template>
