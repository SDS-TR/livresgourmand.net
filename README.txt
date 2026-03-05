
livresgourmands.net

Plateforme de commerce électronique spécialisée dans la vente de livres de cuisine.

Description du projet

livresgourmands.net est une plateforme e‑commerce dédiée à la vente de livres de cuisine, adaptée à tous les niveaux : débutants, amateurs et chefs professionnels.

Fonctionnalités distinctives
- Listes de cadeaux personnalisées — partage via code unique avec des amis
- Avis et commentaires clients — collecte, modération et publication
- Paiement en ligne sécurisé — intégration Stripe / PayPal (PCI DSS)

Informations du projet
Cours              : Programmation Web Avancée — 420‑WA6‑AG
Date de remise     : Mercredi 4 mars 2026 à 11 h 59
Enseignante        : Kahina TAMAZOUZT
Étape              : 01 — Les fondations du site
Institut           : Institut Grasset
Membres            : Étudiant 1 · Étudiant 2
Session            : Hiver 2026

Objectifs de l’étape 01
1. Analyse des besoins — identifier acteurs, cas d’utilisation et règles de gestion
2. Diagramme de cas d’utilisation — tous les acteurs et leurs interactions
3. Diagramme de classes — entités, attributs, méthodes, relations, héritage, interfaces
4. Structure GitHub — dépôt commun, README, organisation des fichiers

Acteurs du système

Front Office
Ami         : Accède à une liste de cadeaux via code unique, commande depuis la liste
Client      : Commandes, panier, listes de cadeaux, avis, commentaires
Internaute : Parcourt le site, effectue des recherches

Back Office
Administrateur : Maintient le site, gère utilisateurs, supervise transactions
Éditeur        : Gère descriptions, catégories, valide les commentaires
Gestionnaire   : Gère le catalogue, le stock, suit les ventes

Acteur externe
Prestataire (Stripe / PayPal) : Gère et sécurise les transactions en ligne

Règles de gestion
RG1 : Seuls les ouvrages en stock (stock > 0) apparaissent dans les résultats de recherche
RG2 : Un panier est actif uniquement pendant la session ; vidé après inactivité
RG3 : Un client ne peut émettre un avis que s’il a acheté l’ouvrage
RG4 : Les commentaires sont soumis à validation par un éditeur avant publication
RG5 : L’administrateur peut gérer les rôles back‑office et suspendre des comptes
RG6 : Aucune donnée bancaire n’est conservée localement — conformité PCI DSS / HTTPS
RG7 : La liste de cadeaux est accessible via un code unique partagé avec les amis
RG8 : Le paiement est externalisé via l’interface Paiement (Stripe ou PayPal)

Stack technique
Authentification : JWT, bcrypt
Backend          : Node.js avec Express (API REST)
Base de données  : MySQL
Frontend         : HTML, CSS, JavaScript, React
Paiements        : Stripe, PayPal
Versioning       : Git & GitHub

Structure du dépôt
livresgourmands.net/
├── README.md
├── docs/
│   ├── diagramme_cas_utilisation.png
│   ├── diagramme_classes.png
│   └── livresgourmands_etape01.pdf
└── src/   (Étapes suivantes)
    ├── frontend/
    └── backend/

Répartition des rôles
Étudiant 1 : Diagramme de cas d’utilisation, analyse des acteurs, rédaction README
Étudiant 2 : Diagramme de classes, modélisation des entités, relations, règles de gestion

Les deux membres sont co‑responsables de l’ensemble du projet.

Hiver 2026 — Institut Grasset — 420‑WA6‑AG