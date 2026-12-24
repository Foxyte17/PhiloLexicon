// Renvois entre fiches : transmission, réception, débat ou témoignage documenté.
const relations = {
  "pascal": ["augustin","epictete","montaigne","descartes","nietzsche"],
  "descartes": ["pascal"],
  "nietzsche": ["pascal"],
  "rousseau": ["hobbes", "locke"],
  "hobbes": ["rousseau"],
  "locke": ["rousseau"],
  "lu-jiuyuan": ["zhu-xi"],
  "zhu-xi": ["lu-jiuyuan"],
  "kapila": ["ishvarakrishna"],
  "ishvarakrishna": ["kapila"],
  "badarayana": ["shankara", "ramanuja"],
  "shankara": ["badarayana"],
  "ramanuja": ["badarayana"],
  "albert-le-grand": ["thomas"],
  "thomas": ["aristote", "averroes", "avicenne", "albert-le-grand"],
  "averroes": ["thomas", "aristote", "avicenne"],
  "avicenne": ["aristote", "thomas", "averroes", "al-ghazali"],
  "al-ghazali": ["avicenne"],
  "anselme": ["augustin"],
  "augustin": ["platon", "anselme", "pascal"],
  "kant": [
    "hume",
    "hegel"
  ],
  "hegel": [
    "kant"
  ],
  "hume": [
    "sextus-empiricus",
    "kant"
  ],
  "platon": [
    "socrate",
    "aristote",
    "plotin",
    "augustin",
    "protagoras",
    "gorgias",
    "hippias"
  ],
  "anaximandre": [
    "anaximene"
  ],
  "anaximene": [
    "anaximandre"
  ],
  "leucippe": [
    "democrite",
    "aristote"
  ],
  "democrite": [
    "leucippe",
    "epicure",
    "aristote"
  ],
  "epicure": [
    "democrite",
    "lucrece"
  ],
  "lucrece": [
    "epicure"
  ],
  "aristote": [
    "thomas",
    "avicenne",
    "averroes",
    "leucippe",
    "democrite",
    "platon"
  ],
  "socrate": [
    "platon",
    "protagoras",
    "gorgias",
    "hippias"
  ],
  "protagoras": [
    "platon",
    "socrate"
  ],
  "gorgias": [
    "platon",
    "socrate"
  ],
  "hippias": [
    "platon",
    "socrate"
  ],
  "jamblique": ["plotin", "pythagore"],
  "pythagore": ["jamblique"],
  "plotin": [
    "jamblique",
    "platon",
    "hypatie"
  ],
  "hypatie": [
    "plotin"
  ],
  "bouddha": [
    "nagarjuna"
  ],
  "nagarjuna": [
    "bouddha"
  ],
  "pyrrhon": [
    "sextus-empiricus"
  ],
  "sextus-empiricus": [
    "pyrrhon",
    "montaigne",
    "hume"
  ],
  "montaigne": ["sextus-empiricus", "la-boetie", "pascal"],
  "la-boetie": ["montaigne"],
  "zenon-kition": [
    "cleanthe"
  ],
  "cleanthe": [
    "zenon-kition",
    "chrysippe"
  ],
  "chrysippe": [
    "cleanthe",
    "ciceron"
  ],
  "ciceron": [
    "chrysippe"
  ],
  "epictete": [
    "marc-aurele",
    "pascal"
  ],
  "marc-aurele": [
    "epictete"
  ]
};

// Chaque note qualifie le lien dans les deux sens.
const precisionsRelations = [
  [["anaximandre","anaximene"],"Proximité des doctrines milésiennes et comparaison des principes de leurs cosmologies. Diogène Laërce rapporte la tradition d’un lien de maître à disciple.","Patricia Curd, <em>Presocratic Philosophy</em>, § 2","https://plato.stanford.edu/entries/presocratics/"],
  [["pythagore","jamblique"],"Réception tardive dans la <em>Vie de Pythagore</em>, notamment §§ 167–168.","Jamblique, <em>Vie de Pythagore</em>, §§ 167–168, exemplier de Luc Brisson","https://www.canal-u.tv/sites/default/files/medias/fichiers/2023/02/Exemplier%20-%20Luc%20Brisson%20-%20Pythagore%20selon%20Jamblique%2013.02.23.pdf"],
  [["leucippe","democrite"],"Exposé commun de la physique atomiste chez Aristote.","Aristote, <em>Métaphysique</em>, I, 4, 985b4–20","https://fr.wikisource.org/wiki/La_M%C3%A9taphysique_d%E2%80%99Aristote/Livre_I_Chapitre_IV"],
  [["leucippe","aristote"],"Témoignage et discussion du mouvement et du vide chez Leucippe.","Aristote, <em>De la génération et de la corruption</em>, I, 8, 325a23–b10","https://fr.wikisource.org/wiki/De_la_G%C3%A9n%C3%A9ration_et_de_la_Corruption/Livre_I/Chapitre_VIII"],
  [["democrite","aristote"],"Témoignage critique sur les atomistes dans la <em>Métaphysique</em>.","Aristote, <em>Métaphysique</em>, I, 4, 985b4–20","https://fr.wikisource.org/wiki/La_M%C3%A9taphysique_d%E2%80%99Aristote/Livre_I_Chapitre_IV"],
  [["pascal","augustin"],"Pascal invoque Augustin dans la controverse sur la grâce. Dans la dix-huitième <em>Provinciale</em>, il explique que, sous l’action de la grâce efficace, la volonté se porte librement et infailliblement vers Dieu.","Pascal, <em>Les Provinciales</em>, XVIII","https://fr.wikisource.org/wiki/Les_Provinciales_%28Vall%C3%A9e%29/18"],
  [["pascal","epictete"],"Selon le récit de Nicolas Fontaine dans l’<em>Entretien avec M. de Sacy</em>, Pascal reconnaît à Épictète d’avoir compris les devoirs de l’être humain. Il conteste l’idée que l’être humain puisse les accomplir par ses seules forces. <a href=\"https://www.bnf.fr/sites/default/files/2019-02/dp_pascal.pdf#page=13\" target=\"_blank\" rel=\"noopener\">BnF, dossier Pascal, p. 13</a>.","Nicolas Fontaine, <em>Entretien de Pascal avec M. de Sacy</em>, éd. Hachette, t. II","https://fr.wikisource.org/wiki/Entretien_de_M._Pascal_et_de_M._de_Sacy%2C_sur_la_lecture_d%E2%80%99%C3%89pict%C3%A8te_et_de_Montaigne"],
  [["pascal","montaigne"],"Dans le même <em>Entretien avec M. de Sacy</em>, rapporté par Nicolas Fontaine, Pascal se sert du doute de Montaigne pour examiner les prétentions de la raison. Il lui oppose la confiance d’Épictète dans nos forces, puis rapporte cette opposition à sa lecture chrétienne de la condition humaine. <a href=\"https://www.bnf.fr/sites/default/files/2019-02/dp_pascal.pdf#page=13\" target=\"_blank\" rel=\"noopener\">BnF, dossier Pascal, p. 13</a>.","Nicolas Fontaine, <em>Entretien de Pascal avec M. de Sacy</em>, éd. Hachette, t. II","https://fr.wikisource.org/wiki/Entretien_de_M._Pascal_et_de_M._de_Sacy%2C_sur_la_lecture_d%E2%80%99%C3%89pict%C3%A8te_et_de_Montaigne"],
  [["pascal","descartes"],"Dans ce fragment barré, Pascal admet le principe d’une explication par la figure et le mouvement. Il met en doute la possibilité et l’intérêt de reconstruire dans le détail la mécanique du monde. Les copies manuscrites conservent le nom de Descartes.","Pascal, <em>Pensées</em>, Lafuma 84","https://www.penseesdepascal.fr/Raisons/Raisons3v-moderne.php"],
  [["pascal","nietzsche"],"Nietzsche mesure la profondeur de l’intelligence de Pascal et critique sa foi chrétienne, dans laquelle il voit un sacrifice continuellement renouvelé de la raison.","Nietzsche, <em>Par-delà bien et mal</em>, chapitre III, §§ 45–46, trad. Henri Albert","https://fr.wikisource.org/wiki/Par_del%C3%A0_le_bien_et_le_mal/Chapitre_III._L%E2%80%99esprit_religieux"],
  [["rousseau","hobbes"],"Rousseau reproche à Hobbes de prêter à l’homme naturel des passions formées en société. Il oppose à cette description le rôle modérateur de la pitié naturelle.","Rousseau, <em>Discours</em>, première partie, p. 73–77","https://www.rousseauonline.ch/pdf/rousseauonline-0002.pdf#page=28"],
  [["rousseau","locke"],"Rousseau discute l’origine de la société conjugale proposée par Locke. Le besoin de secourir l’enfant après sa naissance reste, selon Rousseau, insuffisant pour expliquer pourquoi les parents demeureraient unis dès la conception.","Rousseau, <em>Discours</em>, note 12","https://www.rousseauonline.ch/pdf/rousseauonline-0002.pdf#page=74"],
  [["la-boetie","montaigne"],"Le <em>Discours</em> fait connaître à Montaigne le nom de son futur ami. Dans les <em>Essais</em>, il publie les sonnets à la place qu’il lui avait réservée.","Montaigne, <em>Essais</em>, I, 28, « De l’amitié »","https://fr.wikisource.org/wiki/Essais/Livre_I/Chapitre_28"],
  [["avicenne","al-ghazali"],"Avicenne meurt en 1037. Né vers 1058, Al-Ghazālī étudie ses écrits. Dans le <em>Miʿyār al-ʿilm</em>, il puise notamment dans le traité des définitions d’Avicenne pour exposer la logique à des lecteurs formés au droit et à la théologie.","Jules Janssens, étude des sources du Miʿyār al-ʿilm, p. 39-66 (Cairn)","https://www.cairn.info/load_pdf.php?ID_ARTICLE=AHDLM_069_0039&download=1#page=2"],
  [["lu-jiuyuan","zhu-xi"],"Débat sur la conduite de l’étude au lac des Oies en 1175. Leur controverse sur le <em>taiji</em> se développe plus tard par lettres.","Guillaume Dutournier, « Controverse et identité lettrée », p. LXX-LXXI et CVII-CX","https://www.academia.edu/35363728/Dutournier2012_Controverse_et_identite_lettre_e_Zhu_Xi_et_Lu_Jiuyuan_pdf"],
  [["albert-le-grand","thomas"],"Thomas suit Albert de Paris à Cologne en 1248 et y reçoit son enseignement au sein du centre d’études dominicain.","Fernand Van Steenberghen, p. 15 (Persée)","https://www.persee.fr/doc/barb_0001-4133_1966_num_52_1_54703"],
  [["kapila","ishvarakrishna"],"La tradition du Sāṃkhya fait remonter à Kapila l’enseignement que synthétise Īśvarakṛṣṇa, après plusieurs générations de transmission.","Internet Encyclopedia of Philosophy, Sāṅkhya","https://iep.utm.edu/sankhya/"],
  [["badarayana","shankara"],"Shankara expose sa lecture non dualiste des Upaniṣad en commentant les <em>Brahmasūtra</em> attribués à Bādarāyaṇa.","Stanford Encyclopedia of Philosophy, Śaṅkara","https://plato.stanford.edu/entries/shankara/"],
  [["badarayana","ramanuja"],"Dans le <em>Śrībhāṣya</em>, Rāmānuja propose un commentaire des <em>Brahmasūtra</em> attribués à Bādarāyaṇa.","Internet Encyclopedia of Philosophy, Rāmānuja","https://iep.utm.edu/ramanuja/"],
  [["avicenne","thomas"],"Thomas s’appuie sur la <em>Métaphysique</em> d’Avicenne pour présenter l’étant et l’essence comme des notions premières de l’intellect.","Thomas d’Aquin, <em>L’Être et l’Essence</em>, prologue","https://www.corpusthomisticum.org/oee.html"],
  [["avicenne","averroes"],"Dans son commentaire de la <em>Métaphysique</em>, Averroès critique la manière dont Avicenne distingue l’essence et l’existence.","Amos Bertolacci, étude sur la critique d’Averroès","https://iris.imtlucca.it/handle/20.500.11771/29818"],
  [["aristote","avicenne"],"Avicenne reprend les questions d’Aristote sur l’être et les réorganise dans la <em>Métaphysique de la Guérison</em>.","Dimitri Gutas, notice sur Avicenne","https://plato.stanford.edu/entries/ibn-sina/"],
  [["aristote","averroes"],"Averroès commente les œuvres d’Aristote sous plusieurs formes. Dans le <em>Grand Commentaire du De anima</em>, il examine notamment le rôle de l’intellect.","Peter Adamson et Matteo Di Giovanni, notice sur Averroès","https://plato.stanford.edu/entries/ibn-rushd/"],
  [["aristote","thomas"],"Réception par le commentaire. Thomas commente notamment le <em>De l’âme</em>, la <em>Métaphysique</em> et l’<em>Éthique à Nicomaque</em>.","Notice sur Thomas d’Aquin, § 1.2","https://plato.stanford.edu/entries/aquinas/"],
  [["thomas","averroes"],"Controverse sur l’intellect. Thomas conteste la thèse d’un intellect possible unique et commun à tous les êtres humains.","Thomas d’Aquin, <em>De unitate intellectus</em>, prologue et ch. 3 - 4","https://www.corpusthomisticum.org/oca.html"],
  [["anselme","augustin"],"Réception textuelle. Dans le prologue du <em>Monologion</em>, Anselme recommande de lire le <em>De Trinitate</em> de Saint Augustin pour juger son propos.","Anselme, <em>Monologion</em>, prologue","https://ccel.org/ccel/anselm/basic_works.all.html"],
  [["sextus-empiricus","montaigne"],"Réception du pyrrhonisme par les textes. Dans l’<em>Apologie de Raimond Sebond</em>, Montaigne reprend l’examen pyrrhonien des raisons opposées et la suspension du jugement.","Montaigne, <em>Essais</em>, II, 12","https://bribes.org/trismegiste/es2ch12b.htm"],
  [["sextus-empiricus","hume"],"Reprise critique du pyrrhonisme. Hume fait du doute pyrrhonien un point de départ possible pour un scepticisme mitigé, corrigé par le bon sens et la réflexion.","Hume, <em>Enquête sur l’entendement humain</em>, XII, § 24–25","https://davidhume.org/texts/e/12"],
  [["pyrrhon","sextus-empiricus"],"Reprise tardive dans la tradition pyrrhonienne. Sextus rattache le nom du courant à Pyrrhon.","Sextus, <em>Esquisses pyrrhoniennes</em>, I, § 7","https://fr.wikisource.org/wiki/Les_Hipotiposes_pirroniennes/Livre_premier"],
  [["epictete","marc-aurele"],"Transmission par les textes. Marc Aurèle dit avoir découvert les propos d’Épictète grâce à Rusticus.","Marc Aurèle, <em>Pensées</em>, I, 7","https://classics.mit.edu/Antoninus/meditations.1.one.html"],
  [["democrite","epicure"],"Cicéron reproche à Épicure de reprendre la physique de Démocrite tout en la modifiant, notamment par l’introduction d’une déviation des atomes. <a href=\"https://plato.stanford.edu/entries/atomism-ancient/\" target=\"_blank\" rel=\"noopener\">Sylvia Berryman, <em>Ancient Atomism</em>, sur Épicure</a>.","Cicéron, <em>De finibus</em>, I, 17–21","https://la.wikisource.org/wiki/De_finibus_bonorum_et_malorum/Liber_I"],
  [["socrate","protagoras"],"Dialogue mis en scène par Platon.","Platon, <em>Protagoras</em>","https://classics.mit.edu/Plato/protagoras.html"],
  [["socrate","hippias"],"Dialogue mis en scène par Platon.","Platon, <em>Protagoras</em>","https://classics.mit.edu/Plato/protagoras.html"],
  [["socrate","gorgias"],"Dialogue mis en scène par Platon.","Platon, <em>Gorgias</em>","https://classics.mit.edu/Plato/gorgias.html"]
];
