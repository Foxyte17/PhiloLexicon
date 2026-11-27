// Les notions filtrent selon le programme. Seuls les textes ont une voie de passage identifiée.
const voiesBac = {generale: 'Terminale générale', techno: 'Terminale technologique', hlp: 'Spécialité HLP'};
const notionsTechno = ['art', 'justice', 'liberte', 'nature', 'religion', 'technique', 'verite'];
const notionsDe = voie => voie === 'techno' ? notionsTechno : Object.keys(notionsBac);
const recueils = {dissert:'ressources/documents/dissertations-1996-2025.pdf', textes:'ressources/documents/textes-1996-2026.pdf'};
const proteger = texte => texte.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const docBac = (chemin, libelle, page=1) =>
  `<a href="${chemin}#page=${page}" target="_blank" rel="noopener">${libelle}</a>`;
const accesRecueils = () => `<details class="recueils"><summary>Recueils complets</summary>
  <p>Paul Hamel · Académie de Montpellier</p>
  ${docBac(recueils.dissert,'Dissertations · 1996-2025')}<br>${docBac(recueils.textes,'Explications de texte · 1996-2026')}</details>`;

function selectNotion(voie, selection='') {
  const opts = notionsDe(voie).map(id => `<option value="${id}" ${selection===id?'selected':''}>${notionsBac[id]}</option>`);
  return `<label class="notion-select">Notion du programme<select id="notion-bac" data-voie="${voie}">
    <option value="" disabled hidden ${selection?'':'selected'}>Choisir une notion</option>${opts.join('')}</select></label>`;
}

function programmeHLP() {
  const niveaux = [
    ['Première','hlp-premiere',[
      ['Les pouvoirs de la parole','L’art de la parole · L’autorité de la parole · Les séductions de la parole'],
      ['Les représentations du monde','Découverte du monde et pluralité des cultures · Décrire, figurer, imaginer · L’homme et l’animal']]],
    ['Terminale','hlp-terminale',[
      ['La recherche de soi','Éducation, transmission et émancipation · Les expressions de la sensibilité · Les métamorphoses du moi'],
      ['L’Humanité en question','Création, continuités et ruptures · Histoire et violence · L’humain et ses limites']]]
  ];
  return `<h2>Humanités, littérature et philosophie</h2><div class="hlp">${niveaux.map(([classe,fichier,semestres]) =>
    `<section class="carte"><h2>${classe}</h2>${semestres.map(([titre,axes],i) =>
    `<section><small>Semestre ${i+1}</small><h3>${titre}</h3><p>${axes}</p></section>`).join('')}
    ${docBac('ressources/documents/'+fichier+'.pdf','Programme de '+classe.toLowerCase()+' (PDF)')}</section>`).join('')}</div>`;
}

function reperesTerminale(voie) {
  const groupes = [
    [['Absolu','absolu'],['relatif','relatif']],
    [['Abstrait','abstrait'],['concret','concret']],
    [['En acte','en-acte'],['en puissance','en-puissance']],
    [['Analyse','analyse'],['synthèse','synthese']],
    [['Concept','concept'],['image','image'],['métaphore','metaphore']],
    [['Contingent','contingent'],['nécessaire','necessaire']],
    [['Croire','croire'],['savoir','savoir']],
    [['Essentiel','essentiel'],['accidentel','accidentel']],
    [['Exemple','exemple'],['preuve','preuve']],
    [['Expliquer','expliquer'],['comprendre','comprendre']],
    [['En fait','en-fait'],['en droit','en-droit']],
    [['Formel','formel'],['matériel','materiel']],
    [['Genre','genre'],['espèce','espece'],['individu','individu']],
    [['Hypothèse','hypothese'],['conséquence','consequence'],['conclusion','conclusion']],
    [['Idéal','ideal'],['réel','reel']],
    [['Identité','identite'],['égalité','egalite'],['différence','difference']],
    [['Impossible','impossible'],['possible','possible']],
    [['Intuitif','intuitif'],['discursif','discursif']],
    [['Légal','legal'],['légitime','legitime']],
    [['Médiat','mediat'],['immédiat','immediat']],
    [['Objectif','objectif'],['subjectif','subjectif'],['intersubjectif','intersubjectif']],
    [['Obligation','obligation'],['contrainte','contrainte']],
    [['Origine','origine'],['fondement','fondement']],
    [['Persuader','persuader'],['convaincre','convaincre']],
    [['Principe','principe'],['cause','cause'],['fin','fin']],
    [['Public','public'],['privé','prive']],
    [['Ressemblance','ressemblance'],['analogie','analogie']],
    [['Théorie','theorie'],['pratique','pratique']],
    [['Transcendant','transcendant'],['immanent','immanent']],
    [['Universel','universel'],['général','general'],['particulier','particulier'],['singulier','singulier']],
    [['Vrai','vrai'],['probable','probable'],['certain','certain']]
  ];
  return `<section class="carte"><h2>Repères du programme de ${voiesBac[voie].toLowerCase()}</h2>
    <p class="note-bac">Clique sur un mot pour ouvrir son entrée dans le lexique.</p>
    <ul class="liste-reperes">${groupes.map(groupe => `<li>${groupe.map(([texte,id]) => `<a href="#lexique/${id}">${texte}</a>`).join(' / ')}</li>`).join('')}</ul></section>`;
}

function accueilBac(voie) {
  const programmes = Object.entries(voiesBac).map(([k,t]) => choix(t,k===voie,'exercices/bac/'+k)).join('');
  const navigation = `<nav class="voies bac-voies" aria-label="Enseignement du baccalauréat">${programmes}</nav>`;
  if (voie==='hlp') return navigation+programmeHLP();
  const programme = voie==='techno'
    ? '<a href="https://cache.media.education.gouv.fr/file/SPE8_MENJ_25_7_2019/16/1/spe238_annexe2_1159161.pdf" target="_blank" rel="noopener">Programme officiel de la voie technologique (en ligne)</a>'
    : docBac('ressources/documents/philosophie-generale.pdf','Programme officiel de la voie générale (PDF)',4);
  return `${navigation}<div class="programme-bac"><section class="carte banque-entree"><h2>Sujets par notion</h2>
    <p>Choisis une des ${notionsDe(voie).length} notions pour consulter les dissertations et les explications de texte qui lui sont associées.</p>
    ${selectNotion(voie)}<p class="reference-bac">${programme}</p></section>${reperesTerminale(voie)}</div>${accesRecueils()}<details class="recueils"><summary>Programme de terminale · planches du vault</summary>${ressourcesMethodes.programme}</details>`;
}

function lignesTextes(liste) {
  return liste.length ? `<ul class="liste-annales grille-textes-bac">${liste.map(texte =>
    `<li><strong>${proteger(texte.a)}</strong>
      <p>${texte.oeuvre ? proteger(texte.oeuvre) : 'Annales du baccalauréat · Session ' + texte.annee}</p>
      ${docBac(recueils.textes,'Texte p. '+texte.page,texte.page)}</li>`).join('')}</ul>`
    : '<p>Aucun texte indexé pour cette voie et cette notion.</p>';
}

function sujetsNotion(voie,id) {
  const ds=dissertBac[id];
  const textes=textesBac.filter(t=>t.notions.includes(id));
  const membres=textes.filter(t=>t.voie===voie);
  const autres=textes.filter(t=>t.voie!==voie);
  const autreVoie=voie==='techno'?'generale':'techno';
  return `${retour('exercices/bac/'+voie,'Baccalauréat / '+voiesBac[voie])}
    <div class="entete-notion"><h1>${notionsBac[id]}</h1>${selectNotion(voie,id)}</div>
    <details class="resultats textes-notion"><summary>Explication de texte : ${voiesBac[voie].toLowerCase()} <small>${membres.length}</small></summary>${lignesTextes(membres)}</details>
    <details class="resultats textes-notion"><summary>Explication de texte : ${voiesBac[autreVoie].toLowerCase()} <small>${autres.length}</small></summary>${lignesTextes(autres)}</details>
    <details class="resultats" open><summary>Dissertations <small>${ds.length}</small></summary>
      <p class="note-bac">1996-2025 · Banque commune aux deux voies. Le recueil indique les notions associées à chaque sujet, sans préciser sa série d’origine.</p>
      <ul class="liste-annales">${ds.map(([q,pg]) => `<li><span>${proteger(q)}</span>${docBac(recueils.dissert,'p. '+pg,pg)}</li>`).join('')}</ul></details>${accesRecueils()}`;
}
