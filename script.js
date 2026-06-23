// --- Modo oscuro ---
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Cargar preferencia guardada
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('theme', body.classList.contains('dark') ? 'dark' : 'light');
});

// --- Navbar scroll effect ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Menú hamburguesa ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// --- Acordeón ---
const accordionItems = document.querySelectorAll('.accordion-item');
accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
        // Cerrar los demás
        accordionItems.forEach(other => {
            if (other !== item && other.classList.contains('open')) {
                other.classList.remove('open');
            }
        });
        // Alternar actual
        item.classList.toggle('open');
    });
});
// Abrir el primer ítem por defecto
if (accordionItems.length > 0) {
    accordionItems[0].classList.add('open');
}

// --- Chips de tecnología interactivos ---
const techChips = document.querySelectorAll('.tech-chip');
const techDetail = document.getElementById('techDetail');

const techInfo = {
    html: '<strong>HTML5 & CSS3</strong> — Los pilares del frontend. HTML5 ofrece estructura semántica moderna, mientras que CSS3 permite diseños responsivos con Flexbox, Grid, animaciones y variables. Imprescindibles para cualquier desarrollador web.',
    js: '<strong>JavaScript (ES6+)</strong> — El lenguaje de la web. Con funciones flecha, promesas, async/await, destructuring y módulos, JavaScript moderno permite crear experiencias interactivas y dinámicas en el navegador.',
    react: '<strong>React.js</strong> — Biblioteca de Facebook para construir interfaces de usuario. Basada en componentes reutilizables, utiliza un DOM virtual para renderizar de forma eficiente. Muy demandada en el mercado laboral.',
    node: '<strong>Node.js</strong> — Entorno de ejecución de JavaScript del lado del servidor. Con Express.js permite crear APIs REST robustas, manejar websockets y construir aplicaciones escalables con un solo lenguaje.',
    python: '<strong>Python</strong> — Lenguaje versátil, legible y potente. Usado en desarrollo web (Django, Flask), análisis de datos, inteligencia artificial y automatización. Ideal para aprender lógica de programación.',
    sql: '<strong>SQL & Bases de Datos</strong> — Lenguaje estándar para gestionar bases de datos relacionales como MySQL y PostgreSQL. Aprenderás a diseñar esquemas, escribir consultas complejas y optimizar el rendimiento.',
    git: '<strong>Git & GitHub</strong> — Control de versiones distribuido. Git rastrea cambios en el código, permite colaborar sin conflictos y GitHub es la plataforma líder para alojar repositorios y portafolios.',
    docker: '<strong>Docker</strong> — Plataforma de contenedores que empaqueta aplicaciones con todas sus dependencias. Facilita el despliegue consistente en cualquier entorno, desde desarrollo hasta producción.'
};

// Mostrar detalle por defecto (HTML5)
techDetail.innerHTML = `<p>${techInfo['html']}</p>`;

techChips.forEach(chip => {
    chip.addEventListener('click', () => {
        // Remover clase activa de todos
        techChips.forEach(c => c.classList.remove('active-chip'));
        // Agregar clase activa al clickeado
        chip.classList.add('active-chip');
        // Mostrar información
        const tech = chip.getAttribute('data-tech');
        if (techInfo[tech]) {
            techDetail.innerHTML = `<p>${techInfo[tech]}</p>`;
            // Pequeña animación
            techDetail.style.transform = 'scale(1.02)';
            setTimeout(() => {
                techDetail.style.transform = 'scale(1)';
            }, 150);
        }
    });
});

// --- Revelar secciones al hacer scroll (animación sutil) ---
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar tarjetas y secciones
document.querySelectorAll('.card, .accordion-item, .tech-detail').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Mostrar inmediatamente elementos visibles al cargar
window.addEventListener('load', () => {
    document.querySelectorAll('.card, .accordion-item, .tech-detail').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
});

console.log('🚀 Página ADSO cargada correctamente.');
console.log('💡 Explora el programa de Análisis y Desarrollo de Software.');