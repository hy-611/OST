/* pages/mypage.js — 마이페이지: 프로필, 기록 현황, 최근 기록 */

import { storage }         from '../storage.js';
import { router }          from '../router.js';

export function initMyPage() {
  document.getElementById('btn-go-wrapped')?.addEventListener('click', () => {
    router.navigate('wrapped');
  });

  window.addEventListener('hashchange', () => {
    if (location.hash === '#mypage') renderMyPage();
  });
}

function renderMyPage() {
  _renderProfile();
  _renderStats();
  _renderRecentRecords();
}

function _renderProfile() {
  const user = storage.getUser();
  if (!user) return;

  const avatar = document.getElementById('profile-avatar');
  const name   = document.getElementById('profile-name');
  const intro  = document.getElementById('profile-intro');

  if (avatar) {
    if (user.profileImage) {
      avatar.innerHTML = `<img src="${user.profileImage}" alt="프로필">`;
    } else {
      avatar.textContent = user.nickname?.charAt(0) ?? '?';
    }
  }
  if (name)  name.textContent  = user.nickname ?? '';
  if (intro) intro.textContent = user.intro    ?? '';
}

function _renderStats() {
  const container = document.getElementById('stat-cards');
  if (!container) return;

  const records      = storage.getRecords();
  const count        = records.length;
  const musicRecords = records.filter(r => r.musicTitle).length;

  const dates    = records.map(r => new Date(r.createdAt));
  const minDate  = dates.length ? new Date(Math.min(...dates)) : null;
  const maxDate  = dates.length ? new Date(Math.max(...dates)) : null;
  const diffDays = (minDate && maxDate)
    ? Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24)) + 1
    : 0;

  /* 연간 60개 기록 달성률 */
  const yearlyGoal = 60;
  const progress   = count > 0 ? Math.min(Math.round((count / yearlyGoal) * 100), 100) : 0;

  /* 행복 감정 누계를 '좋아요' 지표로 활용 */
  const totalHappy = records.reduce((sum, r) => sum + (r.emotion?.happiness ?? 0), 0);
  const likes      = count > 0 ? Math.round(totalHappy / 5) : 0;

  const statusText = count > 0 ? `${count}개의 순간을 기록했어요` : '아직 기록이 없어요';

  container.innerHTML = `
    <div class="record-status-card card">
      <p class="record-status-title">${statusText}</p>
      <div class="record-progress-wrap">
        <div class="record-progress-bar">
          <div class="record-progress-fill" style="width: ${progress}%"></div>
        </div>
        <span class="record-progress-pct">${progress}%</span>
      </div>
      <div class="record-stats-row">
        <div class="record-stat-item">
          <span class="record-stat-value">${likes}</span>
          <span class="record-stat-label">좋아요</span>
        </div>
        <div class="record-stat-divider"></div>
        <div class="record-stat-item">
          <span class="record-stat-value">${musicRecords}</span>
          <span class="record-stat-label">플레이리스트</span>
        </div>
        <div class="record-stat-divider"></div>
        <div class="record-stat-item">
          <span class="record-stat-value">${diffDays || count}</span>
          <span class="record-stat-label">기록 일수</span>
        </div>
      </div>
    </div>`;
}

function _renderRecentRecords() {
  const container = document.getElementById('mypage-recent');
  if (!container) return;

  const records = storage.getRecords().slice(0, 3);
  if (records.length === 0) {
    container.innerHTML = `<div class="empty-state"><p class="empty-state-text">아직 기록이 없어요.</p></div>`;
    return;
  }

  container.innerHTML = records.map(r => {
    const d   = new Date(r.createdAt);
    const dateStr = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;

    const thumbHtml = r.image
      ? `<img src="${r.image}" alt="${_esc(r.title)}">`
      : `<span>📝</span>`;

    return `
      <div class="mypage-recent-item">
        <div class="mypage-recent-thumb">${thumbHtml}</div>
        <div class="mypage-recent-info">
          <p class="mypage-recent-title">${_esc(r.title)}</p>
          <p class="mypage-recent-date">${dateStr}</p>
        </div>
      </div>`;
  }).join('');
}

function _esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export { renderMyPage };
