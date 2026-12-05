import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 45, level: 'B1', cat: 'Human Resources',
  objectives: ['أشرح إدارة الأداء (Performance Management)', 'أحدد أهداف SMART', 'أعطي وأستقبل تقييم أداء', 'أستخدم Present Perfect للإنجازات'],
  related: ['Performance', 'Appraisal', 'SMART goals'],
  grammar: {
    titleAr: 'Present Perfect للإنجازات + Adverbs of frequency',
    explAr: 'في التقييم بنتكلم عن الإنجازات حتى الآن بـ have/has + past participle: I have completed three courses. ونستخدم always, usually, often, sometimes, never قبل الفعل الأساسي وبعد to be: She is always on time. He often helps others.',
    explEn: 'Use the present perfect for achievements up to now. Frequency adverbs go before the main verb and after "to be".',
    rules: ['I have reached my target.', 'She has improved her scores.', 'He is always on time.', 'They often exceed expectations.', 'Never / rarely لها معنى نفي (متحطش not معاها)'],
    structure: 'have/has + past participle | always / usually / sometimes / never + verb',
    positive: ['He has trained five new staff.', 'She always meets her deadlines.', 'We have exceeded the target this quarter.'],
    negative: ['I have not finished my report yet.', 'He has never been late.', 'They have not reached the goal.'],
    questions: ['Have you met your targets?', 'How often do you receive feedback?', 'What have you achieved this year?'],
    mistakes: [
      { wrong: 'He never is late.', right: 'He is never late.', noteAr: 'بعد to be.' },
      { wrong: 'I have not never been late.', right: 'I have never been late.', noteAr: 'never لوحدها نفي.' },
      { wrong: 'She have improved.', right: 'She has improved.', noteAr: 'She = has.' },
    ],
    hotel: ['You have improved a lot this year.', 'You always greet guests warmly.', 'You have not met the target for upselling yet.'],
  },
  vocab: [
    ['performance', 'الأداء', 'per-FOR-muns', 'Performance is reviewed twice a year.'], ['appraisal', 'تقييم سنوي', 'uh-PRAY-zul', 'The appraisal is in December.'], ['target', 'هدف رقمي', 'TAR-git', 'The target is 90% satisfaction.'], ['goal', 'هدف', 'gohl', 'Set a clear goal.'], ['KPI', 'مؤشر أداء رئيسي', 'kay-pee-EYE', 'Each role has KPIs.'], ['strength', 'نقطة قوة', 'strength', 'Communication is his strength.'],
    ['area for improvement', 'مجال للتحسين', 'AIR-ee-uh for im-PROOV-ment', 'Time management is an area for improvement.'], ['achievement', 'إنجاز', 'uh-CHEEV-ment', 'This is a great achievement.'], ['exceed', 'يتجاوز', 'ik-SEED', 'He exceeded expectations.'], ['rating', 'التقدير', 'RAY-ting', 'Her rating is excellent.'], ['promotion', 'ترقية', 'pruh-MOH-shun', 'He got a promotion.'], ['review meeting', 'اجتماع التقييم', 'ri-VYOO MEE-ting', 'The review meeting lasts 30 minutes.'],
  ],
  listen: {
    script: ['Manager: Let us review your year. What have you achieved?', 'Mina: I have completed two courses and I have trained four new staff.', 'Manager: Good. You are always on time and guests often mention your name in feedback.', 'Mina: Thank you. What is my area for improvement?', 'Manager: You have not finished your reports on time yet. Let us set a goal for that.'],
    q: [mc('How many courses did Mina complete?', ['Two', 'Four', 'Ten'], 0, 'two.', 'listening'), mc('What is his strength?', ['He is always on time', 'He is late', 'He is quiet'], 0, 'always on time.', 'listening'), mc('What is the area for improvement?', ['Reports on time', 'Greeting guests', 'Uniform'], 0, 'reports.', 'listening')],
  },
  speak: {
    dialogue: ['Manager: What have you achieved this year?', 'Staff: I have reached my sales target.', 'Manager: What is your goal for next year?', 'Staff: To improve my English and lead a small team.'],
    roleplay: 'اعمل اجتماع تقييم: المدير يسأل عن الإنجازات والتحديات والأهداف، والموظف يرد بـ present perfect وfrequency adverbs.',
    qa: [['What have you achieved?', 'I have completed my training and reached my target.'], ['How often do you receive feedback?', 'I usually receive feedback every month.'], ['What is your goal?', 'My goal is to become a supervisor next year.']],
    challenge: 'اعمل 8 جمل عن إنجازاتك وعاداتك في الشغل.',
    pron: ['performance', 'appraisal', 'achievement', 'exceed', 'promotion'],
    situations: ['اجتماع تقييم', 'تحديد هدف', 'طلب ترقية'],
  },
  read: {
    title: 'Managing Performance',
    text: 'Performance management is a yearly cycle. First, manager and employee agree on goals. Good goals are SMART: specific, measurable, achievable, relevant and time-bound. During the year, the manager gives regular feedback. At the end, they hold an appraisal meeting. They talk about achievements, strengths and areas for improvement. Employees who have exceeded their targets may get a promotion or a bonus. The cycle then starts again.',
    ar: 'إدارة الأداء دورة سنوية. أولاً المدير والموظف يتفقوا على الأهداف. الأهداف الكويسة SMART: محددة وقابلة للقياس وممكنة ومناسبة ومحددة بوقت. خلال السنة المدير بيدّي ملاحظات منتظمة. في الآخر بيعملوا اجتماع تقييم. بيتكلموا عن الإنجازات ونقط القوة ومجالات التحسين. الموظفين اللي تخطّوا أهدافهم ممكن ياخدوا ترقية أو مكافأة. وبعدين الدورة بتبدأ من جديد.',
    vocab: ['cycle', 'specific', 'bonus'],
    q: [mc('What does SMART stand for?', ['Specific, measurable, achievable, relevant, time-bound', 'Simple, modern, active', 'Small, mixed, ready'], 0, 'SMART.', 'reading'), fi('Managers give regular ______ during the year.', ['feedback'], 'feedback.', 'reading'), mc('Who may get a promotion?', ['Employees who exceeded targets', 'Everyone', 'Nobody'], 0, 'exceeded targets.', 'reading')],
  },
  write: [['Write a SMART goal.', 'S M A R T.', 'I will improve my English speaking by completing 40 lessons and passing the Day 60 exam with at least 70% by the end of March.', ['will', 'by']], ['Write a short self-appraisal (5 sentences).', 'present perfect.', 'This year I have completed two courses. I have trained four new staff. I am always on time. I have not finished my reports on time yet. I want to improve this.', ['have', 'always']]],
  quiz: [
    mc('I ___ my target.', ['have reached', 'reached have', 'am reach'], 0, 'present perfect.', 'grammar'), mc('He ___ late.', ['is never', 'never is', 'does never'], 0, 'after to be.', 'grammar'), mc('She ___ improved her scores.', ['has', 'have', 'is'], 0, 'She has.', 'grammar'),
    fi('I have ______ been late.', ['never'], 'never.', 'grammar'), mc('Correct:', ['I have never been late.', 'I have not never been late.', 'I never have been late.'], 0, 'never alone.', 'grammar'), or('We have exceeded the target.', 'ترتيب الجملة.', 'grammar'), ma([['appraisal', 'تقييم سنوي'], ['target', 'هدف رقمي'], ['promotion', 'ترقية'], ['achievement', 'إنجاز']], 'مفردات.', 'vocabulary'),
  ],
});
