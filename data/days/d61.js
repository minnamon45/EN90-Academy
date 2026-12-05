import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 61, level: 'B2', cat: 'Business English',
  objectives: ['أفهم أساسيات الأعمال (revenue, cost, profit)', 'أستخدم Present Perfect Continuous', 'أشرح أرقام الشركة البسيطة', 'أتكلم عن نموذج عمل الفندق'],
  related: ['Business basics', 'Profit', 'Present perfect continuous'],
  grammar: {
    titleAr: 'Present Perfect Continuous: have been + verb-ing',
    explAr: 'للحاجة بدأت في الماضي ولسه مستمرة أو أثرها واضح: We have been working on the plan for two weeks. بنركز على الاستمرار. للنتيجة المكتملة نستخدم Present Perfect العادي: We have finished the plan.',
    explEn: 'Use have/has been + -ing for actions that started in the past and continue now, or have a visible result.',
    rules: ['We have been growing since 2022.', 'She has been working here for three years.', 'How long have you been learning English?', 'for + مدة، since + بداية', 'مع stative verbs (know, have) نستخدم Present Perfect العادي'],
    structure: 'have/has + been + verb-ing',
    positive: ['Revenue has been rising this year.', 'We have been training staff since January.', 'I have been studying English for 60 days.'],
    negative: ['Costs have not been falling.', 'He has not been working here long.', 'We have not been advertising enough.'],
    questions: ['How long have you been working here?', 'Has revenue been growing?', 'What have you been doing?'],
    mistakes: [
      { wrong: 'I have been knowing him for years.', right: 'I have known him for years.', noteAr: 'know من stative.' },
      { wrong: 'She has been work here.', right: 'She has been working here.', noteAr: '-ing.' },
      { wrong: 'We are working here since 2020.', right: 'We have been working here since 2020.', noteAr: 'since مع perfect.' },
    ],
    hotel: ['Occupancy has been rising since spring.', 'We have been improving breakfast service.', 'How long have you been working in the front office?'],
  },
  vocab: [
    ['revenue', 'الإيرادات', 'REV-uh-noo', 'Revenue is total income.'], ['cost', 'تكلفة', 'kost', 'Costs include salaries.'], ['profit', 'ربح', 'PROF-it', 'Profit = revenue minus cost.'], ['loss', 'خسارة', 'los', 'The company made a loss.'], ['margin', 'هامش الربح', 'MAR-jin', 'The profit margin is 20%.'], ['market', 'السوق', 'MAR-kit', 'The market is competitive.'],
    ['customer', 'عميل', 'KUS-tuh-mer', 'The customer is the guest.'], ['competitor', 'منافس', 'kum-PET-i-ter', 'Our competitor lowered prices.'], ['product / service', 'منتج / خدمة', 'PROD-ukt / SUR-vis', 'Our service is our product.'], ['value', 'قيمة', 'VAL-yoo', 'We add value for guests.'], ['invest', 'يستثمر', 'in-VEST', 'We invest in training.'], ['stakeholder', 'صاحب مصلحة', 'STAYK-hohl-der', 'Owners are stakeholders.'],
  ],
  listen: {
    script: ['Manager: Let us review the numbers. Revenue has been rising for six months.', 'Mina: Yes, but costs have been rising too, so profit has not grown much.', 'Manager: What have you been doing about costs?', 'Mina: We have been reducing energy use since January. It has saved about five percent.', 'Manager: Good. How long have you been tracking it?', 'Mina: For four months.'],
    q: [mc('How long has revenue been rising?', ['Six months', 'One month', 'Ten years'], 0, 'six months.', 'listening'), mc('What has saved five percent?', ['Reducing energy use', 'Raising prices', 'Firing staff'], 0, 'energy.', 'listening'), mc('How long has Mina been tracking it?', ['Four months', 'Four years', 'Four days'], 0, 'four months.', 'listening')],
  },
  speak: {
    dialogue: ['Manager: How is the business doing?', 'Mina: Revenue has been growing since spring.', 'Manager: What about profit?', 'Mina: It has been stable because costs have been rising too.'],
    roleplay: 'اشرح لشخص جديد: الإيراد والتكلفة والربح في فندق، واتكلم عن اتجاه بدأ من فترة بـ have been.',
    qa: [['How long have you been working here?', 'I have been working here for two years.'], ['What is profit?', 'Profit is revenue minus costs.'], ['What have you been learning?', 'I have been learning business English.']],
    challenge: 'اقول 8 جمل present perfect continuous عن شغلك ودراستك.',
    pron: ['revenue', 'margin', 'competitor', 'stakeholder', 'invest'],
    situations: ['شرح الأرقام لمدير', 'مقارنة بمنافس', 'وصف اتجاه'],
  },
  read: {
    title: 'How a Hotel Makes Money',
    text: 'A hotel earns revenue from rooms, food and beverage, events and extra services. It also has costs: salaries, energy, supplies and maintenance. Profit is revenue minus costs. Many hotels have been focusing on service quality because it creates repeat guests, and repeat guests cost less than new ones. The profit margin shows how much profit remains from each pound of revenue. Competitors watch prices closely, so a hotel must add value, not only lower prices.',
    ar: 'الفندق بيكسب إيراد من الغرف والأكل والمشروبات والفعاليات والخدمات الإضافية. وعنده تكاليف: مرتبات وطاقة ومستلزمات وصيانة. الربح هو الإيراد ناقص التكاليف. فنادق كتير بتركّز على جودة الخدمة لأنها بتجيب ضيوف بيرجعوا والضيف الراجع تكلفته أقل من الجديد. هامش الربح بيوضح كام من كل جنيه إيراد بيفضل ربح. المنافسين بيراقبوا الأسعار فالفندق لازم يضيف قيمة مش بس يقلل السعر.',
    vocab: ['earn', 'repeat guests', 'remain'],
    q: [mc('What is profit?', ['Revenue minus costs', 'Revenue plus costs', 'Only salaries'], 0, 'revenue - costs.', 'reading'), fi('Repeat guests cost ______ than new ones.', ['less'], 'less.', 'reading'), mc('What must a hotel do besides lowering prices?', ['Add value', 'Close', 'Ignore competitors'], 0, 'add value.', 'reading')],
  },
  write: [['Write 5 sentences about your hotel\'s business using have been + -ing.', 'for / since.', 'Revenue has been growing since spring. We have been training staff for two months. Costs have been rising. We have been improving service. Guests have been giving better feedback.', ['have been', 'since']], ['Write a 4-sentence explanation: revenue, cost, profit.', 'تعريف بسيط.', 'Revenue is the money we earn. Costs are the money we spend. Profit is revenue minus costs. A higher margin means a healthier business.', ['revenue', 'profit']]],
  quiz: [
    mc('Revenue ___ rising for six months.', ['has been', 'is been', 'was being'], 0, 'has been rising.', 'grammar'), mc('I ___ here since 2022.', ['have been working', 'am working', 'work'], 0, 'since + perfect continuous.', 'grammar'), mc('How long ___ you been studying?', ['have', 'are', 'do'], 0, 'have.', 'grammar'),
    fi('She has been ______ (work) here for three years.', ['working'], '-ing.', 'grammar'), mc('Correct:', ['I have known him for years.', 'I have been knowing him for years.', 'I am knowing him for years.'], 0, 'know = stative.', 'grammar'), or('We have been training staff since January.', 'ترتيب الجملة.', 'grammar'), ma([['revenue', 'إيرادات'], ['profit', 'ربح'], ['margin', 'هامش'], ['competitor', 'منافس']], 'مفردات.', 'vocabulary'),
  ],
});
