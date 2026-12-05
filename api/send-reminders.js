// Vercel Cron (see vercel.json; daily on Hobby plan, hourly if REMINDER_HOURLY=1 and schedule is '0 * * * *'): sends FCM push to users whose study hour matches and who have not studied today.
const { cert, getApps, initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { getMessaging } = require('firebase-admin/messaging');

module.exports = async function handler(req, res) {
  if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) return res.status(401).json({ error: 'Unauthorized' });
  if (!process.env.FIREBASE_SERVICE_ACCOUNT_JSON) return res.status(503).json({ error: 'FIREBASE_SERVICE_ACCOUNT_JSON missing' });
  if (!getApps().length) initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON)) });
  const db = getFirestore(); let sent = 0;
  const snap = await db.collection('user_settings').get();
  for (const d of snap.docs) {
    const st = d.data().settings; if (!st?.push || !st.fcmToken || !st.reminders) continue;
    const tz = st.timezone || 'UTC'; const now = new Date();
    const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hour12: false, timeZone: tz }).format(now));
    if (process.env.REMINDER_HOURLY === '1' && hour !== Number(String(st.studyTime || '19:00').split(':')[0])) continue; // على خطة Hobby الـ Cron مرة يوميًا، فالتذكير بيتبعت مرة في اليوم بغض النظر عن ساعتك
    const date = new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(now);
    const prog = (await db.collection('user_progress').doc(d.id).get()).data() || {};
    if ((prog.sessions?.[date] ?? 0) > 0) continue; // already studied today
    const done = Object.values(prog.days || {}).filter((x) => x.completedAt).length;
    try { await getMessaging().send({ token: st.fcmToken, notification: { title: 'Time to learn English!', body: `Your Day ${Math.min(90, done + 1)} lesson is waiting for you.` } }); sent++; }
    catch (e) { if (String(e?.code).includes('registration-token-not-registered')) await d.ref.set({ settings: { push: false, fcmToken: null } }, { merge: true }); }
  }
  return res.status(200).json({ sent });
}
