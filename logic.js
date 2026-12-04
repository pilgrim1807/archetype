// logic.js

function calculateResult(answers, partnerArchetypeKey) {
    let scores = {};
    
    // Инициализируем нулями все возможные архетипы (чтобы не было undefined)
    Object.keys(ARCHETYPES).forEach(key => {
        scores[key] = 0;
    });

    answers.forEach(answer => {
        // Если ответ массив (смешанный), делим баллы
        const selectedArchs = Array.isArray(answer.arch) ? answer.arch : [answer.arch];
        const pointsPerArch = 1 / selectedArchs.length;

        selectedArchs.forEach(arch => {
            if (scores[arch] !== undefined) {
                scores[arch] += pointsPerArch;
            }
        });
    });

    // Находим победителя
    let maxScore = -1;
    let winnerKey = "";
    
    for (const [key, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            winnerKey = key;
        }
    }

    if (!winnerKey || !ARCHETYPES[winnerKey]) {
        return { error: "Не удалось определить архетип." };
    }

    const resultData = ARCHETYPES[winnerKey];

    // Совместимость
    let compatibilityInfo = null;
    if (partnerArchetypeKey && COMPATIBILITY[winnerKey]) {
        const score = COMPATIBILITY[winnerKey][partnerArchetypeKey];
        compatibilityInfo = {
            partnerName: ARCHETYPES[partnerArchetypeKey]?.name || "Партнер",
            score: score !== undefined ? score : 5,
            advice: getAdvice(winnerKey, partnerArchetypeKey)
        };
    }

    return {
        key: winnerKey, // Важно для ссылки на профиль
        archetype: resultData.name,
        hero: resultData.hero,
        aesthetic: resultData.aesthetic,
        description: resultData.desc,
        compatibility: compatibilityInfo
    };
}

function getAdvice(femaleArch, maleArch) {
    const pairs = {
        "girlboss_integrated_man": "Идеальный баланс: он поддерживает твои амбиции и дает стабильность.",
        "girlboss_clean_guy": "Структура встречает драйв. Главное, чтобы его порядок не стал клеткой.",
        "candid_girl_trad_man": "Классический союз. Он защищает, ты создаешь уют.",
        "baddie_girl_integrated_man": "Он единственный, кто выдержит твой напор и не сломается.",
        "integrated_girl_integrated_man": "Идеальный баланс: взаимное уважение и развитие.",
        "manic_pixie_golden_retriever": "Вечный праздник и поддержка. Вы вдохновляете друг друга.",
        "clean_girl_clean_guy": "Эстетика порядка и гармонии. Очень спокойная и красивая пара."
    };

    const key = `${femaleArch}_${maleArch}`;
    return pairs[key] || "Нейтральная совместимость. Всё зависит от личной химии и зрелости партнеров.";
}

function saveResultToStorage(resultData) {
    const history = JSON.parse(localStorage.getItem('archetype_test_history')) || [];
    const newEntry = {
        date: new Date().toLocaleString(),
        result: resultData,
        timestamp: Date.now()
    };
    history.push(newEntry);
    localStorage.setItem('archetype_test_history', JSON.stringify(history));
}