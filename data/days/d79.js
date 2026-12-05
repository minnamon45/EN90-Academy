import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 79, level: 'B2', cat: 'Technology',
  objectives: ['أتكلم عن التكنولوجيا والتحول الرقمي في الفنادق', 'أستخدم Passive بأشكاله', 'أشرح نظام (PMS, CRM, POS)', 'أوصف مشكلة تقنية'],
  related: ['Technology', 'Digital transformation', 'Passive'],
  grammar: {
    titleAr: 'Passive بأزمنة مختلفة (Present Perfect / Continuous / Modal)',
    explAr: 'Present Perfect Passive: has/have been + pp (The system has been updated). Present Continuous Passive: is/are being + pp (The system is being installed). Modal Passive: can/must/should be + pp (Data must be backed up). بنستخدمه في الـ IT كتير لأن الفاعل مش مهم.',
    explEn: 'Passive forms are very common in technology English because the doer is less important than the action.',
    rules: ['The system has been updated.', 'The new PMS is being installed.', 'Data must be backed up.', 'Passwords should be changed every 90 days.', 'Bookings can be made online.'],
    structure: 'has/have been + pp | is/are being + pp | modal + be + pp',
    positive: ['Guests can be checked in on a tablet.', 'The website has been redesigned.', 'The software is being tested.'],
    negative: ['The data has not been saved.', 'The server is not being used.', 'Passwords must not be shared.'],
    questions: ['Has the system been updated?', 'Is the new software being installed?', 'Can bookings be changed online?'],
    mistakes: [
      { wrong: 'The system has updated.', right: 'The system has been updated.', noteAr: 'been.' },
      { wrong: 'It is installing now. (passive)', right: 'It is being installed now.', noteAr: 'being + pp.' },
      { wrong: 'Data must backed up.', right: 'Data must be backed up.', noteAr: 'be.' },
    ],
    hotel: ['The new booking system has been installed.', 'Guest data must be kept safe.', 'Mobile check-in is being tested.'],
  },
  vocab: [
    ['digital transformation', 'التحول الرقمي', 'DIJ-i-tul trans-fur-MAY-shun', 'Digital transformation saves time.'], ['PMS (Property Management System)', 'نظام إدارة الفندق', 'pee-em-ES', 'The PMS stores reservations.'], ['CRM', 'إدارة علاقات العملاء', 'see-ar-EM', 'The CRM stores guest preferences.'], ['POS', 'نقطة البيع', 'pee-oh-ES', 'The POS system prints bills.'], ['software', 'برنامج', 'SOFT-wair', 'Update the software.'], ['cloud', 'سحابة', 'klowd', 'Data is stored in the cloud.'],
    ['backup', 'نسخة احتياطية', 'BAK-up', 'Make a daily backup.'], ['cybersecurity', 'الأمن السيبراني', 'sy-ber-si-KYOOR-i-tee', 'Cybersecurity protects data.'], ['update', 'تحديث', 'UP-dayt', 'Install the update.'], ['mobile check-in', 'تسجيل وصول بالموبايل', 'MOH-byl chek-in', 'Mobile check-in is fast.'], ['automate', 'يؤتمت', 'AW-tuh-mayt', 'We automate reports.'], ['platform', 'منصة', 'PLAT-form', 'A booking platform.'],
  ],
  listen: {
    script: ['IT: The new PMS has been installed. It is being tested this week.', 'Mina: Can bookings be changed on the system now?', 'IT: Yes, they can be changed by the front desk and by guests online.', 'Mina: Is the data being backed up?', 'IT: Yes. It is saved in the cloud every night. Passwords must be changed every ninety days.'],
    q: [mc('What has been installed?', ['A new PMS', 'A new lift', 'A new sign'], 0, 'PMS.', 'listening'), mc('Where is data saved?', ['In the cloud', 'On paper', 'In a box'], 0, 'cloud.', 'listening'), mc('How often must passwords change?', ['Every 90 days', 'Every day', 'Never'], 0, '90 days.', 'listening')],
  },
  speak: {
    dialogue: ['A: Has the system been updated?', 'B: Yes, it was updated last night.', 'A: Can guests check in on their phones?', 'B: Not yet. Mobile check-in is being tested.'],
    roleplay: 'اشرح لموظف جديد أنظمة الفندق (PMS, POS, CRM) وقواعد الأمان بجمل passive.',
    qa: [['What is a PMS?', 'It is a system that manages reservations and rooms.'], ['Why is data backed up?', 'So it can be restored if something goes wrong.'], ['What must not be shared?', 'Passwords must not be shared.']],
    challenge: 'اوصف 6 تغييرات تقنية في فندق بـ passive.',
    pron: ['digital', 'transformation', 'cybersecurity', 'platform', 'automate'],
    situations: ['شرح نظام', 'الإبلاغ عن عطل', 'قواعد الأمان'],
  },
  read: {
    title: 'Digital Transformation in Hotels',
    text: 'Digital transformation means using technology to improve how a business works. Many hotels have introduced mobile check-in, online booking and automated reports. The property management system, or PMS, stores reservations and room status. A CRM stores guest preferences so staff can personalize service. Data is stored in the cloud and must be backed up. However, technology must be protected: passwords should be changed regularly and guest data must not be shared. Technology helps staff, but it does not replace friendly service.',
    ar: 'التحول الرقمي يعني استخدام التكنولوجيا لتحسين طريقة الشغل. فنادق كتير قدّمت تسجيل وصول بالموبايل وحجز أونلاين وتقارير آلية. نظام إدارة الفندق PMS بيخزّن الحجوزات وحالة الغرف. الـ CRM بيخزّن تفضيلات الضيوف علشان الموظفين يخصّصوا الخدمة. البيانات بتتخزن في السحابة ولازم يتعمل لها نسخة احتياطية. لكن لازم نحمي التكنولوجيا: الباسوردات تتغير بانتظام وبيانات الضيوف ممنوع تتشارك. التكنولوجيا بتساعد الموظفين لكنها مبتحلش محل الخدمة الودودة.',
    vocab: ['introduced', 'personalize', 'regularly'],
    q: [mc('What does a PMS store?', ['Reservations and room status', 'Menus', 'Salaries only'], 0, 'reservations.', 'reading'), fi('Data is stored in the ______.', ['cloud'], 'cloud.', 'reading'), mc('Technology does not replace...', ['Friendly service', 'Rooms', 'Water'], 0, 'friendly service.', 'reading')],
  },
  write: [['Write 5 passive sentences about a technology project.', 'has been / is being / must be.', 'The new PMS has been installed. Mobile check-in is being tested. Data must be backed up. Passwords should be changed regularly. Staff will be trained next week.', ['has been', 'is being', 'must be']], ['Write a short IT problem report (4 sentences).', 'واضح.', 'The printer at the front desk is not working. The problem started at 8 a.m. The cable has been checked. Please send a technician.', ['problem', 'technician']]],
  quiz: [
    mc('The system ___ been updated.', ['has', 'is', 'was been'], 0, 'has been.', 'grammar'), mc('The software ___ being tested.', ['is', 'has', 'be'], 0, 'is being.', 'grammar'), mc('Data must ___ backed up.', ['be', 'been', 'being'], 0, 'must be.', 'grammar'),
    fi('Passwords should be ______. (change)', ['changed'], 'pp.', 'grammar'), mc('Correct:', ['It is being installed.', 'It is installing.', 'It being installed.'], 0, 'is being.', 'grammar'), or('The new system has been installed.', 'ترتيب الجملة.', 'grammar'), ma([['cloud', 'سحابة'], ['backup', 'نسخة احتياطية'], ['automate', 'يؤتمت'], ['platform', 'منصة']], 'مفردات.', 'vocabulary'),
  ],
});
