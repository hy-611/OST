/* pages/home.js — 홈 화면 렌더링 */

import { storage } from '../storage.js';
import { router }  from '../router.js';

/* 샘플 플리어리 데이터 */
const SAMPLE_PLAYLISTS = [
  {
    id: 'pl-2025',
    year: '2025',
    title: '새로운 시작',
    desc: '다시 꿈꾸는 나의 두 번째 시즌',
    image: null,
    isCurrent: true,
  },
  {
    id: 'pl-2024',
    year: '2024',
    title: '마침표가 아닌 쉼표',
    desc: '어제의 나에게 주는 따뜻한 인사',
    image: null,
    isCurrent: false,
  },
];

/* 샘플 현재 재생 곡 */
const SAMPLE_NOW_PLAYING = {
  title: '숲 - 최유리',
  track: 'Forest - ChoiYuRee',
  artist: 'ChoiYuRee',
};

export function initHome() {
  /* 기록 추가 버튼 → 스튜디오 이동 */
  document.getElementById('btn-album-more')?.addEventListener('click', () => {
    router.navigate('studio');
  });

  window.addEventListener('hashchange', () => {
    if (location.hash === '#home') renderHome();
  });
}

function renderHome() {
  _renderGreeting();
  _renderAlbumCard();
  _renderPlaylist();
}

function _renderGreeting() {
  const user = storage.getUser();
  const el   = document.getElementById('user-nickname');
  if (!el) return;
  el.textContent = user?.nickname ?? '';
}

function _renderAlbumCard() {
  const records = storage.getRecords().filter(r => r.musicTitle);
  const latest  = records[0];

  const titleEl = document.getElementById('album-title');
  const trackEl = document.getElementById('album-track-name');

  if (latest) {
    if (titleEl) titleEl.textContent = latest.title;
    if (trackEl) trackEl.textContent = `${latest.musicTitle}${latest.artist ? ' - ' + latest.artist : ''}`;
  } else {
    if (titleEl) titleEl.textContent = SAMPLE_NOW_PLAYING.title;
    if (trackEl) trackEl.textContent = SAMPLE_NOW_PLAYING.track;
  }
}

function _renderPlaylist() {
  const container = document.getElementById('home-playlist');
  if (!container) return;

  const records   = storage.getRecords();
  const playlists = records.length > 0 ? _recordsToPlaylists(records) : SAMPLE_PLAYLISTS;

  if (playlists.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-state-icon">🎵</span>
        <p class="empty-state-text">아직 기록된 플리어리가 없어요.<br>첫 번째 이야기를 남겨보세요!</p>
      </div>`;
    return;
  }

  container.innerHTML = playlists.map(pl => _playlistCardHTML(pl)).join('');

  /* 카드 클릭 시 타임라인으로 이동 */
  container.querySelectorAll('.playlist-card').forEach(card => {
    card.addEventListener('click', () => router.navigate('timeline'));
  });
}

function _recordsToPlaylists(records) {
  const byYear = {};
  records.forEach(r => {
    const y = new Date(r.createdAt).getFullYear().toString();
    if (!byYear[y]) byYear[y] = { id: `pl-${y}`, year: y, records: [] };
    byYear[y].records.push(r);
  });

  const currentYear = new Date().getFullYear().toString();

  return Object.values(byYear)
    .sort((a, b) => b.year - a.year)
    .slice(0, 3)
    .map(group => ({
      id:        group.id,
      year:      group.year,
      title:     group.records[0]?.title ?? `${group.year}년의 기억`,
      desc:      `${group.records.length}개의 기록`,
      image:     group.records[0]?.image ?? null,
      isCurrent: group.year === currentYear,
    }));
}

function _playlistCardHTML(pl) {
  const thumbHTML = pl.image
    ? `<img src="${pl.image}" alt="${_esc(pl.title)}">`
    : `<span style="font-size:24px;">🎵</span>`;

  const yearClass = pl.isCurrent ? 'playlist-card-year' : 'playlist-card-year playlist-card-year--past';

  return `
    <div class="playlist-card" role="button" tabindex="0" aria-label="${_esc(pl.title)} 플리어리 보기">
      <div class="playlist-card-thumb">${thumbHTML}</div>
      <div class="playlist-card-body">
        <span class="${yearClass}">${_esc(pl.year)}</span>
        <p class="playlist-card-title">${_esc(pl.title)}</p>
        <p class="playlist-card-desc">${_esc(pl.desc)}</p>
      </div>
      <svg class="playlist-card-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </div>`;
}

/* ── Memory Card (타임라인/마이페이지에서 재사용) ── */
export function _memoryCardHTML(r) {
  const date = new Date(r.createdAt).toLocaleDateString('ko-KR', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
  const dominantEmotion = _getDominantEmotion(r.emotion);
  return `
    <div class="memory-card">
      ${r.image
        ? `<img class="memory-card-img" src="${r.image}" alt="${_esc(r.title)}">`
        : `<div class="memory-card-img" style="display:flex;align-items:center;justify-content:center;font-size:28px;">🎵</div>`}
      <div class="memory-card-body">
        <p class="memory-card-title">${_esc(r.title)}</p>
        <p class="memory-card-date">${date}</p>
        <p class="memory-card-emotion">${dominantEmotion}</p>
      </div>
    </div>`;
}

function _getDominantEmotion(emotion) {
  if (!emotion) return '';
  const map = { happiness: '😊 행복', excitement: '💓 설렘', calm: '🌿 평온', sadness: '😢 슬픔', courage: '💪 용기' };
  const key  = Object.keys(emotion).reduce((a, b) => emotion[a] >= emotion[b] ? a : b);
  return map[key] ?? '';
}

function _esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

export { renderHome };
