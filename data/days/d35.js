import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 35, level: 'B1', cat: 'Food & Beverage',
  objectives: ['آخد order من ضيف بإنجليزي', 'أستخدم countable و uncountable nouns', 'أوصف أكل وأقترح', 'أتعامل مع حساسية الأكل'],
  related: ['Restaurant', 'Countable nouns', 'Allergies'],
  grammar: {
    titleAr: 'Countable و Uncountable: much / many / a lot of',
    explAr: 'Countable ممكن تعدّه (one table, two plates). Uncountable مينفعش (water, rice, juice). many مع countable و much مع uncountable، و a lot of مع الاتنين. في السؤال والنفي: How many plates? / How much water?',
    explEn: 'Use many with countable nouns and much with uncountable nouns. A lot of works with both.',
    rules: ['How many guests? / How much rice?', 'There are many tables.', 'There is not much time.', 'a lot of = كتير (الاتنين)', 'a glass of water, a piece of cake (وحدات للـ uncountable)'],
    structure: 'many + plural | much + uncountable | a lot of + both',
    positive: ['We have a lot of fish today.', 'There are many vegetarian dishes.', 'I would like a glass of water.'],
    negative: ['We do not have many tables.', 'There is not much sugar.', 'I do not eat much meat.'],
    questions: ['How many people are in your group?', 'How much does the set menu cost?', 'Would you like any dessert?'],
    mistakes: [
      { wrong: 'How much guests?', right: 'How many guests?', noteAr: 'guests = countable.' },
      { wrong: 'two waters', right: 'two glasses of water', noteAr: 'water uncountable.' },
      { wrong: 'many rice', right: 'a lot of rice', noteAr: 'rice uncountable.' },
    ],
    hotel: ['How many people are in your party?', 'Would you like a glass of water?', 'Do you have any food allergies?', 'Our chef can prepare a vegetarian dish.'],
  },
  vocab: [
    ['menu', 'قايمة الطعام', 'MEN-yoo', 'May I see the menu?'], ['starter', 'مقبلات', 'START-er', 'I will have a soup as a starter.'], ['main course', 'الطبق الرئيسي', 'mayn kors', 'The main course is grilled fish.'], ['dessert', 'حلو', 'di-ZURT', 'Would you like a dessert?'], ['allergy', 'حساسية', 'AL-er-jee', 'I have a nut allergy.'], ['vegetarian', 'نباتي', 'vej-i-TAIR-ee-un', 'We have vegetarian options.'],
    ['waiter / waitress', 'جرسون / جرسونة', 'WAY-ter', 'The waiter takes the order.'], ['order', 'طلب / يطلب', 'OR-der', 'May I take your order?'], ['recommend', 'ينصح / يرشّح', 'rek-uh-MEND', 'I recommend the grilled fish.'], ['bill / check', 'الحساب', 'bil / chek', 'Could I have the bill, please?'], ['tip / service charge', 'بقشيش / رسوم الخدمة', 'tip / SUR-vis charj', 'Service charge is included.'], ['reservation for', 'حجز لـ', 'rez-er-VAY-shun for', 'A table for four.'],
  ],
  listen: {
    script: ['Waiter: Good evening. A table for how many?', 'Guest: Two, please.', 'Waiter: Here is the menu. Do you have any allergies?', 'Guest: Yes, I cannot eat nuts.', 'Waiter: Thank you. I recommend the grilled fish. It has no nuts. Would you like a starter?', 'Guest: I will have the soup, and then the fish. And a glass of water.'],
    q: [mc('How many people are in the party?', ['Two', 'Four', 'One'], 0, 'two.', 'listening'), mc('What allergy does the guest have?', ['Nuts', 'Fish', 'Milk'], 0, 'nuts.', 'listening'), mc('What does the guest order as a starter?', ['Soup', 'Salad', 'Cake'], 0, 'soup.', 'listening')],
  },
  speak: {
    dialogue: ['Waiter: May I take your order?', 'Guest: Yes, I would like the chicken, please.', 'Waiter: Would you like any vegetables with it?', 'Guest: Yes, some, please. And a lot of water.', 'Waiter: Certainly.'],
    roleplay: 'انت جرسون. استقبل طاولة لـ 3، اسأل عن الحساسية، رشّح أطباق، خد الطلب، ودّي الحساب.',
    qa: [['How many people are in your group?', 'There are four of us.'], ['Do you have any allergies?', 'Yes, I am allergic to nuts.'], ['What do you recommend?', 'I recommend the grilled fish.']],
    challenge: 'خد order كامل (starter, main, dessert, drinks) واسأل عن الحساسية بـ How many / How much.',
    pron: ['allergy', 'vegetarian', 'dessert', 'recommend', 'menu'],
    situations: ['أخذ طلب', 'ضيف عنده حساسية', 'طلب الحساب'],
  },
  read: {
    title: 'Food and Beverage Service',
    text: 'The food and beverage department runs the restaurants, the bar, room service and banquets. The service starts with a warm welcome. The waiter asks how many people are in the group, shows the menu and asks about allergies. Safety is very important: a wrong answer about nuts can be dangerous, so a waiter checks with the chef when he is not sure. After the meal, the waiter brings the bill and thanks the guests.',
    ar: 'قسم الأغذية والمشروبات بيدير المطاعم والبار وخدمة الغرف والحفلات. الخدمة بتبدأ بترحيب دافي. الجرسون بيسأل كام شخص، ويوري المنيو ويسأل عن الحساسية. السلامة مهمة جدًا: إجابة غلط عن المكسرات ممكن تبقى خطر، فالجرسون بيسأل الشيف لو مش متأكد. بعد الأكل بيجيب الحساب ويشكر الضيوف.',
    vocab: ['banquet', 'dangerous', 'sure'],
    q: [mc('What does a waiter do if he is not sure about an allergy?', ['Asks the chef', 'Guesses', 'Ignores'], 0, 'asks the chef.', 'reading'), fi('The waiter shows the ______.', ['menu'], 'menu.', 'reading'), mc('What does F&B run?', ['Restaurants and bar', 'Only parking', 'Only rooms'], 0, 'restaurants and bar.', 'reading')],
  },
  write: [['Write a short dialogue: a waiter takes an order.', '6 سطور.', 'Waiter: May I take your order? Guest: I would like the soup and the chicken. Waiter: Any vegetables? Guest: Some, please. Waiter: Anything to drink? Guest: A glass of water.', ['order', 'would like']], ['Write 5 sentences with much / many / a lot of about a restaurant.', 'countable / uncountable.', 'There are many tables. We have a lot of fish. There is not much time. How many guests are coming?', ['many', 'much', 'a lot of']]],
  quiz: [
    mc('How ___ guests are there?', ['many', 'much', 'a lot'], 0, 'guests countable.', 'grammar'), mc('How ___ water do you need?', ['much', 'many', 'few'], 0, 'water uncountable.', 'grammar'), mc('Which is correct?', ['two glasses of water', 'two waters of glass', 'two water'], 0, 'glasses of water.', 'grammar'),
    fi('There are ______ tables. (كتير)', ['many', 'a lot of'], 'many / a lot of.', 'grammar'), mc('I do not eat ___ meat.', ['much', 'many', 'a few'], 0, 'meat uncountable.', 'grammar'), or('May I take your order?', 'ترتيب السؤال.', 'grammar'), ma([['allergy', 'حساسية'], ['starter', 'مقبلات'], ['dessert', 'حلو'], ['recommend', 'يرشّح']], 'مفردات.', 'vocabulary'),
  ],
});
