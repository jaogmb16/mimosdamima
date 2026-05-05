/**
 * DOÇURA A DOIS — Integração WhatsApp
 * js/whatsapp.js
 *
 * ⚠️ ATENÇÃO: Substitua NUMERO_WHATSAPP pelo número real
 * da confeitaria no formato: 55 + DDD + número
 * Exemplo: 5511999999999
 */

const NUMERO_WHATSAPP = '5538991260787'; // DDD 38 · 99126-0787

import { getItens, getTotalPreco, formatarPreco } from './cart.js';

/**
 * Formata a mensagem do pedido e abre o WhatsApp
 */
function enviarPedidoWhatsApp() {
  const itens = getItens();

  const storeStatus = document.getElementById('store-status');
  if (storeStatus && storeStatus.classList.contains('closed')) {
    alert('A confeitaria está fechada no momento. Retornaremos as atividades amanhã a partir das 09h!');
    return;
  }

  if (itens.length === 0) {
    alert('Seu carrinho está vazio! Adicione produtos antes de finalizar o pedido.');
    return;
  }

  const nameInput = document.getElementById('customer-name');
  const deliverySelect = document.getElementById('delivery-method');
  const addressInput = document.getElementById('customer-address');
  
  const customerName = nameInput && nameInput.value.trim() !== '' ? nameInput.value.trim() : 'Cliente (Não informado)';
  const isDelivery = deliverySelect && deliverySelect.value === 'entregar';
  const deliveryText = isDelivery ? 'Entregar (R$ 5,00)' : 'Retirar na loja (Grátis)';
  const deliveryFee = isDelivery ? 5 : 0;

  const customerAddress = addressInput && addressInput.value.trim() !== '' ? addressInput.value.trim() : 'Não informado';

  if (isDelivery && customerAddress === 'Não informado') {
    alert('Por favor, preencha o seu endereço completo para que possamos realizar a entrega!');
    if (addressInput) addressInput.focus();
    return;
  }

  // Gera um código de pedido aleatório único, ex: MM-A9B2
  const orderCode = 'MM-' + Math.random().toString(36).substring(2, 6).toUpperCase();

  const linhasItens = itens.map(item => {
    const subtotal = item.preco * item.quantidade;
    return `• ${item.quantidade}x ${item.nome} — ${formatarPreco(subtotal)}`;
  });

  const subtotalGeral = getTotalPreco();
  const totalGeral = subtotalGeral + deliveryFee;

  const dataHora = new Date().toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const mensagemConfig = [
    `Olá! Gostaria de fazer o pedido *#${orderCode}* pela Mimos da Mima:`,
    ``,
    `*Cliente:* ${customerName}`,
    `*Método:* ${deliveryText}`
  ];

  if (isDelivery) {
    mensagemConfig.push(`*Endereço:* ${customerAddress}`);
  }

  mensagemConfig.push(
    ``,
    `*Meu pedido:*`,
    ...linhasItens,
    ``,
    `*Subtotal:* ${formatarPreco(subtotalGeral)}`,
    `*Frete:* ${formatarPreco(deliveryFee)}`,
    `*Total final: ${formatarPreco(totalGeral)}*`,
    ``,
    `⚠️ Guarde o código *#${orderCode}*, ele será solicitado na hora da entrega/retirada!`,
    ``,
    isDelivery 
      ? `Por favor, me envie a chave PIX para que eu possa realizar o pagamento.` 
      : `Por favor, me informe quando posso passar para retirar e a chave PIX para pagamento.`,
    `Muito obrigado(a)!`
  );

  const mensagem = mensagemConfig.join('\n');

  const urlEncoded = encodeURIComponent(mensagem);
  const whatsappUrl = `https://wa.me/${NUMERO_WHATSAPP}?text=${urlEncoded}`;

  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
}

function initWhatsApp() {
  const checkoutBtn = document.getElementById('checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', enviarPedidoWhatsApp);
  }
}

export { initWhatsApp, enviarPedidoWhatsApp };
