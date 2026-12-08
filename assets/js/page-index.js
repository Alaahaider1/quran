/*! QURAN — home page glue (moved out of an inline block so the page can run under a strict CSP) */
(function () {
    'use strict';

    setTimeout(function () {
        if (window.jQuery) {
            window.jQuery('.loader').fadeToggle();
        } else {
            var loader = document.querySelector('.loader');
            if (loader) loader.style.display = 'none';
        }
    }, 1500);

    if (window.jQuery) {
        window.jQuery("a[href='#top']").click(function () {
            window.jQuery('html, body').animate({ scrollTop: 0 }, 'slow');
            return false;
        });
    }

    document.querySelectorAll('[data-live-channel]').forEach(function (link) {
        link.addEventListener('click', function (event) {
            event.preventDefault();
            if (typeof window.playLive === 'function') {
                window.playLive(link.dataset.liveChannel);
            }
            var player = document.querySelector('#livePlayer');
            if (player && player.scrollIntoView) {
                player.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });
})();
