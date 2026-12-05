import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 75, level: 'B2', cat: 'Negotiation',
  objectives: ['أتفاوض على سعر أو شروط', 'أقدّم عرض وأرد على عرض', 'أستخدم Conditionals في التفاوض', 'أصل لاتفاق win-win'],
  related: ['Negotiation', 'Offers', 'Conditionals'],
  grammar: {
    titleAr: 'Conditionals في التفاوض (First و Second + Unless / Provided that)',
    explAr: 'First conditional للعرض الحقيقي: If you book 20 rooms, we will give you 10% off. Second conditional للعرض الأدب أو الافتراضي: If you could pay in advance, we would offer a better rate. unless = if not. provided that / as long as = بشرط. would أنعم من will.',
    explEn: 'Use if + present, will for real offers and if + past, would for softer, polite offers.',
    rules: ['If you book 20 rooms, we will give you 10% off.', 'If you could pay in advance, we would offer a discount.', 'We can accept provided that you confirm today.', 'Unless you confirm, we cannot hold the rooms.', 'Would you be able to ...? أنعم من Can you ...?'],
    structure: 'If + present, will | If + past, would',
    positive: ['If you sign today, we will include breakfast.', 'We would be happy to offer a discount if you booked longer.', 'As long as you pay in advance, we can lower the rate.'],
    negative: ['We cannot lower the price unless you increase the volume.', 'If you do not confirm, we will release the rooms.', 'We would not accept less than 100 dollars.'],
    questions: ['What if we booked 30 rooms?', 'Would you consider a longer contract?', 'Could you meet us halfway?'],
    mistakes: [
      { wrong: 'If you will book, we give discount.', right: 'If you book, we will give a discount.', noteAr: 'present بعد if.' },
      { wrong: 'Unless you do not pay, we cancel.', right: 'Unless you pay, we will cancel.', noteAr: 'unless فيها نفي.' },
      { wrong: 'Can you give discount?', right: 'Would you be able to offer a discount?', noteAr: 'أدب.' },
    ],
    hotel: ['If you book 20 rooms, we will offer 10% off.', 'Would you consider a three-night minimum?', 'We can include breakfast provided that you confirm today.'],
  },
  vocab: [
    ['negotiate', 'يتفاوض', 'ni-GOH-shee-ayt', 'We negotiate the rate.'], ['offer', 'عرض', 'OF-er', 'That is a fair offer.'], ['counteroffer', 'عرض مقابل', 'KOWN-ter-of-er', 'They made a counteroffer.'], ['discount', 'خصم', 'DIS-kownt', 'We offer a 10% discount.'], ['deal', 'صفقة', 'deel', 'It is a good deal.'], ['terms', 'الشروط', 'turmz', 'The terms are clear.'],
    ['rate', 'السعر', 'rayt', 'The group rate is 80 dollars.'], ['compromise', 'حل وسط', 'KOM-pruh-myz', 'Let us find a compromise.'], ['win-win', 'مكسب للطرفين', 'win-win', 'A win-win solution.'], ['flexible', 'مرن', 'FLEK-si-bul', 'We can be flexible.'], ['minimum', 'الحد الأدنى', 'MIN-i-mum', 'The minimum is 10 rooms.'], ['agreement', 'اتفاق', 'uh-GREE-ment', 'We reached an agreement.'],
  ],
  listen: {
    script: ['Client: Your rate is high. Can you lower it?', 'Mina: If you book twenty rooms, we will offer ten percent off.', 'Client: What if we booked thirty rooms?', 'Mina: If you booked thirty, we would be able to offer fifteen percent, provided that you confirm this week.', 'Client: That sounds fair. Could you include breakfast?', 'Mina: We can include breakfast if you agree to a three-night minimum.', 'Client: Deal.'],
    q: [mc('Discount for 20 rooms?', ['10%', '15%', '5%'], 0, '10%.', 'listening'), mc('What is the condition for 15%?', ['Confirm this week', 'Pay cash', 'Book one room'], 0, 'confirm this week.', 'listening'), mc('What do they agree on?', ['A deal with breakfast and a minimum stay', 'No deal', 'A refund'], 0, 'deal.', 'listening')],
  },
  speak: {
    dialogue: ['Client: Can you offer a better rate?', 'Mina: If you book for three nights, we will give you ten percent off.', 'Client: Would you include breakfast?', 'Mina: Provided that you confirm today, yes.'],
    roleplay: 'تفاوض على حجز مجموعة: العميل عايز خصم، إنت تعرض بشروط (if / unless / provided that) وتوصل لـ win-win.',
    qa: [['What if we booked 30 rooms?', 'We would offer fifteen percent off.'], ['Can you be flexible?', 'We can, provided that you confirm this week.'], ['Would you consider a compromise?', 'Yes. Let us meet halfway.']],
    challenge: 'اعمل 3 عروض مختلفة بـ if / unless / as long as.',
    pron: ['negotiate', 'counteroffer', 'compromise', 'flexible', 'agreement'],
    situations: ['خصم لمجموعة', 'رفض عرض بأدب', 'الاتفاق النهائي'],
  },
  read: {
    title: 'Negotiating Well',
    text: 'Good negotiators prepare before they speak. They know their limit, their goals and what they can offer in exchange. During the talk, they listen first, ask questions and use conditional offers: "If you book longer, we will lower the rate." This protects the price while showing flexibility. Polite language, such as "Would you consider ...?", keeps the mood positive. The best result is a win-win agreement where both sides feel they gained something, and the relationship continues.',
    ar: 'المفاوضين الكويسين بيستعدوا قبل ما يتكلموا. بيعرفوا حدّهم وأهدافهم وإيه اللي يقدروا يقدّموه في المقابل. أثناء الكلام بيسمعوا الأول وبيسألوا وبيستخدموا عروض مشروطة: "لو حجزت مدة أطول هنقلل السعر". ده بيحمي السعر وبيظهر المرونة. اللغة المهذبة زي "Would you consider ...?" بتخلي الجو إيجابي. أحسن نتيجة اتفاق win-win الطرفين فيه حاسين إنهم كسبوا حاجة والعلاقة بتكمل.',
    vocab: ['limit', 'exchange', 'gained'],
    q: [mc('What do good negotiators do first?', ['Prepare', 'Shout', 'Leave'], 0, 'prepare.', 'reading'), fi('A conditional offer protects the ______.', ['price'], 'price.', 'reading'), mc('What is the best result?', ['A win-win agreement', 'A fight', 'No deal'], 0, 'win-win.', 'reading')],
  },
  write: [['Write 5 conditional offers for a group booking.', 'if / unless / provided that.', 'If you book 20 rooms, we will offer 10% off. If you booked 30, we would offer 15%. We can include breakfast provided that you confirm today. Unless you confirm, we cannot hold the rooms.', ['if', 'provided that']], ['Write a polite email making a counteroffer.', '4 جمل.', 'Dear Mr. Karim, thank you for your offer. We cannot accept 70 dollars, but we can offer 80 if you book three nights. Would you consider this? Best regards, Mina', ['counteroffer', 'would you consider']]],
  quiz: [
    mc('If you book 20 rooms, we ___ give 10% off.', ['will', 'would', 'did'], 0, 'first conditional.', 'grammar'), mc('If you booked 30, we ___ offer 15%.', ['would', 'will', 'do'], 0, 'second conditional.', 'grammar'), mc('Unless you confirm = ?', ['If you do not confirm', 'If you confirm', 'When you confirm'], 0, 'unless.', 'grammar'),
    fi('We can accept ______ that you pay today. (provided)', ['provided'], 'provided that.', 'grammar'), mc('Most polite:', ['Would you consider a discount?', 'Give discount.', 'Discount now.'], 0, 'polite.', 'grammar'), or('If you book twenty rooms, we will offer ten percent off.', 'ترتيب الجملة.', 'grammar'), ma([['offer', 'عرض'], ['counteroffer', 'عرض مقابل'], ['terms', 'شروط'], ['compromise', 'حل وسط']], 'مفردات.', 'vocabulary'),
  ],
});
