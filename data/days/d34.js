import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 34, level: 'B1', cat: 'Housekeeping',
  objectives: ['أصف شغل الهاوس كيبينج وأدواته', 'أستخدم Present Continuous للحاجة اللي بتحصل دلوقتي', 'أتعامل مع طلبات الضيف الخاصة بالغرفة', 'أستخدم some / any / enough'],
  related: ['Housekeeping', 'Present Continuous', 'Room requests'],
  grammar: {
    titleAr: 'Present Continuous والكميات (some / any / enough)',
    explAr: 'am/is/are + verb-ing للحاجة اللي بتحصل دلوقتي (The maid is cleaning room 305). some في الإثبات، any في النفي والسؤال، enough يعني كفاية.',
    explEn: 'Use the present continuous for actions happening now. Use some in positive sentences and any in negatives and questions.',
    rules: ['She is cleaning the room now.', 'They are changing the sheets.', 'We do not have any extra pillows.', 'Do you have any towels? / I need some towels.', 'There are enough towels.'],
    structure: 'Subject + am/is/are + verb-ing',
    positive: ['The maid is making the bed.', 'We are bringing some towels.', 'Housekeeping is cleaning the corridor.'],
    negative: ['The room is not being cleaned.', 'We do not have any blankets left.', 'There are not enough pillows.'],
    questions: ['Is the room being cleaned now?', 'Do you need any extra towels?', 'Are there enough sheets?'],
    mistakes: [
      { wrong: 'She cleaning the room.', right: 'She is cleaning the room.', noteAr: 'لازم is.' },
      { wrong: 'I need any towels.', right: 'I need some towels.', noteAr: 'some في الإثبات.' },
      { wrong: 'We are have a problem.', right: 'We have a problem.', noteAr: 'have هنا مش بتتحط -ing.' },
    ],
    hotel: ['Housekeeping is cleaning your room now.', 'I will bring some extra pillows.', 'Do you need any more towels?', 'Your room will be ready in twenty minutes.'],
  },
  vocab: [
    ['linen', 'مفروشات (ملايات ومناشف)', 'LIN-in', 'The linen is changed daily.'], ['sheet', 'ملاية', 'sheet', 'We change the sheets every day.'], ['pillow', 'مخدة', 'PIL-oh', 'Do you want an extra pillow?'], ['blanket', 'بطانية', 'BLANG-kit', 'I will bring a blanket.'], ['vacuum', 'يكنس بالمكنسة', 'VAK-yoom', 'She is vacuuming the carpet.'], ['trolley', 'عربية الخدمة', 'TROL-ee', 'The trolley carries cleaning supplies.'],
    ['turn-down service', 'خدمة تجهيز الغرفة للنوم', 'turn-down SUR-vis', 'Turn-down service starts at 6 p.m.'], ['do not disturb', 'عدم الإزعاج', 'doo not dis-TURB', 'The sign says do not disturb.'], ['amenities', 'مستلزمات الغرفة (صابون، شامبو)', 'uh-MEN-i-teez', 'We replace the amenities daily.'], ['laundry', 'المغسلة', 'LAWN-dree', 'The laundry returns clothes tomorrow.'], ['spotless', 'نظيف جدًا', 'SPOT-lis', 'The room is spotless.'], ['lost and found', 'المفقودات', 'lost and fownd', 'Please ask lost and found.'],
  ],
  listen: {
    script: ['Guest: Hello, can someone clean my room?', 'Mina: Of course. Housekeeping is cleaning the fifth floor now. Someone will come in twenty minutes.', 'Guest: I also need some extra pillows. And do you have any slippers?', 'Mina: I will send two pillows and some slippers. Is there anything else?', 'Guest: No, that is enough. Thank you.'],
    q: [mc('How long until someone comes?', ['Twenty minutes', 'Two hours', 'Ten minutes'], 0, 'twenty minutes.', 'listening'), mc('What does the guest need?', ['Pillows and slippers', 'Towels', 'A blanket'], 0, 'pillows and slippers.', 'listening'), mc('Which floor is being cleaned?', ['Fifth', 'First', 'Tenth'], 0, 'fifth.', 'listening')],
  },
  speak: {
    dialogue: ['Maid: Housekeeping. May I come in?', 'Guest: Yes, please. I need some more towels.', 'Maid: Of course. I am bringing them now.', 'Guest: Thank you. Do you have any shampoo?', 'Maid: Yes, I will bring some.'],
    roleplay: 'انت مشرف هاوس كيبينج. ضيف بيطلب حاجات كتير. استخدم is cleaning / some / any ورد بأدب.',
    qa: [['What is housekeeping doing now?', 'They are cleaning the rooms on the third floor.'], ['Do you need any extra towels?', 'Yes, I need some, please.'], ['Is the room ready?', 'Not yet. It is being cleaned.']],
    challenge: 'صف 6 حاجات بتحصل دلوقتي في الفندق بـ Present Continuous.',
    pron: ['linen', 'pillow', 'blanket', 'vacuum', 'spotless'],
    situations: ['ضيف طلب فوط زيادة', 'الغرفة لسه بتتنضف', 'شرح خدمة turn-down'],
  },
  read: {
    title: 'A Day in Housekeeping',
    text: 'Housekeeping starts at 8 a.m. Maids collect supplies from the store and load their trolleys with linen and amenities. They follow a checklist for each room: change the sheets, clean the bathroom, vacuum the carpet and check for broken items. A supervisor inspects some rooms to make sure they are spotless. If a guest leaves a Do Not Disturb sign, the maid does not enter. Lost items are sent to lost and found.',
    ar: 'الهاوس كيبينج بيبدأ 8 الصبح. العاملات بيستلموا المستلزمات من المخزن ويحمّلوا العربيات بالملايات والمستلزمات. بيمشوا على قايمة لكل غرفة: تغيير الملايات وتنضيف الحمام وكنس السجادة وفحص الحاجات المكسورة. المشرف بيفتّش على بعض الغرف علشان يتأكد إنها نضيفة جدًا. لو الضيف حاطط علامة عدم الإزعاج العاملة مبتدخلش. الحاجات المفقودة بتروح للمفقودات.',
    vocab: ['collect', 'checklist', 'inspect'],
    q: [mc('When does housekeeping start?', ['8 a.m.', '12 p.m.', '6 p.m.'], 0, '8 a.m.', 'reading'), fi('The supervisor ______ some rooms.', ['inspects'], 'inspects.', 'reading'), mc('What happens with a Do Not Disturb sign?', ['The maid does not enter', 'The maid enters', 'The guest leaves'], 0, 'does not enter.', 'reading')],
  },
  write: [['Write 5 sentences about what housekeeping is doing now.', 'Present Continuous.', 'The maid is cleaning room 305. Another maid is changing the sheets. The supervisor is checking the corridor. They are bringing some towels.', ['is', 'are']], ['Write a note to a guest about turn-down service.', '3 جمل.', 'Dear guest, turn-down service starts at 6 p.m. If you do not want it, please hang the sign on your door. Housekeeping', ['turn-down']]],
  quiz: [
    mc('She ___ the room now.', ['is cleaning', 'cleans', 'clean'], 0, 'now = continuous.', 'grammar'), mc('I need ___ towels. (positive)', ['some', 'any', 'enough of'], 0, 'some.', 'grammar'), mc('Do you have ___ pillows?', ['any', 'some', 'a'], 0, 'any في السؤال.', 'grammar'),
    fi('They are ______ (change) the sheets.', ['changing'], 'verb-ing.', 'grammar'), mc('We do not have ___ blankets.', ['any', 'some', 'a lot'], 0, 'any في النفي.', 'grammar'), or('Housekeeping is cleaning the rooms.', 'ترتيب الجملة.', 'grammar'), ma([['linen', 'مفروشات'], ['pillow', 'مخدة'], ['trolley', 'عربية الخدمة'], ['spotless', 'نظيف جدًا']], 'مفردات.', 'vocabulary'),
  ],
});
