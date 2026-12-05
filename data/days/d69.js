import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 69, level: 'B2', cat: 'Data & Numbers',
  objectives: ['أقرأ وأنطق الأرقام والنسب والكسور والعملات', 'أصف التغيّر بالأرقام', 'أستخدم Approximation (about, around, nearly)', 'أفرّق بين percent و percentage'],
  related: ['Numbers', 'Percentages', 'Approximation'],
  grammar: {
    titleAr: 'الأرقام والنسب والتقريب',
    explAr: 'نقول 1,250 = one thousand two hundred and fifty. 12.5 = twelve point five. 3/4 = three quarters. 25% = twenty-five percent. للتقريب: about / around / approximately / nearly / just over / just under. للمقارنة: double, triple, half, a third. percent بعد رقم، percentage اسم (a high percentage).',
    explEn: 'Say numbers clearly. Use about, around, nearly, just over and just under for approximations.',
    rules: ['1,250 = one thousand two hundred and fifty', '0.5 = zero point five / half', '3/4 = three quarters', 'About 200 guests / nearly 90% / just over 50%', 'a percentage of guests = نسبة من الضيوف'],
    structure: 'about / around / nearly + number',
    positive: ['Revenue is about two million pounds.', 'Nearly ninety percent of guests were satisfied.', 'Occupancy doubled in summer.'],
    negative: ['It is not exactly 50%. It is just under.', 'Sales did not double.', 'Less than a third of staff attended.'],
    questions: ['What percentage of guests are repeat guests?', 'How much did it increase?', 'Is it more than half?'],
    mistakes: [
      { wrong: 'a high percent of guests', right: 'a high percentage of guests', noteAr: 'percentage اسم.' },
      { wrong: 'two hundred and fifty percents', right: 'two hundred and fifty percent', noteAr: 'percent من غير s.' },
      { wrong: 'one thousand and two hundred', right: 'one thousand two hundred', noteAr: 'and بعد hundred بس.' },
    ],
    hotel: ['We have 250 rooms and about 85% are occupied.', 'Nearly half of our guests book online.', 'Revenue doubled in July.'],
  },
  vocab: [
    ['percent', 'بالمئة', 'per-SENT', 'Twenty percent of guests.'], ['percentage', 'نسبة', 'per-SEN-tij', 'A small percentage left.'], ['fraction', 'كسر', 'FRAK-shun', 'One half is a fraction.'], ['approximately', 'تقريبًا', 'uh-PROK-si-mit-lee', 'Approximately 300 guests.'], ['double', 'يتضاعف', 'DUB-ul', 'Sales doubled.'], ['half', 'نصف', 'haf', 'Half of the rooms.'],
    ['a quarter', 'ربع', 'uh KWOR-ter', 'A quarter of staff.'], ['a third', 'ثلث', 'uh thurd', 'A third of guests.'], ['million', 'مليون', 'MIL-yun', 'Two million pounds.'], ['thousand', 'ألف', 'THOW-zund', 'Five thousand guests.'], ['total', 'إجمالي', 'TOH-tul', 'The total is 400.'], ['rate', 'معدل', 'rayt', 'The occupancy rate.'],
  ],
  listen: {
    script: ['Mina: We have two hundred and fifty rooms. Occupancy is about eighty-five percent.', 'Manager: What is the revenue this month?', 'Mina: Approximately one point two million pounds. That is nearly twenty percent more than last month.', 'Manager: What percentage of guests booked online?', 'Mina: Just under half, forty-eight percent. A quarter are repeat guests.'],
    q: [mc('How many rooms?', ['250', '520', '25'], 0, '250.', 'listening'), mc('What is the revenue?', ['About 1.2 million', '12 million', '120 thousand'], 0, '1.2 million.', 'listening'), mc('What share booked online?', ['48%', '84%', '25%'], 0, '48%.', 'listening')],
  },
  speak: {
    dialogue: ['A: How many guests stayed last month?', 'B: About three thousand five hundred.', 'A: What percentage were repeat guests?', 'B: Nearly a quarter.'],
    roleplay: 'اقرأ 10 أرقام ونسب من تقرير (إشغال، إيراد، ضيوف) بصوت واضح وبتقريب.',
    qa: [['How do you say 1,250?', 'One thousand two hundred and fifty.'], ['How do you say 0.75?', 'Zero point seven five, or three quarters.'], ['What does just under half mean?', 'It means a little less than fifty percent.']],
    challenge: 'اقرأ 12 رقم (كبير، عشري، كسر، نسبة) من غير تردد.',
    pron: ['approximately', 'percentage', 'fraction', 'thousand', 'million'],
    situations: ['قراءة أرقام في اجتماع', 'مكالمة بأسعار', 'عرض نسب'],
  },
  read: {
    title: 'Talking About Numbers',
    text: 'In business, clear numbers build trust. Say 1,250 as one thousand two hundred and fifty, and 12.5 as twelve point five. Use percent for exact figures and percentage for the idea: a high percentage of guests. When you do not know the exact value, use about, around or nearly. To compare, use half, a third, a quarter, double or triple. Last quarter, revenue doubled in July, and nearly forty percent of guests were from Europe.',
    ar: 'في الشغل الأرقام الواضحة بتبني ثقة. قول 1,250 one thousand two hundred and fifty و12.5 twelve point five. استخدم percent مع الرقم الدقيق وpercentage للفكرة: نسبة عالية من الضيوف. لو مش عارف القيمة بالظبط استخدم about أو around أو nearly. للمقارنة استخدم half وa third وa quarter وdouble وtriple. الربع اللي فات الإيراد تضاعف في يوليو وحوالي 40% من الضيوف كانوا من أوروبا.',
    vocab: ['exact', 'trust', 'compare'],
    q: [mc('How do you say 12.5?', ['Twelve point five', 'Twelve five', 'One two five'], 0, 'twelve point five.', 'reading'), fi('Revenue ______ in July.', ['doubled'], 'doubled.', 'reading'), mc('Which word means about?', ['Approximately', 'Exactly', 'Never'], 0, 'approximately.', 'reading')],
  },
  write: [['Write the numbers in words: 1,250 / 0.5 / 3/4 / 2.5 million / 35%.', 'كتابة.', 'one thousand two hundred and fifty / zero point five / three quarters / two point five million / thirty-five percent', ['thousand', 'percent']], ['Write 5 sentences with approximations.', 'about / nearly.', 'About 250 guests arrived. Nearly 90% were satisfied. Revenue is around two million pounds. Just over half booked online. Sales almost doubled.', ['about', 'nearly']]],
  quiz: [
    mc('25% =', ['twenty-five percent', 'twenty-five percents', 'two five percent'], 0, 'percent.', 'grammar'), mc('3/4 =', ['three quarters', 'three fours', 'three over'], 0, 'three quarters.', 'grammar'), mc('A ___ of guests were repeat.', ['percentage', 'percent', 'percents'], 0, 'percentage.', 'grammar'),
    fi('Sales ______ in July. (x2)', ['doubled'], 'doubled.', 'grammar'), mc('Just under 50% means:', ['a little less than 50%', 'a little more', 'exactly 50%'], 0, 'less.', 'grammar'), or('Nearly half of our guests book online.', 'ترتيب الجملة.', 'grammar'), ma([['approximately', 'تقريبًا'], ['double', 'يتضاعف'], ['a quarter', 'ربع'], ['total', 'إجمالي']], 'مفردات.', 'vocabulary'),
  ],
});
