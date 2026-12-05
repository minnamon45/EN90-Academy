

// Additional terms (beyond lesson vocabulary) - tuple form: en, ar, pron, example, cat, definition, level
const T = (en, ar, pron, example, cat, defEn, level = 'A2') => ({ en, ar, pron, example, cat, defEn, level });
export const EXTRA_TERMS = [
  T('occupancy rate', 'نسبة الإشغال', 'ok-yoo-PAN-see rayt', 'The occupancy rate is 85% this month.', 'Hospitality & Hotel Operations', 'The percentage of hotel rooms that are used.', 'B1-'),
  T('check-in', 'تسجيل الدخول للفندق', 'chek in', 'Check-in starts at 2 p.m.', 'Front Office', 'The process of registering when a guest arrives.'),
  T('check-out', 'تسجيل الخروج', 'chek owt', 'Check-out is at 12 noon.', 'Front Office', 'The process of leaving the hotel and paying the bill.'),
  T('turn-down service', 'خدمة تجهيز الغرفة للنوم', 'turn down SUR-vis', 'We offer turn-down service every evening.', 'Housekeeping', 'Evening service where staff prepare the bed and room for sleep.', 'B1-'),
  T('needs analysis', 'تحليل الاحتياجات', 'needz uh-NAL-uh-sis', 'We do a needs analysis before training.', 'Learning & Development', 'A study to find what skills or knowledge people need.', 'B1-'),
  T('key performance indicator (KPI)', 'مؤشر أداء رئيسي', 'kee per-FOR-muns IN-di-kay-ter', 'Guest satisfaction is our main KPI.', 'Performance Management', 'A measurable value that shows how well a goal is achieved.', 'B1-'),
  T('agenda', 'جدول أعمال الاجتماع', 'uh-JEN-duh', 'Please read the agenda before the meeting.', 'Meetings & Presentations', 'A list of topics to discuss in a meeting.'),
  T('budget', 'ميزانية', 'BUJ-it', 'The training budget is limited.', 'Finance & Budgeting', 'A plan for how much money you will spend.'),
  T('deadline', 'موعد نهائي', 'DED-lyn', 'The deadline is Friday.', 'Project Management', 'The last time or date to finish something.'),
  T('artificial intelligence (AI)', 'ذكاء اصطناعي', 'ar-ti-FISH-ul in-TEL-i-jens', 'AI can help us write reports.', 'Technology & Artificial Intelligence', 'Computer systems that do tasks that usually need human thinking.', 'B1-'),
];
