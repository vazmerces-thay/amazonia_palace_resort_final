<script setup>
const fotos = [
  { src: 'https://i.postimg.cc/7Z8JLV6Y/Piscina.png', alt: 'Piscina do resort' },
  { src: 'https://i.postimg.cc/FH5kKZRK/Quarto.png', alt: 'Quarto do resort' },
  { src: 'https://i.postimg.cc/P5svq4xN/Rio.png', alt: 'Vista do rio' },
  { src: 'https://i.postimg.cc/y843NPd1/Hotel.png', alt: 'Vista do hotel' },
  { src: 'https://i.postimg.cc/t4Qng5Tj/Banheiro.png', alt: 'Banheiro da acomodação' }
]
</script>

<template>
  <section class="container py-5" aria-labelledby="titulo-galeria">
    <h1 id="titulo-galeria" class="mb-4">Galeria</h1>

    <div class="row g-3">
      <div
        v-for="foto in fotos"
        :key="foto.src"
        class="col-12 col-sm-6 col-lg-4"
      >
        <img
          :src="foto.src"
          :alt="foto.alt"
          class="foto img-fluid rounded"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.foto {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background-color: #e5e7df;
}
</style>