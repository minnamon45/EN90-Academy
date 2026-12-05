import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 24, level: 'A2', cat: 'Customer Service & Guest Relations',
  objectives: ['أستخدم can / could / should / must', 'أطلب بأدب وأعرض مساعدة', 'أنصح بـ should وأمنع بـ must not', 'أقول القواعد والتعليمات في الفندق'],
  related: ['Modal verbs', 'Requests', 'Advice', 'Rules'],
  grammar: {
    titleAr: 'can / should / must',
    explAr: 'can: قدرة أو إذن (I can speak English. Can I help you?). should: نصيحة (You should visit the museum). must: إلزام قوي (You must wear a badge). بعد modal الفعل عادي من غير to. النفي: cannot (can\'t)، should not، must not (ممنوع).',
    explEn: 'Modal verbs are followed by the base verb. Use can for ability/permission, should for advice, must for rules.',
    rules: ['can = ability/permission: I can help you.', 'could = polite request: Could you wait, please?', 'should = advice: You should book early.', 'must = obligation: Staff must wear a badge.', 'must not = prohibited: You must not smoke here.'],
    structure: 'Subject + can/should/must + base verb   |   Can/Should + subject + verb?',
    positive: ['I can speak English.', 'You should try the local food.', 'Staff must wear a badge.'],
    negative: ['I cannot open the door.', 'You should not wait outside.', 'Guests must not smoke in rooms.'],
    questions: ['Can I help you?', 'Could you spell your name?', 'Should I call a taxi?'],
    mistakes: [
      { wrong: 'I can to help you.', right: 'I can help you.', noteAr: 'بعد can من غير to.' },
      { wrong: 'She cans speak English.', right: 'She can speak English.', noteAr: 'can ما بتاخدش s.' },
      { wrong: 'You must to wear a badge.', right: 'You must wear a badge.', noteAr: 'must + base verb.' },
    ],
    hotel: ['Can I help you with your bags?', 'Could you please fill in this form?', 'Guests should keep valuables in the safe.', 'Staff must wash their hands.'],
  },
  vocab: [
    ['can', 'يقدر / ممكن', 'kan', 'Can I help you?'], ['could', 'ممكن (بأدب)', 'kud', 'Could you wait, please?'], ['should', 'المفروض', 'shud', 'You should book early.'], ['must', 'لازم', 'must', 'Staff must wear a badge.'], ['must not', 'ممنوع', 'must not', 'You must not smoke here.'], ['allowed', 'مسموح', 'uh-LOWD', 'Pets are not allowed.', 'permitted'],
    ['rule', 'قاعدة', 'rool', 'This is a hotel rule.'], ['safe', 'خزنة / آمن', 'sayf', 'Keep your passport in the safe.'], ['badge', 'بطاقة اسم', 'baj', 'Staff must wear a badge.'], ['valuables', 'أغراض قيّمة', 'VAL-yoo-ulz', 'Keep valuables in the safe.'], ['smoking', 'التدخين', 'SMOH-king', 'Smoking is not allowed.'], ['advice', 'نصيحة', 'ad-VYS', 'Can I give you advice?'],
  ],
  listen: {
    script: ['Guest: Can I smoke in the room?', 'Mina: I am sorry, you cannot. Smoking is not allowed in rooms, but you can smoke on the balcony.', 'Guest: Could I keep my passport somewhere safe?', 'Mina: Yes, you should keep it in the room safe.', 'Guest: Should I take a taxi to the museum?', 'Mina: You can, but I think you should take the metro. It is faster.'],
    q: [mc('Can the guest smoke in the room?', ['Yes', 'No', 'Only at night'], 1, 'you cannot.', 'listening'), mc('Where should he keep his passport?', ['In the room safe', 'In the lobby', 'In his bag'], 0, 'room safe.', 'listening'), mc('What does Mina suggest?', ['Taxi', 'Metro', 'Walk'], 1, 'take the metro.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: Can I bring my dog?', 'Mina: I am sorry. Pets are not allowed.', 'Guest: Should I tell the manager?', 'Mina: Yes, you should. He can help you with other options.'],
    roleplay: 'ضيف بيسأل: Can I ...? Should I ...? Must I ...? جاوبه بـ can / should / must / must not مع قواعد الفندق.',
    qa: [['Can you speak English?', 'Yes, I can. A little.'], ['What should a new employee do?', 'He should ask questions and learn.'], ['What must staff wear?', 'Staff must wear a badge.']],
    challenge: 'اعمل 10 جمل: 3 can، 3 should، 3 must، 1 must not عن شغلك.',
    pron: ['should', 'must', 'could', 'allowed', 'valuables'],
    situations: ['شرح قواعد الفندق للضيف', 'نصيحة سياحية', 'تعليمات السلامة لموظف جديد'],
  },
  read: {
    title: 'Hotel Rules',
    text: 'Welcome to our hotel. Guests can use the pool from 8 a.m. to 8 p.m. Guests must wear a swimsuit in the pool. Smoking is not allowed in the rooms, but guests can smoke on the balconies. You should keep valuables in the room safe. Guests must not make noise after 11 p.m. If you need help, you can call reception at any time.',
    ar: 'أهلاً بيكم في فندقنا. الضيوف يقدروا يستخدموا المسبح من 8 الصبح لـ 8 بالليل. لازم يلبسوا مايوه في المسبح. التدخين ممنوع في الغرف، لكن مسموح في البلكونات. المفروض تحط الحاجات القيّمة في الخزنة. ممنوع الضوضاء بعد 11 بالليل. لو محتاج مساعدة تقدر تتصل بالاستقبال في أي وقت.',
    vocab: ['swimsuit', 'noise', 'at any time'],
    q: [mc('When must guests be quiet?', ['After 11 p.m.', 'After 8 a.m.', 'At noon'], 0, 'after 11 p.m.', 'reading'), fi('Guests must wear a ______ in the pool.', ['swimsuit'], 'swimsuit.', 'reading'), mc('Where should guests keep valuables?', ['Room safe', 'Lobby', 'Pool'], 0, 'room safe.', 'reading')],
  },
  write: [['Write 6 hotel rules using must / must not / can.', 'عن المسبح والغرف والضوضاء.', 'Guests must wear a swimsuit in the pool. Guests must not smoke in rooms. Guests can use the gym from 6 a.m. Guests must not make noise after 11. You can call reception at any time. You should keep valuables in the safe.', ['must', 'can']], ['Write advice for a new employee (3 sentences with should).', 'ابدأ بـ You should ...', 'You should ask questions. You should arrive early. You should always smile.', ['should']]],
  quiz: [
    mc('I ___ speak English.', ['can', 'cans', 'can to'], 0, 'can + verb.', 'grammar'), mc('Staff ___ wear a badge. (rule)', ['must', 'can', 'could'], 0, 'must = إلزام.', 'grammar'), mc('You ___ smoke here. (prohibited)', ['must not', 'should', 'can'], 0, 'must not.', 'grammar'),
    fi('You ___ visit the museum. (advice)', ['should'], 'should.', 'grammar'), mc('Polite request:', ['Could you wait, please?', 'Wait!', 'You wait.'], 0, 'Could you ...?', 'grammar'), or('Staff must wear a badge.', 'ترتيب الجملة.', 'grammar'), ma([['safe', 'خزنة'], ['rule', 'قاعدة'], ['badge', 'بطاقة اسم'], ['advice', 'نصيحة']], 'مفردات.', 'vocabulary'),
  ],
});
