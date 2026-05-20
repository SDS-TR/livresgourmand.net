# livresgourmands.net

Plateforme de commerce électronique spécialisée dans la vente de **livres de cuisine**, pour les niveaux débutant, amateur et chef professionnel.

---

## Description du projet

**livresgourmands.net** est une plateforme e-commerce dédiée à la vente de livres de cuisine. Le site permet de parcourir un catalogue, gérer un panier, passer commande, consulter des listes de cadeaux partagées et interagir via avis et commentaires modérés.

### Fonctionnalités distinctives

| Fonctionnalité | Description |
|----------------|-------------|
| **Listes de cadeaux** | Création par le client, partage via code unique ; un ami peut consulter la liste et commander |
| **Avis et commentaires** | Avis après achat (RG3) ; commentaires soumis à validation éditeur (RG4) |
| **Paiement en ligne** | Intégration **Stripe** (Checkout) ; simulation locale si aucune clé API ; **PayPal** modélisé dans l’analyse (à intégrer) |
| **Back-office par rôle** | Éditeur, gestionnaire et administrateur avec accès différenciés |

---

## Informations du projet

| | |
|---|---|
| **Cours** | Programmation Web Avancée — 420-WA6-AG |
| **Date de remise (étape 01)** | Mercredi 4 mars 2026 à 11 h 59 |
| **Enseignante** | Kahina TAMAZOUZT |
| **Étape** | 01 — Les fondations du site *(analyse et modélisation)* + implémentation progressive |
| **Institut** | Institut Grasset |
| **Membres** | Étudiant 1 · Étudiant 2 |
| **Session** | Hiver 2026 |

Les deux membres sont co-responsables de l’ensemble du projet.

### Répartition des rôles (étape 01)

| Membre | Responsabilités |
|--------|-----------------|
| **Étudiant 1** | Diagramme de cas d’utilisation, analyse des acteurs, rédaction du README |
| **Étudiant 2** | Diagramme de classes, modélisation des entités, relations, règles de gestion |

---

## Objectifs de l’étape 01

1. **Analyse des besoins** — acteurs, cas d’utilisation, règles de gestion  
2. **Diagramme de cas d’utilisation** — tous les acteurs et leurs interactions  
3. **Diagramme de classes** — entités, attributs, méthodes, relations  
4. **Structure GitHub** — dépôt commun, README, organisation des fichiers  

### Livrables d’analyse (`docs/`)

| Fichier | Contenu |
|---------|---------|
| [`docs/diagramme-classes.md`](docs/diagramme-classes.md) | Diagrammes de classes (Mermaid) |
| `docs/diagramme_cas_utilisation.png` | Diagramme de cas d’utilisation *(à déposer)* |
| `docs/diagramme_classes.png` | Export image du diagramme de classes *(à déposer)* |
| `docs/livresgourmands_etape01.pdf` | Rapport étape 01 *(à déposer)* |
| [`docs/adobe-xd-prototype/`](docs/adobe-xd-prototype/) | Captures d’écran et carte des liens pour prototype Adobe XD |

**Maquette Figma :** [Livres Gourmands – Capture site](https://www.figma.com/design/Ajqbl6TIvxksDJY1RXZaTo)

---

## Acteurs du système

### Front Office

| Acteur | Rôle |
|--------|------|
| **Internaute** | Parcourt le site, recherche des ouvrages |
| **Client** | Commandes, panier, listes de cadeaux, avis, commentaires |
| **Ami** | Accède à une liste de cadeaux via code unique et commande depuis la liste |

### Back Office

| Acteur | Rôle |
|--------|------|
| **Éditeur** | Descriptions, catégories, validation des commentaires |
| **Gestionnaire** | Catalogue, stock, suivi des ventes |
| **Administrateur** | Utilisateurs, rôles, supervision des paiements |

### Acteur externe

| Acteur | Rôle |
|--------|------|
| **Prestataire (Stripe / PayPal)** | Transactions sécurisées (PCI DSS) |

---

## Règles de gestion

| ID | Règle | Implémentation |
|----|--------|----------------|
| **RG1** | Seuls les ouvrages en stock (`stock > 0`) apparaissent dans les résultats de recherche | API `GET /api/ouvrages` |
| **RG2** | Panier actif pendant la session ; vidé après inactivité | `sessionStorage`, expiration 30 min (`CartContext`) |
| **RG3** | Un avis seulement si le client a acheté l’ouvrage | Contrôle côté API avis |
| **RG4** | Commentaires validés par un éditeur avant publication | Statut + interface admin commentaires |
| **RG5** | L’administrateur gère les rôles et peut suspendre des comptes | Module utilisateurs admin |
| **RG6** | Aucune donnée bancaire stockée localement (PCI DSS / HTTPS) | Stripe Checkout ; pas de stockage carte |
| **RG7** | Liste de cadeaux accessible via code unique | `gift_lists` + routes listes cadeaux |
| **RG8** | Paiement externalisé (Stripe ou PayPal) | Stripe opérationnel ; PayPal prévu |

---

## Stack technique

| Couche | Technologies |
|--------|----------------|
| **Frontend** | React 19, Vite, React Router, Bootstrap 5, CSS personnalisé |
| **Backend** | Node.js, Express 5, API REST |
| **Base de données** | MySQL (`mysql2`) |
| **Authentification** | JWT, bcrypt |
| **Paiements** | Stripe (package `stripe`) |
| **Versioning** | Git & GitHub |

---

## Structure du dépôt

```
ecommerce-produits/
├── README.md                 # Ce fichier
├── docs/
│   ├── diagramme-classes.md
│   ├── diagramme_cas_utilisation.png   # (livrable étape 01)
│   ├── diagramme_classes.png
│   ├── livresgourmands_etape01.pdf
│   └── adobe-xd-prototype/            # Maquettes PNG + prototype-liens.md
├── frontend/                 # Application React (port 5173)
│   ├── src/
│   │   ├── pages/            # Accueil, catalogue, panier, checkout, admin…
│   │   ├── components/
│   │   ├── context/          # Auth, panier
│   │   ├── routes/
│   │   └── styles/
│   └── package.json
└── backend/                  # API Express (port 3000)
    ├── controllers/
    ├── routes/
    ├── database/
    │   ├── schema.sql
    │   ├── seed.sql
    │   └── migration-depuis-votre-base.sql
    ├── scripts/              # migrate, seed
    └── package.json
```

---

## Fonctionnalités implémentées (application)

### Front office

- Accueil, catalogue, fiche ouvrage (auteur, ISBN, niveau, avis, commentaires)
- Panier et passage à la caisse
- Connexion / inscription
- Mes commandes
- Listes de cadeaux (création, partage, consultation ami, paiement liste)
- Pages Aide et Contact

### Back office (`/admin`)

| Route | Rôles autorisés |
|-------|-----------------|
| Tableau de bord | Tous les rôles back-office |
| Ouvrages | Gestionnaire, administrateur |
| Commandes, ventes | Gestionnaire, administrateur |
| Commentaires | Éditeur, administrateur |
| Catégories | Éditeur, administrateur |
| Utilisateurs, paiements | Administrateur |

### API REST (principales routes)

| Préfixe | Usage |
|---------|--------|
| `/api/auth` | Inscription, connexion |
| `/api/ouvrages`, `/api/products` | Catalogue ouvrages |
| `/api/categories` | Catégories |
| `/api/orders` | Commandes |
| `/api/avis` | Avis clients |
| `/api/commentaires` | Commentaires |
| `/api/listes-cadeaux` | Listes de cadeaux |
| `/api/payments` | Sessions Stripe / confirmation |
| `/api/users` | Gestion utilisateurs (admin) |
| `/api/contact` | Messages contact |

---

## Installation et démarrage

### Prérequis

- Node.js 18+
- MySQL 8+
- Git

### 1. Base de données

Créer la base et appliquer le schéma :

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
mysql -u root -p ecommerce_db < backend/database/schema.sql
```

Migration depuis une ancienne base (si applicable) :

```bash
cd backend
npm install
npm run migrate
npm run seed
```

### 2. Backend

Copier les variables d’environnement et ajuster selon votre poste :

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ecommerce_db
JWT_SECRET=votre_secret_jwt
FRONTEND_URL=http://localhost:5173
STRIPE_SECRET_KEY=          # optionnel — simulation sans clé
STRIPE_WEBHOOK_SECRET=
```

```bash
cd backend
npm install
npm start
```

### 3. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Ouvrir [http://localhost:5173](http://localhost:5173).

### Comptes de démonstration

Mot de passe pour tous : **`demo1234`**

| Courriel | Rôle |
|----------|------|
| `client@livresgourmands.net` | Client |
| `editeur@livresgourmands.net` | Éditeur |
| `gestionnaire@livresgourmands.net` | Gestionnaire |
| `admin@livresgourmands.net` | Administrateur |

---

## Prototype et maquettes

- **Adobe XD :** importer les PNG depuis [`docs/adobe-xd-prototype/screens/`](docs/adobe-xd-prototype/screens/) et suivre [`prototype-liens.md`](docs/adobe-xd-prototype/prototype-liens.md). Régénération : `cd docs/adobe-xd-prototype && npm run capture` (frontend + backend démarrés).
- **Figma :** [maquette en ligne](https://www.figma.com/design/Ajqbl6TIvxksDJY1RXZaTo)

---

## Pistes pour les prochaines étapes

- Intégration **PayPal** (RG8)
- Courriels transactionnels post-paiement
- Déploiement en **HTTPS** (production)
- Tests automatisés (API et interface)
- Compléter les livrables PNG/PDF de l’étape 01 dans `docs/`

---

## Licence

Projet académique — Institut Grasset, session Hiver 2026.
