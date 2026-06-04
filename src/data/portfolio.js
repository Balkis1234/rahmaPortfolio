export const personalInfo = {
  name: "Rahma Habeshi",
  title: "Étudiante en ingénierie informatique (3ème année)",
  description:
    "Dynamique, autonome et rigoureuse, passionnée par le développement logiciel et les technologies modernes.",
  email: "Rahma.Habeshi@esprit.tn",
  phone: "+216 92 968 256",
  location: "Manouba, Tunisie",
  linkedin: "https://www.linkedin.com/in/rahma-habeshi-25aa363a9/",
  github: "",
  profilePhoto: "/profile.png",
};

export const navLinks = [
  { label: "Accueil", href: "#hero" },
  { label: "À propos", href: "#about" },
  { label: "Compétences", href: "#skills" },
  { label: "Expérience", href: "#experience" },
  { label: "Projets", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const aboutContent = {
  paragraphs: [
    "Étudiante en 3ème année d'ingénierie informatique à ESPRIT, je me spécialise dans le développement full-stack et l'exploration de nouvelles technologies. Mon parcours académique m'a permis de travailler sur des projets variés, allant des applications web et mobile aux systèmes embarqués.",
    "Curieuse et persévérante, j'aime relever des défis techniques et apprendre en continu. Mon stage en support IT m'a également permis de développer une approche orientée utilisateur et une rigueur opérationnelle au quotidien.",
  ],
  objectives: [
    "Approfondir mes compétences en développement full-stack",
    "Contribuer à des projets innovants en entreprise",
    "Évoluer vers des rôles en ingénierie logicielle",
    "Continuer à explorer l'IA et le machine learning",
  ],
};

export const skillCategories = [
  {
    title: "Langages",
    icon: "code",
    skills: ["Python", "Java", "C++", "C#", "PHP"],
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Frontend & Frameworks",
    icon: "layout",
    skills: ["HTML", "CSS", "JavaScript", "Angular", "Symfony", "Spring Boot"],
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Bases de données",
    icon: "database",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Oracle"],
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Outils",
    icon: "tool",
    skills: ["Git", "Linux", "Canva", "VS Code", "IntelliJ", "Postman"],
    color: "from-amber-500 to-orange-600",
  },
];

export const experiences = [
  {
    id: 1,
    role: "Stage IT Support",
    company: "SNDP / AGIL Energy",
    period: "Juin – Juillet 2023",
    description:
      "Support technique, maintenance des postes de travail et assistance aux utilisateurs au quotidien.",
    tasks: [
      "Résolution des incidents techniques et assistance aux utilisateurs",
      "Maintenance préventive et corrective des postes de travail",
      "Configuration et déploiement de logiciels",
      "Documentation des procédures et suivi des tickets",
    ],
    tags: ["Support IT", "Maintenance", "Helpdesk"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Application web Alzheimer",
    description:
      "Plateforme web dédiée à l'accompagnement et au suivi des patients atteints d'Alzheimer.",
    tech: ["Spring Boot", "Angular"],
    color: "from-violet-600/20 to-purple-600/20",
    accent: "border-violet-500/30",
  },
  {
    id: 2,
    title: "Prédiction de sentiments",
    description:
      "Modèle de machine learning pour analyser et classifier les sentiments dans des textes.",
    tech: ["Python", "Scikit-learn"],
    color: "from-cyan-600/20 to-blue-600/20",
    accent: "border-cyan-500/30",
  },
  {
    id: 3,
    title: "Gestion de dons caritatifs",
    description:
      "Système de gestion des dons avec notifications SMS pour les associations caritatives.",
    tech: ["Symfony", "Java", "Twilio"],
    color: "from-emerald-600/20 to-teal-600/20",
    accent: "border-emerald-500/30",
  },
  {
    id: 4,
    title: "Application desktop assurance",
    description:
      "Application de bureau pour la gestion de contrats d'assurance, intégrée à un module Arduino.",
    tech: ["C++", "Qt", "Arduino"],
    color: "from-amber-600/20 to-orange-600/20",
    accent: "border-amber-500/30",
  },
  {
    id: 5,
    title: "Application mobile e-commerce",
    description:
      "Application mobile de commerce en ligne développée avec une approche no-code/low-code.",
    tech: ["FlutterFlow"],
    color: "from-pink-600/20 to-rose-600/20",
    accent: "border-pink-500/30",
  },
  {
    id: 6,
    title: "Jeu 2D en C",
    description:
      "Jeu vidéo 2D développé en langage C avec la bibliothèque graphique SDL 1.2.",
    tech: ["C", "SDL 1.2"],
    color: "from-indigo-600/20 to-violet-600/20",
    accent: "border-indigo-500/30",
  },
];

export const certifications = [
  {
    id: 1,
    title: "Business English",
    year: "2023",
    issuer: "Certification linguistique",
    description:
      "Certification attestant d'un niveau professionnel en anglais des affaires.",
  },
];
