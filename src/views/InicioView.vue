<script setup>
import { RouterLink } from 'vue-router'
import DiferenciaisResort from '../components/DiferenciaisResort.vue'

const imagemPrincipal = 'https://i.postimg.cc/y843NPd1/Hotel.png'
</script>

<template>
  <section class="hero d-flex align-items-center text-white">
    <img :src="imagemPrincipal" class="hero-img" alt="" />

    <div class="container position-relative py-5">
      <h1 class="display-4 mb-3">Seu refúgio exclusivo na Amazônia</h1>

      <p class="lead mb-4">
        Experiências únicas em meio à floresta.
      </p>

      <RouterLink to="/reservas" class="btn btn-resort fw-semibold">
        Simular reserva
      </RouterLink>
    </div>
  </section>

  <DiferenciaisResort />
</template>

<style scoped>
.hero {
  position: relative;
  isolation: isolate;
  min-height: clamp(20rem, 55vw, 34rem);
  background-color: var(--verde);
}

.hero-img {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.55);
}
</style>