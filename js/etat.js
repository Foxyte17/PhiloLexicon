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
