import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 66, level: 'B2', cat: 'Business English',
  objectives: ['أحل مشكلة بخطوات منظمة', 'أستخدم Third Conditional للتحليل بعد الحدث', 'أوصف سبب جذري (root cause)', 'أقترح إجراءات تصحيحية ووقائية'],
  related: ['Problem solving', 'Root cause', 'Third conditional'],
  grammar: {
    titleAr: 'Third Conditional: if + past perfect, would have + past participle',
    explAr: 'لحاجة ما حصلتش في الماضي ونتخيل نتيجتها: If we had checked the system, we would have avoided the error. بنستخدمه في تحليل الأخطاء (lessons learned). could have / might have بدل would have.',
    explEn: 'Use the third conditional to imagine a different past, often to learn from a mistake.',
    rules: ['If we had trained staff, we would have avoided the error.', 'If she had called, I would have helped.', 'We could have saved time if we had planned.', 'If + had + pp, would have + pp', 'مقارنة: second = دلوقتي، third = الماضي'],
    structure: 'If + had + past participle, would have + past participle',
    positive: ['If we had checked the list, we would have found the mistake.', 'If the guest had told us, we would have fixed it.', 'We would have finished if we had started earlier.'],
    negative: ['If we had not delayed, we would not have lost the guest.', 'He would not have complained if the room had been ready.', 'It would not have happened if we had followed the procedure.'],
    questions: ['What would you have done differently?', 'If you had known, would you have acted?', 'Could we have prevented it?'],
    mistakes: [
      { wrong: 'If we would have checked, we would have found it.', right: 'If we had checked, we would have found it.', noteAr: 'had بعد if.' },
      { wrong: 'If I had known, I would told you.', right: 'If I had known, I would have told you.', noteAr: 'would have.' },
      { wrong: 'If we checked, we would have found.', right: 'If we had checked, we would have found.', noteAr: 'past perfect.' },
    ],
    hotel: ['If we had trained the new staff, we would have avoided the mistake.', 'If the room had been cleaned, the guest would not have complained.', 'We could have prevented this if we had checked the booking.'],
  },
  vocab: [
    ['root cause', 'السبب الجذري', 'root kawz', 'Find the root cause.'], ['corrective action', 'إجراء تصحيحي', 'kuh-REK-tiv AK-shun', 'A corrective action fixes the error.'], ['preventive action', 'إجراء وقائي', 'pri-VEN-tiv AK-shun', 'A preventive action stops it from happening again.'], ['analyze', 'يحلل', 'AN-uh-lyz', 'Analyze the data.'], ['symptom', 'عَرَض', 'SIMP-tum', 'Queues are a symptom.'], ['workaround', 'حل مؤقت', 'WURK-uh-round', 'We used a workaround.'],
    ['escalate', 'يصعّد للمستوى الأعلى', 'ES-kuh-layt', 'Escalate serious issues.'], ['mistake', 'غلطة', 'mi-STAYK', 'Learn from the mistake.'], ['lesson learned', 'درس مستفاد', 'LES-un lurnd', 'Write the lessons learned.'], ['prevent', 'يمنع', 'pri-VENT', 'We want to prevent errors.'], ['evaluate', 'يقيّم', 'i-VAL-yoo-ayt', 'Evaluate the options.'], ['implement', 'ينفّذ', 'IM-pluh-ment', 'Implement the solution.'],
  ],
  listen: {
    script: ['Manager: A guest was charged twice yesterday. What happened?', 'Mina: The cashier entered the payment twice. If the system had shown a warning, she would have noticed.', 'Manager: What is the root cause?', 'Mina: She had not been trained on the new system. If we had trained her, we would have avoided it.', 'Manager: What are the actions?', 'Mina: Corrective: refund the guest now. Preventive: train all cashiers this week.'],
    q: [mc('What happened?', ['A guest was charged twice', 'A guest lost a key', 'A room was cold'], 0, 'charged twice.', 'listening'), mc('What is the root cause?', ['The cashier was not trained', 'The guest was late', 'A power cut'], 0, 'not trained.', 'listening'), mc('What is the preventive action?', ['Train all cashiers', 'Refund the guest', 'Close the desk'], 0, 'train all.', 'listening')],
  },
  speak: {
    dialogue: ['Manager: Could we have prevented this?', 'Mina: Yes. If we had checked the booking, we would have seen the error.', 'Manager: What will you change?', 'Mina: We will add a second check.'],
    roleplay: 'حلل مشكلة حصلت بخطوات: الوصف، الأثر، السبب الجذري، If ... would have، الإجراء التصحيحي والوقائي.',
    qa: [['What would you have done differently?', 'I would have checked the list first.'], ['What is the root cause?', 'The root cause is a missing check.'], ['What is a preventive action?', 'It is an action that stops the problem from happening again.']],
    challenge: 'اشرح مشكلة سابقة بـ 6 جمل third conditional.',
    pron: ['analyze', 'corrective', 'preventive', 'escalate', 'implement'],
    situations: ['تحليل خطأ بعد الحدث', 'عرض السبب الجذري', 'تقديم حل'],
  },
  read: {
    title: 'Solving Problems Step by Step',
    text: 'Good problem solving has five steps: describe the problem, find the root cause, list options, choose and implement a solution, and check the result. A common mistake is to treat the symptom instead of the cause. For example, if guests complain about slow check-in, adding staff only hides the issue; the cause may be a slow system. Teams also write lessons learned: if we had known earlier, we would have acted sooner. Corrective actions fix the problem now, and preventive actions stop it from returning.',
    ar: 'حل المشاكل الكويس فيه 5 خطوات: وصف المشكلة وإيجاد السبب الجذري وسرد الخيارات واختيار الحل وتنفيذه ومراجعة النتيجة. غلطة شائعة إنك تعالج العَرَض مش السبب. مثلاً لو الضيوف بيشتكوا من بطء check-in فإضافة موظفين بتخبّي المشكلة بس، ممكن السبب نظام بطيء. الفرق بتكتب كمان الدروس المستفادة: لو كنا عرفنا بدري كنا اتصرفنا أسرع. الإجراءات التصحيحية بتحل المشكلة دلوقتي والوقائية بتمنع رجوعها.',
    vocab: ['common', 'hide', 'return'],
    q: [mc('How many steps are there?', ['Five', 'Two', 'Ten'], 0, 'five.', 'reading'), fi('Do not treat the symptom instead of the ______.', ['cause'], 'cause.', 'reading'), mc('What do preventive actions do?', ['Stop it from returning', 'Fix it now', 'Hide it'], 0, 'stop return.', 'reading')],
  },
  write: [['Write a short incident analysis (5 sentences).', 'third conditional.', 'A guest was charged twice. The cashier was not trained on the new system. If we had trained her, we would have avoided it. We refunded the guest. We will train all cashiers this week.', ['if', 'would have']], ['Write 4 sentences about lessons learned.', 'third conditional.', 'If we had checked earlier, we would have saved time. If staff had known the procedure, they would not have made the mistake. We could have prevented it with a checklist.', ['had', 'would have']]],
  quiz: [
    mc('If we ___ checked, we would have found it.', ['had', 'have', 'would'], 0, 'had checked.', 'grammar'), mc('If I had known, I ___ have told you.', ['would', 'will', 'did'], 0, 'would have.', 'grammar'), mc('We ___ have prevented it.', ['could', 'can', 'should to'], 0, 'could have.', 'grammar'),
    fi('If she had called, I would ______ helped. (have)', ['have'], 'would have.', 'grammar'), mc('Correct:', ['If we had trained her, we would have avoided it.', 'If we would train her, we avoided it.', 'If we trained her, we would avoided it.'], 0, 'third conditional.', 'grammar'), or('If we had checked, we would have found it.', 'ترتيب الجملة.', 'grammar'), ma([['root cause', 'سبب جذري'], ['corrective', 'تصحيحي'], ['escalate', 'يصعّد'], ['implement', 'ينفّذ']], 'مفردات.', 'vocabulary'),
  ],
});
