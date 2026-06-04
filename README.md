# Portfolio — Rahma Habeshi

Portfolio professionnel moderne développé avec **React**, **Vite** et **Tailwind CSS v4**.

## Démarrage rapide

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:5173](http://localhost:5173) dans votre navigateur.

## Build & déploiement

```bash
npm run build
npm run preview
```

Le dossier `dist/` peut être déployé sur Vercel, Netlify, GitHub Pages, etc.

## Personnalisation

Modifiez le fichier `src/data/portfolio.js` pour mettre à jour :

- Informations personnelles (nom, email, téléphone, localisation)
- Liens LinkedIn et GitHub
- Compétences, expériences, projets et certifications

### Photo professionnelle

Remplacez `public/profile.svg` par votre photo (`public/profile.jpg`) et mettez à jour `profilePhoto` dans `portfolio.js`.

### Liens sociaux

```js
linkedin: "https://linkedin.com/in/votre-profil",
github: "https://github.com/votre-compte",
```

## Structure du projet

```
src/
├── components/     # Composants React (Hero, About, Skills, etc.)
├── data/           # Données du portfolio
├── hooks/          # Hooks personnalisés (animations au scroll)
├── App.jsx         # Layout principal
└── index.css       # Styles Tailwind + animations
```

## Sections

- Hero avec photo et boutons d'action
- À propos & objectifs
- Compétences techniques
- Expérience professionnelle
- Projets académiques
- Certifications
- Contact avec formulaire
