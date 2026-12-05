

export const mc = (q, options, answer, why, skill) => ({ type: 'mcq', q, options, answer, why, skill });
export const fi = (q, answers, why, skill) => ({ type: 'fill', q, answers, why, skill });
export const or = (answer, why, skill) => ({
  type: 'order', answer, why, skill,
  // deterministic shuffle so the same lesson always shows the same order
  words: shuffle(answer.replace(/[.?!]$/, '').split(' '), answer.length),
});
export const ma = (pairs, why, skill) => ({ type: 'match', pairs, why, skill });

function shuffle(arr, seed) {
  const a = [...arr]; let s = seed || 7;
  for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  if (a.join(' ') === arr.join(' ') && a.length > 1) a.reverse();
  return a;
}














export function L(s) {
  const vocab = s.vocab.map(([en, ar, pron, example, syn, cat]) => ({ en, ar, pron, example, syn, cat: cat || s.cat }));
  return {
    day: s.day, level: s.level, minutes: s.minutes ?? 60, objectives: s.objectives, related: s.related,
    grammar: s.grammar, languageFocusAr: s.languageFocusAr, vocab,
    listening: { script: s.listen.script, questions: s.listen.q, note: s.listen.note ?? 'نص أصلي مكتوب لهذا الدرس. الصوت بيتولّد من المتصفح (Text-to-Speech) وليس تسجيلاً لمتحدث حقيقي.' },
    speaking: {
      dialogue: s.speak.dialogue.map((l) => { const i = l.indexOf(':'); return { who: l.slice(0, i), line: l.slice(i + 1).trim() }; }),
      roleplay: s.speak.roleplay, qa: s.speak.qa.map(([q, model]) => ({ q, model })), challenge: s.speak.challenge,
      pronunciation: s.speak.pron, situations: s.speak.situations,
    },
    reading: { title: s.read.title, text: s.read.text, ar: s.read.ar, vocab: s.read.vocab, questions: s.read.q },
    writing: s.write.map(([task, hintsAr, model, keywords]) => ({ task, hintsAr, model, keywords })),
    quiz: s.quiz,
  };
}
