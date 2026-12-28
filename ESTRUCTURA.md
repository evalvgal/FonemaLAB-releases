# Estructura de la web FonemaLAB-releases

La web és estàtica (GitHub Pages): no cal instal·lar res ni compilar.
Cal publicar-la tal com està; **no es pot obrir fent doble clic a `index.html`**
(els mòduls JS i els fragments HTML necessiten un servidor). Per provar-la en local:

    python3 -m http.server 8000      # i obrir http://localhost:8000

## Mapa de carpetes

    index.html                        Esquelet de la pàgina (capçalera, descàrregues, pestanyes, peu)
    img/
      boca.svg                        Icona de boca (favicon i logotip de la capçalera)
    partials/                         Contingut gran, carregat dins les pestanyes
      quick-guide.html                  Pestanya «Guia ràpida» (modes, veu catalana i recomanacions)
      keyboard-shortcuts.html           Pestanya «Dreceres de teclat»
      buttons.html                      Pestanya «Botons de FonemaLAB»
      license.html                      Pestanya «Llicència FonemaLAB» (Apache 2.0)
    Manual/                           PDF del manual (FonemaLAB-v1.0.0-Alpha.pdf)

    styles/
      base/
        variables.css                   Colors i variables globals
        reset.css                       Reinici i tipografia general
        accessibility.css               Focus visible i moviment reduït (es carrega l'últim)
      layout/
        header.css                      Capçalera
        page.css                        Caixa de descàrrega i contingut principal
        footer.css                      Peu de pàgina
      components/
        buttons.css                     Botons de descàrrega
        version-pill.css                Etiqueta «Última versió disponible»
        tabs.css                        Pestanyes i panells
        release-history.css             Versions antigues (filtre, llistat, paginació)
        whats-new.css                   Pestanya «Què hi ha de nou?»
        pdf-viewer.css                  Visor del manual PDF
        cards.css                       Targetes i graella de 2 columnes
        stage-blocks.css                Blocs per etapa educativa
        shortcuts-table.css             Taules de dreceres i botons i filtres amb desplegable
        filter-chips.css                Etiquetes verdes dels filtres (dreceres, botons i versions antigues)
        notice.css                      Notes i missatges d'error

    scripts/
      main.js                           Punt d'entrada: carrega parcials i arrenca els components
      config.js                         Constants (repositori, memòria cau, elements per pàgina...)
      core/
        html.js                         escapeHtml
        markdown-lite.js                Text de la release → HTML segur
        device.js                       Detecció de mòbil/tauleta
        partials.js                     Carregador dels fragments de /partials
      services/
        release-assets.js               Interpretar una release (fitxers, dates, claus de versió)
        releases-service.js             Consulta a GitHub + memòria cau
      ui/
        tabs.js                         Pestanyes (ratolí, tàctil i teclat)
        pdf-viewer.js                   Pestanya del manual PDF
        multi-select-filter.js          Filtre genèric de selecció múltiple (desplegable amb caselles)
        shortcut-filters.js             Filtre d'Activitat de la pestanya Dreceres de teclat
        button-filters.js               Filtre d'Activitat de la pestanya Botons
        icons.js                        Emojis reutilitzats (icona del botó «Codi font»)
        latest-release.js               Etiqueta de la capçalera amb l'última versió
        download-section.js             Orquestra la secció de descàrregues
        whats-new.js                    Pestanya «Què hi ha de nou?» (última versió)
        changelog.js                    Botó per descarregar el .txt de canvis d'una versió
        source-code.js                  Botó «Codi font» (.zip) compartit
        release-history/
          index.js                      Entrada del mòdul i esdeveniments
          state.js                      Estat (versions, filtre, pàgina)
          filter.js                     Desplegable de filtre
          list.js                       Llistat i paginació

## On toco si vull

| Vull...                                   | Fitxer                                                          |
|-------------------------------------------|-----------------------------------------------------------------|
| Afegir un contingut a la guia ràpida      | partials/quick-guide.html                                       |
| Afegir una drecera de teclat              | partials/keyboard-shortcuts.html (amb data-label a cada cel·la) |
| Afegir un botó a la taula de botons       | partials/buttons.html (fila amb data-zona; el filtre de zones s'actualitza sol) |
| Afegir informació legal o de llicència    | partials/license.html (enllaç al LICENSE del repositori FonemaLAB) |
| Canviar colors                            | styles/base/variables.css                                       |
| Canviar el repositori de GitHub           | scripts/config.js                                               |
| Canviar el nom del PDF del manual         | index.html (busca «Manual/»)                                    |
