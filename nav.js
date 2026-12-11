(function() {
    document.addEventListener('DOMContentLoaded', () => {
        const header = document.querySelector('.site-header .container');
        if (!header) return;
        
        // Add nav if missing in HTML structure for simplicity
        let nav = document.querySelector('.main-nav');
        if(!nav) {
            nav = document.createElement('nav');
            nav.className = 'main-nav';
            header.appendChild(nav);
        }

        const links = [
            { href: 'index.html', text: 'Главная' },
            { href: 'catalog.html', text: 'Каталог' },
            { href: 'psychology.html', text: 'Психология' },
            { href: 'interior.html', text: 'Интерьер' },
            { href: 'admin.html', text: 'Админка' }
        ];

        nav.innerHTML = links.map(l => 
            `<a href="${l.href}" class="${location.pathname.includes(l.href) ? 'active' : ''}">${l.text}</a>`
        ).join('');
    });
})();