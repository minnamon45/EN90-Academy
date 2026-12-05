import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 22, level: 'A2', cat: 'General Business English',
  objectives: ['أتكلم عن المستقبل بـ will و going to', 'أفرّق بين قرار لحظي وخطة', 'أنفي وأسأل بـ will / going to', 'أعد ضيف بحاجة (I will ...)'],
  related: ['Future', 'will', 'going to', 'Promises'],
  grammar: {
    titleAr: 'المستقبل: will و going to',
    explAr: 'will: قرار لحظي أو وعد أو توقع (I will help you). going to: خطة أو نية محددة قبل الكلام (I am going to study English tonight). بعد will الفعل عادي: will + verb. وgoing to: am/is/are + going to + verb.',
    explEn: 'Use "will" for instant decisions, offers and promises. Use "going to" for plans and intentions.',
    rules: ['I will help you. (offer/promise)', 'I am going to start a course next month. (plan)', 'Negative: will not (won\'t), am/is/are not going to', 'Question: Will you ...? / Are you going to ...?', 'Time words: tomorrow, next week, in two days, soon'],
    structure: 'Subject + will + verb   |   Subject + am/is/are going to + verb',
    positive: ['I will call a taxi for you.', 'We are going to open a new restaurant.', 'The manager will arrive tomorrow.'],
    negative: ['I will not forget.', 'She is not going to work on Friday.', 'We won\'t be late.'],
    questions: ['Will you send the report?', 'Are you going to attend the meeting?', 'What are you going to do tomorrow?'],
    mistakes: [
      { wrong: 'I will to help you.', right: 'I will help you.', noteAr: 'بعد will من غير to.' },
      { wrong: 'She will goes tomorrow.', right: 'She will go tomorrow.', noteAr: 'بعد will الفعل عادي.' },
      { wrong: 'I going to study.', right: 'I am going to study.', noteAr: 'لازم am/is/are.' },
    ],
    hotel: ['I will bring extra towels to your room.', 'The spa is going to open at 9 tomorrow.', 'Will you need a taxi?', 'We are going to train all staff next month.'],
  },
  vocab: [
    ['tomorrow', 'بكره', 'tuh-MOR-oh', 'I will call you tomorrow.'], ['next week', 'الأسبوع الجاي', 'nekst week', 'We are going to train next week.'], ['soon', 'قريبًا', 'soon', 'The manager will arrive soon.'], ['plan', 'خطة / يخطط', 'plan', 'We plan to open a spa.'], ['promise', 'وعد / يوعد', 'PROM-is', 'I promise to help.'], ['probably', 'غالبًا', 'PROB-uh-blee', 'It will probably rain.'],
    ['bring', 'يجيب', 'bring', 'I will bring a towel.'], ['arrange', 'يرتّب / ينظّم', 'uh-RAYNJ', 'I will arrange a taxi.', 'organize'], ['confirm', 'يأكّد', 'kun-FURM', 'I will confirm your booking.'], ['remind', 'يفكّر', 'ri-MYND', 'I will remind you.'], ['attend', 'يحضر', 'uh-TEND', 'I will attend the meeting.'], ['in two days', 'بعد يومين', 'in too dayz', 'I will finish in two days.'],
  ],
  listen: {
    script: ['Guest: My flight is at 6 a.m. tomorrow.', 'Mina: Do not worry. I will arrange a taxi for 3 a.m.', 'Guest: Will breakfast be ready?', 'Mina: We are going to prepare a breakfast box for you. I will send it to your room tonight.', 'Guest: Thank you. And I will pay now.', 'Mina: Of course. I will print your bill.'],
    q: [mc('What time is the flight?', ['3 a.m.', '6 a.m.', '9 a.m.'], 1, '6 a.m.', 'listening'), mc('What will Mina arrange?', ['A taxi', 'A tour', 'A room'], 0, 'a taxi.', 'listening'), mc('What is the hotel going to prepare?', ['A breakfast box', 'A cake', 'A map'], 0, 'breakfast box.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: I need a taxi tomorrow morning.', 'Mina: I will arrange it. What time?', 'Guest: At five.', 'Mina: I will confirm it and remind you tonight.'],
    roleplay: 'ضيف عنده 4 طلبات لبكره (تاكسي، فطار مبكر، فاتورة، شنطة). اوعده بـ I will ... واشرح خطة الفندق بـ going to.',
    qa: [['What are you going to do this weekend?', 'I am going to study English.'], ['Will you help me?', 'Yes, I will.'], ['What will you do after this course?', 'I will use English at work.']],
    challenge: 'اعمل 6 وعود لضيف و4 خطط شخصية للشهر الجاي.',
    pron: ['will', 'going to', 'tomorrow', 'arrange', 'confirm'],
    situations: ['وعد ضيف بخدمة', 'شرح خطة التدريب للفريق', 'تأكيد حجز لبكره'],
  },
  read: {
    title: 'Plans for Next Month',
    text: 'Next month, the hotel is going to open a new spa. The manager will hire three new employees. Training is going to start next Monday. Mina will help with the training and he will prepare the materials. The team believes the spa will be popular, and guests will probably book it every day.',
    ar: 'الشهر الجاي الفندق هيفتح spa جديد. المدير هيوظف ثلاث موظفين جداد. التدريب هيبدأ يوم الإثنين الجاي. مينا هيساعد في التدريب وهيجهز المواد. الفريق شايف إن الـ spa هيبقى مشهور والضيوف غالبًا هيحجزوه كل يوم.',
    vocab: ['hire', 'popular', 'materials'],
    q: [mc('What is the hotel going to open?', ['A spa', 'A bar', 'A shop'], 0, 'a new spa.', 'reading'), fi('The manager will ______ three new employees.', ['hire'], 'will hire.', 'reading'), mc('When will training start?', ['Next Monday', 'Tomorrow', 'Next year'], 0, 'next Monday.', 'reading')],
  },
  write: [['Write 5 sentences about your plans (going to) and 3 promises (will).', 'استخدم next week / tomorrow.', 'I am going to study English every day. I am going to learn 10 words. I will help you. I will call you tomorrow.', ['going to', 'will']], ['Write a short email: promise a guest a taxi tomorrow.', 'اكتب 3 جمل.', 'Dear Mr. Adam, I will arrange a taxi at 5 a.m. tomorrow. I will confirm it tonight. Best regards, Mina', ['will']]],
  quiz: [
    mc('I ___ help you. (offer)', ['will', 'am going', 'going to'], 0, 'عرض لحظي: will.', 'grammar'), mc('We ___ open a spa next month. (plan)', ['are going to', 'will to', 'going'], 0, 'خطة: going to.', 'grammar'), mc('She will ___ tomorrow.', ['goes', 'go', 'going'], 1, 'will + base verb.', 'grammar'),
    fi('He is ___ to start training.', ['going'], 'is going to.', 'grammar'), mc('Negative of "I will wait":', ['I will not wait.', 'I do not will wait.', 'I will no wait.'], 0, 'will not.', 'grammar'), or('I will arrange a taxi for you.', 'ترتيب الجملة.', 'grammar'), ma([['confirm', 'يأكد'], ['remind', 'يفكّر'], ['attend', 'يحضر'], ['promise', 'وعد']], 'مفردات.', 'vocabulary'),
  ],
});
