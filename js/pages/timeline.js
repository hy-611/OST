/* pages/timeline.js — 타임라인 화면 */

import { storage } from '../storage.js';
import { router }  from '../router.js';

export function initTimeline() {
  window.addEventListener('hashchange', () => {
    if (location.hash === '#timeline') renderTimeline();
  });
}

function renderTimeline() {
  const records = storage.getRecords();
  const user    = storage.getUser();

  const titleEl = document.getElementById('tl-user-title');
  if (titleEl) {
    titleEl.textContent = user?.nickname
      ? `${user.nickname}님의 음악 타임라인`
      : '나의 음악 타임라인';
  }

  _renderYearChips(records);
  _renderTimelineList(records, true);

  document.getElementById('btn-tl-add')?.addEventListener('click', () => {
    router.navigate('studio');
  });
}

function _renderYearChips(records) {
  const chips = document.getElementById('year-chips');
  if (!chips) return;

  const years = [...new Set(records.map(r => new Date(r.createdAt).getFullYear()))].sort((a, b) => b - a);
  const all   = [null, ...years];

  chips.innerHTML = all.map((y, i) => `
    <button class="chip${i === 0 ? ' active' : ''}" data-year="${y ?? 'all'}">
      ${y ? `${y} ›` : '전체'}
    </button>
  `).join('');

  chips.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chips.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const year     = chip.dataset.year === 'all' ? null : Number(chip.dataset.year);
      const filtered = year ? records.filter(r => new Date(r.createdAt).getFullYear() === year) : records;
      _renderTimelineList(filtered, false);
    });
  });
}

function _renderTimelineList(records, highlightThird = false) {
  const list = document.getElementById('timeline-list');
  if (!list) return;

  if (records.length === 0) {
    list.innerHTML = `
      <div class="empty-state">
        <span class="empty-state-icon">📅</span>
        <p class="empty-state-text">해당 연도의 기록이 없어요.</p>
      </div>`;
    return;
  }

  /* 이미지 기준: 3번째 카드(index 2)가 active */
  const activeIdx = highlightThird ? Math.min(2, records.length - 1) : -1;

  list.innerHTML = records.map((r, i) => {
    const d    = new Date(r.createdAt);
    const date = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
    const active = i === activeIdx;

    const thumb = r.image
      ? `<img class="tl-thumb" src="${_esc(r.image)}" alt="${_esc(r.title)}">`
      : `<div class="tl-thumb tl-thumb--empty">🎵</div>`;

    const label = r.musicTitle
      ? `<p class="tl-card-label">${_esc(r.musicTitle)}${r.artist ? ` · ${_esc(r.artist)}` : ''}</p>`
      : '';

    const playBtn = active ? `
      <button class="tl-play-btn" aria-label="재생">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z"/>
        </svg>
      </button>` : '';

    return `
      <div class="timeline-item${active ? ' timeline-item--active' : ''}">
        <div class="timeline-dot${active ? ' timeline-dot--active' : ''}"></div>
        <div class="tl-card${active ? ' tl-card--active' : ''}">
          ${thumb}
          <div class="tl-card-info">
            <p class="tl-card-title">${_esc(r.title)}</p>
            <p class="tl-card-date">${date}</p>
            ${label}
          </div>
          ${playBtn}
        </div>
      </div>`;
  }).join('');
}

function _esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}

export { renderTimeline };
