// app.js

// Helper functions
const $ = id => document.getElementById(id);
const esc = s => s ? String(s).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])) : '';
const DB = () => window.ARCHETYPE_DB || {};
const allEntries = () => Object.values(DB());

// Render Home
function renderHome() {
    if (!$('stats-grid')) return;
    
    // Stats
    const count = allEntries().length;
    $('stats-grid').innerHTML = `
        <div class="card"><h3>${count}</h3><p>Записей в базе</p></div>
        <div class="card"><h3>8</h3><p>Слоёв системы</p></div>
        <div class="card"><h3>7</h3><p>Классов сущностей</p></div>
    `;

    // Layers
    $('layers-grid').innerHTML = SYSTEM.layers.map(l => `
        <a href="${l.dedicated || 'catalog.html?layer='+l.id}" class="card" style="border-top: 4px solid ${l.hue}">
            <h3>${l.num}. ${l.name}</h3>
            <p>${l.definition}</p>
            <small style="color:${l.hue}">${l.question}</small>
        </a>
    `).join('');

    // Example Chain
    if($('example-grid') && SYSTEM.chains.caregiver) {
        const c = SYSTEM.chains.caregiver;
        $('example-grid').innerHTML = SYSTEM.layers.map(l => `
            <div class="card" style="border-left: 4px solid ${l.hue}">
                <strong>${l.name}</strong>
                <p>${c.cells[l.id] || '—'}</p>
            </div>
        `).join('');
    }
}

// Render Catalog
function renderCatalog() {
    const grid = $('entries-grid');
    if (!grid) return;

    const entries = allEntries();
    
    // Fill filters
    const layerSel = $('layer-filter');
    if(layerSel) {
        layerSel.innerHTML = '<option value="">Все слои</option>' + 
            SYSTEM.layers.map(l => `<option value="${l.id}">${l.name}</option>`).join('');
    }

    function filter() {
        const q = $('search-input').value.toLowerCase();
        const layer = $('layer-filter').value;
        
        const filtered = entries.filter(e => {
            const matchText = e.name.toLowerCase().includes(q) || (e.description||'').toLowerCase().includes(q);
            const matchLayer = !layer || (e.layer && e.layer.includes(layer));
            return matchText && matchLayer;
        });

        $('results-info').textContent = `Найдено: ${filtered.length}`;
        
        grid.innerHTML = filtered.map(e => {
            const lName = e.layer ? SYSTEM.layer(e.layer[0])?.name : '';
            const cName = e.class ? SYSTEM.klass(e.class[0])?.name : '';
            return `
            <a href="entry.html?id=${e.id}" class="card">
                <h3>${esc(e.name)}</h3>
                <p>${esc(e.description)}</p>
                <div style="margin-top:12px">
                    ${lName ? `<span class="badge b-layer">${lName}</span>` : ''}
                    ${cName ? `<span class="badge b-class">${cName}</span>` : ''}
                    ${e.evidence ? `<span class="badge b-ev-${e.evidence}">${e.evidence}</span>` : ''}
                </div>
            </a>`;
        }).join('');
    }

    $('search-input').addEventListener('input', filter);
    $('layer-filter').addEventListener('change', filter);
    filter();
}

// Render Entry
function renderEntry() {
    const content = $('entry-content');
    if (!content) return;

    const params = new URLSearchParams(location.search);
    const id = params.get('id');
    const e = DB()[id];

    if (!e) {
        content.innerHTML = '<h1>Запись не найдена</h1>';
        return;
    }

    const layers = (e.layer||[]).map(l => SYSTEM.layer(l)?.name).filter(Boolean).join(', ');
    const classes = (e.class||[]).map(c => SYSTEM.klass(c)?.name).filter(Boolean).join(', ');

    content.innerHTML = `
        <div class="entry-header">
            <h1>${esc(e.name)}</h1>
            <div style="margin-top:12px">
                <span class="badge b-layer">${layers}</span>
                <span class="badge b-class">${classes}</span>
                ${e.evidence ? `<span class="badge b-ev-${e.evidence}">Грейд ${e.evidence}</span>` : ''}
            </div>
        </div>
        <div class="entry-section">
            <h2>Описание</h2>
            <p style="font-size:18px">${esc(e.description)}</p>
        </div>
        ${e.origin ? `<div class="entry-section"><h2>Источник</h2><p>${esc(e.origin)}</p></div>` : ''}
        <div class="entry-section">
            <a href="catalog.html" class="btn btn-secondary">← Вернуться в каталог</a>
        </div>
    `;
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (page === 'home') renderHome();
    if (page === 'catalog') renderCatalog();
    if (page === 'entry') renderEntry();
});