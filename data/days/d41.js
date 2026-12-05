import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 41, level: 'B1', cat: 'Learning & Development',
  objectives: ['أشرح تقييم التدريب (Training Evaluation)', 'أفرّق بين مستويات Kirkpatrick الأربعة', 'أستخدم First Conditional', 'أتكلم عن النتايج والتأثير'],
  related: ['Evaluation', 'Kirkpatrick', 'First conditional'],
  grammar: {
    titleAr: 'First Conditional: if + present, will + verb',
    explAr: 'للحاجات الممكنة في المستقبل: If + Present Simple, will + base verb. If the training is good, guests will be happier. ممكن نعكس الترتيب من غير فاصلة: Guests will be happier if the training is good. unless = if ... not.',
    explEn: 'Use the first conditional for real future possibilities.',
    rules: ['If staff practice, they will improve.', 'We will measure results if we have time.', 'Unless we practice, we will forget. (= If we do not practice)', 'لا نستخدم will بعد if', 'ممكن نستخدم can / may بدل will'],
    structure: 'If + present simple, will + base verb',
    positive: ['If the quiz is easy, we will make it harder.', 'If scores improve, the manager will be happy.', 'We will repeat the course if results are low.'],
    negative: ['If staff do not practice, they will not improve.', 'We will not renew it unless it works.', 'If the survey is late, we will not finish.'],
    questions: ['What will you do if scores are low?', 'Will the plan change if the budget drops?', 'If guests complain, who will you call?'],
    mistakes: [
      { wrong: 'If it will rain, we stay.', right: 'If it rains, we will stay.', noteAr: 'present بعد if.' },
      { wrong: 'If staff practice, they improve will.', right: 'If staff practice, they will improve.', noteAr: 'ترتيب will.' },
      { wrong: 'Unless you do not study, you will fail.', right: 'Unless you study, you will fail.', noteAr: 'unless فيها معنى النفي.' },
    ],
    hotel: ['If you need anything, please call reception.', 'If the room is not ready, we will offer you a drink.', 'If trainees pass the test, they will get a certificate.'],
  },
  vocab: [
    ['evaluation', 'تقييم', 'i-val-yoo-AY-shun', 'Evaluation shows if training worked.'], ['reaction', 'رد الفعل (المستوى 1)', 'ree-AK-shun', 'Level 1 measures reaction.'], ['learning', 'التعلّم (المستوى 2)', 'LUR-ning', 'A quiz measures learning.'], ['behavior', 'السلوك (المستوى 3)', 'bi-HAYV-yer', 'Behavior changes at work.'], ['results', 'النتائج (المستوى 4)', 'ri-ZULTS', 'Results include higher scores.'], ['pre-test', 'اختبار قبلي', 'PREE-test', 'Give a pre-test first.'],
    ['post-test', 'اختبار بعدي', 'POHST-test', 'Compare it with the post-test.'], ['feedback form', 'استمارة رأي', 'FEED-bak form', 'Trainees complete a feedback form.'], ['impact', 'تأثير', 'IM-pakt', 'Training has a positive impact.'], ['improvement', 'تحسّن', 'im-PROOV-ment', 'We saw an improvement.'], ['measure', 'يقيس', 'MEZH-er', 'We measure scores.'], ['follow-up', 'متابعة', 'FOL-oh-up', 'A follow-up takes place after a month.'],
  ],
  listen: {
    script: ['Manager: If the training works, what will we see?', 'Mina: If the staff learn, the post-test scores will be higher than the pre-test.', 'Manager: And if behavior changes?', 'Mina: Then guests will give better feedback. We will check this after one month.', 'Manager: What if scores do not improve?', 'Mina: Unless they improve, we will change the course.'],
    q: [mc('What will be higher if staff learn?', ['Post-test scores', 'Prices', 'Rent'], 0, 'post-test.', 'listening'), mc('When will they check behavior?', ['After one month', 'Tomorrow', 'After a year'], 0, 'one month.', 'listening'), mc('What if scores do not improve?', ['They will change the course', 'Nothing', 'They will close'], 0, 'change the course.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: If you finish the course, you will get a certificate.', 'Staff: And if I fail the test?', 'Mina: You will repeat it next week.', 'Staff: I will study more then.'],
    roleplay: 'اشرح لمدير كيف هتقيّم تدريب (4 مستويات) بجمل If ... will.',
    qa: [['What will you do if scores are low?', 'If scores are low, I will repeat the training.'], ['How do you measure learning?', 'We give a pre-test and a post-test.'], ['What happens if staff practice?', 'If they practice, they will improve.']],
    challenge: 'قول 8 جمل first conditional عن التدريب والنتايج.',
    pron: ['evaluation', 'behavior', 'impact', 'improvement', 'measure'],
    situations: ['عرض نتيجة تقييم', 'اقتراح تحسين دورة', 'شرح مستويات Kirkpatrick'],
  },
  read: {
    title: 'Evaluating Training',
    text: 'Training costs time and money, so a company must know if it works. A well-known model has four levels. Level 1 asks how trainees reacted. Level 2 measures what they learned, usually with a pre-test and a post-test. Level 3 checks if behavior changed at work. Level 4 looks at business results, such as better guest scores. If a company only measures level 1, it will not know the real impact.',
    ar: 'التدريب بيكلّف وقت وفلوس فالشركة لازم تعرف إنه نفع. في نموذج معروف بأربع مستويات. المستوى 1 بيسأل المتدربين رأيهم. المستوى 2 بيقيس اللي اتعلموه عادةً باختبار قبلي وبعدي. المستوى 3 بيشوف لو السلوك اتغيّر في الشغل. المستوى 4 بيبص على نتايج الشغل زي تقييم ضيوف أحسن. لو الشركة قاست المستوى الأول بس مش هتعرف التأثير الحقيقي.',
    vocab: ['model', 'react', 'real'],
    q: [mc('What does level 2 measure?', ['What trainees learned', 'Their opinion', 'Company profit only'], 0, 'learning.', 'reading'), fi('Level 4 looks at business ______.', ['results'], 'results.', 'reading'), mc('If a company only measures level 1...', ['It will not know the real impact', 'It will know everything', 'It will save money'], 0, 'real impact.', 'reading')],
  },
  write: [['Write 5 first-conditional sentences about training results.', 'If + present, will.', 'If staff practice, they will improve. If scores are low, we will repeat the course. If guests are happier, revenue will grow. We will not renew the course unless it works.', ['if', 'will']], ['Write a short evaluation summary (4 sentences).', 'pre-test / post-test.', 'The average pre-test score was 55%. The post-test score was 78%. This is an improvement of 23 points. We will check behavior after one month.', ['pre-test', 'post-test']]],
  quiz: [
    mc('If it ___, we will stay inside.', ['rains', 'will rain', 'rained'], 0, 'present after if.', 'grammar'), mc('If staff practice, they ___ improve.', ['will', 'would', 'are'], 0, 'will.', 'grammar'), mc('Unless you study = ?', ['If you do not study', 'If you study', 'When you study'], 0, 'unless = if not.', 'grammar'),
    fi('If scores are low, we ______ repeat the course.', ['will'], 'will.', 'grammar'), mc('Correct:', ['If he comes, I will call you.', 'If he will come, I call you.', 'If he come, I will call.'], 0, 'present + will.', 'grammar'), or('If you practice, you will improve.', 'ترتيب الجملة.', 'grammar'), ma([['evaluation', 'تقييم'], ['pre-test', 'اختبار قبلي'], ['impact', 'تأثير'], ['follow-up', 'متابعة']], 'مفردات.', 'vocabulary'),
  ],
});
