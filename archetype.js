// archetype.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Получаем ID из URL (например, ?id=girlboss)
    const params = new URLSearchParams(window.location.search);
    const archId = params.get('id');

    // 2. Находим данные в базе
    const data = ARCHETYPES[archId];

    if (!data) {
        document.body.innerHTML = '<h1 style="text-align:center; margin-top:50px;">Архетип не найден 😔<br><a href="index.html">Вернуться</a></h1>';
        return;
    }

    // 3. Заполняем элементы
    document.getElementById('p-name').innerText = data.name;
    document.getElementById('p-hero').innerText = "Герои: " + (data.hero || "Не указано");
    document.getElementById('p-aesthetic').innerText = data.aesthetic;
    document.getElementById('p-desc').innerText = data.desc;
    
    // Акценты
    document.getElementById('p-accents').innerText = data.accents || "Индивидуальны";

    // Фильмы (список)
    const moviesContainer = document.getElementById('p-movies');
    if (data.movieList) {
        data.movieList.forEach(movie => {
            const li = document.createElement('li');
            li.innerText = movie;
            moviesContainer.appendChild(li);
        });
    }

    // Советы по стилю (список)
    const styleContainer = document.getElementById('p-style');
    if (data.styleTips) {
        data.styleTips.forEach(tip => {
            const li = document.createElement('li');
            li.innerText = tip;
            styleContainer.appendChild(li);
        });
    }

    // Стереотип и совет
    document.getElementById('p-myth').innerText = data.stereotypeMyth || "Стереотипы неверны.";
    document.getElementById('p-advice').innerText = data.dailyAdvice || "Будь собой.";
});