# Alba Dental Studio (demo)

Site demo de clínica odontológica, página única, com animação pensada pra gravar pro Instagram. Marca inventada.

## Rodar

```
npm install
npm run dev
```

## Seções (nessa ordem)

Hero (foto azul-escura + card da dentista) · números · dentes clicáveis · tratamentos por categoria · antes/depois · "Should I come in?" · primeira visita · agendamento · mapa + FAQ.

Todo botão "Book a ..." escolhe o tratamento no agendamento e rola até ele (`src/components/bookBus.js`).

## Onde mexer

- `src/data/site.js`: todo o texto, preços, fotos (IDs do Unsplash), dentista, sintomas, horários.
- `src/components/ToothRow.jsx`: os dentes em SVG (clicar seleciona, passar o mouse só destaca).
- `src/components/Booking.jsx`: agenda de 4 semanas com horários ocupados simbólicos.
- `src/index.css`: cores (`@theme`) e animações.
