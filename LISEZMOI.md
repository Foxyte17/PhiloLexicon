# Encyclopédie philosophique - V1

## Ouvrir le site
Double-cliquez sur `index.html`. Aucun serveur ni connexion n'est nécessaire.

## Où est quoi
- `index.html` : la page, et la liste des fichiers chargés.
- `css/style.css` : l'apparence.
- `js/` : le fonctionnement (`etat.js` filtres et état, `vues.js` les écrans, `app.js` navigation et clics).
- `data/` : tout le contenu. Un fichier par philosophe dans `data/philosophes/`. Chaque fichier est commenté.
- `ressources/` regroupe les PDF locaux. Les cours, programmes et cartes se trouvent dans `ressources/documents/` et les rapports de jury dans `ressources/rapports/`.
- `fonts/` : vide pour l'instant (polices locales à ajouter plus tard).
- `AGENTS.md` : consignes à donner à l'agent OpenCode (Big Pickle). À laisser à la racine du dossier.

## Ajouter un philosophe (3 étapes)
1. Copier `data/philosophes/kant.js` sous un nouveau nom (identifiant en minuscules, sans accent), puis modifier ses champs.
2. Vérifier que sa branche (champ `br`) existe dans `data/branches.js`.
3. Ajouter une ligne `<script src="data/philosophes/NOM.js"></script>` dans le bloc « PHILOSOPHES » de `index.html`.

## Limites de cette V1
- Les polices sont celles du système (l'apparence diffère un peu de la maquette).
- Les choix faits dans le site (étoile « à réviser », période et importance modifiées, thème) sont gardés dans le navigateur utilisé, pas dans les fichiers.
- Il n'y a pas encore d'éditeur dans le site : le contenu se modifie dans les fichiers de `data/`.
- Le contenu philosophique est volontairement vide (« [À rédiger] »). Aucune citation n'est enregistrée.
