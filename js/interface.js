/* La Colonie — interface : affiche les scènes, les jauges, les choix et les écrans. */
(function () {
  const LC = window.LA_COLONIE;
  const $ = s => document.querySelector(s);

  const NOMS_JAUGES = { colonie: 'Colonie', famille: 'Famille', alexandra: 'Alexandra', soupcons: 'Soupçons' };
  const NOMS_TRAITS = { discipline: 'Discipline', lucidite: 'Lucidité', empathie: 'Empathie' };
  const DESC_TRAITS = {
    discipline: 'Obéir sous pression, tenir son rang, agir quand il le faut.',
    lucidite: 'Voir clair dans les manipulations, y compris les tiennes.',
    empathie: 'Ressentir pour les autres. Une force, ou une faiblesse.'
  };

  let minuteur = null;

  /* ---------- outils ---------- */
  const echapper = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function paragraphe(t) {
    const p = document.createElement('p');
    let h = echapper(t).replace(/\*(.+?)\*/g, '<em>$1</em>');
    if (/^«/.test(t)) p.className = 'dialogue';
    if (/^—/.test(t)) p.className = 'note';
    p.innerHTML = h;
    return p;
  }
  function afficherEcran(id) {
    document.querySelectorAll('.ecran').forEach(e => e.hidden = e.id !== id);
    window.scrollTo(0, 0);
  }

  /* ---------- portraits ---------- */
  LC.dessinerPortrait = function (canvas, cle, lieu) {
    const [base, expr] = (cle || '').split(':');      // ex. 'adelheid:colere'
    if (base === 'adelheid') return LC.dessinerAdelheid(canvas, 'infiltree', lieu, expr);
    if (base === 'adelheid-colonie') return LC.dessinerAdelheid(canvas, 'colonie', lieu, expr);
    if (cle === 'alexandra') return LC.dessinerAlexandraEnfant(canvas, lieu);
    if (!cle || cle === 'aucun') { const g = LC.grille(); LC.fond(g, lieu); return g.rendu(canvas); }
    return LC.dessinerSilhouette(canvas, cle, lieu);
  };

  /* ---------- jauges ---------- */
  function construireJauges() {
    const box = $('#jauges'); box.innerHTML = '';
    LC.JAUGES.forEach(j => {
      const d = document.createElement('div');
      d.className = 'jauge'; d.dataset.jauge = j;
      d.innerHTML = `<span class="nom">${NOMS_JAUGES[j]}<b class="sens"></b></span><span class="barre"><i></i></span><span class="point" aria-hidden="true">•</span>`;
      box.appendChild(d);
    });
  }
  function majJauges(variations = {}) {
    LC.JAUGES.forEach(j => {
      const d = document.querySelector(`.jauge[data-jauge="${j}"]`);
      d.querySelector('i').style.width = LC.etat.jauges[j] + '%';
      d.classList.toggle('danger', j === 'soupcons' ? LC.etat.jauges[j] >= 80 : LC.etat.jauges[j] <= 15);
      const v = variations[j];
      if (v) {
        const sens = d.querySelector('.sens');
        sens.textContent = v > 0 ? ' ▲' : ' ▼';
        d.classList.remove('hausse', 'baisse'); void d.offsetWidth;
        d.classList.add(v > 0 ? 'hausse' : 'baisse');
        setTimeout(() => { sens.textContent = ''; d.classList.remove('hausse', 'baisse'); }, 1400);
      }
    });
  }
  function viser(jauges) {
    document.querySelectorAll('.jauge').forEach(d => d.classList.toggle('visee', jauges.includes(d.dataset.jauge)));
  }

  /* ---------- fiche d'Alexandra ---------- */
  function ouvrirFiche() {
    const t = LC.etat.traits, box = $('#fiche-traits');
    box.innerHTML = '';
    LC.TRAITS.forEach(k => {
      const d = document.createElement('div'); d.className = 'trait';
      d.innerHTML = `<div class="trait-tete"><span>${NOMS_TRAITS[k]}</span><span>${t[k]} / 10</span></div>
        <div class="crans">${Array.from({ length: 10 }, (_, i) => `<i class="${i < t[k] ? 'plein' : ''}"></i>`).join('')}</div>
        <p>${DESC_TRAITS[k]}</p>`;
      box.appendChild(d);
    });
    const c = $('#fiche-portrait'); LC.dessinerAlexandraEnfant(c, 'etude');
    $('#fiche').hidden = false;
  }

  /* ---------- scène ---------- */
  function arreterMinuteur() { if (minuteur) { clearInterval(minuteur); minuteur = null; } $('#minuteur').hidden = true; }

  function montrerScene(id, depuisSauvegarde) {
    arreterMinuteur();
    const { s, variations } = LC.entrerScene(id, depuisSauvegarde);
    const ch = LC.chapitres[LC.etat.chapitre] || {};
    afficherEcran('ecran-jeu');
    $('#entete-chapitre').textContent = ch.titre ? `Chapitre ${ch.numero} · ${ch.titre}` : '';
    $('#entete-acte').textContent = s.acte ? `Acte ${s.acte}` : '';
    document.body.classList.toggle('pov-alexandra', s.pov === 'alexandra');
    LC.dessinerPortrait($('#portrait'), LC.valeur(s.portrait) || 'aucun', LC.valeur(s.lieu));
    const nom = LC.valeur(s.nom) || '';
    $('#nom').textContent = nom; $('#nom').hidden = !nom;
    majJauges(variations);
    const echecEntree = LC.verifierEchec(s);
    if (echecEntree) return montrerEchec(echecEntree);

    const texte = $('#texte'); texte.innerHTML = '';
    (LC.valeur(s.texte) || []).forEach(t => texte.appendChild(paragraphe(t)));

    const box = $('#choix'); box.innerHTML = '';
    const dispo = LC.choixDisponibles(s);
    if (dispo.length === 0) {
      if (s.fin) return boutonFin(box, s);
      return boutonContinuer(box, () => montrerScene(LC.valeur(s.suite)));
    }
    dispo.forEach(({ c, ouvert }, i) => {
      const b = document.createElement('button');
      b.className = 'choix';
      b.innerHTML = `<span class="puce">▸</span> ${echapper(LC.valeur(c.texte))}`;
      if (!ouvert) {
        b.disabled = true; b.classList.add('verrouille');
        b.innerHTML += `<span class="raison">${echapper(LC.valeur(c.raison) || 'Indisponible')}</span>`;
      } else {
        const cibles = LC.jaugesTouchees(c.effets);
        b.addEventListener('mouseenter', () => viser(cibles));
        b.addEventListener('focus', () => viser(cibles));
        b.addEventListener('mouseleave', () => viser([]));
        b.addEventListener('blur', () => viser([]));
        b.addEventListener('click', () => choisir(s, c));
      }
      box.appendChild(b);
    });
    if (s.minuteur) lancerMinuteur(s, dispo);
  }

  function lancerMinuteur(s, dispo) {
    const total = s.minuteur * 1000, debut = Date.now(), barre = $('#minuteur i');
    $('#minuteur').hidden = false;
    minuteur = setInterval(() => {
      const reste = Math.max(0, total - (Date.now() - debut));
      barre.style.width = (reste / total * 100) + '%';
      if (reste === 0) {
        arreterMinuteur();
        const defaut = dispo.find(d => d.c.parDefaut) || dispo[dispo.length - 1];
        choisir(s, defaut.c);
      }
    }, 50);
  }

  function choisir(s, c) {
    arreterMinuteur(); viser([]);
    const variations = LC.choisir(s, c);
    majJauges(variations);
    const echec = LC.verifierEchec(s);
    const prochaine = LC.valeur(c.suite) || LC.valeur(s.suite);
    if (!echec) { LC.etat.scene = prochaine; LC.etat.enAttente = true; LC.sauver(); }
    const suite = () => {
      if (echec) return montrerEchec(echec);
      montrerScene(prochaine);
    };
    const apres = LC.valeur(c.apres);
    if (apres) {
      const texte = $('#texte'); texte.innerHTML = '';
      (Array.isArray(apres) ? apres : [apres]).forEach(t => texte.appendChild(paragraphe(t)));
      const box = $('#choix'); box.innerHTML = '';
      boutonContinuer(box, suite);
    } else suite();
  }

  function boutonContinuer(box, action) {
    const b = document.createElement('button');
    b.className = 'choix continuer'; b.textContent = 'Continuer';
    b.addEventListener('click', action);
    box.appendChild(b); b.focus({ preventScroll: true });
  }
  function boutonFin(box) {
    const b = document.createElement('button');
    b.className = 'choix continuer'; b.textContent = 'Retour au titre';
    b.addEventListener('click', ecranTitre);
    box.appendChild(b);
  }

  /* ---------- écrans ---------- */
  function montrerEchec(echec) {
    afficherEcran('ecran-echec');
    $('#echec-titre').textContent = echec.titre;
    const t = $('#echec-texte'); t.innerHTML = '';
    echec.texte.forEach(x => t.appendChild(paragraphe(x)));
    const ch = LC.chapitres[LC.etat.chapitre];
    $('#echec-reprise').textContent = ch ? `Reprendre au début du chapitre ${ch.numero}` : 'Recommencer';
  }

  function ecranTitre() {
    afficherEcran('ecran-titre');
    $('#bouton-continuer').hidden = !LC.aUneSauvegarde();
    LC.dessinerAdelheid($('#titre-portrait'), 'colonie', 'colonie');
  }

  function demarrer() {
    construireJauges();
    $('#bouton-nouvelle').addEventListener('click', () => {
      if (LC.aUneSauvegarde() && !confirmerEcrasement()) return;
      LC.nouvellePartie(); montrerScene(LC.premiereScene);
    });
    $('#bouton-continuer').addEventListener('click', () => { if (LC.charger()) montrerScene(LC.etat.scene, !LC.etat.enAttente); });
    $('#bouton-apropos').addEventListener('click', () => { $('#apropos').hidden = false; });
    $('#fermer-apropos').addEventListener('click', () => { $('#apropos').hidden = true; });
    $('#bouton-fiche').addEventListener('click', ouvrirFiche);
    $('#fermer-fiche').addEventListener('click', () => { $('#fiche').hidden = true; });
    $('#bouton-menu').addEventListener('click', ecranTitre);
    $('#echec-reprise').addEventListener('click', () => {
      const id = LC.reprendreChapitre();
      montrerScene(id || LC.premiereScene);
    });
    ecranTitre();
  }

  // Remplace la boîte de dialogue du navigateur par une confirmation intégrée.
  let confirmation = false;
  function confirmerEcrasement() {
    if (confirmation) { confirmation = false; return true; }
    confirmation = true;
    $('#bouton-nouvelle').textContent = 'Effacer la partie en cours ?';
    setTimeout(() => { confirmation = false; $('#bouton-nouvelle').textContent = 'Nouvelle partie'; }, 4000);
    return false;
  }

  LC.montrerScene = montrerScene;
  document.addEventListener('DOMContentLoaded', demarrer);
})();
