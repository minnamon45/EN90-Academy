import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 42, level: 'B1', cat: 'Learning & Development',
  objectives: ['أشرح الـ LMS والتعلم الإلكتروني', 'أتكلم عن مزايا وعيوب التعلم أونلاين', 'أستخدم Gerunds و Infinitives', 'أدّي تعليمات لاستخدام منصة'],
  related: ['LMS', 'E-learning', 'Gerund vs infinitive'],
  grammar: {
    titleAr: 'Gerund (verb-ing) و Infinitive (to + verb)',
    explAr: 'بعد بعض الأفعال بنستخدم -ing: enjoy, finish, avoid, suggest (I enjoy learning). وبعد أفعال تانية to + verb: want, need, decide, plan, hope (I want to learn). بعد حروف الجر دايمًا -ing (good at speaking). والفعل كفاعل: Learning online is flexible.',
    explEn: 'Some verbs take -ing, some take to + verb. After prepositions always use -ing.',
    rules: ['I enjoy learning online.', 'I want to finish the course.', 'He is good at using the platform.', 'Learning online saves time.', 'like / love / start يقبلوا الاتنين'],
    structure: 'enjoy / finish / avoid + -ing | want / need / plan + to + verb | preposition + -ing',
    positive: ['We plan to launch a new course.', 'She suggested using videos.', 'I am interested in studying online.'],
    negative: ['I avoid reading long texts.', 'He decided not to quit.', 'We do not want to waste time.'],
    questions: ['Do you enjoy studying online?', 'What do you need to do first?', 'Are you good at using apps?'],
    mistakes: [
      { wrong: 'I enjoy to study online.', right: 'I enjoy studying online.', noteAr: 'enjoy + -ing.' },
      { wrong: 'I want studying English.', right: 'I want to study English.', noteAr: 'want + to.' },
      { wrong: 'He is good at to speak.', right: 'He is good at speaking.', noteAr: 'بعد حرف الجر -ing.' },
    ],
    hotel: ['We plan to launch an online course.', 'Staff enjoy learning on their phones.', 'You can finish the module at any time.'],
  },
  vocab: [
    ['LMS (Learning Management System)', 'منصة إدارة التعلم', 'el-em-ES', 'The LMS tracks every course.'], ['e-learning', 'تعلم إلكتروني', 'EE-lur-ning', 'E-learning is flexible.'], ['module', 'وحدة تعليمية', 'MOJ-ool', 'Each module takes 20 minutes.'], ['log in', 'يسجّل دخول', 'log in', 'Log in with your email.'], ['username / password', 'اسم المستخدم / كلمة السر', 'YOO-zer-naym / PAS-wurd', 'Keep your password private.'], ['progress', 'التقدم', 'PROH-gres', 'Check your progress on the dashboard.'],
    ['upload', 'يرفع ملف', 'UP-lohd', 'Upload your certificate.'], ['download', 'يحمّل', 'DOWN-lohd', 'Download the handout.'], ['deadline', 'ميعاد نهائي', 'DED-lyn', 'Finish before the deadline.'], ['flexible', 'مرن', 'FLEK-si-bul', 'Online courses are flexible.'], ['self-paced', 'بالسرعة اللي تناسبك', 'self-PAYST', 'The course is self-paced.'], ['completion', 'الإنجاز / الإكمال', 'kum-PLEE-shun', 'Completion rate is 90%.'],
  ],
  listen: {
    script: ['Mina: Welcome to the new LMS. First, log in with your hotel email.', 'Staff: I enjoy studying on my phone. Can I use it?', 'Mina: Yes. The platform is flexible. You can finish a module at any time.', 'Staff: Is there a deadline?', 'Mina: Yes. Please finish the first module by Friday. The system tracks your progress and shows your completion rate.'],
    q: [mc('What do you use to log in?', ['Hotel email', 'Phone number only', 'Passport'], 0, 'hotel email.', 'listening'), mc('When is the first module due?', ['Friday', 'Monday', 'Next year'], 0, 'Friday.', 'listening'), mc('What does the system track?', ['Progress', 'Guests', 'Menus'], 0, 'progress.', 'listening')],
  },
  speak: {
    dialogue: ['Staff: How do I start the course?', 'Mina: Log in and click the first module.', 'Staff: Can I download the files?', 'Mina: Yes, and you can upload your answers before the deadline.'],
    roleplay: 'اشرح لموظف جديد ازاي يستخدم منصة تعلم (دخول، وحدة، تحميل، رفع، متابعة تقدم) واذكر ميزة وعيب للتعلم أونلاين.',
    qa: [['Do you enjoy learning online?', 'Yes, I enjoy studying at my own pace.'], ['What do you plan to do after this course?', 'I plan to take the next level.'], ['What are you good at?', 'I am good at using computers.']],
    challenge: 'اتكلم دقيقة عن ميزة وعيب للتعلم أونلاين بـ gerunds و infinitives.',
    pron: ['module', 'progress', 'flexible', 'completion', 'password'],
    situations: ['تعليم موظف يدخل المنصة', 'شرح الـ LMS للمدير', 'مقارنة أونلاين بوجهًا لوجه'],
  },
  read: {
    title: 'E-learning and the LMS',
    text: 'An LMS is a platform for managing training. Trainers upload courses, trainees log in and complete modules, and the system records progress and test scores. E-learning is flexible and self-paced, so staff can learn after a shift. It also saves travel and reduces cost. But it has limits: some people avoid studying alone, and practical skills like serving a table need real practice. Many companies use blended learning: online lessons plus face-to-face practice.',
    ar: 'الـ LMS منصة لإدارة التدريب. المدربين بيرفعوا الكورسات والمتدربين بيدخلوا ويكملوا الوحدات والنظام بيسجّل التقدم والدرجات. التعلم الإلكتروني مرن وبالسرعة اللي تناسبك فالموظف يتعلم بعد الشيفت. كمان بيوفّر مواصلات وبيقلل التكلفة. لكن له حدود: ناس بتتجنب المذاكرة لوحدها، والمهارات العملية زي خدمة الطاولة محتاجة تمرين حقيقي. شركات كتير بتستخدم التعلم المدمج: دروس أونلاين مع تمرين وجهًا لوجه.',
    vocab: ['records', 'limits', 'blended'],
    q: [mc('What does the LMS record?', ['Progress and scores', 'Guest names only', 'Room prices'], 0, 'progress and scores.', 'reading'), fi('Online courses are flexible and ______.', ['self-paced'], 'self-paced.', 'reading'), mc('What is blended learning?', ['Online plus face-to-face', 'Only videos', 'Only books'], 0, 'online + face-to-face.', 'reading')],
  },
  write: [['Write 5 sentences about e-learning using -ing and to + verb.', 'enjoy / want / plan.', 'I enjoy learning online. I want to finish the course. We plan to buy an LMS. She is good at using apps. Avoid studying late at night.', ['enjoy', 'want to']], ['Write an email to staff explaining how to log in to the LMS (4 steps).', 'First / Then.', 'Dear team, to start the course: first, open the LMS link. Then log in with your hotel email. Next, click Module 1. Finally, finish it by Friday.', ['log in', 'module']]],
  quiz: [
    mc('I enjoy ___ online.', ['studying', 'to study', 'study'], 0, 'enjoy + -ing.', 'grammar'), mc('I want ___ English.', ['to learn', 'learning', 'learn'], 0, 'want + to.', 'grammar'), mc('He is good at ___.', ['speaking', 'to speak', 'speak'], 0, 'preposition + -ing.', 'grammar'),
    fi('We plan ______ (launch) a course.', ['to launch'], 'plan + to.', 'grammar'), mc('Correct:', ['I avoid reading long texts.', 'I avoid to read long texts.', 'I avoid read.'], 0, 'avoid + -ing.', 'grammar'), or('I want to finish the module.', 'ترتيب الجملة.', 'grammar'), ma([['module', 'وحدة'], ['flexible', 'مرن'], ['progress', 'التقدم'], ['upload', 'يرفع']], 'مفردات.', 'vocabulary'),
  ],
});
