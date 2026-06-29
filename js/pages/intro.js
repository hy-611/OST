/* pages/intro.js — 인트로 화면: LP 회전 + 자동/수동 전환 */

import { router } from '../router.js';

const LP_SVG = `
<svg width="192" height="192" viewBox="0 0 192 192" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="96" cy="96" r="96" fill="#1A1A1A"/>
  <circle cx="96" cy="96" r="80" fill="#222222"/>
  <circle cx="96" cy="96" r="64" fill="#1A1A1A"/>
  <circle cx="96" cy="96" r="48" fill="#222222"/>
  <circle cx="96" cy="96" r="32" fill="#1A1A1A"/>
  <circle cx="96" cy="96" r="18" fill="#1DB954"/>
  <circle cx="96" cy="96" r="6"  fill="#1A1A1A"/>
  <line x1="152" y1="40" x2="116" y2="80" stroke="#888" stroke-width="3" stroke-linecap="round"/>
  <circle cx="116" cy="80" r="4" fill="#AAAAAA"/>
</svg>
`;

/* 로그인 화면용 LP — 토너암 포함, 210px */
const LP_SVG_LOGIN = `
<svg width="210" height="210" viewBox="0 0 210 210" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="105" cy="105" r="105" fill="#1A1A1A"/>
  <circle cx="105" cy="105" r="88"  fill="#222222"/>
  <circle cx="105" cy="105" r="70"  fill="#1A1A1A"/>
  <circle cx="105" cy="105" r="52"  fill="#222222"/>
  <circle cx="105" cy="105" r="35"  fill="#1A1A1A"/>
  <circle cx="105" cy="105" r="20"  fill="#1DB954"/>
  <circle cx="105" cy="105" r="7"   fill="#1A1A1A"/>
  <line x1="166" y1="44" x2="128" y2="87" stroke="#888" stroke-width="3" stroke-linecap="round"/>
  <circle cx="128" cy="87" r="4.5" fill="#AAAAAA"/>
</svg>
`;

export function initIntro() {
  const lpMain  = document.getElementById('lp-main');
  const lpSmall = document.getElementById('lp-small');

  if (lpMain)  lpMain.innerHTML  = LP_SVG;
  if (lpSmall) lpSmall.innerHTML = LP_SVG_LOGIN;

  const introPage = document.getElementById('page-intro');
  if (!introPage) return;

  let done = false;

  const goNext = () => {
    if (done) return;
    done = true;

    introPage.classList.add('page-exiting');
    setTimeout(() => router.navigate('login'), 300);
  };

  const timer = setTimeout(goNext, 2000);

  introPage.addEventListener('click', () => {
    clearTimeout(timer);
    goNext();
  }, { once: true });
}
