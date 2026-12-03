// Gestione Lightbox Zoom riutilizzabile per le Vetrine Schermate Annotate
(function () {
    'use strict';

    function initShowcaseLightbox() {
        var buttons = document.querySelectorAll('.showcase-media-btn');
        if (!buttons || buttons.length === 0) return;

        var lightbox = document.getElementById('showcase-lightbox');
        if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.className = 'showcase-lightbox';
            lightbox.id = 'showcase-lightbox';
            lightbox.setAttribute('role', 'dialog');
            lightbox.setAttribute('aria-modal', 'true');
            lightbox.setAttribute('aria-labelledby', 'showcase-lightbox-caption');
            lightbox.innerHTML =
                '<div class="showcase-lightbox-dialog">' +
                    '<div class="showcase-lightbox-bar">' +
                        '<div class="showcase-lightbox-caption" id="showcase-lightbox-caption"></div>' +
                        '<button type="button" class="showcase-lightbox-close" id="showcase-lightbox-close" aria-label="Chiudi anteprima schermata">' +
                            '<i class="ph-bold ph-x"></i>' +
                        '</button>' +
                    '</div>' +
                    '<div class="showcase-lightbox-img-wrap">' +
                        '<img id="showcase-lightbox-img" src="" alt="Schermata ingrandita">' +
                    '</div>' +
                '</div>';
            document.body.appendChild(lightbox);
        }

        var lightboxImg = document.getElementById('showcase-lightbox-img');
        var lightboxCaption = document.getElementById('showcase-lightbox-caption');
        var lightboxClose = document.getElementById('showcase-lightbox-close');
        var lastTrigger = null;

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        }

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var src = btn.getAttribute('data-showcase-src');
                var caption = btn.getAttribute('data-showcase-caption') || '';
                if (!src || !lightboxImg) return;
                lastTrigger = btn;
                lightboxImg.src = src;
                lightboxImg.alt = caption;
                if (lightboxCaption) lightboxCaption.textContent = caption;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
                if (lightboxClose) lightboxClose.focus();
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }
        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initShowcaseLightbox);
    } else {
        initShowcaseLightbox();
    }
})();
