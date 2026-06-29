/* app.js — 진입점: DOMContentLoaded + 전체 초기화 */

import { router }        from './router.js';
import { storage }       from './storage.js';
import { initIntro }     from './pages/intro.js';
import { initAuth }      from './pages/auth.js';
import { initHome,
         renderHome }    from './pages/home.js';
import { initTimeline,
         renderTimeline } from './pages/timeline.js';
import { initStudio }    from './pages/studio.js';
import { initMyPage,
         renderMyPage }  from './pages/mypage.js';
import { initWrapped,
         renderWrapped } from './pages/wrapped.js';

document.addEventListener('DOMContentLoaded', () => {
  /* 1. 샘플 데이터 삽입 (기록이 없을 때만) */
  storage.seed();

  /* 2. 각 페이지 이벤트 초기화 */
  initIntro();
  initAuth();
  initHome();
  initTimeline();
  initStudio();
  initMyPage();
  initWrapped();

  /* 3. 헤더 로고 클릭 → 홈 이동 */
  document.querySelectorAll('.home-logo').forEach(logo => {
    logo.addEventListener('click', () => router.navigate('home'));
  });

  /* 4. 라우터 시작 (마지막) */
  router.init();

  /* 4. 라우터 navigate 후 렌더 훅 */
  const originalNavigate = router.navigate.bind(router);
  router.navigate = function (pageId) {
    originalNavigate(pageId);
    switch (pageId) {
      case 'home':     renderHome();     break;
      case 'timeline': renderTimeline(); break;
      case 'mypage':   renderMyPage();   break;
      case 'wrapped':  renderWrapped();  break;
    }
  };
});
