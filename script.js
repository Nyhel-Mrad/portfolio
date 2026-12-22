const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            isDarkMode: false, // État du mode nuit
            isSubmitting: false,
            form: {
                nom: '',
                email: '',
                message: ''
            },
            // Tes projets dynamiques
            projets: [
                {
                    id: 1,
                    titre: "Détection de Spam (IA / NLP)",
                    categorie: "IA & Data",
                    badgeClass: "bg-danger",
                    description: "Application Web détectant les e-mails/SMS indésirables grâce à un modèle Machine Learning (Naive Bayes) et NLP, intégrée via une API Flask.",
                    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=500",
                    technologies: ["Python", "Flask", "Scikit-Learn", "NLP", "HTML/CSS"],
                    lien: "#"
                },
                {
                    id: 2,
                    titre: "Réservation d'Hôtel",
                    categorie: "Fullstack",
                    badgeClass: "bg-primary",
                    description: "Plateforme web complète permettant la recherche de chambres, la gestion des disponibilités et les réservations en ligne.",
                    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500",
                    technologies: ["Vue.js", "PHP", "MySQL", "Bootstrap 5"],
                    lien: "#"
                },
                {
                    id: 3,
                    titre: "Agence de Voyage",
                    categorie: "Front-End",
                    badgeClass: "bg-info text-dark",
                    description: "Interface interactive proposant des circuits touristiques avec animations fluides Swiper.js et filtres de recherche.",
                    image: "Capture.PNG",
                    technologies: ["HTML5", "CSS3", "JavaScript", "Swiper.js"],
                    lien: "#"
                },
                {
                    id: 4,
                    titre: "E-Commerce Scrunchies",
                    categorie: "E-Commerce",
                    badgeClass: "bg-warning text-dark",
                    description: "Boutique en ligne moderne pour la vente d'accessoires avec panier d'achat dynamique.",
                    image: "NyLittlescrunchies.PNG",
                    technologies: ["JavaScript", "Bootstrap", "Local Storage"],
                    lien: "#"
                },
                {
                    id: 5,
                    titre: "Mini Chat Temps Réel",
                    categorie: "Fullstack",
                    badgeClass: "bg-primary",
                    description: "Application de messagerie instantanée permettant l'échange sécurisé de messages stockés en base de données.",
                    image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=500",
                    technologies: ["PHP 8", "MySQL", "AJAX", "Bootstrap"],
                    lien: "#"
                }
            ]
        };
    },
    methods: {
        // Basculer entre Mode Nuit et Mode Clair
        toggleDarkMode() {
            this.isDarkMode = !this.isDarkMode;
            if (this.isDarkMode) {
                document.body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
            } else {
                document.body.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light');
            }
        },
        initRevealAnimations() {
            const sections = document.querySelectorAll('.reveal-section');
            if (!sections.length) return;

            if ('IntersectionObserver' in window) {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.15 });

                sections.forEach((section) => observer.observe(section));
            } else {
                sections.forEach((section) => section.classList.add('is-visible'));
            }
        },
        initSwiper() {
            const swiperElement = document.querySelector('.mySwiper');
            if (!swiperElement || typeof window.Swiper !== 'function') return;

            new window.Swiper('.mySwiper', {
                slidesPerView: 1,
                spaceBetween: 25,
                loop: true,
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
            setTimeout(() => {
                alert(`Merci ${this.form.nom}, votre message a été envoyé avec succès !`);
                this.form.nom = '';
                this.form.email = '';
                this.form.message = '';
                this.isSubmitting = false;
            }, 1500);
        }
    },
    mounted() {
        // 1. Vérifier si l'utilisateur avait déjà activé le mode nuit
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            this.isDarkMode = true;
            document.body.classList.add('dark-theme');
        }

        // 2. Initialisation des animations et du carrousel
        this.$nextTick(() => {
            this.initRevealAnimations();
            this.initSwiper();
        });
    }
});

// Relier Vue à la div #app
app.mount('#app');

// Scroll fluide
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId !== "#") {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});