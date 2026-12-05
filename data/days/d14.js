import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 14, level: 'A1+', cat: 'Hospitality & Hotel Operations',
  objectives: ['أكوّن الجمع المنتظم وغير المنتظم', 'أستخدم this / these / that / those', 'أقول There is / There are', 'أعدّ حاجات الغرفة والفندق'],
  related: ['Plural nouns', 'There is/are', 'This/These'],
  grammar: {
    titleAr: 'المفرد والجمع',
    explAr: 'الجمع العادي: نزوّد s (room → rooms). لو الكلمة بتنتهي بـ s, sh, ch, x نزوّد es (box → boxes). لو بتنتهي بـ consonant + y نغيّر y لـ ies (city → cities). وفيه جمع شاذ: man → men, child → children, person → people. There is مع المفرد، There are مع الجمع.',
    explEn: 'Add -s for most plurals, -es after s/sh/ch/x, -ies after consonant+y. Some plurals are irregular.',
    rules: ['room → rooms, key → keys', 'box → boxes, glass → glasses, dish → dishes', 'city → cities, party → parties (لكن day → days)', 'man → men, woman → women, child → children, person → people', 'There is a pool. / There are two pools. This/That = مفرد، These/Those = جمع'],
    structure: 'There is + singular   |   There are + plural',
    positive: ['There are 120 rooms.', 'These keys are for room 5.', 'There is one pool and two restaurants.'],
    negative: ['There are not any free rooms.', 'There is not a spa.', 'Those are not my bags.'],
    questions: ['How many rooms are there?', 'Is there a restaurant?', 'Are there any towels?'],
    mistakes: [
      { wrong: 'two room', right: 'two rooms', noteAr: 'بعد رقم أكبر من 1 لازم جمع.' },
      { wrong: 'There is three pools.', right: 'There are three pools.', noteAr: 'جمع: There are.' },
      { wrong: 'two persons', right: 'two people', noteAr: 'جمع person هو people.' },
    ],
    hotel: ['There are 120 rooms and 3 restaurants.', 'These keys are for the suites.', 'The hotel has 40 women and 60 men on staff.', 'Are there any extra towels?'],
  },
  vocab: [
    ['rooms', 'غرف', 'roomz', 'There are 120 rooms.'], ['keys', 'مفاتيح', 'keez', 'These keys are for room 5.'], ['bags', 'شنط', 'bagz', 'Those bags are heavy.', 'luggage'], ['boxes', 'صناديق / علب', 'BOK-siz', 'There are boxes in the store.'], ['dishes', 'أطباق', 'DISH-iz', 'The kitchen has many dishes.'], ['glasses', 'كاسات / نظارة', 'GLAS-iz', 'Two glasses of water.'],
    ['people', 'ناس', 'PEE-pul', 'Many people are in the lobby.'], ['men / women', 'رجال / نساء', 'men / WIM-in', 'Women and men work here.'], ['children', 'أطفال', 'CHIL-dren', 'The pool has a place for children.', 'kids'], ['floors', 'أدوار', 'florz', 'The hotel has 10 floors.'], ['towels', 'فوط', 'TOW-ulz', 'We need ten towels.'], ['cities', 'مدن', 'SIT-eez', 'Guests come from many cities.'],
  ],
  listen: {
    script: ['Manager: How many rooms are there on the fifth floor?', 'Mina: There are twenty rooms. There are two suites and eighteen double rooms.', 'Manager: Are there any free rooms?', 'Mina: Yes, there are three free rooms. Those keys are for rooms 501, 502 and 503.', 'Manager: Thank you. How many people are in the lobby?', 'Mina: There are about ten people.'],
    q: [mc('How many rooms are on the fifth floor?', ['12', '20', '30'], 1, 'twenty rooms.', 'listening'), mc('How many free rooms are there?', ['2', '3', '5'], 1, 'three free rooms.', 'listening'), mc('How many people are in the lobby?', ['About ten', 'About twenty', 'None'], 0, 'about ten people.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: How many restaurants are there?', 'Mina: There are three restaurants and one café.', 'Guest: Are there any children\'s activities?', 'Mina: Yes, there are. There is a kids\' pool.'],
    roleplay: 'ضيف بيسأل: How many ...? Are there any ...? عدّد له مرافق الفندق (rooms, restaurants, pools, floors).',
    qa: [['How many floors are there?', 'There are ... floors.'], ['Are there any restaurants?', 'Yes, there are ...'], ['How many people work here?', 'About ... people work here.']],
    challenge: 'عدّ 10 حاجات حواليك بالجمع الصح (There are three chairs...).',
    pron: ['boxes', 'glasses', 'people', 'children', 'cities'],
    situations: ['تعريف الفندق لضيف جديد', 'جرد الحاجات في المخزن', 'سؤال عن مرافق الفندق'],
  },
  read: {
    title: 'Our Hotel in Numbers',
    text: 'There are 120 rooms in our hotel. There are ten floors and two elevators. There are three restaurants, one café and two pools. Many people work here: 60 men and 40 women. Guests come from many countries, and many children visit in summer.',
    ar: 'فيه 120 غرفة في فندقنا. فيه عشر أدوار وأسانسيرين. فيه ثلاث مطاعم وكافيه واحد وحمامين سباحة. ناس كتير بتشتغل هنا: 60 رجل و40 ست. الضيوف بييجوا من بلاد كتير، وأطفال كتير بيزوروا في الصيف.',
    vocab: ['countries', 'visit', 'summer'],
    q: [mc('How many rooms are there?', ['100', '120', '200'], 1, '120 rooms.', 'reading'), fi('There are two ______ in the hotel.', ['pools', 'elevators'], 'two elevators / two pools.', 'reading'), mc('When do many children visit?', ['In winter', 'In summer', 'At night'], 1, 'in summer.', 'reading')],
  },
  write: [['Write 6 sentences about your hotel or workplace with There is / There are.', 'استخدم أرقام وجمع.', 'There are 100 rooms. There is a restaurant. There are two elevators. There is a pool. There are five floors. There are many people in the lobby.', ['There are', 'There is']], ['Change to plural: a key, a box, a city, a woman, a child.', 'اكتب الجمع.', 'keys, boxes, cities, women, children', ['keys', 'boxes']]],
  quiz: [
    mc('One box, two ___', ['boxs', 'boxes', 'boxies'], 1, 'box + es.', 'grammar'), mc('One city, three ___', ['citys', 'cities', 'cityes'], 1, 'y → ies.', 'grammar'), mc('There ___ 20 rooms.', ['is', 'are'], 1, 'جمع.', 'grammar'),
    fi('One child, two ___', ['children'], 'جمع شاذ.', 'grammar'), mc('Correct:', ['two person', 'two persons', 'two people'], 2, 'people.', 'grammar'), or('There are three restaurants in the hotel.', 'ترتيب الجملة.', 'grammar'), ma([['towels', 'فوط'], ['floors', 'أدوار'], ['keys', 'مفاتيح'], ['dishes', 'أطباق']], 'مفردات.', 'vocabulary'),
  ],
});
