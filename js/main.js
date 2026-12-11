const PORTFOLIO_DATA = {
    projects: [
        {
            id: 1,
            title: "(NEW WORLD) Escape from Miry and Marvin",
            category: "juego",
            brief: "Juego de obstáculos con puntos de control guardados en la nube y un sistema de renacimientos.",
            images: [
                "imagenes/MarvinYMiry.png"
            ],
            tags: ["Programación", "Obby", "Renacimientos", "Guardado en la nube"],
            gameId: 82235088915289,
            groupId: 33199721,
            description: "Programé el Mundo 2 y reconstruí los sistemas que necesitaban correcciones.",
            role: "Programador principal",
            duration: "1 mes"
        },
        {
            id: 2,
            title: "[NEW] XBored Visual Outfit Game",
            category: "juego",
            brief: "Experiencia de personalización donde los jugadores exploran, prueban y aplican atuendos sin salir del juego.",
            images: [
                "imagenes/XBored1.png",
                "imagenes/XBored2.png",
                "imagenes/XBored3.png",
                "imagenes/XBored4.png"
            ],
            tags: ["Diseño de interfaz", "Programación", "Catálogo personalizado", "Avatares"],
            gameId: 97573406267147,
            groupId: 33331116,
            description: "Desarrollé la lógica del juego, los sistemas para cargar prendas y una interfaz adaptable a móviles y PC.",
            role: "Diseño de interfaz y programación",
            duration: "1-2 meses"
        },
        {
            id: 3,
            title: "Escape from Shelly! 🐢",
            category: "juego",
            brief: "Juego de obstáculos con trampas dinámicas, secuencias cinemáticas y una experiencia optimizada.",
            images: [
                "imagenes/Raco1.webp",
                "imagenes/Raco2.webp"
            ],
            tags: ["Programación", "Optimización", "Cinemáticas", "Corrección de errores"],
            gameId: 17025613930,
            groupId: 8628411,
            description: "Reestructuré el código heredado, corregí errores críticos y completé los niveles pendientes.",
            role: "Programador sénior",
            duration: "4 meses"
        },
        {
            id: 4,
            title: "🦁 Outfit Ideas With Flow 🦁",
            category: "juego",
            brief: "Experiencia de moda con probador de ropa en 3D y catálogo de Roblox sincronizado.",
            images: [
                "imagenes/ConFlow.png",
                "imagenes/ConFlow2.png",
                "imagenes/ConFlow3.png"
            ],
            tags: ["Programación", "Construcción", "Diseño de juego"],
            gameId: 16466639001,
            groupId: 33841172,
            description: "Desarrollé la experiencia desde cero: estructura de datos, construcción del mapa, guardado y tienda integrada.",
            role: "Desarrollador independiente",
            duration: "1 mes"
        },
        {
            id: 5,
            title: "-Mine of Me-",
            category: "juego",
            brief: "Experiencia de moda con probadores y guardado de atuendos favoritos.",
            images: [
                "imagenes/Mia.png",
                "imagenes/Mia2.png",
                "imagenes/Mia3.png"
            ],
            tags: ["Programación", "Construcción", "Interfaz de usuario"],
            gameId: 101956208496346,
            groupId: 35060255,
            description: "Desarrollé la experiencia, integré una interfaz personalizada y optimicé el rendimiento en móviles.",
            role: "Programación y construcción",
            duration: "1 mes"
        },
        {
            id: 6,
            title: "Shop & Boutique World",
            category: "juego",
            brief: "Tienda dentro del juego para comprar accesorios de Roblox de forma automática.",
            images: [
                "imagenes/Shop.png",
                "imagenes/Shop2.png",
                "imagenes/Shop3.png"
            ],
            tags: ["Programación", "Monetización", "Tienda en línea"],
            gameId: 101956208496346,
            groupId: 34183040,
            description: "Implementé el flujo de compra con validación en el servidor.",
            role: "Desarrollador principal",
            duration: "1 mes"
        }
    ],

    systems: [
        {
            id: 1,
            title: "Sistema de compra y aparición de vehículos",
            category: "sistema",
            brief: "Permite comprar y personalizar vehículos con distintas monedas del juego, y hacerlos aparecer en el mapa sin colisiones.",
            features: [
                "Catálogo de vehículos que se actualiza dinámicamente",
                "Compatible con varias monedas del juego",
                "Aparición de vehículos con control de colisiones"
            ],
            images: ["imagenes/Compra.png"],
            tags: ["Vehículos", "Economía del juego", "Programación"],
            gameId: 7971857341,
            groupId: 9152522
        },
        {
            id: 2,
            title: "Sistema de casas y recolección de dulces",
            category: "sistema",
            brief: "Genera casas en distintas ubicaciones del mapa y habilita interacciones temporizadas.",
            features: [
                "Aparición aleatoria de casas",
                "Eventos temáticos por tiempo limitado",
                "Recolección con tiempo de espera entre usos"
            ],
            images: ["imagenes/Casa1.png", "imagenes/Casa2.png"],
            tags: ["Generación procedural", "Eventos", "Programación"],
            gameId: 7971857341,
            groupId: 9152522
        },
        {
            id: 3,
            title: "Sistema de Subastas en Tiempo Real",
            category: "sistema",
            brief: "Subastas sincronizadas entre servidores con una cuenta regresiva de 10 segundos al recibir una nueva oferta.",
            features: [
                "Rotación de vehículos cada 3 minutos",
                "Pujas en vivo entre jugadores",
                "Controles para evitar ofertas con saldo inválido"
            ],
            images: ["imagenes/Subasta.png", "imagenes/Subasta2.png", "imagenes/Subasta3.png"],
            tags: ["Subastas", "Multijugador", "Programación"],
            gameId: 7971857341,
            groupId: 9152522
        },
        {
            id: 4,
            title: "Sistema de intercambio entre jugadores",
            category: "sistema",
            brief: "Intercambio de vehículos y objetos entre dos jugadores, con confirmación doble antes de completarlo.",
            features: [
                "Intercambio de vehículos y objetos",
                "Confirmación de ambas partes antes de completar",
                "Actualización en tiempo real"
            ],
            images: ["imagenes/Trade.png", "imagenes/Trade2.png", "imagenes/Trade3.png"],
            tags: ["Intercambio", "Seguridad", "Inventario"],
            gameId: 7971857341,
            groupId: 9152522
        },
        {
            id: 5,
            title: "Colección e índice de vehículos",
            category: "sistema",
            brief: "Panel de colección que muestra el progreso, la rareza y los vehículos desbloqueados.",
            features: [
                "Barra de progreso de colección",
                "Filtro por rareza y estadísticas",
                "Guardado persistente del progreso"
            ],
            images: ["imagenes/Index.png"],
            tags: ["Colección", "Interfaz", "Guardado en la nube"],
            gameId: 7971857341,
            groupId: 9152522
        },
        {
            id: 6,
            title: "Conjunto de interfaces de usuario (UI/UX)",
            category: "sistema",
            brief: "Conjunto completo de interfaces: Tienda, Panel de Administración, Inventario y Ajustes adaptables.",
            features: [
                "Diseño moderno y adaptable a móviles",
                "Panel de administración con permisos",
                "Animaciones y transiciones fluidas"
            ],
            images: ["imagenes/Gui.png"],
            tags: ["Diseño de interfaz", "Panel de administración", "Diseño adaptable"],
            gameId: 125896251863754,
            groupId: 881167559
        },
        {
            id: 7,
            title: "Catálogo y guardado de atuendos",
            category: "sistema",
            brief: "Catálogo de prendas con probador en directo, guardado de atuendos favoritos y carga rápida.",
            features: [
                "Búsqueda por ID de catálogo de Roblox",
                "Espacios para guardar atuendos favoritos",
                "Corrección de errores existentes"
            ],
            images: ["imagenes/Catalog.png", "imagenes/Catalog2.png", "imagenes/Catalog3.png", "imagenes/Catalog4.png"],
            tags: ["Guardado en la nube", "Atuendos", "Catálogo"],
            gameId: 12385357384,
            groupId: 16945075
        },
        {
            id: 8,
            title: "Sistema de renacimientos y multiplicadores",
            category: "sistema",
            brief: "Mecánica de progreso que reinicia estadísticas a cambio de multiplicadores permanentes de ganancias.",
            features: [
                "Aumento progresivo de las ganancias",
                "Recompensas según el nivel de renacimiento",
                "Protección del progreso ante desconexiones"
            ],
            images: ["imagenes/Rebirth.png"],
            tags: ["Guardado en la nube", "Renacimientos", "Progresión"],
            gameId: 73042187480950,
            groupId: 32978022
        },
        {
            id: 9,
            title: "Sistema de equipos y juego cooperativo",
            category: "sistema",
            brief: "Empareja jugadores para partidas cooperativas, desactiva el fuego amigo y permite compartir el botín.",
            features: [
                "Invitaciones directas entre jugadores",
                "Fuego amigo desactivado durante la partida",
                "Indicador del estado del compañero en pantalla"
            ],
            images: ["imagenes/Duo.png"],
            tags: ["Cooperativo", "Equipos", "Multijugador"],
            gameId: 73042187480950,
            groupId: 32978022
        },
        {
            id: 10,
            title: "Tienda e inventario de espadas con guardado seguro",
            category: "sistema",
            brief: "Sistema para comprar, equipar y guardar armas con verificación en el servidor.",
            features: [
                "El inventario se actualiza al completar una compra",
                "Acceso rápido al equipamiento",
                "Controles para evitar la duplicación de objetos"
            ],
            images: ["imagenes/Inventary.png", "imagenes/Inventary2.png", "imagenes/Inventary3.png"],
            tags: ["Guardado en la nube", "Inventario", "Tienda"],
            gameId: 73042187480950,
            groupId: 32978022
        },
        {
            id: 11,
            title: "Sistema de enganche de trailers",
            category: "sistema",
            brief: "Sistema para enganchar y desenganchar remolques de camiones.",
            features: [
                "El camión revisa las posiciones de enganche y se ajusta automáticamente",
                "Conducción cómoda durante el uso del remolque"
            ],
            images: ["imagenes/Camiones.png"],
            tags: ["Realismo", "Camiones", "Tráilers"],
            gameId: 73042187480950,
            groupId: 32978022
        },
        {
            id: 12,
            title: "Sistema de Minecraft",
            category: "sistema",
            brief: "Sistema de bloques tipo Minecraft",
            features: [
                "Todas las caras de cada bloque se calculan",
                "Tiene animaciones, al poner/eliminar el bloque",
            ],
            images: ["imagenes/Minecraft1.png","imagenes/Minecraft2.png","imagenes/Minecraft3.png"],
            tags: ["Bloques", "Minecraft", "Sistema de construcción"],
            gameId: 73042187480950,
            groupId: 32978022
        },
    ],

    web: [
        {
            id: 1,
            title: "Vento — Gestión comercial e inventarios",
            brief: "Aplicación web para administrar ventas e inventario, con trazabilidad en tiempo real entre caja y bodega.",
            description: "Vento es una aplicación web para la gestión comercial y el control de inventarios en tiendas de tecnología. Centraliza el seguimiento de productos y ayuda a mantener conectadas las operaciones de caja y bodega mediante trazabilidad en tiempo real. Desarrollé la solución de forma individual, desde el análisis de requerimientos y el diseño modular de la arquitectura hasta la implementación y validación funcional con usuarios del sector.",
            images: ["imagenes/Vento.png", "imagenes/Vento2.png", "imagenes/Vento3.png"],
            tags: ["Aplicación web", "Gestión comercial", "Control de inventario", "Trazabilidad en tiempo real"],
            role: "Desarrollo integral individual",
            url: "https://commersun.vercel.app/login"
        }
    ],

    bots: [
        {
            id: 1,
            title: "𝑲𝒄𝒉𝒐𝒏𝒅𝒊𝒕𝒐𝒔 𝑩𝒐𝒕",
            brief: "Bot multifunción para gestionar y dinamizar una comunidad de Discord con música, niveles, moderación, invitaciones y herramientas de seguridad.",
            description: "Desarrollé de forma individual 𝑲𝒄𝒉𝒐𝒏𝒅𝒊𝒕𝒐𝒔 𝑩𝒐𝒕 para la comunidad KCHONDITOS. Está programado en JavaScript y utiliza JSON para su configuración y datos. Incluye música con vinculación a Spotify, niveles, mensajes de bienvenida y despedida, seguimiento de quién invita a cada miembro, herramientas de seguridad y anti-raid, copias de seguridad y mensajes anónimos publicados a través del bot.",
            role: "Desarrollo integral individual",
            technologies: ["JavaScript", "JSON"],
            tags: ["JavaScript", "JSON", "Música y Spotify", "Niveles", "Moderación", "Anti-raid", "Backups", "Invitaciones", "Mensajes anónimos"],
            features: [
                { title: "Música", description: "Reproducción de música con vinculación a Spotify." },
                { title: "Comunidad", description: "Sistema de niveles y mensajes automáticos de bienvenida y despedida." },
                { title: "Invitaciones", description: "Seguimiento de qué miembro invitó a cada persona." },
                { title: "Seguridad", description: "Herramientas de moderación y protección anti-raid." },
                { title: "Copias de seguridad", description: "Funciones para respaldar la información del servidor." },
                { title: "Mensajes anónimos", description: "Publicación de mensajes a través del bot sin mostrar el autor a la comunidad." }
            ],
            images: ["imagenes/Bot3.png", "imagenes/Bot.png", "imagenes/Bot2.png"],
            serverInvite: "https://discord.gg/mkr7qGqW2u",
            icon: "fab fa-discord",
            visualLabel: "JavaScript · JSON"
        }
    ],

    clients: [
        {
            id: 1,
            name: "Shiny Pixels",
            description: "Grupo masivo de desarrollo en Roblox con millones de visitas en experiencias inmersivas.",
            image: "https://tr.rbxcdn.com/180DAY-11d041a2cb632e5159a5bb4046ab53c3/150/150/Image/Png/noFilter",
            banner: "https://tr.rbxcdn.com/180DAY-c2356f73a459109d4e5512cfa5814624/768/432/Image/Png/noFilter",
            link: "https://www.roblox.com/es/communities/9152522/Shiny-Pixels#!/about",
            tags: ["Comunidad Roblox"],
            audience: "10M+ miembros",
            messages: [
                "Es un excelente programador y muy profesional en su trabajo.",
                "Siempre entrega a tiempo y deja el código muy bien organizado."
            ]
        },
        {
            id: 2,
            name: "ARSEEL",
            description: "Uno de los creadores de contenido más grandes de habla hispana en YouTube y TikTok.",
            image: "https://yt3.googleusercontent.com/BFMdCSDUgpe-ZaVabakatJ9MH37ryZUyhmf2FfNL7oizFqpHA3wMlmXCPmrMgkhU36Vbqpj2sw=s160-c-k-c0x00ffffff-no-rj",
            banner: "https://yt3.googleusercontent.com/J99vdlTujtkujnuBP9fSGSG0FEePL0-CC0cBB3HjZ7Gl7ZXG1HF3MFDP4NjHvKyYiO4UZjtAmA=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj",
            link: "https://www.youtube.com/@ARSEEL",
            tags: ["Top Creador YouTube"],
            audience: "6.93 M suscriptores",
            messages: [
                "Ha resuelto la programación y los eventos con mucho acierto.",
                "Aporta soluciones creativas y responde con rapidez."
            ]
        },
        {
            id: 3,
            name: "WILCO",
            description: "Reconocido creador de contenido de videojuegos y entretenimiento en YouTube.",
            image: "https://yt3.googleusercontent.com/QuX-taeDeP360iiBiiBjEVPZL6rhzi6SL4jvwh1xg9Flm_1xFwSQykx8e_AtNsvW-facwpa5ug=s160-c-k-c0x00ffffff-no-rj",
            banner: "https://yt3.googleusercontent.com/ZgmOPFvfw0o81SOui7Q-wYjc4wPjH_JNPIZBX51TQEiZ8WdEB0zJRHmcR41ymi_m_BbKrpSQ=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj",
            link: "https://www.youtube.com/@WILCOgameplays",
            tags: ["YouTube Gaming"],
            audience: "3.38 M suscriptores",
            messages: [
                "La comunicación ha sido excelente y siempre está dispuesto a ayudar.",
                "El resultado tiene una calidad excelente."
            ]
        },
        {
            id: 4,
            name: "Raconidas",
            description: "Canal infantil y juvenil de Roblox con millones de visitas mensuales.",
            image: "https://yt3.googleusercontent.com/eKQbFYLhiHaG9nLMYtkWGF08mE9_IJ66JsSJu2Y2OCab_8dPDtlbhj37fTfXno9o4E6oxgVlhw=s160-c-k-c0x00ffffff-no-rj",
            banner: "https://yt3.googleusercontent.com/VscSNtkObpAFrq_ynViy4Y5NQiH-5MHdLWnxxEI5oDZa04UmA-kE7yxnk1-2TQ59pNJpFmph-ZY=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj",
            link: "https://www.youtube.com/@Raconidas",
            tags: ["YouTube Infantil"],
            audience: "1.51 M suscriptores",
            messages: [
                "Ha hecho un trabajo excelente con los sistemas del juego.",
                "Es muy creativo planteando soluciones; lo recomiendo totalmente."
            ]
        },
        {
            id: 5,
            name: "MarvinBlox",
            description: "Creador de contenido viral especializado en retos y juegos de Roblox.",
            image: "https://yt3.googleusercontent.com/Dw6mhHCK-bGTWR7jL0cd89FOkFHbyQ96zTvx7W5iq-tj56Iy_IClQ2d3vGF37XNVcGw0dO2sjg=s160-c-k-c0x00ffffff-no-rj",
            banner: "https://yt3.googleusercontent.com/H1zvYhMxyHLLsV0RNjn4PIonl2_8GXNcaw6Y76JrGfeyaHrt9QT6GZhQDfx7h_P5OKiAAeg9=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj",
            link: "https://www.youtube.com/@MarvinBloxx",
            tags: ["TikTok / YouTube"],
            audience: "3.03 M suscriptores",
            messages: [
                "Tiene ideas muy originales y cumple con las fechas de entrega.",
                "Es de total confianza para sacar adelante proyectos grandes."
            ]
        },
        {
            id: 6,
            name: "Fan12",
            description: "Comunidad de Roblox enfocada en minijuegos, aventuras y guías.",
            image: "https://yt3.googleusercontent.com/_xp2a8ufLucrLFNwNZrbRDQijqoj_unyq88WNRvDYVu75SfiX7aMJJgs0eszY0T2rD2RpPYUlA=s160-c-k-c0x00ffffff-no-rj",
            banner: "https://yt3.googleusercontent.com/4lJOCSX7cp_UKS3PEf2-uUs-Ac0VS0wu_4IIAD9UoZPydUx3Wn0PYqAZo_k7cH2NN2O_zUqvuw=w1707-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj",
            link: "https://www.youtube.com/@fan12_yt",
            tags: ["YouTube Roblox"],
            audience: "1.1 M suscriptores",
            messages: [
                "Cuida cada detalle del código.",
                "La comunicación durante el desarrollo ha sido excelente."
            ]
        }
    ]
};

try {
    localStorage.setItem('portfolioProjects', JSON.stringify(PORTFOLIO_DATA.projects));
    localStorage.setItem('portfolioSystems', JSON.stringify(PORTFOLIO_DATA.systems));
} catch (e) {
    console.warn("Storage sync:", e);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let ambientAnims = [];
let cardImageIntervals = [];

document.addEventListener('DOMContentLoaded', () => {
    initAmbientParticles();
    initHeroAnimations();
    initHeroTypewriter();
    initCounters();
    initPortfolioGrid();
    initClientsGrid();
    initScrollAnimations();
    initCopyButtons();
    initScrollToTop();

    document.addEventListener('visibilitychange', () => {
        const shouldPlay = !document.hidden;
        ambientAnims.forEach(a => shouldPlay ? a.play() : a.pause());
    });
});

function initAmbientParticles() {
    if (typeof anime === 'undefined' || prefersReducedMotion) return;

    ambientAnims.push(anime({
        targets: '.orb-gold',
        translateX: [-30, 40],
        translateY: [-20, 35],
        scale: [1, 1.15],
        direction: 'alternate',
        loop: true,
        duration: 8000,
        easing: 'easeInOutSine'
    }));

    ambientAnims.push(anime({
        targets: '.orb-blue',
        translateX: [40, -30],
        translateY: [30, -25],
        scale: [1.1, 0.95],
        direction: 'alternate',
        loop: true,
        duration: 10000,
        easing: 'easeInOutSine'
    }));

    ambientAnims.push(anime({
        targets: '.brand-badge',
        translateY: [-3, 3],
        direction: 'alternate',
        loop: true,
        duration: 2600,
        easing: 'easeInOutQuad'
    }));

    ambientAnims.push(anime({
        targets: '.interactive-coin-card',
        translateY: [-8, 8],
        direction: 'alternate',
        loop: true,
        duration: 3800,
        easing: 'easeInOutSine'
    }));
}

function initHeroAnimations() {
    if (typeof anime === 'undefined') return;

    anime({
        targets: '.hero-badge-wrap',
        opacity: [0, 1],
        translateY: [-20, 0],
        duration: 800,
        easing: 'easeOutCubic'
    });

    anime({
        targets: '.hero-title',
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 900,
        delay: 150,
        easing: 'easeOutExpo'
    });

    anime({
        targets: '.hero-subtitle',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 900,
        delay: 300,
        easing: 'easeOutCubic'
    });

    anime({
        targets: '.hero-cta-group .btn',
        opacity: [0, 1],
        translateY: [25, 0],
        delay: anime.stagger(80, { start: 450 }),
        duration: 700,
        easing: 'easeOutCubic'
    });

}

function initHeroTypewriter() {
    const spanishRoles = [
        "Páginas web",
        "Aplicaciones y herramientas",
        "Juegos y experiencias",
        "Sistemas a medida"
    ];
    const englishRoles = [
        "Websites",
        "Apps and tools",
        "Games and experiences",
        "Custom systems"
    ];
    const roleEl = document.getElementById('heroRoleText');
    if (!roleEl) return;

    let roles = window.siteLanguage && window.siteLanguage.get() === 'en'
        ? englishRoles
        : spanishRoles;
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    if (prefersReducedMotion) {
        roleEl.textContent = roles[0];
        window.addEventListener('site-language-change', () => {
            roles = window.siteLanguage && window.siteLanguage.get() === 'en'
                ? englishRoles
                : spanishRoles;
            roleEl.textContent = roles[0];
        });
        return;
    }

    roleEl.textContent = roles[0];

    window.addEventListener('site-language-change', () => {
        roles = window.siteLanguage && window.siteLanguage.get() === 'en'
            ? englishRoles
            : spanishRoles;
        roleIdx = 0;
        charIdx = 0;
        deleting = false;
        roleEl.textContent = '';
    });

    const typeNextCharacter = () => {
        if (document.hidden) {
            setTimeout(typeNextCharacter, 250);
            return;
        }

        const currentRole = roles[roleIdx];
        if (deleting) {
            charIdx = Math.max(0, charIdx - 1);
            roleEl.textContent = currentRole.slice(0, charIdx);
            if (charIdx === 0) {
                roleIdx = (roleIdx + 1) % roles.length;
                deleting = false;
                setTimeout(typeNextCharacter, 350);
                return;
            }
            setTimeout(typeNextCharacter, 34);
            return;
        }

        charIdx = Math.min(roles[roleIdx].length, charIdx + 1);
        roleEl.textContent = roles[roleIdx].slice(0, charIdx);
        if (charIdx === roles[roleIdx].length) {
            deleting = true;
            setTimeout(typeNextCharacter, 1800);
            return;
        }
        setTimeout(typeNextCharacter, 62);
    };

    setTimeout(typeNextCharacter, 1800);
}

function initCounters() {
    const statsRibbon = document.getElementById('statsRibbon');
    if (!statsRibbon) return;

    let animated = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                runStatsCounters();
            }
        });
    }, { threshold: 0.3 });

    observer.observe(statsRibbon);
}

function runStatsCounters() {
    if (typeof anime === 'undefined') return;

    const countObj = { followers: 0, years: 0, systems: 0, response: 0 };

    anime({
        targets: countObj,
        followers: 15,
        years: 4,
        systems: 15,
        response: 24,
        round: 1,
        duration: prefersReducedMotion ? 1 : 2200,
        easing: 'easeOutExpo',
        update: () => {
            const elFollowers = document.getElementById('countFollowers');
            const elYears = document.getElementById('countYears');
            const elSystems = document.getElementById('countSystems');
            const elQuality = document.getElementById('countQuality');

            if (elFollowers) elFollowers.textContent = countObj.followers;
            if (elYears) elYears.textContent = countObj.years;
            if (elSystems) elSystems.textContent = countObj.systems;
            if (elQuality) elQuality.textContent = countObj.response;
        }
    });

    anime({
        targets: '.stat-box',
        opacity: [0, 1],
        translateY: [20, 0],
        delay: anime.stagger(80),
        duration: 700,
        easing: 'easeOutCubic'
    });
}

function initPortfolioGrid() {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;

    renderPortfolioItems('all');

    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            if (typeof anime !== 'undefined') {
                anime({
                    targets: '#portfolioGrid .project-card',
                    opacity: [1, 0],
                    scale: [1, 0.97],
                    duration: 200,
                    easing: 'easeOutCubic',
                    complete: () => {
                        renderPortfolioItems(filter);
                        anime({
                            targets: '#portfolioGrid .project-card',
                            opacity: [0, 1],
                            translateY: [20, 0],
                            delay: anime.stagger(50),
                            duration: 500,
                            easing: 'easeOutCubic'
                        });
                    }
                });
            } else {
                renderPortfolioItems(filter);
            }
        });
    });
}

function renderPortfolioItems(filter) {
    const grid = document.getElementById('portfolioGrid');
    if (!grid) return;

    cardImageIntervals.forEach(clearInterval);
    cardImageIntervals = [];

    grid.innerHTML = '';

    let items = [];

    if (filter === 'all' || filter === 'web') {
        PORTFOLIO_DATA.web.forEach(p => {
            items.push({
                id: p.id,
                title: p.title,
                categoryType: 'Sitio web',
                categorySlug: 'web',
                brief: p.brief,
                images: p.images,
                tags: p.tags,
                role: p.role,
                targetUrl: `web.html?id=${p.id}`
            });
        });
    }

    if (filter === 'all' || filter === 'bots') {
        PORTFOLIO_DATA.bots.forEach(bot => {
            items.push({
                id: bot.id,
                title: bot.title,
                categoryType: 'Bot de Discord',
                categorySlug: 'bot',
                brief: bot.brief,
                images: bot.images,
                tags: bot.tags,
                role: bot.role,
                targetUrl: `bot.html?id=${bot.id}`,
                icon: bot.icon,
                visualLabel: bot.visualLabel
            });
        });
    }

    if (filter === 'all' || filter === 'juegos') {
        PORTFOLIO_DATA.projects.forEach(p => {
            items.push({
                id: p.id,
                title: p.title,
                categoryType: 'Juego Completo',
                categorySlug: 'juego',
                brief: p.brief,
                images: p.images,
                tags: p.tags,
                role: p.role,
                targetUrl: `project.html?id=${p.id}`
            });
        });
    }

    if (filter === 'all' || filter === 'sistemas') {
        PORTFOLIO_DATA.systems.forEach(s => {
            items.push({
                id: s.id,
                title: s.title,
                categoryType: 'Sistema y mecánica',
                categorySlug: 'sistema',
                brief: s.brief,
                images: s.images,
                tags: s.tags,
                role: "Desarrollador de Sistemas",
                targetUrl: `system.html?id=${s.id}`
            });
        });
    }

    items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.dataset.category = item.categorySlug;

        const hasImages = item.images && item.images.length > 0;
        const mediaContent = hasImages
            ? `<img src="${item.images[0]}" alt="${item.title}" loading="lazy" id="card-img-${index}">`
            : `<div class="project-media-placeholder" aria-hidden="true"><i class="${item.icon || 'fas fa-code'}"></i><span>${item.visualLabel || ''}</span></div>`;
        const linkTarget = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';

        card.innerHTML = `
            <div class="project-media-container" id="media-wrap-${index}">
                ${mediaContent}
                <span class="project-category-badge">${item.categoryType}</span>
            </div>
            <div class="project-content">
                <h3 class="project-title">${item.title}</h3>
                <p class="project-brief">${item.brief}</p>
                <div class="project-tags">
                    ${item.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="project-actions">
                    <span class="project-role-badge"><i class="fas fa-user-check"></i> ${item.role}</span>
                    <a href="${item.targetUrl}"${linkTarget} class="project-view-link">
                        Ver Detalles <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `;

        if (!prefersReducedMotion && item.images && item.images.length > 1) {
            let imgIdx = 0;
            const imgEl = card.querySelector(`#card-img-${index}`);
            const intervalId = setInterval(() => {
                if (document.hidden || !document.body.contains(card)) return;
                imgIdx = (imgIdx + 1) % item.images.length;
                if (imgEl) {
                    imgEl.style.opacity = '0.3';
                    setTimeout(() => {
                        imgEl.src = item.images[imgIdx];
                        imgEl.style.opacity = '1';
                    }, 250);
                }
            }, 6000 + (index * 400));
            cardImageIntervals.push(intervalId);
        }

        grid.appendChild(card);
    });
}

function initClientsGrid() {
    const grid = document.getElementById('clientsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    PORTFOLIO_DATA.clients.forEach(client => {
        const card = document.createElement('a');
        card.className = 'client-card';
        card.href = client.link;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        const bannerImg = client.banner
            ? `<img src="${client.banner}" alt="${client.name} banner" loading="lazy">`
            : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#131622 0%,#090b10 100%);display:flex;align-items:center;justify-content:center;color:var(--gold);font-weight:800;">${client.name}</div>`;

        const randomQuote = client.messages && client.messages.length > 0
            ? client.messages[0]
            : "Desarrollo de calidad profesional y entregado en tiempo récord.";

        card.innerHTML = `
            <div class="client-banner">${bannerImg}</div>
            <div class="client-body">
                <div class="client-avatar-row">
                    <div class="client-avatar">
                        <img src="${client.image}" alt="${client.name}" loading="lazy">
                    </div>
                    <span class="client-sub-badge"><i class="fas fa-users"></i> ${client.audience}</span>
                </div>
                <h3 class="client-name">${client.name}</h3>
                <p class="client-desc">${client.description}</p>
                <div class="client-quote-box">
                    <i class="fas fa-quote-left client-quote-icon"></i>
                    <p class="client-quote-text">"${randomQuote}"</p>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function initScrollAnimations() {
    if (typeof anime === 'undefined') return;

    const revealSections = document.querySelectorAll('.anime-reveal-group');

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetElements = entry.target.querySelectorAll('.anime-reveal-item');
                if (targetElements.length > 0) {
                    anime({
                        targets: targetElements,
                        opacity: [0, 1],
                        translateY: [30, 0],
                        delay: anime.stagger(70),
                        duration: 700,
                        easing: 'easeOutCubic'
                    });
                }
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealSections.forEach(section => observer.observe(section));
}

function initCopyButtons() {
    const discordHandle = "dumar_.21";
    const discordUrl = "https://discord.com/users/853410551660281856";

    const copyDiscordBtn = document.getElementById('copyDiscordBtn');
    const contactCardDiscord = document.getElementById('contactCardDiscord');

    const handleDiscordClick = (e) => {
        try {
            navigator.clipboard.writeText(discordHandle).then(() => {
                showToast(`¡Usuario copiado: @${discordHandle}! Abriendo Discord...`);
            }).catch(() => {
                showToast(`Discord: @${discordHandle}`);
            });
        } catch (err) {
            showToast(`Discord: @${discordHandle}`);
        }

        if (e.currentTarget.tagName !== 'A') {
            window.open(discordUrl, '_blank', 'noopener,noreferrer');
        }

        if (typeof anime !== 'undefined') {
            anime({
                targets: e.currentTarget,
                scale: [1, 0.97, 1],
                duration: 220,
                easing: 'easeOutCubic'
            });
        }
    };

    if (copyDiscordBtn) {
        copyDiscordBtn.addEventListener('click', handleDiscordClick);
    }

    if (contactCardDiscord) {
        contactCardDiscord.addEventListener('click', () => {
            try {
                navigator.clipboard.writeText(discordHandle);
                showToast(`¡Usuario copiado: @${discordHandle}!`);
            } catch (err) {}
        });
    }
}

function showToast(message) {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 350);
    }, 3200);
}

function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (!scrollBtn) return;

    window.addEventListener('scroll', () => {
        scrollBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
}