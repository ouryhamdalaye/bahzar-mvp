# BahZar Shop

**BahZar Shop** est un marché en ligne guinéen conçu comme une Progressive Web Application (PWA) qui permet aux utilisateurs d'acheter et de vendre directement, sans intermédiaires. L'objectif est d'offrir une plateforme conviviale, sécurisée et adaptée aux utilisateurs avec des connexions mobiles limitées.

> **Votre marché local, votre communauté** - Achetez et vendez directement, sans intermédiaires.

## 🎯 Vue d'ensemble

BahZar Shop est une plateforme de marketplace inspirée de Jumia et Le Bon Coin, adaptée au contexte guinéen. La plateforme permet aux utilisateurs de publier des annonces avec photos, descriptions et localisation, rechercher par ville, catégorie ou prix, et communiquer via un système de messagerie interne.

## 🚀 Fonctionnalités

### Actuellement implémentées (Prototype)

- ✅ **Page de connexion** avec authentification par email/téléphone
- ✅ **Page d'accueil** avec barre de recherche principale
- ✅ **Navigation** responsive avec barre de navigation sticky
- ✅ **Grille de catégories** avec 10 catégories populaires
- ✅ **Listings d'annonces** avec cartes produits
- ✅ **Design mobile-first** optimisé pour petits écrans
- ✅ **Thème africain** avec couleurs chaudes et vibrantes
- ✅ **Interface en français**

### À venir

- 🔄 Authentification complète (email/téléphone)
- 🔄 Système de profil vendeur avec notes
- 🔄 Publication d'annonces avec photos
- 🔄 Recherche avancée par ville, catégorie, prix
- 🔄 Système de messagerie interne
- 🔄 Paiement (Wave, Orange Money, cartes prépayées)
- 🔄 Interface d'administration
- 🔄 Application native mobile
- 🔄 Recherche vocale
- 🔄 Chatbot de support
- 🔄 Dashboard pour vendeurs
- 🔄 Offre premium pour professionnels

## 🛠️ Stack technologique

- **Framework**: Next.js 16.0.1 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS v4
- **Composants UI**: Shadcn/ui (style personnalisé)
- **Icônes**: Lucide React
- **Font**: Inter (Google Fonts)

## 📁 Structure du projet

```
bahzar/
├── app/                      # Pages et routes Next.js
│   ├── page.tsx             # Page de connexion (/)
│   ├── home/
│   │   └── page.tsx         # Page d'accueil marketplace (/home)
│   ├── layout.tsx           # Layout principal
│   └── globals.css          # Styles globaux et thème
├── components/
│   ├── shared/              # Composants partagés
│   │   ├── navbar.tsx       # Barre de navigation
│   │   ├── search-bar.tsx   # Barre de recherche principale
│   │   ├── category-grid.tsx # Grille de catégories
│   │   ├── listing-card.tsx # Carte produit/annonce
│   │   ├── footer.tsx       # Pied de page
│   │   └── password-input.tsx # Input mot de passe avec toggle
│   └── ui/                  # Composants UI de base (Shadcn)
│       ├── button.tsx
│       ├── input.tsx
│       └── card.tsx
├── lib/
│   └── utils.ts             # Utilitaires (cn, etc.)
├── public/
│   └── logos/               # Logos BahZar
└── package.json
```

## 🎨 Design & Thème

Le design de BahZar Shop s'inspire de l'esthétique africaine avec :

- **Palette de couleurs** : Tons chauds et vibrants (orange, ambre, jaune)
- **Typographie** : Police Inter pour un rendu moderne et lisible
- **Style** : Équilibre entre Jumia (e-commerce moderne) et Le Bon Coin (marketplace locale)
- **Approche** : Mobile-first avec responsive design
- **Ton** : Moderne, local et digne de confiance

### Couleurs principales

- **Primary** : Orange chaud (#d97706)
- **Accent** : Orange vif (#ea580c)
- **Background** : Crème chaud (#fef9f4)
- **Foreground** : Brun foncé (#2c1810)

## 🚀 Installation et démarrage

### Prérequis

- Node.js 18+ 
- npm, yarn, pnpm ou bun

### Installation

1. Cloner le repository :
```bash
git clone <repository-url>
cd bahzar
```

2. Installer les dépendances :
```bash
npm install
```

3. Lancer le serveur de développement :
```bash
npm run dev
```

4. Ouvrir [http://localhost:3000](http://localhost:3000) dans votre navigateur

### Scripts disponibles

- `npm run dev` - Lance le serveur de développement
- `npm run build` - Build la production
- `npm run start` - Lance le serveur de production
- `npm run lint` - Vérifie le code avec ESLint

## 📱 Pages

### Page de connexion (`/`)
- Authentification par email ou numéro de téléphone
- Toggle pour afficher/masquer le mot de passe
- Lien pour créer un compte
- Design avec logo et gradient chaud

### Page d'accueil (`/home`)
- Barre de navigation avec logo et actions utilisateur
- Barre de recherche principale (focus)
- Grille de catégories (10 catégories)
- Section d'annonces récentes/featured
- Footer avec liens et informations

## 🔮 Modèle économique (planifié)

Le modèle économique est basé sur :
- **Frais par annonce** : 5,000 à 10,000 GNF selon la catégorie
- **Phase de lancement** : Gratuit (fees désactivées)
- **Futur** : Intégration paiements (Wave, Orange Money, cartes prépayées)

## 📝 Notes de développement

- Actuellement, **toutes les fonctionnalités sont mockées** - pas de backend ni d'API pour l'instant
- La page de connexion redirige vers `/home` après soumission (mock)
- Les composants sont réutilisables et organisés dans `components/shared/`
- Le dossier `app/` est strictement réservé aux pages et navigation
- Tout le reste (composants, lib, utils) vit à la racine du projet

## 🤝 Contribution

Ce projet est en phase de prototypage. La structure est mise en place pour faciliter l'ajout de fonctionnalités backend et d'intégrations futures.

## 📄 Licence

Projet privé - Tous droits réservés © 2024 BahZar Shop

---

**Made with ❤️ for Guinea**
