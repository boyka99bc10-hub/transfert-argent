# KA Transfert d'Argent - Application Web

## 📋 Description du Projet

KA Transfert d'Argent est une application web moderne de gestion de transferts d'argent développée avec React.js et Vite. L'application permet de gérer les utilisateurs, les comptes bancaires et les transactions de manière intuitive et sécurisée.

## 👥 Équipe de Développement

- **Amy Sarr** - ID Étudiant: N03723520202
- **Ndeye Ndione Tine** - ID Étudiant: N03675520202  
- **Ahmadou Ka** - INE: N02616420201

## 🏗️ Architecture du Projet

### Structure des Dossiers
```
transfert-argent/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── NavBar.jsx          # Barre de navigation principale
│   │   ├── UsersList.jsx       # Liste des utilisateurs
│   │   ├── AccountsList.jsx    # Liste des comptes
│   │   ├── TransactionsList.jsx # Historique des transactions
│   │   ├── Transfer.jsx        # Interface de transfert
│   │   ├── CreateAccount.jsx   # Création de nouveaux comptes
│   │   └── Comptes.jsx         # Gestion des comptes (alternative)
│   ├── services/
│   │   ├── api.js              # Services API (utilisateurs/transactions)
│   │   └── apis.js             # Services API (comptes)
│   ├── assets/
│   │   └── react.svg
│   ├── App.jsx                 # Composant principal et routage
│   ├── main.jsx                # Point d'entrée de l'application
│   ├── App.css                 # Styles globaux
│   └── index.css               # Styles de base
├── package.json                # Dépendances et scripts
├── vite.config.js              # Configuration Vite
├── tailwind.config.js          # Configuration TailwindCSS
├── postcss.config.js           # Configuration PostCSS
└── eslint.config.js            # Configuration ESLint
```

## 🔧 Technologies Utilisées

### Frontend
- **React 19.1.1** - Bibliothèque de composants UI
- **Vite 7.1.7** - Outil de build moderne et rapide
- **React Router DOM 7.9.2** - Routage côté client
- **TailwindCSS 4.1.13** - Framework CSS utilitaire
- **Axios 1.12.2** - Client HTTP pour les requêtes API
- **Day.js 1.11.18** - Manipulation des dates

### Outils de Développement
- **ESLint** - Linting du code JavaScript
- **PostCSS** - Traitement CSS
- **Autoprefixer** - Préfixes CSS automatiques

## 📱 Composants Principaux

### 1. **NavBar.jsx** (`src/NavBar.jsx:5`)
- Barre de navigation responsive avec menu mobile
- Navigation vers toutes les sections de l'application
- Design moderne avec TailwindCSS et emojis

### 2. **UsersList.jsx** (`src/UsersList.jsx:6`)
- Affichage tabulaire des utilisateurs
- Fonctionnalités CRUD (lecture et suppression implémentées)
- Gestion d'erreurs avec messages utilisateur

### 3. **AccountsList.jsx** (`src/AccountsList.jsx:8`)
- Liste des comptes avec soldes
- Bouton de création de nouveaux comptes
- Interface claire et intuitive

### 4. **TransactionsList.jsx** (`src/TransactionsList.jsx:5`)
- Historique complet des transactions
- Affichage des détails (expéditeur, destinataire, montant, date)
- Fonction de suppression des transactions

### 5. **Transfer.jsx** (`src/Transfer.jsx:5`)
- Interface de transfert d'argent
- Formulaire avec validation
- Feedback utilisateur en temps réel

### 6. **CreateAccount.jsx** (`src/CreateAccount.jsx:5`)
- Création de nouveaux comptes bancaires
- Liaison avec les utilisateurs existants
- Validation des données d'entrée

## 🔌 Services API

### api.js (`src/api.js:3`)
- **URL de base**: `http://localhost:8080/api`
- **Endpoints utilisateurs**: GET, POST, PUT, DELETE `/utilisateurs`
- **Endpoints transactions**: GET, POST, PUT, DELETE `/transactions`  
- **Endpoints comptes**: GET, POST, PUT, DELETE `/comptes`
- **Opérations bancaires**: Dépôt, retrait, transfert

### apis.js (`src/apis.js:4`)
- Configuration alternative pour les comptes
- **Endpoints comptes**: `/accounts` (différent de api.js)
- Gestion des opérations financières

## 🎨 Interface Utilisateur

### Design System
- **Palette de couleurs**: Bleu primaire, orange pour transactions, vert pour comptes
- **Typographie**: Tailwind avec classes utilitaires
- **Layout**: Design responsive avec breakpoints mobile/desktop
- **Iconographie**: Emojis pour améliorer l'UX

### Navigation
- **Route principale**: `/` (page d'accueil)
- **Utilisateurs**: `/utilisateurs`
- **Comptes**: `/comptes` et `/comptes/create`
- **Transactions**: `/transactions`
- **Transferts**: `/transfert`

## 🚀 Fonctionnalités

### Gestion des Utilisateurs
- Visualisation de la liste des utilisateurs
- Suppression d'utilisateurs avec confirmation
- Affichage des informations (nom, email, téléphone)

### Gestion des Comptes
- Création de nouveaux comptes bancaires
- Consultation des soldes
- Association avec les utilisateurs
- Suppression sécurisée des comptes

### Gestion des Transactions
- Historique complet des mouvements
- Transferts entre comptes
- Suivi en temps réel des soldes
- Validation des montants et comptes

## 📋 Scripts Disponibles

```bash
npm run dev      # Démarrage du serveur de développement
npm run build    # Construction pour la production
npm run lint     # Vérification du code avec ESLint
npm run preview  # Prévisualisation du build de production
```

## 🔧 Configuration

### Backend Requis
L'application frontend nécessite un serveur backend REST API fonctionnant sur `http://localhost:8080` avec les endpoints suivants:
- `/api/utilisateurs`
- `/api/comptes` ou `/api/accounts`
- `/api/transactions`

### Variables d'Environnement
L'URL de l'API est configurée dans les fichiers de services et peut être modifiée selon l'environnement.

## 🎯 Points d'Amélioration Identifiés

1. **Cohérence API**: Standardiser les endpoints entre api.js et apis.js
2. **Validation**: Renforcer la validation côté client
3. **Gestion d'erreurs**: Améliorer le feedback utilisateur
4. **Tests**: Ajouter des tests unitaires et d'intégration
5. **Sécurité**: Implémenter l'authentification et l'autorisation
6. **Performance**: Optimiser le chargement des données

## 📱 Responsive Design

L'application est entièrement responsive avec:
- Menu mobile hamburger
- Tables scrollables horizontalement
- Formulaires adaptés aux petits écrans
- Navigation tactile optimisée

---

**Développé avec ❤️ par l'équipe KA Transfert d'Argent**