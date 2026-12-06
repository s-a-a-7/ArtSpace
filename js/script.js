'use strict';

import { renderHeader } from './header.js';
import { renderFooter } from './footer.js';
import { 
    initRecentWorks, 
    initGallery, 
    initArtworkPage, 
    initArtistsPage, 
    initArtistPage 
} from './pages.js';
import { initLightbox } from './lightbox.js';

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;
    let activePage = 'index';
    
    if (path.includes('gallery.html')) activePage = 'gallery';
    else if (path.includes('artists.html')) activePage = 'artists';
    else if (path.includes('about.html')) activePage = 'about';
    else if (path.includes('artist.html')) activePage = 'artists';
    else if (path.includes('artwork.html')) activePage = 'gallery';

    renderHeader(activePage);
    renderFooter();

    initRecentWorks();
    initGallery();
    initArtworkPage();
    initArtistsPage();
    initArtistPage();

    initLightbox();
});