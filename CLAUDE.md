
# CLAUDE.md

## Project Overview
Project: **O.S.T (Our Story Timeline)**

O.S.T는 사용자의 하루와 추억을 사진, 글, 감정, 음악과 함께 기록하는 감성 라이프 아카이빙 모바일 웹앱이다.
음악은 추억을 더욱 선명하게 만드는 보조 요소이며, 서비스의 중심은 '기록'이다.

## Tech Stack
- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Mobile Web App (390px 기준 Mobile First)

## Font (CDN)

```html
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard/dist/web/static/pretendard.css">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Typography Rules
- 기본 UI : Pretendard
- 본문, 버튼, 입력창, 설명 : Pretendard
- O.S.T 로고 및 영문 타이틀 : Poppins
- 숫자 강조 영역은 Poppins 사용 가능

## Implementation Goal
피그마 디자인을 최대한 동일하게 구현한다.
디자인을 임의로 변경하지 않는다.

## Design Keywords
- Warm
- Emotional
- Scrapbook
- Premium Diary
- Clean
- Rounded
- Soft Shadow
- Mobile First

Spotify 앱처럼 구현하지 않는다.
Pinterest, Apple Journal, 포토 다이어리 감성을 유지한다.

## Screen Flow
1. Intro
2. Login / Signup
3. Home
4. Timeline
5. Record Creation (Studio Room)
6. My Page
7. O.S.T Wrapped

## UI Characteristics

### Intro
- LP 레코드 중앙 배치
- 은은한 그린 그라데이션
- 시작 버튼

### Login
- 소셜 로그인(카카오, 구글, 이메일)
- 심플한 카드형 입력

### Home
- 상단 Hero Card
- 플레이리스트 카드
- 최근 기록 카드
- 하단 Mini Music Player
- Bottom Navigation 고정

### Timeline
- 연도 선택 Chip
- 세로 Timeline
- Memory Card 반복
- 하단 Mini Player 유지

### Record
- 이미지 업로드
- 제목
- 내용
- 감정 슬라이더
- 실시간 Preview
- 음악 카드

### My Page
- 프로필
- 활동 통계
- 플레이리스트
- 최근 기록

### Wrapped
- Full Width Summary Card
- 감정 통계
- 활동 통계
- 공유 버튼

## Components
- Button
- Input
- Card
- Timeline Card
- Music Card
- Emotion Slider
- Chip
- Mini Player
- Bottom Navigation
- Statistic Card
- Profile Card

## Color Guideline
Primary Green는 강조색으로만 사용.
배경은 White / Warm Gray 계열.
카드는 White Surface.
Border는 매우 연하게.
Soft Shadow 사용.

## Radius
Card : 20~24px
Button : 9999px
Input : 14~18px

## Animation
- 200~300ms ease
- fade
- slide-up
- scale
- page transition
- ripple(optional)

## Folder Structure
```
/
 index.html
 css/
  reset.css
  variables.css
  common.css
  components.css
  pages.css
 js/
  app.js
  router.js
  ui.js
  storage.js
  pages/
 assets/
  images/
  icons/
```

## Coding Rules
- Semantic HTML
- CSS 변수 적극 사용
- kebab-case class
- 재사용 가능한 컴포넌트 작성
- JavaScript는 기능별 모듈화
- 하드코딩 최소화

## Important Rules
- 피그마 디자인을 기준으로 구현한다.
- 레이아웃, 간격, 비율을 임의 변경하지 않는다.
- 모바일 앱처럼 자연스러운 스크롤 경험을 제공한다.
- Bottom Navigation은 모든 메인 화면에서 고정한다.
- Mini Player는 Home, Timeline, Record에서 유지한다.
- 이미지 비율을 유지한다.
- 전체적으로 따뜻하고 감성적인 UI를 유지한다.
