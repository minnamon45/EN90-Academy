import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 50, level: 'B1', cat: 'Business Communication',
  objectives: ['أكتب طلب (request) وأتابعه (follow-up) بأدب', 'أستخدم Indirect questions', 'أحدد ميعاد وأذكّر بلطف', 'أرد على طلب بالقبول أو الرفض'],
  related: ['Requests', 'Follow-up', 'Indirect questions'],
  grammar: {
    titleAr: 'Indirect Questions للأدب',
    explAr: 'علشان نكون مهذبين نبدأ بـ Could you tell me ... / Do you know ... / I was wondering if ... وبعدها ترتيب الجملة الخبرية (فاعل + فعل) من غير do/does. Where is the office? → Could you tell me where the office is? والسؤال yes/no بـ if أو whether.',
    explEn: 'Indirect questions are more polite. After the opening phrase, use statement word order.',
    rules: ['Could you tell me when the meeting starts?', 'Do you know if the report is ready?', 'I was wondering whether you could help.', 'من غير do/does في الجزء التاني', 'ومن غير علامة استفهام لو الجملة خبرية (I wonder if ...)'],
    structure: 'Could you tell me + wh-word + subject + verb?',
    positive: ['Could you tell me where the training room is?', 'I would like to know when you will send it.', 'I was wondering if you could extend the deadline.'],
    negative: ['I do not know when it starts.', 'Could you tell me why it did not arrive?', 'I am not sure whether he received it.'],
    questions: ['Do you know what time the session ends?', 'Could you let me know if you are available?', 'Can you tell me who is in charge?'],
    mistakes: [
      { wrong: 'Could you tell me where is the room?', right: 'Could you tell me where the room is?', noteAr: 'ترتيب خبري.' },
      { wrong: 'Do you know what time does it start?', right: 'Do you know what time it starts?', noteAr: 'من غير does.' },
      { wrong: 'I wonder do you have time.', right: 'I wonder if you have time.', noteAr: 'if.' },
    ],
    hotel: ['Could you tell me what time breakfast starts?', 'I was wondering if I could have a late check-out.', 'Do you know whether the spa is open?'],
  },
  vocab: [
    ['request', 'طلب', 'ri-KWEST', 'I have a request.'], ['follow up', 'يتابع', 'FOL-oh up', 'I am writing to follow up.'], ['reminder', 'تذكير', 'ri-MYN-der', 'This is a friendly reminder.'], ['extend', 'يمدّد', 'ik-STEND', 'Could you extend the deadline?'], ['urgent', 'عاجل', 'UR-junt', 'It is urgent.'], ['confirm', 'يأكد', 'kun-FURM', 'Please confirm receipt.'],
    ['availability', 'التوافر', 'uh-vay-luh-BIL-i-tee', 'Please share your availability.'], ['appreciate', 'يقدّر', 'uh-PREE-shee-ayt', 'I would appreciate your help.'], ['kindly', 'من فضلك (رسمي)', 'KYND-lee', 'Kindly send the file.'], ['as soon as possible (ASAP)', 'في أسرع وقت', 'az soon az POS-i-bul', 'Reply as soon as possible.'], ['approve', 'يوافق', 'uh-PROOV', 'The manager approved the request.'], ['decline', 'يرفض بأدب', 'di-KLYN', 'I regret to decline.'],
  ],
  listen: {
    script: ['Mina: Hello, this is Mina from the hotel. I am calling to follow up on my email about the training room.', 'Office: Yes, I saw it.', 'Mina: Could you tell me whether the room is available on Tuesday?', 'Office: I need to check. Do you know how many people are coming?', 'Mina: Twelve. I would appreciate a reply by Friday.', 'Office: No problem. I will confirm tomorrow.'],
    q: [mc('Why does Mina call?', ['To follow up on an email', 'To order food', 'To cancel'], 0, 'follow up.', 'listening'), mc('How many people are coming?', ['Twelve', 'Two', 'Twenty'], 0, 'twelve.', 'listening'), mc('When does he want a reply?', ['By Friday', 'Today at noon', 'Next month'], 0, 'by Friday.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Could you tell me when the report will be ready?', 'Colleague: I think tomorrow.', 'Mina: Do you know if the manager has seen it?', 'Colleague: I am not sure. I will check.'],
    roleplay: 'اطلب من زميل 3 حاجات بأدب (indirect questions) وذكّره بإيميل لسه ما اترد عليه.',
    qa: [['Could you tell me what time the meeting is?', 'It is at ten.'], ['Do you know where the manager is?', 'He is in the office.'], ['Can you let me know if you can attend?', 'Yes, I can attend.']],
    challenge: 'حوّل 6 أسئلة مباشرة لأسئلة غير مباشرة مهذبة.',
    pron: ['request', 'reminder', 'extend', 'availability', 'appreciate'],
    situations: ['طلب مستند', 'متابعة إيميل', 'تمديد ميعاد'],
  },
  read: {
    title: 'A Polite Follow-up',
    text: 'Subject: Follow-up: training room booking. Dear Ms. Hana, I am writing to follow up on my email of 3 May. I was wondering if the meeting room is available on Tuesday 14 May from 10 a.m. to 12 p.m. Could you let me know whether you need more details? I would appreciate your reply by Friday, because we must confirm the schedule with the trainer. Thank you for your help. Best regards, Mina.',
    ar: 'الموضوع: متابعة: حجز قاعة التدريب. عزيزتي أ. هناء، أكتب لأتابع إيميلي بتاريخ 3 مايو. كنت بتساءل لو قاعة الاجتماعات متاحة الثلاثاء 14 مايو من 10 ل 12. ممكن تقوليلي لو محتاجة تفاصيل أكتر؟ هقدّر ردك قبل الجمعة لأننا لازم نأكد الجدول مع المدرب. شكرًا على مساعدتك. تحياتي، مينا.',
    vocab: ['follow-up', 'details', 'schedule'],
    q: [mc('What is the email about?', ['A room booking', 'A menu', 'A complaint'], 0, 'room booking.', 'reading'), fi('He wants a reply by ______.', ['Friday'], 'Friday.', 'reading'), mc('Why does he need the reply?', ['To confirm the schedule with the trainer', 'To cancel', 'To pay'], 0, 'confirm with trainer.', 'reading')],
  },
  write: [['Write a follow-up email (5 sentences).', 'indirect question + deadline.', 'Subject: Follow-up: invoice 124. Dear Mr. Adam, I am writing to follow up on my previous email. Could you tell me whether you received the invoice? I would appreciate your reply by Thursday. Thank you. Best regards, Mina', ['follow up', 'could you tell me']], ['Write a polite refusal to a request.', '4 جمل.', 'Dear Ms. Anna, thank you for your request. I am afraid we are unable to offer a late check-out because the hotel is full. I can offer to store your luggage. I apologize for the inconvenience.', ['afraid', 'unable']]],
  quiz: [
    mc('Could you tell me where the room ___?', ['is', 'is it', 'does it'], 0, 'statement order.', 'grammar'), mc('Do you know ___ he is free?', ['if', 'that', 'do'], 0, 'if.', 'grammar'), mc('Most polite:', ['I was wondering if you could help.', 'Help me.', 'You help.'], 0, 'indirect.', 'grammar'),
    fi('Could you tell me when the meeting ______? (start)', ['starts'], 'statement order.', 'grammar'), mc('Correct:', ['Do you know what time it starts?', 'Do you know what time does it start?', 'Do you know what time starts it?'], 0, 'no does.', 'grammar'), or('Could you tell me where the room is?', 'ترتيب الجملة.', 'grammar'), ma([['reminder', 'تذكير'], ['extend', 'يمدّد'], ['urgent', 'عاجل'], ['decline', 'يرفض بأدب']], 'مفردات.', 'vocabulary'),
  ],
});
