import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 53, level: 'B1', cat: 'Business Communication',
  objectives: ['أقدّم توصية (recommendation) بشكل منظم', 'أشرح مشكلة وأسبابها وحلها', 'أستخدم Cause and effect (because, so, therefore)', 'أكتب ملخص مشكلة وحل'],
  related: ['Recommendations', 'Problems', 'Cause and effect'],
  grammar: {
    titleAr: 'Cause and Effect: because / so / therefore / due to',
    explAr: 'because + جملة (السبب): The room was late because the guest left late. so + جملة (النتيجة): The guest left late, so the room was late. therefore / as a result للرسمي (بعد فاصلة منقوطة أو في جملة جديدة). because of / due to + اسم: due to the delay.',
    explEn: 'because introduces a reason, so introduces a result. Use because of / due to before a noun.',
    rules: ['We lost guests because service was slow.', 'Service was slow, so guests complained.', 'Therefore, we recommend more staff.', 'because of + noun: because of the delay', 'As a result, ... (جملة جديدة)'],
    structure: 'Result + because + reason | Reason, so + result',
    positive: ['Complaints increased because the queue was long.', 'The queue was long, so we added a desk.', 'Due to the delay, we offered a free drink.'],
    negative: ['We did not open the pool because of the weather.', 'He was not late, so he did not receive a warning.', 'The problem did not continue because we fixed it.'],
    questions: ['Why did it happen?', 'What was the cause?', 'What do you recommend?'],
    mistakes: [
      { wrong: 'Because the delay, we apologized.', right: 'Because of the delay, we apologized.', noteAr: 'because of + اسم.' },
      { wrong: 'It was late, because so we called.', right: 'It was late, so we called.', noteAr: 'because أو so مش الاتنين.' },
      { wrong: 'We recommend to hire.', right: 'We recommend hiring.', noteAr: 'recommend + -ing.' },
    ],
    hotel: ['Guests waited because only one desk was open.', 'Due to the delay, we offered a free drink.', 'Therefore, we recommend opening a second desk.'],
  },
  vocab: [
    ['problem', 'مشكلة', 'PROB-lum', 'Describe the problem first.'], ['cause', 'سبب', 'kawz', 'The cause is a lack of staff.'], ['effect', 'نتيجة / تأثير', 'i-FEKT', 'The effect is longer queues.'], ['solution', 'حل', 'suh-LOO-shun', 'We need a solution.'], ['recommend', 'يوصي', 'rek-uh-MEND', 'I recommend a second desk.'], ['recommendation', 'توصية', 'rek-uh-men-DAY-shun', 'The recommendation is clear.'],
    ['therefore', 'لذلك', 'THAIR-for', 'Therefore, we must act.'], ['as a result', 'نتيجة لذلك', 'az uh ri-ZULT', 'As a result, complaints fell.'], ['due to', 'بسبب', 'doo too', 'Due to the delay, we apologized.'], ['solve', 'يحل', 'solv', 'We solved the problem.'], ['option', 'خيار', 'OP-shun', 'Option A is cheaper.'], ['benefit', 'فائدة', 'BEN-uh-fit', 'The benefit is speed.'],
  ],
  listen: {
    script: ['Mina: The problem is long queues at check-in. The cause is that only one desk is open at 2 p.m.', 'Manager: What is the effect?', 'Mina: Guests wait fifteen minutes, so complaints increased by twenty percent.', 'Manager: What do you recommend?', 'Mina: I recommend opening a second desk between 2 and 4 p.m. As a result, waiting time should fall.'],
    q: [mc('What is the problem?', ['Long queues at check-in', 'Dirty rooms', 'Cold food'], 0, 'long queues.', 'listening'), mc('How long do guests wait?', ['Fifteen minutes', 'Five minutes', 'One hour'], 0, 'fifteen minutes.', 'listening'), mc('What does Mina recommend?', ['A second desk', 'Closing the hotel', 'A new menu'], 0, 'second desk.', 'listening')],
  },
  speak: {
    dialogue: ['Manager: Why did the complaints increase?', 'Mina: Because the queue was long.', 'Manager: What is your recommendation?', 'Mina: I recommend opening a second desk. Therefore, guests will wait less.'],
    roleplay: 'قدّم مشكلة من شغلك: الوصف، السبب، النتيجة، توصيتين (Problem - Cause - Effect - Recommendation).',
    qa: [['What is the cause?', 'The cause is a lack of staff.'], ['What do you recommend?', 'I recommend hiring two more people.'], ['What will be the result?', 'As a result, waiting time will fall.']],
    challenge: 'اتكلم دقيقة بنموذج P-C-E-R عن مشكلة.',
    pron: ['solution', 'recommendation', 'therefore', 'cause', 'benefit'],
    situations: ['عرض مشكلة لمدير', 'تقديم خيارين وتوصية', 'شرح سبب تأخير'],
  },
  read: {
    title: 'A Problem and a Recommendation',
    text: 'Problem: Guests waited too long at breakfast. Cause: The kitchen opened at 7, but the restaurant opened at 7:30, so guests queued. Effect: Complaints rose and some guests left without eating. Options: Option A is to open the restaurant earlier. Option B is to add a self-service coffee station. Recommendation: We recommend Option A because it solves the cause. As a result, the queue should disappear and satisfaction should improve.',
    ar: 'المشكلة: الضيوف استنّوا كتير في الفطار. السبب: المطبخ بيفتح 7 لكن المطعم بيفتح 7:30 فالضيوف بيقفوا في طابور. النتيجة: الشكاوى زادت وبعض الضيوف مشيوا من غير ما ياكلوا. الخيارات: أ فتح المطعم بدري. ب إضافة ركن قهوة سيلف سيرفس. التوصية: بنوصي بالخيار أ لأنه بيحل السبب. نتيجة لكده الطابور هيختفي والرضا هيتحسن.',
    vocab: ['queued', 'self-service', 'satisfaction'],
    q: [mc('What was the cause?', ['The restaurant opened at 7:30', 'The food was cold', 'A broken oven'], 0, 'opened at 7:30.', 'reading'), fi('We recommend Option ______.', ['A'], 'Option A.', 'reading'), mc('Why Option A?', ['It solves the cause', 'It is free', 'It is faster to read'], 0, 'solves the cause.', 'reading')],
  },
  write: [['Write a problem report (Problem, Cause, Effect, Recommendation).', '4 أسطر.', 'Problem: guests wait for taxis. Cause: only one taxi company is available. Effect: guests are late for flights. Recommendation: we recommend contracting a second company.', ['problem', 'cause', 'recommend']], ['Write 5 sentences with because / so / due to.', 'سبب ونتيجة.', 'Guests complained because the queue was long. The queue was long, so we added a desk. Due to the delay, we offered a drink. We did not open the pool because of the weather.', ['because', 'so', 'due to']]],
  quiz: [
    mc('Guests complained ___ the queue was long.', ['because', 'so', 'therefore'], 0, 'because + reason.', 'grammar'), mc('The queue was long, ___ we added a desk.', ['so', 'because', 'due'], 0, 'so + result.', 'grammar'), mc('___ the delay, we apologized.', ['Because of', 'Because', 'So'], 0, 'because of + noun.', 'grammar'),
    fi('We recommend ______ a second desk. (open)', ['opening'], 'recommend + -ing.', 'grammar'), mc('Formal result:', ['Therefore, we must act.', 'So that we act.', 'Because act.'], 0, 'therefore.', 'grammar'), or('We recommend opening a second desk.', 'ترتيب الجملة.', 'grammar'), ma([['cause', 'سبب'], ['effect', 'نتيجة'], ['solution', 'حل'], ['option', 'خيار']], 'مفردات.', 'vocabulary'),
  ],
});
