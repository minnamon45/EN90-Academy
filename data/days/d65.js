import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 65, level: 'B2', cat: 'Business English',
  objectives: ['أتكلم عن الإنتاجية وإدارة الوقت', 'أرتّب الأولويات', 'أستخدم Wish / If only للتمنّي', 'أقدم نصائح لتوفير الوقت'],
  related: ['Productivity', 'Time management', 'Wish'],
  grammar: {
    titleAr: 'Wish / If only (التمنّي)',
    explAr: 'wish + Past Simple لتمنّي حاجة مختلفة دلوقتي: I wish I had more time. wish + would لشكوى من حاجة بتحصل: I wish he would be on time. wish + Past Perfect للندم على الماضي: I wish I had started earlier. If only أقوى من wish.',
    explEn: 'Use wish + past simple for present wishes and wish + past perfect for regrets.',
    rules: ['I wish I had more time. (present)', 'I wish I had started earlier. (past regret)', 'I wish he would stop interrupting. (annoyance)', 'If only we had a better system!', 'مع wish نستخدم were: I wish I were more organized'],
    structure: 'wish + past simple / past perfect / would',
    positive: ['I wish I had a bigger team.', 'If only we had started earlier.', 'I wish the meeting would end on time.'],
    negative: ['I wish I did not have so many emails.', 'She wishes she had not missed the deadline.', 'I wish they would not change the plan.'],
    questions: ['Do you ever wish you had more time?', 'What do you wish you had done differently?', 'What would you wish for?'],
    mistakes: [
      { wrong: 'I wish I have more time.', right: 'I wish I had more time.', noteAr: 'past بعد wish.' },
      { wrong: 'I wish I was organized.', right: 'I wish I were organized.', noteAr: 'were رسمي.' },
      { wrong: 'I wish I started earlier.', right: 'I wish I had started earlier.', noteAr: 'ندم الماضي = past perfect.' },
    ],
    hotel: ['I wish we had more rooms at weekends.', 'I wish guests would arrive on time.', 'If only we had started training earlier.'],
  },
  vocab: [
    ['productivity', 'الإنتاجية', 'prod-uk-TIV-i-tee', 'Productivity rises with focus.'], ['prioritize', 'يرتّب الأولويات', 'pry-OR-i-tyz', 'Prioritize urgent tasks.'], ['urgent', 'عاجل', 'UR-junt', 'Urgent but not important.'], ['important', 'مهم', 'im-POR-tunt', 'Important work first.'], ['distraction', 'مشتت', 'dis-TRAK-shun', 'Phones are a distraction.'], ['multitask', 'يعمل أكتر من حاجة', 'mul-tee-TASK', 'Do not multitask all day.'],
    ['to-do list', 'قائمة مهام', 'too-DOO list', 'Write a to-do list.'], ['procrastinate', 'يسوّف', 'proh-KRAS-ti-nayt', 'Do not procrastinate.'], ['efficient', 'فعّال', 'i-FISH-unt', 'Be efficient.'], ['delegate', 'يفوّض', 'DEL-i-gayt', 'Delegate small tasks.'], ['workload', 'عبء العمل', 'WURK-lohd', 'Her workload is heavy.'], ['break', 'استراحة', 'brayk', 'Take a short break.'],
  ],
  listen: {
    script: ['Colleague: I wish I had more time. I have too many emails.', 'Mina: Do you prioritize? I use a to-do list and I check urgent tasks first.', 'Colleague: I wish I had started that earlier. I always procrastinate.', 'Mina: Try twenty-five minutes of focus, then a five-minute break. Also, turn off notifications.', 'Colleague: I wish my phone would stop buzzing.'],
    q: [mc('What does the colleague wish for?', ['More time', 'More money', 'A holiday'], 0, 'more time.', 'listening'), mc('How long is the focus period?', ['Twenty-five minutes', 'One hour', 'Five minutes'], 0, '25 minutes.', 'listening'), mc('What should he turn off?', ['Notifications', 'The computer', 'The lights'], 0, 'notifications.', 'listening')],
  },
  speak: {
    dialogue: ['A: I wish I had more time to study.', 'B: Why don\'t you study for 20 minutes every morning?', 'A: I wish I had started earlier.', 'B: It is not too late.'],
    roleplay: 'اشتكي لزميل من ضغط الشغل بـ I wish، وهو ينصحك بإدارة الوقت والأولويات.',
    qa: [['What do you wish you had?', 'I wish I had more time.'], ['How do you prioritize?', 'I do urgent and important tasks first.'], ['What distracts you?', 'My phone distracts me.']],
    challenge: 'قول 8 جمل wish / if only عن شغلك ووقتك.',
    pron: ['productivity', 'prioritize', 'distraction', 'procrastinate', 'efficient'],
    situations: ['نصيحة لزميل', 'تنظيم يوم شغل', 'الشكوى من ضغط'],
  },
  read: {
    title: 'Working Smarter',
    text: 'Productivity is not about working longer, it is about working smarter. First, prioritize: do important and urgent tasks before small ones. Second, protect your focus. Many people wish they had fewer distractions, so they turn off notifications and work in short blocks with breaks. Third, delegate tasks that others can do. Finally, review the day: what went well and what would you change? Small habits, repeated every day, make a big difference over a year.',
    ar: 'الإنتاجية مش إنك تشتغل أطول لكن تشتغل أذكى. أولاً رتّب الأولويات: اعمل المهم والعاجل قبل الصغير. ثانيًا احمي تركيزك. ناس كتير بتتمنى لو عندها تشتيت أقل فبتقفل الإشعارات وتشتغل في فترات قصيرة بينها راحة. ثالثًا فوّض المهام اللي حد تاني يقدر يعملها. أخيرًا راجع يومك: إيه اللي نجح وإيه اللي كنت هتغيّره؟ عادات صغيرة بتتكرر كل يوم بتعمل فرق كبير في سنة.',
    vocab: ['smarter', 'blocks', 'habits'],
    q: [mc('What is productivity about?', ['Working smarter', 'Working longer', 'Working alone'], 0, 'smarter.', 'reading'), fi('Turn off ______ to protect focus.', ['notifications'], 'notifications.', 'reading'), mc('What should you do at the end of the day?', ['Review the day', 'Delete everything', 'Stop working forever'], 0, 'review.', 'reading')],
  },
  write: [['Write 5 sentences with wish / if only about your work.', 'present and past.', 'I wish I had more time. I wish I had started earlier. If only we had a better system. I wish the meetings were shorter. I wish my phone would stop buzzing.', ['wish', 'if only']], ['Write 4 productivity tips for a new employee.', 'imperatives.', 'Write a to-do list every morning. Do urgent tasks first. Turn off notifications. Take a five-minute break every hour.', ['urgent', 'break']]],
  quiz: [
    mc('I wish I ___ more time.', ['had', 'have', 'will have'], 0, 'past after wish.', 'grammar'), mc('I wish I ___ started earlier. (regret)', ['had', 'have', 'would'], 0, 'past perfect.', 'grammar'), mc('I wish he ___ be on time. (annoyance)', ['would', 'is', 'will'], 0, 'wish + would.', 'grammar'),
    fi('If ______ we had a better system!', ['only'], 'If only.', 'grammar'), mc('Correct:', ['I wish I were more organized.', 'I wish I am more organized.', 'I wish I will be organized.'], 0, 'were.', 'grammar'), or('I wish I had more time.', 'ترتيب الجملة.', 'grammar'), ma([['prioritize', 'يرتب الأولويات'], ['distraction', 'مشتت'], ['procrastinate', 'يسوّف'], ['workload', 'عبء العمل']], 'مفردات.', 'vocabulary'),
  ],
});
