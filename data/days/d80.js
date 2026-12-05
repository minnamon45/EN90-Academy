import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 80, level: 'B2', cat: 'Technology',
  objectives: ['أتكلم عن الذكاء الاصطناعي والأتمتة في الشغل', 'أعبّر عن توقعات (predictions)', 'أستخدم Modals للتوقع (will probably, is likely to, may well)', 'أناقش مزايا ومخاطر AI'],
  related: ['AI', 'Automation', 'Predictions'],
  grammar: {
    titleAr: 'التوقعات: will / be likely to / may well / probably',
    explAr: 'للتوقع: will (مؤكد)، will probably / is likely to (غالبًا)، may / might (ممكن)، is unlikely to (مش غالبًا)، definitely / certainly للتأكيد. probably بعد will وقبل won\'t: It will probably help. It probably won\'t replace staff.',
    explEn: 'Use will, be likely to, may and might to show how sure you are about the future.',
    rules: ['AI will change many jobs. (sure)', 'It is likely to save time.', 'It may help guests.', 'It probably won\'t replace staff.', 'It is unlikely to understand emotions.'],
    structure: 'will probably + verb | is likely to + verb | may/might + verb',
    positive: ['Chatbots will probably answer simple questions.', 'AI is likely to improve forecasts.', 'Automation might reduce costs.'],
    negative: ['AI is unlikely to replace human warmth.', 'It probably won\'t solve every problem.', 'It may not understand every accent.'],
    questions: ['Will AI replace jobs?', 'Is it likely to help us?', 'What might change in five years?'],
    mistakes: [
      { wrong: 'It will probably to help.', right: 'It will probably help.', noteAr: 'من غير to.' },
      { wrong: 'It is likely help.', right: 'It is likely to help.', noteAr: 'likely to.' },
      { wrong: 'It won\'t probably.', right: 'It probably won\'t.', noteAr: 'probably قبل won\'t.' },
    ],
    hotel: ['Chatbots will probably answer simple guest questions.', 'AI is likely to improve room pricing.', 'It is unlikely to replace a friendly receptionist.'],
  },
  vocab: [
    ['artificial intelligence (AI)', 'الذكاء الاصطناعي', 'ar-ti-FISH-ul in-TEL-i-juns', 'AI helps forecasts.'], ['automation', 'الأتمتة', 'aw-tuh-MAY-shun', 'Automation saves time.'], ['chatbot', 'روبوت محادثة', 'CHAT-bot', 'A chatbot answers questions.'], ['algorithm', 'خوارزمية', 'AL-guh-rith-um', 'An algorithm sets prices.'], ['forecast', 'توقع', 'FOR-kast', 'AI improves the forecast.'], ['personalize', 'يخصّص', 'PUR-sun-uh-lyz', 'We personalize offers.'],
    ['efficiency', 'كفاءة', 'i-FISH-un-see', 'Efficiency rises.'], ['risk', 'خطر', 'risk', 'There is a privacy risk.'], ['privacy', 'خصوصية', 'PRY-vuh-see', 'Protect guest privacy.'], ['replace', 'يحل محل', 'ri-PLAYS', 'It will not replace people.'], ['human touch', 'اللمسة الإنسانية', 'HYOO-mun tuch', 'The human touch matters.'], ['assist', 'يساعد', 'uh-SIST', 'AI can assist staff.'],
  ],
  listen: {
    script: ['Manager: Will AI replace our front desk team?', 'Mina: I do not think so. It is likely to help with simple questions, like check-out times, but it is unlikely to replace human warmth.', 'Manager: What could it improve?', 'Mina: It will probably improve forecasts and room pricing. It may also save staff time.', 'Manager: And the risks?', 'Mina: Privacy. Guest data must be protected, and a person should check important answers.'],
    q: [mc('Will AI replace the team?', ['Unlikely', 'Certainly', 'Tomorrow'], 0, 'unlikely.', 'listening'), mc('What will it improve?', ['Forecasts and pricing', 'Weather', 'Food'], 0, 'forecasts.', 'listening'), mc('What is a risk?', ['Privacy', 'Color', 'Noise'], 0, 'privacy.', 'listening')],
  },
  speak: {
    dialogue: ['A: Do you think AI will change our work?', 'B: Yes, it is likely to change some tasks.', 'A: Will it replace people?', 'B: Probably not. The human touch is still important.'],
    roleplay: 'ناقش مع زميل مزايا ومخاطر AI في فندق بـ 6 توقعات بدرجات تأكيد مختلفة.',
    qa: [['What is a chatbot?', 'It is a program that answers questions in chat.'], ['What may change in five years?', 'AI may handle more simple tasks.'], ['What is a risk?', 'Guest data may not be protected.']],
    challenge: 'قول 8 توقعات (sure, likely, possible, unlikely) عن التكنولوجيا.',
    pron: ['artificial', 'algorithm', 'automation', 'privacy', 'efficiency'],
    situations: ['شرح AI لزميل', 'مناقشة مخاطر', 'توقع المستقبل'],
  },
  read: {
    title: 'AI and Automation at Work',
    text: 'Artificial intelligence can read data, find patterns and answer simple questions. In hotels, it is already used for chatbots, pricing and forecasts. Automation is likely to remove repetitive tasks, such as typing the same report every day. This will probably give staff more time for guests. However, AI may make mistakes, and it is unlikely to understand every emotion. Privacy is another risk, because guest data must be protected. The best approach is to let AI assist people, not replace them.',
    ar: 'الذكاء الاصطناعي يقدر يقرأ بيانات ويلاقي أنماط ويجاوب أسئلة بسيطة. في الفنادق بيتستخدم فعلاً في الشات بوت والتسعير والتوقعات. الأتمتة غالبًا هتشيل المهام المتكررة زي كتابة نفس التقرير كل يوم. ده غالبًا هيدّي الموظفين وقت أكتر للضيوف. لكن الـ AI ممكن يغلط ومش غالبًا هيفهم كل المشاعر. الخصوصية خطر تاني لأن بيانات الضيوف لازم تتحمي. أحسن أسلوب إن الـ AI يساعد الناس مش يحل محلهم.',
    vocab: ['patterns', 'repetitive', 'approach'],
    q: [mc('What can AI do?', ['Read data and answer simple questions', 'Cook food', 'Sign contracts alone'], 0, 'read data.', 'reading'), fi('Automation is likely to remove ______ tasks.', ['repetitive'], 'repetitive.', 'reading'), mc('Best approach:', ['AI assists people', 'AI replaces all', 'Avoid AI'], 0, 'assist.', 'reading')],
  },
  write: [['Write 5 predictions about AI in hotels.', 'will probably / likely / may.', 'Chatbots will probably answer simple questions. AI is likely to improve forecasts. Automation may save staff time. AI is unlikely to replace human warmth. It probably won\'t solve every problem.', ['will probably', 'likely']], ['Write 4 sentences: one advantage, one risk, one solution.', 'مختصرة.', 'AI saves time on repetitive tasks. However, guest data may be at risk. Therefore, data must be protected. A person should always check important answers.', ['however', 'therefore']]],
  quiz: [
    mc('AI ___ probably help us.', ['will', 'is', 'to'], 0, 'will probably.', 'grammar'), mc('It is likely ___ save time.', ['to', 'for', 'that to'], 0, 'likely to.', 'grammar'), mc('Correct:', ['It probably won\'t replace staff.', 'It won\'t probably replace staff.', 'It will probably not to replace.'], 0, 'probably won\'t.', 'grammar'),
    fi('AI is ______ to replace human warmth. (unlikely)', ['unlikely'], 'unlikely to.', 'grammar'), mc('Less sure:', ['might', 'will definitely', 'must'], 0, 'might.', 'grammar'), or('It is likely to save time.', 'ترتيب الجملة.', 'grammar'), ma([['automation', 'الأتمتة'], ['algorithm', 'خوارزمية'], ['privacy', 'خصوصية'], ['forecast', 'توقع']], 'مفردات.', 'vocabulary'),
  ],
});
