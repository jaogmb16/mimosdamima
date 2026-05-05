/**
 * DOÇURA A DOIS — Carrossel Infinito
 * js/carousel.js
 */

import { DESTAQUES } from './products.js';
import { adicionarAoCarrinho } from './cart.js';
import { showToast } from './utils.js';

function criarItemCarrossel(produto) {
  const item = document.createElement('div');
  item.className = 'carousel-item';
  item.setAttribute('data-id', produto.id);

  item.innerHTML = `
    <div class="carousel-img-wrap">
      <img 
        src="${produto.imagem_url}" 
        alt="${produto.nome}"
        loading="lazy"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'"
      />
      <div class="carousel-img-placeholder" style="display:none;"></div>
      <div class="carousel-overlay">
        <span class="carousel-overlay-price">R$ ${produto.preco.toFixed(2).replace('.', ',')}</span>
        <button 
          class="carousel-overlay-btn" 
          data-id="${produto.id}"
          aria-label="Adicionar ${produto.nome} ao carrinho"
        >+ Adicionar</button>
      </div>
    </div>
    <div class="carousel-info">
      <div class="carousel-name">${produto.nome}</div>
      <div class="carousel-cat">${produto.categoria}</div>
    </div>
  `;

  // Evento no botão de adicionar
  const btn = item.querySelector('.carousel-overlay-btn');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    adicionarAoCarrinho(produto.id);
    showToast(`${produto.nome} adicionado ao carrinho!`);
  });

  return item;
}

function initCarousel() {
  const track = document.getElementById('carousel-track');
  if (!track || DESTAQUES.length === 0) return;

  // Duplica os itens para loop contínuo (3x para garantir fluidez)
  const todosItens = [...DESTAQUES, ...DESTAQUES, ...DESTAQUES];

  todosItens.forEach(produto => {
    track.appendChild(criarItemCarrossel(produto));
  });

  // Ajusta a duração da animação de acordo com a quantidade de itens
  const duracaoBase = DESTAQUES.length * 5; // 5s por item
  track.style.animationDuration = `${duracaoBase}s`;
}

export { initCarousel };
