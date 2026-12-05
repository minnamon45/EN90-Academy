import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 44, level: 'B1', cat: 'Human Resources',
  objectives: ['أشرح Onboarding وأسبوع أول للموظف الجديد', 'أرحّب بموظف جديد وأعرّفه بالفريق', 'أستخدم Modals للالتزام (must, have to, should)', 'أشرح سياسات الشغل الأساسية'],
  related: ['Onboarding', 'Orientation', 'must / have to / should'],
  grammar: {
    titleAr: 'must / have to / should / can',
    explAr: 'must و have to للإلزام (You must wear a uniform). mustn\'t ممنوع. don\'t have to مش لازم (مش إلزام). should نصيحة (You should arrive early). can / may إذن. بعدهم الفعل عادي.',
    explEn: 'Use must and have to for rules, should for advice. Note: mustn\'t = prohibited, don\'t have to = not necessary.',
    rules: ['You must wear a name badge.', 'You have to sign in at 8 a.m.', 'You mustn\'t share guest information.', 'You don\'t have to bring lunch. (it is provided)', 'You should ask if you are not sure.'],
    structure: 'must / have to / should + base verb',
    positive: ['All staff must wear a uniform.', 'You have to attend orientation.', 'You should read the handbook.'],
    negative: ['You mustn\'t use your phone at the desk.', 'You don\'t have to work on Friday.', 'You shouldn\'t be late.'],
    questions: ['Do I have to wear a tie?', 'What time must I arrive?', 'Should I bring my ID?'],
    mistakes: [
      { wrong: 'You must to wear a badge.', right: 'You must wear a badge.', noteAr: 'من غير to بعد must.' },
      { wrong: 'You don\'t must be late.', right: 'You must not be late.', noteAr: 'النفي mustn\'t.' },
      { wrong: 'He have to sign in.', right: 'He has to sign in.', noteAr: 'He = has to.' },
    ],
    hotel: ['You must wear your name badge at all times.', 'You have to complete the safety course.', 'You don\'t have to pay for the uniform.', 'You should greet every guest.'],
  },
  vocab: [
    ['onboarding', 'تهيئة الموظف الجديد', 'ON-bor-ding', 'Onboarding lasts one week.'], ['orientation', 'تعريف / توجيه', 'or-ee-en-TAY-shun', 'Orientation is on the first day.'], ['probation period', 'فترة الاختبار', 'proh-BAY-shun PEER-ee-ud', 'The probation period is three months.'], ['handbook', 'دليل الموظف', 'HAND-book', 'Read the staff handbook.'], ['uniform', 'زي موحّد', 'YOO-ni-form', 'The uniform is provided.'], ['name badge', 'بطاقة الاسم', 'naym baj', 'Wear your name badge.'],
    ['policy', 'سياسة', 'POL-i-see', 'Follow the company policy.'], ['contract', 'عقد', 'KON-trakt', 'Sign the contract today.'], ['buddy', 'زميل مساعد', 'BUD-ee', 'Your buddy will help you.'], ['shift', 'وردية', 'shift', 'Your shift starts at 8.'], ['confidential', 'سرّي', 'kon-fi-DEN-shul', 'Guest data is confidential.'], ['welcome pack', 'حزمة الترحيب', 'WEL-kum pak', 'You get a welcome pack.'],
  ],
  listen: {
    script: ['HR: Welcome to the team. Today is orientation. You must wear your name badge at all times.', 'New staff: Do I have to wear a uniform?', 'HR: Yes, but you don\'t have to pay for it. We provide it. You also mustn\'t share guest information with anyone.', 'New staff: What should I do if I have a question?', 'HR: You should ask your buddy. She will be with you for the first week.'],
    q: [mc('Who pays for the uniform?', ['The hotel', 'The employee', 'The guest'], 0, 'hotel provides it.', 'listening'), mc('What must staff wear?', ['A name badge', 'A suit', 'A hat'], 0, 'name badge.', 'listening'), mc('Who helps in the first week?', ['A buddy', 'A guest', 'Security only'], 0, 'buddy.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Welcome. You have to sign the contract first.', 'New: OK. Do I have to bring anything?', 'Mina: You don\'t have to bring lunch. You should bring your ID.', 'New: Great, thank you.'],
    roleplay: 'رحّب بموظف جديد: اشرح 3 قواعد (must) و2 مش لازم (don\'t have to) و2 نصيحة (should).',
    qa: [['What must I wear?', 'You must wear a uniform and a name badge.'], ['Do I have to work on weekends?', 'Sometimes. It depends on your shift.'], ['What should I do on day one?', 'You should attend orientation and meet your buddy.']],
    challenge: 'قول 8 قواعد شغل بـ must / mustn\'t / have to / should.',
    pron: ['onboarding', 'orientation', 'probation', 'confidential', 'handbook'],
    situations: ['ترحيب بموظف جديد', 'شرح السياسات', 'اجابة أسئلة الموظف الجديد'],
  },
  read: {
    title: 'The First Week',
    text: 'Good onboarding helps new employees feel welcome and work well quickly. On day one, HR gives a welcome pack, a uniform and a name badge. Employees must sign a contract and read the handbook. A buddy shows them the hotel and answers questions. During the probation period, which usually lasts three months, managers should give regular feedback. New staff mustn\'t share confidential guest information. If onboarding is weak, many people leave in the first year.',
    ar: 'التهيئة الكويسة بتخلي الموظفين الجداد يحسّوا بالترحيب ويشتغلوا كويس بسرعة. في اليوم الأول الموارد البشرية بتدّي حزمة ترحيب وزي وبطاقة اسم. لازم الموظف يوقّع العقد ويقرأ الدليل. الزميل المساعد بيوريه الفندق وبيجاوب أسئلته. في فترة الاختبار اللي غالبًا بتستمر 3 شهور المديرين لازم يدّوا ملاحظات منتظمة. ممنوع الموظف الجديد يشارك معلومات الضيوف السرّية. لو التهيئة ضعيفة ناس كتير بتسيب في أول سنة.',
    vocab: ['regular', 'weak', 'usually'],
    q: [mc('What does HR give on day one?', ['A welcome pack, uniform and badge', 'Only a key', 'A car'], 0, 'welcome pack, uniform, badge.', 'reading'), fi('Probation usually lasts three ______.', ['months'], 'months.', 'reading'), mc('What happens if onboarding is weak?', ['Many people leave', 'Nothing', 'Profit grows'], 0, 'many leave.', 'reading')],
  },
  write: [['Write a welcome email for a new employee (5 sentences).', 'must / should.', 'Dear Sara, welcome to the team. Please arrive at 8 a.m. on Sunday. You must bring your ID. You don\'t have to bring lunch. You should read the handbook before you start. See you soon.', ['must', 'should']], ['Write 5 rules for new staff.', 'must / mustn\'t.', 'You must wear a badge. You must arrive on time. You mustn\'t use your phone at the desk. You mustn\'t share guest data. You should ask questions.', ['must', 'mustn\'t']]],
  quiz: [
    mc('You ___ wear a name badge. (rule)', ['must', 'don\'t have to', 'might'], 0, 'must.', 'grammar'), mc('You ___ pay for the uniform. (not necessary)', ['don\'t have to', 'mustn\'t', 'must'], 0, 'not necessary.', 'grammar'), mc('You ___ share guest data. (prohibited)', ['mustn\'t', 'don\'t have to', 'should'], 0, 'prohibited.', 'grammar'),
    fi('He ______ to sign the contract.', ['has'], 'He has to.', 'grammar'), mc('Advice:', ['You should ask.', 'You must to ask.', 'You asking.'], 0, 'should.', 'grammar'), or('You must wear a name badge.', 'ترتيب الجملة.', 'grammar'), ma([['onboarding', 'تهيئة'], ['handbook', 'دليل الموظف'], ['contract', 'عقد'], ['confidential', 'سرّي']], 'مفردات.', 'vocabulary'),
  ],
});
