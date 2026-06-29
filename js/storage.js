/* storage.js — LocalStorage CRUD (Supabase 연결 시 내부만 교체) */

const KEYS = {
  USER:     'ost-user',
  RECORDS:  'ost-records',
  SETTINGS: 'ost-settings',
};

const SAMPLE_RECORDS = [
  {
    id: 'rec-001',
    title: '따뜻한 봄날',
    content: '따뜻한 봄햇살 아래 벚꽃이 흩날리던 날. 기분이 너무 좋았다.',
    image: 'assets/images/Forest.jpg',
    musicTitle: 'Forest',
    artist: 'ChoiYuRee',
    musicLink: '',
    emotion: { happiness: 90, excitement: 80, calm: 65, sadness: 5, courage: 60 },
    createdAt: '2025-04-21T10:00:00',
  },
  {
    id: 'rec-002',
    title: '비 내리는 오후',
    content: '창밖에 빗소리를 들으며 커피 한 잔. 이런 날이 참 좋다.',
    image: 'assets/images/Reset_DOYOUNG.jpg',
    musicTitle: 'Rainy Mood',
    artist: 'Agust D',
    musicLink: '',
    emotion: { happiness: 40, excitement: 20, calm: 88, sadness: 30, courage: 30 },
    createdAt: '2025-04-02T14:00:00',
  },
  {
    id: 'rec-003',
    title: '그 여름의 우리',
    content: '잊을 수 없는 여름, 우리가 함께했던 그 날들.',
    image: 'assets/images/View_SHINee.jpg',
    musicTitle: 'Summer Days',
    artist: 'offonoff',
    musicLink: '',
    emotion: { happiness: 85, excitement: 72, calm: 60, sadness: 12, courage: 75 },
    createdAt: '2004-08-19T19:00:00',
  },
  {
    id: 'rec-004',
    title: '떠나는 여행',
    content: '새로운 곳으로 떠나는 설렘. 여행의 시작은 언제나 두근거린다.',
    image: 'assets/images/LEMONADE_aespa.webp',
    musicTitle: 'Travel Playlist',
    artist: 'Various Artists',
    musicLink: '',
    emotion: { happiness: 75, excitement: 85, calm: 45, sadness: 10, courage: 90 },
    createdAt: '2024-07-01T09:00:00',
  },
];

export const storage = {
  /* ── 사용자 ── */
  getUser() {
    return JSON.parse(localStorage.getItem(KEYS.USER));
  },

  setUser(user) {
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  },

  /* ── 기록 ── */
  getRecords() {
    return JSON.parse(localStorage.getItem(KEYS.RECORDS)) ?? [];
  },

  saveRecord(record) {
    const records = this.getRecords();
    records.unshift(record);
    localStorage.setItem(KEYS.RECORDS, JSON.stringify(records));
  },

  deleteRecord(id) {
    const records = this.getRecords().filter(r => r.id !== id);
    localStorage.setItem(KEYS.RECORDS, JSON.stringify(records));
  },

  /* ── 설정 ── */
  getSettings() {
    return JSON.parse(localStorage.getItem(KEYS.SETTINGS)) ?? {};
  },

  setSettings(settings) {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  },

  /* ── 초기 샘플 데이터 ── */
  seed() {
    /* 샘플 버전이 바뀌면 강제 재시드 */
    const SEED_VERSION = 'v12';
    if (localStorage.getItem('ost-seed-ver') === SEED_VERSION) return;
    localStorage.removeItem(KEYS.RECORDS);
    localStorage.setItem(KEYS.RECORDS, JSON.stringify(SAMPLE_RECORDS));

    const existingUser = this.getUser();
    this.setUser({
      nickname: existingUser?.nickname ?? '어제보다 오늘',
      profileImage: 'assets/images/profile2.png',
      intro: existingUser?.intro ?? '매일의 순간을 기록하는 중',
    });
    localStorage.setItem('ost-seed-ver', SEED_VERSION);
  },
};
