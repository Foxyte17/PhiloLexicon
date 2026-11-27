// Les noms et les textes proviennent des fichiers de données locaux.
function point(p) {
  const supplement = p.aussi ? ` et ${branches[p.aussi]}` : '';
  return `<a class="point ${p.br}" href="#${p.id}" aria-label="${nom(p)}, ${branches[p.br]}${supplement}">
    <i class="disque taille-${p.s} ${p.aussi ? 'double' : ''}" aria-hidden="true"></i><span>${p.n}</span></a>`;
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
  cynisme: 'Cynisme',
  romantisme: 'Romantisme',
  communisme: 'Communisme',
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
  confucianisme: 'Confucianisme',
  taoisme: 'Taoïsme',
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
      secondaires.get(noms).push(point(p));
    }
  }
  const cadres = [...secondaires].sort(([a], [b]) => a.localeCompare(b, 'fr')).map(([noms, liens]) =>
    `<span class="ecole imbriquee"><small class="nom-ecole">${noms}</small><span class="points">${liens.join('')}</span></span>`).join('');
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
      return cle ? `<span class="ecole ${cle}"><small class="nom-ecole"${departAtomiste ? ' data-atomisme-depart' : ''}>${nomEcole(cle)}</small><span class="points">${points}</span></span>` : points;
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
    ['auteurs-romains', '', [['ciceron']]]
  ] },
  { titre: 'Époque impériale et Antiquité tardive', lignes: [
    ['stoicisme', 'Stoïcisme impérial', [['senque'], ['epictete'], ['marc-aurele']]],
    ['scepticisme', 'Pyrrhonisme', [['sextus-empiricus']]],
    ['platonisme', 'Néoplatonisme', [['plotin'], ['hypatie']]]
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
        return `<li${id === 'aristote' ? ' class="metro-bifurcation"' : ''}>
          ${p ? point(p) : `<span>${repere}</span>`}
          ${detail ? `<small>${detail}</small>` : ''}</li>`;
      }).join('');
      if (!arrets) return '';
      return `<div class="metro-ligne ${courant}">${nom ? `<strong${{
        'Épicurisme': ' data-atomisme-arrivee',
        'Stoïcisme ancien': ' data-stoicisme-depart',
        'Stoïcisme impérial': ' data-stoicisme-arrivee'
      }[nom] || ''}>${nom}</strong>` : ''}<ul>${arrets}</ul></div>`;
    }).join('');
    if (!groupes) return '';
    return `<section class="metro-periode"><h4>${titre}</h4><div class="metro-lignes">${groupes}</div></section>`;
  }).join('');
  return `<div class="metro" role="group" aria-label="Courants de l’Antiquité occidentale, avec la continuité du stoïcisme ancien au stoïcisme impérial">
    <div class="heritage-stoicien" aria-hidden="true"><i></i><i></i><i></i></div>${periodes}</div>
    ${pointsCadres(liste.filter(p => !ids.has(p.id)))}`;
}

const parcoursAntiques = [
  { courant: 'bouddhisme', titre: 'Du bouddhisme ancien à l’École du Milieu', etapes: [
    { titre: 'Bouddhisme ancien', ids: ['bouddha'] },
    { titre: 'École du Milieu · Madhyamaka', ids: ['nagarjuna'] }
  ] }
];

function cadresAntiques(liste) {
  const disponibles = new Map(liste.map(p => [p.id, p]));
  const regroupes = new Set();
  const cadres = [];
  for (const { courant, titre, etapes } of parcoursAntiques) {
    const ids = etapes.flatMap(etape => etape.ids || []);
    if (!ids.every(id => disponibles.has(id) && !regroupes.has(id))) continue;
    ids.forEach(id => regroupes.add(id));
    const contenu = etapes.map(etape => {
      const points = (etape.ids || []).map(id => {
        const p = disponibles.get(id);
        return pointsEcole(p.ecole, [p]);
      }).join('');
      return `<div class="etape-courant"><strong>${etape.titre}</strong>
        ${points ? `<div class="points">${points}</div>` : ''}</div>`;
    }).join('<span class="fleche-courant" aria-hidden="true">↓</span>');
    cadres.push(`<div class="ecole continuite ${courant}"><small class="nom-ecole">${titre}</small>${contenu}</div>`);
  }
  return cadres.join('') + pointsCadres(liste.filter(p => !regroupes.has(p.id)));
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

function frise() {
  const bandes = Object.entries(periodes).map(([id, periode]) => {
    const fiches = philosophes.filter(p => p.periode === id && (!femmesUniquement || p.f));
    if (!fiches.length) return '';
    const cadres = Object.entries(branches).map(([br, titre]) => {
      const liste = fiches.filter(p => p.br === br);
      if (!liste.length) return '';
      const points = id === 'antiquite' && !femmesUniquement
        ? (br === 'occident' ? ligneAntiquite(liste) : cadresAntiques(liste))
        : pointsCadres(liste);
      return `<section class="frise-branche ${br}${liste.length >= 6 ? ' branche-dense' : ''}">
        <h3>${titre}</h3>
        <div class="points">${points}</div></section>`;
    }).join('');
    const entete = id === 'avant' ? periode.titre : `<a href="#philosophes/${id}">${periode.titre}</a>`;
    return `<section class="frise-periode ${id}"><div class="frise-entete">
      <h2>${entete}</h2><small class="dates-periode">${periode.dates}</small></div>
      ${id === 'antiquite' ? cartesAntiques() : ''}
      <div class="frise-branches">${cadres}</div></section>`;
  }).join('');
  return `<section class="intro">
    <p>Sélectionnez un philosophe pour ouvrir sa fiche.</p>
    <a class="dossier" href="#exercices"><span class="livre" aria-hidden="true"><b>Φ</b></span>
      <span><small>CAPES EXTERNE · 2026</small><strong>Rapports du jury</strong><span class="sous-dossier">Bac +5 et bac +3</span></span></a>
    </section>
    <div class="legende"><span class="cle-point" aria-hidden="true"><i></i><i></i><i></i></span> Taille des points selon l’importance retenue dans la frise
    <span class="anneau" aria-hidden="true"></span> Auteur lié à deux traditions
    <span class="fleche-courant" aria-hidden="true">↓</span> Continuité ou reprise d’un courant
    ${femmesUniquement ? '' : '<span class="fleche-courant fleche-atomiste" aria-hidden="true">↳</span> Héritage atomiste'}</div>
    <section class="frise" aria-label="Philosophes par période et tradition">
      <div class="frise-commandes"><button id="femmes" type="button" class="filtre-femmes" aria-label="Femmes uniquement" title="Femmes uniquement" aria-pressed="${femmesUniquement}">&#9792;</button></div>
      <div class="frise-bandes">${femmesUniquement ? '' : '<div class="heritage-atomiste" aria-hidden="true"><i></i><i></i><i></i></div>'}${bandes}</div>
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

function fiche(p) {
  const concepts = p.concepts.map(k => retour('lexique/' + k, lexique[k])).join(' ');
  const liens = (relations[p.id] || []).map(k => retour(k, nom(parId[k]))).join(' · ');
  const concours = p.id === 'hegel' ? lienPDF('5', 19, 'Le texte de Hegel à l’écrit du bac +5 (p. 19)')
    : p.id === 'kant' ? lienPDF('3', 65, 'Kant dans un entretien de la session 2026 (p. 65)') : '';
  return `${retour('philosophes', 'Tous les philosophes')}
    <div class="etiquettes">${badge(p.br, branches[p.br])} ${p.aussi ? badge(p.aussi, branches[p.aussi]) : ''} ${badge('', periodes[p.periode].titre)}</div>
    <h1>${nom(p)}</h1>${p.dates ? `<p class="dates">${p.dates}</p>` : ''}
    <div class="colonnes"><div>${Object.entries(p.rubriques || {'Repères biographiques':'','Idées essentielles':'','Œuvres majeures':''}).map(([t, contenu]) => rubrique(t, contenu)).join('')}</div>
    <aside>${rubrique('Concepts du lexique', concepts)}${rubrique('Relations', liens)}
    ${concours ? rubrique('Pour le CAPES', concours) : ''}${coursAntiques(p.id)}
    ${p.source ? rubrique('Repère bibliographique', `<a href="${p.source}" target="_blank" rel="noopener">Stanford Encyclopedia of Philosophy · Maïmonide et la pensée islamique</a>`) : ''}
    ${p.sources ? rubrique('Sources', p.sources.map(([titre, url]) => `<a href="${url}" target="_blank" rel="noopener">${titre}</a>`).join(' · ')) : ''}</aside></div>`;
}

function repertoire(type, id, lettre = '') {
  const vocabulaire = type === 'lexique';
  const titre = vocabulaire ? 'Lexique' : 'Courants';
  const termes = vocabulaire ? lexique : courants;
  if (id) {
    const auteurs = vocabulaire ? philosophes.filter(p => p.concepts.includes(id)) : [];
    return `${retour(type, titre)}<h1>${termes[id]}</h1>
      <div class="colonne-lecture">${rubrique(vocabulaire ? 'Définition' : 'Repères', vocabulaire ? (definitions[id] || '') : '')}
      ${auteurs.length ? rubrique('Philosophes associés', auteurs.map(p => retour(p.id, nom(p))).join(' · ')) : ''}</div>`;
  }
  const entrees = Object.entries(termes).sort((a,b) => a[1].localeCompare(b[1], 'fr'));
  if (!vocabulaire) return `<h1>${titre}</h1><div class="repertoire">${entrees.map(([k,t]) => `<a href="#${type}/${k}">${t}</a>`).join('')}</div>`;
  const presentes = new Set(entrees.map(([,t]) => normaliser(t)[0].toUpperCase()));
  const abecedaire = `<nav class="abecedaire" aria-label="Abécédaire du lexique">
    <a href="#lexique" ${lettre ? '' : 'aria-current="page"'}>Tout</a>
    ${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l => presentes.has(l)
      ? `<a href="#lexique/lettre/${l}" ${lettre === l ? 'aria-current="page"' : ''}>${l}</a>`
      : `<span class="lettre-vide" aria-disabled="true">${l}</span>`).join('')}</nav>`;
  const visibles = lettre ? entrees.filter(([,t]) => normaliser(t)[0].toUpperCase() === lettre) : entrees;
  return `<h1>${titre}</h1>${abecedaire}<div class="repertoire ${lettre ? '' : 'repertoire-tout'}">${visibles.map(([k,t]) => `<a href="#${type}/${k}">${t}</a>`).join('')}</div>`;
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
  const boutons = [['bac','Baccalauréat'],['capes','CAPES'],['agregation','Agrégation']]
    .map(([k,t]) => choix(t, segment === k, 'exercices/' + k)).join('');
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
    <div class="onglets" aria-label="Examen ou concours">${boutons}</div>${corps}${methodes}`;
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
