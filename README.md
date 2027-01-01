# Gestion de Bibliothèque Universitaire

Application web de prêts de livres : Node.js, Express, MySQL, HTML/CSS/JS.

## Prérequis

Git, Node.js LTS, XAMPP (MySQL).

## Installation

1. `git clone https://github.com/napster-it/gestion-biblio-univ.git`
2. `cd gestion-biblio-univ` puis `git switch dev`
3. `cd server` puis `npm install`
4. Copier `.env.example` en `.env` et remplacer `JWT_SECRET` par une longue chaîne aléatoire
5. Démarrer MySQL dans XAMPP et exécuter `server/sql/schema.sql`
6. Créer un admin : `npm run admin -- email motdepasse`
7. `npm run dev`, puis ouvrir http://localhost:3000/pages/login.html

## API d’authentification

| Méthode | Route | Accès |
| --- | --- | --- |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Connecté |

Erreurs : `{ "error": { "code": 401, "message": "..." } }`

## Règles de travail

Une branche par tâche (`feature/...`), Pull Request vers `dev`, jamais de `git push --force`.

## Équipe

Ilyas (authentification), Mouad (livres), Karem (prêts), Ismail (réservations).
