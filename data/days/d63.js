import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 63, level: 'B2', cat: 'Business English',
  objectives: ['أحدد أهداف وخطة عمل (action plan)', 'أكتب خطوات بمسؤول وميعاد', 'أستخدم Future Perfect', 'أتابع تقدم الخطة'],
  related: ['Goals', 'Action plan', 'Future perfect'],
  grammar: {
    titleAr: 'Future Perfect: will have + past participle',
    explAr: 'لحاجة هتكون خلصت قبل وقت معين في المستقبل: By June we will have trained all staff. بنستخدم by + وقت. السؤال Will you have finished by Friday? والنفي will not have finished.',
    explEn: 'Use the future perfect for actions that will be completed before a future time.',
    rules: ['By June we will have trained all staff.', 'She will have finished the report by Friday.', 'By the end of the year, we will have opened the spa.', 'by / before / by the time', 'Will you have finished by then?'],
    structure: 'will have + past participle (+ by + time)',
    positive: ['By March, we will have hired five people.', 'They will have completed the course by July.', 'I will have learned 500 words by Day 90.'],
    negative: ['We will not have finished by Monday.', 'He will not have received it by then.', 'They will not have opened by May.'],
    questions: ['Will you have finished by Friday?', 'What will you have achieved by December?', 'Who will have sent the report by noon?'],
    mistakes: [
      { wrong: 'By June we will finished.', right: 'By June we will have finished.', noteAr: 'will have.' },
      { wrong: 'I will have to finished.', right: 'I will have finished.', noteAr: 'past participle.' },
      { wrong: 'By Friday I have finished.', right: 'By Friday I will have finished.', noteAr: 'مستقبل.' },
    ],
    hotel: ['By Friday, the rooms will have been cleaned.', 'By June, we will have opened the new spa.', 'By the end of March, all staff will have completed training.'],
  },
  vocab: [
    ['goal', 'هدف', 'gohl', 'Set one clear goal.'], ['objective', 'هدف تفصيلي', 'ob-JEK-tiv', 'Each goal has objectives.'], ['action plan', 'خطة عمل', 'AK-shun plan', 'Write an action plan.'], ['milestone', 'نقطة إنجاز', 'MYL-stohn', 'The first milestone is March.'], ['deadline', 'ميعاد نهائي', 'DED-lyn', 'The deadline is 30 June.'], ['responsible', 'مسؤول', 'ri-SPON-si-bul', 'Who is responsible?'],
    ['resources', 'موارد', 'REE-sor-siz', 'We need more resources.'], ['progress', 'تقدم', 'PROH-gres', 'Review progress monthly.'], ['on track', 'ماشي حسب الخطة', 'on trak', 'We are on track.'], ['behind schedule', 'متأخر عن الجدول', 'bi-HYND SKED-yool', 'We are behind schedule.'], ['achieve', 'يحقق', 'uh-CHEEV', 'We will achieve the goal.'], ['measurable', 'قابل للقياس', 'MEZH-er-uh-bul', 'A goal must be measurable.'],
  ],
  listen: {
    script: ['Manager: What is your goal for this quarter?', 'Mina: To train all front desk staff. By the end of March, we will have trained twenty people.', 'Manager: Who is responsible?', 'Mina: I am. I have set three milestones. By February, we will have finished the first group.', 'Manager: Are you on track?', 'Mina: Yes. We have finished eight people so far.'],
    q: [mc('How many people will be trained by March?', ['Twenty', 'Eight', 'Two'], 0, 'twenty.', 'listening'), mc('Who is responsible?', ['Mina', 'The manager', 'Nobody'], 0, 'Mina.', 'listening'), mc('How many are finished so far?', ['Eight', 'Twenty', 'Three'], 0, 'eight.', 'listening')],
  },
  speak: {
    dialogue: ['Manager: What will you have achieved by June?', 'Mina: I will have trained all staff.', 'Manager: And by December?', 'Mina: We will have opened the new spa.'],
    roleplay: 'اعرض خطة عمل لربع سنة: هدف، 3 خطوات، المسؤول، الميعاد، وما ستكون أنجزته بـ will have.',
    qa: [['What will you have done by Friday?', 'I will have finished the report.'], ['Are we on track?', 'Yes, we are on track.'], ['Who is responsible?', 'Sara is responsible for it.']],
    challenge: 'اقول 8 جمل Future Perfect عن أهدافك في الـ 90 يوم.',
    pron: ['milestone', 'objective', 'measurable', 'resources', 'achieve'],
    situations: ['عرض خطة', 'متابعة التقدم', 'تعديل ميعاد'],
  },
  read: {
    title: 'From Goal to Action Plan',
    text: 'A goal says what you want to achieve. An action plan says how. Start with a measurable goal, for example "train 20 staff by March". Then break it into steps, give each step an owner and a deadline, and decide what resources are needed. Add milestones to check progress. When a team reviews the plan every month, it can see early if it is behind schedule. By the end of the project, a good team will have achieved the goal and learned what to improve next time.',
    ar: 'الهدف بيقول إنت عايز تحقق إيه. وخطة العمل بتقول ازاي. ابدأ بهدف قابل للقياس مثلاً "تدريب 20 موظف قبل مارس". بعدين قسّمه لخطوات واديّ كل خطوة مسؤول وميعاد وحدد الموارد المطلوبة. ضيف نقاط إنجاز لمتابعة التقدم. لما الفريق بيراجع الخطة كل شهر بيشوف بدري لو متأخر. في آخر المشروع الفريق الكويس هيكون حقق الهدف وعرف إيه يحسّنه المرة الجاية.',
    vocab: ['owner', 'break into', 'review'],
    q: [mc('What does an action plan say?', ['How to achieve the goal', 'Only the goal', 'The budget only'], 0, 'how.', 'reading'), fi('Each step needs an owner and a ______.', ['deadline'], 'deadline.', 'reading'), mc('Why review monthly?', ['To see early if behind schedule', 'To waste time', 'To change goals daily'], 0, 'see early.', 'reading')],
  },
  write: [['Write an action plan (3 steps) for training 20 staff.', 'step, owner, deadline.', 'Step 1: Prepare materials, owner: Mina, deadline: 15 Jan. Step 2: Train group A, owner: Sara, deadline: 15 Feb. Step 3: Test and report, owner: HR, deadline: 15 Mar.', ['owner', 'deadline']], ['Write 5 future perfect sentences about your goals.', 'by + time.', 'By March we will have trained twenty staff. By June I will have finished the course. By Day 90 I will have learned 500 words.', ['will have', 'by']]],
  quiz: [
    mc('By June we ___ trained all staff.', ['will have', 'will', 'have'], 0, 'will have.', 'grammar'), mc('She ___ finished by Friday.', ['will have', 'will has', 'has will'], 0, 'will have.', 'grammar'), mc('By Friday I ___ finished.', ['will have', 'have', 'am'], 0, 'future perfect.', 'grammar'),
    fi('We will ______ opened the spa by May. (have)', ['have'], 'will have.', 'grammar'), mc('Correct:', ['We will not have finished.', 'We will not finished.', 'We not will have finished.'], 0, 'will not have + pp.', 'grammar'), or('By June we will have trained all staff.', 'ترتيب الجملة.', 'grammar'), ma([['milestone', 'نقطة إنجاز'], ['on track', 'ماشي حسب الخطة'], ['resources', 'موارد'], ['measurable', 'قابل للقياس']], 'مفردات.', 'vocabulary'),
  ],
});
