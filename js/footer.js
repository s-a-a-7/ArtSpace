export function renderFooter() {
    const footerHTML = `
        <div class="footer-content">
            <div class="footer-nav">
                <a href="index.html">Главная</a>
                <a href="gallery.html">Галерея</a>
                <a href="artists.html">Художники</a>
                <a href="about.html">О проекте</a>
            </div>
            <p>&copy; 2026 ArtSpace. Курсовая работа.</p>
        </div>
    `;

    const footerContainer = document.getElementById('siteFooter');
    if (footerContainer) {
        footerContainer.innerHTML = footerHTML;
    }
}