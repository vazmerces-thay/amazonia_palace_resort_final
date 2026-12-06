<script setup>
const diferenciais = [
  {
    simbolo: '✈️',
    titulo: 'Fácil acesso',
    descricao: 'Perto do Aeroporto de Santarém (PA).'
  },
  {
    simbolo: '🐾',
    titulo: 'Pet friendly',
    descricao: 'Aqui, seu pet é bem-vindo.'
  },
  {
    simbolo: '💳',
    titulo: 'Pagamento facilitado',
    descricao: 'Aceitamos todos os cartões e oferecemos parcelamento.'
  }
]
</script>

<template>
  <section class="container py-4 py-md-5" aria-labelledby="titulo-diferenciais">
    <h2 id="titulo-diferenciais" class="visually-hidden">
      Diferenciais do resort
    </h2>

    <ul class="row g-3 list-unstyled mb-0">
      <li
        v-for="item in diferenciais"
        :key="item.titulo"
        class="col-12 col-md-4"
      >
        <article class="card h-100 text-center shadow-sm">
          <div class="card-body p-4">
            <span
              class="simbolo rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
              aria-hidden="true"
            >
              {{ item.simbolo }}
            </span>

            <h3 class="h5 mb-2">{{ item.titulo }}</h3>
            <p class="mb-0">{{ item.descricao }}</p>
          </div>
        </article>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.simbolo {
  width: 64px;
  height: 64px;
  background-color: var(--creme);
  border: 2px solid var(--dourado);
  font-size: 1.75rem;
}
</style>