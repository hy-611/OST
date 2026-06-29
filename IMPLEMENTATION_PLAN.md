# O.S.T (Our Story Timeline) — 구현 계획서

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 프로젝트명 | O.S.T (Our Story Timeline) |
| 목적 | 하루와 추억을 사진·글·감정·음악과 함께 기록하는 감성 모바일 웹앱 |
| 기술 스택 | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| 기준 뷰포트 | 390px (Mobile First) |
| 아키텍처 | SPA — index.html 단일 파일, 해시 기반 라우팅 |
| 데이터 저장 | LocalStorage (Supabase 연결은 이후 단계) |
| Primary Color | `#1DB954` (Figma 실측값 기준) |
| 폰트 | Pretendard (한글 UI) + Poppins (영문 로고/숫자) — CDN |

**디자인 키워드:** Warm · Emotional · Scrapbook · Premium Diary · Clean · Rounded · Soft Shadow

---

## 2. 구현 대상 화면 목록 (9개)

| # | 화면 ID | 화면명 | URL 해시 | Figma Node |
|---|---------|--------|----------|------------|
| 1 | `intro` | 인트로 (스플래시) | `#intro` | `SL99EhReHX0rF8g66XGTeJ` · 16:2658 |
| 2 | `login` | 로그인 (시작 화면) | `#login` | `SL99EhReHX0rF8g66XGTeJ` · 16:2702 |
| 3 | `login-social` | 간편로그인 (소셜 선택) | `#login-social` | `hpp83Fj0q0rEUiGXFBRYAI` · 3:231 |
| 4 | `login-email` | 로그인/회원가입 (이메일) | `#login-email` | `hpp83Fj0q0rEUiGXFBRYAI` · 3:117 |
| 5 | `home` | 홈 | `#home` | `hpp83Fj0q0rEUiGXFBRYAI` · 3:300 |
| 6 | `timeline` | 타임라인 | `#timeline` | `hpp83Fj0q0rEUiGXFBRYAI` · 3:429 |
| 7 | `studio` | 스튜디오 (기록 생성) | `#studio` | `hpp83Fj0q0rEUiGXFBRYAI` · 3:496 |
| 8 | `mypage` | 마이페이지 | `#mypage` | `hpp83Fj0q0rEUiGXFBRYAI` · 5:2 |
| 9 | `wrapped` | 내 OST 공유 (Wrapped) | `#wrapped` | `hpp83Fj0q0rEUiGXFBRYAI` · 3:677 |

---

## 3. 화면별 역할

### 인트로 (`#intro`)
- LP 레코드 SVG 일러스트 중앙 배치 (192 × 192px)
- 배경: `#F9F9FB` + 방사형 그린 글로우 (`#1DB954` 20% opacity, blur 50px)
- LP 서서히 등장 애니메이션 → 2초 후 자동으로 `#login` 전환
- 화면 탭 시에도 즉시 전환 가능

### 로그인 (`#login`)
- LP 레코드 소형 (167 × 191px) + 같은 글로우 배경
- "시작하기 →" 그린 pill 버튼 (56px, full-width)
- "이미 계정이 있나요? **로그인**" 텍스트 링크
- "시작하기" → `#login-social` / "로그인" 링크 → `#login-email`

### 간편로그인 (`#login-social`)
- O.S.T 로고 + 서비스 슬로건
- 카카오로 시작하기 (배경 `#FEE500`, 카카오 아이콘)
- 구글로 시작하기 (흰 배경, 구글 아이콘, 테두리)
- 이메일로 시작하기 → `#login-email`
- 소셜 버튼 클릭: 데모 모드 — 즉시 `#home` 전환 (LocalStorage 임시 사용자 저장)

### 로그인/회원가입 (`#login-email`)
- 로그인 / 회원가입 탭 전환 (언더라인 인디케이터)
- 이메일 + 비밀번호 Input
- 회원가입 탭: 닉네임 추가 입력
- LocalStorage 기반 검증 → 완료 시 `#home`

### 홈 (`#home`)
- 상단 헤더: "안녕하세요, {닉네임}님" + 알림 아이콘
- **Hero Card**: 오늘 날짜 + 기록 유도 문구 (full-width, 그린 그라데이션)
- **플레이리스트 섹션**: 가로 스크롤 카드 (앨범아트 + 곡명)
- **최근 기록 섹션**: 최신 2~3개 Memory Card (세로)
- 하단 Mini Player + Bottom Navigation 고정

### 타임라인 (`#timeline`)
- 연도 선택 Chip 가로 스크롤 (2023, 2024, 2025…)
- 세로 타임라인 라인 (왼쪽 초록 선 + 날짜 점)
- Memory Card 반복 (이미지 + 제목 + 날짜 + 감정 요약 이모지)
- 하단 Mini Player + Bottom Navigation 고정

### 스튜디오 (`#studio`)
- 상단 헤더: "← 새 기록"
- 이미지 업로드 영역 (점선 박스 탭 → 파일 선택 → 미리보기)
- 제목 Input, 내용 Textarea
- 감정 슬라이더 5개: 행복 · 설렘 · 평온 · 슬픔 · 용기 (range 0~100)
- 음악 카드: 음악 제목 · 아티스트 · 링크 입력 필드
- 저장하기 버튼 → LocalStorage 저장 → `#home` 이동
- Bottom Nav 숨김 (전용 헤더)

### 마이페이지 (`#mypage`)
- 프로필: 아바타 + 닉네임 + 한 줄 소개 (편집 버튼)
- 활동 통계 카드: 총 기록 수 · 주요 감정 · 기록 기간
- 내 플레이리스트 가로 스크롤
- 최근 기록 리스트 (3개)
- "내 OST 보기" 버튼 → `#wrapped`
- Bottom Navigation 고정 (Mini Player 없음)

### 내 OST 공유 (`#wrapped`)
- "← 닫기" 헤더
- Full-Width Summary Card (연간 하이라이트 한 줄 문구)
- 감정 통계 시각화: 5가지 감정 바 차트
- 활동 통계: 월별 기록 수, 가장 많이 쓴 달
- 공유하기 버튼 (Web Share API 또는 이미지 저장)
- Bottom Nav 없음

---

## 4. 공통 컴포넌트 목록

| 클래스 | 설명 | 주요 속성 |
|--------|------|----------|
| `.btn-primary` | 그린 pill 버튼 | h:56px, bg:#1DB954, radius:9999px |
| `.btn-secondary` | 흰 배경 outline 버튼 | border:1px solid #EAEAEA |
| `.btn-social` | 소셜 로그인 버튼 | 아이콘 + 텍스트, h:52px |
| `.btn-back` | 뒤로가기 화살표 버튼 | 아이콘 only, 원형 |
| `.input-field` | 텍스트/이메일 입력 | radius:16px, padding:14px 16px |
| `.card` | 기본 카드 | radius:20px, shadow, bg:#FFF |
| `.hero-card` | 홈 상단 강조 카드 | full-width, 그린 그라데이션 |
| `.memory-card` | 타임라인 기록 카드 | 이미지 + 텍스트 + 감정 |
| `.music-card` | 음악 정보 카드 | 앨범아트 + 곡명 + 아티스트 |
| `.emotion-slider` | 감정 range 슬라이더 | 색상 코딩, 0~100 |
| `.chip` | 연도/필터 칩 | radius:9999px, 선택 시 그린 |
| `.mini-player` | 하단 미니 플레이어 | fixed bottom, blur bg |
| `.bottom-nav` | 하단 탭 네비게이션 | fixed bottom, 4탭 |
| `.stat-card` | 통계 숫자 카드 | 숫자(Poppins) + 라벨 |
| `.profile-card` | 프로필 카드 | 원형 아바타 + 정보 |
| `.lp-record` | LP 레코드 SVG 일러스트 | 동심원 + 그린 라벨 + 토너암 |
| `.modal` | 오버레이 모달 | fixed, dim 배경 |
| `.modal-sheet` | 바텀시트 | bottom slide-up |

---

## 5. 파일 구조

```
OST/
├── index.html
├── css/
│   ├── reset.css          ← 브라우저 기본 스타일 초기화
│   ├── variables.css      ← CSS 커스텀 프로퍼티(디자인 토큰)
│   ├── common.css         ← 전역 레이아웃, 타이포그래피, .page, .hidden
│   ├── components.css     ← 재사용 컴포넌트 스타일
│   └── pages.css          ← 화면별 고유 스타일
├── js/
│   ├── app.js             ← 진입점, DOMContentLoaded, 전체 초기화
│   ├── router.js          ← 해시 기반 SPA 라우터
│   ├── ui.js              ← UI 헬퍼 (nav/player 토글, active 상태)
│   ├── storage.js         ← LocalStorage CRUD
│   └── pages/
│       ├── intro.js       ← 인트로 타이머 + 클릭 전환
│       ├── auth.js        ← login, login-social, login-email 이벤트
│       ├── home.js        ← 홈 데이터 렌더링
│       ├── timeline.js    ← 연도 필터 + 기록 목록 렌더링
│       ├── studio.js      ← 기록 폼, 이미지 업로드, 저장
│       ├── mypage.js      ← 프로필 + 통계 렌더링
│       └── wrapped.js     ← 연간 통계 계산 + 공유
└── assets/
    ├── images/
    └── icons/
```

---

## 6. HTML Section 구조

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>O.S.T — Our Story Timeline</title>

  <!-- 폰트 CDN -->
  <link rel="preconnect" href="https://cdn.jsdelivr.net">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard/dist/web/static/pretendard.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">

  <!-- CSS -->
  <link rel="stylesheet" href="css/reset.css">
  <link rel="stylesheet" href="css/variables.css">
  <link rel="stylesheet" href="css/common.css">
  <link rel="stylesheet" href="css/components.css">
  <link rel="stylesheet" href="css/pages.css">
</head>
<body>
  <div id="app">

    <!-- ① 인트로 -->
    <section class="page" data-page="intro" id="page-intro">
      <div class="intro-bg">
        <div class="lp-record"><!-- LP SVG 인라인 --></div>
      </div>
    </section>

    <!-- ② 로그인 (시작 화면) -->
    <section class="page hidden" data-page="login" id="page-login">
      <div class="login-hero">
        <div class="lp-record lp-record--sm"><!-- LP 소형 --></div>
      </div>
      <div class="login-footer">
        <button class="btn-primary" id="btn-start">시작하기 →</button>
        <p class="login-hint">이미 계정이 있나요? <a href="#login-email" class="link-green">로그인</a></p>
      </div>
    </section>

    <!-- ③ 간편로그인 -->
    <section class="page hidden" data-page="login-social" id="page-login-social">
      <div class="auth-container">
        <header class="auth-header">
          <button class="btn-back" id="btn-back-social">←</button>
        </header>
        <div class="ost-logo-wrap">
          <span class="ost-logo">O.S.T</span>
          <p class="ost-tagline">오늘의 이야기를 기록하세요</p>
        </div>
        <div class="social-btn-group">
          <button class="btn-social btn-social--kakao" id="btn-kakao">
            카카오로 시작하기
          </button>
          <button class="btn-social btn-social--google" id="btn-google">
            구글로 시작하기
          </button>
          <button class="btn-social btn-social--email" id="btn-email-social">
            이메일로 시작하기
          </button>
        </div>
      </div>
    </section>

    <!-- ④ 이메일 로그인/회원가입 -->
    <section class="page hidden" data-page="login-email" id="page-login-email">
      <div class="auth-container">
        <header class="auth-header">
          <button class="btn-back" id="btn-back-email">←</button>
        </header>
        <div class="auth-tabs">
          <button class="auth-tab active" data-tab="login">로그인</button>
          <button class="auth-tab" data-tab="signup">회원가입</button>
        </div>
        <form class="auth-form" id="form-login" novalidate>
          <input class="input-field" type="email" placeholder="이메일">
          <input class="input-field" type="password" placeholder="비밀번호">
          <button class="btn-primary" type="submit">로그인</button>
        </form>
        <form class="auth-form hidden" id="form-signup" novalidate>
          <input class="input-field" type="text" placeholder="닉네임">
          <input class="input-field" type="email" placeholder="이메일">
          <input class="input-field" type="password" placeholder="비밀번호">
          <button class="btn-primary" type="submit">가입하기</button>
        </form>
      </div>
    </section>

    <!-- ⑤ 홈 -->
    <section class="page hidden" data-page="home" id="page-home">
      <header class="page-header">
        <div class="home-greeting">
          <p class="greeting-sub">안녕하세요</p>
          <h1 class="greeting-name"><span id="user-nickname">님</span></h1>
        </div>
        <button class="btn-icon" aria-label="알림">🔔</button>
      </header>
      <div class="page-scroll">
        <div class="hero-card" id="home-hero">
          <p class="hero-date" id="hero-date"></p>
          <p class="hero-msg">오늘의 이야기를 기록해보세요</p>
          <button class="btn-hero-cta">+ 기록 추가</button>
        </div>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title">플레이리스트</h2>
            <a class="section-more">더보기</a>
          </div>
          <div class="scroll-row" id="home-playlist"><!-- 카드 --></div>
        </section>
        <section class="section">
          <div class="section-header">
            <h2 class="section-title">최근 기록</h2>
            <a href="#timeline" class="section-more">전체보기</a>
          </div>
          <div class="card-list" id="home-recent"><!-- Memory Card --></div>
        </section>
        <div class="bottom-safe-area"></div>
      </div>
    </section>

    <!-- ⑥ 타임라인 -->
    <section class="page hidden" data-page="timeline" id="page-timeline">
      <header class="page-header">
        <h1 class="page-title">타임라인</h1>
      </header>
      <div class="year-chips scroll-row" id="year-chips">
        <!-- chip 동적 생성 -->
      </div>
      <div class="page-scroll">
        <div class="timeline-list" id="timeline-list">
          <!-- Memory Card 반복 -->
        </div>
        <div class="bottom-safe-area"></div>
      </div>
    </section>

    <!-- ⑦ 스튜디오 (기록 생성) -->
    <section class="page hidden" data-page="studio" id="page-studio">
      <header class="studio-header">
        <button class="btn-back" id="btn-back-studio">←</button>
        <h1 class="studio-title">새 기록</h1>
        <div class="studio-header-spacer"></div>
      </header>
      <div class="page-scroll">
        <form class="studio-form" id="studio-form" novalidate>
          <div class="image-upload-area" id="image-upload-area">
            <span class="upload-icon">📷</span>
            <p class="upload-hint">사진을 추가하세요</p>
            <input type="file" accept="image/*" id="image-input" hidden>
          </div>
          <img class="image-preview hidden" id="image-preview" alt="업로드 이미지">

          <input class="input-field" type="text" id="record-title" placeholder="제목을 입력하세요" maxlength="50">
          <textarea class="input-field input-textarea" id="record-content" placeholder="오늘의 이야기를 기록해보세요..." rows="5"></textarea>

          <div class="emotion-section">
            <h2 class="section-title">오늘의 감정</h2>
            <div class="emotion-sliders">
              <div class="emotion-row"><label>행복</label><input type="range" class="emotion-slider" data-emotion="happiness" min="0" max="100" value="50"><span class="emotion-val">50</span></div>
              <div class="emotion-row"><label>설렘</label><input type="range" class="emotion-slider" data-emotion="excitement" min="0" max="100" value="50"><span class="emotion-val">50</span></div>
              <div class="emotion-row"><label>평온</label><input type="range" class="emotion-slider" data-emotion="calm" min="0" max="100" value="50"><span class="emotion-val">50</span></div>
              <div class="emotion-row"><label>슬픔</label><input type="range" class="emotion-slider" data-emotion="sadness" min="0" max="100" value="50"><span class="emotion-val">50</span></div>
              <div class="emotion-row"><label>용기</label><input type="range" class="emotion-slider" data-emotion="courage" min="0" max="100" value="50"><span class="emotion-val">50</span></div>
            </div>
          </div>

          <div class="music-card-input card">
            <h2 class="section-title">🎵 오늘의 음악</h2>
            <input class="input-field" type="text" id="music-title" placeholder="음악 제목">
            <input class="input-field" type="text" id="music-artist" placeholder="아티스트">
            <input class="input-field" type="url" id="music-link" placeholder="링크 (선택)">
          </div>

          <button class="btn-primary" type="submit">저장하기</button>
          <div class="bottom-safe-area"></div>
        </form>
      </div>
    </section>

    <!-- ⑧ 마이페이지 -->
    <section class="page hidden" data-page="mypage" id="page-mypage">
      <header class="page-header">
        <h1 class="page-title">마이페이지</h1>
        <button class="btn-icon" id="btn-settings">⚙️</button>
      </header>
      <div class="page-scroll">
        <div class="profile-card" id="profile-card">
          <div class="profile-avatar" id="profile-avatar"><!-- 이니셜 or 이미지 --></div>
          <div class="profile-info">
            <h2 class="profile-name" id="profile-name"></h2>
            <p class="profile-intro" id="profile-intro"></p>
          </div>
          <button class="btn-edit-profile" id="btn-edit-profile">편집</button>
        </div>
        <div class="stat-cards" id="stat-cards">
          <!-- 통계 카드 동적 생성 -->
        </div>
        <section class="section">
          <h2 class="section-title">내 플레이리스트</h2>
          <div class="scroll-row" id="mypage-playlist"></div>
        </section>
        <section class="section">
          <h2 class="section-title">최근 기록</h2>
          <div class="card-list" id="mypage-recent"></div>
        </section>
        <button class="btn-wrapped" id="btn-go-wrapped">✨ 내 OST 보기</button>
        <div class="bottom-safe-area"></div>
      </div>
    </section>

    <!-- ⑨ 내 OST 공유 (Wrapped) -->
    <section class="page hidden" data-page="wrapped" id="page-wrapped">
      <header class="wrapped-header">
        <button class="btn-back" id="btn-back-wrapped">←</button>
        <h1 class="wrapped-title">내 O.S.T</h1>
      </header>
      <div class="page-scroll">
        <div class="wrapped-summary-card card" id="wrapped-summary">
          <!-- 연간 하이라이트 -->
        </div>
        <div class="emotion-stats card" id="wrapped-emotion">
          <h2 class="section-title">감정 기록</h2>
          <!-- 감정 바 차트 -->
        </div>
        <div class="activity-stats card" id="wrapped-activity">
          <h2 class="section-title">활동 통계</h2>
          <!-- 월별 기록 수 -->
        </div>
        <button class="btn-primary btn-share" id="btn-share">공유하기</button>
        <div class="bottom-safe-area"></div>
      </div>
    </section>

  </div><!-- #app -->

  <!-- 글로벌: Mini Player -->
  <div id="mini-player" class="mini-player hidden">
    <div class="mini-player-inner">
      <div class="mini-album-art"></div>
      <div class="mini-info">
        <p class="mini-title" id="mini-title">곡명</p>
        <p class="mini-artist" id="mini-artist">아티스트</p>
      </div>
      <div class="mini-controls">
        <button class="btn-play-pause" id="btn-play-pause">▶</button>
      </div>
    </div>
  </div>

  <!-- 글로벌: Bottom Navigation -->
  <nav id="bottom-nav" class="bottom-nav hidden">
    <a class="nav-item" data-page="home" href="#home">
      <span class="nav-icon">🏠</span>
      <span class="nav-label">홈</span>
    </a>
    <a class="nav-item" data-page="timeline" href="#timeline">
      <span class="nav-icon">📅</span>
      <span class="nav-label">타임라인</span>
    </a>
    <a class="nav-item nav-add" data-page="studio" href="#studio">
      <span class="nav-add-icon">+</span>
    </a>
    <a class="nav-item" data-page="mypage" href="#mypage">
      <span class="nav-icon">👤</span>
      <span class="nav-label">마이</span>
    </a>
  </nav>

  <!-- JS 모듈 (type="module" → ES6 import/export 지원) -->
  <script type="module" src="js/app.js"></script>
</body>
</html>
```

---

## 7. CSS 설계 방식

### variables.css — 디자인 토큰

```css
:root {
  /* Color — Figma 실측값 기준 (#1DB954) */
  --color-primary:       #1DB954;
  --color-primary-dark:  #004118;
  --color-primary-text:  #006E2D;
  --color-primary-glow:  rgba(29, 185, 84, 0.20);
  --color-bg:            #F9F9FB;
  --color-surface:       #FFFFFF;
  --color-text:          #222222;
  --color-subtext:       #767676;
  --color-border:        #EAEAEA;
  --color-kakao:         #FEE500;
  --color-kakao-text:    #191919;

  /* Typography */
  --font-kr: 'Pretendard', -apple-system, sans-serif;
  --font-en: 'Poppins', sans-serif;

  /* Spacing */
  --space-xs:   8px;
  --space-sm:  12px;
  --space-md:  16px;
  --space-lg:  24px;
  --space-xl:  32px;
  --page-px:   24px;   /* 좌우 여백 */

  /* Border Radius */
  --radius-card:  20px;
  --radius-btn:   9999px;
  --radius-input: 16px;
  --radius-image: 18px;
  --radius-chip:  9999px;

  /* Shadow */
  --shadow-card: 0 4px 16px rgba(0, 0, 0, 0.06);
  --shadow-btn:  0 10px 15px -3px rgba(0, 0, 0, 0.10),
                 0 4px 6px -4px rgba(0, 0, 0, 0.10);
  --shadow-player: 0 -4px 20px rgba(0, 0, 0, 0.08);

  /* Animation */
  --dur-fast: 200ms;
  --dur-base: 250ms;
  --ease:     ease;
}
```

### common.css — 전역 레이아웃

```css
/* SPA 컨테이너 */
#app {
  position: relative;
  max-width: 390px;
  margin: 0 auto;
  height: 100dvh;
  overflow: hidden;
  background: var(--color-bg);
  font-family: var(--font-kr);
}

/* 모든 페이지 공통 */
.page {
  position: absolute;
  top: 0; left: 0;
  width: 100%;
  height: 100%;
  background: var(--color-bg);
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}

.hidden { display: none !important; }

/* 스크롤 영역 (nav/player 높이 확보) */
.page-scroll {
  padding: 0 var(--page-px) 160px;  /* bottom: mini player + nav */
}

/* 페이지 전환 애니메이션 */
.page-entering {
  animation: pageEnter var(--dur-base) var(--ease) forwards;
}
@keyframes pageEnter {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

### components.css — 컴포넌트 패턴

| 셀렉터 | 핵심 속성 |
|--------|----------|
| `.btn-primary` | `background: var(--color-primary)` · `height: 56px` · `border-radius: var(--radius-btn)` · `box-shadow: var(--shadow-btn)` · `color: var(--color-primary-dark)` · `font-weight: 800` |
| `.btn-social` | `height: 52px` · `border: 1px solid var(--color-border)` · `border-radius: var(--radius-btn)` · `display: flex; align-items: center; gap: 12px` |
| `.card` | `background: var(--color-surface)` · `border-radius: var(--radius-card)` · `box-shadow: var(--shadow-card)` · `padding: 20px` |
| `.input-field` | `border: 1px solid var(--color-border)` · `border-radius: var(--radius-input)` · `padding: 14px 16px` · `font-family: var(--font-kr)` |
| `.chip` | `border-radius: var(--radius-chip)` · `padding: 6px 16px` · `border: 1px solid var(--color-border)` · `&.active → bg: var(--color-primary)` |
| `.bottom-nav` | `position: fixed` · `bottom: 0` · `width: 100%` · `max-width: 390px` · `display: flex` · `bg: var(--color-surface)` |
| `.mini-player` | `position: fixed` · `bottom: 64px` (nav 위) · `width: 100%` · `max-width: 390px` · `backdrop-filter: blur(20px)` |

---

## 8. JavaScript 모듈 설계

### app.js — 진입점

```js
import { router }       from './router.js';
import { storage }      from './storage.js';
import { initIntro }    from './pages/intro.js';
import { initAuth }     from './pages/auth.js';
import { initHome }     from './pages/home.js';
import { initTimeline } from './pages/timeline.js';
import { initStudio }   from './pages/studio.js';
import { initMyPage }   from './pages/mypage.js';
import { initWrapped }  from './pages/wrapped.js';

document.addEventListener('DOMContentLoaded', () => {
  storage.seed();     // 샘플 데이터가 없을 때만 삽입
  initIntro();
  initAuth();
  initHome();
  initTimeline();
  initStudio();
  initMyPage();
  initWrapped();
  router.init();      // 해시 라우터 시작 (마지막)
});
```

### router.js — 해시 기반 라우터

```js
// 화면별 글로벌 컴포넌트 표시 규칙
const PAGE_CONFIG = {
  'intro':        { showNav: false, showPlayer: false },
  'login':        { showNav: false, showPlayer: false },
  'login-social': { showNav: false, showPlayer: false },
  'login-email':  { showNav: false, showPlayer: false },
  'home':         { showNav: true,  showPlayer: true  },
  'timeline':     { showNav: true,  showPlayer: true  },
  'studio':       { showNav: false, showPlayer: false },
  'mypage':       { showNav: true,  showPlayer: false },
  'wrapped':      { showNav: false, showPlayer: false },
};

export const router = {
  current: null,
  navigate(pageId) {
    const config = PAGE_CONFIG[pageId] ?? PAGE_CONFIG['home'];

    // 1. 현재 페이지 숨기기
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));

    // 2. 대상 페이지 표시 + 진입 애니메이션
    const target = document.getElementById(`page-${pageId}`);
    if (target) {
      target.classList.remove('hidden');
      target.classList.add('page-entering');
      target.addEventListener('animationend', () => target.classList.remove('page-entering'), { once: true });
    }

    // 3. 글로벌 컴포넌트 토글
    ui.toggleNav(config.showNav);
    ui.togglePlayer(config.showPlayer);
    ui.setActiveNav(pageId);

    this.current = pageId;
  },
  init() {
    const hash = location.hash.slice(1) || 'intro';
    this.navigate(hash);
    window.addEventListener('hashchange', () => {
      this.navigate(location.hash.slice(1) || 'intro');
    });
  }
};
```

### storage.js — LocalStorage CRUD

```js
const KEYS = { USER: 'ost-user', RECORDS: 'ost-records', SETTINGS: 'ost-settings' };

export const storage = {
  getUser()           { return JSON.parse(localStorage.getItem(KEYS.USER)); },
  setUser(user)       { localStorage.setItem(KEYS.USER, JSON.stringify(user)); },
  getRecords()        { return JSON.parse(localStorage.getItem(KEYS.RECORDS)) ?? []; },
  saveRecord(record)  {
    const records = this.getRecords();
    records.unshift(record);  // 최신 순
    localStorage.setItem(KEYS.RECORDS, JSON.stringify(records));
  },
  deleteRecord(id)    {
    const records = this.getRecords().filter(r => r.id !== id);
    localStorage.setItem(KEYS.RECORDS, JSON.stringify(records));
  },
  seed() {
    if (this.getRecords().length > 0) return;
    // SAMPLE_RECORDS 삽입 (아래 섹션 12 참고)
  }
};
```

### ui.js — UI 유틸

```js
export const ui = {
  toggleNav(show)    { document.getElementById('bottom-nav').classList.toggle('hidden', !show); },
  togglePlayer(show) { document.getElementById('mini-player').classList.toggle('hidden', !show); },
  setActiveNav(page) {
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === page);
    });
  }
};
```

---

## 9. 화면 전환 방식

| 전환 유형 | 적용 상황 | 구현 |
|----------|----------|------|
| **Fade** | 기본 모든 화면 전환 | `opacity 0→1`, 200ms |
| **Slide-up + Fade** | 인증 → 홈 첫 진입 | `translateY(20px)→0 + opacity 0→1`, 250ms |
| **LP Scale-out** | 인트로 → 로그인 | LP CSS animation `scale(1→1.1)` + 페이드 아웃 |

**구현 방식:**
- `router.navigate()` 에서 `.page-entering` 클래스 추가
- CSS `@keyframes pageEnter` 정의
- `animationend` 이벤트에서 클래스 제거
- 인트로 전용 LP 애니메이션: `@keyframes lpSpin` (느린 회전), `@keyframes lpExit`

---

## 10. 하단 탭 메뉴 표시/숨김 규칙

| 화면 | Bottom Nav | Mini Player | 비고 |
|------|:---:|:---:|------|
| `intro` | ✗ | ✗ | 스플래시 |
| `login` | ✗ | ✗ | 인증 전 |
| `login-social` | ✗ | ✗ | 인증 전 |
| `login-email` | ✗ | ✗ | 인증 전 |
| `home` | **✓** | **✓** | 메인 화면 |
| `timeline` | **✓** | **✓** | 메인 화면 |
| `studio` | ✗ | ✗ | 전용 헤더 사용 |
| `mypage` | **✓** | ✗ | 음악 미재생 |
| `wrapped` | ✗ | ✗ | 독립 뷰 |

**Bottom Nav 탭 구성 (좌→우):**
1. 홈 (홈 아이콘)
2. 타임라인 (달력 아이콘)
3. **＋** (그린 원형 강조 버튼, 스튜디오 이동)
4. 마이 (사람 아이콘)

**Mini Player 위치:** `bottom: 64px` (Bottom Nav 64px 위에 fixed)

---

## 11. 모달/바텀시트 처리 방식

### HTML 구조
```html
<div class="modal" id="modal-example">
  <div class="modal-overlay"></div>
  <div class="modal-sheet">
    <div class="modal-handle"></div>
    <div class="modal-content"><!-- 내용 --></div>
  </div>
</div>
```

### CSS
```css
.modal {
  display: none;
  position: fixed; inset: 0;
  z-index: 200;
  align-items: flex-end;
}
.modal.is-open { display: flex; }

.modal-overlay {
  position: absolute; inset: 0;
  background: rgba(0, 0, 0, 0.40);
}
.modal-sheet {
  position: relative;
  width: 100%; max-width: 390px;
  background: var(--color-surface);
  border-radius: 24px 24px 0 0;
  padding: 16px var(--page-px) 32px;
  transform: translateY(100%);
  transition: transform var(--dur-base) var(--ease);
}
.modal.is-open .modal-sheet {
  transform: translateY(0);
}
.modal-handle {
  width: 40px; height: 4px;
  background: var(--color-border);
  border-radius: 2px;
  margin: 0 auto 16px;
}
```

### 사용 시나리오
- **이미지 소스 선택**: 카메라 / 갤러리 선택 바텀시트
- **음악 선택**: 음악 검색 바텀시트 (추후 확장)
- **프로필 편집**: 편집 폼 바텀시트

---

## 12. 샘플 데이터 구조

### Record 객체
```js
{
  id: 'rec-001',
  title: '봄날 산책',
  content: '오늘은 정말 따뜻한 봄날이었다. 벚꽃이 한창이어서 기분이 좋았다.',
  image: null,              // Base64 string or null
  musicTitle: 'Cherry Blossom',
  artist: 'IU',
  musicLink: '',
  emotion: {
    happiness:  80,
    excitement: 60,
    calm:       70,
    sadness:    10,
    courage:    50
  },
  createdAt: '2025-03-20T10:30:00'
}
```

### 샘플 기록 (3개 시드)
| id | title | date |
|----|-------|------|
| rec-001 | 봄날 산책 | 2025-03-20 |
| rec-002 | 비 오는 날의 카페 | 2025-04-05 |
| rec-003 | 한강에서의 저녁 | 2025-05-12 |

### User 객체
```js
{
  nickname: '어제보다 오늘',
  profileImage: null,
  intro: '매일의 순간을 기록하는 중'
}
```

### LocalStorage Keys
| Key | 타입 | 내용 |
|-----|------|------|
| `ost-user` | Object | 사용자 정보 |
| `ost-records` | Array | 기록 목록 |
| `ost-settings` | Object | 앱 설정 (테마 등) |

---

## 13. 이후 Supabase 연결을 고려한 구조

### 함수 시그니처 유지 전략
`storage.js`의 모든 함수 시그니처를 동결하고 내부 구현만 교체:

```js
// 현재 (LocalStorage)
getRecords() { return JSON.parse(localStorage.getItem('ost-records')) ?? []; }

// 이후 (Supabase — 시그니처 동일)
async getRecords() {
  const { data } = await supabase.from('records').select('*').order('created_at', { ascending: false });
  return data ?? [];
}
```

### 준비 사항
- `js/config.js` 파일 생성 (상수 자리 표시):
  ```js
  export const SUPABASE_URL  = '';  // 추후 채움
  export const SUPABASE_ANON_KEY = '';
  ```
- 소셜 로그인 버튼: 현재 데모 → 추후 `supabase.auth.signInWithOAuth()`
- 이미지 저장: 현재 `FileReader` Base64 → 추후 `supabase.storage.from('images').upload()`
- Record.image 필드: 현재 Base64 → 추후 Storage URL

---

## 14. 구현 순서

```
Phase 1 — 기초 설정 (예상 1일)
  ①  index.html 스캐폴딩 — 9개 section + 글로벌 컴포넌트
  ②  css/reset.css
  ③  css/variables.css — 디자인 토큰 전체 정의
  ④  css/common.css — #app, .page, .hidden, 스크롤 영역
  ⑤  js/router.js — 해시 라우터 기본 동작
  ⑥  js/app.js — DOMContentLoaded + router.init()

Phase 2 — 공통 컴포넌트 CSS (예상 0.5일)
  ⑦  css/components.css — 버튼, 인풋, 카드, 칩, 슬라이더, 모달
  ⑧  css/pages.css — 파일 생성 (화면 스타일 분리)

Phase 3 — 인증 화면 (예상 1일)
  ⑨  인트로: LP SVG + 글로우 배경 + 자동 전환 타이머
  ⑩  로그인: LP 소형 + 시작하기 버튼 + 텍스트 링크
  ⑪  간편로그인: 소셜 버튼 3개 + 데모 로그인 동작
  ⑫  이메일 로그인/회원가입: 탭 + 폼 검증

Phase 4 — 메인 화면 (예상 2일)
  ⑬  홈: Hero Card + 플레이리스트 가로 스크롤 + 최근 기록
  ⑭  타임라인: 연도 칩 필터 + 세로 타임라인 + Memory Card
  ⑮  스튜디오: 이미지 업로드 + 폼 + 감정 슬라이더 + 미리보기

Phase 5 — 부가 화면 (예상 1일)
  ⑯  마이페이지: 프로필 + 통계 카드 + 플레이리스트
  ⑰  Wrapped: Summary Card + 감정 바 차트 + 공유 버튼

Phase 6 — JS 기능 연결 (예상 1일)
  ⑱  js/storage.js: LocalStorage CRUD + 샘플 시드
  ⑲  각 pages/*.js: 데이터 바인딩 + 이벤트
  ⑳  기록 저장·삭제 플로우 완성

Phase 7 — 완성도 (예상 0.5일)
  ㉑  화면 전환 애니메이션 polish
  ㉒  Mini Player 상태 연결
  ㉓  감정 슬라이더 인터랙션 (색상 변화)
  ㉔  390px 기준 레이아웃 최종 검수
  ㉕  빈 상태(Empty State) UI 처리
```

---

## 15. 테스트 체크리스트

### 화면 전환
- [ ] 인트로 → 로그인 자동 전환 (2초 후)
- [ ] 인트로 → 로그인 수동 전환 (탭 시)
- [ ] 로그인 "시작하기" → 간편로그인
- [ ] 로그인 "로그인 링크" → 이메일 로그인
- [ ] 간편로그인 소셜 버튼 → 홈 (데모)
- [ ] 이메일 로그인 완료 → 홈
- [ ] Bottom Nav 4개 탭 이동 (홈 ↔ 타임라인 ↔ 마이)
- [ ] Nav "+" 버튼 → 스튜디오
- [ ] 스튜디오 "← 뒤로" → 홈
- [ ] 마이페이지 → Wrapped → 뒤로

### Bottom Nav / Mini Player 규칙
- [ ] 홈: Nav 표시 · Mini Player 표시
- [ ] 타임라인: Nav 표시 · Mini Player 표시
- [ ] 마이페이지: Nav 표시 · Mini Player **숨김**
- [ ] 인트로: Nav 숨김 · Mini Player 숨김
- [ ] 로그인: Nav 숨김 · Mini Player 숨김
- [ ] 스튜디오: Nav 숨김 · Mini Player 숨김
- [ ] Wrapped: Nav 숨김 · Mini Player 숨김

### 스튜디오 (기록 생성)
- [ ] 이미지 탭 → 파일 선택 다이얼로그 열림
- [ ] 이미지 선택 → 미리보기 표시
- [ ] 감정 슬라이더 5개 드래그 동작
- [ ] 슬라이더 값 숫자 실시간 업데이트
- [ ] 제목·내용 입력
- [ ] 음악 제목·아티스트 입력
- [ ] 저장 → LocalStorage 반영 확인
- [ ] 저장 후 홈으로 이동
- [ ] 홈 "최근 기록" 새 기록 반영

### 데이터 영속성
- [ ] 새로고침 후 기록 목록 유지
- [ ] 새로고침 후 사용자 정보 유지
- [ ] 타임라인 연도 칩 필터링 동작
- [ ] 빈 상태(기록 없음) UI 표시

### UI 스펙
- [ ] 390px 기준 레이아웃 이상 없음
- [ ] Pretendard — 한글 본문/버튼/입력창
- [ ] Poppins — "O.S.T" 로고, 숫자 강조
- [ ] 그린 글로우 배경 (인트로·로그인)
- [ ] 카드 border-radius: 20px, box-shadow 적용
- [ ] 버튼 border-radius: 9999px
- [ ] 입력창 border-radius: 16px
- [ ] Bottom Nav fixed 위치 유지 중 스크롤
- [ ] Mini Player Bottom Nav 위에 겹치지 않음
- [ ] 페이지 전환 fade 애니메이션 200~250ms
