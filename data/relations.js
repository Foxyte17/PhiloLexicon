// Renvois entre fiches : transmission, réception, débat ou témoignage documenté.
const relations = {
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
  "augustin": ["platon", "anselme"],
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
  "montaigne": ["sextus-empiricus", "la-boetie"],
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
    "marc-aurele"
  ],
  "marc-aurele": [
    "epictete"
  ]
};

// Chaque note qualifie le lien dans les deux sens.
const precisionsRelations = [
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
  [["democrite","epicure"],"Héritage atomiste. Dans la succession rapportée par Diogène Laërce, Nausiphane relie Démocrite à Épicure.","Diogène Laërce, <em>Vies</em>, I, 15","https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0004.tlg001.perseus-eng2:1.prol/"],
  [["socrate","protagoras"],"Dialogue mis en scène par Platon.","Platon, <em>Protagoras</em>","https://classics.mit.edu/Plato/protagoras.html"],
  [["socrate","hippias"],"Dialogue mis en scène par Platon.","Platon, <em>Protagoras</em>","https://classics.mit.edu/Plato/protagoras.html"],
  [["socrate","gorgias"],"Dialogue mis en scène par Platon.","Platon, <em>Gorgias</em>","https://classics.mit.edu/Plato/gorgias.html"]
];
