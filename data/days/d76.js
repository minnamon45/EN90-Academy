import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 76, level: 'B2', cat: 'Professional Speaking',
  objectives: ['أتعامل مع محادثة صعبة باحترام', 'أستخدم I-statements وعبارات التلطيف', 'أعتذر وأرفض بأدب', 'أنقل أخبار سيئة بوضوح'],
  related: ['Difficult conversations', 'Softening', 'Apologies'],
  grammar: {
    titleAr: 'Softening Language وI-statements',
    explAr: 'علشان محدش يحس بهجوم: I-statements (I feel concerned when the report is late) بدل You-statements (You are always late). عبارات تلطيف: I am afraid, unfortunately, it seems that, I wonder if, a little, slightly. وللأخبار السيئة: بداية لطيفة + الحقيقة + حل.',
    explEn: 'Use I-statements and softeners to be honest without attacking.',
    rules: ['I feel worried when deadlines are missed.', 'Unfortunately, we cannot approve it.', 'I am afraid there has been a mistake.', 'It seems that there is a misunderstanding.', 'I wonder if we could find another option.'],
    structure: 'I + feel/think + situation | softener + fact | offer a solution',
    positive: ['I would like to discuss something with you.', 'I appreciate your effort, and I think we can improve.', 'I wonder if we could change the schedule.'],
    negative: ['I am afraid I cannot agree.', 'Unfortunately, we are not able to offer a refund.', 'I do not think this is working yet.'],
    questions: ['How do you see the situation?', 'Could we talk about what happened?', 'What would help you?'],
    mistakes: [
      { wrong: 'You are always late!', right: 'I noticed you were late three times. Can we talk about it?', noteAr: 'حقائق + I.' },
      { wrong: 'No. We cannot.', right: 'I am afraid we cannot, but we can offer ...', noteAr: 'تلطيف + بديل.' },
      { wrong: 'That is your fault.', right: 'Let us look at what happened.', noteAr: 'من غير لوم.' },
    ],
    hotel: ['I am afraid the room you booked is not available. May I offer an upgrade?', 'Unfortunately, we cannot refund this rate, but we can change your dates.', 'I apologize for the mistake. Let me fix it right away.'],
  },
  vocab: [
    ['difficult conversation', 'محادثة صعبة', 'DIF-i-kult kon-ver-SAY-shun', 'Prepare for a difficult conversation.'], ['apologize', 'يعتذر', 'uh-POL-uh-jyz', 'I apologize for the delay.'], ['unfortunately', 'للأسف', 'un-FOR-chuh-nit-lee', 'Unfortunately, it is full.'], ['concern', 'قلق', 'kun-SURN', 'I have a concern.'], ['calm', 'هادئ', 'kahm', 'Stay calm.'], ['respectful', 'محترم', 'ri-SPEKT-ful', 'Be respectful.'],
    ['bad news', 'أخبار سيئة', 'bad nooz', 'Give bad news clearly.'], ['empathy', 'تعاطف', 'EM-puh-thee', 'Show empathy.'], ['understand', 'يفهم', 'un-der-STAND', 'I understand your frustration.'], ['refuse', 'يرفض', 'ri-FYOOZ', 'We must refuse politely.'], ['solution', 'حل', 'suh-LOO-shun', 'Offer a solution.'], ['follow up', 'يتابع', 'FOL-oh up', 'I will follow up tomorrow.'],
  ],
  listen: {
    script: ['Mina: Thank you for meeting me. I would like to discuss something. I noticed the reports were late twice this month.', 'Staff: I am sorry. I have been very busy.', 'Mina: I understand. I feel concerned because the manager needs them on time. I wonder if we could change your schedule.', 'Staff: That would help.', 'Mina: Good. Unfortunately, I cannot give you more time, but I can ask Sara to help. I will follow up on Friday.'],
    q: [mc('What was the problem?', ['Reports were late', 'A broken key', 'A rude guest'], 0, 'late reports.', 'listening'), mc('What does Mina offer?', ['Help from Sara', 'More days off', 'A bonus'], 0, 'Sara.', 'listening'), mc('When will Mina follow up?', ['Friday', 'Monday', 'Next year'], 0, 'Friday.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: I am afraid I have some bad news.', 'Guest: What is it?', 'Mina: Unfortunately, the room is not available. I apologize. May I offer an upgrade?', 'Guest: That would be fine.'],
    roleplay: 'انقل خبر سيئ لضيف أو زميل: ابدأ بلطف، قول الحقيقة بوضوح، اعتذر، اعرض حل، واتفق على متابعة.',
    qa: [['How do you start a difficult conversation?', 'I would like to discuss something with you.'], ['How do you refuse politely?', 'I am afraid I cannot, but I can offer another option.'], ['What is an I-statement?', 'It says how I feel or think, not what you did wrong.']],
    challenge: 'حوّل 6 جمل هجومية (You ...) لـ I-statements مهذبة.',
    pron: ['unfortunately', 'empathy', 'concern', 'apologize', 'respectful'],
    situations: ['إعلان خبر سيئ', 'رفض طلب', 'معالجة تأخير متكرر'],
  },
  read: {
    title: 'Handling Difficult Conversations',
    text: 'Difficult conversations are part of every job. Prepare first: know the facts and the result you want. Choose a private place and stay calm. Start with respect, then describe the situation without blaming, using I-statements: "I noticed that ..." or "I feel concerned that ..." Listen to the other person and show empathy. Offer a solution or ask for ideas. Finally, agree on next steps and follow up. Honest, kind communication solves problems faster than silence.',
    ar: 'المحادثات الصعبة جزء من كل شغل. استعد الأول: اعرف الحقائق والنتيجة اللي عايزها. اختار مكان خاص وخليك هادي. ابدأ باحترام وبعدين اوصف الموقف من غير لوم باستخدام I-statements: "I noticed that ..." أو "I feel concerned that ...". اسمع للتاني واظهر تعاطف. اعرض حل أو اطلب أفكار. في الآخر اتفقوا على الخطوات الجاية وتابع. التواصل الصادق واللطيف بيحل المشاكل أسرع من السكوت.',
    vocab: ['blame', 'private', 'honest'],
    q: [mc('Where should the conversation happen?', ['A private place', 'In front of everyone', 'On a bus'], 0, 'private.', 'reading'), fi('Use I-______.', ['statements'], 'I-statements.', 'reading'), mc('What is faster than silence?', ['Honest, kind communication', 'Anger', 'Avoiding'], 0, 'honest kind.', 'reading')],
  },
  write: [['Write a polite message giving bad news to a guest.', '4 جمل.', 'Dear Mr. Adam, I am afraid we cannot offer the sea-view room you booked because of a maintenance problem. I apologize for the inconvenience. We can offer a larger room at the same price. Please let me know if this suits you.', ['afraid', 'apologize']], ['Rewrite 3 blaming sentences as I-statements.', 'I-statements.', 'I noticed you were late three times. I feel concerned when the report is late. I would like to understand what is happening.', ['i noticed', 'i feel']]],
  quiz: [
    mc('Better than "You are late!":', ['I noticed you were late twice.', 'Stop being late.', 'Late again.'], 0, 'I-statement.', 'grammar'), mc('Polite refusal:', ['I am afraid I cannot, but ...', 'No.', 'Never.'], 0, 'softener.', 'grammar'), mc('Bad news starts with:', ['Unfortunately, ...', 'LOL.', 'Hey.'], 0, 'unfortunately.', 'grammar'),
    fi('I ______ concerned about the delay. (feel)', ['feel'], 'I feel.', 'grammar'), mc('After a difficult talk:', ['Agree next steps and follow up', 'Forget it', 'Avoid them'], 0, 'follow up.', 'grammar'), or('I am afraid I have some bad news.', 'ترتيب الجملة.', 'grammar'), ma([['empathy', 'تعاطف'], ['concern', 'قلق'], ['refuse', 'يرفض'], ['calm', 'هادئ']], 'مفردات.', 'vocabulary'),
  ],
});
