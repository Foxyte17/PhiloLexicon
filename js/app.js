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


function actualiserTracesFrise() {
  tracerHeritageStoicien();
  tracerLignesHeritage();
}

// Relier les deux périodes en suivant les espaces libres entre les branches.
function tracerHeritagesAsie(calque) {
  const cadre = calque.getBoundingClientRect();
  const branchesAsie = periode => Array.from(contenu.querySelectorAll('.' + periode + ' .frise-branche'), el => el.getBoundingClientRect());
  const antiques = branchesAsie('antiquite');
  const medievales = branchesAsie('moyen-age');
  const liens = [
    ['inde', '.vedanta a[href="#badarayana"]', '.vedanta > strong'],
    ['chine', '.confucianisme > strong', '.neoconfucianisme > strong']
  ];
  liens.forEach(([branche, selecteurDepart, selecteurFin], index) => {
    const trait = calque.querySelector('[data-trace="heritage-' + branche + '"]');
    const depart = contenu.querySelector('.antiquite .' + branche + ' ' + selecteurDepart);
    const fin = contenu.querySelector('.moyen-age .' + branche + ' ' + selecteurFin);
    if (!depart || !fin) {
      trait.removeAttribute('d');
      return;
    }
    const origine = depart.closest('.frise-branche').getBoundingClientRect();
    const cible = fin.closest('.frise-branche').getBoundingClientRect();
    const titre = fin.getBoundingClientRect();
    let debut;
    const sortie = origine.left + 4;
    if (branche === 'inde') {
      const station = depart.closest('li');
      const rect = station.getBoundingClientRect();
      const point = getComputedStyle(station, '::before');
      const cx = rect.left + parseFloat(point.left) + parseFloat(point.width) / 2;
      const cy = rect.top + parseFloat(point.top) + parseFloat(point.height);
      debut = [[cx, cy], [cx, origine.bottom - 4], [sortie, origine.bottom - 4]];
    } else {
      const rect = depart.getBoundingClientRect();
      const cy = rect.top + rect.height / 2;
      debut = [[rect.left - 1, cy], [sortie, cy]];
    }
    const basRangee = Math.max(...antiques.filter(r => Math.abs(r.top - origine.top) < 2).map(r => r.bottom));
    const bas = basRangee + 3 + index * 3;
    const haut = cible.top - 3 - index * 3;
    const entree = cible.left + 4;
    const cy = titre.top + titre.height / 2;
    const detour = [];
    // Sur plusieurs rangées, passer par la marge extérieure pour contourner les autres cartes.
    const entete = contenu.querySelector('.moyen-age .dates-periode')?.getBoundingClientRect();
    if (antiques.some(r => r.top > basRangee) || medievales.some(r => r.top < cible.top - 2) ||
        (entete && sortie <= entete.right + 4)) {
      const bord = cadre.right - 2 - index * 4;
      detour.push([bord, bas], [bord, haut]);
    } else {
      detour.push([sortie, haut]);
    }
    const points = [...debut, [sortie, bas], ...detour, [entree, haut], [entree, cy], [titre.left - 1, cy]];
    trait.setAttribute('d', points.map(([px, py], i) => (i ? 'L' : 'M') +
      Math.round(px - cadre.left) + ' ' + Math.round(py - cadre.top)).join(' '));

  });
}

function tracerLignesHeritage() {
  const calque = contenu.querySelector('.lignes-heritage');
  if (!calque) return;
  tracerHeritagesAsie(calque);
  const cadre = calque.getBoundingClientRect();
  const mesurer = selecteur => contenu.querySelector(selecteur)?.getBoundingClientRect();
  const x = valeur => Math.round(valeur - cadre.left);
  const y = valeur => Math.round(valeur - cadre.top);
  const milieu = rect => y(rect.top + rect.height / 2);
  const tracer = (id, d) => calque.querySelector('[data-trace="' + id + '"]').setAttribute('d', d || '');
  const ouest = mesurer('.antiquite .frise-branche.occident');
  const antiquite = mesurer('.frise-periode.antiquite');
  const avant = mesurer('.frise-periode.avant');
  const medieval = mesurer('.frise-periode.moyen-age');
  const ouestMedieval = mesurer('.moyen-age .frise-branche.occident');
  const arabeMedieval = mesurer('.moyen-age .frise-branche.arabe');
  const socrate = mesurer('[data-socrate]');
  const sophistes = mesurer('.ecole.sophistes');
  const platon = mesurer('[data-platonisme-depart]');
  const neoplatonisme = mesurer('[data-platonisme-arrivee]');
  const aristote = mesurer('[data-aristote]');
  const augustin = mesurer('[data-augustin-arrivee]');
  const thomas = mesurer('[data-thomas-arrivee]');
  const aristotelismeArabe = mesurer('[data-aristotelisme-arabe-arrivee]');
  const sectionTardive = mesurer('.metro-periode:has([data-platonisme-arrivee])');

  const sextus = mesurer('[data-scepticisme-depart]');
  const pyrrhon = mesurer('[data-scepticisme-pyrrhon]');
  if (sextus && pyrrhon && sectionTardive) {
    const sortie = x(pyrrhon.left) + 5;
    const passage = y(sectionTardive.top) + 4;
    const entree = x(sextus.right) - 5;
    tracer('pyrrhonisme', 'M ' + sortie + ' ' + (y(pyrrhon.bottom) + 3) +
      ' V ' + passage + ' H ' + entree + ' V ' + (y(sextus.top) - 3));
  } else tracer('pyrrhonisme');

  const hume = mesurer('[data-scepticisme-arrivee]');
  const montaigne = mesurer('[data-scepticisme-montaigne]');
  const laBoetie = mesurer('.point[href="#la-boetie"] .disque');
  const disqueMontaigne = mesurer('[data-scepticisme-montaigne] .disque');
  if (laBoetie && disqueMontaigne) {
    const departX = x(laBoetie.left + laBoetie.width / 2);
    const arriveeX = x(disqueMontaigne.left + disqueMontaigne.width / 2);
    const monte = laBoetie.top > disqueMontaigne.top;
    const departY = y(monte ? laBoetie.top : laBoetie.bottom);
    const arriveeY = y(monte ? disqueMontaigne.bottom : disqueMontaigne.top);
    const passage = Math.round((departY + arriveeY) / 2);
    tracer('la-boetie-montaigne', `M ${departX} ${departY} V ${passage} H ${arriveeX} V ${arriveeY}`);
  } else tracer('la-boetie-montaigne');
  const couloir = 3;
  if (montaigne && ouest && antiquite && sextus && hume) {
    const niveau = milieu(montaigne);
    tracer('scepticisme-montaigne', 'M ' + couloir + ' ' + niveau + ' H ' + (x(montaigne.left) - 2));
  } else tracer('scepticisme-montaigne');
  if (ouest && antiquite && sextus && hume) {
    const sortie = x(sextus.right) + 12;
    const sousCadre = y(ouest.bottom) + 4;
    const arrivee = milieu(hume);
    tracer('scepticisme', 'M ' + (x(sextus.right) + 3) + ' ' + milieu(sextus) +
      ' H ' + sortie + ' V ' + sousCadre + ' H ' + couloir + ' V ' + arrivee +
      ' H ' + (x(hume.left) - 2));
  } else tracer('scepticisme');

  const atomistes = mesurer('[data-atomisme-depart]');
  const epicurisme = mesurer('[data-atomisme-arrivee]');
  const ligneEpicurienne = mesurer('[data-atomisme-arrivee] + ul');
  if (atomistes && epicurisme && ligneEpicurienne) {
    const passage = y(epicurisme.top) - 10;
    const entree = x(ligneEpicurienne.left) + 1;
    tracer('atomisme', 'M ' + (x(atomistes.left) - 3) + ' ' + milieu(atomistes) +
      ' H 17 V ' + passage + ' H ' + entree + ' V ' + (y(epicurisme.top) - 2));
  } else tracer('atomisme');

  const depart = rect => 'M ' + (x(rect.right) + 3) + ' ' + milieu(rect);
  if (ouest && avant && antiquite && socrate && sophistes) {
    const coude = Math.max(x(socrate.right) + 8, x(ouest.right) - 22);
    const passage = y((avant.bottom + antiquite.top) / 2);
    const entree = x(sophistes.left + Math.min(42, sophistes.width / 2));
    tracer('sophistes', depart(socrate) + ' H ' + coude + ' V ' + passage +
      ' H ' + entree + ' V ' + y(sophistes.bottom));
  } else tracer('sophistes');

  if (ouest && platon && neoplatonisme) {
    const coude = Math.max(x(platon.right) + 8, x(ouest.right) - 9);
    const passage = y(neoplatonisme.top) - 8;
    const branche = x(neoplatonisme.left) - 9;
    const tronc = depart(platon) + ' H ' + coude + ' V ' + passage + ' H ' + branche;
    tracer('neoplatonisme', tronc + ' V ' + milieu(neoplatonisme) + ' H ' + (x(neoplatonisme.left) - 2));
    const entreeAugustin = augustin && x(augustin.left) + 5;
    const niveauAugustin = augustin && y(augustin.top) - 5;
    tracer('augustin', augustin && 'M ' + coude + ' ' + passage + ' V ' + (niveauAugustin - 5) +
      ' H ' + entreeAugustin + ' V ' + niveauAugustin);
  } else {
    tracer('neoplatonisme');
    tracer('augustin');
  }

  // Les points visibles du métro sont les pseudo-éléments des stations.
  const mesurerPointAntique = id => {
    const station = contenu.querySelector('.antiquite .metro a[href="#' + id + '"]')?.closest('li');
    if (!station) return null;
    const rect = station.getBoundingClientRect();
    const point = getComputedStyle(station, '::before');
    return {
      gauche: x(rect.left + parseFloat(point.left)),
      centreY: y(rect.top + parseFloat(point.top) + parseFloat(point.borderTopWidth) + parseFloat(point.height) / 2)
    };
  };
  const pointPlotin = mesurerPointAntique('plotin');
  const pointAugustin = mesurerPointAntique('augustin');
  if (pointPlotin && pointAugustin && sectionTardive) {
    const sortie = pointPlotin.gauche - 6;
    const entree = pointAugustin.gauche - 6;
    const passage = y(sectionTardive.bottom) + 5;
    tracer('plotin-augustin', 'M ' + pointPlotin.gauche + ' ' + pointPlotin.centreY +
      ' H ' + sortie + ' V ' + passage + ' H ' + entree + ' V ' + pointAugustin.centreY +
      ' H ' + (pointAugustin.gauche - 1));
  } else tracer('plotin-augustin');


  const disqueAlbert = mesurer('.moyen-age .occident .point[href="#albert-le-grand"] .disque');
  const disqueThomas = mesurer('.moyen-age .occident .point[href="#thomas"] .disque');
  if (disqueAlbert && disqueThomas) {
    // La marge réservée à gauche du groupe évite les noms et le titre Thomisme.
    const marge = x(Math.min(disqueAlbert.left, disqueThomas.left)) - 6;
    tracer('albert-thomas', 'M ' + x(disqueAlbert.left) + ' ' + milieu(disqueAlbert) +
      ' H ' + marge + ' V ' + milieu(disqueThomas) + ' H ' + (x(disqueThomas.left) - 1));
  } else tracer('albert-thomas');

  const pointAvicenne = '.moyen-age .arabe .point[href="#avicenne"]';
  const disqueAvicenne = mesurer(pointAvicenne + ' .disque');
  const disqueGhazali = mesurer('.moyen-age .arabe .point[href="#al-ghazali"] .disque');
  const groupeAvicenne = contenu.querySelector(pointAvicenne)?.closest('.ecole')?.getBoundingClientRect();
  if (disqueAvicenne && disqueGhazali && groupeAvicenne) {
    // Contourner le groupe par le bas pour laisser lisibles les deux noms et le titre.
    const bas = y(groupeAvicenne.bottom) + 3;
    const gauche = x(Math.min(groupeAvicenne.left, disqueGhazali.left)) - 6;
    tracer('avicenne-ghazali', 'M ' + x(disqueAvicenne.left + disqueAvicenne.width / 2) + ' ' + y(disqueAvicenne.bottom) +
      ' V ' + bas + ' H ' + gauche + ' V ' + milieu(disqueGhazali) + ' H ' + (x(disqueGhazali.left) - 1));
  } else tracer('avicenne-ghazali');

  if (ouest && aristote && sectionTardive && neoplatonisme && medieval && ouestMedieval && arabeMedieval) {
    const coude = Math.max(x(aristote.right) + 8, x(ouest.right) - 41);
    const passage = y(sectionTardive.top) - 5;
    const descente = x(neoplatonisme.left) - 23;
    const sousTardive = y(ouestMedieval.top) - 9;
    const coteACote = Math.abs(ouestMedieval.top - arabeMedieval.top) < 3;
    const jonction = coteACote ? x((ouestMedieval.right + arabeMedieval.left) / 2) : x(ouestMedieval.right) - 9;
    const tronc = depart(aristote) + ' H ' + coude + ' V ' + passage + ' H ' + descente +
      ' V ' + sousTardive + ' H ' + jonction;
    tracer('thomas', thomas && tronc + ' V ' + milieu(thomas) + ' H ' + (x(thomas.right) + 2));
    const niveauArabe = milieu(aristotelismeArabe || arabeMedieval);
    tracer('aristotelisme-arabe', aristotelismeArabe && (coteACote
      ? 'M ' + jonction + ' ' + sousTardive + ' V ' + niveauArabe + ' H ' + (x(aristotelismeArabe.left) - 2)
      : 'M ' + jonction + ' ' + sousTardive + ' V ' + (y(arabeMedieval.top) - 4) + ' H 12 V ' +
        niveauArabe + ' H ' + (x(aristotelismeArabe.left) - 2)));
  } else {
    tracer('thomas');
    tracer('aristotelisme-arabe');
  }
}

function tracerHeritageStoicien() {
  const fleche = contenu.querySelector('.heritage-stoicien');
  const depart = contenu.querySelector('[data-stoicisme-depart]');
  const arrivee = contenu.querySelector('[data-stoicisme-arrivee]');
  if (!fleche || !depart || !arrivee) return;

  const origine = fleche.getBoundingClientRect();
  const de = depart.getBoundingClientRect();
  const vers = arrivee.getBoundingClientRect();
  fleche.style.setProperty('--depart-x', de.left - origine.left - 3 + 'px');
  fleche.style.setProperty('--arrivee-x', vers.left - origine.left - 3 + 'px');
  fleche.style.setProperty('--depart-y', de.top + de.height / 2 - origine.top + 'px');
  fleche.style.setProperty('--arrivee-y', vers.top + vers.height / 2 - origine.top + 'px');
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

const depotCleJournal = 'philolexicon-depot-journal';

function depotValeur(id) {
  const champ = document.getElementById(id);
  return champ ? champ.value.trim() : '';
}

function depotRemplacer(texte) {
  return texte || '[Non fourni]';
}

function depotMessage(texte) {
  const sortie = contenu.querySelector('[data-depot-resultat]');
  if (sortie) sortie.textContent = texte;
}

function promptDepot(role) {
  const sujet = depotRemplacer(depotValeur('depot-sujet'));
  const concours = depotValeur('depot-concours') || '[Non fourni]';
  const duree = depotRemplacer(depotValeur('depot-duree'));
  const mode = depotValeur('depot-mode') || '[Non fourni]';
  const texteCopie = document.getElementById('depot-copie')?.value ?? '';
  const copie = texteCopie.trim() ? texteCopie : '[Non fourni]';
  const grille = depotRemplacer(depotValeur('depot-rapport'));
  if (role === 'a') {
    return `Tu es correcteur de philosophie. Tu reçois un sujet brut, les conditions et une copie.

Sujet : ${sujet}
Concours : ${concours}
Conditions : ${duree}, ${mode}
Copie : ${copie}
Grille officielle : ${grille}. Si elle n’est pas fournie ou est marquée [Non fourni], dis-le clairement, ne prétends pas connaître les attendus et donne tout de même une estimation prudente sur 20 ou une fourchette.

Travaille uniquement la problématisation, la thèse, le plan, l’enchaînement des idées et la rigueur des concepts. Ne corrige pas la langue.
N’invente aucune référence, œuvre, date ou attribution. Toute référence est suivie de « À vérifier ».
Pour chaque remarque : cite un passage court de la copie, explique le problème, propose une amélioration.

Rends en quatre parties : Note ou fourchette justifiée / Points forts / Points faibles / Correction de la problématisation et du plan.
Réponds uniquement en Markdown brut, sans introduction ni bloc de code autour de la réponse.`;
  }
  if (role === 'b') {
    return `Tu es un second correcteur de philosophie, indépendant du premier. Tu n’as pas lu son rapport et tu ne cherches pas à le confirmer.

Sujet : ${sujet}
Concours : ${concours}
Conditions : ${duree}, ${mode}
Copie : ${copie}
Grille officielle : ${grille}. Si elle n’est pas fournie ou est marquée [Non fourni], dis-le clairement, ne prétends pas connaître les attendus et donne tout de même une estimation prudente sur 20 ou une fourchette.

Examine le problème posé, la thèse, les distinctions conceptuelles, le plan, l’usage des exemples et la force de l’argument. Laisse la langue de côté.
Interdiction d’inventer références, œuvres ou dates. Marque chaque référence « À vérifier ».
Chaque critique s’appuie sur un passage cité de la copie.

Rends : Note ou fourchette justifiée / Points forts / Points faibles / Reformulation possible de la problématique.
Réponds uniquement en Markdown brut, sans introduction ni bloc de code autour de la réponse.`;
  }
  if (role === 'langue') {
    return `Tu es relecteur de français pour une copie de philosophie. Tu ne juges pas le fond.

Copie : ${copie}

Signale uniquement : grammaire, syntaxe, accords, ponctuation, fluidité, répétitions, lourdeurs.
Pour chaque point : passage exact, nature de la faute, correction proposée. Ne réécris pas toute la copie. Ne change pas le sens.

Rends une liste numérotée, puis une phrase courte sur la fluidité globale.
Réponds uniquement en Markdown brut, sans introduction ni bloc de code autour de la réponse.`;
  }
  const noteA = depotValeur('depot-note-a');
  const noteB = depotValeur('depot-note-b');
  const valeurA = noteDepot(noteA);
  const valeurB = noteDepot(noteB);
  const moyenne = valeurA === null || valeurB === null
    ? '[Non disponible]'
    : ((valeurA + valeurB) / 2).toLocaleString('fr-FR', {maximumFractionDigits: 2});
  return `Tu es l’arbitre. Tu reçois deux rapports de jury, un rapport de langue, les notes saisies et la moyenne calculée localement.

Note A : ${depotRemplacer(noteA)}
Note B : ${depotRemplacer(noteB)}
Moyenne calculée localement : ${moyenne}
Rapport A : ${depotRemplacer(depotValeur('depot-rapport-a'))}
Rapport B : ${depotRemplacer(depotValeur('depot-rapport-b'))}
Rapport Langue : ${depotRemplacer(depotValeur('depot-rapport-langue'))}

Si une note manque, signale-le et fais la synthèse des rapports disponibles sans reconstituer la note manquante ni proposer de moyenne.
Si les deux évaluations sont disponibles et qu’au moins un jury propose une fourchette, propose une fourchette étayée par les rapports.
Pour deux notes numériques, confirme la moyenne locale si leur écart est inférieur à 2 points. Si cet écart atteint ou dépasse 2 points, propose une fourchette et justifie-la à partir des passages pertinents des rapports.
N’invente aucune référence. Ne refais pas la correction complète.
Rédige enfin une synthèse finale en 5 lignes maximum à partir des rapports disponibles, avec les points à corriger en priorité.
Réponds uniquement en Markdown brut, sans introduction ni bloc de code autour de la réponse.`;
}

function texteElementXml(element, famille) {
  const espaceOdt = 'urn:oasis:names:tc:opendocument:xmlns:text:1.0';
  let sortie = '';
  for (const noeud of element.childNodes) {
    if (noeud.nodeType === 3) {
      sortie += noeud.nodeValue;
    } else if (noeud.nodeType === 1) {
      const nom = noeud.localName;
      if (famille === 'odt') {
        if (nom === 's') {
          const compte = Number(noeud.getAttributeNS(espaceOdt, 'c') || noeud.getAttribute('c') || 1);
          sortie += ' '.repeat(Number.isFinite(compte) ? compte : 1);
        } else if (nom === 'tab') {
          sortie += '\t';
        } else if (nom === 'line-break') {
          sortie += '\n';
        } else {
          sortie += texteElementXml(noeud, famille);
        }
      } else if (nom === 'tab') {
        sortie += '\t';
      } else if (nom === 'br' || nom === 'cr') {
        sortie += '\n';
      } else {
        sortie += texteElementXml(noeud, famille);
      }
    }
  }
  return sortie;
}

function extraireTexteXml(xml, noms, famille) {
  const documentXml = new DOMParser().parseFromString(xml, 'application/xml');
  if (documentXml.querySelector('parsererror')) throw new Error('Le contenu du document est illisible.');
  return [...documentXml.getElementsByTagName('*')]
    .filter(element => noms.includes(element.localName))
    .map(element => texteElementXml(element, famille))
    .filter(texte => texte.trim())
    .join('\n\n');
}

async function lireEntreeZip(fichier, chemin) {
  const octets = new Uint8Array(await fichier.arrayBuffer());
  const vue = new DataView(octets.buffer, octets.byteOffset, octets.byteLength);
  let fin = -1;
  for (let i = octets.length - 22; i >= Math.max(0, octets.length - 65557); i--) {
    if (vue.getUint32(i, true) === 0x06054b50) {
      fin = i;
      break;
    }
  }
  if (fin < 0) throw new Error('Archive illisible.');
  const entrees = vue.getUint16(fin + 10, true);
  let curseur = vue.getUint32(fin + 16, true);
  for (let i = 0; i < entrees; i++) {
    if (vue.getUint32(curseur, true) !== 0x02014b50) throw new Error('Archive illisible.');
    const methode = vue.getUint16(curseur + 10, true);
    const tailleCompressee = vue.getUint32(curseur + 20, true);
    const nomLongueur = vue.getUint16(curseur + 28, true);
    const extraLongueur = vue.getUint16(curseur + 30, true);
    const commentaireLongueur = vue.getUint16(curseur + 32, true);
    const debutLocal = vue.getUint32(curseur + 42, true);
    const nomEntree = new TextDecoder().decode(octets.subarray(curseur + 46, curseur + 46 + nomLongueur));
    if (nomEntree === chemin) {
      if (vue.getUint32(debutLocal, true) !== 0x04034b50) throw new Error('Archive illisible.');
      const debutDonnees = debutLocal + 30 + vue.getUint16(debutLocal + 26, true) + vue.getUint16(debutLocal + 28, true);
      const compres = octets.subarray(debutDonnees, debutDonnees + tailleCompressee);
      if (methode === 0) return new TextDecoder().decode(compres);
      if (methode === 8) {
        if (typeof DecompressionStream !== 'function') throw new Error('Ce navigateur ne peut pas lire ce format compressé.');
        const flux = new Blob([compres]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        return await new Response(flux).text();
      }
      throw new Error('Compression non prise en charge.');
    }
    curseur += 46 + nomLongueur + extraLongueur + commentaireLongueur;
  }
  throw new Error('Fichier ' + chemin + ' introuvable.');
}

async function lireFichierDepot(fichier) {
  const nom = fichier.name.toLowerCase();
  if (nom.endsWith('.txt') || nom.endsWith('.md')) {
    return (await fichier.text()).replace(/\r\n?/g, '\n');
  }
  if (nom.endsWith('.docx')) {
    return extraireTexteXml(await lireEntreeZip(fichier, 'word/document.xml'), ['p'], 'docx');
  }
  if (nom.endsWith('.odt')) {
    return extraireTexteXml(await lireEntreeZip(fichier, 'content.xml'), ['p', 'h'], 'odt');
  }
  throw new Error('Format non pris en charge. Utilise .txt, .md, .docx ou .odt.');
}

function telechargerRapportDepot(id) {
  const texte = depotValeur(id);
  if (!texte) {
    depotMessage('Aucun texte à télécharger dans ce champ.');
    return;
  }
  const base = normaliser(depotValeur('depot-sujet'))
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'copie';
  const suffixes = {
    'depot-rapport-a': 'jury-a',
    'depot-rapport-b': 'jury-b',
    'depot-rapport-langue': 'langue',
    'depot-synthese': 'synthese'
  };
  const nomFichier = base + '-' + (suffixes[id] || 'rapport') + '.md';
  const url = URL.createObjectURL(new Blob([texte], {type: 'text/markdown;charset=utf-8'}));
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = nomFichier;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  depotMessage('Fichier ' + nomFichier + ' téléchargé.');
}

async function copierDepot(texte) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(texte);
      return true;
    }
  } catch {}
  const zone = document.createElement('textarea');
  zone.value = texte;
  zone.setAttribute('readonly', '');
  zone.style.position = 'fixed';
  zone.style.top = '-1000px';
  document.body.appendChild(zone);
  zone.select();
  try {
    if (document.execCommand('copy')) {
      zone.remove();
      return true;
    }
  } catch {}
  zone.remove();
  return false;
}

function lireJournalDepot() {
  try {
    const brut = localStorage.getItem(depotCleJournal);
    const valeurs = brut ? JSON.parse(brut) : [];
    return Array.isArray(valeurs) ? valeurs : [];
  } catch {
    return [];
  }
}

function ecrireJournalDepot(journal) {
  try {
    localStorage.setItem(depotCleJournal, JSON.stringify(journal));
    return true;
  } catch {
    return false;
  }
}

function elementTexte(tag, texte) {
  const element = document.createElement(tag);
  element.textContent = texte;
  return element;
}

function rendreJournalDepot() {
  const liste = document.getElementById('depot-journal-liste');
  if (!liste) return;
  liste.replaceChildren();
  const journal = lireJournalDepot();
  if (!journal.length) {
    liste.appendChild(elementTexte('p', 'Aucune copie enregistrée.'));
    return;
  }
  for (const entree of journal.slice().reverse()) {
    const article = document.createElement('article');
    article.className = 'depot-entree';
    article.appendChild(elementTexte('h3', String(entree.date || '') + ' · ' +
      String(entree.sujet || 'Sans sujet') + ' · ' + String(entree.concours || '')));
    article.appendChild(elementTexte('p', 'Durée : ' + String(entree.duree || 'non précisée') +
      ' · Mode : ' + String(entree.mode || 'non précisé') +
      ' · Note A : ' + String(entree.noteA || '—') +
      ' · Note B : ' + String(entree.noteB || '—') +
      ' · Moyenne : ' + String(entree.moyenne || '—')));
    const parties = [
      ['Copie', entree.copie], ['Grille officielle', entree.grille],
      ['Rapport A', entree.rapportA], ['Rapport B', entree.rapportB],
      ['Rapport Langue', entree.rapportLangue], ['Synthèse', entree.synthese]
    ];
    for (const [titre, texte] of parties) {
      if (!texte) continue;
      const bloc = document.createElement('details');
      bloc.append(elementTexte('summary', titre), elementTexte('pre', String(texte)));
      article.appendChild(bloc);
    }
    liste.appendChild(article);
  }
}

function noteDepot(valeur) {
  const propre = valeur.replace(/\s/g, '').replace(',', '.');
  if (!propre) return null;
  const nombre = Number(propre);
  return Number.isFinite(nombre) && nombre >= 0 && nombre <= 20 ? nombre : null;
}

function actualiserMoyenneDepot() {
  const sortie = document.getElementById('depot-moyenne');
  if (!sortie) return;
  const a = noteDepot(depotValeur('depot-note-a'));
  const b = noteDepot(depotValeur('depot-note-b'));
  sortie.textContent = a === null || b === null
    ? '—'
    : ((a + b) / 2).toLocaleString('fr-FR', {maximumFractionDigits: 2});
}

function basculerDepot(vue) {
  for (const panneau of contenu.querySelectorAll('[data-depot-panneau]')) {
    panneau.hidden = panneau.dataset.depotPanneau !== vue;
  }
  for (const bouton of contenu.querySelectorAll('[data-depot-vue]')) {
    if (bouton.dataset.depotVue === vue) bouton.setAttribute('aria-current', 'page');
    else bouton.removeAttribute('aria-current');
  }
}

function initialiserDepot() {
  basculerDepot('depot');
  actualiserMoyenneDepot();
  rendreJournalDepot();
}

function enregistrerCopieDepot() {
  const moyenne = document.getElementById('depot-moyenne')?.textContent || '—';
  const entree = {
    date: new Date().toLocaleString('fr-FR'),
    sujet: depotValeur('depot-sujet'),
    concours: depotValeur('depot-concours'),
    duree: depotValeur('depot-duree'),
    mode: depotValeur('depot-mode'),
    copie: depotValeur('depot-copie'),
    grille: depotValeur('depot-rapport'),
    rapportA: depotValeur('depot-rapport-a'),
    rapportB: depotValeur('depot-rapport-b'),
    rapportLangue: depotValeur('depot-rapport-langue'),
    noteA: depotValeur('depot-note-a'),
    noteB: depotValeur('depot-note-b'),
    moyenne,
    synthese: depotValeur('depot-synthese')
  };
  const utile = ['sujet', 'copie', 'rapportA', 'rapportB', 'rapportLangue', 'synthese']
    .some(cle => entree[cle]);
  if (!utile) {
    depotMessage('Rien à enregistrer : ajoute un sujet, une copie ou un rapport.');
    return;
  }
  const journal = lireJournalDepot();
  journal.push(entree);
  if (ecrireJournalDepot(journal)) {
    rendreJournalDepot();
    depotMessage('Copie enregistrée dans ce navigateur.');
  } else {
    depotMessage('Le navigateur n’a pas pu enregistrer cette copie.');
  }
}

function nouvelleCopieDepot() {
  if (!confirm('Effacer les champs actuels ? Le journal reste conservé.')) return;
  for (const champ of contenu.querySelectorAll('.depot input, .depot textarea')) champ.value = '';
  const info = contenu.querySelector('[data-depot-fichier-info]');
  if (info) info.textContent = '';
  const concours = document.getElementById('depot-concours');
  const mode = document.getElementById('depot-mode');
  if (concours) concours.value = 'Bac';
  if (mode) mode.value = 'Manuscrit';
  actualiserMoyenneDepot();
  depotMessage('Champs effacés.');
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
    const termes = page === 'lexique' ? termesLexique() : courants;
    const mot = Object.hasOwn(termes, section) ? section : '';
    const lettre = page === 'lexique' && section === 'lettre' && /^[A-Z]$/.test(sousSection) ? sousSection : '';
    contenu.innerHTML = repertoire(page, mot, lettre);
  } else if (page === 'visualisation') {
    const article = articlesVisualisation.find(article => article.id === section);
    contenu.innerHTML = article ? article.rendre() : visualisation();
    if (article) article.initialiser();
  } else if (page === 'exercices') {
    const segment = ['bac','agregation','corpus','depot'].includes(section) ? section : 'capes';
    let selection = 'agregation';
    if (segment === 'bac') selection = Object.hasOwn(voiesBac, sousSection) ? sousSection : 'generale';
    if (segment === 'capes') selection = sousSection === '3' ? '3' : '5';
    contenu.innerHTML = exercices(segment, selection);
    if (segment === 'depot') initialiserDepot();
  } else if (page === 'notion' && ['generale','techno'].includes(section) && notionsDe(section).includes(sousSection)) {
    onglet = 'exercices';
    contenu.innerHTML = sujetsNotion(section, sousSection);
  } else if (page === 'rapport' && ['3','5','agregation'].includes(section)) {
    onglet = 'exercices';
    contenu.innerHTML = synthese(section, anneeRapport);
  } else {
    onglet = 'frise';
    contenu.innerHTML = frise();
    actualiserTracesFrise();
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
  actualiserTracesFrise();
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

contenu.addEventListener('input', event => {
  if (event.target.id === 'depot-note-a' || event.target.id === 'depot-note-b') actualiserMoyenneDepot();
});

contenu.addEventListener('change', async event => {
  if (event.target.id !== 'depot-fichier') return;
  const fichier = event.target.files[0];
  if (!fichier) return;
  try {
    const texte = await lireFichierDepot(fichier);
    const zone = document.getElementById('depot-copie');
    if (zone) zone.value = texte;
    const info = contenu.querySelector('[data-depot-fichier-info]');
    if (info) info.textContent = 'Fichier lu : ' + fichier.name + '.';
    depotMessage('Fichier ajouté dans le champ Copie.');
  } catch (erreur) {
    depotMessage('Lecture impossible : ' + erreur.message);
  }
});

contenu.addEventListener('click', async event => {
  const vue = event.target.closest('[data-depot-vue]');
  if (vue) {
    basculerDepot(vue.dataset.depotVue);
    return;
  }
  if (event.target.id === 'depot-enregistrer') {
    enregistrerCopieDepot();
    return;
  }
  if (event.target.id === 'depot-nouveau') {
    nouvelleCopieDepot();
    return;
  }
  const telechargement = event.target.closest('[data-depot-telecharger]');
  if (telechargement) {
    telechargerRapportDepot(telechargement.dataset.depotTelecharger);
    return;
  }
  const bouton = event.target.closest('[data-depot-copier]');
  if (!bouton) return;
  const copie = await copierDepot(promptDepot(bouton.dataset.depotCopier));
  const lien = bouton.dataset.depotOuvrir;
  depotMessage(copie
    ? 'Message copié.' + (lien ? ' Onglet IA ouvert.' : ' À coller dans OpenCode.')
    : 'Copie refusée par le navigateur : sélectionne le message manuellement.');
  if (lien) window.open(lien, '_blank', 'noopener,noreferrer');
});

function messageEdition(message) {
  const etat = contenu.querySelector('[data-resultat-edition]');
  if (etat) etat.textContent = message;
}

function telechargerModifications() {
  const blob = new Blob([JSON.stringify(modifications, null, 2)], {type:'application/json'});
  const url = URL.createObjectURL(blob);
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = 'philolexicon-modifications.json';
  lien.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

contenu.addEventListener('click', event => {
  const bouton = event.target.closest('[data-action-edition]');
  if (!bouton) return;
  if (bouton.dataset.actionEdition === 'exporter') telechargerModifications();
  if (bouton.dataset.actionEdition === 'rubrique') {
    const groupe = bouton.form.querySelector('[data-rubriques-edition]');
    groupe.insertAdjacentHTML('beforeend', zoneEdition('', '', true));
    groupe.lastElementChild.querySelector('input').focus();
  }
});

contenu.addEventListener('input', event => {
  if (!event.target.matches('[data-filtre-edition]')) return;
  const recherche = normaliser(event.target.value.trim());
  for (const option of event.target.closest('fieldset').querySelectorAll('.option-edition')) {
    option.hidden = !normaliser(option.textContent).includes(recherche);
  }
});

contenu.addEventListener('submit', event => {
  const formulaire = event.target;
  const type = formulaire.dataset.formulaireEdition;
  if (!type) return;
  event.preventDefault();
  try {
    if (erreurLectureEdition) throw new Error(erreurLectureEdition);
    const champs = new FormData(formulaire);
    const prochain = structuredClone(modifications);
    let id = formulaire.dataset.id;
    if (type === 'fiche') {
      const rubriques = new Map();
      for (const champ of formulaire.querySelectorAll('[data-titre-rubrique]')) {
        const titre = champ.value.trim();
        if (!titre || rubriques.has(titre)) throw new Error('Donne un titre différent à chaque rubrique.');
        rubriques.set(titre, champ.closest('.champ-edition').querySelector('[data-texte-edition]').innerHTML);
      }
      prochain.fiches[id] = {rubriques:Object.fromEntries(rubriques), concepts:champs.getAll('concepts')};
      const avant = relationsFiche(id);
      const apres = champs.getAll('relations');
      prochain.relations[id] = apres;
      for (const autre of new Set([...avant, ...apres])) {
        const reciproques = relationsFiche(autre);
        const veutRelation = apres.includes(autre);
        if (veutRelation !== reciproques.includes(id)) {
          prochain.relations[autre] = veutRelation ? [...reciproques,id] : reciproques.filter(k => k !== id);
        }
      }
    } else if (type === 'courant') {
      const titre = String(champs.get('titre') || '').trim();
      const representants = champs.getAll('representants');
      const origine = representantsCourantOrigine(id);
      const choixParDefaut = representants.length === origine.length && origine.every(k => representants.includes(k));
      prochain.courants[id] = {titre, reperes:formulaire.querySelector('[data-texte-edition]').innerHTML,
        ...(!choixParDefaut ? {representants} : {})};
    } else {
      const titre = String(champs.get('terme') || '').trim();
      if (!id) {
        id = normaliser(titre).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
        if (!id || Object.hasOwn(termesLexique(),id)) throw new Error('Choisis un terme distinct des entrées déjà présentes.');
      }
      prochain.lexique[id] = {titre, definition:formulaire.querySelector('[data-texte-edition]').innerHTML};
    }
    enregistrerModifications(prochain);
    if (type === 'lexique' && location.hash !== '#lexique/' + id) {
      location.hash = 'lexique/' + id;
    } else {
      afficher(false);
      messageEdition('Modifications enregistrées dans ce navigateur.');
    }
  } catch (erreur) {
    messageEdition(erreur.name === 'QuotaExceededError' || erreur.name === 'SecurityError'
      ? 'Le navigateur n’a pas pu enregistrer ces modifications.' : erreur.message);
  }
});

contenu.addEventListener('change', async event => {
  const champ = event.target;
  if (!champ.matches('[data-import-edition]') || !champ.files.length) return;
  const fichier = champ.files[0];
  champ.value = '';
  try {
    const nouvelles = verifierModifications(JSON.parse(await fichier.text()));
    const aDesModifications = Object.values(modifications).some(v => typeof v === 'object' && Object.keys(v).length);
    if (aDesModifications && !confirm('Remplacer les modifications locales par celles de ce fichier ?')) return;
    enregistrerModifications(nouvelles);
    afficher(false);
    messageEdition('Sauvegarde importée.');
  } catch (erreur) {
    messageEdition(erreur instanceof SyntaxError ? 'Ce fichier de sauvegarde est illisible.' : erreur.message);
  }
});

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  contenu.focus();
});
window.addEventListener('hashchange', () => afficher(true));
new ResizeObserver(actualiserTracesFrise).observe(contenu);
document.fonts?.ready.then(actualiserTracesFrise);
afficher(false);
