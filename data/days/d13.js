import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 13, level: 'A1+', cat: 'Hospitality & Hotel Operations',
  objectives: ['أستخدم a / an / the صح', 'أعرف إمتى مفيش article', 'أطلب حاجة بـ a / an', 'أوصف مكان في الفندق بـ the'],
  related: ['Articles', 'Nouns', 'Hotel items'],
  grammar: {
    titleAr: 'أدوات التعريف a / an / the',
    explAr: 'a / an بنستخدمهم لما نتكلم عن حاجة أول مرة أو أي حاجة من نوع (a room). the لما الحاجة معروفة لينا أو في الموقف (the manager). an قبل الحروف الصوتية (an hour, an elevator).',
    explEn: 'Use a/an for one non-specific thing, the for something specific or already known. No article for general plural or uncountable nouns.',
    rules: ['a + consonant sound: a room, a key', 'an + vowel sound: an apple, an hour', 'the: specific/known: the lobby, the manager', 'No article: I like coffee. Guests like breakfast.', 'the sun, the Nile (واحد في الوجود)'],
    structure: 'a/an + singular noun (first mention)   |   the + noun (known)',
    positive: ['I need a towel.', 'The towel is in the bathroom.', 'It is an expensive hotel.'],
    negative: ['I do not have a reservation.', 'There is not an elevator.', 'The room is not clean.'],
    questions: ['Do you have a room?', 'Is there an elevator?', 'Where is the pool?'],
    mistakes: [
      { wrong: 'I need towel.', right: 'I need a towel.', noteAr: 'اسم مفرد بيحتاج a.' },
      { wrong: 'She is a engineer.', right: 'She is an engineer.', noteAr: 'engineer بتبدأ بصوت حرف علة.' },
      { wrong: 'I like the coffee. (in general)', right: 'I like coffee.', noteAr: 'للكلام العام من غير the.' },
    ],
    hotel: ['We have a double room and a suite.', 'The suite is on the top floor.', 'Is there an elevator in the building?', 'The manager is in the lobby.'],
  },
  vocab: [
    ['room', 'غرفة', 'room', 'I need a room.'], ['key', 'مفتاح', 'kee', 'Here is the key.'], ['suite', 'جناح', 'sweet', 'We have a suite.'], ['lobby', 'اللوبي', 'LOB-ee', 'Wait in the lobby.'], ['elevator', 'أسانسير', 'EL-uh-vay-ter', 'There is an elevator.', 'lift'], ['bathroom', 'حمام', 'BATH-room', 'The bathroom is clean.'],
    ['pillow', 'مخدة', 'PIL-oh', 'I need an extra pillow.'], ['blanket', 'بطانية', 'BLANG-kit', 'Do you have a blanket?'], ['balcony', 'بلكونة', 'BAL-kuh-nee', 'The room has a balcony.'], ['view', 'إطلالة', 'vyoo', 'The room has a sea view.'], ['single / double room', 'غرفة فردي / مزدوج', 'SING-gul / DUB-ul room', 'A double room, please.'], ['expensive / cheap', 'غالي / رخيص', 'ik-SPEN-siv / cheep', 'The suite is expensive.'],
  ],
  listen: {
    script: ['Guest: Good evening. Do you have a room?', 'Mina: Yes. Do you want a single room or a double room?', 'Guest: A double room, please. Is there a balcony?', 'Mina: Yes, there is. The room has a sea view. There is an elevator near the lobby.', 'Guest: Great. I need an extra pillow.', 'Mina: No problem. The housekeeper brings a pillow.'],
    q: [mc('What room does the guest want?', ['Single', 'Double', 'Suite'], 1, 'A double room.', 'listening'), mc('What does the room have?', ['A balcony', 'A kitchen', 'A pool'], 0, 'balcony and sea view.', 'listening'), mc('What does the guest need?', ['A blanket', 'An extra pillow', 'A key'], 1, 'an extra pillow.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: I have a reservation for a double room.', 'Mina: Yes, sir. The room is on the fifth floor.', 'Guest: Is there an elevator?', 'Mina: Yes, the elevator is next to the lobby.'],
    roleplay: 'ضيف بيطلب غرفة. اسأله: single ولا double؟ وعرّفه على الأسانسير والبلكونة (a / an / the).',
    qa: [['Do you have a room?', 'Yes, we have a double room.'], ['Is there an elevator?', 'Yes, there is.'], ['Where is the lobby?', 'The lobby is on the ground floor.']],
    challenge: 'صوّر غرفتك (أو غرفة فندق) وقول 8 جمل: 4 بـ a/an و4 بـ the.',
    pron: ['an elevator', 'a balcony', 'the lobby', 'an hour', 'a suite'],
    situations: ['شرح غرفة لضيف', 'طلب حاجة للغرفة', 'تعريف مكان في الفندق'],
  },
  read: {
    title: 'A Nice Room',
    text: 'The hotel has a big lobby and an elevator. Our guest has a double room on the fifth floor. The room has a balcony and a sea view. In the bathroom there is a towel and a hair dryer. The guest needs an extra pillow. The housekeeper brings the pillow in ten minutes.',
    ar: 'الفندق فيه لوبي كبير وأسانسير. ضيفنا عنده غرفة مزدوجة في الدور الخامس. الغرفة فيها بلكونة وإطلالة على البحر. في الحمام فيه فوطة وسشوار. الضيف محتاج مخدة زيادة. موظفة الهاوس كيبينج بتجيب المخدة في عشر دقايق.',
    vocab: ['hair dryer', 'brings', 'big'],
    q: [mc('Which floor is the room on?', ['Third', 'Fifth', 'Tenth'], 1, 'fifth floor.', 'reading'), fi('The guest needs an extra ______.', ['pillow'], 'extra pillow.', 'reading'), mc('The room has a...', ['balcony', 'kitchen', 'garden'], 0, 'balcony and sea view.', 'reading')],
  },
  write: [['Describe a hotel room in 5 sentences (use a, an, the).', 'مثال: The room has a ...', 'The hotel has a lobby. The room has a balcony. There is an elevator. The bathroom has a towel. The room has a nice view.', ['a', 'the']], ['Write 3 requests a guest can make with a/an.', 'I need a / an ...', 'I need a towel. I need an extra pillow. I need a taxi.', ['I need']]],
  quiz: [
    mc('I need ___ umbrella.', ['a', 'an', 'the'], 1, 'umbrella بتبدأ بصوت حرف علة.', 'grammar'), mc('This is ___ best hotel in Cairo.', ['a', 'an', 'the'], 2, 'best مع the.', 'grammar'), mc('She is ___ manager.', ['a', 'an', 'the'], 0, 'مفرد عام: a.', 'grammar'),
    fi('There is ___ elevator in the hotel.', ['an'], 'an + elevator.', 'grammar'), mc('Which is correct?', ['I like the tea.', 'I like tea.', 'I like a tea.'], 1, 'كلام عام: من غير article.', 'grammar'), or('The manager is in the lobby.', 'ترتيب الجملة.', 'grammar'), ma([['balcony', 'بلكونة'], ['pillow', 'مخدة'], ['suite', 'جناح'], ['lobby', 'لوبي']], 'مفردات.', 'vocabulary'),
  ],
});
