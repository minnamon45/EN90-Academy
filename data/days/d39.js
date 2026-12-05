import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 39, level: 'B1', cat: 'Learning & Development',
  objectives: ['أكتب خطة تدريب سنوية بسيطة', 'أتكلم عن الجداول والمواعيد', 'أحدد ميعاد نهائي بـ by و from ... to', 'أستخدم Prepositions of time (in, on, at)'],
  related: ['Annual plan', 'Schedule', 'Prepositions of time'],
  grammar: {
    titleAr: 'Prepositions of Time: in / on / at',
    explAr: 'at مع الساعة والأوقات المحددة (at 9 a.m.). on مع الأيام والتواريخ (on Monday, on 5 May). in مع الشهور والفصول والسنين (in May, in 2027). كمان: from ... to, by (قبل أو عند ميعاد), during, for.',
    explEn: 'Use at for clock times, on for days and dates, in for months, seasons and years.',
    rules: ['at 9 a.m. / at noon / at night', 'on Monday / on 5 May', 'in March / in summer / in 2027', 'from Monday to Friday', 'by the end of June = قبل نهاية يونيو'],
    structure: 'at + time | on + day/date | in + month/year',
    positive: ['Training starts on Monday at 9 a.m.', 'The plan begins in January.', 'We finish by the end of June.'],
    negative: ['There is no training in August.', 'We do not meet on Fridays.', 'The course does not start before March.'],
    questions: ['What time does it start?', 'On which day is the workshop?', 'When does the plan end?'],
    mistakes: [
      { wrong: 'on May', right: 'in May', noteAr: 'الشهر مع in.' },
      { wrong: 'in Monday', right: 'on Monday', noteAr: 'اليوم مع on.' },
      { wrong: 'at 2027', right: 'in 2027', noteAr: 'السنة مع in.' },
    ],
    hotel: ['Check-in is at 2 p.m.', 'The workshop is on Tuesday.', 'We train new staff in the first week.'],
  },
  vocab: [
    ['annual plan', 'خطة سنوية', 'AN-yoo-ul plan', 'We prepare an annual plan.'], ['quarter', 'ربع سنة', 'KWOR-ter', 'Q1 means the first quarter.'], ['schedule', 'جدول', 'SKED-yool', 'The schedule is on the board.'], ['budget', 'ميزانية', 'BUJ-it', 'The training budget is limited.'], ['deadline', 'ميعاد نهائي', 'DED-lyn', 'The deadline is Friday.'], ['session', 'جلسة', 'SESH-un', 'Each session lasts two hours.'],
    ['duration', 'المدة', 'dyoo-RAY-shun', 'The duration is six weeks.'], ['target group', 'الفئة المستهدفة', 'TAR-git groop', 'The target group is front desk staff.'], ['topic', 'موضوع', 'TOP-ik', 'The topic is guest service.'], ['venue', 'مكان الانعقاد', 'VEN-yoo', 'The venue is the meeting room.'], ['approve', 'يعتمد / يوافق', 'uh-PROOV', 'The manager approved the plan.'], ['calendar', 'تقويم', 'KAL-in-der', 'Add it to the calendar.'],
  ],
  listen: {
    script: ['Mina: The annual training plan starts in January.', 'Manager: What is the first course?', 'Mina: English for front desk staff. It starts on 10 January at 9 a.m.', 'Manager: How long is it?', 'Mina: Six weeks, from January to the end of February. The venue is the meeting room.', 'Manager: Good. Please send the budget by Friday.'],
    q: [mc('When does the plan start?', ['In January', 'In June', 'On Friday'], 0, 'January.', 'listening'), mc('What time does the first course start?', ['9 a.m.', '2 p.m.', '6 p.m.'], 0, '9 a.m.', 'listening'), mc('When is the budget due?', ['By Friday', 'In March', 'At noon'], 0, 'by Friday.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: The workshop is on Tuesday.', 'Staff: What time?', 'Mina: At 10 in the morning, in the meeting room.', 'Staff: How long is it?', 'Mina: Two hours.'],
    roleplay: 'قدّم خطة تدريب لسنة: 4 دورات بمواعيدها (in / on / at) لمدير.',
    qa: [['When does the course start?', 'It starts in March.'], ['What day is the session?', 'It is on Sunday.'], ['What time does it begin?', 'It begins at 10 a.m.']],
    challenge: 'اقول جدول أسبوع تدريب كامل بـ 8 جمل (يوم، ساعة، شهر).',
    pron: ['schedule', 'quarter', 'budget', 'duration', 'venue'],
    situations: ['عرض الخطة السنوية', 'تأكيد ميعاد ورشة', 'تعديل ميعاد'],
  },
  read: {
    title: 'The Annual Training Plan',
    text: 'An annual training plan lists the courses for the whole year. It shows the topic, the target group, the date, the duration and the budget. In the first quarter, many hotels train new staff because the season starts in spring. The plan must fit the business calendar: busy months have fewer sessions. HR sends the plan to managers, and the general manager approves it before the year begins.',
    ar: 'الخطة التدريبية السنوية بتسرد الدورات لسنة كاملة. بتوضح الموضوع والفئة المستهدفة والتاريخ والمدة والميزانية. في الربع الأول فنادق كتير بتدرّب الموظفين الجداد لأن الموسم بيبدأ في الربيع. لازم الخطة تناسب تقويم الشغل: الشهور المزدحمة فيها جلسات أقل. الموارد البشرية بتبعت الخطة للمديرين والمدير العام بيعتمدها قبل ما السنة تبدأ.',
    vocab: ['whole', 'fit', 'busy'],
    q: [mc('What does the plan show?', ['Topic, group, date, duration, budget', 'Only the budget', 'Only the date'], 0, 'all of these.', 'reading'), fi('Busy months have ______ sessions.', ['fewer'], 'fewer.', 'reading'), mc('Who approves the plan?', ['The general manager', 'The guest', 'The driver'], 0, 'general manager.', 'reading')],
  },
  write: [['Write a mini training calendar for 4 months (4 lines).', 'in / on / at.', 'In January: English for front desk, on Mondays at 9 a.m. In February: service standards, on Wednesdays at 10 a.m. In March: safety training. In April: leadership workshop.', ['in', 'on', 'at']], ['Write an email inviting staff to a workshop.', '4 جمل.', 'Dear team, the service workshop is on Tuesday 14 May at 10 a.m. in the meeting room. It lasts two hours. Please confirm by Friday.', ['on', 'at']]],
  quiz: [
    mc('The workshop is ___ Monday.', ['on', 'in', 'at'], 0, 'day = on.', 'grammar'), mc('It starts ___ 9 a.m.', ['at', 'on', 'in'], 0, 'time = at.', 'grammar'), mc('The plan begins ___ January.', ['in', 'on', 'at'], 0, 'month = in.', 'grammar'),
    fi('We finish ______ the end of June.', ['by'], 'by = قبل.', 'grammar'), mc('Correct:', ['in 2027', 'on 2027', 'at 2027'], 0, 'year = in.', 'grammar'), or('The workshop is on Tuesday at ten.', 'ترتيب الجملة.', 'grammar'), ma([['schedule', 'جدول'], ['budget', 'ميزانية'], ['deadline', 'ميعاد نهائي'], ['venue', 'مكان']], 'مفردات.', 'vocabulary'),
  ],
});
