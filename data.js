// data.js

const ARCHETYPES = {
    // --- ЖЕНСКИЕ ---
    candid_girl: {
        name: "Candid Girl (Тихая Муза)",
        hero: "Белла Свон / Джейн Эйр",
        aesthetic: "Soft Girl, Beige tones, Natural light.",
        desc: "Мягкость и адаптивность. Риск: раствориться в партнере.",
        type: "female",
        movieList: ["«Сумерки» (Белла)", "«Джейн Эйр»", "«Зови меня своим именем»"],
        styleTips: ["Мягкие ткани: кашемир, шелк.", "Нюдовая палитра.", "Естественный макияж."],
        stereotypeMyth: "Стереотип: Скучная и безынициативная. Реальность: Обладает глубокой эмпатией и силой наблюдения.",
        dailyAdvice: "Спроси себя сегодня: «Чего хочу Я?», а не «Что нужно ему?».",
        accents: "Акцент на Tradwife или Integrated.",
        partners: ["Tradman", "Integrated Man", "Clean Guy"],
        enemies: ["Baddie Girlfriend", "Male Baddie"]
    },
    baddie_girl: {
        name: "Baddie Girlfriend (Яркая Лидерша)",
        hero: "Харли Квинн / Регина Джордж",
        aesthetic: "Y2K, Bold makeup, Streetwear, Neon.",
        desc: "Границы и харизма. Риск: агрессия и контроль.",
        type: "female",
        movieList: ["«Хищные птицы»", "«Дрянные девчонки»", "«Киллер Билл»"],
        styleTips: ["Яркие акценты: красная помада, цепи.", "Одежда подчеркивает фигуру.", "Уверенная походка."],
        stereotypeMyth: "Стереотип: Стерва и поверхностна. Реальность: Выстроила жесткие границы, чтобы мир их не нарушал.",
        dailyAdvice: "Твоя уязвимость — это не слабость. Попробуй довериться кому-то в мелочи.",
        accents: "Акцент на Girlboss или Manic Pixie.",
        partners: ["Integrated Man", "Male Baddie"],
        enemies: ["Candid Boyfriend", "Pick-Me Boy"]
    },
    girlboss: {
        name: "Girlboss (Амбициозная Созидательница)",
        hero: "Миранда Пристли / Элли Вудс",
        aesthetic: "Corporate Chic, Power Suit, Luxury minimal.",
        desc: "Инициатива и цели. Риск: выгорание и жизнь через достижения.",
        type: "female",
        movieList: ["«Дьявол носит Prada»", "«Блондинка в законе»", "«Социальная сеть»"],
        styleTips: ["Качественный блейзер — твоя броня.", "Минимализм в аксессуарах.", "Чистая обувь и сумка."],
        stereotypeMyth: "Стереотип: Холодная карьеристка. Реальность: Ценит своё время и умеет говорить «нет».",
        dailyAdvice: "Разреши себе делегировать одну задачу. Твоя сила в управлении ресурсами.",
        accents: "Акцент на Manic Pixie или Clean Girl.",
        partners: ["Integrated Man", "Hustler", "Clean Guy"],
        enemies: ["Candid Boyfriend", "Tradman"]
    },
    manic_pixie: {
        name: "Manic Pixie (Вдохновляющая Хаотичность)",
        hero: "Амели Пулен / Луиза Кларк",
        aesthetic: "Eclectic, Vintage mix, Bright colors.",
        desc: "Спонтанность и радость. Риск: нестабильность.",
        type: "female",
        movieList: ["«Амели»", "«До встречи с тобой»", "«500 дней лета»"],
        styleTips: ["Эксцентричные детали.", "Винтаж и микс стилей.", "Цвет по настроению."],
        stereotypeMyth: "Стереотип: Просто муза для мужчины. Реальность: Живой человек с богатым внутренним миром.",
        dailyAdvice: "Структура не убивает магию, а помогает ей жить дольше.",
        accents: "Акцент на Golden Retriever или Integrated.",
        partners: ["Golden Retriever BF", "Integrated Man"],
        enemies: ["Clean Guy (токсичный)", "Tradman"]
    },
    clean_girl: {
        name: "Clean Girl (Эстетика Порядка)",
        hero: "Шер Хоровиц / Агент Пегги Картер",
        aesthetic: "Old Money, Quiet Luxury, Neutral palette.",
        desc: "Дисциплина и качество. Риск: перфекционизм и холодность.",
        type: "female",
        movieList: ["«Бестолковые»", "«Агент Картер»", "«Безумцы» (Бетти Дрейпер)"],
        styleTips: ["Ухоженность важнее трендов.", "Нейтральные тона.", "Минимум украшений."],
        stereotypeMyth: "Стереотип: Скудная и холодная. Реальность: Порядок дает ей чувство безопасности.",
        dailyAdvice: "Позволь себе немного хаоса. Идеальность — это ловушка.",
        accents: "Акцент на Girlboss или Integrated.",
        partners: ["Clean Guy", "Integrated Man", "Hustler"],
        enemies: ["Manic Pixie", "Candid Boyfriend"]
    },
    integrated_girl: {
        name: "Integrated Girl (Цельная Личность)",
        hero: "Джо Марч / Элизабет Беннет",
        aesthetic: "Smart Casual, Mix of styles, Authentic.",
        desc: "Баланс силы и мягкости. Умеет договариваться.",
        type: "female",
        movieList: ["«Маленькие женщины»", "«Гордость и предубеждение»", "«Леди Бёрд»"],
        styleTips: ["Комфорт и стиль.", "Аутентичность.", "Качество материалов."],
        stereotypeMyth: "Стереотип: Слишком правильная. Реальность: Осознанно выбирает баланс.",
        dailyAdvice: "Ты уже на верном пути. Продолжай слушать себя.",
        accents: "Любой здоровый тип.",
        partners: ["Integrated Man", "Clean Guy", "Golden Retriever"],
        enemies: ["Токсичные версии любых архетипов"]
    },
    pickme_girl: {
        name: "Pick-Me Girl (Борющаяся за Одобрение)",
        hero: "Персонажи, доказывающие 'я не как другие'",
        aesthetic: "Contrast style, trying hard to fit male gaze.",
        desc: "Чувствительность к оценке. Риск: конкуренция с женщинами.",
        type: "female",
        movieList: ["«Значит, война»", "«Подруги невесты» (некоторые героини)"],
        styleTips: ["Стиль часто меняется под партнера.", "Акцент на «простоту»."],
        stereotypeMyth: "Стереотип: Предательница своего пола. Реальность: Ищет безопасности через одобрение.",
        dailyAdvice: "Тебе не нужно быть «не такой как все», чтобы быть ценной.",
        accents: "Акцент на Candid или Baddie.",
        partners: ["Integrated Man"],
        enemies: ["Baddie Girlfriend", "Other Pick-Me"]
    },
    tradwife: {
        name: "Tradwife (Хранительница Очага)",
        hero: "Классические героини мелодрам",
        aesthetic: "Modest, Feminine, Home-focused, Cozy.",
        desc: "Стабильность и дом. Риск: потеря амбиций.",
        type: "female",
        movieList: ["«Эпоха невинности»", "«Аббатство Даунтон»"],
        styleTips: ["Женственные силуэты.", "Уютные ткани.", "Акцент на домашний комфорт."],
        stereotypeMyth: "Стереотип: Бесправная домохозяйка. Реальность: Осознанный выбор традиционных ценностей.",
        dailyAdvice: "Твои амбиции тоже важны, даже если они направлены на создание уюта.",
        accents: "Акцент на Candid или Clean.",
        partners: ["Tradman", "Clean Guy"],
        enemies: ["Girlboss", "Manic Pixie"]
    },

    // --- МУЖСКИЕ ---
    candid_boy: { name: "Candid Boyfriend", type: "male", desc: "Тихий, податливый." },
    male_baddie: { name: "Male Baddie", type: "male", desc: "Уверенный, дерзкий." },
    pickme_boy: { name: "Pick-Me Boy", type: "male", desc: "«Я не как другие мужики»." },
    integrated_man: { 
        name: "Integrated Man", type: "male", desc: "Баланс, зрелость.",
        movieList: ["«Стажёр» (Бен Уитакер)", "«Капитан Америка»"],
        styleTips: ["Smart Casual.", "Качество важнее бренда."],
        stereotypeMyth: "Скучный. Реальность: Надежный и глубокий.",
        dailyAdvice: "Слушай эмоции собеседника.",
        partners: ["Integrated Girl", "Girlboss", "Clean Girl"]
    },
    clean_guy: { 
        name: "Clean Guy", type: "male", desc: "Порядок, качество.",
        movieList: ["«Драйв» (Райан Гослинг)", "«Люди в черном» (Агент К)"],
        styleTips: ["Минимализм.", "Идеальная чистота.", "Тишина."],
        stereotypeMyth: "Сухой. Реальность: Заботится через порядок.",
        dailyAdvice: "Порядок должен быть заботой, а не клеткой.",
        partners: ["Clean Girl", "Girlboss", "Integrated Girl"]
    },
    hustler: { name: "Hustler (Guyboss)", type: "male", desc: "Амбициозный, целеустремленный." },
    trad_man: { name: "Tradman", type: "male", desc: "Семья, дом, стабильность." },
    golden_retriever: { 
        name: "Golden Retriever BF", type: "male", desc: "Легкий, преданный.",
        movieList: ["«Тед Лассо»", "«Принцесса-невеста» (Уэстли)"],
        styleTips: ["Удобство.", "Открытость.", "Спорт."],
        stereotypeMyth: "Наивный. Реальность: Эмоционально доступен.",
        dailyAdvice: "Твоя легкость — это суперсила.",
        partners: ["Manic Pixie", "Integrated Girl", "Baddie Girl"]
    }
};

// ВОПРОСЫ (Женские - 16 шт)
const QUESTIONS_FEMALE = [
    { id: 1, text: "В новой компании ты:", options: [{text:"Наблюдаю, подстраиваюсь", arch:"candid_girl"}, {text:"Быстро включаюсь, задаю тон", arch:"baddie_girl"}, {text:"Ищу способ показать, что я не как все", arch:"pickme_girl"}, {text:"Включаюсь по настроению, держу баланс", arch:"integrated_girl"}] },
    { id: 2, text: "Твой стиль ближе к:", options: [{text:"Минимализм, ухоженность", arch:"clean_girl"}, {text:"Функционально, статусно", arch:"girlboss"}, {text:"Женственно, уютно, по-домашнему", arch:"tradwife"}, {text:"Эклектика по внутреннему импульсу", arch:"manic_pixie"}] },
    { id: 3, text: "Партнер просит изменить образ:", options: [{text:"Обсуждаю, но стиль не сдаю", arch:"baddie_girl"}, {text:"Меняюсь, если докажу, что меня есть за что выбрать", arch:"pickme_girl"}, {text:"Слушаю, решаю по своим ценностям", arch:"integrated_girl"}, {text:"Корректирую детали, если не ломает уклад", arch:"clean_girl"}] },
    { id: 4, text: "Карьера и работа для тебя:", options: [{text:"Главный трек, рост и амбиции", arch:"girlboss"}, {text:"Вторична, важнее дом и близкие", arch:"tradwife"}, {text:"Вдохновение и интерес, а не статус", arch:"manic_pixie"}, {text:"Не главное, важнее быть рядом", arch:"candid_girl"}] },
    { id: 5, text: "Когда тебя критикуют:", options: [{text:"Пытаюсь доказать, что я лучше", arch:"pickme_girl"}, {text:"Отделяю полезное от шума", arch:"integrated_girl"}, {text:"Спокойно беру конструктив, держу лицо", arch:"clean_girl"}, {text:"Смотрю, помогает ли это моей цели", arch:"girlboss"}] },
    { id: 6, text: "Идеальный вечер:", options: [{text:"Дома, ужин, близкие, уют", arch:"tradwife"}, {text:"Спонтанное приключение, что-то новое", arch:"manic_pixie"}, {text:"Тихо с близким человеком, без внимания", arch:"candid_girl"}, {text:"Яркое событие, музыка, люди", arch:"baddie_girl"}] },
    { id: 7, text: "Отношения с деньгами:", options: [{text:"Разумный баланс по ценностям", arch:"integrated_girl"}, {text:"Вложения в качество и уход", arch:"clean_girl"}, {text:"Инвестиции, рост, независимость", arch:"girlboss"}, {text:"Семейный бюджет, дом в приоритете", arch:"tradwife"}] },
    { id: 8, text: "Соцсети:", options: [{text:"Хаотично, по вдохновению", arch:"manic_pixie"}, {text:"Почти не показываешь личное", arch:"candid_girl"}, {text:"Стиль, творчество, уверенность", arch:"baddie_girl"}, {text:"Подчеркиваю, что я «не как другие»", arch:"pickme_girl"}] },
    { id: 9, text: "Твоя главная валюта в жизни:", options: [{text:"Спокойствие, порядок, самоконтроль", arch:"clean_girl"}, {text:"Результат, влияние, независимость", arch:"girlboss"}, {text:"Семья, дом, стабильность", arch:"tradwife"}, {text:"Свобода, впечатления, новизна", arch:"manic_pixie"}] },
    { id: 10, text: "Конфликт с подругой:", options: [{text:"Уступаю, чтобы не портить отношения", arch:"candid_girl"}, {text:"Говорю прямо и защищаю границы", arch:"baddie_girl"}, {text:"Сравниваю, кто «правильнее»", arch:"pickme_girl"}, {text:"Проясняю, что задело, ищу решение", arch:"integrated_girl"}] },
    { id: 11, text: "Планы на 5 лет:", options: [{text:"Карьерный рост, проекты, деньги", arch:"girlboss"}, {text:"Семья, дети, дом", arch:"tradwife"}, {text:"«Посмотрим, куда занесёт»", arch:"manic_pixie"}, {text:"Рядом с любимым, вместе строить", arch:"candid_girl"}] },
    { id: 12, text: "Комплимент от незнакомца:", options: [{text:"Принимаю с улыбкой, это приятно", arch:"baddie_girl"}, {text:"Радуюсь, особенно если меня не замечали", arch:"pickme_girl"}, {text:"Благодарю и иду дальше", arch:"integrated_girl"}, {text:"Сдержанно, вежливо, без вовлечения", arch:"clean_girl"}] },
    { id: 13, text: "В отношениях для тебя важнее:", options: [{text:"Надёжность, дом, общий быт", arch:"tradwife"}, {text:"Лёгкость, игра, вдохновение", arch:"manic_pixie"}, {text:"Быть удобной и любимой", arch:"candid_girl"}, {text:"Оставаться собой и быть выбранной", arch:"baddie_girl"}] },
    { id: 14, text: "Свободное время:", options: [{text:"Там, где тебя заметят и оценят", arch:"pickme_girl"}, {text:"По настроению — могу и тихо, и ярко", arch:"integrated_girl"}, {text:"Уход, спорт, порядок, восстановление", arch:"clean_girl"}, {text:"Обучение, проекты, развитие", arch:"girlboss"}] },
    { id: 15, text: "Твой главный страх:", options: [{text:"Скука, рутина, потеря свободы", arch:"manic_pixie"}, {text:"Быть брошенной, оказаться ненужной", arch:"candid_girl"}, {text:"Потерять себя и стать «удобной»", arch:"baddie_girl"}, {text:"Быть «как все», незамеченной", arch:"pickme_girl"}] },
    { id: 16, text: "«Успех» для тебя — это:", options: [{text:"Жить по своим ценностям и в балансе", arch:"integrated_girl"}, {text:"Порядок, здоровье, эстетика", arch:"clean_girl"}, {text:"Достижения, независимость, влияние", arch:"girlboss"}, {text:"Крепкая семья и дом", arch:"tradwife"}] }
];

// ВОПРОСЫ (Мужские - 16 шт)
const QUESTIONS_MALE = [
    { id: 1, text: "В новой компании ты:", options: [{text:"Держусь мягко, подстраиваюсь", arch:"candid_boy"}, {text:"Быстро включаюсь, задаю тон", arch:"male_baddie"}, {text:"Ищу, чем показать, что я не как все мужики", arch:"pickme_boy"}, {text:"По настроению, держу баланс", arch:"integrated_man"}] },
    { id: 2, text: "Твой стиль ближе к:", options: [{text:"Минимализм, качество, «тихая роскошь»", arch:"clean_guy"}, {text:"Функционально, статусно, под задачи", arch:"hustler"}, {text:"Практично, надёжно, по-мужски просто", arch:"trad_man"}, {text:"Удобно, по внутреннему вайбу", arch:"golden_retriever"}] },
    { id: 3, text: "Партнёрша просит изменить образ:", options: [{text:"Свой стиль не сдаю, но обсуждаю", arch:"male_baddie"}, {text:"Меняюсь, если это докажет, что меня есть за что выбрать", arch:"pickme_boy"}, {text:"Слушаю, решаю по своим ценностям", arch:"integrated_man"}, {text:"Корректирую детали, если не ломает уклад", arch:"clean_guy"}] },
    { id: 4, text: "Карьера для тебя:", options: [{text:"Главный трек, рост и деньги", arch:"hustler"}, {text:"Важна как обеспечение семьи, но семья выше", arch:"trad_man"}, {text:"Важно заниматься тем, что нравится", arch:"golden_retriever"}, {text:"Не главное, важнее быть рядом с близким", arch:"candid_boy"}] },
    { id: 5, text: "Критика в твой адрес:", options: [{text:"Доказываю, что я лучше", arch:"pickme_boy"}, {text:"Отделяю полезное от шума", arch:"integrated_man"}, {text:"Спокойно беру конструктив, держу лицо", arch:"clean_guy"}, {text:"Смотрю, помогает ли это результату", arch:"hustler"}] },
    { id: 6, text: "Идеальный вечер:", options: [{text:"Дома, ужин, близкие, уют", arch:"trad_man"}, {text:"Спонтанное приключение, что-то новое", arch:"golden_retriever"}, {text:"Тихо с близким человеком, без внимания", arch:"candid_boy"}, {text:"Яркое событие, люди, движ", arch:"male_baddie"}] },
    { id: 7, text: "Деньги:", options: [{text:"Баланс трат и накоплений по ценностям", arch:"integrated_man"}, {text:"Вложения в качество и уход", arch:"clean_guy"}, {text:"Инвестиции, рост, независимость", arch:"hustler"}, {text:"Бюджет семьи, дом, дети в приоритете", arch:"trad_man"}] },
    { id: 8, text: "Соцсети:", options: [{text:"Хаотично, по вдохновению", arch:"golden_retriever"}, {text:"Почти не показываешь личное", arch:"candid_boy"}, {text:"Стиль, уверенность, самовыражение", arch:"male_baddie"}, {text:"Подчёркиваю, что я «не как другие»", arch:"pickme_boy"}] },
    { id: 9, text: "Главная валюта в жизни:", options: [{text:"Спокойствие, порядок, самоконтроль", arch:"clean_guy"}, {text:"Результат, влияние, независимость", arch:"hustler"}, {text:"Семья, дом, стабильность", arch:"trad_man"}, {text:"Свобода, впечатления, новизна", arch:"golden_retriever"}] },
    { id: 10, text: "Конфликт с другом:", options: [{text:"Уступаю, чтобы не портить отношения", arch:"candid_boy"}, {text:"Говорю прямо и защищаю границы", arch:"male_baddie"}, {text:"Сравниваю, кто «правильнее»", arch:"pickme_boy"}, {text:"Проясняю, что задело, ищу решение", arch:"integrated_man"}] },
    { id: 11, text: "Планы на 5 лет:", options: [{text:"Карьера, проекты, деньги", arch:"hustler"}, {text:"Семья, дети, дом", arch:"trad_man"}, {text:"«Посмотрим, куда занесёт»", arch:"golden_retriever"}, {text:"Рядом с любимой, вместе строить", arch:"candid_boy"}] },
    { id: 12, text: "Внимание женщин:", options: [{text:"Принимаю с улыбкой, это приятно", arch:"male_baddie"}, {text:"Радуюсь, особенно если меня не замечали", arch:"pickme_boy"}, {text:"Благодарю и иду дальше", arch:"integrated_man"}, {text:"Сдержанно, вежливо, без вовлечения", arch:"clean_guy"}] },
    { id: 13, text: "В отношениях важнее:", options: [{text:"Надёжность, дом, общий быт", arch:"trad_man"}, {text:"Лёгкость, игра, вдохновение", arch:"golden_retriever"}, {text:"Быть удобным и любимым", arch:"candid_boy"}, {text:"Оставаться собой и быть выбранным", arch:"male_baddie"}] },
    { id: 14, text: "Свободное время:", options: [{text:"Там, где тебя заметят и оценят", arch:"pickme_boy"}, {text:"По настроению — и тихо, и ярко", arch:"integrated_man"}, {text:"Спорт, уход, порядок, восстановление", arch:"clean_guy"}, {text:"Обучение, проекты, развитие", arch:"hustler"}] },
    { id: 15, text: "Главный страх:", options: [{text:"Скука, рутина, потеря свободы", arch:"golden_retriever"}, {text:"Быть брошенным, оказаться ненужным", arch:"candid_boy"}, {text:"Потерять себя и стать «удобным»", arch:"male_baddie"}, {text:"Быть «как все», незамеченным", arch:"pickme_boy"}] },
    { id: 16, text: "«Успех» — это:", options: [{text:"Жить по своим ценностям и в балансе", arch:"integrated_man"}, {text:"Порядок, здоровье, контроль над жизнью", arch:"clean_guy"}, {text:"Достижения, независимость, влияние", arch:"hustler"}, {text:"Крепкая семья и дом", arch:"trad_man"}] }
];

// МАТРИЦА СОВМЕСТИМОСТИ (Женский архетип -> Мужской архетип -> Балл 1-10)
const COMPATIBILITY = {
    "girlboss": { "integrated_man": 10, "clean_guy": 8, "hustler": 7, "golden_retriever": 6, "candid_boy": 3, "trad_man": 4, "male_baddie": 5, "pickme_boy": 2 },
    "candid_girl": { "trad_man": 9, "integrated_man": 8, "clean_guy": 7, "golden_retriever": 6, "candid_boy": 6, "hustler": 5, "male_baddie": 4, "pickme_boy": 3 },
    "baddie_girl": { "integrated_man": 9, "male_baddie": 7, "golden_retriever": 7, "clean_guy": 6, "hustler": 6, "trad_man": 3, "candid_boy": 2, "pickme_boy": 4 },
    "integrated_girl": { "integrated_man": 10, "clean_guy": 9, "golden_retriever": 8, "hustler": 7, "trad_man": 7, "male_baddie": 6, "candid_boy": 5, "pickme_boy": 3 },
    "manic_pixie": { "golden_retriever": 9, "integrated_man": 8, "clean_guy": 5, "male_baddie": 6, "hustler": 4, "trad_man": 3, "candid_boy": 7, "pickme_boy": 5 },
    "clean_girl": { "clean_guy": 9, "integrated_man": 8, "hustler": 7, "trad_man": 8, "golden_retriever": 6, "male_baddie": 4, "candid_boy": 5, "pickme_boy": 3 },
    "pickme_girl": { "integrated_man": 6, "male_baddie": 5, "clean_guy": 4, "golden_retriever": 5, "candid_boy": 7, "hustler": 3, "trad_man": 4, "pickme_boy": 2 },
    "tradwife": { "trad_man": 10, "clean_guy": 8, "integrated_man": 7, "hustler": 6, "golden_retriever": 5, "candid_boy": 6, "male_baddie": 3, "pickme_boy": 4 }
};