// 웨딩데스크 앱 · 서비스 워커 (화면 파일 캐시 + 푸시 알림)
importScripts('config.js');
const CACHE = 'wd-v17';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const CFG = self.WD_CONFIG || {};

self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^wd-v/.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;   // 서버(API)·Firebase 요청은 건드리지 않음
  // 저장해 둔 화면을 바로 열고(빠름), 뒤에서 새 파일을 받아 다음에 열 때 반영해요
  const net = fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; });
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => {
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net.catch(() => caches.match('index.html'));
  }));
});

// 앱 아이콘 빨간 숫자 = 앱을 연 뒤로 새로 온 알림 수 (앱을 열면 0)
async function bumpBadge() {
  try {
    const c = await caches.open('wd-badge');
    const r = await c.match('/__wd_badge');
    const n = (r ? Number(await r.text()) || 0 : 0) + 1;
    await c.put('/__wd_badge', new Response(String(n)));
    if (self.navigator.setAppBadge) await self.navigator.setAppBadge(n);
  } catch (e) {}
}
// 알림 표시
function show(d) {
  d = d || {};
  return self.registration.showNotification(d.title || '웨딩데스크', {
    body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: d.tag || 'wd', renotify: true,
    data: { link: d.link || './' }
  });
}
if (CFG.FIREBASE && CFG.FIREBASE.apiKey) {
  importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
  firebase.initializeApp(CFG.FIREBASE);
  firebase.messaging().onBackgroundMessage(p => {
    return Promise.all([bumpBadge(), show(p.data)]);
  });
}
// 알림을 누르면 해당 예식 카드 열기
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const link = (e.notification.data && e.notification.data.link) || './';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.navigate(link).catch(() => {}); return c.focus(); } }
    return self.clients.openWindow(link);
  }));
});
