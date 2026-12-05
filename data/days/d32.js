import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 32, level: 'B1', cat: 'Hospitality',
  objectives: ['أعدّد أقسام الفندق ووظايفها', 'أستخدم Present Simple Passive للوصف', 'أشرح مين مسؤول عن إيه', 'أوجّه ضيف للقسم الصح'],
  related: ['Departments', 'Passive voice', 'Responsibilities'],
  grammar: {
    titleAr: 'Passive Voice (المبني للمجهول) في Present Simple',
    explAr: 'بنستخدم am/is/are + past participle لما الفعل أهم من الفاعل: Rooms are cleaned every day. مش لازم نقول مين عمل. لو عايز تقول مين: by (The rooms are cleaned by housekeeping).',
    explEn: 'Use the passive when the action is more important than who does it.',
    rules: ['Rooms are cleaned every day.', 'Bills are prepared by the front office.', 'Negative: is not / are not + past participle', 'Question: Are rooms cleaned daily?', 'by + الفاعل (اختياري)'],
    structure: 'Object + am/is/are + past participle (+ by agent)',
    positive: ['Breakfast is served at 7.', 'Guests are welcomed at the front desk.', 'Meals are prepared in the kitchen.'],
    negative: ['The spa is not opened at night.', 'Pets are not allowed.', 'Rooms are not cleaned before 9.'],
    questions: ['Is breakfast included?', 'Are towels changed every day?', 'Who is the invoice sent to?'],
    mistakes: [
      { wrong: 'Rooms clean every day.', right: 'Rooms are cleaned every day.', noteAr: 'لازم are + past participle.' },
      { wrong: 'Breakfast is serve at 7.', right: 'Breakfast is served at 7.', noteAr: 'served مش serve.' },
      { wrong: 'The bill is prepare by the cashier.', right: 'The bill is prepared by the cashier.', noteAr: 'past participle.' },
    ],
    hotel: ['Breakfast is served from 7 to 10.', 'Luggage is carried by the bellman.', 'Your room is cleaned every morning.', 'Reservations are managed by the front office.'],
  },
  vocab: [
    ['department', 'قسم', 'di-PART-ment', 'Each department has a manager.'], ['front office', 'المكتب الأمامي (الاستقبال)', 'frunt OF-is', 'The front office handles check-in.'], ['housekeeping', 'التدبير الفندقي (النظافة)', 'HOWS-kee-ping', 'Housekeeping cleans the rooms.'], ['food and beverage', 'الأغذية والمشروبات', 'food and BEV-rij', 'Food and beverage runs the restaurants.'], ['engineering', 'الصيانة / الهندسة', 'en-ji-NEER-ing', 'Engineering fixes the air conditioning.'], ['human resources', 'الموارد البشرية', 'HYOO-mun REE-sors', 'Human resources hires staff.'],
    ['sales and marketing', 'المبيعات والتسويق', 'saylz and MAR-ki-ting', 'Sales and marketing promotes the hotel.'], ['security', 'الأمن', 'si-KYOOR-i-tee', 'Security protects guests.'], ['responsible for', 'مسؤول عن', 'ri-SPON-si-bul for', 'He is responsible for training.'], ['report to', 'يتبع / يرفع تقرير لـ', 'ri-PORT too', 'I report to the manager.'], ['staff', 'الموظفين', 'staf', 'The staff are friendly.'], ['supervisor', 'مشرف', 'SOO-per-vy-zer', 'The supervisor checks the rooms.'],
  ],
  listen: {
    script: ['Guest: Excuse me, my air conditioning is not working.', 'Mina: I am sorry. Engineering is responsible for that. I will call them now.', 'Guest: Also, my towels were not changed.', 'Mina: Towels are changed by housekeeping every day. I will ask them to come.', 'Guest: Thank you. And where is breakfast served?', 'Mina: Breakfast is served in the main restaurant from 7 to 10.'],
    q: [mc('Who fixes the air conditioning?', ['Engineering', 'Housekeeping', 'Security'], 0, 'engineering.', 'listening'), mc('Who changes the towels?', ['Housekeeping', 'The chef', 'The guest'], 0, 'housekeeping.', 'listening'), mc('When is breakfast served?', ['7 to 10', '10 to 12', '5 to 7'], 0, '7 to 10.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: Who do I ask about a lost key?', 'Mina: The front office will help you.', 'Guest: And who cleans the room?', 'Mina: Rooms are cleaned by housekeeping every morning.'],
    roleplay: 'ضيف بيسأل عن 4 مشاكل مختلفة. وجّهه لكل قسم بـ is responsible for وبجملة passive.',
    qa: [['Which department do you work in?', 'I work in the front office.'], ['Who is responsible for the kitchen?', 'The food and beverage department.'], ['Who do you report to?', 'I report to the front office manager.']],
    challenge: 'اشرح 6 أقسام: كل قسم بجملة Passive وجملة responsible for.',
    pron: ['department', 'housekeeping', 'engineering', 'responsible', 'supervisor'],
    situations: ['توجيه ضيف للقسم الصح', 'شرح هيكل الفندق لموظف جديد', 'تقديم قسمك'],
  },
  read: {
    title: 'How a Hotel Works',
    text: 'A hotel is divided into departments. The front office welcomes guests and manages reservations. Rooms are cleaned by housekeeping. Meals are prepared and served by food and beverage. Engineering is responsible for repairs. Security protects guests and staff. Human resources recruits and trains employees, and sales and marketing promotes the hotel. Every department reports to the general manager through its own manager.',
    ar: 'الفندق مقسّم لأقسام. الاستقبال بيرحب بالضيوف ويدير الحجوزات. الغرف بتتنضف على إيد الهاوس كيبينج. الوجبات بتتحضّر وتتقدّم من قسم الأغذية والمشروبات. الصيانة مسؤولة عن الإصلاحات. الأمن بيحمي الضيوف والموظفين. الموارد البشرية بتوظّف وتدرّب، والمبيعات والتسويق بتروّج للفندق. كل قسم بيرفع تقارير للمدير العام من خلال مديره.',
    vocab: ['divided', 'repairs', 'recruits'],
    q: [mc('Who cleans the rooms?', ['Housekeeping', 'Engineering', 'Sales'], 0, 'housekeeping.', 'reading'), fi('Engineering is responsible for ______.', ['repairs'], 'repairs.', 'reading'), mc('Who promotes the hotel?', ['Sales and marketing', 'Security', 'Front office'], 0, 'sales and marketing.', 'reading')],
  },
  write: [['Write 5 passive sentences about your hotel (rooms, meals, bills).', 'am/is/are + past participle.', 'Rooms are cleaned every day. Breakfast is served at 7. Bills are prepared by the front office. Luggage is carried by the bellman.', ['are', 'is']], ['Write a short description of 3 departments.', 'استخدم responsible for.', 'Housekeeping is responsible for cleaning. Engineering is responsible for repairs. Security is responsible for safety.', ['responsible for']]],
  quiz: [
    mc('Rooms ___ every day.', ['are cleaned', 'clean', 'is cleaned'], 0, 'Passive plural.', 'grammar'), mc('Breakfast ___ at 7.', ['is served', 'serves', 'are served'], 0, 'singular passive.', 'grammar'), mc('Which is passive?', ['The staff clean the lobby.', 'The lobby is cleaned.', 'The lobby cleans.'], 1, 'is cleaned.', 'grammar'),
    fi('Pets are not ______ (allow).', ['allowed'], 'past participle.', 'grammar'), mc('Choose the correct:', ['Meals is prepared.', 'Meals are prepared.', 'Meals prepared.'], 1, 'Meals = are.', 'grammar'), or('Towels are changed every day.', 'ترتيب الجملة.', 'grammar'), ma([['housekeeping', 'النظافة'], ['engineering', 'الصيانة'], ['security', 'الأمن'], ['supervisor', 'مشرف']], 'مفردات.', 'vocabulary'),
  ],
});
