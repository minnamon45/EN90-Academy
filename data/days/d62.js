import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 62, level: 'B2', cat: 'Business English',
  objectives: ['أشرح الاستراتيجية بكلمات بسيطة', 'أعمل SWOT بالإنجليزي', 'أتكلم عن المستقبل بأشكال متنوعة', 'أقارن بين نقاط القوة والفرص'],
  related: ['Strategy', 'SWOT', 'Future forms'],
  grammar: {
    titleAr: 'Future Forms: will / going to / Present Continuous / Future Continuous',
    explAr: 'will: قرار لحظي أو توقع. going to: خطة. Present Continuous: ترتيب مؤكد (We are meeting the owner on Monday). Future Continuous will be + -ing: حاجة هتبقى شغالة في وقت معين (At 9 a.m. we will be training). للجداول الرسمية Present Simple (The course starts on Monday).',
    explEn: 'Choose the future form by meaning: plan, arrangement, prediction, or action in progress at a future time.',
    rules: ['I think revenue will grow. (prediction)', 'We are going to open a spa. (plan)', 'We are meeting the owner on Monday. (arrangement)', 'At 9 we will be training. (in progress)', 'The conference starts on Friday. (schedule)'],
    structure: 'will | going to | am/is/are + -ing | will be + -ing',
    positive: ['We will focus on guest experience.', 'We are going to expand next year.', 'At this time next month, we will be hosting a conference.'],
    negative: ['We will not reduce quality.', 'We are not going to raise prices this year.', 'We will not be using the old system.'],
    questions: ['What are you going to do next?', 'Will this strategy work?', 'What will you be doing in 2028?'],
    mistakes: [
      { wrong: 'Tomorrow I will to meet him.', right: 'Tomorrow I am meeting him.', noteAr: 'ترتيب مؤكد.' },
      { wrong: 'We will going to expand.', right: 'We are going to expand.', noteAr: 'will أو going to.' },
      { wrong: 'At 9 we will training.', right: 'At 9 we will be training.', noteAr: 'will be + -ing.' },
    ],
    hotel: ['We are going to renovate the lobby in January.', 'The spa will open in March.', 'At 9 a.m. tomorrow we will be training the new team.'],
  },
  vocab: [
    ['strategy', 'استراتيجية', 'STRAT-uh-jee', 'Our strategy is quality first.'], ['vision', 'رؤية', 'VIZH-un', 'The vision is long term.'], ['mission', 'رسالة', 'MISH-un', 'The mission explains why we exist.'], ['SWOT', 'قوة وضعف وفرص وتهديدات', 'swot', 'Do a SWOT analysis.'], ['strength', 'نقطة قوة', 'strength', 'Location is a strength.'], ['weakness', 'نقطة ضعف', 'WEEK-nis', 'A weakness is old equipment.'],
    ['opportunity', 'فرصة', 'op-er-TYOO-ni-tee', 'Tourism growth is an opportunity.'], ['threat', 'تهديد', 'thret', 'New hotels are a threat.'], ['expand', 'يتوسّع', 'ik-SPAND', 'We plan to expand.'], ['competitive advantage', 'ميزة تنافسية', 'kum-PET-i-tiv ad-VAN-tij', 'Service is our advantage.'], ['long term', 'طويل المدى', 'long turm', 'Think long term.'], ['priority', 'أولوية', 'pry-OR-i-tee', 'Priority one is quality.'],
  ],
  listen: {
    script: ['Manager: Let us do a SWOT. What are our strengths?', 'Mina: Our location and our friendly staff.', 'Manager: And weaknesses?', 'Mina: Old equipment in the gym. An opportunity is the growth in tourism. A threat is new hotels nearby.', 'Manager: So what are we going to do?', 'Mina: We are going to renovate the gym in January. At this time next year, we will be offering a new wellness program.'],
    q: [mc('What is a strength?', ['Location and friendly staff', 'Old gym', 'New hotels'], 0, 'location, staff.', 'listening'), mc('What is a threat?', ['New hotels nearby', 'Tourism growth', 'A new gym'], 0, 'new hotels.', 'listening'), mc('When will they renovate the gym?', ['In January', 'In December', 'Next week'], 0, 'January.', 'listening')],
  },
  speak: {
    dialogue: ['A: What is our main strength?', 'B: Our team. They are friendly and experienced.', 'A: And our plan?', 'B: We are going to invest in training, and we will measure the results every quarter.'],
    roleplay: 'قدّم SWOT لقسمك (2 لكل خانة) واعرض 3 خطوات قادمة بأشكال مستقبل مختلفة.',
    qa: [['What is your strategy?', 'Our strategy is to focus on service quality.'], ['What is going to change next year?', 'We are going to open a spa.'], ['What will you be doing in 5 years?', 'I will be managing a department.']],
    challenge: 'اقول 8 جمل مستقبل بأشكال مختلفة عن خطة فندق.',
    pron: ['strategy', 'opportunity', 'threat', 'competitive', 'expand'],
    situations: ['عرض SWOT', 'شرح خطة السنة', 'مقارنة بمنافس'],
  },
  read: {
    title: 'What Is Strategy?',
    text: 'Strategy is a plan to reach a long-term goal. It answers three questions: Where are we now? Where do we want to be? How will we get there? A SWOT analysis helps: strengths and weaknesses are inside the company, opportunities and threats come from outside. A good strategy uses strengths to take opportunities and protects the business from threats. For example, a hotel with a strong team may expand into corporate events, because companies are looking for good venues.',
    ar: 'الاستراتيجية خطة للوصول لهدف طويل المدى. بتجاوب على 3 أسئلة: إحنا فين دلوقتي؟ عايزين نبقى فين؟ هنوصل ازاي؟ تحليل SWOT بيساعد: القوة والضعف جوه الشركة، والفرص والتهديدات من بره. الاستراتيجية الكويسة بتستخدم القوة لاستغلال الفرص وبتحمي البزنس من التهديدات. مثلاً فندق عنده فريق قوي ممكن يتوسّع في فعاليات الشركات لأن الشركات بتدوّر على أماكن كويسة.',
    vocab: ['inside', 'outside', 'protect'],
    q: [mc('Which are inside the company?', ['Strengths and weaknesses', 'Opportunities and threats', 'Prices only'], 0, 'S and W.', 'reading'), fi('Strategy is a plan to reach a ______ goal.', ['long-term'], 'long-term.', 'reading'), mc('A good strategy uses strengths to...', ['Take opportunities', 'Hide problems', 'Cut staff'], 0, 'take opportunities.', 'reading')],
  },
  write: [['Write a mini SWOT for a hotel (4 lines).', 'S, W, O, T.', 'Strengths: friendly staff and a good location. Weaknesses: old gym equipment. Opportunities: more tourists are coming. Threats: new hotels are opening nearby.', ['strengths', 'threats']], ['Write 5 sentences about your plans using different future forms.', 'will / going to / continuing.', 'We are going to renovate the gym. The spa will open in March. We are meeting the owner on Monday. At 9 a.m. we will be training staff.', ['going to', 'will be']]],
  quiz: [
    mc('Plan: We ___ renovate the gym.', ['are going to', 'will to', 'are going'], 0, 'going to.', 'grammar'), mc('Arrangement: We ___ the owner on Monday.', ['are meeting', 'will meeting', 'meet will'], 0, 'present continuous.', 'grammar'), mc('At 9 a.m. we ___ training.', ['will be', 'will', 'are'], 0, 'future continuous.', 'grammar'),
    fi('The course ______ on Monday. (schedule, start)', ['starts'], 'Present Simple.', 'grammar'), mc('Correct:', ['We will not reduce quality.', 'We will not to reduce quality.', 'We not will reduce.'], 0, 'will not + base.', 'grammar'), or('We are going to renovate the gym.', 'ترتيب الجملة.', 'grammar'), ma([['strategy', 'استراتيجية'], ['opportunity', 'فرصة'], ['threat', 'تهديد'], ['expand', 'يتوسّع']], 'مفردات.', 'vocabulary'),
  ],
});
