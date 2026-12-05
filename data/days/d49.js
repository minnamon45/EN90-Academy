import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 49, level: 'B1', cat: 'Business Communication',
  objectives: ['أكتب إيميل مهني بالشكل الصحيح', 'أختار subject line واضح', 'أستخدم Formal vs Informal', 'أبدأ وأنهي الإيميل بعبارات مناسبة'],
  related: ['Email', 'Formal language', 'Subject line'],
  grammar: {
    titleAr: 'Formal vs Informal Language',
    explAr: 'في الإيميل الرسمي: بنتجنب الاختصارات (I am مش I\'m، do not مش don\'t)، ونستخدم Dear + اسم، وكلمات زي regarding, assist, require. في الأقل رسمية: Hi + اسم وجمل أقصر. اختار حسب اللي بتكتبله.',
    explEn: 'Formal emails avoid contractions and slang. Choose the tone for your reader.',
    rules: ['Formal: Dear Mr. Adam, / Best regards,', 'Informal: Hi Adam, / Thanks,', 'Formal: I am writing to inform you ...', 'Informal: Just letting you know ...', 'ابدأ بالغرض وخلّي الإيميل قصير'],
    structure: 'Greeting + purpose + details + action + closing',
    positive: ['I am writing to confirm your booking.', 'Please find the report attached.', 'Thank you for your prompt reply.'],
    negative: ['We are unable to offer a late check-out.', 'I do not have the document yet.', 'Please do not hesitate to ask. (formal ending)'],
    questions: ['Could you please send the invoice?', 'Would it be possible to move the meeting?', 'May I ask when you will reply?'],
    mistakes: [
      { wrong: 'Hey Mr. Smith, gimme the file.', right: 'Dear Mr. Smith, could you please send the file?', noteAr: 'الرسمي مفيش slang.' },
      { wrong: 'Dear Sir, I\'m writing for ask.', right: 'Dear Sir, I am writing to ask.', noteAr: 'to + verb وبدون اختصار.' },
      { wrong: 'Subject: hello', right: 'Subject: Booking confirmation, 10 June', noteAr: 'subject واضح ومحدد.' },
    ],
    hotel: ['Dear Mr. Smith, thank you for choosing our hotel.', 'I am writing to confirm your reservation.', 'Please find your invoice attached.', 'We look forward to welcoming you.'],
  },
  vocab: [
    ['subject line', 'عنوان الإيميل', 'SUB-jikt lyn', 'Write a clear subject line.'], ['attachment', 'مرفق', 'uh-TACH-ment', 'The attachment is a PDF.'], ['recipient', 'المستلم', 'ri-SIP-ee-unt', 'Check the recipient first.'], ['CC', 'نسخة إلى', 'see-see', 'CC your manager.'], ['regards', 'تحياتي', 'ri-GARDZ', 'Best regards, Mina.'], ['regarding', 'بخصوص', 'ri-GAR-ding', 'Regarding your request ...'],
    ['inform', 'يُعلِم', 'in-FORM', 'I am writing to inform you.'], ['enclose / attach', 'يرفق', 'en-KLOHZ / uh-TACH', 'I attach the file.'], ['prompt', 'سريع', 'prompt', 'Thank you for your prompt reply.'], ['reply', 'رد', 'ri-PLY', 'Please reply by Friday.'], ['forward', 'يحوّل (إيميل)', 'FOR-werd', 'I forwarded your message.'], ['sincerely', 'بإخلاص', 'sin-SEER-lee', 'Yours sincerely, Mina.'],
  ],
  listen: {
    script: ['Mina: I am writing an email to a guest. First, the subject line: Booking confirmation, 10 June.', 'Colleague: How do you start?', 'Mina: Dear Mr. Smith. Then: I am writing to confirm your reservation for three nights.', 'Colleague: And the end?', 'Mina: I look forward to welcoming you. Best regards, Mina. Then I attach the confirmation as a PDF.'],
    q: [mc('What is the subject line?', ['Booking confirmation, 10 June', 'Hello', 'Urgent'], 0, 'booking confirmation.', 'listening'), mc('How does Mina start?', ['Dear Mr. Smith', 'Hey', 'Yo'], 0, 'Dear Mr. Smith.', 'listening'), mc('What does he attach?', ['A PDF confirmation', 'A photo', 'Nothing'], 0, 'PDF.', 'listening')],
  },
  speak: {
    dialogue: ['Staff: Should I write Hi or Dear?', 'Mina: For a guest, write Dear Mr. or Ms. and the last name.', 'Staff: And for a colleague?', 'Mina: Hi and the first name is fine.'],
    roleplay: 'اقرأ بصوت عالي إيميل رسمي كتبته (4 جمل) ثم اقلبه لنسخة غير رسمية لزميل.',
    qa: [['How do you start a formal email?', 'I write Dear and the name.'], ['What is a good subject line?', 'It is short and specific.'], ['How do you end an email?', 'I write Best regards and my name.']],
    challenge: 'قدّم نفس الرسالة بنسختين: رسمية وغير رسمية.',
    pron: ['attachment', 'regarding', 'recipient', 'sincerely', 'prompt'],
    situations: ['إيميل لضيف', 'إيميل لزميل', 'إيميل لمدير'],
  },
  read: {
    title: 'Writing Professional Emails',
    text: 'A professional email is short, clear and polite. Start with a specific subject line, for example "Training schedule, 5 May". Use Dear and the name for formal messages. In the first sentence, give the purpose: "I am writing to confirm ..." Put the main details next, then say what action you need and by when. End with Best regards and your name. Before you send, check the recipient, the attachment and the spelling.',
    ar: 'الإيميل المهني قصير وواضح ومهذب. ابدأ بعنوان محدد مثلاً "جدول التدريب، 5 مايو". استخدم Dear والاسم للرسايل الرسمية. في أول جملة اذكر الغرض: "I am writing to confirm ...". حط التفاصيل الأساسية بعدها وبعدين قول الإجراء المطلوب وميعاده. اختم بـ Best regards واسمك. قبل ما تبعت راجع المستلم والمرفق والإملاء.',
    vocab: ['specific', 'purpose', 'spelling'],
    q: [mc('What should a subject line be?', ['Specific', 'Empty', 'Very long'], 0, 'specific.', 'reading'), fi('Give the ______ in the first sentence.', ['purpose'], 'purpose.', 'reading'), mc('What do you check before sending?', ['Recipient, attachment, spelling', 'The weather', 'Nothing'], 0, 'recipient etc.', 'reading')],
  },
  write: [['Write a formal email confirming a training workshop (5 sentences).', 'Dear ... Best regards.', 'Subject: Workshop confirmation, 14 May. Dear team, I am writing to confirm the service workshop on Tuesday 14 May at 10 a.m. in the meeting room. Please find the agenda attached. Kindly confirm your attendance by Friday. Best regards, Mina', ['dear', 'regards']], ['Rewrite it as a short informal message.', 'Hi ... Thanks.', 'Hi team, workshop on Tuesday 14 May at 10 in the meeting room. Agenda attached. Please reply by Friday. Thanks, Mina', ['hi', 'thanks']]],
  quiz: [
    mc('Formal greeting:', ['Dear Mr. Adam,', 'Hey Adam!', 'Yo,'], 0, 'Dear.', 'grammar'), mc('Formal ending:', ['Best regards,', 'Bye bye', 'See ya'], 0, 'Best regards.', 'grammar'), mc('Most formal:', ['I am writing to inform you ...', 'Just so you know ...', 'Guess what ...'], 0, 'I am writing to.', 'grammar'),
    fi('Please find the report ______.', ['attached'], 'attached.', 'grammar'), mc('Best subject line:', ['Training schedule, 5 May', 'Hi', 'Important!!!'], 0, 'specific.', 'grammar'), or('I am writing to confirm your reservation.', 'ترتيب الجملة.', 'grammar'), ma([['attachment', 'مرفق'], ['recipient', 'المستلم'], ['regarding', 'بخصوص'], ['forward', 'يحوّل']], 'مفردات.', 'vocabulary'),
  ],
});
