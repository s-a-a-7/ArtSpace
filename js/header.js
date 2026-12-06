export function renderHeader(activePage) {
    const headerHTML = `
        <a href="index.html" class="brand">ArtSpace</a>
        <div class="topbar-right">
            <button class="theme-btn" id="themeToggle" aria-label="Переключить тему">☾</button>
            <button class="menu-toggle" aria-label="Меню" aria-expanded="false">
                <span></span><span></span><span></span>
            </button>
        </div>
        <nav class="menu" id="menu">
            <ul>
                <li><a href="index.html" class="${activePage === 'index' ? 'active' : ''}">Главная</a></li>
                <li><a href="gallery.html" class="${activePage === 'gallery' ? 'active' : ''}">Галерея работ</a></li>
                <li><a href="artists.html" class="${activePage === 'artists' ? 'active' : ''}">Художники</a></li>
                <li><a href="about.html" class="${activePage === 'about' ? 'active' : ''}">О проекте</a></li>
            </ul>
        </nav>
    `;

    const headerContainer = document.querySelector('.topbar');
    if (headerContainer) {
        headerContainer.innerHTML = headerHTML;

        initMenuLogic();
        initThemeLogic();
    }
}

function initMenuLogic() {
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.getElementById('menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
        if (!menu.contains(e.target) && !toggle.contains(e.target)) {
            menu.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        }
    });
}

function initThemeLogic() {
    const toggleBtn = document.getElementById('themeToggle');
    if (!toggleBtn) return;

    const savedTheme = localStorage.getItem('artspace_theme');
    if (savedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        toggleBtn.textContent = '☀';
    }

    toggleBtn.addEventListener('click', () => {
        const isLight = document.body.getAttribute('data-theme') === 'light';
        if (isLight) {
            document.body.removeAttribute('data-theme');
            toggleBtn.textContent = '☾';
            localStorage.setItem('artspace_theme', 'dark');
        } else {
            document.body.setAttribute('data-theme', 'light');
            toggleBtn.textContent = '☀';
            localStorage.setItem('artspace_theme', 'light');
        }
    });
}