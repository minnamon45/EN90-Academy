import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 73, level: 'B2', cat: 'Professional Speaking',
  objectives: ['أبني كلام منظم (مقدمة، نقاط، خاتمة)', 'أستخدم Signposting', 'أتحكم في السرعة والوقفات', 'أتكلم بثقة قدام مجموعة'],
  related: ['Speaking', 'Signposting', 'Structure'],
  grammar: {
    titleAr: 'Signposting Language (علامات الطريق في الكلام)',
    explAr: 'عبارات بتقول للجمهور إنت فين: للبداية (I would like to talk about ...)، للترتيب (First, Second, Finally)، للانتقال (Now let us move on to ...)، للتلخيص (To sum up)، للمثال (For example). كمان الوقفات القصيرة (pauses) بتخلي الكلام واضح.',
    explEn: 'Signposts tell the audience where you are in the talk.',
    rules: ['I would like to talk about three points.', 'First, ... Second, ... Finally, ...', 'Now let us move on to ...', 'To sum up, ...', 'For example, ...'],
    structure: 'Opening + signposts + summary',
    positive: ['Today I will explain our new plan.', 'Let me give you an example.', 'To conclude, we have three actions.'],
    negative: ['I will not go into detail today.', 'I do not want to take too much of your time.', 'That is not the main point.'],
    questions: ['Does that make sense?', 'Are there any questions?', 'Shall I continue?'],
    mistakes: [
      { wrong: 'I will speak about of three points.', right: 'I will talk about three points.', noteAr: 'talk about.' },
      { wrong: 'At the end, I want finish.', right: 'To conclude, I would like to finish with ...', noteAr: 'عبارة ختام.' },
      { wrong: 'Speaking very fast', right: 'Pause between points', noteAr: 'وقفات.' },
    ],
    hotel: ['Today I will talk about guest service.', 'First, greeting. Second, listening. Finally, solving problems.', 'To sum up, a smile and a clear answer solve most problems.'],
  },
  vocab: [
    ['introduce', 'يقدّم / يعرّف', 'in-truh-DYOOS', 'Let me introduce the topic.'], ['outline', 'يعرض الخطوط العريضة', 'OWT-lyn', 'I will outline three points.'], ['signpost', 'علامة إرشاد', 'SYN-pohst', 'Use signposts.'], ['emphasize', 'يشدّد', 'EM-fuh-syz', 'I want to emphasize this.'], ['pause', 'وقفة', 'pawz', 'Pause after a key point.'], ['volume', 'مستوى الصوت', 'VOL-yoom', 'Raise the volume.'],
    ['eye contact', 'تواصل بالعين', 'eye KON-takt', 'Keep eye contact.'], ['confident', 'واثق', 'KON-fi-dunt', 'Sound confident.'], ['summarize', 'يلخّص', 'SUM-uh-ryz', 'Summarize at the end.'], ['audience', 'الجمهور', 'AW-dee-uns', 'Know your audience.'], ['pace', 'سرعة الكلام', 'pays', 'Slow your pace.'], ['body language', 'لغة الجسد', 'BOD-ee LANG-gwij', 'Use open body language.'],
  ],
  listen: {
    script: ['Mina: Good morning, everyone. Today I would like to talk about guest service. I will outline three points.', 'Mina: First, the greeting. Second, listening. Finally, solving problems.', 'Mina: Let me give you an example. Last week a guest was upset about noise, and we moved him quickly.', 'Mina: Now let us move on to the last point.', 'Mina: To sum up, a smile and a clear answer solve most problems. Thank you. Any questions?'],
    q: [mc('How many points will he outline?', ['Three', 'Five', 'One'], 0, 'three.', 'listening'), mc('What was the example about?', ['An upset guest', 'A broken lift', 'A menu'], 0, 'upset guest.', 'listening'), mc('How does he end?', ['To sum up, then questions', 'He leaves', 'He sings'], 0, 'to sum up.', 'listening')],
  },
  speak: {
    dialogue: ['A: Good morning. Today I will talk about service.', 'A: First, greeting. Second, listening.', 'A: Now let us move on to problem solving.', 'A: To sum up, listen and respond clearly.'],
    roleplay: 'اتكلم دقيقتين عن موضوع من شغلك: مقدمة، 3 نقاط بـ First/Second/Finally، مثال، وخاتمة To sum up.',
    qa: [['How do you start a talk?', 'Good morning. Today I would like to talk about ...'], ['How do you move to the next point?', 'Now let us move on to ...'], ['How do you end?', 'To sum up, ... Thank you. Any questions?']],
    challenge: 'سجّل دقيقة كلام وراجع الوقفات والسرعة.',
    pron: ['outline', 'emphasize', 'summarize', 'audience', 'confident'],
    situations: ['افتتاح كلمة', 'الانتقال بين النقاط', 'ختام ومناقشة'],
  },
  read: {
    title: 'Speaking with Structure',
    text: 'A clear talk has a beginning, a middle and an end. In the opening, greet the audience and say your topic. Tell them how many points you will make. In the middle, use signposts like first, second and finally, and give one example for each point. Speak slowly, pause after key ideas and keep eye contact. At the end, summarize your points and thank the audience. Most nervous speakers improve quickly when they practice aloud, not silently.',
    ar: 'الكلام الواضح له بداية ووسط ونهاية. في الافتتاح رحّب بالجمهور وقول موضوعك. قولهم هتقول كام نقطة. في الوسط استخدم علامات زي first وsecond وfinally وادّي مثال لكل نقطة. اتكلم ببطء واعمل وقفة بعد الأفكار المهمة وخلّي تواصل بالعين. في الآخر لخّص نقطك واشكر الجمهور. أغلب المتحدثين المتوترين بيتحسنوا بسرعة لما يتدربوا بصوت عالي مش في سكوت.',
    vocab: ['beginning', 'nervous', 'aloud'],
    q: [mc('What do you do in the opening?', ['Greet and say your topic', 'Say goodbye', 'Show the bill'], 0, 'greet and topic.', 'reading'), fi('Pause after key ______.', ['ideas'], 'ideas.', 'reading'), mc('How do nervous speakers improve?', ['Practice aloud', 'Stay silent', 'Avoid talks'], 0, 'aloud.', 'reading')],
  },
  write: [['Write the script of a 1-minute talk (opening, 3 points, ending).', 'signposts.', 'Good morning. Today I will talk about guest service. I will outline three points. First, greeting. Second, listening. Finally, solving problems. For example, last week we moved a guest quickly. To sum up, a smile and a clear answer solve most problems. Thank you.', ['first', 'to sum up']], ['Write 5 signpost sentences.', 'تنقل بين النقاط.', 'Let me start with the first point. Now let us move on to the second. For example, ... Before I finish, I would like to emphasize ... To conclude, ...', ['let us', 'to conclude']]],
  quiz: [
    mc('Start a talk:', ['Today I would like to talk about ...', 'So.', 'Ok whatever'], 0, 'opening.', 'grammar'), mc('Move on:', ['Now let us move on to ...', 'Next stop.', 'Bye.'], 0, 'transition.', 'grammar'), mc('End a talk:', ['To sum up, ...', 'That is all I know.', 'Never mind.'], 0, 'summary.', 'grammar'),
    fi('First, Second, ______.', ['Finally', 'Third'], 'order.', 'grammar'), mc('Good delivery:', ['Pause after key ideas', 'Speak as fast as possible', 'Look at the floor'], 0, 'pause.', 'grammar'), or('Now let us move on to the second point.', 'ترتيب الجملة.', 'grammar'), ma([['outline', 'يعرض الخطوط'], ['pause', 'وقفة'], ['pace', 'سرعة'], ['emphasize', 'يشدد']], 'مفردات.', 'vocabulary'),
  ],
});
