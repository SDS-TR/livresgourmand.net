---
marp: true
lang: fr-CA
title: livresgourmands.net
theme: default
style: |
  section { background-color: #F7F3EE; color: #5C4033; }
  h1, h2 { color: #5C4033; }
  strong { color: #5C4033; }
paginate: true
---

# livresgourmands.net
## Commerce électronique de livres de cuisine

**420-WA6-AG** — Programmation Web Avancée  
Institut Grasset — Hiver 2026  
Enseignante : **Kahina TAMAZOUZT**  
Étudiant 1 & Étudiant 2

---

# Contexte du projet

- Plateforme e-commerce de **livres de cuisine** (débutant, amateur, chef)
- Cours **420-WA6-AG**, étape 01 : analyse, modélisation, implémentation
- Dépôt : `SDS-TR/livresgourmand.net`
- Documentation et maquettes dans `docs/`

---

# Vision produit

Une boutique en ligne **claire, sécurisée et engageante** :

- Découverte et achat d’ouvrages culinaires
- Paiement en ligne fiable (Stripe)
- Interaction communautaire (avis, commentaires modérés)
- Partage via **listes de cadeaux**

---

# Fonctionnalités — catalogue

- Parcours **internaute** : recherche, filtres, fiches ouvrages
- **RG1** : seuls les ouvrages en stock apparaissent
- Panier session (**RG2**, 30 min d’inactivité)
- Commande et suivi côté **client**

---

# Fonctionnalités — engagement

| Fonctionnalité | Description |
|----------------|-------------|
| Listes de cadeaux | Code unique, partage, commande par un ami (RG7) |
| Avis | Après achat vérifié (RG3) |
| Commentaires | Modération éditeur avant publication (RG4) |
| Paiement | Stripe Checkout ; PayPal prévu (RG8) |

---

# Fonctionnalités — administration

- **Éditeur** : contenus, catégories, validation commentaires
- **Gestionnaire** : catalogue, stock, ventes
- **Administrateur** : utilisateurs, rôles, supervision (RG5)
- Back-office **par rôle**, accès différencié

---

# Acteurs — front office

| Acteur | Rôle |
|--------|------|
| Internaute | Parcours, recherche |
| Client | Commandes, panier, listes, avis |
| Ami | Liste cadeaux via code, commande |

---

# Acteurs — back office

| Acteur | Rôle |
|--------|------|
| Éditeur | Descriptions, modération |
| Gestionnaire | Stock, catalogue |
| Administrateur | Comptes, rôles, paiements |
| Prestataire | Stripe / PayPal (RG6) |

---

# Parcours utilisateur (client)

1. Catalogue → ajout panier  
2. Connexion si nécessaire  
3. Checkout → **Stripe** (pas de stockage carte)  
4. Confirmation → avis (RG3)  
5. Option liste de cadeaux (RG7)

---

# Parcours utilisateur (admin)

1. Connexion compte **admin** ou **éditeur**
2. Modération des commentaires (RG4)
3. Gestion catalogue / stock
4. Gestion utilisateurs et rôles (RG5)

---

# Règles de gestion RG1–RG4

| ID | Règle |
|----|--------|
| RG1 | Stock > 0 dans recherche |
| RG2 | Panier session, 30 min |
| RG3 | Avis si achat |
| RG4 | Commentaires validés éditeur |

---

# Règles de gestion RG5–RG8

| ID | Règle |
|----|--------|
| RG5 | Admin : rôles, suspension |
| RG6 | Aucune donnée bancaire locale |
| RG7 | Liste cadeaux : code unique |
| RG8 | Paiement externalisé |

---

# Architecture logicielle

```
[React SPA]  ←→  [API Express REST]  ←→  [MySQL]
     JWT              bcrypt / Stripe
```

- Ports : frontend **5173**, backend **3000**
- Contextes React : Auth, Panier

---

# Stack technique

| Couche | Technologies |
|--------|----------------|
| Frontend | React 19, Vite, Router, Bootstrap 5 |
| Backend | Node.js, Express 5 |
| BDD | MySQL (mysql2) |
| Auth | JWT, bcrypt |
| Paiement | Stripe |

---

# Comptes de démonstration

Mot de passe : **`demo1234`**

| Rôle | Courriel |
|------|----------|
| Client | client@livresgourmands.net |
| Admin | admin@livresgourmands.net |

---

# Livrables (étape 01)

- Diagrammes cas d’utilisation et classes
- Rapport PDF, prototype Adobe XD
- Application **frontend** + **backend**
- Présentations HTML et Marp
- Scripts seed / migration

---

# Prochaines étapes

- Finaliser livrables PDF et diagrammes
- PayPal si exigé (RG8)
- Tests parcours critique (paiement, listes)
- Accessibilité, performance, déploiement

---

# Merci

**livresgourmands.net**  
GitHub : SDS-TR/livresgourmand.net  

Questions & démonstration
