// ==========================================================================
// script.js — Ghoummach Abdelilah Portfolio
// Version complète, accessible (WCAG 2.1 AA) et optimisée
// Inclut l'effet Pond Ripple doux sur la home page
// ==========================================================================

'use strict';

// ==========================================================================
// 1. TRADUCTIONS
// ==========================================================================
const translations = {
    en: {
        tagline: "Full Stack Developer & Freelancer",
        nav_home: "Home", nav_about: "About", nav_skills: "Skills",
        nav_projects: "Projects", nav_contact: "Contact", nav_cards: "Digital Cards",
        view_cards: "Digital Cards",
        hero_pretitle: "Full Stack Developer",
        hero_title1: "Building", hero_title2: "Digital", hero_title3: "Solutions",
        hero_title4: "with", hero_title5: "Code", hero_title6: "Creativity",
        hero_subtitle: "I specialize in building modern and responsive websites using HTML, CSS, JavaScript, Laravel, and React.",
        download_cv: "Download My CV",
        our_offer: "My Offer", contact_me: "Contact Me",
        scroll_down: "Scroll Down",
        about_subtitle: "Get to Know Me", about_title1: "About", about_title2: "Me",
        about_intro: "I'm a full-stack developer focused on building useful web projects with modern technologies.",
        about_bio: "My journey in programming started with C++, and I've since expanded my expertise to include modern web technologies. I specialize in both backend (PHP/Laravel, Python, Express.js) and frontend (React, Next.js) development.",
        personal_details: "Personal Details",
        full_name: "Full Name:", email: "Email:", phone: "Phone:", location: "Location:",
        location_value: "Morocco (El Jadida)",
        achievements: "Achievements",
        achievement1: "5+ Projects Completed", achievement2: "15+ Happy Clients",
        achievement3: "Full Stack Certification", achievement4: "Open Source Contributor",
        quote_text: "\"Code is like humor. When you have to explain it, it's bad.\"",
        skills_subtitle: "What I Offer", skills_title1: "Technical", skills_title2: "Skills",
        prog_languages: "Programming Languages", frontend: "Frontend",
        backend: "Backend & Frameworks", databases: "Databases:",
        tools: "Tools & Version Control", spoken_languages: "Languages:",
        arabic: "Arabic", native: "Native", french: "French", fluent: "Fluent",
        english: "English", professional: "Professional",
        portfolio_subtitle: "Recent Work",
        portfolio_title1: "Featured", portfolio_title2: "Projects",
        portfolio_desc: "A selection of my most impactful projects built with modern technologies.",
        all_projects: "All Projects",
        filter_frontend: "Frontend", filter_backend: "Backend", filter_fullstack: "Full Stack",
        napoli_title: "Cake Napoli",
        napoli_desc: "Modern and responsive cake & coffee shop website with elegant UI design",
        napoli_category: "Restaurant Website", napoli_btn: "Visit Website",
        cafe_title: "Café Napoli",
        cafe_desc: "Modern and responsive café restaurant website with elegant UI design",
        project_brahim_title: "Brahim BlankDigi Portfolio",
        project_brahim_desc: "Personal portfolio website built with HTML, CSS and JavaScript.",
        project1_title: "Personal Portfolio for Designer",
        project1_desc: "Design and development of a portfolio website in HTML, CSS and JavaScript.",
        project2_title: "Construction Project Portfolio",
        project2_desc: "Showcasing completed projects with detailed plans and real-time updates.",
        project4_title: "Task Management App",
        project4_desc: "Collaborative tool with real-time updates",
        view_details: "View Details",
        category_frontend: "Frontend", category_backend: "Backend", category_fullstack: "Full Stack",
        see_more: "Want to see more of my work?", view_github: "View GitHub Profile",
        testimonials_subtitle: "Client Feedback", testimonials_title: "Testimonials",
        testimonial1_text: "Ghoummach delivered an outstanding personal portfolio for me. His technical skills, creativity, and attention to detail exceeded my expectations.",
        testimonial2_text: "Working with Ghoummach on our inventory system was a great experience. His knowledge of Laravel and database optimization helped us build a robust solution.",
        motion_designer: "Motion Designer", tech_lead: "Tech Lead",
        digital_cards_subtitle: "NFC Digital Business Cards",
        digital_cards_title1: "Digital", digital_cards_title2: "Business Cards",
        digital_cards_desc: "Modern NFC digital business cards built with HTML, CSS and JavaScript.",
        digital_cards_cta: "Need a custom NFC digital business card for your business?",
        my_digital_card: "View My Digital Business Card",
        visit_card: "Visit Card",
        card_afrah_desc: "Digital business card",
        card_detameb_desc: "Digital business card",
        card_kattan_desc: "Digital business card",
        card_blankdigi_desc: "Digital business card",
        card_follovida_desc: "Digital business card",
        card_baakili_desc: "Furniture store digital card",
        card_naccer_desc: "Technology company digital card",
        card_twins_desc: "E-commerce digital card",
        card_lamkhiar_desc: "Shoe store digital card · Azemmour",
        card_doukala_desc: "Clothing & fashion digital card · Azemmour",
        contact_subtitle: "Let's Connect", contact_title1: "Get In", contact_title2: "Touch",
        contact_desc: "Have a project in mind? I'd love to hear from you.",
        contact_info: "Contact Information",
        phone_label: "Phone", email_label: "Email", location_label: "Location",
        availability: "Availability",
        availability_text: "Currently accepting freelance projects. Typical response time: 24 hours.",
        send_message: "Send Me a Message",
        form_desc: "Fill out the form below and I'll get back to you as soon as possible.",
        your_name: "Your Name", your_email: "Email Address",
        your_phone: "Phone Number", your_message: "Your Message",
        send_btn: "Send Message",
        footer_tagline: "Full Stack Developer",
        footer_text: "Building robust web applications with modern technologies.",
        quick_links: "Quick Links", services: "Services",
        service1: "Web Development", service2: "Full Stack Applications",
        service3: "API Development", service4: "Database Design",
        service5: "Frontend Development",
        connect: "Connect", all_rights: "All rights reserved.",
        privacy: "Privacy Policy", terms: "Terms of Service",
        success_message: "Thank you! Your message has been sent successfully.",
        error_required: "This field is required.",
        error_email: "Please enter a valid email address.",
        error_phone: "Please enter a valid 10-digit phone number.",
        error_message: "Message must be at least 5 characters.",
        sending: "Sending...",
        error_send: "Failed to send message. Please try again.",
        menu_open: "Open menu", menu_close: "Close menu",
        chatbot_toggle: "Ask me", chatbot_title: "AI Assistant",
        chatbot_online: "Online · Replies instantly",
        chatbot_placeholder: "Ask me about my work...",
        chatbot_hint: "Answers are based only on Ghoummach's profile.",
        chatbot_open: "Open assistant", chatbot_close: "Close assistant",
        chatbot_region: "Virtual assistant", chatbot_questions: "Suggested questions",
        chatbot_question: "Your question", chatbot_send: "Send message", chatbot_typing: "Assistant is typing",
        chatbot_greeting: "👋 Hi! I'm Ghoummach's AI assistant. Ask me about his skills, projects, or how to contact him.",
        chatbot_fallback: "I don't have specific information about that. Try asking about skills, projects, contact details, or availability.",
        page_title: "Ghoummach Abdelilah | Full Stack Developer"
    },
    fr: {
        tagline: "Développeur Full Stack & Freelance",
        nav_home: "Accueil", nav_about: "À propos", nav_skills: "Compétences",
        nav_projects: "Projets", nav_contact: "Contact", nav_cards: "Cartes Numériques",
        view_cards: "Cartes Numériques",
        hero_pretitle: "Développeur Full Stack",
        hero_title1: "Créer", hero_title2: "Des", hero_title3: "Solutions",
        hero_title4: "avec", hero_title5: "Code", hero_title6: "Créativité",
        hero_subtitle: "Je suis spécialisé dans la création de sites web modernes et responsives en utilisant HTML, CSS, JavaScript, Laravel et React.",
        download_cv: "Télécharger mon CV",
        our_offer: "Mon Offre", contact_me: "Me Contacter",
        scroll_down: "Défiler",
        about_subtitle: "Apprenez à me connaître", about_title1: "À propos", about_title2: "de moi",
        about_intro: "Je suis un développeur full-stack passionné, axé sur la création de projets web utiles avec des technologies modernes.",
        about_bio: "Mon parcours en programmation a commencé avec le C++, et j'ai depuis élargi mon expertise aux technologies web modernes. Je me spécialise à la fois dans le backend (PHP/Laravel, Python, Express.js) et le frontend (React, Next.js).",
        personal_details: "Détails Personnels",
        full_name: "Nom Complet :", email: "Email :", phone: "Téléphone :", location: "Localisation :",
        location_value: "Maroc (El Jadida)",
        achievements: "Réalisations",
        achievement1: "5+ Projets Réalisés", achievement2: "15+ Clients Satisfaits",
        achievement3: "Certification Full Stack", achievement4: "Contributeur Open Source",
        quote_text: "\"Le code est comme l'humour. Quand on doit l'expliquer, c'est mauvais.\"",
        skills_subtitle: "Ce que j'offre", skills_title1: "Compétences", skills_title2: "Techniques",
        prog_languages: "Langages de Programmation", frontend: "Frontend",
        backend: "Backend & Frameworks", databases: "Bases de données :",
        tools: "Outils & Gestion de Versions", spoken_languages: "Langues :",
        arabic: "Arabe", native: "Natif", french: "Français", fluent: "Courant",
        english: "Anglais", professional: "Professionnel",
        portfolio_subtitle: "Travaux Récents",
        portfolio_title1: "Projets", portfolio_title2: "Vedettes",
        portfolio_desc: "Une sélection de mes projets les plus impactants réalisés avec des technologies modernes.",
        all_projects: "Tous les Projets",
        filter_frontend: "Frontend", filter_backend: "Backend", filter_fullstack: "Full Stack",
        napoli_title: "Café Napoli",
        napoli_desc: "Site web moderne et responsive pour une pâtisserie-café avec un design UI élégant",
        napoli_category: "Site de Pâtisserie", napoli_btn: "Visiter le Site",
        cafe_title: "Café Napoli",
        cafe_desc: "Site web moderne et responsive pour un café-restaurant avec un design UI élégant",
        project_brahim_title: "Portfolio de Brahim BlankDigi",
        project_brahim_desc: "Site portfolio personnel conçu en HTML, CSS et JavaScript.",
        project1_title: "Portfolio Personnel pour Designer",
        project1_desc: "Conception et développement d'un site portfolio en HTML, CSS et JavaScript.",
        project2_title: "Portfolio de Projet de Construction",
        project2_desc: "Présentation des projets réalisés avec des plans détaillés et mises à jour en temps réel.",
        project4_title: "Application de Gestion de Tâches",
        project4_desc: "Outil collaboratif avec mises à jour en temps réel",
        view_details: "Voir Détails",
        category_frontend: "Frontend", category_backend: "Backend", category_fullstack: "Full Stack",
        see_more: "Vous voulez voir plus de mon travail ?", view_github: "Voir Profil GitHub",
        testimonials_subtitle: "Avis Clients", testimonials_title: "Témoignages",
        testimonial1_text: "Ghoummach a livré un portfolio personnel exceptionnel pour moi. Ses compétences techniques, sa créativité et son souci du détail ont dépassé mes attentes.",
        testimonial2_text: "Travailler avec Ghoummach sur notre système d'inventaire a été une excellente expérience. Sa connaissance de Laravel et l'optimisation des bases de données nous ont aidés à construire une solution robuste.",
        motion_designer: "Motion Designer", tech_lead: "Lead Technique",
        digital_cards_subtitle: "Cartes de Visite Numériques NFC",
        digital_cards_title1: "Cartes de", digital_cards_title2: "Visite Numériques",
        digital_cards_desc: "Cartes de visite numériques NFC modernes conçues en HTML, CSS et JavaScript.",
        digital_cards_cta: "Besoin d'une carte de visite numérique NFC personnalisée ?",
        my_digital_card: "Voir ma carte de visite numérique",
        visit_card: "Visiter la Carte",
        card_afrah_desc: "Carte de visite numérique",
        card_detameb_desc: "Carte de visite numérique",
        card_kattan_desc: "Carte de visite numérique",
        card_blankdigi_desc: "Carte de visite numérique",
        card_follovida_desc: "Carte de visite numérique",
        card_baakili_desc: "Carte de visite magasin de meubles",
        card_naccer_desc: "Carte de visite entreprise tech",
        card_twins_desc: "Carte de visite e-commerce",
        card_lamkhiar_desc: "Carte de visite magasin de chaussures · Azemmour",
        card_doukala_desc: "Carte de visite mode & vêtements · Azemmour",
        contact_subtitle: "Connectons-nous", contact_title1: "Contactez", contact_title2: "-moi",
        contact_desc: "Vous avez un projet en tête ? J'aimerais avoir de vos nouvelles.",
        contact_info: "Informations de Contact",
        phone_label: "Téléphone", email_label: "Email", location_label: "Localisation",
        availability: "Disponibilité",
        availability_text: "Actuellement disponible pour des projets freelance. Temps de réponse typique : 24 heures.",
        send_message: "Envoyez-moi un message",
        form_desc: "Remplissez le formulaire ci-dessous et je vous répondrai dès que possible.",
        your_name: "Votre Nom", your_email: "Adresse Email",
        your_phone: "Numéro de Téléphone", your_message: "Votre Message",
        send_btn: "Envoyer le Message",
        footer_tagline: "Développeur Full Stack",
        footer_text: "Création d'applications web robustes avec des technologies modernes.",
        quick_links: "Liens Rapides", services: "Services",
        service1: "Développement Web", service2: "Applications Full Stack",
        service3: "Développement d'API", service4: "Conception de Base de Données",
        service5: "Développement Frontend",
        connect: "Connexion", all_rights: "Tous droits réservés.",
        privacy: "Politique de Confidentialité", terms: "Conditions d'Utilisation",
        success_message: "Merci ! Votre message a été envoyé avec succès.",
        error_required: "Ce champ est requis.",
        error_email: "Veuillez entrer une adresse email valide.",
        error_phone: "Veuillez entrer un numéro de téléphone valide à 10 chiffres.",
        error_message: "Le message doit contenir au moins 5 caractères.",
        sending: "Envoi...",
        error_send: "Échec de l'envoi. Veuillez réessayer.",
        menu_open: "Ouvrir le menu", menu_close: "Fermer le menu",
        chatbot_toggle: "Posez-moi une question", chatbot_title: "Assistant IA",
        chatbot_online: "En ligne · Répond instantanément",
        chatbot_placeholder: "Posez une question sur mon travail...",
        chatbot_hint: "Réponses basées uniquement sur le profil de Ghoummach.",
        chatbot_open: "Ouvrir l'assistant", chatbot_close: "Fermer l'assistant",
        chatbot_region: "Assistant virtuel", chatbot_questions: "Questions suggérées",
        chatbot_question: "Votre question", chatbot_send: "Envoyer le message", chatbot_typing: "L’assistant écrit",
        chatbot_greeting: "👋 Bonjour ! Je suis l'assistant IA de Ghoummach. Posez-moi une question sur ses compétences, ses projets ou ses coordonnées.",
        chatbot_fallback: "Je n'ai pas d'information précise à ce sujet. Essayez une question sur les compétences, les projets, les coordonnées ou les disponibilités.",
        page_title: "Ghoummach Abdelilah | Développeur Full Stack"
    }
};

// ==========================================================================
// 2. ÉTAT GLOBAL
// ==========================================================================
let currentLanguage = 'en';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ==========================================================================
// 3. UTILITAIRE DE TRADUCTION
// ==========================================================================
function t(key) {
    return (translations[currentLanguage] && translations[currentLanguage][key]) || key;
}

function switchLanguage(lang) {
    if (!translations[lang]) return;
    currentLanguage = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-btn').forEach(btn => {
        const isActive = btn.dataset.lang === lang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        const value = t(key);
        if (value === key) return;

        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.placeholder = value;
        } else {
            el.textContent = value;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const value = t(el.dataset.i18nPlaceholder);
        if (value !== el.dataset.i18nPlaceholder) el.placeholder = value;
    });

    document.title = t('page_title');
    resetHeroAnimation();

    try { localStorage.setItem('preferredLanguage', lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('portfolio:languagechange', { detail: { language: lang } }));
}

function resetHeroAnimation() {
    if (prefersReducedMotion) return;
    const words = document.querySelectorAll('.word');
    words.forEach(word => {
        word.style.animation = 'none';
        void word.offsetHeight;
        word.style.animation = null;
    });
    requestAnimationFrame(() => {
        words.forEach((word, index) => {
            word.style.animation = `fadeInUp 0.8s ${index * 0.1}s forwards`;
        });
    });
}

// ==========================================================================
// 4. INITIALISATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initLanguageSwitcher();
    initPreloader();
    initNavigation();
    initScrollEffects();
    initRevealAnimations();
    initPortfolioFilter();
    initTestimonialSlider();
    initContactForm();
    initMagneticButtons();
    initBackToTop();
    initSkillBars();
    initDownloadButtons();
    initTypingEffect();
    initEmailJS();
    initParallax();
    setCurrentYear();
    initHeroWordsAnimation();
    initPondRipple();
    initChatbot();
});

// ==========================================================================
// 5. PRELOADER (1s minimum)
// ==========================================================================
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const hide = () => {
        preloader.classList.add('hide');
        setTimeout(() => {
            if (preloader.parentNode) preloader.parentNode.removeChild(preloader);
            const main = document.getElementById('main-content');
            if (main) main.focus({ preventScroll: true });
        }, 600);
    };

    const start = performance.now();
    const ready = () => {
        const elapsed = performance.now() - start;
        setTimeout(hide, Math.max(0, 1000 - elapsed));
    };

    if (document.readyState === 'complete') ready();
    else window.addEventListener('load', ready, { once: true });
}

// ==========================================================================
// 6. LANGUE
// ==========================================================================
function initLanguageSwitcher() {
    let saved = null;
    try { saved = localStorage.getItem('preferredLanguage'); } catch (e) {}

    const browserLang = (navigator.language || 'en').split('-')[0];
    if (saved === 'en' || saved === 'fr') currentLanguage = saved;
    else currentLanguage = browserLang === 'fr' ? 'fr' : 'en';

    switchLanguage(currentLanguage);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => switchLanguage(btn.dataset.lang));
    });
}

// ==========================================================================
// 7. NAVIGATION (focus trap)
// ==========================================================================
function initNavigation() {
    const header = document.querySelector('.header');
    const hamburger = document.querySelector('.hamburger');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!header) return;

    if (hamburger && navList) {
        const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

        const setAria = (open) => {
            hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
            hamburger.setAttribute('aria-label', open ? t('menu_close') : t('menu_open'));
            navList.setAttribute('aria-hidden', open ? 'false' : 'true');
            document.body.classList.toggle('menu-open', open);
        };

        const closeMenu = () => {
            hamburger.classList.remove('active');
            navList.classList.remove('active');
            setAria(false);
        };

        const openMenu = () => {
            hamburger.classList.add('active');
            navList.classList.add('active');
            setAria(true);
            const first = navList.querySelector(focusableSelector);
            if (first) first.focus();
        };

        hamburger.addEventListener('click', () => {
            navList.classList.contains('active') ? closeMenu() : openMenu();
        });

        navList.addEventListener('keydown', (e) => {
            if (!navList.classList.contains('active')) return;
            if (e.key === 'Escape') { closeMenu(); hamburger.focus(); return; }
            if (e.key !== 'Tab') return;

            const focusables = navList.querySelectorAll(focusableSelector);
            if (!focusables.length) return;
            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });

        navLinks.forEach(link => link.addEventListener('click', closeMenu));

        document.addEventListener('click', (e) => {
            if (!navList.classList.contains('active')) return;
            if (!navList.contains(e.target) && !hamburger.contains(e.target)) closeMenu();
        });
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            header.classList.toggle('scrolled', window.scrollY > 50);
            ticking = false;
        });
    }, { passive: true });

    const sections = document.querySelectorAll('section[id]');
    if (sections.length && navLinks.length) {
        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const id = entry.target.id;
                navLinks.forEach(link => {
                    const isActive = link.getAttribute('href') === `#${id}`;
                    link.classList.toggle('active', isActive);
                    if (isActive) link.setAttribute('aria-current', 'page');
                    else link.removeAttribute('aria-current');
                });
            });
        }, { rootMargin: '-40% 0px -55% 0px' });
        sections.forEach(s => navObserver.observe(s));
    }
}

// ==========================================================================
// 8. SCROLL FLUIDE
// ==========================================================================
function initScrollEffects() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href.length < 2) return;
            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();
            const headerHeight = document.querySelector('.header')?.offsetHeight || 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;

            window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });

            target.setAttribute('tabindex', '-1');
            target.focus({ preventScroll: true });
            target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
        });
    });
}

// ==========================================================================
// 9. REVEAL
// ==========================================================================
function initRevealAnimations() {
    if (prefersReducedMotion) {
        document.querySelectorAll('.reveal-section, .reveal-child, .reveal-left, .reveal-right, .reveal-scale, .fade-in')
            .forEach(el => el.classList.add('visible'));
        return;
    }

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal-section, .reveal-child, .reveal-left, .reveal-right, .reveal-scale, .fade-in')
        .forEach(el => revealObserver.observe(el));
}

// ==========================================================================
// 10. PORTFOLIO FILTER
// ==========================================================================
function initPortfolioFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!filterBtns.length) return;

    const applyFilter = (filter) => {
        document.querySelectorAll('.project-card').forEach(card => {
            const match = filter === 'all' || card.dataset.category === filter;
            card.hidden = !match;
            card.setAttribute('aria-hidden', match ? 'false' : 'true');
        });
    };

    filterBtns.forEach(btn => {
        btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            applyFilter(btn.dataset.filter);
        });
    });

    document.addEventListener('portfolio:loaded', () => {
        const active = document.querySelector('.filter-btn.active');
        applyFilter(active ? active.dataset.filter : 'all');
    });
}

// ==========================================================================
// 11. TESTIMONIAL SLIDER
// ==========================================================================
function initTestimonialSlider() {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    if (!cards.length) return;

    let current = 0;
    let interval = null;
    const delay = 5000;

    const show = (index) => {
        const safe = (index + cards.length) % cards.length;
        cards.forEach((c, i) => {
            const active = i === safe;
            c.classList.toggle('active', active);
            c.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        dots.forEach((d, i) => {
            const active = i === safe;
            d.classList.toggle('active', active);
            d.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        current = safe;
    };

    const stop = () => { if (interval) { clearInterval(interval); interval = null; } };
    const start = () => {
        if (prefersReducedMotion) return;
        stop();
        interval = setInterval(() => show(current + 1), delay);
    };

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => { stop(); show(i); start(); });
        dot.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dot.click(); }
        });
    });

    const slider = document.querySelector('.testimonial-slider');
    if (slider) {
        slider.addEventListener('mouseenter', stop);
        slider.addEventListener('mouseleave', start);
        slider.addEventListener('focusin', stop);
        slider.addEventListener('focusout', start);
    }

    show(0);
    start();
}

// ==========================================================================
// 12. FORMULAIRE
// ==========================================================================
function initContactForm() {
    const form = document.getElementById('form');
    if (!form) return;

    const fields = {
        fullname: { required: true },
        email: { required: true, validate: (v) => /\S+@\S+\.\S+/.test(v), message: 'error_email' },
        phone: { required: true, validate: (v) => /^\d{10}$/.test(v), message: 'error_phone' },
        message: { required: true, validate: (v) => v.length >= 5, message: 'error_message' }
    };

    const setError = (id, key) => {
        const field = document.getElementById(id);
        if (!field) return;
        const group = field.closest('.form-group');
        if (!group) return;

        group.classList.add('has-error');
        field.setAttribute('aria-invalid', 'true');
        const errId = `${id}-error`;
        field.setAttribute('aria-describedby', errId);

        let err = group.querySelector('.error-message');
        if (!err) {
            err = document.createElement('span');
            err.className = 'error-message';
            err.id = errId;
            err.setAttribute('role', 'alert');
            group.appendChild(err);
        }
        err.textContent = t(key);
    };

    const clearError = (id) => {
        const field = document.getElementById(id);
        if (!field) return;
        const group = field.closest('.form-group');
        if (!group) return;
        group.classList.remove('has-error');
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
        const err = group.querySelector('.error-message');
        if (err) err.textContent = '';
    };

    Object.keys(fields).forEach(id => {
        const field = document.getElementById(id);
        if (!field) return;
        field.addEventListener('input', () => clearError(id));
        field.addEventListener('blur', () => {
            if (!field.value.trim() && fields[id].required) setError(id, 'error_required');
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let firstInvalid = null;

        Object.keys(fields).forEach(id => {
            const cfg = fields[id];
            const field = document.getElementById(id);
            if (!field) return;
            const value = field.value.trim();

            if (cfg.required && !value) {
                setError(id, 'error_required');
                if (!firstInvalid) firstInvalid = field;
            } else if (cfg.validate && !cfg.validate(value)) {
                setError(id, cfg.message);
                if (!firstInvalid) firstInvalid = field;
            } else {
                clearError(id);
            }
        });

        if (firstInvalid) {
            firstInvalid.focus();
            firstInvalid.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalHTML = submitBtn ? submitBtn.innerHTML : '';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span class="btn-text">${t('sending')}</span>`;
        }

        const data = {
            fullname: document.getElementById('fullname')?.value.trim() || '',
            email: document.getElementById('email')?.value.trim() || '',
            phone: document.getElementById('phone')?.value.trim() || '',
            message: document.getElementById('message')?.value.trim() || ''
        };

        const finish = (success) => {
            const msg = document.getElementById('success-msg');
            if (msg) {
                msg.textContent = success ? t('success_message') : t('error_send');
                msg.style.color = success ? 'var(--success)' : 'var(--error)';
                setTimeout(() => { msg.textContent = ''; }, 5000);
            }
            if (submitBtn) { submitBtn.innerHTML = originalHTML; submitBtn.disabled = false; }
            if (success) form.reset();
        };

        if (typeof emailjs !== 'undefined') {
            emailjs.send("service_r79ovdm", "template_7fjbo3n", data)
                .then(() => finish(true))
                .catch(err => { console.error(err); finish(false); });
        } else {
            console.warn('EmailJS not loaded — mode démo');
            finish(true);
        }
    });
}

function initEmailJS() {
    if (typeof emailjs !== 'undefined') {
        try { emailjs.init("G1T_YQFURB82uD9n4"); }
        catch (e) { console.warn('EmailJS init failed', e); }
    }
}

// ==========================================================================
// 13. TÉLÉCHARGEMENT
// ==========================================================================
function initDownloadButtons() {
    const bind = (id, href, filename) => {
        const btn = document.getElementById(id);
        if (!btn) return;
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const a = document.createElement('a');
            a.href = href;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        });
    };
    bind('downloadCV', 'cv.pdf', 'Abdelilah_Ghoummach_CV.pdf');
    bind('downloadOffer', 'offer.pdf', 'Abdelilah_Ghoummach_Offer.pdf');
}

// ==========================================================================
// 14. BOUTONS MAGNÉTIQUES
// ==========================================================================
function initMagneticButtons() {
    if (prefersReducedMotion || window.matchMedia('(hover: none)').matches) return;

    document.querySelectorAll('.magnetic').forEach(btn => {
        let raf = null;
        btn.addEventListener('mousemove', (e) => {
            if (raf) return;
            raf = requestAnimationFrame(() => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const dx = ((x - rect.width / 2) / (rect.width / 2)) * 8;
                const dy = ((y - rect.height / 2) / (rect.height / 2)) * 8;
                btn.style.transform = `translate(${dx}px, ${dy}px)`;
                raf = null;
            });
        });
        btn.addEventListener('mouseleave', () => {
            if (raf) { cancelAnimationFrame(raf); raf = null; }
            btn.style.transform = '';
        });
    });
}

// ==========================================================================
// 15. BACK TO TOP
// ==========================================================================
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            const visible = window.scrollY > 500;
            btn.classList.toggle('visible', visible);
            btn.setAttribute('aria-hidden', visible ? 'false' : 'true');
            btn.setAttribute('tabindex', visible ? '0' : '-1');
            ticking = false;
        });
    }, { passive: true });

    btn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        const header = document.querySelector('.logo');
        if (header) header.focus({ preventScroll: true });
    });
}

// ==========================================================================
// 16. SKILL BARS
// ==========================================================================
function initSkillBars() {
    const bars = document.querySelectorAll('.progress, .fill');
    if (!bars.length || prefersReducedMotion) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const bar = entry.target;
            const targetWidth = bar.style.width || getComputedStyle(bar).width;
            bar.style.width = '0';
            requestAnimationFrame(() => {
                setTimeout(() => { bar.style.width = targetWidth; }, 100);
            });
            observer.unobserve(bar);
        });
    }, { threshold: 0.4 });

    bars.forEach(bar => observer.observe(bar));
}

// ==========================================================================
// 17. TYPING EFFECT
// ==========================================================================
function initTypingEffect() {
    const sub = document.querySelector('.hero-subtitle');
    if (!sub || prefersReducedMotion) return;

    const original = sub.dataset.originalText || sub.textContent;
    sub.dataset.originalText = original;
    sub.textContent = '';
    sub.setAttribute('aria-label', original);

    let i = 0;
    const interval = setInterval(() => {
        if (i < original.length) {
            sub.textContent += original.charAt(i);
            i++;
        } else {
            clearInterval(interval);
        }
    }, 25);
}

// ==========================================================================
// 18. HERO WORDS ANIMATION
// ==========================================================================
function initHeroWordsAnimation() {
    if (prefersReducedMotion) return;
    const words = document.querySelectorAll('.hero-title .word');
    words.forEach((word, i) => {
        word.style.opacity = '0';
        word.style.animation = `fadeInUp 0.8s ${0.3 + i * 0.1}s forwards`;
    });
}

// ==========================================================================
// 19. PARALLAX
// ==========================================================================
function initParallax() {
    const hero = document.querySelector('.hero-overlay');
    if (!hero || prefersReducedMotion) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            hero.style.transform = `translate3d(0, ${window.pageYOffset * 0.15}px, 0)`;
            ticking = false;
        });
    }, { passive: true });
}

// ==========================================================================
// 20. ANNÉE
// ==========================================================================
function setCurrentYear() {
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();
}

// ==========================================================================
// 21. KEYFRAMES MANQUANT (fadeInUp)
// ==========================================================================
(function injectKeyframes() {
    if (document.getElementById('injected-keyframes')) return;
    const style = document.createElement('style');
    style.id = 'injected-keyframes';
    style.textContent = `
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
})();

// ==========================================================================
// 22. POND RIPPLE EFFECT — Version smooth & douce pour les yeux
// (DÉCLARATION UNIQUE — l'ancienne version a été supprimée)
// ==========================================================================
function initPondRipple() {
    const canvas = document.getElementById('ripple-canvas');
    const hero = document.getElementById('home');
    if (!canvas || !hero) return;

    if (window.matchMedia('(hover: none)').matches) return;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;
    let isActive = true;

    // ----- Particules d'eau (ondulations douces) -----
    const ripples = [];
    const MAX_RIPPLES = 20;              // Plus nombreuses mais plus discrètes
    const RIPPLE_LIFETIME = 2200;        // Durée de vie longue = plus doux

    // ----- Traînée de la souris -----
    let mouseX = -1000;
    let mouseY = -1000;
    let prevMouseX = -1000;
    let prevMouseY = -1000;
    let lastRippleTime = 0;
    const BASE_INTERVAL = 90;            // ms minimum entre 2 ondulations
    let lastMouseMoveTime = 0;

    // ----- Couleurs terreuses visibles sur le fond crème -----
    const COLORS = [
        { r: 102, g: 114, b: 85 },   // olive
        { r: 169, g: 85,  b: 49 },   // terracotta
        { r: 130, g: 142, b: 106 },  // olive clair
    ];

    // ---- Redimensionnement ----
    function resize() {
        const rect = hero.getBoundingClientRect();
        width = rect.width;
        height = rect.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // ---- Easing sinusoïdal (très doux) ----
    function easeInOutSine(t) {
        return -(Math.cos(Math.PI * t) - 1) / 2;
    }

    // ---- Ajout d'une ondulation (douce) ----
    function addRipple(x, y, speed = 1) {
        const now = performance.now();
        const interval = BASE_INTERVAL / Math.max(0.5, Math.min(2, speed));
        if (now - lastRippleTime < interval) return;
        lastRippleTime = now;

        const color = COLORS[Math.floor(Math.random() * COLORS.length)];

        ripples.push({
            x, y,
            radius: 0,
            maxRadius: 45 + Math.random() * 55,
            startTime: now,
            color,
            intensity: 0.24 + Math.random() * 0.12,
            wobble: Math.random() * Math.PI * 2,     // Pour un effet organique
        });

        if (ripples.length > MAX_RIPPLES) ripples.shift();
        if (!rafId) animate();
    }

    // ---- Animation douce ----
    function animate() {
        ctx.clearRect(0, 0, width, height);

        const now = performance.now();

        for (let i = ripples.length - 1; i >= 0; i--) {
            const r = ripples[i];
            const age = now - r.startTime;
            const progress = age / RIPPLE_LIFETIME;

            if (progress >= 1) {
                ripples.splice(i, 1);
                continue;
            }

            // Easing sinusoïdal = expansion très douce
            const eased = easeInOutSine(progress);
            r.radius = eased * r.maxRadius;

            // Fondu doux : apparaît vite, disparaît lentement
            const fadeIn = Math.min(1, progress * 4);
            const fadeOut = 1 - easeInOutSine(Math.max(0, (progress - 0.3) / 0.7));
            const opacity = r.intensity * fadeIn * fadeOut;

            if (opacity < 0.01) continue;

            // --- Cercle principal : dégradé radial très doux ---
            const gradient = ctx.createRadialGradient(
                r.x, r.y, r.radius * 0.3,
                r.x, r.y, r.radius
            );
            gradient.addColorStop(0, `rgba(${r.color.r}, ${r.color.g}, ${r.color.b}, 0)`);
            gradient.addColorStop(0.6, `rgba(${r.color.r}, ${r.color.g}, ${r.color.b}, ${opacity * 0.7})`);
            gradient.addColorStop(1, `rgba(${r.color.r}, ${r.color.g}, ${r.color.b}, 0)`);

            ctx.beginPath();
            ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            // --- Halo très fin ---
            if (progress < 0.6) {
                const haloOpacity = opacity * 0.7 * (1 - progress / 0.6);
                ctx.beginPath();
                ctx.arc(r.x, r.y, r.radius * 1.1, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(${r.color.r}, ${r.color.g}, ${r.color.b}, ${haloOpacity})`;
                ctx.lineWidth = 1.2;
                ctx.stroke();
            }
        }

        if (ripples.length > 0 && isActive) {
            rafId = requestAnimationFrame(animate);
        } else {
            rafId = null;
        }
    }

    // ---- Gestion souris : interpolation pour éviter les sauts ----
    function handleMouseMove(e) {
        if (!isActive) return;

        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 0 || y < 0 || x > width || y > height) return;

        const dx = x - prevMouseX;
        const dy = y - prevMouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        prevMouseX = x;
        prevMouseY = y;

        const now = performance.now();
        const timeSinceLastMove = now - lastMouseMoveTime;
        lastMouseMoveTime = now;

        if (distance > 30 && timeSinceLastMove < 100) {
            const steps = Math.min(4, Math.floor(distance / 40));
            for (let i = 0; i < steps; i++) {
                const t = i / steps;
                const ix = mouseX + (x - mouseX) * t;
                const iy = mouseY + (y - mouseY) * t;
                addRipple(ix, iy, distance / 30);
            }
        } else {
            addRipple(x, y, 1);
        }

        mouseX = x;
        mouseY = y;
    }

    // ---- Activation / désactivation au scroll ----
    function handleScroll() {
        const heroHeight = hero.offsetHeight;
        const shouldBeActive = window.scrollY < heroHeight - 100;

        if (shouldBeActive !== isActive) {
            isActive = shouldBeActive;
            canvas.classList.toggle('inactive', !isActive);

            if (isActive) {
                resize();
            } else {
                ripples.length = 0;
                if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
                ctx.clearRect(0, 0, width, height);
            }
        }
    }

    // ---- Initialisation ----
    resize();
    isActive = true;
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    hero.addEventListener('mousemove', handleMouseMove, { passive: true });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden && rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
        } else if (!document.hidden && ripples.length > 0 && isActive) {
            animate();
        }
    });
}
// Chatbot FR
// ==========================================================================
// 23. AI CHATBOT — Assistant spécialisé Ghoummach Abdelilah
// Répond uniquement à partir des informations du profil
// ==========================================================================

// ==========================================================================
// 23.1 BASE DE CONNAISSANCES
// ==========================================================================
const CHATBOT_KNOWLEDGE = {
    en: [
        {
            id: 'who',
            keywords: ['who', 'you', 'yourself', 'name', 'about you', 'introduce', 'ghoummach', 'abdelilah'],
            title: 'Who is Ghoummach Abdelilah?',
            answer: "I'm **Ghoummach Abdelilah**, a Full Stack Developer & Freelancer from El Jadida, Morocco. I build modern web projects using C++, Python, PHP/Laravel, and React/Next.js, and I'm passionate about clean code and open source."
        },
        {
            id: 'skills',
            keywords: ['skills', 'technologies', 'tech stack', 'what can you do', 'expertise', 'know', 'stack'],
            title: 'What are your main skills?',
            answer: "My main technical skills:\n\n**Languages:** C++, JavaScript ES2023, PHP, Python\n\n**Frontend:** React, Next.js, Bootstrap, HTML5/CSS3\n\n**Backend:** Laravel, Express.js\n\n**Databases:** MySQL, MongoDB\n\n**Tools:** Git, GitHub\n\n**Languages:** Arabic (native), French (fluent), English (professional)"
        },
        {
            id: 'services',
            keywords: ['services', 'offer', 'what do you do', 'help', 'freelance', 'work with'],
            title: 'What services do you offer?',
            answer: "I offer:\n\n• **Web Development** (frontend + backend)\n• **Full Stack Applications** (Laravel, React, Next.js)\n• **API Development** (REST)\n• **Database Design** (MySQL, MongoDB)\n• **Frontend Development** (React, responsive UI)\n\nI'm currently available for freelance projects."
        },
        {
            id: 'contact',
            keywords: ['contact', 'email', 'phone', 'reach', 'hire', 'available', 'availability', 'call'],
            title: 'How to contact you?',
            answer: "You can reach me through:\n\n📧 **Email:** abdelilahghoummach21@gmail.com\n📍 **Location:** El Jadida, Morocco (Remote friendly)\n\nI typically respond within **24 hours**. I'm currently accepting freelance projects."
        },
        {
            id: 'projects',
            keywords: ['projects', 'portfolio', 'work', 'built', 'made', 'realisations', 'realizations', 'showcase'],
            title: 'What projects have you built?',
            answer: "Some of my featured projects:\n\n• **Brahim BlankDigi Portfolio** — HTML/CSS/JS portfolio\n• **Cake Napoli** — React + Vite restaurant site\n• **Café Napoli** — Modern café website\n• **Chakir Portfolio** — Designer portfolio\n• **Construction Project Portfolio** — React project showcase\n\nYou can see more on the **Portfolio** section or my **GitHub**: github.com/ABDELILAH-GH"
        },
        {
            id: 'digital_cards',
            keywords: ['digital cards', 'nfc', 'business card', 'carte', 'nfc card', 'digital business'],
            title: 'What are your digital business cards?',
            answer: "I create **NFC digital business cards** — modern, tap-to-share cards built with HTML/CSS/JS. Some examples:\n\n• Afrah Salim\n• Detameb\n• Kattan Interiors\n• BlankDigi\n• Follovida\n• Baakili Ameublement\n• Naccer Tech\n• Twins Cat24\n• Lamkhiar Shoes\n• Doukala Shop\n\nNeed a custom card? Contact me!"
        },
        {
            id: 'education',
            keywords: ['education', 'study', 'degree', 'school', 'university', 'certification', 'diploma'],
            title: 'What is your education?',
            answer: "I hold a **Full Stack Certification** and continuously learn through open source contributions and personal projects. My programming journey started with C++ and evolved into full-stack web development."
        },
        {
            id: 'languages',
            keywords: ['language', 'speak', 'french', 'english', 'arabic', 'fluent'],
            title: 'What languages do you speak?',
            answer: "I speak:\n\n• **Arabic** — Native\n• **French** — Fluent\n• **English** — Professional\n\nI can work comfortably in all three languages, written and spoken."
        },
        {
            id: 'pricing',
            keywords: ['price', 'cost', 'rate', 'pricing', 'how much', 'quote', 'budget', 'tarif'],
            title: 'What are your rates?',
            answer: "Rates depend on the project's scope, complexity, and timeline. I offer competitive freelance pricing and can provide a **custom quote** based on your needs. Contact me at abdelilahghoummach21@gmail.com to discuss your project."
        },
        {
            id: 'location',
            keywords: ['location', 'where', 'based', 'country', 'morocco', 'city', 'el jadida', 'remote'],
            title: 'Where are you based?',
            answer: "I'm based in **El Jadida, Morocco** 🇲🇦 and I work both **on-site** and **remotely**. I collaborate with clients worldwide and can adapt to different time zones."
        },
        {
            id: 'freelance',
            keywords: ['freelance', 'available', 'hire you', 'collaborate', 'project', 'start'],
            title: 'Are you available for freelance?',
            answer: "**Yes!** I'm currently accepting freelance projects. Response time is typically **within 24 hours**. You can start a project by contacting me:\n\n📧 abdelilahghoummach21@gmail.com\n📱 +212 713 927 870"
        },
        {
            id: 'github',
            keywords: ['github', 'open source', 'code', 'repository', 'contributions'],
            title: 'What is your GitHub?',
            answer: "My GitHub profile: **github.com/ABDELILAH-GH**\n\nI'm an active **Open Source Contributor** and share most of my projects publicly. Feel free to explore my repositories!"
        },
        {
            id: 'clients',
            keywords: ['clients', 'happy', 'testimonial', 'feedback', 'reviews', 'trust'],
            title: 'What do your clients say?',
            answer: "I have worked with **15+ happy clients**. They especially value my:\n\n• Technical skills\n• Creativity\n• Attention to detail\n• Professionalism\n\nOne testimonial from Chakir Abdelwahed (Motion Designer): *\"Ghoummach delivered an outstanding personal portfolio for me. His technical skills, creativity, and attention to detail exceeded my expectations.\"*"
        }
    ],
    fr: [
        {
            id: 'who',
            keywords: ['qui', 'toi', 'vous', 'présente', 'présentation', 'nom', 'ghoummach', 'abdelilah'],
            title: 'Qui est Ghoummach Abdelilah ?',
            answer: "Je suis **Ghoummach Abdelilah**, développeur Full Stack & Freelance basé à El Jadida, Maroc. Je crée des projets web avec C++, Python, PHP/Laravel et React/Next.js, et je suis passionné par le code propre et l'open source."
        },
        {
            id: 'skills',
            keywords: ['compétences', 'skills', 'technologies', 'stack', 'maîtrise', 'sait faire', 'expertise'],
            title: 'Quelles sont vos compétences ?',
            answer: "Mes compétences techniques principales :\n\n**Langages :** C++, JavaScript ES2023, PHP, Python\n\n**Frontend :** React, Next.js, Bootstrap, HTML5/CSS3\n\n**Backend :** Laravel, Express.js\n\n**Bases de données :** MySQL, MongoDB\n\n**Outils :** Git, GitHub\n\n**Langues :** Arabe (natif), Français (courant), Anglais (professionnel)"
        },
        {
            id: 'services',
            keywords: ['services', 'offre', 'proposez', 'freelance', 'travail', 'aidez'],
            title: 'Quels services proposez-vous ?',
            answer: "Je propose :\n\n• **Développement Web** (frontend + backend)\n• **Applications Full Stack** (Laravel, React, Next.js)\n• **Développement d'API** (REST)\n• **Conception de Base de Données** (MySQL, MongoDB)\n• **Développement Frontend** (React, UI responsive)\n\nJe suis actuellement disponible pour des projets freelance."
        },
        {
            id: 'contact',
            keywords: ['contact', 'email', 'téléphone', 'joindre', 'embaucher', 'disponible', 'disponibilité', 'appeler'],
            title: 'Comment vous contacter ?',
            answer: "Vous pouvez me joindre via :\n\n📧 **Email :** abdelilahghoummach21@gmail.com\n📍 **Localisation :** El Jadida, Maroc (à distance possible)\n\nJe réponds généralement sous **24 heures**. Je suis actuellement disponible pour des projets freelance."
        },
        {
            id: 'projects',
            keywords: ['projets', 'portfolio', 'travaux', 'réalisé', 'réalisations', 'créé', 'construit'],
            title: 'Quels projets avez-vous réalisés ?',
            answer: "Quelques projets phares :\n\n• **Brahim BlankDigi Portfolio** — Portfolio HTML/CSS/JS\n• **Cake Napoli** — Site restaurant React + Vite\n• **Café Napoli** — Site café moderne\n• **Chakir Portfolio** — Portfolio designer\n• **Portfolio de Projet de Construction** — Vitrine React\n\nVoir plus dans la section **Portfolio** ou sur mon **GitHub** : github.com/ABDELILAH-GH"
        },
        {
            id: 'digital_cards',
            keywords: ['cartes', 'digital', 'nfc', 'carte de visite', 'business card'],
            title: 'Quelles sont vos cartes de visite numériques ?',
            answer: "Je crée des **cartes de visite numériques NFC** — modernes et interactives, conçues en HTML/CSS/JS. Quelques exemples :\n\n• Afrah Salim\n• Detameb\n• Kattan Interiors\n• BlankDigi\n• Follovida\n• Baakili Ameublement\n• Naccer Tech\n• Twins Cat24\n• Lamkhiar Shoes\n• Doukala Shop\n\nBesoin d'une carte personnalisée ? Contactez-moi !"
        },
        {
            id: 'education',
            keywords: ['éducation', 'études', 'diplôme', 'école', 'université', 'certification'],
            title: 'Quelle est votre formation ?',
            answer: "Je possède une **Certification Full Stack** et je continue à apprendre en permanence via l'open source et des projets personnels. Mon parcours a commencé avec le C++ et s'est étendu au développement web full-stack."
        },
        {
            id: 'languages',
            keywords: ['langue', 'parlez', 'français', 'anglais', 'arabe', 'courant'],
            title: 'Quelles langues parlez-vous ?',
            answer: "Je parle :\n\n• **Arabe** — Natif\n• **Français** — Courant\n• **Anglais** — Professionnel\n\nJe travaille confortablement dans les trois langues, à l'écrit comme à l'oral."
        },
        {
            id: 'pricing',
            keywords: ['prix', 'tarif', 'coût', 'combien', 'devis', 'budget', 'payer'],
            title: 'Quels sont vos tarifs ?',
            answer: "Les tarifs dépendent de l'ampleur, la complexité et le délai du projet. J'offre des tarifs freelance compétitifs et peux fournir un **devis personnalisé** selon vos besoins. Contactez-moi à abdelilahghoummach21@gmail.com pour discuter."
        },
        {
            id: 'location',
            keywords: ['localisation', 'où', 'basé', 'pays', 'maroc', 'ville', 'el jadida', 'distance', 'remote'],
            title: 'Où êtes-vous basé ?',
            answer: "Je suis basé à **El Jadida, Maroc** 🇲🇦 et je travaille en **présentiel** comme à **distance**. Je collabore avec des clients du monde entier et m'adapte aux différents fuseaux horaires."
        },
        {
            id: 'freelance',
            keywords: ['freelance', 'disponible', 'embaucher', 'collaborer', 'projet', 'commencer'],
            title: 'Êtes-vous disponible pour du freelance ?',
            answer: "**Oui !** Je suis actuellement disponible pour des projets freelance. Mon temps de réponse est généralement de **24 heures**. Pour démarrer un projet :\n\n📧 abdelilahghoummach21@gmail.com\n📱 +212 713 927 870"
        },
        {
            id: 'github',
            keywords: ['github', 'open source', 'code', 'dépôt', 'contributions'],
            title: 'Quel est votre GitHub ?',
            answer: "Mon profil GitHub : **github.com/ABDELILAH-GH**\n\nJe suis un **Contributeur Open Source** actif et je partage la plupart de mes projets publiquement. N'hésitez pas à explorer mes dépôts !"
        },
        {
            id: 'clients',
            keywords: ['clients', 'satisfaits', 'témoignage', 'avis', 'feedback', 'confiance'],
            title: 'Que disent vos clients ?',
            answer: "J'ai accompagné **plus de 15 clients satisfaits**. Ils apprécient particulièrement :\n\n• Mes compétences techniques\n• Ma créativité\n• Mon souci du détail\n• Mon professionnalisme\n\nUn témoignage de Chakir Abdelwahed (Motion Designer) : *\"Ghoummach a livré un portfolio personnel exceptionnel pour moi. Ses compétences techniques, sa créativité et son souci du détail ont dépassé mes attentes.\"*"
        }
    ]
};

// ==========================================================================
// 23.2 INITIALISATION DU CHATBOT
// ==========================================================================
function initChatbot() {
    const container = document.getElementById('chatbot');
    const toggle = document.getElementById('chatbot-toggle');
    const panel = document.getElementById('chatbot-panel');
    const closeBtn = document.getElementById('chatbot-close');
    const messagesEl = document.getElementById('chatbot-messages');
    const suggestionsEl = document.getElementById('chatbot-suggestions');
    const form = document.getElementById('chatbot-form');
    const input = document.getElementById('chatbot-input');

    if (!container || !toggle || !panel) return;

    const focusableSelector = 'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';
    let isOpen = false;
    let hasGreeted = false;
    let languageVersion = 0;
    const responseTimers = new Set();

    // ----- Ouvrir / Fermer -----
    const openChat = () => {
        isOpen = true;
        panel.classList.add('open');
        panel.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', t('chatbot_close') || 'Close assistant');
        document.body.classList.add('chatbot-open');

        if (!hasGreeted) {
            greet();
            hasGreeted = true;
        }

        setTimeout(() => {
            const first = panel.querySelector(focusableSelector);
            if (first) first.focus();
        }, 350);
    };

    const closeChat = () => {
        isOpen = false;
        panel.classList.remove('open');
        panel.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', t('chatbot_open') || 'Open assistant');
        document.body.classList.remove('chatbot-open');
        toggle.focus();
    };

    toggle.addEventListener('click', () => {
        isOpen ? closeChat() : openChat();
    });

    closeBtn.addEventListener('click', closeChat);

    // Escape pour fermer
    panel.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            e.preventDefault();
            closeChat();
        }
    });

    // Focus trap quand ouvert
    panel.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab' || !isOpen) return;
        const focusables = panel.querySelectorAll(focusableSelector);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault(); first.focus();
        }
    });

    // Cacher le badge quand on ouvre pour la 1ère fois
    const badge = toggle.querySelector('.chatbot-badge');

    // ----- Message d'accueil -----
    function greet() {
        const greeting = t('chatbot_greeting') ||
            "👋 Hi! I'm Ghoummach's AI assistant. Ask me about his skills, projects, or how to contact him. Or pick a suggestion below!";
        addMessage('bot', greeting);
        renderSuggestions();
    }

    // ----- Ajouter un message -----
    function addMessage(sender, text, isLoading = false) {
        const msg = document.createElement('div');
        msg.className = `chatbot-message ${sender}`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.setAttribute('aria-hidden', 'true');
        avatar.innerHTML = sender === 'bot' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

        const content = document.createElement('div');
        content.className = 'message-content';

        if (isLoading) {
            content.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
            msg.setAttribute('aria-label', t('chatbot_typing'));
        } else {
            // Support **gras** et sauts de ligne
            content.innerHTML = formatMessage(text);
        }

        msg.appendChild(avatar);
        msg.appendChild(content);
        messagesEl.appendChild(msg);

        // Auto-scroll
        messagesEl.scrollTop = messagesEl.scrollHeight;
        return msg;
    }

    // ----- Formatage markdown léger -----
    function formatMessage(text) {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
    }

    // ----- Afficher les suggestions -----
    function renderSuggestions() {
        suggestionsEl.innerHTML = '';
        const knowledge = CHATBOT_KNOWLEDGE[currentLanguage] || CHATBOT_KNOWLEDGE.en;

        // Afficher 5 suggestions principales
        const featured = knowledge.slice(0, 5);
        featured.forEach(item => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'suggestion-chip';
            chip.textContent = item.title;
            chip.addEventListener('click', () => {
                addMessage('user', item.title);
                showTypingThenAnswer(item.answer);
                // Retirer les chips après sélection
                suggestionsEl.innerHTML = '';
            });
            suggestionsEl.appendChild(chip);
        });
    }

    // ----- Indicateur de frappe puis réponse -----
    function showTypingThenAnswer(answer) {
        const typingMsg = addMessage('bot', '', true);
        const delay = 400 + Math.random() * 400;
        const responseLanguageVersion = languageVersion;

        const timer = setTimeout(() => {
            responseTimers.delete(timer);
            typingMsg.remove();
            if (responseLanguageVersion !== languageVersion) return;
            addMessage('bot', answer);

            // Re-proposer des suggestions après la réponse
            const remaining = (CHATBOT_KNOWLEDGE[currentLanguage] || CHATBOT_KNOWLEDGE.en)
                .filter(item => !answer.includes(item.title));
            if (remaining.length > 0 && suggestionsEl.children.length === 0) {
                const chips = remaining.slice(0, 3);
                chips.forEach(item => {
                    const chip = document.createElement('button');
                    chip.type = 'button';
                    chip.className = 'suggestion-chip';
                    chip.textContent = item.title;
                    chip.addEventListener('click', () => {
                        addMessage('user', item.title);
                        showTypingThenAnswer(item.answer);
                        suggestionsEl.innerHTML = '';
                    });
                    suggestionsEl.appendChild(chip);
                });
            }
        }, delay);
        responseTimers.add(timer);
    }

    // ----- Recherche de la meilleure réponse -----
    function findAnswer(query) {
        const normalized = query
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')  // retire accents
            .trim();

        if (!normalized) return null;

        const knowledge = CHATBOT_KNOWLEDGE[currentLanguage] || CHATBOT_KNOWLEDGE.en;

        // Score chaque entrée
        let bestMatch = null;
        let bestScore = 0;

        knowledge.forEach(item => {
            let score = 0;
            item.keywords.forEach(keyword => {
                const kwNorm = keyword
                    .toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '');

                if (normalized.includes(kwNorm)) {
                    score += kwNorm.length;  // mots plus longs = plus précis
                }
            });

            if (score > bestScore) {
                bestScore = score;
                bestMatch = item;
            }
        });

        return bestScore > 0 ? bestMatch : null;
    }

    // ----- Gestion de la soumission -----
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = input.value.trim();
        if (!query) return;

        addMessage('user', query);
        input.value = '';
        suggestionsEl.innerHTML = '';

        // Recherche la réponse
        const match = findAnswer(query);

        if (match) {
            showTypingThenAnswer(match.answer);
        } else {
            // Fallback intelligent
            showTypingThenAnswer(t('chatbot_fallback') ||
                "I don't have specific information about that. 🤔 Try asking about my **skills**, **experience**, **projects**, **contact info**, or **availability**. You can also pick a suggestion below!"
            );

        }
    });

    // Repartir dans la langue sélectionnée pour éviter de laisser des réponses
    // et suggestions dans l'ancienne langue.
    function updateChatbotLanguage() {
        languageVersion++;
        responseTimers.forEach(timer => clearTimeout(timer));
        responseTimers.clear();
        messagesEl.replaceChildren();
        suggestionsEl.replaceChildren();
        hasGreeted = false;

        container.setAttribute('aria-label', t('chatbot_region'));
        toggle.setAttribute('aria-label', t(isOpen ? 'chatbot_close' : 'chatbot_open'));
        if (closeBtn) closeBtn.setAttribute('aria-label', t('chatbot_close'));
        suggestionsEl.setAttribute('aria-label', t('chatbot_questions'));
        input.placeholder = t('chatbot_placeholder');
        const questionLabel = form.querySelector('label[for="chatbot-input"]');
        if (questionLabel) questionLabel.textContent = t('chatbot_question');
        const sendButton = form.querySelector('.chatbot-send');
        if (sendButton) sendButton.setAttribute('aria-label', t('chatbot_send'));

        if (isOpen) {
            greet();
            hasGreeted = true;
        }
    }

    document.addEventListener('portfolio:languagechange', updateChatbotLanguage);
    updateChatbotLanguage();
}
