import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 38, level: 'B1', cat: 'Learning & Development',
  objectives: ['أشرح Training Needs Analysis (TNA)', 'أكتب أسئلة استبيان احتياج تدريبي', 'أستخدم Comparatives و Superlatives', 'أوصف الفجوة بين الأداء الحالي والمطلوب'],
  related: ['TNA', 'Skills gap', 'Comparatives'],
  grammar: {
    titleAr: 'Comparatives و Superlatives',
    explAr: 'للمقارنة بين اتنين: صفة قصيرة + er than (faster than). صفة طويلة: more + صفة + than (more important than). للأعلى بين كذا: the + est / the most. شواذ: good → better → the best, bad → worse → the worst.',
    explEn: 'Use comparatives for two things and superlatives for three or more.',
    rules: ['Our service is faster than last year.', 'This skill is more important than that one.', 'It is the best course we have.', 'Irregular: good/better/best, bad/worse/worst', 'as ... as (زي): as good as'],
    structure: 'adj-er / more + adj + than  |  the adj-est / the most + adj',
    positive: ['Housekeeping is busier than the spa.', 'English is the most urgent need.', 'Her results are better than before.'],
    negative: ['This training is not as useful as the last one.', 'It is not the most difficult skill.', 'The gap is not bigger than before.'],
    questions: ['Which skill is the most important?', 'Is the new team better than the old team?', 'Who is more experienced?'],
    mistakes: [
      { wrong: 'more faster', right: 'faster', noteAr: 'مش بنجمع more و er.' },
      { wrong: 'He is taller that me.', right: 'He is taller than me.', noteAr: 'than.' },
      { wrong: 'the most best', right: 'the best', noteAr: 'best superlative بالفعل.' },
    ],
    hotel: ['Which department needs the most training?', 'Guest feedback is better than last quarter.', 'English is more urgent than computer skills.'],
  },
  vocab: [
    ['needs analysis', 'تحليل الاحتياجات', 'needz uh-NAL-uh-sis', 'We start with a needs analysis.'], ['gap', 'فجوة', 'gap', 'There is a skills gap.'], ['survey', 'استبيان', 'SUR-vay', 'Staff completed a survey.'], ['interview', 'مقابلة', 'IN-ter-vyoo', 'We interview team leaders.'], ['observation', 'ملاحظة', 'ob-zer-VAY-shun', 'Observation shows real behavior.'], ['priority', 'أولوية', 'pry-OR-i-tee', 'English is a high priority.'],
    ['current level', 'المستوى الحالي', 'KUR-unt LEV-ul', 'Check the current level first.'], ['required level', 'المستوى المطلوب', 'ri-KWY-erd LEV-ul', 'The required level is B1.'], ['performance review', 'تقييم الأداء', 'per-FOR-muns ri-VYOO', 'Use performance reviews as data.'], ['feedback', 'تغذية راجعة', 'FEED-bak', 'Guest feedback shows needs.'], ['assess', 'يقيّم', 'uh-SES', 'We assess the staff level.'], ['recommend', 'يوصي', 'rek-uh-MEND', 'We recommend a short course.'],
  ],
  listen: {
    script: ['Mina: We ran a survey last week. English is the biggest need.', 'Manager: Is it more important than computer skills?', 'Mina: Yes. Forty percent of staff said English is more urgent than anything else.', 'Manager: What is the gap?', 'Mina: The current level is A2, but the required level is B1.', 'Manager: Then English training is our top priority.'],
    q: [mc('What is the biggest need?', ['English', 'Computers', 'Cooking'], 0, 'English.', 'listening'), mc('What is the required level?', ['B1', 'A1', 'C1'], 0, 'B1.', 'listening'), mc('What is the current level?', ['A2', 'B2', 'C2'], 0, 'A2.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Which skill is the most difficult for you?', 'Staff: Speaking is more difficult than writing.', 'Mina: Why?', 'Staff: I need more practice with guests.'],
    roleplay: 'اعمل مقابلة قصيرة مع موظف عن احتياجه التدريبي. قارن بين المهارات (more / most / better than).',
    qa: [['Which skill is the most important in your job?', 'Speaking is the most important.'], ['Is listening easier than speaking?', 'No, it is more difficult for me.'], ['What is the gap?', 'My current level is A2 and I need B1.']],
    challenge: 'قارن بين 4 مهارات بـ 8 جمل مقارنة.',
    pron: ['analysis', 'priority', 'survey', 'observation', 'assess'],
    situations: ['مقابلة احتياج', 'عرض نتيجة الاستبيان', 'اقتراح أولوية'],
  },
  read: {
    title: 'Training Needs Analysis',
    text: 'A Training Needs Analysis, or TNA, finds out who needs training and what kind. First, compare the current level with the required level. The difference is the gap. Then collect data from surveys, interviews, observation and performance reviews. Using more than one source is better than using only one. At the end, rank the needs by priority. The most urgent needs come first, and the training plan solves them.',
    ar: 'تحليل الاحتياج التدريبي (TNA) بيعرّفنا مين محتاج تدريب وإيه نوعه. أولاً قارن المستوى الحالي بالمطلوب. الفرق هو الفجوة. بعدين اجمع بيانات من استبيانات ومقابلات وملاحظة وتقييمات أداء. استخدام أكتر من مصدر أفضل من مصدر واحد. في الآخر رتّب الاحتياجات حسب الأولوية. الأكتر إلحاحًا الأول، وخطة التدريب بتحلّها.',
    vocab: ['collect', 'rank', 'urgent'],
    q: [mc('What is the gap?', ['The difference between current and required level', 'A broken tool', 'A meeting room'], 0, 'difference.', 'reading'), fi('Using more than one source is ______ than using one.', ['better'], 'better.', 'reading'), mc('What comes first in the plan?', ['The most urgent needs', 'The cheapest courses', 'Social events'], 0, 'most urgent.', 'reading')],
  },
  write: [['Write 5 survey questions for a TNA.', 'Which / How often / What.', 'Which skill is the most difficult for you? How often do you speak English at work? What training do you need most? Is writing easier than speaking? How confident are you with guests?', ['which', 'how']], ['Write a short result summary (4 sentences).', 'comparatives.', 'English is the most urgent need. Speaking is more difficult than reading. The current level is lower than the required level. We recommend a six-week course.', ['more', 'than']]],
  quiz: [
    mc('Speaking is ___ than writing.', ['more difficult', 'most difficult', 'difficulter'], 0, 'more + adj + than.', 'grammar'), mc('He is the ___ trainer.', ['best', 'most good', 'better'], 0, 'good → best.', 'grammar'), mc('Correct:', ['faster than', 'more faster than', 'fastest than'], 0, 'faster than.', 'grammar'),
    fi('This is not as useful ______ the last one.', ['as'], 'as...as.', 'grammar'), mc('Bad → ___ → worst', ['worse', 'badder', 'more bad'], 0, 'worse.', 'grammar'), or('English is the most urgent need.', 'ترتيب الجملة.', 'grammar'), ma([['gap', 'فجوة'], ['survey', 'استبيان'], ['priority', 'أولوية'], ['assess', 'يقيّم']], 'مفردات.', 'vocabulary'),
  ],
});
