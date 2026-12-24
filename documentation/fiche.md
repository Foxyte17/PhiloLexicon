# Conventions de rédaction des fiches de philosophes

Ce document consigne nos choix pour que la présentation des philosophes reste cohérente au fil des ajouts. Relire `AGENTS.md` et ce guide avant d’écrire ou de corriger une fiche. Traiter une tâche à la fois.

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

Le champ `concepts` crée automatiquement les liens vers le lexique. Lors de l’intégration, utiliser les clés des entrées du lexique approuvées pour la fiche. Si une définition reste à rédiger, conserver le marqueur dans le brouillon du lexique et attendre sa validation avant de relier la fiche.

## 2. Conventions de langage

- Interface en français.
- Tiret court « - », jamais le tiret cadratin.
- Apostrophe typographique ’, guillemets français « ».
- Aucune citation, référence, œuvre, date ou attribution inventée. En cas de doute : demander, ou ne pas écrire.
- Dans les brouillons, signaler les rubriques de fond non rédigées par `[À rédiger]` et les citations ou traductions de fragments en attente par `(À vérifier)`.
- Renseigner les rubriques Sources, Extraits, Concepts du lexique et Relations avec des références et des liens établis. Quand il n’y a aucun contenu, laisser la rubrique vide ou la masquer. Une fiche renvoie seulement aux entrées du lexique qui ont une définition.
- Les dates sont conservées telles qu’elles figurent dans les données ; quand elles sont approximatives, elles sont introduites par « vers » (ex. : `vers 610 - vers 546 av. J.-C.`).
- Mots grecs : toujours le **grec ancien** puis la **transcription en italique** (ex. : ἀρχή, *archè*).
- L’équivalent latin est donné comme **traduction usuelle**, précédé de « lat. » (ex. : lat. *principium*). Il n’est jamais présenté comme un terme employé par l’auteur grec.
- Vocabulaire grec retenu pour les présocratiques : ἀρχή (*archè*, lat. *principium*), ἄπειρον (*apeiron*, lat. *indefinitum*), φύσις (*physis*), πέρας (*peras*), δίνη (*dinê*, lat. *vertex*), κενόν (*kenon*, lat. *inane*), εἴδωλα (*eidola*, lat. *imagines*), εὐθυμία (*euthymia*), ἄτομοι (*atomoi*, lat. *corpuscula*), κόσμοι (*kosmoi*, lat. *mundi*), σχῆμα (*schēma*), τάξις (*taxis*), θέσις (*thesis*), ψυχή (*psychē*).
- Mettre les titres d’œuvres en italique.
- Écrire en français simple et concret, avec des phrases de longueur variée. Varier les ouvertures et les enchaînements d’une fiche à l’autre.
- Entrer directement dans le sujet. Écarter les introductions générales comme « X est l’un des plus grands philosophes », les conclusions de synthèse et les formules toutes faites comme « il convient de noter », « véritable », « riche et complexe », « révolutionnaire » ou « incontournable ».
- Éviter les listes en trois éléments par réflexe et les paragraphes qui répètent le précédent. Expliquer le rôle de chaque idée dans un argument ou s’appuyer sur un passage précis de l’œuvre.

## 3. Sources à croiser

Commencer par le corpus fourni et rechercher en priorité des travaux universitaires en français sur Cairn et Persée, puis des éditions, traductions et études francophones fiables. Vérifier les passages utilisés dans les documents effectivement consultés. Réserver les sources anglophones, y compris la Stanford Encyclopedia of Philosophy, aux points que les sources françaises accessibles ne permettent pas d’étayer. Distinguer une édition consultée directement d’un compte rendu ou d’un extrait cité par un chercheur. Écarter toute référence que l’on ne peut pas ouvrir et toute référence, date ou citation tirée de mémoire. Pour une information qui ne figure dans aucune source disponible, écrire `[À rédiger]`.

Lors de l’intégration, ajouter les sources validées au tableau `sources` en conservant les liens déjà approuvés. Les références suivantes sont des exemples à consulter à nouveau si elles servent au lot.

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

## 4. Rédaction d’un lot

Prévoir un lot de 5 à 8 philosophes, avec un maximum de 8. Indiquer les identifiants, le chemin du dossier de sources fourni par l’utilisateur, hors du projet, et la fiche de référence. Le modèle validé pour le ton et la structure est `data/philosophes/platon.js`.

### Passe 1. Relevé des faits

Pour chaque philosophe, dresser la liste des faits à utiliser pour la biographie, les idées, les œuvres et les concepts. Indiquer pour chaque fait le fichier et la page ou l’URL précise. Présenter la liste à l’utilisateur, puis attendre son accord avant de rédiger.

### Passe 2. Rédaction

Rédiger à partir des seuls faits approuvés lors de la première passe. Chaque affirmation doit pouvoir être reliée à un fait de cette liste. Appliquer les conventions de structure et de style ci-dessus, et marquer chaque citation ou traduction de fragment `(À vérifier)`.

### Vérification indépendante

Après la rédaction, confier à un sous-agent distinct la vérification de chaque affirmation contre les sources. Lui demander un tableau avec les colonnes **Affirmation**, **Source retrouvée ou non** et **Écart éventuel**. Corriger les affirmations d’après les sources approuvées ou les remplacer par `[À rédiger]` si elles restent sans appui. Montrer le tableau à l’utilisateur.

### Lexique du lot

Préparer au maximum 20 termes. Donner pour chacun une définition de 2 à 3 phrases, préciser la source consultée et indiquer la ou les fiches à relier. Employer `[À rédiger]` si aucune source disponible ne permet d’étayer la définition.

### Livraison et intégration

Pendant la préparation du lot, présenter les fiches relues avec le statut « À valider » et la liste des sources utilisées. Demander explicitement à l’utilisateur s’il autorise leur intégration et attendre sa réponse. Son accord sur les faits à retenir ou sur le début de la rédaction n’autorise pas l’intégration.

Après autorisation explicite, intégrer les fiches approuvées une par une. Retirer les mentions `(À vérifier)` des passages approuvés. Retirer du lot d’intégration toute fiche ou tout passage que l’utilisateur refuse. Dans le texte intégré, conserver les incertitudes historiques étayées en les formulant directement, en précisant leur source.

## 5. Choix éditoriaux arrêtés

- Les présocratiques (y compris les sophistes contemporains de Socrate) sont classés dans la période `avant`, branche `occident`, taille `s: 3`. Ce classement n’a pas changé.
- Cinq cadres d’école existaient au départ : Milésiens, Pythagoriciens, Éléates, Atomistes, Sophistes. Le déploiement à toute la frise est maintenant appliqué : les courants du PDF local complètent la liste. Chaque philosophe n’apparaît qu’une fois : son cadre principal est dans `ecole`, ses autres courants dans `ecoles` sont dessinés comme un petit cadre imbriqué autour de son point unique. Les cadres restent dans la cellule période × tradition. Rendu validé le 26 novembre 2026 pour Simone de Beauvoir : son cadre principal est « Existentialisme » (Kierkegaard, Sartre, Beauvoir), et le petit cadre « Féminisme » l’entoure elle seule, à côté de Sartre. La colonne « Occidentale » passe de 24 % à 34 % pour laisser la place aux cadres.
- Méthode de travail retenue : écrire d’abord **deux fiches modèles** (Anaximandre, Démocrite), les soumettre à validation, puis rédiger les sept autres (Anaximène, Pythagore, Parménide, Leucippe, Protagoras, Gorgias, Hippias) sur le même modèle. Les deux modèles ont été validés le 26 novembre 2026 ; les sept autres fiches ont été rédigées sur ce modèle et vérifiées dans le navigateur le même jour.
- `Apeiron` est une entrée du lexique avec une vraie définition. La correction demandée (« peut-être » → « peut être ») est appliquée dans cette définition, le reste du texte fourni est conservé.
- La rubrique « Repère bibliographique » de Maïmonide n’est pas modifiée ; les sources des autres fiches passent par la rubrique `Sources`.
- Aucun commit n’est fait sans demande explicite. Toute modification est signalée avec fichier, lignes, avant/après, puis une procédure de vérification.

## 6. Vérification

1. Ouvrir `index.html` en double-clic (protocole `file://`), sans serveur ni connexion.
2. Aller sur `#anaximandre` : quatre rubriques, mot **Apeiron** cliquable, grec et latin visibles, citations marquées `(À vérifier)`.
3. Aller sur `#democrite` : quatre rubriques mêmes forme, atomes/vide/images/gaieté en grec et en latin.
4. Aller sur `#lexique/apeiron` : définition complète avec le lien 450.fm. Vérifier qu’une entrée encore dépourvue de définition affiche `[À rédiger]`.
5. Aller sur `#anaximene`, `#pythagore`, `#parmenides`, `#leucippe`, `#protagoras`, `#gorgias`, `#hippias` : quatre rubriques chacun, grec et latin visibles, citations marquées `(À vérifier)`, dates inchangées.
6. Sur la frise, vérifier qu’aucun philosophe n’apparaît deux fois (110 points pour 110 fiches) et que Beauvoir est un seul point, juste après Sartre, avec son petit cadre « Féminisme » à l’intérieur du cadre « Existentialisme ». Le bouton « Femmes uniquement » donne 17 points puis 110 quand il est désactivé.
7. Aller sur `#kant` : les trois rubriques habituelles restent `[À rédiger]`.
8. Console du navigateur (F12) : aucune erreur ni avertissement.

*Date de rédaction de ce mémo : 26 novembre 2026.*
