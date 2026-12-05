import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 48, level: 'B1', cat: 'Human Resources',
  objectives: ['أتعامل مع نزاع أو شكوى بين موظفين', 'أشرح سياسة الإجازات والانضباط', 'أستخدم Modals للاحتمال (may, might, could)', 'أكتب ملاحظة رسمية بشكل محايد'],
  related: ['Employee relations', 'Conflict', 'Possibility'],
  grammar: {
    titleAr: 'Modals للاحتمال: may / might / could / must be / can\'t be',
    explAr: 'may / might / could للاحتمال (مش متأكد): He might be late. must be لاستنتاج قوي (She must be tired). can\'t be لاستنتاج إنه مستحيل (He can\'t be angry). بعدهم الفعل عادي.',
    explEn: 'Use may, might and could for possibility. Use must be for strong deduction and can\'t be for impossibility.',
    rules: ['He might be in a meeting.', 'It could be a misunderstanding.', 'She must be upset. (I am almost sure)', 'That can\'t be true. (I am sure it is false)', 'may not / might not للنفي (couldn\'t غير)'],
    structure: 'may / might / could / must / can\'t + base verb (be)',
    positive: ['There may be a problem in the team.', 'He might need support.', 'She must feel stressed.'],
    negative: ['He might not agree.', 'That can\'t be the reason.', 'They may not understand the policy.'],
    questions: ['Could it be a misunderstanding?', 'Might he be unhappy?', 'Who could help?'],
    mistakes: [
      { wrong: 'He might to be late.', right: 'He might be late.', noteAr: 'من غير to.' },
      { wrong: 'She can be tired.', right: 'She must be tired. (استنتاج)', noteAr: 'must be للاستنتاج.' },
      { wrong: 'He mights come.', right: 'He might come.', noteAr: 'مفيش s.' },
    ],
    hotel: ['It might be a misunderstanding. Let us talk to both sides.', 'There could be a problem with the schedule.', 'He must be tired after a double shift.'],
  },
  vocab: [
    ['employee relations', 'علاقات الموظفين', 'em-PLOY-ee ri-LAY-shunz', 'Employee relations solve conflicts.'], ['conflict', 'نزاع', 'KON-flikt', 'A conflict started in the kitchen.'], ['misunderstanding', 'سوء فهم', 'mis-un-der-STAN-ding', 'It was a misunderstanding.'], ['grievance', 'تظلّم رسمي', 'GREE-vuns', 'He filed a grievance.'], ['disciplinary', 'تأديبي', 'dis-i-PLIN-air-ee', 'A disciplinary meeting is formal.'], ['warning', 'إنذار', 'WOR-ning', 'He received a written warning.'],
    ['leave / vacation', 'إجازة', 'leev / vay-KAY-shun', 'Annual leave is 21 days.'], ['absence', 'غياب', 'AB-suns', 'Absence needs a reason.'], ['mediation', 'وساطة', 'mee-dee-AY-shun', 'HR offers mediation.'], ['neutral', 'محايد', 'NOO-trul', 'Stay neutral in a conflict.'], ['policy', 'سياسة', 'POL-i-see', 'The policy is clear.'], ['respect', 'احترام', 'ri-SPEKT', 'Treat everyone with respect.'],
  ],
  listen: {
    script: ['HR: Two employees had an argument yesterday. What do we know?', 'Mina: It might be a misunderstanding about the shift schedule.', 'HR: Could it be something more serious?', 'Mina: It could be, but I do not think so. Both of them must be tired because they worked a double shift.', 'HR: Let us offer mediation first. We must stay neutral and listen to both sides.'],
    q: [mc('What was the argument about?', ['Possibly the shift schedule', 'Money for sure', 'Guests'], 0, 'shift schedule.', 'listening'), mc('Why do they think they are tired?', ['A double shift', 'A holiday', 'A party'], 0, 'double shift.', 'listening'), mc('What will HR offer first?', ['Mediation', 'A warning', 'A bonus'], 0, 'mediation.', 'listening')],
  },
  speak: {
    dialogue: ['HR: Why is he upset?', 'Mina: He might be unhappy about his schedule.', 'HR: Could we speak to him?', 'Mina: Yes. It could be a misunderstanding.'],
    roleplay: 'انت من الـ HR. اتكلم مع موظفين متخانقين: اسمع للاتنين، ابقى محايد، استخدم might / could / must be للاحتمالات.',
    qa: [['Why is he late?', 'He might be stuck in traffic.'], ['What should we do in a conflict?', 'We should stay neutral and listen to both sides.'], ['Is that true?', 'It can\'t be true. I checked the records.']],
    challenge: 'اعمل 8 جمل احتمالات عن موقف خلاف في الفريق.',
    pron: ['misunderstanding', 'grievance', 'disciplinary', 'mediation', 'neutral'],
    situations: ['حل خلاف', 'شرح سياسة الإجازات', 'مقابلة تأديبية'],
  },
  read: {
    title: 'Solving Conflict at Work',
    text: 'Conflict is normal at work, especially when people are tired or busy. The first step is to listen to both sides and stay neutral. A problem may be a simple misunderstanding, so HR asks questions before deciding. If talking does not help, HR can offer mediation. For serious cases there is a formal grievance or disciplinary process, which must follow the company policy. All steps are written and kept confidential. The goal is not to punish, but to protect respect and teamwork.',
    ar: 'الخلاف عادي في الشغل خصوصًا لما الناس تعبانة أو مشغولة. أول خطوة إنك تسمع للطرفين وتفضل محايد. المشكلة ممكن تكون سوء فهم بسيط فالموارد البشرية بتسأل قبل ما تقرر. لو الكلام ما نفعش الـ HR تقدر تعرض وساطة. للحالات الخطيرة في إجراء تظلّم أو تأديب رسمي لازم يمشي مع سياسة الشركة. كل الخطوات بتتكتب وتفضل سرّية. الهدف مش العقاب لكن حماية الاحترام وروح الفريق.',
    vocab: ['normal', 'formal', 'punish'],
    q: [mc('What is the first step in a conflict?', ['Listen to both sides', 'Give a warning', 'Ignore it'], 0, 'listen.', 'reading'), fi('HR can offer ______ if talking does not help.', ['mediation'], 'mediation.', 'reading'), mc('What is the goal?', ['Protect respect and teamwork', 'Punish', 'Save money'], 0, 'respect and teamwork.', 'reading')],
  },
  write: [['Write 5 sentences with might / could / must be about a team problem.', 'احتمالات.', 'There might be a problem with the schedule. It could be a misunderstanding. He must be tired. She may need support. It can\'t be a serious case.', ['might', 'could', 'must']], ['Write a neutral note about a conflict (4 sentences).', 'حقائق فقط.', 'On Monday at 3 p.m., two employees disagreed about the shift schedule. Both said they wanted a fair schedule. HR offered mediation. A meeting is planned for Wednesday.', ['HR', 'meeting']]],
  quiz: [
    mc('He ___ be late. (possible)', ['might', 'must to', 'mights'], 0, 'might.', 'grammar'), mc('She ___ be tired after 12 hours. (sure)', ['must', 'can\'t', 'may not'], 0, 'must be.', 'grammar'), mc('That ___ be true. I saw the report.', ['can\'t', 'must', 'might'], 0, 'can\'t be.', 'grammar'),
    fi('It ______ be a misunderstanding. (possible)', ['could', 'might', 'may'], 'could/might/may.', 'grammar'), mc('Correct:', ['He might come.', 'He might to come.', 'He mights come.'], 0, 'might + base.', 'grammar'), or('It could be a misunderstanding.', 'ترتيب الجملة.', 'grammar'), ma([['conflict', 'نزاع'], ['mediation', 'وساطة'], ['warning', 'إنذار'], ['neutral', 'محايد']], 'مفردات.', 'vocabulary'),
  ],
});
