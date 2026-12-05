import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 43, level: 'B1', cat: 'Human Resources',
  objectives: ['أفهم مراحل التوظيف', 'أقرأ وأكتب إعلان وظيفة', 'أجاوب أسئلة مقابلة شغل', 'أستخدم Relative clauses (who, which, that)'],
  related: ['Recruitment', 'Job ad', 'Interview', 'Relative clauses'],
  grammar: {
    titleAr: 'Relative Clauses: who / which / that',
    explAr: 'نستخدم who للأشخاص، which للأشياء، that للاتنين. بتربط معلومة بالاسم: We need a person who speaks English. This is the form that candidates complete. where للمكان.',
    explEn: 'Use who for people, which for things and that for both.',
    rules: ['We are looking for someone who has experience.', 'This is the job which I applied for.', 'The hotel that I work for is in Giza.', 'where للأماكن: the office where we interview', 'مفيش ضمير بعد who: who he works (غلط)'],
    structure: 'Noun + who/which/that + verb',
    positive: ['We need a receptionist who speaks English.', 'This is a position that offers training.', 'I want a company where I can grow.'],
    negative: ['We do not want a candidate who is late.', 'The role is not one that needs a degree.', 'I am not someone who gives up.'],
    questions: ['Is he the person who applied yesterday?', 'Which job is the one that you want?', 'Do you know a candidate who speaks German?'],
    mistakes: [
      { wrong: 'The man who he called is here.', right: 'The man who called is here.', noteAr: 'من غير he.' },
      { wrong: 'The job who I want', right: 'The job which/that I want', noteAr: 'الأشياء which/that.' },
      { wrong: 'A person which speaks English', right: 'A person who speaks English', noteAr: 'الأشخاص who.' },
    ],
    hotel: ['We are looking for a receptionist who speaks English and Arabic.', 'This is the CV that I sent.', 'Tell me about a time when you solved a problem.'],
  },
  vocab: [
    ['recruitment', 'التوظيف', 'ri-KROOT-ment', 'Recruitment starts with a job ad.'], ['vacancy', 'وظيفة شاغرة', 'VAY-kun-see', 'We have a vacancy at the front desk.'], ['candidate', 'مرشح', 'KAN-di-dayt', 'Each candidate sends a CV.'], ['CV / resume', 'السيرة الذاتية', 'see-VEE / REZ-oo-may', 'Please attach your CV.'], ['cover letter', 'خطاب التقديم', 'KUV-er LET-er', 'A cover letter introduces you.'], ['shortlist', 'قائمة مختصرة', 'SHORT-list', 'We shortlisted five candidates.'],
    ['interview', 'مقابلة', 'IN-ter-vyoo', 'The interview is on Monday.'], ['qualification', 'مؤهل', 'kwol-i-fi-KAY-shun', 'A degree is a qualification.'], ['requirements', 'المتطلبات', 'ri-KWYR-ments', 'Check the job requirements.'], ['salary', 'المرتب', 'SAL-uh-ree', 'The salary is competitive.'], ['apply for', 'يتقدّم لـ', 'uh-PLY for', 'I want to apply for this job.'], ['strengths / weaknesses', 'نقاط القوة / الضعف', 'STRENGTHS / WEEK-nuh-siz', 'Tell me about your strengths.'],
  ],
  listen: {
    script: ['Interviewer: Thank you for coming. Tell me about yourself.', 'Candidate: I am a graduate who loves hospitality. I worked at a hotel that had 200 rooms.', 'Interviewer: What are your strengths?', 'Candidate: I am a person who stays calm. I also speak English and German.', 'Interviewer: Why do you want to work with us?', 'Candidate: Because I want a company where I can learn and grow.'],
    q: [mc('How many rooms did the hotel have?', ['200', '20', '2000'], 0, '200.', 'listening'), mc('Which languages does he speak?', ['English and German', 'French', 'Only Arabic'], 0, 'English and German.', 'listening'), mc('What does he want?', ['A company where he can grow', 'A short job', 'A higher salary only'], 0, 'grow.', 'listening')],
  },
  speak: {
    dialogue: ['Interviewer: Tell me about yourself.', 'Mina: I am a graduate who loves service. I am a person who learns fast.', 'Interviewer: What job are you applying for?', 'Mina: The receptionist job that you advertised.'],
    roleplay: 'اعمل مقابلة كاملة (5 أسئلة): تعريف نفسك، خبرة، نقاط القوة، ليه الوظيفة، أسئلتك أنت. استخدم who / that / where.',
    qa: [['Tell me about yourself.', 'I am a graduate who loves hospitality.'], ['What are your strengths?', 'I am someone who stays calm and learns quickly.'], ['Why do you want this job?', 'I want a job where I can use my English.']],
    challenge: 'اوصف الموظف المثالي بـ 6 جمل relative clauses.',
    pron: ['recruitment', 'vacancy', 'candidate', 'qualification', 'salary'],
    situations: ['مقابلة شغل', 'مكالمة مع مرشح', 'كتابة إعلان وظيفة'],
  },
  read: {
    title: 'A Job Advertisement',
    text: 'Vacancy: Front Desk Receptionist. We are a five-star hotel in Giza. We are looking for a receptionist who speaks fluent English and Arabic. The person who joins us will greet guests, manage reservations and answer calls. Requirements: a degree in hospitality or tourism, and one year of experience in a job that involves guests. We offer a competitive salary and training. Candidates who are interested should send a CV and a short cover letter to HR by 30 June.',
    ar: 'وظيفة شاغرة: موظف استقبال. إحنا فندق خمس نجوم في الجيزة. بندوّر على موظف استقبال بيتكلم إنجليزي وعربي بطلاقة. اللي هينضم هيرحّب بالضيوف ويدير الحجوزات ويرد على المكالمات. المتطلبات: مؤهل في الفندقة أو السياحة وسنة خبرة في شغل فيه تعامل مع ضيوف. بنقدّم مرتب تنافسي وتدريب. اللي مهتم يبعت CV وخطاب تقديم قصير للموارد البشرية قبل 30 يونيو.',
    vocab: ['fluent', 'involves', 'competitive'],
    q: [mc('What job is advertised?', ['Front desk receptionist', 'Chef', 'Driver'], 0, 'receptionist.', 'reading'), fi('Candidates must send a CV by 30 ______.', ['June'], 'June.', 'reading'), mc('What does the hotel offer?', ['A competitive salary and training', 'Only free meals', 'Nothing'], 0, 'salary and training.', 'reading')],
  },
  write: [['Write a short job advertisement (5 lines).', 'who / that.', 'Vacancy: Waiter. We need a person who enjoys service. The candidate who joins us will serve guests and take orders. Requirements: English and one year of experience. Send your CV to HR.', ['who', 'vacancy']], ['Write a cover letter for a receptionist job (4 sentences).', 'رسمي.', 'Dear Hiring Manager, I am applying for the receptionist vacancy. I have two years of experience in a hotel that has 150 rooms. I am a person who works well with guests. I look forward to hearing from you.', ['apply', 'experience']]],
  quiz: [
    mc('We need a person ___ speaks English.', ['who', 'which', 'where'], 0, 'who للأشخاص.', 'grammar'), mc('This is the CV ___ I sent.', ['that', 'who', 'where'], 0, 'that/which للأشياء.', 'grammar'), mc('The office ___ we interview is on the first floor.', ['where', 'who', 'which'], 0, 'where للمكان.', 'grammar'),
    fi('He is a candidate ______ speaks German.', ['who', 'that'], 'who/that.', 'grammar'), mc('Correct:', ['The man who called is here.', 'The man who he called is here.', 'The man which called is here.'], 0, 'who + verb.', 'grammar'), or('We need a receptionist who speaks English.', 'ترتيب الجملة.', 'grammar'), ma([['vacancy', 'وظيفة شاغرة'], ['candidate', 'مرشح'], ['shortlist', 'قائمة مختصرة'], ['salary', 'المرتب']], 'مفردات.', 'vocabulary'),
  ],
});
