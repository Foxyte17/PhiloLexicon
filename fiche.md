# Conventions de rédaction des fiches de philosophes

Ce document consigne nos choix pour que la présentation des philosophes reste cohérente au fil des ajouts. Il est à relire avant d’écrire ou de corriger une fiche.

## 1. Structure d’une fiche

Chaque fichier `data/philosophes/<identifiant>.js` garde exactement la forme existante :

- `id`, `n`, `nom`, `periode`, `br`, `s`, `dates`, `concepts`, `sources`, `ecole` ;
- un objet `"rubriques"` ajouté à la fin, avec **quatre clés** :
  1. `Repères biographiques`
  2. `Idées essentielles`
  3. `Œuvres majeures`
  4. une **quatrième rubrique au titre libre**, adaptée à la spécificité de l’auteur (ex. : « Sa cosmologie et sa place parmi les Milésiens »).

Toutes les clés présentes dans `rubriques` sont affichées par `js/vues.js`. Les fiches qui n’ont pas encore cet objet continuent à afficher les trois rubriques vides avec `[À rédiger]`.

Longueur retenue :

- `Idées essentielles` : **5 à 7 phrases courtes**, une idée par paragraphe `<p>` ;
- les deux autres rubriques habituelles : **3 à 5 phrases courtes** ;
- la quatrième rubrique peut être plus développée : elle détaille les mécanismes (cosmologie, physique, théorie de la connaissance) et situe l’auteur face à ses contemporains, sans répéter les `Idées essentielles`.

Le champ `concepts` crée automatiquement les liens vers le lexique. Pour l’instant, seul `apeiron` possède une vraie définition : `"concepts": ["apeiron"]` sur la fiche d’Anaximandre. Les autres fiches gardent `"concepts": []` plutôt que des liens vers des définitions vides.

## 2. Conventions de langage

- Interface en français.
- Tiret court « - », jamais le tiret cadratin.
- Apostrophe typographique ’, guillemets français « ».
- Aucune citation, référence, œuvre, date ou attribution inventée. En cas de doute : demander, ou ne pas écrire.
- Marqueur des rubriques non rédigées : `[À rédiger]` (géré automatiquement par `js/vues.js`).
- Toute citation ou traduction de fragment est suivie de `(À vérifier)` tant que l’utilisateur ne l’a pas validée.
- Les dates sont conservées telles qu’elles figurent dans les données ; quand elles sont approximatives, elles sont introduites par « vers » (ex. : `vers 610 - vers 546 av. J.-C.`).
- Mots grecs : toujours le **grec ancien** puis la **transcription en italique** (ex. : ἀρχή, *archè*).
- L’équivalent latin est donné comme **traduction usuelle**, précédé de « lat. » (ex. : lat. *principium*). Il n’est jamais présenté comme un terme employé par l’auteur grec.
- Vocabulaire grec retenu pour les présocratiques : ἀρχή (*archè*, lat. *principium*), ἄπειρον (*apeiron*, lat. *indefinitum*), φύσις (*physis*), πέρας (*peras*), δίνη (*dinê*, lat. *vertex*), κενόν (*kenon*, lat. *inane*), εἴδωλα (*eidola*, lat. *imagines*), εὐθυμία (*euthymia*), ἄτομοι (*atomoi*, lat. *corpuscula*), κόσμοι (*kosmoi*, lat. *mundi*), σχῆμα (*schēma*), τάξις (*taxis*), θέσις (*thesis*), ψυχή (*psychē*).
- Style voulu : phrases courtes, utiles à la dissertation ; ni roman, ni simple liste de dates.

## 3. Sources à croiser

Une fiche s’appuie sur plusieurs sources, ajoutées au tableau `sources` **sans supprimer les liens déjà validés**.

- **Gomperz**, *Les penseurs de la Grèce : histoire de la philosophie antique*, tome I, livre I, chapitre 1, III (Anaximandre) : https://fr.wikibooks.org/wiki/Philosophie/Anaximandre_de_Milet/Theodor_Gomperz
- **Internet Encyclopedia of Philosophy** : Anaximandre https://iep.utm.edu/anaximander/ , Protagoras https://iep.utm.edu/protagor , Hippias https://iep.utm.edu/hippias-2/
- **Stanford Encyclopedia of Philosophy** : Démocrite https://plato.stanford.edu/entries/democritus/ , Parménide https://plato.stanford.edu/entries/parmenides/ , Leucippe https://plato.stanford.edu/entries/leucippus/ , Pythagore https://plato.stanford.edu/entries/pythagoras/ , Les Sophistes https://plato.stanford.edu/entries/sophists/
- **Persée** : articles de revues universitaires (Métis, Revue des Études Anciennes, etc.), déjà présents dans les fiches.
- **Cairn** : ex. « Le savoir grec, Démocrite » https://shs.cairn.info/le-savoir-grec--9782080205230-page-656?lang=fr ; « Figures de sophistes » déjà dans la fiche de Gorgias.
- **HAL** : « Trois schèmes de l’infini chez les présocratiques » https://hal.science/hal-05028821v1/document ; « Leucippe et Démocrite : l’atomisme, du système à l’aporie » https://shs.hal.science/halshs-01516513 ; « L’esprit de l’atomisme » https://shs.hal.science/halshs-00006572 . Les pages HAL sont protégées contre la lecture automatique (Anubis) : les liens sont conservés comme références, mais on n’attribue pas à ces articles un contenu qui n’a pas pu être relu.
- **Wikipédia / Wikisource** : repères rapides, jamais source unique d’une affirmation philosophique.
- **450.fm** : article de Michel Baron sur l’Apeiron, source de la définition du lexique : https://450.fm/2024/12/03/cheminement-vers-linfini-dune-matiere-spiritualisee-avec-le-grand-philosophe-grec-anaximandre-de-milet/
- **PDF local** : `grands courants philosophiques.pdf`, 18 pages. Les pages 1 à 15 sont lisibles en texte et servent de source pour la liste des courants et des appartenances multiples ; les pages 16 à 18 de l’annexe chronologique sont des images et ne sont pas utilisées. Aucun contenu philosophique n’en est copié sans validation.
- **Larousse, Routledge, Cambridge** : déjà présents dans certaines fiches, conservés tels quels.

Règle de croisement : un fait est retenu quand au moins deux sources concordent ; quand les sources divergent, la fiche le dit (« tel auteur l’attribue à…, tel autre à… ») ou marque `(À vérifier)`.

## 4. Choix éditoriaux arrêtés

- Les présocratiques (y compris les sophistes contemporains de Socrate) sont classés dans la période `avant`, branche `occident`, taille `s: 3`. Ce classement n’a pas changé.
- Cinq cadres d’école existaient au départ : Milésiens, Pythagoriciens, Éléates, Atomistes, Sophistes. Le déploiement à toute la frise est maintenant appliqué : les courants du PDF local complètent la liste. Chaque philosophe n’apparaît qu’une fois : son cadre principal est dans `ecole`, ses autres courants dans `ecoles` sont dessinés comme un petit cadre imbriqué autour de son point unique. Les cadres restent dans la cellule période × tradition. Rendu validé le 26 novembre 2026 pour Simone de Beauvoir : son cadre principal est « Existentialisme » (Kierkegaard, Sartre, Beauvoir), et le petit cadre « Féminisme » l’entoure elle seule, à côté de Sartre. La colonne « Occidentale » passe de 24 % à 34 % pour laisser la place aux cadres.
- Méthode de travail retenue : écrire d’abord **deux fiches modèles** (Anaximandre, Démocrite), les soumettre à validation, puis rédiger les sept autres (Anaximène, Pythagore, Parménide, Leucippe, Protagoras, Gorgias, Hippias) sur le même modèle. Les deux modèles ont été validés le 26 novembre 2026 ; les sept autres fiches ont été rédigées sur ce modèle et vérifiées dans le navigateur le même jour.
- `Apeiron` est une entrée du lexique avec une vraie définition. La correction demandée (« peut-être » → « peut être ») est appliquée dans cette définition, le reste du texte fourni est conservé. Toutes les autres entrées du lexique affichent `[À rédiger]`.
- La rubrique « Repère bibliographique » de Maïmonide n’est pas modifiée ; les sources des autres fiches passent par la rubrique `Sources`.
- Aucun commit n’est fait sans demande explicite. Toute modification est signalée avec fichier, lignes, avant/après, puis une procédure de vérification.

## 5. Vérification

1. Ouvrir `index.html` en double-clic (protocole `file://`), sans serveur ni connexion.
2. Aller sur `#anaximandre` : quatre rubriques, mot **Apeiron** cliquable, grec et latin visibles, citations marquées `(À vérifier)`.
3. Aller sur `#democrite` : quatre rubriques mêmes forme, atomes/vide/images/gaieté en grec et en latin.
4. Aller sur `#lexique/apeiron` : définition complète avec le lien 450.fm. Vérifier qu’un autre mot du lexique affiche toujours `[À rédiger]`.
5. Aller sur `#anaximene`, `#pythagore`, `#parmenides`, `#leucippe`, `#protagoras`, `#gorgias`, `#hippias` : quatre rubriques chacun, grec et latin visibles, citations marquées `(À vérifier)`, dates inchangées.
6. Sur la frise, vérifier qu’aucun philosophe n’apparaît deux fois (110 points pour 110 fiches) et que Beauvoir est un seul point, juste après Sartre, avec son petit cadre « Féminisme » à l’intérieur du cadre « Existentialisme ». Le bouton « Femmes uniquement » donne 17 points puis 110 quand il est désactivé.
7. Aller sur `#kant` : les trois rubriques habituelles restent `[À rédiger]`.
8. Console du navigateur (F12) : aucune erreur ni avertissement.

*Date de rédaction de ce mémo : 26 novembre 2026.*
