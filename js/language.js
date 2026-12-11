(function () {
    const STORAGE_KEY = 'dumar-site-language';
    const english = {
        'Inicio': 'Home',
        'Clientes': 'Clients',
        'Servicios': 'Services',
        'Portafolio': 'Portfolio',
        'Proceso': 'Process',
        'Contacto': 'Contact',
        'Disponible': 'Available',
        'Cotizar': 'Get a quote',
        'Cerrar menú': 'Close menu',
        'Abrir menú': 'Open menu',
        'Cambiar idioma a inglés': 'Switch language to English',
        'Dumar | Desarrollo web, apps y videojuegos': 'Dumar | Web, app & game development',
        'Detalle del Proyecto | Dumar Portfolio': 'Project Details | Dumar Portfolio',
        'Detalle del Sistema | Dumar Portfolio': 'System Details | Dumar Portfolio',
        'Proyecto web | Dumar Portfolio': 'Web project | Dumar Portfolio',
        'Solicitud de Comisiones & Presupuestos | Dumar Portfolio': 'Project Inquiry & Quotes | Dumar Portfolio',
        'Rastrear Ticket de Comisión | Dumar Portfolio': 'Track a Project Ticket | Dumar Portfolio',
        'Términos del Servicio (ToS) | Dumar': 'Terms of Service (ToS) | Dumar',
        'Portafolio de Dumar: desarrollo de páginas web, aplicaciones, juegos y sistemas personalizados.': 'Dumar’s portfolio: custom websites, apps, games, and systems.',
        'Desarrollo web, apps y videojuegos': 'Web, app & game development',
        'Diseño y desarrollo': 'Design and development',
        'de productos digitales': 'of digital products',
        'hechos para durar.': 'built to last.',
        'Páginas web': 'Websites',
        'Aplicaciones y herramientas': 'Apps and tools',
        'Juegos y experiencias': 'Games and experiences',
        'Sistemas a medida': 'Custom systems',
        'Construyo páginas, aplicaciones, juegos y sistemas a medida. Desde la primera idea hasta una herramienta real, estable y fácil de usar.': 'I build custom websites, apps, games, and systems—from the first idea to a reliable, easy-to-use product.',
        'Conversar sobre un proyecto': 'Discuss a project',
        'Ver proyectos': 'View projects',
        'Proyectos Seleccionados': 'Selected projects',
        'Años de Trayectoria': 'Years of experience',
        'Sistemas Creados': 'Systems built',
        'Respuesta Habitual': 'Typical response time',
        'Casos de Éxito': 'Selected clients',
        'He creado soluciones para': 'I’ve built solutions for',
        'comunidades y proyectos reales': 'real communities and projects',
        'Trabajo con creadores y equipos que necesitan productos claros, útiles y listos para crecer.': 'I work with creators and teams who need clear, useful products built to grow.',
        'Lo Que Hago': 'What I do',
        'De la idea al producto': 'From idea to',
        'terminado': 'finished product',
        'Desarrollo cada proyecto pensando en su propósito, sus usuarios y lo que necesitará a futuro.': 'I build each project around its purpose, its users, and what it will need in the future.',
        'Páginas y aplicaciones': 'Websites and applications',
        'Sitios web, herramientas internas y aplicaciones claras de usar. Diseño y desarrollo la interfaz junto con la lógica, no solo una pantalla bonita.': 'Websites, internal tools, and easy-to-use applications. I build both the interface and the functionality—not just a good-looking screen.',
        'Diseño adaptable a cualquier dispositivo': 'Responsive on every device',
        'Funcionalidades pensadas para usuarios reales': 'Features designed for real users',
        'Código organizado y mantenible': 'Organized, maintainable code',
        'Sistemas y automatización': 'Systems and automation',
        'Construyo sistemas que hacen una operación más fácil: inventarios, paneles, bases de datos, automatizaciones, permisos y procesos internos.': 'I build systems that make work easier: inventories, dashboards, databases, automations, permissions, and internal workflows.',
        'Lógica segura y persistencia de datos': 'Secure logic and persistent data',
        'Integración con APIs y servicios': 'API and service integrations',
        'Tareas repetitivas convertidas en flujos simples': 'Simpler workflows for repetitive tasks',
        'Interfaces y experiencias': 'Interfaces and experiences',
        'Diseño interfaces donde las acciones sean fáciles de encontrar y entender, con una apariencia cuidada y una estructura coherente.': 'I design interfaces that make actions easy to find and understand, with a polished look and consistent structure.',
        'Experiencia adaptada a móvil y escritorio': 'Designed for mobile and desktop',
        'Jerarquía visual y componentes consistentes': 'Clear visual hierarchy and consistent components',
        'Interacciones claras y sin distracciones': 'Clear, focused interactions',
        'Juegos y mejoras técnicas': 'Games and technical improvements',
        'Desarrollo experiencias interactivas, reviso proyectos existentes y soluciono problemas que están frenando su funcionamiento o crecimiento.': 'I build interactive experiences, review existing projects, and fix issues that hold back their performance or growth.',
        'Diagnóstico y corrección de fallos': 'Troubleshooting and fixes',
        'Mejoras de rendimiento y estabilidad': 'Performance and stability improvements',
        'Documentación y entrega organizada': 'Clear documentation and handoff',
        'Galería de Trabajos': 'Selected work',
        'Trabajo seleccionado:': 'Selected work:',
        'experiencias y sistemas': 'experiences and systems',
        'Una selección de proyectos donde resolví necesidades reales de interfaz, lógica, automatización y jugabilidad.': 'A selection of projects addressing real needs in interface design, functionality, automation, and gameplay.',
        'Todos los Trabajos': 'All work',
        'Juegos y experiencias': 'Games and experiences',
        'Sistemas y herramientas': 'Systems and tools',
        'Metodología': 'How I work',
        'Del primer mensaje a': 'From the first message to',
        'un producto listo': 'a finished product',
        'Un proceso directo, sin sorpresas innecesarias ni una etapa técnica que tengas que adivinar.': 'A straightforward process, with no unnecessary surprises or technical guesswork.',
        'Consulta & Cotización': 'Discovery & quote',
        'Me explicas qué necesitas, qué problema quieres resolver y cuánto tienes de margen. Revisamos el alcance antes de empezar.': 'Tell me what you need, the problem you want to solve, and your budget. We’ll agree on the scope before work begins.',
        'Desarrollo & Tickets': 'Development & updates',
        'Trabajo por objetivos concretos y te voy mostrando avances. Así podemos ajustar detalles sin perder tiempo ni dirección.': 'I work toward clear milestones and share progress along the way, so we can refine details without losing time or direction.',
        'Prueba y entrega': 'Testing & delivery',
        'Probamos el resultado, revisamos los detalles importantes y dejo el proyecto preparado para entregarlo y seguir creciendo.': 'We test the result, review the important details, and prepare the project for delivery and future growth.',
        'Conectemos': 'Let’s connect',
        '¿Listo para hacer realidad tu': 'Ready to bring your',
        'Proyecto?': 'project to life?',
        'Elige el medio de contacto que prefieras. Respondo habitualmente en menos de 24 horas.': 'Choose your preferred way to get in touch. I usually reply within 24 hours.',
        'Ver Perfil Oficial': 'View official profile',
        'Correo Electrónico': 'Email',
        '¿Prefieres un presupuesto formal?': 'Would you prefer a formal quote?',
        'Envía los detalles de tu proyecto a través del sistema de comisiones para obtener un ticket de seguimiento con prioridad alta.': 'Send your project details through the inquiry form to receive a tracking ticket.',
        'Ir al Formulario de Comisiones': 'Go to the inquiry form',
        'Diseño y desarrollo páginas web, aplicaciones, juegos y sistemas a medida. Cada proyecto busca resolver una necesidad real con una experiencia clara y cuidada.': 'I design and build websites, apps, games, and custom systems. Every project aims to solve a real need with a clear, polished experience.',
        'Comisiones': 'Project inquiries',
        'Rastrear Ticket': 'Track a ticket',
        'Términos (ToS)': 'Terms of Service',
        '© 2026 Dumar Jose Saldaña Alvear. Todos los derechos reservados.': '© 2026 Dumar Jose Saldaña Alvear. All rights reserved.',
        '© 2026 Dumar. Todos los derechos reservados.': '© 2026 Dumar. All rights reserved.',
        'Subir al inicio': 'Back to top',
        'Sistema para Roblox': 'Roblox system',
        'Proyecto de Roblox': 'Roblox project',
        'Experiencia de Roblox': 'Roblox experience',
        'Proyecto de aplicación web': 'Web application project',
        'Bot de Discord': 'Discord bot',
        'Bots de Discord': 'Discord bots',
        'Aplicación web': 'Web application',
        'Tecnologías:': 'Technologies:',
        'Rol:': 'Role:',
        'Gestión comercial': 'Sales management',
        'Control de inventario': 'Inventory control',
        'Trazabilidad en tiempo real': 'Real-time traceability',
        'Ver captura 1': 'View screenshot 1',
        'Ver captura 2': 'View screenshot 2',
        'Ver captura 3': 'View screenshot 3',
        'Vento — Gestión comercial e inventarios': 'Vento — Sales and inventory management',
        'Vento — Gestión comercial e inventarios - captura 1': 'Vento — Sales and inventory management - screenshot 1',
        'Aplicación web para administrar ventas e inventario, con trazabilidad en tiempo real entre caja y bodega.': 'A web application for managing sales and inventory, with real-time traceability between checkout and stockroom.',
        'Vento es una aplicación web para la gestión comercial y el control de inventarios en tiendas de tecnología. Centraliza el seguimiento de productos y ayuda a mantener conectadas las operaciones de caja y bodega mediante trazabilidad en tiempo real. Desarrollé la solución de forma individual, desde el análisis de requerimientos y el diseño modular de la arquitectura hasta la implementación y validación funcional con usuarios del sector.': 'Vento is a web application for sales and inventory management in technology stores. It centralizes product tracking and helps connect checkout and stockroom operations through real-time traceability. I developed the solution independently, from requirements analysis and modular architecture design through implementation and functional validation with users in the sector.',
        'Desarrollo integral individual': 'Sole developer, end-to-end',
        'Bot multifunción para gestionar y dinamizar una comunidad de Discord con música, niveles, moderación, invitaciones y herramientas de seguridad.': 'A multifunctional Discord bot for managing and engaging a community with music, levels, moderation, invite tracking, and security tools.',
        'Desarrollé de forma individual 𝑲𝒄𝒉𝒐𝒏𝒅𝒊𝒕𝒐𝒔 𝑩𝒐𝒕 para la comunidad KCHONDITOS. Está programado en JavaScript y utiliza JSON para su configuración y datos. Incluye música con vinculación a Spotify, niveles, mensajes de bienvenida y despedida, seguimiento de quién invita a cada miembro, herramientas de seguridad y anti-raid, copias de seguridad y mensajes anónimos publicados a través del bot.': 'I independently developed 𝑲𝒄𝒉𝒐𝒏𝒅𝒊𝒕𝒐𝒔 𝑩𝒐𝒕 for the KCHONDITOS community. It is built with JavaScript and uses JSON for configuration and data. Features include music with Spotify linking, levels, welcome and goodbye messages, invite tracking, security and anti-raid tools, backups, and anonymous messages posted through the bot.',
        'Qué hace el bot': 'What the bot does',
        'Sobre el bot': 'About the bot',
        'Funciones principales': 'Key features',
        'Tecnologías y áreas': 'Technologies and areas',
        'Servidor de la comunidad': 'Community server',
        'El bot forma parte de KCHONDITOS. Puedes unirte al servidor para conocer la comunidad donde funciona.': 'The bot is part of KCHONDITOS. Join the server to see the community where it runs.',
        'Unirme a KCHONDITOS': 'Join KCHONDITOS',
        'Visitar el servidor de Discord': 'Visit the Discord server',
        'Música': 'Music',
        'Música:': 'Music:',
        'Comunidad:': 'Community:',
        'Invitaciones:': 'Invites:',
        'Seguridad:': 'Security:',
        'Copias de seguridad:': 'Backups:',
        'Mensajes anónimos:': 'Anonymous messages:',
        'Reproducción de música con vinculación a Spotify.': 'Music playback with Spotify linking.',
        'Sistema de niveles y mensajes automáticos de bienvenida y despedida.': 'A leveling system with automatic welcome and goodbye messages.',
        'Seguimiento de qué miembro invitó a cada persona.': 'Tracking which member invited each person.',
        'Herramientas de moderación y protección anti-raid.': 'Moderation and anti-raid protection tools.',
        'Funciones para respaldar la información del servidor.': 'Tools for backing up server information.',
        'Publicación de mensajes a través del bot sin mostrar el autor a la comunidad.': 'Messages posted through the bot without showing the author to the community.',
        'Música y Spotify': 'Music and Spotify',
        'Niveles': 'Levels',
        'Moderación': 'Moderation',
        'Anti-raid': 'Anti-raid',
        'Backups': 'Backups',
        'Invitaciones': 'Invites',
        'Mensajes anónimos': 'Anonymous messages',
        'Cargando bot...': 'Loading bot...',
        '1 mes': '1 month',
        '1-2 meses': '1–2 months',
        '4 meses': '4 months',
        'Volver a Sistemas': 'Back to systems',
        'Volver a Proyectos': 'Back to projects',
        'Volver al Portafolio': 'Back to portfolio',
        'Sistema de compra y aparición de vehículos': 'Vehicle purchase and spawning system',
        'Sistema de casas y recolección de dulces': 'House and candy collection system',
        'Sistema de Subastas en Tiempo Real': 'Real-time auction system',
        'Sistema de intercambio entre jugadores': 'Player-to-player trading system',
        'Colección e índice de vehículos': 'Vehicle collection index',
        'Conjunto de interfaces de usuario (UI/UX)': 'User interface suite (UI/UX)',
        'Catálogo y guardado de atuendos': 'Outfit catalog and saving system',
        'Sistema de renacimientos y multiplicadores': 'Rebirth and multiplier system',
        'Sistema de equipos y juego cooperativo': 'Teams and co-op system',
        'Tienda e inventario de espadas con guardado seguro': 'Sword shop and secure inventory',
        'Sistema de compra y aparición de vehículos': 'Vehicle purchase and spawning system',
        'Permite comprar y personalizar vehículos con distintas monedas del juego, y hacerlos aparecer en el mapa sin colisiones.': 'Buy and customize vehicles with different in-game currencies, then spawn them without collisions.',
        'Catálogo de vehículos que se actualiza dinámicamente': 'A dynamically updated vehicle catalog',
        'Compatible con varias monedas del juego': 'Works with multiple in-game currencies',
        'Aparición de vehículos con control de colisiones': 'Vehicle spawning with collision control',
        'Genera casas en distintas ubicaciones del mapa y habilita interacciones temporizadas.': 'Spawns houses at different locations across the map and enables timed interactions.',
        'Aparición aleatoria de casas': 'Random house placement',
        'Eventos temáticos por tiempo limitado': 'Limited-time themed events',
        'Recolección con tiempo de espera entre usos': 'Collection interactions with a cooldown',
        'Subastas sincronizadas entre servidores con una cuenta regresiva de 10 segundos al recibir una nueva oferta.': 'Auctions synchronized across servers, with a 10-second countdown after each new bid.',
        'Rotación de vehículos cada 3 minutos': 'Vehicles rotate every 3 minutes',
        'Pujas en vivo entre jugadores': 'Live bidding between players',
        'Controles para evitar ofertas con saldo inválido': 'Checks to reject bids with insufficient funds',
        'Intercambio de vehículos y objetos entre dos jugadores, con confirmación doble antes de completarlo.': 'A vehicle and item trading system with confirmation from both players before a trade is completed.',
        'Intercambio de vehículos y objetos': 'Trade vehicles and items',
        'Confirmación de ambas partes antes de completar': 'Both players confirm before completion',
        'Actualización en tiempo real': 'Real-time updates',
        'Panel de colección que muestra el progreso, la rareza y los vehículos desbloqueados.': 'A collection dashboard showing progress, rarity, and unlocked vehicles.',
        'Barra de progreso de colección': 'Collection progress bar',
        'Filtro por rareza y estadísticas': 'Filters for rarity and stats',
        'Guardado persistente del progreso': 'Persistent progress saving',
        'Conjunto completo de interfaces: Tienda, Panel de Administración, Inventario y Ajustes adaptables.': 'A complete interface suite: shop, admin panel, inventory, and responsive settings.',
        'Diseño moderno y adaptable a móviles': 'Modern, mobile-friendly design',
        'Panel de administración con permisos': 'Admin panel with permission controls',
        'Animaciones y transiciones fluidas': 'Smooth animations and transitions',
        'Catálogo de prendas con probador en directo, guardado de atuendos favoritos y carga rápida.': 'A clothing catalog with a live try-on, saved outfits, and fast loading.',
        'Búsqueda por ID de catálogo de Roblox': 'Search by Roblox catalog ID',
        'Espacios para guardar atuendos favoritos': 'Slots for saving favorite outfits',
        'Corrección de errores existentes': 'Fixes for existing issues',
        'Mecánica de progreso que reinicia estadísticas a cambio de multiplicadores permanentes de ganancias.': 'A progression mechanic that resets stats in exchange for permanent earning multipliers.',
        'Aumento progresivo de las ganancias': 'Progressively increased earnings',
        'Recompensas según el nivel de renacimiento': 'Rewards based on rebirth level',
        'Protección del progreso ante desconexiones': 'Progress protection if a player disconnects',
        'Empareja jugadores para partidas cooperativas, desactiva el fuego amigo y permite compartir el botín.': 'Pairs players for co-op matches, disables friendly fire, and lets them share loot.',
        'Invitaciones directas entre jugadores': 'Direct player invitations',
        'Fuego amigo desactivado durante la partida': 'Friendly fire disabled during matches',
        'Indicador del estado del compañero en pantalla': 'On-screen teammate status',
        'Sistema para comprar, equipar y guardar armas con verificación en el servidor.': 'A system for buying, equipping, and saving weapons with server-side validation.',
        'El inventario se actualiza al completar una compra': 'Inventory updates after each purchase',
        'Acceso rápido al equipamiento': 'Quick access to equipped items',
        'Controles para evitar la duplicación de objetos': 'Checks to prevent item duplication',
        'Permite comprar y personalizar vehículos con distintas monedas del juego, y hacerlos aparecer en el mapa sin colisiones.': 'Buy and customize vehicles with different in-game currencies, then spawn them without collisions.',
        'Juego de obstáculos con puntos de control guardados en la nube y un sistema de renacimientos.': 'An obstacle course with cloud-saved checkpoints and a rebirth system.',
        'Programé el Mundo 2 y reconstruí los sistemas que necesitaban correcciones.': 'I programmed World 2 and rebuilt the systems that needed fixing.',
        'Programador principal': 'Lead programmer',
        'Programación': 'Programming',
        'Renacimientos': 'Rebirths',
        'Guardado en la nube': 'Cloud saving',
        'Programación': 'Programming',
        'Desarrollador de Sistemas': 'Systems developer',
        'Juego Completo': 'Full game',
        'Sistema y mecánica': 'System and mechanics',
        'Ver Detalles': 'View details',
        'Experiencia de personalización donde los jugadores exploran, prueban y aplican atuendos sin salir del juego.': 'A customization experience where players can browse, try on, and wear outfits without leaving the game.',
        'Diseño de interfaz': 'Interface design',
        'Catálogo personalizado': 'Custom catalog',
        'Avatares': 'Avatars',
        'Desarrollé la lógica del juego, los sistemas para cargar prendas y una interfaz adaptable a móviles y PC.': 'I developed the game logic, clothing systems, and an interface for mobile and PC.',
        'Diseño de interfaz y programación': 'Interface design and programming',
        'Juego de obstáculos con trampas dinámicas, secuencias cinemáticas y una experiencia optimizada.': 'An obstacle course with dynamic traps, cinematic sequences, and an optimized player experience.',
        'Optimización': 'Optimization',
        'Cinemáticas': 'Cinematics',
        'Corrección de errores': 'Bug fixes',
        'Reestructuré el código heredado, corregí errores críticos y completé los niveles pendientes.': 'I restructured the existing code, fixed critical bugs, and completed the remaining levels.',
        'Programador sénior': 'Senior programmer',
        'Experiencia de moda con probador de ropa en 3D y catálogo de Roblox sincronizado.': 'A fashion experience with a 3D fitting room and a synced Roblox catalog.',
        'Construcción': 'Environment building',
        'Diseño de juego': 'Game design',
        'Desarrollé la experiencia desde cero: estructura de datos, construcción del mapa, guardado y tienda integrada.': 'I built the experience from scratch, including its data structure, map, saving system, and in-game shop.',
        'Desarrollador independiente': 'Independent developer',
        'Experiencia de moda con probadores y guardado de atuendos favoritos.': 'A fashion experience with try-on features and saved favorite outfits.',
        'Interfaz de usuario': 'User interface',
        'Desarrollé la experiencia, integré una interfaz personalizada y optimicé el rendimiento en móviles.': 'I built the experience, added a custom interface, and optimized mobile performance.',
        'Programación y construcción': 'Programming and environment building',
        'Tienda dentro del juego para comprar accesorios de Roblox de forma automática.': 'An in-game shop for automatically purchasing Roblox accessories.',
        'Monetización': 'Monetization',
        'Tienda en línea': 'Online shop',
        'Implementé el flujo de compra con validación en el servidor.': 'I implemented the purchase flow with server-side validation.',
        'Desarrollador principal': 'Lead developer',
        'Es un excelente programador y muy profesional en su trabajo.': 'An excellent programmer who is highly professional.',
        'Siempre entrega a tiempo y deja el código muy bien organizado.': 'Always delivers on time and keeps the code well organized.',
        'Ha resuelto la programación y los eventos con mucho acierto.': 'He handled the programming and events exceptionally well.',
        'Aporta soluciones creativas y responde con rapidez.': 'He brings creative solutions and responds quickly.',
        'La comunicación ha sido excelente y siempre está dispuesto a ayudar.': 'Communication has been excellent, and he is always ready to help.',
        'El resultado tiene una calidad excelente.': 'The result is excellent quality.',
        'Ha hecho un trabajo excelente con los sistemas del juego.': 'He did an excellent job on the game systems.',
        'Es muy creativo planteando soluciones; lo recomiendo totalmente.': 'He comes up with creative solutions. I highly recommend him.',
        'Tiene ideas muy originales y cumple con las fechas de entrega.': 'He has original ideas and meets deadlines.',
        'Es de total confianza para sacar adelante proyectos grandes.': 'He is dependable when delivering large projects.',
        'Cuida cada detalle del código.': 'He pays attention to every detail in the code.',
        'La comunicación durante el desarrollo ha sido excelente.': 'Communication throughout development has been excellent.',
        'Comunidad Roblox': 'Roblox community',
        'Top Creador YouTube': 'Top YouTube creator',
        'YouTube Gaming': 'YouTube gaming',
        'YouTube Infantil': 'Family-friendly YouTube',
        'TikTok / YouTube': 'TikTok / YouTube',
        'YouTube Roblox': 'Roblox YouTube',
        '10M+ miembros': '10M+ members',
        'Vehículos': 'Vehicles',
        'Economía del juego': 'In-game economy',
        'Generación procedural': 'Procedural generation',
        'Colección': 'Collection',
        'Panel de administración': 'Admin panel',
        'Diseño adaptable': 'Responsive design',
        'Catálogo': 'Catalog',
        'Progresión': 'Progression',
        '6.93 M suscriptores': '6.93M subscribers',
        '3.38 M suscriptores': '3.38M subscribers',
        '1.51 M suscriptores': '1.51M subscribers',
        '3.03 M suscriptores': '3.03M subscribers',
        '1.1 M suscriptores': '1.1M subscribers',
        'Grupo masivo de desarrollo en Roblox con millones de visitas en experiencias inmersivas.': 'A large Roblox development group with millions of visits across immersive experiences.',
        'Uno de los creadores de contenido más grandes de habla hispana en YouTube y TikTok.': 'One of the biggest Spanish-language creators on YouTube and TikTok.',
        'Reconocido creador de contenido de videojuegos y entretenimiento en YouTube.': 'A well-known gaming and entertainment creator on YouTube.',
        'Canal infantil y juvenil de Roblox con millones de visitas mensuales.': 'A family-friendly Roblox channel with millions of monthly views.',
        'Creador de contenido viral especializado en retos y juegos de Roblox.': 'A viral content creator focused on Roblox challenges and games.',
        'Comunidad de Roblox enfocada en minijuegos, aventuras y guías.': 'A Roblox community focused on minigames, adventures, and guides.',
        'Sistema de compra y aparición de vehículos': 'Vehicle purchase and spawning system',
        'Tipo:': 'Type:',
        'Plataforma:': 'Platform:',
        'Lenguaje:': 'Language:',
        'Qué incluye': 'What’s included',
        'Qué implementé': 'What I implemented',
        'Mi aporte': 'My contribution',
        'Áreas del sistema': 'System areas',
        'Ver experiencia': 'View experience',
        'Ver experiencia en Roblox': 'View experience on Roblox',
        'Explora el sistema en su contexto': 'See the system in context',
        'Ver aplicación': 'View application',
        'Visitar CommerSun': 'Visit CommerSun',
        'Abrir la aplicación web': 'Open the web application',
        'Explora la aplicación web y conoce el resultado en funcionamiento.': 'Explore the web application and see it in action.',
        'Integración en tu juego': 'Integration with your game',
        'Lo adapto a las reglas y necesidades de tu juego. El sistema se entrega organizado para que sea fácil de configurar y mantener.': 'I adapt it to your game’s rules and needs. The system is delivered in an organized, easy-to-configure, and maintainable form.',
        '¿Buscas un sistema parecido?': 'Looking for a similar system?',
        'Cuéntame qué necesita tu juego y vemos cómo adaptarlo a tu proyecto.': 'Tell me what your game needs, and we can discuss how to adapt it.',
        'Cotizar un sistema': 'Request a system quote',
        'Proyecto de Roblox': 'Roblox project',
        'Mi rol:': 'My role:',
        'Duración:': 'Duration:',
        'Plataforma:': 'Platform:',
        'Sobre el proyecto': 'About the project',
        'Áreas de trabajo': 'Areas of work',
        'Ver proyecto': 'View project',
        'Jugar en Roblox': 'Play on Roblox',
        'Visita la experiencia': 'Visit the experience',
        'Comunidad del proyecto': 'Project community',
        'Visita el grupo en Roblox': 'Visit the Roblox group',
        '¿Tienes un proyecto parecido?': 'Have a similar project in mind?',
        'Cuéntame qué quieres construir y te ayudaré a definir los siguientes pasos.': 'Tell me what you want to build, and I’ll help you plan the next steps.',
        'Hablemos de tu proyecto': 'Let’s discuss your project',
        'captura principal': 'main screenshot',
        'Ver captura': 'View screenshot',
        'Capturas del proyecto': 'Project screenshots',
        'Capturas del sistema': 'System screenshots',
        'Detalle del Sistema | Dumar Portfolio': 'System Details | Dumar Portfolio',
        'Cargando sistema...': 'Loading system...',
        'Cargando proyecto...': 'Loading project...',
        'Cuéntame qué quieres': 'Tell me what you want to',
        'construir': 'build',
        'Puedes pedir una página, una aplicación, un juego o un sistema específico. Te respondo con una propuesta clara y un plan de trabajo.': 'Tell me whether you need a website, app, game, or custom system. I’ll reply with a clear proposal and a plan.',
        'Paso 1': 'Step 1',
        'Elige el': 'Choose your',
        'Tipo de Proyecto': 'project type',
        'Juegos y experiencias': 'Games and experiences',
        'Experiencias completas, mecánicas, interfaces y sistemas para Roblox o videojuegos personalizados.': 'Complete experiences, gameplay mechanics, interfaces, and systems for Roblox or custom games.',
        'Desarrollo Web & Herramientas': 'Web development & tools',
        'Landing pages profesionales, portafolios interactivos, dashboards y herramientas personalizadas.': 'Professional landing pages, interactive portfolios, dashboards, and custom tools.',
        'Aplicaciones & Software': 'Apps & software',
        'Aplicaciones ligeras de escritorio o herramientas automatizadas adaptadas a tus necesidades.': 'Lightweight desktop apps and automated tools tailored to your needs.',
        'Cambiar Categoría': 'Change category',
        'Formulario de Solicitud': 'Project inquiry form',
        'Solicitud de proyecto': 'Project inquiry',
        'Completa los datos para que pueda entender tu idea y preparar una propuesta.': 'Fill in the details so I can understand your idea and prepare a proposal.',
        'Tu Nombre o Alias': 'Your name or alias',
        'Usuario de Roblox': 'Roblox username',
        'Tipo de Trabajo Requerido': 'Type of work needed',
        '– Selecciona el tipo de trabajo –': '– Select the type of work –',
        'Elige la opción que mejor describa lo que necesitas.': 'Choose the option that best describes what you need.',
        'Método de Pago Preferido': 'Preferred payment method',
        'USD / PayPal': 'USD / PayPal',
        '% Ganancias': '% Earnings',
        'A convenir': 'To be discussed',
        'Descripción Detallada del Proyecto': 'Project details',
        'Explica qué necesitas exactamente: mecánicas, número de scripts, sistemas, referencias o problemas a solucionar. Cuanto más detalle, más rápido podré responder.': 'Describe what you need: mechanics, scripts, systems, references, or issues to fix. The more detail you provide, the sooner I can respond.',
        'Presupuesto Estimado': 'Estimated budget',
        'Contacto preferido': 'Preferred contact',
        'Correo o usuario de Discord': 'Email or Discord username',
        'Nivel de Urgencia': 'Urgency',
        'Sin prisa': 'No rush',
        'Normal': 'Normal',
        'Urgente': 'Urgent',
        'Términos del Servicio (ToS) Obligatorios': 'Required Terms of Service (ToS)',
        'Leer ToS Completo': 'Read the full ToS',
        'Edad:': 'Age:',
        'Debes tener al menos 13 años y ser responsable del método de pago utilizado.': 'You must be at least 13 years old and responsible for the payment method used.',
        'Sin Reembolsos:': 'No refunds:',
        'No se aceptan reembolsos ni contracargos (chargebacks) tras iniciar o abonar el encargo.': 'Refunds and chargebacks are not accepted after work begins or payment is made.',
        'Sin contenido NSFW:': 'No NSFW content:',
        'No se programan ni aceptan servicios +18.': 'I do not create or accept 18+ services.',
        'Derechos de Uso:': 'Usage rights:',
        'Puedes modificar el producto libremente para tu juego, pero': 'You may modify the product for your game, but',
        'queda prohibida su venta o distribución a terceros': 'reselling or distributing it to third parties is prohibited',
        'Pagos en Robux:': 'Robux payments:',
        'Se calculan bajo tasa oficial DevEx (10,000 Robux ≈ $38 USD).': 'They are calculated at the official DevEx rate (10,000 Robux ≈ $38 USD).',
        'He leído, comprendo y acepto los': 'I have read, understood, and agree to the',
        'Términos del Servicio': 'Terms of Service',
        'Enviar Solicitud de Comisión': 'Submit project inquiry',
        '¡Solicitud Enviada con Éxito!': 'Inquiry sent successfully!',
        'Guarda tu número de ticket para rastrear el progreso de tu encargo:': 'Save your ticket number to track your project:',
        'Puedes consultar el estado en cualquier momento en': 'You can check its status anytime using',
        'Te responderé lo más pronto posible.': 'I’ll get back to you as soon as possible.',
        '. Te responderé lo más pronto posible.': '. I’ll get back to you as soon as possible.',
        'Copiar Número': 'Copy ticket number',
        'Dudas Frecuentes': 'Frequently asked questions',
        'Preguntas': 'Frequently asked',
        'Frecuentes': 'questions',
        'Términos del Servicio (ToS)': 'Terms of Service (ToS)',
        'Todos los campos requeridos y selecciona un método de pago.': 'Complete all required fields and choose a payment method.',
        'Por favor, completa todos los campos requeridos y selecciona un método de pago.': 'Please complete all required fields and choose a payment method.',
        'Debes leer y aceptar los Términos del Servicio (ToS) para poder solicitar una comisión.': 'You must read and accept the Terms of Service (ToS) before submitting an inquiry.',
        'Enviando solicitud...': 'Sending your inquiry...',
        'Hubo un error al enviar. Por favor contáctame directamente por Discord: @dumar_.21': 'There was an error sending your inquiry. Please contact me on Discord: @dumar_.21',
        '¡Copiado!': 'Copied!',
        'Abierto para nuevas comisiones': 'Open for new projects',
        'Ocupado — Lista de espera disponible': 'Busy — waitlist available',
        'Cerrado temporalmente': 'Temporarily closed',
        'Disponible para comisiones': 'Available for projects',
        ' espacio(s) disponibles actualmente': ' slot(s) currently available',
        'Nueva Web / Landing Page': 'New website / landing page',
        'Aplicación Web': 'Web application',
        'Corrección de Bugs en Web': 'Website bug fixes',
        'Diseño de Interfaz UI/UX': 'UI/UX design',
        'Otro encargo': 'Other',
        'Aplicación Móvil': 'Mobile app',
        'Aplicación de Escritorio': 'Desktop app',
        'Juego Completo desde Cero': 'Complete game from scratch',
        'Sistema o Mecánica para Juego Existente': 'System or mechanic for an existing game',
        'Corrección de Bugs / Optimización': 'Bug fixes / optimization',
        'Diseño de Interfaz UI in-game': 'In-game UI design',
        'Porcentaje / Revenue Share': 'Revenue share',
        '¿Cuánto tardas en comenzar mi proyecto?': 'How soon can you start my project?',
        'Una vez acordados los detalles, habitualmente inicio en un plazo de 24 a 48 horas según mi carga de trabajo actual indicada en la cabecera.': 'Once we agree on the details, I usually start within 24–48 hours, depending on my current workload shown above.',
        "¿Puedo solicitar un trabajo si apareces como 'Ocupado'?": "Can I submit an inquiry if your status says 'Busy'?",
        '¡Sí! Puedes enviar tu solicitud y quedarás anotado en la lista de espera con prioridad según el orden de tickets.': 'Yes. You can submit an inquiry and join the waitlist; requests are handled in ticket order.',
        '¿Qué métodos de pago aceptas?': 'What payment methods do you accept?',
        'Acepto pagos en USD (PayPal / Transferencia), Robux (mediante Gamepass o fondos de grupo) y en proyectos seleccionados acuerdos de porcentaje de ganancias (Revenue Share).': 'I accept USD (PayPal or bank transfer), Robux (through a game pass or group funds), and revenue-share agreements for selected projects.',
        '¿Puedo solicitar un trabajo si apareces como': 'Can I submit an inquiry if your status says',
        'Ocupado': 'Busy',
        '¡Sí! Puedes enviar tu solicitud y quedarás anotado en la lista de espera con prioridad según el orden de tickets.': 'Yes. You can submit an inquiry and join the waitlist; requests are handled in ticket order.',
        '¿Haces corrección de errores en código hecho por otros desarrolladores?': 'Can you fix code written by other developers?',
        'Sí. Podemos revisar el proyecto, identificar qué está fallando y organizar una solución concreta.': 'Yes. We can review the project, identify the issue, and plan a practical solution.',
        '¿Cómo sé que recibiste mi encargo?': 'How will I know you received my inquiry?',
        'Al enviar el formulario recibirás un código de ticket único (ej. DM-XXXXXX) con el cual podrás revisar su estado en tiempo real.': 'After submitting the form, you’ll receive a unique ticket code (e.g. DM-XXXXXX) to check its status.',
        'Cuéntame qué quieres construir': 'Tell me what you want to build',
        'Elige el Tipo de Proyecto': 'Choose a project type',
        'Categoría': 'Category',
        'Fecha de vigencia: 08 de Agosto de 2026 • Última actualización': 'Effective date: August 8, 2026 • Last updated',
        'Términos y Condiciones Oficiales': 'Official Terms and Conditions',
        'AVISO OBLIGATORIO': 'IMPORTANT NOTICE',
        'Por favor, lee estos términos y condiciones cuidadosamente antes de solicitar o pagar cualquier servicio. Al encargar una comisión o realizar un pago, declaras y aceptas que:': 'Please read these terms and conditions carefully before requesting or paying for any service. By commissioning work or making a payment, you confirm and agree that:',
        'Tienes al menos': 'You are at least',
        '13 años de edad': '13 years old',
        'Eres legalmente responsable de realizar compras online con una cuenta verificada o cuentas con autorización de tus tutores.': 'You are legally responsible for online purchases made with a verified account or with your guardian’s authorization.',
        'Cumplirás y quedarás sujeto a los presentes': 'You agree to comply with and be bound by these',
        'No se permiten reembolsos unilaterales ni contracargos (chargebacks)': 'Unilateral refunds and chargebacks are not permitted',
        'bajo ninguna circunstancia (ver Sección 3).': 'under any circumstances (see Section 3).',
        'Sección 1 | Prestación del Servicio': 'Section 1 | Services',
        'Cancelaciones previas o en curso:': 'Cancellations before or during work:',
        'Me reservo el derecho de cancelar un servicio antes de iniciar el trabajo. Si el trabajo ya ha comenzado y el cliente decide cancelar,': 'I reserve the right to cancel a service before work begins. If work has already started and the client chooses to cancel,',
        'se deberá abonar el porcentaje correspondiente al progreso realizado': 'payment is due for the portion of work completed',
        'hasta la fecha.': 'to date.',
        'Contenido Prohibido (+18 / NSFW):': 'Prohibited content (+18 / NSFW):',
        'No realizo productos, sistemas o servicios de temática +18, NSFW o inapropiada': 'I do not create products, systems, or services involving 18+ or otherwise inappropriate content',
        'Cualquier solicitud de este tipo será rechazada de manera inmediata.': 'Any such request will be declined.',
        '. Cualquier solicitud de este tipo será rechazada de manera inmediata.': '. Any such request will be declined.',
        'Modificaciones posteriores a la entrega:': 'Changes after delivery:',
        'Una vez que un producto ha sido entregado y aprobado, cualquier cambio adicional, nueva mecánica o ampliación fuera del alcance inicial requerirá una': 'After a product has been delivered and approved, additional changes, new mechanics, or work beyond the original scope will require a',
        'tarifa adicional proporcional': 'proportional additional fee',
        'Protección de Propiedad Intelectual & DMCA:': 'Intellectual property & DMCA:',
        'En caso de problemas de robo, filtración o uso no autorizado de mis sistemas y código sin haber liquidado el pago,': 'If my systems or code are stolen, leaked, or used without authorization before payment is completed,',
        'presentaré personalmente una solicitud DMCA ante Roblox Corporation': 'I will submit a DMCA takedown request to Roblox Corporation',
        'para dar de baja el contenido infractor.': 'to have the infringing content removed.',
        'Clientes Recurrentes:': 'Returning clients:',
        'Para clientes habituales o con historial de confianza, no será obligatorio abonar el 100% al inicio; se podrán acordar pagos por hitos o pagos continuos según la duración y envergadura del proyecto.': 'For returning clients or those with an established history of trust, full payment upfront may not be required. Milestone or ongoing payments can be agreed based on the project’s duration and scope.',
        'Sección 2 | Derechos de Uso y Licencia': 'Section 2 | Usage Rights and License',
        'Prohibición de Reventa y Distribución:': 'No resale or redistribution:',
        'No puedes distribuir, revender o publicar el producto como propio': 'You may not distribute, resell, or present the product as your own',
        'a terceros. Si pagaste por el producto para tu juego, eres completamente libre de editarlo, adaptarlo y modificarlo para tu experiencia sin necesidad de aprobación previa, pero bajo ninguna circunstancia venderlo o redistribuirlo comercialmente a otros desarrolladores.': 'to third parties. If you paid for the product for your game, you may edit and adapt it for your experience without prior approval, but you may not sell it or commercially redistribute it to other developers.',
        'Transferencia de Propiedad:': 'Transfer of ownership:',
        'En caso de que desees vender tu juego o transferir la propiedad del servicio adquirido a otro propietario, deberás contactar directamente a': 'If you want to sell your game or transfer ownership of the purchased service, you must contact',
        'para su debida autorización y registro.': 'for approval and record-keeping.',
        'Sección 3 | Pagos y Reembolsos': 'Section 3 | Payments and Refunds',
        'Política de Reembolsos Estricta:': 'Refund policy:',
        'No se aceptan reembolsos': 'Refunds are not accepted',
        'Una vez completado el pago total o realizado el anticipo acordado, no se admitirán devoluciones ni cancelaciones injustificadas.': 'Once full payment or the agreed deposit has been made, refunds and unjustified cancellations are not available.',
        '. Una vez completado el pago total o realizado el anticipo acordado, no se admitirán devoluciones ni cancelaciones injustificadas.': '. Once full payment or the agreed deposit has been made, refunds and unjustified cancellations are not available.',
        'Tasa de Conversión Robux (DevEx):': 'Robux conversion rate (DevEx):',
        'En caso de que el servicio se acuerde y pague en Robux, la comisión se calculará bajo la tasa oficial de conversión de': 'If the service is agreed and paid for in Robux, the price will be calculated using the official conversion rate of',
        '(estimada al momento de redacción en 10,000 Robux = ~$38 USD).': '(estimated at the time of writing as 10,000 Robux = ~$38 USD).',
        '⚠️ Aceptación de los Términos': '⚠️ Acceptance of the Terms',
        'Si no estás de acuerdo con estos Términos y Condiciones,': 'If you do not agree to these Terms and Conditions,',
        'entonces no estás autorizado a solicitar una comisión ni contratar mis servicios': 'you are not authorized to submit an inquiry or hire my services',
        'Entendido, Ir a Comisiones': 'Understood, go to project inquiries',
        'Ver Documento Original': 'View original document',
        'Volver a Comisiones': 'Back to project inquiries',
        'Estado en Vivo': 'Live status',
        'Rastrea tu': 'Track your',
        'Ticket de Comisión': 'project ticket',
        'Ingresa el código que recibiste al enviar tu solicitud (ej. DM-XXXXXX).': 'Enter the code you received after submitting your inquiry (e.g. DM-XXXXXX).',
        'Consultar': 'Search',
        'Buscando información del ticket...': 'Looking up your ticket...',
        'No se encontró ningún ticket con ese código. Verifica el número e intenta nuevamente.': 'No ticket was found with that code. Check the number and try again.',
        'Comisión': 'Project inquiry',
        'Pendiente': 'Pending',
        'Mensaje de Dumar:': 'Message from Dumar:',
        'Pendiente de Revisión': 'Awaiting review',
        'En Evaluación': 'Under review',
        'Aceptado / En Espera': 'Accepted / Queued',
        'En Desarrollo': 'In progress',
        'Entregado y Completado': 'Delivered and completed',
        'No Aceptado': 'Not accepted',
        'Solicitud Recibida': 'Request received',
        'Tu encargo ha quedado registrado en el sistema.': 'Your request has been recorded.',
        'Evaluación de Alcance': 'Scope review',
        'Analizando la complejidad, scripts y plazos.': 'Reviewing complexity, scripts, and timeline.',
        'Aceptado / En Cola': 'Accepted / queued',
        'Presupuesto acordado y turno asignado.': 'Quote agreed and a place in the schedule assigned.',
        'Desarrollo Activo': 'In progress',
        'Trabajando en el código, sistemas o interfaz.': 'Working on the code, systems, or interface.',
        'Entrega y Pruebas': 'Delivery and testing',
        'Proyecto entregado, testeado y verificado.': 'Project delivered, tested, and verified.',
        'Esta solicitud no pudo ser aceptada en este momento. Puedes enviar un nuevo formulario con otros requisitos.': 'This request could not be accepted at this time. You can submit a new inquiry with different requirements.',
        'Tipo de Trabajo': 'Type of work',
        'Presupuesto': 'Budget',
        'Pago': 'Payment',
        'Urgencia': 'Urgency',
        'Enviado el': 'Submitted on',
        'Usuario Roblox': 'Roblox username',
        'Juego Completo (Roblox)': 'Complete game (Roblox)',
        'Sistema / Script': 'System / script',
        'Diseño UI/UX': 'UI/UX design',
        'Corrección de Bugs (Roblox)': 'Bug fixes (Roblox)',
        'Nueva Web': 'New website',
        'App Web': 'Web app',
        'Bugs Web': 'Website bug fixes',
        'App Móvil': 'Mobile app',
        'App Escritorio': 'Desktop app',
        'Colaboración / %': 'Collaboration / revenue share',
        'Otro': 'Other',
        'Redirigiendo al portafolio principal...': 'Redirecting to the main portfolio...',
        'Haz clic aquí si no eres redirigido automáticamente': 'Click here if you are not redirected automatically',
        '¡Usuario copiado: @dumar_.21! Abriendo Discord...': 'Username copied: @dumar_.21! Opening Discord...',
        'Discord: @dumar_.21': 'Discord: @dumar_.21',
        '¡Usuario copiado: @dumar_.21!': 'Username copied: @dumar_.21!'
    };

    const textStates = new WeakMap();
    const attributeStates = new WeakMap();
    let currentLanguage = 'es';

    function normalize(value) {
        return value.replace(/\s+/g, ' ').trim();
    }

    function translateValue(value) {
        if (currentLanguage !== 'en') return value;
        const key = normalize(value);
        if (english[key]) return english[key];
        const quotedText = key.match(/^"(.+)"$/);
        if (quotedText && english[quotedText[1]]) return `"${english[quotedText[1]]}"`;
        const availableSlots = key.match(/^(\d+) espacio\(s\) disponibles actualmente$/);
        if (availableSlots) return `${availableSlots[1]} slot(s) currently available`;
        const ticketClient = key.match(/^Comisión de (.+)$/);
        if (ticketClient) return `Project for ${ticketClient[1]}`;
        return value
            .replace(/ - captura (\d+)/i, ' - screenshot $1')
            .replace(/ - captura principal/i, ' - main screenshot');
    }

    function translateTextNode(node) {
        if (node.parentElement && node.parentElement.closest('script, style, noscript, template')) return;
        const current = node.nodeValue;
        const previous = textStates.get(node);
        const source = previous && current === previous.output ? previous.source : current;
        if (!source.trim()) return;

        const leading = source.match(/^\s*/)[0];
        const trailing = source.match(/\s*$/)[0];
        const core = source.trim();
        const translated = translateValue(core);
        const output = `${leading}${translated}${trailing}`;

        textStates.set(node, { source, output });
        if (current !== output) node.nodeValue = output;
    }

    function translateAttribute(element, attribute) {
        const current = element.getAttribute(attribute);
        if (current === null) return;

        let states = attributeStates.get(element);
        if (!states) {
            states = new Map();
            attributeStates.set(element, states);
        }

        const previous = states.get(attribute);
        const source = previous && current === previous.output ? previous.source : current;
        const output = translateValue(source);
        states.set(attribute, { source, output });
        if (current !== output) element.setAttribute(attribute, output);
    }

    function translateTree(root) {
        if (root.nodeType === Node.TEXT_NODE) {
            translateTextNode(root);
            return;
        }

        if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let textNode;
        while ((textNode = walker.nextNode())) translateTextNode(textNode);

        if (root.nodeType === Node.ELEMENT_NODE && root.matches('[placeholder], [title], [aria-label], [alt], [content]')) {
            ['placeholder', 'title', 'aria-label', 'alt', 'content'].forEach(attribute => translateAttribute(root, attribute));
        }
        root.querySelectorAll?.('[placeholder], [title], [aria-label], [alt], [content]').forEach(element => {
            ['placeholder', 'title', 'aria-label', 'alt', 'content'].forEach(attribute => translateAttribute(element, attribute));
        });
    }

    function updateToggle(button) {
        button.querySelector('span').textContent = currentLanguage === 'es' ? 'EN' : 'ES';
        const label = currentLanguage === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish';
        button.setAttribute('aria-label', label);
        button.title = label;
    }

    function setLanguage(language) {
        currentLanguage = language === 'en' ? 'en' : 'es';
        document.documentElement.lang = currentLanguage;
        translateTree(document.documentElement);
        const button = document.getElementById('languageToggle');
        if (button) updateToggle(button);
        window.dispatchEvent(new CustomEvent('site-language-change', { detail: { language: currentLanguage } }));
    }

    function getSavedLanguage() {
        try {
            return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'es';
        } catch (error) {
            console.warn('Could not read the saved language preference.', error);
            return 'es';
        }
    }

    function saveLanguage(language) {
        try {
            localStorage.setItem(STORAGE_KEY, language);
        } catch (error) {
            console.warn('Could not save the language preference.', error);
        }
    }

    function createLanguageToggle() {
        const navActions = document.querySelector('.nav-actions');
        if (!navActions || document.getElementById('languageToggle')) return null;

        const button = document.createElement('button');
        button.type = 'button';
        button.id = 'languageToggle';
        button.className = 'language-toggle';
        button.innerHTML = '<span>EN</span>';
        const navToggle = navActions.querySelector('.nav-toggle');
        navActions.insertBefore(button, navToggle);
        button.addEventListener('click', () => {
            const nextLanguage = currentLanguage === 'es' ? 'en' : 'es';
            saveLanguage(nextLanguage);
            setLanguage(nextLanguage);
        });
        return button;
    }

    const languageToggle = createLanguageToggle();
    window.siteLanguage = {
        get: () => currentLanguage,
        translate: translateValue,
        set: setLanguage
    };
    setLanguage(getSavedLanguage());
    if (languageToggle) updateToggle(languageToggle);

    const observer = new MutationObserver(records => {
        records.forEach(record => {
            if (record.type === 'characterData') {
                translateTextNode(record.target);
                return;
            }
            record.addedNodes.forEach(translateTree);
            if (record.type === 'attributes') translateAttribute(record.target, record.attributeName);
        });
    });

    observer.observe(document.documentElement, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['placeholder', 'title', 'aria-label', 'alt', 'content']
    });
})();
