import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 8, level: 'A1', cat: 'General Business English',
  objectives: ['أوصف روتيني اليومي بالترتيب', 'أستخدم get up, have breakfast, go to work', 'أستخدم then / after that / before', 'أسأل عن روتين زميل'],
  related: ['Daily routine', 'Time words', 'Sequence'],
  grammar: {
    titleAr: 'ترتيب الأحداث: first, then, after that',
    explAr: 'علشان تحكي يومك بالترتيب بنستخدم كلمات الربط: First, then, after that, finally. وبنستخدم الأفعال بالمضارع البسيط. كمان: before (قبل) و after (بعد) مع اسم أو فعل+ing.',
    explEn: 'Use sequence words (first, then, after that, finally) with the present simple to describe a routine.',
    rules: ['First, I get up at 6.', 'Then I have breakfast.', 'After that, I go to work.', 'Finally, I study English.', 'before / after + noun: before work, after lunch'],
    structure: 'Sequence word + subject + verb + time',
    positive: ['I get up at 6 o\'clock.', 'Then I take a shower.', 'After work I go home.'],
    negative: ['I do not eat breakfast at work.', 'She does not get up late.', 'We do not finish before 5.'],
    questions: ['What time do you get up?', 'What do you do after work?', 'Does he have lunch at 1?'],
    mistakes: [
      { wrong: 'I go to the work.', right: 'I go to work.', noteAr: 'go to work من غير the.' },
      { wrong: 'I am get up at 6.', right: 'I get up at 6.', noteAr: 'متستخدمش am مع الفعل العادي.' },
      { wrong: 'She have breakfast at 7.', right: 'She has breakfast at 7.', noteAr: 'have مع she تبقى has.' },
    ],
    hotel: ['First, I check the arrivals list.', 'Then I prepare the welcome drinks.', 'After that, I greet the guests.', 'Finally, I update the system.'],
  },
  vocab: [
    ['get up', 'يصحى', 'get up', 'I get up at 6.', 'wake up'], ['take a shower', 'يستحمى', 'tayk uh SHOW-er', 'I take a shower at 6:30.'], ['have breakfast', 'يفطر', 'hav BREK-fust', 'I have breakfast at 7.'],
    ['go to work', 'يروح الشغل', 'goh tu wurk', 'I go to work by bus.'], ['have lunch', 'يتغدى', 'hav lunch', 'We have lunch at 2.'], ['go home', 'يروح البيت', 'goh hohm', 'I go home at 5.'],
    ['have dinner', 'يتعشى', 'hav DIN-er', 'I have dinner at 8.'], ['go to bed', 'ينام', 'goh tu bed', 'I go to bed at 11.'], ['then', 'بعدين', 'then', 'Then I go to work.'],
    ['after that', 'بعد كده', 'AF-ter that', 'After that, I study.'], ['finally', 'أخيرًا', 'FY-nuh-lee', 'Finally, I sleep.'], ['early / late', 'بدري / متأخر', 'UR-lee / layt', 'I get up early.'],
  ],
  listen: {
    script: ['Guest: What is your day like, Mina?', 'Mina: First, I get up at six. Then I have breakfast.', 'Mina: After that, I go to work by bus. I start at eight.', 'Guest: And after work?', 'Mina: I have dinner and I study English. Finally, I go to bed at eleven.'],
    q: [mc('What time does Mina get up?', ['5', '6', '8'], 1, 'I get up at six.', 'listening'), mc('How does Mina go to work?', ['By bus', 'By car', 'On foot'], 0, 'by bus.', 'listening'), mc('What does Mina do after dinner?', ['Watches TV', 'Studies English', 'Works'], 1, 'I study English.', 'listening')],
  },
  speak: {
    dialogue: ['Omar: What time do you get up?', 'Mina: I get up at six. And you?', 'Omar: I get up at seven. Then I go to work.', 'Mina: Do you have breakfast at work?', 'Omar: Yes, I do.'],
    roleplay: 'اسأل زميل عن يومه من الصبح لحد النوم باستخدام What time do you ...? وبعدين بدّل.',
    qa: [['What time do you get up?', 'I get up at ...'], ['What do you do after work?', 'After work I ...'], ['Do you have lunch at work?', 'Yes, I do. / No, I do not.']],
    challenge: 'احكي يومك كله في 60 ثانية: First, then, after that, finally (8 جمل على الأقل).',
    pron: ['breakfast', 'shower', 'finally', 'lunch', 'early'],
    situations: ['تعريف زميل جديد بجدول الشغل', 'سؤال ضيف عن خطته لليوم', 'حوار في أستراحة الغدا'],
  },
  read: {
    title: "Mina's Routine",
    text: 'Mina gets up at 6 a.m. First, he takes a shower. Then he has breakfast. After that, he goes to work by bus. He starts at 8 and finishes at 4. After work he goes home and has dinner. In the evening he studies English for one hour. Finally, he goes to bed at 11.',
    ar: 'مينا بيصحى 6 الصبح. أول حاجة بياخد شاور. بعدين بيفطر. بعد كده بيروح الشغل بالأتوبيس. بيبدأ 8 وبيخلص 4. بعد الشغل بيروح البيت ويتعشى. بالليل بيذاكر إنجليزي ساعة. وأخيرًا بينام 11.',
    vocab: ['evening', 'for one hour', 'by bus'],
    q: [mc('When does Mina finish work?', ['At 4', 'At 8', 'At 11'], 0, 'finishes at 4.', 'reading'), fi('He studies English for one ______.', ['hour'], 'for one hour.', 'reading'), mc('What does he do first?', ['Has breakfast', 'Takes a shower', 'Goes to work'], 1, 'First, he takes a shower.', 'reading')],
  },
  write: [['Write your daily routine in 6 sentences (First, then, after that, finally).', 'استخدم الوقت مع at.', 'First, I get up at 6. Then I have breakfast. After that, I go to work. I finish at 4. Then I study English. Finally, I go to bed at 11.', ['First', 'Then']], ['Write 3 questions about a colleague\'s routine.', 'ابدأ بـ What time / What do you do.', 'What time do you get up? What do you do after work? Do you have lunch at work?', ['What']]],
  quiz: [
    mc('She ___ breakfast at 7.', ['have', 'has', 'having'], 1, 'she + has.', 'grammar'), mc('I go ___ work at 8.', ['to', 'at', 'in'], 0, 'go to work.', 'grammar'), fi('First, I get ___ at 6.', ['up'], 'get up.', 'grammar'),
    mc('Which comes first?', ['Finally', 'First', 'After that'], 1, 'First = الأول.', 'grammar'), or('What time do you get up?', 'ترتيب السؤال.', 'grammar'), ma([['get up', 'يصحى'], ['have lunch', 'يتغدى'], ['go to bed', 'ينام'], ['early', 'بدري']], 'مفردات.', 'vocabulary'),
  ],
});
