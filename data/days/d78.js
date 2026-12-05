import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 78, level: 'B2', cat: 'Leadership',
  objectives: ['أتواصل كقائد: أوضح الاتجاه وأحفّز', 'أستخدم Emphatic structures للتأكيد', 'أوصل رسالة تغيير للفريق', 'أسمع بنشاط (active listening)'],
  related: ['Leadership communication', 'Emphasis', 'Active listening'],
  grammar: {
    titleAr: 'التأكيد: do/does/did emphatic و It is ... that',
    explAr: 'للتأكيد بنزوّد do/does/did قبل الفعل: I do believe in this team. We did finish on time. وللتركيز على جزء من الجملة: It is the team that made this happen. What we need is clear communication. استخدمهم بحساب مش في كل جملة.',
    explEn: 'Use emphatic do/does/did and It is ... that to stress an important idea.',
    rules: ['I do appreciate your effort.', 'We did reach the target!', 'It is our guests that matter most.', 'What we need is trust.', 'مفيش s مع does emphatic: He does want to help'],
    structure: 'do/does/did + base verb | It is + X + that ...',
    positive: ['I really do value your ideas.', 'It is teamwork that makes us strong.', 'What matters is the guest.'],
    negative: ['I did not say that. (تصحيح)', 'It is not the price that matters.', 'He does not mean to upset you.'],
    questions: ['What do you want from this team?', 'Do you understand the goal?', 'Is it clear?'],
    mistakes: [
      { wrong: 'I do believes in you.', right: 'I do believe in you.', noteAr: 'base verb.' },
      { wrong: 'It is the team who did made it.', right: 'It is the team that made it.', noteAr: 'تركيب واحد.' },
      { wrong: 'He did finished.', right: 'He did finish.', noteAr: 'did + base.' },
    ],
    hotel: ['I do want every guest to feel welcome.', 'It is our service that makes us different.', 'What we need is a consistent welcome.'],
  },
  vocab: [
    ['inspire', 'يلهم', 'in-SPYR', 'Leaders inspire.'], ['direction', 'اتجاه', 'duh-REK-shun', 'Give clear direction.'], ['trust', 'ثقة', 'trust', 'Trust is earned.'], ['active listening', 'استماع نشط', 'AK-tiv LIS-uh-ning', 'Practice active listening.'], ['acknowledge', 'يعترف بـ', 'ak-NOL-ij', 'Acknowledge good work.'], ['clarity', 'وضوح', 'KLAIR-i-tee', 'Communicate with clarity.'],
    ['alignment', 'توافق', 'uh-LYN-ment', 'We need alignment.'], ['encourage', 'يشجّع', 'en-KUR-ij', 'Encourage questions.'], ['transparent', 'شفاف', 'trans-PAIR-unt', 'Be transparent.'], ['commitment', 'التزام', 'kuh-MIT-ment', 'Show commitment.'], ['recognize', 'يقدّر', 'REK-ug-nyz', 'Recognize effort.'], ['vision', 'رؤية', 'VIZH-un', 'Share the vision.'],
  ],
  listen: {
    script: ['Mina: Thank you all for coming. I do want to start by saying thank you. We did reach our target last month.', 'Mina: It is your effort that made this happen.', 'Staff: What is next?', 'Mina: What we need now is consistency. Our goal is a warm welcome for every guest, every time.', 'Mina: I do want to hear your ideas. What would help you?'],
    q: [mc('What did the team do?', ['Reached the target', 'Missed it', 'Closed'], 0, 'reached target.', 'listening'), mc('What do they need now?', ['Consistency', 'More rooms', 'A holiday'], 0, 'consistency.', 'listening'), mc('What does Mina want to hear?', ['Their ideas', 'Their complaints only', 'Nothing'], 0, 'ideas.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: I do appreciate your hard work.', 'Staff: Thank you.', 'Mina: It is our guests that matter most, so what we need is a consistent welcome.', 'Staff: We will do it.'],
    roleplay: 'اعمل كلمة قصيرة لفريقك: شكر، هدف، رسالة تغيير بسيطة، وطلب أفكار، بـ 4 جمل تأكيد.',
    qa: [['How do you show you listen?', 'I look at the person and repeat the main point.'], ['What matters most to you?', 'It is the guest that matters most.'], ['What do we need?', 'What we need is trust.']],
    challenge: 'قول 6 جمل تأكيد مناسبة لقائد.',
    pron: ['inspire', 'clarity', 'alignment', 'transparent', 'commitment'],
    situations: ['كلمة للفريق', 'تشجيع بعد غلطة', 'إعلان تغيير'],
  },
  read: {
    title: 'How Leaders Communicate',
    text: 'Leaders communicate with clarity and care. They explain the direction and the reason, not only the task. They are transparent, so people trust them. They listen actively: they pay attention, repeat what they heard and ask questions. They recognize good work in public and give criticism in private. When change comes, they do explain why, and they invite people to help. It is trust that makes teams follow a leader in difficult times.',
    ar: 'القادة بيتواصلوا بوضوح واهتمام. بيشرحوا الاتجاه والسبب مش المهمة بس. بيكونوا شفافين فالناس بتثق فيهم. بيسمعوا بنشاط: بينتبهوا وبيكرروا اللي سمعوه وبيسألوا. بيقدّروا الشغل الكويس قدام الناس وبيدّوا النقد في خصوصية. لما التغيير يجي بيشرحوا ليه فعلاً وبيدعوا الناس تساعد. الثقة هي اللي بتخلي الفرق تتبع القائد في الأوقات الصعبة.',
    vocab: ['care', 'public', 'follow'],
    q: [mc('What do leaders explain?', ['Direction and reason', 'Only the task', 'Nothing'], 0, 'direction and reason.', 'reading'), fi('They give criticism in ______.', ['private'], 'private.', 'reading'), mc('What makes teams follow in hard times?', ['Trust', 'Fear', 'Luck'], 0, 'trust.', 'reading')],
  },
  write: [['Write a short team message after a success (5 sentences).', 'emphatic.', 'Dear team, I do want to thank you. We did reach our target. It is your effort that made this happen. What we need now is consistency. I do believe we can do it again.', ['do', 'did', 'it is']], ['Write 4 active-listening phrases.', 'repeat/clarify.', 'So what I hear is that the schedule is too tight. Could you tell me more? Let me check I understood. Thank you for being honest.', ['so what i hear', 'could you']]],
  quiz: [
    mc('I ___ appreciate your effort. (emphasis)', ['do', 'does', 'did to'], 0, 'do.', 'grammar'), mc('It is the team ___ made it happen.', ['that', 'what', 'where'], 0, 'that.', 'grammar'), mc('He does ___ to help.', ['want', 'wants', 'wanting'], 0, 'base verb.', 'grammar'),
    fi('We ______ reach the target! (did)', ['did'], 'did.', 'grammar'), mc('What we need ___ trust.', ['is', 'are', 'be'], 0, 'is.', 'grammar'), or('It is our guests that matter most.', 'ترتيب الجملة.', 'grammar'), ma([['inspire', 'يلهم'], ['clarity', 'وضوح'], ['transparent', 'شفاف'], ['commitment', 'التزام']], 'مفردات.', 'vocabulary'),
  ],
});
