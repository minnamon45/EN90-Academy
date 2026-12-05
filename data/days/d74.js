import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 74, level: 'B2', cat: 'Professional Speaking',
  objectives: ['أشارك في اجتماع وأقاطع بأدب', 'أطلب توضيح وأؤكد الفهم', 'أستخدم Question tags للتأكيد', 'أدير النقاش وأحافظ على الوقت'],
  related: ['Meetings', 'Interrupting', 'Question tags'],
  grammar: {
    titleAr: 'Question Tags والتأكيد',
    explAr: 'Question tag سؤال قصير في آخر الجملة للتأكيد أو طلب موافقة. الجملة المثبتة tag منفي، والمنفية tag مثبت: The meeting is at ten, isn\'t it? You have the report, don\'t you? We can\'t start yet, can we? الصوت بينزل لو إنت متأكد وبيطلع لو بتسأل فعلًا.',
    explEn: 'Question tags check information. Positive sentence + negative tag, negative sentence + positive tag.',
    rules: ['It is ten o\'clock, isn\'t it?', 'You sent the report, didn\'t you?', 'We can\'t start yet, can we?', 'There is time, isn\'t there?', 'I am right, aren\'t I?'],
    structure: 'Statement, + auxiliary (opposite polarity) + pronoun?',
    positive: ['The meeting is at ten, isn\'t it?', 'You have the agenda, don\'t you?', 'She will join us, won\'t she?'],
    negative: ['We can\'t start yet, can we?', 'He did not come, did he?', 'You are not busy, are you?'],
    questions: ['That makes sense, doesn\'t it?', 'We agree on this, don\'t we?', 'Could I just add something?'],
    mistakes: [
      { wrong: 'It is ten, is it?', right: 'It is ten, isn\'t it?', noteAr: 'عكس القطبية.' },
      { wrong: 'You sent it, don\'t you?', right: 'You sent it, didn\'t you?', noteAr: 'نفس زمن الفعل.' },
      { wrong: 'I am right, amn\'t I?', right: 'I am right, aren\'t I?', noteAr: 'aren\'t I.' },
    ],
    hotel: ['The guest checks out today, doesn\'t he?', 'Breakfast is included, isn\'t it?', 'You have the key card, haven\'t you?'],
  },
  vocab: [
    ['interrupt', 'يقاطع', 'in-tuh-RUPT', 'Sorry to interrupt.'], ['clarify', 'يوضّح', 'KLAIR-uh-fy', 'Could you clarify that?'], ['follow', 'يتابع / يفهم', 'FOL-oh', 'I am not sure I follow.'], ['point', 'نقطة', 'poynt', 'That is a good point.'], ['agree', 'يوافق', 'uh-GREE', 'I agree with Sara.'], ['object', 'يعترض', 'ob-JEKT', 'Does anyone object?'],
    ['chair', 'يدير الاجتماع', 'chair', 'Sara chairs the meeting.'], ['time limit', 'حد زمني', 'tym LIM-it', 'We have a time limit.'], ['on track', 'ماشي في الموضوع', 'on trak', 'Let us stay on track.'], ['summarize', 'يلخّص', 'SUM-uh-ryz', 'Let me summarize.'], ['floor', 'حق الكلام', 'flor', 'I will give you the floor.'], ['action item', 'مهمة', 'AK-shun Y-tum', 'Who takes this action item?'],
  ],
  listen: {
    script: ['Chair: Let us stay on track. We have only twenty minutes, haven\'t we?', 'Mina: Sorry to interrupt, but could I add a point about the schedule?', 'Chair: Of course. You have the floor.', 'Mina: The training is on Monday, isn\'t it? I am not sure everyone knows.', 'Chair: Good point. Could you clarify who will send the reminder?', 'Mina: I will. Let me summarize: reminder today, training Monday.'],
    q: [mc('How much time do they have?', ['Twenty minutes', 'Two hours', 'One day'], 0, 'twenty minutes.', 'listening'), mc('What does Mina want to add?', ['A point about the schedule', 'A joke', 'A menu'], 0, 'schedule.', 'listening'), mc('Who will send the reminder?', ['Mina', 'The chair', 'Nobody'], 0, 'Mina.', 'listening')],
  },
  speak: {
    dialogue: ['A: Sorry to interrupt, could I add something?', 'B: Please go ahead.', 'A: The deadline is Friday, isn\'t it?', 'B: Yes. Could you clarify what you need?'],
    roleplay: 'شارك في اجتماع: قاطع بأدب مرتين، اطلب توضيح، استخدم 3 question tags وخلّص الاتفاق.',
    qa: [['How do you interrupt politely?', 'Sorry to interrupt, but could I add something?'], ['How do you ask for clarification?', 'Could you clarify what you mean?'], ['How do you check information?', 'The meeting is at ten, isn\'t it?']],
    challenge: 'قول 8 question tags صح بزمن مختلف.',
    pron: ['interrupt', 'clarify', 'object', 'summarize', 'floor'],
    situations: ['مقاطعة بأدب', 'طلب توضيح', 'تلخيص الاتفاق'],
  },
  read: {
    title: 'Taking Part in Meetings',
    text: 'In a meeting, speak when you have something useful to say. If you need to interrupt, use polite phrases such as "Sorry to interrupt" or "Could I add something?" If you do not understand, ask: "Could you clarify that?" Question tags like "isn\'t it?" help you check facts. The chair keeps the group on track and gives each person the floor. At the end, someone summarizes the decisions and the action items, so everybody leaves with the same understanding.',
    ar: 'في الاجتماع اتكلم لما يكون عندك حاجة مفيدة. لو محتاج تقاطع استخدم عبارات مهذبة زي "Sorry to interrupt" أو "Could I add something?". لو مفهمتش اسأل: "Could you clarify that?". الـ question tags زي "isn\'t it?" بتساعدك تتأكد من المعلومات. رئيس الاجتماع بيخلّي المجموعة في الموضوع وبيدّي كل واحد حق الكلام. في الآخر حد بيلخّص القرارات والمهام فكل الناس تمشي بنفس الفهم.',
    vocab: ['useful', 'understanding', 'decisions'],
    q: [mc('How do you interrupt politely?', ['Sorry to interrupt', 'Stop talking', 'Be quiet'], 0, 'polite.', 'reading'), fi('The chair keeps the group on ______.', ['track'], 'track.', 'reading'), mc('Why summarize at the end?', ['Same understanding', 'To waste time', 'To end early'], 0, 'same understanding.', 'reading')],
  },
  write: [['Write 5 question tags about a meeting.', 'tags.', 'The meeting is at ten, isn\'t it? You have the agenda, don\'t you? We can\'t start yet, can we? She will join us, won\'t she? He sent the report, didn\'t he?', ['isn\'t it', 'don\'t you']], ['Write a short follow-up email after a meeting.', '4 جمل.', 'Dear team, thank you for attending today. We agreed to start training on Monday. Sara will send the reminder. Please contact me if anything is unclear. Best regards, Mina', ['agreed', 'thank you']]],
  quiz: [
    mc('The meeting is at ten, ___?', ['isn\'t it', 'is it', 'doesn\'t it'], 0, 'opposite.', 'grammar'), mc('You sent it, ___?', ['didn\'t you', 'don\'t you', 'aren\'t you'], 0, 'did.', 'grammar'), mc('We can\'t start yet, ___?', ['can we', 'can\'t we', 'do we'], 0, 'positive tag.', 'grammar'),
    fi('I am right, ______ I?', ['aren\'t'], 'aren\'t I.', 'grammar'), mc('Polite interruption:', ['Sorry to interrupt, but ...', 'Stop.', 'No.'], 0, 'polite.', 'grammar'), or('Sorry to interrupt, could I add something?', 'ترتيب الجملة.', 'grammar'), ma([['clarify', 'يوضّح'], ['interrupt', 'يقاطع'], ['object', 'يعترض'], ['floor', 'حق الكلام']], 'مفردات.', 'vocabulary'),
  ],
});
