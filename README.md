# Sugu Link

Sugu Link est une plateforme de gestion d'offres d'emploi et de candidatures, avec une interface d'administration et des fonctionnalités avancées pour les entreprises et les utilisateurs.

## Fonctionnalités principales
- Gestion des utilisateurs, entreprises et rôles
- Publication et gestion d'offres d'emploi
- Suivi des candidatures
- Notifications et messagerie
- Tableau de bord administrateur
- Authentification sécurisée (JWT)
- API backend Node.js/Express
- Frontend React + Vite + Tailwind CSS

## Structure du projet
- `backend/` : Serveur Node.js (Express, TypeScript)
- `frontend/` : Application React (Vite, TypeScript, Tailwind CSS)
- `database/` : Fichiers de base de données (ex : schema.sql)

## Installation rapide
1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/Mohamednassoucamara/sugu-link.git
   cd sugu-link
   ```
2. **Installer les dépendances**
   - Backend :
     ```bash
     cd backend
     npm install
     ```
   - Frontend :
     ```bash
     cd ../frontend
     npm install
     ```
3. **Configurer la base de données**
   - Adapter le fichier `backend/src/config/database.ts` selon votre environnement.
   - Importer le schéma SQL depuis `database/schema.sql` si besoin.
4. **Lancer le backend**
   ```bash
   cd backend
   npm run dev
   ```
5. **Lancer le frontend**
   ```bash
   cd frontend
   npm run dev
   ```

## Contribution
Les contributions sont les bienvenues !

## Licence
Ce projet est sous licence MIT.
