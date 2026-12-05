import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 23, level: 'A2', cat: 'Performance Management',
  objectives: ['أتكلم عن أهدافي وخططي', 'أستخدم want to / would like to / hope to', 'أحدد هدف SMART بسيط', 'أحكي خطة شهر / سنة'],
  related: ['Goals', 'Plans', 'want to / would like to'],
  grammar: {
    titleAr: 'الأهداف والخطط: want to / would like to / plan to',
    explAr: 'بنستخدم want to (عايز) و would like to (أحب، أكتر أدب) و plan to (ناوي) و hope to (أتمنى) وبعدهم الفعل عادي. للأهداف المحددة: by + وقت (by December). ولسؤال الهدف: What are your goals?',
    explEn: 'Use want / would like / plan / hope + to + verb for goals. Use "by + date" for deadlines.',
    rules: ['I want to speak English at work.', 'I would like to become a trainer. (polite)', 'I plan to finish the course by March.', 'I hope to pass the exam.', 'My goal is to + verb / My goal is + noun'],
    structure: 'Subject + want/would like/plan/hope + to + verb (+ by + time)',
    positive: ['I want to improve my English.', 'We plan to train 20 employees by June.', 'My goal is to become a manager.'],
    negative: ['I do not want to stop.', 'She does not plan to leave.', 'We do not hope to finish early.'],
    questions: ['What are your goals?', 'Do you want to work abroad?', 'What would you like to do next year?'],
    mistakes: [
      { wrong: 'I want improve my English.', right: 'I want to improve my English.', noteAr: 'want + to.' },
      { wrong: 'I would like becoming a trainer.', right: 'I would like to become a trainer.', noteAr: 'would like to + verb.' },
      { wrong: 'by to December', right: 'by December', noteAr: 'by + وقت.' },
    ],
    hotel: ['I would like to become a Training Manager.', 'The hotel plans to open a new restaurant by June.', 'We want to improve guest satisfaction.', 'My goal is to speak with guests with confidence.'],
  },
  vocab: [
    ['goal', 'هدف', 'gohl', 'My goal is to learn English.', 'aim'], ['plan to', 'ناوي', 'plan tu', 'I plan to finish by March.'], ['hope to', 'أتمنى', 'hohp tu', 'I hope to pass.'], ['improve', 'يحسّن', 'im-PROOV', 'I want to improve my speaking.'], ['achieve', 'يحقق', 'uh-CHEEV', 'We achieved our goal.', 'reach'], ['succeed', 'ينجح', 'suk-SEED', 'I will succeed.'],
    ['career', 'مسار مهني', 'kuh-REER', 'I want a career in training.'], ['promotion', 'ترقية', 'pruh-MOH-shun', 'I hope to get a promotion.'], ['by December', 'بحلول ديسمبر', 'by di-SEM-ber', 'I will finish by December.'], ['target', 'مستهدف', 'TAR-git', 'Our target is 90% satisfaction.'], ['confidence', 'ثقة', 'KON-fi-dens', 'I want more confidence.'], ['fluent', 'بطلاقة', 'FLOO-unt', 'I want to be fluent.'],
  ],
  listen: {
    script: ['Manager: What are your goals for this year, Mina?', 'Mina: I want to improve my English and I would like to become a trainer.', 'Manager: Great. When do you plan to start?', 'Mina: I plan to finish my English course by December.', 'Manager: And what is your target for speaking?', 'Mina: I hope to speak with guests with confidence by March.'],
    q: [mc('What does Mina want to become?', ['A trainer', 'A chef', 'A driver'], 0, 'a trainer.', 'listening'), mc('When does he plan to finish the course?', ['By December', 'By March', 'Next week'], 0, 'by December.', 'listening'), mc('What does he hope by March?', ['Speak with confidence', 'Get a car', 'Leave'], 0, 'speak with guests with confidence.', 'listening')],
  },
  speak: {
    dialogue: ['HR: Where do you see yourself next year?', 'Mina: I would like to become a trainer.', 'HR: What are you going to do?', 'Mina: I plan to finish my English course and join a training program.'],
    roleplay: 'اجتماع تطوير شخصي: المدير بيسأل عن 3 أهداف ومواعيدها (by ...). جاوب بـ want / would like / plan.',
    qa: [['What are your goals?', 'My goal is to ...'], ['What would you like to do next year?', 'I would like to ...'], ['What do you plan to do by June?', 'I plan to ...']],
    challenge: 'قدّم أهدافك: هدف للغتك، هدف للشغل، وهدف شخصي، لكل واحد موعد.',
    pron: ['goal', 'achieve', 'career', 'promotion', 'confidence'],
    situations: ['مقابلة تقييم أداء', 'تحديد أهداف مع المدير', 'مقابلة توظيف: Where do you see yourself?'],
  },
  read: {
    title: "Mina's Goals",
    text: 'Mina has three goals for the next year. First, he wants to improve his English. He is going to study for 60 minutes every day. Second, he would like to become a trainer in the hotel. He plans to join a training program by June. Third, he hopes to get a promotion by next December. He believes hard work will help him succeed.',
    ar: 'مينا عنده ثلاث أهداف للسنة الجاية. أولًا عايز يحسّن إنجليزيته. هيذاكر 60 دقيقة كل يوم. ثانيًا يحب يبقى مدرّب في الفندق. ناوي يدخل برنامج تدريب بحلول يونيو. ثالثًا بيتمنى ياخد ترقية بحلول ديسمبر الجاي. مؤمن إن الشغل الجاد هيساعده ينجح.',
    vocab: ['believes', 'succeed', 'program'],
    q: [mc('How long will he study every day?', ['30 minutes', '60 minutes', '2 hours'], 1, '60 minutes.', 'reading'), fi('He plans to join a training ______ by June.', ['program', 'programme'], 'program.', 'reading'), mc('What does he hope to get?', ['A promotion', 'A car', 'A prize'], 0, 'a promotion.', 'reading')],
  },
  write: [['Write your 3 goals for the next 12 months with dates (SMART).', 'استخدم want to / plan to / by.', 'I want to speak English with guests by March. I plan to finish this course by December. I would like to become a trainer.', ['want to', 'by']], ['Write 3 questions to ask a colleague about goals.', 'What / When / How.', 'What are your goals? When do you plan to start? How will you achieve it?', ['What']]],
  quiz: [
    mc('I want ___ speak English.', ['to', 'for', 'at'], 0, 'want to.', 'grammar'), mc('I would like ___ become a trainer.', ['to', 'become', 'for'], 0, 'would like to.', 'grammar'), mc('I will finish ___ December.', ['by', 'to', 'on'], 0, 'by + وقت.', 'grammar'),
    fi('My ___ is to learn English.', ['goal', 'aim'], 'goal.', 'grammar'), or('I plan to finish by March.', 'ترتيب الجملة.', 'grammar'), ma([['goal', 'هدف'], ['career', 'مسار مهني'], ['achieve', 'يحقق'], ['fluent', 'بطلاقة']], 'مفردات.', 'vocabulary'),
  ],
});
