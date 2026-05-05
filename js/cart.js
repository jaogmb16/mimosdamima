/**
 * DOÇURA A DOIS — Carrinho de Compras
 * js/cart.js
 */

import { PRODUTOS } from './products.js';

// Estado do carrinho (inicia do localStorage se disponível)
let cartItems = carregarCarrinho();

// Callbacks para quando o carrinho muda
const listeners = [];

/** Registra um callback para mudanças no carrinho */
function onCartChange(fn) {
  listeners.push(fn);
}

function notificarMudanca() {
  salvarCarrinho();
  listeners.forEach(fn => fn(cartItems));
}

// ── Persistência ─────────────────────────────
function salvarCarrinho() {
  try {
    localStorage.setItem('docura_cart', JSON.stringify(cartItems));
  } catch (e) {
    console.warn('Não foi possível salvar o carrinho:', e);
  }
}

function carregarCarrinho() {
  try {
    const saved = localStorage.getItem('docura_cart');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
}

// ── Ações do Carrinho ─────────────────────────
function adicionarAoCarrinho(produtoId) {
  const produto = PRODUTOS.find(p => p.id === produtoId);
  if (!produto) return false;

  const itemExistente = cartItems.find(i => i.id === produtoId);

  if (itemExistente) {
    itemExistente.quantidade += 1;
  } else {
    cartItems.push({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      imagem_url: produto.imagem_url,
      emoji: produto.emoji,
      quantidade: 1
    });
  }

  notificarMudanca();
  return true;
}

function removerDoCarrinho(produtoId) {
  cartItems = cartItems.filter(i => i.id !== produtoId);
  notificarMudanca();
}

function atualizarQuantidade(produtoId, quantidade) {
  const item = cartItems.find(i => i.id === produtoId);
  if (!item) return;

  if (quantidade <= 0) {
    removerDoCarrinho(produtoId);
    return;
  }

  item.quantidade = quantidade;
  notificarMudanca();
}

function limparCarrinho() {
  cartItems = [];
  notificarMudanca();
}

// ── Getters ───────────────────────────────────
function getItens() {
  return [...cartItems];
}

function getTotalItens() {
  return cartItems.reduce((acc, i) => acc + i.quantidade, 0);
}

function getTotalPreco() {
  return cartItems.reduce((acc, i) => acc + (i.preco * i.quantidade), 0);
}

function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ── Renderização do Drawer ────────────────────
function renderizarCarrinho() {
  const itemsList = document.getElementById('cart-items-list');
  const emptyState = document.getElementById('cart-empty');
  const footer = document.getElementById('cart-footer');
  const totalEl = document.getElementById('cart-total-value');
  const subtotalEl = document.getElementById('cart-subtotal-value');

  if (!itemsList) return;

  const itens = getItens();
  const temItens = itens.length > 0;

  // Alterna estado vazio / lista
  emptyState.style.display = temItens ? 'none' : 'flex';
  footer.style.display = temItens ? 'flex' : 'none';
  itemsList.style.display = temItens ? 'flex' : 'none';

  if (!temItens) return;

  // SVGs inline estilo Lucide para botões dinâmicos
  const svgMinus = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
  const svgPlus  = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
  const svgX     = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;

  // Renderiza itens
  itemsList.innerHTML = itens.map(item => `
    <div class="cart-item" data-id="${item.id}" id="cart-item-${item.id}">
      <div class="cart-item-img">
        <img 
          src="${item.imagem_url}" 
          alt="${item.nome}"
          onerror="this.style.display='none'"
          loading="lazy"
        />
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.nome}</div>
        <div class="cart-item-price">${formatarPreco(item.preco)} cada</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="window.cartDecrease(${item.id})" aria-label="Diminuir quantidade">${svgMinus}</button>
          <span class="qty-value">${item.quantidade}</span>
          <button class="qty-btn" onclick="window.cartIncrease(${item.id})" aria-label="Aumentar quantidade">${svgPlus}</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="window.cartRemove(${item.id})" aria-label="Remover ${item.nome}">${svgX}</button>
    </div>
  `).join('');

  // Atualiza totais
  const subtotal = getTotalPreco();
  
  // Lógica de frete
  const deliverySelect = document.getElementById('delivery-method');
  const deliveryFee = deliverySelect && deliverySelect.value === 'entregar' ? 5 : 0;
  const total = subtotal + deliveryFee;

  if (totalEl) totalEl.textContent = formatarPreco(total);
  if (subtotalEl) subtotalEl.textContent = `${getTotalItens()} ${getTotalItens() === 1 ? 'item' : 'itens'}`;
  
  const deliveryLabel = document.getElementById('cart-delivery-value');
  if (deliveryLabel) deliveryLabel.textContent = `Frete: ${formatarPreco(deliveryFee)}`;
}

// Atualiza badges de quantidade no header e FAB
function atualizarBadges() {
  const total = getTotalItens();
  const badges = document.querySelectorAll('.cart-count-header, .cart-fab-badge');

  badges.forEach(badge => {
    badge.textContent = total;
    const shouldHide = total === 0;

    if (badge.classList.contains('cart-fab-badge')) {
      badge.classList.toggle('hidden', shouldHide);
      if (!shouldHide) {
        badge.classList.remove('bump');
        void badge.offsetWidth; // reflow para reiniciar animação
        badge.classList.add('bump');
      }
    } else {
      badge.classList.toggle('hidden', shouldHide);
    }
  });
}

// ── Drawer (abrir/fechar) ─────────────────────
function abrirDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('overlay');
  if (drawer) drawer.classList.add('open');
  if (overlay) overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  renderizarCarrinho();
}

function fecharDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('overlay');
  if (drawer) drawer.classList.remove('open');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ── Expor funções globais p/ chamadas inline ──
function exposeGlobals() {
  window.cartIncrease = (id) => {
    const item = cartItems.find(i => i.id === id);
    if (item) atualizarQuantidade(id, item.quantidade + 1);
    renderizarCarrinho();
  };

  window.cartDecrease = (id) => {
    const item = cartItems.find(i => i.id === id);
    if (!item) return;

    if (item.quantidade <= 1) {
      // Anima saída antes de remover
      const el = document.getElementById(`cart-item-${id}`);
      if (el) {
        el.classList.add('removing');
        setTimeout(() => {
          removerDoCarrinho(id);
          renderizarCarrinho();
        }, 250);
      } else {
        removerDoCarrinho(id);
        renderizarCarrinho();
      }
    } else {
      atualizarQuantidade(id, item.quantidade - 1);
      renderizarCarrinho();
    }
  };

  window.cartRemove = (id) => {
    const el = document.getElementById(`cart-item-${id}`);
    if (el) {
      el.classList.add('removing');
      setTimeout(() => {
        removerDoCarrinho(id);
        renderizarCarrinho();
      }, 250);
    } else {
      removerDoCarrinho(id);
      renderizarCarrinho();
    }
  };
}

// ── Init ──────────────────────────────────────
function initCart() {
  exposeGlobals();

  // Listener para atualizar badges sempre que o carrinho mudar
  onCartChange(() => {
    atualizarBadges();
  });

  // Sincroniza badge inicial
  atualizarBadges();

  // Botão FAB
  const fab = document.getElementById('cart-fab');
  if (fab) fab.addEventListener('click', abrirDrawer);

  // Botão carrinho no header
  const headerBtn = document.getElementById('cart-btn-header');
  if (headerBtn) headerBtn.addEventListener('click', abrirDrawer);

  // Botão fechar drawer
  const closeBtn = document.getElementById('cart-close');
  if (closeBtn) closeBtn.addEventListener('click', fecharDrawer);

  // Overlay fecha o drawer
  const overlay = document.getElementById('overlay');
  if (overlay) overlay.addEventListener('click', fecharDrawer);

  // ESC fecha o drawer
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharDrawer();
  });

  // Atualiza quando o frete for modificado
  const deliverySelect = document.getElementById('delivery-method');
  if (deliverySelect) {
    deliverySelect.addEventListener('change', () => {
      const addressField = document.getElementById('customer-address');
      if (addressField) {
        addressField.style.display = deliverySelect.value === 'entregar' ? 'block' : 'none';
      }
      renderizarCarrinho();
    });
  }
}

export {
  initCart,
  adicionarAoCarrinho,
  removerDoCarrinho,
  atualizarQuantidade,
  limparCarrinho,
  getItens,
  getTotalItens,
  getTotalPreco,
  formatarPreco,
  abrirDrawer,
  fecharDrawer,
  onCartChange
};
