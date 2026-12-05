import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 19, level: 'A2', cat: 'General Business English',
  objectives: ['أتكلم عن الماضي بـ was / were', 'أستخدم الماضي البسيط للأفعال المنتظمة (-ed)', 'أكوّن نفي وسؤال بـ did', 'أستخدم yesterday, last week, ago'],
  related: ['Past simple', 'was / were', 'Time expressions'],
  grammar: {
    titleAr: 'الماضي البسيط: was/were و -ed',
    explAr: 'للماضي مع to be: I/he/she/it was، you/we/they were. ومع الأفعال العادية نزوّد ed: work → worked. في النفي والسؤال بنستخدم did وبعدها الفعل الأصلي: Did you work? I did not work.',
    explEn: 'Use was/were for to be in the past. Add -ed to regular verbs. Use did / did not + base verb for questions and negatives.',
    rules: ['I was / he was / they were', 'work → worked, clean → cleaned, study → studied, stop → stopped', 'Negative: did not (didn\'t) + base verb: I did not work.', 'Question: Did + subject + base verb? Did you work?', 'Time words: yesterday, last night, last week, two days ago'],
    structure: 'Subject + verb-ed   |   Subject + did not + verb   |   Did + subject + verb?',
    positive: ['I worked yesterday.', 'The guest arrived at 8.', 'We were busy last night.'],
    negative: ['I did not work on Friday.', 'The guest did not arrive.', 'We were not late.'],
    questions: ['Did you work yesterday?', 'Was the hotel full?', 'When did the guest arrive?'],
    mistakes: [
      { wrong: 'I did not worked.', right: 'I did not work.', noteAr: 'بعد did الفعل بيرجع عادي.' },
      { wrong: 'Did she arrived?', right: 'Did she arrive?', noteAr: 'بعد Did الفعل عادي.' },
      { wrong: 'He were late.', right: 'He was late.', noteAr: 'he + was.' },
    ],
    hotel: ['The guest checked in at 3 p.m.', 'We cleaned all the rooms yesterday.', 'Did the taxi arrive?', 'The hotel was full last weekend.'],
  },
  vocab: [
    ['yesterday', 'امبارح', 'YES-ter-day', 'I worked yesterday.'], ['last night', 'ليلة امبارح', 'last nyt', 'We were busy last night.'], ['last week', 'الأسبوع اللي فات', 'last week', 'The manager visited last week.'], ['ago', 'من (فترة)', 'uh-GOH', 'He arrived two hours ago.'], ['arrive', 'يوصل', 'uh-RYV', 'The guest arrived at 8.'], ['check in', 'يسجّل دخول', 'chek in', 'They checked in at 3.'],
    ['check out', 'يسجّل خروج', 'chek owt', 'He checked out at 12.'], ['book', 'يحجز', 'buk', 'She booked a room.', 'reserve'], ['cancel', 'يلغي', 'KAN-sul', 'They cancelled the booking.'], ['call', 'يتصل', 'kawl', 'He called reception.'], ['visit', 'يزور', 'VIZ-it', 'We visited the museum.'], ['stay', 'يقعد / يقيم', 'stay', 'They stayed three nights.'],
  ],
  listen: {
    script: ['Mina: Good morning. Did you enjoy your stay?', 'Guest: Yes, we did. We arrived on Monday and stayed four nights.', 'Mina: Did you visit the pyramids?', 'Guest: Yes, we visited them yesterday. It was amazing.', 'Mina: Great. Did you book a taxi to the airport?', 'Guest: No, we did not. Can you book one?'],
    q: [mc('When did the guests arrive?', ['Monday', 'Friday', 'Sunday'], 0, 'on Monday.', 'listening'), mc('How many nights did they stay?', ['Two', 'Four', 'Six'], 1, 'four nights.', 'listening'), mc('Did they book a taxi?', ['Yes', 'No'], 1, 'No, we did not.', 'listening')],
  },
  speak: {
    dialogue: ['Manager: Did you work yesterday?', 'Mina: Yes, I did. I worked from 8 to 4.', 'Manager: Was the hotel busy?', 'Mina: Yes, it was. Three groups arrived.'],
    roleplay: 'مدير بيسأل موظف عن إمبارح: Did you ...? Was it ...? والموظف يجاوب بجمل ماضي.',
    qa: [['What did you do yesterday?', 'I worked and I studied English.'], ['Were you at work last Friday?', 'Yes, I was. / No, I was not.'], ['When did you start this job?', 'I started two years ago.']],
    challenge: 'احكي عن إمبارح في 8 جمل ماضي (3 منها منفية).',
    pron: ['worked', 'arrived', 'cancelled', 'stayed', 'visited'],
    situations: ['سؤال ضيف عن إقامته', 'تقرير تسليم الوردية', 'حكاية يومك لزميل'],
  },
  read: {
    title: 'A Busy Weekend',
    text: 'Last weekend the hotel was full. On Friday, three groups arrived and checked in. On Saturday, the restaurant served 300 guests. One guest cancelled his booking and another called reception about the air conditioner. Maintenance fixed it in ten minutes. On Sunday, most guests checked out. The team was tired but happy.',
    ar: 'الويك إند اللي فات الفندق كان كامل. يوم الجمعة وصلوا ثلاث مجموعات وسجلوا دخول. يوم السبت المطعم خدم 300 ضيف. ضيف لغى حجزه وضيف تاني اتصل بالاستقبال بخصوص التكييف. الصيانة صلحته في عشر دقايق. يوم الأحد معظم الضيوف سجلوا خروج. الفريق كان تعبان بس مبسوط.',
    vocab: ['full', 'groups', 'tired'],
    q: [mc('When did three groups arrive?', ['Friday', 'Saturday', 'Sunday'], 0, 'On Friday.', 'reading'), fi('Maintenance ______ the air conditioner in ten minutes.', ['fixed'], 'fixed.', 'reading'), mc('How was the team?', ['Tired but happy', 'Angry', 'Late'], 0, 'tired but happy.', 'reading')],
  },
  write: [['Write 6 sentences about your last weekend (past simple).', 'استخدم worked / visited / was.', 'I worked on Saturday. I studied English. I visited my family. We were happy. I did not go out. I stayed at home on Sunday.', ['worked', 'was']], ['Write 3 questions with Did.', 'Did you ...?', 'Did you work yesterday? Did the guest arrive? Did you study English last night?', ['Did']]],
  quiz: [
    mc('I ___ at the hotel yesterday.', ['work', 'worked', 'works'], 1, 'yesterday = ماضي.', 'grammar'), mc('She ___ not arrive.', ['do', 'did', 'was'], 1, 'did not.', 'grammar'), mc('___ you late?', ['Was', 'Were', 'Did'], 1, 'you + were.', 'grammar'),
    fi('They ___ the booking. (cancel)', ['cancelled', 'canceled'], 'cancel + led.', 'grammar'), mc('Correct:', ['Did he worked?', 'Did he work?', 'Does he worked?'], 1, 'Did + base verb.', 'grammar'), or('The guest arrived two hours ago.', 'ترتيب الجملة.', 'grammar'), ma([['yesterday', 'امبارح'], ['ago', 'من (فترة)'], ['cancel', 'يلغي'], ['stay', 'يقيم']], 'مفردات.', 'vocabulary'),
  ],
});
