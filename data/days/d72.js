import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 72, level: 'B2', cat: 'Presentations',
  objectives: ['أقدّم عرض مع رسوم بيانية', 'أوصف bar chart و pie chart و line graph', 'أستخدم Prepositions مع الرسوم (from ... to, between, at)', 'أجاوب أسئلة الجمهور'],
  related: ['Charts', 'Presenting', 'Q&A'],
  grammar: {
    titleAr: 'Prepositions في وصف الرسوم البيانية',
    explAr: 'from ... to للفترة (from March to July). between ... and بين. at للمستوى (peaked at 95%). by للمقدار (rose by 10%). to للمستوى الجديد (rose to 80%). in للشهر أو السنة. for للمدة. For pie charts: account for (represent) 40%, make up, the largest share.',
    explEn: 'Use from ... to, between, at, by and to correctly when you describe a chart.',
    rules: ['Revenue rose from 1 to 2 million.', 'It peaked at 95% in July.', 'It increased by 10%.', 'Between March and June, sales doubled.', 'Online bookings account for 40% of the total.'],
    structure: 'rise from X to Y | peak at X | increase by X',
    positive: ['Sales rose from 60% to 80% between March and July.', 'Direct bookings make up 35% of revenue.', 'The largest share is online booking.'],
    negative: ['Sales did not change between May and June.', 'Walk-ins do not account for much.', 'There was no rise after July.'],
    questions: ['What does this chart show?', 'What percentage does X account for?', 'Could you explain the drop in June?'],
    mistakes: [
      { wrong: 'It rose at 10%.', right: 'It rose by 10%.', noteAr: 'by للمقدار.' },
      { wrong: 'From March until July it rose to.', right: 'From March to July it rose.', noteAr: 'from ... to.' },
      { wrong: 'It peaked by 95%.', right: 'It peaked at 95%.', noteAr: 'at.' },
    ],
    hotel: ['This pie chart shows where our guests come from.', 'Europe accounts for 40% of guests.', 'The line graph shows occupancy from January to December.'],
  },
  vocab: [
    ['bar chart', 'رسم أعمدة', 'bar chart', 'The bar chart compares months.'], ['pie chart', 'رسم دائري', 'py chart', 'The pie chart shows shares.'], ['line graph', 'رسم خطي', 'lyn graf', 'The line graph shows trends.'], ['axis', 'محور', 'AK-sis', 'The vertical axis shows revenue.'], ['label', 'تسمية', 'LAY-bul', 'Check each label.'], ['legend', 'مفتاح الرسم', 'LEJ-und', 'The legend explains colors.'],
    ['account for', 'يمثّل نسبة', 'uh-KOWNT for', 'Europe accounts for 40%.'], ['make up', 'يشكّل', 'mayk up', 'Online makes up 35%.'], ['share', 'حصة', 'shair', 'The largest share.'], ['compare', 'يقارن', 'kum-PAIR', 'Compare the two years.'], ['audience', 'الجمهور', 'AW-dee-uns', 'Look at your audience.'], ['question and answer', 'أسئلة وأجوبة', 'KWES-chun and AN-ser', 'Q&A starts now.'],
  ],
  listen: {
    script: ['Mina: This pie chart shows where our guests come from. Europe accounts for forty percent.', 'Mina: Local guests make up thirty percent and the rest is from other regions.', 'Audience: Could you explain the drop in June?', 'Mina: Good question. Between May and June, occupancy fell from eighty to seventy percent because of exams season.', 'Mina: Does that answer your question?'],
    q: [mc('What share is Europe?', ['40%', '30%', '80%'], 0, '40%.', 'listening'), mc('What fell in June?', ['Occupancy', 'Price', 'Staff'], 0, 'occupancy.', 'listening'), mc('Why did it fall?', ['Exams season', 'A fire', 'A holiday'], 0, 'exams season.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: This bar chart compares revenue by month.', 'Mina: As you can see, July is the highest at 1.2 million.', 'Audience: What about June?', 'Mina: In June, revenue fell by ten percent. I will explain why.'],
    roleplay: 'قدّم رسم بياني (3 دقايق): ما يوضحه، أعلى وأقل نقطة، مقارنة، وجاوب سؤال من الجمهور.',
    qa: [['What does the chart show?', 'It shows revenue by month.'], ['Which is the largest share?', 'Online booking is the largest share.'], ['Could you repeat that?', 'Of course. Online booking makes up 40%.']],
    challenge: 'اوصف رسم بياني من 8 جمل بـ from ... to / by / at / account for.',
    pron: ['axis', 'legend', 'account for', 'compare', 'audience'],
    situations: ['شرح رسم لمدير', 'إجابة سؤال', 'مقارنة سنتين'],
  },
  read: {
    title: 'Presenting a Chart',
    text: 'When you present a chart, tell the audience what it shows before you give the numbers. Start with a title sentence: "This line graph shows occupancy from January to December." Then point out the main trend and one or two key details, such as the highest point. Use correct prepositions: rose from 60% to 80%, peaked at 95%, increased by 10%. Explain the reason if you know it. At the end, invite questions and answer them honestly. If you do not know, say you will check.',
    ar: 'لما تعرض رسم بياني قول للجمهور بيوضح إيه قبل الأرقام. ابدأ بجملة عنوان: "الرسم الخطي ده بيوضح الإشغال من يناير لديسمبر". بعدين وضّح الاتجاه الرئيسي وتفصيلة أو اتنين مهمين زي أعلى نقطة. استخدم حروف الجر صح: rose from 60% to 80% و peaked at 95% و increased by 10%. اشرح السبب لو تعرفه. في الآخر افتح للأسئلة وجاوب بصراحة. لو مش عارف قول هتأكد.',
    vocab: ['point out', 'detail', 'honestly'],
    q: [mc('What do you say first?', ['What the chart shows', 'The last number', 'Goodbye'], 0, 'what it shows.', 'reading'), fi('It peaked ______ 95%.', ['at'], 'at.', 'reading'), mc('If you do not know an answer:', ['Say you will check', 'Guess', 'Ignore'], 0, 'say you will check.', 'reading')],
  },
  write: [['Write a 5-sentence description of a pie chart (guests by region).', 'account for.', 'This pie chart shows where our guests come from. Europe accounts for 40%. Local guests make up 30%. Asia accounts for 20%. The remaining 10% come from other regions.', ['account for', 'make up']], ['Write 4 sentences about a line graph.', 'from ... to.', 'This line graph shows occupancy from January to December. It rose from 60% to 95% between March and July. It peaked at 95% in July. It fell by 5 points in August.', ['from', 'peaked at']]],
  quiz: [
    mc('Sales rose ___ 10%.', ['by', 'at', 'for'], 0, 'by.', 'grammar'), mc('It peaked ___ 95%.', ['at', 'by', 'in'], 0, 'at.', 'grammar'), mc('Europe ___ for 40%.', ['accounts', 'counts', 'takes'], 0, 'accounts for.', 'grammar'),
    fi('From March ______ July, sales rose.', ['to'], 'from ... to.', 'grammar'), mc('Correct:', ['rose from 60% to 80%', 'rose by 60% to 80%', 'rose at 60% from 80%'], 0, 'from ... to.', 'grammar'), or('This pie chart shows where our guests come from.', 'ترتيب الجملة.', 'grammar'), ma([['axis', 'محور'], ['share', 'حصة'], ['legend', 'مفتاح'], ['make up', 'يشكّل']], 'مفردات.', 'vocabulary'),
  ],
});
