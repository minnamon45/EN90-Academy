import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 21, level: 'A2', cat: 'Human Resources',
  objectives: ['أحكي عن خبراتي الشغلية السابقة', 'أستخدم for / since / from ... to', 'أجاوب أسئلة مقابلة بسيطة', 'أكتب فقرة قصيرة عن خبرتي'],
  related: ['Work experience', 'Interview', 'for / from-to'],
  grammar: {
    titleAr: 'الكلام عن خبراتك السابقة',
    explAr: 'نستخدم الماضي البسيط مع from ... to أو for + مدة: I worked at the Nile Hotel from 2020 to 2022 / for two years. وبنقول: I left because ... , I learned ... , I was responsible for ... .',
    explEn: 'Use the past simple with "from ... to" or "for + duration" to talk about previous jobs.',
    rules: ['I worked at ABC from 2020 to 2022.', 'I worked there for two years.', 'I was a receptionist. I was responsible for ...', 'I left because ... / I learned how to ...', 'Interview: Tell me about your experience. What did you do there?'],
    structure: 'Subject + was/worked + at + place + from ... to ... / for + time',
    positive: ['I worked at a hotel for three years.', 'I was a waiter in 2019.', 'I learned how to use the booking system.'],
    negative: ['I did not work there long.', 'I was not a manager.', 'I did not leave because of money.'],
    questions: ['Where did you work before?', 'How long did you work there?', 'Why did you leave?'],
    mistakes: [
      { wrong: 'I work there for two years. (finished)', right: 'I worked there for two years.', noteAr: 'الشغل خلص: ماضي.' },
      { wrong: 'I was work as a waiter.', right: 'I worked as a waiter.', noteAr: 'متجمعش was مع الفعل.' },
      { wrong: 'from 2020 until 2022 for two years', right: 'from 2020 to 2022 / for two years', noteAr: 'اختار طريقة واحدة.' },
    ],
    hotel: ['I worked at the Nile Hotel from 2020 to 2022.', 'I was in charge of the front desk.', 'I trained five new employees.', 'I left because I wanted a new challenge.'],
  },
  vocab: [
    ['experience', 'خبرة', 'ik-SPEER-ee-uns', 'I have two years of experience.'], ['previous', 'سابق', 'PREE-vee-us', 'My previous job was in a hotel.', 'former'], ['skills', 'مهارات', 'skilz', 'I have good communication skills.'], ['achievement', 'إنجاز', 'uh-CHEEV-munt', 'My main achievement was training the team.'], ['responsibility', 'مسؤولية', 'ri-spon-suh-BIL-uh-tee', 'My responsibility was the front desk.'], ['colleague', 'زميل', 'KOL-eeg', 'My colleagues were friendly.'],
    ['learn', 'يتعلم', 'lurn', 'I learned a lot.'], ['promote', 'يترقّى / يرقّي', 'pruh-MOHT', 'They promoted me in 2021.'], ['resign / leave', 'يستقيل / يسيب', 'ri-ZYN / leev', 'I left in 2022.'], ['for two years', 'لمدة سنتين', 'for too yeerz', 'I worked there for two years.'], ['from ... to ...', 'من ... إلى ...', 'frum ... too', 'from 2020 to 2022'], ['CV / résumé', 'السيرة الذاتية', 'see-VEE / REZ-uh-may', 'Please send your CV.'],
  ],
  listen: {
    script: ['Interviewer: Tell me about your previous job.', 'Candidate: I worked at the Nile Hotel from 2020 to 2022 as a receptionist.', 'Interviewer: What were your responsibilities?', 'Candidate: I checked guests in, answered questions and trained two new colleagues.', 'Interviewer: Why did you leave?', 'Candidate: I wanted a new challenge and more learning opportunities.'],
    q: [mc('Where did he work before?', ['Nile Hotel', 'Sun Hotel', 'A bank'], 0, 'Nile Hotel.', 'listening'), mc('What was his job?', ['Chef', 'Receptionist', 'Manager'], 1, 'receptionist.', 'listening'), mc('Why did he leave?', ['More money', 'A new challenge', 'He was late'], 1, 'new challenge.', 'listening')],
  },
  speak: {
    dialogue: ['HR: Where did you work before?', 'Mina: I worked at a hotel in Giza for three years.', 'HR: What did you do there?', 'Mina: I was a receptionist. I trained new staff, too.'],
    roleplay: 'مقابلة توظيف: HR بيسأل 5 أسئلة عن الخبرة السابقة (where, how long, what, why left). جاوب بالماضي.',
    qa: [['Where did you work before?', 'I worked at ...'], ['How long did you work there?', 'I worked there for ... years.'], ['What was your main achievement?', 'I trained five new employees.']],
    challenge: 'قدّم نفسك في 60 ثانية: اسمك، شغلك السابق، مدة، مسؤوليتين، وإنجاز.',
    pron: ['experience', 'previous', 'achievement', 'responsibility', 'promoted'],
    situations: ['مقابلة توظيف', 'التعريف بنفسك لفريق جديد', 'كتابة سيرتك الذاتية'],
  },
  read: {
    title: "Mina's CV Summary",
    text: 'Mina worked at the Giza Palace Hotel from 2021 to 2024. He was a front desk agent. He was responsible for check-in, check-out and guest questions. In 2023, the hotel promoted him to Front Desk Supervisor. He trained six new employees. He left because he wanted to work in Learning and Development.',
    ar: 'مينا اشتغل في فندق جيزة بالاس من 2021 لـ 2024. كان موظف استقبال. كان مسؤول عن الـ check-in والـ check-out وأسئلة الضيوف. في 2023 الفندق رقّاه مشرف استقبال. درّب ستة موظفين جداد. سابه لأنه عايز يشتغل في التعلم والتطوير.',
    vocab: ['promoted', 'supervisor', 'wanted'],
    q: [mc('How long did Mina work there?', ['2 years', '3 years', '5 years'], 1, '2021 to 2024.', 'reading'), fi('In 2023 the hotel ______ him.', ['promoted'], 'promoted him.', 'reading'), mc('Why did he leave?', ['Salary', 'Learning and Development', 'Location'], 1, 'wanted to work in L&D.', 'reading')],
  },
  write: [['Write a paragraph about your previous job (6 sentences).', 'مكان، مدة، وظيفة، مسؤوليات، إنجاز، سبب الترك.', 'I worked at a hotel from 2021 to 2024. I was a receptionist. I was responsible for check-in and check-out. I trained new staff. My main achievement was a better guest survey score. I left because I wanted a new challenge.', ['worked', 'was']], ['Write 4 interview answers.', 'Where / How long / What / Why.', 'I worked at a hotel. I worked there for three years. I was a receptionist. I left to learn new skills.', ['worked']]],
  quiz: [
    mc('I worked there ___ two years.', ['for', 'since', 'in'], 0, 'for + مدة.', 'grammar'), mc('I worked there ___ 2020 to 2022.', ['from', 'for', 'at'], 0, 'from ... to.', 'grammar'), mc('Correct:', ['I was work as a waiter.', 'I worked as a waiter.', 'I work as a waiter in 2019.'], 1, 'worked as.', 'grammar'),
    fi('Why did you ___? (leave)', ['leave'], 'Did/did + base.', 'grammar'), or('I worked at a hotel for three years.', 'ترتيب الجملة.', 'grammar'), ma([['experience', 'خبرة'], ['skills', 'مهارات'], ['promote', 'يرقّي'], ['achievement', 'إنجاز']], 'مفردات.', 'vocabulary'),
  ],
});
