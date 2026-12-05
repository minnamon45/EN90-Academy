import curriculum from './curriculum.js';
import authoredList from './days/index.js';
import { PHRASES } from './phrasebook.js';
import { RESOURCES } from './resources.js';
import { EXTRA_TERMS } from './dictionary-extra.js';

export const PHASES = [
  { id: 1, name: 'English Foundations', ar: 'تأسيس اللغة', days: '1–30', goal: 'تأسيس اللغة الإنجليزية من الصفر' },
  { id: 2, name: 'English for Hospitality, HR & Business', ar: 'إنجليزي الفنادق والموارد البشرية والبزنس', days: '31–60', goal: 'استخدام الإنجليزية في بيئة العمل الفندقية والإدارية' },
  { id: 3, name: 'Professional English & Business Skills', ar: 'الإنجليزي المهني ومهارات البزنس', days: '61–90', goal: 'تطوير التواصل المهني والإداري' },
];
export const DAYS = curriculum;
export const LESSONS = {};
for (const a of authoredList) { const d = DAYS[a.day - 1]; LESSONS[a.day] = { ...a, titleEn: d.titleEn, titleAr: d.titleAr, kind: d.kind }; }
export const hasContent = (day) => !!LESSONS[day];
export const weekDays = (week) => DAYS.filter((d) => d.week === week);
export const WEEKS = Array.from(new Set(DAYS.map((d) => d.week))).map((w) => {
  const ds = weekDays(w); return { week: w, title: ds[0].weekTitle, titleAr: ds[0].weekTitleAr, phase: ds[0].phase, days: ds.map((d) => d.day) };
});
export const DICTIONARY = (() => {
  const seen = new Set(); const out = [];
  for (const l of Object.values(LESSONS)) for (const v of l.vocab) { const id = v.en.toLowerCase(); if (seen.has(id)) continue; seen.add(id); out.push({ ...v, id, day: l.day, level: l.level }); }
  for (const v of EXTRA_TERMS) { const id = v.en.toLowerCase(); if (seen.has(id)) continue; seen.add(id); out.push({ ...v, id, level: v.level || 'A2' }); }
  return out;
})();
export const CATEGORIES = Array.from(new Set(DICTIONARY.map((d) => d.cat))).sort();
export { PHRASES, RESOURCES };
export function questionPool(days) {
  const pool = { grammar: [], vocabulary: [], listening: [], reading: [] };
  for (const d of days) {
    const l = LESSONS[d]; if (!l) continue;
    for (const q of l.quiz) { const sk = q.skill === 'vocabulary' ? 'vocabulary' : 'grammar'; pool[sk].push({ ...q, skill: sk }); }
    for (const q of l.listening.questions) pool.listening.push({ ...q, skill: 'listening' });
    for (const q of l.reading.questions) pool.reading.push({ ...q, skill: 'reading' });
  }
  return pool;
}
