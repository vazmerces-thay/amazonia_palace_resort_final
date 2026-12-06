<script setup>
import InfoCard from '../components/InfoCard.vue'
import EquipeProjeto from '../components/EquipeProjeto.vue'

const comodidades = [
  {
    titulo: 'Hospedagem Premium',
    descricao: 'Chalés luxuosos com vista para o lago.'
  },
  {
    titulo: 'Spa Amazônico',
    descricao: 'Massagens e terapias naturais.'
  },
  {
    titulo: 'Piscina Infinita',
    descricao: 'Vista para o lago e bar molhado.'
  },
  {
    titulo: 'Gastronomia Amazônica',
    descricao: 'Sabores locais e menu gourmet.'
  }
]
</script>

<template>
  <div class="container py-5">
    <section class="mb-5" aria-labelledby="titulo-resort">
      <h1 id="titulo-resort" class="mb-3">O Resort</h1>

      <p class="lead">
        O Amazônia Palace Resort é o primeiro hotel-resort totalmente integrado à natureza,
        oferecendo uma experiência única em meio à floresta amazônica. Aqui, cada detalhe foi
        pensado para proporcionar conforto, tranquilidade e conexão com o ambiente natural.
        Nosso serviço de transfer exclusivo garante uma chegada prática e segura, levando você
        diretamente ao coração da Amazônia.
      </p>

      <p class="lead mb-0">
        Chalés sofisticados, gastronomia regional, atividades ao ar livre e experiências
        sensoriais fazem parte da nossa essência. No Amazônia Palace Resort, você vive dias de
        descanso, contemplação e bem-estar, cercado pela maior floresta tropical do mundo.
      </p>
    </section>

    <section aria-labelledby="titulo-comodidades">
      <h2 id="titulo-comodidades" class="mb-4">Comodidades</h2>

      <div class="row g-3">
        <div
          v-for="item in comodidades"
          :key="item.titulo"
          class="col-12 col-md-6 col-lg-3"
        >
          <InfoCard :titulo="item.titulo" :descricao="item.descricao" />
        </div>
      </div>
    </section>

    <EquipeProjeto />
  </div>
</template>