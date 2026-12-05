import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 51, level: 'B1', cat: 'Business Communication',
  objectives: ['أحضر وأدير اجتماع بسيط بالإنجليزي', 'أكتب agenda و minutes', 'أستخدم Passive في المحاضر', 'أستخدم عبارات الاجتماعات (Let us start, Any questions?)'],
  related: ['Meetings', 'Agenda', 'Minutes', 'Passive'],
  grammar: {
    titleAr: 'Passive Voice في محاضر الاجتماعات (Past / Future)',
    explAr: 'المحاضر بتحتاج الفعل أهم من الفاعل: The plan was approved. (Past: was/were + past participle). The report will be sent on Friday. (Future: will be + past participle). بنستخدمها للقرارات والمهام.',
    explEn: 'Minutes often use the passive for decisions and actions: was approved, will be sent.',
    rules: ['The budget was approved.', 'Two actions were agreed.', 'The report will be sent on Friday.', 'The next meeting will be held on 10 June.', 'by + الشخص (لو مهم): It will be sent by HR.'],
    structure: 'was/were + past participle | will be + past participle',
    positive: ['The training plan was approved.', 'A new schedule was discussed.', 'The minutes will be sent tomorrow.'],
    negative: ['The proposal was not accepted.', 'The date has not been decided.', 'The report will not be ready on Monday.'],
    questions: ['Was the budget approved?', 'When will the minutes be sent?', 'Who was asked to prepare it?'],
    mistakes: [
      { wrong: 'The plan approved.', right: 'The plan was approved.', noteAr: 'was.' },
      { wrong: 'The report will sent.', right: 'The report will be sent.', noteAr: 'will be.' },
      { wrong: 'Two decisions was made.', right: 'Two decisions were made.', noteAr: 'plural = were.' },
    ],
    hotel: ['The new check-in procedure was agreed.', 'Training will be held on Monday.', 'The complaint was resolved.'],
  },
  vocab: [
    ['agenda', 'جدول الأعمال', 'uh-JEN-duh', 'Send the agenda before the meeting.'], ['minutes', 'محضر الاجتماع', 'MIN-its', 'Who will take the minutes?'], ['chair', 'يرأس الاجتماع', 'chair', 'Sara will chair the meeting.'], ['attendee', 'حاضر', 'at-en-DEE', 'There are ten attendees.'], ['apologies', 'اعتذارات عن الحضور', 'uh-POL-uh-jeez', 'Apologies from Adam.'], ['item', 'بند', 'Y-tum', 'The first item is the schedule.'],
    ['action point', 'مهمة متفق عليها', 'AK-shun poynt', 'The action point is for HR.'], ['propose', 'يقترح', 'pruh-POHZ', 'I propose a new schedule.'], ['agree', 'يوافق', 'uh-GREE', 'We all agreed.'], ['postpone', 'يؤجّل', 'pohst-POHN', 'Let us postpone the decision.'], ['conclude', 'يختتم', 'kun-KLOOD', 'To conclude, we have three actions.'], ['AOB (any other business)', 'أي أمور أخرى', 'ay-oh-BEE', 'Any other business?'],
  ],
  listen: {
    script: ['Chair: Let us start. Thank you all for coming. Apologies were received from Adam.', 'Chair: The first item is the summer schedule. The new plan was discussed last week. Any comments?', 'Mina: I propose that shifts be shared fairly.', 'Chair: Agreed. This will be added to the plan. Next: training. It will be held on Monday.', 'Chair: To conclude, the minutes will be sent tomorrow. Any other business? No? Thank you.'],
    q: [mc('Who sent apologies?', ['Adam', 'Mina', 'Sara'], 0, 'Adam.', 'listening'), mc('When will training be held?', ['Monday', 'Friday', 'Sunday'], 0, 'Monday.', 'listening'), mc('When will the minutes be sent?', ['Tomorrow', 'Next month', 'Today'], 0, 'tomorrow.', 'listening')],
  },
  speak: {
    dialogue: ['Chair: Let us move to the next item.', 'Mina: May I add something?', 'Chair: Of course.', 'Mina: I suggest we postpone the decision until we have more data.', 'Chair: Good point. Any objections?'],
    roleplay: 'ترأس اجتماع 5 دقايق: افتح، اعرض 3 بنود، اطلب آراء، لخّص بالـ passive (was agreed / will be sent).',
    qa: [['How do you start a meeting?', 'Let us start. Thank you all for coming.'], ['What was decided?', 'The new schedule was approved.'], ['How do you end a meeting?', 'To conclude, we have three action points. Thank you.']],
    challenge: 'لخّص اجتماع في 6 جمل passive.',
    pron: ['agenda', 'minutes', 'attendee', 'postpone', 'conclude'],
    situations: ['افتتاح اجتماع', 'مقاطعة بأدب', 'تلخيص وإغلاق'],
  },
  read: {
    title: 'Minutes of a Team Meeting',
    text: 'Date: 5 May. Attendees: Sara (chair), Mina, Hana. Apologies: Adam. Item 1: The summer schedule was discussed and a fair rotation was agreed. Item 2: The training plan was approved, and the first session will be held on Monday. Item 3: The budget request was postponed until next week. Action points: Hana will prepare the rota by Thursday. Mina will send the minutes. Next meeting: 12 May at 10 a.m.',
    ar: 'التاريخ: 5 مايو. الحضور: سارة (رئيس الاجتماع) ومينا وهناء. اعتذار: آدم. البند 1: ناقشنا جدول الصيف واتفقنا على تدوير عادل. البند 2: اتعتمدت خطة التدريب وأول جلسة هتتعقد الإثنين. البند 3: طلب الميزانية اتأجّل للأسبوع الجاي. المهام: هناء هتجهّز الجدول قبل الخميس. مينا هيبعت المحضر. الاجتماع الجاي: 12 مايو الساعة 10.',
    vocab: ['rotation', 'rota', 'request'],
    q: [mc('What was postponed?', ['The budget request', 'Training', 'The schedule'], 0, 'budget request.', 'reading'), fi('Hana will prepare the ______.', ['rota'], 'rota.', 'reading'), mc('When is the next meeting?', ['12 May', '5 May', '1 June'], 0, '12 May.', 'reading')],
  },
  write: [['Write short minutes for a meeting (5 lines).', 'passive.', 'Date: 5 May. Item 1: The new schedule was approved. Item 2: Training will be held on Monday. Item 3: The budget was postponed. Action: Mina will send the minutes.', ['was', 'will be']], ['Write a meeting invitation email.', 'agenda.', 'Subject: Team meeting, 12 May. Dear team, please join the meeting on 12 May at 10 a.m. The agenda is attached. Please confirm your attendance. Best regards, Mina', ['agenda', 'meeting']]],
  quiz: [
    mc('The plan ___ approved yesterday.', ['was', 'is', 'will'], 0, 'past passive.', 'grammar'), mc('The minutes will ___ sent tomorrow.', ['be', 'been', 'being'], 0, 'will be.', 'grammar'), mc('Two actions ___ agreed.', ['were', 'was', 'are been'], 0, 'plural.', 'grammar'),
    fi('The report will ______ prepared by Hana. (be)', ['be'], 'will be.', 'grammar'), mc('Correct:', ['The date was not decided.', 'The date not was decided.', 'The date was not decide.'], 0, 'was not + pp.', 'grammar'), or('The minutes will be sent tomorrow.', 'ترتيب الجملة.', 'grammar'), ma([['agenda', 'جدول الأعمال'], ['minutes', 'محضر'], ['postpone', 'يؤجّل'], ['attendee', 'حاضر']], 'مفردات.', 'vocabulary'),
  ],
});
