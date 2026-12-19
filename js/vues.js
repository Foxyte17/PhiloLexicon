// Les noms et les textes proviennent des fichiers de données locaux.
function point(p) {
  const supplement = p.aussi ? ` et ${branches[p.aussi]}` : '';
  const lien = `<a class="point ${p.br}" data-courants="${[p.ecole, ...(p.ecoles || [])].filter(Boolean).join(' ')}"${p.id === 'sextus-empiricus' ? ' data-scepticisme-depart' : p.id === 'hume' ? ' data-scepticisme-arrivee' : p.id === 'pyrrhon' ? ' data-scepticisme-pyrrhon' : p.id === 'montaigne' ? ' data-scepticisme-montaigne' : ''} href="#${p.id}" aria-label="${nom(p)}, ${branches[p.br]}${supplement}">
    <i class="disque taille-${p.s} ${p.aussi ? 'double' : ''}" aria-hidden="true"></i><span>${p.n}</span></a>`;
  return lien;
}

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
  cartesianisme: 'Cartesianisme',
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
  'idealisme-allemand': 'Idéalisme allemand'
};

const nomEcole = cle => ecoles[cle] || cle;

function attributHeritage(courant, membres, secondaire = false) {
  if (courant === 'aristotelisme' && secondaire && membres.some(p => p.id === 'avicenne' || p.id === 'averroes')) return ' data-aristotelisme-arabe-arrivee';
  if (courant === 'aristotelisme' && !secondaire && membres.some(p => p.id === 'thomas')) return ' data-thomas-arrivee';
  return '';
}

function pointsEcole(cle, membres) {
  const directs = [];
  const secondaires = new Map();
  for (const p of membres) {
    const noms = [...new Set(p.ecoles || [])].filter(id => id !== cle).map(nomEcole)
      .sort((a, b) => a.localeCompare(b, 'fr')).join(' · ');
    if (!noms) {
      directs.push(point(p));
    } else {
      if (!secondaires.has(noms)) secondaires.set(noms, []);
      secondaires.get(noms).push(p);
    }
  }
  const cadres = [...secondaires].sort(([a], [b]) => a.localeCompare(b, 'fr')).map(([noms, fiches]) =>
    `<span class="ecole imbriquee"><small class="nom-ecole"${attributHeritage('aristotelisme', fiches, true)}>${[...new Set(fiches[0].ecoles || [])].filter(id => id !== cle).sort((a, b) => nomEcole(a).localeCompare(nomEcole(b), 'fr')).map(id => `<span class="courant-${id}">${nomEcole(id)}</span>`).join(' · ')}</small><span class="points">${fiches.map(point).join('')}</span></span>`).join('');
  return directs.join('') + cadres;
}

function pointsCadres(liste) {
  const groupes = new Map();
  for (const p of liste) {
    const cle = p.ecole || '';
    if (!groupes.has(cle)) groupes.set(cle, []);
    groupes.get(cle).push(p);
  }
  return [...groupes].sort(([a], [b]) => Number(!a) - Number(!b) || nomEcole(a).localeCompare(nomEcole(b), 'fr'))
    .map(([cle, membres]) => {
      membres.sort(parNom);
      const points = pointsEcole(cle, membres);
      const departAtomiste = cle === 'atomistes' && membres.some(p => p.id === 'leucippe');
      return cle ? `<span class="ecole ${cle}"><small class="nom-ecole"${cle === 'sophistes' ? ' data-sophistes' : ''}${attributHeritage(cle, membres)}${departAtomiste ? ' data-atomisme-depart' : ''}>${nomEcole(cle)}</small><span class="points">${points}</span></span>` : points;
    }).join('');
}

// Les groupes d’une même période sont lus en parallèle. Les noms sans fiche restent en texte simple.
const stationsAntiques = [
  { titre: 'Athènes classique', lignes: [
    ['platonisme', '', [
      ['socrate', '', 'Maître de Platon'], ['platon', '', 'L’Académie'], ['aristote', '', 'Le Lycée']
    ]]
  ] },
  { titre: 'Époque hellénistique et République romaine', lignes: [
    ['stoicisme', 'Stoïcisme ancien', [['zenon-kition'], ['cleanthe'], ['chrysippe']]],
    ['epicurisme', 'Épicurisme', [['epicure'], ['lucrece']]],
    ['scepticisme', 'Pyrrhonisme', [['pyrrhon']]],
    ['auteurs-romains', nomEcole('academie-sceptique'), [['ciceron']]]
  ] },
  { titre: 'Époque impériale et Antiquité tardive', lignes: [
    ['stoicisme', 'Stoïcisme impérial', [['seneque'], ['epictete'], ['marc-aurele']]],
    ['scepticisme', 'Pyrrhonisme', [['sextus-empiricus']]],
    ['platonisme', 'Néoplatonisme', [['plotin'], ['jamblique'], ['hypatie']]]
  ] },
  { titre: 'Christianisme de l’Antiquité tardive', lignes: [
    ['platonisme', 'Platonisme chrétien', [['augustin']]]
  ] }
];

function ligneAntiquite(liste) {
  const fiches = new Map(liste.map(p => [p.id, p]));
  const ids = new Set();
  const periodes = stationsAntiques.map(({ titre, lignes }) => {
    const groupes = lignes.map(([courant, nom, stations]) => {
      const arrets = stations.map(([id, repere, detail]) => {
        const p = fiches.get(id);
        if (id && !p) return '';
        if (p) ids.add(id);
        return `<li${id === 'aristote' ? ' class="metro-bifurcation"' : ''}${{ socrate: ' data-socrate', platon: ' data-platonisme-depart', aristote: ' data-aristote' }[id] || ''}>
          ${p ? point(p) : `<span>${repere}</span>`}
          ${detail ? `<small>${detail}</small>` : ''}</li>`;
      }).join('');
      if (!arrets) return '';
      return `<div class="metro-ligne ${courant}">${nom ? `<strong${{
        'Épicurisme': ' data-atomisme-arrivee',
        'Néoplatonisme': ' data-platonisme-arrivee',
        'Platonisme chrétien': ' data-augustin-arrivee',
        'Stoïcisme ancien': ' data-stoicisme-depart',
        'Stoïcisme impérial': ' data-stoicisme-arrivee'
      }[nom] || ''}>${nom}</strong>` : ''}<ul>${arrets}</ul></div>`;
    }).join('');
    if (!groupes) return '';
    return `<section class="metro-periode"><h4>${titre}</h4><div class="metro-lignes">${groupes}</div></section>`;
  }).join('');
  return `<div class="metro" role="group" aria-label="Courants de l’Antiquité occidentale, avec les héritages du stoïcisme ancien au stoïcisme impérial et de Platon au néoplatonisme">
    <div class="heritage-stoicien" aria-hidden="true"><i></i><i></i><i></i></div>
    ${periodes}</div>
    ${pointsCadres(liste.filter(p => !ids.has(p.id)))}`;
}

// L’ordre des noms indique le parcours de lecture. Une flèche marque les reprises doctrinales.
const lignesAsie = {
  chine: [
    ["confucianisme",["confucius","mencius"],true],
    ["mohisme",["mozi"]],
    ["taoisme",["laozi","zhuangzi"]],
    ["legisme",["shang-yang","han-fei"],true],
    ["ecole-des-noms",["hui-shi"]],
    ["naturalistes",["zou-yan"]],
    ["neoconfucianisme",["zhu-xi","lu-jiuyuan"]],
    ["neoconfucianisme",["wang-yangming"]],
    ["maoisme",["mao"]]
  ],
  inde: [
    ['bouddhisme', ['bouddha', 'nagarjuna'], true],
    ['jainisme', ['mahavira']],
    ['materialisme-indien', ['ajita-kesakambala']],
    ['artha', ['kautilya']],
    ['samkhya', ['kapila', 'ishvarakrishna'], true],
    ['yoga', ['patanjali']],
    ['nyaya', ['aksapada-gautama']],
    ['vaisheshika', ['kanada']],
    ['mimamsa', ['jaimini']],
    ['vedanta', ['badarayana']],
    ['vedanta', ['shankara', 'ramanuja'], false, 'badarayana']
  ]
};

function lignesAsieFrise(br, liste) {
  const disponibles = new Map(liste.map(p => [p.id, p]));
  const precisions = { bouddha: 'Bouddhisme ancien', nagarjuna: 'École du Milieu', shankara: 'Advaita', ramanuja: 'Viśiṣṭādvaita' };
  const lignes = [];
  for (const [courant, ids, succession, origine] of lignesAsie[br]) {
    const membres = ids.map(id => disponibles.get(id)).filter(Boolean);
    const debat = membres.length === 2 && ids.includes('lu-jiuyuan');
    if (!membres.length) continue;
    const arrets = membres.map((p, index) => {
      disponibles.delete(p.id);
      const reprise = succession && index > 0 ? '<span class="reprise-asie" aria-label="Reprise doctrinale">↓</span>' : '';
      const precision = precisions[p.id] ? '<small>' + precisions[p.id] + '</small>' : '';
      return '<li>' + reprise + point(p) + precision + '</li>';
    }).join('');
    const source = origine ? `<small class="origine-courant">↳ <a href="#${origine}">${nom(parId[origine])}</a> · commentaires</small>` : '';
    lignes.push(`<div class="metro-ligne ${courant}"><strong>${nomEcole(courant)}</strong>${source}<ul${debat ? ' class="debat-asie" aria-label="Débat entre Zhu Xi et Lu Jiuyuan"' : ''}>${arrets}</ul></div>`);
  }
  return '<div class="metro-lignes lignes-asie">' + lignes.join('') + '</div>' + pointsCadres([...disponibles.values()]);
}

function cartesAntiques() {
  const dossier = 'ressources/documents/antiquite/';
  const cartes = [
    ['carte 1.jpeg', 'Le monde grec aux VIᵉ et Vᵉ siècles av. J.-C.', 'Carte du monde grec, de la Sicile à l’Ionie'],
    ['carte 2.jpeg', 'Le monde hellénistique (323 - 31 av. J.-C.)', 'Carte de la Méditerranée et des royaumes hellénistiques'],
    ['carte 3.jpeg', 'L’Empire romain tardif', 'Carte du bassin méditerranéen et des régions voisines sous l’Empire romain tardif']
  ];
  return `<details class="cartes-antiques"><summary>Cartes</summary>
    <div class="cartes-antiques-grille">
      ${cartes.map(([fichier, titre, description]) => {
        const url = encodeURI(dossier + fichier);
        return `<figure><a href="${url}" target="_blank" rel="noopener"><img src="${url}" alt="${description}" loading="lazy"></a>
          <figcaption><a href="${url}" target="_blank" rel="noopener">${titre}</a></figcaption></figure>`;
      }).join('')}
      <p><a href="${encodeURI(dossier + 'schéma DL.jpeg')}" target="_blank" rel="noopener">Schéma des traditions ionienne et italique</a></p>
    </div></details>`;
}

function lignesHeritage() {
  return `<svg class="lignes-heritage" role="img" aria-label="Héritages de Bādarāyaṇa vers le Vedānta médiéval et du confucianisme vers le néoconfucianisme, héritages de Platon et d’Aristote, enseignement d’Albert le Grand à Thomas d’Aquin, reprise de Plotin par Saint Augustin, continuité de Pyrrhon à Sextus et reprise du scepticisme par Montaigne et Hume et dialogue de Socrate avec les Sophistes">
    <defs><marker id="pointe-heritage" viewBox="0 0 7 8" refX="7" refY="4" markerWidth="7" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
      <path d="M1 1 L7 4 L1 7" fill="none" stroke="context-stroke" stroke-width="1.5"/>
    </marker></defs>
    <path data-trace="atomisme" class="trait-atomiste" marker-end="url(#pointe-heritage)"/>
    <path data-trace="neoplatonisme" class="trait-platonicien" marker-end="url(#pointe-heritage)"/>
    <path data-trace="augustin" class="trait-platonicien" marker-end="url(#pointe-heritage)"/>
    <path data-trace="plotin-augustin" class="trait-platonicien" marker-end="url(#pointe-heritage)"/>
    <path data-trace="aristotelisme-arabe" class="trait-aristotelicien" marker-end="url(#pointe-heritage)"/>
    <path data-trace="thomas" class="trait-aristotelicien" marker-end="url(#pointe-heritage)"/>
    <path data-trace="albert-thomas" class="trait-aristotelicien" marker-end="url(#pointe-heritage)"/>
    <path data-trace="avicenne-ghazali" class="trait-avicennien" marker-end="url(#pointe-heritage)"/>
    <path data-trace="pyrrhonisme" class="trait-sceptique" marker-end="url(#pointe-heritage)"/>
    <path data-trace="scepticisme-montaigne" class="trait-sceptique" marker-end="url(#pointe-heritage)"/>
    <path data-trace="la-boetie-montaigne" stroke="var(--muted)" marker-end="url(#pointe-heritage)"><title>De La Boétie vers Montaigne</title></path>
    <path data-trace="scepticisme" class="trait-sceptique" marker-end="url(#pointe-heritage)"/>
    <path data-trace="heritage-inde" marker-end="url(#pointe-heritage)"/>
    <path data-trace="heritage-chine" marker-end="url(#pointe-heritage)"/>
    <path data-trace="sophistes" class="trait-dialogue"/>
  </svg>`;
}

function frise() {
  const bandes = Object.entries(periodes).map(([id, periode]) => {
    const fiches = philosophes.filter(p => p.periode === id && (!femmesUniquement || p.f));
    if (!fiches.length) return '';
    const cadres = Object.entries(branches).map(([br, titre]) => {
      const liste = fiches.filter(p => p.br === br);
      if (!liste.length) return '';
      const points = lignesAsie[br] ? lignesAsieFrise(br, liste)
        : br === 'occident' && id === 'antiquite' && !femmesUniquement ? ligneAntiquite(liste)
        : pointsCadres(liste);
      return `<section class="frise-branche ${br}${liste.length >= 6 ? ' branche-dense' : ''}">
        <h3>${titre}</h3>
        <div class="points">${points}</div></section>`;
    }).join('');
    const entete = id === 'avant' ? 'Les présocratiques' : `<a href="#philosophes/${id}">${periode.titre}</a>`;
    const sousTitre = id === 'avant' ? '' : `<small class="dates-periode">${periode.dates}</small>`;
    return `<section class="frise-periode ${id}"><div class="frise-entete">
      <h2>${entete}</h2>${sousTitre}</div>
      ${id === 'antiquite' ? cartesAntiques() : ''}
      <div class="frise-branches">${cadres}</div></section>`;
  }).join('');
  return `<section class="intro">
    <p>Sélectionnez un philosophe pour ouvrir sa fiche.</p>
    <a class="dossier" href="#exercices"><span class="livre" aria-hidden="true"><b>Φ</b></span>
      <span><small>CAPES EXTERNE · 2026</small><strong>Rapports du jury</strong><span class="sous-dossier">Bac +5 et bac +3</span></span></a>
    </section>
    <div class="legende"><span class="cle-point" aria-hidden="true"><i></i><i></i><i></i></span> Importance dans l’histoire de la philosophie
    <span class="anneau" aria-hidden="true"></span> Auteur lié à deux traditions
    <span class="fleche-courant" aria-hidden="true">↓</span> Continuité ou reprise d’un courant
    ${femmesUniquement ? '' : '<span class="fleche-courant" aria-hidden="true">↳</span> héritage <span class="trait-legende" aria-hidden="true">-</span> dialogue'}</div>
    <section class="frise" aria-label="Philosophes par période et tradition">
      <div class="frise-commandes"><button id="femmes" type="button" class="filtre-femmes" aria-label="Femmes uniquement" title="Femmes uniquement" aria-pressed="${femmesUniquement}">&#9792;</button>
</div>
      <div class="frise-bandes">${femmesUniquement ? '' : lignesHeritage()}${bandes}</div>
    </section>`;
}

function listePhilosophes(periode) {
  const ensemble = philosophes.filter(p => !periode || p.periode === periode).sort(parNom);
  const options = Object.entries(periodes).filter(([id]) => philosophes.some(p => p.periode === id))
    .map(([id, periodeData]) => `<option value="${id}" ${periode === id ? 'selected' : ''}>${periodeData.titre}</option>`).join('');
  return `<h1>Philosophes</h1>
    <div class="filtres"><label>Nom du philosophe<input type="search" id="recherche" placeholder="Rechercher un nom…"></label>
    <label>Période<select id="periode"><option value="">Toutes les périodes</option>${options}</select></label></div>
    <p class="compte" id="compte" aria-live="polite"></p>
    <div class="index">${ensemble.map(p => `<a class="entree ${p.br}" data-nom="${nom(p)}" href="#${p.id}"><span><i class="pastille"></i>${nom(p)}</span><small>${branches[p.br]}</small></a>`).join('')}</div>`;
}
function suivi() {
  const redigee = p => p.rubriques && Object.keys(p.rubriques).length > 0;
  const averifier = p => redigee(p) && /À vérifier/.test(Object.values(p.rubriques).join(' '));
  const faites = philosophes.filter(redigee).length;
  const entree = p => `<a class="entree ${p.br}" href="#${p.id}"><span><i class="pastille"></i>${nom(p)}</span><small>${redigee(p) ? (averifier(p) ? 'rédigée · à vérifier' : 'rédigée') : 'à rédiger'}</small></a>`;
  const parties = Object.entries(periodes).map(([id, donnees]) => {
    const liste = philosophes.filter(p => p.periode === id).sort(parNom);
    if (!liste.length) return '';
    return `<h2>${donnees.titre}</h2><p class="compte">${liste.filter(redigee).length} rédigées sur ${liste.length}</p><div class="index">${liste.map(entree).join('')}</div>`;
  }).join('');
  return `${retour('philosophes', 'Tous les philosophes')}<h1>Suivi de rédaction</h1>
    <p class="compte">${faites} fiches rédigées sur ${philosophes.length} · ${philosophes.length - faites} à rédiger · ${philosophes.filter(averifier).length} à vérifier</p>${parties}`;
}
function depot() {
  return `<nav class="depot-vues" aria-label="Dépôt">
      <button type="button" data-depot-vue="depot" aria-current="page">Déposer</button>
      <button type="button" data-depot-vue="journal">Journal</button>
    </nav>
    <section class="depot" data-depot-panneau="depot" aria-labelledby="depot-titre">
      <h2 id="depot-titre">Copie et consignes</h2>
      <div class="depot-grille">
        <label>Sujet<textarea id="depot-sujet" rows="3" placeholder="Coller le sujet"></textarea></label>
        <label>Concours<select id="depot-concours"><option>Bac</option><option>CAPES bac +5</option><option>CAPES bac +3</option><option>Agrégation</option></select></label>
        <label>Durée<input id="depot-duree" type="text" placeholder="4 h"></label>
        <label>Mode<select id="depot-mode"><option>Manuscrit</option><option>Ordinateur</option></select></label>
      </div>
      <label>Copie<textarea id="depot-copie" rows="14" placeholder="Coller la copie ou déposer un fichier"></textarea></label>
      <label class="depot-fichier">Déposer un fichier<input id="depot-fichier" type="file" accept=".txt,.md,.docx,.odt,text/plain,text/markdown,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.oasis.opendocument.text"></label>
      <p class="depot-avertissement" data-depot-fichier-info></p>
      <label>Grille officielle ou rapport du jury (facultatif)<textarea id="depot-rapport" rows="4" placeholder="Coller les attendus ou la synthèse du rapport"></textarea></label>
      <p class="depot-avertissement">Sans grille officielle, chaque jury le précise et propose une estimation prudente sur 20 ou une fourchette.</p>
      <div class="depot-actions">
        <button type="button" data-depot-copier="a" data-depot-ouvrir="https://chatgpt.com/">Copier Jury A + ouvrir ChatGPT</button>
        <button type="button" data-depot-copier="b" data-depot-ouvrir="https://gemini.google.com/">Copier Jury B + ouvrir Gemini</button>
        <button type="button" data-depot-copier="langue" data-depot-ouvrir="https://claude.ai/">Copier Langue + ouvrir Claude</button>
        <button type="button" data-depot-copier="arbitre">Copier Arbitre pour OpenCode</button>
      </div>
      <p class="depot-resultat" data-depot-resultat role="status" aria-live="polite"></p>
      <h2>Rapports collés</h2>
      <div class="depot-rapports">
        <div class="depot-rapport"><label>Rapport A - ChatGPT / Astra<textarea id="depot-rapport-a" rows="5" placeholder="Coller le rapport du premier jury"></textarea></label>
          <button type="button" data-depot-telecharger="depot-rapport-a">Télécharger en .md</button></div>
        <div class="depot-rapport"><label>Rapport B - Gemini Pro<textarea id="depot-rapport-b" rows="5" placeholder="Coller le rapport du second jury"></textarea></label>
          <button type="button" data-depot-telecharger="depot-rapport-b">Télécharger en .md</button></div>
        <div class="depot-rapport"><label>Rapport Langue - Claude<textarea id="depot-rapport-langue" rows="5" placeholder="Coller les remarques de langue"></textarea></label>
          <button type="button" data-depot-telecharger="depot-rapport-langue">Télécharger en .md</button></div>
      </div>
      <h2>Note et synthèse</h2>
      <div class="depot-notes">
        <label>Note A<input id="depot-note-a" type="text" inputmode="decimal" placeholder="ex. 14 ou 12,5"></label>
        <label>Note B<input id="depot-note-b" type="text" inputmode="decimal" placeholder="ex. 14 ou 12,5"></label>
        <p class="depot-avertissement">Saisir un nombre de 0 à 20, sans « /20 ».</p>
        <p class="depot-moyenne">Moyenne : <strong id="depot-moyenne">—</strong> / 20</p>
      </div>
      <div class="depot-synthese"><label>Synthèse finale (collée depuis l’arbitre)<textarea id="depot-synthese" rows="5" placeholder="Coller la synthèse en 5 lignes"></textarea></label>
        <button type="button" data-depot-telecharger="depot-synthese">Télécharger la synthèse en .md</button></div>
      <div class="depot-enregistrement">
        <button type="button" id="depot-enregistrer">Enregistrer dans le journal</button>
        <button type="button" id="depot-nouveau">Nouvelle copie</button>
      </div>
    </section>
    <section class="depot-journal" data-depot-panneau="journal" aria-labelledby="depot-journal-titre" hidden>
      <h2 id="depot-journal-titre">Journal des copies</h2>
      <p class="depot-avertissement">Journal local : il n’est ni synchronisé ni exporté. Il disparaît si les données du navigateur sont vidées.</p>
      <div id="depot-journal-liste"></div>
    </section>`;
}

function rubrique(titre, contenu) {
  return `<section class="rubrique"><h2>${titre}</h2>${contenu || aRediger}</section>`;
}

function coursAntiques(id) {
  if (id !== 'platon' && id !== 'aristote') return '';
  const dossier = 'ressources/documents/antiquite/';
  const documents = [
    ['Classification des régimes chez Platon et Aristote', dossier + 'Classification des régimes chez Platon et Aristote.pdf'],
    ['Panorama de l’histoire de la philosophie', dossier + 'Panorama Histoire de la philosophie_PL_200929.pdf']
  ];
  const coursEpistemo = [
    ['Cours d’épistémologie du 18 novembre 2020', 'Cours L1S1 - 18-11-2020.pdf'],
    ['Les quatre causes selon Aristote', 'Cours L1S1 2-12-2020 - Le quatre causes selon Aristote.pdf'],
    ['Cours d’épistémologie du 9 décembre 2020', 'Cours L1S1 - 9-12-2020.pdf'],
    ['Cours d’épistémologie du 16 décembre 2020', 'Cours L1S1 - 16-12-2020.pdf']
  ];
  documents.push(...coursEpistemo.map(([titre, fichier]) => [titre, dossier + fichier]));
  if (id === 'platon') documents.push(['Cours du 2 décembre 2020 sur Platon', dossier + 'Cours L1S1 2-12-2020 - Platon.pdf']);
  if (id === 'aristote') documents.push(['Chronologie de la vie d’Aristote (image)', dossier + "Vie d'Aristote.PNG"]);
  return rubrique('Cours et documents', `<ul class="cours-antiques">${documents.map(([titre, url]) =>
    `<li><a href="${encodeURI(url)}" target="_blank" rel="noopener">${titre}</a></li>`).join('')}</ul>`);
}

function extraitsFiche(id) {
  const auteur = {augustin: 'Augustin', anselme: 'Anselme', thomas: 'Thomas d’Aquin', averroes: 'Averroès'}[id];
  if (!auteur) return '';
  const extraits = textesBac.filter(texte => texte.a === auteur);
  if (!extraits.length) return '';
  const liens = extraits.map(({oeuvre, annee, voie, page, notions}) => {
    const titre = oeuvre || notions.map(cle => notionsBac[cle]).filter(Boolean).join(', ') || 'Explication de texte';
    return `<li><strong>${proteger(titre)}</strong> · Bac ${annee}, ${voiesBac[voie].toLowerCase()} ·
      ${docBac(recueils.textes, 'Texte p. ' + page, page)}</li>`;
  }).join('');
  return rubrique('Extraits', '<ul class="cours-antiques">' + liens + '</ul>');
}


function outilsSauvegarde() {
  return `<div class="outils-edition">
    <button type="button" data-action-edition="exporter">Exporter mes modifications</button>
    <label class="import-edition">Importer une sauvegarde <input type="file" data-import-edition accept=".json,application/json"></label>
  </div>`;
}

function choixEdition(titre, nomChamp, choix, selection) {
  const coches = new Set(selection);
  const tries = [...choix].sort((a,b) => Number(coches.has(b[0])) - Number(coches.has(a[0])) || a[1].localeCompare(b[1], 'fr'));
  return `<fieldset class="choix-edition"><legend>${titre}</legend>
    <label>Rechercher <input type="search" data-filtre-edition></label>
    <div class="liste-choix-edition">${tries.map(([id, libelle]) =>
      `<label class="option-edition"><input type="checkbox" name="${nomChamp}" value="${id}" ${coches.has(id)?'checked':''}> ${proteger(libelle)}</label>`).join('')}</div>
  </fieldset>`;
}

function zoneEdition(titre, html, rubrique = false) {
  const libelle = rubrique
    ? `<label>Titre de la rubrique <input data-titre-rubrique value="${proteger(titre).replaceAll('"','&quot;')}" required></label>`
    : `<span>${proteger(titre)}</span>`;
  return `<div class="champ-edition">${libelle}
    <div class="texte-edition" role="textbox" aria-label="${proteger(titre).replaceAll('"','&quot;')}" aria-multiline="true"
      contenteditable="true" data-texte-edition>${html}</div></div>`;
}

function editeurFiche(p) {
  const auteurs = philosophes.filter(a => a.id !== p.id).map(a => [a.id, nom(a)]);
  return `<details class="editeur-local"><summary>Modifier la fiche</summary>
    <form data-formulaire-edition="fiche" data-id="${p.id}">
      <div data-rubriques-edition>${Object.entries(rubriquesFiche(p)).map(([titre, html]) => zoneEdition(titre, html, true)).join('')}</div>
      <button type="button" data-action-edition="rubrique">Ajouter une rubrique</button>
      ${choixEdition('Relations', 'relations', auteurs, relationsFiche(p.id))}
      ${choixEdition('Concepts du lexique', 'concepts', Object.entries(termesLexique()), conceptsFiche(p))}
      <button type="submit">Enregistrer la fiche</button>
    </form>${outilsSauvegarde()}</details>
    <p data-resultat-edition role="status">${erreurLectureEdition}</p>`;
}

function editeurLexique(id, titre = '') {
  return `<details class="editeur-local"><summary>${id ? 'Modifier cette entrée' : 'Ajouter une entrée au lexique'}</summary>
    <form data-formulaire-edition="lexique" data-id="${id}">
      <label>Terme <input name="terme" required value="${proteger(titre).replaceAll('"','&quot;')}"></label>
      ${zoneEdition('Définition', id ? definitionLexique(id) : '')}
      <button type="submit">Enregistrer l’entrée</button>
    </form>${outilsSauvegarde()}</details>
    <p data-resultat-edition role="status">${erreurLectureEdition}</p>`;
}

function entrainementMarx() {
  const sujet = encodeURI(ressourcesMarx.sujet);
  const textes = encodeURI(ressourcesMarx.textes);
  return rubrique('Marx · Entraînement à l’agrégation', `<p>Documents de préparation fournis, distincts des annales officielles.</p>
    <p><strong>Introduction à la critique de la philosophie hégélienne du droit</strong> ·
      ${docBac(sujet, 'Sujet du 5 octobre 2026', 1)} ·
      ${docBac(sujet, 'Corrigé rédigé', 4)} ·
      ${docBac(sujet, 'Remarques de méthode', 2)}</p>
    <ul class="cours-antiques">${ressourcesMarx.extraits.map(({titre, reference, page}) =>
      `<li>${docBac(textes, proteger(titre), page)} · ${proteger(reference)}</li>`).join('')}</ul>`);
}

function fiche(p) {
  const concepts = conceptsFiche(p).map(k => retour('lexique/' + k, proteger(termesLexique()[k] || k))).join(' ');
  const liens = relationsFiche(p.id).map(k => {
    const lien = retour(k, nom(parId[k]));
    const note = precisionsRelations.find(([ids]) => ids.includes(p.id) && ids.includes(k));
    if (!note) return '<li>' + lien + '</li>';
    const [, texte, titre, url] = note;
    return '<li>' + lien + '<details class="precision-relation"><summary>Nature du lien</summary><p>' +
      texte + ' <a href="' + url + '" target="_blank" rel="noopener">' + titre + '</a></p></details></li>';
  }).join('');
  const concours = p.id === 'hegel' ? lienPDF('5', 19, 'Le texte de Hegel à l’écrit du bac +5 (p. 19)')
    : p.id === 'kant' ? lienPDF('3', 65, 'Kant dans un entretien de la session 2026 (p. 65)') : '';
  return `${retour('philosophes', 'Tous les philosophes')}
    <div class="etiquettes">${badge(p.br, branches[p.br])} ${p.aussi ? badge(p.aussi, branches[p.aussi]) : ''} ${badge('', periodes[p.periode].titre)}</div>
    <h1>${nom(p)}</h1>${p.dates ? `<p class="dates">${p.dates}</p>` : ''}${p.id === 'marx' ? entrainementMarx() : ''}${editeurFiche(p)}
    <div class="colonnes"><div>${Object.entries(rubriquesFiche(p)).map(([t, contenu]) => rubrique(proteger(t), contenu)).join('')}${extraitsFiche(p.id)}</div>
    <aside>${rubrique('Concepts du lexique', concepts)}${rubrique('Relations', liens ? '<ul class="liste-relations">' + liens + '</ul>' : '')}
    ${concours ? rubrique('Pour le CAPES', concours) : ''}${coursAntiques(p.id)}
    ${p.source ? rubrique('Repère bibliographique', `<a href="${p.source}" target="_blank" rel="noopener">Stanford Encyclopedia of Philosophy · Maïmonide et la pensée islamique</a>`) : ''}
    ${p.sources ? rubrique('Sources', p.sources.map(([titre, url]) => `<a href="${url}" target="_blank" rel="noopener">${titre}</a>`).join(' · ')) : ''}
    ${p.extraitBac ? rubrique('Extrait', `<blockquote>${proteger(p.extraitBac.texte)}</blockquote><p>${p.extraitBac.reference} · ${docBac(recueils.textes, 'Recueil du bac, p. ' + p.extraitBac.page, p.extraitBac.page)}</p>`) : ''}</aside></div>`;
}


function editeurCourant(id, titre, auteurs) {
  return `<details class="editeur-local"><summary>Modifier la fiche du courant</summary>
    <form data-formulaire-edition="courant" data-id="${id}">
      <label>Titre <input name="titre" required value="${proteger(titre).replaceAll('"','&quot;')}"></label>
      ${zoneEdition('Repères', reperesCourant(id))}
      ${choixEdition('Principaux représentants', 'representants', philosophes.map(p => [p.id, nom(p)]), auteurs.map(p => p.id))}
      <button type="submit">Enregistrer la fiche</button>
    </form>${outilsSauvegarde()}</details>
    <p data-resultat-edition role="status">${erreurLectureEdition}</p>`;
}

function repertoire(type, id, lettre = '') {
  const vocabulaire = type === 'lexique';
  const titre = vocabulaire ? 'Lexique' : 'Courants';
  const termes = vocabulaire ? termesLexique() : termesCourants();
  if (id) {
    const notice = vocabulaire ? null : noticesCourants[id];
    const auteurs = vocabulaire ? philosophes.filter(p => conceptsFiche(p).includes(id))
      : representantsCourant(id);
    const sources = notice ? notice.sources.map(([libelle, url]) =>
      `<li><a href="${url}" target="_blank" rel="noopener">${libelle}</a></li>`).join('') : '';
    return `${retour(type, titre)}<h1>${proteger(termes[id])}</h1>${vocabulaire ? editeurLexique(id, termes[id]) : editeurCourant(id, termes[id], auteurs)}
      <div class="colonne-lecture">${rubrique(vocabulaire ? 'Définition' : 'Repères', vocabulaire ? definitionLexique(id) : reperesCourant(id))}
      ${auteurs.length ? rubrique(vocabulaire ? 'Philosophes associés' : 'Principaux représentants',
        auteurs.map(p => retour(p.id, nom(p))).join(' · ')) : ''}
      ${sources ? rubrique('Sources', '<ul>' + sources + '</ul>') : ''}</div>`;
  }
  const entrees = Object.entries(termes).sort((a,b) => a[1].localeCompare(b[1], 'fr'));
  if (!vocabulaire) return `<h1>${titre}</h1><div class="repertoire">${entrees.map(([k,t]) => `<a href="#${type}/${k}">${proteger(t)}</a>`).join('')}</div>`;
  const presentes = new Set(entrees.map(([,t]) => normaliser(t).charAt(0).toUpperCase()));
  const abecedaire = `<nav class="abecedaire" aria-label="Abécédaire du lexique">
    <a href="#lexique" ${lettre ? '' : 'aria-current="page"'}>Tout</a>
    ${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l => presentes.has(l)
      ? `<a href="#lexique/lettre/${l}" ${lettre === l ? 'aria-current="page"' : ''}>${l}</a>`
      : `<span class="lettre-vide" aria-disabled="true">${l}</span>`).join('')}</nav>`;
  const visibles = lettre ? entrees.filter(([,t]) => normaliser(t).charAt(0).toUpperCase() === lettre) : entrees;
  return `<h1>${titre}</h1>${editeurLexique('')}${abecedaire}<div class="repertoire ${lettre ? '' : 'repertoire-tout'}">${visibles.map(([k,t]) => `<a href="#${type}/${k}">${proteger(t)}</a>`).join('')}</div>`;
}

function correctionConcours(niveau, annee, numero) {
  const propositions = correctionsConcours[`${niveau}/${annee}/${numero}`];
  const epreuve = rapportConcours(niveau, annee)?.epreuves[numero - 1];
  const piste = epreuve?.piste || epreuve?.traitement?.[2];
  return `<details class="correction-concours"><summary>Correction</summary>
    ${propositions ? `<p>Propositions non officielles</p><ul>${propositions.map(([titre, url]) =>
      `<li><a href="${url}" target="_blank" rel="noopener">${titre}</a></li>`).join('')}</ul>`
      : piste ? `<p><strong>Piste de travail</strong></p><p>${piste}</p>` : '<p>Pas encore de corrigé pour ce sujet.</p>'}
    ${epreuve ? `<a href="#${routeRapport(niveau, annee, numero)}">Indications du jury</a>` : ''}
  </details>`;
}

function sujetsConcours(niveau, annee) {
  if (annee === '2026') {
    return rapports[niveau].epreuves.map((epreuve, index) => {
      if (epreuve.phase !== 'Écrit' || !epreuve.sujet) return '';
      return `<small>${epreuve.titre}</small><p class="sujet"><a href="#rapport/${niveau}/${index + 1}">${epreuve.sujet}</a></p>${correctionConcours(niveau, annee, index + 1)}`;
    }).join('');
  }

  const segment = niveau === 'agregation' ? 'agregation' : 'capes';
  const session = annalesConcours[segment].find(session => String(session.annee) === annee);
  const titres = segment === 'agregation'
    ? ['Composition sans programme', 'Composition sur programme', 'Histoire de la philosophie']
    : ['Composition', 'Explication de texte appliquée'];
  return session.epreuves.map(([sujet, page], index) =>
    `<small>${titres[index]}</small><p class="sujet"><a href="ressources/annales/${segment}/${annee}/epreuve-${index + 1}.pdf#page=${page}" target="_blank" rel="noopener">${sujet}</a></p>${correctionConcours(niveau, annee, index + 1)}`).join('')
    + `<a class="secondaire" href="${session.source}" target="_blank" rel="noopener">Session ${annee} sur Devenir enseignant</a>`;
}

function contenuCarteRapport(niveau, annee) {
  const rapport = rapportConcours(niveau, annee);
  const titre = niveau === 'agregation' ? 'Agrégation externe de philosophie'
    : 'CAPES externe de philosophie' + (annee === '2026' ? ' · Bac +' + niveau : '');
  return `<p>${titre}<br>${rapport.pages} pages</p>
    <a class="action" href="#${routeRapport(niveau, annee)}">Lire la fiche synthétique</a>
    ${lienPDF(niveau, 1, 'Ouvrir le PDF original', 'secondaire', annee)}`;
}

function liensAttendus(niveau, annee) {
  return rapportConcours(niveau, annee).epreuves.map((epreuve, index) =>
    retour(routeRapport(niveau, annee, index + 1), epreuve.titre)).join('');
}

function exercices(segment, niveau) {
  const boutons = [['bac','Baccalauréat'],['capes','CAPES'],['agregation','Agrégation'],['corpus','Corpus'],['depot','Dépôt']]
    .map(([k,t]) => choix(t, segment === k, 'exercices/' + k)).join('');
  if (segment === 'depot') {
    return `<h1>Dépôt de copies</h1><div class="onglets" aria-label="Exercices">${boutons}</div>${depot()}`;
  }
  if (segment === 'corpus') {
    const documents = corpusExercices.map(([titre, chemin]) => `<li>${docBac(encodeURI(chemin), proteger(titre))}</li>`).join('');
    return `<h1>Corpus de textes</h1><div class="onglets" aria-label="Exercices">${boutons}</div>
      <section class="carte">${documents ? '<ul>' + documents + '</ul>' : '<p>Aucun corpus PDF ajouté pour le moment.</p>'}</section>`;
  }
  const modalites = segment === 'bac' ? '' : ressourcesMethodes.modalites[niveau];
  const methodes = `<details class="methodologie"><summary>Méthodologie</summary>
    <div class="carte methode-contenu"><h2>Repères de méthode${modalites ? ' et modalités' : ''}</h2>
    <h3>Dissertation</h3>${ressourcesMethodes.dissertation}
    ${modalites ? `<h3>Modalités des épreuves</h3>${modalites}` : ''}</div></details>`;
  let corps;
  if (segment === 'bac') {
    corps = accueilBac(niveau);
  } else {
    const agreg = segment === 'agregation';
    const annees = agreg || niveau === '5' ? [2026, ...annalesConcours[segment].map(session => session.annee)] : [2026];
    const voies = agreg ? '' : `<div class="voies" aria-label="Voie du CAPES externe">${['5','3'].map(n =>
      choix('Bac +' + n, niveau === n, 'exercices/capes/' + n)).join('')}</div>`;
    corps = `${voies}<div class="cartes"><section class="carte selection"><h2>Rapport du jury</h2>
        ${annees.length > 1 ? `<label for="annee-rapport">Année
          <select id="annee-rapport" data-niveau="${niveau}">${annees.map(annee =>
            `<option value="${annee}">${annee}</option>`).join('')}</select></label>` : '<small>SESSION 2026</small>'}
        <div id="contenu-rapport" aria-live="polite">${contenuCarteRapport(niveau, '2026')}</div></section>
      <section class="carte"><h2>Attendus des épreuves</h2>
      <div class="liens" id="liens-attendus">${liensAttendus(niveau, '2026')}</div></section>
      <section class="carte sujets-concours"><h2>Sujets et exercices</h2>
      ${annees.length > 1 ? `<label class="annee-concours" for="annee-concours">Année
        <select id="annee-concours" data-niveau="${niveau}">
          ${annees.map(annee => `<option value="${annee}">${annee}</option>`).join('')}
        </select></label>` : '<small>SESSION 2026</small>'}
      <div id="sujets-concours" aria-live="polite">${sujetsConcours(niveau, '2026')}</div></section></div>`;
  }
  return `<h1>S’entraîner,<br><em>épreuve par épreuve</em></h1>
    <div class="onglets" aria-label="Examen ou concours">${boutons}</div>${segment === 'agregation' ? entrainementMarx() : ''}${corps}${methodes}`;
}

function synthese(niveau, annee = '2026') {
  const rapport = rapportConcours(niveau, annee);
  const agreg = niveau === 'agregation';
  const titre = agreg ? 'Agrégation externe' : 'CAPES externe' + (annee === '2026' ? ' bac +' + niveau : '');
  const lien = agreg ? 'exercices/agregation' : 'exercices/capes/' + niveau;
  return `${retour(lien, 'Exercices / ' + titre)}
    <div class="titre-rapport"><div><small>SESSION ${annee} · FICHE SYNTHÉTIQUE</small>
    <h1>${titre}</h1></div>${lienPDF(niveau,1,'Ouvrir le PDF original','action',annee)}</div>
    <div class="rapport"><aside class="sommaire"><h2>Dans cette fiche</h2>${rapport.epreuves.map((e,i) =>
      retour(routeRapport(niveau, annee, i+1), e.titre)).join('')}</aside>
    <div>${rapport.bilan ? `<section class="epreuve"><h2>Bilan de la session</h2><p>${rapport.bilan}</p><p><a href="${rapport.source}" target="_blank" rel="noopener">Rapport officiel en ligne</a></p></section>` : ''}
    ${rapport.epreuves.map((e,i) => `<article class="epreuve" id="epreuve-${i+1}" tabindex="-1">
      <small>${e.phase.toUpperCase()}${e.format ? ' · ' + e.format : ''}</small><h2>${e.titre}</h2><p class="donnant">${e.sujet}</p>
      <h3>Ce que le jury attend</h3><p>${e.attendus}</p>
      <h3>Erreurs relevées</h3><p>${e.erreurs}</p>
      ${[
        ['Traitement du sujet', e.traitement],
        [e.phase === 'Oral' ? 'Exemple de prestation réussie' : 'Exemple d’élément de copie réussi', e.reussite],
        [e.phase === 'Oral' ? 'Exemple de difficulté à l’oral' : 'Exemple d’élément de copie insuffisant', e.ecueil]
      ].filter(([, exemple]) => exemple).map(([titre, [page, pages, texte]]) =>
        `<h3>${titre}</h3><p>${texte} ${lienPDF(niveau, page, 'Rapport, p. ' + pages, '', annee)}</p>`).join('')}
      <h3>Pages à relire</h3><div class="pages">${e.sources.map(([page,t]) => lienPDF(niveau,page,'p. ' + t,'',annee)).join('')}</div>
      </article>`).join('')}</div></div>`;
}

const articlesVisualisation = [
  {
    id: 'le-monde-autour-du-je',
    titre: 'Le monde autour du « je »',
    resume: 'Deux personnes agissent dans un même monde. Comment chacune le perçoit-elle, et que voit-on quand on observe les deux ensemble ?',
    rendre: visualisationDuJe,
    initialiser: () => animerVisualisation()
  }
];

function visualisation() {
  return `<div class="intro"><div><h1>Visualisation</h1></div></div>
    <ul class="visualisation-grille">
      ${articlesVisualisation.map(article => `<li><a href="#visualisation/${article.id}">
        <h2>${article.titre}</h2><p>${article.resume}</p>
      </a></li>`).join('')}
    </ul>`;
}

function visualisationDuJe() {
  return `${retour('visualisation', 'Visualisation')}
    <article class="visualisation" aria-labelledby="titre-puits">
      <h1 id="titre-puits">Le monde autour du « je »</h1>
      <fieldset class="visualisation-perspectives">
        <legend>Point de vue</legend>
        <label><input type="radio" name="perspective-je" value="bleu" checked> Je</label>
        <label><input type="radio" name="perspective-je" value="rouge"> Autrui</label>
        <label><input type="radio" name="perspective-je" value="objectif"> Plan « objectif »</label>
      </fieldset>
      <figure class="visualisation-figure">
        <svg viewBox="0 0 640 350" aria-hidden="true" focusable="false">
          <g class="visualisation-surface"></g>
          <g class="visualisation-je visualisation-je-bleu"><circle r="7"></circle><text y="28" text-anchor="middle"></text></g>
          <g class="visualisation-je visualisation-je-rouge"><circle r="7"></circle><text y="28" text-anchor="middle"></text></g>
        </svg>
        <figcaption id="visualisation-etape" role="status" aria-atomic="true"></figcaption>
      </figure>
      <div class="visualisation-commandes">
        <button type="button" id="visualisation-action">Faire une action</button>
        <button type="button" id="visualisation-recommencer">Recommencer</button>
      </div>
      <div class="visualisation-lecture">
        <h2>Pourquoi le plan se courbe</h2>
        <p>Dans <em>Matière et mémoire</em>, Bergson part d’un ensemble d’images qui agissent les unes sur les autres. Notre corps est l’une de ces images. Il reçoit des sollicitations et peut y répondre de plusieurs manières. Ce que nous percevons dépend alors de nos possibilités d’action. Dans une rue, un cycliste remarque une ouverture dans le trafic là où un piéton à la recherche d’un abri remarquera d’abord un porche. La rue est la même, mais les rapports qui comptent varient avec la situation.</p>
        <p>Deleuze reprend cette idée dans son cours sur le cinéma du 5 janvier 1982 et dans le chapitre IV de <em>Cinéma 1</em>. Il appelle « centre d’indétermination » ce point à partir duquel les images s’ordonnent selon les réponses possibles. Il décrit ce changement de point de vue par une courbure du monde autour du centre. Les rapports entre les images continuent d’exister en même temps que les rapports perçus depuis ce centre.</p>
        <h2>Du point de vue singulier au risque d’égocentrisme</h2>
        <p>Chaque clic propose une expérience de pensée. Supposons que nos actions successives renforcent une même manière de prêter attention aux choses. La surface entière se déforme alors et ses anneaux se resserrent progressivement. La profondeur figure le poids croissant de ce point de vue. Le nombre de paliers et leur accumulation relèvent de la mise en scène du schéma.</p>
        <p>L’individualité désigne ici la singularité d’une perspective située, liée à ce qu’un corps peut faire. Le risque d’égocentrisme apparaît lorsqu’on prend ses propres possibilités d’action pour la mesure de ce qui importe à tous. Même les événements périphériques se lisent alors en fonction du « je ». On peut se demander ce que verrait un autre centre placé sur la même surface.</p>
        <h2>Deux centres dans un même monde</h2>
        <p>Au départ, l’un des points porte la légende « Je », l’autre « Autrui ». Les gestes de l’autre prennent sens depuis la situation du premier. Sélectionne « Autrui » pour prendre son point de vue. Il devient « Je » et le premier devient « Autrui ». Les couleurs permettent de suivre chaque personne quand les rôles s’inversent.</p>
        <p>Le plan « objectif » représente les deux personnes dans un même repère. Chacune se rapproche de l’autre et la surface se creuse autour des deux centres. Ce rapprochement spatial figure une influence réciproque. La symétrie du dessin est un choix du modèle. Dans une rencontre réelle, l’attention et l’influence peuvent être inégales.</p>
        <h2>Références</h2>
        <ul>
          <li>Henri Bergson, <em>Matière et mémoire</em> (1896), <a href="https://fr.wikisource.org/wiki/Mati%C3%A8re_et_M%C3%A9moire/Chapitre_I">chapitre I, sur la sélection des images et le rôle du corps</a>.</li>
          <li>Gilles Deleuze, <a href="https://www.webdeleuze.com/textes/70">cours sur le cinéma, séance du 5 janvier 1982</a>.</li>
          <li>Gilles Deleuze, <a href="https://agorha.inha.fr/ark:/54721/e72b0e8f-45d6-4a46-90c8-40d29b8cf768"><em>Cinéma 1. L’image-mouvement</em></a>, Minuit, 1983, chapitre IV, deuxième commentaire de Bergson.</li>
        </ul>
      </div>
    </article>`;
}
