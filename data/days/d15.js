import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 15, level: 'A1+', cat: 'Front Office',
  objectives: ['أستخدم in, on, at, next to, behind, between للأماكن', 'أشرح مكان حاجة في الفندق', 'أسأل وأجاوب Where is ...?', 'أدّي اتجاهات بسيطة للضيوف'],
  related: ['Prepositions of place', 'Directions', 'Hotel layout'],
  grammar: {
    titleAr: 'حروف الجر للأماكن',
    explAr: 'in = جوه حاجة (in the room)، on = فوق سطح أو دور (on the table, on the third floor)، at = نقطة محددة (at the door, at reception). وكمان: next to (جنب)، behind (ورا)، in front of (قدّام)، between (بين)، opposite (قبالة).',
    explEn: 'Use in for inside, on for surfaces and floors, at for a point or place, and next to / behind / in front of / between / opposite for relative position.',
    rules: ['in the lobby, in the room, in Cairo', 'on the table, on the second floor', 'at reception, at the door, at the entrance', 'next to = beside, behind ≠ in front of', 'between A and B, opposite = across from'],
    structure: 'Subject + be + preposition + place',
    positive: ['The gym is on the second floor.', 'The restaurant is next to the lift.', 'The bar is between the lobby and the pool.'],
    negative: ['The spa is not on the first floor.', 'It is not behind the hotel.', 'The key is not at reception.'],
    questions: ['Where is the pool?', 'Is the bar next to the lobby?', 'Is the spa opposite the gym?'],
    mistakes: [
      { wrong: 'The gym is in the second floor.', right: 'The gym is on the second floor.', noteAr: 'الأدوار مع on.' },
      { wrong: 'I am in reception.', right: 'I am at reception.', noteAr: 'نقطة/مكان خدمة: at.' },
      { wrong: 'The bar is between the lobby.', right: 'The bar is between the lobby and the pool.', noteAr: 'between محتاجة اتنين.' },
    ],
    hotel: ['Reception is at the entrance.', 'The restaurant is on the ground floor, next to the lift.', 'The spa is behind the pool.', 'The gift shop is opposite reception.'],
  },
  vocab: [
    ['next to', 'جنب', 'nekst tu', 'The bar is next to the lobby.', 'beside'], ['behind', 'ورا', 'bi-HYND', 'The spa is behind the pool.'], ['in front of', 'قدّام', 'in frunt uv', 'A taxi is in front of the hotel.'], ['between', 'بين', 'bi-TWEEN', 'It is between the gym and the spa.'], ['opposite', 'قبالة', 'OP-uh-zit', 'The shop is opposite reception.', 'across from'], ['on the left / right', 'ع الشمال / اليمين', 'on the left / ryt', 'Turn right, it is on the left.'],
    ['straight ahead', 'على طول', 'strayt uh-HED', 'Go straight ahead.'], ['entrance', 'المدخل', 'EN-truns', 'Reception is at the entrance.'], ['exit', 'مخرج', 'EG-zit', 'The fire exit is here.'], ['stairs', 'سلالم', 'stairz', 'The stairs are behind the lift.'], ['ground floor', 'الدور الأرضي', 'grownd flor', 'The restaurant is on the ground floor.'], ['corridor', 'ممر', 'KOR-i-dor', 'Room 204 is in this corridor.', 'hallway'],
  ],
  listen: {
    script: ['Guest: Excuse me, where is the spa?', 'Mina: It is on the first floor. Take the lift, turn left, and it is next to the gym.', 'Guest: And where is the restaurant?', 'Mina: It is on the ground floor, opposite reception.', 'Guest: Thank you. Is there a gift shop?', 'Mina: Yes, it is between the lobby and the restaurant.'],
    q: [mc('Where is the spa?', ['Ground floor', 'First floor', 'Roof'], 1, 'first floor.', 'listening'), mc('The spa is next to...', ['the gym', 'the pool', 'the bar'], 0, 'next to the gym.', 'listening'), mc('Where is the gift shop?', ['Between the lobby and the restaurant', 'Behind the pool', 'Next to the spa'], 0, 'between the lobby and the restaurant.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: Where is the restaurant?', 'Mina: It is on the ground floor. Go straight ahead and it is on your right.', 'Guest: Is it next to the bar?', 'Mina: Yes, it is.'],
    roleplay: 'رسم خريطة بسيطة لفندق (lobby, restaurant, spa, gym, pool) ووصّف لزميلك كل مكان بحروف الجر.',
    qa: [['Where is reception?', 'Reception is at the entrance.'], ['Where is your room?', 'It is on the ... floor.'], ['Is the lift next to the stairs?', 'Yes, it is.']],
    challenge: 'وصّف 8 أماكن في فندق أو بيتك بـ 8 حروف جر مختلفة.',
    pron: ['opposite', 'between', 'behind', 'corridor', 'entrance'],
    situations: ['ضيف تايه في الفندق', 'شرح خريطة الفندق في الـ orientation', 'إرشاد ضيف للمطعم'],
  },
  read: {
    title: 'A Walk Through the Hotel',
    text: 'You enter the hotel at the main entrance. Reception is straight ahead. The lobby is next to reception, and the lift is behind the lobby. The restaurant is on the ground floor, opposite reception. The spa and the gym are on the first floor. The gym is next to the spa. The pool is behind the hotel.',
    ar: 'بتدخل الفندق من المدخل الرئيسي. الاستقبال قدامك على طول. اللوبي جنب الاستقبال، والأسانسير ورا اللوبي. المطعم في الدور الأرضي قبالة الاستقبال. الـ spa والجيم في الدور الأول. الجيم جنب الـ spa. المسبح ورا الفندق.',
    vocab: ['enter', 'main', 'straight ahead'],
    q: [mc('Where is the lift?', ['Behind the lobby', 'Next to the pool', 'On the roof'], 0, 'behind the lobby.', 'reading'), fi('The gym is next to the ______.', ['spa'], 'next to the spa.', 'reading'), mc('Where is the pool?', ['Behind the hotel', 'Opposite reception', 'In the lobby'], 0, 'behind the hotel.', 'reading')],
  },
  write: [['Write directions from reception to the restaurant, spa and lift (5 sentences).', 'استخدم on, next to, opposite, behind.', 'The restaurant is on the ground floor, opposite reception. The lift is behind the lobby. The spa is on the first floor. The gym is next to the spa. The pool is behind the hotel.', ['next to', 'on']], ['Describe where your desk and 3 items are.', 'استخدم in / on / at / next to.', 'My desk is at reception. The computer is on the desk. The phone is next to the computer.', ['on', 'next to']]],
  quiz: [
    mc('The gym is ___ the second floor.', ['in', 'on', 'at'], 1, 'floor: on.', 'grammar'), mc('I am ___ reception.', ['at', 'on', 'between'], 0, 'at reception.', 'grammar'), mc('The shop is ___ reception. (across)', ['opposite', 'behind', 'between'], 0, 'opposite = قبالة.', 'grammar'),
    fi('The bar is ___ the lobby and the pool.', ['between'], 'between A and B.', 'grammar'), or('The spa is next to the gym.', 'ترتيب الجملة.', 'grammar'), ma([['behind', 'ورا'], ['next to', 'جنب'], ['in front of', 'قدّام'], ['stairs', 'سلالم']], 'مفردات.', 'vocabulary'),
  ],
});
