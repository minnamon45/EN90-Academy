import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 36, level: 'B1', cat: 'Hospitality',
  objectives: ['أتكلم عن الصيانة والأمن والترفيه', 'أبلّغ عن عطل ومشكلة', 'أستخدم Past Simple للإبلاغ عن اللي حصل', 'أشرح إجراءات السلامة بسيطة'],
  related: ['Engineering', 'Security', 'Recreation', 'Past Simple'],
  grammar: {
    titleAr: 'Past Simple: الإبلاغ عن اللي حصل',
    explAr: 'للحاجة اللي خلصت في الماضي: فعل + ed (fixed, cleaned) أو فعل شاذ (broke, found, went). النفي did not + base verb، والسؤال Did + subject + base verb؟',
    explEn: 'Use the past simple for finished actions. Negative: did not + base verb. Question: Did + subject + base verb?',
    rules: ['The technician fixed the AC yesterday.', 'The light stopped working last night.', 'Irregular: break → broke, find → found, go → went, see → saw', 'Negative: did not (didn\'t) + base verb', 'Question: Did you report it?'],
    structure: 'Subject + verb-ed / irregular past',
    positive: ['The guest reported a leak.', 'Security found a lost bag.', 'We repaired the elevator in the morning.'],
    negative: ['The AC did not work.', 'I did not see the problem.', 'They did not finish the repair.'],
    questions: ['When did the problem start?', 'Did you call engineering?', 'What did you find?'],
    mistakes: [
      { wrong: 'He did not fixed it.', right: 'He did not fix it.', noteAr: 'بعد did not الفعل عادي.' },
      { wrong: 'Did you saw the guest?', right: 'Did you see the guest?', noteAr: 'بعد Did الفعل عادي.' },
      { wrong: 'The pipe breaked.', right: 'The pipe broke.', noteAr: 'break شاذ.' },
    ],
    hotel: ['Engineering fixed your air conditioning this morning.', 'Did you leave anything in the room?', 'Security found your bag at the pool.', 'I am sorry, the elevator stopped for an hour.'],
  },
  vocab: [
    ['maintenance', 'الصيانة', 'MAYN-tuh-nuns', 'Maintenance checks the rooms.'], ['technician', 'فني', 'tek-NISH-un', 'The technician fixed the TV.'], ['leak', 'تسريب', 'leek', 'There is a leak in the bathroom.'], ['broken', 'مكسور / عاطل', 'BROH-kun', 'The lock is broken.'], ['repair', 'يصلّح', 'ri-PAIR', 'We will repair it today.'], ['fire alarm', 'إنذار الحريق', 'fyr uh-LARM', 'The fire alarm rang.'],
    ['emergency exit', 'مخرج الطوارئ', 'ee-MUR-jun-see EK-sit', 'The emergency exit is on the left.'], ['safe', 'خزنة', 'sayf', 'Put your passport in the safe.'], ['incident report', 'تقرير حادث', 'IN-si-dent ri-PORT', 'Security wrote an incident report.'], ['lifeguard', 'منقذ', 'LYF-gard', 'The lifeguard watches the pool.'], ['gym', 'نادي رياضي', 'jim', 'The gym opens at 6.'], ['entertainment', 'ترفيه', 'en-ter-TAYN-ment', 'Entertainment starts at 8 p.m.'],
  ],
  listen: {
    script: ['Guest: The shower in my room is broken.', 'Mina: I am very sorry. When did it stop working?', 'Guest: This morning. I did not use it.', 'Mina: I will send a technician now. He fixed a similar problem on your floor yesterday.', 'Guest: Thank you. Also, I found a wallet near the pool.', 'Mina: Thank you for telling us. Security will keep it in lost and found.'],
    q: [mc('What is broken?', ['The shower', 'The TV', 'The key'], 0, 'shower.', 'listening'), mc('When did it stop working?', ['This morning', 'Last week', 'Yesterday night'], 0, 'this morning.', 'listening'), mc('What did the guest find?', ['A wallet', 'A phone', 'A key'], 0, 'wallet.', 'listening')],
  },
  speak: {
    dialogue: ['Guest: The light does not work.', 'Mina: When did it stop?', 'Guest: Last night.', 'Mina: I am sorry. A technician will fix it in ten minutes.'],
    roleplay: 'ضيف بلّغ عن 3 مشاكل. اسأل أسئلة Past Simple (When did it start? Did you call?) واعتذر ورتّب الحل.',
    qa: [['What did you do yesterday at work?', 'I checked in twelve guests.'], ['Did you report the problem?', 'Yes, I did.'], ['What did the technician fix?', 'He fixed the air conditioning.']],
    challenge: 'احكي عن مشكلة حصلت في الفندق بـ 6 جمل Past Simple.',
    pron: ['maintenance', 'technician', 'emergency', 'incident', 'lifeguard'],
    situations: ['إبلاغ عن عطل', 'ضيف لقى حاجة', 'شرح مخرج الطوارئ'],
  },
  read: {
    title: 'Behind the Scenes',
    text: 'Engineering, security and recreation keep the hotel safe and comfortable. Last month, a technician found a small leak behind a bathroom wall. He repaired it before it damaged the room. Security checks cameras, doors and emergency exits every day. When an incident happens, they write a report with the time, place and what they did. The recreation team organizes the gym, the pool and the evening entertainment.',
    ar: 'الصيانة والأمن والترفيه بيحافظوا على الفندق آمن ومريح. الشهر اللي فات فني لقى تسريب صغير ورا حيطة الحمام وصلّحه قبل ما يبوّظ الغرفة. الأمن بيفحص الكاميرات والأبواب ومخارج الطوارئ كل يوم. لما يحصل حادث بيكتبوا تقرير فيه الوقت والمكان والإجراء. فريق الترفيه بينظم الجيم والمسبح وفقرات المساء.',
    vocab: ['damaged', 'camera', 'organizes'],
    q: [mc('What did the technician find?', ['A small leak', 'A broken door', 'A lost bag'], 0, 'a leak.', 'reading'), fi('Security writes an ______ report.', ['incident'], 'incident.', 'reading'), mc('Who organizes the pool and gym activities?', ['Recreation', 'Security', 'Engineering'], 0, 'recreation.', 'reading')],
  },
  write: [['Write an incident report (5 sentences) about a lost bag.', 'Past Simple.', 'At 3 p.m. a guest found a black bag near the pool. He gave it to security. Security checked it and wrote the room number. We called the guest. He collected the bag at 4 p.m.', ['found', 'called']], ['Write 4 sentences about a repair you did.', 'استخدم did not مرة.', 'The technician repaired the lock yesterday. He did not need new parts. We informed the guest. The guest thanked us.', ['repaired', 'did not']]],
  quiz: [
    mc('The technician ___ the AC yesterday.', ['fixed', 'fix', 'fixes'], 0, 'Past simple.', 'grammar'), mc('He did not ___ the problem.', ['see', 'saw', 'seen'], 0, 'did not + base.', 'grammar'), mc('___ you call engineering?', ['Did', 'Do', 'Have'], 0, 'Did.', 'grammar'),
    fi('The pipe ______ (break) last night.', ['broke'], 'irregular.', 'grammar'), mc('Past of "find":', ['found', 'finded', 'find'], 0, 'found.', 'grammar'), or('When did the problem start?', 'ترتيب السؤال.', 'grammar'), ma([['leak', 'تسريب'], ['technician', 'فني'], ['lifeguard', 'منقذ'], ['emergency exit', 'مخرج الطوارئ']], 'مفردات.', 'vocabulary'),
  ],
});
