import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 67, level: 'B2', cat: 'Business Writing',
  objectives: ['أكتب تقرير أعمال بهيكل واضح', 'أستخدم Passive والـ Linking words', 'أفرّق بين findings و recommendations', 'أكتب executive summary'],
  related: ['Reports', 'Executive summary', 'Linking words'],
  grammar: {
    titleAr: 'Linking Words في التقارير: however, moreover, therefore, in addition',
    explAr: 'الروابط بتخلّي التقرير مترابط: In addition / Moreover لإضافة. However / On the other hand للتناقض. Therefore / As a result للنتيجة. For example لمثال. بنحط فاصلة بعدها. التقارير الرسمية بتستخدم الـ passive كتير (Data was collected).',
    explEn: 'Linking words connect ideas in a report. Put a comma after them at the start of a sentence.',
    rules: ['Occupancy rose. However, profit fell.', 'In addition, guest scores improved.', 'Therefore, we recommend more training.', 'For example, check-in time fell by 20%.', 'Data was collected from 120 guests.'],
    structure: 'Sentence. Linking word, + new sentence.',
    positive: ['Moreover, costs were reduced.', 'As a result, complaints fell.', 'For instance, the survey showed 85% satisfaction.'],
    negative: ['However, the target was not reached.', 'On the other hand, costs did not fall.', 'The data was not complete.'],
    questions: ['What does the report recommend?', 'Was the data collected in May?', 'What are the main findings?'],
    mistakes: [
      { wrong: 'However the target was missed.', right: 'However, the target was missed.', noteAr: 'فاصلة بعد however.' },
      { wrong: 'Therefore we are recommend.', right: 'Therefore, we recommend.', noteAr: 'من غير are.' },
      { wrong: 'Data were collect.', right: 'Data was collected.', noteAr: 'passive.' },
    ],
    hotel: ['Occupancy was high. However, staff turnover increased.', 'In addition, guest scores improved.', 'Therefore, we recommend a retention plan.'],
  },
  vocab: [
    ['report', 'تقرير', 'ri-PORT', 'The report is due on Monday.'], ['executive summary', 'ملخص تنفيذي', 'ig-ZEK-yuh-tiv SUM-uh-ree', 'Read the executive summary first.'], ['findings', 'النتائج', 'FYN-dingz', 'The main findings are clear.'], ['conclusion', 'خاتمة', 'kun-KLOO-zhun', 'The conclusion is short.'], ['appendix', 'ملحق', 'uh-PEN-diks', 'See the appendix for data.'], ['methodology', 'منهجية', 'meth-uh-DOL-uh-jee', 'The methodology is a survey.'],
    ['data', 'بيانات', 'DAY-tuh', 'Data was collected.'], ['analysis', 'تحليل', 'uh-NAL-uh-sis', 'The analysis shows growth.'], ['figure', 'رقم / شكل', 'FIG-yer', 'Figure 1 shows revenue.'], ['source', 'مصدر', 'sors', 'Always cite the source.'], ['however', 'لكن', 'how-EV-er', 'However, costs rose.'], ['moreover', 'علاوة على ذلك', 'mor-OH-ver', 'Moreover, scores improved.'],
  ],
  listen: {
    script: ['Manager: How should I structure the monthly report?', 'Mina: Start with an executive summary. Then the findings, the analysis and the recommendations.', 'Manager: What about data?', 'Mina: Data was collected from the booking system. Put the tables in the appendix. Moreover, add one chart in the main text.', 'Manager: And the language?', 'Mina: Keep it short. Use however and therefore to connect ideas.'],
    q: [mc('What comes first?', ['Executive summary', 'Appendix', 'Chart'], 0, 'summary.', 'listening'), mc('Where do tables go?', ['Appendix', 'Title', 'Email'], 0, 'appendix.', 'listening'), mc('Where was data collected from?', ['The booking system', 'A newspaper', 'Social media'], 0, 'booking system.', 'listening')],
  },
  speak: {
    dialogue: ['A: What are the main findings?', 'B: Occupancy rose by 5%. However, profit did not grow.', 'A: Why?', 'B: Costs also rose. Therefore, we recommend an energy plan.'],
    roleplay: 'لخّص تقرير من شغلك شفهيًا في دقيقة: الملخص، 3 نتايج، وتوصية، باستخدام however / therefore / moreover.',
    qa: [['What is an executive summary?', 'It is a short summary at the start of a report.'], ['What do you put in the appendix?', 'Extra data and tables.'], ['What do you recommend?', 'Therefore, I recommend more training.']],
    challenge: 'لخّص نتيجة بـ 6 جمل فيها 4 روابط مختلفة.',
    pron: ['executive', 'methodology', 'appendix', 'moreover', 'analysis'],
    situations: ['عرض تقرير', 'شرح النتايج', 'توصية'],
  },
  read: {
    title: 'Structure of a Business Report',
    text: 'A business report has a clear structure. It begins with an executive summary of one paragraph. Next, the introduction explains the purpose. The methodology says how data was collected, for example by a survey. The findings present the facts, often with a table or chart. In the analysis, the writer explains what the facts mean. Finally, the conclusion and recommendations say what to do. The appendix holds extra data. A good report is short, accurate and easy to scan.',
    ar: 'التقرير له هيكل واضح. بيبدأ بملخص تنفيذي من فقرة. بعدين المقدمة بتشرح الغرض. المنهجية بتقول البيانات اتجمّعت ازاي مثلاً باستبيان. النتايج بتعرض الحقائق وغالبًا بجدول أو رسم. في التحليل الكاتب بيشرح معنى الحقائق. وأخيرًا الخاتمة والتوصيات بتقول نعمل إيه. الملحق فيه بيانات إضافية. التقرير الكويس قصير ودقيق وسهل المسح بالعين.',
    vocab: ['purpose', 'accurate', 'scan'],
    q: [mc('What does the methodology say?', ['How data was collected', 'The profit', 'The title'], 0, 'how data collected.', 'reading'), fi('The ______ holds extra data.', ['appendix'], 'appendix.', 'reading'), mc('A good report is...', ['Short, accurate and easy to scan', 'Very long', 'Without data'], 0, 'short accurate.', 'reading')],
  },
  write: [['Write an executive summary (4 sentences).', 'passive + linking.', 'This report reviews guest satisfaction in May. Data was collected from 120 guests. The score rose by 5%. However, check-in remains slow. Therefore, we recommend a second desk.', ['however', 'therefore']], ['Write 5 sentences with linking words.', 'in addition / moreover / however.', 'Occupancy rose. However, profit fell. In addition, guest scores improved. Moreover, complaints decreased. Therefore, we recommend more training.', ['however', 'moreover']]],
  quiz: [
    mc('Occupancy rose. ___, profit fell.', ['However', 'Moreover', 'Because'], 0, 'contrast.', 'grammar'), mc('___, we recommend more training. (result)', ['Therefore', 'However', 'Although'], 0, 'result.', 'grammar'), mc('Correct:', ['However, costs rose.', 'However costs rose.', 'However; costs rose.'], 0, 'comma.', 'grammar'),
    fi('Data ______ collected last month. (was/were)', ['was'], 'passive.', 'grammar'), mc('For adding information:', ['In addition', 'However', 'Instead'], 0, 'addition.', 'grammar'), or('Data was collected from 120 guests.', 'ترتيب الجملة.', 'grammar'), ma([['findings', 'نتائج'], ['appendix', 'ملحق'], ['analysis', 'تحليل'], ['methodology', 'منهجية']], 'مفردات.', 'vocabulary'),
  ],
});
