import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 10, level: 'A1+', cat: 'General Business English',
  objectives: ['أستخدم always, usually, often, sometimes, never', 'أحط الظرف في مكانه الصح في الجملة', 'أسأل: How often ...?', 'أوصف عادات الشغل'],
  related: ['Adverbs of frequency', 'Habits', 'How often'],
  grammar: {
    titleAr: 'ظروف التكرار: always, usually, sometimes, never',
    explAr: 'الكلمات دي بتقول الحاجة بتحصل كام مرة. مكانها: قبل الفعل العادي (I always work) وبعد فعل to be (I am always on time). من 100% always لـ 0% never.',
    explEn: 'Frequency adverbs go before the main verb and after the verb to be.',
    rules: ['always 100% · usually 80% · often 60% · sometimes 40% · rarely 10% · never 0%', 'Before main verb: I usually start at 8.', 'After to be: She is always polite.', 'never = نفي بالفعل، متضيفش not: I never work on Friday.', 'How often do you ...? → I ... every day / twice a week.'],
    structure: 'Subject + adverb + verb   |   Subject + be + adverb',
    positive: ['I always greet guests.', 'He is usually early.', 'We sometimes work late.'],
    negative: ['I do not usually eat at work.', 'She never arrives late.', 'They do not often cancel.'],
    questions: ['How often do you work late?', 'Do you always eat breakfast?', 'Is he usually on time?'],
    mistakes: [
      { wrong: 'I work always on Monday.', right: 'I always work on Monday.', noteAr: 'الظرف قبل الفعل.' },
      { wrong: 'She is never not late.', right: 'She is never late.', noteAr: 'never فيها معنى النفي، متكررش not.' },
      { wrong: 'I am usually go.', right: 'I usually go.', noteAr: 'من غير am مع الفعل العادي.' },
    ],
    hotel: ['We always say "Good morning" to guests.', 'Guests usually check out at 12.', 'The pool is sometimes busy at the weekend.', 'We never leave the front desk empty.'],
  },
  vocab: [
    ['always', 'دايمًا', 'AWL-wayz', 'I always greet guests.'], ['usually', 'عادةً', 'YOO-zhoo-uh-lee', 'I usually start at 8.', 'normally'], ['often', 'كتير / غالبًا', 'OF-en', 'We often have full hotels.'],
    ['sometimes', 'أحيانًا', 'SUM-tymz', 'I sometimes work late.'], ['rarely', 'نادرًا', 'RAIR-lee', 'He rarely takes a day off.', 'seldom'], ['never', 'أبدًا', 'NEV-er', 'I never arrive late.'],
    ['every day', 'كل يوم', 'EV-ree day', 'I study every day.', 'daily'], ['once a week', 'مرة في الأسبوع', 'wuns uh week', 'We have a meeting once a week.'], ['twice a month', 'مرتين في الشهر', 'twys uh munth', 'The audit is twice a month.'],
    ['on time', 'في الميعاد', 'on tym', 'Please be on time.'], ['late', 'متأخر', 'layt', 'The guest is late.'], ['busy', 'مشغول / زحمة', 'BIZ-ee', 'The lobby is busy.'],
  ],
  listen: {
    script: ['Mina: How often do you work at the weekend, Omar?', 'Omar: I sometimes work on Saturday. I never work on Friday.', 'Mina: Are you always on time?', 'Omar: Yes, I am. I usually arrive ten minutes early.', 'Mina: And how often do you have meetings?', 'Omar: We have a meeting once a week.'],
    q: [mc('When does Omar never work?', ['Saturday', 'Friday', 'Sunday'], 1, 'I never work on Friday.', 'listening'), mc('How often are the meetings?', ['Every day', 'Once a week', 'Twice a month'], 1, 'once a week.', 'listening'), mc('Omar usually arrives...', ['late', 'on time', 'ten minutes early'], 2, 'ten minutes early.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: Is the pool busy in the morning?', 'Mina: It is usually quiet. It is often busy in the afternoon.', 'Guest: How often does the shuttle go to the airport?', 'Mina: It goes every hour.'],
    roleplay: 'ضيف بيسأل عن عادات الفندق (الفطار، الزحمة، الشاتل). جاوبه بـ always / usually / sometimes / never.',
    qa: [['How often do you study English?', 'I study English every day.'], ['Are you always on time?', 'Yes, I am. / I am usually on time.'], ['What do you never do at work?', 'I never ...']],
    challenge: 'قول 8 جمل عن عاداتك في الشغل بـ 4 ظروف تكرار مختلفة على الأقل.',
    pron: ['usually', 'sometimes', 'always', 'rarely', 'often'],
    situations: ['شرح عادات الفندق لضيف جديد', 'مقارنة عادات زملاء', 'اجتماع متابعة أسبوعي'],
  },
  read: {
    title: 'The Front Desk Team',
    text: 'Sara always arrives early. She usually drinks coffee before work. Omar sometimes works late, but he never works on Friday. Mina is often busy at check-in time. The manager has a meeting with the team once a week. They rarely have problems, because they always help each other.',
    ar: 'سارة دايمًا بتوصل بدري. عادةً بتشرب قهوة قبل الشغل. عمر أحيانًا بيشتغل متأخر، بس مبيشتغلش يوم الجمعة أبدًا. مينا غالبًا مشغول وقت الـ check-in. المدير بيعمل اجتماع مع الفريق مرة في الأسبوع. نادرًا بيحصل عندهم مشاكل، لأنهم دايمًا بيساعدوا بعض.',
    vocab: ['arrive', 'problems', 'help each other'],
    q: [mc('Who always arrives early?', ['Sara', 'Omar', 'Mina'], 0, 'Sara always arrives early.', 'reading'), mc('How often is the team meeting?', ['Daily', 'Once a week', 'Never'], 1, 'once a week.', 'reading'), fi('Omar never works on ______.', ['friday'], 'never works on Friday.', 'reading')],
  },
  write: [['Write 6 sentences about your habits at work with frequency adverbs.', 'استخدم always, usually, sometimes, never.', 'I always arrive on time. I usually check my emails first. I sometimes work late. I never miss a meeting.', ['always', 'never']], ['Write 3 questions with How often.', 'مثال: How often do you ...?', 'How often do you work late? How often do you have meetings? How often do guests complain?', ['How often']]],
  quiz: [
    mc('I ___ arrive late. (0%)', ['always', 'never', 'often'], 1, 'never = 0%.', 'grammar'), mc('She is ___ on time.', ['always', 'is always', 'always is'], 0, 'بعد is: always.', 'grammar'), mc('Choose the correct sentence.', ['I work always at 8.', 'I always work at 8.', 'Always I work at 8.'], 1, 'قبل الفعل.', 'grammar'),
    fi('How ___ do you have meetings?', ['often'], 'How often.', 'grammar'), or('We always greet every guest.', 'ترتيب الجملة.', 'grammar'), ma([['always', 'دايمًا'], ['never', 'أبدًا'], ['sometimes', 'أحيانًا'], ['on time', 'في الميعاد']], 'مفردات.', 'vocabulary'),
  ],
});
