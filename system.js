// system.js — Ядро энциклопедии. Подключается первым.

const SYSTEM = {
  site: { name: 'Архетипы', tagline: 'Энциклопедия паттернов' },

  layers: [
    { id:'classical', num:1, name:'Классические', hue:'#A8763E', question:'Что лежит в основе?', domain:'Психология, миф', definition:'Фундаментальные универсальные паттерны.', subsystems:['Юнгианские (12)','Путь Героя (8)','Литературные'] },
    { id:'narrative', num:2, name:'Нарративные', hue:'#B5544A', question:'Какая роль в сюжете?', domain:'Сценаристика', definition:'Функции персонажей в истории.', subsystems:['12 нарративных','Сюжетные функции','Конфликты'] },
    { id:'film', num:3, name:'Кино-тропы', hue:'#8E4A72', question:'Как показано на экране?', domain:'Кинематограф', definition:'Повторяющиеся приёмы и типажи.', subsystems:['Герои','Антагонисты','Отношения','Жанровые'] },
    { id:'game', num:4, name:'Игровые', hue:'#4E7A4A', question:'Как взаимодействовать?', domain:'Геймдизайн', definition:'Роли и классы в интерактивных средах.', subsystems:['RPG классы','Типы игроков','Механики'] },
    { id:'brand', num:5, name:'Бренд-архетипы', hue:'#3A6491', question:'Голос бренда?', domain:'Маркетинг', definition:'Личность и характер бренда.', subsystems:['12 архетипов','Визуальные коды'] },
    { id:'psychology', num:6, name:'Психологические', hue:'#6B5B95', question:'Как устроен человек?', domain:'Психодиагностика', definition:'Черты личности, акцентуации, мотивации.', subsystems:['Big Five/HEXACO','Акцентуации','Клиника','Привязанность'], dedicated:'psychology.html' },
    { id:'aesthetic', num:7, name:'Эстетические', hue:'#2E7D74', question:'Как это выглядит?', domain:'Дизайн, мода', definition:'Визуальные коды и организация пространства.', subsystems:['Интерьер','Стиль','Архитектура','Музыка'], dedicated:'interior.html' },
    { id:'internet', num:8, name:'Интернет-архетипы', hue:'#8A8434', question:'Как живёт в сети?', domain:'TikTok, мемы', definition:'Современные роли и субкультуры.', subsystems:['Girls','Boys','Эстетики','Субкультуры'] }
  ],

  classes: [
    { id:'archetype', name:'Архетип', question:'Как ведёт себя?' },
    { id:'aesthetic', name:'Эстетика', question:'Как выглядит?' },
    { id:'subculture', name:'Субкультура', question:'С кем связано?' },
    { id:'trope', name:'Троп', question:'Роль в истории?' },
    { id:'micro_trend', name:'Микро-тренд', question:'Что временно?' },
    { id:'lifestyle', name:'Лайфстайл', question:'Как живёт?' },
    { id:'persona', name:'Персона', question:'Кто в сети?' }
  ],

  families: [
    { id:'clean', name:'Clean', logic:'Минимализм, порядок', hue:'#8C9AA6' },
    { id:'coquette', name:'Coquette', logic:'Романтика, банты', hue:'#C98A96' },
    { id:'baddie', name:'Baddie', logic:'Дерзость, гламур', hue:'#B5544A' },
    { id:'retriever', name:'Retriever', logic:'Теплота, преданность', hue:'#C9A227' },
    { id:'cat', name:'Cat', logic:'Независимость', hue:'#6B5B95' },
    { id:'dark', name:'Dark', logic:'Мрак, готика', hue:'#4A4550' },
    { id:'academia', name:'Academia', logic:'Интеллект, книги', hue:'#7A6A4A' },
    { id:'nature', name:'Nature', logic:'Природа, эко', hue:'#4E7A4A' },
    { id:'luxury', name:'Luxury', logic:'Статус, качество', hue:'#A8763E' },
    { id:'chaotic', name:'Chaotic', logic:'Хаос, спонтанность', hue:'#8A8434' },
    { id:'psyche', name:'Psyche', logic:'Психометрика', hue:'#6B5B95', technical:true },
    { id:'interior', name:'Interior', logic:'Пространство', hue:'#2E7D74', technical:true }
  ],

  evidence: {
    A:{ label:'Мета-анализы', hue:'#2E7D5B', desc:'Высокая надежность, кросс-культурная валидность.' },
    B:{ label:'Устойчивые данные', hue:'#3A6491', desc:'Хорошая надежность, ограниченный контекст.' },
    C:{ label:'Описательная традиция', hue:'#B07C2A', desc:'Клинический опыт, слабая психометрика.' },
    D:{ label:'Не подтверждено', hue:'#A8443A', desc:'Псевдонаука или отсутствие доказательств.' }
  },

  rules: [
    { n:1, title:'Слой ≠ Класс', text:'Слой отвечает на «откуда это» (кино, психика, сеть). Класс — на «что это» (троп, черта, эстетика).' },
    { n:2, title:'Одна запись — много слоев', text:'Manic Pixie существует в Кино и в Интернете. Заботливый — во всех 8 слоях.' },
    { n:3, title:'Интерьер — часть эстетики', text:'Это не 9-й слой, а проекция психологии (6) на пространство (7).' },
    { n:4, title:'Доказательность важна', text:'В слое Психологии каждый конструкт имеет грейд (A-D). MBTI — это D, Big Five — A.' }
  ],

  chains: {
    caregiver: { name:'Заботливый', cells:{ classical:'Caregiver', narrative:'Ally', film:'Mother Figure', game:'Healer', brand:'Volvo', psychology:'Agreeableness', aesthetic:'Warm textures', internet:'Golden Retriever' } },
    outlaw: { name:'Бунтарь', cells:{ classical:'Outlaw', narrative:'Trickster', film:'Anti-Hero', game:'Rogue', brand:'Harley', psychology:'Low Agreeableness', aesthetic:'Leather & Spikes', internet:'Feral Girl' } }
  }
};

SYSTEM.layer = id => SYSTEM.layers.find(l => l.id === id);
SYSTEM.klass = id => SYSTEM.classes.find(c => c.id === id);
SYSTEM.family = id => SYSTEM.families.find(f => f.id === id);