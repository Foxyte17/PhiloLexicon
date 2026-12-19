// Synthèses de travail des deux PDF locaux. Les numéros renvoient aux pages imprimées du rapport 2026.
const rapports = {
  '5': {
    pages: 103,
    epreuves: [
      {
        titre: 'Composition', afficherSujet: true, phase: 'Écrit', format: '6 h', sujet: 'Le pour et le contre',
        attendus: 'Examiner la relation entre les deux termes. Dans quelles circonstances le pour et le contre s’opposent-ils ? Quand leur confrontation permet-elle de juger ? Chaque étape de la copie doit faire apparaître la difficulté qui appelle la suivante.',
        erreurs: 'Plusieurs copies limitent d’emblée le sujet à un choix moral. Elles perdent ainsi de vue d’autres usages de la confrontation, par exemple celui des observations contradictoires dans les sciences. Le jury relève aussi des copies qui récitent des doctrines sans faire progresser le raisonnement.',
        traitement: [8,"8-11","Le jury attendait une analyse de l’expression entière. Le « et » peut inviter à réunir les raisons favorables et défavorables avant de décider. Plusieurs copies sont parties du dilemme ou de la décision, avec des résultats différents selon qu’elles examinaient la coexistence des raisons ou transformaient d’emblée le sujet en une alternative."],
        reussite: [14,"14 et 17-18","Une copie mobilise les Topiques d’Aristote et l’exemple du chaud et du froid pour distinguer contrariété et contradiction. Cette distinction permet de comprendre comment des raisons opposées peuvent compter ensemble dans la délibération."],
        ecueil: [11,"11-13","Des copies enchaînent les variantes de l’expression jusqu’à retourner le « contre » en « pour ». Ces glissements verbaux laissent intacte la question de la valeur respective des raisons."],
        sources: [[6, '6-9 · Analyse du sujet'], [16, '16-18 · Exemples de copies']]
      },
      {
        titre: 'Explication de texte appliquée', phase: 'Écrit', format: '6 h', sujet: 'Hegel, Introduction à la philosophie de l’histoire',
        attendus: 'Faire comprendre à un élève le problème précis de l’extrait et montrer à quel moment d’un cours sa lecture serait utile. Chez Hegel, suivre le déplacement du problème : constater des changements ne suffit pas encore à expliquer ce qui fait un développement.',
        erreurs: 'Prendre l’opposition initiale entre nature et esprit pour la thèse finale. Employer « perfectibilité », « perfection » et « développement » comme des synonymes fait perdre la difficulté du passage. Un rapprochement avec Rousseau demande une justification précise.',
        traitement: [23,"23-26","Il fallait expliquer ce qui distingue, dans l’extrait, la répétition des formes naturelles et l’apparition du nouveau dans l’histoire de l’esprit. Des copies ont éclairé ce contraste en interrogeant le rapport entre nature et culture. D’autres se sont contentées d’identifier des thèmes connus de la philosophie de Hegel."],
        reussite: [25,"25-26","Une introduction relevée par le jury pose le problème des commencements véritables dans l’histoire à partir du contraste avec la nature. Cette question donne un fil directeur à l’explication des formulations difficiles."],
        ecueil: [23,"23","Certaines copies ont ajouté une virgule après « les États ». La relative, qui sélectionne certains États dans le texte, devient ainsi une remarque portant sur tous. Le changement de ponctuation modifie l’argument à expliquer."],
        sources: [[19, '19-20 · Texte'], [21, '21-26 · Méthode'], [28, '28 · Perfectibilité']]
      },
      {
        titre: 'Leçon', phase: 'Oral', format: 'Préparation 6 h · Oral 1 h maximum', sujet: 'Un texte au choix parmi deux',
        attendus: 'Expliquer le passage choisi, puis construire pour une classe de terminale une séance autour d’une question issue de ce passage. Réutiliser un résultat précis de l’explication dans la séance. L’exposé dure au plus 40 minutes, suivi d’un entretien de 20 minutes au plus.',
        erreurs: 'Juxtaposer l’explication et un cours préparé sur le même thème. Une conclusion qui rappelle seulement le plan laisse le problème en suspens. Pendant l’échange, une objection du jury est l’occasion de reprendre un point du raisonnement.',
        traitement: [66,"66-69","Le jury attendait une leçon construite à partir d’une difficulté rencontrée dans l’extrait et accessible à une classe de terminale. L’explication devait fournir les distinctions et les arguments que la leçon reprendrait. Dans les prestations, le passage de l’explication à l’enseignement faisait apparaître si ce lien avait été construit."],
        reussite: [78,"78","Sur un extrait de Schopenhauer, un candidat s’arrête à la distinction entre le joli et le beau. Malgré sa connaissance limitée de l’ouvrage de Kant auquel le passage renvoie, il construit son explication à partir de la difficulté que soulève l’extrait."],
        ecueil: [75,"75","À partir d’un texte d’Avicenne sur l’existence de Dieu, un candidat choisit une leçon sur la possibilité d’un monde sans cause. Le jury relève que le passage de l’argument du texte à cette question n’est pas suffisamment justifié."],
        sources: [[41, '41 · Déroulement'], [66, '66-69 · Articulation de la leçon'], [81, '81-83 · Échange avec le jury']]
      },
      {
        titre: 'Entretien', phase: 'Oral', format: '35 min', sujet: 'Parcours et deux situations professionnelles',
        attendus: 'Choisir des expériences qui éclairent le projet d’enseigner la philosophie. Après la présentation (5 minutes maximum) et l’échange sur le parcours, analyser deux situations, l’une d’enseignement, l’autre de vie scolaire. Préciser ce que ferait le professeur et pour quelles raisons.',
        erreurs: 'Énumérer son CV ou appliquer une formule générale à toutes les situations. Le jury apprécie les réponses attentives aux mots d’un élève, aux circonstances et aux principes qui justifient l’intervention.',
        traitement: [86,"86-88 et 98-100","Le jury demandait de faire le lien entre le parcours du candidat et le métier, puis d’analyser les situations proposées en tenant compte des élèves, des règles et des interlocuteurs. Les prestations les plus réfléchies partaient des détails du cas pour expliquer leur intervention."],
        reussite: [98,"98","Un candidat mobilise les Thèses sur Feuerbach de Marx pour montrer qu’une norme sociale a une histoire, puis examine la fonction que les règles communes remplissent dans le cas proposé."],
        ecueil: [94,"94","Un candidat présente la dissertation comme l’application d’un plan en trois temps attribué à Hegel. Faute d’explication supplémentaire, la formule ne montre pas comment il apprendrait aux élèves à construire un raisonnement. Plusieurs candidats envisagent des sorties au musée dans le cadre d’un cours sur l’art, sans être capables d’en justifier l’intérêt pédagogique ou philosophique. De telles réponses témoignent parfois d’une représentation idéalisée ou schématique de la discipline qui ne rencontre pas les réalités de l’enseignement."],
        sources: [[84, '84 · Déroulement'], [86, '86-88 · Parcours'], [98, '98-100 · Situations analysées']]
      }
    ]
  },
  '3': {
    pages: 76,
    epreuves: [
      {
        titre: 'Dissertation', afficherSujet: true, phase: 'Écrit', format: '5 h', sujet: 'La liberté est-elle une fin en soi ?',
        attendus: 'Interroger ce que signifie vouloir la liberté pour elle-même. Un exemple peut faire apparaître la difficulté : accorder de la valeur à la liberté exclut-il de reconnaître aussi d’autres fins ? Développer une référence assez précisément pour que le lecteur voie quel pas elle permet de faire.',
        erreurs: 'Remplacer le sujet par la question de savoir si nous sommes libres. Le jury relève aussi des citations détachées de leur argument et des copies dont la syntaxe empêche de suivre le raisonnement.',
        traitement: [7,"7-10 et 15-18","Le jury attendait qu’on distingue la liberté comme moyen d’atteindre autre chose et comme fin recherchée pour elle-même. Certaines copies ont d’abord lié cette fin à l’autonomie, puis montré qu’il faut des conditions et des limites pour donner à la liberté une réalité concrète."],
        reussite: [20,"20","Une copie compare Dom Juan, qui croit se libérer en suivant ses désirs, et Ulysse, qui se fait attacher pour résister aux sirènes. Ce contraste permet d’expliquer en quel sens une contrainte choisie peut rendre la liberté effective."],
        ecueil: [8,"8 et 20","Certaines copies ont essentiellement cherché à établir si nous sommes libres en fait. D’autres ont accumulé des références dans une même partie. Dans les deux cas, le statut de la liberté comme fin restait peu examiné."],
        sources: [[6, '6 · Sujet'], [7, '7-10 · Lecture de la question'], [19, '19-21 · Usage des œuvres']]
      },
      {
        titre: 'Explication de texte', phase: 'Écrit', format: '5 h', sujet: 'Bergson, « Le possible et le réel »',
        attendus: 'Reconstruire la progression de l’extrait pour un lecteur qui le découvre. Ici, suivre le passage de la régularité que saisit l’intelligence au problème de la nouveauté. Expliquer les exemples et réserver du temps pour les derniers paragraphes.',
        erreurs: 'Plaquer une étiquette sur Bergson ou multiplier les noms de philosophes sans éclairer les phrases étudiées. Une explication qui s’attarde au début puis résume la fin perd une partie du mouvement du texte.',
        traitement: [25,"25-30","Le jury attendait une explication suivie du rapport entre la nouveauté d’une vie et les régularités que l’intelligence peut y reconnaître. Des copies ont pris pour fil directeur la distinction entre conscience et intelligence, puis l’ont mise à l’épreuve des images de l’artiste et de l’artisan."],
        reussite: [27,"27-29","Une copie formule la distinction entre conscience et intelligence dès l’introduction, puis y revient pour rendre compte de l’unité du passage. D’autres copies réussies interrogent la manière dont les deux figures de l’artiste et de l’artisan s’appliquent à une même vie."],
        ecueil: [28,"28 et 31","Certaines copies ont pris les « artisans de notre vie » pour des artisans au sens propre. Le jury relève aussi l’emploi de notions comme l’élan vital sans montrer ce qu’elles permettent d’expliquer dans une phrase précise."],
        sources: [[22, '22-23 · Texte'], [24, '24-26 · Exigences'], [32, '32-33 · Conseils de préparation']]
      },
      {
        titre: 'Exposé disciplinaire', phase: 'Oral', format: 'Préparation 2 h 30 · Oral 1 h', sujet: 'Un texte au choix parmi deux',
        attendus: 'Construire un problème à partir d’une difficulté interne au texte et en suivre le mouvement. Relier les notions du programme aux passages qui les rendent utiles. L’exposé dure au plus 25 minutes. Les 35 minutes d’échange permettent de préciser ou de corriger une interprétation.',
        erreurs: 'Transformer le texte en point de départ pour une leçon générale. Le jury décrit notamment un exposé sur l’art où une phrase de Nietzsche contredisait la lecture proposée : revenir aux termes du passage aurait permis de la rectifier.',
        traitement: [51,"51-56","Le jury attendait un problème propre à l’extrait et une explication capable de suivre la progression de son argument. Certaines prestations ont exploité les exemples et les distinctions du texte. D’autres ont construit leur exposé à partir de mots isolés qui suscitaient des rapprochements éloignés de l’argument."],
        reussite: [58,"58","Sur un texte stoïcien, un candidat distingue une différence de degré d’une différence de nature. Il utilise cette distinction pour éclairer la difficulté soulevée par le partage entre ce qui dépend de nous et ce qui n’en dépend pas."],
        ecueil: [56,"56","Dans une explication de l’Esthétique de Hegel, le mot « durée » déclenche un développement sur Arendt. Le jury prend ce cas pour exemple d’un rapprochement dont le lien avec l’argument de l’extrait reste à établir."],
        sources: [[34, '34 · Déroulement'], [51, '51-54 · Construction du problème'], [59, '59-61 · Discussion']]
      },
      {
        titre: 'Entretien', phase: 'Oral', format: '35 min', sujet: 'Parcours, question générale et question contextualisée',
        attendus: 'Présenter en 5 minutes une expérience ou une lecture dont on peut discuter précisément, puis échanger pendant 10 minutes. La seconde partie comporte une question générale en lien avec l’enseignement de la philosophie et une situation concrète (10 minutes chacune).',
        erreurs: 'Citer des ouvrages dont on ne peut expliquer l’apport. Répondre à toute difficulté scolaire en proposant un débat fait oublier ce que les élèves doivent apprendre et le cadre dans lequel le professeur intervient.',
        traitement: [63,"63-70","Le jury distinguait la présentation du parcours, la question générale et l’examen d’une situation concrète. Les réponses convaincantes établissaient un lien précis entre expérience, réflexion philosophique et gestes professionnels, puis expliquaient comment agir dans le cas donné."],
        reussite: [64,"64 et 70-71","Une candidate relie son expérience d’observation en ethnologie à une attitude de classe : suspendre d’abord son jugement pour laisser les élèves formuler une idée, puis en examiner les fondements avec eux."],
        ecueil: [67,"67 et 70","Un candidat prend position sur les valeurs de la République sans les nommer ni examiner leur pluralité. Dans la question contextualisée, le jury relève aussi les réponses qui récitent une règle avant d’avoir identifié la difficulté du cas."],
        sources: [[62, '62 · Déroulement'], [63, '63-65 · Choix des références'], [70, '70-73 · Situations et réponses']]
      }
    ]
  }
};

// Agrégation externe : les sept épreuves sont présentées dans l’ordre du rapport 2026.
rapports.agregation = {
  pages: 97,
  epreuves: [
    {
      titre: 'Composition sans programme', afficherSujet: true, phase: 'Écrit', format: '7 h', sujet: 'La beauté du monde',
      attendus: 'Que juge-t-on beau quand on parle du monde dans son ensemble ? Faire travailler ensemble les deux termes. Le jury apprécie une copie qui revient à une scène de film d’abord évoquée en introduction : le même exemple prend un sens nouveau à mesure que l’argument progresse.',
      erreurs: 'Traiter séparément la beauté puis le monde, ou passer de la beauté d’une chose particulière à celle du tout sans justifier le passage. Une amorce décorative retarde la formulation du problème.',
      piste: "Pars d’un beau paysage et demande ce qui autorise à passer de ce fragment à la beauté du monde entier. Examine l’hypothèse d’un cosmos ordonné, puis demande si le regard esthétique peut saisir une totalité qu’il ne voit jamais d’un seul coup.",
      traitement: [8,"8-11","Le problème était de savoir ce qui autorise à attribuer une beauté au monde comme totalité. Des copies partent de l’idée d’un cosmos ordonné et interrogent ensuite le passage des belles choses au monde entier. Le rapport évoque aussi la possibilité de penser ce passage à partir du fragment ou du symbole."],
      reussite: [9,"9-10","Des copies examinent en quoi un fragment ou un symbole peut donner accès à une totalité que nous ne percevons jamais d’un seul regard. Elles mettent ainsi à l’épreuve l’inférence qui va d’un beau paysage à la beauté du monde."],
      ecueil: [8,"8 et 12","Certaines copies réduisent le sujet au débat général sur l’objectivité du goût. D’autres emploient « beau » et « sublime » comme s’ils étaient interchangeables lorsqu’elles citent Kant."],
      sources: [[7,'7 · Sujet'],[8,'8-12 · Construction du problème']]
    },
    {
      titre: 'Composition sur programme', afficherSujet: true, phase: 'Écrit', format: '7 h', sujet: 'Faut-il s’aimer pour faire la paix ?',
      attendus: 'Le programme portait sur la paix. Partir de l’acte de faire la paix pour examiner la condition proposée par le sujet. Qui doit aimer qui ? De quel amour deux parties en conflit auraient-elles besoin pour parvenir à un accord ?',
      erreurs: 'Énumérer les sens du mot amour puis, faute de temps, laisser de côté le verbe faire. Répartir mécaniquement amour de soi et amour réciproque entre paix intérieure et paix extérieure dispense trop vite d’étudier la nécessité du lien.',
      piste: "Commence par un accord entre adversaires qui se méfient encore. Distingue les motifs qui les poussent à faire la paix, dont l’intérêt de chacun, et ceux qui la rendent durable. Demande alors si une forme de reconnaissance mutuelle est nécessaire et si elle mérite le nom d’amour.",
      traitement: [13,"13-18","Le jury attendait d’examiner les deux sens de « s’aimer » : amour de soi et amour réciproque. Le verbe « faire » invitait à penser le travail politique par lequel la paix s’établit. Des copies ont confronté le rôle des sentiments à celui des institutions, de l’intérêt et de la crainte."],
      reussite: [18,"18-19","Une copie part d’une paix imposée par les circonstances et la crainte. Elle examine ensuite comment la conservation de soi peut motiver l’institution de la paix, puis interroge ce que ce motif laisse inexpliqué."],
      ecueil: [15,"15-16","Certaines copies ont laissé de côté l’une des deux lectures de « s’aimer ». D’autres ont traité la paix surtout comme une absence de conflit, sans éclairer ce que les personnes ou les institutions peuvent faire pour l’établir."],
      sources: [[13,'13 · Sujet et programme'],[14,'14-20 · Analyse de la question']]
    },
    {
      titre: 'Histoire de la philosophie', afficherSujet: true, phase: 'Écrit', format: '6 h', sujet: 'Gaston Bachelard, « Le nouvel esprit scientifique et la création des valeurs rationnelles »',
      attendus: 'Comment une connaissance scientifique acquise peut-elle faire obstacle au travail présent du savant ? Expliquer le rôle de la mémoire et de l’habitude dans le passage et suivre l’argument jusqu’à l’idée d’un rationalisme ouvert. Situer le texte dans le parcours de Bachelard lorsque cela éclaire la lecture.',
      erreurs: 'Confondre cet article de 1957 avec le livre Le Nouvel Esprit scientifique ou déduire du titre du volume encyclopédique que le passage traite de religion. Les formules célèbres de Bachelard ne remplacent pas l’étude de ces lignes.',
      piste: "Repère d’abord ce que la science produit en rompant avec des habitudes de pensée. Montre ensuite comment un résultat mémorisé peut devenir à son tour une habitude. Explique enfin pourquoi un rationalisme ouvert exige du savant qu’il mette à l’épreuve ses propres acquis.",
      traitement: [25,"25-33","Le jury attendait qu’on suive le passage de l’activité scientifique créatrice à sa possible fixation en habitudes, puis à la nécessité d’une philosophie ouverte. Plusieurs copies ont montré que la tension se joue dans l’activité du savant : un savoir élaboré rationnellement peut ensuite être reçu comme un fait acquis."],
      reussite: [29,"29 et 32-33","Des copies expliquent comment la mémoire peut prendre la place du raisonnement et donner l’impression de savoir. Une autre mobilise le Grand collisionneur de hadrons pour éclairer ce que peut vouloir dire construire des phénomènes par une pratique scientifique mathématisée."],
      ecueil: [22,"22 et 26","Des copies ont attribué l’extrait au Nouvel esprit scientifique ou construit leur lecture autour du rapport entre science et religion, absent du passage. Le jury souligne aussi les découpages qui coupent une phrase sans expliquer la transition."],
      sources: [[21,'21 · Texte intégral du sujet'],[22,'22-24 · Contexte et méthode'],[25,'25-34 · Commentaire']]
    },
    {
      titre: 'Première leçon', phase: 'Oral', format: 'Préparation 5 h · Exposé 35 min', sujet: 'La métaphysique',
      attendus: 'Choisir un énoncé parmi deux et construire la leçon sans documentation. Faire éprouver la difficulté qui donne sens à la question. Pour « La contingence », le rapport montre comment une leçon peut affiner progressivement les distinctions entre possible, effectif et contingent.',
      erreurs: 'Enchaîner des doctrines sans expliquer le problème auquel chacune répond. Une référence gagne sa place dans la leçon quand on peut rendre compte à la fois de sa force et de ses difficultés.',
      traitement: [38,"38-42","Le thème était la métaphysique. Le jury attendait que le candidat dégage un problème à partir du sujet choisi et fasse apparaître le gain de chaque étape. Il relève des leçons qui consacrent trop de temps à redire leur plan au lieu de développer l’argument."],
      reussite: [42,"42","La leçon sur la contingence passe de la puissance aristotélicienne au problème de la finalité, puis examine ce que devient la contingence dans une explication par les causes efficientes. Elle en vient à interroger le jugement par lequel nous disons qu’une chose est contingente."],
      ecueil: [41,"41","Le jury indique que plusieurs prestations résumaient leur propos dès l’introduction, à chaque transition puis en conclusion. Cette répétition réduit le temps disponible pour établir une thèse ou montrer ce que la conclusion a permis d’acquérir."],
      sources: [[35,'35-38 · Sujets proposés'],[38,'38-41 · Attentes du jury'],[42,'42 · Exemple sur la contingence']]
    },
    {
      titre: 'Deuxième leçon', phase: 'Oral', format: 'Préparation 5 h · Exposé 35 min', sujet: 'Une leçon hors du domaine de la première épreuve',
      attendus: 'Mettre une difficulté concrète au centre de l’exposé. Pour « Prendre le pouvoir », l’analyse d’un cas permet de préciser ce que désigne la prise du pouvoir. Les ouvrages autorisés peuvent soutenir cette enquête. Faire entendre pourquoi chaque étape de la leçon conduit à la suivante.',
      erreurs: 'Négliger les exemples, s’éloigner du libellé après l’introduction ou annoncer une idée supplémentaire sans établir son rapport avec la précédente.',
      traitement: [47,"47-51","Le jury attendait une question ajustée aux termes de l’intitulé et une progression soutenue par des situations précises. Les exemples réussis permettent de mettre une distinction à l’épreuve. Les exemples omis laissent parfois des verbes ou des notions centrales sans contenu déterminé."],
      reussite: [51,"51","Une leçon sur « L’intérieur et l’extérieur » part de l’architecture, puis s’appuie sur l’exemple de la frontière. La frontière sépare un territoire de ce qui l’entoure tout en lui donnant son contour. Le cas fait avancer l’examen du lien entre les deux termes."],
      ecueil: [48,"48","Une leçon sur « Prendre le pouvoir » n’examine aucun cas de prise de pouvoir. Le jury indique qu’une élection, un coup d’État ou une succession auraient aidé à préciser les différents sens du verbe."],
      sources: [[43,'43-46 · Conditions et sujets'],[47,'47-51 · Exemples et progression'],[52,'52-53 · Leçons commentées']]
    },
    {
      titre: 'Explication de texte français', phase: 'Oral', format: 'Préparation 1 h 30 · Oral 45 min', sujet: 'Arnauld et Nicole, La Logique ou l’Art de penser · Comte, Discours sur l’ensemble du positivisme',
      attendus: 'Partir du problème propre au passage tiré et de la manière dont il progresse. Préciser le rôle d’un exemple ou d’une distinction. Les 15 minutes d’entretien, après 30 minutes de commentaire, permettent de reprendre une interprétation et de l’étayer.',
      erreurs: 'Faire précéder toute explication d’un exposé général sur l’auteur. Chez Comte, rappeler la loi des trois états ne se justifie que si elle permet de lire le passage précis. Chez Arnauld et Nicole, définir chaque terme séparément peut masquer le but du raisonnement.',
      traitement: [54,"54-58 et 62-64","Pour les textes d’Arnauld et Nicole et de Comte, le jury attendait qu’on situe l’extrait dans son argumentation, qu’on précise le sens historique des termes et qu’on explique les exemples à partir de leur rôle dans le passage."],
      reussite: [56,"56","Lors de la reprise, un candidat précise que, dans le passage de Comte qu’il explique, l’expression concernant une monstruosité binaire désigne des jumeaux conjoints. Ce cas montre à quoi peut servir l’échange : rétablir le référent d’une expression pour éclairer l’argument."],
      ecueil: [63,"63","Un candidat rattache le « troisième terme » de Comte à la loi des trois états. Les pages précédant l’extrait montrent qu’il s’agit ici de la Révolution française, après l’Antiquité et le Moyen Âge."],
      sources: [[54,'54-57 · Méthode'],[57,'57-62 · Arnauld et Nicole'],[62,'62-68 · Comte']]
    },
    {
      titre: 'Traduction et explication', phase: 'Oral', format: 'Préparation 1 h 30 · Oral 45 min', sujet: 'Un extrait dans la langue choisie à l’inscription',
      attendus: 'Proposer une traduction intelligible, puis expliquer comment le texte établit sa thèse. Les deux exercices se partagent les 30 premières minutes, suivies de 15 minutes d’entretien. Préparer les choix de traduction assez précisément pour pouvoir les justifier ou les réviser.',
      erreurs: 'Donner plusieurs équivalents sans décider lequel convient dans la phrase. Une traduction trop longue peut laisser trop peu de temps pour construire le commentaire.',
      traitement: [69,"69-70 et 81-83","Le jury attendait la lecture du passage dans la langue originale, une traduction par groupes de mots, puis une explication qui tire parti des choix de traduction. Des candidats ont approfondi ou rectifié ces choix pendant l’entretien."],
      reussite: [82,"82","En anglais, un candidat explique pourquoi il préfère « principe abstrait » à une traduction plus littérale de principle of abstraction. Le jury relève l’intérêt de peser explicitement les conséquences philosophiques de ce choix, même si celui-ci se discute."],
      ecueil: [81,"81 et 89","En anglais, un candidat donne le français avant de lire le groupe original. En grec, une confusion entre une forme du verbe être et la conjonction « si » modifie le sens de la phrase avant même son explication."],
      sources: [[69,'69-70 · Règles communes'],[71,'71 · Allemand'],[76,'76 · Anglais'],[85,'85 · Arabe'],[88,'88 · Grec'],[92,'92 · Italien'],[94,'94 · Latin']]
    }
  ]
};

// Ressources copiées du vault Obsidian en lecture seule, converties en liens internes.
const ressourcesMethodes = {
  dissertation: "<p><strong>Étape 1 : brouillon.</strong> Au brouillon, il est utile de noter toutes les idées, références, exemples ou citations qui viennent à l’esprit, même de manière chaotique. Il n’est pas grave d’avoir des idées en trop. Ensuite, il faut trier ces idées selon leur pertinence et leur lien avec la problématique. Construire le plan détaillé au brouillon, puis rédiger l’introduction et la conclusion : cela permet de clarifier les enjeux dès le début et à la fin, essentiels pour le correcteur.</p><p><strong>Analyse du sujet.</strong> Avant toute rédaction, il faut prendre le temps d’analyser minutieusement le sujet sous tous ses aspects. Chaque terme ou expression du sujet doit être interrogé pour en dégager les implications, le champ sémantique, les références et les sous-entendus éventuels.</p><ul><li>Reformuler le sujet en ses propres termes.</li><li>Identifier les notions-clés et définir précisément chaque concept.</li><li>Cerner la portée du sujet afin d’éviter les contresens ou le hors-sujet.</li></ul><p><strong>Élaboration d’une problématique.</strong> La problématique constitue le cœur du devoir. Elle résulte de l’analyse du sujet et doit mettre en lumière une question centrale qui organise tout le développement. Cette question doit être précise, argumentée et orienter l’ensemble du raisonnement ; elle détermine le plan et la progression de l’argumentation.</p><p><strong>Organisation du plan.</strong> Le plan doit être cohérent, logique et progressif. <a href=\"https://www.maxicours.com/se/cours/les-types-de-plan-de-dissertation/\" target=\"_blank\" rel=\"noopener\">Voir les types de plan</a>.</p><ul><li><strong>Plan dialectique</strong> (thèse, antithèse, synthèse), très courant en philosophie et en littérature.</li><li><strong>Plan analytique</strong> : il décrit d’abord le problème posé ou les formes d’un phénomène, puis en étudie les causes avant d’évoquer les conséquences ou d’éventuelles solutions.</li><li><strong>Plan thématique</strong> : il expose un thème selon différents points de vue et répond aux sujets qui appellent une définition d’un sentiment, d’un rôle ou d’une notion.</li><li><strong>Plan comparatif</strong> : il fait apparaître les similitudes et les différences par une confrontation dans les deux premières parties, avant un bilan ou un dépassement.</li></ul><p>Le plan peut comporter autant de parties que nécessaire tant qu’il y a une logique d’équilibre et que cela est bien organisé. Chaque partie doit être subdivisée en sous-parties clairement identifiées et répondre à une étape de la progression du raisonnement.</p><p><strong>Étape 2 : rédaction.</strong> La dissertation doit être rédigée avec soin, en respectant une expression correcte, un style clair et précis. Il est recommandé de soigner la première et la dernière page, car le correcteur y attache une importance particulière, et d’éviter les phrases trop longues en cas de doute de syntaxe.</p><ul><li>Introduction : accroche pertinente, définition du sujet, explicitation de la démarche, annonce du plan.</li><li>Développement : argumentation structurée, chaque sous-partie illustrée par des exemples précis et variés issus de la culture littéraire, historique ou philosophique selon la discipline.</li><li>Conclusion : synthèse des apports, réponse claire à la problématique, ouverture sur une nouvelle piste ou un questionnement connexe.</li></ul><p><strong>Étape 3 : correction et relecture.</strong> Il est fondamental de réserver du temps à la relecture pour corriger les erreurs, améliorer la logique et la cohérence, et vérifier la rédaction. L’orthographe, la grammaire et la présentation comptent pour une part non négligeable dans l’évaluation.</p><table><thead><tr><th>Étape</th><th>But et conseils</th></tr></thead><tbody><tr><td>Analyse du sujet</td><td>Décomposer la question, définir les termes, éviter le hors-sujet</td></tr><tr><td>Élaboration de la problématique</td><td>Formuler une question centrale organisant tout l’argumentaire</td></tr><tr><td>Construction du plan</td><td>Choisir une structure adaptée (dialectique ou analytique), détailler chaque partie</td></tr><tr><td>Brouillon</td><td>Noter toutes les idées, citations, exemples, puis sélectionner les plus pertinents</td></tr><tr><td>Rédaction</td><td>Introduction accrocheuse, développement argumenté, conclusion claire et ouverte</td></tr><tr><td>Relecture</td><td>Correction orthographique et syntaxique, clarté et logique du propos</td></tr></tbody></table>",
  modalites: {
    'agregation': "<p><strong>Composition de philosophie hors programme</strong> : durée 7 heures, coefficient 2.</p><p><strong>Composition de philosophie</strong> : durée 7 heures, coefficient 2. Elle se rapporte à une notion, à un couple ou à un groupe de notions selon un programme établi pour l’année.</p><p><strong>Épreuve d’histoire de la philosophie</strong> : durée 6 heures, coefficient 2. Elle consiste en un commentaire d’un texte extrait de l’œuvre d’un auteur antique, médiéval, moderne ou contemporain figurant dans un programme établi pour l’année et comportant deux auteurs, chacun appartenant à une période différente.</p>",
    '5': "<p><strong>Épreuve écrite disciplinaire</strong> : durée 6 heures, coefficient 2. Elle prend la forme d’une composition ; le programme est celui des classes terminales auquel s’ajoute le programme de spécialité « humanités, littérature et philosophie » du cycle terminal. Notée sur 20, une note globale égale ou inférieure à 5 est éliminatoire.</p><p><strong>Épreuve écrite disciplinaire appliquée</strong> : durée 6 heures, coefficient 2. Elle prend la forme d’une explication d’un texte philosophique emprunté à un auteur du programme des classes terminales ; elle évalue les capacités d’interprétation ainsi que les capacités pédagogiques et didactiques. Notée sur 20, une note globale égale ou inférieure à 5 est éliminatoire.</p><p><strong>Épreuve de leçon</strong> : préparation 6 heures, exposé 40 minutes maximum, entretien 20 minutes maximum, coefficient 5. Deux textes sont proposés au choix. La première phase est l’explication du texte choisi, que le candidat destine aux élèves de terminale ; la seconde consiste à concevoir et présenter une séance d’enseignement à partir d’une question problématisée issue du texte et intégrant des éléments de l’explication. Accès à la bibliothèque autorisé.</p><p><strong>Épreuve d’entretien</strong> : 35 minutes, coefficient 3. Une première partie de 15 minutes débute par une présentation de 5 minutes maximum du parcours et des expériences ; la seconde partie de 20 minutes comporte deux mises en situation professionnelle, l’une d’enseignement, la seconde en lien avec la vie scolaire. L’épreuve est notée sur 20, la note 0 est éliminatoire.</p>",
    '3': "<p><strong>Épreuve écrite disciplinaire</strong> : durée 6 heures, coefficient 2. Elle prend la forme d’une composition sur le programme des classes terminales auquel s’ajoute le programme de spécialité « humanités, littérature et philosophie ». Notée sur 20, une note globale égale ou inférieure à 5 est éliminatoire.</p><p><strong>Épreuve écrite disciplinaire appliquée</strong> : durée 6 heures, coefficient 2. Elle prend la forme d’une explication d’un texte philosophique emprunté à un auteur du programme des classes terminales ; elle évalue l’interprétation et les capacités pédagogiques et didactiques. Notée sur 20, une note globale égale ou inférieure à 5 est éliminatoire.</p><p><strong>Première épreuve d’admission</strong> : préparation 2 heures 30, exposé 25 minutes, échanges 35 minutes, coefficient 5. Deux textes d’auteurs du programme sont proposés au choix ; l’exposé présente les dimensions philosophiques du texte choisi, adossées aux notions, repères et perspectives du programme.</p><p><strong>Seconde épreuve d’admission</strong> : 35 minutes, coefficient 3. Après une présentation de 5 minutes suivie de 10 minutes d’échange, un entretien de 20 minutes porte sur les valeurs de la République, dont la laïcité, sur le projet de professeur, sur l’exigence du service public, sur la transition écologique et sur l’épanouissement de l’élève.</p>"
  },
  programme: "<p>Étude du programme de philosophie de terminale générale et de ses 17 notions. Planches du vault : <a href=\"data/images/Pasted%20image%2020251111153955.png\" target=\"_blank\" rel=\"noopener\">les 17 notions</a> · <a href=\"data/images/Pasted%20image%2020251111154155.png\" target=\"_blank\" rel=\"noopener\">les auteurs</a> · <a href=\"data/images/Pasted%20image%2020251111154030.png\" target=\"_blank\" rel=\"noopener\">les repères</a> · <a href=\"data/images/Pasted%20image%2020251111154106.png\" target=\"_blank\" rel=\"noopener\">programme de technologie</a>.</p>"
};

// Annales des concours externes. Chaque paire indique le sujet et la page du PDF à ouvrir.
const annalesConcours = {
  capes: [
    {
      annee: 2025, source: 'https://www.devenirenseignant.gouv.fr/sujets-et-rapports-des-jurys-concours-du-capes-de-2025-1439',
      epreuves: [["L’idée de perfection",3], ["Gilbert Simondon, Du mode d’existence des objets techniques",2]]
    },
    {
      annee: 2024, source: 'https://www.devenirenseignant.gouv.fr/sujets-et-rapports-des-jurys-capes-2024-1359',
      epreuves: [["L’avenir est-il l’affaire de la pensée ?",3], ["Platon, La République, V, 453e-455b",5]]
    },
    {
      annee: 2023, source: 'https://www.devenirenseignant.gouv.fr/les-sujets--et-les-rapports-des-jurys-des-concours-du-capes-de-2023-1232',
      epreuves: [["« Être soi-même », cela a-t-il un sens ?",3], ["Friedrich Nietzsche, Fragments posthumes, automne 1887, 9 [97]",2]]
    },
    {
      annee: 2022, source: 'https://www.devenirenseignant.gouv.fr/les-sujets--et-les-rapports-des-jurys-des-concours-du-capes-de-2022-1175',
      epreuves: [["Les maîtres de vérité",3], ["Emmanuel Kant, Anthropologie d’un point de vue pragmatique, I, § 14",3]]
    }
  ],
  agregation: [
    {
      annee: 2025, source: 'https://www.devenirenseignant.gouv.fr/sujets-et-rapports-des-jurys-agregation-2025-1435',
      epreuves: [["Le savoir est-il désirable ?",3], ["Avoir de la chance.",3], ["Montesquieu, De l’esprit des lois, livre VI, chapitre IX",3]]
    },
    {
      annee: 2024, source: 'https://www.devenirenseignant.gouv.fr/sujets-et-rapports-des-jurys-agregation-2024-1356',
      epreuves: [["Agir",3], ["L’imagination nous instruit-elle ?",3], ["Montaigne, Les Essais, III, 13, « De l’expérience »",3]]
    },
    {
      annee: 2023, source: 'https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-d-admissibilite-et-les-rapports-des-jurys-des-concours-de-l-agregation-de-la-1226',
      epreuves: [["L’égalité",2], ["Le commerce des corps",2], ["Cicéron, Traité des devoirs, I, XLIII (152-155)",2]]
    },
    {
      annee: 2022, source: 'https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-d-admissibilite-et-les-rapports-des-jurys-des-concours-de-l-agregation-de-la-1169',
      epreuves: [["Être sensible",3], ["L’usage des principes",3], ["Thomas Hobbes, Léviathan, chapitre XXX",3]]
    }
  ]
};

// Propositions de correction externes, par voie, session et numéro d’épreuve.
const correctionsConcours = {
  '5/2025/1': [['Annales Concours', 'https://annales-concours.fr/corrige-capes-2025-philosophie-perfection/']],
  '5/2025/2': [['Annales Concours', 'https://annales-concours.fr/corrige-capes-externe-philosophie-2025-simondon/']],
  '5/2024/2': [['Annales Concours', 'https://annales-concours.fr/corrige-capes-externe-philosophie-2024-platon/']],
  '5/2023/1': [['Annales Concours', 'https://annales-concours.fr/corrige-capes-philosophie-2023-etre-soi-meme/']],
  '5/2023/2': [['Annales Concours', 'https://annales-concours.fr/corrige-capes-externe-philosophie-2023-nietzsche/']],
  '5/2022/1': [['Annales Concours', 'https://annales-concours.fr/corrige-capes-philosophie-2022-maitres-verite/']],
  '5/2022/2': [['Annales Concours', 'https://annales-concours.fr/corrige-capes-externe-philosophie-2022-kant-apparence/']],
  '5/2026/1': [
    ['Annales Concours', 'https://annales-concours.fr/corrige-capes-philosophie-2026-pour-contre/']
  ],
  '5/2026/2': [
    ['Sujets de concours', 'https://sujets-concours.fr/enseignement/capes-externe-bac-5/philosophie/2026-epreuve-2#proposition-correction'],
    ['Annales Concours', 'https://annales-concours.fr/corrige-capes-bac5-philosophie-2026-hegel-histoire/']
  ],
  '5/2024/1': [
    ['Annales Concours', 'https://annales-concours.fr/corrige-capes-philosophie-2024-avenir-pensee/']
  ],
  '3/2026/1': [
    ['Annales Concours', 'https://annales-concours.fr/corrige-capes-bac3-philosophie-2026-liberte-fin-soi/']
  ],
  '3/2026/2': [
    ['Annales Concours', 'https://annales-concours.fr/corrige-capes-bac3-philosophie-2026-bergson-intelligence/']
  ]
};

// Synthèses des rapports de jury des concours externes, sessions antérieures à 2026.
const rapportsArchives = {
  '5': {
    2022: {
      pages: 87, source: "https://www.devenirenseignant.gouv.fr/media/5081/download",
      bilan: "Première session du format entré en vigueur en 2022. Les quatre épreuves demandent une parole claire et construite. Le second écrit et la leçon font de la lecture précise d’un texte le point de départ d’un travail d’enseignement.",
      epreuves: [
        {"titre":"Composition","phase":"Écrit","format":"6 h","sujet":"Les maîtres de vérité","attendus":"Construire le problème à partir de la tension entre la vérité et l’autorité de ceux qui prétendent l’enseigner ou en fixer les critères. Rendre la progression lisible dès l’introduction.","erreurs":"Se réfugier dans le jargon ou traiter séparément les deux termes sans expliquer ce qui rend leur association problématique.","piste":"Compare l’autorité d’un enseignant, qui peut conduire à vérifier une preuve, à celle qui exige d’être crue sur parole. Demande alors à quelles conditions l’autorité du maître peut favoriser l’autonomie du jugement.","sources":[[6,"6-12 · Rapport d’épreuve"]]},
        {"titre":"Explication de texte appliquée","phase":"Écrit","format":"6 h","sujet":"Emmanuel Kant, Anthropologie d’un point de vue pragmatique, I, § 14","attendus":"Suivre la progression de Kant sur la politesse et l’apparence morale. Le rapport relève l’intérêt des copies qui demandent si l’habitude de gestes conformes au devoir prépare ou réalise déjà la moralité.","erreurs":"Présenter un schéma réputé pédagogique en abandonnant les articulations du texte et la différence entre conformité extérieure et disposition morale.","piste":"Distingue simulation trompeuse et apparence admise par tous. Explique comment des règles de civilité peuvent freiner certains penchants, puis pose la question du passage de l’habitude extérieure à l’action accomplie par devoir.","sources":[[14,"14-24 · Rapport d’épreuve"]]},
        {"titre":"Leçon","phase":"Oral","sujet":"Problème issu d’un texte philosophique","attendus":"Dégager une question réellement issue des arguments du texte et y répondre dans une leçon. Reconstituer les liens entre les moments du passage, plutôt que redire les phrases.","erreurs":"Chercher une question cachée supposément attendue par le jury, ou choisir une question éloignée du problème du texte.","sources":[[43,"43-69 · Rapport d’épreuve"]]},
        {"titre":"Entretien","phase":"Oral","sujet":"Parcours et mises en situation","attendus":"Parler simplement de son parcours, en dégager ce qui prépare à enseigner et discuter les mises en situation avec discernement. Le rapport invite à prendre au sérieux les notions invoquées, comme l’universalité ou la laïcité.","erreurs":"Réciter une présentation préparée mot pour mot ou employer ces notions sans en éclairer le sens ni l’application au cas.","sources":[[70,"70-84 · Rapport d’épreuve"]]}
      ]
    },
    2023: {
      pages: 104, source: "https://www.devenirenseignant.gouv.fr/media/11265/download",
      bilan: "Le rapport insiste sur la fonction argumentative des exemples et sur le lien entre explication et enseignement. À l’oral, la leçon issue d’un texte demande à la fois une question autonome et un moment d’explication justifié.",
      epreuves: [
        {"titre":"Composition","phase":"Écrit","format":"6 h","sujet":"« Être soi-même », cela a-t-il un sens ?","attendus":"Faire apparaître la difficulté de l’injonction à être soi-même alors que chacun paraît déjà identique à soi. Des exemples, comme la honte, peuvent préciser le problème si leur rôle est explicité.","erreurs":"Présenter des exemples impressionnants sans les relier à l’argument ou passer de l’identité à l’authenticité sans justifier le déplacement.","piste":"Pars de l’identité ordinaire, qui semble rendre l’injonction redondante. Interroge les cas où l’on paraît se trahir, puis demande comment juger ces cas sans supposer que chacun possède une identité fixée à l’avance.","sources":[[6,"6-18 · Rapport d’épreuve"]]},
        {"titre":"Explication de texte appliquée","phase":"Écrit","format":"6 h","sujet":"Friedrich Nietzsche, Fragments posthumes, automne 1887, 9 [97]","attendus":"Expliquer pourquoi Nietzsche rapproche la logique des conditions de notre pensée. Les meilleures introductions reconstruisent le problème de la force de nos schèmes et de leur projection sur le réel.","erreurs":"Transformer le passage en réfutation sommaire de la logique ou faire du lien au programme une rubrique plaquée.","piste":"Distingue l’impossibilité de penser une contradiction de l’impossibilité pour le réel de se contredire. Explique le passage de cette distinction à la fonction de simplification et de calcul des constructions logiques.","sources":[[21,"21-28 · Rapport d’épreuve"]]},
        {"titre":"Leçon","phase":"Oral","sujet":"Problème issu d’un texte philosophique","attendus":"Associer une leçon structurée à une explication effective. Le jury a apprécié des prestations dont le problème, dégagé du texte, ouvrait un moment d’analyse justifié dans la leçon.","erreurs":"Se limiter à annoncer une problématique ou juxtaposer un commentaire et des développements thématiques.","sources":[[53,"53-78 · Rapport d’épreuve"]]},
        {"titre":"Entretien","phase":"Oral","sujet":"Parcours et mises en situation","attendus":"Réfléchir à son parcours et montrer comment une expérience ou un savoir peut être transmis. Dans l’échange, employer une langue claire et prendre position sur les situations proposées.","erreurs":"Énumérer ses expériences sans dégager leur rapport avec l’enseignement ou proposer des réponses générales qui ignorent le cas.","sources":[[80,"80-102 · Rapport d’épreuve"]]}
      ]
    },
    2024: {
      pages: 95, source: "https://www.devenirenseignant.gouv.fr/media/14756/download",
      bilan: "Les meilleurs travaux gardent un lien précis avec leur objet. À l’écrit, cela passe par l’examen conjoint de l’avenir et de la pensée, ou par les étapes du dialogue de Platon. À l’oral, la leçon et la mise en situation demandent de partir des détails effectivement donnés.",
      epreuves: [
        {"titre":"Composition","phase":"Écrit","format":"6 h","sujet":"L’avenir est-il l’affaire de la pensée ?","attendus":"Problématiser ensemble l’avenir et la pensée. Examiner la portée de « l’affaire de » et ce que cette expression suppose au sujet de l’initiative ou de la responsabilité de la pensée.","erreurs":"Traiter isolément les termes ou substituer un exposé général sur le futur à l’examen de la question.","piste":"Distingue prévoir l’avenir, le préparer et le penser comme ouvert. Examine le rôle de la réflexion dans l’action collective, puis les limites que l’incertitude impose à cette responsabilité.","sources":[[7,"7-16 · Rapport d’épreuve"]]},
        {"titre":"Explication de texte appliquée","phase":"Écrit","format":"6 h","sujet":"Platon, La République, V, 453e-455b","attendus":"Suivre l’objection à propos des natures différentes et la réponse de Socrate. Le raisonnement distingue les différences en général de celles qui importent pour la fonction considérée.","erreurs":"Attribuer à Socrate deux thèses contradictoires ou perdre les étapes du dialogue. Le rapport demande une rédaction et une progression assez claires pour être suivies en classe.","piste":"Reconstitue d’abord l’objection à partir du principe de spécialisation. Utilise ensuite le contre-exemple introduit par Socrate pour montrer qu’une différence réelle peut être sans rapport avec l’aptitude étudiée.","sources":[[20,"20-31 · Rapport d’épreuve"]]},
        {"titre":"Leçon","phase":"Oral","sujet":"Problème issu d’un texte philosophique","attendus":"Tirer du texte un intitulé de leçon précis. L’explication doit nourrir une progression philosophique dont les étapes répondent à la question annoncée.","erreurs":"Choisir une question interchangeable avec le thème du passage ou séparer l’explication et la démonstration de la leçon.","sources":[[67,"67-76 · Rapport d’épreuve"]]},
        {"titre":"Entretien","phase":"Oral","sujet":"Parcours et mises en situation","attendus":"Analyser les détails donnés dans chaque mise en situation. Le rapport valorise les réponses qui comparent des hypothèses et savent reprendre avec les élèves la difficulté philosophique du cas.","erreurs":"Appliquer d’emblée une réponse type et omettre des détails essentiels de la situation proposée.","sources":[[78,"78-92 · Rapport d’épreuve"]]}
      ]
    },
    2025: {
      pages: 108, source: "https://www.devenirenseignant.gouv.fr/media/17908/download",
      bilan: "La session met l’accent sur la maîtrise des textes et la précision de la problématisation. Le second écrit demande de construire un horizon pédagogique depuis le texte, et l’entretien d’ajuster son jugement à des situations professionnelles concrètes.",
      epreuves: [
        {"titre":"Composition","phase":"Écrit","format":"6 h","sujet":"L’idée de perfection","attendus":"Distinguer l’idée de perfection d’un état parfait et demander comment un idéal peut orienter le jugement et l’action. Les copies solides faisaient travailler plusieurs sens de la perfection.","erreurs":"Limiter toute la question à la possibilité de connaître la perfection, ou accumuler des références sans maîtriser les textes.","piste":"Pars de l’écart entre une réalisation et son modèle. Demande ensuite si le modèle précède tout jugement ou se précise avec la pratique. Examine enfin quand cette idée aide à progresser et quand elle empêche de reconnaître une réussite.","sources":[[6,"6-16 · Rapport d’épreuve"]]},
        {"titre":"Explication de texte appliquée","phase":"Écrit","format":"6 h","sujet":"Gilbert Simondon, Du mode d’existence des objets techniques","attendus":"Expliquer la genèse du rapport esthétique au monde chez Simondon. Le rapport apprécie les lectures qui font travailler les exemples du jardin et du temple et s’appuient sur eux pour construire une question de cours.","erreurs":"Plaquer une notion du programme ou une théorie générale de l’art. Le cadre pédagogique doit découler de l’analyse du passage.","piste":"Distingue l’objet isolé de la relation esthétique qui le fait apparaître dans un milieu. Montre, à partir des exemples du texte, comment cette distinction permet de discuter l’idée que la beauté serait simplement une propriété de l’objet.","sources":[[19,"19-37 · Rapport d’épreuve"]]},
        {"titre":"Leçon","phase":"Oral","sujet":"Problème issu d’un texte philosophique","attendus":"Formuler un problème à partir du texte choisi, annoncer une progression démonstrative et éprouver ses distinctions dans des cas précis.","erreurs":"Employer des distinctions seulement nominales ou avancer un exemple dont les conséquences contredisent la thèse, comme dans certaines analyses de la liberté.","sources":[[70,"70-82 · Rapport d’épreuve"]]},
        {"titre":"Entretien","phase":"Oral","sujet":"Parcours et mises en situation","attendus":"Présenter son parcours de façon réfléchie et s’adresser clairement au jury. Dans les mises en situation, articuler jugement philosophique, intelligence pratique et manière de parler aux interlocuteurs.","erreurs":"Répondre par des principes abstraits sans analyser les personnes, les circonstances et les décisions à prendre.","sources":[[84,"84-105 · Rapport d’épreuve"]]}
      ]
    }
  },
  'agregation': {
    2022: {
      pages: 84, source: "https://www.devenirenseignant.gouv.fr/media/6605/download",
      bilan: "Le jury alerte sur les premières compositions sommaires et sur une préparation parfois trop tardive de la deuxième leçon. Les remarques sur les oraux valorisent l’analyse d’exemples situés et une pratique régulière des textes dans leur langue originale.",
      epreuves: [
        {"titre":"Composition sans programme","phase":"Écrit","format":"7 h","sujet":"Être sensible","attendus":"Prendre au sérieux l’infinitif et la pluralité des sens de sensible. Le jury apprécie les copies qui distinguent avoir de la sensibilité et une manière d’être exposé à ce qui affecte.","erreurs":"Restreindre dès le départ la question à la sensibilité humaine ou au sentiment moral.","piste":"Pars de la capacité à être affecté puis distingue sentir, être vulnérable et être perceptible pour un autre. Examine ce que cette réceptivité rend possible et pourquoi elle ne se réduit pas à une pure passivité.","sources":[[8,"8-14 · Rapport d’épreuve"]]},
        {"titre":"Composition sur programme","phase":"Écrit","format":"7 h","sujet":"L’usage des principes","attendus":"Interroger ce qu’un principe permet de faire dans un domaine donné et les décisions qu’implique son application. Les références sont libres et doivent servir ce raisonnement.","erreurs":"Transformer le sujet en dissertation sur la définition ou le fondement du principe, en effaçant l’idée d’usage.","piste":"Compare un principe qui sert de point de départ à une démonstration et un principe qui oriente une décision. Étudie un cas où plusieurs principes entrent en tension et précise ce que leur application exige du jugement.","sources":[[15,"15-21 · Rapport d’épreuve"]]},
        {"titre":"Histoire de la philosophie","phase":"Écrit","format":"6 h","sujet":"Thomas Hobbes, Léviathan, chapitre XXX","attendus":"Relier les devoirs du souverain à la sûreté du peuple et au maintien de la communauté politique. Le rapport souligne que ces devoirs éclairent la fonction des droits du souverain.","erreurs":"Lire ces devoirs comme une limitation juridique posée de l’extérieur ou remplacer l’analyse par un exposé général de la souveraineté.","piste":"Pars de la fin pour laquelle le pouvoir a été confié. Montre comment les charges du souverain, dont l’instruction du peuple, servent cette fin, puis distingue l’obligation de remplir cet office et la limitation juridique de son pouvoir.","sources":[[22,"22-27 · Rapport d’épreuve"]]},
        {"titre":"Leçon 1","phase":"Oral","sujet":"L’esthétique","attendus":"Construire un problème esthétique sans exclure les dimensions politiques ou épistémologiques qu’impose le sujet. Le rapport valorise l’analyse précise d’œuvres, notamment de la perspective en peinture.","erreurs":"Se contenter d’exemples généraux ou enfermer la question dans un domaine avant de l’avoir comprise.","sources":[[29,"29-36 · Rapport d’épreuve"]]},
        {"titre":"Leçon 2","phase":"Oral","sujet":"Domaines hors programme de la leçon 1","attendus":"Ancrer les distinctions dans des situations politiques, sociales ou interpersonnelles. Sur le consentement, un exemple précis permet de mettre à l’épreuve les critères proposés.","erreurs":"Maintenir la leçon à un niveau purement abstrait en faisant abstraction des conditions réelles des décisions.","sources":[[37,"37-46 · Rapport d’épreuve"]]},
        {"titre":"Explication de texte français","phase":"Oral","sujet":"Explication d’un extrait des œuvres au programme","attendus":"Suivre l’argument et éclairer précisément les opérations mobilisées, y compris lorsqu’elles demandent un repère scientifique ou mathématique. Discuter les hypothèses à l’entretien.","erreurs":"Survoler une difficulté technique ou supposer que le jury attend une formule à deviner.","sources":[[47,"47-58 · Rapport d’épreuve"]]},
        {"titre":"Traduction et explication de texte en langue étrangère","phase":"Oral","sujet":"Traduction et commentaire selon la langue choisie","attendus":"Lire le texte original avant l’admissibilité et relier les choix de traduction au commentaire. Le rapport examine aussi l’articulation des exemples dans le raisonnement.","erreurs":"Mémoriser une traduction française et un commentaire général sans pouvoir expliquer la construction du passage retenu.","sources":[[59,"59-83 · Rapport d’épreuve"]]}
      ]
    },
    2023: {
      pages: 86, source: "https://www.devenirenseignant.gouv.fr/media/11238/download",
      bilan: "Le jury relève une amélioration relative à l’écrit sans programme et des difficultés persistantes pour la deuxième leçon. Les rapports insistent sur la continuité de l’argument et la préparation effective des œuvres au programme de l’oral.",
      epreuves: [
        {"titre":"Composition sans programme","phase":"Écrit","format":"7 h","sujet":"L’égalité","attendus":"Articuler les difficultés de la notion dans un raisonnement continu. Les distinctions entre critères et domaines de l’égalité prennent leur sens quand elles modifient la réponse au même problème.","erreurs":"Présenter un catalogue de types d’égalité ou enchaîner des positions sans transition argumentative.","piste":"Demande d’abord sous quel rapport des personnes sont dites égales. Étudie ensuite un cas où une règle identique produit des écarts. Explique à quelles conditions une différence de traitement peut servir une exigence d’égalité.","sources":[[8,"8-13 · Rapport d’épreuve"]]},
        {"titre":"Composition sur programme","phase":"Écrit","format":"7 h","sujet":"Le commerce des corps","attendus":"Prendre au sérieux la singularité de « commerce » et la pluralité des corps. Les exemples sont pertinents lorsqu’ils font travailler le rapport entre échanges, relations et corporalité.","erreurs":"Ramener l’épreuve à une dissertation préparée sur le corps ou réduire trop vite le commerce à une transaction financière.","piste":"Compare une interaction corporelle sans prix et un échange marchand qui engage le corps. Distingue ce qui circule, ce qui est mis à disposition et ce qui change dans la relation aux personnes.","sources":[[14,"14-19 · Rapport d’épreuve"]]},
        {"titre":"Histoire de la philosophie","phase":"Écrit","format":"6 h","sujet":"Cicéron, Traité des devoirs, I, XLIII (152-155)","attendus":"Reconstituer la comparaison entre devoirs issus de différents domaines de l’honnête. Préciser les notions d’honnêteté, de prudence et de vie commune lorsqu’elles éclairent un moment du texte.","erreurs":"Réduire le passage à une opposition entre vertu et intérêt personnel ou réciter des éléments de doctrine sans expliquer l’ordre des comparaisons.","piste":"Repère d’abord pourquoi deux actes honnêtes peuvent entrer en concurrence. Examine ensuite ce qui permet de les hiérarchiser et quel rôle la communauté humaine joue dans cette comparaison.","sources":[[20,"20-25 · Rapport d’épreuve"]]},
        {"titre":"Leçon 1","phase":"Oral","sujet":"Les sciences humaines","attendus":"Interroger les concepts et les méthodes des sciences humaines avec un problème philosophique précis. Développer les références retenues et justifier l’usage des exemples.","erreurs":"Faire un catalogue de disciplines ou reprendre leurs résultats comme de simples descriptions sans examen de leurs présupposés.","sources":[[27,"27-39 · Rapport d’épreuve"]]},
        {"titre":"Leçon 2","phase":"Oral","sujet":"Domaines hors programme de la leçon 1","attendus":"Concentrer l’introduction sur un problème qui justifie le sujet. Faire apparaître comment les étapes de la leçon répondent au problème et le transforment.","erreurs":"Confondre problématisation avec une succession de questions, une analyse grammaticale ou une liste d’enjeux.","sources":[[40,"40-51 · Rapport d’épreuve"]]},
        {"titre":"Explication de texte français","phase":"Oral","sujet":"Bayle et Hegel","attendus":"Suivre le mouvement du passage et préciser ses concepts avec des cas ajustés, comme ceux de la promesse, du troc et du contrat chez Hegel.","erreurs":"Prendre les questions de l’entretien pour des devinettes au lieu de proposer des hypothèses argumentées.","sources":[[52,"52-65 · Rapport d’épreuve"]]},
        {"titre":"Traduction et explication de texte en langue étrangère","phase":"Oral","sujet":"Traduction et commentaire selon la langue choisie","attendus":"Préparer régulièrement le texte dans la langue originale. Traduire aussi les particules et les termes qui commandent les nuances du raisonnement, comme l’Un dans le texte grec.","erreurs":"Omettre des mots ou les dernières lignes, ou négliger les confusions lexicales évitables par une lecture suivie.","sources":[[66,"66-85 · Rapport d’épreuve"]]}
      ]
    },
    2024: {
      pages: 93, source: "https://www.devenirenseignant.gouv.fr/media/14748/download",
      bilan: "Le jury relève une amélioration relative des deux leçons et rappelle l’exigence de préparer toutes les épreuves. Pour les écrits, il insiste sur la singularité grammaticale ou conceptuelle de l’intitulé et sur l’analyse du détail dans le commentaire.",
      epreuves: [
        {"titre":"Composition sans programme","phase":"Écrit","format":"7 h","sujet":"Agir","attendus":"Interroger le verbe, son rapport au temps et la différence entre le processus d’agir et son résultat. Le jury apprécie les copies qui construisent une difficulté à partir de ce que l’infinitif laisse ouvert.","erreurs":"Substantiver aussitôt le verbe pour réciter un développement sur l’action ou s’en tenir au rapport général entre théorie et pratique.","piste":"Compare une conduite voulue, une réaction et une omission. Demande ce qui permet d’y reconnaître une action et si cette attribution dépend du résultat. Éprouve la distinction sur un échec dont l’agent reste pourtant l’auteur.","sources":[[9,"9-14 · Rapport d’épreuve"]]},
        {"titre":"Composition sur programme","phase":"Écrit","format":"7 h","sujet":"L’imagination nous instruit-elle ?","attendus":"Analyser ce que veut dire instruire, sur quoi et à quelles conditions. Examiner les opérations par lesquelles une image, une fiction ou une expérience de pensée peut modifier un jugement.","erreurs":"Réduire l’imagination à une copie dégradée de la perception ou traiter seulement la question de savoir si elle produit des connaissances.","piste":"Oppose d’abord l’image trompeuse à l’instruction qui exige des raisons. Examine ce qu’une variation imaginée permet de comparer. Demande enfin par quelles vérifications le gain ainsi obtenu peut instruire.","sources":[[15,"15-20 · Rapport d’épreuve"]]},
        {"titre":"Histoire de la philosophie","phase":"Écrit","format":"6 h","sujet":"Montaigne, Les Essais, III, 13, « De l’expérience »","attendus":"Replacer l’extrait dans le chapitre et éclairer le rôle de l’attention à soi, des exemples et des comparaisons dans l’expérience. Suivre la réflexion sur l’usage du jugement.","erreurs":"Traiter les exemples comme des ornements ou remplacer leur examen par une étiquette générale sur le scepticisme.","piste":"Suis le passage de l’observation de soi à l’examen des conduites et des différences. Demande ce qu’un exemple instruit quand ses particularités interdisent de le transformer en règle universelle.","sources":[[21,"21-31 · Rapport d’épreuve"]]},
        {"titre":"Leçon 1","phase":"Oral","sujet":"La politique","attendus":"Construire le problème politique à partir du sujet et éprouver les distinctions sur quelques situations concrètes. Le jury a valorisé les exemples peu nombreux mais analysés.","erreurs":"Laisser l’exposé dans l’abstraction ou citer plusieurs auteurs sans établir ce que leurs thèses permettent de distinguer.","sources":[[33,"33-45 · Rapport d’épreuve"]]},
        {"titre":"Leçon 2","phase":"Oral","sujet":"Domaines hors programme de la leçon 1","attendus":"Assumer l’effort de définition, en particulier lorsqu’un seul terme est proposé. Formuler un problème qui rende nécessaire la progression de la leçon.","erreurs":"Substituer une question arbitraire à l’examen du terme ou empiler des réponses qui ne se discutent pas.","sources":[[46,"46-57 · Rapport d’épreuve"]]},
        {"titre":"Explication de texte français","phase":"Oral","sujet":"Explication d’un extrait des œuvres au programme","attendus":"Analyser des liens précis, par exemple entre beau, bien et éducation chez Platon. Préparer aussi l’entretien, où l’on peut reprendre un point de détail et proposer une interprétation.","erreurs":"Tenir les notions classiques pour acquises et esquiver les difficultés qu’une question du jury révèle.","sources":[[58,"58-71 · Rapport d’épreuve"]]},
        {"titre":"Traduction et explication de texte en langue étrangère","phase":"Oral","sujet":"Traduction et commentaire selon la langue choisie","attendus":"Donner une traduction lisible avant de commenter le raisonnement. Un commentaire secondaire peut aider si ses hypothèses sont confrontées à la lettre du passage.","erreurs":"Plaquer la même clé de lecture sur plusieurs textes, comme le rapport l’observe dans certaines explications de Nietzsche.","sources":[[72,"72-92 · Rapport d’épreuve"]]}
      ]
    },
    2025: {
      pages: 95, source: "https://www.devenirenseignant.gouv.fr/media/17979/download",
      bilan: "Le jury salue la solidité de la composition sans programme et invite à mieux gérer le temps de la composition sur programme. Les oraux insistent sur la précision conceptuelle, l’étude suivie des œuvres et le lien entre traduction et interprétation.",
      epreuves: [
        {"titre":"Composition sans programme","phase":"Écrit","format":"7 h","sujet":"Le savoir est-il désirable ?","attendus":"Donner un sens précis au savoir et au désir. Construire un problème où la désirabilité du savoir est mise à l’épreuve, avec des exemples et des textes analysés dans leur détail.","erreurs":"Traiter comme une évidence que tout savoir est désirable ou multiplier des références seulement nommées.","piste":"Demande d’abord pourquoi comprendre peut être désiré pour soi. Examine les cas où l’ignorance rassure ou où un savoir a des effets indésirables. Distingue enfin la valeur d’une connaissance des raisons qui font désirer tel savoir dans telle situation.","sources":[[8,"8-13 · Rapport d’épreuve"]]},
        {"titre":"Composition sur programme","phase":"Écrit","format":"7 h","sujet":"Avoir de la chance.","attendus":"Interroger l’expression entière et la part de l’évaluation portée par le verbe « avoir ». Le jury relève des usages d’exemples qui distinguent la chance d’une vie réussie.","erreurs":"Réciter le cours sur hasard et nécessité ou assimiler la chance à toute contingence, indépendamment de ce qui arrive à quelqu’un.","piste":"Compare deux effets d’un même hasard dont l’un favorise un projet et l’autre l’entrave. Demande si avoir de la chance désigne une propriété de l’événement, une perspective sur son résultat ou une disposition à saisir des occasions.","sources":[[14,"14-23 · Rapport d’épreuve"]]},
        {"titre":"Histoire de la philosophie","phase":"Écrit","format":"6 h","sujet":"Montesquieu, De l’esprit des lois, VI, 9","attendus":"Lire les affirmations sur la sévérité des peines à partir des principes qui font fonctionner les régimes. Le jury conseille de relier les motifs de retenue à la formation des mœurs.","erreurs":"Substituer un exposé sur la séparation des pouvoirs à la lecture précise ou identifier la sévérité à l’efficacité de la peine.","piste":"Pars du contraste entre la terreur et les principes de l’honneur et de la vertu. Explique ensuite comment les mœurs peuvent assurer une partie du travail que le despotisme fait porter aux peines, puis situe la modération dans cet argument.","sources":[[24,"24-31 · Rapport d’épreuve"]]},
        {"titre":"Leçon 1","phase":"Oral","sujet":"Logique et épistémologie","attendus":"Distinguer les usages d’une notion selon ce qu’elle qualifie, par exemple un discours ou une conduite dans une leçon sur l’esprit illogique. Construire un problème philosophique à partir de cette distinction.","erreurs":"Transformer la leçon en exposé technique ou attribuer à tous les usages d’un terme le même sens.","sources":[[33,"33-43 · Rapport d’épreuve"]]},
        {"titre":"Leçon 2","phase":"Oral","sujet":"Domaines hors programme de la leçon 1","attendus":"Dans un sujet-notion, dégager la difficulté interne de la notion. Préparer un exposé assez construit pour garder une parole adressée au jury.","erreurs":"Remplacer le droit naturel par la seule question de son utilité et osciller entre lecture intégrale et improvisation imprécise.","sources":[[44,"44-54 · Rapport d’épreuve"]]},
        {"titre":"Explication de texte français","phase":"Oral","sujet":"Descartes et Deleuze","attendus":"Connaître les œuvres, situer le passage dans un argument précis et expliquer son vocabulaire dans le contexte. Utiliser l’entretien pour examiner un point d’interprétation.","erreurs":"Situer seulement l’extrait au début ou à la fin d’une œuvre, ou mobiliser un concept comme le transcendantal sans montrer ce qu’il éclaire.","sources":[[55,"55-67 · Rapport d’épreuve"]]},
        {"titre":"Traduction et explication de texte en langue étrangère","phase":"Oral","sujet":"Traduction et commentaire selon la langue choisie","attendus":"Préparer la traduction intégrale, choisir une formulation stable et rendre perceptibles les unités syntaxiques. Le commentaire doit relier le détail traduit à l’argument de l’ouvrage.","erreurs":"Traduire mot à mot sans faire entendre la construction ou hésiter entre plusieurs équivalents sans pouvoir expliquer le choix à l’entretien.","sources":[[68,"68-94 · Rapport d’épreuve"]]}
      ]
    }
  }
};

// Documents d’entraînement fournis par l’utilisateur, distincts des annales officielles.
const ressourcesMarx = {
  "sujet": "ressources/documents/Marx/Sujet agrégation 05.10.26 + remarques + corrigé rédigé.pdf",
  "textes": "ressources/documents/Marx/Sujets entraînement sur Marx.pdf",
  "extraits": [
    {
      "titre": "Sur la question juive · Droits de l’homme et du citoyen",
      "reference": "p. 98-99",
      "page": 1
    },
    {
      "titre": "Sur la question juive · Émancipation politique",
      "reference": "p. 100",
      "page": 2
    },
    {
      "titre": "Manuscrits de 1844 · Le produit du travail",
      "reference": "Cahier I, p. 118",
      "page": 3
    },
    {
      "titre": "Manuscrits de 1844 · L’activité de travail",
      "reference": "Cahier I, p. 120-121",
      "page": 4
    }
  ]
};
