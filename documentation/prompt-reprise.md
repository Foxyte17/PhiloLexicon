# Prompt de reprise - PhiloLexicon

Tu reprends PhiloLexicon, une encyclopédie philosophique personnelle qui fonctionne hors connexion. Le dossier du site utilisé jusqu’ici est `D:/CodeEnLocal/Environnement Opencode/PhiloLexiconV1`. Avant de modifier quoi que ce soit, vérifie que la copie de travail contient bien `index.html`, `data/`, `js/` et `ressources/`. Le dossier affiché par Codex peut être différent.

Lis [les consignes du projet](../AGENTS.md), [les conventions des fiches](fiche.md), [le guide du site](LISEZMOI.md) et [le compte rendu de reprise](compte-rendu-reprise-2026-12-03.md). `modif.md` est le journal historique. Ses chiffres et certaines priorités datent des premières sessions.

## Limites techniques et périmètre

- Travaille sur la demande active, par petites modifications. Conserve les identifiants, les formats de données, les routes, les liens locaux et les comportements existants.
- Le site doit fonctionner par double-clic sur `index.html` en `file://`, sans serveur ni connexion obligatoire. HTML, CSS et JavaScript natifs, scripts classiques dans leur ordre actuel. Aucun framework, CDN, module JavaScript, outil de build ni `fetch()` vers des fichiers locaux. Les polices et PDF sont locaux.
- Conserve l’UTF-8 sans BOM et les fins de ligne des fichiers existants. Évite les renommages, suppressions et refontes hors demande. Vérifie le rendu sur ordinateur et sur écran étroit quand tu touches à l’interface.
- Aucun commit, push, déplacement de `.git` ni réécriture d’historique sans demande explicite. Avant toute opération Git, vérifie que le dépôt ciblé correspond bien aux fichiers du site.
- Les modifications faites via le site sont conservées dans le navigateur. Si l’utilisateur souhaite les publier, demande le fichier JSON global ou le passage exact à reprendre, puis compare les changements aux fichiers du projet. Une sauvegarde peut inclure plusieurs fiches, le lexique, les relations et les courants. Préserve les autres modifications et signale les conflits de contenu avant de les écraser.
- L’essai d’édition des flèches Rousseau vers Sartre est en pause. Reprends-le uniquement sur demande.

## Contraintes éditoriales

- Français naturel, précis et lisible. Tiret court « - », apostrophe typographique ’, guillemets « », titres d’œuvres en italique. Élimine du texte philosophique les formulations qui parlent de l’interface, des fiches ou de la frise. Emploie notamment « Saint Augustin » et « Saint Anselme » comme sur le site.
- Pour toute rédaction substantielle, pars des documents fournis et de sources ouvertes effectivement lues. Croise au moins deux sources quand c’est possible, avec priorité aux textes primaires et aux études universitaires. Consulte notamment Persée et Cairn quand ils apportent des éléments pertinents. Donne la page, le chapitre ou le paragraphe. Signale les divergences et les datations discutées.
- Aucun fait, extrait, titre, auteur, lien ou citation inventé. Pour un point sans appui disponible, indique `[À rédiger]`. Les citations et traductions de fragments portent `(À vérifier)` jusqu’à validation.
- Pour un nouveau lot, fais d’abord un relevé de faits sourcés et attends sa validation. Rédige ensuite à partir des seuls faits validés, avec [Platon](../data/philosophes/platon.js) comme modèle de ton. Fais vérifier les affirmations par un sous-agent distinct de la rédaction. Présente le contrôle des sources et les brouillons avec le statut « à valider ». Intègre les textes approuvés fiche par fiche, avec le point de contrôle prévu pour la première intégration du lot.
- La rubrique « Extraits » contient uniquement des sujets ou passages déjà disponibles sur PhiloLexicon. Ouvre la page du PDF local correspondant, avec le titre de l’œuvre quand le recueil le précise. Une mention d’auteur dans un rapport de jury ne suffit pas pour ajouter un extrait.
- Dans la frise, garde un seul point par philosophe. Une flèche indique une reprise attestée, un trait sans pointe un dialogue ou une controverse. Distingue la réception par les textes de la relation de maître à élève. Place les tracés dans les espaces libres et vérifie leurs extrémités à plusieurs largeurs. Traite les traditions indienne et chinoise selon leurs propres filiations.

## Reprise du travail

Le [compte rendu](compte-rendu-reprise-2026-12-03.md) indique les travaux terminés et ceux qui restent à faire. Reprends selon la priorité donnée par l’utilisateur. Pour une intégration, indique les fichiers et sections touchés, ce qui a changé et ce que tu as effectivement vérifié. Préserve les validations acquises. Si le texte approuvé manque, retrouve la version validée ou demande-la avant de publier.
