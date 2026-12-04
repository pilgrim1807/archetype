// app.js

let currentGender = ''; // 'female' или 'male'
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = []; // Массив ответов { arch: 'key', ... }

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    initMenu(); // Загружаем меню архетипов
    
    // Проверяем, есть ли уже ответы в памяти (если пользователь обновил страницу)
    // Для простоты пока сбрасываем, но можно доработать
});

// --- ЛОГИКА МЕНЮ ---

function initMenu() {
    const menuList = document.getElementById('menu-list');
    if (!menuList) return;

    menuList.innerHTML = '';

    // Генерируем ссылки на все архетипы из data.js
    for (const [key, data] of Object.entries(ARCHETYPES)) {
        const link = document.createElement('a');
        // Ссылка ведет на папку archetypes (убедись, что файлы там лежат)
        link.href = `archetypes/${key}.html`; 
        link.className = 'menu-item';
        
        // Добавляем иконку пола
        const icon = data.type === 'female' ? '👩' : '🧑';
        link.innerHTML = `${icon} ${data.name}`;
        
        menuList.appendChild(link);
    }
}

function showSection(sectionId) {
    // Скрываем все экраны
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('partner-select').classList.add('hidden');
    document.getElementById('result-screen').classList.add('hidden');
    
    // Закрываем меню если открыто
    const menu = document.getElementById('archetype-menu');
    if (menu) menu.classList.add('hidden');

    if (sectionId === 'my-archetype') {
        document.getElementById('start-screen').classList.remove('hidden');
    } else if (sectionId === 'partner-archetype') {
        startTest('male');
    } else if (sectionId === 'compatibility') {
        alert('Чтобы узнать совместимость, сначала пройди тест на свой архетип и выбери партнера в результатах!');
        document.getElementById('start-screen').classList.remove('hidden');
    } else if (sectionId === 'all-archetypes') {
        if (menu) menu.classList.remove('hidden');
    }
}

// Обработчик кнопки главного меню
const menuBtn = document.getElementById('menu-btn');
if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        const menu = document.getElementById('archetype-menu');
        if (menu) menu.classList.toggle('hidden');
    });
}

// Закрытие меню при клике вне его
document.addEventListener('click', (event) => {
    const menu = document.getElementById('archetype-menu');
    if (menu && !menu.classList.contains('hidden')) {
        const isClickInside = menu.contains(event.target) || menuBtn.contains(event.target);
        if (!isClickInside) {
            menu.classList.add('hidden');
        }
    }
});


// --- ЛОГИКА ТЕСТА ---

function startTest(gender) {
    currentGender = gender;
    userAnswers = [];
    currentQuestionIndex = 0;

    // Подключаем нужные стили и вопросы
    const themeLink = document.getElementById('theme-style');
    
    if (gender === 'female') {
        themeLink.href = 'female-style.css';
        currentQuestions = QUESTIONS_FEMALE;
        document.body.className = 'female-theme'; // Меняем класс body для стилей
    } else {
        themeLink.href = 'male-style.css';
        currentQuestions = QUESTIONS_MALE;
        document.body.className = 'male-theme';
    }

    // Переключаем экраны
    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('quiz-screen').classList.remove('hidden');
    
    showQuestion();
}

function showQuestion() {
    const q = currentQuestions[currentQuestionIndex];
    document.getElementById('question-text').innerText = q.text;
    
    const container = document.getElementById('options-container');
    container.innerHTML = '';

    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt.text;
        // При клике сохраняем ответ и идем дальше
        btn.onclick = () => handleAnswer(opt.arch);
        container.appendChild(btn);
    });
}

function handleAnswer(archKey) {
    // Сохраняем ответ (просто ключ архетипа)
    userAnswers.push({ arch: archKey });

    // Переходим к следующему вопросу
    currentQuestionIndex++;
    
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        // Если вопросы кончились
        if (currentGender === 'female') {
            // Для девушек показываем выбор партнера
            document.getElementById('quiz-screen').classList.add('hidden');
            document.getElementById('partner-select').classList.remove('hidden');
        } else {
            // Для парней сразу показываем результат
            showResult();
        }
    }
}

function showResult() {
    // Получаем выбранного партнера (если есть)
    const partnerSelect = document.getElementById('partner-dropdown');
    const partnerKey = partnerSelect ? partnerSelect.value : null;

    // Считаем результат
    const result = calculateResult(userAnswers, partnerKey);

    if (result.error) {
        alert(result.error);
        return;
    }

    // Сохраняем в админку
    saveResultToStorage(result);

    // Переключаем экраны
    document.getElementById('quiz-screen').classList.add('hidden');
    document.getElementById('partner-select').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');

    // Заполняем данными
    document.getElementById('res-title').innerText = result.archetype;
    document.getElementById('res-desc').innerText = result.description;
    document.getElementById('res-hero').innerText = "Герой: " + (result.hero || "Не указан");
    document.getElementById('res-aesthetic').innerText = result.aesthetic || "";

    // Совместимость
    const compBox = document.getElementById('res-compatibility');
    if (result.compatibility) {
        compBox.style.display = 'block';
        document.getElementById('comp-text').innerText = 
            `${result.compatibility.partnerName}: ${result.compatibility.score}/10. ${result.compatibility.advice}`;
    } else {
        compBox.style.display = 'none';
    }

    // Добавляем кнопку перехода на страницу профиля
    addProfileLink(result.key);
}

function addProfileLink(archKey) {
    // Удаляем старую ссылку если есть
    const oldLink = document.getElementById('profile-link-btn');
    if (oldLink) oldLink.remove();

    const link = document.createElement('a');
    link.id = 'profile-link-btn';
    link.href = `archetypes/${archKey}.html`;
    link.className = 'option-btn'; // Используем стиль кнопки
    link.style.marginTop = '20px';
    link.style.textAlign = 'center';
    link.style.background = '#6c5ce7'; // Фиолетовый акцент
    link.style.color = 'white';
    link.style.fontWeight = 'bold';
    link.innerText = "📖 Читать полное описание архетипа";
    
    document.getElementById('result-screen').appendChild(link);
}