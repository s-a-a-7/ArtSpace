import { artworks, artists } from './data.js';

/* ============================================
    ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
   ============================================ */

function getAuthor(id) {
    return artists.find(a => a.id === id);
}

function formatDate(dateStr) {
    const d = new Date(dateStr);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
}


/* ============================================
    ГЛАВНАЯ - 4 недавние работы
   ============================================ */
export function initRecentWorks() {
    const container = document.getElementById('recentWorks');
    if (!container) return;

    const recent = [...artworks]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 4);

    container.innerHTML = recent.map(a => `
        <a href="artwork.html?id=${a.id}">
            <img src="${a.image}" alt="${a.title}">
        </a>
    `).join('');
}

/* ============================================
    ГАЛЕРЕЯ
   ============================================ */
export function initGallery() {
    const grid = document.getElementById('galleryGrid');
    const searchInput = document.getElementById('searchInput');
    const authorFilter = document.getElementById('authorFilter');
    const sortFilter = document.getElementById('sortFilter');
    const resetBtn = document.getElementById('resetFilters');
    if (!grid) return;

    // Заполняем список авторов
    artists.forEach(a => {
        const opt = document.createElement('option');
        opt.value = a.id;
        opt.textContent = a.name;
        authorFilter.appendChild(opt);
    });

    function render() {
        const query = searchInput.value.trim().toLowerCase();
        const authorId = authorFilter.value;
        const sortType = sortFilter.value;

        let list = [...artworks];

        if (query) {
            list = list.filter(a => a.title.toLowerCase().includes(query));
        }
        if (authorId !== 'all') {
            list = list.filter(a => a.authorId === parseInt(authorId));
        }
        if (list.length === 0) {
            grid.innerHTML = '<p class="empty-msg">Работ не найдено.</p>';
            return;
        }

        if (sortType === 'date') {
            list.sort((a, b) => new Date(b.date) - new Date(a.date));
        } else if (sortType === 'title') {
            list.sort((a, b) => a.title.localeCompare(b.title, 'ru', { sensitivity: 'base' }));
        }

        if (list.length === 0) {
            grid.innerHTML = '<p class="empty-msg">Работ не найдено.</p>';
            return;
        }

        grid.innerHTML = list.map(a => `
            <a href="artwork.html?id=${a.id}">
                <img src="${a.image}" alt="${a.title}">
            </a>
        `).join('');
    }

    searchInput.addEventListener('input', render);
    authorFilter.addEventListener('change', render);
    sortFilter.addEventListener('change', render);

    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        authorFilter.value = 'all';
        sortFilter.value = 'default';
        render();
    });

    render();
}

/* ============================================
    СТРАНИЦА РАБОТЫ
   ============================================ */
export function initArtworkPage() {
    const page = document.getElementById('artworkPage');
    if (!page) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const artwork = artworks.find(a => a.id === id);

    if (!artwork) {
        page.innerHTML = `
            <h1>Работа не найдена</h1>
            <p>Возможно, она была удалена или вы перешли по неверной ссылке.</p>
            <p><a href="gallery.html" class="btn">Вернуться в галерею</a></p>
        `;
        return;
    }

    const author = getAuthor(artwork.authorId);
    document.title = `ArtSpace - ${artwork.title}`;

    page.innerHTML = `
        <h1>${artwork.title}</h1>
        <img class="artwork-image" src="${artwork.image}" alt="${artwork.title}">
        <div class="artwork-info">
            <p><span class="label">Автор:</span> <a href="artist.html?id=${author.id}">${author.name}</a></p>
            <p><span class="label">Дата публикации:</span> ${formatDate(artwork.date)}</p>
            <p><span class="label">Описание:</span> ${artwork.description}</p>
        </div>
    `;
}

/* ============================================
    ХУДОЖНИКИ - СПИСОК
   ============================================ */
export function initArtistsPage() {
    const list = document.getElementById('artistsList');
    const searchInput = document.getElementById('artistSearch');
    const resetBtn = document.getElementById('resetArtistSearch');
    if (!list) return;

    function render() {
        const query = searchInput.value.trim().toLowerCase();
        let filtered = [...artists];

        if (query) {
            filtered = filtered.filter(a => a.name.toLowerCase().includes(query));
        }

        if (filtered.length === 0) {
            list.innerHTML = '<p class="empty-msg">Художников не найдено.</p>';
            return;
        }

        list.innerHTML = filtered.map(a => `
            <a class="artist-row" href="artist.html?id=${a.id}">
                <img src="${a.avatar}" alt="${a.name}">
                <span class="name">${a.name}</span>
            </a>
        `).join('');
    }

    searchInput.addEventListener('input', render);

    resetBtn.addEventListener('click', () => {
        searchInput.value = '';
        render();
    });

    render();
}

/* ============================================
    СТРАНИЦА ХУДОЖНИКА
   ============================================ */
export function initArtistPage() {
    const page = document.getElementById('artistPage');
    if (!page) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const artist = artists.find(a => a.id === id);

    if (!artist) {
        page.innerHTML = `
            <h1>Художник не найден</h1>
            <p><a href="artists.html" class="btn">Вернуться к художникам</a></p>
        `;
        return;
    }

    document.title = `ArtSpace - ${artist.name}`;

    const works = artworks.filter(a => a.authorId === artist.id);

    const siteIcon = `
    <span style="display: inline-flex; align-items: center; transform: translateY(2px);">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <ellipse cx="12" cy="12" rx="3" ry="10"/>
            <path d="M3 12h18"/>
        </svg>
    </span>`;

    page.innerHTML = `
        <div class="artist-header">
            <img src="${artist.avatar}" alt="${artist.name}">
            <h1>${artist.name}</h1>
        </div>

        <div class="artist-info">
            <p><span class="label">🌏︎:</span> ${artist.country}</p>
            <p><span class="label">${siteIcon}:</span> <a href="${artist.link}" target="_blank" rel="noopener">${artist.link}</a></p>
        </div>

        <h2>Об авторе</h2>
        <p style="margin-bottom:24px;">${artist.about}</p>

        <h2>Портфолио</h2>
        <div class="portfolio-grid">
            ${works.length
            ? works.map(w => `
                    <a href="artwork.html?id=${w.id}">
                        <img src="${w.image}" alt="${w.title}">
                    </a>
                `).join('')
            : '<p class="empty-msg">Работ пока нет.</p>'
        }
        </div>
    `;
}