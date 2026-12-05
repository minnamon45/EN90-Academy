import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 16, level: 'A1+', cat: 'Hospitality & Hotel Operations',
  objectives: ['أسمّي أقسام الفندق بالإنجليزي', 'أقول مين مسؤول عن إيه', 'أستخدم works in / works for / is in charge of', 'أحوّل ضيف للقسم الصح'],
  related: ['Hotel departments', 'Workplace', 'Referring guests'],
  grammar: {
    titleAr: 'works in / works for / is in charge of',
    explAr: 'works in + قسم (She works in Housekeeping). works for + شركة أو مدير (He works for the Hilton). is in charge of + مسؤوليات (He is in charge of the kitchen). وتقدر تحوّل ضيف: Please contact the Front Desk.',
    explEn: 'Use work in a department, work for a company or boss, and be in charge of a responsibility.',
    rules: ['works in the Front Office / in Housekeeping', 'works for a hotel / for Mr. Adel', 'is in charge of = مسؤول عن', 'Please contact / call + department', 'The (department) team = فريق القسم'],
    structure: 'Subject + works in/for + noun   |   Subject + is in charge of + noun / verb-ing',
    positive: ['She works in Housekeeping.', 'He is in charge of the kitchen.', 'We work for a five-star hotel.'],
    negative: ['I do not work in Security.', 'He is not in charge of the spa.', 'She does not work for this company.'],
    questions: ['Which department do you work in?', 'Who is in charge of Housekeeping?', 'Does he work for the hotel?'],
    mistakes: [
      { wrong: 'I work at Housekeeping.', right: 'I work in Housekeeping.', noteAr: 'القسم مع in.' },
      { wrong: 'He is in charge for the kitchen.', right: 'He is in charge of the kitchen.', noteAr: 'in charge of.' },
      { wrong: 'She work for the hotel.', right: 'She works for the hotel.', noteAr: 'she + works.' },
    ],
    hotel: ['Please contact the Front Desk for a taxi.', 'Housekeeping cleans the rooms.', 'Maintenance fixes the air conditioning.', 'The Food and Beverage team is in charge of all restaurants.'],
  },
  vocab: [
    ['Front Office', 'مكتب الاستقبال', 'frunt OF-is', 'I work in the Front Office.'], ['Housekeeping', 'التدبير الفندقي', 'HOWS-kee-ping', 'Housekeeping cleans the rooms.'], ['Food and Beverage (F&B)', 'الأغذية والمشروبات', 'food and BEV-rij', 'F&B runs the restaurants.'], ['Human Resources (HR)', 'الموارد البشرية', 'HYOO-mun REE-sor-siz', 'HR hires new staff.'], ['Sales and Marketing', 'المبيعات والتسويق', 'saylz and MAR-ki-ting', 'Sales gets new clients.'], ['Maintenance / Engineering', 'الصيانة / الهندسة', 'MAYN-tuh-nuns', 'Maintenance fixes problems.'],
    ['Security', 'الأمن', 'si-KYOOR-uh-tee', 'Security is at the gate.'], ['Finance / Accounts', 'الحسابات', 'FY-nans / uh-KOWNTS', 'Finance pays the bills.'], ['Purchasing', 'المشتريات', 'PUR-chuh-sing', 'Purchasing buys supplies.'], ['Training', 'التدريب', 'TRAY-ning', 'Training teaches new staff.'], ['in charge of', 'مسؤول عن', 'in charj uv', 'He is in charge of the kitchen.'], ['staff', 'طاقم الموظفين', 'staf', 'The staff are friendly.', 'employees'],
  ],
  listen: {
    script: ['Guest: Hello, my air conditioner does not work.', 'Mina: I am sorry. Maintenance fixes that. I call them now.', 'Guest: Also, I need extra towels.', 'Mina: Housekeeping brings towels. They bring them in ten minutes.', 'Guest: And who is in charge of the restaurant?', 'Mina: The Food and Beverage manager, Mr. Karim.'],
    q: [mc('Who fixes the air conditioner?', ['Maintenance', 'Housekeeping', 'HR'], 0, 'Maintenance fixes that.', 'listening'), mc('Who brings towels?', ['Security', 'Housekeeping', 'Finance'], 1, 'Housekeeping brings towels.', 'listening'), mc('Who is in charge of the restaurant?', ['Mr. Karim', 'Mina', 'The guest'], 0, 'F&B manager Mr. Karim.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Which department do you work in?', 'Sara: I work in Housekeeping.', 'Mina: Who is in charge of your department?', 'Sara: Mrs. Hana is in charge. She is the Housekeeping manager.'],
    roleplay: 'ضيف عنده 4 مشاكل (تكييف، فوط، فاتورة، شنطة). حوّله للقسم الصح بجملة: Please contact ... / I call ... for you.',
    qa: [['Which department do you work in?', 'I work in ...'], ['Who is in charge of HR?', 'The HR manager is in charge.'], ['What does Maintenance do?', 'Maintenance fixes problems in the rooms.']],
    challenge: 'عدّد 8 أقسام للفندق ووظيفة كل قسم في جملة.',
    pron: ['Housekeeping', 'Maintenance', 'Security', 'Purchasing', 'Beverage'],
    situations: ['ضيف بيشتكي', 'تعريف الأقسام لموظف جديد', 'تحويل مكالمة لقسم تاني'],
  },
  read: {
    title: 'Who Does What?',
    text: 'A hotel has many departments. The Front Office welcomes guests and manages reservations. Housekeeping cleans the rooms. Food and Beverage runs the restaurants and the kitchen. Maintenance fixes technical problems. Security protects guests and staff. Human Resources hires and trains the team. All departments work together for the guests.',
    ar: 'الفندق فيه أقسام كتير. الاستقبال بيرحب بالضيوف وبيدير الحجوزات. الهاوس كيبينج بينضف الغرف. الأغذية والمشروبات بتدير المطاعم والمطبخ. الصيانة بتصلح المشاكل الفنية. الأمن بيحمي الضيوف والموظفين. الموارد البشرية بتوظف وتدرب الفريق. كل الأقسام بتشتغل مع بعض عشان الضيوف.',
    vocab: ['technical', 'protects', 'hires'],
    q: [mc('Who cleans the rooms?', ['Housekeeping', 'Security', 'Finance'], 0, 'Housekeeping cleans the rooms.', 'reading'), fi('Security ______ guests and staff.', ['protects'], 'protects.', 'reading'), mc('Who hires and trains the team?', ['HR', 'F&B', 'Maintenance'], 0, 'Human Resources.', 'reading')],
  },
  write: [['Write 6 sentences about 6 departments and what they do.', 'استخدم الجملة: X cleans / fixes / runs ...', 'Housekeeping cleans the rooms. Maintenance fixes problems. HR trains the team. Security protects the guests. F&B runs the restaurants. The Front Office welcomes guests.', ['Housekeeping', 'Maintenance']], ['Write about your department (3 sentences).', 'I work in ... I am responsible for ...', 'I work in the Front Office. I welcome guests. My manager is in charge of the department.', ['work in']]],
  quiz: [
    mc('She works ___ Housekeeping.', ['in', 'at', 'on'], 0, 'works in.', 'grammar'), mc('He is in charge ___ the kitchen.', ['for', 'of', 'to'], 1, 'in charge of.', 'grammar'), mc('We work ___ a five-star hotel.', ['for', 'in charge', 'at'], 0, 'work for + company.', 'grammar'),
    fi('Maintenance ___ the air conditioning. (fix)', ['fixes'], 'maintenance = it + es.', 'grammar'), or('She works in the Front Office.', 'ترتيب الجملة.', 'grammar'), ma([['Housekeeping', 'التدبير الفندقي'], ['Security', 'الأمن'], ['Purchasing', 'المشتريات'], ['staff', 'الموظفين']], 'مفردات.', 'vocabulary'),
  ],
});
