import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 9, level: 'A1+', cat: 'Human Resources',
  objectives: ['أوصف مسؤوليات وظيفة بجمل بسيطة', 'أستخدم I am responsible for + ing', 'أستخدم I need to / I have to', 'أقرأ وصف وظيفة بسيط'],
  related: ['Job description', 'Responsibilities', 'Work verbs'],
  grammar: {
    titleAr: 'I am responsible for + ing / I have to',
    explAr: 'لما تتكلم عن مسؤولياتك بتقول: I am responsible for + فعل فيه ing (training staff). وتقول I have to + فعل للحاجات اللي لازم تعملها: I have to check the rooms.',
    explEn: 'Use "responsible for + verb-ing" for duties and "have to + verb" for things that are necessary.',
    rules: ['I am responsible for managing the team.', 'She is responsible for training new staff.', 'I have to / He has to + verb', 'I do not have to... = مش لازم', 'Responsibilities: bullet-style: manage, train, check, prepare, report'],
    structure: 'Subject + is/are responsible for + verb-ing   |   Subject + have/has to + verb',
    positive: ['I am responsible for checking reservations.', 'He has to prepare the report.', 'We have to train the staff.'],
    negative: ['I am not responsible for the kitchen.', 'She does not have to work on Friday.', 'We do not have to wait.'],
    questions: ['What are you responsible for?', 'Does he have to work late?', 'Who is responsible for training?'],
    mistakes: [
      { wrong: 'I am responsible for manage.', right: 'I am responsible for managing.', noteAr: 'بعد for نستخدم الفعل + ing.' },
      { wrong: 'He have to work.', right: 'He has to work.', noteAr: 'he + has to.' },
      { wrong: 'She has to works.', right: 'She has to work.', noteAr: 'بعد to الفعل عادي.' },
    ],
    hotel: ['I am responsible for welcoming guests.', 'The Training Manager is responsible for planning courses.', 'Housekeeping has to clean 20 rooms.', 'I have to send the report every Monday.'],
  },
  vocab: [
    ['responsible for', 'مسؤول عن', 'ri-SPON-suh-bul for', 'I am responsible for training.'], ['manage', 'يدير', 'MAN-ij', 'He manages a team of ten.', 'run'], ['train', 'يدرّب', 'trayn', 'We train new staff.', 'coach'],
    ['prepare', 'يجهّز', 'pri-PAIR', 'I prepare the reports.'], ['report', 'تقرير / يرفع تقرير', 'ri-PORT', 'I send a report every week.'], ['department', 'قسم', 'di-PART-munt', 'She works in the HR department.', 'section'],
    ['team', 'فريق', 'teem', 'My team has five people.'], ['job description', 'وصف وظيفي', 'job di-SKRIP-shun', 'Read the job description.'], ['duty', 'واجب / مهمة', 'DYOO-tee', 'My main duty is training.', 'task'],
    ['supervisor', 'مشرف', 'SOO-per-vy-zer', 'My supervisor is Mr. Adel.'], ['schedule', 'جدول', 'SKED-yool', 'I prepare the staff schedule.', 'timetable'], ['deadline', 'موعد نهائي', 'DED-line', 'The deadline is Monday.', 'due date'],
  ],
  listen: {
    script: ['Manager: Welcome to the team, Ahmed. Let me explain your job.', 'Manager: You are responsible for checking the rooms every morning.', 'Ahmed: Do I have to write a report?', 'Manager: Yes. You have to send a short report to me at the end of the day.', 'Ahmed: Is my supervisor Sara?', 'Manager: Yes, she is.'],
    q: [mc('What is Ahmed responsible for?', ['Cooking', 'Checking rooms', 'Driving'], 1, 'checking the rooms.', 'listening'), mc('When does he send the report?', ['Every morning', 'At the end of the day', 'On Friday'], 1, 'at the end of the day.', 'listening'), mc('Who is his supervisor?', ['Sara', 'Omar', 'Adel'], 0, 'Yes, she is (Sara).', 'listening')],
  },
  speak: {
    dialogue: ['Mina: What are you responsible for?', 'Sara: I am responsible for training new staff.', 'Mina: Do you have to prepare reports?', 'Sara: Yes, I have to send a monthly report.'],
    roleplay: 'انت مدير بتشرح وظيفة لموظف جديد: 3 مسؤوليات (responsible for) و2 حاجات لازم يعملها (have to).',
    qa: [['What are you responsible for?', 'I am responsible for ...'], ['Who is your supervisor?', 'My supervisor is ...'], ['Do you have to work on weekends?', 'Yes, I do. / No, I do not.']],
    challenge: 'اشرح وظيفتك في 45 ثانية: القسم، المسؤوليات (3)، والحاجات اللي لازم تعملها (2).',
    pron: ['responsible', 'department', 'supervisor', 'schedule', 'deadline'],
    situations: ['أول يوم شغل مع موظف جديد', 'مقابلة توظيف', 'تقسيم المهام في اجتماع الفريق'],
  },
  read: {
    title: 'Job Description: Front Desk Agent',
    text: 'Department: Front Office. Reports to: Front Office Supervisor. The Front Desk Agent is responsible for greeting guests, checking them in and out, and answering questions. The agent has to prepare a daily report. The agent does not have to handle payments over $500. Working hours: 8 hours, 6 days a week.',
    ar: 'القسم: الاستقبال. بيرفع تقارير لـ: مشرف الاستقبال. موظف الاستقبال مسؤول عن ترحيب الضيوف وعمل تسجيل الدخول والخروج والرد على الأسئلة. لازم يجهز تقرير يومي. مش لازم يتعامل مع مدفوعات فوق 500 دولار. ساعات الشغل: 8 ساعات، 6 أيام في الأسبوع.',
    vocab: ['payments', 'reports to', 'hours'],
    q: [mc('Who does the agent report to?', ['The manager', 'The supervisor', 'The guest'], 1, 'Reports to: Front Office Supervisor.', 'reading'), fi('The agent has to prepare a ______ report.', ['daily'], 'daily report.', 'reading'), mc('How many days a week?', ['5', '6', '7'], 1, '6 days a week.', 'reading')],
  },
  write: [['Write your job description in 5 sentences.', 'استخدم I am responsible for + ing و I have to.', 'I work in the Front Office. I am responsible for greeting guests. I am responsible for checking reservations. I have to prepare a daily report. My supervisor is Mr. Adel.', ['responsible for', 'have to']], ['Write 3 sentences about a colleague\'s duties.', 'استخدم is responsible for.', 'Sara is responsible for training. She has to plan the courses. She reports to the HR manager.', ['responsible']]],
  quiz: [
    mc('I am responsible ___ checking rooms.', ['to', 'for', 'at'], 1, 'responsible for.', 'grammar'), mc('She is responsible for ___ new staff.', ['train', 'training', 'trains'], 1, 'بعد for: ing.', 'grammar'), mc('He ___ to send a report.', ['have', 'has', 'having'], 1, 'he has to.', 'grammar'),
    fi('We do not ___ to wait.', ['have'], 'do not have to.', 'grammar'), or('I have to prepare the report.', 'ترتيب الجملة.', 'grammar'), ma([['supervisor', 'مشرف'], ['department', 'قسم'], ['duty', 'مهمة'], ['deadline', 'موعد نهائي']], 'مفردات.', 'vocabulary'),
  ],
});
