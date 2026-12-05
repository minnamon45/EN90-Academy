import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 70, level: 'B2', cat: 'Data & Numbers',
  objectives: ['أصف اتجاهات البيانات (trends)', 'أستخدم Adjectives و Adverbs للتغيّر', 'أحلل جدول بسيط', 'أستنتج معنى من الأرقام'],
  related: ['Data analysis', 'Trends', 'Adverbs'],
  grammar: {
    titleAr: 'وصف الاتجاهات: Verbs + Adverbs / Adjectives + Nouns',
    explAr: 'فعل + adverb: Sales rose sharply / fell slightly / remained stable. صفة + اسم: a sharp rise, a slight fall, a steady increase. الاتنين نفس المعنى. الـ adverbs: sharply, steadily, slightly, gradually, dramatically. rise/fall/increase/decrease/peak/reach.',
    explEn: 'Describe trends with verb + adverb or adjective + noun.',
    rules: ['Sales rose sharply. = There was a sharp rise in sales.', 'Costs fell slightly. = a slight fall', 'Occupancy remained stable.', 'It peaked at 90% in July.', 'rise / fall بدون مفعول (intransitive), raise بمفعول'],
    structure: 'Subject + verb + adverb | There was a/an + adjective + noun',
    positive: ['Revenue grew steadily.', 'There was a dramatic increase in bookings.', 'Occupancy peaked at 95% in August.'],
    negative: ['Prices did not change.', 'There was no significant rise.', 'Costs did not fall much.'],
    questions: ['How did sales change?', 'When did it peak?', 'Was the change big or small?'],
    mistakes: [
      { wrong: 'Sales rose sharp.', right: 'Sales rose sharply.', noteAr: 'adverb.' },
      { wrong: 'a sharply rise', right: 'a sharp rise', noteAr: 'adjective قبل الاسم.' },
      { wrong: 'The manager rose the price.', right: 'The manager raised the price.', noteAr: 'raise + مفعول.' },
    ],
    hotel: ['Occupancy rose sharply in July.', 'There was a slight fall in complaints.', 'Revenue remained stable in winter.'],
  },
  vocab: [
    ['rise / increase', 'يزيد', 'ryz / in-KREES', 'Sales rose in June.'], ['fall / decrease', 'يقل', 'fawl / dee-KREES', 'Costs fell in May.'], ['remain stable', 'يفضل مستقر', 'ri-MAYN STAY-bul', 'Prices remained stable.'], ['peak', 'ذروة', 'peek', 'It peaked in August.'], ['reach', 'يصل لـ', 'reech', 'It reached 90%.'], ['fluctuate', 'يتذبذب', 'FLUK-choo-ayt', 'Prices fluctuate.'],
    ['sharply', 'بشكل حاد', 'SHARP-lee', 'It rose sharply.'], ['steadily', 'بثبات', 'STED-i-lee', 'It grew steadily.'], ['slightly', 'بشكل طفيف', 'SLYT-lee', 'It fell slightly.'], ['dramatically', 'بشكل كبير جدًا', 'druh-MAT-ik-lee', 'It dropped dramatically.'], ['significant', 'ملحوظ', 'sig-NIF-i-kunt', 'A significant change.'], ['correlation', 'ارتباط', 'kor-uh-LAY-shun', 'There is a correlation.'],
  ],
  listen: {
    script: ['Mina: Let us look at the table. Occupancy rose steadily from March to July.', 'Manager: When did it peak?', 'Mina: In August, at ninety-five percent. After that it fell sharply in September.', 'Manager: What about guest scores?', 'Mina: They remained stable all year, around 4.5. There is no clear correlation with occupancy.'],
    q: [mc('When did occupancy peak?', ['August', 'March', 'September'], 0, 'August.', 'listening'), mc('How did it change in September?', ['Fell sharply', 'Rose', 'Same'], 0, 'fell sharply.', 'listening'), mc('How were guest scores?', ['Stable', 'Falling', 'Rising'], 0, 'stable.', 'listening')],
  },
  speak: {
    dialogue: ['A: How did sales change?', 'B: They rose sharply in July and then fell slightly.', 'A: Was it a significant change?', 'B: Yes, a rise of twenty percent.'],
    roleplay: 'اقرأ جدول 6 شهور ووصف الاتجاه بجمل فيها adverbs وكلمة peak ومقارنة.',
    qa: [['How did revenue change?', 'It rose steadily.'], ['When was the peak?', 'It peaked in August.'], ['What does fluctuate mean?', 'It goes up and down.']],
    challenge: 'اوصف 8 اتجاهات بأفعال و adverbs مختلفة.',
    pron: ['dramatically', 'fluctuate', 'significant', 'correlation', 'steadily'],
    situations: ['شرح جدول', 'تفسير ارتفاع المبيعات', 'مناقشة استنتاج'],
  },
  read: {
    title: 'Reading Data',
    text: 'Reading data is more than reading numbers. First, look at the trend: is it rising, falling or stable? Second, check the size of the change: was it slight or sharp? Third, ask why. A rise in bookings in July may have a simple reason, such as school holidays. Be careful with correlation: two things can move together without one causing the other. Finally, compare with the same period last year before you decide.',
    ar: 'قراءة البيانات أكتر من قراءة أرقام. أولاً بص على الاتجاه: بيطلع ولا بينزل ولا مستقر؟ ثانيًا شوف حجم التغيير: طفيف ولا حاد؟ ثالثًا اسأل ليه. زيادة الحجوزات في يوليو ممكن يكون سببها بسيط زي إجازة المدارس. خد بالك من الارتباط: حاجتين ممكن يتحركوا مع بعض من غير ما واحدة تسبب التانية. وأخيرًا قارن بنفس الفترة السنة اللي فاتت قبل ما تقرر.',
    vocab: ['trend', 'cause', 'careful'],
    q: [mc('What do you look at first?', ['The trend', 'The color', 'The title'], 0, 'trend.', 'reading'), fi('Two things can move together without one ______ the other.', ['causing'], 'causing.', 'reading'), mc('What do you compare with?', ['The same period last year', 'Nothing', 'A random day'], 0, 'same period.', 'reading')],
  },
  write: [['Describe this trend in 5 sentences: Mar 60%, Apr 65%, May 72%, Jun 80%, Jul 95%, Aug 90%.', 'trend language.', 'Occupancy rose steadily from March to July. It peaked at 95% in July. It then fell slightly to 90% in August. The increase from March to July was 35 points.', ['rose', 'peaked']], ['Write 4 sentences with adverbs of change.', 'sharply / slightly.', 'Sales rose sharply in July. Costs fell slightly. Prices remained stable. Complaints dropped dramatically.', ['sharply', 'slightly']]],
  quiz: [
    mc('Sales rose ___.', ['sharply', 'sharp', 'sharpen'], 0, 'adverb.', 'grammar'), mc('There was a ___ rise.', ['sharp', 'sharply', 'sharpness'], 0, 'adjective.', 'grammar'), mc('The manager ___ the price.', ['raised', 'rose', 'rised'], 0, 'raise + object.', 'grammar'),
    fi('Occupancy ______ at 95% in July. (peak)', ['peaked'], 'peaked.', 'grammar'), mc('Stayed the same:', ['remained stable', 'rose sharply', 'fell'], 0, 'stable.', 'grammar'), or('Occupancy rose steadily from March to July.', 'ترتيب الجملة.', 'grammar'), ma([['peak', 'ذروة'], ['fluctuate', 'يتذبذب'], ['slightly', 'طفيف'], ['correlation', 'ارتباط']], 'مفردات.', 'vocabulary'),
  ],
});
