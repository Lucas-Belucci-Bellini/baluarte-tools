/**
 * Entrada única do domínio — contrato v1.0.0.
 *
 * O orquestrador do Nexus não lê mais nada deste repositório além deste
 * arquivo. Tudo que o domínio publica (rotas, eventos, dependências) passa
 * por aqui — é o que impede a unificação de virar dependência invisível.
 *
 * Especificação: docs/NEXUS-CONTRATO.md no Projeto-Baluarte.
 */

export default {
  nome: 'tools',
  versao: '0.1.0',
  contrato: '1.0.0',
  natureza: 'paginas',

  /* Vazio de propósito: nada foi extraído ainda. Declarar rota cujo load
   * aponta pra arquivo inexistente seria o orquestrador prometendo tela
   * que quebra ao abrir. Cada entrada chega junto com a página dela. */
  rotas: [],

  /* O que VAI ser publicado. Existe pra que o mapa do Nexus e este
   * repositório não contem histórias diferentes enquanto o domínio
   * está vazio. */
  planejado: [
    { path: '/ferramentas', titulo: 'Ferramentas', peso: 'leve', origem: 'src/pages/ferramentas.js' },
    { path: '/editor', titulo: 'Editor de código', peso: 'leve', origem: 'src/pages/editor.js' },
    { path: '/json-studio', titulo: 'JSON Studio', peso: 'leve', origem: 'src/pages/json-studio.js' },
    { path: '/qr-studio', titulo: 'QR Studio', peso: 'leve', origem: 'src/pages/qr-studio.js' },
    { path: '/git-helper', titulo: 'Git Helper', peso: 'leve', origem: 'src/pages/git-helper.js' },
    { path: '/terminal', titulo: 'Terminal', peso: 'leve', origem: 'src/pages/terminal.js' },
    { path: '/calc-cientifica', titulo: 'Calculadora científica', peso: 'leve', origem: 'src/pages/calc-cientifica.js' },
    { path: '/calc-numerica', titulo: 'Cálculo numérico', peso: 'leve', origem: 'src/pages/calc-numerica.js' },
    { path: '/calculadoras', titulo: 'Calculadoras', peso: 'leve', origem: 'src/pages/calculadoras/' },
    { path: '/tabela-verdade', titulo: 'Tabela verdade', peso: 'leve', origem: 'src/pages/tabela-verdade.js' },
    { path: '/graficos', titulo: 'Gráficos', peso: 'leve', origem: 'src/pages/graficos.js' },
    { path: '/simbolos', titulo: 'Símbolos', peso: 'leve', origem: 'src/pages/simbolos.js' },
    { path: '/color-studio', titulo: 'Color Studio', peso: 'leve', origem: 'src/pages/color-studio.js' },
    { path: '/regex', titulo: 'Regex', peso: 'leve', origem: 'src/pages/regex.js' },
    { path: '/utilidades', titulo: 'Utilidades', peso: 'leve', origem: 'src/pages/utilidades.js' },
    { path: '/codigo', titulo: 'Código', peso: 'leve', origem: 'src/pages/codigo.js' },
    { path: '/logic-sim', titulo: 'Simulador lógico', peso: 'leve', origem: 'src/pages/logic-sim.js' },
    { path: '/portas', titulo: 'Portas lógicas', peso: 'leve', origem: 'src/pages/portas.js' },
    { path: '/morse', titulo: 'Morse', peso: 'leve', origem: 'src/pages/morse.js' },
    { path: '/tabela-periodica', titulo: 'Tabela periódica', peso: 'leve', origem: 'src/pages/tabela-periodica.js' },
    { path: '/guia-pc', titulo: 'Guia de PC', peso: 'leve', origem: 'src/pages/guia-pc.js' },
    { path: '/ocr', titulo: 'OCR', peso: 'leve', origem: 'src/pages/ocr.js' },
  ],

  /* Declarar é obrigatório: evento não declarado é acoplamento escondido. */
  eventos: {
    emite: [],
    escuta: [],
  },

  precisa: ['baluarte-core', 'baluarte-shell'],

  /** Sobe quando o módulo entra. `ctx` traz router, bus, appState, storage. */
  async iniciar(_ctx) {},

  /** Desmonta: solte listener, timer e worker. O que sobra vaza entre rotas. */
  async parar() {},
};
