import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 83, level: 'B2', cat: 'Change Management',
  objectives: ['أشرح إدارة التغيير ومقاومته', 'أستخدم used to و be used to و get used to', 'أتعامل مع مخاوف الفريق', 'أخطط رسالة تغيير'],
  related: ['Change management', 'Resistance', 'Used to'],
  grammar: {
    titleAr: 'used to / be used to / get used to',
    explAr: 'used to + base verb: عادة في الماضي خلصت (We used to write bookings on paper). be used to + -ing/اسم: متعوّد على (I am used to using the new system). get used to + -ing: بيتعوّد (It takes time to get used to it). الشكلين التاني والتالت بعدهم -ing.',
    explEn: 'Used to + verb is a past habit. Be/get used to + -ing means be/become familiar with something.',
    rules: ['We used to use paper. (past habit)', 'I am used to working at night. (familiar)', 'You will get used to the new system. (become familiar)', 'Negative: didn\'t use to + base', 'السؤال: Did you use to ...?'],
    structure: 'used to + verb | be/get used to + -ing',
    positive: ['We used to write bookings by hand.', 'Staff are used to the old process.', 'It will take a month to get used to the new system.'],
    negative: ['We did not use to have a chatbot.', 'I am not used to the new screen yet.', 'He has not got used to the new schedule.'],
    questions: ['Did you use to work nights?', 'Are you used to the new system?', 'How long does it take to get used to it?'],
    mistakes: [
      { wrong: 'I am used to work at night.', right: 'I am used to working at night.', noteAr: '-ing.' },
      { wrong: 'We used to using paper.', right: 'We used to use paper.', noteAr: 'base verb.' },
      { wrong: 'Did you used to smoke?', right: 'Did you use to smoke?', noteAr: 'use في السؤال.' },
    ],
    hotel: ['We used to check in guests on paper.', 'The team is getting used to the new PMS.', 'Guests are used to mobile check-in now.'],
  },
  vocab: [
    ['change management', 'إدارة التغيير', 'chaynj MAN-ij-ment', 'Change management supports people.'], ['resistance', 'مقاومة', 'ri-ZIS-tuns', 'Expect some resistance.'], ['adapt', 'يتكيّف', 'uh-DAPT', 'Staff adapt quickly.'], ['transition', 'انتقال', 'tran-ZISH-un', 'The transition takes a month.'], ['communicate', 'يتواصل', 'kuh-MYOO-ni-kayt', 'Communicate early.'], ['support', 'دعم', 'suh-PORT', 'Provide support.'],
    ['concern', 'قلق', 'kun-SURN', 'Listen to concerns.'], ['benefit', 'فائدة', 'BEN-uh-fit', 'Explain the benefit.'], ['pilot', 'تجربة أولية', 'PY-lut', 'Start with a pilot.'], ['involve', 'يُشرك', 'in-VOLV', 'Involve staff early.'], ['uncertainty', 'عدم يقين', 'un-SUR-tun-tee', 'Change brings uncertainty.'], ['adopt', 'يتبنى', 'uh-DOPT', 'Staff adopted the tool.'],
  ],
  listen: {
    script: ['Mina: We used to write all bookings on paper. Now we are moving to the new PMS.', 'Staff: I am not used to computers. I am worried.', 'Mina: I understand. It takes time to get used to something new. We will train you and start with a small pilot.', 'Staff: Will someone help me?', 'Mina: Yes. Each of you will have a buddy. I am sure you will get used to it within a month.'],
    q: [mc('What did they use to do?', ['Write bookings on paper', 'Use robots', 'Close the hotel'], 0, 'paper.', 'listening'), mc('What worries the staff member?', ['Not being used to computers', 'Salary', 'Holidays'], 0, 'computers.', 'listening'), mc('How long to get used to it?', ['Within a month', 'Ten years', 'One day'], 0, 'a month.', 'listening')],
  },
  speak: {
    dialogue: ['A: I am not used to the new system.', 'B: It takes time to get used to it. We used to feel the same.', 'A: Will there be training?', 'B: Yes, and a buddy to help.'],
    roleplay: 'اشرح تغيير جديد لفريق قلقان: اعترف بالقلق، اشرح الفايدة، اعرض دعم ومرحلة تجريبية بـ used to / get used to.',
    qa: [['What did you use to do?', 'We used to write bookings on paper.'], ['Are you used to the new system?', 'Not yet, but I am getting used to it.'], ['How can leaders help?', 'They can explain, train and listen.']],
    challenge: 'قول 8 جمل عن عادات قديمة وتغييرات جديدة بـ used to.',
    pron: ['resistance', 'transition', 'adapt', 'uncertainty', 'pilot'],
    situations: ['إعلان تغيير', 'فريق قلقان', 'مرحلة تجريبية'],
  },
  read: {
    title: 'Leading Through Change',
    text: 'People often resist change, not because they are against it, but because they are used to the old way and they feel uncertain. A good leader explains why the change is needed and what the benefits are. They listen to concerns and involve staff early. A small pilot lets people try the new process without risk. Training and support help everyone get used to the new way. After a few weeks, what once felt strange becomes normal, and teams often say they cannot remember how they used to work.',
    ar: 'الناس غالبًا بتقاوم التغيير مش لأنها ضده لكن لأنها متعوّدة على الطريقة القديمة وحاسة بعدم اليقين. القائد الكويس بيشرح ليه التغيير مطلوب وإيه فوايده. بيسمع للمخاوف وبيشرك الموظفين بدري. تجربة صغيرة بتخلّي الناس تجرب الطريقة الجديدة من غير مخاطرة. التدريب والدعم بيساعدوا الكل يتعوّد على الطريقة الجديدة. بعد كام أسبوع اللي كان غريب بيبقى عادي والفرق بتقول مش فاكرة كانت بتشتغل ازاي زمان.',
    vocab: ['resist', 'strange', 'normal'],
    q: [mc('Why do people resist change?', ['They are used to the old way', 'They hate work', 'They are lazy'], 0, 'used to old.', 'reading'), fi('A small ______ lets people try without risk.', ['pilot'], 'pilot.', 'reading'), mc('After a few weeks, the change feels...', ['Normal', 'Worse', 'Impossible'], 0, 'normal.', 'reading')],
  },
  write: [['Write a short message announcing a change (5 sentences).', 'benefit + support.', 'Dear team, from next month we will use a new booking system. We used to write bookings on paper, but the new system is faster. We know it takes time to get used to something new. Training starts on Monday, and every person will have a buddy. Please tell me your concerns.', ['used to', 'get used to']], ['Write 5 sentences with used to / be used to / get used to.', 'ثلاث أشكال.', 'We used to check in guests on paper. I am used to working at night. It takes time to get used to a new system. He is not used to the new schedule yet. Did you use to work here?', ['used to', 'get used to']]],
  quiz: [
    mc('We ___ write bookings by hand. (past habit)', ['used to', 'are used to', 'get used to'], 0, 'used to.', 'grammar'), mc('I am used to ___ at night.', ['working', 'work', 'to work'], 0, '-ing.', 'grammar'), mc('It takes time to get used ___ it.', ['to', 'for', 'at'], 0, 'to.', 'grammar'),
    fi('Did you ______ to work nights? (use)', ['use'], 'use to.', 'grammar'), mc('Correct:', ['We used to use paper.', 'We used to using paper.', 'We use to used paper.'], 0, 'used to + base.', 'grammar'), or('It takes time to get used to something new.', 'ترتيب الجملة.', 'grammar'), ma([['resistance', 'مقاومة'], ['adapt', 'يتكيّف'], ['pilot', 'تجربة أولية'], ['transition', 'انتقال']], 'مفردات.', 'vocabulary'),
  ],
});
