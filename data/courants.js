// Titres affichés dans le répertoire des courants.
const courants = {
  "presocratiques": "Les présocratiques",
  "pythagoriciens": "Les pythagoriciens",
  "atomistes": "Les atomistes"
};

// Noms affichés pour les écoles de la frise et des fiches.
const ecoles = {
  milesiens: 'Milésiens',
  pythagoriciens: 'Pythagoriciens',
  eleates: 'Éléates',
  atomistes: 'Atomistes',
  sophistes: 'Sophistes',
  idealisme: 'Idéalisme',
  empirisme: 'Empirisme',
  rationalisme: 'Rationalisme',
  positivisme: 'Positivisme',
  stoicisme: 'Stoïcisme',
  epicurisme: 'Épicurisme',
  structuralisme: 'Structuralisme',
  phenomenologie: 'Phénoménologie',
  materialisme: 'Matérialisme',
  existentialisme: 'Existentialisme',
  scepticisme: 'Scepticisme',
  'academie-sceptique': 'Académie sceptique',
  cynisme: 'Cynisme',
  romantisme: 'Romantisme',
  communisme: 'Communisme',
  maoisme: 'Maoïsme',
  socialisme: 'Socialisme',
  liberalisme: 'Libéralisme',
  libertarianisme: 'Libertarianisme',
  contractualisme: 'Contractualisme',
  anarchisme: 'Anarchisme',
  humanisme: 'Humanisme',
  feminisme: 'Féminisme',
  utilitarisme: 'Utilitarisme',
  platonisme: 'Platonisme',
  aristotelisme: 'Aristotélisme',
  neoplatonisme: 'Néoplatonisme',
  neoaristotelisme: 'Néoaristotélisme',
  cartesianisme: 'Cartésianisme',
  bouddhisme: 'Bouddhisme',
  advaita: 'Advaita Vedānta',
  visistadvaita: 'Viśiṣṭādvaita',
  vedanta: 'Vedānta',
  samkhya: 'Sāṃkhya',
  yoga: 'Yoga classique',
  nyaya: 'Nyāya',
  vaisheshika: 'Vaiśeṣika',
  mimamsa: 'Mīmāṃsā',
  jainisme: 'Jaïnisme',
  'materialisme-indien': 'Matérialisme ancien',
  artha: 'Pensée politique (artha)',
  confucianisme: 'Confucianisme',
  taoisme: 'Taoïsme',
  naturalistes: 'École des naturalistes (yin-yang)',
  legisme: 'Légisme',
  neoconfucianisme: 'Néoconfucianisme',
  mohisme: 'Mohisme',
  'ecole-des-noms': 'École des noms',
  thomisme: 'Thomisme',
  'theologie-rationnelle': 'Théologie rationnelle',
  'philosophie-analytique': 'Philosophie analytique',
  vitalisme: 'Vitalisme',
  pragmatisme: 'Pragmatisme',
  lumieres: 'Lumières',
  sensualisme: 'Sensualisme',
  'post-modernisme': 'Postmodernisme',
  pessimisme: 'Pessimisme',
  hermeneutique: 'Herméneutique',
  'idealisme-allemand': 'Idéalisme allemand',
  "port-royal": "Port-Royal",
  "premieres-pensees-feministes": "Premières pensées féministes",
  "debats-cartesiens": "Débats cartésiens",
  "idealisme-transcendantal": "Idéalisme transcendantal",
  "sources-existentialisme": "Sources de l’existentialisme",
  "sociologie": "Sociologie"
};

// Notices des courants renseignés. Le champ ecoles rassemble les groupes de la frise.
const noticesCourants = {
  pythagoriciens: {
    ecoles: ['pythagoriciens'],
    reperes: '<p>La tradition pythagoricienne se développe en Italie du Sud autour de Pythagore. Les témoignages anciens lui associent une manière de vivre et des croyances sur le devenir de l’âme. Il est difficile de distinguer ce qui remonte à Pythagore lui-même de ce que ses successeurs ont élaboré.</p><p>Aristote rapporte que les pythagoriciens cherchent dans les nombres des principes pour comprendre l’ordre du monde. Les consonances musicales en donnent un exemple : des rapports numériques rendent compte de certains intervalles. Plus tard, Philolaos explique comment des éléments différents peuvent s’accorder pour former un monde ordonné.</p>',
    sources: [
      ['Aristote, Métaphysique, livre I, chapitre V', 'https://fr.wikisource.org/wiki/La_M%C3%A9taphysique_%28trad._Pierron_et_Z%C3%A9vort%29/Livre_premier'],
      ['Carl Huffman, Le pythagorisme', 'https://plato.stanford.edu/entries/pythagoreanism/']
    ]
  },
  presocratiques: {
    ecoles: ['milesiens', 'pythagoriciens', 'eleates', 'atomistes'],
    periode: 'avant',
    reperes: '<p>Le terme « présocratiques » regroupe des penseurs grecs des débuts de la philosophie. Il recouvre plusieurs traditions et certains de ces auteurs sont contemporains de Socrate. Leurs écrits sont souvent connus par des fragments ou par les témoignages d’auteurs postérieurs.</p><p>Chez les Milésiens, Anaximandre et Anaximène cherchent à comprendre de quel principe procèdent les choses. Les pythagoriciens étudient les rapports numériques qui ordonnent le monde. Parménide interroge ce que l’on peut penser et dire de l’être. Les atomistes, Leucippe et Démocrite, expliquent le changement par les déplacements et les assemblages des atomes dans le vide.</p>',
    sources: [
      ['Aristote, Métaphysique, livre I, chapitres III à V', 'https://fr.wikisource.org/wiki/La_M%C3%A9taphysique_%28trad._Pierron_et_Z%C3%A9vort%29/Livre_premier'],
      ['Patricia Curd, La philosophie présocratique', 'https://plato.stanford.edu/entries/presocratics/']
    ]
  },
  atomistes: {
    ecoles: ['atomistes'],
    periode: 'avant',
    reperes: '<p>L’atomisme grec ancien, associé à Leucippe et à Démocrite, explique la formation et la transformation des corps à partir de deux principes : les atomes et le vide. Les atomes sont des corps indivisibles. Le vide leur permet de se déplacer, de se réunir et de se séparer.</p><p>Un corps se forme quand des atomes s’assemblent et se défait quand ils se séparent. Selon le témoignage d’Aristote, la diversité des corps tient à la forme des atomes, à leur ordre et à leur position. Les atomes eux-mêmes subsistent lorsque les assemblages changent.</p>',
    sources: [
      ['Aristote, Métaphysique, livre I, chapitre IV', 'https://fr.wikisource.org/wiki/La_M%C3%A9taphysique_%28trad._Pierron_et_Z%C3%A9vort%29/Livre_premier'],
      ['Aristote, De la génération et de la corruption, livre I, chapitre VIII', 'https://classics.mit.edu/Aristotle/gener_corr.1.i.html']
    ]
  }
};
