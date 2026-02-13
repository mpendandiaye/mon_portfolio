// ===================================
// CONFIGURATION
// ===================================
const CONFIG = {
    navScrollThreshold: 100,
    scrollTopThreshold: 300,
    animationDelay: 100,
    counterSpeed: 2000,
    skillProgressDelay: 200
};

// ===================================
// DOM ELEMENTS
// ===================================
const DOM = {
    navbar: document.getElementById('navbar'),
    navToggle: document.getElementById('navToggle'),
    navMenu: document.getElementById('navMenu'),
    navLinks: document.querySelectorAll('.nav-link'),
    scrollTopBtn: document.getElementById('scrollTop'),
    contactForm: document.getElementById('contactForm'),
    statNumbers: document.querySelectorAll('.stat-number'),
    skillBars: document.querySelectorAll('.skill-progress'),
    timelineItems: document.querySelectorAll('.timeline-item'),
    experienceCards: document.querySelectorAll('.experience-card'),
    skillsCategories: document.querySelectorAll('.skills-category'),
    infoBoxes: document.querySelectorAll('.info-box'),
    contactInfo: document.querySelector('.contact-info'),
    contactFormWrapper: document.querySelector('.contact-form-wrapper')
};

// ===================================
// NAVIGATION
// ===================================
class Navigation {
    constructor() {
        this.init();
    }

    init() {
        this.handleScroll();
        this.handleToggle();
        this.handleActiveLinks();
        this.handleSmoothScroll();
        
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        if (window.scrollY > CONFIG.navScrollThreshold) {
            DOM.navbar.classList.add('scrolled');
        } else {
            DOM.navbar.classList.remove('scrolled');
        }
    }

    handleToggle() {
        DOM.navToggle.addEventListener('click', () => {
            const isActive = DOM.navToggle.classList.toggle('active');
            DOM.navMenu.classList.toggle('active');
            DOM.navToggle.setAttribute('aria-expanded', String(isActive));
            DOM.navToggle.setAttribute('aria-label', isActive ? 'Fermer le menu' : 'Ouvrir le menu');
        });

        // Fermer le menu en cliquant sur un lien
        DOM.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                DOM.navToggle.classList.remove('active');
                DOM.navMenu.classList.remove('active');
                DOM.navToggle.setAttribute('aria-expanded', 'false');
                DOM.navToggle.setAttribute('aria-label', 'Ouvrir le menu');
            });
        });
    }

    handleActiveLinks() {
        const sections = document.querySelectorAll('section[id]');

        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;

            sections.forEach(section => {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop - 100;
                const sectionId = section.getAttribute('id');
                const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    DOM.navLinks.forEach(link => link.classList.remove('active'));
                    if (navLink) navLink.classList.add('active');
                }
            });
        });
    }

    handleSmoothScroll() {
        DOM.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ===================================
// SCROLL TO TOP
// ===================================
class ScrollToTop {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.toggle());
        DOM.scrollTopBtn.addEventListener('click', () => this.scrollToTop());
    }

    toggle() {
        if (window.scrollY > CONFIG.scrollTopThreshold) {
            DOM.scrollTopBtn.classList.add('show');
        } else {
            DOM.scrollTopBtn.classList.remove('show');
        }
    }

    scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// ===================================
// ANIMATED COUNTER
// ===================================
class AnimatedCounter {
    constructor(element) {
        this.element = element;
        this.target = parseInt(element.getAttribute('data-target'));
        this.hasAnimated = false;
        this.init();
    }

    init() {
        this.observe();
    }

    observe() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animate();
                    this.hasAnimated = true;
                }
            });
        }, { threshold: 0.5 });

        observer.observe(this.element);
    }

    animate() {
        let current = 0;
        const increment = this.target / (CONFIG.counterSpeed / 16);
        
        const counter = setInterval(() => {
            current += increment;
            if (current >= this.target) {
                this.element.textContent = this.target;
                clearInterval(counter);
            } else {
                this.element.textContent = Math.floor(current);
            }
        }, 16);
    }
}

// ===================================
// SKILL PROGRESS BARS
// ===================================
class SkillProgress {
    constructor() {
        this.init();
    }

    init() {
        this.observe();
    }

    observe() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateSkills();
                }
            });
        }, { threshold: 0.3 });

        const skillsSection = document.getElementById('competences');
        if (skillsSection) {
            observer.observe(skillsSection);
        }
    }

    animateSkills() {
        DOM.skillBars.forEach((bar, index) => {
            setTimeout(() => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
                bar.classList.add('animated');
            }, index * CONFIG.skillProgressDelay);
        });
    }
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
class ScrollAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.observeElements();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                }
            });
        }, { 
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observer les éléments timeline
        DOM.timelineItems.forEach(item => observer.observe(item));

        // Observer les cartes d'expérience
        DOM.experienceCards.forEach(card => observer.observe(card));

        // Observer les catégories de compétences
        DOM.skillsCategories.forEach(category => observer.observe(category));

        // Observer les info boxes
        DOM.infoBoxes.forEach(box => observer.observe(box));

        // Observer la section contact
        if (DOM.contactInfo) observer.observe(DOM.contactInfo);
        if (DOM.contactFormWrapper) observer.observe(DOM.contactFormWrapper);
    }
}

// ===================================
// FORM VALIDATION
// ===================================
class FormValidator {
    constructor(form) {
        this.form = form;
        this.init();
    }

    init() {
        if (!this.form) return;
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    handleSubmit(e) {
        e.preventDefault();
        
        // Réinitialiser les erreurs
        this.clearErrors();

        // Valider les champs
        const name = this.form.querySelector('#name').value.trim();
        const email = this.form.querySelector('#email').value.trim();
        const subject = this.form.querySelector('#subject').value.trim();
        const message = this.form.querySelector('#message').value.trim();

        let isValid = true;

        if (!name) {
            this.showError('name', 'Le nom est requis');
            isValid = false;
        } else if (name.length < 2) {
            this.showError('name', 'Le nom doit contenir au moins 2 caractères');
            isValid = false;
        }

        if (!email) {
            this.showError('email', 'L\'email est requis');
            isValid = false;
        } else if (!this.validateEmail(email)) {
            this.showError('email', 'Veuillez entrer un email valide');
            isValid = false;
        }

        if (!subject) {
            this.showError('subject', 'Le sujet est requis');
            isValid = false;
        } else if (subject.length < 3) {
            this.showError('subject', 'Le sujet doit contenir au moins 3 caractères');
            isValid = false;
        }

        if (!message) {
            this.showError('message', 'Le message est requis');
            isValid = false;
        } else if (message.length < 10) {
            this.showError('message', 'Le message doit contenir au moins 10 caractères');
            isValid = false;
        }

        if (isValid) {
            this.submitForm({ name, email, subject, message });
        }
    }

    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    showError(fieldName, message) {
        const field = this.form.querySelector(`#${fieldName}`);
        const errorSpan = field.parentElement.querySelector('.form-error');
        
        field.style.borderColor = '#dc3545';
        errorSpan.textContent = message;
        errorSpan.classList.add('show');
    }

    clearErrors() {
        const inputs = this.form.querySelectorAll('input, textarea');
        const errors = this.form.querySelectorAll('.form-error');

        inputs.forEach(input => {
            input.style.borderColor = '';
        });

        errors.forEach(error => {
            error.textContent = '';
            error.classList.remove('show');
        });
    }

    submitForm(data) {
        // Simuler l'envoi du formulaire
        const submitBtn = this.form.querySelector('.btn-submit');
        const formMessage = this.form.querySelector('.form-message');

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Envoi en cours...</span> <i class="fas fa-spinner fa-spin"></i>';

        // Simulation d'envoi (remplacer par vraie logique d'envoi)
        setTimeout(() => {
            // Afficher le message de succès
            formMessage.textContent = 'Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.';
            formMessage.classList.add('success', 'show');

            // Réinitialiser le formulaire
            this.form.reset();

            // Restaurer le bouton
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>Envoyer le Message</span> <i class="fas fa-paper-plane"></i>';

            // Masquer le message après 5 secondes
            setTimeout(() => {
                formMessage.classList.remove('show');
                setTimeout(() => {
                    formMessage.classList.remove('success');
                    formMessage.textContent = '';
                }, 300);
            }, 5000);

            console.log('Form data:', data);
        }, 2000);
    }
}

// ===================================
// TYPING EFFECT (Optional Enhancement)
// ===================================
class TypingEffect {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        if (!this.element) return;
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.speed;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = 2000;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// ===================================
// CURSOR FOLLOWER (Optional Enhancement)
// ===================================
class CursorFollower {
    constructor() {
        this.cursor = null;
        this.init();
    }

    init() {
        // Créer l'élément curseur custom
        this.cursor = document.createElement('div');
        this.cursor.className = 'custom-cursor';
        this.cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid var(--color-secondary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.2s ease, opacity 0.2s ease;
            opacity: 0;
        `;
        document.body.appendChild(this.cursor);

        // Événements
        document.addEventListener('mousemove', (e) => this.move(e));
        document.addEventListener('mouseenter', () => this.show());
        document.addEventListener('mouseleave', () => this.hide());

        // Effets sur les liens et boutons
        const interactiveElements = document.querySelectorAll('a, button, .btn');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => this.expand());
            el.addEventListener('mouseleave', () => this.contract());
        });
    }

    move(e) {
        this.cursor.style.left = e.clientX - 10 + 'px';
        this.cursor.style.top = e.clientY - 10 + 'px';
    }

    show() {
        this.cursor.style.opacity = '1';
    }

    hide() {
        this.cursor.style.opacity = '0';
    }

    expand() {
        this.cursor.style.transform = 'scale(1.5)';
        this.cursor.style.backgroundColor = 'rgba(201, 168, 105, 0.1)';
    }

    contract() {
        this.cursor.style.transform = 'scale(1)';
        this.cursor.style.backgroundColor = 'transparent';
    }
}

// ===================================
// PARALLAX EFFECT
// ===================================
class ParallaxEffect {
    constructor() {
        this.init();
    }

    init() {
        const parallaxElements = document.querySelectorAll('.gradient-orb');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.2);
                const yPos = -(scrolled * speed);
                element.style.setProperty('--parallax-y', `${yPos}px`);
            });
        });
    }
}

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialiser la navigation
    new Navigation();

    // Initialiser le bouton scroll to top
    new ScrollToTop();

    // Initialiser les compteurs animés
    DOM.statNumbers.forEach(stat => new AnimatedCounter(stat));

    // Initialiser les barres de progression
    new SkillProgress();

    // Initialiser les animations au scroll
    new ScrollAnimations();

    // Initialiser la validation du formulaire
    new FormValidator(DOM.contactForm);

    // Initialiser l'effet parallax
    new ParallaxEffect();

    // Optionnel : Initialiser le curseur custom (décommenter si souhaité)
    // new CursorFollower();

    // Optionnel : Effet de typing sur le titre (décommenter si souhaité)
    // const heroTitle = document.querySelector('.hero-title');
    // if (heroTitle) {
    //     new TypingEffect(heroTitle, [
    //         'Assistante Comptable',
    //         'Auditeur',
    //         'Expert Comptable'
    //     ]);
    // }

    // Animation de chargement
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

    // Empêcher le clic droit sur les images (optionnel - protection)
    // document.addEventListener('contextmenu', (e) => {
    //     if (e.target.tagName === 'IMG') {
    //         e.preventDefault();
    //     }
    // });

    // Message de bienvenue dans la console
    console.log('%c👋 Bienvenue sur mon portfolio!', 'color: #1a4d2e; font-size: 20px; font-weight: bold;');
    console.log('%cMame Penda Ndiaye - Assistante Comptable', 'color: #c9a869; font-size: 14px;');
    console.log('%c📧 npenda483@gmail.com | 📱 +221 77 859 67 94', 'color: #5a5a5a; font-size: 12px;');
});

// ===================================
// SMOOTH SCROLL POLYFILL FOR OLDER BROWSERS
// ===================================
if (!('scrollBehavior' in document.documentElement.style)) {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================
// Lazy loading des images (si vous ajoutez des images)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===================================
// ACCESSIBILITY IMPROVEMENTS
// ===================================
// Gestion du focus clavier
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ===================================
// EASTER EGG (Optionnel - Fun!)
// ===================================
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiPattern.length);
    
    if (konamiCode.join(',') === konamiPattern.join(',')) {
        // Easter egg activé!
        document.body.style.animation = 'rainbow 2s infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
        
        console.log('🎉 Code Konami activé! Vous avez trouvé l\'easter egg!');
    }
});

// ===================================
// EXPORT (si module)
// ===================================
// export { Navigation, ScrollToTop, AnimatedCounter, SkillProgress, ScrollAnimations, FormValidator };
