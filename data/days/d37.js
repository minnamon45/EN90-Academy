import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 37, level: 'B1', cat: 'Learning & Development',
  objectives: ['أشرح يعني إيه Learning & Development', 'أفرّق بين training و development و education', 'أستخدم Infinitive of purpose (to + verb)', 'أشرح ليه الشركة بتدرّب موظفيها'],
  related: ['L&D', 'Training', 'Purpose clauses'],
  grammar: {
    titleAr: 'to + verb للتعبير عن الهدف (Infinitive of purpose)',
    explAr: 'لما نقول ليه بنعمل حاجة نستخدم to + base verb: We train staff to improve service. ممكن كمان in order to (أرسمي أكتر) و so that + جملة.',
    explEn: 'Use "to + verb" or "in order to" to give the purpose of an action.',
    rules: ['We train staff to improve service.', 'She attends courses in order to get promoted.', 'We use quizzes to check learning.', 'Negative purpose: in order not to + verb', 'so that + subject + verb (so that staff can work faster)'],
    structure: 'Action + to / in order to + base verb',
    positive: ['I study English to talk with guests.', 'We run workshops to develop skills.', 'He uses a checklist to avoid mistakes.'],
    negative: ['We repeat the steps in order not to forget.', 'She wrote notes so that she would not miss anything.', 'I did not attend to learn; I attended to teach.'],
    questions: ['Why do we train new staff?', 'What do you use it for?', 'Why did you join this course?'],
    mistakes: [
      { wrong: 'I study for improve my English.', right: 'I study to improve my English.', noteAr: 'for مع اسم، to مع فعل.' },
      { wrong: 'We train staff for to improve service.', right: 'We train staff to improve service.', noteAr: 'to بس.' },
      { wrong: 'He came to helps.', right: 'He came to help.', noteAr: 'بعد to الفعل عادي.' },
    ],
    hotel: ['We train new staff to deliver consistent service.', 'The manager organizes workshops to develop leaders.', 'We use role-plays to practice guest conversations.'],
  },
  vocab: [
    ['training', 'تدريب', 'TRAY-ning', 'Training improves performance.'], ['development', 'تطوير', 'di-VEL-up-ment', 'Development prepares staff for future roles.'], ['skill', 'مهارة', 'skil', 'Communication is a key skill.'], ['competency', 'كفاءة', 'KOM-pi-tun-see', 'Teamwork is a core competency.'], ['workshop', 'ورشة عمل', 'WURK-shop', 'We run a workshop on service.'], ['trainer', 'مدرّب', 'TRAY-ner', 'The trainer explained the steps.'],
    ['trainee', 'متدرّب', 'tray-NEE', 'Each trainee gets a mentor.'], ['knowledge', 'معرفة', 'NOL-ij', 'Knowledge and skills both matter.'], ['improve', 'يحسّن', 'im-PROOV', 'We improve skills every year.'], ['learning objective', 'هدف تعليمي', 'LUR-ning ob-JEK-tiv', 'Each session has one learning objective.'], ['mentor', 'مرشد / موجّه', 'MEN-tor', 'My mentor helps me.'], ['certificate', 'شهادة', 'ser-TIF-i-kit', 'Trainees receive a certificate.'],
  ],
  listen: {
    script: ['Manager: Why do we run this workshop?', 'Mina: To improve our guest service and to reduce complaints.', 'Manager: How will we do it?', 'Mina: We will use role-plays to practice real situations, and a short quiz to check learning.', 'Manager: Good. Who will lead it?', 'Mina: Sarah, our senior trainer. She trains new staff in order to keep our standards high.'],
    q: [mc('Why is the workshop run?', ['To improve service', 'To save money', 'To close a department'], 0, 'improve service.', 'listening'), mc('What will they use to practice?', ['Role-plays', 'Videos only', 'Nothing'], 0, 'role-plays.', 'listening'), mc('Who will lead it?', ['Sarah', 'Mina', 'The guest'], 0, 'Sarah.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Why do you want to join this course?', 'Staff: To improve my English.', 'Mina: And why do you need better English?', 'Staff: To speak with guests with confidence.'],
    roleplay: 'اشرح لمدير ليه الفندق محتاج برنامج تدريب. كل جملة فيها to أو in order to.',
    qa: [['Why do we train staff?', 'We train staff to improve service.'], ['Why do you study English?', 'I study English to grow in my career.'], ['What is training used for?', 'It is used to build skills.']],
    challenge: 'اقول 8 جمل بـ to / in order to عن التدريب.',
    pron: ['development', 'competency', 'workshop', 'knowledge', 'certificate'],
    situations: ['إقناع مدير بالتدريب', 'شرح هدف ورشة', 'تعريف متدرب جديد'],
  },
  read: {
    title: 'What Is Learning and Development?',
    text: 'Learning and Development, or L&D, helps employees grow. Training teaches a skill for a current job, for example how to use the booking system. Development prepares people for future roles, for example how to lead a team. Companies invest in L&D to improve performance, to keep good employees and to prepare future managers. A good program starts with clear learning objectives and ends with a way to measure results.',
    ar: 'التعلم والتطوير (L&D) بيساعد الموظفين ينموا. التدريب بيعلّم مهارة للوظيفة الحالية، زي استخدام نظام الحجز. التطوير بيجهّز الناس لوظايف المستقبل، زي قيادة فريق. الشركات بتستثمر في L&D علشان تحسّن الأداء وتحتفظ بالموظفين الكويسين وتجهّز مديرين المستقبل. البرنامج الكويس بيبدأ بأهداف واضحة وبينتهي بطريقة لقياس النتايج.',
    vocab: ['invest', 'performance', 'measure'],
    q: [mc('What does training teach?', ['A skill for a current job', 'A future company', 'Only theory'], 0, 'current job.', 'reading'), fi('Development prepares people for ______ roles.', ['future'], 'future.', 'reading'), mc('A good program starts with...', ['Clear learning objectives', 'A party', 'A test only'], 0, 'objectives.', 'reading')],
  },
  write: [['Write 5 sentences: why does your hotel train staff?', 'to / in order to.', 'We train staff to improve service. We run workshops to develop skills. We use quizzes to check learning. We give certificates to motivate staff.', ['to', 'in order to']], ['Write a short paragraph: training vs development.', '3 جمل.', 'Training teaches a skill for today. Development prepares people for tomorrow. Both are important for growth.', ['training', 'development']]],
  quiz: [
    mc('We train staff ___ improve service.', ['to', 'for', 'at'], 0, 'to + verb.', 'grammar'), mc('She studies ___ get promoted.', ['in order to', 'for to', 'because'], 0, 'in order to.', 'grammar'), mc('Correct:', ['I came to help.', 'I came for help you.', 'I came to helping.'], 0, 'to + base.', 'grammar'),
    fi('He uses a checklist ______ avoid mistakes.', ['to', 'in order to'], 'purpose.', 'grammar'), mc('Negative purpose:', ['in order not to forget', 'to not forgot', 'for not forget'], 0, 'in order not to.', 'grammar'), or('We train staff to improve service.', 'ترتيب الجملة.', 'grammar'), ma([['training', 'تدريب'], ['mentor', 'مرشد'], ['skill', 'مهارة'], ['trainee', 'متدرب']], 'مفردات.', 'vocabulary'),
  ],
});
