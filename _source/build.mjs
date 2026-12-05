import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
import { DAYS, LESSONS, WEEKS, PHASES, DICTIONARY, PHRASES, RESOURCES } from './data/index.js';
const OUT = path.resolve(process.argv[2] || path.join(HERE, '..'));
const C = (f) => fs.readFileSync(path.join(HERE, 'client', f), 'utf8');
fs.mkdirSync(OUT, { recursive: true });
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const J = (o) => JSON.stringify(o).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
const CSS = C('style.css'), CORE = C('core.js');
const NAV = [['index.html', 'Home', '🏠'], ['days.html', 'Days', '📅'], ['dictionary.html', 'Words', '📖'], ['review.html', 'Review', '🧠'], ['phrasebook.html', 'Phrases', '💬'], ['practice.html', 'Practice', '🎧'], ['tests.html', 'Tests', '📝'], ['progress.html', 'Progress', '📊'], ['settings.html', 'Settings', '⚙️']];
const BOT = ['index.html', 'days.html', 'dictionary.html', 'review.html', 'progress.html'];
const pages = [];
function page(file, { title, active, body, script = '', data = null }) {
  const links = NAV.map(([h, t]) => `<a class="l${h === active ? ' on' : ''}" href="${h}">${t}</a>`).join('');
  const bot = NAV.filter((n) => BOT.includes(n[0])).map(([h, t, i]) => `<a href="${h}" class="${h === active ? 'on' : ''}"><span>${i}</span>${t}</a>`).join('');
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${esc(title)} · EN90 Academy</title><meta name="theme-color" content="#0f2147"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/icon-192.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap" rel="stylesheet">
<script>try{if(JSON.parse(localStorage.getItem('en90.v2')).settings.dark)document.documentElement.classList.add('dark')}catch(e){}</script>
<style>${CSS}</style></head><body>
<header class="top"><div class="in"><a class="brand" href="index.html">EN90 <b>Academy</b></a>${links}<button class="tbtn theme" title="Dark / Light" type="button">🌓</button><button class="tbtn menu" type="button" aria-label="Menu">☰</button></div><nav class="drawer">${links}</nav></header>
<main class="wrap">${body}</main><nav class="bar-b">${bot}</nav>
<script src="firebase-config.js"></script>
<script>${CORE}</script>
${data ? `<script>window.D=${J(data)};</script>` : ''}${script ? `<script>${script}</script>` : ''}
</body></html>`;
  fs.writeFileSync(path.join(OUT, file), html); pages.push(file);
}
const dayFile = (n) => `day-${String(n).padStart(2, '0')}.html`;
const meta = (n) => DAYS[n - 1];
const say = (t, label = '🔊') => `<button type="button" class="btn sm ghost" data-say="${esc(t)}">${label}</button>`;
const ul = (a) => `<ul class="bul">${a.map((x) => `<li dir="auto">${esc(x)} ${/^[\x00-\x7F]+$/.test(x) ? say(x) : ''}</li>`).join('')}</ul>`;
const H = (t, sub) => `<div class="mb"><h1>${t}</h1>${sub ? `<div class="mut ar" style="text-align:start">${sub}</div>` : ''}</div>`;
let uid = 0;
const tog = (label, hide, inner, cls = 'ghost') => { const id = 't' + (++uid); return `<button type="button" class="btn sm ${cls}" data-toggle="#${id}" data-on="Hide ${hide}" data-off="${label}">${label}</button><div id="${id}" hidden class="note mt" dir="auto">${inner}</div>`; };
const sec = (key, title, ar, inner) => `<section class="card sec rv" id="s-${key}"><div class="between mb"><h2>${title} <span class="mut sm ar">${ar}</span></h2><button type="button" class="btn sm ghost" data-task="${key}">☐ Mark done</button></div>${inner}</section>`;

/* ================= LESSON PAGES ================= */
const FOCUS = { 26: ['grammar', 'vocabulary'], 27: ['listening'], 28: ['speaking'], 29: ['reading', 'writing'], 56: ['grammar', 'vocabulary'], 57: ['listening'], 58: ['speaking'], 59: ['writing'], 87: ['listening', 'reading'], 88: ['speaking'], 89: ['writing', 'speaking'] };
function poolRange(day) {
  const m = meta(day); const inWeek = DAYS.filter((d) => d.week === m.week && d.kind === 'lesson').map((d) => d.day);
  if (m.kind === 'assessment' && [6, 12, 18].includes(day)) return inWeek;
  if (day <= 30) return DAYS.filter((d) => d.day <= 24 && d.kind === 'lesson').map((d) => d.day);
  if (day <= 60) return DAYS.filter((d) => d.day > 30 && d.day <= 54 && d.kind === 'lesson').map((d) => d.day);
  if (day === 90) return DAYS.filter((d) => d.kind === 'lesson').map((d) => d.day);
  return DAYS.filter((d) => d.day > 60 && d.day <= 84 && d.kind === 'lesson').map((d) => d.day);
}
const pick = (arr, n, seed) => { const a = [...arr]; let x = seed; const out = []; while (a.length && out.length < n) { x = (x * 9301 + 49297) % 233280; out.push(a.splice(x % a.length, 1)[0]); } return out; };
const navLinks = (n) => `<div class="between mb">${n > 1 ? `<a class="btn ghost sm" href="${dayFile(n - 1)}">‹ Day ${n - 1}</a>` : '<span></span>'}<a class="btn ghost sm" href="days.html">All days</a>${n < 90 ? `<a class="btn ghost sm" href="${dayFile(n + 1)}">Day ${n + 1} ›</a>` : '<span></span>'}</div>`;
const LSCRIPT = C('lesson.js'), ESCRIPT = C('exam.js');

for (let n = 1; n <= 90; n++) {
  const m = meta(n), l = LESSONS[n];
  if (m.kind === 'lesson') {
    if (!l) throw new Error('missing lesson ' + n);
    const g = l.grammar, sp = l.speaking, r = l.reading;
    const body = `${navLinks(n)}
<div class="mb rv"><div class="tn b">DAY ${n} · WEEK ${m.week} · ${esc(m.weekTitle)}</div><h1>Day ${n}: ${esc(m.titleEn)}</h1><div class="ar mut" style="text-align:start">${esc(m.titleAr)}</div><div class="row mt"><span class="badge g">Level ${esc(l.level)}</span><span class="badge">~${l.minutes} min</span>${l.related.map((x) => `<span class="badge">${esc(x)}</span>`).join('')}</div></div>
<div class="sticky"><div class="between"><b class="sm">Today: <span id="dpt">0/7 tasks</span></b><span class="tn">اضغط على أي قسم للانتقال</span></div><div class="pb mt"><i id="dpb"></i></div>
<div class="tabs">${[['grammar', 'Grammar'], ['vocab', 'Vocabulary'], ['listening', 'Listening'], ['speaking', 'Speaking'], ['reading', 'Reading'], ['writing', 'Writing'], ['quiz', 'Quiz']].map(([k, t]) => `<a href="#s-${k}">${t}</a>`).join('')}</div></div>
<div class="stack mt">
<div id="dcomp" hidden class="note g c b">🎉 Day ${n} completed! ${n < 90 ? `<a class="btn gold sm" href="${dayFile(n + 1)}">Next: Day ${n + 1} ›</a>` : ''}</div>
<section class="card rv"><h2>Learning objectives <span class="mut sm ar">أهداف اليوم</span></h2><ul class="bul ar">${l.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul></section>
${sec('grammar', 'Grammar', esc(g.titleAr), `<p class="ar">${esc(g.explAr)}</p><p dir="ltr">${esc(g.explEn)}</p>
<div class="note y mb"><b>Structure:</b> ${esc(g.structure)}</div><h3>Rules</h3><ul class="bul ar">${g.rules.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<div class="g2 mt"><div class="note g"><b>✅ Positive</b>${ul(g.positive)}</div><div class="note o"><b>🚫 Negative</b>${ul(g.negative)}</div><div class="note"><b>❓ Questions</b>${ul(g.questions)}</div></div>
<h3 class="mt">Common mistakes <span class="sm mut ar">أخطاء شائعة</span></h3>${g.mistakes.map((x) => `<div class="mis"><s dir="ltr">${esc(x.wrong)}</s> → <b dir="ltr">${esc(x.right)}</b><div class="ar sm mut">${esc(x.noteAr)}</div></div>`).join('')}
<h3 class="mt">At the hotel <span class="sm mut ar">في الفندق</span></h3>${ul(g.hotel)}${l.languageFocusAr ? `<div class="note mt ar">${esc(l.languageFocusAr)}</div>` : ''}`)}
${sec('vocab', 'Vocabulary', 'المفردات', `<div class="g2">${l.vocab.map((v) => `<div class="card" style="box-shadow:none"><div class="voc"><div><div class="big-w">${esc(v.en)} ${say(v.en)}</div><div class="tn">/${esc(v.pron)}/${v.syn ? ' · ' + esc(v.syn) : ''}</div></div><button type="button" class="btn sm ghost" data-save="${esc(v.en.toLowerCase())}">☆ Save</button></div><div class="ar b">${esc(v.ar)}</div><div class="sm mut" dir="ltr">${esc(v.example)} ${say(v.example)}</div></div>`).join('')}</div><p class="tn mt">اضغط ☆ Save علشان الكلمة تظهر في صفحة Review.</p>`)}
${sec('listening', 'Listening', 'الاستماع', `<div class="note y mb ar">${esc(l.listening.note)}</div><div class="row mb"><button type="button" class="btn" id="lplay">▶ Play dialogue</button><button type="button" class="btn ghost" id="lslow">🐢 Slow</button><button type="button" class="btn ghost" id="lstop">■ Stop</button></div>${tog('Show script', 'script', `<ul class="bul" dir="ltr">${l.listening.script.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`)}<h3 class="mt">Questions</h3><div id="quiz-listening"></div>`)}
${sec('speaking', 'Speaking', 'المحادثة', `<h3>Dialogue</h3><div class="stack" style="--x:0">${sp.dialogue.map((d) => `<div class="note" dir="ltr"><b>${esc(d.who)}:</b> ${esc(d.line)} ${say(d.line)}</div>`).join('')}</div>
<div class="note y mt ar"><b>Role play:</b> ${esc(sp.roleplay)}</div><h3 class="mt">Questions & model answers</h3>${sp.qa.map((x) => `<div class="mb"><div class="b" dir="ltr">${esc(x.q)} ${say(x.q)}</div>${tog('Model answer', 'model', esc(x.model))}</div>`).join('')}
<h3 class="mt">Pronunciation practice</h3><div class="stack">${sp.pronunciation.map((w) => `<div data-rec="${esc(w)}"></div>`).join('')}</div>
<h3 class="mt">Challenge</h3><p class="ar">${esc(sp.challenge)}</p><div data-rec="${esc(sp.qa[0] ? sp.qa[0].model : sp.dialogue[0].line)}"></div>
<h3 class="mt">Situations</h3><ul class="bul ar">${sp.situations.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`)}
${sec('reading', 'Reading', 'القراءة', `<h3>${esc(r.title)}</h3><p class="rd" dir="ltr">${esc(r.text)}</p><div class="row">${say(r.text, '🔊 Listen')}</div>${tog('Arabic translation', 'Arabic translation', `<div class="ar">${esc(r.ar)}</div>`)}<div class="row mt"><span class="mut sm">New words:</span>${r.vocab.map((v) => `<span class="badge g">${esc(v)}</span>`).join('')}</div><h3 class="mt">Comprehension</h3><div id="quiz-reading"></div>`)}
${sec('writing', 'Writing', 'الكتابة', `${l.writing.map((w, i) => `<div class="mb"><div class="b" dir="ltr">Task ${i + 1}: ${esc(w.task)}</div><div class="ar sm mut">${esc(w.hintsAr)}</div><textarea class="t mt" rows="4" placeholder="Write here..." data-kw='${esc(JSON.stringify(w.keywords))}'></textarea><div class="tn">0 words · Target words/structures used: 0/${w.keywords.length} (${esc(w.keywords.join(', '))})</div>${tog('Show model answer', 'model answer', `Model answer: ${esc(w.model)}<div class="tn ar">قارن كتابتك بالنموذج: الترتيب، علامات الترقيم، الحروف الكبيرة. ده نموذج مش الإجابة الوحيدة.</div>`)}</div>`).join('')}<div class="note">تصحيح الكتابة التلقائي محتاج خدمة AI اختيارية. من صفحة <a href="tutor.html"><b>AI Tutor</b></a> تقدر تاخد تصحيح لو فعّلتها.</div>`)}
${sec('quiz', 'Daily Quiz', 'اختبار اليوم', `<div class="note mb ar">اختبار اليوم: ${l.quiz.length} أسئلة. تقدر تعيد المحاولة، وبيتحسب آخر نتيجة.</div><div id="quiz-daily"></div>`)}
</div>${navLinks(n)}`;
    const data = { day: n, script: l.listening.script, daily: l.quiz, listening: l.listening.questions.map((q) => ({ ...q, skill: 'listening' })), reading: l.reading.questions.map((q) => ({ ...q, skill: 'reading' })) };
    page(dayFile(n), { title: `Day ${n}: ${m.titleEn}`, active: 'days.html', body, script: LSCRIPT, data });
  } else {
    const avail = poolRange(n).filter((d) => LESSONS[d]);
    const focus = FOCUS[n] ?? ['grammar', 'vocabulary', 'listening', 'reading', 'writing', 'speaking']; const full = focus.length > 3;
    const pool = { grammar: [], vocabulary: [], listening: [], reading: [] };
    for (const d of avail) { const L = LESSONS[d];
      L.quiz.forEach((q) => pool[q.skill === 'vocabulary' ? 'vocabulary' : 'grammar'].push({ ...q, skill: q.skill === 'vocabulary' ? 'vocabulary' : 'grammar' }));
      L.listening.questions.forEach((q) => pool.listening.push({ ...q, skill: 'listening', script: L.listening.script }));
      L.reading.questions.forEach((q) => pool.reading.push({ ...q, skill: 'reading', text: undefined })); }
    const k = (x) => (full ? x : x * 2); const secs = [];
    ['grammar', 'vocabulary', 'listening', 'reading'].forEach((sk, i) => { if (focus.includes(sk)) secs.push({ skill: sk, qs: pick(pool[sk], k([10, 8, 6, 6][i]), n * 7 + i) }); });
    const wp = pick(avail.flatMap((d) => LESSONS[d].writing), 1, n)[0]; const sps = pick(avail.flatMap((d) => LESSONS[d].speaking.qa), 3, n + 3);
    const needW = focus.includes('writing'), needS = focus.includes('speaking');
    const readTexts = {}; // reading questions need their passage
    const kindLabel = m.kind === 'exam' ? 'Phase exam' : m.kind === 'revision' ? 'Revision day' : 'Assessment day';
    const rub = (kk, items) => `<div class="note mt"><div class="tn">Self-check (each point = 20%)</div>${items.map((t) => `<label class="row sm"><input type="checkbox" class="rub-${kk}"> ${t}</label>`).join('')}</div>`;
    const body = `${navLinks(n)}<div class="mb rv"><div class="tn b">DAY ${n} · ${kindLabel.toUpperCase()}</div><h1>Day ${n}: ${esc(m.titleEn)}</h1><div class="ar mut" style="text-align:start">${esc(m.titleAr)} · أسئلة من ${avail.length} درس</div></div>
<div id="dcomp" hidden class="note g c b">✅ Day ${n} finished.</div>
<div class="note y mb ar">الدرجة = Grammar 20% · Vocabulary 15% · Listening 15% · Reading 15% · Writing 15% · Speaking 20% (بتتحسب على الأقسام الموجودة في الاختبار ده). Grammar / Vocabulary / Listening / Reading بتتصحح تلقائيًا. Writing و Speaking بتقيّمهم بنفسك بمعيار من 5 نقاط، وده تقييم ذاتي مش تصحيح آلي.</div>
<div class="stack">${secs.map((x) => `<section class="card rv"><h2 style="text-transform:capitalize">${x.skill} <span class="sm mut">(${({ grammar: 20, vocabulary: 15, listening: 15, reading: 15 })[x.skill]}%)</span></h2>${x.skill === 'listening' ? '<p class="sm mut ar">دوس Play audio قبل ما تجاوب كل سؤال.</p>' : ''}<div id="quiz-${x.skill}"></div></section>`).join('')}
${needW && wp ? `<section class="card rv"><h2>Writing <span class="sm mut">(15% · self-assessed)</span></h2><p class="b" dir="ltr">${esc(wp.task)}</p><textarea class="t" id="extxt" rows="5" placeholder="Write at least 10 words…"></textarea>${rub('writing', ['I answered the task completely', 'I used the grammar of the lesson', 'I checked spelling', 'I used lesson vocabulary', 'My text is clear and organized'])}${tog('Show model answer', 'model answer', esc(wp.model))}</section>` : ''}
${needS ? `<section class="card rv"><h2>Speaking <span class="sm mut">(20% · self-assessed)</span></h2>${sps.map((q) => `<div class="mb"><p class="b" dir="ltr">${esc(q.q)}</p><div data-rec="${esc(q.model)}"></div></div>`).join('')}${rub('speaking', ['I understood the question', 'I answered in a full sentence', 'My pronunciation is close to the model', 'I did not stop for long pauses', 'I used lesson vocabulary'])}</section>` : ''}
<div id="exfin"><button class="btn gold big" id="exbtn" disabled>Finish assessment &amp; save result</button><span class="sm mut" id="exhint" style="margin-inline-start:.7rem">سلّم كل الأقسام الأول (واكتب وقيّم لو فيه Writing / Speaking).</span></div></div>`;
    // reading questions: attach passage so the learner can read it
    for (const x of secs) if (x.skill === 'reading') x.qs.forEach((q) => { const src = avail.map((d) => LESSONS[d]).find((L) => L.reading.questions.some((r) => r.q === q.q)); if (src) q.passage = src.reading.text; });
    page(dayFile(n), { title: `Day ${n}: ${m.titleEn}`, active: 'tests.html', body: body.replace('<div class="stack">', `<div class="stack">`), script: ESCRIPT, data: { day: n, kind: m.kind, secs, needW, needS, weights: { grammar: 20, vocabulary: 15, listening: 15, reading: 15, writing: 15, speaking: 20 } } });
  }
}

/* ================= OTHER PAGES ================= */
const DAYSLIM = DAYS.map((d) => ({ day: d.day, week: d.week, phase: d.phase, kind: d.kind, t: d.titleEn, a: d.titleAr, wt: d.weekTitle, wa: d.weekTitleAr }));
page('index.html', { title: 'Home', active: 'index.html', script: C('home.js'), data: { days: DAYSLIM },
  body: `<div class="hero rv"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><div><div class="sm mut">أهلاً <span data-name></span></div><h1>90-Day English Academy</h1><div class="mut ar" style="text-align:start">إنجليزي الفنادق والموارد البشرية والبزنس</div><div class="mt"><a id="cta" class="btn gold big" href="day-01.html">▶ Start Day 1</a></div></div><div class="ring"><svg width="110" height="110"><circle class="bgc" cx="55" cy="55" r="48"/><circle class="fg" id="ringc" cx="55" cy="55" r="48"/></svg><b id="ringt">0%</b></div></div></div>
<div class="g3 mt"><div class="card stat rv"><div class="v" id="stDone">0</div><div class="k">Days completed</div></div><div class="card stat rv"><div class="v" id="stStreak">0</div><div class="k">Day streak</div></div><div class="card stat rv"><div class="v" id="stAvg">—</div><div class="k">Avg quiz score</div></div><div class="card stat rv"><div class="v" id="stWords">0</div><div class="k">Saved words</div></div></div>
<section class="card mt rv"><div class="between"><h2 id="todayT">Today's plan</h2><span class="badge g" id="todayN"></span></div><div class="pb mt"><i id="todayB"></i></div><div class="g2 mt" id="todayL"></div></section>
<h2 class="mt">Where to next? <span class="mut sm ar">روح على طول</span></h2>
<div class="g2"><a class="card hov rv" href="days.html"><b>📅 90-Day Roadmap</b><div class="sm mut ar">كل الأيام والأسابيع والمراحل</div></a><a class="card hov rv" href="dictionary.html"><b>📖 Dictionary</b><div class="sm mut ar">${DICTIONARY.length} مصطلح بنطق وأمثلة</div></a><a class="card hov rv" href="review.html"><b>🧠 Review cards</b><div class="sm mut ar">راجع الكلمات اللي حفظتها</div></a><a class="card hov rv" href="phrasebook.html"><b>💬 Business Phrasebook</b><div class="sm mut ar">${PHRASES.length} عبارة جاهزة</div></a><a class="card hov rv" href="practice.html"><b>🎧 Practice centers</b><div class="sm mut ar">استماع، محادثة، قراءة، كتابة</div></a><a class="card hov rv" href="tests.html"><b>📝 Tests & exams</b><div class="sm mut ar">اختبارات الأسبوع وامتحانات 30/60/90</div></a></div>` });
page('days.html', { title: '90-Day Roadmap', active: 'days.html', script: C('days.js'), data: { days: DAYSLIM, phases: PHASES, weeks: WEEKS.map((w) => ({ week: w.week, t: w.title, a: w.titleAr, phase: w.phase, days: w.days })) },
  body: `${H('90-Day Roadmap', 'اختار يومك. كل يوم صفحة مستقلة.')}<input class="t mb" id="q" placeholder="Search days… (مثلاً: past, meeting, 45)"><div id="list"></div>` });
page('dictionary.html', { title: 'Dictionary', active: 'dictionary.html', script: C('dict.js'), data: { words: DICTIONARY.map((d) => ({ id: d.id, en: d.en, ar: d.ar, p: d.pron, ex: d.example, c: d.cat, l: d.level, d: d.day || 0, s: d.syn || '', def: d.defEn || '' })) },
  body: `${H('Business English Dictionary', `${DICTIONARY.length} مصطلح (القاموس بيتبني من كلمات الدروس + مصطلحات إضافية)`)}<div class="row mb"><input class="t" id="q" style="flex:2;min-width:180px" placeholder="Search English or Arabic…"><select class="t" id="c" style="flex:1;min-width:150px"></select><select class="t" id="l" style="flex:1;min-width:110px"></select></div><div class="tn mb" id="cnt"></div><div class="g2" id="list"></div><div class="c mt"><button class="btn ghost" id="more" hidden>Show more</button></div>` });
page('review.html', { title: 'Review', active: 'review.html', script: C('review.js'), data: { words: DICTIONARY.map((d) => ({ id: d.id, en: d.en, ar: d.ar, p: d.pron, ex: d.example, d: d.day || 0 })) },
  body: `${H('Review cards', 'كروت مراجعة للكلمات. الكلمة اللي بتعرفها بتتأجل، واللي لأ بترجع بسرعة.')}<div class="row mb"><button class="chip sel" data-src="saved">⭐ Saved words</button><button class="chip" data-src="done">✅ From completed days</button><button class="chip" data-src="all">All words</button></div><div id="deck"></div>` });
page('phrasebook.html', { title: 'Phrasebook', active: 'phrasebook.html', script: C('phrases.js'), data: { phrases: PHRASES },
  body: `${H('Business Phrasebook', `${PHRASES.length} عبارة جاهزة للاجتماعات والعروض والإيميلات والفندق والتليفون`)}<div class="row mb"><input class="t" id="q" style="flex:2;min-width:180px" placeholder="Search phrases…"><select class="t" id="c" style="flex:1;min-width:150px"></select></div><div class="g2" id="list"></div>` });
const SK = { listening: ['🎧 Listening Center', 'مركز الاستماع', 'listening'], speaking: ['🎤 Speaking Center', 'مركز المحادثة', 'speaking'], reading: ['📚 Reading Center', 'مركز القراءة', 'reading'], writing: ['✍️ Writing Center', 'مركز الكتابة', 'writing'] };
const NOTE = { listening: 'النصوص أصلية ومكتوبة للدروس. الصوت بيتولّد من المتصفح (Text-to-Speech) وليس تسجيل لمتحدث حقيقي.', speaking: 'التسجيل بيتحفظ في المتصفح بس. مقارنة الكلام بتطابق الكلمات، مش تقييم للنطق.', reading: 'كل يوم فيه نص قصير وترجمته وأسئلة فهم.', writing: 'كل يوم فيه مهام كتابة بنموذج إجابة وعدّاد كلمات. التقييم ذاتي.' };
for (const [k, [t, ar, key]] of Object.entries(SK)) page(`${k}.html`, { title: t.replace(/^\S+ /, ''), active: 'practice.html', script: C('center.js'), data: { skill: k, key: key === 'listening' ? 'listening' : key === 'speaking' ? 'speaking' : key === 'reading' ? 'reading' : 'writing', days: DAYSLIM.filter((d) => d.kind === 'lesson').map((d) => ({ day: d.day, t: d.t, a: d.a })) },
  body: `${H(t, ar)}<div class="note y mb ar">${NOTE[k]}</div><div class="card mb"><div class="between"><b id="sum"></b><span class="tn">اختار يوم وهتفتح معاك على القسم ده مباشرة</span></div><div class="pb mt"><i id="sumb"></i></div></div><div class="g2" id="list"></div>` });
page('practice.html', { title: 'Practice', active: 'practice.html',
  body: `${H('Practice centers', 'اختار المهارة اللي عايز تتمرن عليها')}<div class="g2">${Object.entries(SK).map(([k, [t, ar]]) => `<a class="card hov rv" href="${k}.html"><b>${t}</b><div class="sm mut ar">${ar}</div></a>`).join('')}<a class="card hov rv" href="tutor.html"><b>🤖 AI English Tutor</b><div class="sm mut ar">اختياري. بيحتاج تفعيل من Vercel</div></a><a class="card hov rv" href="resources.html"><b>🔗 Resources</b><div class="sm mut ar">روابط خارجية اتأكدنا إنها بتفتح</div></a></div>` });
page('tests.html', { title: 'Tests', active: 'tests.html', script: C('tests.js'), data: { days: DAYSLIM.filter((d) => d.kind !== 'lesson') },
  body: `${H('Tests & exams', 'اختبار يومي في كل درس، واختبار أسبوعي، وامتحانات المراحل في يوم 30 و60 و90')}<div class="note mb ar">الاختبار اليومي في آخر كل صفحة درس (<a href="days.html"><b>Days</b></a>). الاختبارات الأسبوعية والمراجعة والامتحانات هنا. Grammar 20 · Vocabulary 15 · Listening 15 · Reading 15 · Writing 15 · Speaking 20.</div><div class="g2" id="list"></div>` });
page('progress.html', { title: 'Progress', active: 'progress.html', script: C('progress.js'), data: { days: DAYSLIM },
  body: `${H('My Progress', 'أرقامك الحقيقية بس. لو مفيش بيانات هتلاقي "No data yet".')}<div class="g3 mb" id="stats"></div><section class="card mb rv"><h2>Skills <span class="sm mut ar">من نتائج الاختبارات</span></h2><div id="skills"></div></section><section class="card mb rv"><h2>Last 7 days <span class="sm mut ar">دقايق المذاكرة</span></h2><div id="week"></div></section><section class="card mb rv"><h2>Recent results</h2><div id="res"></div></section><div class="row"><button class="btn ghost" id="exp">⬇ Export my data</button></div>` });
page('settings.html', { title: 'Settings', active: 'settings.html', script: C('settings.js'),
  body: `${H('Settings', 'الإعدادات والحساب والنسخ الاحتياطي')}<div class="stack"><section class="card"><h2>Profile</h2><label class="sm">Name</label><input class="t" id="nm" placeholder="Your name"><label class="sm mt">Daily goal (minutes)</label><input class="t" id="goal" type="number" min="10" max="240"><label class="row mt"><input type="checkbox" id="dk"> Dark mode</label></section>
<section class="card"><h2>Account & sync <span class="sm mut ar">Firebase</span></h2><div id="acc"></div></section>
<section class="card"><h2>Reminders</h2><div class="note y ar mb">التذكيرات بتوصل كـ Push على الموبايل أو الكمبيوتر لو فعّلت Firebase Cloud Messaging والدالة المجدولة على Vercel (شوف ملف الشرح). من غير كده مفيش تذكيرات، وماحدش بيدّعي غير كده.</div><label class="row"><input type="checkbox" id="rem"> Daily reminder</label><label class="sm mt">Study time</label><input class="t" id="tm" type="time"><div class="row mt"><button class="btn ghost" id="push">Enable push on this device</button></div><div class="sm mt" id="pmsg"></div></section>
<section class="card"><h2>Backup</h2><div class="row"><button class="btn ghost" id="exp">⬇ Export JSON</button><label class="btn ghost" for="imp">⬆ Import JSON</label><input type="file" id="imp" accept=".json" hidden><button class="btn red" id="rst">Reset all progress</button></div></section></div>` });
page('resources.html', { title: 'Resources', active: 'practice.html',
  body: `${H('Resources', 'كل رابط هنا اتفتح فعلًا ورجع HTTP 200 يوم 5 ديسمبر 2026. مفيش ادعاء عن مدة أو Transcript.')}<div class="g2">${RESOURCES.map((r) => `<a class="card hov rv" href="${esc(r.url)}" target="_blank" rel="noopener"><div class="between"><b>${esc(r.title)}</b><span class="badge g">${esc(r.level)}</span></div><div class="sm mut">${esc(r.site)} · ${esc(r.category)}</div><div class="sm mt">${esc(r.objective)}</div><div class="tn mt">Checked: ${esc(r.verified)}</div></a>`).join('')}</div>` });
page('tutor.html', { title: 'AI Tutor', active: 'practice.html', script: C('tutor.js'),
  body: `${H('AI English Tutor', 'اختياري: بيشتغل بس لو فعّلت AI_API_KEY في Vercel')}<div class="note y mb ar" id="tstat">بنشوف لو المدرس الذكي متفعّل…</div><div class="card"><div class="chat" id="chat"></div><div class="row mt"><input class="t" id="inp" style="flex:1" placeholder="اكتب جملة أو سؤال…"><button class="btn gold" id="send">Send</button></div><div class="tn mt">المدرس الذكي مش بيقيّم نطق. الردود ممكن تحتاج مراجعتك.</div></div>` });

/* ================= STATIC FILES ================= */
const S = path.join(HERE, 'static');
fs.cpSync(`${S}/icons`, `${OUT}/icons`, { recursive: true }); fs.cpSync(`${S}/api`, `${OUT}/api`, { recursive: true });
for (const f of ['firebase-messaging-sw.js', 'firestore.rules', 'vercel.json', '.env.example']) fs.copyFileSync(`${S}/${f}`, `${OUT}/${f}`);
fs.writeFileSync(`${OUT}/manifest.webmanifest`, fs.readFileSync(`${S}/manifest.webmanifest`, 'utf8').replace('"start_url": "./"', '"start_url": "index.html"'));
fs.writeFileSync(`${OUT}/firebase-config.js`, `// ===== إعدادات Firebase (اختيارية) =====
// املأ القيم من: Firebase Console > Project settings > Your apps > Web app > SDK setup and configuration.
// إعدادات الـ Web App مش أسرار (الحماية بتتم بـ Firestore Rules) فمسموح ترفعها على GitHub.
// لو سبتها فاضية: الموقع يشتغل بالكامل والتقدم يتحفظ على الجهاز فقط (localStorage).
window.EN90_FIREBASE = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: ''
};
// مفتاح VAPID العام للإشعارات (اختياري): Project settings > Cloud Messaging > Web Push certificates
window.EN90_VAPID = '';
`);
const core = ['index.html', 'days.html', 'dictionary.html', 'review.html', 'phrasebook.html', 'practice.html', 'tests.html', 'progress.html', 'settings.html', 'manifest.webmanifest', 'firebase-config.js'];
fs.writeFileSync(`${OUT}/sw.js`, `// Service worker بسيط: يخزّن الصفحات الأساسية علشان تفتح أوفلاين. غيّر VERSION عند كل تحديث للملفات.
const VERSION = 'en90-pages-v1';
const CORE = ${JSON.stringify(core)};
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE).catch(() => {}))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request).then((m) => m || caches.match('index.html'))));
});
`);
console.log('pages', pages.length);
