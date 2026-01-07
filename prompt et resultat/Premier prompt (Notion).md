# Prompt
```fais un porte folio pour un exercice ia qui sera mon cv fictif avec des information réel en HTML/CSS et JavaScript```

# Résultat JavaScrpit
```
// =============== CONFIGURATION ===============
const CONFIG = {
    XP_PER_VISIT: 10,
    XP_PER_PROJECT_VIEW: 25,
    XP_PER_MESSAGE: 50,
    LEVEL_THRESHOLD: 100
};

// =============== THÈME ===============
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.themeToggle = document.getElementById('theme-toggle');
        this.init();
    }

    init() {
        this.applyTheme();
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
        const icon = this.themeToggle.querySelector('i');
        icon.className = this.theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        this.applyTheme();
    }
}

// =============== GAMIFICATION ===============
class GamificationSystem {
    constructor() {
        this.visits = parseInt(localStorage.getItem('visits')) || 0;
        this.xp = parseInt(localStorage.getItem('xp')) || 0;
        this.level = parseInt(localStorage.getItem('level')) || 1;
        this.init();
    }

    init() {
        this.incrementVisit();
        this.updateDisplay();
    }

    incrementVisit() {
        this.visits++;
        localStorage.setItem('visits', this.visits);
        this.addXP(CONFIG.XP_PER_VISIT);
    }

    addXP(amount) {
        this.xp += amount;
        
        while (this.xp >= CONFIG.LEVEL_THRESHOLD * this.level) {
            this.xp -= CONFIG.LEVEL_THRESHOLD * this.level;
            this.level++;
        }
        
        localStorage.setItem('xp', this.xp);
        localStorage.setItem('level', this.level);
        this.updateDisplay();
    }

    updateDisplay() {
        const visitCounter = document.getElementById('visit-counter');
        const xpPoints = document.getElementById('xp-points');
        const levelBadge = document.getElementById('level');
        
        if (visitCounter) visitCounter.textContent = this.visits;
        if (xpPoints) xpPoints.textContent = this.xp;
        if (levelBadge) levelBadge.textContent = this.level;
    }
}

// =============== NAVIGATION ===============
class Navigation {
    constructor() {
        this.header = document.getElementById('header');
        this.navMenu = document.getElementById('nav-menu');
        this.navToggle = document.getElementById('nav-toggle');
        this.navLinks = document.querySelectorAll('.nav__link');
        this.init();
    }

    init() {
        // Toggle mobile menu
        if (this.navToggle) {
            this.navToggle.addEventListener('click', () => {
                this.navMenu.classList.toggle('show');
            });
        }

        // Close menu on link click
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('show');
            });
        });

        // Scroll header
        window.addEventListener('scroll', () => this.scrollHeader());
    }

    scrollHeader() {
        if (window.scrollY >= 80) {
            this.header.classList.add('scroll-header');
        } else {
            this.header.classList.remove('scroll-header');
        }
    }
}

// =============== CARROUSEL DE PROJETS ===============
class ProjectCarousel {
    constructor() {
        this.carousel = document.getElementById('carousel');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.cards = document.querySelectorAll('.project-card');
        this.currentIndex = 0;
        this.init();
    }

    init() {
        if (!this.carousel) return;

        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        
        // Touch events for mobile
        let startX = 0;
        this.carousel.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        this.carousel.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            if (startX - endX > 50) this.next();
            if (endX - startX > 50) this.prev();
        });

        this.updateCarousel();
    }

    next() {
        this.currentIndex = (this.currentIndex + 1) % this.cards.length;
        this.updateCarousel();
    }

    prev() {
        this.currentIndex = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
        this.updateCarousel();
    }

    updateCarousel() {
        const offset = -this.currentIndex * 100;
        this.carousel.style.transform = `translateX(${offset}%)`;
    }
}

// =============== FILTRAGE DE PROJETS ===============
class ProjectFilter {
    constructor() {
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.projectCards = document.querySelectorAll('.project-card');
        this.init();
    }

    init() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => this.filter(btn));
        });
    }

    filter(btn) {
        const filter = btn.dataset.filter;
        
        // Update active button
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Filter projects
        this.projectCards.forEach(card => {
            const categories = card.dataset.category.split(' ');
            if (filter === 'all' || categories.includes(filter)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// =============== VALIDATION DE FORMULAIRE ===============
class FormValidator {
    constructor() {
        this.form = document.getElementById('contact-form');
        this.init();
    }

    init() {
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Real-time validation
        const inputs = this.form.querySelectorAll('.form__input');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
        });
    }

    validateField(input) {
        const value = input.value.trim();
        const errorElement = document.getElementById(`${input.name}-error`);
        let error = '';

        if (input.required && !value) {
            error = 'Ce champ est requis';
            input.classList.add('error');
        } else if (input.type === 'email' && !this.isValidEmail(value)) {
            error = 'Email invalide';
            input.classList.add('error');
        } else {
            input.classList.remove('error');
            input.classList.add('success');
        }

        if (errorElement) errorElement.textContent = error;
        return !error;
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const inputs = this.form.querySelectorAll('.form__input');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        if (isValid) {
            this.submitForm();
        }
    }

    submitForm() {
        const messageElement = document.getElementById('form-message');
        messageElement.className = 'form-message success';
        messageElement.textContent = 'Message envoyé avec succès! 🎉';
        
        // Add XP
        if (window.gamification) {
            window.gamification.addXP(CONFIG.XP_PER_MESSAGE);
        }
        
        this.form.reset();
        
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 5000);
    }
}

// =============== ANIMATIONS AU SCROLL ===============
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.animate-on-scroll');
        this.init();
    }

    init() {
        this.observe();
    }

    observe() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });

        this.elements.forEach(el => observer.observe(el));
    }
}

// =============== SCROLL TO TOP ===============
class ScrollToTop {
    constructor() {
        this.button = document.getElementById('scroll-top');
        this.init();
    }

    init() {
        if (!this.button) return;
        
        window.addEventListener('scroll', () => this.toggleButton());
        this.button.addEventListener('click', () => this.scrollToTop());
    }

    toggleButton() {
        if (window.scrollY >= 560) {
            this.button.classList.add('show');
        } else {
            this.button.classList.remove('show');
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// =============== INITIALISATION ===============
document.addEventListener('DOMContentLoaded', () => {
    // Initialiser tous les systèmes
    new ThemeManager();
    window.gamification = new GamificationSystem();
    new Navigation();
    new ProjectCarousel();
    new ProjectFilter();
    new FormValidator();
    new ScrollAnimations();
    new ScrollToTop();
    
    console.log('Portfolio initialized! 🚀');
});
```

# Résultat HTML
```
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Portfolio de Poketoto45 - Développeur Full Stack">
    <title>Poketoto45 - Portfolio & CV Gamifié</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <!-- HEADER -->
    <header class="header" id="header">
        <nav class="nav container">
            <a href="#" class="nav__logo">
                <i class="fas fa-code"></i>
                Poketoto45
                <span class="level-badge" id="level-badge">Niveau <span id="level">1</span></span>
            </a>

            <div class="nav__menu" id="nav-menu">
                <ul class="nav__list">
                    <li class="nav__item">
                        <a href="#home" class="nav__link">Accueil</a>
                    </li>
                    <li class="nav__item">
                        <a href="#about" class="nav__link">À propos</a>
                    </li>
                    <li class="nav__item">
                        <a href="#skills" class="nav__link">Compétences</a>
                    </li>
                    <li class="nav__item">
                        <a href="#projects" class="nav__link">Projets</a>
                    </li>
                    <li class="nav__item">
                        <a href="#contact" class="nav__link">Contact</a>
                    </li>
                </ul>
            </div>

            <div class="nav__actions">
                <button class="theme-toggle" id="theme-toggle" aria-label="Toggle theme">
                    <i class="fas fa-moon"></i>
                </button>
                <div class="nav__toggle" id="nav-toggle">
                    <i class="fas fa-bars"></i>
                </div>
            </div>
        </nav>
    </header>

    <!-- HERO SECTION -->
    <section class="hero section" id="home">
        <div class="hero__container container">
            <div class="hero__content">
                <span class="hero__greeting">👋 Bonjour, je suis</span>
                <h1 class="hero__title">
                    <span class="highlight">Poketoto45</span><br>
                    Développeur Passionné
                </h1>
                <p class="hero__subtitle">
                    Je crée des expériences numériques innovantes et je transforme des idées en code.
                </p>

                <div class="hero__stats">
                    <div class="stat-card">
                        <i class="fas fa-eye"></i>
                        <span class="stat-value" id="visit-counter">0</span>
                        <span class="stat-label">Visites</span>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-project-diagram"></i>
                        <span class="stat-value">10+</span>
                        <span class="stat-label">Projets</span>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-star"></i>
                        <span class="stat-value" id="xp-points">0</span>
                        <span class="stat-label">XP</span>
                    </div>
                </div>

                <div class="hero__buttons">
                    <a href="#projects" class="btn btn-primary">
                        <i class="fas fa-rocket"></i>
                        Voir mes projets
                    </a>
                    <a href="#contact" class="btn btn-secondary">
                        <i class="fas fa-envelope"></i>
                        Me contacter
                    </a>
                </div>
            </div>

            <div class="hero__img">
                <div class="hero__blob">
                    🚀
                </div>
            </div>
        </div>

        <div class="scroll-indicator">
            <span>Scroll</span>
            <i class="fas fa-arrow-down"></i>
        </div>
    </section>

    <!-- ABOUT SECTION -->
    <section class="about section" id="about">
        <div class="container">
            <h2 class="section__title">À propos de moi</h2>
            
            <div class="about__content">
                <div class="about__card animate-on-scroll">
                    <i class="about__icon fas fa-code"></i>
                    <h3 class="about__subtitle">Développement</h3>
                    <p class="about__description">
                        Passionné par le code, je maîtrise plusieurs langages de programmation et j'adore créer des solutions innovantes.
                    </p>
                </div>

                <div class="about__card animate-on-scroll">
                    <i class="about__icon fas fa-lightbulb"></i>
                    <h3 class="about__subtitle">Créativité</h3>
                    <p class="about__description">
                        J'aime transformer des idées complexes en interfaces intuitives et expériences utilisateur mémorables.
                    </p>
                </div>

                <div class="about__card animate-on-scroll">
                    <i class="about__icon fas fa-graduation-cap"></i>
                    <h3 class="about__subtitle">Apprentissage</h3>
                    <p class="about__description">
                        Toujours en quête de nouvelles connaissances, je me perfectionne continuellement dans mon domaine.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- SKILLS SECTION -->
    <section class="skills section" id="skills">
        <div class="container">
            <h2 class="section__title">Mes Compétences</h2>

            <div class="skills__container">
                <div class="skill-category animate-on-scroll">
                    <h3 class="skill-category__title">
                        <i class="fas fa-laptop-code"></i>
                        Langages de Programmation
                    </h3>
                    <div class="skill-list">
                        <div class="skill-item">
                            <div class="skill-info">
                                <span class="skill-name">Python</span>
                                <span class="skill-percent">90%</span>
                            </div>
                            <div class="skill-bar">
                                <div class="skill-progress" style="width: 90%"></div>
                            </div>
                        </div>
                        <div class="skill-item">
                            <div class="skill-info">
                                <span class="skill-name">JavaScript</span>
                                <span class="skill-percent">85%</span>
                            </div>
                            <div class="skill-bar">
                                <div class="skill-progress" style="width: 85%"></div>
                            </div>
                        </div>
                        <div class="skill-item">
                            <div class="skill-info">
                                <span class="skill-name">HTML/CSS</span>
                                <span class="skill-percent">95%</span>
                            </div>
                            <div class="skill-bar">
                                <div class="skill-progress" style="width: 95%"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="skill-category animate-on-scroll">
                    <h3 class="skill-category__title">
                        <i class="fas fa-tools"></i>
                        Frameworks & Outils
                    </h3>
                    <div class="skill-tags">
                        <span class="skill-tag">React</span>
                        <span class="skill-tag">Node.js</span>
                        <span class="skill-tag">Git</span>
                        <span class="skill-tag">VS Code</span>
                        <span class="skill-tag">MongoDB</span>
                        <span class="skill-tag">Express</span>
                    </div>
                </div>

                <div class="skill-category animate-on-scroll">
                    <h3 class="skill-category__title">
                        <i class="fas fa-palette"></i>
                        Design & UI/UX
                    </h3>
                    <div class="skill-tags">
                        <span class="skill-tag">Figma</span>
                        <span class="skill-tag">Responsive Design</span>
                        <span class="skill-tag">Animation CSS</span>
                        <span class="skill-tag">UX Research</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- PROJECTS SECTION -->
    <section class="projects section" id="projects">
        <div class="container">
            <h2 class="section__title">Mes Projets</h2>

            <div class="filter-buttons">
                <button class="filter-btn active" data-filter="all">
                    <i class="fas fa-th"></i>
                    Tous
                </button>
                <button class="filter-btn" data-filter="web">
                    <i class="fas fa-globe"></i>
                    Web
                </button>
                <button class="filter-btn" data-filter="cli">
                    <i class="fas fa-terminal"></i>
                    CLI
                </button>
                <button class="filter-btn" data-filter="current">
                    <i class="fas fa-fire"></i>
                    En cours
                </button>
            </div>

            <div class="carousel-container">
                <button class="carousel-btn carousel-btn--prev" id="prev-btn">
                    <i class="fas fa-chevron-left"></i>
                </button>

                <div class="carousel" id="carousel">
                    <!-- Projet 1 -->
                    <div class="project-card" data-category="web">
                        <div class="project-header">
                            <div class="project-icon">🎮</div>
                            <span class="project-badge badge-web">Web</span>
                        </div>
                        <h3 class="project-title">Portfolio Gamifié</h3>
                        <p class="project-description">
                            Un portfolio interactif avec système de gamification, thème sombre/clair, et animations fluides. Construit avec HTML5, CSS3 et JavaScript vanilla.
                        </p>
                        <div class="project-tech">
                            <span class="tech-tag">HTML5</span>
                            <span class="tech-tag">CSS3</span>
                            <span class="tech-tag">JavaScript</span>
                        </div>
                        <div class="project-footer">
                            <span class="project-xp">
                                <i class="fas fa-star"></i>
                                +50 XP
                            </span>
                            <a href="#" class="btn-project">
                                Voir le projet
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Projet 2 -->
                    <div class="project-card" data-category="cli">
                        <div class="project-header">
                            <div class="project-icon">⚡</div>
                            <span class="project-badge badge-cli">CLI</span>
                        </div>
                        <h3 class="project-title">Outil de Productivité</h3>
                        <p class="project-description">
                            Application en ligne de commande pour automatiser les tâches répétitives et améliorer la productivité quotidienne.
                        </p>
                        <div class="project-tech">
                            <span class="tech-tag">Python</span>
                            <span class="tech-tag">Click</span>
                            <span class="tech-tag">SQLite</span>
                        </div>
                        <div class="project-footer">
                            <span class="project-xp">
                                <i class="fas fa-star"></i>
                                +50 XP
                            </span>
                            <a href="#" class="btn-project">
                                Voir le projet
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <!-- Projet 3 -->
                    <div class="project-card" data-category="web current">
                        <div class="project-header">
                            <div class="project-icon">🚀</div>
                            <span class="project-badge badge-current">En cours</span>
                        </div>
                        <h3 class="project-title">Application Full Stack</h3>
                        <p class="project-description">
                            Projet ambitieux combinant React pour le frontend et Node.js pour le backend, avec authentification et base de données MongoDB.
                        </p>
                        <div class="project-tech">
                            <span class="tech-tag">React</span>
                            <span class="tech-tag">Node.js</span>
                            <span class="tech-tag">MongoDB</span>
                            <span class="tech-tag">Express</span>
                        </div>
                        <div class="project-footer">
                            <span class="project-xp">
                                <i class="fas fa-star"></i>
                                +75 XP
                            </span>
                            <a href="#" class="btn-project">
                                Voir le projet
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <button class="carousel-btn carousel-btn--next" id="next-btn">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>

            <div class="carousel-indicators" id="carousel-indicators"></div>
        </div>
    </section>

    <!-- CONTACT SECTION -->
    <section class="contact section" id="contact">
        <div class="container">
            <h2 class="section__title">Contactez-moi</h2>

            <div class="contact__container">
                <div class="contact__info">
                    <div class="contact__card">
                        <i class="contact__card-icon fas fa-envelope"></i>
                        <h3 class="contact__card-title">Email</h3>
                        <span class="contact__card-data">poketoto45.gaming@gmail.com</span>
                    </div>

                    <div class="contact__card">
                        <i class="contact__card-icon fas fa-map-marker-alt"></i>
                        <h3 class="contact__card-title">Localisation</h3>
                        <span class="contact__card-data">France</span>
                    </div>

                    <div class="contact__card">
                        <h3 class="contact__card-title">Réseaux sociaux</h3>
                        <div class="contact__social">
                            <a href="#" class="contact__social-link">
                                <i class="fab fa-github"></i>
                            </a>
                            <a href="#" class="contact__social-link">
                                <i class="fab fa-linkedin"></i>
                            </a>
                            <a href="#" class="contact__social-link">
                                <i class="fab fa-twitter"></i>
                            </a>
                        </div>
                    </div>
                </div>

                <form class="contact__form" id="contact-form">
                    <div class="form-message" id="form-message"></div>

                    <div class="form__group">
                        <label for="name" class="form__label">Nom</label>
                        <div class="form__input-wrapper">
                            <i class="form__icon fas fa-user"></i>
                            <input 
                                type="text" 
                                id="name" 
                                name="name" 
                                class="form__input" 
                                placeholder="Votre nom"
                                required
                            >
                        </div>
                        <span class="form__error" id="name-error"></span>
                    </div>

                    <div class="form__group">
                        <label for="email" class="form__label">Email</label>
                        <div class="form__input-wrapper">
                            <i class="form__icon fas fa-envelope"></i>
                            <input 
                                type="email" 
                                id="email" 
                                name="email" 
                                class="form__input" 
                                placeholder="votre@email.com"
                                required
                            >
                        </div>
                        <span class="form__error" id="email-error"></span>
                    </div>

                    <div class="form__group">
                        <label for="message" class="form__label">Message</label>
                        <div class="form__input-wrapper">
                            <i class="form__icon fas fa-comment-dots"></i>
                            <textarea 
                                id="message" 
                                name="message" 
                                class="form__input form__textarea" 
                                placeholder="Votre message..."
                                required
                            ></textarea>
                        </div>
                        <span class="form__error" id="message-error"></span>
                    </div>

                    <button type="submit" class="btn btn-primary btn-block">
                        <i class="fas fa-paper-plane"></i>
                        Envoyer le message
                    </button>
                </form>
            </div>
        </div>
    </section>

    <!-- FOOTER -->
    <footer class="footer">
        <div class="container">
            <div class="footer__content">
                <div>
                    <h3 class="footer__title">Poketoto45</h3>
                    <p class="footer__subtitle">Développeur Passionné</p>
                </div>
                
                <div class="footer__links">
                    <a href="#home" class="footer__link">Accueil</a>
                    <a href="#about" class="footer__link">À propos</a>
                    <a href="#projects" class="footer__link">Projets</a>
                    <a href="#contact" class="footer__link">Contact</a>
                </div>
                
                <div>
                    <p class="footer__copy">&copy; 2026 Poketoto45. Tous droits réservés.</p>
                    <p class="footer__tech">Fait avec ❤️ et beaucoup de ☕</p>
                </div>
            </div>
        </div>
    </footer>

    <!-- SCROLL TO TOP -->
    <button class="scroll-top" id="scroll-top">
        <i class="fas fa-arrow-up"></i>
    </button>

    <!-- JAVASCRIPT -->
    <script src="script.js"></script>
</body>
</html>
```
# Résultat CSS
```
/* =============== VARIABLES CSS =============== */
:root {
    /* Couleurs principales */
    --primary-color: #6366f1;
    --primary-dark: #4f46e5;
    --secondary-color: #ec4899;
    --accent-color: #10b981;
    
    /* Couleurs de fond */
    --bg-color: #f8fafc;
    --bg-secondary: #f1f5f9;
    --bg-tertiary: #e2e8f0;
    
    /* Couleurs de texte */
    --text-color: #0f172a;
    --text-secondary: #475569;
    --text-light: #64748b;
    
    /* Couleurs des cartes */
    --card-bg: #ffffff;
    --card-shadow: rgba(0, 0, 0, 0.1);
    --card-hover-shadow: rgba(99, 102, 241, 0.2);
    
    /* Couleurs des badges */
    --badge-cli: #f59e0b;
    --badge-web: #3b82f6;
    --badge-current: #10b981;
    
    /* Bordures */
    --border-color: #e2e8f0;
    --border-radius: 12px;
    --border-radius-sm: 8px;
    --border-radius-lg: 16px;
    
    /* Typographie */
    --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
    --h1-size: 3rem;
    --h2-size: 2rem;
    --h3-size: 1.5rem;
    --normal-size: 1rem;
    --small-size: 0.875rem;
    
    --font-bold: 700;
    --font-semibold: 600;
    --font-medium: 500;
    
    /* Espacements */
    --header-height: 4.5rem;
    --section-padding: 5rem 0;
    
    /* Transitions */
    --transition-fast: 0.2s ease;
    --transition-normal: 0.3s ease;
    --transition-slow: 0.5s ease;
    
    /* Z-index */
    --z-fixed: 100;
}

/* Mode sombre */
[data-theme="dark"] {
    --bg-color: #0f172a;
    --bg-secondary: #1e293b;
    --bg-tertiary: #334155;
    --text-color: #f1f5f9;
    --text-secondary: #cbd5e1;
    --text-light: #94a3b8;
    --card-bg: #1e293b;
    --card-shadow: rgba(0, 0, 0, 0.3);
    --border-color: #334155;
}

/* =============== RESET & BASE =============== */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: var(--font-family);
    font-size: var(--normal-size);
    background-color: var(--bg-color);
    color: var(--text-color);
    line-height: 1.6;
    transition: background-color var(--transition-normal), color var(--transition-normal);
}

h1, h2, h3 {
    font-weight: var(--font-bold);
    line-height: 1.2;
}

ul {
    list-style: none;
}

a {
    text-decoration: none;
    color: inherit;
}

img {
    max-width: 100%;
    height: auto;
    display: block;
}

button {
    cursor: pointer;
    border: none;
    outline: none;
    font-family: inherit;
}

/* =============== CLASSES RÉUTILISABLES =============== */
.container {
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 1.5rem;
}

.section {
    padding: var(--section-padding);
}

.section__title {
    font-size: var(--h2-size);
    text-align: center;
    margin-bottom: 3rem;
    position: relative;
    display: inline-block;
    left: 50%;
    transform: translateX(-50%);
}

.section__title::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 4px;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    border-radius: 2px;
}

.btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.875rem 1.75rem;
    border-radius: var(--border-radius);
    font-weight: var(--font-semibold);
    transition: all var(--transition-normal);
}

.btn-primary {
    background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
    color: #ffffff;
    box-shadow: 0 4px 15px var(--card-shadow);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px var(--card-hover-shadow);
}

.btn-secondary {
    background: var(--bg-secondary);
    color: var(--text-color);
    border: 2px solid var(--border-color);
}

.btn-secondary:hover {
    border-color: var(--primary-color);
    color: var(--primary-color);
}

/* =============== ANIMATIONS =============== */
@keyframes fadeIn {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-20px);
    }
}

@keyframes pulse {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.05);
    }
}

.animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
}

.animate-on-scroll.visible {
    opacity: 1;
    transform: translateY(0);
}

/* =============== HEADER =============== */
.header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    background: var(--card-bg);
    box-shadow: 0 2px 16px var(--card-shadow);
    z-index: var(--z-fixed);
    transition: all var(--transition-normal);
}

.nav {
    height: var(--header-height);
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.nav__logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.25rem;
    font-weight: var(--font-bold);
    color: var(--primary-color);
}

.level-badge {
    background: linear-gradient(135deg, var(--accent-color), #059669);
    color: white;
    padding: 0.25rem 0.75rem;
    border-radius: 20px;
    font-size: var(--small-size);
    animation: pulse 2s infinite;
}

.nav__list {
    display: flex;
    gap: 2rem;
}

.nav__link {
    color: var(--text-secondary);
    font-weight: var(--font-medium);
    transition: color var(--transition-fast);
    position: relative;
}

.nav__link:hover {
    color: var(--primary-color);
}

.theme-toggle {
    background: var(--bg-secondary);
    color: var(--text-color);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all var(--transition-normal);
}

.theme-toggle:hover {
    background: var(--primary-color);
    color: white;
    transform: rotate(180deg);
}

/* =============== HERO =============== */
.hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding-top: var(--header-height);
}

.hero__container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 3rem;
    align-items: center;
}

.hero__greeting {
    display: inline-block;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-size: var(--normal-size);
    font-weight: var(--font-semibold);
    margin-bottom: 1rem;
}

.hero__title {
    font-size: var(--h1-size);
    margin-bottom: 1rem;
}

.highlight {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.hero__subtitle {
    font-size: 1.25rem;
    color: var(--text-secondary);
    margin-bottom: 2rem;
}

.hero__stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 2rem;
}

.stat-card {
    background: var(--card-bg);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius);
    padding: 1rem;
    text-align: center;
    transition: all var(--transition-normal);
}

.stat-card:hover {
    border-color: var(--primary-color);
    transform: translateY(-5px);
    box-shadow: 0 8px 20px var(--card-hover-shadow);
}

.stat-card i {
    font-size: 1.5rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
}

.stat-value {
    display: block;
    font-size: 1.5rem;
    font-weight: var(--font-bold);
}

.stat-label {
    display: block;
    font-size: var(--small-size);
    color: var(--text-secondary);
}

.hero__buttons {
    display: flex;
    gap: 1rem;
    flex-wrap: wrap;
}

.hero__blob {
    width: 300px;
    height: 300px;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    border-radius: 50% 40% 60% 40%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 8rem;
    color: white;
    animation: float 3s ease-in-out infinite;
    box-shadow: 0 20px 60px var(--card-hover-shadow);
    margin: 0 auto;
}

.scroll-indicator {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-secondary);
    animation: float 2s ease-in-out infinite;
}

/* =============== ABOUT =============== */
.about__content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    max-width: 900px;
    margin: 0 auto;
}

.about__card {
    background: var(--card-bg);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius);
    padding: 2rem;
    text-align: center;
    transition: all var(--transition-normal);
}

.about__card:hover {
    border-color: var(--primary-color);
    transform: translateY(-10px);
    box-shadow: 0 10px 30px var(--card-hover-shadow);
}

.about__icon {
    font-size: 3rem;
    color: var(--primary-color);
    margin-bottom: 1rem;
}

.about__subtitle {
    font-size: var(--h3-size);
    margin-bottom: 1rem;
}

.about__description {
    color: var(--text-secondary);
    line-height: 1.8;
}

/* =============== SKILLS =============== */
.skills {
    background: var(--bg-secondary);
}

.skill-category {
    background: var(--card-bg);
    border-radius: var(--border-radius-lg);
    padding: 2rem;
    box-shadow: 0 4px 20px var(--card-shadow);
    margin-bottom: 2rem;
}

.skill-category__title {
    font-size: 1.25rem;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: var(--primary-color);
}

.skill-list {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.skill-item:hover {
    transform: translateX(10px);
    transition: transform var(--transition-normal);
}

.skill-info {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.5rem;
}

.skill-name {
    font-weight: var(--font-semibold);
}

.skill-percent {
    color: var(--primary-color);
    font-weight: var(--font-bold);
}

.skill-bar {
    height: 8px;
    background: var(--bg-secondary);
    border-radius: 10px;
    overflow: hidden;
}

.skill-progress {
    height: 100%;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    border-radius: 10px;
    transition: width 1s ease;
}

.skill-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
}

.skill-tag {
    background: var(--bg-secondary);
    color: var(--text-color);
    padding: 0.5rem 1rem;
    border-radius: 20px;
    font-size: var(--small-size);
    border: 2px solid var(--border-color);
    transition: all var(--transition-fast);
}

.skill-tag:hover {
    background: var(--primary-color);
    color: white;
    border-color: var(--primary-color);
    transform: translateY(-3px);
}

/* =============== PROJECTS =============== */
.filter-buttons {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-bottom: 3rem;
    flex-wrap: wrap;
}

.filter-btn {
    background: var(--card-bg);
    color: var(--text-color);
    padding: 0.75rem 1.5rem;
    border-radius: var(--border-radius);
    border: 2px solid var(--border-color);
    font-weight: var(--font-semibold);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: all var(--transition-normal);
}

.filter-btn:hover,
.filter-btn.active {
    background: var(--primary-color);
    color: white;
    border-color: var(--primary-color);
    transform: translateY(-2px);
}

.carousel-container {
    position: relative;
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 60px;
}

.carousel {
    display: flex;
    gap: 2rem;
    overflow: hidden;
}

.project-card {
    min-width: 100%;
    background: var(--card-bg);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius-lg);
    padding: 2rem;
    transition: all var(--transition-normal);
}

.project-card:hover {
    border-color: var(--primary-color);
    box-shadow: 0 12px 40px var(--card-hover-shadow);
    transform: translateY(-5px);
}

.project-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
}

.project-icon {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    border-radius: var(--border-radius);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
}

.project-badge {
    padding: 0.375rem 0.875rem;
    border-radius: 20px;
    font-size: var(--small-size);
    font-weight: var(--font-semibold);
    color: white;
}

.badge-cli {
    background: var(--badge-cli);
}

.badge-web {
    background: var(--badge-web);
}

.badge-current {
    background: var(--badge-current);
    animation: pulse 2s infinite;
}

.project-title {
    font-size: 1.75rem;
    margin-bottom: 1rem;
}

.project-description {
    color: var(--text-secondary);
    line-height: 1.8;
    margin-bottom: 1.5rem;
}

.project-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
}

.tech-tag {
    background: var(--bg-secondary);
    padding: 0.375rem 0.75rem;
    border-radius: 6px;
    font-size: var(--small-size);
}

.project-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1.5rem;
    border-top: 2px solid var(--border-color);
}

.project-xp {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--accent-color);
    font-weight: var(--font-bold);
}

.btn-project {
    background: var(--primary-color);
    color: white;
    padding: 0.5rem 1.25rem;
    border-radius: var(--border-radius-sm);
    font-weight: var(--font-semibold);
    transition: all var(--transition-normal);
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.btn-project:hover {
    background: var(--primary-dark);
    transform: translateX(5px);
}

.carousel-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 50px;
    height: 50px;
    background: var(--card-bg);
    border: 2px solid var(--border-color);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.25rem;
    transition: all var(--transition-normal);
    z-index: 10;
}

.carousel-btn:hover {
    background: var(--primary-color);
    color: white;
}

.carousel-btn--prev {
    left: 0;
}

.carousel-btn--next {
    right: 0;
}

/* =============== CONTACT =============== */
.contact {
    background: var(--bg-secondary);
}

.contact__container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 3rem;
    max-width: 1000px;
    margin: 0 auto;
}

.contact__info {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.contact__card {
    background: var(--card-bg);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius);
    padding: 1.5rem;
    transition: all var(--transition-normal);
}

.contact__card:hover {
    border-color: var(--primary-color);
    transform: translateX(10px);
}

.contact__card-icon {
    font-size: 2rem;
    color: var(--primary-color);
    margin-bottom: 0.75rem;
}

.contact__card-title {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
}

.contact__card-data {
    color: var(--text-secondary);
}

.contact__social {
    display: flex;
    gap: 1rem;
}

.contact__social-link {
    width: 50px;
    height: 50px;
    background: var(--card-bg);
    border: 2px solid var(--border-color);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    transition: all var(--transition-normal);
}

.contact__social-link:hover {
    background: var(--primary-color);
    color: white;
    transform: translateY(-5px);
}

.contact__form {
    background: var(--card-bg);
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius-lg);
    padding: 2rem;
}

.form__group {
    margin-bottom: 1.5rem;
}

.form__label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: var(--font-semibold);
}

.form__input-wrapper {
    position: relative;
}

.form__icon {
    position: absolute;
    left: 1rem;
    top: 50%;
    transform: translateY(-50%);
    color: var(--text-secondary);
}

.form__input {
    width: 100%;
    padding: 0.875rem 1rem 0.875rem 3rem;
    border: 2px solid var(--border-color);
    border-radius: var(--border-radius-sm);
    background: var(--bg-color);
    color: var(--text-color);
    font-family: inherit;
    transition: all var(--transition-normal);
}

.form__input:focus {
    outline: none;
    border-color: var(--primary-color);
}

.form__textarea {
    resize: vertical;
    min-height: 120px;
}

.form__error {
    display: block;
    color: #ef4444;
    font-size: var(--small-size);
    margin-top: 0.5rem;
}

/* =============== FOOTER =============== */
.footer {
    background: var(--bg-tertiary);
    padding: 3rem 0 2rem;
}

.footer__content {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
    align-items: center;
    text-align: center;
}

.footer__title {
    font-size: 1.5rem;
    color: var(--primary-color);
    margin-bottom: 0.5rem;
}

.footer__subtitle {
    color: var(--text-secondary);
}

.footer__links {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.footer__link {
    color: var(--text-secondary);
    transition: color var(--transition-fast);
}

.footer__link:hover {
    color: var(--primary-color);
}

.footer__copy {
    color: var(--text-secondary);
}

/* =============== SCROLL TO TOP =============== */
.scroll-top {
    position: fixed;
    right: 2rem;
    bottom: 2rem;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    transition: all var(--transition-normal);
    z-index: 10;
}

.scroll-top.show {
    opacity: 1;
    visibility: visible;
}

.scroll-top:hover {
    background: var(--primary-dark);
    transform: translateY(-5px);
}

/* =============== RESPONSIVE =============== */
@media screen and (max-width: 968px) {
    :root {
        --h1-size: 2rem;
        --h2-size: 1.5rem;
    }
    
    .hero__container,
    .contact__container {
        grid-template-columns: 1fr;
    }
    
    .nav__menu {
        position: fixed;
        top: var(--header-height);
        left: -100%;
        width: 100%;
        background: var(--card-bg);
        padding: 2rem;
        transition: left var(--transition-normal);
    }
    
    .nav__menu.show {
        left: 0;
    }
    
    .nav__list {
        flex-direction: column;
    }
    
    .nav__toggle {
        display: block;
    }
}

@media screen and (max-width: 576px) {
    .hero__stats {
        grid-template-columns: 1fr;
    }
    
    .carousel-container {
        padding: 0 40px;
    }
    
    .footer__content {
        grid-template-columns: 1fr;
    }
}
```