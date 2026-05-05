/**
 * DOÇURA A DOIS — Utilitários Compartilhados
 * js/utils.js
 *
 * Arquivo sem dependências internas — evita dependência circular.
 */

let _toastTimeout;

/**
 * Exibe um toast de notificação no centro inferior da tela.
 * @param {string} mensagem
 * @param {number} duracao - ms (padrão 2800)
 */
function showToast(mensagem, duracao = 2800) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = mensagem;

  clearTimeout(_toastTimeout);
  toast.classList.remove('show');
  void toast.offsetWidth; // reflow para reiniciar transição

  toast.classList.add('show');
  _toastTimeout = setTimeout(() => toast.classList.remove('show'), duracao);
}

export { showToast };
