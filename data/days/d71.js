import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 71, level: 'B2', cat: 'Presentations',
  objectives: ['أعرف مفردات الـ PowerPoint', 'أبني شرايح واضحة', 'أستخدم Parallel structure في القوائم', 'أتكلم عن الشريحة (On this slide, As you can see)'],
  related: ['PowerPoint', 'Slides', 'Parallel structure'],
  grammar: {
    titleAr: 'Parallel Structure في الشرايح',
    explAr: 'عناصر القايمة لازم تبقى بنفس الشكل: كلها -ing أو كلها فعل أو كلها اسم. صح: Improving service, reducing cost, training staff. غلط: Improving service, to reduce cost, staff training. الشرايح تحتاج جمل قصيرة وكلمات مفتاحية.',
    explEn: 'Items in a list should have the same grammatical form.',
    rules: ['Improve service, reduce cost, train staff.', 'Improving service, reducing cost, training staff.', 'Keep 3-5 bullet points per slide', 'One idea per slide', 'Use key words, not full sentences'],
    structure: 'Verb + object, verb + object, verb + object',
    positive: ['Increase occupancy.', 'Reduce waiting time.', 'Train all staff.'],
    negative: ['Do not use more than five bullets.', 'Avoid long sentences.', 'Do not read the slide word by word.'],
    questions: ['What is the key message of this slide?', 'Can everyone see the chart?', 'Shall we move to the next slide?'],
    mistakes: [
      { wrong: 'Improving service, to reduce cost, trainings', right: 'Improving service, reducing cost, training staff', noteAr: 'نفس الشكل.' },
      { wrong: 'Long full sentences on a slide', right: 'Short key words', noteAr: 'الشريحة مش سكريبت.' },
      { wrong: 'Read all the text aloud', right: 'Explain the key message', noteAr: 'اشرح مش تقرأ.' },
    ],
    hotel: ['Slide 1: Welcome. Slide 2: Our results. Slide 3: Next steps.', 'Improve check-in, reduce waiting, train staff.'],
  },
  vocab: [
    ['slide', 'شريحة', 'slyd', 'The next slide shows revenue.'], ['bullet point', 'نقطة', 'BUL-it poynt', 'Use five bullet points.'], ['title', 'عنوان', 'TY-tul', 'The title is clear.'], ['template', 'قالب', 'TEM-plut', 'Use the company template.'], ['animation', 'حركة', 'an-i-MAY-shun', 'Avoid too much animation.'], ['chart', 'رسم بياني', 'chart', 'The chart shows growth.'],
    ['font', 'خط', 'font', 'Use a clear font.'], ['layout', 'التنسيق', 'LAY-owt', 'A clean layout.'], ['handout', 'نسخة مطبوعة', 'HAND-owt', 'Give a handout.'], ['key message', 'الرسالة الأساسية', 'kee MES-ij', 'One key message per slide.'], ['visual', 'عنصر بصري', 'VIZH-oo-ul', 'Add a visual.'], ['present', 'يقدّم', 'pri-ZENT', 'I will present on Monday.'],
  ],
  listen: {
    script: ['Mina: Here is my plan for the presentation. Slide one is the title. Slide two shows the results in a chart.', 'Manager: How many bullet points?', 'Mina: Three. Improve check-in, reduce waiting and train staff.', 'Manager: Good, they have the same form. And the font?', 'Mina: Clear and large, so people can read it from the back. I will also give a handout.'],
    q: [mc('How many bullet points?', ['Three', 'Ten', 'One'], 0, 'three.', 'listening'), mc('What will Mina give?', ['A handout', 'A gift', 'Nothing'], 0, 'handout.', 'listening'), mc('What shows the results?', ['A chart', 'A video', 'A song'], 0, 'chart.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Good morning. Today I will present our results.', 'Mina: On this slide, you can see revenue by month.', 'Mina: As you can see, it rose in July.', 'Mina: Shall we move to the next slide?'],
    roleplay: 'قدّم 3 شرايح (عنوان، نتيجة، خطوات) واستخدم عبارات الشريحة (On this slide / As you can see / Let us move on).',
    qa: [['How many bullets per slide?', 'Three to five.'], ['What is parallel structure?', 'It means list items have the same form.'], ['Why use a handout?', 'It gives details without crowding the slide.']],
    challenge: 'صمّم 5 شرايح لتقرير شهري واقرأ عنوان كل واحدة.',
    pron: ['template', 'animation', 'layout', 'handout', 'visual'],
    situations: ['تجهيز شرايح', 'شرح شريحة', 'نقل لشريحة تانية'],
  },
  read: {
    title: 'Designing Clear Slides',
    text: 'A slide supports the speaker; it does not replace the speaker. Use one idea per slide and keep the title clear. Limit each slide to three to five bullet points with parallel structure. Choose a large, simple font and enough contrast. A chart or picture often explains more than a paragraph. Avoid heavy animation. Put details in a handout. Finally, practice your timing, because a good slide can still fail if the talk is too long.',
    ar: 'الشريحة بتدعم المتحدث ومش بتحل محله. استخدم فكرة واحدة لكل شريحة وخلّي العنوان واضح. حدّد كل شريحة بـ 3 لـ 5 نقاط بتركيب متوازي. اختار خط كبير وبسيط وتباين كفاية. رسم بياني أو صورة ساعات بيشرح أكتر من فقرة. تجنّب الحركات الكتير. حط التفاصيل في handout. وأخيرًا اتدرب على التوقيت لأن الشريحة الحلوة ممكن تفشل لو الكلام طويل.',
    vocab: ['support', 'contrast', 'timing'],
    q: [mc('How many ideas per slide?', ['One', 'Ten', 'Zero'], 0, 'one.', 'reading'), fi('Put details in a ______.', ['handout'], 'handout.', 'reading'), mc('What should you practice?', ['Timing', 'Silence', 'Animation only'], 0, 'timing.', 'reading')],
  },
  write: [['Write 3 slide titles and 3 parallel bullets for each (short).', 'parallel structure.', 'Slide 1: Our goals: Improve service, Reduce waiting, Train staff. Slide 2: Results: Increased occupancy, Raised scores, Cut costs. Slide 3: Next steps: Hire two staff, Open a desk, Review monthly.', ['improve', 'reduce']], ['Write a short script for one slide.', '3 جمل.', 'On this slide, you can see revenue by month. As you can see, it rose sharply in July. Let us move to the next slide.', ['as you can see']]],
  quiz: [
    mc('Parallel list:', ['Improve service, reduce cost, train staff', 'Improving service, to reduce cost, staff', 'Improve, reducing, trains'], 0, 'same form.', 'grammar'), mc('Bullets per slide:', ['3-5', '20', '0'], 0, '3-5.', 'grammar'), mc('Presenting phrase:', ['As you can see ...', 'Look.', 'Whatever.'], 0, 'signposting.', 'grammar'),
    fi('One ______ per slide.', ['idea', 'message'], 'one idea.', 'grammar'), mc('Better on a slide:', ['Key words', 'A long paragraph', 'Full script'], 0, 'key words.', 'grammar'), or('On this slide, you can see revenue by month.', 'ترتيب الجملة.', 'grammar'), ma([['slide', 'شريحة'], ['handout', 'نسخة مطبوعة'], ['template', 'قالب'], ['layout', 'تنسيق']], 'مفردات.', 'vocabulary'),
  ],
});
