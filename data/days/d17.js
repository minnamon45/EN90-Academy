import { L, mc, fi, or, ma } from '../build.js';
export default L({
  day: 17, level: 'A1+', cat: 'General Business English',
  objectives: ['أوصف شكل وشخصية الناس', 'أستخدم has / have مع الوصف، و is / are مع الصفات', 'أرتب الصفات صح قبل الاسم', 'أوصف زميل أو ضيف باحترام'],
  related: ['Adjectives', 'Describing people', 'Colleagues'],
  grammar: {
    titleAr: 'وصف الناس: is / has + صفات',
    explAr: 'الصفة بتيجي بعد to be (She is tall) أو قبل الاسم (a tall woman). للشكل: has + شعر/عيون (She has short hair). والصفات مبتتغيرش مع الجمع (tall men, tall women).',
    explEn: 'Adjectives come after "to be" or before a noun. Use "has/have" for hair and eyes. Adjectives do not change in the plural.',
    rules: ['She is tall. = a tall woman', 'He has short black hair. / She has brown eyes.', 'Adjectives never take -s: two kind women', 'Personality: kind, friendly, polite, hard-working, shy', 'Be polite: use "He is quite tall", not "He is fat"'],
    structure: 'Subject + is/are + adjective   |   Subject + has/have + adjective + noun',
    positive: ['My manager is kind.', 'She has long dark hair.', 'They are hard-working.'],
    negative: ['He is not shy.', 'She does not have short hair.', 'They are not late.'],
    questions: ['What does he look like?', 'Is she friendly?', 'Does he have a beard?'],
    mistakes: [
      { wrong: 'She is a woman tall.', right: 'She is a tall woman.', noteAr: 'الصفة قبل الاسم.' },
      { wrong: 'He is have black hair.', right: 'He has black hair.', noteAr: 'متجمعش is مع have.' },
      { wrong: 'They are kinds.', right: 'They are kind.', noteAr: 'الصفة ما بتتجمعش.' },
    ],
    hotel: ['Our receptionist is very polite.', 'The guest is tall with short grey hair.', 'The new colleague is friendly and hard-working.', 'What does Mr. Smith look like? He is tall and has a beard.'],
  },
  vocab: [
    ['tall / short', 'طويل / قصير', 'tawl / short', 'He is tall.'], ['young / old', 'شاب / كبير', 'yung / ohld', 'The guest is old.', 'elderly'], ['kind', 'طيب / لطيف', 'kynd', 'My manager is kind.'], ['friendly', 'ودود', 'FREND-lee', 'The staff are friendly.'], ['polite', 'مؤدب', 'puh-LYT', 'He is always polite.', 'courteous'], ['hard-working', 'مجتهد', 'hard WUR-king', 'Sara is hard-working.'],
    ['shy', 'خجول', 'shy', 'The new employee is shy.'], ['helpful', 'بيساعد', 'HELP-ful', 'She is very helpful.'], ['hair', 'شعر', 'hair', 'She has long hair.'], ['beard', 'دقن', 'beerd', 'He has a beard.'], ['glasses', 'نضارة', 'GLAS-iz', 'She wears glasses.'], ['look like', 'شكله / شكلها إيه', 'luk lyk', 'What does he look like?'],
  ],
  listen: {
    script: ['Mina: Who is the new guest in the lobby?', 'Sara: He is a tall man with short grey hair and glasses.', 'Mina: Is he young?', 'Sara: No, he is quite old, but he is very friendly.', 'Mina: What does your manager look like?', 'Sara: She is short, with long dark hair. She is very kind and helpful.'],
    q: [mc('What hair does the guest have?', ['Long black', 'Short grey', 'Brown'], 1, 'short grey hair.', 'listening'), mc('Is the guest friendly?', ['Yes', 'No'], 0, 'very friendly.', 'listening'), mc('How is the manager?', ['Kind and helpful', 'Shy', 'Tall'], 0, 'very kind and helpful.', 'listening')],
  },
  speak: {
    dialogue: ['Mina: Can you describe your manager?', 'Sara: Yes. She is tall and she has short dark hair.', 'Mina: What is she like?', 'Sara: She is kind, polite and hard-working.'],
    roleplay: 'ضيف نسي شنطته وبيوصف الموظف اللي استلمها: طويل/قصير، شعر، نضارة. ساعده تعرف مين هو.',
    qa: [['What does your best friend look like?', 'He is tall and has short hair.'], ['What is your manager like?', 'She is kind and helpful.'], ['Are you shy?', 'No, I am not. / Yes, a little.']],
    challenge: 'وصّف 4 أشخاص (زميل، مدير، ضيف، صديق) بـ 3 جمل لكل واحد: الشكل + الشخصية.',
    pron: ['friendly', 'polite', 'helpful', 'beard', 'hard-working'],
    situations: ['وصف ضيف نسي حاجة', 'تعريف زميل جديد للفريق', 'وصف شخص مطلوب في الاستقبال'],
  },
  read: {
    title: 'Meet the Team',
    text: 'Sara is our receptionist. She is tall, with long dark hair, and she is very friendly. Omar is a young chef. He is short and strong, and he is hard-working. Mr. Adel is our manager. He is quite old, with grey hair and glasses. He is kind and polite. We are a good team.',
    ar: 'سارة موظفة الاستقبال. هي طويلة وشعرها طويل غامق وودودة جدًا. عمر شيف شاب. هو قصير وقوي ومجتهد. الأستاذ عادل مديرنا. هو كبير نسبيًا بشعر رمادي ونضارة. هو لطيف ومؤدب. إحنا فريق كويس.',
    vocab: ['strong', 'grey', 'quite'],
    q: [mc('Who is hard-working?', ['Omar', 'Sara', 'Mr. Adel'], 0, 'Omar is hard-working.', 'reading'), fi('Mr. Adel has grey hair and ______.', ['glasses'], 'grey hair and glasses.', 'reading'), mc('Sara is...', ['short', 'tall', 'old'], 1, 'tall.', 'reading')],
  },
  write: [['Describe a colleague in 5 sentences (look + personality).', 'استخدم is / has.', 'Sara is tall. She has long dark hair. She is friendly. She is very helpful. She is hard-working.', ['is', 'has']], ['Describe a guest politely in 3 sentences.', 'ما تستخدمش كلمات جارحة.', 'The guest is tall. He has short grey hair. He is very polite.', ['is']]],
  quiz: [
    mc('She ___ long hair.', ['is', 'has', 'have'], 1, 'she + has.', 'grammar'), mc('He is a ___ man.', ['tall', 'talls', 'tally'], 0, 'الصفة ما بتتغيرش.', 'grammar'), mc('They are ___ women.', ['kinds', 'kind', 'kindly'], 1, 'من غير s.', 'grammar'),
    fi('What does he ___ like?', ['look'], 'look like.', 'grammar'), or('She is a kind woman.', 'ترتيب الجملة.', 'grammar'), ma([['polite', 'مؤدب'], ['shy', 'خجول'], ['helpful', 'بيساعد'], ['beard', 'دقن']], 'مفردات.', 'vocabulary'),
  ],
});
