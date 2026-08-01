# baluarte-tools

Domínio do [Projeto Nexus Baluarte](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte).

**Responsabilidade:** Ferramentas técnicas de uso geral: editor, terminal, calculadoras, conversores, geradores e utilitários.

**Estado:** `vazio` — nada foi extraído ainda. Enquanto este domínio não
estiver `estavel`, **a versão que vale é a do Projeto-Baluarte**.

---

## Rotas planejadas

Ainda não publicadas — `baluarte.module.js` declara `rotas: []` porque nada
foi extraído. Cada uma entra junto com a página, uma por vez.

| Rota | Página | Origem no monólito | Peso |
|---|---|---|---|
| `/ferramentas` | Ferramentas | `src/pages/ferramentas.js` | leve |
| `/editor` | Editor de código | `src/pages/editor.js` | leve |
| `/json-studio` | JSON Studio | `src/pages/json-studio.js` | leve |
| `/qr-studio` | QR Studio | `src/pages/qr-studio.js` | leve |
| `/git-helper` | Git Helper | `src/pages/git-helper.js` | leve |
| `/terminal` | Terminal | `src/pages/terminal.js` | leve |
| `/calc-cientifica` | Calculadora científica | `src/pages/calc-cientifica.js` | leve |
| `/calc-numerica` | Cálculo numérico | `src/pages/calc-numerica.js` | leve |
| `/calculadoras` | Calculadoras | `src/pages/calculadoras/` | leve |
| `/tabela-verdade` | Tabela verdade | `src/pages/tabela-verdade.js` | leve |
| `/graficos` | Gráficos | `src/pages/graficos.js` | leve |
| `/simbolos` | Símbolos | `src/pages/simbolos.js` | leve |
| `/color-studio` | Color Studio | `src/pages/color-studio.js` | leve |
| `/regex` | Regex | `src/pages/regex.js` | leve |
| `/utilidades` | Utilidades | `src/pages/utilidades.js` | leve |
| `/codigo` | Código | `src/pages/codigo.js` | leve |
| `/logic-sim` | Simulador lógico | `src/pages/logic-sim.js` | leve |
| `/portas` | Portas lógicas | `src/pages/portas.js` | leve |
| `/morse` | Morse | `src/pages/morse.js` | leve |
| `/tabela-periodica` | Tabela periódica | `src/pages/tabela-periodica.js` | leve |
| `/guia-pc` | Guia de PC | `src/pages/guia-pc.js` | leve |
| `/ocr` | OCR | `src/pages/ocr.js` | leve |

> `peso: pesado` = só carrega no app desktop (`window.baluarte.native`);
> na web vira teaser "abre no app". Regra do mega-plano #238.

## O que vem do monólito

Arquivos que este domínio herda na extração:

- `src/pages/ferramentas.js`
- `src/pages/editor.js`
- `src/pages/json-studio.js`
- `src/pages/qr-studio.js`
- `src/pages/git-helper.js`
- `src/pages/terminal.js`
- `src/pages/calc-cientifica.js`
- `src/pages/calc-numerica.js`
- `src/pages/calculadoras/`
- `src/pages/tabela-verdade.js`
- `src/pages/graficos.js`
- `src/pages/simbolos.js`
- `src/pages/color-studio.js`
- `src/pages/regex.js`
- `src/pages/utilidades.js`
- `src/pages/codigo.js`
- `src/pages/logic-sim.js`
- `src/pages/portas.js`
- `src/pages/morse.js`
- `src/pages/tabela-periodica.js`
- `src/pages/guia-pc.js`
- `src/pages/ocr.js`
- `src/utils/editor-engine.js`
- `src/utils/editor-autocomplete.js`
- `src/utils/terminal-engine.js`
- `src/utils/calc-engine.js`
- `src/utils/chart-engine.js`
- `src/utils/logic-parser.js`
- `src/utils/logic-sim-engine.js`
- `src/utils/qr-encoder.js`
- `src/utils/syntax-highlight.js`
- `src/utils/vfs.js`

## Contrato

Implementa o **contrato v1.0.0**
([`docs/NEXUS-CONTRATO.md`](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte/blob/main/docs/NEXUS-CONTRATO.md)).
Entrada única: [`baluarte.module.js`](baluarte.module.js) — o orquestrador não
lê mais nada daqui.

- **Precisa:** `baluarte-core`, `baluarte-shell`
- **Não importa outro domínio direto.** Só o `core` e o contrato.

`npm run verificar` valida o manifesto contra o contrato — e roda no CI.

## Rodar

```bash
npm install
npm run verificar    # o manifesto bate com o contrato?
```

## Regras herdadas

- **JS puro (ES2022)**, sem TypeScript e sem framework. Vite só empacota.
- **Tokens primeiro:** nada de hex ou px solto — sempre `variables.css`.
- **Por feature:** branch própria → commit → PR draft → merge com CI verde.
- **Validar no navegador**, não só no build.
- **Número sem fonte não entra.** O que não foi medido aparece como ausente,
  nunca como zero.
