# Agenda Musical Lambari

Uma agenda digital para eventos musicais das CCB's do setor Lambari-MG.

A aplicação está hospedada e pode ser acessada em: [https://am-ccb-lambari.vercel.app/](https://am-ccb-lambari.vercel.app/)

## Funcionalidades

- Calendário com os ensaios locais, ensaios regionais e reuniões musicais do setor.
- Destaque do próximo evento e lista dos próximos eventos.
- Página de cada igreja com encarregados, contato, endereço e datas.
- "Como chegar" (Google Maps), "Adicionar à agenda" (arquivo .ics com lembrete) e "Compartilhar no WhatsApp".
- Feito para o celular: barra de abas embaixo e layout que se adapta ao computador.

## Como cadastrar e atualizar os eventos

Tudo fica em `src/app/data/events.data.ts`. Para cada evento:

- `diasDeEvento`: as datas, no formato `"2027-02-08T19:30:00"`.
- `diasEmFrase`: o texto que aparece na página, ex.: `"2º segunda-feira de nov/fev/mai/ago às 19:30"`.
- `descricao` (opcional): texto que aparece na página de Reuniões.

As igrejas da página "Ensaios locais" ficam em `src/app/data/localidades.data.ts`, e as fotos em `src/assets/igrejas/` (a versão pequena, usada nas listas, fica em `src/assets/igrejas/mini/`).

As cores ficam em `src/styles/cores.scss`.

## Tecnologias

- **Angular 16**
- **SCSS** (sem framework de CSS)
- **Material Design Icons** e fontes Nunito e Source Serif 4 (Google Fonts)

## Rodando localmente

1. Clonar o repositório: `git clone https://github.com/eaiigor/am-ccb-lambari.git`
2. Instalar as dependências: `cd am-ccb-lambari` e `npm install`
3. Rodar a aplicação: `npm start` e acessar `http://localhost:4200`
4. Rodar os testes: `npm test`
