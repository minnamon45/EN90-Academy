import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 54, level: 'B1', cat: 'Business Communication',
  objectives: ['أرد على مكالمة شغل وأحوّلها', 'أسجّل رسالة وأتأكد من البيانات', 'أتهجّى أسماء وأرقام بالتليفون', 'أستخدم عبارات التليفون المهنية'],
  related: ['Telephone', 'Taking messages', 'Spelling'],
  grammar: {
    titleAr: 'Telephone English: Polite Phrases and Clarifying',
    explAr: 'للرد: Good morning, Nile Hotel, Mina speaking. How may I help you? للتحويل: Could you hold, please? I will put you through. لأخذ رسالة: Can I take a message? للتأكد: Could you repeat that? Did you say ...? للتهجّي: A for Alpha, B for Bravo (أو أي كلمات واضحة).',
    explEn: 'Use set phrases on the phone. Always repeat names and numbers to check them.',
    rules: ['Speaking = أنا المتحدث (This is Mina / Mina speaking)', 'Could you hold, please?', 'I will put you through.', 'Could you spell that, please?', 'Let me repeat that to confirm.'],
    structure: 'Greeting + name + How may I help you? | Could you + verb ...?',
    positive: ['I will transfer your call.', 'May I take a message?', 'Let me check and call you back.'],
    negative: ['I am afraid he is not available.', 'I did not catch your name.', 'The line is not clear.'],
    questions: ['Who is calling, please?', 'Could you speak more slowly?', 'Would you like to leave a message?'],
    mistakes: [
      { wrong: 'Who are you?', right: 'May I ask who is calling?', noteAr: 'مهذب.' },
      { wrong: 'Wait.', right: 'Could you hold, please?', noteAr: 'مهذب.' },
      { wrong: 'He is not here, bye.', right: 'I am afraid he is not available. May I take a message?', noteAr: 'اعرض مساعدة.' },
    ],
    hotel: ['Good morning, Nile Hotel, Mina speaking. How may I help you?', 'Could you hold, please? I will put you through to reservations.', 'May I take your name and room number?', 'Thank you for calling. Have a nice day.'],
  },
  vocab: [
    ['speaking', 'معاك (على التليفون)', 'SPEE-king', 'Mina speaking.'], ['hold on', 'يستنى على الخط', 'hold on', 'Please hold on.'], ['put through', 'يحوّل المكالمة', 'poot throo', 'I will put you through.'], ['transfer', 'يحوّل', 'TRANS-fur', 'I will transfer your call.'], ['take a message', 'يسجّل رسالة', 'tayk uh MES-ij', 'May I take a message?'], ['call back', 'يرجّع الاتصال', 'kawl bak', 'He will call you back.'],
    ['extension', 'رقم داخلي', 'ik-STEN-shun', 'Extension 204.'], ['line', 'الخط', 'lyn', 'The line is busy.'], ['available', 'متاح', 'uh-VAY-luh-bul', 'He is not available now.'], ['spell', 'يتهجّى', 'spel', 'Could you spell your name?'], ['repeat', 'يعيد', 'ri-PEET', 'Could you repeat that?'], ['voicemail', 'بريد صوتي', 'VOYS-mayl', 'Leave a voicemail.'],
  ],
  listen: {
    script: ['Mina: Good morning, Nile Hotel, Mina speaking. How may I help you?', 'Caller: Hello, may I speak to Ms. Hana in sales?', 'Mina: I am afraid she is not available. May I take a message?', 'Caller: Yes. My name is Karim Nabil. Please ask her to call me at 0100 555 1234.', 'Mina: Could you spell your last name? N-A-B-I-L. Let me repeat the number to confirm. I will give her the message today.'],
    q: [mc('Who does the caller want?', ['Ms. Hana', 'Mina', 'The chef'], 0, 'Hana.', 'listening'), mc('What is the caller\'s last name?', ['Nabil', 'Hana', 'Adam'], 0, 'Nabil.', 'listening'), mc('What does Mina do at the end?', ['Repeats the number to confirm', 'Hangs up', 'Transfers'], 0, 'repeats.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Nile Hotel, Mina speaking.', 'Caller: I would like the spa, please.', 'Mina: Could you hold, please? I will put you through.', 'Caller: Thank you.'],
    roleplay: 'اعمل 3 مكالمات: رد وتحويل، رسالة لشخص غايب، وحجز. اتهجّى الاسم وكرر الرقم.',
    qa: [['How do you answer the phone?', 'Good morning, Nile Hotel, Mina speaking. How may I help you?'], ['What if the person is not available?', 'I am afraid he is not available. May I take a message?'], ['What do you do if you do not understand?', 'I say: Could you repeat that, please?']],
    challenge: 'اتدرب على تهجي 5 أسماء و3 أرقام تليفون بوضوح.',
    pron: ['extension', 'available', 'voicemail', 'transfer', 'message'],
    situations: ['رد على مكالمة', 'تحويل مكالمة', 'تسجيل رسالة'],
  },
  read: {
    title: 'Telephone Skills',
    text: 'On the phone, people cannot see your face, so your voice must sound friendly and clear. Answer with a greeting, the hotel name and your name. Listen carefully and do not interrupt. If you do not understand, politely ask the caller to repeat. When you take a message, write the name, the company, the phone number and the reason for calling, then read it back. Before you end the call, summarize what will happen next and thank the caller.',
    ar: 'على التليفون الناس مش شايفة وشك فلازم صوتك يبقى ودود وواضح. رد بتحية واسم الفندق واسمك. اسمع كويس ومتقاطعش. لو مفهمتش اطلب بأدب من المتصل يعيد. لما تسجّل رسالة اكتب الاسم والشركة ورقم التليفون وسبب الاتصال وبعدين اقراها تاني. قبل ما تنهي المكالمة لخّص اللي هيحصل بعد كده واشكر المتصل.',
    vocab: ['interrupt', 'carefully', 'summarize'],
    q: [mc('How should your voice sound?', ['Friendly and clear', 'Fast', 'Quiet'], 0, 'friendly and clear.', 'reading'), fi('Read the message ______ to the caller.', ['back'], 'back.', 'reading'), mc('What do you do before ending the call?', ['Summarize next steps and thank', 'Hang up', 'Transfer'], 0, 'summarize.', 'reading')],
  },
  write: [['Write a phone message note.', 'اسم، رقم، سبب.', 'To: Ms. Hana. From: Karim Nabil. Phone: 0100 555 1234. Message: please call back about the conference booking. Taken by: Mina, 10:15 a.m.', ['message', 'call back']], ['Write a short phone script for answering and transferring.', '5 جمل.', 'Good morning, Nile Hotel, Mina speaking. How may I help you? May I ask who is calling? Could you hold, please? I will put you through to reservations. Thank you for calling.', ['hold', 'put you through']]],
  quiz: [
    mc('Polite way to ask someone to wait:', ['Could you hold, please?', 'Wait!', 'Hold.'], 0, 'polite.', 'grammar'), mc('When someone is not available:', ['May I take a message?', 'Bye.', 'Call later.'], 0, 'take a message.', 'grammar'), mc('To confirm the number:', ['Let me repeat that.', 'No problem.', 'I know.'], 0, 'repeat.', 'grammar'),
    fi('Could you ______ your name? (spell)', ['spell'], 'spell.', 'grammar'), mc('Correct greeting:', ['Nile Hotel, Mina speaking.', 'Who is?', 'Yes?'], 0, 'greeting.', 'grammar'), or('I will put you through to reservations.', 'ترتيب الجملة.', 'grammar'), ma([['extension', 'رقم داخلي'], ['transfer', 'يحوّل'], ['voicemail', 'بريد صوتي'], ['spell', 'يتهجّى']], 'مفردات.', 'vocabulary'),
  ],
});
