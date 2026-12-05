// ============================================
// COSMIC EXPLORER PORTFOLIO - SCRIPT.JS
// Stabilized UI, content and interactions
// ============================================

const skills = [
    { name: 'JavaScript', color: '#F7DF1E', label: 'JS', group: 'interfaces' },
    { name: 'TypeScript', color: '#3178C6', label: 'TS', group: 'interfaces' },
    { name: 'React.js', color: '#61DAFB', label: 'RE', group: 'interfaces' },
    { name: 'Next.js', color: '#FFFFFF', label: 'NX', group: 'interfaces' },
    { name: 'CSS', color: '#1572B6', label: 'CS', group: 'interfaces' },
    { name: 'Tailwind CSS', color: '#06B6D4', label: 'TW', group: 'interfaces' },
    { name: 'Laravel', color: '#FF2D20', label: 'LV', group: 'backend' },
    { name: 'Prisma', color: '#5A67D8', label: 'PR', group: 'backend' },
    { name: 'Neon', color: '#00E599', label: 'NE', group: 'backend' },
    { name: 'PostgreSQL', color: '#336791', label: 'PG', group: 'backend' },
    { name: 'Supabase', color: '#3ECF8E', label: 'SB', group: 'backend' },
    { name: 'React Native', color: '#61DAFB', label: 'RN', group: 'mobile' },
    { name: 'VBA', color: '#217346', label: 'VB', group: 'mobile' },
    { name: 'Codex / Ingénierie agentique', color: '#10A37F', label: 'CX', group: 'mobile' }
];

const skillGroups = ['interfaces', 'backend', 'mobile'];

const uiContent = {
    fr: {
        metaTitle: 'Mael Kahilu - Développeur Produit & Agentique | Portfolio',
        metaDescription: 'Portfolio de Mael Kahilu, développeur produit et agentique. Découvrez mes produits web et mobile, mes compétences full-stack et ma façon de travailler avec Codex.',
        accessibility: {
            skip: 'Aller au contenu principal'
        },
        loader: {
            text: "Exploration de l'univers..."
        },
        nav: {
            home: 'Accueil',
            about: 'À propos',
            collaboration: 'Collaboration',
            skills: 'Compétences',
            projects: 'Projets',
            contact: 'Contact',
            mobileLabel: 'Ouvrir le menu',
            mobileCloseLabel: 'Fermer le menu',
            languageLabel: 'Changer la langue'
        },
        hero: {
            kicker: 'Développeur',
            description: "Je transforme des besoins concrets en produits web et mobile fiables, en combinant vision produit, développement full-stack et ingénierie agentique avec Codex.",
            pill1: 'Disponible pour missions produit',
            pill2: 'Workflows agentiques avec Codex',
            pill3: 'Web, mobile et full-stack',
            ctaProjects: 'Explorer mes projets',
            ctaContact: 'Parler de mon projet',
            scroll: 'Faire défiler pour explorer',
            rotatingWords: ['Produit', 'Agentique', 'Full-stack', 'Mobile']
        },
        about: {
            titleAccent: 'À propos',
            titleRest: 'de moi',
            subtitle: 'Développeur produit & agentique',
            text1: "Avec 4 ans d'expérience, je conçois des produits web et mobile de bout en bout, de l'expérience utilisateur aux données. J'allie développement full-stack, vision produit et compréhension des usages pour livrer des solutions utiles, fiables et prêtes à évoluer.",
            text2: "J'utilise Codex comme partenaire d'ingénierie pour analyser, découper, générer, relire, tester et déboguer plus efficacement. Je garde la responsabilité des choix techniques et de la validation finale afin que l'IA accélère la qualité sans remplacer le jugement humain.",
            stats: {
                experience: "Ans d'expérience",
                projects: 'Projets réalisés',
                tech: 'Technologies utilisées'
            }
        },
        collaboration: {
            titleAccent: 'Pourquoi',
            titleRest: 'travailler avec moi',
            intro: "J’aime travailler avec des équipes qui veulent transformer une bonne idée en produit clair, crédible et agréable à utiliser.",
            cards: [
                {
                    kicker: 'Étape 01 · Cadrage',
                    title: 'Comprendre avant de construire',
                    text: "Je transforme le besoin en parcours, priorités et critères de validation afin que l’équipe sache précisément ce qui doit être livré.",
                    proof: 'Méthode appliquée sur ELIMU et Presence Plus'
                },
                {
                    kicker: 'Étape 02 · Construction',
                    title: 'Relier interface, logique et données',
                    text: "Je construis le produit de bout en bout, avec des choix techniques lisibles, des états fiables et des validations régulières avec l’équipe.",
                    proof: 'Produit, interface et données réunis dans Identity Pro'
                },
                {
                    kicker: 'Étape 03 · Livraison',
                    title: 'Valider, documenter et faire évoluer',
                    text: "Je vérifie les parcours importants, prépare la mise en ligne et laisse une base compréhensible pour poursuivre le produit sans dépendance inutile.",
                    proof: 'Livraison, tests et déploiement documentés'
                }
            ],
            availableKicker: 'Disponible pour',
            availableTitle: 'Missions produit, collaborations et renfort technique',
            tags: [
                'Produit web full-stack',
                'App mobile React Native',
                'Prototype produit',
                'Workflow agentique',
                "Renfort d'équipe technique"
            ],
            note: 'Si tu cherches un développeur capable de relier produit, code et IA avec méthode, responsabilité et esprit d’équipe, on peut en parler.'
        },
        skills: {
            titlePrefix: 'Mes',
            titleAccent: 'compétences',
            groups: {
                interfaces: {
                    title: 'Interfaces produit',
                    description: 'Expériences web lisibles, responsives et maintenables.'
                },
                backend: {
                    title: 'Backend & données',
                    description: 'Modèles métier, APIs et données prêtes à évoluer.'
                },
                mobile: {
                    title: 'Mobile & automatisation',
                    description: 'Applications mobiles et workflows accélérés avec l’IA.'
                }
            }
        },
        projects: {
            titlePrefix: 'Mes',
            titleAccent: 'projets',
            intro: 'Une sélection de produits web et mobile qui montre comment je transforme un besoin concret en expérience utile, architecture fiable et solution prête à évoluer.',
            selection: 'Sélection de réalisations',
            pagination: 'Navigation entre les projets',
            directoryKicker: 'Index des réalisations',
            directoryTitle: 'Parcourir les projets',
            directoryHint: 'Sélectionnez un projet pour l’afficher.',
            status: {
                live: 'En ligne',
                progress: 'En cours',
                code: 'Code disponible'
            },
            demo: 'Démo',
            demoSoon: 'Démo bientôt disponible',
            previous: 'Projet précédent',
            next: 'Projet suivant',
            viewCode: 'Voir le code',
            githubProfile: 'Profil GitHub',
            more: 'En savoir plus ->',
            modal: {
                closeLabel: 'Fermer la fenêtre',
                description: 'Description',
                challenge: 'Défis et solutions',
                technologies: 'Technologies',
                duration: 'Durée',
                role: 'Rôle',
                viewDemo: 'Voir la démo',
                unavailable: 'Indisponible pour le moment'
            }
        },
        contact: {
            titleAccent: 'Contactez',
            titleRest: 'moi',
            emailTitle: 'Email',
            socialTitle: 'Réseaux sociaux',
            socialCopy: 'Tu peux aussi me contacter ou suivre mon travail via mes profils.',
            briefKicker: 'Pour démarrer efficacement',
            briefTitle: 'Parlez-moi du besoin, du contexte et du délai.',
            briefText: 'Je réponds avec une première lecture du projet et les prochaines étapes utiles.',
            availability: 'Disponible pour de nouvelles collaborations',
            form: {
                nameLabel: 'Nom',
                namePlaceholder: 'Votre nom',
                emailLabel: 'Email',
                emailPlaceholder: 'votre@email.com',
                messageLabel: 'Message',
                messagePlaceholder: 'Votre message...',
                submit: 'Envoyer le message',
                success: 'Votre message a bien été envoyé. Merci pour votre prise de contact.',
                error: "L'envoi a échoué pour le moment. Vous pouvez réessayer ou me contacter directement par email."
            }
        },
        footer: {
            text: '© 2026 Dev Mael. Tous droits réservés.'
        }
    },
    en: {
        metaTitle: 'Mael Kahilu - Product & Agentic Developer | Portfolio',
        metaDescription: 'Portfolio of Mael Kahilu, product and agentic developer. Explore my web and mobile products, full-stack skills, and how I work with Codex.',
        accessibility: {
            skip: 'Skip to main content'
        },
        loader: {
            text: 'Exploring the universe...'
        },
        nav: {
            home: 'Home',
            about: 'About',
            collaboration: 'Collaboration',
            skills: 'Skills',
            projects: 'Projects',
            contact: 'Contact',
            mobileLabel: 'Open menu',
            mobileCloseLabel: 'Close menu',
            languageLabel: 'Change language'
        },
        hero: {
            kicker: 'Developer',
            description: 'I turn concrete needs into reliable web and mobile products by combining product thinking, full-stack development, and agentic engineering with Codex.',
            pill1: 'Available for product work',
            pill2: 'Agentic workflows with Codex',
            pill3: 'Web, mobile, and full-stack',
            ctaProjects: 'Explore my work',
            ctaContact: 'Discuss my project',
            scroll: 'Scroll to explore',
            rotatingWords: ['Product', 'Agentic', 'Full-stack', 'Mobile']
        },
        about: {
            titleAccent: 'About',
            titleRest: 'me',
            subtitle: 'Product & agentic developer',
            text1: 'With 4 years of experience, I design web and mobile products end to end, from user experience to data. I combine full-stack development, product thinking, and a strong understanding of real-world usage to deliver useful, reliable solutions that are ready to evolve.',
            text2: 'I use Codex as an engineering partner to analyze, break down, generate, review, test, and debug more efficiently. I remain accountable for technical decisions and final validation, so AI accelerates quality without replacing human judgment.',
            stats: {
                experience: 'Years of experience',
                projects: 'Completed projects',
                tech: 'Technologies used'
            }
        },
        collaboration: {
            titleAccent: 'Why',
            titleRest: 'work with me',
            intro: 'I enjoy working with teams that want to turn a strong idea into a clear, credible, and enjoyable product.',
            cards: [
                {
                    kicker: 'Step 01 · Framing',
                    title: 'Understand before building',
                    text: 'I turn the need into journeys, priorities, and validation criteria so the team knows exactly what must be delivered.',
                    proof: 'A method applied to ELIMU and Presence Plus'
                },
                {
                    kicker: 'Step 02 · Building',
                    title: 'Connect interface, logic, and data',
                    text: 'I build the product end to end with readable technical choices, reliable states, and regular validation with the team.',
                    proof: 'Product, interface, and data combined in Identity Pro'
                },
                {
                    kicker: 'Step 03 · Delivery',
                    title: 'Validate, document, and evolve',
                    text: 'I verify important journeys, prepare the release, and leave a foundation the team can understand and extend without unnecessary dependency.',
                    proof: 'Documented delivery, testing, and deployment'
                }
            ],
            availableKicker: 'Available for',
            availableTitle: 'Product missions, collaboration, and technical support',
            tags: [
                'Full-stack web product',
                'React Native mobile app',
                'Product prototype',
                'Agentic workflow',
                'Technical team support'
            ],
            note: 'If you need a developer who can connect product, code, and AI with method, accountability, and a collaborative mindset, we should talk.'
        },
        skills: {
            titlePrefix: 'My',
            titleAccent: 'skills',
            groups: {
                interfaces: {
                    title: 'Product interfaces',
                    description: 'Readable, responsive, and maintainable web experiences.'
                },
                backend: {
                    title: 'Backend & data',
                    description: 'Business models, APIs, and data ready to evolve.'
                },
                mobile: {
                    title: 'Mobile & automation',
                    description: 'Mobile applications and AI-accelerated workflows.'
                }
            }
        },
        projects: {
            titlePrefix: 'My',
            titleAccent: 'projects',
            intro: 'A selection of web and mobile products showing how I turn concrete needs into useful experiences, reliable architecture, and solutions ready to evolve.',
            selection: 'Selected work',
            pagination: 'Project navigation',
            directoryKicker: 'Project index',
            directoryTitle: 'Browse the projects',
            directoryHint: 'Select a project to bring it into view.',
            status: {
                live: 'Live',
                progress: 'In progress',
                code: 'Source available'
            },
            demo: 'Demo',
            demoSoon: 'Demo coming soon',
            previous: 'Previous project',
            next: 'Next project',
            viewCode: 'View code',
            githubProfile: 'GitHub profile',
            more: 'Learn more ->',
            modal: {
                closeLabel: 'Close window',
                description: 'Overview',
                challenge: 'Challenges and solutions',
                technologies: 'Technologies',
                duration: 'Duration',
                role: 'Role',
                viewDemo: 'View demo',
                unavailable: 'Unavailable for now'
            }
        },
        contact: {
            titleAccent: 'Contact',
            titleRest: 'me',
            emailTitle: 'Email',
            socialTitle: 'Social links',
            socialCopy: 'You can also reach out or follow my work through these profiles.',
            briefKicker: 'To get started efficiently',
            briefTitle: 'Tell me about the need, context, and timeline.',
            briefText: 'I will reply with an initial assessment and the most useful next steps.',
            availability: 'Available for new collaborations',
            form: {
                nameLabel: 'Name',
                namePlaceholder: 'Your name',
                emailLabel: 'Email',
                emailPlaceholder: 'your@email.com',
                messageLabel: 'Message',
                messagePlaceholder: 'Your message...',
                submit: 'Send message',
                success: 'Your message has been sent successfully. Thank you for reaching out.',
                error: 'The message could not be sent right now. You can try again or contact me directly by email.'
            }
        },
        footer: {
            text: '© 2026 Dev Mael. All rights reserved.'
        }
    }
};

const projects = [
    {
        id: 16,
        title: { fr: 'Study Quest', en: 'Study Quest' },
        description: {
            fr: 'Application web installable qui transforme des objectifs et des révisions en quêtes, avec cartes à créer, épreuves et un personnage qui évolue.',
            en: 'Installable web app that turns personal goals and study sessions into quests, with custom cards, trials, and an evolving character.'
        },
        technologies: ['React', 'TypeScript', 'Vite', 'PWA'],
        image: 'assets/projects/study-quest.jpg',
        demoUrl: 'https://study-quest-bay.vercel.app/',
        codeUrl: 'https://github.com/Sombre-mael/study-quest',
        status: 'live',
        longDescription: {
            fr: 'Un objectif devient une quête à travers cinq domaines de vie. L’application combine cartes de révision, épreuves et planification des séances. Elle fonctionne hors ligne, sans compte, et permet d’exporter sa progression.',
            en: 'A goal becomes a quest across five life domains. The app combines study cards, trials, and session planning. It works offline, requires no account, and lets users export their progress.'
        },
        challenges: {
            fr: 'Rendre la progression concrète sans en faire une simple liste de tâches, tout en gardant les données sur l’appareil.',
            en: 'Making progress tangible without turning it into another to-do list, while keeping data on the device.'
        },
        duration: { fr: '2026', en: '2026' },
        role: { fr: 'Concepteur produit & développeur', en: 'Product designer & developer' }
    },
    {
        id: 18,
        title: { fr: 'Novalea Academy', en: 'Novalea Academy' },
        description: {
            fr: 'Site de présentation d’un organisme de formation : parcours en tech, entrepreneuriat et langues, et offre de mentorat.',
            en: 'Training academy website showcasing tracks in technology, entrepreneurship, and languages, along with mentoring options.'
        },
        technologies: ['Next.js', 'React', 'Motion', 'GSAP'],
        image: 'assets/projects/novalea-academy.webp',
        demoUrl: 'https://novalea-academy.netlify.app/',
        codeUrl: 'https://github.com/Sombre-mael/Novalea-Academy',
        status: 'live',
        longDescription: {
            fr: 'Présentation des trois pôles de formation, de l’approche pédagogique et du mentorat, avec une navigation animée et adaptée au mobile.',
            en: 'Showcases the three training tracks, learning approach, and mentoring through animated, mobile-friendly navigation.'
        },
        challenges: {
            fr: 'Présenter plusieurs parcours sans compliquer la navigation, malgré une mise en scène animée.',
            en: 'Presenting several tracks without making navigation complicated, while retaining a rich animated presentation.'
        },
        duration: { fr: '2026', en: '2026' },
        role: { fr: 'Développeur web', en: 'Web developer' }
    },
    {
        id: 17,
        title: { fr: 'Constellation : studio de devis', en: 'Constellation Quote Studio' },
        description: {
            fr: 'Application web installable pour créer, enregistrer et partager des devis professionnels, avec calcul automatique et export PDF.',
            en: 'Installable web app for creating, saving, and sharing professional quotes, with automatic totals and PDF export.'
        },
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PWA'],
        image: 'assets/projects/constellation-studio.webp',
        demoUrl: '',
        codeUrl: 'https://github.com/Sombre-mael/constellation-invoice',
        status: 'code',
        longDescription: {
            fr: 'Éditeur avec aperçu A4 en direct, remises, taxes et acomptes. Les devis en USD, CDF ou EUR sont sauvegardés sur l’appareil, imprimables en PDF ou partageables par lien.',
            en: 'Live A4 preview with discounts, taxes, and deposits. Quotes in USD, CDF, or EUR stay on the device and can be printed to PDF or shared by link.'
        },
        challenges: {
            fr: 'Rendre la création de devis rapide sur téléphone sans sacrifier la lisibilité du document final.',
            en: 'Making quotes quick to create on a phone without sacrificing the final document’s readability.'
        },
        duration: { fr: '2026', en: '2026' },
        role: { fr: 'Développeur web', en: 'Web developer' }
    },
    {
        id: 15,
        title: { fr: 'Identity Pro', en: 'Identity Pro' },
        description: {
            fr: "Plateforme d'identité professionnelle reliée aux cartes NFC, avec profils publics actualisables, vCards, QR codes, actions de contact et statistiques respectueuses de la vie privée.",
            en: 'Professional identity platform connected to NFC cards, with updatable public profiles, vCards, QR codes, contact actions, and privacy-conscious analytics.'
        },
        technologies: ['Next.js', 'TypeScript', 'Neon', 'Drizzle ORM', 'Neon Auth', 'Vercel Blob'],
        image: 'assets/projects/identity-pro-home.jpg',
        demoUrl: 'https://identity-pro.vercel.app/',
        codeUrl: 'https://github.com/Sombre-mael/Identity-pro',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'live',
        longDescription: {
            fr: "Produit full-stack conçu pour prolonger une carte de visite physique par une identité numérique durable.\n- Carte publique partageable par NFC, QR code ou lien direct\n- Coordonnées, expertises, liens et appel à l'action actualisables sans réimpression\n- Génération de vCard pour enregistrer le contact en un geste\n- Dashboard privé pour gérer les profils, photos et états de publication\n- Statistiques quotidiennes agrégées sans profilage publicitaire ni stockage d'adresse IP\n- Gestion des anciens slugs et contrôle de l'indexation des profils",
            en: 'Full-stack product designed to extend a physical business card into a durable digital identity.\n- Public card shareable through NFC, QR code, or direct link\n- Contact details, expertise, links, and call to action updated without reprinting\n- vCard generation to save a contact in one action\n- Private dashboard for managing profiles, photos, and publication states\n- Aggregated daily analytics without ad profiling or IP address storage\n- Previous-slug handling and profile indexing controls'
        },
        challenges: {
            fr: "Relier un support NFC physique à une expérience numérique crédible, garder chaque identité facile à mettre à jour et mesurer les interactions utiles sans transformer le produit en outil de suivi intrusif.",
            en: 'Connecting a physical NFC medium to a credible digital experience, keeping every identity easy to update, and measuring useful interactions without turning the product into intrusive tracking.'
        },
        duration: { fr: '2026 — en cours', en: '2026 — ongoing' },
        role: { fr: 'Concepteur produit & développeur full-stack', en: 'Product designer & full-stack developer' }
    },
    {
        id: 14,
        title: { fr: 'ELIMU', en: 'ELIMU' },
        description: {
            fr: "Plateforme de gestion scolaire pour la RDC qui réunit frais, paiements, reçus, suivi pédagogique, communication et espace famille dans des parcours adaptés à chaque rôle.",
            en: 'School management platform for the DRC that brings fees, payments, receipts, academic follow-up, communication, and family access into role-specific workflows.'
        },
        technologies: ['Next.js', 'TypeScript', 'Neon', 'PostgreSQL', 'Drizzle ORM', 'Neon Auth'],
        image: 'assets/projects/elimu-dashboard.png',
        demoUrl: 'https://ecolefrais.vercel.app/',
        codeUrl: 'https://github.com/Sombre-mael/ecolefrais',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'live',
        longDescription: {
            fr: "Produit full-stack destiné aux écoles primaires et secondaires de RDC.\n- Espaces distincts pour propriétaire, direction, caisse et familles\n- Gestion des élèves, années, classes, frais, échéanciers et réductions\n- Encaissements USD/CDF, reçus PDF et rapports PDF/CSV\n- Espace parent avec soldes, échéances, reçus, communiqués et activités\n- Notifications Push avec relais email lorsque celui-ci est configuré\n- Import d'élèves, opérations groupées et protections contre les doublons après coupure\n- Expérience responsive installable en PWA avec autorisations contrôlées côté serveur",
            en: 'Full-stack product for primary and secondary schools in the DRC.\n- Dedicated workspaces for platform owners, school leaders, cashiers, and families\n- Student, school-year, class, fee, installment, and discount management\n- USD/CDF payment records, PDF receipts, and PDF/CSV reporting\n- Family portal with balances, deadlines, receipts, announcements, and activities\n- Push notifications with email fallback when configured\n- Student import, bulk operations, and duplicate protection after connectivity loss\n- Responsive installable PWA with server-enforced permissions'
        },
        challenges: {
            fr: "Simplifier des opérations scolaires sensibles sans perdre la traçabilité : isoler les établissements, sécuriser chaque rôle, fiabiliser les encaissements après une coupure et rendre la même donnée compréhensible pour la direction, la caisse et les parents.",
            en: 'Simplifying sensitive school operations without losing traceability: isolating institutions, securing each role, making payments resilient after connectivity loss, and presenting the same data clearly to leaders, cashiers, and parents.'
        },
        duration: { fr: '2026 — en cours', en: '2026 — ongoing' },
        role: { fr: 'Concepteur produit & développeur full-stack', en: 'Product designer & full-stack developer' }
    },
    {
        id: 13,
        title: { fr: 'Presence Plus', en: 'Presence Plus' },
        description: {
            fr: "Plateforme académique full-stack qui fiabilise le suivi des présences avec pointage QR, espaces par rôle, corrections traçables, statistiques et exports.",
            en: 'Full-stack academic platform that makes attendance tracking reliable through QR check-in, role-based workspaces, traceable corrections, analytics, and exports.'
        },
        technologies: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Auth.js', 'QR Code', 'PWA'],
        image: 'assets/projects/presence-plus-home.png',
        demoUrl: 'https://presence-plus-one.vercel.app/',
        codeUrl: 'https://github.com/Sombre-mael/presence_plus',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'live',
        longDescription: {
            fr: "Produit web conçu pour centraliser tout le cycle de présence d'un établissement.\n- Espaces sécurisés pour l'administration, les enseignants et les étudiants\n- Planification, démarrage, suivi et clôture contrôlée des séances\n- Pointage par caméra QR ou code manuel renouvelé pendant la session\n- Calcul des retards et création automatique des absences à la clôture\n- Demandes de correction motivées avec décision traçable\n- Statistiques, exports CSV et journal d'activité administratif\n- Authentification Auth.js, contrôle des rôles côté serveur et expérience PWA",
            en: 'Web product built to centralize the complete attendance lifecycle of an academic institution.\n- Secure workspaces for administrators, teachers, and students\n- Controlled planning, start, monitoring, and closing of class sessions\n- Camera QR or manual-code check-in refreshed during each session\n- Late-arrival calculation and automatic absence creation at closing\n- Reason-based correction requests with traceable decisions\n- Analytics, CSV exports, and an administrative activity log\n- Auth.js authentication, server-side role enforcement, and a PWA experience'
        },
        challenges: {
            fr: "Garantir une source de vérité fiable entre trois rôles et plusieurs parcours sensibles : empêcher les doubles pointages, protéger les accès, préserver l'historique des décisions et appliquer les règles académiques dans le fuseau Africa/Lubumbashi.",
            en: 'Maintaining a reliable source of truth across three roles and several sensitive workflows: preventing duplicate check-ins, securing access, preserving decision history, and applying academic rules in the Africa/Lubumbashi timezone.'
        },
        duration: { fr: '2026 — en cours', en: '2026 — ongoing' },
        role: { fr: 'Concepteur produit & développeur full-stack', en: 'Product designer & full-stack developer' }
    },
    {
        id: 1,
        title: { fr: 'OnEkana Agency', en: 'OnEkana Agency' },
        description: {
            fr: "Plateforme vitrine bilingue pour une agence de marketing urbain et mobile, avec parcours multi-pages, contenus FR/EN et expérience visuelle interactive.",
            en: 'Bilingual showcase platform for an urban and mobile marketing agency, with multi-page navigation, FR/EN content, and an interactive visual experience.'
        },
        technologies: ['React', 'Vite', 'React Router', 'JavaScript', 'Lucide React'],
        image: 'assets/projects/onekana-logo.png',
        imageType: 'logo',
        demoUrl: 'https://www.onekana-agency.com/',
        codeUrl: '',
        hideCode: true,
        status: 'live',
        longDescription: {
            fr: "Contribution frontend sur une plateforme web publique pour OnEkana, agence de marketing urbain et mobile.\n- Navigation multi-pages avec React Router\n- Contenus bilingues FR/EN\n- Pages services, packs, portfolio et contact\n- Expérience visuelle interactive avec animations et micro-interactions\n- Présentation claire d'une offre marketing locale et mesurable",
            en: 'Frontend contribution on a public web platform for OnEkana, an urban and mobile marketing agency.\n- Multi-page navigation with React Router\n- FR/EN bilingual content\n- Services, packs, portfolio, and contact pages\n- Interactive visual experience with animations and micro-interactions\n- Clear presentation of a measurable local marketing offer'
        },
        challenges: {
            fr: "Contribuer à une interface crédible pour une marque réelle, tout en gardant une navigation fluide, un contenu bilingue cohérent et une expérience marketing suffisamment distinctive.",
            en: 'Contributing to a credible interface for a real brand while keeping navigation smooth, bilingual content consistent, and the marketing experience distinctive.'
        },
        duration: { fr: 'Contribution projet', en: 'Project contribution' },
        role: { fr: 'Contributeur frontend', en: 'Frontend contributor' }
    },
    {
        id: 2,
        title: { fr: 'Mr. Delivery', en: 'Mr. Delivery' },
        description: {
            fr: "Landing/app de livraison rapide à Lubumbashi avec assistant WhatsApp, capture GPS, suivi colis, QR facture, console opérateur et stockage Neon PostgreSQL.",
            en: 'Delivery landing/app for Lubumbashi with WhatsApp order assistant, GPS capture, parcel tracking, invoice QR codes, operator console, and Neon PostgreSQL storage.'
        },
        technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Neon', 'PostgreSQL', 'GSAP'],
        image: 'assets/projects/mr-delivery-logo.png',
        imageType: 'logo',
        demoUrl: 'https://mr-delivery-nine.vercel.app',
        codeUrl: 'https://github.com/Sombre-mael/Mr-Delivery',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'live',
        longDescription: {
            fr: "Produit web complet pour un service de livraison rapide à Lubumbashi.\n- Landing page mobile-first\n- Assistant de commande WhatsApp\n- Capture GPS pour ramassage et livraison\n- Suivi colis par code et QR facture\n- Console opérateur protégée\n- Persistance des commandes, statuts et événements avec Neon PostgreSQL",
            en: 'Complete web product for a fast delivery service in Lubumbashi.\n- Mobile-first landing page\n- WhatsApp order assistant\n- GPS capture for pickup and delivery\n- Parcel tracking by code and invoice QR\n- Protected operator console\n- Order, status, and event persistence with Neon PostgreSQL'
        },
        challenges: {
            fr: "Passer d'une simple vitrine à un produit opérationnel: relier l'acquisition client, la prise de commande, le suivi et l'espace équipe dans une expérience cohérente.",
            en: 'Moving beyond a simple landing page into an operational product: connecting customer acquisition, order intake, tracking, and team workflows in one coherent experience.'
        },
        duration: { fr: 'Projet produit', en: 'Product project' },
        role: { fr: 'Développeur full stack', en: 'Full-stack developer' }
    },
    {
        id: 3,
        title: { fr: 'Hakuna Matata Market', en: 'Hakuna Matata Market' },
        description: {
            fr: "Application Expo de marketplace locale pensée pour la vente, la location et la livraison, avec deux espaces distincts pour les clients et l'administration.",
            en: 'Expo marketplace app built for local sales, rentals, and delivery, with dedicated client and admin experiences.'
        },
        technologies: ['Expo', 'React Native', 'TypeScript', 'AsyncStorage'],
        image: 'https://plus.unsplash.com/premium_photo-1681426728047-2164a00fe3dc?w=500&auto=format&fit=crop&q=60',
        demoUrl: '',
        codeUrl: 'https://github.com/Sombre-mael/Hakuna-Matata-Market',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'progress',
        longDescription: {
            fr: "Application mobile conçue pour gérer un marché local depuis une seule interface.\n- Catalogue vente et location\n- Panier mixte et validation de commandes\n- Références de commande et numéros de facture\n- Historique client et factures\n- Dashboard admin avec suivi de livraison, impression PDF et contact WhatsApp",
            en: 'Mobile app designed to manage a local market from one interface.\n- Sales and rental catalog\n- Mixed cart and checkout flow\n- Order references and invoice numbers\n- Customer history and invoices\n- Admin dashboard with delivery tracking, PDF printing, and WhatsApp contact'
        },
        challenges: {
            fr: "Structurer une logique métier riche côté frontend, regrouper correctement les commandes multi-articles et garder une expérience claire pour les profils client et admin.",
            en: 'Structuring a rich business workflow on the frontend, grouping multi-item orders correctly, and keeping the experience clear for both client and admin users.'
        },
        duration: { fr: '2 mois', en: '2 months' },
        role: { fr: 'Développeur frontend principal', en: 'Lead frontend developer' }
    },
    {
        id: 4,
        title: { fr: 'KULIPA', en: 'KULIPA' },
        description: {
            fr: "Application mobile de facturation orientée usage métier, avec tableau de bord, gestion client et suivi précis des statuts de facture.",
            en: 'Business-focused invoicing mobile app with dashboard, client management, and precise invoice status tracking.'
        },
        technologies: ['Expo', 'React Native', 'TypeScript', 'Zustand'],
        image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500&auto=format&fit=crop&q=60',
        demoUrl: '',
        codeUrl: 'https://github.com/Sombre-mael/kulipa',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'progress',
        longDescription: {
            fr: "Application mobile de gestion commerciale centrée sur la facturation.\n- Dashboard avec indicateurs de paiement\n- Suivi des factures par statut\n- Gestion des clients\n- Stores locaux avec Zustand\n- Préparation à l'impression et au partage de documents",
            en: 'Commercial management mobile app centered on invoicing.\n- Dashboard with payment insights\n- Invoice status tracking\n- Client management\n- Local state stores with Zustand\n- Foundation for printing and sharing documents'
        },
        challenges: {
            fr: "Construire une base mobile claire pour la gestion de factures, tout en gardant des écrans simples à parcourir et une structure extensible pour la suite.",
            en: 'Building a clear mobile foundation for invoicing while keeping screens simple to navigate and the structure extensible.'
        },
        duration: { fr: '1 mois', en: '1 month' },
        role: { fr: 'Développeur frontend', en: 'Frontend developer' }
    },
    {
        id: 5,
        title: { fr: 'Crypto Price Tracker', en: 'Crypto Price Tracker' },
        description: {
            fr: "Application web et mobile de suivi crypto en temps réel, conçue avec une stack moderne et une base prête pour des fonctionnalités plus avancées.",
            en: 'Real-time crypto tracking app for web and mobile, built on a modern stack and prepared for more advanced product features.'
        },
        technologies: ['Expo', 'React Native', 'TypeScript', 'tRPC', 'Drizzle ORM'],
        image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=500&auto=format&fit=crop&q=60',
        demoUrl: '',
        codeUrl: 'https://github.com/Sombre-mael/crypto-price-tracker',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'progress',
        longDescription: {
            fr: "Projet de suivi crypto construit sur une stack moderne mobile/web.\n- Liste temps réel des cryptomonnaies\n- Rafraîchissement manuel des données\n- Gestion des thèmes clair/sombre\n- Architecture Expo Router et hooks dédiés\n- Backend tRPC et schéma Drizzle prêts pour les favoris et évolutions futures",
            en: 'Crypto tracking project built on a modern mobile/web stack.\n- Real-time cryptocurrency list\n- Manual data refresh\n- Light and dark theme handling\n- Expo Router architecture with dedicated hooks\n- tRPC backend and Drizzle schema ready for favorites and future growth'
        },
        challenges: {
            fr: "Rendre les données de marché lisibles et fiables côté UI tout en préparant une architecture plus ambitieuse qu'une simple liste de prix.",
            en: 'Making market data readable and reliable in the UI while preparing a more ambitious architecture than a simple price list.'
        },
        duration: { fr: '1 mois', en: '1 month' },
        role: { fr: 'Développeur full stack', en: 'Full-stack developer' }
    },
    {
        id: 6,
        title: { fr: 'Vinkora', en: 'Vinkora' },
        description: {
            fr: "Plateforme de création et de personnalisation de QR codes professionnels, avec exports haute définition, historique local et expérience PWA.",
            en: 'Platform for creating and customizing professional QR codes, with high-resolution exports, local history, and a PWA experience.'
        },
        technologies: ['Next.js', 'React', 'TypeScript', 'Prisma', 'Neon', 'PostgreSQL', 'PWA', 'QR Code'],
        image: 'assets/projects/vinkora-logo.png',
        imageType: 'logo',
        demoUrl: 'https://vinkora-amber.vercel.app/',
        codeUrl: 'https://github.com/Sombre-mael/Vinkora',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'live',
        longDescription: {
            fr: "Produit Next.js centré sur un Studio QR accessible sans compte.\n- Validation des URL et génération locale dans le navigateur\n- Personnalisation des couleurs, dégradés, formes, angles, marges et logos\n- Préréglages et exports PNG 512/1024/2048 ainsi que SVG\n- Historique local, favoris, copie et suppression\n- Expérience responsive installable en PWA\n- Architecture Prisma, Neon et PostgreSQL préparée pour les futurs liens dynamiques, statistiques et offres payantes, sans les présenter comme déjà actives",
            en: 'Next.js product centered on an account-free QR Studio.\n- URL validation and local browser generation\n- Colors, gradients, shapes, corners, margins, and logo customization\n- Presets plus PNG 512/1024/2048 and SVG exports\n- Local history, favorites, copy, and delete actions\n- Responsive experience installable as a PWA\n- Prisma, Neon, and PostgreSQL foundation prepared for future dynamic links, analytics, and paid plans without presenting them as already active'
        },
        challenges: {
            fr: "Transformer un générateur QR en véritable outil produit : proposer une personnalisation riche sans complexifier le parcours, garantir des exports fiables et préparer une architecture SaaS honnête et évolutive.",
            en: 'Turning a QR generator into a real product tool: offering rich customization without complicating the flow, ensuring reliable exports, and preparing an honest, scalable SaaS foundation.'
        },
        duration: { fr: '2026 — en cours', en: '2026 — ongoing' },
        role: { fr: 'Concepteur produit & développeur full-stack', en: 'Product designer & full-stack developer' }
    },
    {
        id: 7,
        title: { fr: 'Rafiki Écolier', en: 'Rafiki Ecolier' },
        description: {
            fr: "Plateforme éducative interactive pensée pour les enfants, avec quiz, jeux et parcours progressif pour rendre l'apprentissage plus engageant.",
            en: 'Interactive educational platform for children, using quizzes, games, and progressive learning paths to make learning more engaging.'
        },
        technologies: ['HTML', 'CSS', 'JavaScript', 'SCSS'],
        image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=500&auto=format&fit=crop&q=60',
        demoUrl: 'https://sombre-mael.github.io/KidsEduc/',
        codeUrl: 'https://github.com/Sombre-mael?tab=repositories',
        codeLabel: { fr: 'Profil GitHub', en: 'GitHub profile' },
        status: 'live',
        longDescription: {
            fr: "Plateforme éducative conçue pour rendre l'apprentissage plus engageant pour les enfants.\n- Quiz interactifs\n- Jeux éducatifs\n- Parcours de progression\n- Interface colorée et accessible\n- Contenus pensés pour la découverte",
            en: 'Educational platform designed to make learning more engaging for children.\n- Interactive quizzes\n- Educational games\n- Progress-based learning flow\n- Colorful and accessible interface\n- Discovery-oriented content'
        },
        challenges: {
            fr: "Trouver le bon équilibre entre richesse visuelle, simplicité d'usage et performance sur différents appareils.",
            en: 'Finding the right balance between strong visuals, ease of use, and performance across devices.'
        },
        duration: { fr: '2 mois', en: '2 months' },
        role: { fr: 'Développeur frontend', en: 'Frontend developer' }
    },
    {
        id: 8,
        title: { fr: 'App Web Constellation', en: 'Constellation Web App' },
        description: {
            fr: "Site de présentation d'entreprise conçu pour mettre en avant l'activité, les services et la vision de marque dans une interface claire.",
            en: 'Company presentation website built to highlight the business, services, and brand vision through a clear interface.'
        },
        technologies: ['React', 'CSS', 'JavaScript', 'Tailwind CSS'],
        image: 'assets/constellation.jpg',
        demoUrl: 'https://constellation-cd.netlify.app',
        codeUrl: 'https://github.com/Sombre-mael?tab=repositories',
        codeLabel: { fr: 'Profil GitHub', en: 'GitHub profile' },
        status: 'live',
        longDescription: {
            fr: "Application web conçue pour présenter l'entreprise et poser les bases d'évolutions éditoriales futures.\n- Présentation de l'activité\n- Mise en avant des services\n- Base frontend extensible\n- Architecture claire pour les prochaines fonctionnalités\n- Déploiement web accessible",
            en: 'Web application designed to present the company and lay the groundwork for future editorial growth.\n- Business presentation\n- Service showcase\n- Extensible frontend foundation\n- Clear architecture for future features\n- Accessible web deployment'
        },
        challenges: {
            fr: "Concevoir une base visuelle propre et réutilisable pour accueillir ensuite des modules plus riches sans alourdir le parcours.",
            en: 'Designing a clean, reusable visual foundation that can later support richer modules without slowing down the experience.'
        },
        duration: { fr: '1 mois', en: '1 month' },
        role: { fr: 'Développeur frontend', en: 'Frontend developer' }
    },
    {
        id: 9,
        title: { fr: 'FJ Trust Multi Services', en: 'FJ Trust Multi Services' },
        description: {
            fr: "Site vitrine d'entreprise conçu pour présenter l'offre, rassurer les prospects et fournir une présence en ligne claire sur tous les écrans.",
            en: 'Corporate website built to present services, reassure prospects, and provide a clear online presence across devices.'
        },
        technologies: ['HTML', 'CSS', 'JavaScript'],
        image: 'https://media.istockphoto.com/id/899274526/fr/photo/antenne-de-coucher-de-soleil-de-grue.webp?a=1&b=1&s=612x612&w=0&k=20&c=QNHLQHEV7IQphuryVjDymqClMhIFDP_j8fPZ3yTBbx8=',
        demoUrl: 'https://multisarl.com',
        codeUrl: 'https://github.com/Sombre-mael?tab=repositories',
        codeLabel: { fr: 'Profil GitHub', en: 'GitHub profile' },
        status: 'live',
        longDescription: {
            fr: "Site vitrine moderne conçu pour renforcer la présence en ligne de l'entreprise.\n- Design responsive\n- Mise en avant des services\n- Formulaires de contact\n- Pages légères et rapides à charger\n- Structure pensée pour la clarté",
            en: 'Modern showcase website designed to strengthen the company’s online presence.\n- Responsive design\n- Clear service presentation\n- Contact forms\n- Lightweight and fast-loading pages\n- Structure built for clarity'
        },
        challenges: {
            fr: "Créer une présence en ligne crédible avec un design sobre, lisible et performant sur mobile.",
            en: 'Creating a credible online presence with a sober, readable design that still performs well on mobile.'
        },
        duration: { fr: '1 semaine', en: '1 week' },
        role: { fr: 'Développeur frontend', en: 'Frontend developer' }
    },
    {
        id: 10,
        title: { fr: 'Menu City', en: 'Menu City' },
        description: {
            fr: "Application mobile cross-platform pour découvrir un restaurant proche, partager une sortie et préparer des interactions sociales simples.",
            en: 'Cross-platform mobile app to discover nearby restaurants, share outings, and prepare lightweight social interactions.'
        },
        technologies: ['React Native', 'TypeScript', 'CSS'],
        image: 'https://images.unsplash.com/photo-1539136788836-5699e78bfc75?w=500&auto=format&fit=crop&q=60',
        demoUrl: '',
        codeUrl: 'https://github.com/Sombre-mael?tab=repositories',
        codeLabel: { fr: 'Profil GitHub', en: 'GitHub profile' },
        status: 'progress',
        longDescription: {
            fr: "Application mobile orientée découverte et partage.\n- Localisation des restaurants\n- Invitations entre contacts\n- Notifications push\n- Expérience mobile responsive\n- Base prête pour des fonctionnalités sociales",
            en: 'Mobile app focused on discovery and sharing.\n- Restaurant discovery by location\n- Contact invitations\n- Push notifications\n- Responsive mobile experience\n- Foundation for social features'
        },
        challenges: {
            fr: "Maintenir une expérience cohérente sur mobile tout en préparant des fonctions sociales et géolocalisées.",
            en: 'Keeping the mobile experience coherent while preparing social and location-based features.'
        },
        duration: { fr: '4 mois', en: '4 months' },
        role: { fr: 'Développeur mobile', en: 'Mobile developer' }
    },
    {
        id: 11,
        title: { fr: 'School Manage', en: 'School Manage' },
        description: {
            fr: "Assistant scolaire web capable de répondre rapidement sur des élèves, paiements, classes ou événements via une interface de chatbot simple.",
            en: 'Web-based school assistant able to answer quickly about students, payments, classes, and events through a simple chatbot interface.'
        },
        technologies: ['Node.js', 'Express', 'JavaScript', 'HTML', 'CSS'],
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=500&auto=format&fit=crop&q=60',
        demoUrl: '',
        codeUrl: 'https://github.com/Sombre-mael/SchoolManage',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'progress',
        longDescription: {
            fr: "Projet web léger orienté assistance scolaire plutôt que gestion lourde.\n- API Express pour le chat\n- Détection d'intention et routage des demandes\n- Consultation d'emploi du temps, absences, notes et paiements\n- Données mockées pour les tests\n- Interface web simple pour dialoguer avec le bot",
            en: 'Lightweight web project focused on school assistance rather than full management.\n- Express API for chat\n- Intent detection and request routing\n- Timetable, absence, grade, and payment lookups\n- Mocked data for testing\n- Simple web UI for chatbot interaction'
        },
        challenges: {
            fr: "Transformer des besoins scolaires concrets en intents simples, puis renvoyer une réponse utile et lisible sans complexifier inutilement l'interface.",
            en: 'Turning concrete school needs into simple intents, then returning useful and readable answers without making the interface heavier than necessary.'
        },
        duration: { fr: '2 semaines', en: '2 weeks' },
        role: { fr: 'Développeur backend / frontend', en: 'Backend / frontend developer' }
    },
    {
        id: 12,
        title: { fr: 'Portfolio Personnel', en: 'Personal Portfolio' },
        description: {
            fr: "Portfolio immersif conçu pour présenter mon profil, mes compétences et mes projets dans une expérience visuelle forte et plus crédible côté recruteur.",
            en: 'Immersive portfolio built to present my profile, skills, and projects through a strong visual experience with clearer recruiter value.'
        },
        technologies: ['HTML', 'CSS', 'JavaScript'],
        image: 'https://images.unsplash.com/photo-1663882658055-40f1d4249867?w=500&auto=format&fit=crop&q=60',
        demoUrl: 'https://sombre-mael.github.io/Mon-Portfolio/',
        codeUrl: 'https://github.com/Sombre-mael/Mon-Portfolio',
        codeLabel: { fr: 'Voir le code', en: 'View code' },
        status: 'live',
        longDescription: {
            fr: "Portfolio personnel pensé pour marier identité visuelle, crédibilité professionnelle et ouverture à la collaboration.\n- Univers graphique fort\n- Sections claires\n- Mise en avant des projets\n- Formulaire de contact\n- Expérience responsive",
            en: 'Personal portfolio designed to combine visual identity, professional credibility, and openness to collaboration.\n- Strong visual universe\n- Clear sections\n- Project showcase\n- Contact form\n- Responsive experience'
        },
        challenges: {
            fr: "Créer une expérience visuelle différenciante sans sacrifier la lisibilité, la stabilité et la cohérence globale du parcours.",
            en: 'Creating a distinctive visual experience without sacrificing readability, stability, or overall flow.'
        },
        duration: { fr: '2 semaines', en: '2 weeks' },
        role: { fr: 'Développeur frontend', en: 'Frontend developer' }
    }
];

let currentLanguage = localStorage.getItem('portfolio-language') || 'fr';
let typingIntervalId;
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const mobileViewportQuery = window.matchMedia('(max-width: 768px)');

let scene;
let camera;
let renderer;
let stars;
let nebula;
let skill3DGroup;
let warpStars = [];
let sectionObjects = {};
let skillObjects3D = [];
let targetX = 0;
let targetY = 0;
let mouseX = 0;
let mouseY = 0;
let currentOpenProjectId = null;
let activeProjectIndex = 0;
let projectTouchStartX = 0;
let projectTouchStartY = 0;
let animationFrameId = null;
let lastFocusedElement = null;

const sectionIds = ['hero', 'about', 'collaboration', 'skills', 'projects', 'contact'];

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotionQuery.matches);
    initLanguage();
    initNavigation();
    initProgressDots();
    // The background is optional; an unavailable WebGL context must not block the portfolio.
    try {
        initThreeJS();
    } catch (error) {
        renderer = null;
        document.getElementById('space-canvas')?.setAttribute('hidden', '');
        console.warn('3D background unavailable; continuing without WebGL.', error);
    }
    initScrollAnimations();
    initContactForm();
    updateActiveSection();
    secureBlankLinks();

    const initialSection = window.location.hash.slice(1);
    if (sectionIds.includes(initialSection)) {
        window.requestAnimationFrame(() => {
            const section = document.getElementById(initialSection);
            if (section) {
                window.scrollTo({ top: section.offsetTop - 72, behavior: 'auto' });
            }
        });
    }
});

function initThreeJS() {
    const canvas = document.getElementById('space-canvas');
    if (!canvas || typeof THREE === 'undefined' || reducedMotionQuery.matches) {
        return;
    }

    const isMobile = mobileViewportQuery.matches;

    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.018);

    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 6;

    renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? 'low-power' : 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.75));

    createStarField();
    createNebula();
    createWarpStars();
    create3DSkillObjects();
    createSectionObjects();

    if (!isMobile) {
        document.addEventListener('mousemove', onMouseMove);
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', onWindowResize);

    animate();
}

function createStarField() {
    const geometry = new THREE.BufferGeometry();
    const starCount = mobileViewportQuery.matches ? 1200 : 2600;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const palette = [
        new THREE.Color(0x3b82f6),
        new THREE.Color(0x8b5cf6),
        new THREE.Color(0x06b6d4),
        new THREE.Color(0xffffff)
    ];

    for (let index = 0; index < starCount; index += 1) {
        const i3 = index * 3;
        const color = palette[Math.floor(Math.random() * palette.length)];

        positions[i3] = (Math.random() - 0.5) * 140;
        positions[i3 + 1] = (Math.random() - 0.5) * 140;
        positions[i3 + 2] = (Math.random() - 0.5) * 140;

        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.18,
        vertexColors: true,
        transparent: true,
        opacity: 0.9
    });

    stars = new THREE.Points(geometry, material);
    scene.add(stars);
}

function createNebula() {
    const segments = mobileViewportQuery.matches ? 18 : 28;
    const geometry = new THREE.SphereGeometry(18, segments, segments);
    const material = new THREE.MeshBasicMaterial({
        color: 0x3b82f6,
        transparent: true,
        opacity: 0.06,
        wireframe: true
    });

    nebula = new THREE.Mesh(geometry, material);
    nebula.position.z = -18;
    scene.add(nebula);
}

function createWarpStars() {
    const material = new THREE.LineBasicMaterial({
        color: 0x8b5cf6,
        transparent: true,
        opacity: 0
    });

    const warpCount = mobileViewportQuery.matches ? 18 : 36;
    for (let index = 0; index < warpCount; index += 1) {
        const points = [
            new THREE.Vector3(0, 0, -20),
            new THREE.Vector3(0, 0, 12)
        ];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(geometry, material.clone());
        line.position.set(
            (Math.random() - 0.5) * 16,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 20
        );
        line.rotation.z = Math.random() * Math.PI;
        line.visible = false;
        warpStars.push(line);
        scene.add(line);
    }
}

function create3DSkillObjects() {
    skill3DGroup = new THREE.Group();
    skill3DGroup.position.set(0, 22, -8);

    const geometries = [
        () => new THREE.IcosahedronGeometry(0.55, 0),
        () => new THREE.OctahedronGeometry(0.55, 0),
        () => new THREE.TetrahedronGeometry(0.7, 0),
        () => new THREE.BoxGeometry(0.8, 0.8, 0.8),
        () => new THREE.DodecahedronGeometry(0.55, 0)
    ];

    skills.forEach((skill, index) => {
        const geometry = geometries[index % geometries.length]();
        const material = new THREE.MeshBasicMaterial({
            color: skill.color,
            wireframe: true,
            transparent: true,
            opacity: 0.72
        });
        const mesh = new THREE.Mesh(geometry, material);
        const angle = (index / skills.length) * Math.PI * 2;
        const radius = 5 + (index % 2) * 0.8;

        mesh.position.set(
            Math.cos(angle) * radius,
            Math.sin(angle) * 2.5,
            Math.sin(angle * 1.3) * 2
        );

        mesh.userData = {
            baseScale: 1,
            angle,
            radius,
            yOffset: Math.sin(index) * 0.35,
            speed: 0.004 + index * 0.0003
        };

        skillObjects3D.push(mesh);
        skill3DGroup.add(mesh);
    });

    scene.add(skill3DGroup);
}

function createSectionObjects() {
    createAboutObjects();
    createProjectObjects();
    createContactObjects();
}

function createAboutObjects() {
    const group = new THREE.Group();
    group.position.set(0, 40, -12);

    [2.5, 3.8, 5.1].forEach((radius, index) => {
        const geometry = new THREE.RingGeometry(radius, radius + 0.06, 64);
        const material = new THREE.MeshBasicMaterial({
            color: index % 2 === 0 ? 0x3b82f6 : 0x8b5cf6,
            transparent: true,
            opacity: 0,
            side: THREE.DoubleSide
        });
        const ring = new THREE.Mesh(geometry, material);
        ring.rotation.x = Math.PI / 2.5;
        ring.rotation.y = index * 0.5;
        group.add(ring);
    });

    sectionObjects.about = group;
    scene.add(group);
}

function createProjectObjects() {
    const group = new THREE.Group();
    group.position.set(0, 45, -15);

    for (let index = 0; index < 8; index += 1) {
        const geometry = new THREE.BoxGeometry(0.9, 0.9, 0.9);
        const material = new THREE.MeshBasicMaterial({
            color: index % 2 === 0 ? 0x06b6d4 : 0x3b82f6,
            wireframe: true,
            transparent: true,
            opacity: 0
        });
        const cube = new THREE.Mesh(geometry, material);
        cube.position.set(
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 8
        );
        cube.scale.set(0.3, 0.3, 0.3);
        cube.userData = {
            basePosition: cube.position.clone(),
            rotSpeed: 0.004 + Math.random() * 0.01
        };
        group.add(cube);
    }

    sectionObjects.projects = group;
    scene.add(group);
}

function createContactObjects() {
    const group = new THREE.Group();
    group.position.set(0, 48, -18);

    const sphereGeometry = new THREE.SphereGeometry(2.3, 16, 16);
    const sphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x8b5cf6,
        wireframe: true,
        transparent: true,
        opacity: 0
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    group.add(sphere);

    const particleCount = mobileViewportQuery.matches ? 8 : 18;
    for (let index = 0; index < particleCount; index += 1) {
        const geometry = new THREE.SphereGeometry(0.08, 8, 8);
        const material = new THREE.MeshBasicMaterial({
            color: 0x06b6d4,
            transparent: true,
            opacity: 0
        });
        const particle = new THREE.Mesh(geometry, material);
        const phi = Math.random() * Math.PI;
        const theta = Math.random() * Math.PI * 2;
        const radius = 2.8 + Math.random() * 1.2;

        particle.userData = { phi, theta, radius };
        particle.position.set(
            radius * Math.sin(phi) * Math.cos(theta),
            radius * Math.cos(phi),
            radius * Math.sin(phi) * Math.sin(theta)
        );

        group.add(particle);
    }

    sectionObjects.contact = group;
    scene.add(group);
}

function animate() {
    if (!renderer || !scene || !camera) {
        return;
    }

    if (document.hidden) {
        animationFrameId = null;
        return;
    }

    animationFrameId = requestAnimationFrame(animate);

    const time = performance.now() * 0.001;

    targetX += (mouseX - targetX) * 0.03;
    targetY += (mouseY - targetY) * 0.03;

    camera.position.x = targetX * 0.6;
    camera.position.y = targetY * 0.35;
    camera.lookAt(scene.position);

    if (stars) {
        stars.rotation.y = time * 0.01;
        stars.rotation.x = time * 0.004;
    }

    if (nebula) {
        nebula.rotation.y = time * 0.04;
        nebula.rotation.x = Math.sin(time * 0.15) * 0.25;
    }

    if (skill3DGroup) {
        skill3DGroup.rotation.y += 0.0025;
        skill3DGroup.children.forEach((mesh, index) => {
            mesh.rotation.x += mesh.userData.speed;
            mesh.rotation.y += mesh.userData.speed * 0.8;
            mesh.position.y = Math.sin(time * 1.5 + index) * 0.35 + mesh.userData.yOffset;
        });
    }

    animateSectionObjects(time);
    animateWarpStars();

    renderer.render(scene, camera);
}

function handleVisibilityChange() {
    if (document.hidden) {
        if (animationFrameId !== null) {
            window.cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
        return;
    }

    if (animationFrameId === null && renderer) {
        animate();
    }
}

function animateSectionObjects(time) {
    if (sectionObjects.about) {
        sectionObjects.about.rotation.z += 0.002;
    }

    if (sectionObjects.projects) {
        sectionObjects.projects.children.forEach((cube, index) => {
            cube.rotation.x += cube.userData.rotSpeed;
            cube.rotation.y += cube.userData.rotSpeed * 0.7;
            cube.position.y = cube.userData.basePosition.y + Math.sin(time + index) * 0.35;
        });
    }

    if (sectionObjects.contact) {
        const sphere = sectionObjects.contact.children[0];
        sphere.rotation.x += 0.002;
        sphere.rotation.y += 0.003;

        for (let index = 1; index < sectionObjects.contact.children.length; index += 1) {
            const particle = sectionObjects.contact.children[index];
            const theta = particle.userData.theta + time * 0.35;
            const radius = particle.userData.radius;
            const phi = particle.userData.phi;

            particle.position.x = radius * Math.sin(phi) * Math.cos(theta);
            particle.position.z = radius * Math.sin(phi) * Math.sin(theta);
        }
    }
}

function animateWarpStars() {
    warpStars.forEach((line, index) => {
        if (!line.visible) {
            return;
        }

        line.position.z += 0.7 + index * 0.01;
        if (line.position.z > 16) {
            line.position.z = -20;
        }
    });
}

function activateWarp(opacity = 0.8) {
    const overlay = document.getElementById('warp-overlay');
    if (overlay) {
        overlay.classList.add('active');
    }

    warpStars.forEach((line) => {
        line.visible = true;
        line.material.opacity = opacity;
        line.position.z = -20 - Math.random() * 8;
    });
}

function deactivateWarp() {
    const overlay = document.getElementById('warp-overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }

    warpStars.forEach((line) => {
        line.visible = false;
        line.material.opacity = 0;
    });
}

function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
}

function onWindowResize() {
    if (!camera || !renderer) {
        return;
    }

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobileViewportQuery.matches ? 1.25 : 1.75));
}

function initLanguage() {
    const savedLanguage = localStorage.getItem('portfolio-language');
    if (savedLanguage && uiContent[savedLanguage]) {
        currentLanguage = savedLanguage;
    }

    document.querySelectorAll('.language-btn').forEach((button) => {
        button.addEventListener('click', () => setLanguage(button.dataset.language));
    });

    setLanguage(currentLanguage, { persist: false });
}

function setLanguage(language, options = {}) {
    if (!uiContent[language]) {
        return;
    }

    const { persist = true } = options;
    currentLanguage = language;

    if (persist) {
        localStorage.setItem('portfolio-language', language);
    }

    document.documentElement.lang = language;
    document.title = getUiText('metaTitle');

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
        descriptionMeta.setAttribute('content', getUiText('metaDescription'));
    }

    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach((meta) => {
        meta.setAttribute('content', getUiText('metaTitle'));
    });
    document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]').forEach((meta) => {
        meta.setAttribute('content', getUiText('metaDescription'));
    });

    document.querySelectorAll('[data-i18n]').forEach((element) => {
        const value = getUiText(element.dataset.i18n);
        if (typeof value === 'string') {
            element.textContent = value;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
        const value = getUiText(element.dataset.i18nPlaceholder);
        if (typeof value === 'string') {
            element.setAttribute('placeholder', value);
        }
    });

    const mobileToggle = document.getElementById('mobile-toggle');
    if (mobileToggle) {
        setMobileMenuState(mobileToggle.classList.contains('active'));
    }

    const languageSwitch = document.querySelector('.language-switch');
    if (languageSwitch) {
        languageSwitch.setAttribute('aria-label', getUiText('nav.languageLabel'));
    }

    document.querySelectorAll('.language-btn').forEach((button) => {
        const isActive = button.dataset.language === language;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    initSkills();
    initProjects();
    initTypingEffect();

    if (currentOpenProjectId !== null) {
        window.showProjectModal(currentOpenProjectId);
    }

    if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
    }
}

function getUiText(path) {
    const value = path
        .split('.')
        .reduce((accumulator, key) => accumulator?.[key], uiContent[currentLanguage]);

    return value ?? '';
}

function getLocalizedValue(value) {
    if (value && typeof value === 'object' && !Array.isArray(value) && ('fr' in value || 'en' in value)) {
        return value[currentLanguage] || value.fr || value.en || '';
    }

    return value;
}

function initSkills() {
    const container = document.getElementById('skills-container');
    if (!container) {
        return;
    }

    container.replaceChildren();

    skillGroups.forEach((groupId, groupIndex) => {
        const groupSkills = skills.filter((skill) => skill.group === groupId);
        const group = document.createElement('article');
        group.className = `skill-group is-${groupId}`;

        const header = document.createElement('header');
        header.className = 'skill-group-header';

        const headingWrapper = document.createElement('div');
        const eyebrow = document.createElement('span');
        eyebrow.className = 'skill-group-index';
        eyebrow.textContent = `0${groupIndex + 1}`;

        const title = document.createElement('h3');
        title.className = 'skill-group-title';
        title.textContent = getUiText(`skills.groups.${groupId}.title`);

        const description = document.createElement('p');
        description.className = 'skill-group-description';
        description.textContent = getUiText(`skills.groups.${groupId}.description`);

        const count = document.createElement('span');
        count.className = 'skill-group-count';
        count.textContent = String(groupSkills.length).padStart(2, '0');

        headingWrapper.append(eyebrow, title);
        header.append(headingWrapper, count);

        const list = document.createElement('div');
        list.className = 'skill-group-list';

        groupSkills.forEach((skill) => {
            const skillIndex = skills.indexOf(skill);
            const card = document.createElement('div');
            card.className = 'skill-card';
            card.dataset.testid = `skill-${slugify(skill.name)}`;
            card.style.setProperty('--skill-color', skill.color);

            const icon = document.createElement('span');
            icon.className = 'skill-icon-svg';
            icon.textContent = skill.label;

            const name = document.createElement('span');
            name.className = 'skill-name';
            name.textContent = skill.name;

            card.append(icon, name);
            card.addEventListener('mouseenter', () => highlightSkill3D(skillIndex));
            card.addEventListener('mouseleave', () => resetSkill3D(skillIndex));
            if (document.body.dataset.animationsReady === 'true') {
                card.classList.add('visible');
            }
            list.appendChild(card);
        });

        group.append(header, description, list);
        container.appendChild(group);
    });
}

function highlightSkill3D(index) {
    const mesh = skillObjects3D[index];
    if (!mesh) {
        return;
    }

    mesh.scale.set(1.45, 1.45, 1.45);
    mesh.material.opacity = 1;
}

function resetSkill3D(index) {
    const mesh = skillObjects3D[index];
    if (!mesh) {
        return;
    }

    mesh.scale.set(1, 1, 1);
    mesh.material.opacity = 0.72;
}

function initProjects() {
    let container = document.getElementById('projects-container');
    if (!container) {
        return;
    }

    const freshContainer = container.cloneNode(false);
    container.replaceWith(freshContainer);
    container = freshContainer;

    container.replaceChildren();
    container.className = 'projects-showcase';

    const carousel = document.createElement('div');
    carousel.className = 'projects-carousel';
    carousel.tabIndex = 0;
    carousel.setAttribute('role', 'region');
    carousel.setAttribute('aria-label', getUiText('projects.titleAccent'));

    const viewport = document.createElement('div');
    viewport.className = 'projects-carousel-viewport';
    viewport.dataset.testid = 'projects-carousel-viewport';

    projects.forEach((project, index) => {
        const card = document.createElement('article');
        card.className = 'project-card';
        card.dataset.testid = `project-${project.id}`;
        card.dataset.projectIndex = String(index);

        const imageWrapper = document.createElement('div');
        imageWrapper.className = 'project-image-wrapper';
        if (project.imageType === 'logo') {
            imageWrapper.classList.add('is-logo-tile');
        }

        const image = document.createElement('img');
        image.className = 'project-image';
        image.src = project.image;
        image.alt = getLocalizedValue(project.title);
        image.loading = index === 0 ? 'eager' : 'lazy';

        const overlay = document.createElement('div');
        overlay.className = 'project-overlay';

        const imageIndex = document.createElement('span');
        imageIndex.className = 'project-image-index';
        imageIndex.textContent = `${String(index + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`;

        imageWrapper.append(image, overlay, imageIndex);

        const content = document.createElement('div');
        content.className = 'project-content';

        const header = document.createElement('div');
        header.className = 'project-header';

        const titleGroup = document.createElement('div');
        titleGroup.className = 'project-title-group';

        const title = document.createElement('h3');
        title.className = 'project-title';
        title.textContent = getLocalizedValue(project.title);

        titleGroup.appendChild(title);

        header.append(titleGroup, createStatusBadge(project.status));

        const description = document.createElement('p');
        description.className = 'project-description';
        description.textContent = getLocalizedValue(project.description);

        const techList = document.createElement('div');
        techList.className = 'project-tech';
        project.technologies.forEach((tech) => techList.appendChild(createTechTag(tech)));

        const links = document.createElement('div');
        links.className = 'project-links';
        if (project.status !== 'code') {
            links.appendChild(createProjectAnchor(project.demoUrl, getUiText('projects.demo'), `demo-link-${project.id}`, true));
        }

        if (!project.hideCode) {
            links.appendChild(createProjectAnchor(project.codeUrl, getLocalizedValue(project.codeLabel) || getUiText('projects.viewCode'), `code-link-${project.id}`, false));
        }

        links.appendChild(createMoreButton(project.id));

        content.append(header, description, techList, links);
        card.append(imageWrapper, content);

        card.classList.add('visible');

        viewport.appendChild(card);
    });

    const controls = document.createElement('div');
    controls.className = 'projects-carousel-controls';

    const previousButton = createProjectNavButton('previous', '‹');
    const nextButton = createProjectNavButton('next', '›');
    const navigation = document.createElement('div');
    navigation.className = 'projects-carousel-navigation';

    const position = document.createElement('div');
    position.className = 'projects-carousel-position';
    position.setAttribute('aria-live', 'polite');

    const positionLabel = document.createElement('span');
    positionLabel.className = 'projects-carousel-label';
    positionLabel.textContent = getUiText('projects.selection');

    const activeTitle = document.createElement('strong');
    activeTitle.className = 'projects-carousel-active-title';

    const counter = document.createElement('span');
    counter.className = 'projects-carousel-counter';

    position.append(positionLabel, activeTitle, counter);

    const dots = document.createElement('div');
    dots.className = 'projects-carousel-dots';
    dots.dataset.testid = 'projects-carousel-dots';
    dots.setAttribute('role', 'group');
    dots.setAttribute('aria-label', getUiText('projects.pagination'));

    projects.forEach((project, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'project-dot';
        dot.dataset.projectIndex = String(index);
        dot.dataset.testid = `project-dot-${project.id}`;
        dot.setAttribute('aria-label', getLocalizedValue(project.title));
        dot.addEventListener('click', () => setActiveProject(index));
        dots.appendChild(dot);
    });

    navigation.append(position, dots);
    controls.append(previousButton, navigation, nextButton);
    carousel.append(viewport, controls);
    container.append(carousel, createProjectDirectory());

    bindProjectCarouselEvents(carousel);
    setActiveProject(Math.min(activeProjectIndex, projects.length - 1), { focus: false });

    if (typeof ScrollTrigger !== 'undefined') {
        requestAnimationFrame(() => ScrollTrigger.refresh());
    }
}

function createProjectDirectory() {
    const directory = document.createElement('aside');
    directory.className = 'projects-directory';
    directory.setAttribute('aria-label', getUiText('projects.directoryTitle'));

    const header = document.createElement('div');
    header.className = 'projects-directory-header';

    const kicker = document.createElement('span');
    kicker.className = 'projects-directory-kicker';
    kicker.textContent = getUiText('projects.directoryKicker');

    const title = document.createElement('h3');
    title.textContent = getUiText('projects.directoryTitle');

    const hint = document.createElement('p');
    hint.textContent = getUiText('projects.directoryHint');

    header.append(kicker, title, hint);

    const list = document.createElement('div');
    list.className = 'projects-directory-list';

    projects.forEach((project, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'project-directory-item';
        button.dataset.projectIndex = String(index);

        const number = document.createElement('span');
        number.className = 'project-directory-number';
        number.textContent = String(index + 1).padStart(2, '0');

        const copy = document.createElement('span');
        copy.className = 'project-directory-copy';

        const projectTitle = document.createElement('strong');
        projectTitle.textContent = getLocalizedValue(project.title);

        const stack = document.createElement('small');
        stack.textContent = project.technologies.slice(0, 2).join(' · ');

        const state = document.createElement('span');
        state.className = `project-directory-state ${project.status === 'live' ? 'is-live' : 'is-progress'}`;
        state.setAttribute('aria-hidden', 'true');

        copy.append(projectTitle, stack);
        button.append(number, copy, state);
        button.setAttribute('aria-label', getLocalizedValue(project.title));
        button.addEventListener('click', () => setActiveProject(index));
        list.appendChild(button);
    });

    directory.append(header, list);
    return directory;
}

function createProjectNavButton(direction, label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `project-nav-btn is-${direction}`;
    button.dataset.testid = `project-nav-${direction}`;
    button.setAttribute('aria-label', direction === 'previous' ? getUiText('projects.previous') : getUiText('projects.next'));
    button.textContent = label;
    button.addEventListener('click', () => {
        setActiveProject(direction === 'previous' ? activeProjectIndex - 1 : activeProjectIndex + 1);
    });
    return button;
}

function bindProjectCarouselEvents(container) {
    container.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            setActiveProject(activeProjectIndex - 1);
        }

        if (event.key === 'ArrowRight') {
            event.preventDefault();
            setActiveProject(activeProjectIndex + 1);
        }
    });

    container.addEventListener('touchstart', (event) => {
        const touch = event.changedTouches[0];
        projectTouchStartX = touch.clientX;
        projectTouchStartY = touch.clientY;
    }, { passive: true });

    container.addEventListener('touchend', (event) => {
        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - projectTouchStartX;
        const deltaY = touch.clientY - projectTouchStartY;

        if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
            setActiveProject(deltaX > 0 ? activeProjectIndex - 1 : activeProjectIndex + 1);
        }
    }, { passive: true });
}

function setActiveProject(index, options = {}) {
    const { focus = true } = options;
    const total = projects.length;
    if (!total) {
        return;
    }

    activeProjectIndex = (index + total) % total;

    document.querySelectorAll('.project-card').forEach((card) => {
        const cardIndex = Number(card.dataset.projectIndex);
        let offset = cardIndex - activeProjectIndex;

        if (offset > total / 2) {
            offset -= total;
        } else if (offset < -total / 2) {
            offset += total;
        }

        const isVisible = Math.abs(offset) <= 2;
        card.classList.toggle('is-active', offset === 0);
        card.classList.toggle('is-prev', offset === -1);
        card.classList.toggle('is-next', offset === 1);
        card.classList.toggle('is-hidden-card', !isVisible);
        card.style.setProperty('--project-offset', String(offset));
        card.setAttribute('aria-hidden', offset === 0 ? 'false' : 'true');
    });

    document.querySelectorAll('.project-dot').forEach((dot) => {
        const isActive = Number(dot.dataset.projectIndex) === activeProjectIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-current', isActive ? 'true' : 'false');
    });

    document.querySelectorAll('.project-directory-item').forEach((item) => {
        const isActive = Number(item.dataset.projectIndex) === activeProjectIndex;
        item.classList.toggle('active', isActive);
        item.setAttribute('aria-current', isActive ? 'true' : 'false');
        if (isActive && !mobileViewportQuery.matches) {
            item.scrollIntoView({ block: 'nearest' });
        }
    });

    const activeProject = projects[activeProjectIndex];
    const activeTitle = document.querySelector('.projects-carousel-active-title');
    const counter = document.querySelector('.projects-carousel-counter');

    if (activeTitle) {
        activeTitle.textContent = getLocalizedValue(activeProject.title);
    }

    if (counter) {
        counter.textContent = `${String(activeProjectIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }

    if (focus) {
        document.querySelector('.projects-carousel')?.focus({ preventScroll: true });
    }
}

function createStatusBadge(status) {
    const badge = document.createElement('span');
    badge.className = `project-status ${status === 'live' ? 'is-live' : 'is-progress'}`;
    badge.textContent = getUiText(`projects.status.${status}`);
    return badge;
}

function createTechTag(label) {
    const tag = document.createElement('span');
    tag.className = 'tech-tag';
    tag.textContent = label;
    return tag;
}

function createProjectAnchor(url, label, testId, isDemo) {
    const anchor = document.createElement('a');
    anchor.className = `project-link ${isDemo ? 'is-demo' : 'is-code'}`;
    anchor.dataset.testid = testId;

    if (url) {
        anchor.href = url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
    } else {
        anchor.classList.add('is-disabled');
        anchor.href = '#';
        anchor.setAttribute('aria-disabled', 'true');
        anchor.tabIndex = -1;
    }

    anchor.appendChild(createInlineIcon(isDemo ? 'external' : 'code'));
    anchor.append(document.createTextNode(url ? label : getUiText('projects.demoSoon')));
    return anchor;
}

function createMoreButton(projectId) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'project-link-more';
    button.dataset.testid = `more-link-${projectId}`;
    button.textContent = getUiText('projects.more');
    button.addEventListener('click', () => window.showProjectModal(projectId));
    return button;
}

function createInlineIcon(type) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');

    if (type === 'external') {
        const path1 = document.createElementNS(svgNS, 'path');
        path1.setAttribute('d', 'M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6');
        const polyline = document.createElementNS(svgNS, 'polyline');
        polyline.setAttribute('points', '15 3 21 3 21 9');
        const line = document.createElementNS(svgNS, 'line');
        line.setAttribute('x1', '10');
        line.setAttribute('y1', '14');
        line.setAttribute('x2', '21');
        line.setAttribute('y2', '3');
        svg.append(path1, polyline, line);
    } else {
        const polyline1 = document.createElementNS(svgNS, 'polyline');
        polyline1.setAttribute('points', '16 18 22 12 16 6');
        const polyline2 = document.createElementNS(svgNS, 'polyline');
        polyline2.setAttribute('points', '8 6 2 12 8 18');
        svg.append(polyline1, polyline2);
    }

    return svg;
}

window.showProjectModal = function showProjectModal(projectId) {
    const project = projects.find((item) => item.id === projectId);
    const modal = document.getElementById('project-modal');
    const content = modal?.querySelector('.modal-content');

    if (!project || !modal || !content) {
        return;
    }

    content.replaceChildren();

    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'modal-close';
    closeButton.dataset.testid = 'modal-close';
    closeButton.setAttribute('aria-label', getUiText('projects.modal.closeLabel'));
    closeButton.textContent = 'x';
    closeButton.addEventListener('click', window.closeProjectModal);

    const image = document.createElement('img');
    image.className = 'modal-image';
    if (project.imageType === 'logo') {
        image.classList.add('is-logo');
    }
    image.src = project.image;
    image.alt = getLocalizedValue(project.title);

    const title = document.createElement('h2');
    title.id = 'project-modal-title';
    title.className = 'modal-title';
    title.textContent = getLocalizedValue(project.title);

    const descriptionSection = createModalSection(getUiText('projects.modal.description'), getLocalizedValue(project.longDescription));
    const challengeSection = createModalSection(getUiText('projects.modal.challenge'), getLocalizedValue(project.challenges));

    const techSection = document.createElement('div');
    techSection.className = 'modal-section';
    const techHeading = document.createElement('h4');
    techHeading.textContent = getUiText('projects.modal.technologies');
    const techList = document.createElement('div');
    techList.className = 'project-tech';
    project.technologies.forEach((tech) => techList.appendChild(createTechTag(tech)));
    techSection.append(techHeading, techList);

    const meta = document.createElement('div');
    meta.className = 'modal-meta';
    meta.append(
        createModalSection(getUiText('projects.modal.duration'), getLocalizedValue(project.duration)),
        createModalSection(getUiText('projects.modal.role'), getLocalizedValue(project.role))
    );

    const buttons = document.createElement('div');
    buttons.className = 'modal-buttons';
    if (project.status !== 'code') {
        buttons.appendChild(createModalButton(project.demoUrl, getUiText('projects.modal.viewDemo'), 'modal-demo-btn', 'modal-btn modal-btn-primary'));
    }

    if (!project.hideCode) {
        buttons.appendChild(createModalButton(project.codeUrl, getLocalizedValue(project.codeLabel) || getUiText('projects.viewCode'), 'modal-code-btn', 'modal-btn modal-btn-secondary'));
    }

    content.append(closeButton, image, title, descriptionSection, techSection, challengeSection, meta, buttons);

    lastFocusedElement = document.activeElement;
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    currentOpenProjectId = projectId;
    window.requestAnimationFrame(() => closeButton.focus());
};

function createModalSection(title, text) {
    const section = document.createElement('div');
    section.className = 'modal-section';

    const heading = document.createElement('h4');
    heading.textContent = title;

    const paragraph = document.createElement('p');
    paragraph.textContent = text;

    section.append(heading, paragraph);
    return section;
}

function createModalButton(url, label, testId, className) {
    const anchor = document.createElement('a');
    anchor.className = className;
    anchor.dataset.testid = testId;
    anchor.textContent = url ? label : getUiText('projects.modal.unavailable');

    if (url) {
        anchor.href = url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
    } else {
        anchor.classList.add('is-disabled');
        anchor.href = '#';
        anchor.setAttribute('aria-disabled', 'true');
        anchor.tabIndex = -1;
    }

    return anchor;
}

window.closeProjectModal = function closeProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal || modal.classList.contains('hidden')) {
        return;
    }

    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    currentOpenProjectId = null;
    if (lastFocusedElement instanceof HTMLElement) {
        lastFocusedElement.focus({ preventScroll: true });
    }
    lastFocusedElement = null;
};

document.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal-backdrop')) {
        window.closeProjectModal();
    }
});

document.addEventListener('keydown', (event) => {
    const modal = document.getElementById('project-modal');
    const isModalOpen = modal && !modal.classList.contains('hidden');

    if (event.key === 'Escape' && isModalOpen) {
        window.closeProjectModal();
    }

    if (event.key === 'Tab' && isModalOpen) {
        const focusableElements = [...modal.querySelectorAll(
            'a[href]:not([aria-disabled="true"]), button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )];

        if (!focusableElements.length) {
            return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
            event.preventDefault();
            lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
            event.preventDefault();
            firstElement.focus();
        }
    }
});

function setMobileMenuState(isOpen) {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    mobileToggle?.classList.toggle('active', isOpen);
    navLinks?.classList.toggle('active', isOpen);
    mobileToggle?.setAttribute('aria-expanded', String(isOpen));
    mobileToggle?.setAttribute('aria-label', getUiText(isOpen ? 'nav.mobileCloseLabel' : 'nav.mobileLabel'));
}

function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLogo = document.querySelector('.nav-logo');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    navLogo?.addEventListener('click', () => window.scrollToSection('hero'));

    mobileToggle?.addEventListener('click', () => {
        setMobileMenuState(!mobileToggle.classList.contains('active'));
    });

    navLinks?.querySelectorAll('.nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            setMobileMenuState(false);
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mobileToggle?.classList.contains('active')) {
            setMobileMenuState(false);
            mobileToggle.focus();
        }
    });

    window.addEventListener('resize', () => {
        if (!mobileViewportQuery.matches) {
            setMobileMenuState(false);
        }
    });

    window.addEventListener('scroll', () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        }
        updateActiveSection();
    });
}

function updateActiveSection() {
    const navLinks = document.querySelectorAll('.nav-link');
    const progressDots = document.querySelectorAll('.progress-dot');

    sectionIds.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (!section) {
            return;
        }

        const rect = section.getBoundingClientRect();
        const isActive = rect.top <= 180 && rect.bottom >= 180;

        if (isActive) {
            navLinks.forEach((link) => link.classList.toggle('active', link.dataset.section === sectionId));
            progressDots.forEach((dot) => dot.classList.toggle('active', dot.dataset.section === sectionId));
        }
    });
}

window.scrollToSection = function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (!element) {
        return;
    }

    const offset = 80;
    const top = element.offsetTop - offset;
    window.scrollTo({ top, behavior: reducedMotionQuery.matches ? 'auto' : 'smooth' });
};

function initProgressDots() {
    document.querySelectorAll('.progress-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
            const sectionId = dot.dataset.section;
            if (sectionId) {
                window.scrollToSection(sectionId);
            }
        });
    });
}

function initScrollAnimations() {
    if (reducedMotionQuery.matches || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        revealStaticContent();
        return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const isMobileViewport = window.matchMedia('(max-width: 768px)').matches;

    gsap.utils.toArray('.section-title').forEach((title) => {
        gsap.to(title, {
            scrollTrigger: {
                trigger: title,
                start: 'top 82%'
            },
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out'
        });
    });

    gsap.utils.toArray('.section-intro, .collaboration-card, .availability-panel').forEach((element, index) => {
        gsap.fromTo(element, {
            opacity: 0,
            y: 28
        }, {
            scrollTrigger: {
                trigger: element,
                start: 'top 88%'
            },
            opacity: 1,
            y: 0,
            duration: 0.55,
            delay: index * 0.04,
            ease: 'power2.out'
        });
    });

    gsap.utils.toArray('.skill-card').forEach((card, index) => {
        gsap.to(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 88%'
            },
            opacity: 1,
            y: 0,
            duration: 0.45,
            delay: index * 0.04,
            ease: 'power2.out'
        });
    });

    if (isMobileViewport) {
        gsap.set('.projects-carousel', { opacity: 1, y: 0 });
        document.querySelectorAll('.project-card').forEach((card) => card.classList.add('visible'));
        setActiveProject(activeProjectIndex, { focus: false });
    } else {
        gsap.fromTo('.projects-carousel', {
            opacity: 0,
            y: 34
        }, {
            scrollTrigger: {
                trigger: '.projects-carousel',
                start: 'top 88%'
            },
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
            onComplete: () => {
                document.querySelectorAll('.project-card').forEach((card) => card.classList.add('visible'));
                setActiveProject(activeProjectIndex, { focus: false });
            }
        });
    }

    gsap.from('.hero-content > *', {
        opacity: 0,
        y: 36,
        duration: 0.85,
        stagger: 0.12,
        delay: 1.05,
        ease: 'power2.out'
    });

    ScrollTrigger.create({
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
            if (!camera) {
                return;
            }

            camera.position.z = 6 + self.progress * 3.8;
            camera.rotation.z = Math.sin(self.progress * Math.PI) * 0.035;
        }
    });

    bindSectionWarp('#about', sectionObjects.about, 0.55, 800, (object) => {
        object.children.forEach((ring, index) => {
            gsap.to(ring.material, {
                opacity: 0.34 + index * 0.08,
                duration: 0.7,
                delay: index * 0.12
            });
        });
    });

    bindSectionWarp('#skills', skill3DGroup, 0.68, 650, () => {
        if (!skill3DGroup) {
            return;
        }

        gsap.to(skill3DGroup.rotation, {
            y: skill3DGroup.rotation.y + Math.PI * 0.15,
            duration: 1.4,
            ease: 'power2.out'
        });
    });

    bindSectionWarp('#projects', sectionObjects.projects, 0.82, 700, (object) => {
        object.children.forEach((cube, index) => {
            gsap.to(cube.material, {
                opacity: 0.58,
                duration: 0.45,
                delay: index * 0.03
            });
            gsap.to(cube.scale, {
                x: 1,
                y: 1,
                z: 1,
                duration: 0.65,
                delay: index * 0.03,
                ease: 'back.out(1.6)'
            });
        });
    });

    bindSectionWarp('#contact', sectionObjects.contact, 1, 850, (object) => {
        object.children.forEach((item, index) => {
            gsap.to(item.material, {
                opacity: index === 0 ? 0.34 : 0.82,
                duration: 0.7,
                delay: index * 0.02
            });
        });
    });

    document.body.dataset.animationsReady = 'true';
}

function revealStaticContent() {
    document.querySelectorAll('.section-title, .section-intro, .collaboration-card, .availability-panel, .skill-card')
        .forEach((element) => {
            element.classList.add('visible');
            element.style.opacity = '1';
            element.style.transform = 'none';
        });
    document.querySelectorAll('.project-card').forEach((card) => card.classList.add('visible'));
    setActiveProject(activeProjectIndex, { focus: false });
    document.body.dataset.animationsReady = 'true';
}

function bindSectionWarp(trigger, object3D, warpOpacity, timeout, onEnterCallback) {
    if (typeof ScrollTrigger === 'undefined') {
        return;
    }

    ScrollTrigger.create({
        trigger,
        start: 'top 82%',
        end: 'bottom 18%',
        onEnter: () => {
            activateWarp(warpOpacity);
            window.setTimeout(deactivateWarp, timeout);
            revealObjectGroup(object3D, onEnterCallback);
        },
        onEnterBack: () => revealObjectGroup(object3D, onEnterCallback),
        onLeave: () => hideObjectGroup(object3D),
        onLeaveBack: () => hideObjectGroup(object3D, true)
    });
}

function revealObjectGroup(object3D, callback) {
    if (!object3D) {
        return;
    }

    gsap.to(object3D.position, {
        y: 0,
        duration: 1.25,
        ease: 'power2.out'
    });

    if (typeof callback === 'function') {
        callback(object3D);
    }
}

function hideObjectGroup(object3D, leaveBack = false) {
    if (!object3D) {
        return;
    }

    gsap.to(object3D.position, {
        y: leaveBack ? -20 : 20,
        duration: 0.9,
        ease: 'power2.inOut'
    });

    object3D.children?.forEach((item) => {
        if (item.material?.opacity !== undefined) {
            gsap.to(item.material, {
                opacity: 0,
                duration: 0.35
            });
        }
    });
}

function initTypingEffect() {
    const typingText = document.getElementById('typing-text');
    if (!typingText) {
        return;
    }

    if (typingIntervalId) {
        window.clearInterval(typingIntervalId);
    }

    const words = getUiText('hero.rotatingWords');
    if (!Array.isArray(words) || words.length === 0) {
        return;
    }

    let wordIndex = 0;

    typingText.textContent = words[wordIndex];

    if (reducedMotionQuery.matches) {
        return;
    }

    function rotateWord() {
        typingText.classList.add('is-changing');

        window.setTimeout(() => {
            wordIndex = (wordIndex + 1) % words.length;
            typingText.textContent = words[wordIndex];
            typingText.classList.remove('is-changing');
        }, 220);
    }

    typingIntervalId = window.setInterval(rotateWord, 2200);
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('contact-status');
    const submitButton = form?.querySelector('button[type="submit"]');

    if (!form || !status || !submitButton) {
        return;
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        setFormStatus(status, '', '');
        submitButton.disabled = true;
        submitButton.classList.add('is-loading');

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    Accept: 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Form submission failed');
            }

            form.reset();
            setFormStatus(status, 'is-success', getUiText('contact.form.success'));
        } catch (error) {
            setFormStatus(status, 'is-error', getUiText('contact.form.error'));
        } finally {
            submitButton.disabled = false;
            submitButton.classList.remove('is-loading');
        }
    });
}

function setFormStatus(element, stateClass, message) {
    element.className = 'form-status';

    if (!message) {
        element.classList.add('hidden');
        element.textContent = '';
        return;
    }

    element.classList.add(stateClass);
    element.textContent = message;
}

function secureBlankLinks() {
    document.querySelectorAll('a[target="_blank"]').forEach((link) => {
        if (!link.rel.includes('noopener')) {
            link.rel = 'noopener noreferrer';
        }
    });
}

function slugify(value) {
    return value
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}
