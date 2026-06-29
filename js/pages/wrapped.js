/* pages/wrapped.js — 공유 & 내기록 (Wrapped) */

import { storage } from '../storage.js';

export function initWrapped() {
  window.addEventListener('hashchange', () => {
    if (location.hash === '#wrapped') renderWrapped();
  });
}

function renderWrapped() {
  const records = storage.getRecords();
  _renderAvatar();
  _renderSummary(records);
  _renderEmotionStats(records);
  _renderActivityStats(records);
}

function _renderAvatar() {
  const el = document.getElementById('wrapped-avatar');
  if (!el) return;
  const user = storage.getUser();
  if (!user) return;

  if (user.profileImage) {
    el.style.backgroundImage = `url(${user.profileImage})`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
  } else {
    el.textContent = user.nickname?.charAt(0) ?? '?';
  }
}

function _renderSummary(records) {
  const el = document.getElementById('wrapped-summary');
  if (!el) return;

  const year       = new Date().getFullYear();
  const count      = records.length;
  const musicCount = records.filter(r => r.musicTitle).length;
  const hours      = Math.max(count * 3, count > 0 ? 1 : 0);

  el.innerHTML = `
    <div class="wrapped-card-top">
      <span class="wrapped-card-year">${year}년 나의 O.S.T Wrapped</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M9 18l6-6-6-6" stroke="rgba(255,255,255,0.7)" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>
    <div class="wrapped-stats-row">
      <div class="wrapped-stat">
        <span class="wrapped-stat-label">기록한</span>
        <span class="wrapped-stat-value">${count}</span>
      </div>
      <div class="wrapped-stat-divider"></div>
      <div class="wrapped-stat">
        <span class="wrapped-stat-label">총 재생 시간</span>
        <span class="wrapped-stat-value">${hours}<small class="wrapped-stat-unit">시간</small></span>
      </div>
      <div class="wrapped-stat-divider"></div>
      <div class="wrapped-stat">
        <span class="wrapped-stat-label">들어본 곡</span>
        <span class="wrapped-stat-value">${musicCount}</span>
      </div>
    </div>
    <button class="btn-share-white" id="btn-share">내 기록 공유하기</button>`;

  document.getElementById('btn-share')?.addEventListener('click', _share);
}

function _renderEmotionStats(records) {
  const el = document.getElementById('wrapped-emotion');
  if (!el) return;

  const emoConfig = [
    { key: 'happiness',  label: '행복', icon: '<i class="fa-solid fa-heart emotion-heart--happiness"></i>' },
    { key: 'excitement', label: '평온', icon: '<i class="fa-solid fa-heart emotion-heart--excitement"></i>' },
    { key: 'calm',       label: '설렘', icon: '<i class="fa-solid fa-heart emotion-heart--calm"></i>' },
    { key: 'courage',    label: '용기', icon: '<i class="fa-solid fa-heart emotion-heart--courage"></i>' },
    { key: 'sadness',    label: '슬픔', icon: '<i class="fa-solid fa-heart emotion-heart--sadness"></i>' },
  ];

  const totals = {};
  emoConfig.forEach(e => { totals[e.key] = 0; });
  records.forEach(r => {
    if (!r.emotion) return;
    emoConfig.forEach(e => { totals[e.key] += r.emotion[e.key] ?? 0; });
  });

  const grandTotal = Object.values(totals).reduce((s, v) => s + v, 0);

  const sorted = emoConfig
    .map(e => ({ ...e, val: totals[e.key] }))
    .sort((a, b) => b.val - a.val)
    .slice(0, 4);

  const listHTML = sorted.map(e => {
    const pct = grandTotal > 0 ? Math.round((e.val / grandTotal) * 100) : 0;
    return `
      <div class="wrapped-emotion-item">
        <div class="wrapped-emotion-icon">${e.icon}</div>
        <span class="wrapped-emotion-name">${e.label}</span>
        <span class="wrapped-emotion-pct">${pct}%</span>
      </div>`;
  }).join('');

  el.innerHTML = `
    <h2 class="section-title">많이 들은 감정</h2>
    <div class="wrapped-emotion-list">${listHTML}</div>`;
}

function _renderActivityStats(records) {
  const el = document.getElementById('wrapped-activity');
  if (!el) return;

  const demoBase = { 1: 3, 2: 5, 3: 2, 4: 7, 5: 4, 6: 1 };
  const monthCount = { ...demoBase };

  records.forEach(r => {
    const m = new Date(r.createdAt).getMonth() + 1;
    if (m >= 1 && m <= 6) monthCount[m] += 1;
  });

  const maxCount   = Math.max(...Object.values(monthCount), 1);
  const MAX_BAR_H  = 80;
  const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월'];

  let topMonth = 1;
  let topCount = 0;
  Object.entries(monthCount).forEach(([m, c]) => {
    if (c > topCount) { topCount = c; topMonth = parseInt(m); }
  });

  const barsHTML = Object.entries(monthCount).map(([m, count]) => {
    const mInt   = parseInt(m);
    const barH   = count > 0
      ? Math.max(Math.round((count / maxCount) * MAX_BAR_H), 12)
      : 5;
    const isBest = (mInt === topMonth && topCount > 0);

    return `
      <div class="monthly-bar-col">
        <div class="monthly-bar-area">
          ${isBest ? `<span class="monthly-best-badge">${m}월 최고 기록!</span>` : ''}
          <div class="monthly-bar-fill${isBest ? ' monthly-bar-fill--best' : ''}"
               style="height:${barH}px"></div>
        </div>
        <span class="monthly-bar-label">${monthNames[mInt - 1]}</span>
      </div>`;
  }).join('');

  el.innerHTML = `
    <h2 class="section-title">월별 기록</h2>
    <div class="monthly-chart">
      <div class="monthly-bars">${barsHTML}</div>
    </div>`;
}

async function _share() {
  const user    = storage.getUser();
  const records = storage.getRecords();
  const text    = `📼 나의 O.S.T\n${user?.nickname ?? ''}의 ${records.length}개 이야기\n오늘도 기록 중 ✨`;

  if (navigator.share) {
    try { await navigator.share({ title: '나의 O.S.T', text }); }
    catch (_) { /* 사용자 취소 */ }
  } else {
    try {
      await navigator.clipboard.writeText(text);
      alert('클립보드에 복사되었어요!');
    } catch (_) {
      alert(text);
    }
  }
}

export { renderWrapped };
