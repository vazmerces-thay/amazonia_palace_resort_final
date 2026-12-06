export async function buscarPrevisao() {
// Santarém (PA) é a localização de referência para a previsão.
const parametros = new URLSearchParams({
  latitude: '-2.443',
  longitude: '-54.708',
  daily: 'temperature_2m_min,temperature_2m_max,precipitation_probability_max',
  timezone: 'auto',
  forecast_days: '5'
})

  const url = `https://api.open-meteo.com/v1/forecast?${parametros}`
  const resposta = await fetch(url)

  if (!resposta.ok) {
    throw new Error('Não foi possível consultar a previsão do tempo.')
  }

  const { daily } = await resposta.json()

  return daily.time.map((data, indice) => ({
    data,
    minima: daily.temperature_2m_min[indice],
    maxima: daily.temperature_2m_max[indice],
    chanceDeChuva: daily.precipitation_probability_max[indice]
  }))
}