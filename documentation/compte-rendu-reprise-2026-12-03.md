# Compte rendu de reprise - PhiloLexicon

État vérifié le 3 décembre 2026 à partir de la copie du site sur `D:/CodeEnLocal/Environnement Opencode/PhiloLexiconV1`. Ce document complète le journal historique [modif.md](modif.md).

## Fiches et frise

Les scripts chargés par [index.html](../index.html) contiennent **116 fiches**, dont **48 rédigées**. Parmi celles-ci, **13** contiennent au moins une mention « À vérifier ». « Rédigée » signifie que des rubriques existent dans les données du projet. Le décompte ne comprend pas les modifications privées enregistrées dans le navigateur.

| Période du site | Fiches rédigées | Total |
|---|---:|---:|
| Avant l’Antiquité | 9 | 9 |
| Antiquité | 22 | 22 |
| Moyen Âge | 5 | 8 |
| Renaissance | 2 | 6 |
| Modernité | 5 | 24 |
| Époque contemporaine | 5 | 47 |

- **Antiquité.** Jamblique est intégré au Néoplatonisme, avec les liens vers Plotin et Pythagore. Socrate, Platon et Aristote sont présentés dans l’ordre vertical. La frise distingue notamment le dialogue entre Socrate et les Sophistes, l’héritage des Atomistes vers l’Épicurisme et la filiation sceptique Pyrrhon → Sextus, puis Sextus → Montaigne et Sextus → Hume.
- **Philolaos, Archytas et Porphyre.** Les brouillons ont été approuvés dans la conversation, mais leurs fichiers et entrées sont absents du site. Retrouver les textes approuvés avant l’intégration. Philolaos et Archytas compléteront la notice pythagoricienne une fois leurs fiches créées et rattachées au courant.
- **Fiches approfondies.** Saint Anselme, Thomas d’Aquin et Guillaume d’Occam ont été étoffés. Saint Augustin, Avicenne et Averroès ont été rédigés. Les rubriques, sources, concepts et liens PDF ont été contrôlés dans Chrome. Saint Augustin est dans l’Antiquité tardive, sous « Platonisme chrétien ». Saint Anselme est dans « Théologie rationnelle ».
- **Liens et tracés.** Les fiches documentent la réception de Saint Augustin par Saint Anselme, celle d’Avicenne par Thomas d’Aquin et le débat entre Thomas et Averroès sur l’intellect. Le tracé de ces liens reste à ajouter à la frise. Le débat appelle un trait sans pointe. Les flèches déjà visibles depuis Aristote mènent aux cadres aristotéliciens concernés.
- **Moyen Âge.** Maïmonide, Shankara et Zhu Xi restent à rédiger. Les filiations de la philosophie hébraïque, de l’Inde et de la Chine ont été reportées. Conserver leurs traditions propres lors de la reprise.

## Courants et édition locale

- Les trois notices **Les atomistes**, **Les pythagoriciens** et **Les présocratiques** sont accessibles depuis « Courants ». [data/courants.js](../data/courants.js) contient les repères, sources et critères de rattachement. Les liens par défaut reposent sur les groupes déclarés dans les données. La notice des pythagoriciens renvoie pour l’instant à Pythagore.
- Depuis une fiche, l’utilisateur peut modifier les rubriques, les relations et les concepts associés. Une relation ajoutée ou retirée via l’éditeur est répercutée dans l’autre fiche. L’éditeur du lexique permet de créer et modifier une entrée. Celui des courants permet de modifier le titre, le texte et les représentants. Les rendus sont dans [js/vues.js](../js/vues.js), la sauvegarde dans [js/etat.js](../js/etat.js), et les actions dans [js/app.js](../js/app.js).
- **Local et GitHub.** Les modifications sont stockées dans `localStorage` sous `philolexicon-modifications-v1`. Elles réapparaissent dans le même environnement de navigateur. Les fichiers sources restent distincts. Un push GitHub ne contient que les changements intégrés au dépôt.
- **Un seul export.** « Exporter mes modifications » produit un fichier qui contient toutes les modifications sauvegardées dans ce navigateur pour le site. Le bouton se trouve dans plusieurs éditeurs, mais chacun exporte le même ensemble. L’import remplace la sauvegarde locale après confirmation lorsqu’elle contient déjà des changements. L’éditeur des courants accepte aussi les sauvegardes antérieures dépourvues de la section des courants.
- **Anaximène.** L’utilisateur a indiqué avoir effectué une modification locale. Sa version exacte et sa sauvegarde JSON n’ont pas été fournies dans la conversation. La reprise dans le dépôt attend ce contenu.

## Exercices et autres rubriques

- Les annales de CAPES et d’agrégation 2022 à 2025 sont dans « Sujets et exercices ». Les années antérieures à 2026 du CAPES sont classées dans la voie bac +5. La sélection des rapports de jury et leurs synthèses sont en place pour les archives intégrées. Les corrigés restent partiels. La pioche aléatoire évoquée dans `modif.md` reste à faire.
- La rubrique « Extraits » relie **17 sujets du bac** au recueil PDF local : Saint Augustin 11, Saint Anselme 1, Thomas d’Aquin 4 et Averroès 1. Aucun extrait supplémentaire n’a été identifié dans les annales locales consultées du CAPES ou de l’agrégation pour ce lot. Le rapport du CAPES mentionne Avicenne sans reproduire le passage.
- **Corpus.** La sous-catégorie existe dans Exercices. Le tableau `corpusExercices` est vide en attendant les PDF de l’utilisateur. Ranger ces fichiers avec les ressources du site et les référencer par chemin relatif.
- **Visualisation.** L’onglet contient une grille d’articles ouverte depuis la navigation. Le prototype d’édition des flèches sur la frise est un travail distinct, marqué comme essai et mis en pause.

## Travaux dépendant de l’utilisateur

- **Marx.** L’entrée [data/philosophes/marx.js](../data/philosophes/marx.js) existe. La fiche approfondie attend le matériel que l’utilisateur a annoncé.
- **Publication des modifications locales.** Attendre le JSON global ou le texte exact à intégrer. Aucun push n’a été demandé ou réalisé pour cette reprise.
- **Corpus PDF.** Attendre les fichiers ou leur emplacement autorisé. L’onglet est déjà accessible.
- **Priorité de la prochaine intervention.** Respecter la demande active. Les fiches anciennes validées et les tracés médiévaux constituent du travail disponible indépendamment du matériel pour Marx et des PDF.

## Vérification de l’environnement

La copie sur `D:` contient le site et un dossier `.git`. L’existence d’autres dossiers aux noms proches a déjà été constatée. Ne déduis pas du nom du dossier de travail qu’il s’agit de la bonne copie. Après une modification, ouvre le site en local et vérifie les routes touchées. Pour l’édition, teste aussi le rechargement et la lecture d’une ancienne sauvegarde. Pour une flèche, contrôle les deux extrémités et les chevauchements sur plusieurs largeurs. Les contrôles précédents couvrent plusieurs parcours précis dans Chrome. La compatibilité avec tous les navigateurs reste à vérifier.
