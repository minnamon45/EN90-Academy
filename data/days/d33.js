import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 33, level: 'B1', cat: 'Front Office',
  objectives: ['أعمل check-in و check-out بإنجليزي احترافي', 'أستخدم Modal verbs للأدب (could, would, may)', 'أتعامل مع شكوى ضيف', 'أشرح سياسة الفندق بأدب'],
  related: ['Front Desk', 'Polite requests', 'Complaints'],
  grammar: {
    titleAr: 'Polite Requests: could / would / may',
    explAr: 'الأدب في الضيافة أهم من السرعة. Could you ...? للطلب بأدب. May I ...? للاستئذان. Would you like ...? للعرض. بعدهم الفعل عادي من غير to.',
    explEn: 'Use could, would and may to sound polite with guests.',
    rules: ['May I have your passport, please?', 'Could you fill in this form?', 'Would you like a wake-up call?', 'بعد could / would / may: الفعل عادي (base verb)', 'ضيف please و thank you'],
    structure: 'May I / Could you / Would you like + base verb ...?',
    positive: ['May I take your name?', 'Could you sign here, please?', 'Would you like help with your luggage?'],
    negative: ['I am afraid we cannot offer a late checkout.', 'I am sorry, that room is not available.', 'We are unable to refund this rate.'],
    questions: ['Could you spell your last name?', 'May I see your ID?', 'Would you prefer a quiet room?'],
    mistakes: [
      { wrong: 'May I to see your ID?', right: 'May I see your ID?', noteAr: 'من غير to.' },
      { wrong: 'Could you to sign here?', right: 'Could you sign here?', noteAr: 'من غير to.' },
      { wrong: 'Give me your passport.', right: 'May I have your passport, please?', noteAr: 'الأمر المباشر مش مهذب مع الضيف.' },
    ],
    hotel: ['Welcome to our hotel. May I have your name, please?', 'Could you fill in this registration card?', 'Would you like a wake-up call?', 'I am afraid the room is not ready yet.'],
  },
  vocab: [
    ['check in', 'تسجيل الوصول', 'chek in', 'Check in starts at 2 p.m.'], ['check out', 'تسجيل المغادرة', 'chek owt', 'Check out is at noon.'], ['reservation', 'حجز', 'rez-er-VAY-shun', 'I have a reservation.'], ['registration card', 'بطاقة التسجيل', 'rej-i-STRAY-shun kard', 'Please fill in the registration card.'], ['key card', 'كارت الغرفة', 'kee kard', 'Here is your key card.'], ['bill / invoice', 'الفاتورة', 'bil / IN-vois', 'May I prepare your bill?'],
    ['late check-out', 'مغادرة متأخرة', 'layt chek-owt', 'A late check-out costs extra.'], ['upgrade', 'ترقية الغرفة', 'UP-grayd', 'We can upgrade your room.'], ['complaint', 'شكوى', 'kum-PLAYNT', 'I would like to make a complaint.'], ['apologize', 'يعتذر', 'uh-POL-uh-jyz', 'We apologize for the delay.'], ['wake-up call', 'خدمة التنبيه الصباحي', 'wayk-up kawl', 'Would you like a wake-up call?'], ['available', 'متاح', 'uh-VAY-luh-bul', 'A sea-view room is available.'],
  ],
  listen: {
    script: ['Mina: Good evening. Welcome to the Nile Hotel. How may I help you?', 'Guest: I have a reservation under Smith.', 'Mina: May I see your passport, please? Thank you, Mr. Smith. Could you fill in this card?', 'Guest: Sure. Is breakfast included?', 'Mina: Yes, it is. Breakfast is served from 7 to 10. Here is your key card. Your room is 512.', 'Guest: Could I have a late check-out tomorrow?', 'Mina: I am afraid it depends on availability. I will check and call you.'],
    q: [mc('What name is the reservation under?', ['Smith', 'Adam', 'Nile'], 0, 'Smith.', 'listening'), mc('What is the room number?', ['512', '215', '521'], 0, '512.', 'listening'), mc('Is the late check-out confirmed?', ['No, Mina will check', 'Yes', 'It is free'], 0, 'Mina will check.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Good morning. May I help you?', 'Guest: I would like to check out.', 'Mina: Certainly. Could I have your key card, please?', 'Guest: Here you are.', 'Mina: Thank you. Would you like a taxi to the airport?'],
    roleplay: 'اعمل check-in كامل لضيف: ترحيب، حجز، جواز، كارت التسجيل، الفطار، رقم الغرفة. استخدم May I / Could you / Would you like.',
    qa: [['Could you spell your last name?', 'Yes, S-M-I-T-H.'], ['What time is check-out?', 'Check-out is at 12 noon.'], ['What do you say when a room is not ready?', 'I am sorry. The room is not ready yet. May I offer you a drink while you wait?']],
    challenge: 'اعمل 6 طلبات أدب مختلفة وشكوى واحدة مع اعتذار وحل.',
    pron: ['reservation', 'registration', 'available', 'apologize', 'complaint'],
    situations: ['check-in', 'check-out', 'ضيف زعلان بسبب غرفة'],
  },
  read: {
    title: 'A Good Check-in',
    text: 'The first five minutes decide the guest\'s opinion. The receptionist smiles, welcomes the guest and uses the guest\'s name. She asks politely for a passport and a reservation name. Then she explains breakfast time, the Wi-Fi password and how to reach reception. If a room is not ready, she apologizes, offers a drink and gives a clear time. Polite language makes a small problem feel smaller.',
    ar: 'أول خمس دقايق بتحدد رأي الضيف. موظفة الاستقبال بتبتسم وبترحّب وبتستخدم اسم الضيف. بتطلب الجواز واسم الحجز بأدب. بعدين بتشرح ميعاد الفطار وباسورد الواي فاي وإزاي يوصل للاستقبال. لو الغرفة مش جاهزة بتعتذر وبتعرض مشروب وبتدّي وقت واضح. اللغة المهذبة بتصغّر المشكلة الصغيرة.',
    vocab: ['opinion', 'politely', 'clear'],
    q: [mc('What does the receptionist do if a room is not ready?', ['Apologizes and offers a drink', 'Ignores it', 'Closes the desk'], 0, 'apologizes.', 'reading'), fi('She uses the guest\'s ______.', ['name'], 'name.', 'reading'), mc('What decides the guest\'s opinion?', ['The first five minutes', 'The price list', 'The last day'], 0, 'first five minutes.', 'reading')],
  },
  write: [['Write a short email confirming a reservation.', 'اكتب 4 جمل مهذبة.', 'Dear Mr. Smith, thank you for your reservation. We confirm a double room for 3 nights from 10 June. Check-in is from 2 p.m. We look forward to welcoming you. Best regards, Mina', ['confirm', 'reservation']], ['Write a polite reply to a complaint about a noisy room.', 'اعتذار + حل.', 'Dear Ms. Anna, we apologize for the noise. We have moved you to a quiet room on the fifth floor. Please let us know if you need anything else.', ['apologize']]],
  quiz: [
    mc('___ I see your passport, please?', ['May', 'Do', 'Must'], 0, 'May I for permission.', 'grammar'), mc('Could you ___ here?', ['to sign', 'sign', 'signing'], 1, 'base verb.', 'grammar'), mc('Most polite:', ['Give me your ID.', 'Could I have your ID, please?', 'ID now.'], 1, 'Could I ... please.', 'grammar'),
    fi('Would you ______ a wake-up call?', ['like'], 'Would you like.', 'grammar'), mc('I am ___ the room is not ready.', ['afraid', 'happy', 'sure'], 0, 'I am afraid.', 'grammar'), or('May I see your passport, please?', 'ترتيب السؤال.', 'grammar'), ma([['check out', 'مغادرة'], ['reservation', 'حجز'], ['complaint', 'شكوى'], ['upgrade', 'ترقية']], 'مفردات.', 'vocabulary'),
  ],
});
