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