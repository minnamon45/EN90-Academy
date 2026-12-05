import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 84, level: 'B2', cat: 'Problem Solving',
  objectives: ['أحل سيناريوهات شغل متنوعة بالإنجليزي', 'أراجع الـ conditionals كلها', 'أختار الأسلوب والنبرة الصح', 'أتكلم وأكتب حلول واضحة'],
  related: ['Scenarios', 'Conditionals review', 'Tone'],
  grammar: {
    titleAr: 'مراجعة Conditionals (Zero / First / Second / Third)',
    explAr: 'Zero: حقائق دايمًا (If you heat ice, it melts). First: ممكن في المستقبل (If it rains, we will move inside). Second: غير محتمل/افتراضي (If I were you, I would ask). Third: ماضي ما حصلش (If we had checked, we would have found it). Mixed: If I had studied, I would be fluent now.',
    explEn: 'Review all four conditionals and choose by meaning.',
    rules: ['Zero: If a guest complains, we listen.', 'First: If you call, I will help.', 'Second: If I had more time, I would help.', 'Third: If we had asked, we would have known.', 'Mixed: If we had trained, we would be faster now.'],
    structure: 'If + present, present | If + present, will | If + past, would | If + had pp, would have pp',
    positive: ['If guests complain, we apologize.', 'If the room is not ready, we will offer a drink.', 'If I were the manager, I would add a desk.'],
    negative: ['If we had not checked, we would not have found the error.', 'If you do not confirm, we will release the room.', 'If I did not like it, I would not recommend it.'],
    questions: ['What do you do if a guest is angry?', 'What will you do if the system fails?', 'What would you have done differently?'],
    mistakes: [
      { wrong: 'If it will rain, we move.', right: 'If it rains, we will move.', noteAr: 'present بعد if.' },
      { wrong: 'If I would have time, I would help.', right: 'If I had time, I would help.', noteAr: 'past بعد if.' },
      { wrong: 'If we have checked, we would have found.', right: 'If we had checked, we would have found.', noteAr: 'past perfect.' },
    ],
    hotel: ['If a guest is upset, we listen first.', 'If the system fails, we will use the backup.', 'If we had trained earlier, we would have avoided the mistake.'],
  },
  vocab: [
    ['scenario', 'سيناريو', 'si-NAIR-ee-oh', 'Read the scenario carefully.'], ['priority', 'أولوية', 'pry-OR-i-tee', 'Safety is the priority.'], ['escalate', 'يصعّد', 'ES-kuh-layt', 'Escalate serious complaints.'], ['resolve', 'يحل', 'ri-ZOLV', 'We resolved the issue.'], ['apologize', 'يعتذر', 'uh-POL-uh-jyz', 'Apologize sincerely.'], ['compensate', 'يعوّض', 'KOM-pen-sayt', 'We compensate guests.'],
    ['tone', 'النبرة', 'tohn', 'Choose a calm tone.'], ['option', 'خيار', 'OP-shun', 'List the options.'], ['consequence', 'نتيجة', 'KON-si-kwuns', 'Think about consequences.'], ['follow up', 'يتابع', 'FOL-oh up', 'Follow up the next day.'], ['prevent', 'يمنع', 'pri-VENT', 'Prevent it happening again.'], ['review', 'يراجع', 'ri-VYOO', 'Review the case.'],
  ],
  listen: {
    script: ['Manager: Scenario one. A guest says the room is dirty and he is very angry. What do you do?', 'Mina: If a guest is angry, I listen first and apologize. If the room is dirty, I will offer another room immediately.', 'Manager: And if no room is free?', 'Mina: If no room were free, I would clean it at once and offer a free drink. If this had happened to me, I would have wanted an apology and a quick solution.', 'Manager: Good. How do you prevent it?', 'Mina: We will add a second inspection. And I will follow up with the guest tomorrow.'],
    q: [mc('What does Mina do first?', ['Listens and apologizes', 'Argues', 'Leaves'], 0, 'listen.', 'listening'), mc('What if no room is free?', ['Clean it and offer a drink', 'Close the hotel', 'Ignore'], 0, 'clean and drink.', 'listening'), mc('How will they prevent it?', ['A second inspection', 'Nothing', 'A new logo'], 0, 'second inspection.', 'listening')],
  },
  speak: {
    dialogue: ['A: What will you do if a guest misses his flight because of a delay?', 'B: I will apologize and arrange a new ticket.', 'A: What would you do if the guest were rude?', 'B: I would stay calm and escalate if needed.'],
    roleplay: 'حل 3 سيناريوهات (ضيف غاضب، نظام واقع، موظف متأخر) بجمل conditionals مختلفة ونبرة مناسبة.',
    qa: [['What do you do if a guest complains?', 'I listen, apologize and fix it.'], ['What will you do if the system fails?', 'I will use the backup and inform IT.'], ['What would you have done differently?', 'I would have checked the booking first.']],
    challenge: 'حل سيناريو واحد في دقيقة: وصف، خيارات، قرار، متابعة.',
    pron: ['scenario', 'resolve', 'compensate', 'consequence', 'escalate'],
    situations: ['شكوى ضيف', 'عطل نظام', 'مشكلة فريق'],
  },
  read: {
    title: 'Solving Real Scenarios',
    text: 'In real work, problems do not come with instructions. A reliable method helps: first, listen and understand the situation. Second, list the options and think about the consequences. Third, choose the best option and act. Finally, follow up and prevent the problem from returning. If a guest is angry, listen first. If the issue is serious, escalate. If you had known earlier, you would have acted sooner, so learn from every case. A calm tone and clear words make any solution stronger.',
    ar: 'في الشغل الحقيقي المشاكل مبتجيش معاها تعليمات. أسلوب موثوق بيساعد: أولاً اسمع وافهم الموقف. ثانيًا اعمل قايمة بالخيارات وفكر في النتايج. ثالثًا اختار أحسن خيار وتصرف. أخيرًا تابع وامنع رجوع المشكلة. لو الضيف غاضب اسمع الأول. لو المشكلة خطيرة صعّد. لو كنت عرفت بدري كنت اتصرفت أسرع فاتعلم من كل حالة. نبرة هادية وكلام واضح بيقوّوا أي حل.',
    vocab: ['reliable', 'method', 'learn from'],
    q: [mc('What is the first step?', ['Listen and understand', 'Act immediately', 'Ignore'], 0, 'listen.', 'reading'), fi('If the issue is serious, ______.', ['escalate'], 'escalate.', 'reading'), mc('What strengthens any solution?', ['A calm tone and clear words', 'Shouting', 'Silence'], 0, 'calm tone.', 'reading')],
  },
  write: [['Solve a scenario in writing (guest charged twice) in 5 sentences.', 'conditionals.', 'If a guest is charged twice, we apologize and refund immediately. If the refund takes time, we will explain clearly. If I were the manager, I would add a second payment check. If we had trained the cashier, we would have avoided the mistake. We will follow up with the guest tomorrow.', ['if', 'would']], ['Write one example for each conditional (zero, first, second, third).', '4 جمل.', 'If a guest complains, we listen. If you call, I will help. If I had more time, I would help. If we had checked, we would have found it.', ['if']]],
  quiz: [
    mc('If a guest complains, we ___.', ['listen', 'would listen', 'will have listened'], 0, 'zero.', 'grammar'), mc('If it rains, we ___ move inside.', ['will', 'would', 'had'], 0, 'first.', 'grammar'), mc('If I ___ the manager, I would add a desk.', ['were', 'am', 'will be'], 0, 'second.', 'grammar'),
    fi('If we had checked, we would ______ found it. (have)', ['have'], 'third.', 'grammar'), mc('Third conditional is for:', ['An unreal past', 'A habit', 'A fact'], 0, 'unreal past.', 'grammar'), or('If the system fails, we will use the backup.', 'ترتيب الجملة.', 'grammar'), ma([['scenario', 'سيناريو'], ['resolve', 'يحل'], ['compensate', 'يعوّض'], ['consequence', 'نتيجة']], 'مفردات.', 'vocabulary'),
  ],
});
