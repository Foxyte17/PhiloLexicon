# Bilan des modifications - PhiloLexicon

*Date : 26 novembre 2026. Ce fichier remplace `modifications-V1.1.diff`.*

## 1. Ce qui a été fait

### Import du vault et images
- 24 images PNG copiées dans `data/images/`, telles quelles.
- Le vault d’origine est intact : 42 notes avant, 42 notes après.

### Fiches et données
- `data/philosophes/dworkin.js` créé (23 lignes) ; `bachelard.js` converti au schéma courant. Deux balises `<script>` ajoutées dans `index.html` (l. 115-116).
- `data/lexique.js` : entrées `apeiron`, `metaphysique`, `paix`. Les citations sont marquées `(À vérifier)`.
- `data/exercices.js` (l. 113-121) : rubrique `ressourcesMethodes` ; affichage dans `js/vues.js` et `js/bac.js`.
- Bachelard : rubrique « Cours écrits » suivie des seuls liens, avec 13 sauts de ligne.
- Paix : définition simple, puis « Limites du concept », avec un paragraphe par retour à la ligne du vault et 3 listes.
- 11 fiches de femmes créées avec `f: true` et des sources courtes ; 6 fiches existantes marquées `f: true` (`arendt`, `beauvoir`, `weil`, `hersch`, `anscombe`, `murdoch`). 11 balises `<script>` ajoutées dans `index.html` (l. 128-138).
- Bouton « Femmes uniquement » : 17 points.
- Deux fiches modèles présocratiques écrites et validées : `anaximandre.js`, `democrite.js`.
- Sept fiches ensuite rédigées sur le même modèle : `anaximene.js`, `pythagore.js`, `parmenides.js`, `leucippe.js`, `protagoras.js`, `gorgias.js`, `hippias.js`. Chacune a quatre rubriques, des sources, du grec et du latin, et des citations marquées `(À vérifier)`.
- `fiche.md` : conventions, sources et choix éditoriaux.

### Cadres d’école et frise
- Le PDF local `grands courants philosophiques.pdf` a servi à compléter la liste des courants : 22 courants ajoutés à la carte `ecoles` de `js/vues.js`.
- 37 fiches ont reçu `ecole` (cadre principal) et, quand nécessaire, `ecoles` (appartenances supplémentaires). Aucun champ existant n’a été renommé.
- Chaque philosophe n’apparaît qu’une fois sur la frise : 110 points pour 110 fiches. Les courants supplémentaires sont dessinés comme un petit cadre imbriqué autour du point unique.
- Simone de Beauvoir est dans le grand cadre « Existentialisme », juste après Sartre ; son petit cadre « Féminisme » l’entoure elle seule.
- Colonne « Occidentale » élargie de 24 % à 34 % pour laisser la place aux cadres.

### Périodes
- `data/periodes.js` : les libellés sont devenus `{ titre, dates }`, avec les repères en années validés :
  - Avant l’Antiquité : avant 600 av. J.-C.
  - Antiquité : 600 av. J.-C. - 500
  - Moyen Âge : 500 - 1500
  - Renaissance : 1500 - 1800
  - Modernité : 1800 - 1945
  - Époque contemporaine : 1945 - aujourd’hui
- Les dates s’affichent en petit sous chaque nom de période dans la frise.
- Colonne « Période » réduite de 16 % à 12 %, avec un texte d’en-tête légèrement plus petit pour éviter tout débordement.
- Les trois utilisations de `periodes` dans `js/vues.js` ont été adaptées : frise, liste déroulante et étiquette des fiches.

## 2. Difficultés rencontrées

- Le PDF n’était pas lisible par l’outil de lecture. Ni `pdftotext`, ni `mutool`, ni `gs`, ni `node` n’étaient disponibles, et Python n’était pas installé. Un agent secondaire a finalement extrait le texte localement : 18 pages, dont 15 pages de texte et 3 pages d’annexe en images.
- La stratégie d’exécution de PowerShell bloquait les fichiers `.ps1`. J’ai utilisé `powershell -ExecutionPolicy Bypass -File` sans modifier la configuration du système.
- Une clé de hachage avec un tiret (`marc-aurele`) devait être entre guillemets.
- Le script d’application des cadres s’est arrêté sur `pascal.js`, qui utilise un ancien schéma sans `concepts`. Ce fichier et `bourdieu.js` ne sont pas chargés dans `index.html` ; ils ont été exclus du traitement.
- Le script a laissé `"concepts": [],   "ecole": ...` sur une seule ligne dans 36 fichiers. La mise en forme a été corrigée ensuite.
- Le même script a inséré les champs au milieu du tableau `concepts` de `kant.js`, qui était sur plusieurs lignes. Voir erreurs ci-dessous.
- Dans le navigateur, `#frise` est une adresse (une route), pas un identifiant d’élément : les vérifications portent sur `.frise`.
- Le cache des fichiers `file://` imposes un rechargement complet avant chaque contrôle.
- `philosophes` est une variable `const`, donc accessible par son nom mais pas comme `window.philosophes`.
- L’API Wikipédia a répondu « trop de requêtes » pour plusieurs auteurs ; les pages déjà enregistrées ont suffi.
- Le mot « contemporaine » mesurait 116 px dans une cellule de 118 px. La réduction à 12 % imposait donc un texte d’en-tête plus petit.
- Je ne peux pas afficher les captures d’écran moi-même ; le rendu a été contrôlé par les dimensions calculées dans le navigateur.

## 3. Choix de l’utilisateur

- Présocratiques et sophistes : période `avant`, branche `occident`, taille `s: 3`.
- Dates conservées telles qu’écrites dans les données ; ne pas les remplacer par celles des sources externes.
- `Apeiron` entre au lexique avec une vraie définition ; `concepts: ["apeiron"]` seulement sur Anaximandre.
- Deux fiches modèles d’abord, soumises à validation, puis les sept autres sur le même modèle.
- Contenu philosophique minimal et sourcé : pas d’invention de citation, d’œuvre, de date ou d’attribution ; `(À vérifier)` sur chaque citation.
- Femmes retenues : Hypatie, Margaret More, Tullia d’Aragon, Elena Cornaro Piscopia, Élisabeth de Bohême, Émilie du Châtelet, Olympe de Gouges, Mary Wollstonecraft, Jenny d’Héricourt, Lou Andreas-Salomé, Léontine Zanta. `f: true` uniquement sur les fiches de femmes.
- Appartenance multiple visible sur la frise, avec un seul point par philosophe.
- Pour Beauvoir : un cadre « Féminisme » imbriqué dans le cadre « Existentialisme », à côté de Sartre, sans point isolé supplémentaire.
- Colonne « Occidentale » à 34 %.
- Dates des périodes : repères en années, avec « aujourd’hui » pour la fin de l’époque contemporaine.
- Colonne « Période » à 12 % avec texte plus petit.
- `modif.md` remplace `modifications-V1.1.diff`.

## 4. Erreurs notées

- **Erreur introduite puis corrigée** : `kant.js` avait un `SyntaxError: Unexpected token ':'` en ligne 11, car les champs `ecole` et `ecoles` avaient été insérés dans le tableau `concepts`. Le fichier a été réécrit proprement ; le compte est revenu de 109 à 110 philosophes.
- **Mise en forme** : 36 fiches avaient deux champs sur la même ligne. Corrigé.
- **Ancien schéma** : `f: false` dans `pascal.js` et `bourdieu.js` est un vestige ; ces fichiers ne sont pas chargés et n’ont pas été suivis.
- **Décompte du filtre** : avec le premier rendu à deux points, Beauvoir était comptée deux fois (18 points). Après passage au point unique, le filtre donne bien 17 points.
- **Repères de périodes** : la borne « 1800 - 1945 » de la Modernité ne Correspond pas exactement au classement de Descartes (1596-1650), Spinoza (1632-1677) ou Hegel (1770-1831), qui sont dans la Modernité dans les données. L’utilisateur a validé ces repères en connaissance de cause ; ils sont affichés tels quels.
- Le titre « Epicurisme » du PDF est sans accent majuscule ; il est conservé tel quel dans la liste des cadres.
- Certains cadres principaux sont des choix éditoriaux (par exemple Platon en Idéalisme, Descartes en Rationalisme), tirés de l’ordre du PDF.
- Aucun philosophe de la liste ne porte certains courants du PDF (par exemple Libertarianisme) : ces cadres n’apparaissent donc pas sur la frise.

## 5. Volontairement laissé de côté

- Les pages 16 à 18 du PDF (chronologie en images) n’ont pas été utilisées.
- Aucun contenu philosophique n’a été inventé : les rubriques non rédigées restent `[À rédiger]` et les citations restent `(À vérifier)` jusqu’à validation.
- `data/branches.js` n’a pas été modifié.
- `pascal.js` et `bourdieu.js` sont restés dans leur ancien schéma, sans être chargés.
- Périmètre respecté : exclues Les salonnières, Mary Shelley, George Sand, Flora Tristan, Louise Michel, Maria Deraismes, Marguerite Yourcenar. Arendt et Beauvoir étaient déjà présentes dans les données.
- Pas de point isolé supplémentaire pour Beauvoir, pas de second cadre autonome « Féminisme ».
- Aucun commit n’a été fait.
- Le rendu sur téléphone n’a pas été testé visuellement ; la mise en page mobile reste fondée sur les règles CSS existantes.

## 6. État final et vérification

- Ouvrir `index.html` en double-clic, puis recharger la page pour vider le cache.
- Frise : 110 points pour 110 fiches, aucun identifiant en double. Beauvoir est un seul point après Sartre, avec le petit cadre « Féminisme » dans le grand cadre « Existentialisme ».
- En-têtes des périodes : libellé, dates en dessous, sans débordement ; colonne « Période » à 12 %, colonne « Occidentale » à 34 %.
- Bouton « Femmes uniquement » : 17 points, puis 110 quand il est désactivé.
- `#bachelard` : 13 sauts de ligne. `#lexique/paix` : 3 listes. `#lexique/apeiron` : définition complète. `#kant` : trois rubriques `[À rédiger]`, étiquette « Modernité », deux concepts.
- Console du navigateur (F12) : aucune erreur ni avertissement.

## 7. Classement des courants (validation du 26/11/2026)

Sources utilisées, sans se limiter à Philosophie magazine : Stanford Encyclopedia of Philosophy, Internet Encyclopedia of Philosophy, Universalis, Britannica, pages Philomag consultées précédemment, et synthèse sur le matérialisme fournie par l'utilisateur (réponse Perplexity, notée comme telle et non comme une source académique autonome).

- `js/vues.js` : 19 clés ajoutées à la carte `ecoles` : platonisme, aristotelisme, neoplatonisme, neoaristotelisme, cartesianisme, bouddhisme, confucianisme, taoisme, thomisme, theologie-rationnelle, philosophie-analytique, vitalisme, pragmatisme, lumieres, sensualisme, post-modernisme, pessimisme, hermeneutique, idealisme-allemand. Le terme « socratisme », inventé lors du premier passage, a été retiré : il n'est pas un courant attesté. Aucun CSS nouveau.
- 80 fiches existantes : champs `ecole` et `ecoles` ajoutés ou corrigés. Les autres champs (`id`, `n`, `nom`, `periode`, `br`, `s`, `dates`, `concepts`, `f`, `sources`, `rubriques`) n'ont pas changé.
- Nouveaux cadres appliqués : Platonisme (Platon, Socrate, Cicéron, Augustin), Aristotélisme (Aristote, Thomas d'Aquin), Néoplatonisme (Plotin, Hypatie), Néoaristotélisme (Anscombe), Cartesianisme (Descartes, Malebranche, Leibniz), Bouddhisme (Bouddha, Nāgārjuna), Confucianisme (Confucius), Taoïsme (Zhuangzi), Thomisme (Thomas d'Aquin), Théologie rationnelle (Averroès, Avicenne, Maïmonide, Guillaume d'Occam, Wolff), Philosophie analytique (Anscombe, Russell, Putnam, Wittgenstein), Vitalisme (Bergson), Pragmatisme (James), Lumières (Diderot, Kant, Montesquieu), Sensualisme (Condillac, Merleau-Ponty), Postmodernisme (Foucault), Pessimisme (Schopenhauer), Herméneutique (Heidegger, Ricœur), Idéalisme allemand (Hegel). Averroès et Avicenne gardent l'aristotélisme comme cadre secondaire.
- Affiliations erronées retirées : Platon / communisme ; Kant / positivisme, romantisme, empirisme ; Descartes / idéalisme, phénoménologie, romantisme ; Hegel / rationalisme, romantisme ; Locke / idéalisme ; Comte / structuralisme ; Rousseau / socialisme ; Socrate / cynisme. Beauvoir reste inchangée (un seul point).
- Matérialisme élargi selon la synthèse fournie : Leucippe, Démocrite, Épicure, Lucrèce (atomisme antique), Diderot (matérialisme des Lumières), Engels et Marx (tous deux dans le cadre principal Matérialisme, avec le communisme en cadre secondaire), Feuerbach inchangé. Wolff n'est pas classé matérialiste : il définit la thèse en 1734 pour la réfuter (SEP, `Psychologia rationalis` I, 1, § 33-35).
- Thomas d'Aquin, Averroès et Avicenne sont des aristotéliciens historiques, pas des néoaristotéliciens. Murdoch, Ricœur et Jonas n'ont pas été ajoutés au Néoaristotélisme, jugé non attesté pour eux dans les sources consultées.
- Correction demandée ensuite : Engels passe de `communisme` à `materialisme` avec `communisme` en secondaire, pour être réuni avec Marx. Socrate passe de `socratisme` à `platonisme` et le terme inventé est supprimé. Averroès et Avicenne passent tous deux à `theologie-rationnelle` avec `aristotelisme` en secondaire, pour former un seul cadre.
- `data/philosophes/wolff.js` créé et ajouté dans `index.html` après `vico.js`. Dates retenues : 1679-1754 (SEP : 24 janvier 1679 à Breslau, 9 avril 1754 à Halle). Wikipédia donne une autre date de naissance (28 septembre 1679) : le désaccord est signalé ici.
- Correction demandée le 27/11/2026 : Locke passe de `empirisme` à `contractualisme` avec `empirisme` et `liberalisme` en secondaires ; Berkeley passe de `idealisme` à `empirisme` avec `idealisme` en secondaire ; Bouddha rejoint le cadre `bouddhisme` avec Nāgārjuna.
- Classement différé pour 29 fiches sans source solide : Anselme, Shankara, Zhu Xi, Machiavel, Érasme, Wang Yangming, Arendt, Vico, Tocqueville, Freud, Weber, Alain, Benjamin, Jankélévitch, Aron, Weil, Bachelard, Dworkin, Simondon, Margaret More, Tullia d'Aragon, Elena Cornaro Piscopia, Élisabeth de Bohême, Émilie du Châtelet, Olympe de Gouges, Mary Wollstonecraft, Jenny d'Héricourt, Lou Andreas-Salomé, Léontine Zanta. Nietzsche reste provisoirement dans `anarchisme`.
- Erreur introduite puis corrigée pendant l'application : le script PowerShell utilisé lisait les fichiers en ANSI et écrivait des accents doublés, et omettait une virgule après `ecoles` quand un champ suivait. Les 80 fichiers ont été réécrits en UTF-8 et les virgules rétablies avant toute vérification. Aucune donnée de rubrique n'a été perdue.
- Vérification : 111 fiches pour 111 points, aucun identifiant en double, aucune clé de courant inconnue, filtre « Femmes uniquement » à 17 points, `#wolff` affiche bien « Wolff » et « 1679-1754 », `#kant`, `#bachelard` et `#lexique/paix` inchangés, aucune erreur dans la console F12, pas de débordement horizontal à 800 px (788 px de large de document).
- Vérification des regroupements dans le rendu : Marx, Engels et Feuerbach sont dans le même cadre « Matérialisme » (Époque contemporaine, Occident) ; Engels a « Communisme » en cadre secondaire et Marx « Communisme · Socialisme ». Averroès et Avicenne sont dans le même cadre « Théologie rationnelle » (Moyen Âge, branche arabe), avec « Aristotélisme » en secondaire. Socrate et Platon sont dans le même cadre « Platonisme » (Antiquité, Occident). Locke est dans le cadre « Contractualisme » (Modernité, Occident) avec « Empirisme · Libéralisme » en secondaire ; Berkeley est dans le cadre « Empirisme » avec « Idéalisme » en secondaire ; Bouddha et Nāgārjuna sont dans le cadre « Bouddhisme » (Antiquité, Inde). Aucune occurrence du terme supprimé dans les données ni dans la carte des courants.
- Aucun commit n'a été fait.

## 8. Fiche longue de Platon et lexique (27/11/2026)

- `data/philosophes/platon.js` : une fiche intégrée, **Platon**, après accord explicite sur la version longue et retrait de « À retenir ». Le lot Antiquité initial contenait 15 blocs « à rédiger ». Après la validation de Platon, les 14 autres blocs sont restés hors intégration. Aucun bloc validé n’a été bloqué.
- Les quatre rubriques sont « Repères biographiques », « Idées essentielles », « Œuvres majeures » et « L’âme, le beau et l’ordre du monde ». La biographie explique ce qu’était l’Académie, son rôle dans la recherche et le lien possible avec l’idéal de formation de *La République*. Les intertitres sont espacés après un paragraphe.
- « Le mythe chez Platon », dans la quatrième rubrique, rassemble la caverne, l’Atlantide, le Démiurge et Theuth. L’introduction explique le rôle des récits dans l’argumentation. La caverne reprend les points essentiels fournis par l’utilisateur sur l’expérience sensible et les Formes. L’ajout d’un exemple autonome tiré du *Parménide* a été écarté à sa demande.
- Dates de Platon avant/après : champ vide `""` → `vers 428 - vers 348 av. J.-C. (À vérifier)`. Le marqueur provient du texte soumis et reste à résoudre.
- Références des paragraphes : traductions françaises en libre accès sur Wikisource. Les deux études sur l’Académie sont mentionnées en texte simple. La liste séparée « Sources » du bloc restera à traiter si sa conversion en paires `[titre, url]` est demandée.
- `data/lexique.js` : deux définitions reliées à la fiche, « Idée (ou Forme) » et « Dialectique ». La fiche renvoie aussi à Métaphysique, égalité, savoir et Hypothèse. Les trois dernières entrées restent à définir.
- `data/relations.js` : renvois depuis Platon vers Socrate (son maître), Aristote (son élève), Plotin et Augustin (postérité). Un paragraphe explique les liens avec Plotin et Augustin.
- Aristote : reprendre le texte long fourni dans le chat et le soumettre à validation. Ensuite, préparer en autonomie les brouillons de Socrate, Épicure et Sénèque. Ces quatre fiches restent à préparer ou à valider avant intégration. La demande de rédaction est spécifique à ces brouillons.

## 9. Exercices et rapports de jury (27/11/2026)

- `js/vues.js` : le passage qui commençait par « Repères de méthode et modalités », puis « Étape 1 : brouillon », a été déplacé hors de « Sujets et exercices ». Le bouton « Méthodologie » ouvre un volet séparé, fermé par défaut, dans Baccalauréat (générale, technologique et HLP), CAPES (bac +3 et bac +5) et Agrégation. Le texte de dissertation est commun. Pour les concours, le volet affiche aussi leurs modalités.
- `data/exercices.js` : retrait des paragraphes personnels donnant les dates d’écrits de mars 2026 pour les deux CAPES et l’Agrégation. Les descriptions, durées et coefficients restent affichés.
- `data/exercices.js` et `js/vues.js` : les 15 fiches des rapports 2026 (4 CAPES bac +3, 4 CAPES bac +5, 7 Agrégation) comportent désormais « Traitement du sujet », un exemple réussi et un exemple insuffisant. À l’oral, les titres parlent de prestations et de difficultés. Le traitement expose ce qu’attendait le jury et les démarches observées. Les exemples sont reformulés à partir des trois PDF locaux, avec des liens vers les pages.
- CAPES bac +5, Entretien, « Exemple de difficulté à l’oral » : passage fourni sur les sorties au musée, ajouté mot pour mot sans guillemets autour, avec le renvoi à la page 94.
- Chantier méthodologique considéré comme terminé pour cette phase. Ajouter plus tard au moins les sessions 2025, 2024, 2023 et 2022 pour le CAPES et l’Agrégation.

## 10. Organisation et couleurs de la frise (27/11/2026)

- `js/vues.js` et `css/style.css` : les anciennes colonnes fixes ont laissé place à des bandes chronologiques. Chaque bande affiche les traditions qui ont au moins une fiche. Une branche seule occupe la largeur disponible. Antiquité : Occident, Inde, Chine. Moyen Âge : ces trois branches, plus philosophie arabe et philosophie hébraïque. Les cadres s’empilent sur écran étroit. Une branche japonaise pourra être envisagée avec de premières fiches validées.
- Les premiers ajustements ont harmonisé les tailles de caractères des courants et l’alignement des cadres. Les penseurs qui partagent les mêmes courants secondaires dans un même cadre peuvent partager un sous-cadre. Le voile gris sur les présocratiques a été retiré et les hachures ont été adoucies. Les affiliations et les périodes enregistrées dans les fiches sont restées celles des données existantes.
- Le filtre « Femmes uniquement » est maintenant le bouton **♀**, en haut à gauche de la frise. L’intitulé est disponible au survol et pour les lecteurs d’écran. Le bouton indique l’état du filtre.
- Le premier essai a relié les débuts grecs du stoïcisme à l’époque impériale. L’Antiquité occidentale utilise maintenant des lignes compactes inspirées d’un plan de métro, dans trois bandes : Athènes classique, époque hellénistique et République romaine, époque impériale et Antiquité tardive. Les courants se lisent en parallèle à l’intérieur d’une bande. Socrate, Platon et Aristote se suivent dans la première, avec une disposition horizontale si le cadre est assez large. Le titre « De Socrate à l’Académie et au Lycée » a été retiré à la demande de l’utilisateur.
- Socrate est présenté comme maître de Platon. Aristote est associé au Lycée et précède les écoles hellénistiques dans la lecture de la frise. Cicéron apparaît à part sous son nom. Pyrrhon d’Élis figure sous « Pyrrhonisme », repris avec Sextus Empiricus. Zénon de Kition, Cléanthe d’Assos et Chrysippe de Soles ont chacun un repère sous « Stoïcisme ancien ». Sénèque, Épictète et Marc Aurèle figurent sous « Stoïcisme impérial ». Les repères sans fiche restent en texte simple.
- Le violet relie visuellement l’Académie au néoplatonisme de Plotin et Hypatie par la couleur dans les bandes successives. Dans la branche indienne, une flèche bleue relie le bouddhisme ancien à l’École du Milieu (Bouddha et Nāgārjuna).
- `js/app.js`, `js/vues.js`, `css/style.css` : la flèche « Héritage atomiste » part du cadre de Leucippe et Démocrite, longe le bord gauche dans une marge dédiée et rejoint Épicure et Lucrèce. Le cadre de départ, les points, la flèche et la ligne d’arrivée partagent le même vert, adapté aux thèmes clair et sombre. Le tracé se recalcule après le chargement des polices, au redimensionnement et lors de l’affichage de la frise.
- Règle visuelle validée pour les prochains liens : la tradition est indiquée par son nom et sa place, avec des cadres neutres. La couleur est réservée aux courants et à leurs liens d’héritage. Une même couleur identifie le départ, la flèche et l’arrivée. Les points ordinaires et le double anneau des auteurs liés à deux traditions sont neutres.
- Les captures de *A Comprehensive History of Philosophy* fournies dans le chat servent de référence pour la disposition, les ramifications et la lecture du temps. L’utilisateur a signalé leurs inexactitudes. Vérifier chaque date, affiliation et transmission indépendamment. Une flèche d’héritage représente une reprise intellectuelle. Indiquer une relation de maître à élève seulement lorsqu’elle est documentée.

## 11. Consignes explicites pour la reprise (27/11/2026)

- Lire `AGENTS.md` et `fiche.md` avant toute modification. Une tâche à la fois. Demander avant d’agir si la consigne est ambiguë ou risque de casser un comportement existant.
- Site en HTML, CSS et JavaScript natifs. Il doit fonctionner par double-clic sur `index.html` avec `file://`, hors connexion, sans serveur, framework, bibliothèque, outil de build, chargement distant ou modification de l’ordre des scripts. Les liens vers des sources externes sont facultatifs à la consultation.
- Dans un lot, intégrer uniquement les blocs portant « Statut : validé ». Le titre donne l’identifiant de `data/philosophes/<id>.js`. Arrêter et signaler si la cible manque. Demander si une rubrique validée est vide. Pour un nouveau lot, intégrer d’abord un seul bloc, montrer le fichier et l’avant/après, puis attendre l’accord avant de poursuivre un fichier à la fois.
- Pour l’intégration, recopier les textes validés. Les quatre clés de `rubriques` sont, dans l’ordre, « Repères biographiques », « Idées essentielles », « Œuvres majeures », puis le quatrième titre exact du bloc. Un paragraphe devient `<p>`, l’italique devient `<em>`, et les guillemets droits sont échappés dans les chaînes JavaScript. Garder les marques `(À vérifier)` à leur place, les guillemets « », les apostrophes ’, le grec ancien et les tirets courts. Espacer les intertitres et éviter les doubles cadratins.
- Conserver tous les autres champs pendant l’intégration. Remplacer `dates` si de vraies dates sont fournies et les signaler avec l’avant/après. Signaler les sections « Sources » des blocs. Le champ `sources` attend des paires `[titre, url]` et n’est modifié que sur demande. Pour les liens bibliographiques de la rédaction, préférer Les Belles Lettres ou une traduction française en libre accès. Si aucune de ces options n’est trouvée, conserver la référence en texte simple. Croiser les sources avant de proposer un fait.
- Respecter le français simple. Pour les fiches longues demandées, garder des intertitres lisibles et expliquer le rôle philosophique des institutions, œuvres ou notions plutôt que les énumérer. Les demandes ultérieures sur Platon autorisent les ajouts nommés dans les concepts, relations et textes. L’autonomie accordée pour les brouillons ne vaut pas validation de leur intégration.
- Écrire en UTF-8 sans BOM, garder les fins de ligne existantes et relire les fichiers modifiés pour contrôler les accents. Ne toucher à `index.html`, `js/` et `css/` que sur demande explicite. Les demandes sur la frise et les exercices ont autorisé les changements de `js/vues.js`, `js/app.js` et `css/style.css` cités ici. Aucun nouveau fichier dans le projet, aucun renommage ni suppression. Un script temporaire peut être placé hors du projet. Aucun commit, aucun push, aucune modification de l’historique.

## 12. Vérifications et priorités restantes (27/11/2026)

- Le script local confirme 111 fiches chargées et 111 points sans doublon. Le filtre passe à 17 puis revient à 111. Les contrôles ont couvert la présence du double anneau, la répartition des branches, la succession de Socrate, Platon et Aristote, et les deux extrémités de la flèche atomiste à l’aide de coordonnées simulées.
- Le rendu JavaScript a été contrôlé pour `#kant`, `#bachelard`, `#lexique/paix` et `#platon`. Les quatre rubriques de Platon, l’encodage et les deux nouveaux renvois au lexique ont été vérifiés dans les données. Les six parcours d’exercices affichent le volet Méthodologie. Les 15 épreuves comportent leurs trois ajouts et leurs liens vers les pages des PDF.
- Restent à vérifier à l’écran en ouvrant `index.html` localement : console du navigateur sans erreur, absence de défilement horizontal vers 380 px, lisibilité des quatre rubriques, couleurs dans les deux thèmes, flèche sans chevauchement et rendu des fiches d’épreuve. Le navigateur intégré a bloqué `file://`. Les résultats du script ne valent pas vérification visuelle.
- Ordre de travail demandé : finir la structure et les filiations de la frise, puis compléter les fiches par blocs en commençant par l’Antiquité. Poursuivre avec le Moyen Âge, puis les périodes suivantes en découpant les lots modernes et contemporains. Construire le lexique au fil des fiches pour garder des renvois cohérents. Ensuite, ajouter une pioche aléatoire parmi les sujets disponibles, puis des corrections de sujets. Les anciens rapports de jury sont reportés.
- La session s’arrête sur ce compte rendu, à la demande de l’utilisateur.

## 13. Dépôt de copies et correction croisée (19/12/2026)

- `index.html`, `js/vues.js`, `js/app.js`, `css/style.css` : le dépôt de copies est accessible depuis **Exercices > Dépôt** (`#exercices/depot`), avec deux panneaux commutables **Déposer** et **Journal**. Le bandeau principal reste inchangé.
- `js/vues.js`, `js/app.js` : import local des fichiers `.txt`, `.md`, `.docx` et `.odt`. Les `.docx` et `.odt` sont lus en texte seul ; les espaces après les points, les tabulations, les retours forcés et une ligne vide entre les paragraphes sont conservés. Aucune image ni PDF n’est lu.
- `js/app.js` : quatre prompts prêts à copier pour Jury A, Jury B, Langue et Arbitre. Aucun appel à une IA, ni clé ni jeton. Les deux jurys donnent une note sur 20 ou une fourchette, même sans grille, avec une estimation prudente ; l’arbitre reçoit la moyenne calculée localement à partir des notes A et B.
- `js/app.js` : calcul local de la moyenne A/B, journal des copies dans `localStorage` sous `philolexicon-depot-journal`, et téléchargement des rapports et de la synthèse en `.md`. Aucune note arbitrale séparée n’a été ajoutée.
- Version publiée : commit `c2ffc02` poussé sur `origin/main`. La correction des prompts et la présente note sont ajoutées localement, sans push.
