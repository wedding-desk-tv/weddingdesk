// ▼ 설치안내를 보고 따옴표 안에 값을 붙여 넣으세요.
self.WD_CONFIG = {
  // 1) 서버(Apps Script 웹 앱) 주소  예: 'https://script.google.com/macros/s/AKfy..../exec'
  API: 'https://script.google.com/macros/s/AKfycbzinCW6Wz-FEMzO93kQcKOTOcKTEaWPgH5qvitK59ZE2trkzTr3k2skt3Txw1ttxApHdQ/exec',

  // 2) 알림용 Firebase 설정 — Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → firebaseConfig 값
  FIREBASE: {
   apiKey: "AIzaSyDuNg5Khx8XY8-S-3rVAgmMVwBSQgoaRRM",
  authDomain: "weddingdesk-ccb53.firebaseapp.com",
  projectId: "weddingdesk-ccb53",
  storageBucket: "weddingdesk-ccb53.firebasestorage.app",
  messagingSenderId: "998998716491",
  appId: "1:998998716491:web:70087741f21d314f1cddce"
  },

  // 3) 웹 푸시 인증서 공개 키 — 프로젝트 설정 → 클라우드 메시징 → 웹 푸시 인증서 → 키 쌍
  VAPID_KEY: 'BGCxM3GnWHhTNd89g3_BrWM2LOKgDyiBoXVL4fCiFCEuVhRUmciKkD4FzY_suQSq77-EQNwrMBiSXiA0AYfywhY'
};
