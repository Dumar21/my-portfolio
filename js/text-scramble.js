(function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const title1 = document.getElementById('bounceTitle');
    const title2 = document.getElementById('bounceLine2');

    function wrapLetters(el, text) {
        if (!el) return [];
        el.innerHTML = '';
        const spans = [];

        for (const char of text) {
            if (char === ' ') {
                el.appendChild(document.createTextNode('\u00A0'));
                spans.push(null);
            } else {
                const span = document.createElement('span');
                span.className = 'bounce-letter';
                span.textContent = char;
                el.appendChild(span);
                spans.push(span);
            }
        }
        return spans;
    }

    function revealLetter(span) {
        if (!span) return;
        span.classList.add('bouncing');
    }

    function revealWave(spans, animationId, staggerMs = 40) {
        spans.forEach((span, i) => {
            setTimeout(() => {
                if (animationId === currentAnimationId) revealLetter(span);
            }, i * staggerMs);
        });
    }

    let currentAnimationId = 0;

    function renderTitles(language) {
        const english = language === 'en';
        const animationId = ++currentAnimationId;
        const spans1 = wrapLetters(title1, english ? 'Design and development' : 'Diseño y desarrollo');
        const spans2 = wrapLetters(title2, english ? 'of digital products' : 'de productos digitales');

        if (prefersReducedMotion) {
            [...spans1, ...spans2].forEach(revealLetter);
            return;
        }

        setTimeout(() => {
            if (animationId !== currentAnimationId) return;
            revealWave(spans1, animationId, 35);
            setTimeout(() => {
                if (animationId === currentAnimationId) revealWave(spans2, animationId, 35);
            }, spans1.length * 35 + 80);
        }, 500);
    }

    renderTitles(document.documentElement.lang);
    window.addEventListener('site-language-change', event => {
        renderTitles(event.detail && event.detail.language);
    });
})();