import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 31, level: 'B1', cat: 'Hospitality',
  objectives: ['أشرح إيه هي صناعة الضيافة', 'أفرّق بين أنواع الفنادق', 'أستخدم Present Perfect للخبرة', 'أتكلم عن شغلي في الفندق'],
  related: ['Hospitality', 'Hotel types', 'Present Perfect'],
  grammar: {
    titleAr: 'Present Perfect: الخبرة والنتيجة',
    explAr: 'نستخدم have/has + past participle علشان نتكلم عن خبرة (I have worked in a hotel) أو حاجة حصلت ولها أثر دلوقتي (She has checked in). مش بنقول وقت محدد معاه (مثلاً yesterday). بنستخدم ever, never, already, yet, for, since.',
    explEn: 'Use the present perfect for experience and for past actions with a result now. Do not use it with finished times like "yesterday".',
    rules: ['I have worked in hotels for three years.', 'She has already checked in.', 'Negative: have not (haven\'t) / has not (hasn\'t)', 'Question: Have you ever ...? / Has he arrived yet?', 'for + مدة (for two years), since + نقطة بداية (since 2022)'],
    structure: 'Subject + have/has + past participle',
    positive: ['I have worked in a hotel.', 'The guest has checked in.', 'We have trained all new staff.'],
    negative: ['I have not visited a resort.', 'He has not finished yet.', 'They haven\'t arrived.'],
    questions: ['Have you ever worked in a hotel?', 'Has the guest checked out yet?', 'How long have you worked here?'],
    mistakes: [
      { wrong: 'I have worked there yesterday.', right: 'I worked there yesterday.', noteAr: 'مع yesterday بنستخدم Past Simple.' },
      { wrong: 'She have finished.', right: 'She has finished.', noteAr: 'He/She/It مع has.' },
      { wrong: 'I have work here since 2022.', right: 'I have worked here since 2022.', noteAr: 'لازم past participle.' },
    ],
    hotel: ['Have you stayed with us before?', 'Your room has been cleaned.', 'We have received your booking.', 'The manager has already approved it.'],
  },
  vocab: [
    ['hospitality', 'الضيافة', 'hos-pi-TAL-i-tee', 'Hospitality is a service industry.'], ['guest', 'ضيف / نزيل', 'gest', 'Every guest is important.'], ['resort', 'منتجع', 'ri-ZORT', 'The resort is near the sea.'], ['boutique hotel', 'فندق بوتيك (صغير ومميز)', 'boo-TEEK ho-TEL', 'A boutique hotel has few rooms.'], ['chain', 'سلسلة فنادق', 'chayn', 'It is part of an international chain.'], ['occupancy', 'نسبة الإشغال', 'ok-yoo-PUN-see', 'Occupancy is 85% today.'],
    ['accommodation', 'الإقامة / السكن', 'uh-kom-uh-DAY-shun', 'We offer comfortable accommodation.'], ['facility', 'مرفق / خدمة', 'fuh-SIL-i-tee', 'The hotel has a gym facility.'], ['amenity', 'ميزة / خدمة إضافية', 'uh-MEN-i-tee', 'Free Wi-Fi is a basic amenity.'], ['tourism', 'السياحة', 'TOOR-iz-um', 'Tourism is important in Egypt.'], ['revenue', 'الإيرادات', 'REV-uh-noo', 'Room revenue increased.'], ['experience', 'خبرة / تجربة', 'ik-SPEER-ee-uns', 'I have two years of experience.'],
  ],
  listen: {
    script: ['Interviewer: Have you worked in a hotel before?', 'Mina: Yes, I have. I have worked in a four-star hotel for three years.', 'Interviewer: What have you done there?', 'Mina: I have worked at the front desk and I have trained new staff.', 'Interviewer: Have you ever managed a team?', 'Mina: Not yet, but I have led small projects.'],
    q: [mc('How long has Mina worked in a hotel?', ['One year', 'Three years', 'Ten years'], 1, 'three years.', 'listening'), mc('Has Mina managed a team?', ['Yes, many times', 'Not yet', 'He does not say'], 1, 'Not yet.', 'listening'), mc('What has he trained?', ['New staff', 'Guests', 'Drivers'], 0, 'new staff.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: Is this your first time in Egypt?', 'Mina: No, I have lived here all my life. Have you visited before?', 'Guest: Yes, I have been to Luxor twice.', 'Mina: Wonderful. Have you tried our spa yet?'],
    roleplay: 'انت في مقابلة شغل. اتكلم عن خبرتك بـ Present Perfect: كام سنة اشتغلت، عملت إيه، وإيه اللي لسه ما عملتوش.',
    qa: [['Have you ever worked in a hotel?', 'Yes, I have worked at a hotel for two years.'], ['How long have you studied English?', 'I have studied English for six months.'], ['What have you learned so far?', 'I have learned many hotel words.']],
    challenge: 'قول 8 جمل عن خبرتك بـ have / has (3 منهم بـ for أو since).',
    pron: ['hospitality', 'occupancy', 'accommodation', 'amenity', 'experience'],
    situations: ['مقابلة شغل في فندق', 'تعريف ضيف بالفندق', 'الكلام عن خبرتك'],
  },
  read: {
    title: 'What Is Hospitality?',
    text: 'Hospitality is the industry that looks after guests. It includes hotels, restaurants, resorts and tourism services. A hotel has rooms, but it also sells service. Many guests have stayed in several hotels, so they compare service quickly. Boutique hotels are small and special. Chain hotels belong to a large international company. Occupancy shows how many rooms are used. High occupancy usually means higher revenue.',
    ar: 'الضيافة هي الصناعة اللي بتهتم بالضيوف. بتشمل الفنادق والمطاعم والمنتجعات وخدمات السياحة. الفندق عنده غرف لكن بيبيع خدمة كمان. ناس كتير جربت أكتر من فندق فبتقارن الخدمة بسرعة. فنادق البوتيك صغيرة ومميزة. فنادق السلاسل تابعة لشركة دولية كبيرة. الإشغال بيوضح عدد الغرف المستخدمة. إشغال عالي غالبًا يعني إيرادات أعلى.',
    vocab: ['industry', 'compare', 'international'],
    q: [mc('What does occupancy show?', ['How many rooms are used', 'How many staff work', 'The price of food'], 0, 'rooms used.', 'reading'), fi('Boutique hotels are small and ______.', ['special'], 'special.', 'reading'), mc('What does a hotel sell besides rooms?', ['Service', 'Cars', 'Land'], 0, 'service.', 'reading')],
  },
  write: [['Write 5 sentences about your experience using have / has.', 'استخدم for و since.', 'I have worked in hospitality for two years. I have trained five employees. I have never managed a department. I have studied English since January.', ['have', 'for', 'since']], ['Write 4 sentences comparing a boutique hotel and a chain hotel.', 'استخدم small, large, special.', 'A boutique hotel is small and special. A chain hotel is large and international. Boutique hotels have fewer rooms.', ['boutique', 'chain']]],
  quiz: [
    mc('I ___ in a hotel for three years.', ['have worked', 'has worked', 'work since'], 0, 'have + past participle.', 'grammar'), mc('She ___ already checked in.', ['has', 'have', 'is'], 0, 'She = has.', 'grammar'), mc('Choose the correct one:', ['I have seen him yesterday.', 'I saw him yesterday.', 'I have saw him yesterday.'], 1, 'yesterday = Past Simple.', 'grammar'),
    fi('We have ______ (finish) the report.', ['finished'], 'past participle.', 'grammar'), mc('I have lived here ___ 2020.', ['for', 'since', 'during'], 1, 'since مع نقطة بداية.', 'grammar'), or('Have you ever worked in a hotel?', 'ترتيب السؤال.', 'grammar'), ma([['occupancy', 'نسبة الإشغال'], ['resort', 'منتجع'], ['amenity', 'خدمة إضافية'], ['revenue', 'الإيرادات']], 'مفردات.', 'vocabulary'),
  ],
});
