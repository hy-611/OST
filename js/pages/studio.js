/* pages/studio.js — 스튜디오: 이미지 업로드, 폼, 감정 슬라이더, 저장 */

import { storage } from '../storage.js';
import { router }  from '../router.js';

export function initStudio() {
  _initBackButton();
  _initImageUpload();
  _initEmotionSliders();
  _initTagSystem();
  _initForm();
}

function _initBackButton() {
  document.getElementById('btn-back-studio')?.addEventListener('click', () => {
    router.navigate('home');
  });
}

function _initImageUpload() {
  const area    = document.getElementById('image-upload-area');
  const input   = document.getElementById('image-input');
  const preview = document.getElementById('image-preview');

  area?.addEventListener('click', () => input?.click());

  input?.addEventListener('change', () => {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = e => {
      preview.src = e.target.result;
      preview.classList.remove('hidden');
      area.classList.add('hidden');
    };
    reader.readAsDataURL(file);
  });
}

function _updateSliderFill(slider) {
  const min = Number(slider.min) || 0;
  const max = Number(slider.max) || 100;
  const pct = ((Number(slider.value) - min) / (max - min)) * 100;
  slider.style.setProperty('--slider-fill', `${pct}%`);
}

function _initEmotionSliders() {
  document.querySelectorAll('.emotion-slider').forEach(slider => {
    const valEl = slider.closest('.emotion-row')?.querySelector('.emotion-val');
    _updateSliderFill(slider); // 초기 fill 적용
    slider.addEventListener('input', () => {
      _updateSliderFill(slider);
      if (valEl) valEl.textContent = slider.value;
    });
  });
}

function _initTagSystem() {
  const wrap = document.getElementById('studio-tag-wrap');
  if (!wrap) return;

  wrap.querySelectorAll('.studio-tag-chip').forEach(chip => {
    chip.addEventListener('click', () => chip.classList.toggle('active'));
  });

  document.getElementById('btn-tag-add')?.addEventListener('click', () => {
    const raw = prompt('새 태그를 입력하세요 (# 없이)');
    if (!raw?.trim()) return;
    const tag = raw.trim().replace(/^#/, '');
    if (!tag) return;

    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip studio-tag-chip active';
    chip.dataset.tag = tag;
    chip.textContent = `#${tag}`;
    chip.addEventListener('click', () => chip.classList.toggle('active'));

    wrap.insertBefore(chip, document.getElementById('btn-tag-add'));
  });
}

function _initForm() {
  document.getElementById('studio-form')?.addEventListener('submit', e => {
    e.preventDefault();

    const title   = document.getElementById('record-title')?.value.trim();
    const content = document.getElementById('record-content')?.value.trim();

    if (!title) {
      alert('제목을 입력해주세요.');
      return;
    }

    const emotion = {};
    document.querySelectorAll('.emotion-slider').forEach(slider => {
      emotion[slider.dataset.emotion] = Number(slider.value);
    });

    const preview = document.getElementById('image-preview');

    const tags = [...document.querySelectorAll('.studio-tag-chip.active')]
      .map(c => c.dataset.tag);

    const record = {
      id:         `rec-${Date.now()}`,
      title,
      content,
      image:      preview?.classList.contains('hidden') ? null : (preview?.src ?? null),
      musicTitle: document.getElementById('music-title')?.value.trim() || '',
      artist:     document.getElementById('music-artist')?.value.trim() || '',
      musicLink:  document.getElementById('music-link')?.value.trim() || '',
      emotion,
      tags,
      createdAt:  new Date().toISOString(),
    };

    storage.saveRecord(record);
    _resetForm();
    router.navigate('home');
  });
}

function _resetForm() {
  document.getElementById('studio-form')?.reset();

  const area    = document.getElementById('image-upload-area');
  const preview = document.getElementById('image-preview');
  if (area)    area.classList.remove('hidden');
  if (preview) { preview.classList.add('hidden'); preview.src = ''; }

  document.querySelectorAll('.emotion-slider').forEach(slider => {
    slider.value = 50;
    _updateSliderFill(slider);
    const valEl = slider.closest('.emotion-row')?.querySelector('.emotion-val');
    if (valEl) valEl.textContent = '50';
  });

  // 태그 선택 초기화 (커스텀 태그는 제거, 기본 태그는 deselect)
  const wrap = document.getElementById('studio-tag-wrap');
  if (wrap) {
    wrap.querySelectorAll('.studio-tag-chip').forEach(chip => {
      chip.classList.remove('active');
    });
  }
}
