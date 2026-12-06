<script setup>
import { RouterView } from 'vue-router'
import MenuSuperior from './components/MenuSuperior.vue'
import Rodape from './components/Rodape.vue'
</script>

<template>
  <div class="d-flex flex-column min-vh-100">
    <MenuSuperior />

    <main class="flex-grow-1">
      <RouterView />
    </main>

    <Rodape />
  </div>
</template>