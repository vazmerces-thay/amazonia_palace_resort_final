# Amazônia Palace Resort

O Amazônia Palace Resort é um projeto acadêmico da disciplina de Front-End Frameworks. O site reúne informações sobre a hospedagem para ajudar viajantes a conhecer o resort, consultar a previsão para Santarém (PA) e simular uma estadia.

[Abra o projeto no StackBlitz](https://stackblitz.com/edit/vitejs-vite-8smr8ssj)

## Páginas

| Rota | Página | Funcionalidade |
| --- | --- | --- |
| `/` | Início | Apresenta o resort, seus diferenciais e o acesso à simulação. |
| `/resort` | O Resort | Reúne a apresentação institucional, as comodidades e a equipe do projeto. |
| `/galeria` | Galeria | Exibe fotos do resort em uma grade responsiva. |
| `/previsao` | Previsão do tempo | Permite consultar a previsão para Santarém (PA) e selecionar um dos próximos cinco dias. |
| `/reservas` | Reservas | Simula uma reserva com datas, quantidade de hóspedes e crianças, opção de transfer e e-mail. |

A reserva é uma simulação no navegador. O formulário valida se a saída é posterior à entrada e exibe o resultado na tela.

## Tecnologias

- **Vue 3 e Vite** para desenvolver e executar a aplicação.
- **Bootstrap 5.3**, carregado via CDN no `index.html`, para o menu, a grade responsiva, os cards e o formulário.
- **Vue Router 4** para organizar a aplicação como uma SPA. O menu usa `RouterLink` e o `App.vue` exibe a página atual com `RouterView`.
- **Open-Meteo** para consultar a previsão do tempo.

## Previsão do tempo

A página consulta a API Open-Meteo com uma requisição HTTP **GET**. O serviço em `src/services/previsao.js` envia as coordenadas de Santarém (PA), lê a resposta JSON e organiza os valores por dia. São exibidas a temperatura mínima, a máxima e a probabilidade de chuva.

O componente usa `v-for` para listar os dias, `v-model` para acompanhar a data escolhida e `computed` para buscar os valores correspondentes. A mudança de dia usa a previsão já recebida. A página também trata carregamento, erro com opção de tentar novamente e ausência de resultados.

**Endpoint utilizado**

```text
GET https://api.open-meteo.com/v1/forecast
```

[Documentação da Open-Meteo](https://open-meteo.com/en/docs)

## Como executar localmente

Com Node.js e npm instalados, abra um terminal na pasta do projeto e execute:

```bash
npm install
npm run dev
```

Abra o endereço informado pelo Vite no terminal. Para gerar a versão de produção e conferi-la localmente, execute:

```bash
npm run build
npm run preview
```

## Organização do código

| Caminho | Responsabilidade |
| --- | --- |
| `index.html` | Entrada HTML e carregamento do Bootstrap via CDN. |
| `src/main.js` | Inicialização do Vue e registro do roteador. |
| `src/App.vue` | Estrutura comum com menu, página da rota atual e rodapé. |
| `src/components/` | Componentes de menu, rodapé, comodidades, formulário, diferenciais e equipe. |
| `src/views/` | Componentes das páginas. |
| `src/router/index.js` | Configuração das rotas. |
| `src/services/previsao.js` | Requisição e organização dos dados meteorológicos. |
| `src/style.css` | Estilos globais e identidade visual verde e dourada. |

## Evolução do projeto

1. **Interface responsiva.** A versão inicial reunia o conteúdo em uma página com navegação por seções. O Bootstrap ajudou a adaptar o menu, os cards e os campos do formulário a diferentes larguras de tela.
2. **Navegação entre páginas.** O Vue Router organizou o conteúdo em rotas. O menu e o rodapé permanecem visíveis enquanto o conteúdo central troca.
3. **Integração com API.** A Open-Meteo acrescentou a previsão para Santarém e a seleção reativa do dia.
4. **Revisão final.** O grupo melhorou o retorno do formulário, adicionou os diferenciais na página inicial e apresentou a equipe na página O Resort.

## Equipe

- Célio Danilo Alves Santana
- Rafael Rodrigues Rocha e Silva
- Thayná Vaz das Mercês
