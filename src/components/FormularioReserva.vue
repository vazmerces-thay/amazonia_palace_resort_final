<script setup>
import { ref } from 'vue'

const entrada = ref('')
const saida = ref('')
const hospedes = ref(1)
const criancas = ref(0)
const transfer = ref('Não')
const email = ref('')
const mensagem = ref('')
const erro = ref(false)

function reservar() {
  erro.value = saida.value <= entrada.value

  mensagem.value = erro.value
    ? 'A data de saída deve ser posterior à data de entrada.'
    : 'Simulação de reserva concluída com os dados informados.'
}
</script>

<template>
  <div class="card shadow-sm">
    <div class="card-body p-3 p-md-5">
      <h2 class="mb-4">Reserve sua experiência</h2>

      <form class="row g-3" @submit.prevent="reservar" @input="mensagem = ''">
        <div class="col-12 col-md-6">
          <label for="entrada" class="form-label">Data de entrada</label>
          <input id="entrada" v-model="entrada" type="date" class="form-control" required />
        </div>

        <div class="col-12 col-md-6">
          <label for="saida" class="form-label">Data de saída</label>
          <input id="saida" v-model="saida" type="date" class="form-control" required />
        </div>

        <div class="col-12 col-md-6">
          <label for="hospedes" class="form-label">Hóspedes</label>
          <input
            id="hospedes"
            v-model.number="hospedes"
            type="number"
            class="form-control"
            min="1"
            required
          />
        </div>

        <div class="col-12 col-md-6">
          <label for="criancas" class="form-label">Crianças</label>
          <input
            id="criancas"
            v-model.number="criancas"
            type="number"
            class="form-control"
            min="0"
            required
          />
        </div>

        <div class="col-12 col-md-6">
          <label for="transfer" class="form-label">Transfer</label>
          <select id="transfer" v-model="transfer" class="form-select">
            <option>Não</option>
            <option>Sim</option>
          </select>
        </div>

        <div class="col-12 col-md-6">
          <label for="email" class="form-label">E-mail</label>
          <input
            id="email"
            v-model.trim="email"
            type="email"
            class="form-control"
            autocomplete="email"
            required
          />
        </div>

        <div class="col-12">
          <button type="submit" class="btn btn-resort fw-semibold">
            Simular reserva
          </button>
        </div>
      </form>

      <p
        v-if="mensagem"
        class="alert mt-3 mb-0"
        :class="erro ? 'alert-danger' : 'alert-success'"
        role="status"
      >
        {{ mensagem }}
      </p>
    </div>
  </div>
</template>