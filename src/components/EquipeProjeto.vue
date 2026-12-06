<script setup>
const imagemEquipe =
  'https://i.postimg.cc/c1Kg4xkZ/Trio-de-avatares-estudantis-em-estilo-cartoon.png'

const integrantes = [
  {
    nome: 'Célio Danilo Alves Santana',
    matricula: '04213323',
    posicao: 'center'
  },
  {
    nome: 'Rafael Rodrigues Rocha e Silva',
    matricula: '04158649',
    posicao: 'right'
  },
  {
    nome: 'Thayná Vaz das Mercês',
    matricula: '04195144',
    posicao: 'left'
  }
]
</script>

<template>
  <section class="mt-5" aria-labelledby="titulo-equipe">
    <h2 id="titulo-equipe" class="mb-4">Equipe do projeto</h2>

    <ul class="row g-3 list-unstyled mb-0">
      <li
        v-for="integrante in integrantes"
        :key="integrante.matricula"
        class="col-12 col-sm-6 col-lg-4"
      >
        <article class="card h-100 shadow-sm text-center">
          <div class="card-body p-4">
            <div
              class="foto-equipe rounded-circle mx-auto mb-3"
              :style="{
                backgroundImage: `url('${imagemEquipe}')`,
                backgroundPosition: `${integrante.posicao} center`
              }"
              aria-hidden="true"
            ></div>

            <h3 class="h5 mb-1">{{ integrante.nome }}</h3>
            <p class="mb-0">Matrícula {{ integrante.matricula }}</p>
          </div>
        </article>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.foto-equipe {
  width: 112px;
  height: 112px;
  background-color: #eee;
  background-repeat: no-repeat;
  background-size: 300% 100%;
  border: 3px solid var(--dourado);
}
</style>