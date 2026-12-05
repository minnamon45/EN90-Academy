import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 77, level: 'B2', cat: 'Leadership',
  objectives: ['أعطي feedback بنّاء', 'أستقبل feedback بدون دفاعية', 'أستخدم نموذج SBI (Situation, Behavior, Impact)', 'أستخدم Gerunds بعد Prepositions وأفعال الملاحظة'],
  related: ['Feedback', 'SBI model', 'Gerunds'],
  grammar: {
    titleAr: 'نموذج SBI و Gerunds',
    explAr: 'SBI: Situation (امتى/فين)، Behavior (إيه اللي حصل بالظبط من غير حكم)، Impact (الأثر). مثال: In yesterday\'s meeting (S), you interrupted two colleagues (B), and they stopped sharing ideas (I). بعد prepositions و some verbs بنستخدم -ing: thank you for helping, good at listening, I appreciate your staying late.',
    explEn: 'The SBI model gives facts, not judgments. After prepositions use the -ing form.',
    rules: ['Situation: In yesterday\'s meeting ...', 'Behavior: you spoke clearly and answered all questions.', 'Impact: the client felt confident.', 'Thank you for helping.', 'I appreciate your staying late.'],
    structure: 'In + situation, you + behavior, and the impact was + result',
    positive: ['Thank you for handling that guest so calmly.', 'You are good at explaining things.', 'I appreciate your sharing the report early.'],
    negative: ['I am not criticizing you; I am describing what happened.', 'You did not finish the report on time.', 'Avoid saying "You are lazy".'],
    questions: ['How do you think it went?', 'What would you do differently?', 'Can I share some feedback?'],
    mistakes: [
      { wrong: 'Thank you for help me.', right: 'Thank you for helping me.', noteAr: 'preposition + -ing.' },
      { wrong: 'You are lazy.', right: 'The report was late twice this month.', noteAr: 'سلوك مش شخصية.' },
      { wrong: 'I am good at to listen.', right: 'I am good at listening.', noteAr: '-ing.' },
    ],
    hotel: ['Thank you for helping the guest so quickly.', 'In the lobby this morning, you greeted every guest by name, and they felt welcome.', 'You are good at calming upset guests.'],
  },
  vocab: [
    ['feedback', 'ملاحظات', 'FEED-bak', 'Feedback helps us grow.'], ['constructive', 'بنّاء', 'kun-STRUK-tiv', 'Give constructive feedback.'], ['praise', 'يمدح', 'prayz', 'Praise good work.'], ['criticize', 'ينتقد', 'KRIT-i-syz', 'Do not criticize the person.'], ['behavior', 'سلوك', 'bi-HAYV-yer', 'Describe the behavior.'], ['impact', 'أثر', 'IM-pakt', 'Explain the impact.'],
    ['improve', 'يحسّن', 'im-PROOV', 'How can we improve?'], ['specific', 'محدد', 'spuh-SIF-ik', 'Be specific.'], ['timely', 'في وقته', 'TYM-lee', 'Give timely feedback.'], ['defensive', 'دفاعي', 'di-FEN-siv', 'Do not be defensive.'], ['strength', 'نقطة قوة', 'strength', 'Name a strength first.'], ['growth', 'نمو', 'grohth', 'Feedback supports growth.'],
  ],
  listen: {
    script: ['Mina: Can I share some feedback about this morning?', 'Staff: Of course.', 'Mina: In the lobby this morning, you greeted every guest by name, and they felt welcome. Thank you for doing that.', 'Mina: One thing to improve: you answered the phone while talking to a guest, and the guest waited for two minutes.', 'Staff: I did not realize. How can I improve?', 'Mina: Maybe ask the caller to hold. You are good at staying calm, so I am sure you can do it.'],
    q: [mc('What did the staff do well?', ['Greeted guests by name', 'Cooked', 'Cleaned'], 0, 'greeted.', 'listening'), mc('What should improve?', ['Answering the phone during a guest talk', 'Wearing a badge', 'Arriving late'], 0, 'phone.', 'listening'), mc('How long did the guest wait?', ['Two minutes', 'Ten minutes', 'Two hours'], 0, 'two minutes.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Can I share some feedback?', 'Staff: Yes, please.', 'Mina: In yesterday\'s meeting, you explained the plan clearly. The team understood it.', 'Staff: Thank you. What can I improve?'],
    roleplay: 'اعطي feedback بنموذج SBI لزميل: واحد إيجابي وواحد تحسين، واسمع رده بدون دفاعية.',
    qa: [['What is SBI?', 'Situation, Behavior, Impact.'], ['Why be specific?', 'Because it is clear and fair.'], ['How do you accept feedback?', 'I listen, thank the person and ask questions.']],
    challenge: 'اعطي 4 feedbacks (2 إيجابي، 2 تحسين) بنموذج SBI.',
    pron: ['constructive', 'criticize', 'defensive', 'specific', 'impact'],
    situations: ['feedback بعد اجتماع', 'استقبال نقد', 'مدح موظف'],
  },
  read: {
    title: 'Giving Useful Feedback',
    text: 'Feedback is information that helps a person improve. Good feedback is specific, timely and kind. The SBI model has three parts: the situation, the behavior and the impact. For example: "In yesterday\'s meeting, you interrupted two colleagues, and they stopped sharing ideas." It describes facts, not personality. Start with a strength, then give one improvement point, then ask for the other person\'s view. When you receive feedback, listen without defending, say thank you and ask how to improve.',
    ar: 'الـ feedback معلومة بتساعد الشخص يتحسّن. الـ feedback الكويس محدد وفي وقته ولطيف. نموذج SBI ثلاث أجزاء: الموقف والسلوك والأثر. مثلاً: "في اجتماع امبارح قاطعت زميلين وبطّلوا يشاركوا أفكارهم". بيوصف حقائق مش شخصية. ابدأ بنقطة قوة وبعدين نقطة تحسين واحدة وبعدين اسأل رأي التاني. لما تستقبل feedback اسمع من غير دفاع وقول شكرًا واسأل ازاي تتحسن.',
    vocab: ['personality', 'view', 'defending'],
    q: [mc('What are the 3 parts of SBI?', ['Situation, Behavior, Impact', 'Smile, Be, Improve', 'Start, Break, Idea'], 0, 'SBI.', 'reading'), fi('Start with a ______.', ['strength'], 'strength.', 'reading'), mc('When you receive feedback you should...', ['Listen without defending', 'Argue', 'Leave'], 0, 'listen.', 'reading')],
  },
  write: [['Write feedback using SBI (3 sentences).', 'S B I.', 'In yesterday\'s meeting, you explained the plan clearly. The team understood the next steps. Thank you for preparing so well.', ['in', 'thank you for']], ['Write 4 sentences with preposition + -ing.', 'thank you for / good at.', 'Thank you for helping me. I am good at explaining. She is interested in learning English. I look forward to hearing from you.', ['thank you for', 'good at']]],
  quiz: [
    mc('Thank you for ___ me.', ['helping', 'help', 'to help'], 0, 'for + -ing.', 'grammar'), mc('She is good at ___.', ['listening', 'listen', 'to listen'], 0, '-ing.', 'grammar'), mc('SBI means:', ['Situation, Behavior, Impact', 'Smile, Bye, Improve', 'Sit, Be, Itch'], 0, 'SBI.', 'grammar'),
    fi('I appreciate your ______ early. (come)', ['coming'], '-ing.', 'grammar'), mc('Better feedback:', ['The report was late twice.', 'You are lazy.', 'You never work.'], 0, 'behavior.', 'grammar'), or('Thank you for helping the guest so quickly.', 'ترتيب الجملة.', 'grammar'), ma([['feedback', 'ملاحظات'], ['constructive', 'بنّاء'], ['impact', 'أثر'], ['defensive', 'دفاعي']], 'مفردات.', 'vocabulary'),
  ],
});
