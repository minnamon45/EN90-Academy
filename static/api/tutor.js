// Vercel Serverless Function: optional AI tutor. The API key stays on the server (Environment Variables).
module.exports = async function handler(req, res) {
  const key = process.env.AI_API_KEY;
  if (req.method === 'GET') return res.status(200).json({ enabled: Boolean(key) });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!key) return res.status(503).json({ error: 'AI tutor is not configured (AI_API_KEY missing).' });
  const { messages = [], level = 'A1', day = 1 } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 20) return res.status(400).json({ error: 'Bad request' });
  const system = `You are "My English Tutor" for an Egyptian Arabic-speaking adult learner working in hotels and business (HR, training, management). Current level: ${level}, lesson day ${day} of 90. Rules: explain in simple Egyptian-friendly Arabic AND short English; keep answers short and simple for beginners; never use long complex sentences at A1; when correcting, show the corrected sentence, then a one-line reason in Arabic; for role play, play the guest/manager and stay in character, one short turn at a time; for writing, give grammar, spelling and better-sentence suggestions; never claim to score pronunciation.`;
  try {
    const r = await fetch(`${(process.env.AI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '')}/chat/completions`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: process.env.AI_MODEL || 'gpt-4o-mini', temperature: 0.4, max_tokens: 500, messages: [{ role: 'system', content: system }, ...messages.map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content).slice(0, 2000) }))] }),
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: j?.error?.message || 'AI provider error' });
    return res.status(200).json({ reply: j.choices?.[0]?.message?.content ?? '' });
  } catch (e) { return res.status(502).json({ error: 'Could not reach AI provider' }); }
}
