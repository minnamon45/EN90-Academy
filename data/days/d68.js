import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 68, level: 'B2', cat: 'Business Writing',
  objectives: ['أكتب تقرير تدريب وتقرير شهري', 'أستخدم Past Simple مقابل Present Perfect في التقارير', 'أعرض أرقام التدريب (attendance, completion)', 'أكتب توصيات للشهر الجاي'],
  related: ['Training report', 'Monthly report', 'Tenses in reports'],
  grammar: {
    titleAr: 'الأزمنة في التقارير: Past Simple vs Present Perfect vs Future',
    explAr: 'Past Simple لحاجة محددة في الماضي (In May, we trained 20 staff). Present Perfect لحاجة حتى الآن ولها أثر (We have trained 60 staff this year). Future للخطة (Next month we will train 15). نكتب الأرقام بوضوح وبنقارن بالهدف.',
    explEn: 'Use the past simple for finished periods, the present perfect for totals up to now, and the future for plans.',
    rules: ['In May, 20 staff attended.', 'So far this year, 60 staff have completed training.', 'Next month, 15 staff will join.', 'No finished time with present perfect', 'Compare: The target was 25; we achieved 20.'],
    structure: 'Past Simple (period) | Present Perfect (total so far) | will (plan)',
    positive: ['Attendance reached 92% in May.', 'We have completed four workshops so far.', 'The next session will take place on 12 June.'],
    negative: ['Two staff did not complete the test.', 'We have not reached the annual target yet.', 'The session will not take place in August.'],
    questions: ['How many staff attended in May?', 'Have we reached the target?', 'What will happen next month?'],
    mistakes: [
      { wrong: 'In May we have trained 20 staff.', right: 'In May we trained 20 staff.', noteAr: 'In May = Past Simple.' },
      { wrong: 'So far we trained 60.', right: 'So far we have trained 60.', noteAr: 'so far = perfect.' },
      { wrong: 'Next month we train 15 staff will.', right: 'Next month we will train 15 staff.', noteAr: 'ترتيب will.' },
    ],
    hotel: ['In May, 20 front desk staff attended English training.', 'So far, 60 employees have completed the course.', 'Next month, housekeeping will start training.'],
  },
  vocab: [
    ['attendance', 'الحضور', 'uh-TEN-duns', 'Attendance was 92%.'], ['completion rate', 'نسبة الإكمال', 'kum-PLEE-shun rayt', 'The completion rate is 85%.'], ['pass rate', 'نسبة النجاح', 'pas rayt', 'The pass rate is 90%.'], ['participant', 'مشارك', 'par-TIS-i-punt', 'Twenty participants joined.'], ['session', 'جلسة', 'SESH-un', 'There were four sessions.'], ['hours of training', 'ساعات التدريب', 'owrz uv TRAY-ning', 'Total hours of training: 120.'],
    ['monthly report', 'تقرير شهري', 'MUNTH-lee ri-PORT', 'Send the monthly report.'], ['highlight', 'أبرز نقطة', 'HY-lyt', 'The highlight was the workshop.'], ['challenge', 'تحدي', 'CHAL-inj', 'The main challenge was time.'], ['achievement', 'إنجاز', 'uh-CHEEV-ment', 'A key achievement.'], ['next steps', 'الخطوات القادمة', 'nekst steps', 'List the next steps.'], ['year to date', 'من بداية السنة حتى الآن', 'yeer too dayt', 'Year to date, 60 trained.'],
  ],
  listen: {
    script: ['Mina: Here is the training report for May. Twenty staff attended four sessions. Attendance was ninety-two percent.', 'Manager: What is the pass rate?', 'Mina: Eighteen of twenty passed. So far this year, sixty staff have completed the course.', 'Manager: What is the challenge?', 'Mina: Time. Two participants did not finish the test. Next month, we will offer an extra session.'],
    q: [mc('How many staff attended in May?', ['Twenty', 'Sixty', 'Two'], 0, 'twenty.', 'listening'), mc('How many have completed so far this year?', ['Sixty', 'Eighteen', 'Four'], 0, 'sixty.', 'listening'), mc('What will happen next month?', ['An extra session', 'Nothing', 'Closing'], 0, 'extra session.', 'listening')],
  },
  speak: {
    dialogue: ['A: What happened in May?', 'B: Twenty staff attended training. Eighteen passed.', 'A: And so far this year?', 'B: Sixty have completed it. Next month, we will add a session.'],
    roleplay: 'اعرض تقرير تدريب شهري لمدير: ما حصل الشهر ده، المجموع حتى الآن، التحديات، الخطوات القادمة.',
    qa: [['How many attended?', 'Twenty staff attended.'], ['Have we reached the target?', 'Not yet. We have reached 80%.'], ['What will you do next month?', 'We will offer an extra session.']],
    challenge: 'اقرأ تقرير من 8 جمل بالأزمنة التلاتة.',
    pron: ['attendance', 'participant', 'completion', 'highlight', 'challenge'],
    situations: ['تقرير تدريب', 'اجتماع شهري', 'عرض الإنجازات'],
  },
  read: {
    title: 'Monthly Training Report: May',
    text: 'Highlights: In May, twenty front desk staff attended four English sessions. Attendance was 92% and the pass rate was 90%. So far this year, sixty employees have completed training and we have delivered 120 hours. Challenges: Two participants did not finish the final test because of busy schedules. Next steps: We will offer an extra session in June and we will start housekeeping training. The annual target is 100 employees, and we are currently at 60%.',
    ar: 'أبرز النقاط: في مايو حضر عشرين موظف استقبال أربع جلسات إنجليزي. الحضور 92% ونسبة النجاح 90%. حتى الآن هذه السنة أكمل 60 موظف التدريب وقدمنا 120 ساعة. التحديات: اتنين مخلّصوش الاختبار النهائي بسبب جداول مشغولة. الخطوات القادمة: هنقدم جلسة إضافية في يونيو وهنبدأ تدريب الهاوس كيبينج. الهدف السنوي 100 موظف ونحن حاليًا على 60%.',
    vocab: ['currently', 'delivered', 'annual'],
    q: [mc('What was the attendance?', ['92%', '60%', '100%'], 0, '92%.', 'reading'), fi('The annual target is 100 ______.', ['employees'], 'employees.', 'reading'), mc('What will start next?', ['Housekeeping training', 'Nothing', 'A party'], 0, 'housekeeping.', 'reading')],
  },
  write: [['Write a short monthly training report (5 lines).', 'highlights / challenge / next steps.', 'Highlights: In May, 20 staff attended training. Attendance was 92%. So far this year, 60 staff have completed it. Challenge: two staff did not finish the test. Next steps: we will offer an extra session in June.', ['in may', 'so far', 'will']], ['Write 4 sentences comparing results with the target.', 'target.', 'The target was 25 and we trained 20. We have not reached the annual target yet. The pass rate was higher than expected. Next month we will train 15 more.', ['target', 'have not']]],
  quiz: [
    mc('In May, we ___ 20 staff.', ['trained', 'have trained', 'train'], 0, 'finished period.', 'grammar'), mc('So far this year, we ___ 60 staff.', ['have trained', 'trained', 'will train'], 0, 'so far.', 'grammar'), mc('Next month we ___ a new session.', ['will offer', 'offered', 'have offered'], 0, 'plan.', 'grammar'),
    fi('We have not reached the target ______. (لسه)', ['yet'], 'yet.', 'grammar'), mc('Correct:', ['In May, 20 staff attended.', 'In May, 20 staff have attended.', 'In May, 20 staff attend.'], 0, 'past.', 'grammar'), or('So far this year, sixty staff have completed training.', 'ترتيب الجملة.', 'grammar'), ma([['attendance', 'حضور'], ['pass rate', 'نسبة النجاح'], ['highlight', 'أبرز نقطة'], ['next steps', 'خطوات قادمة']], 'مفردات.', 'vocabulary'),
  ],
});
