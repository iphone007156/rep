// ===== ЭЛЕМЕНТЫ DOM =====
const body = document.body;
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');
const themeToggle = document.querySelector('.theme-toggle');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navList = document.querySelector('.nav-list');
const navLinks = document.querySelectorAll('.nav-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const skillProgressBars = document.querySelectorAll('.skill-progress');
const sections = document.querySelectorAll('section');
const contactForm = document.querySelector('.contact-form');

let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let followerX = cursorX;
let followerY = cursorY;

window.addEventListener('mousemove', (event) => {
    cursorX = event.clientX;
    cursorY = event.clientY;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    cursorFollower.style.left = `${cursorX}px`;
    cursorFollower.style.top = `${cursorY}px`;
});

function animateCursor() {
    followerX += (cursorX - followerX) * 0.15;
    followerY += (cursorY - followerY) * 0.15;
    cursorFollower.style.left = `${followerX}px`;
    cursorFollower.style.top = `${followerY}px`;
    requestAnimationFrame(animateCursor);
}

animateCursor();

// ===== ПЕРЕКЛЮЧЕНИЕ ТЕМЫ =====
let currentTheme = localStorage.getItem('theme') || 'light'; // Изменено на 'light' по умолчанию

function setTheme(theme) {
    body.className = `${theme}-theme`;
    localStorage.setItem('theme', theme);
    currentTheme = theme;

    // Обновить иконку переключателя темы
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
}

setTheme(currentTheme);

themeToggle.addEventListener('click', () => {
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
});

// ===== ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА =====
const langToggle = document.querySelector('.lang-toggle');
const i18nElements = document.querySelectorAll('[data-i18n]');
let currentLang = localStorage.getItem('language') || 'en';

const translations = {
    en: {
        htmlLang: 'en',
        'nav.home': 'Home',
        'nav.projects': 'Projects',
        'nav.skills': 'Skills',
        'nav.about': 'About',
        'nav.contact': 'Contact',
        'hero.prefix': 'Crafting',
        'hero.accent': 'Digital',
        'hero.suffix': 'Experiences',
        'hero.subtitle': 'Frontend Developer & UI/UX Designer specializing in high-performance, accessible web applications',
        'hero.cta.work': 'View My Work',
        'hero.cta.contact': 'Get In Touch',
        'hero.scroll': 'Scroll Down',
        'projects.title': 'Featured Projects',
        'projects.subtitle': 'A showcase of my recent work and creative solutions',
        'filter.all': 'All',
        'filter.web': 'Web Apps',
        'filter.mobile': 'Mobile',
        'filter.design': 'Design',
        'project1.title': 'E-commerce Platform',
        'project1.description': 'Full-stack e-commerce solution with React, Node.js, and Stripe integration',
        'project2.title': 'Fitness Tracking App',
        'project2.description': 'Cross-platform mobile app for tracking workouts and nutrition',
        'project3.title': 'Brand Identity Design',
        'project3.description': 'Complete brand identity for a tech startup including logo, colors, and guidelines',
        'project4.title': 'Dashboard Analytics',
        'project4.description': 'Real-time data visualization dashboard with interactive charts and reports',
        'skills.title': 'Technical Skills',
        'skills.subtitle': 'Technologies and tools I work with',
        'skills.category.frontend': 'Frontend',
        'skills.category.backend': 'Backend',
        'skills.category.design': 'Design',
        'skills.skill.react': 'React/Vue.js',
        'skills.skill.js': 'JavaScript/TypeScript',
        'skills.skill.css': 'CSS/SCSS',
        'skills.skill.nodejs': 'Node.js/Express',
        'skills.skill.python': 'Python/Django',
        'skills.skill.db': 'Databases',
        'skills.skill.figma': 'Figma/Adobe XD',
        'skills.skill.uiux': 'UI/UX Design',
        'skills.skill.prototype': 'Prototyping',
        'about.title': 'About Me',
        'about.paragraph1': "I'm a passionate frontend developer and UI/UX designer with over 5 years of experience creating digital experiences that matter. I specialize in building high-performance, accessible web applications using modern technologies and best practices.",
        'about.paragraph2': 'My approach combines technical expertise with creative design thinking to deliver solutions that not only look great but also provide exceptional user experiences. I believe in writing clean, maintainable code and staying up-to-date with the latest trends and technologies in web development.',
        'about.stats.projects': 'Projects Completed',
        'about.stats.years': 'Years Experience',
        'about.stats.satisfaction': 'Client Satisfaction',
        'contact.title': 'Get In Touch',
        'contact.subtitle': "Let's discuss your next project",
        'contact.email': 'Email',
        'contact.phone': 'Phone',
        'contact.location': 'Location',
        'contact.locationValue': 'San Francisco, CA',
        'contact.form.name': 'Name',
        'contact.form.email': 'Email',
        'contact.form.message': 'Message',
        'contact.form.submit': 'Send Message',
        'footer.copy': '© 2024 Proekt X. All rights reserved.'
    },
    ru: {
        htmlLang: 'ru',
        'nav.home': 'Главная',
        'nav.projects': 'Проекты',
        'nav.skills': 'Навыки',
        'nav.about': 'Обо мне',
        'nav.contact': 'Контакт',
        'hero.prefix': 'Создаю',
        'hero.accent': 'Цифровые',
        'hero.suffix': 'Опыт',
        'hero.subtitle': 'Frontend-разработчик и UI/UX дизайнер, специализирующийся на высокопроизводительных и доступных веб-приложениях',
        'hero.cta.work': 'Мои работы',
        'hero.cta.contact': 'Связаться',
        'hero.scroll': 'Прокрутите вниз',
        'projects.title': 'Лучшие проекты',
        'projects.subtitle': 'Примеры моих последних работ и креативных решений',
        'filter.all': 'Все',
        'filter.web': 'Веб-приложения',
        'filter.mobile': 'Мобильные',
        'filter.design': 'Дизайн',
        'project1.title': 'Платформа e-commerce',
        'project1.description': 'Полноценное e-commerce решение на React, Node.js и Stripe',
        'project2.title': 'Приложение для фитнеса',
        'project2.description': 'Кроссплатформенное мобильное приложение для отслеживания тренировок и питания',
        'project3.title': 'Дизайн бренда',
        'project3.description': 'Полный фирменный стиль для технологичного стартапа: логотип, палитра и гайдлайн',
        'project4.title': 'Аналитическая панель',
        'project4.description': 'Панель визуализации данных в реальном времени с интерактивными отчетами',
        'skills.title': 'Технические навыки',
        'skills.subtitle': 'Технологии и инструменты, с которыми я работаю',
        'skills.category.frontend': 'Фронтенд',
        'skills.category.backend': 'Бэкенд',
        'skills.category.design': 'Дизайн',
        'skills.skill.react': 'React/Vue.js',
        'skills.skill.js': 'JavaScript/TypeScript',
        'skills.skill.css': 'CSS/SCSS',
        'skills.skill.nodejs': 'Node.js/Express',
        'skills.skill.python': 'Python/Django',
        'skills.skill.db': 'Базы данных',
        'skills.skill.figma': 'Figma/Adobe XD',
        'skills.skill.uiux': 'UI/UX дизайн',
        'skills.skill.prototype': 'Прототипирование',
        'about.title': 'Обо мне',
        'about.paragraph1': 'Я увлеченный frontend-разработчик и UI/UX дизайнер с более чем 5-летним опытом создания цифровых продуктов. Я специализируюсь на высокопроизводительных, доступных веб-приложениях с использованием современных технологий и лучших практик.',
        'about.paragraph2': 'Мой подход сочетает техническую экспертизу и креативное мышление для создания решений, которые не только красиво выглядят, но и обеспечивают исключительный пользовательский опыт. Я пишу чистый, поддерживаемый код и слежу за последними трендами в веб-разработке.',
        'about.stats.projects': 'Завершено проектов',
        'about.stats.years': 'Лет опыта',
        'about.stats.satisfaction': 'Удовлетворенность клиентов',
        'contact.title': 'Связаться',
        'contact.subtitle': 'Обсудим ваш следующий проект',
        'contact.email': 'Почта',
        'contact.phone': 'Телефон',
        'contact.location': 'Локация',
        'contact.locationValue': 'Сан-Франциско, Калифорния',
        'contact.form.name': 'Имя',
        'contact.form.email': 'Почта',
        'contact.form.message': 'Сообщение',
        'contact.form.submit': 'Отправить',
        'footer.copy': '© 2024 Proekt X. Все права защищены.'
    }
};

function setLanguage(lang) {
    if (!translations[lang]) {
        lang = 'en';
    }

    document.documentElement.lang = translations[lang].htmlLang;
    langToggle.textContent = lang === 'en' ? 'RU' : 'EN';
    langToggle.setAttribute('aria-label', lang === 'en' ? 'Switch language to Russian' : 'Переключить язык на английский');
    localStorage.setItem('language', lang);
    currentLang = lang;

    i18nElements.forEach(el => {
        const key = el.dataset.i18n;
        const value = translations[lang][key];
        if (value !== undefined) {
            el.textContent = value;
        }
    });
}

setLanguage(currentLang);

langToggle.addEventListener('click', () => {
    setLanguage(currentLang === 'en' ? 'ru' : 'en');
});

// ===== МОБИЛЬНОЕ МЕНЮ =====
let menuOpen = false;

mobileMenuToggle.addEventListener('click', () => {
    menuOpen = !menuOpen;

    if (menuOpen) {
        navList.style.display = 'flex';
        navList.style.flexDirection = 'column';
        navList.style.position = 'absolute';
        navList.style.top = '100%';
        navList.style.left = '0';
        navList.style.right = '0';
        navList.style.background = 'var(--glass-bg)';
        navList.style.backdropFilter = 'blur(20px)';
        navList.style.borderTop = '1px solid var(--border-color)';
        navList.style.padding = '20px';
        navList.style.boxShadow = 'var(--shadow)';
        navList.style.opacity = '0';
        navList.style.transform = 'translateY(-20px)';

        // Анимация входа
        setTimeout(() => {
            navList.style.transition = 'all 0.3s ease';
            navList.style.opacity = '1';
            navList.style.transform = 'translateY(0)';
        }, 10);

        // Анимировать гамбургер в X
        const spans = mobileMenuToggle.querySelectorAll('span');
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        navList.style.opacity = '0';
        navList.style.transform = 'translateY(-20px)';

        setTimeout(() => {
            navList.style.display = 'none';
        }, 300);

        // Анимировать X обратно в гамбургер
        const spans = mobileMenuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// ===== ПЛАВНАЯ ПРОКРУТКА =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Учитывает фиксированный заголовок

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }

        // Закрыть мобильное меню, если открыто
        if (menuOpen) {
            mobileMenuToggle.click();
        }
    });
});

// ===== АКТИВНАЯ ССЫЛКА НА СКРОЛЛЕ =====
function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveNavLink);
updateActiveNavLink();

// ===== ФИЛЬТРАЦИЯ ПРОЕКТОВ =====
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Убрать активный класс со всех кнопок
        filterBtns.forEach(b => b.classList.remove('active'));
        // Добавить активный класс к нажавшей кнопке
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filterValue === 'all' || category === filterValue) {
                card.classList.remove('hidden');
                // Анимация входа
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.classList.add('hidden');
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
            }
        });
    });
});

// ===== АНИМАЦИЯ ПРОГРЕССА НАВЫКОВ =====
function animateSkillBars() {
    skillProgressBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight - 100) {
            const width = bar.style.width;
            if (!width || width === '0px') {
                bar.style.width = bar.getAttribute('style').match(/width:\s*(\d+)%/)[1] + '%';
            }
        }
    });
}

window.addEventListener('scroll', animateSkillBars);
window.addEventListener('load', animateSkillBars);

// ===== ВЗАИМОДЕЙСТВИЕ ИКОНКИ НАВЫКА =====
const skillIcons = document.querySelectorAll('.skill-icon');

skillIcons.forEach(icon => {
    icon.addEventListener('click', () => {
        // Убрать активный класс со всех иконок
        skillIcons.forEach(i => i.classList.remove('active'));
        // Добавить активный класс к выбранной иконке
        icon.classList.add('active');

        // Анимировать SVG в зависимости от выбранного навыка
        const skillType = icon.getAttribute('data-skill');
        const svg = document.querySelector('.skills-svg');

        // Добавить пульсирующую анимацию SVG
        svg.style.animation = 'none';
        setTimeout(() => {
            svg.style.animation = 'pulse 0.6s ease';
        }, 10);

        // Здесь можно добавить более специфичные анимации для каждого навыка
    });
});

// ===== ПАРАЛЛАКС-ПРОКРУТКА =====
function parallaxScroll() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    // Параллакс для слоев фона героя
    const layers = document.querySelectorAll('.parallax-layer');
    layers.forEach((layer, index) => {
        const speed = (index + 1) * 0.1;
        layer.style.transform = `translateY(${scrolled * speed}px)`;
    });
}

window.addEventListener('scroll', parallaxScroll);

// ===== ОБРАБОТКА ФОРМЫ =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    // Имитировать отправку формы (замените на реальный API вызов)
    console.log('Form submitted:', data);

    // Показать сообщение об успехе
    const submitBtn = contactForm.querySelector('.btn');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent!';
    submitBtn.style.background = '#10b981';

    // Сбросить форму
    contactForm.reset();

    // Сбросить кнопку через 3 секунды
    setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = '';
    }, 3000);
});

// ===== АНИМАЦИЯ ПЛАВАЮЩИХ ЭЛЕМЕНТОВ =====
function animateFloatingElements() {
    const elements = document.querySelectorAll('.floating-element');

    elements.forEach((element, index) => {
        const time = Date.now() * 0.001;
        const amplitude = 20;
        const frequency = 0.5 + index * 0.2;

        const x = Math.sin(time * frequency) * amplitude;
        const y = Math.cos(time * frequency) * amplitude;
        const rotation = Math.sin(time * frequency) * 5;

        element.style.transform = `translate(${x}px, ${y}px) rotate(${rotation}deg)`;
    });

    requestAnimationFrame(animateFloatingElements);
}

animateFloatingElements();

// ===== OBSERVER ПЕРЕСЕЧЕНИЙ ДЛЯ АНИМАЦИЙ =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Наблюдать элементы для анимации
document.querySelectorAll('.project-card, .skill-category, .contact-item').forEach(el => {
    observer.observe(el);
});

// ===== ОПТИМИЗАЦИИ ПРОИЗВОДИТЕЛЬНОСТИ =====
// Ограничение частоты событий прокрутки
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

window.addEventListener('scroll', throttle(() => {
    updateActiveNavLink();
    animateSkillBars();
    parallaxScroll();
}, 16)); // ~60fps

// ===== ДОСТУПНОСТЬ =====
// Клавиатурная навигация для мобильного меню
mobileMenuToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        mobileMenuToggle.click();
    }
});

// Управление фокусом
navLinks.forEach(link => {
    link.addEventListener('focus', () => {
        if (menuOpen) {
            // Убедиться, что мобильное меню остается открытым при навигации с клавиатуры
            navList.style.display = 'flex';
        }
    });
});

window.addEventListener('scroll', updateActiveNavLink);
updateActiveNavLink();