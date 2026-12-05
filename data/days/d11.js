import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 11, level: 'A1+', cat: 'Customer Service & Guest Relations',
  objectives: ['أسأل بـ What, Where, When, Who, Why, How', 'أكوّن سؤال WH بالترتيب الصح', 'أرد على أسئلة الضيوف', 'أستخدم How much / How many'],
  related: ['WH questions', 'Guest questions', 'How much / How many'],
  grammar: {
    titleAr: 'أسئلة WH',
    explAr: 'أسئلة WH بتبدأ بكلمة سؤال: What (إيه)، Where (فين)، When (إمتى)، Who (مين)، Why (ليه)، How (إزاي). الترتيب: كلمة السؤال + do/does (أو am/is/are) + الفاعل + الفعل.',
    explEn: 'WH questions begin with a question word, then do/does or be, then the subject and the verb.',
    rules: ['What time does breakfast start?', 'Where is the gym? (to be: Where + is + subject)', 'Who is the manager?', 'Why do you study English?', 'How much is the room? / How many guests are there?'],
    structure: 'WH-word + do/does + subject + verb?   |   WH-word + am/is/are + subject?',
    positive: ['Breakfast starts at 6:30.', 'The gym is on the 2nd floor.', 'The manager is Mr. Adel.'],
    negative: ['I do not know where the gym is.', 'He does not know the price.', 'We do not know why.'],
    questions: ['When does the spa open?', 'Where do you work?', 'How much is a double room?'],
    mistakes: [
      { wrong: 'Where you work?', right: 'Where do you work?', noteAr: 'لازم do بعد كلمة السؤال.' },
      { wrong: 'What time does breakfast starts?', right: 'What time does breakfast start?', noteAr: 'بعد does الفعل من غير s.' },
      { wrong: 'How many money?', right: 'How much money?', noteAr: 'money مش بتتعد، فنقول How much.' },
    ],
    hotel: ['What time is check-out?', 'Where is the restaurant?', 'How much is the airport transfer?', 'Who do I call for room service?'],
  },
  vocab: [
    ['what', 'إيه', 'wot', 'What is your name?'], ['where', 'فين', 'wair', 'Where is the lift?'], ['when', 'إمتى', 'wen', 'When does it open?'], ['who', 'مين', 'hoo', 'Who is the manager?'], ['why', 'ليه', 'wy', 'Why are you late?'], ['how', 'إزاي', 'how', 'How can I help you?'],
    ['how much', 'بكام / كمية', 'how much', 'How much is the room?'], ['how many', 'كام (عدد)', 'how MEN-ee', 'How many nights?'], ['price', 'السعر', 'prys', 'What is the price?', 'cost'], ['floor', 'دور', 'flor', 'It is on the third floor.'],
    ['lift / elevator', 'أسانسير', 'lift / EL-uh-vay-ter', 'The lift is on the left.'], ['reception', 'الاستقبال', 'ri-SEP-shun', 'Reception is open 24 hours.'],
  ],
  listen: {
    script: ['Guest: Excuse me. Where is the restaurant?', 'Mina: It is on the ground floor, next to the lift.', 'Guest: What time does it open?', 'Mina: It opens at six thirty.', 'Guest: How much is breakfast?', 'Mina: It is free for guests. Who is your room number, please?', 'Guest: Room 215.'],
    q: [mc('Where is the restaurant?', ['Ground floor', 'Second floor', 'Roof'], 0, 'ground floor.', 'listening'), mc('How much is breakfast for guests?', ['$10', 'Free', '$20'], 1, 'free for guests.', 'listening'), mc('What is the guest\'s room number?', ['125', '215', '512'], 1, 'Room 215.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: Where is the gym?', 'Mina: It is on the second floor.', 'Guest: When does it open?', 'Mina: It opens at six.', 'Guest: How much is it?', 'Mina: It is free for guests.'],
    roleplay: 'انت ضيف جديد: اسأل الريسبشن 5 أسئلة بـ What / Where / When / How much / Who. بعدين بدّل الأدوار.',
    qa: [['Where do you work?', 'I work at the ... hotel.'], ['Why do you study English?', 'I study English for my job.'], ['How many languages do you speak?', 'I speak two languages.']],
    challenge: 'اسأل 10 أسئلة WH مختلفة عن الفندق بصوت عالي من غير ما تبص (واحد لكل كلمة سؤال + أسئلة زيادة).',
    pron: ['where', 'when', 'why', 'much', 'many'],
    situations: ['ضيف بيسأل عن الخدمات', 'مقابلة توظيف: أسئلة عن الخبرة', 'اتصال بالاستعلامات'],
  },
  read: {
    title: 'Questions at the Front Desk',
    text: 'Many guests ask the same questions. Where is the restaurant? It is on the ground floor. What time is check-out? It is at 12. How much is a taxi to the airport? It is about 300 pounds. Who is the manager? Mr. Adel is the manager. Why is the pool closed? It is closed for cleaning.',
    ar: 'ضيوف كتير بيسألوا نفس الأسئلة. فين المطعم؟ في الدور الأرضي. الـ check-out الساعة كام؟ الساعة 12. بكام التاكسي للمطار؟ حوالي 300 جنيه. مين المدير؟ الأستاذ عادل هو المدير. ليه المسبح مقفول؟ مقفول للتنضيف.',
    vocab: ['ask', 'pounds', 'cleaning'],
    q: [mc('Where is the restaurant?', ['Ground floor', 'Roof', 'Basement'], 0, 'on the ground floor.', 'reading'), fi('The taxi is about ___ pounds.', ['300', 'three hundred'], 'about 300 pounds.', 'reading'), mc('Why is the pool closed?', ['For cleaning', 'For a party', 'It is night'], 0, 'closed for cleaning.', 'reading')],
  },
  write: [['Write 6 WH questions a guest can ask at the hotel.', 'استخدم 6 كلمات سؤال مختلفة.', 'What time is breakfast? Where is the spa? When does the pool close? Who is the manager? Why is the lift closed? How much is the taxi?', ['What', 'Where']], ['Answer 3 of your questions in full sentences.', 'جاوب بجملة كاملة.', 'Breakfast is at 6:30. The spa is on the second floor. The pool closes at 8.', ['is']]],
  quiz: [
    mc('___ is the gym? (place)', ['What', 'Where', 'Who'], 1, 'Where للمكان.', 'grammar'), mc('___ is the manager? (person)', ['Who', 'When', 'How'], 0, 'Who للشخص.', 'grammar'), mc('___ does the spa open?', ['When', 'Who', 'How many'], 0, 'When للوقت.', 'grammar'),
    fi('How ___ is the room? (price)', ['much'], 'How much للسعر.', 'grammar'), mc('Correct question:', ['Where you work?', 'Where do you work?', 'Where does you work?'], 1, 'Where do you work?', 'grammar'), or('What time does breakfast start?', 'ترتيب السؤال.', 'grammar'), ma([['where', 'فين'], ['when', 'إمتى'], ['why', 'ليه'], ['who', 'مين']], 'كلمات السؤال.', 'vocabulary'),
  ],
});
