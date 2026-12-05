import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 40, level: 'B1', cat: 'Learning & Development',
  objectives: ['أشرح On-the-Job Training (OJT) خطوة خطوة', 'أديّ تعليمات واضحة بالأمر والتسلسل', 'أستخدم Imperatives و sequence words', 'أقدّم تدريب عملي لموظف جديد'],
  related: ['OJT', 'Imperatives', 'Sequence words'],
  grammar: {
    titleAr: 'Imperatives والتسلسل (first, then, next, finally)',
    explAr: 'فعل عادي من غير فاعل للتعليمات: Open the system. للنفي Do not + فعل. للتسلسل: First, Then/Next, After that, Finally. للأدب ضيف please أو Could you.',
    explEn: 'Use the base verb for instructions. Use first, then, next and finally to show the order.',
    rules: ['First, log in to the system.', 'Then enter the guest name.', 'Do not share your password.', 'Always check the passport.', 'Finally, print the registration card.'],
    structure: 'Base verb ... | Do not + base verb | First, Then, Next, Finally',
    positive: ['Smile and greet the guest.', 'Check the reservation first.', 'Please repeat the steps.'],
    negative: ['Do not leave the desk empty.', 'Never share a room number aloud.', 'Do not forget to say thank you.'],
    questions: ['What do I do first?', 'Should I check the ID?', 'Can you show me again?'],
    mistakes: [
      { wrong: 'You open the system first.', right: 'First, open the system.', noteAr: 'التعليمات من غير you.' },
      { wrong: 'Not share the password.', right: 'Do not share the password.', noteAr: 'Do not.' },
      { wrong: 'Please to check the ID.', right: 'Please check the ID.', noteAr: 'من غير to.' },
    ],
    hotel: ['First, greet the guest. Then ask for a passport.', 'Never say the room number aloud.', 'Finally, hand over the key card and smile.'],
  },
  vocab: [
    ['on-the-job training', 'تدريب أثناء العمل', 'on-the-job TRAY-ning', 'OJT happens at the real workplace.'], ['demonstrate', 'يوضّح بالعمل', 'DEM-un-strayt', 'The trainer demonstrates the steps.'], ['shadow', 'يتابع زميل (Shadowing)', 'SHAD-oh', 'New staff shadow a senior colleague.'], ['practice', 'يتمرن / تمرين', 'PRAK-tis', 'Practice makes you faster.'], ['checklist', 'قايمة مراجعة', 'CHEK-list', 'Use the checklist for every step.'], ['procedure', 'إجراء', 'pro-SEE-jer', 'Follow the procedure.'],
    ['supervise', 'يشرف', 'SOO-per-vyz', 'A supervisor supervises the trainee.'], ['sign off', 'يعتمد إنجاز المهارة', 'syn of', 'The trainer signs off each skill.'], ['step', 'خطوة', 'step', 'Step one is to greet.'], ['mistake', 'غلطة', 'mi-STAYK', 'Mistakes help us learn.'], ['confident', 'واثق', 'KON-fi-dunt', 'She feels confident now.'], ['competent', 'كفء / قادر', 'KOM-pi-tunt', 'He is competent at check-in.'],
  ],
  listen: {
    script: ['Trainer: Today you will learn check-in. First, greet the guest and smile.', 'Trainee: What do I do next?', 'Trainer: Next, ask for the passport and find the reservation. Do not share the room number aloud.', 'Trainee: And after that?', 'Trainer: Then give the key card. Finally, wish the guest a nice stay. Now, you try. I will watch.'],
    q: [mc('What is the first step?', ['Greet the guest', 'Give the key card', 'Print the bill'], 0, 'greet.', 'listening'), mc('What must you not do?', ['Share the room number aloud', 'Smile', 'Ask for a passport'], 0, 'not share.', 'listening'), mc('What does the trainer do at the end?', ['Watches the trainee', 'Leaves', 'Sleeps'], 0, 'watches.', 'listening')],
  },
  speak: {
    dialogue: ['Trainer: First, log in to the system.', 'Trainee: Like this?', 'Trainer: Yes. Then search for the reservation. Do not close the page.', 'Trainee: OK. What is next?', 'Trainer: Check the ID, then print the card.'],
    roleplay: 'انت trainer. علّم موظف جديد خطوات check-in أو إعداد طاولة بخمس خطوات (First, Then, Next, Finally) وحذّره من غلطتين (Do not).',
    qa: [['What is the first step?', 'First, greet the guest.'], ['What should I never do?', 'Never share the room number aloud.'], ['Can you show me again?', 'Of course. Watch me first, then try.']],
    challenge: 'اشرح مهمة من شغلك في 6 خطوات بـ imperatives.',
    pron: ['demonstrate', 'procedure', 'supervise', 'competent', 'confident'],
    situations: ['تدريب موظف جديد', 'تصحيح غلطة بأدب', 'تقييم مهارة'],
  },
  read: {
    title: 'On-the-Job Training',
    text: 'On-the-job training happens at the real workplace. A trainer follows four steps: explain, demonstrate, let the trainee practice and give feedback. At first, the trainee shadows a senior colleague. Then he does the task under supervision. A checklist lists every skill. When the trainee performs a skill correctly, the trainer signs it off. OJT is practical and fast, but it needs a patient trainer and enough time.',
    ar: 'التدريب أثناء العمل بيحصل في مكان الشغل الحقيقي. المدرّب بيمشي في أربع خطوات: يشرح ويوضّح ويخلي المتدرب يتمرّن ويدّي ملاحظات. في الأول المتدرب بيتابع زميل أقدم. بعدين بيعمل المهمة تحت إشراف. قايمة المراجعة فيها كل مهارة. لما المتدرب يعمل مهارة صح المدرب بيوقّع عليها. OJT عملي وسريع لكن محتاج مدرب صبور ووقت كفاية.',
    vocab: ['patient', 'workplace', 'perform'],
    q: [mc('What is the first thing a trainee does?', ['Shadows a colleague', 'Leads a team', 'Signs the checklist'], 0, 'shadows.', 'reading'), fi('The trainer signs ______ each skill.', ['off'], 'signs off.', 'reading'), mc('What does OJT need?', ['A patient trainer and time', 'A big budget only', 'A new building'], 0, 'patient trainer.', 'reading')],
  },
  write: [['Write 6 steps for a task (check-in, set a table, clean a room).', 'First, Then, Next, Finally.', 'First, greet the guest. Then ask for the passport. Next, find the reservation. After that, give the key card. Do not say the room number aloud. Finally, wish the guest a nice stay.', ['first', 'then', 'finally']], ['Write 3 Do and Don\'t rules for new staff.', 'imperatives.', 'Always smile. Never leave the desk empty. Do not share passwords.', ['always', 'never', 'do not']]],
  quiz: [
    mc('Choose the instruction:', ['Open the system.', 'You opening the system.', 'To open the system.'], 0, 'imperative.', 'grammar'), mc('___ share your password.', ['Do not', 'Not', 'Does not'], 0, 'Do not.', 'grammar'), mc('___, greet the guest.', ['First', 'Last', 'Before'], 0, 'First.', 'grammar'),
    fi('Never ______ the room number aloud.', ['say', 'share'], 'base verb.', 'grammar'), mc('Last step:', ['Finally', 'First', 'Meanwhile'], 0, 'Finally.', 'grammar'), or('First, greet the guest and smile.', 'ترتيب الجملة.', 'grammar'), ma([['procedure', 'إجراء'], ['shadow', 'يتابع زميل'], ['mistake', 'غلطة'], ['competent', 'كفء']], 'مفردات.', 'vocabulary'),
  ],
});
