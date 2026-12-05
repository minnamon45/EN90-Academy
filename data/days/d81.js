import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 81, level: 'B2', cat: 'Technology',
  objectives: ['أشرح إدارة البيانات وحماية بيانات الضيوف', 'أستخدم Relative clauses المتقدمة (whose, whom, non-defining)', 'أكتب قواعد استخدام البيانات', 'أتعامل مع طلب بيانات بحذر'],
  related: ['Data management', 'Privacy', 'Relative clauses'],
  grammar: {
    titleAr: 'Relative Clauses: whose / whom / non-defining',
    explAr: 'whose للملكية: a guest whose data was lost. whom للمفعول في الرسمي: the person whom we contacted. Non-defining (بين فواصل) بتضيف معلومة إضافية: The PMS, which we installed last year, stores all bookings. Defining من غير فواصل ومهمة لتحديد المقصود.',
    explEn: 'Use whose for possession and commas for extra information (non-defining clauses).',
    rules: ['A guest whose data was lost complained.', 'The manager, who joined last year, owns the policy.', 'The system, which is cloud-based, is safe.', 'that لا تُستخدم في non-defining', 'whom رسمي (who عادي)'],
    structure: 'Noun, which/who + extra info, verb ...',
    positive: ['Guest data, which is private, must be protected.', 'Staff whose access is not needed should not see it.', 'The person to whom you send it must be authorized.'],
    negative: ['Data which is not needed should not be kept.', 'Staff who do not have permission cannot open the file.', 'A password that is shared is not safe.'],
    questions: ['Who is the person whose job is IT security?', 'Which system, the old one or the new one, stores payments?', 'Whom should we inform?'],
    mistakes: [
      { wrong: 'The system, that we installed, is safe.', right: 'The system, which we installed, is safe.', noteAr: 'that مش مع الفواصل.' },
      { wrong: 'A guest who his data was lost', right: 'A guest whose data was lost', noteAr: 'whose.' },
      { wrong: 'The PMS which, stores bookings', right: 'The PMS, which stores bookings,', noteAr: 'مكان الفاصلة.' },
    ],
    hotel: ['Guest data, which is confidential, is stored in the PMS.', 'Staff whose roles require access receive a password.', 'The guest, whose card was declined, was helped quickly.'],
  },
  vocab: [
    ['data protection', 'حماية البيانات', 'DAY-tuh pruh-TEK-shun', 'Data protection is a legal duty.'], ['access', 'صلاحية دخول', 'AK-ses', 'Limit access to data.'], ['authorized', 'مصرّح له', 'AW-thuh-ryzd', 'Only authorized staff.'], ['confidential', 'سري', 'kon-fi-DEN-shul', 'Confidential information.'], ['database', 'قاعدة بيانات', 'DAY-tuh-bays', 'The database stores guests.'], ['retain', 'يحتفظ', 'ri-TAYN', 'We retain data for a year.'],
    ['delete', 'يحذف', 'di-LEET', 'Delete old data.'], ['breach', 'اختراق / خرق', 'breech', 'A data breach is serious.'], ['consent', 'موافقة', 'kun-SENT', 'Guests give consent.'], ['encrypt', 'يشفّر', 'en-KRIPT', 'Data is encrypted.'], ['policy', 'سياسة', 'POL-i-see', 'Follow the data policy.'], ['personal data', 'بيانات شخصية', 'PUR-sun-ul DAY-tuh', 'Personal data needs care.'],
  ],
  listen: {
    script: ['IT: Guest data, which is confidential, is stored in the PMS. Only authorized staff can open it.', 'Mina: What about staff whose roles do not need it?', 'IT: They do not get access. Passwords must not be shared, and personal data should be deleted after one year.', 'Mina: What if there is a breach?', 'IT: Report it immediately to the manager, who will inform the guest.'],
    q: [mc('Who can open guest data?', ['Authorized staff', 'Anyone', 'Guests'], 0, 'authorized.', 'listening'), mc('When is personal data deleted?', ['After one year', 'After one day', 'Never'], 0, 'one year.', 'listening'), mc('What do you do about a breach?', ['Report immediately', 'Ignore', 'Delete everything'], 0, 'report.', 'listening')],
  },
  speak: {
    dialogue: ['A: A caller asks for a guest\'s room number.', 'B: I am afraid I cannot share that. It is confidential.', 'A: Why?', 'B: Guest data, which is private, is protected by our policy.'],
    roleplay: 'رد على طلب بيانات من شخص غير مصرح له بأدب مع شرح السياسة وعرض بديل.',
    qa: [['What is personal data?', 'It is information about a person, like a name or a passport number.'], ['What is a breach?', 'It is when data is lost or seen by the wrong people.'], ['Who may access data?', 'Only authorized staff.']],
    challenge: 'قول 6 قواعد بيانات بـ who / which / whose.',
    pron: ['confidential', 'authorized', 'encrypt', 'breach', 'retain'],
    situations: ['رفض طلب بيانات', 'إبلاغ عن خرق', 'شرح السياسة'],
  },
  read: {
    title: 'Managing Guest Data',
    text: 'Hotels collect a lot of personal data, such as names, passport numbers and payment details. This data, which is confidential, must be protected by law and by company policy. Only authorized staff should have access, and each person whose role requires it receives a personal password. Data should be encrypted, backed up and kept only as long as needed. If there is a breach, the manager must be told immediately. Respect for privacy is part of good service because guests trust the hotel with their information.',
    ar: 'الفنادق بتجمع بيانات شخصية كتير زي الأسماء وأرقام الجوازات وتفاصيل الدفع. البيانات دي سرية ولازم تتحمي بالقانون وسياسة الشركة. الموظفين المصرّح لهم بس يكون عندهم دخول وكل شخص دوره بيتطلب ده بياخد باسورد شخصي. البيانات لازم تتشفّر ويتعمل لها نسخة احتياطية وتتحفظ بس المدة المطلوبة. لو حصل خرق لازم المدير يتبلغ فورًا. احترام الخصوصية جزء من الخدمة الكويسة لأن الضيوف بيأتمنوا الفندق على معلوماتهم.',
    vocab: ['payment details', 'law', 'trust'],
    q: [mc('Who should have access?', ['Authorized staff only', 'Everyone', 'Guests'], 0, 'authorized.', 'reading'), fi('Data should be kept only as ______ as needed.', ['long'], 'long.', 'reading'), mc('If there is a breach:', ['Tell the manager immediately', 'Wait a month', 'Hide it'], 0, 'tell manager.', 'reading')],
  },
  write: [['Write 5 data-protection rules with relative clauses.', 'who / which / whose.', 'Guest data, which is confidential, must be protected. Staff who do not need access cannot open it. Employees whose roles require it receive a password. A password that is shared is not safe. A breach, which is serious, must be reported.', ['which', 'who', 'whose']], ['Write a polite reply refusing to share guest information.', '3 جمل.', 'Dear Sir, I am afraid I cannot share information about our guests, which is confidential. This is part of our privacy policy. I would be happy to take your message and pass it on.', ['afraid', 'confidential']]],
  quiz: [
    mc('A guest ___ data was lost called.', ['whose', 'who', 'which'], 0, 'whose.', 'grammar'), mc('The PMS, ___ we installed last year, is safe.', ['which', 'that', 'who'], 0, 'non-defining.', 'grammar'), mc('Staff ___ do not have permission cannot open it.', ['who', 'which', 'whose'], 0, 'who.', 'grammar'),
    fi('The person ______ job is IT security. (whose)', ['whose'], 'whose.', 'grammar'), mc('Correct:', ['The system, which is safe, stores data.', 'The system, that is safe, stores data.', 'The system which, is safe stores.'], 0, 'commas.', 'grammar'), or('Guest data, which is confidential, must be protected.', 'ترتيب الجملة.', 'grammar'), ma([['breach', 'خرق'], ['consent', 'موافقة'], ['encrypt', 'يشفّر'], ['retain', 'يحتفظ']], 'مفردات.', 'vocabulary'),
  ],
});
