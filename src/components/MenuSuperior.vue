<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import logo from '../assets/Logo.png'

const aberto = ref(false)

const links = [
  { caminho: '/', texto: 'Início' },
  { caminho: '/resort', texto: 'O Resort' },
  { caminho: '/galeria', texto: 'Galeria' },
  { caminho: '/previsao', texto: 'Previsão do tempo' },
  { caminho: '/reservas', texto: 'Reservas' }
]
</script>

<template>
  <header class="sticky-top">
    <nav class="navbar navbar-expand-lg navbar-dark py-2" aria-label="Menu principal">
      <div class="container">
        <RouterLink class="navbar-brand" to="/" @click="aberto = false">
          <img :src="logo" alt="Amazônia Palace Resort" height="56" />
        </RouterLink>

        <button
          class="navbar-toggler"
          type="button"
          aria-controls="menu-resort"
          :aria-expanded="aberto"
          :aria-label="aberto ? 'Fechar menu' : 'Abrir menu'"
          @click="aberto = !aberto"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div id="menu-resort" class="collapse navbar-collapse" :class="{ show: aberto }">
          <ul class="navbar-nav ms-auto gap-lg-3">
            <li v-for="link in links" :key="link.caminho" class="nav-item">
              <RouterLink
                class="nav-link"
                exact-active-class="active"
                :to="link.caminho"
                @click="aberto = false"
              >
                {{ link.texto }}
              </RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  background-color: var(--verde-escuro);
  --bs-navbar-color: var(--creme);
  --bs-navbar-hover-color: var(--dourado);
  --bs-navbar-active-color: var(--dourado);
}

.navbar-brand img {
  width: auto;
  max-width: 175px;
  object-fit: contain;
}
</style>