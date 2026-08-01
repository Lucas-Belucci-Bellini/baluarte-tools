# Inventário de migração — baluarte-tools

> Gerado em 2026-08-01 a partir de `Lucas-Belucci-Bellini/Projeto-Baluarte`.
> **100 arquivos** em 95 grupos.

Esta lista não é um chute: cada padrão abaixo foi expandido contra a árvore real do
monólito por `gerar-nexus.py` (em `baluarte-docs`), que aborta se um padrão não casar
com nada. Se um arquivo sumiu do monólito, a próxima geração falha em vez de mentir.

O que a lista **não** garante: que o recorte por domínio esteja perfeito. Alguns
arquivos servem a dois domínios e a fronteira final só aparece quando a extração
acontecer de verdade. Divergiu? Corrija na tabela do gerador, não à mão aqui.

## Ordem de trabalho

1. Extrair os arquivos abaixo do monólito preservando o histórico (`git filter-repo`
   ou `git subtree`), não copiar e colar.
2. Ajustar os imports que atravessam a fronteira do domínio — cada um deles é uma
   dependência que precisa aparecer no `contrato.json`.
3. Fazer o domínio rodar isolado.
4. Registrar no orquestrador e validar no navegador.
5. Só então remover a cópia antiga do monólito.

## Arquivos mapeados

### `src/pages/ferramentas.js`

- `src/pages/ferramentas.js`

### `src/pages/editor.js`

- `src/pages/editor.js`

### `src/pages/json-studio.js`

- `src/pages/json-studio.js`

### `src/pages/qr-studio.js`

- `src/pages/qr-studio.js`

### `src/pages/git-helper.js`

- `src/pages/git-helper.js`

### `src/pages/terminal.js`

- `src/pages/terminal.js`

### `src/pages/calc-cientifica.js`

- `src/pages/calc-cientifica.js`

### `src/pages/calc-numerica.js`

- `src/pages/calc-numerica.js`

### `src/pages/calculadoras/*.js`

- `src/pages/calculadoras/conversores.js`
- `src/pages/calculadoras/engenharia.js`
- `src/pages/calculadoras/estatistica.js`
- `src/pages/calculadoras/financeira.js`
- `src/pages/calculadoras/index.js`
- `src/pages/calculadoras/saude.js`

### `src/pages/tabela-verdade.js`

- `src/pages/tabela-verdade.js`

### `src/pages/tabela-periodica.js`

- `src/pages/tabela-periodica.js`

### `src/pages/graficos.js`

- `src/pages/graficos.js`

### `src/pages/simbolos.js`

- `src/pages/simbolos.js`

### `src/pages/color-studio.js`

- `src/pages/color-studio.js`

### `src/pages/regex.js`

- `src/pages/regex.js`

### `src/pages/logic-sim.js`

- `src/pages/logic-sim.js`

### `src/pages/portas.js`

- `src/pages/portas.js`

### `src/pages/morse.js`

- `src/pages/morse.js`

### `src/pages/ocr.js`

- `src/pages/ocr.js`

### `src/pages/find.js`

- `src/pages/find.js`

### `src/pages/utilidades.js`

- `src/pages/utilidades.js`

### `src/pages/apis.js`

- `src/pages/apis.js`

### `src/pages/codigo.js`

- `src/pages/codigo.js`

### `src/pages/gerar-codigo.js`

- `src/pages/gerar-codigo.js`

### `src/pages/jogos.js`

- `src/pages/jogos.js`

### `src/pages/batalha-naval.js`

- `src/pages/batalha-naval.js`

### `src/pages/guia-pc.js`

- `src/pages/guia-pc.js`

### `src/pages/baixar.js`

- `src/pages/baixar.js`

### `src/pages/mapa.js`

- `src/pages/mapa.js`

### `src/pages/triangulacao.js`

- `src/pages/triangulacao.js`

### `src/pages/radar.js`

- `src/pages/radar.js`

### `src/pages/visao.js`

- `src/pages/visao.js`

### `src/pages/comms.js`

- `src/pages/comms.js`

### `src/utils/calc-engine.js`

- `src/utils/calc-engine.js`

### `src/utils/chart-engine.js`

- `src/utils/chart-engine.js`

### `src/utils/editor-engine.js`

- `src/utils/editor-engine.js`

### `src/utils/editor-autocomplete.js`

- `src/utils/editor-autocomplete.js`

### `src/utils/syntax-highlight.js`

- `src/utils/syntax-highlight.js`

### `src/utils/terminal-engine.js`

- `src/utils/terminal-engine.js`

### `src/utils/logic-parser.js`

- `src/utils/logic-parser.js`

### `src/utils/logic-sim-engine.js`

- `src/utils/logic-sim-engine.js`

### `src/utils/qr-encoder.js`

- `src/utils/qr-encoder.js`

### `src/utils/triangulation.js`

- `src/utils/triangulation.js`

### `src/utils/radar-dsp.js`

- `src/utils/radar-dsp.js`

### `src/utils/radar-source.js`

- `src/utils/radar-source.js`

### `src/utils/radar-tracker.js`

- `src/utils/radar-tracker.js`

### `src/utils/geo-tracker.js`

- `src/utils/geo-tracker.js`

### `src/utils/maplibre-loader.js`

- `src/utils/maplibre-loader.js`

### `src/utils/players-engine.js`

- `src/utils/players-engine.js`

### `src/data/editor-langs.js`

- `src/data/editor-langs.js`

### `src/data/editor-snippets.js`

- `src/data/editor-snippets.js`

### `src/data/logic-circuits.js`

- `src/data/logic-circuits.js`

### `src/data/logic-gates.js`

- `src/data/logic-gates.js`

### `src/data/terminal-commands.js`

- `src/data/terminal-commands.js`

### `src/data/morse-code.js`

- `src/data/morse-code.js`

### `src/styles/ferramentas.css`

- `src/styles/ferramentas.css`

### `src/styles/editor.css`

- `src/styles/editor.css`

### `src/styles/json-studio.css`

- `src/styles/json-studio.css`

### `src/styles/qr-studio.css`

- `src/styles/qr-studio.css`

### `src/styles/git-helper.css`

- `src/styles/git-helper.css`

### `src/styles/terminal.css`

- `src/styles/terminal.css`

### `src/styles/calc.css`

- `src/styles/calc.css`

### `src/styles/calculadoras.css`

- `src/styles/calculadoras.css`

### `src/styles/tabela-verdade.css`

- `src/styles/tabela-verdade.css`

### `src/styles/graficos.css`

- `src/styles/graficos.css`

### `src/styles/simbolos.css`

- `src/styles/simbolos.css`

### `src/styles/color-studio.css`

- `src/styles/color-studio.css`

### `src/styles/regex.css`

- `src/styles/regex.css`

### `src/styles/logic-sim.css`

- `src/styles/logic-sim.css`

### `src/styles/portas.css`

- `src/styles/portas.css`

### `src/styles/morse.css`

- `src/styles/morse.css`

### `src/styles/ocr.css`

- `src/styles/ocr.css`

### `src/styles/find.css`

- `src/styles/find.css`

### `src/styles/utilidades.css`

- `src/styles/utilidades.css`

### `src/styles/apis.css`

- `src/styles/apis.css`

### `src/styles/codigo.css`

- `src/styles/codigo.css`

### `src/styles/gerar-codigo.css`

- `src/styles/gerar-codigo.css`

### `src/styles/jogos.css`

- `src/styles/jogos.css`

### `src/styles/batalha-naval.css`

- `src/styles/batalha-naval.css`

### `src/styles/baixar.css`

- `src/styles/baixar.css`

### `src/styles/mapa.css`

- `src/styles/mapa.css`

### `src/styles/triangulacao.css`

- `src/styles/triangulacao.css`

### `src/styles/radar.css`

- `src/styles/radar.css`

### `src/styles/visao.css`

- `src/styles/visao.css`

### `src/styles/comms.css`

- `src/styles/comms.css`

### `src/styles/fase17.css`

- `src/styles/fase17.css`

### `src/styles/fase18.css`

- `src/styles/fase18.css`

### `src/styles/fase19.css`

- `src/styles/fase19.css`

### `src/styles/fase21.css`

- `src/styles/fase21.css`

### `src/data/periodic.js`

- `src/data/periodic.js`

### `src/data/symbols.js`

- `src/data/symbols.js`

### `src/data/jogos.js`

- `src/data/jogos.js`

### `src/data/code-quest.js`

- `src/data/code-quest.js`

### `src/data/git-helper.js`

- `src/data/git-helper.js`

### `src/data/camadas-mapa.js`

- `src/data/camadas-mapa.js`

## Dependências declaradas

- `baluarte-core`
- `baluarte-shell`

## Domínios que dependem deste

— nenhum
