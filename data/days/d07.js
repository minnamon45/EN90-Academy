import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 7, level: 'A1', cat: 'General Business English',
  objectives: ['أستخدم المضارع البسيط للعادات والحقائق', 'أضيف s أو es مع he / she / it', 'أكوّن نفي بـ do not / does not', 'أسأل بـ Do / Does'],
  related: ['Present Simple', 'Habits', 'Third person -s'],
  grammar: {
    titleAr: 'المضارع البسيط Present Simple',
    explAr: 'بنستخدم المضارع البسيط للحاجات اللي بتتكرر كل يوم أو الحقائق: I work in a hotel. مع he / she / it بنزوّد s على الفعل: She works. في النفي والسؤال بنستخدم do / does وبعدها الفعل من غير s.',
    explEn: 'Use the present simple for habits, routines and facts. Add -s/-es for he, she, it. Use do/does for negatives and questions.',
    rules: ['I / You / We / They + verb: I work.', 'He / She / It + verb + s: She works.', 'go → goes, watch → watches, study → studies', 'Negative: do not / does not + verb (no s): She does not work.', 'Question: Do / Does + subject + verb: Does he work?'],
    structure: 'Subject + verb(s) + object   |   Subject + do/does not + verb   |   Do/Does + subject + verb?',
    positive: ['I work at a hotel.', 'She starts at 8 a.m.', 'They clean the rooms.'],
    negative: ['I do not work on Friday.', 'He does not speak German.', 'We do not serve lunch.'],
    questions: ['Do you work here?', 'Does she speak English?', 'Does the hotel have a pool?'],
    mistakes: [
      { wrong: 'She work in the lobby.', right: 'She works in the lobby.', noteAr: 'مع she لازم نزوّد s.' },
      { wrong: 'He does not works.', right: 'He does not work.', noteAr: 'بعد does not الفعل بيرجع عادي من غير s.' },
      { wrong: 'Does she speaks English?', right: 'Does she speak English?', noteAr: 'بعد Does الفعل من غير s.' },
    ],
    hotel: ['The receptionist greets every guest.', 'Housekeeping cleans the rooms every morning.', 'Do you offer airport transfer?', 'The restaurant does not open before 6 a.m.'],
  },
  vocab: [
    ['work', 'يشتغل', 'wurk', 'I work at a hotel.'], ['start', 'يبدأ', 'start', 'The shift starts at 8.', 'begin'], ['finish', 'ينتهي / يخلّص', 'FIN-ish', 'I finish at 4 p.m.', 'end'],
    ['open', 'يفتح', 'OH-pen', 'The restaurant opens at 6.'], ['close', 'يقفل', 'klohz', 'The pool closes at 8.'], ['clean', 'ينظّف', 'kleen', 'Housekeeping cleans rooms.'],
    ['serve', 'يقدّم (أكل)', 'surv', 'We serve breakfast.'], ['speak', 'يتكلم', 'speek', 'She speaks three languages.'], ['answer', 'يرد', 'AN-ser', 'I answer the phone.'],
    ['check', 'يراجع / يتأكد', 'chek', 'I check the reservations.'], ['greet', 'يرحّب', 'greet', 'We greet every guest.', 'welcome'], ['shift', 'وردية', 'shift', 'My shift starts at 7.'],
  ],
  listen: {
    script: ['Interviewer: What do you do, Sara?', 'Sara: I work at the front desk. I start at seven and I finish at three.', 'Interviewer: What do you do every day?', 'Sara: I greet guests, I answer the phone and I check the reservations.', 'Interviewer: Do you work on Friday?', 'Sara: No, I do not. I rest on Friday.'],
    q: [mc('When does Sara start work?', ['At 3', 'At 7', 'At 9'], 1, 'I start at seven.', 'listening'), mc('Which job does Sara do?', ['Answers the phone', 'Cooks food', 'Fixes rooms'], 0, 'I answer the phone.', 'listening'), mc('Does Sara work on Friday?', ['Yes', 'No'], 1, 'No, I do not.', 'listening')],
  },
  speak: {
    dialogue: ['Manager: What does the housekeeping team do?', 'Mina: They clean the rooms every morning.', 'Manager: Do they work on Friday?', 'Mina: Yes, they do. They start at eight.'],
    roleplay: 'مقابلة قصيرة: مدير بيسأل موظف جديد عن شغله اليومي (What do you do every day?). استخدم 4 أفعال من الدرس مع I.',
    qa: [['What do you do every day?', 'I work at the hotel and I answer the phone.'], ['What time do you start?', 'I start at eight.'], ['Does your hotel serve breakfast?', 'Yes, it does.']],
    challenge: 'قول 6 جمل عن شغل زميل (he/she) وركّز على نطق s في آخر الفعل (works, starts, opens).',
    pron: ['works', 'starts', 'finishes', 'serves', 'speaks'],
    situations: ['وصف شغلك لضيف فضولي', 'مقابلة توظيف مبسطة', 'شرح مواعيد المطعم لضيف'],
  },
  read: {
    title: 'A Day at the Hotel',
    text: 'Sara works at the front desk. She starts at 7 a.m. She greets the guests and answers the phone. The restaurant opens at 6 a.m. and serves breakfast until 10. Housekeeping cleans the rooms every morning. The hotel does not close at night.',
    ar: 'سارة بتشتغل في الاستقبال. بتبدأ الساعة 7 الصبح. بترحب بالضيوف وبترد على التليفون. المطعم بيفتح 6 الصبح وبيقدم الفطار لحد 10. الهاوس كيبينج بينضف الغرف كل صباح. الفندق مبيقفلش بالليل.',
    vocab: ['front desk', 'until', 'every morning'],
    q: [mc('What time does Sara start?', ['6 a.m.', '7 a.m.', '10 a.m.'], 1, 'She starts at 7 a.m.', 'reading'), fi('The restaurant serves ______ until 10.', ['breakfast'], 'serves breakfast until 10.', 'reading'), mc('Does the hotel close at night?', ['Yes', 'No'], 1, 'The hotel does not close at night.', 'reading')],
  },
  write: [['Write 5 sentences about your work day (use work, start, finish).', 'استخدم I مع الأفعال، وخلّي جملتين بـ he/she.', 'I work at a hotel. I start at 8. I finish at 4. My manager starts at 7. He checks the reports.', ['work', 'start']], ['Write 3 negative sentences about your hotel.', 'استخدم does not / do not.', 'The restaurant does not open at 5. We do not serve lunch at night. The spa does not open on Friday.', ['not']]],
  quiz: [
    mc('She ___ at the front desk.', ['work', 'works', 'working'], 1, 'she + s.', 'grammar'), mc('He ___ not speak French.', ['do', 'does', 'is'], 1, 'he + does not.', 'grammar'), mc('___ they clean the rooms?', ['Does', 'Do', 'Is'], 1, 'they + Do.', 'grammar'),
    fi('The pool ___ at 8 p.m. (close)', ['closes'], 'the pool = it، فنزوّد es.', 'grammar'), mc('Choose the correct sentence:', ['Does she speaks English?', 'Does she speak English?', 'Do she speak English?'], 1, 'بعد Does من غير s.', 'grammar'),
    or('We serve breakfast at seven.', 'ترتيب الجملة.', 'grammar'), ma([['greet', 'يرحّب'], ['serve', 'يقدّم'], ['shift', 'وردية'], ['clean', 'ينظّف']], 'مفردات.', 'vocabulary'),
  ],
});
