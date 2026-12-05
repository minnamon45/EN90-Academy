import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 82, level: 'B2', cat: 'Project Management',
  objectives: ['أشرح مراحل المشروع', 'أكتب خطة مشروع بسيطة (scope, timeline, risks)', 'أستخدم Time clauses (when, as soon as, until, before, after)', 'أتابع مشروع وأبلّغ بالحالة'],
  related: ['Project management', 'Timeline', 'Time clauses'],
  grammar: {
    titleAr: 'Time Clauses: when / as soon as / until / before / after',
    explAr: 'بعد when و as soon as و until و before و after في المستقبل بنستخدم Present Simple مش will: We will start when the budget is approved. As soon as the system is ready, we will train staff. We will not open until the inspection is finished. وللماضي Past Simple.',
    explEn: 'After time words, use the present simple for future meaning, not will.',
    rules: ['We will start when the budget is approved.', 'As soon as it is ready, we will train staff.', 'We will wait until the inspection finishes.', 'Before we launch, we will test.', 'After the launch, we will review.'],
    structure: 'Time word + present simple, will + verb',
    positive: ['When the plan is approved, we will begin.', 'After we finish phase one, we will review.', 'As soon as I know, I will tell you.'],
    negative: ['We will not launch until testing is complete.', 'Do not start before the manager approves.', 'We will not pay until the work is done.'],
    questions: ['When will we start?', 'What will happen after the test?', 'Until when should we wait?'],
    mistakes: [
      { wrong: 'When the budget will be approved, we start.', right: 'When the budget is approved, we will start.', noteAr: 'present بعد when.' },
      { wrong: 'Until we will finish', right: 'Until we finish', noteAr: 'present.' },
      { wrong: 'As soon as I will know', right: 'As soon as I know', noteAr: 'present.' },
    ],
    hotel: ['When the renovation is finished, we will reopen the lobby.', 'We will train staff before the new system goes live.', 'As soon as the rooms are ready, we will inform you.'],
  },
  vocab: [
    ['project', 'مشروع', 'PROJ-ekt', 'The project starts in May.'], ['scope', 'نطاق', 'skohp', 'Define the scope.'], ['timeline', 'جدول زمني', 'TYM-lyn', 'The timeline is six weeks.'], ['phase', 'مرحلة', 'fayz', 'Phase one is planning.'], ['budget', 'ميزانية', 'BUJ-it', 'The budget is limited.'], ['stakeholder', 'صاحب مصلحة', 'STAYK-hohl-der', 'Inform each stakeholder.'],
    ['risk', 'مخاطرة', 'risk', 'List the main risks.'], ['milestone', 'نقطة إنجاز', 'MYL-stohn', 'The first milestone is Friday.'], ['deliverable', 'مُخرَج', 'di-LIV-er-uh-bul', 'The deliverable is a manual.'], ['launch', 'يطلق', 'lawnch', 'We launch in June.'], ['delay', 'تأخير', 'di-LAY', 'A delay costs money.'], ['status report', 'تقرير الحالة', 'STAY-tus ri-PORT', 'Send a weekly status report.'],
  ],
  listen: {
    script: ['Manager: When will the project start?', 'Mina: As soon as the budget is approved. The first phase, planning, will take two weeks.', 'Manager: And the launch?', 'Mina: We will launch after testing is complete. We will not launch until every risk is checked.', 'Manager: How will you report progress?', 'Mina: I will send a status report every Friday, until the project finishes.'],
    q: [mc('When does the project start?', ['When budget is approved', 'Yesterday', 'Never'], 0, 'budget.', 'listening'), mc('How long is phase one?', ['Two weeks', 'Two days', 'Two years'], 0, 'two weeks.', 'listening'), mc('When is the status report?', ['Every Friday', 'Every year', 'Never'], 0, 'Friday.', 'listening')],
  },
  speak: {
    dialogue: ['A: When will the training start?', 'B: As soon as the system is installed.', 'A: And the launch?', 'B: After testing is done. We will not launch until it is safe.'],
    roleplay: 'قدّم خطة مشروع قصيرة: النطاق، 3 مراحل، المخاطر، وتقرير الحالة، بجمل time clauses.',
    qa: [['What is scope?', 'It is what the project includes and excludes.'], ['What happens after testing?', 'We will launch the system.'], ['What is a milestone?', 'It is a key point in the timeline.']],
    challenge: 'اقول 8 جمل بـ when / until / before / after / as soon as.',
    pron: ['scope', 'deliverable', 'stakeholder', 'milestone', 'launch'],
    situations: ['عرض خطة مشروع', 'تقرير تأخير', 'تقرير الحالة'],
  },
  read: {
    title: 'Managing a Project',
    text: 'A project has a clear start, an end and a goal. Most projects follow phases: plan, do, test and launch. In the planning phase, the team defines the scope, the budget, the timeline and the risks. When the plan is approved, the team starts work. Milestones show progress, and a weekly status report keeps stakeholders informed. If a delay appears, the manager tells the sponsor as soon as possible. After the launch, the team reviews what went well and what to improve.',
    ar: 'المشروع له بداية ونهاية وهدف واضح. أغلب المشاريع بتمشي في مراحل: تخطيط وتنفيذ واختبار وإطلاق. في مرحلة التخطيط الفريق بيحدد النطاق والميزانية والجدول والمخاطر. لما الخطة تتعتمد الفريق بيبدأ الشغل. نقاط الإنجاز بتوضح التقدم وتقرير الحالة الأسبوعي بيخلّي أصحاب المصلحة على علم. لو ظهر تأخير المدير بيبلّغ الراعي في أسرع وقت. بعد الإطلاق الفريق بيراجع إيه اللي نجح وإيه اللي يتحسّن.',
    vocab: ['sponsor', 'informed', 'review'],
    q: [mc('What does the planning phase define?', ['Scope, budget, timeline, risks', 'Only the name', 'Nothing'], 0, 'all.', 'reading'), fi('A weekly ______ report keeps stakeholders informed.', ['status'], 'status.', 'reading'), mc('What happens after the launch?', ['The team reviews', 'Nothing', 'The project restarts'], 0, 'review.', 'reading')],
  },
  write: [['Write a mini project plan (scope, timeline, risks).', '5 أسطر.', 'Project: staff English training. Scope: 20 front desk staff. Timeline: six weeks. When the budget is approved, we will start. Risk: low attendance. We will send a status report every Friday.', ['scope', 'timeline']], ['Write 5 time-clause sentences.', 'present after when.', 'When the plan is approved, we will start. As soon as the system is ready, we will train staff. We will not launch until testing is complete. Before we launch, we will check every risk. After the launch, we will review.', ['when', 'until']]],
  quiz: [
    mc('We will start when the budget ___ approved.', ['is', 'will be', 'would be'], 0, 'present.', 'grammar'), mc('As soon as it ___ ready, we will launch.', ['is', 'will be', 'be'], 0, 'present.', 'grammar'), mc('We will not open ___ the inspection is finished.', ['until', 'for', 'at'], 0, 'until.', 'grammar'),
    fi('Before we launch, we ______ test. (will)', ['will'], 'will.', 'grammar'), mc('Correct:', ['When it is ready, we will tell you.', 'When it will be ready, we tell you.', 'When ready will, we tell.'], 0, 'present + will.', 'grammar'), or('When the plan is approved, we will start.', 'ترتيب الجملة.', 'grammar'), ma([['scope', 'نطاق'], ['milestone', 'نقطة إنجاز'], ['deliverable', 'مُخرَج'], ['delay', 'تأخير']], 'مفردات.', 'vocabulary'),
  ],
});
