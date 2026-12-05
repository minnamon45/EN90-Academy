import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 64, level: 'B2', cat: 'Business English',
  objectives: ['أفهم الـ KPIs وأشرح كل واحد', 'أقرأ وأصف مؤشرات أداء الفندق (ADR, RevPAR, occupancy)', 'أستخدم Quantifiers وأرقام النسب', 'أقارن الأداء بالهدف'],
  related: ['KPIs', 'Occupancy', 'ADR', 'RevPAR'],
  grammar: {
    titleAr: 'Comparing Performance: Quantifiers and Comparison Phrases',
    explAr: 'للمقارنة بالهدف والفترات: higher than, lower than, the same as, as ... as. للكميات: a large number of, a small amount of, most, several, the majority of. للتغيير: increase by 5% (بمقدار)، increase to 80% (وصل لـ). by و to مختلفين.',
    explEn: 'Use "by" for the size of a change and "to" for the final level.',
    rules: ['Occupancy increased by 5% to 82%.', 'Revenue is higher than last year.', 'The majority of guests are repeat guests.', 'A large number of / a small amount of', 'The target was 85%; we reached 82%, so we are slightly below.'],
    structure: 'increase/decrease + by (amount) + to (level)',
    positive: ['Occupancy rose by 5% to 82%.', 'Guest scores are higher than last quarter.', 'Most guests booked directly.'],
    negative: ['We did not reach the target.', 'Costs did not fall by much.', 'Occupancy was not as high as in July.'],
    questions: ['What was the occupancy last month?', 'How much did revenue change?', 'Are we above or below target?'],
    mistakes: [
      { wrong: 'Occupancy increased to 5% (الزيادة)', right: 'Occupancy increased by 5%.', noteAr: 'by للمقدار.' },
      { wrong: 'higher that last year', right: 'higher than last year', noteAr: 'than.' },
      { wrong: 'a large amount of guests', right: 'a large number of guests', noteAr: 'guests = number.' },
    ],
    hotel: ['Occupancy increased by 5% to 82%.', 'ADR is higher than last year.', 'The majority of guests booked online.'],
  },
  vocab: [
    ['KPI', 'مؤشر أداء رئيسي', 'kay-pee-EYE', 'Occupancy is a KPI.'], ['occupancy rate', 'نسبة الإشغال', 'ok-yoo-PUN-see rayt', 'Occupancy rate is 82%.'], ['ADR (average daily rate)', 'متوسط سعر الغرفة اليومي', 'ay-dee-AR', 'ADR is the average room price.'], ['RevPAR', 'الإيراد لكل غرفة متاحة', 'REV-par', 'RevPAR = ADR x occupancy.'], ['guest satisfaction score', 'درجة رضا الضيوف', 'gest sat-is-FAK-shun skor', 'The score is 4.5 out of 5.'], ['target', 'المستهدف', 'TAR-git', 'We are above target.'],
    ['benchmark', 'معيار مقارنة', 'BENCH-mark', 'Use competitors as a benchmark.'], ['trend', 'اتجاه', 'trend', 'The trend is positive.'], ['average', 'متوسط', 'AV-uh-rij', 'The average stay is 3 nights.'], ['indicator', 'مؤشر', 'IN-di-kay-ter', 'It is a key indicator.'], ['monitor', 'يراقب', 'MON-i-ter', 'We monitor KPIs weekly.'], ['dashboard', 'لوحة بيانات', 'DASH-bord', 'The dashboard shows live data.'],
  ],
  listen: {
    script: ['Manager: Let us review the KPIs. What is the occupancy rate?', 'Mina: It increased by five percent to eighty-two percent. The target was eighty-five.', 'Manager: So we are below target. What about ADR?', 'Mina: ADR is higher than last year by ten percent, so RevPAR is up as well.', 'Manager: And guest satisfaction?', 'Mina: The score is 4.5 out of 5. The majority of comments are positive.'],
    q: [mc('What is the occupancy rate?', ['82%', '85%', '5%'], 0, '82%.', 'listening'), mc('Is occupancy above target?', ['No, below', 'Yes, above', 'Same'], 0, 'below.', 'listening'), mc('What is the satisfaction score?', ['4.5 out of 5', '5 out of 10', '45%'], 0, '4.5/5.', 'listening')],
  },
  speak: {
    dialogue: ['A: How is occupancy?', 'B: It rose by five percent to eighty-two percent.', 'A: Is it above target?', 'B: Slightly below. The target was eighty-five.'],
    roleplay: 'اعرض 4 KPIs لمدير (الإشغال، ADR، RevPAR، الرضا) وقارنها بالهدف وبالشهر اللي فات.',
    qa: [['What does ADR mean?', 'It means average daily rate.'], ['How did revenue change?', 'It increased by ten percent.'], ['Are we on target?', 'We are slightly below target.']],
    challenge: 'اقرأ 6 جمل بأرقام (by / to) عن أداء شهر.',
    pron: ['occupancy', 'average', 'benchmark', 'indicator', 'dashboard'],
    situations: ['اجتماع مراجعة KPIs', 'مقارنة بالهدف', 'تفسير سبب نقص'],
  },
  read: {
    title: 'Hotel KPIs',
    text: 'Hotels use a few key numbers to see how the business is doing. Occupancy rate is the percentage of rooms sold. ADR, average daily rate, is the average price paid for a room. RevPAR combines both: it equals ADR multiplied by occupancy, and it shows revenue per available room. Guest satisfaction scores show quality. Managers compare each KPI with the target, with last year and with competitors, and they check the dashboard every week to spot trends early.',
    ar: 'الفنادق بتستخدم كام رقم أساسي علشان تشوف الشغل ماشي ازاي. نسبة الإشغال هي نسبة الغرف المتباعة. ADR متوسط سعر الغرفة اليومي. RevPAR بيجمع الاتنين: يساوي ADR مضروب في الإشغال وبيوضح الإيراد لكل غرفة متاحة. درجات رضا الضيوف بتوضح الجودة. المديرين بيقارنوا كل مؤشر بالهدف وبالسنة اللي فاتت وبالمنافسين وبيشوفوا اللوحة كل أسبوع علشان يلحقوا الاتجاهات بدري.',
    vocab: ['percentage', 'multiplied', 'spot'],
    q: [mc('What is occupancy rate?', ['Percentage of rooms sold', 'Average price', 'Profit'], 0, 'rooms sold.', 'reading'), fi('RevPAR equals ADR multiplied by ______.', ['occupancy'], 'occupancy.', 'reading'), mc('How often do managers check the dashboard?', ['Every week', 'Once a decade', 'Never'], 0, 'every week.', 'reading')],
  },
  write: [['Write a KPI summary (5 sentences) using by and to.', 'أرقام.', 'Occupancy increased by 5% to 82%. ADR rose by 10% to 120 dollars. RevPAR is higher than last year. Satisfaction is 4.5 out of 5. We are slightly below the occupancy target.', ['by', 'to']], ['Write 4 comparison sentences with higher/lower than.', 'مقارنة.', 'Occupancy is higher than last month. Costs are lower than last year. Revenue is the same as the target. The score is not as high as in July.', ['higher than', 'lower than']]],
  quiz: [
    mc('Occupancy increased ___ 5%.', ['by', 'to', 'at'], 0, 'مقدار = by.', 'grammar'), mc('It increased ___ 82%. (final level)', ['to', 'by', 'of'], 0, 'مستوى = to.', 'grammar'), mc('A large ___ of guests.', ['number', 'amount', 'much'], 0, 'countable.', 'grammar'),
    fi('Revenue is higher ______ last year.', ['than'], 'than.', 'grammar'), mc('Correct:', ['higher than', 'higher that', 'more high than'], 0, 'higher than.', 'grammar'), or('Occupancy increased by five percent.', 'ترتيب الجملة.', 'grammar'), ma([['KPI', 'مؤشر أداء'], ['occupancy', 'إشغال'], ['benchmark', 'معيار'], ['dashboard', 'لوحة']], 'مفردات.', 'vocabulary'),
  ],
});
