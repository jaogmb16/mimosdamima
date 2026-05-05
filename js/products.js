/**
 * MIMOS DA MIMA — Dados dos Produtos
 * js/products.js
 *
 * IMAGENS: Arquivos na pasta assets/img/
 */

const PRODUTOS = [
  // ── BOLOS ────────────────────────────────────────────────
  {
    id: 1,
    nome: "Fatia de Bolo de Chocolate",
    descricao: "Massa fofinha de chocolate com recheio de mousse cremosa, servida em pote individual",
    preco: 22.00,
    imagem_url: "assets/img/fatiadebolo.jpg",
    emoji: "🍫",
    categoria: "Bolos",
    isFeatured: false
  },
  {
    id: 2,
    nome: "Fatia Red Velvet com Morango",
    descricao: "Bolo Red Velvet com camadas de cream cheese e morango fresco — leveza e sabor em cada garfada",
    preco: 26.00,
    imagem_url: "assets/img/fatiasdebolo.jpg",
    emoji: "🍓",
    categoria: "Bolos",
    isFeatured: true
  },
  {
    id: 3,
    nome: "Rocambole de Doce de Leite",
    descricao: "Pão de ló fofinho enrolado com doce de leite artesanal e uva-passa, polvilhado de açúcar",
    preco: 59.90,
    imagem_url: "assets/img/rocambole.png",
    emoji: "🌀",
    categoria: "Bolos",
    isFeatured: false
  },

  // ── DOCES ────────────────────────────────────────────────
  {
    id: 4,
    nome: "Brigadeiro de Limão",
    descricao: "Brigadeiro artesanal decorado em formato de limãozinho, com cobertura amarela e folhinha de açúcar",
    preco: 6.00,
    imagem_url: "assets/img/docinho1.jpg",
    emoji: "🍋",
    categoria: "Doces",
    isFeatured: true
  },
  {
    id: 5,
    nome: "Brigadeiro Gourmet",
    descricao: "Brigadeiro de chocolate meio amargo com granulado crocante e recheio cremoso — tradicional reinventado",
    preco: 6.00,
    imagem_url: "assets/img/docinho2.jpg",
    emoji: "🍫",
    categoria: "Doces",
    isFeatured: false
  },
  {
    id: 6,
    nome: "Morango do Amor Premium",
    descricao: "Morango fresco coberto de chocolate belga com selo dourado da Mimos da Mima — um presentão!",
    preco: 14.00,
    imagem_url: "assets/img/morangodoamor.png",
    emoji: "🍓",
    categoria: "Doces",
    isFeatured: true
  },
  {
    id: 7,
    nome: "Morango no Pote",
    descricao: "Morango jumbo banhado em chocolate vermelho, embalado em pote individual para presentes",
    preco: 12.00,
    imagem_url: "assets/img/morangodoamor2.jpg",
    emoji: "🍓",
    categoria: "Doces",
    isFeatured: false
  },

  // ── COPINHOS ─────────────────────────────────────────────
  {
    id: 8,
    nome: "Copo da Felicidade",
    descricao: "Camadas de mousse de chocolate, creme e chantilly com morango — irresistível em cada colherada",
    preco: 18.00,
    imagem_url: "assets/img/copodafelicidade.jpg",
    emoji: "🥛",
    categoria: "Copinhos",
    isFeatured: true
  },
  {
    id: 9,
    nome: "Copo da Felicidade Especial",
    descricao: "Versão premium em embalagem lacrada com fruta e calda, perfeita para presentear ou adiar",
    preco: 22.00,
    imagem_url: "assets/img/copodafelicidade2.jpg",
    emoji: "🥛",
    categoria: "Copinhos",
    isFeatured: false
  },

  // ── ESPECIAIS ─────────────────────────────────────────────
  {
    id: 10,
    nome: "Panetone Artesanal",
    descricao: "Panetone recheado com gotas de chocolate belga, massa macia e irresistível — sabor de festa!",
    preco: 49.90,
    imagem_url: "assets/img/panetone.jpg",
    emoji: "🎄",
    categoria: "Especiais",
    isFeatured: false
  }
];

// Categorias únicas para os filtros
const CATEGORIAS = ["Todos", ...new Set(PRODUTOS.map(p => p.categoria))];

// Destaques para o carrossel — produtos marcados como isFeatured
const DESTAQUES = PRODUTOS.filter(p => p.isFeatured);

export { PRODUTOS, CATEGORIAS, DESTAQUES };
