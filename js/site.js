document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const links = [...document.querySelectorAll('.nav-link')];
    const currentPath = window.location.pathname === '/' ? '/index.html' : window.location.pathname;
    const isHomePage = currentPath.endsWith('/index.html');
    const sectionLinks = isHomePage
        ? links.map(link => {
            const target = new URL(link.href, window.location.href);
            return target.pathname === currentPath && target.hash
                ? { link, hash: target.hash, section: document.querySelector(target.hash) }
                : null;
        }).filter(item => item && item.section)
        : [];
    let activeHash = '';
    let scrollFramePending = false;

    if (navbar) {
        const updateNavbar = () => {
            navbar.classList.toggle('scrolled', window.scrollY > 40);

            if (isHomePage) {
                let nextActiveHash = '#hero';
                sectionLinks.forEach(item => {
                    if (item.section.getBoundingClientRect().top <= 180) {
                        nextActiveHash = item.hash;
                    }
                });
                if (nextActiveHash !== activeHash) {
                    activeHash = nextActiveHash;
                    setActiveLink(links, activeHash);
                }
            }
        };

        window.addEventListener('scroll', () => {
            if (scrollFramePending) return;
            scrollFramePending = true;
            requestAnimationFrame(() => {
                updateNavbar();
                scrollFramePending = false;
            });
        }, { passive: true });
        updateNavbar();
    }

    if (navToggle && navMenu) {
        const setMenuOpen = open => {
            navToggle.classList.toggle('active', open);
            navMenu.classList.toggle('active', open);
            navToggle.setAttribute('aria-expanded', String(open));
            navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        };

        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.addEventListener('click', () => {
            setMenuOpen(!navMenu.classList.contains('active'));
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                const target = new URL(link.href, window.location.href);
                if (target.pathname === currentPath && target.hash) {
                    activeHash = target.hash;
                    setActiveLink(links, activeHash);
                }
                setMenuOpen(false);
            });
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') setMenuOpen(false);
        });
    }
});

function setActiveLink(links, hash) {
    const currentPath = window.location.pathname === '/' ? '/index.html' : window.location.pathname;
    links.forEach(link => {
        const target = new URL(link.href, window.location.href);
        const active = target.pathname === currentPath && target.hash === hash;
        link.classList.toggle('active', active);
        if (active) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}
