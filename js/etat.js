// Les identifiants servent aussi aux adresses des fiches.
let femmesUniquement = false; // filtre de la frise : ne montrer que les fiches marquées f: true
const parId = Object.fromEntries(philosophes.map(p => [p.id, p]));
const nom = p => p.nom || p.n;
const parNom = (a, b) => nom(a).localeCompare(nom(b), 'fr');
const normaliser = texte => texte.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr');
const choix = (texte, actuel, lien) => `<a class="choix" href="#${lien}" ${actuel ? 'aria-current="page"' : ''}>${texte}</a>`;
const retour = (lien, texte) => `<a class="retour" href="#${lien}">${texte}</a>`;
const rapportConcours = (niveau, annee) => annee === '2026' ? rapports[niveau] : rapportsArchives[niveau]?.[annee];
const routeRapport = (niveau, annee, numero) => 'rapport/' + niveau + (annee === '2026' ? '' : '/' + annee) + (numero ? '/' + numero : '');
const pdf = (niveau, annee) => annee !== '2026'
  ? `ressources/rapports/${niveau === 'agregation' ? 'agregation' : 'capes'}-externe-${annee}.pdf`
  : niveau === 'agregation' ? 'ressources/rapports/agregation-externe-2026.pdf' : `ressources/rapports/capes-bac-${niveau}-2026.pdf`;
const lienPDF = (niveau, page, texte, classe = '', annee = '2026') =>
  `<a class="${classe}" href="${pdf(niveau, annee)}#page=${page}" target="_blank" rel="noopener">${texte}</a>`;
const aRediger = '<p class="vide">[À rédiger]</p>';
const badge = (id, texte) => `<span class="badge ${id}">${texte}</span>`;

const cleModifications = 'philolexicon-modifications-v1';
const modificationsVides = () => ({version:1, fiches:{}, relations:{}, lexique:{}, courants:{}});
const rubriquesInitiales = p => p.rubriques || {'Repères biographiques':'','Idées essentielles':'','Œuvres majeures':''};
const identifiantEdition = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function nettoyerTexteEdition(html) {
  const brouillon = document.createElement('template');
  brouillon.innerHTML = html;
  const balises = new Set('P DIV BR EM STRONG I B U UL OL LI BLOCKQUOTE H3 H4 SUB SUP A TABLE CAPTION THEAD TBODY TFOOT TR TH TD DL DT DD'.split(' '));
  for (const element of brouillon.content.querySelectorAll('*')) {
    if (['SCRIPT','STYLE','SVG','MATH','IFRAME','OBJECT','EMBED','TEMPLATE'].includes(element.tagName)) {
      element.remove();
      continue;
    }
    const href = element.getAttribute('href') || '';
    for (const attribut of [...element.attributes]) element.removeAttribute(attribut.name);
    if (!balises.has(element.tagName)) {
      element.replaceWith(...element.childNodes);
    } else if (element.tagName === 'A' && /^(https?:\/\/|#[a-z0-9]|ressources\/)/i.test(href)) {
      element.setAttribute('href', href);
      if (/^(https?:\/\/|ressources\/)/i.test(href)) {
        element.setAttribute('target', '_blank');
        element.setAttribute('rel', 'noopener');
      }
    }
  }
  return brouillon.content.textContent.trim() ? brouillon.innerHTML : '';
}

function verifierModifications(donnees) {
  const objet = v => v && typeof v === 'object' && !Array.isArray(v);
  if (!objet(donnees) || donnees.version !== 1 || !['fiches','relations','lexique'].every(k => objet(donnees[k])) ||
    (Object.hasOwn(donnees,'courants') && !objet(donnees.courants))) {
    throw new Error('Ce fichier ne contient pas une sauvegarde Philolexicon valide.');
  }
  const copie = modificationsVides();
  for (const [id, valeur] of Object.entries(donnees.lexique)) {
    if (!identifiantEdition.test(id) || !objet(valeur) || typeof valeur.titre !== 'string' ||
      !valeur.titre.trim() || typeof valeur.definition !== 'string') throw new Error('Une entrée du lexique est invalide.');
    copie.lexique[id] = {titre:valeur.titre.trim(), definition:nettoyerTexteEdition(valeur.definition)};
  }
  const idsValides = (liste, existe) => Array.isArray(liste) && liste.every(id => typeof id === 'string' && existe(id));
  for (const [id, valeur] of Object.entries(donnees.fiches)) {
    if (!Object.hasOwn(parId,id) || !objet(valeur) || !objet(valeur.rubriques) ||
      !idsValides(valeur.concepts, k => Object.hasOwn(lexique,k) || Object.hasOwn(copie.lexique,k))) {
      throw new Error('Une fiche de la sauvegarde est invalide ou absente de ce site.');
    }
    const rubriques = Object.entries(valeur.rubriques);
    if (rubriques.some(([titre, html]) => !titre.trim() || typeof html !== 'string')) throw new Error('Une rubrique est invalide.');
    copie.fiches[id] = {rubriques:Object.fromEntries(rubriques.map(([titre, html]) => [titre, nettoyerTexteEdition(html)])),
      concepts:[...new Set(valeur.concepts)]};
  }
  for (const [id, liste] of Object.entries(donnees.relations)) {
    if (!Object.hasOwn(parId,id) || !idsValides(liste, k => k !== id && Object.hasOwn(parId,k))) {
      throw new Error('Une relation de la sauvegarde est invalide ou absente de ce site.');
    }
    copie.relations[id] = [...new Set(liste)];
  }

  for (const [id, valeur] of Object.entries(donnees.courants ?? {})) {
    if (!Object.hasOwn(courants,id) || !objet(valeur) || typeof valeur.titre !== 'string' ||
      !valeur.titre.trim() || typeof valeur.reperes !== 'string' ||
      (Object.hasOwn(valeur,'representants') && !idsValides(valeur.representants, k => Object.hasOwn(parId,k)))) {
      throw new Error('Une fiche de courant de la sauvegarde est invalide.');
    }
    const courant = {titre:valeur.titre.trim(), reperes:nettoyerTexteEdition(valeur.reperes)};
    if (Object.hasOwn(valeur,'representants')) courant.representants = [...new Set(valeur.representants)];
    copie.courants[id] = courant;
  }
  return copie;
}

let modifications = modificationsVides();
let erreurLectureEdition = '';
try {
  const sauvegarde = localStorage.getItem(cleModifications);
  if (sauvegarde) modifications = verifierModifications(JSON.parse(sauvegarde));
} catch {
  erreurLectureEdition = 'La sauvegarde locale n’a pas pu être lue. Importe une sauvegarde avant de reprendre tes modifications.';
}

function enregistrerModifications(prochaines) {
  const validees = verifierModifications(prochaines);
  localStorage.setItem(cleModifications, JSON.stringify(validees));
  modifications = validees;
  erreurLectureEdition = '';
}

const rubriquesFiche = p => modifications.fiches[p.id]?.rubriques || rubriquesInitiales(p);
const conceptsFiche = p => modifications.fiches[p.id]?.concepts || p.concepts;
const relationsFiche = (id, etat = modifications) => etat.relations[id] || relations[id] || [];
const termesLexique = () => ({...lexique, ...Object.fromEntries(Object.entries(modifications.lexique).map(([k, v]) => [k, v.titre]))});
const definitionLexique = id => Object.hasOwn(modifications.lexique,id) ? modifications.lexique[id].definition : definitions[id] || '';


function representantsCourantOrigine(id) {
  const notice = noticesCourants[id];
  return notice ? philosophes.filter(p => notice.ecoles.includes(p.ecole) && (!notice.periode || p.periode === notice.periode))
    .map(p => p.id) : [];
}

const termesCourants = () => ({...courants, ...Object.fromEntries(Object.entries(modifications.courants).map(([id, v]) => [id, v.titre]))});
const reperesCourant = id => modifications.courants[id]?.reperes ?? noticesCourants[id]?.reperes ?? '';
const representantsCourant = id => (modifications.courants[id]?.representants ?? representantsCourantOrigine(id)).map(k => parId[k]);

// Corpus distincts des annales. Chaque entrée associe un titre au chemin de son PDF local.
const corpusExercices = [];
