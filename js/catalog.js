/**
 * DOÇURA A DOIS — Catálogo de Produtos
 * js/catalog.js
 */

import { PRODUTOS, CATEGORIAS } from './products.js';
import { adicionarAoCarrinho } from './cart.js';
import { showToast } from './utils.js';

let categoriaAtiva = 'Todos';
let termoBusca = '';

// ── Renderização dos Filtros ──────────────────
function renderizarFiltros() {
  const container = document.getElementById('catalog-filters');
  if (!container) return;

  container.innerHTML = CATEGORIAS.map(cat => `
    <button
      class="filter-btn ${cat === categoriaAtiva ? 'active' : ''}"
      data-categoria="${cat}"
      aria-pressed="${cat === categoriaAtiva}"
    >${cat}</button>
  `).join('');

  container.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      categoriaAtiva = btn.dataset.categoria;
      renderizarFiltros();
      renderizarProdutos();
    });
  });
}

// ── Filtragem ─────────────────────────────────
function getProdutosFiltrados() {
  return PRODUTOS.filter(p => {
    const filtroCat = categoriaAtiva === 'Todos' || p.categoria === categoriaAtiva;
    const filtroTexto = termoBusca === '' ||
      p.nome.toLowerCase().includes(termoBusca) ||
      p.descricao.toLowerCase().includes(termoBusca) ||
      p.categoria.toLowerCase().includes(termoBusca);
    return filtroCat && filtroTexto;
  });
}

// ── Criação de Card ───────────────────────────
function criarCard(produto) {
  const card = document.createElement('div');
  card.className = 'product-card reveal';
  card.setAttribute('data-id', produto.id);

  card.innerHTML = `
    ${produto.isFeatured ? '<span class="product-badge">Destaque</span>' : ''}
    <div class="product-img-wrap">
      <img
        src="${produto.imagem_url}"
        alt="${produto.nome}"
        loading="lazy"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'"
      />
      <div class="product-img-placeholder" style="display:none;"></div>
      <button class="product-quick-add" data-id="${produto.id}" aria-label="Adicionar ${produto.nome}">
        + Adicionar ao carrinho
      </button>
    </div>
    <div class="product-info">
      <span class="product-category">${produto.categoria}</span>
      <h3 class="product-name">${produto.nome}</h3>
      <p class="product-desc">${produto.descricao}</p>
      <div class="product-footer">
        <span class="product-price">R$ ${produto.preco.toFixed(2).replace('.', ',')}</span>
        <button class="product-add-btn" data-id="${produto.id}" aria-label="Adicionar ${produto.nome} ao carrinho">+</button>
      </div>
    </div>
  `;

  // Clique no card abre detalhe (futuro) — por enquanto adiciona ao carrinho
  const addBtns = card.querySelectorAll('[data-id]');
  addBtns.forEach(btn => {
    if (btn.tagName === 'BUTTON') {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        adicionarAoCarrinho(produto.id);
        showToast(`${produto.nome} adicionado ao carrinho!`);
      });
    }
  });

  return card;
}

// ── Renderização do Grid ──────────────────────
function renderizarProdutos() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;

  const produtos = getProdutosFiltrados();

  // Anima saída dos cards existentes
  const cardsExistentes = grid.querySelectorAll('.product-card');
  cardsExistentes.forEach(c => c.classList.add('hiding'));

  setTimeout(() => {
    grid.innerHTML = '';

    if (produtos.length === 0) {
      grid.innerHTML = `
        <div class="catalog-empty">
          <div class="catalog-empty-icon">🔍</div>
          <h3>Nenhum produto encontrado</h3>
          <p>Tente outra categoria ou termo de busca</p>
        </div>
      `;
      return;
    }

    produtos.forEach((produto, i) => {
      const card = criarCard(produto);
      // Delay escalonado na entrada
      card.style.transitionDelay = `${i * 50}ms`;
      grid.appendChild(card);

      // IntersectionObserver para fade-in
      requestAnimationFrame(() => {
        observarCard(card);
      });
    });
  }, 200);
}

// ── IntersectionObserver para cards ──────────
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

function observarCard(el) {
  observer.observe(el);
}

// ── Busca (integração com search bar do Hero) ─
function setTermoBusca(termo) {
  termoBusca = termo.toLowerCase().trim();
  categoriaAtiva = 'Todos';
  renderizarFiltros();
  renderizarProdutos();

  // Rola até o catálogo
  const catalogSection = document.getElementById('catalogo');
  if (catalogSection) {
    catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ── Init ──────────────────────────────────────
function initCatalog() {
  renderizarFiltros();
  renderizarProdutos();

  // Conecta a barra de busca do Hero
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');

  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') setTermoBusca(searchInput.value);
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      setTermoBusca(searchInput?.value || '');
    });
  }
}

export { initCatalog, setTermoBusca };
