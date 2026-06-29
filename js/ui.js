/* ui.js — UI 헬퍼 유틸리티 */

const TOAST_ICONS = {
  success: '✅',
  error:   '❌',
  warning: '⚠️',
  info:    'ℹ️',
  default: '💬',
};

export const ui = {
  /* ── 네비게이션 ── */
  toggleNav(show) {
    document.getElementById('bottom-nav').classList.toggle('hidden', !show);
  },

  togglePlayer(show) {
    document.getElementById('mini-player').classList.toggle('hidden', !show);
  },

  setActiveNav(pageId) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === pageId);
    });
  },

  /* ── 페이지 전환 ── */
  showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
    const target = document.getElementById(`page-${pageId}`);
    if (!target) return;
    target.classList.remove('hidden');
    target.classList.add('page-entering');
    target.addEventListener(
      'animationend',
      () => target.classList.remove('page-entering'),
      { once: true }
    );
  },

  /* ── 토스트 ──
   * @param {string} message  표시할 메시지
   * @param {'success'|'error'|'warning'|'info'} [type='info']
   * @param {number}  [duration=3000]  자동 닫힘 ms
   */
  toast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const el = document.createElement('div');
    el.className = `toast toast--${type}`;
    el.setAttribute('role', 'alert');
    el.innerHTML = `
      <span class="toast-icon">${TOAST_ICONS[type] ?? TOAST_ICONS.default}</span>
      <span class="toast-msg">${_escapeHtml(message)}</span>
    `;
    container.appendChild(el);

    const remove = () => {
      el.classList.add('toast--out');
      el.addEventListener('animationend', () => el.remove(), { once: true });
    };

    const timer = setTimeout(remove, duration);
    el.addEventListener('click', () => { clearTimeout(timer); remove(); });
  },

  /* ── 로딩 오버레이 ── */
  showLoading() {
    document.getElementById('loading-overlay')?.classList.remove('hidden');
  },

  hideLoading() {
    document.getElementById('loading-overlay')?.classList.add('hidden');
  },
};

function _escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}
