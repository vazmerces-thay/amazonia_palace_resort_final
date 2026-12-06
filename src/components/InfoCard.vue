<script setup>
// Cada card recebe o título e a descrição pelo App.vue.
defineProps({
  titulo: String,
  descricao: String
})
</script>

<template>
  <article class="card h-100 shadow-sm">
    <div class="card-body p-4">
      <h3 class="card-title h5">{{ titulo }}</h3>
      <p class="card-text mb-0">{{ descricao }}</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  background-color: var(--verde);
  color: var(--creme);
  border-top: 3px solid var(--dourado);
}

.card-title {
  color: var(--dourado);
}
</style>