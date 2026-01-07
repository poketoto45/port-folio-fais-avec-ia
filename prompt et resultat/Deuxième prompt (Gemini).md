# Prompt
```
tu peux retire la jauge python java script et html/css et change les projet pour :

- en web tu mes power 4 et tu dite que c'etais un projet pour faire un puissance 4 web avec golang et html/css

-cli tu mes projet red ou c'est faire un rpg en full cli (golang) avec une carte blanche total

-et ajoute une categorie jeu ou avec chef d'oeuvre de lycée en python
```
et un fichier texte qui contien mon code html

# Résultat Gemini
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

    <section class="skills section" id="skills">
        <div class="container">
            <h2 class="section__title">Mes Compétences</h2>

            <div class="skills__container">
                <div class="skill-category animate-on-scroll">
                    <h3 class="skill-category__title">
                        <i class="fas fa-laptop-code"></i>
                        Langages de Programmation
                    </h3>
                    <div class="skill-tags">
                        <span class="skill-tag">Python</span>
                        <span class="skill-tag">JavaScript</span>
                        <span class="skill-tag">HTML5 / CSS3</span>
                        <span class="skill-tag">Golang</span>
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
                <button class="filter-btn" data-filter="game">
                    <i class="fas fa-gamepad"></i>
                    Jeu
                </button>
            </div>

            <div class="carousel-container">
                <button class="carousel-btn carousel-btn--prev" id="prev-btn">
                    <i class="fas fa-chevron-left"></i>
                </button>

                <div class="carousel" id="carousel">
                    
                    <div class="project-card" data-category="web">
                        <div class="project-header">
                            <div class="project-icon">🔴</div>
                            <span class="project-badge badge-web">Web</span>
                        </div>
                        <h3 class="project-title">Power 4 Web</h3>
                        <p class="project-description">
                            Un jeu de Puissance 4 complet jouable dans le navigateur. La logique backend est propulsée par Golang pour une performance optimale.
                        </p>
                        <div class="project-tech">
                            <span class="tech-tag">Golang</span>
                            <span class="tech-tag">HTML5</span>
                            <span class="tech-tag">CSS3</span>
                        </div>
                        <div class="project-footer">
                            <span class="project-xp">
                                <i class="fas fa-star"></i>
                                +60 XP
                            </span>
                            <a href="#" class="btn-project">
                                Voir le projet
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <div class="project-card" data-category="cli">
                        <div class="project-header">
                            <div class="project-icon">⚔️</div>
                            <span class="project-badge badge-cli">CLI</span>
                        </div>
                        <h3 class="project-title">Projet Red (RPG)</h3>
                        <p class="project-description">
                            Un RPG textuel immersif en ligne de commande. Projet "Carte Blanche" totale développé en Golang, avec système de combat et exploration.
                        </p>
                        <div class="project-tech">
                            <span class="tech-tag">Golang</span>
                            <span class="tech-tag">CLI</span>
                            <span class="tech-tag">Game Logic</span>
                        </div>
                        <div class="project-footer">
                            <span class="project-xp">
                                <i class="fas fa-star"></i>
                                +80 XP
                            </span>
                            <a href="#" class="btn-project">
                                Voir le projet
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>

                    <div class="project-card" data-category="game">
                        <div class="project-header">
                            <div class="project-icon">🎓</div>
                            <span class="project-badge badge-current">Jeu</span>
                        </div>
                        <h3 class="project-title">Chef d'œuvre Lycée</h3>
                        <p class="project-description">
                            Mon projet final de lycée (Chef d'œuvre). Création d'un jeu vidéo complet démontrant mes compétences en algorithmique.
                        </p>
                        <div class="project-tech">
                            <span class="tech-tag">Python</span>
                            <span class="tech-tag">Pygame</span>
                            <span class="tech-tag">POO</span>
                        </div>
                        <div class="project-footer">
                            <span class="project-xp">
                                <i class="fas fa-star"></i>
                                +100 XP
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

    <button class="scroll-top" id="scroll-top">
        <i class="fas fa-arrow-up"></i>
    </button>

    <script src="script.js"></script>
</body>
</html>
```