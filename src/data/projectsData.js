// Données simulées des projets
export const projectsData = [
    {
      id: 1,
      title: "E-Commerce Platform",
      shortDescription: "Plateforme de commerce en ligne complète avec panier et paiement",
      fullDescription: "Application e-commerce full-stack avec gestion des produits, panier d'achat, système de paiement intégré et interface d'administration. Développée avec React pour le front-end et Node.js/Express pour le back-end.",
      image: "/images/e-commerce.jpg",
      category: "Web App",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redux"],
      features: [
        "Authentification utilisateur",
        "Gestion du panier",
        "Paiement sécurisé",
        "Interface admin",
        "Recherche et filtres"
      ],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      date: "2024-01"
    },
    {
      id: 2,
      title: "Task Management App",
      shortDescription: "Application de gestion de tâches avec système de collaboration",
      fullDescription: "Application de productivité permettant de créer, organiser et suivre des tâches. Fonctionnalités de collaboration en temps réel avec drag & drop.",
      image: "/images/task mamagement app.jpg",
      category: "Productivity",
      technologies: ["React", "Firebase", "Material-UI", "React DnD"],
      features: [
        "Drag & drop",
        "Collaboration temps réel",
        "Notifications",
        "Filtres avancés",
        "Export de données"
      ],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      date: "2023-11"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      shortDescription: "Tableau de bord météo avec prévisions et visualisations",
      fullDescription: "Dashboard météo interactif affichant les conditions actuelles, prévisions sur 7 jours et graphiques de données météorologiques.",
      image: "/images/weather.jpg",
      category: "Dashboard",
      technologies: ["React", "API OpenWeather", "Chart.js", "CSS3"],
      features: [
        "Données en temps réel",
        "Prévisions 7 jours",
        "Graphiques interactifs",
        "Géolocalisation",
        "Favoris de villes"
      ],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      date: "2023-09"
    },
    {
      id: 4,
      title: "Social Media Dashboard",
      shortDescription: "Tableau de bord pour analyser les performances des réseaux sociaux",
      fullDescription: "Application d'analyse de réseaux sociaux avec statistiques détaillées, graphiques et rapports personnalisables.",
      image: "/images/social media dashbord.jpg",
      category: "Analytics",
      technologies: ["React", "D3.js", "Node.js", "PostgreSQL"],
      features: [
        "Analyses multi-plateformes",
        "Graphiques dynamiques",
        "Rapports exportables",
        "Planification de posts",
        "Alertes personnalisées"
      ],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      date: "2023-07"
    },
    {
      id: 5,
      title: "Blog Platform",
      shortDescription: "Plateforme de blog avec éditeur Markdown et commentaires",
      fullDescription: "Plateforme de blogging complète avec éditeur Markdown, système de commentaires, catégories et recherche full-text.",
      image: "/images/platform.jpg",
      category: "Content",
      technologies: ["React", "Express", "MongoDB", "Markdown"],
      features: [
        "Éditeur Markdown",
        "Système de commentaires",
        "SEO optimisé",
        "Recherche full-text",
        "Tags et catégories"
      ],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      date: "2023-05"
    },
    {
      id: 6,
      title: "Fitness Tracker",
      shortDescription: "Application de suivi d'activités sportives et nutrition",
      fullDescription: "Application mobile-first pour suivre les entraînements, la nutrition et les progrès. Graphiques de progression et plans d'entraînement personnalisés.",
      image: "/images/fitness.jpg",
      category: "Mobile App",
      technologies: ["React Native", "Firebase", "Redux", "Chart.js"],
      features: [
        "Suivi d'entraînements",
        "Journal nutritionnel",
        "Graphiques de progression",
        "Plans personnalisés",
        "Rappels et notifications"
      ],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      date: "2023-03"
    }
  ];
  
  // Catégories disponibles pour le filtrage
  export const categories = [
    "Tous",
    "Web App",
    "Mobile App",
    "Dashboard",
    "Analytics",
    "Productivity",
    "Content"
  ];