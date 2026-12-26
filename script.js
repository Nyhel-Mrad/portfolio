const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            isDarkMode: false,
            isSubmitting: false,
            contactSent: false,
            sentName: '',
            form: {
                nom: '',
                email: '',
                message: ''
            },
            navLinks: [
                { label: 'Accueil', target: 'home' },
                { label: 'À propos', target: 'about' },
                { label: 'Projets', target: 'projects' },
                { label: 'Compétences', target: 'skills' },
                { label: 'Parcours', target: 'resume' },
                { label: 'Contact', target: 'contact' }
            ],
            qualities: ['Capacité d\'adaptation', 'Esprit analytique'],
            resume: [
                { label: 'Formation', value: 'ISET Bizerte (L2 - DSI)' },
                { label: 'Spécialité', value: 'Développement Web & IA' },
                { label: 'Localisation', value: 'Bizerte, Tunisie' },
                { label: 'Langues', value: 'Arabe, Français, Anglais' }
            ],
            skills: [
                { icon: 'bi-code-slash', title: 'Front-End', items: 'Vue.js, JavaScript (ES6+), HTML5, CSS3, Bootstrap 5' },
                { icon: 'bi-server', title: 'Back-End & BDD', items: 'PHP, Python (Flask), MySQL, SQL' },
                { icon: 'bi-robot', title: 'IA & Data', items: 'NLP, Scikit-Learn, Naive Bayes, Pandas' },
                { icon: 'bi-gear', title: 'Outils', items: 'Git, GitHub, Figma, VS Code' }
            ],
            parcours: [
                {
                    date: '2024 - Présent',
                    title: 'Licence en Technologies de l\'Informatique (DSI)',
                    description: 'Institut Supérieur des Études Technologiques de Bizerte (ISET Bizerte).'
                },
                {
                    date: '2023 - 2024',
                    title: 'Baccalauréat Scientifique',
                    description: 'Obtention du diplôme - Lycée Bizerte.'
                }
            ],
            socials: [
                { label: 'LinkedIn', icon: 'bi bi-linkedin', url: 'https://linkedin.com/in/' },
                { label: 'GitHub', icon: 'bi bi-github', url: 'https://github.com/' },
                { label: 'Email', icon: 'bi bi-envelope-fill', url: 'mailto:nihel@example.com' }
            ],
            projets: [
                {
                    id: 1,
                    titre: 'Détection de Spam (IA / NLP)',
                    categorie: 'IA & Data',
                    badgeClass: 'bg-danger',
                    description: 'Application Web détectant les e-mails/SMS indésirables grâce à un modèle Machine Learning (Naive Bayes) et NLP, intégrée via une API Flask.',
                    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=500',
                    technologies: ['Python', 'Flask', 'Scikit-Learn', 'NLP', 'HTML/CSS'],
                    lien: '#'
                },
                {
                    id: 2,
                    titre: 'Réservation d\'Hôtel',
                    categorie: 'Fullstack',
                    badgeClass: 'bg-primary',
                    description: 'Plateforme web complète permettant la recherche de chambres, la gestion des disponibilités et les réservations en ligne.',
                    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500',
                    technologies: ['Vue.js', 'PHP', 'MySQL', 'Bootstrap 5'],
                    lien: '#'
                },
                {
                    id: 3,
                    titre: 'Agence de Voyage',
                    categorie: 'Front-End',
                    badgeClass: 'bg-info text-dark',
                    description: 'Interface interactive proposant des circuits touristiques avec animations fluides Swiper.js et filtres de recherche.',
                    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500',
                    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Swiper.js'],
                    lien: '#'
                },
                {
                    id: 4,
                    titre: 'E-Commerce Scrunchies',
                    categorie: 'E-Commerce',
                    badgeClass: 'bg-warning text-dark',
                    description: 'Boutique en ligne moderne pour la vente d\'accessoires avec panier d\'achat dynamique.',
                    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500',
                    technologies: ['JavaScript', 'Bootstrap', 'Local Storage'],
                    lien: '#'
                },
                {
                    id: 5,
                    titre: 'Mini Chat Temps Réel',
                    categorie: 'Fullstack',
                    badgeClass: 'bg-primary',
                    description: 'Application de messagerie instantanée permettant l\'échange sécurisé de messages stockés en base de données.',
                    image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=500',
                    technologies: ['PHP 8', 'MySQL', 'AJAX', 'Bootstrap'],
                    lien: '#'
                }
            ],
            swiper: null,
            revealObserver: null,
            timers: []
        };
    },
    methods: {
        readStoredTheme() {
            try {
                return localStorage.getItem('theme');
            } catch (e) {
                return null;
            }
        },
        storeTheme(theme) {
            try {
                localStorage.setItem('theme', theme);
            } catch (e) {
                return;
            }
        },
        applyTheme(isDark) {
            this.isDarkMode = isDark;
            document.body.classList.toggle('dark-theme', isDark);
            document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
            this.storeTheme(isDark ? 'dark' : 'light');
        },
        toggleTheme() {
            this.applyTheme(!this.isDarkMode);
        },
        scrollTo(target) {
            const element = document.getElementById(target);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
            const nav = document.getElementById('navbarNav');
            if (nav && nav.classList.contains('show') && window.bootstrap) {
                window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
            }
        },
        initRevealAnimations() {
            const sections = document.querySelectorAll('.reveal-section');
            if (!sections.length) return;

            if (!('IntersectionObserver' in window)) {
                sections.forEach((section) => section.classList.add('is-visible'));
                return;
            }

            this.revealObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.15 });

            sections.forEach((section) => this.revealObserver.observe(section));
        },
        initSwiper() {
            if (typeof window.Swiper !== 'function') return;

            this.swiper = new window.Swiper('.mySwiper', {
                slidesPerView: 1,
                spaceBetween: 25,
                loop: true,
                observer: true,
                observeParents: true,
                pagination: { el: '.swiper-pagination', clickable: true },
                navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
                breakpoints: {
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 3 }
                }
            });
        },
        submitContact() {
            this.isSubmitting = true;
            this.contactSent = false;
            this.sentName = this.form.nom;

            this.timers.push(setTimeout(() => {
                this.form.nom = '';
                this.form.email = '';
                this.form.message = '';
                this.isSubmitting = false;
                this.contactSent = true;
                this.timers.push(setTimeout(() => {
                    this.contactSent = false;
                }, 5000));
            }, 900));
        }
    },
    mounted() {
        const savedTheme = this.readStoredTheme();
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;

        document.body.classList.toggle('dark-theme', isDark);
        document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');
        this.isDarkMode = isDark;

        this.$nextTick(() => {
            this.initRevealAnimations();
            this.initSwiper();
        });
    },
    beforeUnmount() {
        if (this.revealObserver) this.revealObserver.disconnect();
        if (this.swiper) this.swiper.destroy(true, true);
        this.timers.forEach(clearTimeout);
    }
});

app.mount('#app');
