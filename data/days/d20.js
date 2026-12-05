import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 20, level: 'A2', cat: 'General Business English',
  objectives: ['أعرف أشهر 20 فعل شاذ في الماضي', 'أكتب ed صح للأفعال المنتظمة وأنطقها', 'أستخدم الأفعال الشاذة في جمل ماضي', 'أتجنب أخطاء did + الماضي'],
  related: ['Irregular verbs', 'Regular verbs', 'Pronunciation of -ed'],
  grammar: {
    titleAr: 'الأفعال المنتظمة وغير المنتظمة',
    explAr: 'الأفعال المنتظمة بتاخد ed. غير المنتظمة بتتغير شكلها ولازم تحفظها: go → went, have → had, see → saw. نطق ed: /t/ بعد أصوات زي work → worked، /d/ بعد clean → cleaned، /id/ بعد t و d زي start → started.',
    explEn: 'Regular verbs add -ed. Irregular verbs change form and must be learned. -ed is pronounced /t/, /d/ or /id/.',
    rules: ['go → went, have → had, see → saw, take → took, make → made', 'come → came, give → gave, get → got, write → wrote, speak → spoke', 'buy → bought, eat → ate, drink → drank, leave → left, meet → met', '-ed sounds: worked /t/, cleaned /d/, started /id/', 'Negative/question: did + base verb (never past form): Did you go? I did not go.'],
    structure: 'Subject + past form   |   Subject + did not + base verb',
    positive: ['I went to work by bus.', 'She had a meeting.', 'We took the guest to his room.'],
    negative: ['I did not go.', 'He did not have time.', 'They did not see the manager.'],
    questions: ['Did you go to the meeting?', 'What did you eat?', 'Did she write the report?'],
    mistakes: [
      { wrong: 'I goed to work.', right: 'I went to work.', noteAr: 'go فعل شاذ: went.' },
      { wrong: 'Did you went?', right: 'Did you go?', noteAr: 'بعد Did: الفعل الأصلي.' },
      { wrong: 'She taked the key.', right: 'She took the key.', noteAr: 'take → took.' },
    ],
    hotel: ['The guest left a message at reception.', 'I made a reservation for room 301.', 'Housekeeping found a bag in the lobby.', 'The manager gave us a new schedule.'],
  },
  vocab: [
    ['go → went', 'يروح → راح', 'goh → went', 'I went to the meeting.'], ['have → had', 'عنده → كان عنده', 'hav → had', 'We had a busy day.'], ['see → saw', 'يشوف → شاف', 'see → saw', 'I saw the manager.'], ['take → took', 'ياخد → أخد', 'tayk → tuk', 'He took the keys.'], ['make → made', 'يعمل → عمل', 'mayk → mayd', 'I made a reservation.'], ['give → gave', 'يدي → أدّى', 'giv → gayv', 'She gave him a map.'],
    ['write → wrote', 'يكتب → كتب', 'ryt → roht', 'He wrote an email.'], ['buy → bought', 'يشتري → اشترى', 'by → bawt', 'We bought new towels.'], ['leave → left', 'يمشي → مشي', 'leev → left', 'The guest left at noon.'], ['find → found', 'يلاقي → لاقى', 'fynd → fownd', 'We found a phone.'], ['send → sent', 'يبعت → بعت', 'send → sent', 'I sent the invoice.'], ['meet → met', 'يقابل → قابل', 'meet → met', 'I met the new manager.'],
  ],
  listen: {
    script: ['Manager: Mina, what happened yesterday?', 'Mina: A guest left his bag in the lobby. Housekeeping found it and gave it to me.', 'Manager: Did you call the guest?', 'Mina: Yes, I did. I sent him an email and I called his phone. He came back and took the bag.', 'Manager: Good. Did you write a report?', 'Mina: Yes, I wrote it and sent it to you.'],
    q: [mc('What did the guest leave?', ['A bag', 'A key', 'A phone'], 0, 'a bag.', 'listening'), mc('Who found the bag?', ['Housekeeping', 'Security', 'The manager'], 0, 'Housekeeping found it.', 'listening'), mc('What did Mina write?', ['An email only', 'A report', 'A menu'], 1, 'I wrote it (a report).', 'listening')],
  },
  speak: {
    dialogue: ['Omar: What did you do last night?', 'Mina: I went home, had dinner and studied English.', 'Omar: Did you see the match?', 'Mina: No, I did not. I slept early.'],
    roleplay: 'مدير بيسأل عن تقرير الأمس: What did you do? Who did you meet? Did you send the report? جاوب بأفعال شاذة.',
    qa: [['What did you eat for breakfast?', 'I ate ...'], ['Where did you go yesterday?', 'I went to ...'], ['Did you send the email?', 'Yes, I did. I sent it this morning.']],
    challenge: 'قول الماضي لـ 20 فعل من الدرس بسرعة، وبعدين اعمل 5 جمل بيهم.',
    pron: ['bought', 'wrote', 'left', 'worked', 'started'],
    situations: ['تسليم تقرير الوردية', 'سؤال عن حادثة في الفندق', 'حكاية نهار الشغل'],
  },
  read: {
    title: 'The Lost Bag',
    text: 'Yesterday a guest left a black bag in the lobby. Housekeeping found it and gave it to reception. Mina wrote the guest\'s name in the log and sent him an email. In the afternoon, the guest came back and took his bag. He thanked the team and gave Mina a small gift.',
    ar: 'امبارح ضيف نسي شنطة سودا في اللوبي. الهاوس كيبينج لقتها وادتها للاستقبال. مينا كتب اسم الضيف في السجل وبعتله إيميل. بعد الضهر الضيف رجع وأخد شنطته. شكر الفريق وادّى مينا هدية صغيرة.',
    vocab: ['log', 'thanked', 'gift'],
    q: [mc('Who found the bag?', ['Housekeeping', 'Mina', 'The guest'], 0, 'Housekeeping found it.', 'reading'), fi('Mina sent the guest an ______.', ['email'], 'sent him an email.', 'reading'), mc('When did the guest come back?', ['In the morning', 'In the afternoon', 'At night'], 1, 'In the afternoon.', 'reading')],
  },
  write: [['Write a short report about a problem you solved (6 sentences, past simple).', 'First, then, after that.', 'A guest lost his key. I called Security. They found it. I gave the key to the guest. He thanked me. I wrote a report.', ['found', 'gave']], ['Write the past form of 10 irregular verbs.', 'go, have, see, take, make, give, write, buy, leave, send', 'went, had, saw, took, made, gave, wrote, bought, left, sent', ['went', 'had']]],
  quiz: [
    mc('go → ___', ['goed', 'went', 'gone'], 1, 'went.', 'grammar'), mc('I ___ an email yesterday. (write)', ['writed', 'wrote', 'written'], 1, 'wrote.', 'grammar'), mc('Did she ___ the keys?', ['took', 'take', 'takes'], 1, 'Did + take.', 'grammar'),
    fi('We ___ new towels. (buy)', ['bought'], 'bought.', 'grammar'), mc('Which has the /id/ sound?', ['worked', 'started', 'cleaned'], 1, 'started /id/.', 'grammar'), or('The guest left a bag.', 'ترتيب الجملة.', 'grammar'), ma([['saw', 'شاف'], ['found', 'لاقى'], ['left', 'مشي / ساب'], ['met', 'قابل']], 'مفردات.', 'vocabulary'),
  ],
});
