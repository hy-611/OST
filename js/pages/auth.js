/* pages/auth.js — 인증 화면 이벤트 (login, login-social, login-email) */

import { router }  from '../router.js';
import { storage } from '../storage.js';

export function initAuth() {
  _initLoginPage();
  _initSocialPage();
  _initEmailPage();
}

/* ── ② 로그인 시작 화면 ── */
function _initLoginPage() {
  document.getElementById('btn-start')?.addEventListener('click', () => {
    router.navigate('login-social');
  });
}

/* ── ③ 간편로그인 ── */
function _initSocialPage() {
  document.getElementById('btn-back-social')?.addEventListener('click', () => {
    router.navigate('login');
  });

  const demoLogin = () => {
    if (!storage.getUser()) {
      storage.setUser({ nickname: '어제보다 오늘', profileImage: null, intro: '매일의 순간을 기록하는 중' });
    }
    router.navigate('home');
  };

  document.getElementById('btn-kakao')?.addEventListener('click', demoLogin);
  document.getElementById('btn-google')?.addEventListener('click', demoLogin);

  document.getElementById('btn-email-social')?.addEventListener('click', () => {
    router.navigate('login-email');
  });

  document.getElementById('btn-signup-from-social')?.addEventListener('click', () => {
    router.navigate('login-email');
    _activateEmailTab('signup');
  });
}

/* ── ④ 이메일 로그인/회원가입 ── */
function _initEmailPage() {
  document.getElementById('btn-back-email')?.addEventListener('click', () => {
    router.navigate('login-social');
  });

  /* 탭 전환 */
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      _activateEmailTab(tab.dataset.tab);
    });
  });

  /* 회원가입 링크 (로그인 폼 아래) → signup 탭 활성화 */
  document.getElementById('btn-signup-tab')?.addEventListener('click', () => {
    _activateEmailTab('signup');
  });

  /* 이메일 화면 내 소셜 버튼 → 데모 로그인 후 홈으로 */
  const demoLoginFromEmail = () => {
    if (!storage.getUser()) {
      storage.setUser({ nickname: '어제보다 오늘', profileImage: null, intro: '매일의 순간을 기록하는 중' });
    }
    router.navigate('home');
  };

  document.getElementById('btn-google-from-email')?.addEventListener('click', demoLoginFromEmail);
  document.getElementById('btn-kakao-from-email')?.addEventListener('click', demoLoginFromEmail);

  /* 로그인 폼 */
  document.getElementById('form-login')?.addEventListener('submit', e => {
    e.preventDefault();
    const [emailEl, pwEl] = e.target.querySelectorAll('.input-field');
    if (emailEl.value && pwEl.value) {
      if (!storage.getUser()) {
        storage.setUser({ nickname: '어제보다 오늘', profileImage: null, intro: '매일의 순간을 기록하는 중' });
      }
      router.navigate('home');
    } else {
      alert('이메일 또는 비밀번호를 확인해주세요.');
    }
  });

  /* 회원가입 폼 */
  document.getElementById('form-signup')?.addEventListener('submit', e => {
    e.preventDefault();
    const [nicknameEl, emailEl, pwEl] = e.target.querySelectorAll('.input-field');
    if (!nicknameEl.value || !emailEl.value || !pwEl.value) {
      alert('모든 항목을 입력해주세요.');
      return;
    }
    storage.setUser({ nickname: nicknameEl.value, profileImage: null, intro: '' });
    router.navigate('home');
  });
}

/* ── 탭 전환 헬퍼 ── */
function _activateEmailTab(which) {
  document.querySelectorAll('.auth-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === which);
  });
  document.getElementById('form-login')?.classList.toggle('hidden', which !== 'login');
  document.getElementById('form-signup')?.classList.toggle('hidden', which !== 'signup');
}
