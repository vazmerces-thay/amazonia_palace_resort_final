<script setup>
import { computed, onMounted, ref } from 'vue'
import { buscarPrevisao } from '../services/previsao.js'

const dias = ref([])
const dataSelecionada = ref('')
const carregando = ref(true)
const erro = ref('')

const diaSelecionado = computed(() =>
  dias.value.find((dia) => dia.data === dataSelecionada.value)
)

const formatoData = new Intl.DateTimeFormat('pt-BR', {
  weekday: 'long',
  day: '2-digit',
  month: '2-digit',
  timeZone: 'UTC'
})

function formatarData(data) {
  return formatoData.format(new Date(`${data}T00:00:00Z`))
}

async function carregarPrevisao() {
  carregando.value = true
  erro.value = ''

  try {
    dias.value = await buscarPrevisao()
    dataSelecionada.value = dias.value[0]?.data ?? ''
  } catch {
    erro.value = 'Não foi possível carregar a previsão. Tente novamente.'
  } finally {
    carregando.value = false
  }
}

onMounted(carregarPrevisao)
</script>

<template>
  <section class="container py-5" aria-labelledby="titulo-previsao">
    <h1 id="titulo-previsao" class="mb-3">Previsão do tempo</h1>
    <p class="mb-4">
    Consulte a previsão para Santarém (PA), localização de referência do resort.
  </p>

    <p v-if="carregando" role="status">Carregando previsão…</p>

    <div v-else-if="erro" class="alert alert-warning">
      <p role="alert">{{ erro }}</p>
      <button type="button" class="btn btn-resort" @click="carregarPrevisao">
        Tentar novamente
      </button>
    </div>

    <div v-else-if="dias.length" class="card shadow-sm">
      <div class="card-body p-3 p-md-4">
        <label for="dia-previsao" class="form-label">Escolha um dia</label>

        <select id="dia-previsao" v-model="dataSelecionada" class="form-select">
          <option v-for="dia in dias" :key="dia.data" :value="dia.data">
            {{ formatarData(dia.data) }}
          </option>
        </select>

        <dl v-if="diaSelecionado" class="row g-3 mt-2 mb-0" aria-live="polite">
          <div class="col-12 col-sm-4">
            <dt>Temperatura mínima</dt>
            <dd class="mb-0">{{ diaSelecionado.minima ?? '—' }} °C</dd>
          </div>

          <div class="col-12 col-sm-4">
            <dt>Temperatura máxima</dt>
            <dd class="mb-0">{{ diaSelecionado.maxima ?? '—' }} °C</dd>
          </div>

          <div class="col-12 col-sm-4">
            <dt>Probabilidade de chuva</dt>
            <dd class="mb-0">
              {{ diaSelecionado.chanceDeChuva == null ? 'Indisponível' : `${diaSelecionado.chanceDeChuva}%` }}
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <p v-else class="alert alert-info">Nenhum dia de previsão disponível.</p>

    <p class="small mt-3 mb-0">Fonte dos dados meteorológicos: Open-Meteo.</p>
  </section>
</template>