/* Firebase Cloud Messaging service worker (إشعارات الخلفية). التطبيق بيسجّله مع إعدادات Firebase كـ query params. */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
const p = new URL(self.location).searchParams;
if (p.get('apiKey')) {
  firebase.initializeApp({ apiKey: p.get('apiKey'), projectId: p.get('projectId'), messagingSenderId: p.get('messagingSenderId'), appId: p.get('appId') });
  const messaging = firebase.messaging();
  messaging.onBackgroundMessage((payload) => {
    const n = payload.notification || {};
    self.registration.showNotification(n.title || 'Time to learn English!', { body: n.body || 'Your lesson is waiting.', icon: 'icons/icon-192.png', data: { url: './' } });
  });
}
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(clients.openWindow((e.notification.data && e.notification.data.url) || './')); });
