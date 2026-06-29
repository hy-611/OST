/* router.js — 해시 기반 SPA 라우터 */

import { ui } from './ui.js';

const PAGE_CONFIG = {
  'intro':        { showNav: false, showPlayer: false },
  'login':        { showNav: false, showPlayer: false },
  'login-social': { showNav: false, showPlayer: false },
  'login-email':  { showNav: false, showPlayer: false },
  'home':         { showNav: true,  showPlayer: true  },
  'timeline':     { showNav: true,  showPlayer: true  },
  'studio':       { showNav: true,  showPlayer: true  },
  'mypage':       { showNav: true,  showPlayer: false },
  'wrapped':      { showNav: true,  showPlayer: true,  navActive: 'mypage' },
};

export const router = {
  current: null,

  navigate(pageId) {
    const config = PAGE_CONFIG[pageId] ?? PAGE_CONFIG['home'];

    ui.showPage(pageId);
    ui.toggleNav(config.showNav);
    ui.togglePlayer(config.showPlayer);
    ui.setActiveNav(config.navActive ?? pageId);

    this.current = pageId;

    if (location.hash.slice(1) !== pageId) {
      history.pushState(null, '', `#${pageId}`);
    }
  },

  init() {
    const hash = location.hash.slice(1) || 'intro';
    this.navigate(hash);

    window.addEventListener('hashchange', () => {
      const next = location.hash.slice(1) || 'intro';
      if (next !== this.current) {
        this.navigate(next);
      }
    });
  },
};
