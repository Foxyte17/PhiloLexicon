const contenu = document.getElementById('contenu');
const boutonTheme = document.getElementById('theme');

function definirTheme(sombre) {
  document.documentElement.dataset.theme = sombre ? 'sombre' : 'clair';
  boutonTheme.setAttribute('aria-pressed', String(sombre));
}
let sombre = false;
try { sombre = localStorage.getItem('philolexicon-theme') === 'sombre'; } catch {}
definirTheme(sombre);
boutonTheme.addEventListener('click', () => {
  sombre = !sombre;
  definirTheme(sombre);
  try { localStorage.setItem('philolexicon-theme', sombre ? 'sombre' : 'clair'); } catch {}
});

function filtrerIndex() {
  const recherche = document.getElementById('recherche');
  if (!recherche) return;
  const texte = normaliser(recherche.value.trim());
  let compte = 0;
  for (const lien of contenu.querySelectorAll('[data-nom]')) {
    lien.hidden = !normaliser(lien.dataset.nom).includes(texte);
    if (!lien.hidden) compte++;
  }
  document.getElementById('compte').textContent = compte
    ? compte + (compte > 1 ? ' philosophes' : ' philosophe') : 'Aucun philosophe pour cette recherche.';
}

function tracerHeritageAtomiste() {
  tracerHeritage('atomiste', 'atomisme', 5, 6);
  tracerHeritage('stoicien', 'stoicisme', 3, 3);
}

function tracerHeritage(classe, courant, margeDepart, margeArrivee) {
  const fleche = contenu.querySelector('.heritage-' + classe);
  const depart = contenu.querySelector('[data-' + courant + '-depart]');
  const arrivee = contenu.querySelector('[data-' + courant + '-arrivee]');
  if (!fleche || !depart || !arrivee) return;

  const origine = fleche.getBoundingClientRect();
  const de = depart.getBoundingClientRect();
  const vers = arrivee.getBoundingClientRect();
  const yDepart = de.top + de.height / 2 - origine.top;
  const yArrivee = vers.top + vers.height / 2 - origine.top;
  fleche.style.setProperty('--depart-x', de.left - origine.left - margeDepart + 'px');
  fleche.style.setProperty('--arrivee-x', vers.left - origine.left - margeArrivee + 'px');
  fleche.style.setProperty('--depart-y', yDepart + 'px');
  fleche.style.setProperty('--arrivee-y', yArrivee + 'px');
  fleche.classList.add('tracee');
}

function animerVisualisation() {
  const surface = contenu.querySelector('.visualisation-surface');
  const bleu = contenu.querySelector('.visualisation-je-bleu');
  const rouge = contenu.querySelector('.visualisation-je-rouge');
  const perspectives = contenu.querySelector('.visualisation-perspectives');
  const legende = document.getElementById('visualisation-etape');
  const action = document.getElementById('visualisation-action');
  const reduire = matchMedia('(prefers-reduced-motion: reduce)');
  const descriptions = [
    'Plan plat. Les événements sont répartis autour du « je ».',
    'Le plan commence à se courber autour du « je ».',
    'Les couches proches du centre descendent davantage.',
    'L’entonnoir se creuse et les couches extérieures se resserrent.',
    'Même la périphérie s’incline vers le centre.',
    'Puits formé. L’ensemble du champ est réorganisé autour du « je ».'
  ];
  const maximum = descriptions.length - 1;
  let etape = 0;
  let perspective = 'bleu';
  const position = .46;
  let profondeur = 0;
  let animation;

  function tracer(intensite) {
    profondeur = intensite;
    const objectif = perspective === 'objectif';
    const ancre = perspective === 'bleu' ? -position : position;
    function projeter(x, y) {
      const poids = objectif ? .55 : .65;
      const cibleX = objectif ? 0 : ancre;
      const visibleX = x + (cibleX - x) * poids * intensite;
      const visibleY = y * (1 - .3 * intensite);
      const puits = centreX => Math.exp(-4.4 * ((x - centreX) ** 2 + y ** 2));
      const creux = objectif ? 105 * (puits(-position) + puits(position)) : 148 * puits(ancre);
      return [(320 + 213 * visibleX).toFixed(2), (112 + 79 * visibleY + creux * intensite).toFixed(2)];
    }
    function pointDuPlan(rayon, angle) {
      return projeter(rayon * Math.cos(angle), rayon * Math.sin(angle));
    }

    const anneaux = Array.from({length: 9}, (_, i) => {
      const points = Array.from({length: 64}, (_, j) => pointDuPlan((9 - i) / 9, j * Math.PI / 32));
      return '<polygon points="' + points.join(' ') + '"></polygon>';
    });
    const rayons = Array.from({length: 12}, (_, i) => {
      const points = Array.from({length: 19}, (_, j) => pointDuPlan(j / 18, i * Math.PI / 6));
      return '<polyline points="' + points.join(' ') + '"></polyline>';
    });
    surface.innerHTML = anneaux.join('') + rayons.join('');
    bleu.setAttribute('transform', 'translate(' + projeter(-position, 0).join(' ') + ')');
    rouge.setAttribute('transform', 'translate(' + projeter(position, 0).join(' ') + ')');
    bleu.querySelector('text').textContent = objectif || perspective === 'bleu' ? 'Je' : 'Autrui';
    rouge.querySelector('text').textContent = objectif || perspective === 'rouge' ? 'Je' : 'Autrui';
  }

  function decrire() {
    const pointDeVue = {
      bleu: 'Le premier point est « Je », le second « Autrui ».',
      rouge: 'Le second point devient « Je », le premier « Autrui ».',
      objectif: 'Plan objectif. Les deux personnes se rapprochent mutuellement à mesure que les actions avancent.'
    };
    const description = perspective === 'objectif' && etape > 0
      ? 'La surface se creuse autour des deux centres.' : descriptions[etape];
    legende.textContent = 'Étape ' + etape + ' sur ' + maximum + ' · ' + pointDeVue[perspective] + ' ' + description;
    action.setAttribute('aria-disabled', String(etape === maximum));
  }

  function allerVers(suite) {
    cancelAnimationFrame(animation);
    etape = suite;
    decrire();
    const depart = profondeur;
    const cible = etape / maximum;
    if (reduire.matches) {
      tracer(cible);
      return;
    }
    const debut = performance.now();
    function avancer(maintenant) {
      if (!surface.isConnected) return;
      const temps = Math.min(1, (maintenant - debut) / 380);
      tracer(depart + (cible - depart) * (1 - Math.pow(1 - temps, 3)));
      if (temps < 1) animation = requestAnimationFrame(avancer);
    }
    animation = requestAnimationFrame(avancer);
  }

  perspectives.addEventListener('change', event => {
    perspective = event.target.value;
    tracer(profondeur);
    decrire();
  });
  action.addEventListener('click', () => {
    if (etape < maximum) allerVers(etape + 1);
  });
  document.getElementById('visualisation-recommencer').addEventListener('click', () => allerVers(0));
  tracer(0);
  decrire();
}

function afficher(deplacement) {
  const [page, section, sousSection, precision] = (location.hash.slice(1) || 'frise').split('/');
  let onglet = page;
  const archiveRapport = page === 'rapport' && /^202[2-5]$/.test(sousSection) && rapportConcours(section, sousSection);
  const anneeRapport = archiveRapport ? sousSection : '2026';
  const numeroRapport = archiveRapport ? precision : sousSection;
  if (Object.hasOwn(parId, page)) {
    onglet = 'philosophes';
    contenu.innerHTML = fiche(parId[page]);
  } else if (page === 'philosophes') {
    contenu.innerHTML = listePhilosophes(Object.hasOwn(periodes, section) ? section : '');
    filtrerIndex();
    } else if (page === 'suivi') {
    contenu.innerHTML = suivi();
  } else if (['lexique','courants'].includes(page)) {
    const termes = page === 'lexique' ? lexique : courants;
    const mot = Object.hasOwn(termes, section) ? section : '';
    const lettre = page === 'lexique' && section === 'lettre' && /^[A-Z]$/.test(sousSection) ? sousSection : '';
    contenu.innerHTML = repertoire(page, mot, lettre);
  } else if (page === 'visualisation') {
    const article = articlesVisualisation.find(article => article.id === section);
    contenu.innerHTML = article ? article.rendre() : visualisation();
    if (article) article.initialiser();
  } else if (page === 'exercices') {
    const segment = ['bac','agregation'].includes(section) ? section : 'capes';
    let selection = 'agregation';
    if (segment === 'bac') selection = Object.hasOwn(voiesBac, sousSection) ? sousSection : 'generale';
    if (segment === 'capes') selection = sousSection === '3' ? '3' : '5';
    contenu.innerHTML = exercices(segment, selection);
  } else if (page === 'notion' && ['generale','techno'].includes(section) && notionsDe(section).includes(sousSection)) {
    onglet = 'exercices';
    contenu.innerHTML = sujetsNotion(section, sousSection);
  } else if (page === 'rapport' && ['3','5','agregation'].includes(section)) {
    onglet = 'exercices';
    contenu.innerHTML = synthese(section, anneeRapport);
  } else {
    onglet = 'frise';
    contenu.innerHTML = frise();
    tracerHeritageAtomiste();
  }
  for (const lien of document.querySelectorAll('header nav a')) {
    if (lien.hash === '#' + onglet) lien.setAttribute('aria-current','page');
    else lien.removeAttribute('aria-current');
  }
  document.title = (onglet === 'frise' ? 'Frise' : contenu.querySelector('h1').innerText.replace(/\s+/g, ' ')) + ' | PhiloLexicon';
  const cible = page === 'rapport' && /^[1-7]$/.test(numeroRapport) && contenu.querySelector('#epreuve-' + numeroRapport);
  if (cible) {
    cible.scrollIntoView({block:'start'});
    cible.focus({preventScroll:true});
  } else if (deplacement) {
    window.scrollTo(0, 0);
    contenu.focus({preventScroll:true});
  }
}

contenu.addEventListener('click', event => {
  if (event.target.id !== 'femmes') return;
  femmesUniquement = !femmesUniquement;
  contenu.innerHTML = frise();
  tracerHeritageAtomiste();
  document.getElementById('femmes').focus({preventScroll:true});
});
contenu.addEventListener('input', event => {
  if (event.target.id === 'recherche') filtrerIndex();
});
contenu.addEventListener('change', event => {
  if (event.target.id === 'annee-rapport') {
    const {value: annee, dataset: {niveau}} = event.target;
    document.getElementById('contenu-rapport').innerHTML = contenuCarteRapport(niveau, annee);
    document.getElementById('liens-attendus').innerHTML = liensAttendus(niveau, annee);
  }
  if (event.target.id === 'annee-concours') {
    document.getElementById('sujets-concours').innerHTML = sujetsConcours(event.target.dataset.niveau, event.target.value);
  }
  if (event.target.id === 'notion-bac') location.hash = 'notion/' + event.target.dataset.voie + '/' + event.target.value;
  if (event.target.id === 'periode') location.hash = 'philosophes' + (event.target.value ? '/' + event.target.value : '');
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  contenu.focus();
});
window.addEventListener('hashchange', () => afficher(true));
new ResizeObserver(tracerHeritageAtomiste).observe(contenu);
document.fonts?.ready.then(tracerHeritageAtomiste);
afficher(false);
