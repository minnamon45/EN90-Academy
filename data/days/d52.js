import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 52, level: 'B1', cat: 'Business Communication',
  objectives: ['أعبّر عن رأي وأقترح بأدب', 'أوافق وأعارض بلباقة', 'أستخدم Suggestions: should, let\'s, why don\'t we', 'أستخدم عبارات الرأي (In my opinion, I think)'],
  related: ['Opinions', 'Suggestions', 'Agree and disagree'],
  grammar: {
    titleAr: 'Suggestions and Opinions',
    explAr: 'للاقتراح: I suggest + -ing / that + subject + (should) verb, Why don\'t we + verb?, Let\'s + verb, How about + -ing?, We could + verb. للرأي: In my opinion, I think, I believe, From my point of view. للموافقة: I agree, Exactly. للمعارضة بأدب: I see your point, but ...',
    explEn: 'Use "I suggest", "Why don\'t we", "Let\'s" and "How about" to make suggestions. Disagree politely with "I see your point, but ...".',
    rules: ['I suggest changing the schedule.', 'Why don\'t we start earlier?', 'Let\'s ask the manager.', 'How about adding a short quiz?', 'I see your point, but I think ...'],
    structure: 'I suggest + -ing | Why don\'t we + verb | Let\'s + verb',
    positive: ['I think we should train more staff.', 'In my opinion, the plan is good.', 'We could use videos.'],
    negative: ['I do not think it is a good idea.', 'I do not agree with that.', 'I am not sure that will work.'],
    questions: ['What do you think?', 'Do you agree?', 'Why don\'t we try it?'],
    mistakes: [
      { wrong: 'I suggest to change it.', right: 'I suggest changing it.', noteAr: 'suggest + -ing.' },
      { wrong: 'Why we don\'t start?', right: 'Why don\'t we start?', noteAr: 'ترتيب السؤال.' },
      { wrong: 'I am agree.', right: 'I agree.', noteAr: 'agree فعل.' },
    ],
    hotel: ['Why don\'t we offer a welcome drink?', 'I suggest adding a second reception desk.', 'In my opinion, guests prefer quick check-in.'],
  },
  vocab: [
    ['opinion', 'رأي', 'uh-PIN-yun', 'What is your opinion?'], ['suggest', 'يقترح', 'suh-JEST', 'I suggest a new plan.'], ['suggestion', 'اقتراح', 'suh-JES-chun', 'That is a good suggestion.'], ['point of view', 'وجهة نظر', 'poynt uv vyoo', 'From my point of view ...'], ['agree', 'يوافق', 'uh-GREE', 'I agree with you.'], ['disagree', 'يخالف', 'dis-uh-GREE', 'I respectfully disagree.'],
    ['advantage', 'ميزة', 'ad-VAN-tij', 'One advantage is speed.'], ['disadvantage', 'عيب', 'dis-ad-VAN-tij', 'One disadvantage is cost.'], ['alternative', 'بديل', 'awl-TUR-nuh-tiv', 'We need an alternative.'], ['concern', 'قلق / تحفّظ', 'kun-SURN', 'I have a concern.'], ['compromise', 'حل وسط', 'KOM-pruh-myz', 'Let us find a compromise.'], ['feasible', 'ممكن التنفيذ', 'FEE-zuh-bul', 'Is it feasible?'],
  ],
  listen: {
    script: ['Manager: How can we reduce waiting time at check-in?', 'Mina: I suggest opening a second desk at 2 p.m. In my opinion, that is when it is busiest.', 'Colleague: I see your point, but we do not have enough staff.', 'Mina: How about moving one person from the back office?', 'Manager: That sounds feasible. Let us try it for two weeks.'],
    q: [mc('What does Mina suggest?', ['A second desk at 2 p.m.', 'Closing check-in', 'More menus'], 0, 'second desk.', 'listening'), mc('What is the concern?', ['Not enough staff', 'High price', 'Bad weather'], 0, 'not enough staff.', 'listening'), mc('How long is the trial?', ['Two weeks', 'Two days', 'Two years'], 0, 'two weeks.', 'listening')],
  },
  speak: {
    dialogue: ['A: What do you think about the new schedule?', 'B: I think it is a good idea, but the shifts are too long.', 'A: I see your point. Why don\'t we make them shorter?', 'B: That is a good suggestion.'],
    roleplay: 'نقاش بين اتنين: اقترح تحسين، الطرف التاني يعارض بأدب، توصلوا لحل وسط.',
    qa: [['What is your opinion about online training?', 'In my opinion, it is flexible but needs discipline.'], ['Why don\'t we start earlier?', 'That is a good idea. I agree.'], ['Do you agree?', 'I see your point, but I have a concern.']],
    challenge: 'قدّم رأي واقتراحين وتحفّظ في دقيقة.',
    pron: ['opinion', 'suggest', 'advantage', 'alternative', 'compromise'],
    situations: ['اقتراح في اجتماع', 'معارضة بلطف', 'الوصول لحل وسط'],
  },
  read: {
    title: 'Giving Opinions Politely',
    text: 'In meetings, how you say your opinion is as important as what you say. Use soft phrases: "In my opinion", "I think", "It seems to me". To suggest, say "Why don\'t we ...?" or "How about ...?" When you disagree, first show respect: "I see your point, but ..." Then give a reason. Finally, offer an alternative or a compromise. This keeps the discussion friendly and helps the team reach a decision faster.',
    ar: 'في الاجتماعات طريقة قول رأيك بنفس أهمية الرأي نفسه. استخدم عبارات ناعمة: "In my opinion" و"I think". للاقتراح قول "Why don\'t we" أو "How about". لما تعارض أظهر احترام الأول: "I see your point, but ..." وبعدين اذكر سبب. وفي الآخر اعرض بديل أو حل وسط. ده بيخلّي النقاش ودي وبيساعد الفريق يوصل لقرار أسرع.',
    vocab: ['soft', 'respect', 'reason'],
    q: [mc('What should you do first when you disagree?', ['Show respect', 'Shout', 'Leave'], 0, 'show respect.', 'reading'), fi('Then give a ______.', ['reason'], 'reason.', 'reading'), mc('What helps the team decide faster?', ['A friendly discussion', 'A long silence', 'A loud voice'], 0, 'friendly discussion.', 'reading')],
  },
  write: [['Write 5 polite suggestions for improving check-in.', 'I suggest / Why don\'t we / How about.', 'I suggest opening a second desk. Why don\'t we offer online check-in? How about adding a welcome drink? We could train staff to work faster. Let\'s test it for two weeks.', ['suggest', 'why don\'t we']], ['Write an email suggesting a change and giving 2 reasons.', 'رأي + أسباب.', 'Dear Ms. Sara, I would like to suggest moving the team meeting to 9 a.m. In my opinion, the morning is quieter. It also gives us more time before check-in. I would appreciate your thoughts. Best regards, Mina', ['suggest', 'opinion']]],
  quiz: [
    mc('I suggest ___ the schedule.', ['changing', 'to change', 'change'], 0, 'suggest + -ing.', 'grammar'), mc('Why ___ we start earlier?', ['don\'t', 'not', 'do not we'], 0, 'don\'t we.', 'grammar'), mc('Polite disagreement:', ['I see your point, but ...', 'You are wrong.', 'No way.'], 0, 'polite.', 'grammar'),
    fi('How about ______ a quiz? (add)', ['adding'], 'How about + -ing.', 'grammar'), mc('Correct:', ['I agree.', 'I am agree.', 'I agreeing.'], 0, 'agree is a verb.', 'grammar'), or('Why don\'t we start earlier?', 'ترتيب السؤال.', 'grammar'), ma([['opinion', 'رأي'], ['advantage', 'ميزة'], ['compromise', 'حل وسط'], ['feasible', 'ممكن التنفيذ']], 'مفردات.', 'vocabulary'),
  ],
});
