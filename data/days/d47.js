import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 47, level: 'B1', cat: 'Leadership',
  objectives: ['أفرّق بين Manager و Leader', 'أوزّع مهام وأفوّض بأدب', 'أستخدم Reported speech البسيط', 'أبني فريق وأحفّزه بالكلام'],
  related: ['Leadership', 'Delegation', 'Reported speech'],
  grammar: {
    titleAr: 'Reported Speech (الكلام المنقول) البسيط',
    explAr: 'لما ننقل كلام حد: say / tell. بنرجّع الزمن خطوة للخلف: "I am busy" → He said (that) he was busy. "I will help" → She said she would help. بنغيّر الضمائر والظروف: today → that day, tomorrow → the next day. tell لازم معاها مفعول: He told me ...',
    explEn: 'In reported speech the verb usually goes one tense back. Use tell + person, say without a person.',
    rules: ['"I am busy." → He said he was busy.', '"I will call you." → She said she would call me.', '"I have finished." → He said he had finished.', 'say + that / tell + someone + that', 'ask: "Where is it?" → She asked where it was.'],
    structure: 'Subject + said (that) + subject + past form',
    positive: ['The manager said the meeting was at 10.', 'She told us that she would help.', 'He said he had finished the plan.'],
    negative: ['He said he did not understand.', 'She told me she could not come.', 'They said they would not change the date.'],
    questions: ['What did the manager say?', 'Did she tell you about the change?', 'Who asked you to come?'],
    mistakes: [
      { wrong: 'He said me that he was busy.', right: 'He told me that he was busy.', noteAr: 'say من غير مفعول، tell مع مفعول.' },
      { wrong: 'She said she will help.', right: 'She said she would help.', noteAr: 'will → would.' },
      { wrong: 'He asked where was it.', right: 'He asked where it was.', noteAr: 'ترتيب الجملة الخبرية.' },
    ],
    hotel: ['The manager said the guests would arrive at 6.', 'The chef told us the kitchen was closed.', 'The guest asked where the spa was.'],
  },
  vocab: [
    ['leader', 'قائد', 'LEE-der', 'A leader inspires people.'], ['manager', 'مدير', 'MAN-i-jer', 'A manager organizes work.'], ['delegate', 'يفوّض', 'DEL-i-gayt', 'Good leaders delegate tasks.'], ['responsibility', 'مسؤولية', 'ri-spon-si-BIL-i-tee', 'Take responsibility for results.'], ['motivate', 'يحفّز', 'MOH-ti-vayt', 'Motivate your team daily.'], ['vision', 'رؤية', 'VIZH-un', 'A leader shares a vision.'],
    ['decision', 'قرار', 'di-SIZH-un', 'Make a decision quickly.'], ['trust', 'ثقة', 'trust', 'Trust builds a strong team.'], ['coach', 'يدرّب ويوجّه', 'kohch', 'He coaches his team.'], ['empower', 'يمنح الصلاحية', 'em-POW-er', 'Empower staff to solve problems.'], ['lead by example', 'يقود بالقدوة', 'leed by eg-ZAM-pul', 'Lead by example.'], ['team spirit', 'روح الفريق', 'teem SPIR-it', 'Team spirit is strong.'],
  ],
  listen: {
    script: ['Mina: The manager said the team meeting was at 10.', 'Colleague: Did he tell you what we would discuss?', 'Mina: He said we would talk about the summer schedule. He also asked who could work on Friday.', 'Colleague: What did he say about the new supervisor?', 'Mina: He said he had chosen Sara. He told us she would start next week.'],
    q: [mc('What time was the meeting?', ['10', '12', '8'], 0, '10.', 'listening'), mc('Who is the new supervisor?', ['Sara', 'Mina', 'Adam'], 0, 'Sara.', 'listening'), mc('When will she start?', ['Next week', 'Today', 'Next year'], 0, 'next week.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: The manager said the report was late.', 'Staff: What did he ask us to do?', 'Mina: He told us to send it today.', 'Staff: I will finish it by noon.'],
    roleplay: 'انقل رسالة مدير لفريقك (5 جمل reported speech) ووزّع مهام بأدب (Could you ... ?).',
    qa: [['What did the manager say?', 'He said the meeting was at ten.'], ['What makes a good leader?', 'A good leader listens, delegates and leads by example.'], ['Did she tell you the plan?', 'Yes, she told me we would start on Sunday.']],
    challenge: 'حوّل 6 جمل من مباشر لمنقول (said / told / asked).',
    pron: ['responsibility', 'delegate', 'motivate', 'decision', 'empower'],
    situations: ['نقل رسالة المدير', 'توزيع مهام', 'تحفيز الفريق'],
  },
  read: {
    title: 'Manager or Leader?',
    text: 'A manager plans, organizes and checks work. A leader also inspires people and shows a direction. Many supervisors are both. Good leaders delegate: they give tasks to others and trust them. They explain the goal and let people decide how to reach it. Last week, a supervisor told her team that she trusted them to run the shift. She said she would be available if they needed help. After that, the team felt more responsible and made faster decisions.',
    ar: 'المدير بيخطط وينظم ويراجع الشغل. القائد كمان بيلهم الناس وبيوري اتجاه. مشرفين كتير بيجمعوا الاتنين. القادة الكويسين بيفوّضوا: بيدّوا مهام للتانيين ويثقوا فيهم. بيشرحوا الهدف ويسيبوا الناس تقرر ازاي توصله. الأسبوع اللي فات مشرفة قالت لفريقها إنها واثقة فيهم يديروا الشيفت. وقالت إنها هتبقى متاحة لو احتاجوا مساعدة. بعدها الفريق حسّ بمسؤولية أكبر واتخذ قرارات أسرع.',
    vocab: ['inspire', 'direction', 'available'],
    q: [mc('What does a leader do besides managing?', ['Inspires people', 'Closes doors', 'Cooks'], 0, 'inspires.', 'reading'), fi('Good leaders ______ tasks and trust others.', ['delegate'], 'delegate.', 'reading'), mc('What happened after the supervisor said she trusted them?', ['The team made faster decisions', 'Nothing', 'They left'], 0, 'faster decisions.', 'reading')],
  },
  write: [['Report 5 sentences from a manager\'s message.', 'said / told.', 'The manager said the meeting was at 10. He told us to bring reports. He said we would discuss the schedule. He asked who could work on Friday.', ['said', 'told']], ['Write a short note delegating a task politely.', 'Could you.', 'Hi Sara, could you prepare the training room for Monday? I trust you with this. Please tell me if you need anything. Thanks, Mina', ['could you']]],
  quiz: [
    mc('"I am busy." → He said he ___ busy.', ['was', 'is', 'will be'], 0, 'am → was.', 'grammar'), mc('She ___ me that she would help.', ['told', 'said', 'spoke'], 0, 'tell + person.', 'grammar'), mc('"I will call." → She said she ___ call.', ['would', 'will', 'did'], 0, 'will → would.', 'grammar'),
    fi('He said he ______ finished. (had/has)', ['had'], 'have → had.', 'grammar'), mc('Correct:', ['He asked where it was.', 'He asked where was it.', 'He asked where is it.'], 0, 'statement order.', 'grammar'), or('He said the meeting was at ten.', 'ترتيب الجملة.', 'grammar'), ma([['delegate', 'يفوّض'], ['vision', 'رؤية'], ['trust', 'ثقة'], ['empower', 'يمنح صلاحية']], 'مفردات.', 'vocabulary'),
  ],
});
