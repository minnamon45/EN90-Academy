import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 46, level: 'B1', cat: 'Human Resources',
  objectives: ['أشرح Employee Engagement و Retention', 'أتكلم عن أسباب ترك الموظف للشغل', 'أستخدم Second Conditional', 'أقترح حلول لتحسين رضا الموظفين'],
  related: ['Engagement', 'Retention', 'Turnover', 'Second conditional'],
  grammar: {
    titleAr: 'Second Conditional: if + past, would + verb',
    explAr: 'لحاجات خيالية أو غير محتملة دلوقتي: If + Past Simple, would + base verb. If I were the manager, I would give more feedback. ونستخدم were مع كل الضمائر في الرسمي (If I were you). للنصيحة: If I were you, I would ...',
    explEn: 'Use the second conditional for unreal or unlikely situations. Use "were" for all persons.',
    rules: ['If we paid more, staff would stay.', 'If I were you, I would talk to HR.', 'What would you do if you got a promotion?', 'If + past simple (مش would بعد if)', 'could / might ممكن بدل would'],
    structure: 'If + past simple, would + base verb',
    positive: ['If staff felt valued, they would stay.', 'I would train more people if I had time.', 'If I were the manager, I would listen more.'],
    negative: ['If we did not give feedback, staff would not improve.', 'He would not leave if the team were happy.', 'I would not accept without a raise.'],
    questions: ['What would you do if you were the manager?', 'Would you stay if you got a raise?', 'If you could change one thing, what would it be?'],
    mistakes: [
      { wrong: 'If I would have time, I would help.', right: 'If I had time, I would help.', noteAr: 'past بعد if.' },
      { wrong: 'If I am you, I would go.', right: 'If I were you, I would go.', noteAr: 'were للنصيحة.' },
      { wrong: 'He would stays.', right: 'He would stay.', noteAr: 'base verb بعد would.' },
    ],
    hotel: ['If we had more staff, we would serve guests faster.', 'If I were you, I would ask for training.', 'Staff would stay longer if they had clear career paths.'],
  },
  vocab: [
    ['engagement', 'الارتباط والحماس الوظيفي', 'en-GAYJ-ment', 'Engagement improves service.'], ['retention', 'الاحتفاظ بالموظفين', 'ri-TEN-shun', 'Retention saves recruitment costs.'], ['turnover', 'معدل ترك الموظفين', 'TURN-oh-ver', 'Turnover is high in summer.'], ['motivation', 'دافع', 'moh-ti-VAY-shun', 'Motivation comes from respect.'], ['recognition', 'تقدير', 'rek-ug-NISH-un', 'Recognition makes staff proud.'], ['benefits', 'مزايا', 'BEN-i-fits', 'Benefits include insurance.'],
    ['career path', 'مسار وظيفي', 'kuh-REER path', 'Show staff a career path.'], ['work-life balance', 'توازن العمل والحياة', 'wurk-lyf BAL-uns', 'Good work-life balance reduces stress.'], ['bonus', 'مكافأة', 'BOH-nus', 'A bonus rewards results.'], ['resign', 'يستقيل', 'ri-ZYN', 'Two employees resigned.'], ['exit interview', 'مقابلة ترك العمل', 'EK-sit IN-ter-vyoo', 'HR holds an exit interview.'], ['satisfaction', 'رضا', 'sat-is-FAK-shun', 'Staff satisfaction is 80%.'],
  ],
  listen: {
    script: ['HR: Turnover is 30% this year. Why do people leave?', 'Mina: In the exit interviews, staff said they wanted a clear career path.', 'HR: What would you do if you were the manager?', 'Mina: If I were the manager, I would offer more training and recognition.', 'HR: Would that keep people?', 'Mina: I think so. If staff felt valued, they would stay longer.'],
    q: [mc('What is the turnover?', ['30%', '3%', '13%'], 0, '30%.', 'listening'), mc('What did staff want?', ['A clear career path', 'A longer shift', 'Less training'], 0, 'career path.', 'listening'), mc('What would Mina offer?', ['Training and recognition', 'Nothing', 'A new building'], 0, 'training and recognition.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: What would make you stay here longer?', 'Staff: If I had a clear career path, I would stay.', 'Mina: And if you got more training?', 'Staff: I would be happier.'],
    roleplay: 'اعمل exit interview: اسأل موظف ليه هيستقيل، وإيه اللي لو اتغيّر كان هيفضل. استخدم If ... would.',
    qa: [['What would you do if you were the manager?', 'I would give more feedback.'], ['Would you stay if you got a raise?', 'Yes, I probably would.'], ['If you could change one thing, what would it be?', 'I would change the schedule.']],
    challenge: 'اقول 8 اقتراحات لتحسين الرضا بـ If ... would.',
    pron: ['engagement', 'retention', 'turnover', 'recognition', 'resign'],
    situations: ['exit interview', 'اقتراح تحسينات للمدير', 'تحفيز موظف'],
  },
  read: {
    title: 'Keeping Good People',
    text: 'Hiring and training a new employee is expensive, so retention is important. Engaged employees care about their work and their guests. Research from many companies shows that people stay when they feel valued, see a career path and have a good manager. Pay matters, but it is not the only reason. If a hotel offered regular recognition, fair schedules and training, turnover would probably fall. Exit interviews help HR learn why people leave.',
    ar: 'توظيف موظف جديد وتدريبه غالي، فالاحتفاظ بالموظفين مهم. الموظف المرتبط بشغله بيهتم بشغله وبضيوفه. أبحاث شركات كتير بتوضح إن الناس بتفضل لما تحس بالتقدير وتشوف مسار وظيفي وعندها مدير كويس. المرتب مهم لكنه مش السبب الوحيد. لو الفندق قدّم تقدير منتظم وجداول عادلة وتدريب، معدل الترك غالبًا هيقل. مقابلات ترك العمل بتساعد الموارد البشرية تفهم ليه الناس بتمشي.',
    vocab: ['expensive', 'fair', 'research'],
    q: [mc('Why is retention important?', ['Hiring and training are expensive', 'Staff are free', 'Guests never notice'], 0, 'expensive.', 'reading'), fi('Pay matters, but it is not the ______ reason.', ['only'], 'only.', 'reading'), mc('What helps HR learn why people leave?', ['Exit interviews', 'Menus', 'Posters'], 0, 'exit interviews.', 'reading')],
  },
  write: [['Write 5 second-conditional sentences about improving your workplace.', 'If + past, would.', 'If we had more staff, we would serve guests faster. If managers gave more feedback, staff would improve. If I were the manager, I would offer training.', ['if', 'would']], ['Write a short exit-interview question list (5 questions).', 'أسئلة.', 'Why are you leaving? What did you like most? What would you change? Would you recommend us? What would make you stay?', ['would', 'why']]],
  quiz: [
    mc('If I ___ the manager, I would listen more.', ['were', 'am', 'would be'], 0, 'were.', 'grammar'), mc('If we paid more, staff ___ stay.', ['would', 'will', 'did'], 0, 'would.', 'grammar'), mc('Correct:', ['If I had time, I would help.', 'If I would have time, I help.', 'If I have time, I would helped.'], 0, 'past + would.', 'grammar'),
    fi('What ______ you do if you won a prize?', ['would'], 'would.', 'grammar'), mc('Advice:', ['If I were you, I would ask HR.', 'If I am you, I ask HR.', 'If I was you, I will ask.'], 0, 'If I were you.', 'grammar'), or('If I were you, I would ask.', 'ترتيب الجملة.', 'grammar'), ma([['retention', 'الاحتفاظ'], ['turnover', 'معدل الترك'], ['recognition', 'تقدير'], ['resign', 'يستقيل']], 'مفردات.', 'vocabulary'),
  ],
});
