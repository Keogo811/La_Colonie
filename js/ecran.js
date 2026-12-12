/* La Colonie — l'écran du visual novel.
   Bande du haut : décor, personnages présents au centre, Adelheid à droite.
   Bande du milieu : le texte. Bande du bas : les choix. */
(function () {
  const LC = window.LA_COLONIE, R = LC.vn;
  const $ = id => document.getElementById(id);
  const ecran = $('ecran'), haut = $('haut'), milieu = $('milieu');
  const NOMS_JAUGES = { colonie: 'Colonie', famille: 'Famille', alexandra: 'Alexandra', soupcons: 'Soupçons' };
  const NOMS_TRAITS = { discipline: 'discipline', lucidite: 'lucidité', empathie: 'empathie' };
  const VITESSES = [['lente', 28], ['normale', 55], ['rapide', 120], ['instantanée', 0]];

  const ui = LC.ui = {};
  const etatEcran = {
    presents: new Map(), parle: null, adelVisible: true, adelLook: 'infiltree', adelExpr: 'neutre', adelAnim: null,
    frappe: null, texteComplet: '', fini: true, auto: false, rapide: false, minuteurAuto: null, minuteurChoix: null,
    vitesse: 1, histo: [], acte: null, lieu: null
  };
  try { const v = +localStorage.getItem('la-colonie-vitesse'); if (v >= 0 && v < VITESSES.length) etatEcran.vitesse = v; } catch (e) { }

  /* ---------- mise à l'échelle 1280 × 720 ---------- */
  let largeurEcran = 1280;
  function ajuster() {
    // sur les écrans plus larges que 16:9 (téléphones en paysage), l'écran s'élargit au lieu de laisser des bandes noires
    largeurEcran = Math.round(Math.min(Math.max(1280, 720 * innerWidth / innerHeight), 1680));
    ecran.style.width = largeurEcran + 'px';
    const s = Math.min(innerWidth / largeurEcran, innerHeight / 720);
    ecran.style.transform = `scale(${s})`;
    ecran.style.left = Math.round((innerWidth - largeurEcran * s) / 2) + 'px';
    ecran.style.top = Math.round((innerHeight - 720 * s) / 2) + 'px';
    ecran.classList.toggle('compact', s < 0.78);
    if (typeof disposer === 'function' && etatEcran.presents) disposer();
  }
  addEventListener('resize', ajuster); ajuster();

  /* ---------- distribution ---------- */
  function fichePerso(qui) {
    const d = LC.DISTRIBUTION[qui];
    if (!d) throw new Error('Personnage inconnu dans la distribution : ' + qui);
    return d;
  }
  const nomDe = qui => { const n = fichePerso(qui).nom; return typeof n === 'function' ? n(LC.etat) : n; };

  /* ---------- décor ---------- */
  function poserDecor(lieu, fondu) {
    if (lieu === etatEcran.lieu) return;
    etatEcran.lieu = lieu;
    const souvenir = lieu.startsWith('souvenir:');
    if (souvenir) lieu = lieu.slice(9);
    haut.classList.toggle('souvenir', souvenir);
    const c = $('decor');
    if (!fondu) return LC.dessinerDecor(c, lieu);
    c.style.opacity = 0;
    setTimeout(() => { LC.dessinerDecor(c, lieu); c.style.opacity = 1; }, 260);
  }

  /* ---------- personnages ---------- */
  function ajouterPerso(qui, expr) {
    if (etatEcran.presents.has(qui)) { if (expr) changerExpr(qui, expr); return; }
    const d = fichePerso(qui), el = document.createElement('div');
    el.className = 'perso entre';
    const c = document.createElement('canvas'); c.width = 80; c.height = 80;
    el.appendChild(c);
    el.addEventListener('click', e => { e.stopPropagation(); const p = etatEcran.presents.get(qui); if (p) { p.anim.auHasard(); sursaut(el); } });
    $('scene-persos').appendChild(el);
    const variante = typeof d.variante === 'function' ? d.variante(LC.etat) : (d.variante || 0);
    const anim = LC.animerPersonnage(c, d.perso, 'transparent', variante, expr || d.expr || 'neutre');
    etatEcran.presents.set(qui, { el, anim, expr: expr || 'neutre' });
    disposer();
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('entre')));
  }
  function retirerPerso(qui, immediat) {
    const p = etatEcran.presents.get(qui);
    if (!p) return;
    etatEcran.presents.delete(qui);
    p.anim.stop();
    if (immediat) p.el.remove(); else { p.el.classList.add('sort'); setTimeout(() => p.el.remove(), 400); }
    if (etatEcran.parle === qui) etatEcran.parle = null;
    disposer();
  }
  function changerExpr(qui, expr) {
    if (qui === 'adel') { etatEcran.adelExpr = expr; if (etatEcran.adelAnim) etatEcran.adelAnim.expression(expr); return; }
    const p = etatEcran.presents.get(qui);
    if (p && expr && p.expr !== expr) { p.expr = expr; p.anim.expression(expr); }
  }
  function disposer() {
    const liste = [...etatEcran.presents.keys()], n = liste.length;
    const largeur = largeurEcran - (etatEcran.adelVisible ? 400 : 0), parle = etatEcran.parle;
    const base = n <= 1 ? 5 : n <= 3 ? 4 : 3;
    liste.forEach((qui, i) => {
      const p = etatEcran.presents.get(qui);
      const centre = n === 1 ? largeur / 2 : 70 + (i + 0.5) * ((largeur - 140) / n);
      const enAvant = parle === qui;
      const s = enAvant && n > 1 ? Math.min(5, base + 1) : base;
      p.el.style.left = (centre - 40) + 'px';
      p.el.style.transform = `scale(${s})`;
      p.el.style.zIndex = enAvant ? 10 : 1 + i;
      p.el.classList.toggle('eteint', !!parle && !enAvant && (parle !== 'adel' || n > 2));
      p.el.classList.toggle('mi-eteint', parle === 'adel' && n <= 2);
    });
    $('adel').classList.toggle('mi-eteint', !!parle && parle !== 'adel');
  }

  /* ---------- Adelheid ---------- */
  function poserAdel(visible, look) {
    if (look && look !== etatEcran.adelLook) { etatEcran.adelLook = look; relancerAdel(); }
    if (visible !== etatEcran.adelVisible) {
      etatEcran.adelVisible = visible;
      haut.classList.toggle('sans-adel', !visible);
      disposer();
    }
  }
  function sursaut(el) { el.classList.remove('sursaut'); void el.offsetWidth; el.classList.add('sursaut'); }
  $('adel').addEventListener('click', e => { e.stopPropagation(); if (etatEcran.adelAnim) { etatEcran.adelAnim.auHasard(); sursaut($('adel-canvas')); } });
  function relancerAdel() {
    if (etatEcran.adelAnim) etatEcran.adelAnim.stop();
    etatEcran.adelAnim = LC.animerAdelheid($('adel-canvas'), etatEcran.adelLook, 'transparent', etatEcran.adelExpr);
  }

  /* ---------- jauges ---------- */
  function dessinerJauges() {
    const j = LC.etat.jauges;
    $('jauges').innerHTML = LC.JAUGES.map(k => {
      const danger = k === 'soupcons' ? j[k] >= 75 : j[k] <= 20;
      return `<div class="jauge ${k}${danger ? ' danger' : ''}" data-j="${k}">${NOMS_JAUGES[k]}<b><i style="width:${j[k]}%"></i></b></div>`;
    }).join('');
  }
  ui.variations = function (v) {
    const cles = Object.keys(v || {});
    if (!cles.length) return;
    dessinerJauges();
    cles.forEach(k => {
      const s = document.createElement('span'), monte = v[k] > 0;
      if (k.startsWith('trait:')) s.textContent = `Alexandra : ${NOMS_TRAITS[k.slice(6)]} ${monte ? '▲' : '▼'}`;
      else {
        s.textContent = `${NOMS_JAUGES[k]} ${monte ? '▲' : '▼'}${Math.abs(v[k]) >= 10 ? (monte ? '▲' : '▼') : ''}`;
        const mauvais = k === 'soupcons' ? monte : !monte;
        if (mauvais) s.className = 'bas';
        const el = document.querySelector(`.jauge[data-j="${k}"]`); if (el) el.classList.add('pulse');
      }
      const zone = $('variations'); zone.appendChild(s);
      while (zone.children.length > 5) zone.firstChild.remove();
      setTimeout(() => s.remove(), 3600);
    });
  };

  /* ---------- texte ---------- */
  function vitesse() { return VITESSES[etatEcran.vitesse][1]; }
  function ecrire(texte) {
    clearInterval(etatEcran.frappe); clearTimeout(etatEcran.minuteurAuto);
    const el = $('texte');
    etatEcran.texteComplet = texte; etatEcran.fini = false;
    milieu.classList.remove('pret');
    const cps = etatEcran.rapide ? 0 : vitesse();
    if (!cps) return terminerTexte();
    let n = 0; el.textContent = '';
    const pas = Math.max(1, Math.round(cps / 60));
    etatEcran.frappe = setInterval(() => {
      n += pas; el.textContent = texte.slice(0, n);
      if (n >= texte.length) terminerTexte();
    }, 1000 / 60);
  }
  function terminerTexte() {
    clearInterval(etatEcran.frappe);
    $('texte').textContent = etatEcran.texteComplet;
    etatEcran.fini = true;
    milieu.classList.add('pret');
    if (etatEcran.rapide) etatEcran.minuteurAuto = setTimeout(avancer, 70);
    else if (etatEcran.auto) etatEcran.minuteurAuto = setTimeout(avancer, 1300 + etatEcran.texteComplet.length * 38);
  }
  function avancer() {
    if (R.attente !== 'ligne' || voileOuvert()) return;
    if (!etatEcran.fini) return terminerTexte();
    clearTimeout(etatEcran.minuteurAuto);
    R.avancer();
  }

  ui.ligne = function (L) {
    const t = R.texte(L.t);
    let nom = '', classe = 'narration', parle = null, hnom = '';
    if (L.type === 'p') { classe = 'pensee'; parle = 'adel'; if (L.a) changerExpr('adel', L.a); }
    else if (L.type === 'a') { classe = 'dialogue'; parle = 'adel'; nom = 'Adelheid'; changerExpr('adel', L.a); }
    else if (L.type === 'd') {
      classe = 'dialogue'; nom = nomDe(L.qui);
      if (etatEcran.presents.has(L.qui)) { parle = L.qui; if (L.e) changerExpr(L.qui, L.e); }
    }
    else if (L.type === 'voix') { classe = 'dialogue'; nom = L.nom; }
    hnom = nom;
    etatEcran.parle = parle; disposer();
    $('nom').textContent = nom;
    $('texte').className = classe;
    milieu.classList.remove('attend-choix');
    viderChoix();
    etatEcran.histo.push({ c: classe, nom: hnom, t });
    if (etatEcran.histo.length > 400) etatEcran.histo.shift();
    ecrire(t);
  };

  /* ---------- choix ---------- */
  function viderChoix() {
    $('choix').innerHTML = ''; $('choix').classList.remove('un'); $('bas').classList.remove('deborde');
    clearInterval(etatEcran.minuteurChoix); $('minuteur').hidden = true;
    document.querySelectorAll('.jauge.cible').forEach(e => e.classList.remove('cible'));
  }
  ui.choix = function (options, minuteur) {
    etatEcran.rapide = false; $('b-rapide').classList.remove('actif');
    clearTimeout(etatEcran.minuteurAuto);
    milieu.classList.add('attend-choix'); milieu.classList.remove('pret');
    viderChoix();
    const zone = $('choix');
    if (options.length === 1) zone.classList.add('un');
    options.forEach(({ o, ouvert }, i) => {
      const b = document.createElement('button');
      b.className = 'option'; b.style.animationDelay = (i * 60) + 'ms';
      b.innerHTML = (o.tag ? `<span class="tag">[${o.tag}]</span>` : '') + echapper(R.texte(o.t)) + (!ouvert && o.raison ? `<span class="raison">${echapper(R.texte(o.raison))}</span>` : '');
      if (!ouvert) b.disabled = true;
      const touchees = LC.jaugesTouchees(o.effets);
      b.addEventListener('mouseenter', () => touchees.forEach(j => { const e = document.querySelector(`.jauge[data-j="${j}"]`); if (e) e.classList.add('cible'); }));
      b.addEventListener('mouseleave', () => document.querySelectorAll('.jauge.cible').forEach(e => e.classList.remove('cible')));
      b.addEventListener('click', e => { e.stopPropagation(); if (ouvert) choisir(o); });
      zone.appendChild(b);
    });
    zone.scrollTop = 0;
    const majDebord = () => $('bas').classList.toggle('deborde', zone.scrollHeight - zone.scrollTop - zone.clientHeight > 6);
    zone.onscroll = majDebord; setTimeout(majDebord, 450);
    if (minuteur) {
      const barre = $('minuteur'), i = barre.querySelector('i'), debut = Date.now();
      barre.hidden = false; i.style.width = '100%';
      etatEcran.minuteurChoix = setInterval(() => {
        const reste = 1 - (Date.now() - debut) / (minuteur * 1000);
        i.style.width = Math.max(0, reste * 100) + '%';
        if (reste <= 0) {
          const ouverts = options.filter(x => x.ouvert);
          const def = ouverts.find(x => x.o.defaut) || ouverts[ouverts.length - 1];
          choisir(def.o);
        }
      }, 50);
    }
  };
  function choisir(o) {
    if (R.attente !== 'choix') return;
    etatEcran.histo.push({ c: 'choix', nom: '', t: '→ ' + R.texte(o.t) });
    viderChoix();
    milieu.classList.remove('attend-choix');
    R.choisir(o);
  }
  const echapper = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- scènes ---------- */
  ui.scene = function (s) {
    $('titre').hidden = true; $('echec').hidden = true; $('fin').hidden = true;
    poserDecor(s.lieu || 'noir', true);
    haut.classList.toggle('nuit', !!s.nuit);
    haut.querySelectorAll('.calque').forEach(c => c.remove());
    [...etatEcran.presents.keys()].forEach(q => retirerPerso(q, true));
    etatEcran.parle = null;
    etatEcran.adelExpr = s.adelExpr || 'neutre';
    const look = s.tenue || 'infiltree';
    if (!etatEcran.adelAnim || look !== etatEcran.adelLook) { etatEcran.adelLook = look; relancerAdel(); }
    else etatEcran.adelAnim.expression(etatEcran.adelExpr);
    poserAdel(s.adel !== false);
    (s.presents || []).forEach(p => { const [q, e] = p.split(':'); ajouterPerso(q, e); });
    $('lieu-acte').textContent = [s.acte ? 'Acte ' + s.acte : '', s.nomLieu || ''].filter(Boolean).join(' · ');
    if (s.carte || (s.acte && s.acte !== etatEcran.acte && s.titre)) {
      const c = $('carte-acte'); c.hidden = true; void c.offsetWidth;
      $('carte-acte-titre').textContent = s.carte ? s.carte[0] : 'Acte ' + s.acte;
      $('carte-acte-sous').textContent = s.carte ? s.carte[1] || '' : s.titre;
      c.hidden = false;
    }
    if (s.acte) etatEcran.acte = s.acte;
    etatEcran.histo.push({ c: 'scene', nom: '', t: s.nomLieu || '' });
    dessinerJauges();
  };
  ui.entre = (q, e) => ajouterPerso(q, e);
  ui.sort = q => retirerPerso(q);
  ui.expr = (q, e) => changerExpr(q, e);
  ui.lieu = l => poserDecor(l, true);

  /* ---------- animations spéciales ---------- */
  function calque(classe, duree) {
    const d = document.createElement('div'); d.className = 'calque ' + classe; haut.appendChild(d);
    if (duree) setTimeout(() => d.remove(), duree);
    return d;
  }
  function rejouer(el, classe) { el.classList.remove(classe); void el.offsetWidth; el.classList.add(classe); }
  const pixels = (lignes, palette) => {
    const c = document.createElement('canvas'); c.width = lignes[0].length; c.height = lignes.length;
    const x = c.getContext('2d');
    lignes.forEach((l, j) => [...l].forEach((ch, i) => { if (palette[ch]) { x.fillStyle = palette[ch]; x.fillRect(i, j, 1, 1); } }));
    return c;
  };
  const CHAT = [
    ['..............o..o', '.............oooooo', 'o...........oo.k.ko', '.o.oooooooooooooooo', '..ooooooooooooooo..', '..oOoooooooooOoo...', '..o.o........o.o...', '.o...o......o...o..'],
    ['..............o..o', '.............oooooo', '.o..........oo.k.ko', 'o..oooooooooooooooo', '..ooooooooooooooo..', '..oOoooooooooOoo...', '...oo........oo....', '...o.o......o.o....']
  ];
  function encre() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 20; c.className = 'calque encre';
    const x = c.getContext('2d'); let r = 1;
    const dessiner = () => {
      x.clearRect(0, 0, 64, 20); x.fillStyle = '#0b0a12';
      for (let j = 0; j < 20; j++) for (let i = 0; i < 64; i++) {
        const d = Math.hypot((i - 32) / 2.2, j - 10), bruit = ((i * 7 + j * 13) % 5) * 0.4;
        if (d < r + bruit) x.fillRect(i, j, 1, 1);
      }
      [[12, 4], [50, 15], [20, 17], [44, 3], [56, 8]].forEach(([i, j], k) => { if (r > 4 + k) x.fillRect(i, j, 1 + (k % 2), 1); });
    };
    haut.appendChild(c);
    const t = setInterval(() => { r += 1.4; dessiner(); if (r > 9) clearInterval(t); }, 40);
    setTimeout(() => c.classList.add('part'), 1600); setTimeout(() => c.remove(), 2600);
  }
  function lettre(ouvrir) {
    const ancienne = haut.querySelector('.lettre');
    if (!ouvrir) { if (ancienne) { ancienne.classList.add('part'); setTimeout(() => ancienne.remove(), 500); } return; }
    if (ancienne) return;
    const c = document.createElement('canvas'); c.width = 60; c.height = 72; c.className = 'calque lettre';
    const x = c.getContext('2d'), P = (i, j, col) => { x.fillStyle = col; x.fillRect(i, j, 1, 1); };
    for (let j = 0; j < 72; j++) for (let i = 0; i < 60; i++) P(i, j, (i * 3 + j * 7) % 11 ? '#e6dcc4' : '#dcd0b4');
    for (let j = 10; j < 62; j += 4) for (let i = 13; i < 47; i++) if ((i * 5 + j) % 9 && !(j > 50 && i > 34)) P(i, j, '#6a6258');
    // les marges : fleur, oiseau, cercle, tiges
    [[5, 12], [4, 11], [6, 11], [4, 13], [6, 13], [5, 14], [5, 15], [5, 16]].forEach(([i, j]) => P(i, j, '#8a3a4a'));
    [[52, 22], [53, 21], [54, 22], [55, 21], [56, 22], [54, 23]].forEach(([i, j]) => P(i, j, '#3a4a6a'));
    for (let a = 0; a < 16; a++) P(Math.round(6 + Math.cos(a / 2.5) * 3), Math.round(38 + Math.sin(a / 2.5) * 3), '#3a5a4a');
    for (let j = 50; j < 66; j++) { P(52, j, '#4a6a3a'); if (j % 4 === 0) { P(53, j - 1, '#4a6a3a'); P(54, j - 2, '#4a6a3a'); } P(56, j - 3, '#4a6a3a'); }
    haut.appendChild(c);
  }
  ui.effet = function (nom) {
    if (etatEcran.rapide) return;
    switch (nom) {
      case 'secousse': rejouer(haut, 'secousse'); break;
      case 'flash': calque('flash', 700); break;
      case 'coup': calque('coup', 500); rejouer(haut, 'secousse'); break;
      case 'alarme': calque('alarme', 2600); break;
      case 'chat': {
        const imgs = CHAT.map(l => pixels(l, { o: '#d0782c', O: '#9a521c', k: '#1a1410' }));
        const c = document.createElement('canvas'); c.width = 19; c.height = 8; c.className = 'calque chat';
        const x = c.getContext('2d'); let f = 0;
        const t = setInterval(() => { x.clearRect(0, 0, 19, 8); x.drawImage(imgs[f++ % 2], 0, 0); }, 90);
        haut.appendChild(c); setTimeout(() => { clearInterval(t); c.remove(); }, 1500);
        break;
      }
      case 'encre': encre(); break;
      case 'tir': calque('tir', 260); rejouer(haut, 'secousse'); break;
      case 'eclair': calque('eclair', 900); break;
      case 'sang': {
        const c = document.createElement('canvas'); c.width = 160; c.height = 50; c.className = 'calque sang';
        const x = c.getContext('2d');
        for (let k = 0; k < 70; k++) { const a = Math.random() * 6.28, d = Math.pow(Math.random(), 1.6) * 40; x.fillStyle = k % 3 ? '#5a0a0e' : '#7a1014'; x.fillRect(Math.round(80 + Math.cos(a) * d * 1.6), Math.round(25 + Math.sin(a) * d * 0.5), 1 + (k % 2), 1); }
        haut.appendChild(c); setTimeout(() => c.classList.add('part'), 1800); setTimeout(() => c.remove(), 3000);
        break;
      }
      case 'lettre': lettre(true); break;
      case 'lettre-fin': lettre(false); break;
    }
  };
  ui.adel = (v, look) => poserAdel(v, look);

  /* ---------- échec et fin ---------- */
  ui.echec = function (e) {
    etatEcran.rapide = false; etatEcran.auto = false; majBoutons();
    clearTimeout(etatEcran.minuteurAuto); viderChoix();
    $('echec-titre').textContent = e.titre;
    $('echec-texte').innerHTML = (e.texte || []).map(p => `<p>${echapper(p)}</p>`).join('') + `<p class="note">Le chapitre reprend à son début.</p>`;
    $('echec').hidden = false;
  };
  ui.finChapitre = function (suite) {
    etatEcran.rapide = false; etatEcran.auto = false; majBoutons(); viderChoix();
    const n = LC.etat.chapitre || 1, bilan = (LC.bilans && LC.bilans[n]) ? LC.bilans[n](LC.etat) : [];
    $('fin-titre').textContent = 'Fin du chapitre ' + ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][n];
    $('fin-texte').innerHTML = bilan.map(p => `<p>${echapper(p)}</p>`).join('');
    etatEcran.suiteChapitre = suite && LC.scenes[suite] ? suite : null;
    $('fin-suite').hidden = !etatEcran.suiteChapitre;
    // la sauvegarde reste : après la dernière scène écrite, « Continuer » y ramène
    if (etatEcran.suiteChapitre) { LC.etat.scene = etatEcran.suiteChapitre; LC.sauver(); }
    $('fin').hidden = false;
  };

  /* ---------- fenêtres ---------- */
  const voiles = ['historique', 'fiche', 'menu', 'apropos', 'arbre'];
  const voileOuvert = () => voiles.some(v => !$(v).hidden) || !$('titre').hidden || !$('echec').hidden || !$('fin').hidden;
  function ouvrir(id) {
    if (id === 'historique') {
      let html = '', precedent = null;
      etatEcran.histo.slice(-200).forEach(h => {
        if (h.c === 'scene') { if (h.t) html += `<div class="h-scene">${echapper(h.t)}</div>`; precedent = null; return; }
        if (h.c === 'choix') { html += `<p class="h-choix">${echapper(h.t.replace(/^→ /, ''))}</p>`; precedent = null; return; }
        const qui = h.c === 'pensee' ? '§pensee' : (h.nom || '§narration');
        const nouveau = qui !== precedent;
        if (nouveau && h.nom) html += `<div class="h-nom">${echapper(h.nom)}</div>`;
        html += `<p class="h-${h.c === 'pensee' ? 'pensee' : h.nom ? 'dialogue' : 'n'}${nouveau ? ' h-debut' : ''}">${echapper(h.t)}</p>`;
        precedent = qui;
      });
      $('historique-liste').innerHTML = html;
      setTimeout(() => { const f = $('historique').querySelector('.fenetre'); f.scrollTop = f.scrollHeight; }, 0);
    }
    if (id === 'fiche') {
      const t = LC.etat.traits, a = LC.etat.jauges.alexandra;
      const lien = a < 15 ? 'Elle a peur de toi.' : a < 30 ? 'Elle t\'observe, méfiante et curieuse.' : a < 50 ? 'Elle cherche ton approbation.' : a < 70 ? 'Elle t\'attend chaque matin.' : 'Elle te fait confiance. Entièrement.';
      const barre = v => '■'.repeat(Math.round(v / 2)) + '□'.repeat(10 - Math.round(v / 2)) + `  ${Math.floor(v)}/20`;
      $('fiche-contenu').innerHTML = Object.keys(NOMS_TRAITS).map(k => `<div class="fiche-ligne"><span>${NOMS_TRAITS[k][0].toUpperCase() + NOMS_TRAITS[k].slice(1)}</span><span>${barre(t[k])}</span></div>`).join('') + `<p>${lien}</p>`;
    }
    $(id).hidden = false;
    clearTimeout(etatEcran.minuteurAuto);
  }
  function fermer() { voiles.forEach(v => $(v).hidden = true); if (etatEcran.fini && (etatEcran.auto || etatEcran.rapide) && R.attente === 'ligne') terminerTexte(); }
  document.querySelectorAll('.voile .fermer').forEach(b => b.addEventListener('click', fermer));
  voiles.forEach(v => $(v).addEventListener('click', e => { if (e.target === $(v)) fermer(); }));

  function majBoutons() { $('b-auto').classList.toggle('actif', etatEcran.auto); $('b-rapide').classList.toggle('actif', etatEcran.rapide); }
  $('b-historique').onclick = e => { e.stopPropagation(); ouvrir('historique'); };
  $('b-fiche').onclick = e => { e.stopPropagation(); ouvrir('fiche'); };
  $('b-menu').onclick = e => { e.stopPropagation(); ouvrir('menu'); };
  $('b-auto').onclick = e => { e.stopPropagation(); etatEcran.auto = !etatEcran.auto; etatEcran.rapide = false; majBoutons(); if (etatEcran.fini && R.attente === 'ligne') terminerTexte(); };
  $('b-rapide').onclick = e => { e.stopPropagation(); etatEcran.rapide = !etatEcran.rapide; majBoutons(); if (etatEcran.rapide && R.attente === 'ligne') terminerTexte(); };
  $('m-reprendre').onclick = fermer;
  const majVitesse = () => { $('m-vitesse').textContent = 'Vitesse du texte : ' + VITESSES[etatEcran.vitesse][0]; };
  $('m-vitesse').onclick = () => { etatEcran.vitesse = (etatEcran.vitesse + 1) % VITESSES.length; try { localStorage.setItem('la-colonie-vitesse', etatEcran.vitesse); } catch (e) { } majVitesse(); };
  majVitesse();
  $('m-chapitre').onclick = () => { fermer(); etatEcran.histo = []; R.recommencerChapitre(); };
  $('m-titre').onclick = () => { fermer(); montrerTitre(); };
  $('echec-reprise').onclick = () => { $('echec').hidden = true; etatEcran.histo = []; R.recommencerChapitre(); };
  $('fin-retour').onclick = () => montrerTitre();
  $('fin-suite').onclick = () => { $('fin').hidden = true; R.entrer(etatEcran.suiteChapitre); };
  $('b-nouvelle').onclick = () => { etatEcran.histo = []; R.nouvellePartie(); };
  $('b-continuer').onclick = () => { etatEcran.histo = []; R.continuer(); };
  $('b-apropos').onclick = () => ouvrir('apropos');
  const ouvrirArbre = e => { if (e) e.stopPropagation(); clearTimeout(etatEcran.minuteurAuto); LC.arbre.ouvrir(); };
  $('b-arbre').onclick = ouvrirArbre; $('b-arbre-titre').onclick = ouvrirArbre; $('fin-arbre').onclick = ouvrirArbre;
  function pleinEcran() {
    const d = document.documentElement;
    if (document.fullscreenElement) return document.exitFullscreen && document.exitFullscreen();
    const p = d.requestFullscreen ? d.requestFullscreen() : d.webkitRequestFullscreen ? d.webkitRequestFullscreen() : null;
    Promise.resolve(p).then(() => { try { screen.orientation.lock('landscape').catch(() => { }); } catch (e) { } }).catch(() => { });
  }
  $('b-plein').onclick = pleinEcran;
  $('m-plein').onclick = () => { fermer(); pleinEcran(); };
  if (!document.documentElement.requestFullscreen && !document.documentElement.webkitRequestFullscreen) { $('b-plein').hidden = true; $('m-plein').hidden = true; }

  function montrerTitre() {
    clearInterval(etatEcran.frappe); clearTimeout(etatEcran.minuteurAuto); viderChoix();
    etatEcran.auto = etatEcran.rapide = false; majBoutons(); R.attente = null;
    $('fin').hidden = true; $('echec').hidden = true;
    $('b-continuer').hidden = !LC.lireSauvegarde();
    LC.dessinerDecor($('titre-decor'), 'route');
    $('titre').hidden = false;
  }

  /* ---------- entrées ---------- */
  milieu.addEventListener('click', avancer);
  haut.addEventListener('click', e => { if (!e.target.closest('#boutons')) avancer(); });
  milieu.addEventListener('wheel', e => { if (e.deltaY < 0 && R.attente === 'ligne') ouvrir('historique'); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (voiles.some(v => !$(v).hidden)) fermer(); else if ($('titre').hidden) ouvrir('menu'); return; }
    if (voileOuvert()) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); avancer(); }
    else if (e.key === 'h' || e.key === 'H') ouvrir('historique');
    else if (e.key === 'f' || e.key === 'F') ouvrir('fiche');
    else if (e.key === 't' || e.key === 'T') ouvrirArbre();
    else if (e.key === 'a' || e.key === 'A') $('b-auto').click();
    else if (e.key === 's' || e.key === 'S') $('b-rapide').click();
    else if (R.attente === 'choix' && /^[1-9]$/.test(e.key)) { const b = $('choix').children[+e.key - 1]; if (b && !b.disabled) b.click(); }
  });

  dessinerJauges();
  montrerTitre();
})();
