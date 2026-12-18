/* La Colonie — portraits neutres des personnages (hors Adelheid).
   Même grille que les autres portraits : 96×96, recadrée en 80×80, contour sombre.
   Chaque entrée de LC.PERSONNAGES a : nom, description, et dessiner(canvas, lieu, variante). */
(function () {
  const LC = window.LA_COLONIE;

  /* ================= PALETTES ================= */
  const PEAU = {
    enfant: { L: '#fcf2ec', M: '#f6e4db', S: '#e6c9bc', D: '#caa698' },
    clair:  { L: '#f8eae1', M: '#efdacd', S: '#d8b8a9', D: '#b59186' },
    mat:    { L: '#efd6c3', M: '#dfbea5', S: '#c39c82', D: '#987660' },
    burine: { L: '#e9c8ae', M: '#d3a88b', S: '#b4856a', D: '#86604b' },
    pale:   { L: '#eee3db', M: '#dccbc1', S: '#bca69c', D: '#927c75' },
    age:    { L: '#f0dccf', M: '#e2c6b6', S: '#c7a596', D: '#9e7d70' }
  };
  const YEUX = {
    vert:  { D: '#3a6542', M: '#6fa56b', L: '#b4dca2' },
    brun:  { D: '#35200f', M: '#62402a', L: '#946645' },
    bleu:  { D: '#22406a', M: '#4c7db6', L: '#9dc2e8' },
    glace: { D: '#3b5368', M: '#7fa3bf', L: '#cfe2ef' },
    gris:  { D: '#383d46', M: '#69727e', L: '#a7afb9' },
    violet:{ D: '#3a1d68', M: '#7a4cc4', L: '#c4a1ff' },
    glacier:{ D: '#2c2840', M: '#6e6a92', L: '#c2c4dc' },
    vide:  { D: '#b4b8c0', M: '#cfd2d8', L: '#e4e6ea' },
    noisette:{ D: '#4a3220', M: '#7a5636', L: '#a98258' }
  };
  const OMBRE = '#17141b', OMBRE2 = '#211d26';

  /* ================= OUTILS DE DESSIN ================= */
  function tete(g, o) {
    const p = o.peau, top = o.top, chin = o.chin, cy = o.cheekY, L = o.largeur, m = o.menton || 4.5;
    const hw = y => {
      if (y < top || y > chin) return -1;
      if (y <= cy) { const d = (y - cy) / (cy - top + 2); return L * Math.sqrt(Math.max(0, 1 - d * d)); }
      const t = (y - cy) / (chin - cy);
      if (o.forme === 'rond') return Math.max(m, L * Math.sqrt(Math.max(0, 1 - Math.pow(t, 2.4))));
      if (o.forme === 'carre') return L - (L - m) * Math.pow(t, 2.6);
      return m + (L - m) * (1 - Math.pow(t, 1.6));
    };
    if (o.oreilles !== false) {
      g.ell(48 - L - 0.3, cy + 1, 1.8, 3.6, (x, y, nx) => nx < 0 ? p.D : p.S);
      g.ell(47.6 + L + 0.3, cy + 1, 1.8, 3.6, () => p.S);
    }
    for (let y = top; y <= chin; y++) {
      const w = hw(y);
      for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
        const e = x - (48 - w);
        let c = p.M;
        if (e < 3.5) c = p.S;
        if (e < 1.2) c = p.D;
        if (x > 48 + w - 3 && y < cy + 4) c = p.L;
        g.set(x, y, c);
      }
    }
    if (o.joues) [[48 - L + 4, cy + 6], [48 - L + 5, cy + 7], [48 + L - 4, cy + 6]].forEach(([x, y]) => g.set(x, y, p.S));
    VISAGE = { p, hw, top, chin, yeux: null, peauOrigine: new Set([p.L, p.M, p.S, p.D]) };
    return hw;
  }

  function cou(g, p, x0, x1, y0, y1) {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      let c = p.M;
      if (x < x0 + 3) c = p.S;
      if (y < y0 + 5 && x < x1 - 2) c = p.S;
      if (y < y0 + 2) c = p.D;
      g.set(x, y, c);
    }
  }

  // Buste : épaules qui s'élargissent à partir de y0. Renvoie la demi-largeur par rangée.
  function buste(g, o) {
    const y0 = o.y0 || 80, H = 96;
    const hwB = y => o.cou + Math.min(1, (y - y0) / 9) * (o.epaules - o.cou);
    for (let y = y0; y < H; y++) {
      const hw = hwB(y);
      for (let x = Math.ceil(48 - hw); x <= Math.floor(47.99 + hw); x++) {
        let c = o.M;
        if (x > 47 + hw - 5) c = o.L;
        if (x < 48 - hw + 4) c = o.S;
        g.set(x, y, c);
      }
    }
    return hwB;
  }

  // Motif répété sur le vêtement (dans la zone du buste uniquement)
  function motif(g, type, c1, c2, yMin, hwB, sauf) {
    for (let y = yMin; y < 96; y++) {
      const hw = hwB(y);
      for (let x = Math.ceil(48 - hw) + 2; x <= Math.floor(47.99 + hw) - 2; x++) {
        if (sauf && sauf(x, y)) continue;
        let on = false, c = c1;
        if (type === 'rayures') on = (x + 400) % 6 < 1;
        if (type === 'losanges') { const a = (x + y) % 8, b = (x - y + 400) % 8; on = a === 0 || b === 0; c = (a === 0 && b === 0) ? c2 : c1; }
        if (type === 'brocart') on = ((x * 3 + y * 5) % 11 === 0) || ((x + y * 2) % 13 === 0 && y % 2 === 0);
        if (type === 'damier') on = (Math.floor(x / 4) + Math.floor(y / 4)) % 2 === 0 && (x + y) % 2 === 0;
        if (type === 'pieces') on = (x * 7 + y * 3) % 23 === 0 || (x * 5 + y * 11) % 29 === 0;
        if (on) g.set(x, y, c);
      }
    }
  }

  /* ================= EXPRESSIONS =================
     Une expression modifie les sourcils, les yeux, la bouche et le teint. Elle est appliquée
     automatiquement par yeux(), bouche() et finir() pendant le dessin d'un portrait. */
  const EXPRESSIONS = {
    neutre:        { nom: 'Neutre' },
    joie:          { nom: 'Joie', bouche: 'grand-sourire', sourcils: 'arque' },
    rire:          { nom: 'Rire', bouche: 'grand-sourire', yeux: { fermesJoie: true }, rougeurs: true },
    triste:        { nom: 'Tristesse', sourcils: 'triste', yeux: { couvre: 1 }, bouche: 'triste' },
    larmes:        { nom: 'Larmes', sourcils: 'triste', yeux: { couvre: 1, larmes: true }, bouche: 'triste', rougeurs: true },
    colere:        { nom: 'Colère', sourcils: 'fronce', yeux: { couvre: 1 }, bouche: 'serree', ombre: 0.88 },
    colereFroide:  { nom: 'Colère froide', sourcils: 'fronce-fort', yeux: { couvre: 1, plisse: true }, bouche: 'pincee-bas', ombre: 0.74 },
    peur:          { nom: 'Peur', sourcils: 'triste', yeux: { large: true, pupillePetite: true }, bouche: 'ouverte-petite', paleur: true },
    surprise:      { nom: 'Surprise', sourcils: 'haut', yeux: { large: true }, bouche: 'ouverte' },
    mepris:        { nom: 'Mépris', sourcils: 'bas', yeux: { couvre: 1, regardX: 1 }, bouche: 'narquois' },
    moue:          { nom: 'Bouderie', sourcils: 'fronce', yeux: { regardX: -1 }, bouche: 'moue', rougeurs: true },
    determination: { nom: 'Détermination', sourcils: 'bas', bouche: 'serree' },
    inquiet:       { nom: 'Inquiétude', sourcils: 'triste', bouche: 'serree' },
    fatigue:       { nom: 'Épuisement', yeux: { couvre: 1, cerne: true }, ombre: 0.9 },
    sourireCruel:  { nom: 'Sourire cruel', sourcils: 'fronce', yeux: { couvre: 1 }, bouche: 'narquois-large' },
    rireMoqueur:   { nom: 'Rire moqueur', sourcils: 'haut-un', yeux: { couvre: 1 }, bouche: 'narquois-large' },
    exaspere:      { nom: 'Exaspération', sourcils: 'haut', yeux: { regardY: -1 }, bouche: 'pincee' },
    mefiance:      { nom: 'Méfiance', sourcils: 'fronce', yeux: { couvre: 1, regardX: -1 }, bouche: 'serree' },
    severe:        { nom: 'Sévérité', sourcils: 'bas', bouche: 'serree' },
    froide:        { nom: 'Froideur', yeux: { couvre: 1, sansReflet: true }, bouche: 'neutre' },
    baille:        { nom: 'Bâillement', sourcils: 'triste', yeux: { fermes: true }, bouche: 'ouverte' },
    grimace:       { nom: 'Grimace', sourcils: 'haut-un', yeux: { regardX: 1 }, bouche: 'langue' },
    colereCri:     { nom: 'Colère (crie)', sourcils: 'fronce', yeux: { couvre: 1 }, bouche: 'cri', ombre: 0.9 }
  };
  let EX = EXPRESSIONS.neutre;         // expression du portrait en cours de dessin
  let VISAGE = null;                   // dernier visage dessiné : palette, zone, yeux
  let ANIM = {};                       // état de l'image d'animation en cours (respiration, clignement, vent…)

  function yeux(g, o, p) {
    const XY = EX.yeux || {};
    o = Object.assign({}, o);
    if (EX.sourcils) o.sourcils = Object.assign({}, o.sourcils, { forme: EX.sourcils });
    if (XY.sansReflet || o.vide) o.reflets = 0;
    const { set } = g, y = o.y, E = YEUX[o.couleur] || o.couleur, lash = o.cils || '#140f14', t = o.taille || 'normal';
    const blanc = o.blanc || '#f2ecef';
    const rows = { enfant: 5, grand: 4, normal: 3, petit: 2 }[t];
    if (VISAGE) VISAGE.yeux = { y, ecart: o.ecart, rows };
    [[48 - o.ecart, -1], [48 + o.ecart, 1]].forEach(([ex, side]) => {
      const s = o.sourcils || {}, sc = s.couleur || '#2b2230';
      const cache = o.bandeau && (o.bandeau === 'droite') === (side === 1);
      for (let x = ex - 4; x <= ex + 4; x++) {
        const pos = side * (x - ex);
        let dy = 0;
        if (s.forme === 'arque') dy = Math.abs(x - ex) >= 3 ? 1 : 0;
        if (s.forme === 'fronce') dy = pos < -1 ? 1 : 0;
        if (s.forme === 'fronce-fort') dy = pos < -2 ? 2 : (pos < 1 ? 1 : 0);
        if (s.forme === 'bas') dy = 1;
        if (s.forme === 'triste') dy = pos < -1 ? -1 : (pos > 2 ? 1 : 0);
        if (s.forme === 'haut') dy = -1 + (Math.abs(x - ex) >= 4 ? 1 : 0);
        if (s.forme === 'haut-un') dy = side === -1 ? (pos > 0 ? -2 : -1) : 1;
        const yy = y - (t === 'enfant' ? 6 : 5) + dy;
        if (!cache) {
          set(x, yy, sc);
          if (s.epais && Math.abs(x - ex) < 4) set(x, yy - 1, s.couleur2 || sc);
        }
      }
      if (cache) {
        // cache-œil de cuir noir
        for (let yy = y - 3; yy <= y + 4; yy++) for (let x = ex - 4; x <= ex + 4; x++) {
          const coin = (Math.abs(x - ex) === 4) && (yy === y - 3 || yy === y + 4);
          if (!coin) set(x, yy, (x === ex + 2 && yy === y - 2) ? '#3a3640' : '#121015');
        }
        return;
      }
      const L0 = XY.large ? y - 1 : y;                     // paupière plus haute : yeux écarquillés
      const wl = t === 'petit' ? 3 : 4;
      for (let x = ex - wl; x <= ex + wl; x++) set(x, L0, lash);
      if (t !== 'petit' && !o.homme) for (let x = ex - 3; x <= ex + 3; x++) set(x, L0 - 1, o.cilsDoux ? p.D : lash);
      if (o.homme) for (let x = ex - 3; x <= ex + 3; x++) set(x, L0 - 1, p.S);
      if (o.cilsLongs) { set(ex + side * 5, L0 - 1, lash); set(ex + side * 5, L0 - 2, lash); set(ex + side * 4, L0 - 2, lash); }
      else if (t !== 'petit' && !o.homme) set(ex + side * 4, L0 - 1, lash);
      const sw = t === 'petit' ? 2 : 3;
      if (XY.large) for (let x = ex - sw + 1; x <= ex + sw - 1; x++) set(x, y, blanc);
      for (let yy = y + 1; yy <= y + rows - 1; yy++) { set(ex - sw, yy, blanc); set(ex + sw, yy, blanc); }
      const ix = ex + Math.max(-1, Math.min(1, (XY.regardX || 0) + (ANIM.regard || 0)));
      const pal = { enfant: [E.D, E.M, E.M, E.L, E.L], grand: [E.D, E.M, E.M, E.L], normal: [E.D, E.M, E.L], petit: [E.D, E.M] }[t];
      const dy = XY.regardY || 0;
      pal.forEach((c, r) => {
        const w = t === 'petit' ? 1 : (r === pal.length - 1 ? 1 : 2);
        const yy = y + 1 + r + dy;
        if (yy <= L0) return;
        for (let x = ix - w; x <= ix + w; x++) set(x, yy, c);
      });
      if (dy < 0) for (let x = ex - 2; x <= ex + 2; x++) set(x, y + rows - 1, blanc);
      if (!o.vide) {
        set(ix, y + 2 + dy, '#110b13');
        if ((t === 'enfant' || t === 'grand') && !XY.pupillePetite) set(ix, y + 3 + dy, '#110b13');
      }
      if (XY.pupillePetite) { set(ix - 2, y + 1, blanc); set(ix + 2, y + 1, blanc); set(ix - 2, y + 2, blanc); set(ix + 2, y + 2, blanc); }
      if (o.reflets >= 1) { set(ix - 1, y + 1, '#ffffff'); if (t === 'enfant' || t === 'grand') set(ix - 1, y + 2, '#ffffff'); }
      if (o.reflets >= 2 || XY.larmes) set(ix + 1, y + rows - 1, '#ffffff');
      if (o.lourd) for (let x = ex - sw; x <= ex + sw; x++) set(x, y + 1, lash);
      // paupière qui descend
      const couvre = Math.min(3, (XY.couvre || 0) + (ANIM.bas ? 1 : 0) + (ANIM.cligne === 1 ? 1 : 0));
      for (let k = 0; k < couvre; k++) for (let x = ex - sw; x <= ex + sw; x++) set(x, L0 + 1 + k, k === couvre - 1 ? lash : p.S);
      for (let x = ex - 2; x <= ex + 2; x++) set(x, y + rows, p.S);
      if (XY.plisse) for (let x = ex - 3; x <= ex + 3; x++) set(x, y + rows - 1, x === ex - 3 || x === ex + 3 ? lash : p.S);
      if (t === 'enfant' || t === 'grand') set(ex + side * 3, y + rows - 1, lash);
      if (o.rides) { set(ex + side * 5, y + 1, p.D); set(ex + side * 5, y + 3, p.D); set(ex + side * 6, y + 2, p.S); for (let x = ex - 2; x <= ex + 1; x++) set(x, y + rows + 1, p.S); }
      if (o.cerne || XY.cerne) { set(ex - 1, y + rows + 1, p.S); set(ex + 1, y + rows + 1, p.S); if (XY.cerne) set(ex, y + rows + 1, p.S); }
      // yeux fermés (clignement, bâillement) : un trait
      if (XY.fermes || ANIM.cligne === 2) {
        for (let yy = L0 - 1; yy <= y + rows; yy++) for (let x = ex - 4; x <= ex + 4; x++) set(x, yy, yy <= L0 ? p.S : p.M);
        for (let x = ex - 3; x <= ex + 3; x++) set(x, y + 2, lash);
        set(ex - 4, y + 1, lash); set(ex + 4, y + 1, lash); set(ex + side * 3, y + 3, lash);
      }
      // yeux fermés de joie : deux arcs
      if (XY.fermesJoie) {
        for (let yy = L0 - 1; yy <= y + rows; yy++) for (let x = ex - 4; x <= ex + 4; x++) set(x, yy, p.M);
        [[-3, 2], [-2, 1], [-1, 0], [0, 0], [1, 0], [2, 1], [3, 2]].forEach(([dx, d]) => { set(ex + dx, y + d, lash); });
        set(ex + side * 4, y + 2, lash);
      }
      // larmes qui coulent sur la joue
      if (XY.larmes) {
        const tx = ex - side * 2;
        for (let k = 1; k <= 6; k++) set(tx + (k > 4 ? -side : 0), y + rows + k, k % 2 ? '#d6ecf6' : '#a8cde2');
        set(tx - side, y + rows + 7, '#ffffff');
      }
    });
    if (o.bandeau) {
      // lanière : du coin du cache-œil vers la tempe opposée, et vers l'oreille
      const side = o.bandeau === 'droite' ? 1 : -1, ex = 48 + side * o.ecart;
      for (let k = 0; k <= 18; k++) set(ex - side * (3 + k), y - 3 - Math.round(k * 0.5), '#121015');
      for (let k = 0; k <= 5; k++) set(ex + side * (5 + k), y - 1 - Math.round(k * 0.3), '#121015');
    }
  }

  function nez(g, o, p) {
    const { set } = g, y = o.y;
    if (o.taille === 'petit') { set(49, y, p.S); set(48, y + 2, p.D); return; }
    set(49, y - 2, p.S); set(49, y - 1, p.S); set(49, y, p.S); set(50, y + 1, p.S);
    set(48, y + 2, p.D); set(50, y + 2, p.D); set(49, y + 2, p.S); set(48, y - 1, p.L);
    if (o.taille === 'fort') { set(50, y - 1, p.S); set(50, y, p.S); set(51, y + 1, p.S); set(47, y + 2, p.D); set(51, y + 2, p.D); set(50, y - 2, p.S); }
  }

  function bouche(g, o, p) {
    const { set } = g, y = o.y, l = o.l || 3, D = o.D || '#9d6670', M = o.M || '#c98a8f';
    const forme = EX.bouche || o.forme || (o.sourire ? 'sourire' : 'neutre');
    const interieur = '#4a1e24', dents = '#f2ede6';
    switch (forme) {
      case 'grand-sourire': {
        const l = Math.max(3, o.l || 3), D = nuance(o.D || '#9d6670', 0.78);
        for (let x = 48 - l - 1; x <= 48 + l + 1; x++) set(x, y, D);
        set(48 - l - 2, y - 1, D); set(48 + l + 2, y - 1, D);
        for (let x = 48 - l; x <= 48 + l; x++) set(x, y + 1, dents);
        for (let x = 48 - l + 1; x <= 48 + l - 1; x++) set(x, y + 2, interieur);
        for (let x = 48 - l + 2; x <= 48 + l - 2; x++) set(x, y + 3, M);
        set(48 - l, y + 2, D); set(48 + l, y + 2, D);
        set(48 - l - 2, y - 2, p.S); set(48 + l + 2, y - 2, p.S);
        break;
      }
      case 'triste':
        for (let x = 48 - l + 1; x <= 48 + l - 1; x++) set(x, y, D);
        set(48 - l, y + 1, D); set(48 + l, y + 1, D);
        if (o.levre !== false) for (let x = 48 - l + 2; x <= 48 + l - 2; x++) set(x, y + 1, M);
        break;
      case 'serree':
        for (let x = 48 - l; x <= 48 + l; x++) set(x, y, x === 48 - l || x === 48 + l ? p.D : D);
        for (let x = 47; x <= 49; x++) set(x, y + 2, p.S);
        break;
      case 'pincee':
        for (let x = 48 - l + 1; x <= 48 + l - 1; x++) set(x, y, D);
        set(48, y + 1, M); set(48 - l, y, p.S); set(48 + l, y, p.S);
        break;
      case 'ouverte':
        for (let x = 47; x <= 49; x++) { set(x, y, D); set(x, y + 3, D); }
        set(46, y + 1, D); set(46, y + 2, D); set(50, y + 1, D); set(50, y + 2, D);
        for (let x = 47; x <= 49; x++) { set(x, y + 1, interieur); set(x, y + 2, interieur); }
        break;
      case 'ouverte-petite':
        set(47, y, D); set(48, y, D); set(49, y, D); set(48, y + 1, interieur); set(47, y + 1, D); set(49, y + 1, D); set(48, y + 2, D);
        break;
      case 'moue':
        for (let x = 48 - l + 1; x <= 48 + l - 1; x++) set(x, y, D);
        for (let x = 48 - l + 1; x <= 48 + l - 1; x++) set(x, y + 1, M);
        set(48 - l, y + 1, D); set(48 + l, y + 1, D); set(48, y + 2, p.S);
        break;
      case 'narquois':
        for (let x = 48 - l; x <= 48 + l; x++) set(x, y, D);
        set(48 + l + 1, y - 1, D); set(48 + l + 2, y - 2, p.S);
        set(48 - l, y, p.S);
        if (o.levre !== false) for (let x = 48 - l + 2; x <= 48 + l - 1; x++) set(x, y + 1, M);
        break;
      case 'narquois-large':
        // rictus moqueur : la bouche s'ouvre d'un côté sur les dents
        for (let x = 48 - l; x <= 48 + l + 2; x++) set(x, y, D);
        set(48 + l + 3, y - 1, D); set(48 + l + 4, y - 2, D); set(48 + l + 3, y - 2, p.S);
        for (let x = 47; x <= 48 + l + 2; x++) set(x, y + 1, dents);
        for (let x = 48; x <= 48 + l + 1; x++) set(x, y + 2, interieur);
        for (let x = 48; x <= 48 + l + 1; x++) set(x, y + 3, D);
        set(46, y + 1, D); set(48 + l + 3, y + 1, D);
        set(48 - l - 1, y + 1, p.S);
        break;
      case 'pincee-bas':
        for (let x = 48 - l + 1; x <= 48 + l - 1; x++) set(x, y, nuance(D, 0.75));
        set(48 - l, y + 1, nuance(D, 0.75)); set(48 + l, y + 1, nuance(D, 0.75));
        for (let x = 47; x <= 49; x++) set(x, y + 2, p.S);
        set(46, y - 2, p.S); set(50, y - 2, p.S);
        break;
      case 'langue':
        for (let x = 48 - l; x <= 48 + l; x++) set(x, y, D);
        set(48 - l - 1, y - 1, D); set(48 + l + 1, y - 1, D);
        for (let x = 47; x <= 49; x++) set(x, y + 1, '#e07c88'); set(48, y + 2, '#e07c88'); set(47, y + 2, '#c86070'); set(49, y + 2, '#c86070');
        break;
      case 'cri':
        for (let x = 48 - l; x <= 48 + l; x++) { set(x, y - 1, D); set(x, y + 4, D); }
        for (let yy = y; yy <= y + 3; yy++) { set(48 - l - 1, yy, D); set(48 + l + 1, yy, D); for (let x = 48 - l; x <= 48 + l; x++) set(x, yy, yy === y ? dents : interieur); }
        break;
      default:
        for (let x = 48 - l; x <= 48 + l; x++) set(x, y, D);
        if (forme === 'sourire') { set(48 - l - 1, y - 1, D); set(48 + l + 1, y - 1, D); }
        if (o.mince) { set(48 - l, y, p.S); set(48 + l, y, p.S); }
        if (o.levre !== false) for (let x = 48 - l + 2; x <= 48 + l - 2; x++) set(x, y + 1, M);
        if (o.pli) for (let x = 47; x <= 49; x++) set(x, y + 3, p.S);
    }
  }

  function barbeNaissante(g, hw, y0, y1, c) {
    for (let y = y0; y <= y1; y++) { const w = hw(y); for (let x = Math.ceil(48 - w) + 1; x <= Math.floor(47.99 + w) - 1; x++) {
      const h = (x * 73 + y * 151 + x * y * 7) % 11;
      if (h === 0 || (h === 5 && y > y0 + 3)) g.set(x, y, c);
    } }
  }
  function rougeurs(g, xs, y, c) { xs.forEach(x0 => { for (let x = x0 - 2; x <= x0 + 2; x++) if (x % 2 === 0) { g.set(x, y, c); g.set(x + 1, y + 1, c); } }); }

  function barbe(g, o, hw) {
    const { set } = g, B = o.couleur;
    // moustache
    for (let x = 43; x <= 53; x++) { set(x, o.mouthY - 2, x % 2 ? B.M : B.D); if (x > 44 && x < 52) set(x, o.mouthY - 1, (x * 3) % 4 === 0 ? B.L : B.M); }
    // favoris
    for (let y = o.mouthY - 10; y <= o.mouthY; y++) {
      const w = hw(y);
      for (let k = 0; k < 3; k++) { set(Math.ceil(48 - w) + k, y, k === 0 ? B.D : B.M); set(Math.floor(47.99 + w) - k, y, k === 0 ? B.M : B.L); }
    }
    // barbe
    const bas = o.type === 'carree' ? o.chin + 4 : o.chin + 1;
    for (let y = o.mouthY; y <= bas; y++) {
      let w = y <= o.chin ? hw(y) + 0.5 : 0;
      if (o.type === 'carree' && y > o.chin - 5) w = Math.max(w, 9);
      for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
        if (y <= o.mouthY + 1 && Math.abs(x - 48) < 4) continue;
        let c = B.M;
        if (x % 3 === 0 && (x + y) % 5 < 3) c = B.L;
        if (x % 4 === 2 && (y + x) % 6 === 0) c = B.D;
        if (x < 48 - w + 2) c = B.D;
        if (y === bas) c = B.D;
        set(x, y, c);
      }
    }
  }

  // Mèche ondulée : une bande de cheveux qui serpente de (x0,y0) à y1
  function meche(g, H, x0, y0, y1, largeur, dir, phase, amp = 1.4) {
    for (let y = y0; y <= y1; y++) {
      const t = (y - y0) / Math.max(1, y1 - y0);
      const xc = x0 + dir * t * 3 + Math.sin((y + phase) / 3.2) * amp + (ANIM.vent || 0) * t * 1.3;
      const w = largeur * (1 - Math.pow(t, 3) * 0.7);
      for (let x = Math.round(xc - w / 2); x <= Math.round(xc + w / 2); x++) {
        const rel = (x - (xc - w / 2)) / w;
        let c = H.M;
        if (rel < 0.18) c = H.D;
        else if (rel > 0.55 && rel < 0.8 && Math.sin((y + phase) / 3.2) > 0.2) c = H.H;
        else if (rel > 0.8) c = H.S;
        g.set(x, y, c);
      }
    }
  }

  // Visage dans l'ombre (personnages sans visage) : tout en sombre sauf le bas, à peine éclairé
  const fonce = (hex, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.substr(i, 2), 16) * f).toString(16).padStart(2, '0')).join('');
  function visageCache(g, hw, top, chin, yLumiere, p) {
    const S = fonce(p.S, 0.42), M = fonce(p.M, 0.5), L = fonce(p.L, 0.62), D = fonce(p.D, 0.35);
    for (let y = top; y <= chin; y++) {
      const w = hw(y);
      for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
        const e = x - (48 - w);
        let c;
        const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
        const t = (y - (yLumiere - 7)) / 9;                      // 0 = ombre pleine, 1 = lumière faible
        let lum = e < 3 ? D : (e < 6 ? S : M); if (x > 48 + w - 3) lum = L;
        if (t <= 0) c = OMBRE;
        else if (t >= 1) c = lum;
        else c = (BAYER[y % 4][x % 4] / 16) < t ? (t < 0.5 ? OMBRE2 : lum) : OMBRE;
        g.set(x, y, c);
      }
    }
    // nez et bouche à peine visibles
    if (yLumiere < chin - 6) {
      g.set(49, yLumiere, D); g.set(48, yLumiere + 1, D);
      for (let x = 45; x <= 51; x++) g.set(x, Math.min(chin - 4, yLumiere + 5), D);
    }
  }

  // Nez droit et marqué
  function nezDroit(g, y0, y1, p) {
    for (let y = y0; y <= y1; y++) { g.set(48, y, p.L); g.set(49, y, p.S); }
    g.set(48, y1 + 1, p.M); g.set(49, y1 + 1, p.S);
    g.set(47, y1 + 2, p.D); g.set(50, y1 + 2, p.D); g.set(48, y1 + 2, p.S); g.set(49, y1 + 2, p.S);
    g.set(47, y0 - 1, p.S); g.set(50, y0 - 1, p.S);
  }
  // Ombre portée par un chapeau ou un casque : pleine jusqu'à yPlein, puis tramée sur nTrame rangées
  const BAYER4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  function ombreHaut(g, zone, yDebut, yPlein, nTrame) {
    for (let y = yDebut; y <= yPlein + nTrame; y++) for (let x = 0; x < 96; x++) {
      if (!g.fig[y][x] || !zone(x, y)) continue;
      const t = (y - yPlein) / (nTrame + 1);
      if (t <= 0 || BAYER4[y % 4][x % 4] / 16 >= t) g.set(x, y, y > yPlein ? OMBRE2 : OMBRE);
    }
  }
  const nuance = (hex, f) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(hex.substr(i, 2), 16) * f))).toString(16).padStart(2, '0')).join('');

  function preparer(canvas, lieu) { const g = LC.grille(); g.lieu = lieu || 'etude'; LC.fond(g, g.lieu); return g; }
  function finir(g, canvas, contour = '#0b0a0f') {
    if (VISAGE && (EX.ombre || EX.paleur || EX.rougeurs)) {
      const { p, hw, top, chin } = VISAGE;
      if (EX.rougeurs && VISAGE.yeux) { const Y = VISAGE.yeux; rougeurs(g, [48 - Y.ecart - 1, 48 + Y.ecart + 1], Y.y + Y.rows + 2, '#eba8a6'); }
      const peau = new Set([p.L, p.M, p.S, p.D]);
      for (let y = top; y <= chin; y++) { const w = hw(y); for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
        const c = g.get(x, y); if (!peau.has(c)) continue;
        if (EX.ombre) g.set(x, y, nuance(c, EX.ombre + (1 - EX.ombre) * Math.max(0, (y - top) / (chin - top)) * 0.5));
        if (EX.paleur) g.set(x, y, '#' + [[1, 0.92], [3, 0.95], [5, 1.0]].map(([i, f]) => Math.round(parseInt(c.substr(i, 2), 16) * f).toString(16).padStart(2, '0')).join(''));
      } }
    }
    g.contour(contour);
    // respiration : le buste monte d'un pixel
    if (ANIM.souffle) {
      const fond = LC.grille(); LC.fond(fond, g.lieu);
      const src = g.px.map(r => r.slice()), fsrc = g.fig.map(r => r.slice());
      for (let y = 77; y < 95; y++) for (let x = 0; x < 96; x++) {
        if (fsrc[y + 1][x]) { g.px[y][x] = src[y + 1][x]; g.fig[y][x] = true; }
        else if (fsrc[y][x]) { g.px[y][x] = fond.px[y][x]; g.fig[y][x] = false; }
      }
    }
    g.rendu(canvas);
  }

  /* ================= ALEXANDRA ================= */
  const CHEV_ALEX = { D: '#3e2a1d', M: '#6d4a31', S: '#55392a', H: '#a8784f', L: '#c8976a' };
  function alexandra(canvas, lieu, phase, tenue) {
    // tenue : 0 robe, 1 uniforme de la Colonie, 2 tenue de guerre de la duchesse, 3 la même avec la couronne de Vermhen
    const uniforme = tenue === 1 || tenue === true, guerre = tenue === 2 || tenue === 3, couronne = tenue === 3, attaches = uniforme || guerre;
    const g = preparer(canvas, lieu), { set, ell } = g, H = CHEV_ALEX;
    const P = {
      enfant: { peau: PEAU.enfant, top: 30, chin: 70, cheekY: 55, largeur: 18.5, forme: 'rond', menton: 6, yeuxY: 52, taille: 'enfant', nezY: 61, boucheY: 66, l: 2, epaules: 24, finCheveux: 88, robe: ['#e7b3bf', '#c98f9e', '#f2c8d1'] },
      ado:    { peau: PEAU.enfant, top: 30, chin: 71, cheekY: 53, largeur: 17, forme: 'ovale', menton: 5, yeuxY: 50, taille: 'grand', nezY: 59, boucheY: 65, l: 2, epaules: 27, finCheveux: 95, robe: ['#dc9fb0', '#bb8091', '#ecb8c5'] },
      adulte: { peau: PEAU.enfant, top: 30, chin: 71, cheekY: 52, largeur: 16.8, forme: 'ovale', menton: 5, yeuxY: 50, taille: 'grand', nezY: 59, boucheY: 65, l: 2, epaules: 29, finCheveux: 95, robe: ['#c98a9c', '#a86f80', '#dca4b3'] }
    }[phase];
    const p = P.peau;
    // cheveux arrière : masse ondulée lâchée
    ell(48, P.top + 13, P.largeur + 4.5, 16, () => H.D);
    if (phase !== 'adulte') for (let y = P.top + 12; y <= P.finCheveux; y++) {
      const w = P.largeur + 4.5 + Math.sin(y / 3.2) * 2 - Math.max(0, y - 82) * 0.3;
      for (let x = Math.round(48 - w); x <= Math.round(47 + w); x++) set(x, y, Math.abs(x - 48) < P.largeur - 2 ? H.D : H.S);
    }
    // robe
    const [R, RS, RL] = P.robe;
    const hwB = attaches ? null : buste(g, { cou: phase === 'enfant' ? 10 : 11, epaules: P.epaules, M: R, S: RS, L: RL, y0: 79 });
    if (uniforme) uniformeCadette(g, P.epaules + 1);
    if (guerre) tenueDuchesse(g, P.epaules + 1);
    cou(g, p, 44, 52, P.chin - 3, 80);
    if (attaches) {
      // rien de plus : le col de la chemise suffit
    } else if (phase === 'enfant') {
      // col rond blanc brodé et petit nœud
      for (let y = 77; y <= 83; y++) for (let x = 38; x <= 58; x++) {
        const d = Math.hypot((x - 48) / 10.5, (y - 77) / 6);
        if (d <= 1 && !(Math.abs(x - 48) <= 3 - (y - 77) * 0.2 && y < 80)) set(x, y, (x + y) % 4 === 0 ? '#e3d8dc' : '#f7f1f3');
      }
      for (let x = 45; x <= 51; x++) set(x, 82, '#b7707f');
      set(44, 81, '#b7707f'); set(52, 81, '#b7707f'); set(44, 83, '#b7707f'); set(52, 83, '#b7707f'); set(48, 82, '#d58c9c');
    } else {
      // encolure carrée bordée de dentelle blanche
      const haut = phase === 'ado' ? 81 : 82;
      for (let y = haut; y <= haut + 6; y++) for (let x = 40; x <= 56; x++) set(x, y, y === haut ? p.S : p.M);
      for (let x = 39; x <= 57; x++) { set(x, haut + 7, (x % 2) ? '#f7f1f3' : '#e3d8dc'); set(x, haut + 8, (x % 3) ? '#f7f1f3' : '#d7ccd0'); }
      for (let y = haut; y <= haut + 8; y++) { set(39, y, '#f7f1f3'); set(57, y, '#f7f1f3'); }
      if (phase === 'adulte') { for (let x = 46; x <= 50; x++) set(x, haut + 2, '#cfd4dc'); set(48, haut + 3, '#7fae7a'); }   // pendentif
      motif(g, 'brocart', RL, RL, 88, hwB, (x) => Math.abs(x - 48) < 10);
    }
    // visage
    const hw = tete(g, { peau: p, top: P.top, chin: P.chin, cheekY: P.cheekY, largeur: P.largeur, forme: P.forme, menton: P.menton });
    yeux(g, { y: P.yeuxY, ecart: 8, couleur: 'vert', taille: P.taille, reflets: 2, cils: '#2a1b14', cilsDoux: phase === 'enfant', cilsLongs: phase === 'adulte', sourcils: { couleur: '#6b4a33', forme: 'arque' } }, p);
    rougeurs(g, [48 - 9, 48 + 9], P.yeuxY + (phase === 'enfant' ? 8 : 7), '#efb4b2');
    nez(g, { y: P.nezY, taille: 'petit' }, p);
    bouche(g, { y: P.boucheY, l: P.l, sourire: phase === 'enfant', D: '#c27a83', M: '#e0959c' }, p);   // passé l'enfance, elle ne sourit plus au repos
    // cheveux avant : frange légère sur le côté, ondulations
    const frange = x => {
      const base = P.top + 6 + (phase === 'adulte' ? 0 : 2);
      const vague = Math.round(2.5 * Math.abs(Math.sin((x + 1) / 3)));
      const cote = x < 46 ? Math.round((46 - x) * 0.35) : (x > 52 ? -1 : 0);
      return base + vague + cote;
    };
    if (phase === 'adulte') {
      // cheveux tirés vers l'arrière, raie sur le côté
      const hl = x => P.top + 6 + Math.pow(Math.abs(x - 46) / 15, 2) * 8;
      for (let x = 29; x <= 67; x++) {
        for (let y = P.top - 9; y < hl(x); y++) {
          if (Math.pow((x - 48) / (P.largeur + 3), 2) + Math.pow((y - P.top - 12) / 21, 2) > 1) continue;
          let c = x < 45 ? H.S : H.M;
          if (Math.round(Math.hypot(x - 45, (y - P.top - 18) * 1.2)) % 5 === 0) c = H.H;
          if (y > P.top - 5 && y < P.top - 2 && x > 40 && x < 60 && (x + y) % 3 !== 0) c = H.L;
          if (x === 45 && y > P.top - 6) c = H.D;
          set(x, y, c);
        }
        const yb = Math.ceil(hl(x));
        if (g.get(x, yb) === p.M || g.get(x, yb) === p.L) set(x, yb, p.S);
      }
      // mèches libres : une petite mèche sur le front, deux longues le long du visage
      meche(g, H, 41, P.top + 4, P.top + 14, 3, -1, 2, 1);
      meche(g, H, 48 - P.largeur + 1.5, P.top + 8, P.chin + 12, 3, -1, 1, 1.6);
      meche(g, H, 48 + P.largeur - 1.5, P.top + 8, P.chin + 12, 3, 1, 3, 1.6);
      // queue de cheval ondulée, ramenée sur l'épaule droite
      meche(g, H, 64, P.top + 16, 95, 8, 1, 0, 2.2);
      meche(g, H, 67, P.top + 30, 92, 4, 1, 4, 1.6);
      // ruban rose qui attache la queue de cheval
      if (attaches) { g.ell(64, P.top + 13, 2.6, 2, () => '#1c1c22'); set(63, P.top + 12, '#3a3a44'); set(65, P.top + 14, '#101014'); }   // en uniforme : simple lien noir
      else { g.ell(64, P.top + 13, 3, 2.2, () => '#d58c9c'); g.ell(68, P.top + 11, 2.4, 1.8, () => '#c27a8a'); set(66, P.top + 12, '#a5606f'); set(65, P.top + 16, '#b7707f'); }
    }
    if (phase !== 'adulte') for (let x = 29; x <= 67; x++) {
      for (let y = P.top - 9; y <= frange(x); y++) {
        if (Math.pow((x - 48) / (P.largeur + 3.5), 2) + Math.pow((y - P.top - 13) / 22, 2) > 1) continue;
        let c = H.M;
        if (y > P.top - 4 && y < P.top - 1 && Math.abs(x - 48) < 13 && (x + y) % 3 !== 0) c = H.L;     // reflet en couronne
        else if ((x * 2 + y) % 7 === 0) c = H.H;
        else if (y === frange(x)) c = H.D;
        set(x, y, c);
      }
      const yb = frange(x) + 1;
      if (g.get(x, yb) === p.M || g.get(x, yb) === p.L) set(x, yb, p.S);
    }
    // mèches ondulées qui encadrent le visage et tombent sur les épaules
    if (phase !== 'adulte') {
      meche(g, H, 48 - P.largeur - 1.5, P.top + 8, P.finCheveux - 2, 7, -1, 0, 2.1);
      meche(g, H, 48 + P.largeur + 1.5, P.top + 8, P.finCheveux - 2, 7, 1, 2, 2.1);
      meche(g, H, 48 - P.largeur + 2, P.top + 10, P.chin + (phase === 'enfant' ? 5 : 9), 3, -1, 1, 1.3);
      meche(g, H, 48 + P.largeur - 2, P.top + 10, P.chin + (phase === 'enfant' ? 5 : 9), 3, 1, 3, 1.3);
    }
    if (phase === 'ado' && attaches) {
      // les cheveux tirés en arrière par un ruban sombre, comme le veut le règlement
      for (let x = 29; x <= 67; x++) { const y = P.top - 2 + Math.round(Math.pow((x - 48) / 19, 2) * 9); if (Math.pow((x - 48) / (P.largeur + 3.5), 2) + Math.pow((y - P.top - 13) / 22, 2) <= 1) { set(x, y, '#2a2834'); set(x, y + 1, '#16151c'); } }
    } else if (phase === 'ado') {
      // ruban rose dans les cheveux
      for (let x = 29; x <= 67; x++) { const y = P.top - 2 + Math.round(Math.pow((x - 48) / 19, 2) * 9); if (Math.pow((x - 48) / (P.largeur + 3.5), 2) + Math.pow((y - P.top - 13) / 22, 2) <= 1) { set(x, y, '#d58c9c'); set(x, y + 1, '#b7707f'); } }
      g.ell(64, P.top + 6, 2.5, 2, () => '#d58c9c'); g.ell(68, P.top + 9, 2.5, 2, () => '#c27a8a'); set(66, P.top + 7, '#a5606f');
    }
    if (phase === 'adulte') {
      // fin diadème d'argent, une pierre verte
      for (let x = 32; x <= 62; x++) set(x, P.top + 1 + Math.round(Math.pow((x - 48) / 17, 2) * 7), (x % 3) ? '#cfd4dc' : '#9aa0ac');
      set(48, P.top + 1, '#7fae7a'); set(48, P.top, '#b8dca6'); set(47, P.top + 1, '#e6ebf0'); set(49, P.top + 1, '#e6ebf0');
    }
    if (couronne) {
      // la couronne de Vermhen : fondue en quatre jours avec l'or de la chapelle et la vaisselle de Ferrand.
      // Un bandeau un peu trop large, cinq pointes inégales, une seule pierre rouge au milieu.
      const y0 = P.top - 1, bord = x => y0 + Math.round(Math.pow((x - 48) / 15, 2) * 4);
      for (let x = 33; x <= 63; x++) { const y = bord(x); set(x, y, '#f0d88a'); set(x, y + 1, (x + y) % 3 ? '#c9a040' : '#d8b450'); set(x, y + 2, '#8a6a2c'); }
      [[36, 3], [42, 4], [48, 6], [54, 4], [60, 3]].forEach(([x, h]) => {
        const b = bord(x);
        for (let k = 1; k <= h; k++) { const w = k <= h - 2 ? 1 : 0; for (let dx = -w; dx <= w; dx++) set(x + dx, b - k, dx < 0 ? '#e8c860' : (dx > 0 ? '#a8822e' : '#d4af5a')); }
        set(x, b - h - 1, '#fff2c0');
      });
      set(48, bord(48) + 1, '#a8302a'); set(47, bord(47) + 1, '#7a1f1a'); set(49, bord(49) + 1, '#7a1f1a'); set(48, bord(48), '#ff8a7a');
    }
    finir(g, canvas, '#140e10');
  }

  /* ================= LE DUC ================= */
  const BLOND_DUC = { D: '#7d5e22', M: '#c39a46', S: '#9c7a34', H: '#e1bd68', L: '#f4dc95' };
  function duc(canvas, lieu, v) {
    const armure = v === 1;
    const g = preparer(canvas, lieu || 'grande-salle'), { set, ell } = g, p = PEAU.mat, H = BLOND_DUC;
    // cheveux fournis : volume à l'arrière et sur la nuque
    ell(48, 40, 21.5, 19, () => H.D);
    if (!armure) {
      // manteau bleu brodé d'or, col d'hermine, pourpoint, chaîne et médaillon
      const hwB = buste(g, { cou: 13, epaules: 35, M: '#22335a', S: '#162240', L: '#30477a', y0: 78 });
      motif(g, 'brocart', '#b8913f', '#b8913f', 86, hwB, x => Math.abs(x - 48) < 13);
      for (let y = 78; y < 96; y++) for (let x = 40; x <= 56; x++) set(x, y, (x === 40 || x === 56) ? '#c9a860' : ((x + y) % 4 === 0 ? '#2e4a86' : '#26385e'));
      for (let y = 84; y < 96; y += 3) { set(46, y, '#e0c27a'); set(50, y, '#e0c27a'); set(48, y + 1, '#c9a860'); }
      for (let y = 76; y <= 88; y++) for (let x = 13; x <= 83; x++) {
        const d = Math.abs(x - 48); if (d < 9 || d > 35) continue;
        const yb = 76 + (d - 9) * 0.28;
        if (y >= yb && y <= yb + 5) set(x, y, ((x * 7 + y * 3) % 13 === 0) ? '#1a1a1a' : ((x + y) % 3 === 0 ? '#d8d2c6' : '#f2eee6'));
      }
      for (let x = 38; x <= 58; x++) set(x, 84 - Math.round(Math.pow((x - 48) / 10, 2) * 4) + 1, (x % 2) ? '#e0c27a' : '#a5843f');
      ell(48, 88, 2.6, 2.6, (x, y, nx, ny) => ny < -0.2 ? '#f4dc95' : '#b8913f'); set(48, 88, '#7a1f24');
    } else {
      // armure : cape bleue, plastron à arête, gorgerin, épaulières à lames bordées d'or
      for (let y = 76; y < 96; y++) { const w = 30 + (y - 76) * 0.5; for (let x = Math.round(48 - w); x <= Math.round(48 + w); x++) set(x, y, x < 48 - w + 4 ? '#142038' : '#22335a'); }
      const A = { D: '#3a3f48', S: '#5a616d', M: '#848c99', L: '#b7bfcb', R: '#e6ecf2', O: '#c9a860' };
      buste(g, { cou: 13, epaules: 29, M: A.M, S: A.S, L: A.L, y0: 78 });
      for (let y = 82; y < 96; y++) { set(48, y, A.R); set(47, y, A.L); set(49, y, A.S); }
      for (let y = 88; y < 96; y++) for (let x = 38; x <= 58; x++) if ((x + y) % 7 === 0) set(x, y, A.S);
      for (let y = 72; y <= 80; y++) { const w = 9 + (y - 72) * 0.6; for (let x = Math.round(48 - w); x <= Math.round(48 + w); x++) set(x, y, (y % 3 === 0) ? A.D : (x > 48 + w - 3 ? A.L : A.M)); }
      for (let x = 38; x <= 58; x++) set(x, 80, A.O);
      [-1, 1].forEach(s => {
        for (let k = 0; k < 3; k++) ell(48 + s * 26, 82 + k * 4, 9 - k * 0.5, 4, (x, y, nx, ny) => ny < -0.55 ? A.O : (ny < -0.1 ? A.R : (s * nx > 0.2 ? A.L : (ny > 0.5 ? A.D : A.M))));
      });
    }
    cou(g, p, 42, 54, 68, 78);
    const hw = tete(g, { peau: p, top: 30, chin: 72, cheekY: 50, largeur: 17.5, forme: 'carre', menton: 8 });
    for (let y = 55; y <= 61; y++) set(Math.ceil(48 - hw(y)) + 3, y, p.S);
    yeux(g, { y: 48, ecart: 8, couleur: 'bleu', taille: 'normal', homme: true, reflets: 1, sourcils: { couleur: '#8a6a2c', couleur2: '#a9823a', epais: true } }, p);
    nezDroit(g, 51, 57, p);
    bouche(g, { y: 64, l: 3, sourire: true, D: '#8d5f55', M: '#b07c70', levre: false }, p);
    set(47, 67, p.S); set(48, 67, p.S); set(49, 67, p.S);
    // cheveux blonds fournis et courts, volume sur le dessus, coiffés vers l'arrière
    for (let x = 27; x <= 69; x++) {
      const bas = 33 + Math.round(Math.abs(Math.sin(x / 2.6)) * 2) + (Math.abs(x - 48) > 14 ? 9 : 0);
      for (let y = 15; y <= bas; y++) {
        if (Math.pow((x - 48) / 21.5, 2) + Math.pow((y - 39) / 23.5, 2) > 1) continue;
        let c = H.M;
        const t = (x * 2 + y * 3) % 7;
        if (t === 0) c = H.H; else if (t === 3) c = H.S;
        if (y < 24 && x > 46 && (x + y) % 3 === 0) c = H.L;
        if (x < 34 && t !== 0) c = H.S;
        if (y === bas) c = H.D;
        set(x, y, c);
      }
    }
    // mèche ondulée qui retombe sur le front
    for (let k = 0; k < 9; k++) { const y = 32 + Math.round(Math.sin(k / 8 * Math.PI) * 3); set(42 + k, y, H.H); set(42 + k, y + 1, H.M); }
    finir(g, canvas);
  }

  /* ================= LA DUCHESSE ================= */
  function duchesse(canvas, lieu) {
    const g = preparer(canvas, lieu), { set, ell } = g, p = PEAU.clair;
    const H = { D: '#4a2e1c', M: '#7a5136', S: '#603f2b', H: '#9e6d48', L: '#bd8a5e' };
    // voile léger posé à l'arrière de la tête, qui tombe sur les épaules
    const voile = (x, y) => (x + y) % 2 === 0 ? '#e8e0d0' : '#cfc5b3';
    ell(48, 40, 23, 20, voile);
    for (let y = 40; y <= 92; y++) { const w = 22 + (y - 40) * 0.18, dv = Math.round((ANIM.vent || 0) * Math.max(0, y - 60) / 16); for (let x = Math.round(48 - w) + dv; x <= Math.round(48 + w) + dv; x++) set(x, y, voile(x, y)); }
    const hwB = buste(g, { cou: 11, epaules: 29, M: '#d8cdb8', S: '#b5a98f', L: '#ece4d4', y0: 80 });
    cou(g, p, 43, 53, 68, 81);
    for (let y = 80; y <= 84; y++) for (let x = 39; x <= 57; x++) set(x, y, p.M);
    for (let x = 38; x <= 58; x++) { set(x, 85, (x % 2) ? '#7e9a74' : '#5f7a57'); set(x, 86, '#d8cdb8'); }
    motif(g, 'brocart', '#c4b79c', '#c4b79c', 88, hwB);
    const hw = tete(g, { peau: p, top: 30, chin: 71, cheekY: 50, largeur: 16, forme: 'ovale', menton: 4.5, joues: true });
    yeux(g, { y: 48, ecart: 8, couleur: 'vert', taille: 'normal', reflets: 1, cilsLongs: true, sourcils: { couleur: '#4a2e1c', forme: 'arque' } }, p);
    nez(g, { y: 57, taille: 'petit' }, p); set(49, 56, p.S);
    bouche(g, { y: 64, l: 3, D: '#a0626d', M: '#c4848d' }, p);
    // cheveux châtains tirés, tresse simple relevée sur la tête
    const hl = x => 33 + Math.pow(Math.abs(x - 48) / 16, 2) * 8;
    for (let x = 30; x <= 66; x++) for (let y = 22; y < hl(x); y++) {
      if (Math.pow((x - 48) / 19, 2) + Math.pow((y - 40) / 19, 2) > 1) continue;
      set(x, y, (Math.round(Math.hypot(x - 48, (y - 46) * 1.1)) % 5 === 0) ? H.H : (x < 48 ? H.S : H.M));
    }
    for (let y = 34; y <= 50; y++) { set(31, y, H.M); set(32, y, H.S); set(64, y, H.M); set(65, y, H.H); }
    for (let i = 0; i < 9; i++) { const x = 34 + i * 3.5, y = 23 - Math.round(Math.sin(i / 8 * Math.PI) * 4); ell(x, y, 2.6, 2, (xx, yy, nx, ny) => ny < -0.2 ? H.L : (ny > 0.4 ? H.D : H.H)); }
    finir(g, canvas);
  }

  /* ================= CLOVIS ================= */
  function clovisAdo(canvas, lieu) {
    const g = preparer(canvas, lieu), { set, ell } = g, p = PEAU.clair;
    const H = { D: '#a9853a', M: '#d6b45e', H: '#efd58a', L: '#fbeab5' };
    ell(48, 42, 21, 19, () => H.D);
    const hwB = buste(g, { cou: 12, epaules: 29, M: '#4f6c90', S: '#3c5474', L: '#6a8ab0', y0: 79 });
    motif(g, 'rayures', '#3c5474', '#3c5474', 85, hwB);
    for (let y = 78; y <= 84; y++) for (let x = 40; x <= 56; x++) if (Math.hypot((x - 48) / 8.5, (y - 78) / 5) <= 1) set(x, y, '#f4f0ea');
    cou(g, p, 43, 53, 68, 80);
    tete(g, { peau: p, top: 31, chin: 72, cheekY: 51, largeur: 16.5, forme: 'ovale', menton: 6 });
    yeux(g, { y: 49, ecart: 8, couleur: 'bleu', taille: 'normal', reflets: 1, homme: true, sourcils: { couleur: '#b9964f' } }, p);
    nez(g, { y: 58, taille: 'moyen' }, p);
    bouche(g, { y: 65, l: 2, sourire: false, D: '#b07075', M: '#cc8c90', levre: false }, p);
    const boucles = [];
    for (let i = 0; i < 24; i++) { const a = Math.PI * (1.0 + i * 0.042), r = 20 + (i % 3) * 1.3; boucles.push([48 + Math.cos(a) * r, 44 + Math.sin(a) * r * 0.95]); }
    for (let i = 0; i < 8; i++) boucles.push([36 + i * 3.4, 34 + (i % 2) * 2]);
    boucles.push([29, 50], [67, 50], [30, 56], [66, 56], [31, 61], [65, 61]);
    boucles.forEach(([cx, cy], i) => ell(cx, cy, 3, 2.8, (x, y, nx, ny) => ny < -0.35 && nx < 0.3 ? H.L : (ny > 0.4 || nx > 0.6 ? H.D : (i % 2 ? H.M : H.H))));
    finir(g, canvas, '#1a1208');
  }

  function clovis(canvas, lieu, v) {
    if (v === 1) return clovisAdo(canvas, lieu);
    const g = preparer(canvas, lieu), { set, ell } = g, p = PEAU.enfant;
    // variante 2 : le garçon de Germie (cheveux bruns, pourpoint rouge et noir)
    const germie = v === 2;
    const H = germie ? { D: '#3a2216', M: '#5a3622', H: '#7a4c30', L: '#94603c' } : { D: '#a9853a', M: '#d6b45e', H: '#efd58a', L: '#fbeab5' };
    ell(48, 47, 22, 19, () => H.D);
    buste(g, germie ? { cou: 11, epaules: 25, M: '#8a1c20', S: '#5e1216', L: '#a8282c', y0: 81 } : { cou: 11, epaules: 25, M: '#5f7b9c', S: '#4a627e', L: '#7894b4', y0: 81 });
    if (germie) for (let y = 84; y < 96; y += 3) for (let x = 30; x <= 66; x++) if (g.fig[y] && g.fig[y][x]) set(x, y, '#1a1416');
    cou(g, p, 44, 52, 70, 82);
    for (let y = 79; y <= 83; y++) for (let x = 40; x <= 56; x++) if (Math.hypot((x - 48) / 8.5, (y - 79) / 4.5) <= 1) set(x, y, '#f4f0ea');
    const hw = tete(g, { peau: p, top: 34, chin: 72, cheekY: 56, largeur: 18.5, forme: 'rond', menton: 6 });
    yeux(g, { y: 53, ecart: 8, couleur: germie ? 'brun' : 'bleu', taille: 'grand', reflets: 2, cilsDoux: true, sourcils: { couleur: germie ? '#3a2216' : '#b9964f', forme: 'arque' } }, p);
    rougeurs(g, [39, 57], 61, '#f0aaa6');
    nez(g, { y: 61, taille: 'petit' }, p);
    bouche(g, { y: 66, l: 1, D: '#c27a83', M: '#e0959c', levre: false }, p); set(48, 67, '#e0959c');
    // boucles blondes en bataille
    const boucles = [];
    for (let i = 0; i < 26; i++) { const a = Math.PI * (1.02 + i * 0.038), r = 20 + (i % 3) * 1.5; boucles.push([48 + Math.cos(a) * r, 47 + Math.sin(a) * r * 0.95]); }
    for (let i = 0; i < 9; i++) boucles.push([35 + i * 3.3, 36 + (i % 2) * 2]);
    boucles.push([28, 52], [68, 52], [29, 57], [67, 57]);
    boucles.forEach(([cx, cy], i) => ell(cx, cy, 3, 2.8, (x, y, nx, ny) => ny < -0.35 && nx < 0.3 ? H.L : (ny > 0.4 || nx > 0.6 ? H.D : (i % 2 ? H.M : H.H))));
    finir(g, canvas, '#1a1208');
  }

  /* ================= LE SÉNÉCHAL ================= */
  function senechal(canvas, lieu) {
    const g = preparer(canvas, lieu), { set, ell } = g, p = PEAU.pale;
    const H = { D: '#17141a', M: '#2c2730', H: '#4a4450', G: '#8c8a90' };
    ell(48, 40, 18, 17, () => H.D);
    // cape rouge par-dessus un pourpoint noir
    const hwB = buste(g, { cou: 12, epaules: 32, M: '#7a1f24', S: '#56141a', L: '#9a2e33', y0: 79 });
    for (let y = 80; y < 96; y++) { const o = 4 + (y - 80) * 0.45; for (let x = Math.ceil(48 - o); x <= Math.floor(48 + o); x++) set(x, y, (x + y) % 5 === 0 ? '#2a2530' : '#1c1920'); set(Math.floor(48 - o) - 1, y, '#3a0e12'); set(Math.ceil(48 + o) + 1, y, '#3a0e12'); }
    cou(g, p, 43, 52, 68, 79);
    for (let y = 74; y <= 80; y++) for (let x = 40; x <= 56; x++) set(x, y, y === 74 ? '#3a3540' : '#1c1920');      // col montant
    set(44, 82, '#d4af5a'); set(52, 82, '#d4af5a'); for (let x = 45; x <= 51; x++) set(x, 83 + (x % 2), '#b8913f');  // agrafe et chaîne
    const hw = tete(g, { peau: p, top: 29, chin: 73, cheekY: 50, largeur: 15, forme: 'ovale', menton: 4 });
    for (let y = 55; y <= 62; y++) { set(Math.ceil(48 - hw(y)) + 3, y, p.S); set(Math.floor(48 + hw(y)) - 3, y, p.S); }  // joues creuses
    yeux(g, { y: 48, ecart: 7, couleur: 'gris', taille: 'normal', homme: true, cerne: true, sourcils: { couleur: '#2c2730', forme: 'fronce' } }, p);
    nez(g, { y: 57, taille: 'fort' }, p); set(50, 58, p.D);
    bouche(g, { y: 64, l: 3, D: '#7a5058', M: '#a3767c', mince: true, levre: false }, p);
    // bouc fin
    for (let x = 45; x <= 51; x++) set(x, 62, x === 45 || x === 51 ? H.D : H.M);
    for (let y = 66; y <= 76; y++) { const w = y < 71 ? 2 : (y < 74 ? 1 : 0); for (let x = 48 - w; x <= 48 + w; x++) set(x, y, (x + y) % 3 ? H.M : H.H); }
    // cheveux noirs plaqués, tempes grises, front dégarni
    const hl = x => 31 + Math.pow(Math.abs(x - 48) / 15, 2) * 3 + (Math.abs(x - 48) > 5 && Math.abs(x - 48) < 11 ? 2 : 0);
    for (let x = 31; x <= 65; x++) for (let y = 22; y < hl(x); y++) {
      if (Math.pow((x - 48) / 17.5, 2) + Math.pow((y - 40) / 18, 2) > 1) continue;
      set(x, y, (Math.round(Math.hypot(x - 48, y - 50)) % 4 === 0) ? H.H : H.M);
    }
    for (let y = 33; y <= 50; y++) { set(32, y, H.G); set(33, y, H.M); set(63, y, H.M); set(64, y, H.G); }
    finir(g, canvas);
  }

  /* ================= LE CAPITAINE ================= */
  function capitaine(canvas, lieu) {
    const g = preparer(canvas, lieu), { set, ell } = g, p = PEAU.burine;
    const B = { D: '#5c5853', M: '#8e8a84', L: '#b9b5ae' };
    ell(48, 41, 19, 17, () => '#4a4540');
    // cotte de mailles et tabard bleu
    const hwB = buste(g, { cou: 14, epaules: 35, M: '#7a7f88', S: '#555a63', L: '#9aa0aa', y0: 77 });
    for (let y = 77; y < 96; y++) { const hw = hwB(y); for (let x = Math.ceil(48 - hw); x <= Math.floor(47.99 + hw); x++) if ((x + y) % 2 === 0) set(x, y, (x * y) % 3 === 0 ? '#b8bec8' : '#4a4f58'); }
    for (let y = 86; y < 96; y++) for (let x = 36; x <= 60; x++) set(x, y, x === 36 || x === 60 ? '#c9a860' : (x < 40 ? '#1a2744' : '#26385e'));
    for (let x = 33; x <= 63; x++) set(x, 77, '#5b4430');         // courroie de cuir
    cou(g, p, 41, 55, 68, 78);
    const hw = tete(g, { peau: p, top: 30, chin: 72, cheekY: 51, largeur: 18, forme: 'carre', menton: 9 });
    yeux(g, { y: 48, ecart: 8, couleur: 'brun', taille: 'normal', homme: true, rides: true, sourcils: { couleur: '#6e6a64', epais: true, forme: 'bas' } }, p);
    // cicatrice sur la joue gauche
    for (let k = 0; k < 6; k++) set(36 + Math.round(k * 0.4), 52 + k, '#a7735c');
    nez(g, { y: 57, taille: 'fort' }, p);
    barbe(g, { mouthY: 64, chin: 72, type: 'carree', couleur: B }, hw);
    bouche(g, { y: 64, l: 3, D: '#6e4a40', M: '#8a5e52', levre: false }, p);
    // cheveux gris courts, coupés au carré
    for (let x = 30; x <= 66; x++) for (let y = 23; y <= 34 + (Math.abs(x - 48) > 14 ? 8 : 0); y++) {
      if (Math.pow((x - 48) / 19.5, 2) + Math.pow((y - 41) / 18.5, 2) > 1) continue;
      set(x, y, (x * 3 + y) % 5 === 0 ? B.L : ((x + y) % 4 === 0 ? B.D : B.M));
    }
    finir(g, canvas);
  }

  /* ================= LE GÉNÉRAL DE REYON (Aldric de Montclair) ================= */
  function general(canvas, lieu) {
    const g = preparer(canvas, lieu), { set, ell } = g, p = PEAU.clair;
    const R = { D: '#6a2a14', M: '#9a4420', L: '#c2622c', H: '#d98a4a' };     // roux
    ell(48, 41, 19, 17, () => R.D);
    // cape rouge de Reyon, armure dorée gravée
    for (let y = 76; y < 96; y++) { const w = 31 + (y - 76) * 0.5; for (let x = Math.round(48 - w); x <= Math.round(48 + w); x++) set(x, y, x < 48 - w + 4 ? '#5e1116' : '#8a1a20'); }
    const A = { D: '#6a5424', S: '#957638', M: '#c3a052', L: '#e2c77c', R: '#f6e6ae' };
    buste(g, { cou: 13, epaules: 29, M: A.M, S: A.S, L: A.L, y0: 78 });
    for (let y = 82; y < 96; y++) { set(48, y, A.R); set(47, y, A.L); set(49, y, A.S); }
    for (let y = 84; y < 96; y += 4) for (let x = 39; x <= 57; x++) if ((x + y) % 3 === 0) set(x, y, A.D);   // gravures
    ell(48, 89, 3, 3, (x, y, nx, ny) => ny < -0.2 ? '#f2d0d0' : '#a01c24');                                 // lion de Reyon, stylisé
    for (let y = 72; y <= 80; y++) { const w = 9 + (y - 72) * 0.6; for (let x = Math.round(48 - w); x <= Math.round(48 + w); x++) set(x, y, (y % 3 === 0) ? A.D : (x > 48 + w - 3 ? A.L : A.M)); }
    [-1, 1].forEach(sg => { for (let k = 0; k < 3; k++) ell(48 + sg * 26, 82 + k * 4, 9 - k * 0.5, 4, (x, y, nx, ny) => ny < -0.55 ? '#a01c24' : (ny < -0.1 ? A.R : (sg * nx > 0.2 ? A.L : (ny > 0.5 ? A.D : A.M)))); });
    cou(g, p, 42, 54, 68, 78);
    const hw = tete(g, { peau: p, top: 30, chin: 72, cheekY: 50, largeur: 17.5, forme: 'carre', menton: 8 });
    for (let y = 53; y <= 60; y++) { set(Math.ceil(48 - hw(y)) + 3, y, p.S); set(Math.floor(48 + hw(y)) - 3, y, p.S); }
    yeux(g, { y: 48, ecart: 8, couleur: 'bleu', taille: 'normal', homme: true, rides: true, reflets: 1, sourcils: { couleur: R.M, epais: true, forme: 'bas' } }, p);
    nezDroit(g, 51, 57, p);
    barbe(g, { mouthY: 64, chin: 72, type: 'carree', couleur: { D: R.D, M: R.M, L: R.L } }, hw);
    bouche(g, { y: 64, l: 3, D: '#7a4638', M: '#9a5e4e', levre: false }, p);
    // cheveux roux courts, tirés en arrière, tempes dégarnies
    for (let x = 30; x <= 66; x++) for (let y = 22; y <= 33 + (Math.abs(x - 48) > 15 ? 7 : 0); y++) {
      if (Math.pow((x - 48) / 19.5, 2) + Math.pow((y - 40) / 18.5, 2) > 1) continue;
      if (y > 31 && Math.abs(x - 48) > 9 && Math.abs(x - 48) < 15) continue;
      set(x, y, (x * 3 + y) % 5 === 0 ? R.H : ((x + y) % 4 === 0 ? R.D : R.M));
    }
    finir(g, canvas);
  }

  /* ================= LOTHAR (chapitre II) =================
     Variantes = signes distinctifs proposés à Keogo :
     0 bande grise de sa mère nouée au bras · 1 cicatrice au sourcil, souvenir de la clairière · 2 médaille de bois au cou */
  const VAR_LOTHAR = [{ nom: 'Bande grise au bras' }, { nom: 'Cicatrice au sourcil' }, { nom: 'Médaille de bois' }];
  function lothar(canvas, lieu, v) {
    v = v || 0;
    const g = preparer(canvas, lieu), { set, ell } = g, p = PEAU.clair;
    const H = { D: '#4a2c18', M: '#6e4426', L: '#8e5c34', H: '#a8723e' };
    ell(48, 41, 19, 17, () => H.D);
    // cotte de mailles, tabard bleu de Vermillon, camail rabattu sur les épaules
    buste(g, { cou: 13, epaules: 30, M: '#7a808c', S: '#5a606c', L: '#9aa2ae', y0: 79 });
    for (let y = 79; y < 96; y++) for (let x = 16; x < 80; x++) if (g.fig[y][x] && (x + y) % 2 === 0) set(x, y, '#6a707c');
    for (let y = 84; y < 96; y++) { const w = 12 + (y - 84) * 0.4; for (let x = Math.round(48 - w); x <= Math.round(48 + w); x++) set(x, y, x === 48 ? '#d4af5a' : (x % 5 === 0 ? '#172c54' : '#1f3a6e')); }
    for (let y = 76; y <= 82; y++) for (let x = 34; x <= 62; x++) if (Math.abs(x - 48) > 8 - (y - 76) * 0.3 && (x + y) % 2 === 0) set(x, y, '#8a909c');
    if (v === 0) { for (let y = 86; y < 93; y++) for (let x = 20; x < 27; x++) set(x + Math.round((y - 86) * 0.3), y, (x + y) % 3 ? '#8e8a84' : '#a6a29a'); set(26, 92, '#6e6a64'); set(27, 93, '#8e8a84'); }
    cou(g, p, 42, 54, 68, 79);
    const hw = tete(g, { peau: p, top: 31, chin: 71, cheekY: 51, largeur: 16.5, forme: 'ovale', menton: 6 });
    yeux(g, { y: 49, ecart: 8, couleur: 'brun', taille: 'normal', homme: true, reflets: 1, sourcils: { couleur: H.D, forme: 'arque' } }, p);
    // taches de rousseur
    [[38, 55], [40, 56], [43, 55], [53, 55], [56, 56], [58, 55], [41, 54], [55, 54]].forEach(([x, y]) => set(x, y, '#c99278'));
    nez(g, { y: 57, taille: 'moyen' }, p);
    bouche(g, { y: 64, l: 3, D: '#9a6058', M: '#b87a70', levre: false }, p);
    if (v === 1) { [[37, 44], [38, 45], [39, 46], [40, 47], [41, 48]].forEach(([x, y]) => set(x, y, '#b06a60')); set(38, 44, '#d49a8a'); }
    if (v === 2) { for (let y = 70; y < 84; y++) { set(48 - Math.round((84 - y) * 0.35), y, '#3a2a1c'); set(48 + Math.round((84 - y) * 0.35), y, '#3a2a1c'); } ell(48, 86, 3, 3.5, (x, y, nx, ny) => ny < -0.3 ? '#b8895a' : (nx > 0.3 ? '#7a5434' : '#9a6c44')); set(48, 86, '#5a3a22'); }
    // cheveux châtains bouclés, courts
    for (let x = 30; x <= 66; x++) {
      const bas = 33 + Math.round(Math.abs(Math.sin(x / 1.6)) * 3) + (Math.abs(x - 48) > 14 ? 9 : 0);
      for (let y = 22; y <= bas; y++) { if (Math.pow((x - 48) / 19.5, 2) + Math.pow((y - 40) / 18.5, 2) > 1) continue; set(x, y, (x + y * 2) % 5 === 0 ? H.H : ((x * 3 + y) % 7 === 0 ? H.D : H.M)); }
    }
    finir(g, canvas);
  }

  /* ================= L'AGENT DE LA COLONIE (chapitre III) =================
     Signe commun : une petite épingle émaillée en forme d'oiseau (le code « oiseau » des lettres).
     0 Konrad Vogel, verrier itinérant, lunettes rondes · 1 Ilse Krämer, colporteuse de dentelle · 2 Anselm Reuter, horloger, monocle */
  const VAR_AGENT = [{ nom: 'Konrad, le verrier' }, { nom: 'Ilse, la colporteuse' }, { nom: 'Anselm, l\'horloger' }];
  function epingleOiseau(set, x, y) {
    [[0, 0], [1, -1], [2, 0], [3, -1], [4, 0], [2, 1], [1, 1], [3, 1]].forEach(([dx, dy], i) => set(x + dx, y + dy, i < 5 ? '#3c6eb4' : '#24467a'));
    set(x + 2, y - 1, '#e8eef8');
  }
  function agent(canvas, lieu, v) {
    v = v || 0;
    const g = preparer(canvas, lieu), { set, ell } = g;
    if (v === 1) {
      const p = PEAU.clair, H = { D: '#1e1a1a', M: '#2e2828', H: '#4a4040' };
      ell(48, 41, 19, 17, () => H.D); ell(48, 26, 8, 5, () => H.M);
      buste(g, { cou: 12, epaules: 28, M: '#4a4250', S: '#363040', L: '#5e5668', y0: 80 });
      for (let y = 80; y < 96; y++) for (let x = 20; x < 76; x++) if (g.fig[y][x] && (x * 2 + y) % 7 === 0) set(x, y, '#c8c0d0');
      cou(g, p, 42, 54, 68, 80);
      const hw = tete(g, { peau: p, top: 30, chin: 71, cheekY: 51, largeur: 16, forme: 'ovale', menton: 6 });
      yeux(g, { y: 49, ecart: 8, couleur: 'gris', taille: 'normal', reflets: 1, cilsLongs: true, sourcils: { couleur: H.D, forme: 'droit' } }, p);
      nezDroit(g, 51, 57, p);
      bouche(g, { y: 64, l: 3, D: '#8a4a4a', M: '#a46060' }, p);
      for (let x = 29; x <= 67; x++) for (let y = 22; y <= 34 + (Math.abs(x - 48) > 15 ? 6 : 0); y++) { if (Math.pow((x - 48) / 19.5, 2) + Math.pow((y - 40) / 18.5, 2) > 1) continue; if (y > 30 && Math.abs(x - 48) < 12) continue; set(x, y, (x + y) % 6 === 0 ? H.H : H.M); }
      for (let x = 28; x <= 68; x++) for (let y = 20; y < 27; y++) if (Math.pow((x - 48) / 21, 2) + Math.pow((y - 30) / 10, 2) < 1) set(x, y, (x + y) % 3 ? '#6a5a4a' : '#5a4a3c');
      epingleOiseau(set, 32, 84);
      return finir(g, canvas);
    }
    const p = v === 2 ? PEAU.age : PEAU.pale;
    const H = v === 2 ? { D: '#6a6660', M: '#9a968e', H: '#c4c0b8' } : { D: '#5a4a2e', M: '#8a7444', H: '#a89058' };
    ell(48, 41, 19, 17, () => H.D);
    buste(g, { cou: 12, epaules: 29, M: '#3a3028', S: '#2a221c', L: '#4e4236', y0: 80 });
    for (let y = 76; y <= 84; y++) { for (let x = 37; x <= 42; x++) if (x - 37 < (y - 76) * 0.8) set(x, y, '#2a221c'); for (let x = 54; x <= 59; x++) if (59 - x < (y - 76) * 0.8) set(x, y, '#2a221c'); }
    for (let y = 80; y < 96; y++) { set(48, y, '#d8d0c0'); set(47, y, '#c8c0b0'); }
    cou(g, p, 42, 54, 68, 80);
    const hw = tete(g, { peau: p, top: 30, chin: 72, cheekY: 51, largeur: 16.5, forme: v === 2 ? 'carre' : 'ovale', menton: 7 });
    yeux(g, { y: 49, ecart: 8, couleur: v === 2 ? 'gris' : 'bleu', taille: 'normal', homme: true, rides: v === 2, reflets: 1, sourcils: { couleur: H.D, forme: 'droit' } }, p);
    nezDroit(g, 51, 58, p);
    bouche(g, { y: 65, l: 3, D: '#7a4a44', M: '#94605a', levre: false }, p);
    if (v === 0) {
      // lunettes rondes cerclées de fer
      [40, 56].forEach(cx => { for (let a = 0; a < 28; a++) { const x = Math.round(cx + Math.cos(a / 4.45) * 5), y = Math.round(49 + Math.sin(a / 4.45) * 4.4); set(x, y, '#5a5a62'); } set(cx - 2, 46, '#e8eef4'); set(cx - 3, 47, '#c8d0d8'); });
      for (let x = 45; x <= 51; x++) set(x, 48, '#5a5a62');
      set(34, 48, '#5a5a62'); set(33, 47, '#5a5a62'); set(62, 48, '#5a5a62'); set(63, 47, '#5a5a62');
      for (let x = 42; x <= 54; x++) if (x !== 48) set(x, 62, '#7a6a48');   // fine moustache
    } else {
      // monocle, chaîne de montre
      for (let a = 0; a < 28; a++) set(Math.round(56 + Math.cos(a / 4.45) * 5.5), Math.round(49 + Math.sin(a / 4.45) * 5), '#b8a060');
      set(53, 46, '#f0f0f0');
      for (let k = 0; k < 18; k++) set(61 + Math.round(k * 0.5), 54 + k * 2, k % 2 ? '#b8a060' : '#8a7444');
      barbe(g, { mouthY: 65, chin: 72, type: 'carree', couleur: { D: H.D, M: H.M, L: H.H } }, hw);
    }
    // cheveux courts, raie sur le côté
    for (let x = 30; x <= 66; x++) for (let y = 22; y <= 33 + (Math.abs(x - 48) > 15 ? 8 : 0); y++) {
      if (Math.pow((x - 48) / 19.5, 2) + Math.pow((y - 40) / 18.5, 2) > 1) continue;
      if (x === 41 && y < 30) { set(x, y, H.D); continue; }
      set(x, y, (x + y) % 5 === 0 ? H.H : H.M);
    }
    epingleOiseau(set, 30, 83);
    finir(g, canvas);
  }

  /* ================= KARL STRATEGGER ================= */
  function karl(canvas, lieu) {
    const g = preparer(canvas, lieu || 'colonie'), { set, ell } = g, p = PEAU.pale;
    const H = { D: '#6e6650', M: '#968c6e', G: '#b3b0a8' };
    ell(48, 42, 18, 17, () => H.D);
    uniformeColonie(g, 33, true);
    cou(g, p, 43, 53, 68, 75);
    const hw = tete(g, { peau: p, top: 30, chin: 73, cheekY: 49, largeur: 16, forme: 'carre', menton: 6.5 });
    // traits marqués : joues creuses, sillons, rides du front, arcade
    for (let y = 53; y <= 63; y++) { set(Math.ceil(48 - hw(y)) + 3, y, p.S); set(Math.floor(48 + hw(y)) - 3, y, p.S); }
    for (let y = 58; y <= 64; y++) { set(43 - Math.round((y - 58) * 0.2), y, p.S); set(53 + Math.round((y - 58) * 0.2), y, p.S); }
    for (let x = 40; x <= 56; x++) if (x % 3) set(x, 37, p.S);
    for (let x = 42; x <= 54; x++) if (x % 4) set(x, 40, p.S);
    yeux(g, { y: 48, ecart: 8, couleur: 'glace', taille: 'normal', homme: true, rides: true, cerne: true, lourd: !EX.yeux, bandeau: 'droite', sourcils: { couleur: '#5e5644', epais: true, forme: 'bas' } }, p);
    for (let x = 42; x <= 46; x++) set(x, 45, p.S);
    // cicatrice qui dépasse du cache-œil, au-dessus et en dessous
    [[59, 34], [59, 35], [58, 36], [58, 37], [58, 38], [57, 39], [57, 40], [57, 41], [57, 42],
     [56, 53], [56, 54], [55, 55], [55, 56], [55, 57], [54, 58], [54, 59], [53, 60]].forEach(([x, y]) => { set(x, y, '#d39a92'); set(x + 1, y, '#9a6a66'); });
    nezDroit(g, 50, 57, p);
    bouche(g, { y: 64, l: 3, D: '#7a5050', M: '#9a6a66', levre: false, forme: 'narquois' }, p);
    set(48, 68, p.S); set(48, 69, p.S);
    for (let x = 31; x <= 65; x++) for (let y = 30; y <= 36 + (Math.abs(x - 48) > 12 ? 6 : 0); y++) set(x, y, Math.abs(x - 48) > 12 ? ((x + y) % 2 ? H.G : H.M) : ((x + y) % 3 === 0 ? H.M : H.D));
    casquette(g, { ombre: false });
    finir(g, canvas);
  }

  /* ================= LUDOVIC (ajout) ================= */
  function ludovic(canvas, lieu) {
    const g = preparer(canvas, lieu || 'colonie'), { set, ell } = g, p = PEAU.mat;
    const H = { D: '#3a2618', M: '#5e3f28', H: '#80583a' };
    ell(48, 41, 20, 18, () => H.D);
    // uniforme de la Colonie, coupe grossière
    buste(g, { cou: 13, epaules: 32, M: '#2a2a2c', S: '#1c1c1f', L: '#3b3a3e', y0: 79 });
    for (let y = 79; y < 96; y++) for (let x = 20; x < 76; x++) if (g.fig[y][x] && (x * 7 + y * 3) % 9 === 0) set(x, y, '#46444a');
    cou(g, p, 42, 54, 68, 80);
    for (let y = 78; y <= 82; y++) { set(43 - (y - 78), y, '#3b3a3e'); set(53 + (y - 78), y, '#3b3a3e'); }
    for (let y = 80; y <= 84; y++) { set(37, y, '#5a5a60'); set(38, y, '#5a5a60'); set(58, y, '#5a5a60'); set(59, y, '#5a5a60'); }
    const hw = tete(g, { peau: p, top: 30, chin: 72, cheekY: 51, largeur: 17, forme: 'carre', menton: 8 });
    for (let y = 61; y <= 72; y++) { const w = hw(y); for (let x = Math.ceil(48 - w) + 1; x <= Math.floor(47.99 + w) - 1; x++) if (Math.abs(x - 48) > 3 || y > 66) set(x, y, g.get(x, y) === p.M ? '#cfae93' : g.get(x, y)); }
    barbeNaissante(g, hw, 62, 72, '#b39078');
    yeux(g, { y: 48, ecart: 8, couleur: 'brun', taille: 'normal', homme: true, sourcils: { couleur: '#3a2618', epais: true } }, p);
    nez(g, { y: 57, taille: 'moyen' }, p);
    bouche(g, { y: 64, l: 3, D: '#8a5a50', M: '#a87468', levre: false }, p);
    for (let x = 29; x <= 67; x++) {
      const bas = 34 + Math.round(Math.abs(Math.sin(x / 1.9)) * 4) + (Math.abs(x - 48) > 14 ? 8 : 0);
      for (let y = 21; y <= bas; y++) { if (Math.pow((x - 48) / 20, 2) + Math.pow((y - 40) / 19, 2) > 1) continue; set(x, y, (x * 2 + y) % 5 === 0 ? H.H : H.M); }
    }
    finir(g, canvas);
  }

  /* ================= LA NOURRICE (ajout) ================= */
  function nourrice(canvas, lieu) {
    const g = preparer(canvas, lieu), { set, ell } = g, p = PEAU.age;
    const H = { D: '#6e6a66', M: '#9a958e', L: '#c4bfb7' };
    ell(48, 22, 8, 6, (x, y, nx, ny) => ny < -0.3 ? H.L : H.M);        // chignon serré
    ell(48, 42, 20, 18, () => H.D);
    buste(g, { cou: 14, epaules: 34, M: '#6e5a4e', S: '#54443a', L: '#86705f', y0: 80 });
    cou(g, p, 41, 55, 70, 81);
    for (let y = 78; y < 96; y++) { const o = 9 - Math.max(0, y - 86) * 0.4; for (let x = Math.ceil(48 - o); x <= Math.floor(48 + o); x++) set(x, y, (x + y) % 6 === 0 ? '#d6cdc0' : '#ece4d8'); }
    const hw = tete(g, { peau: p, top: 30, chin: 73, cheekY: 54, largeur: 19, forme: 'rond', menton: 8, joues: true });
    yeux(g, { y: 49, ecart: 8, couleur: 'brun', taille: 'petit', rides: true, reflets: 1, sourcils: { couleur: '#8a857e', forme: 'arque' } }, p);
    rougeurs(g, [39, 57], 58, '#e4a59a');
    nez(g, { y: 58, taille: 'moyen' }, p);
    bouche(g, { y: 65, l: 3, sourire: true, D: '#9a6560', M: '#b8807a' }, p);
    for (let y = 61; y <= 66; y++) { set(Math.ceil(48 - hw(y)) + 1, y + 6, p.S); }    // double menton
    for (let x = 41; x <= 55; x++) set(x, 73, p.S);
    for (let x = 29; x <= 67; x++) for (let y = 24; y < 33 + Math.pow(Math.abs(x - 48) / 17, 2) * 9; y++) {
      if (Math.pow((x - 48) / 20, 2) + Math.pow((y - 42) / 19, 2) > 1) continue;
      set(x, y, (Math.round(Math.hypot(x - 48, y - 46)) % 4 === 0) ? H.L : H.M);
    }
    finir(g, canvas);
  }

  /* ================= TENUES COMMUNES : COLONIE ================= */
  function uniformeColonie(g, epaules, officier) {
    const { set } = g;
    const hwB = buste(g, { cou: 13, epaules, M: '#1a1922', S: '#0f0e14', L: '#2a2834', y0: 77 });
    for (let y = 74; y < 96; y++) {
      const o = 7.5 - (y - 74) * 0.42; if (o <= 0) continue;
      for (let x = Math.ceil(48 - o); x <= Math.floor(47.99 + o); x++) {
        let c = officier ? '#e4e6ec' : '#3d4048';
        if (Math.abs(x - 48) <= 1.5 && y > 77) c = '#0e0d13';
        if (y >= 76 && y <= 78 && Math.abs(x - 48) <= 2) c = '#0e0d13';
        set(x, y, c);
      }
      set(48 - o - 1, y, '#2e2c3a'); set(48 + o, y, '#34323f');
    }
    const tab = x0 => { for (let y = 79; y <= 84; y++) for (let x = x0; x <= x0 + 5; x++) set(x, y, (y === 79 || y === 84 || x === x0 || x === x0 + 5) ? (officier ? '#6d7286' : '#4a4d58') : '#0b0a0f'); for (let x = x0 + 1; x <= x0 + 4; x++) set(x, 81, officier ? '#a3a9bc' : '#6d7286'); };
    tab(32); tab(59);
    if (officier) {
      for (let y = 84; y <= 86; y++) for (let x = 18; x <= 28; x++) set(x, y + Math.round((28 - x) * 0.15), (x + y) % 2 ? '#a3a9bc' : '#6d7286');
      for (let y = 84; y <= 86; y++) for (let x = 68; x <= 78; x++) set(x, y + Math.round((x - 68) * 0.15), (x + y) % 2 ? '#e0e4ec' : '#a3a9bc');
    }
    return hwB;
  }
  // Vareuse de cadet : noire, col fermé, pattes grises unies, une rangée de boutons d'argent
  function uniformeCadette(g, epaules) {
    // la tenue de la troupe, chemise grise et cravate noire, pattes de col sans grade
    const hwB = uniformeColonie(g, epaules, false);
    for (let x = 33; x <= 36; x++) g.set(x, 81, '#4a4d58');
    for (let x = 60; x <= 63; x++) g.set(x, 81, '#4a4d58');
    return hwB;
  }

  /* Tenue de guerre de la duchesse (chapitre XI) : gambison matelassé gris-noir, coupé comme une vareuse de la Colonie,
     col montant à pattes vermillon, hausse-col d'acier, écharpe vermillon en travers, rivets de brigandine, demi-cape sur l'épaule gauche. */
  function tenueDuchesse(g, epaules) {
    const { set } = g;
    const hwB = buste(g, { cou: 13, epaules, M: '#2a2830', S: '#1a1920', L: '#3a3842', y0: 77 });
    // matelassage vertical et rivets
    for (let y = 84; y < 96; y++) { const hw = hwB(y); for (let x = Math.ceil(48 - hw) + 2; x <= Math.floor(47.99 + hw) - 2; x++) {
      if ((x + 400) % 5 === 0) set(x, y, '#1e1d24');
      else if ((x + 402) % 5 === 0 && y % 4 === 1 && Math.abs(x - 48) > 6) set(x, y, '#8a8f9c');
    } }
    // demi-cape vermillon sombre sur l'épaule gauche (à droite de l'image)
    for (let y = 78; y < 96; y++) { const hw = hwB(y); for (let x = Math.round(48 + hw * 0.45); x <= Math.floor(47.99 + hw); x++) set(x, y, x > 47 + hw - 3 ? '#4a1412' : ((x + y) % 7 === 0 ? '#5e1a17' : '#6e201c')); }
    // col montant fermé, pattes vermillon à liseré d'or
    for (let y = 74; y <= 79; y++) { const o = 8 - (y - 74) * 0.2; for (let x = Math.ceil(48 - o); x <= Math.floor(47.99 + o); x++) set(x, y, y === 74 ? '#3a3842' : '#16151b'); }
    const tab = x0 => { for (let y = 79; y <= 83; y++) for (let x = x0; x <= x0 + 5; x++) set(x, y, (y === 79 || y === 83 || x === x0 || x === x0 + 5) ? '#b8913f' : '#8a1f1a'); };
    tab(33); tab(58);
    // hausse-col d'acier, en croissant
    for (let x = 38; x <= 58; x++) { const yb = 80 + Math.round(Math.pow((x - 48) / 10, 2) * -3) + 3; for (let y = yb; y <= yb + 3; y++) set(x, y, y === yb ? '#e6ecf2' : (y === yb + 3 ? '#4a505a' : (x < 46 ? '#b7bfcb' : '#848c99'))); }
    set(48, 84, '#8a1f1a'); set(47, 84, '#b8913f'); set(49, 84, '#b8913f');
    // écharpe vermillon de l'épaule droite (gauche de l'image) vers la hanche
    for (let y = 85; y < 96; y++) { const x0 = 26 + (y - 85) * 2.4; for (let x = Math.round(x0); x <= Math.round(x0) + 4; x++) if (g.fig[y] && g.fig[y][x]) set(x, y, x === Math.round(x0) ? '#5e1a17' : ((x + y) % 4 === 0 ? '#a8302a' : '#962822')); }
    return hwB;
  }

  /* ================= LICHT STEIN, LE PETIT FRÈRE (chapitre V) =================
     Dix-sept ans. Le visage de sa sœur, en garçon : ovale fin, peau claire, cheveux noir-bleu, yeux violets.
     Vareuse de cadet de Trières. Variante 1 : le calot de cadet. */
  function licht(canvas, lieu, v) {
    const g = preparer(canvas, lieu || 'colonie'), { set, ell } = g, p = PEAU.clair;
    const H = { D: '#121019', M: '#1d2030', S: '#2f3650', L: '#4d5779' };
    ell(48, 40, 18, 17, () => H.D);
    uniformeCadette(g, 30);
    cou(g, p, 43, 53, 67, 78);
    const hw = tete(g, { peau: p, top: 30, chin: 71, cheekY: 50, largeur: 16, forme: 'ovale', menton: 5 });
    for (let y = 62; y <= 70; y++) set(Math.ceil(48 - hw(y)) + 1, y, p.S);                 // mâchoire fine, encore un peu d'enfance
    // les yeux de la famille, mais pâlis : un violet glacé, presque gris. Le regard est froid ;
    // la gentillesse est dans le reste du visage (sourcils hauts, joues roses, sourire).
    yeux(g, { y: 48, ecart: 7.5, couleur: 'glacier', taille: 'grand', homme: true, reflets: 1, cils: '#0c0911', sourcils: { couleur: '#211a2b', forme: 'arque' } }, p);
    rougeurs(g, [39, 57], 56, '#efc4bd');
    set(40, 51, p.S); set(56, 51, p.S);                                                    // petits plis du sourire sous les yeux
    nezDroit(g, 50, 57, p);
    bouche(g, { y: 63, l: 3, D: '#a8646c', M: '#c48088', levre: false, sourire: true }, p);
    // cheveux noir-bleu : la coupe de sa sœur en plus court, frange droite sur le front, côtés jusqu'aux oreilles
    const frangeY = x => 35 + Math.round((x - 34) * 0.12) + Math.round(Math.abs(Math.sin(x / 1.4)) * 1.6) + (x > 41 && x < 44 ? -3 : 0);
    for (let x = 29; x <= 67; x++) {
      const d = Math.abs(x - 48), bas = d < 13 ? frangeY(x) : 54 - Math.max(0, d - 16) * 2.5;
      for (let y = 19; y <= bas; y++) {
        if (Math.pow((x - 48) / 19.5, 2) + Math.pow((y - 38) / 20, 2) > 1) continue;
        let c = (x * 2 + y) % 6 === 0 ? H.S : H.M;
        if (y > 21 && y < 27 && x > 44 && x < 60 && (x * 3 + y) % 5 === 0) c = H.L;     // reflet bleuté, comme chez elle
        if (x === 42 && y < 34) c = H.D;                                                // la raie
        if (y === bas) c = H.D;
        set(x, y, c);
      }
    }
    for (let x = 34; x <= 62; x++) if (x % 4 === 1) set(x, frangeY(x) - 1, H.D);                // mèches de la frange
    if (v === 1) {
      // calot de cadet, posé de biais, liseré gris
      for (let y = 15; y <= 25; y++) for (let x = 30; x <= 64; x++) {
        const t = (x - 30) / 34, haut = 22 - Math.sin(t * Math.PI) * 6 - t * 2;
        if (y < haut || y > 25 - t * 2) continue;
        set(x, y, y >= 24 - t * 2 ? '#3d4048' : ((x + y) % 4 === 0 ? '#2a2834' : '#1a1922'));
      }
      set(36, 21, '#c8ccd6'); set(37, 21, '#a3a9bc'); set(36, 20, '#e0e4ec');
    }
    if (v === 2) {
      // dans le char : le casque d'écoute des tankistes (arceau, écouteurs ronds en caoutchouc)
      // et le laryngophone, deux pastilles sur la gorge tenues par une sangle, qui captent la voix par les vibrations du cou
      for (let x = 30; x <= 66; x++) { const y = 22 + Math.round(Math.pow((x - 48) / 18, 2) * 9); set(x, y, '#2a2a2e'); set(x, y + 1, '#4a4a50'); }
      [[30, 46], [66, 46]].forEach(([cx, cy]) => {
        ell(cx, cy, 5, 7, (x, y, nx, ny) => nx * nx + ny * ny > 0.55 ? '#141416' : (ny < -0.2 ? '#3a3a40' : '#232327'));
        set(cx, cy - 2, '#5a5a62'); set(cx + (cx < 48 ? 2 : -2), cy, '#5a5a62');
      });
      for (let x = 41; x <= 55; x++) set(x, 73 + Math.round(Math.pow((x - 48) / 7, 2) * 1.5), '#2e2a24');
      [[44, 74], [52, 74]].forEach(([cx, cy]) => { set(cx, cy, '#3a3630'); set(cx + 1, cy, '#3a3630'); set(cx, cy + 1, '#1e1c18'); set(cx + 1, cy + 1, '#1e1c18'); set(cx, cy - 1, '#6a6458'); });
      for (let y = 75; y <= 84; y++) set(56 + Math.round((y - 75) * 0.5), y, '#1a1a1c');      // le fil, qui descend sous le col
    }
    finir(g, canvas);
  }

  // Casquette d'officier (même dessin que celle d'Adelheid, plus large)
  function casquette(g, o) {
    const { set, ell } = g;
    ell(48, 24, 26, 9, (x, y, nx, ny) => (ny < -0.6 || (nx > 0.55 && ny < 0.2)) ? '#25232f' : '#121117');
    for (let x = 29; x <= 67; x++) if ((x * 3) % 7 === 0) set(x, 16, '#3d3b4c');
    const wing = [[0, 0], [1, 0], [2, 0], [3, 1], [4, 1], [5, 1], [6, 2], [2, 1], [3, 2], [4, 2], [5, 3], [1, 1], [2, 2]];
    wing.forEach(([dx, dy]) => { set(46 - dx, 19 + dy, dx % 2 ? '#a3a9bc' : '#e0e4ec'); set(50 + dx, 19 + dy, dx % 2 ? '#a3a9bc' : '#e0e4ec'); });
    set(48, 19, '#e0e4ec'); set(47, 20, '#a3a9bc'); set(49, 20, '#a3a9bc'); set(48, 21, '#a3a9bc'); set(48, 20, '#8a2c3a');
    for (let y = 29; y <= 31; y++) for (let x = 24; x <= 72; x++) set(x, y, (x + y) % 3 === 0 ? '#6d7286' : ((x + y) % 3 === 1 ? '#a3a9bc' : '#e0e4ec'));
    for (let y = 32; y <= 36; y++) { const vw = [22, 23, 23, 21, 17][y - 32]; for (let x = Math.ceil(48 - vw); x <= Math.floor(48 + vw); x++) set(x, y, '#0b0a0f'); }
    for (let x = 38; x <= 60; x++) if (x % 2 === 0) set(x, 33, '#4a4a5c');
    if (o && o.ombre) for (let y = 37; y <= 54; y++) for (let x = 28; x <= 68; x++) { const c = g.get(x, y); if (g.fig[y][x] && c !== '#0b0a0f') { if (y >= 52 && (x + y) % 2 === 0) continue; set(x, y, y < 51 ? OMBRE : OMBRE2); } }
  }

  /* ================= VISAGES SOUS UN CHAPEAU OU UN CASQUE ================= */
  // Visage « germanique » : pommettes hautes, joues creuses, mâchoire nette, nez droit.
  function visageGermanique(g, femme) {
    const { set } = g, p = PEAU.clair;
    const hw = tete(g, { peau: p, top: 30, chin: femme ? 71 : 73, cheekY: 49, largeur: femme ? 16 : 17, forme: femme ? 'ovale' : 'carre', menton: femme ? 5 : 7.5, oreilles: false });
    for (let y = 54; y <= 62; y++) { set(Math.ceil(48 - hw(y)) + 3, y, p.S); if (!femme) set(Math.floor(48 + hw(y)) - 3, y, p.S); }
    for (let y = 62; y <= 71; y++) set(Math.ceil(48 - hw(y)) + 1, y, p.S);
    nezDroit(g, 50, 57, p);
    if (femme) bouche(g, { y: 64, l: 3, D: '#9a5e66', M: '#bb7c84' }, p);
    else { bouche(g, { y: 64, l: 3, D: '#8a5c5a', M: '#a87a76', mince: true, levre: false }, p); set(48, 68, p.S); set(48, 69, p.S); }
    return hw;
  }

  /* ================= SOLDAT ET OFFICIER DE LA COLONIE ================= */
  /* Variantes des soldats pour la guerre civile (chapitre IX) : brassard blanc des réformateurs, brassard rouge des
     radicaux fidèles au Gouverneur ; mitrailleur MG42 (bande de cartouches, l'arme sur l'épaule), lance-flammes. */
  const VAR_SOLDAT = [
    { nom: 'Homme' }, { nom: 'Femme', femme: true },
    { nom: 'Homme, brassard blanc (réformateurs)', brassard: 'blanc' }, { nom: 'Femme, brassard blanc (réformateurs)', femme: true, brassard: 'blanc' },
    { nom: 'Homme, brassard rouge (radicaux)', brassard: 'rouge' }, { nom: 'Femme, brassard rouge (radicaux)', femme: true, brassard: 'rouge' },
    { nom: 'Mitrailleur MG42, brassard blanc', brassard: 'blanc', arme: 'mg42' }, { nom: 'Mitrailleur MG42, brassard rouge', brassard: 'rouge', arme: 'mg42' },
    { nom: 'Lance-flammes, brassard blanc', brassard: 'blanc', arme: 'lf' }, { nom: 'Lance-flammes, brassard rouge', brassard: 'rouge', arme: 'lf' }
  ];
  const VAR_OFFICIER = [
    { nom: 'Homme' }, { nom: 'Femme', femme: true },
    { nom: 'Homme, brassard blanc (réformateurs)', brassard: 'blanc' }, { nom: 'Femme, brassard blanc (réformateurs)', femme: true, brassard: 'blanc' },
    { nom: 'Homme, brassard rouge (radicaux)', brassard: 'rouge' }, { nom: 'Femme, brassard rouge (radicaux)', femme: true, brassard: 'rouge' }
  ];
  // le brassard, sur le haut du bras droit (à gauche de l'image)
  function brassard(g, type, epaules) {
    if (!type) return;
    const hw = y => 13 + Math.min(1, (y - 77) / 9) * ((epaules || 33) - 13);
    for (let y = 82; y <= 87; y++) { const x0 = Math.ceil(48 - hw(y)) + 1; for (let x = x0; x <= x0 + 8; x++) {
      let c = type === 'blanc' ? ((x + y) % 5 === 0 ? '#d4d6dc' : '#eceef2') : ((x + y) % 5 === 0 ? '#8a1a1e' : '#a8222a');
      if (y === 82 || y === 87) c = type === 'blanc' ? '#b8bcc6' : '#6a1216';
      const cx = x0 + 4;
      if (type === 'rouge' && Math.hypot(x - cx, y - 84.5) < 2.2) c = '#e8e2d6';
      if (type === 'rouge' && Math.hypot(x - cx, y - 84.5) < 1) c = '#141214';
      if (type === 'blanc' && (x === cx || x === cx + 1) && y > 82 && y < 87) c = '#2a2c34';     // un trait noir : la marque des réformateurs
      g.set(x, y, c);
    } }
  }
  function armeSoldat(g, arme) {
    const { set } = g;
    if (arme === 'mg42') {
      // la bande de cartouches en travers de la poitrine, laiton et maillons noirs
      for (let k = 0; k < 30; k++) { const x = 26 + k * 1.5, y = 79 + k * 0.55; set(Math.round(x), Math.round(y), k % 2 ? '#c8a040' : '#1a1a1a'); set(Math.round(x), Math.round(y) + 1, k % 2 ? '#a07a2a' : '#2a2a2a'); }
      // la MG42 posée sur l'épaule gauche : manchon de refroidissement percé, crosse
      for (let k = 0; k < 34; k++) { const x = 60 + k, y = 74 - Math.round(k * 0.45); for (let d = 0; d < 3; d++) set(x, y + d, d === 1 && k > 12 && k % 3 === 0 ? '#050506' : (d === 0 ? '#4a4d54' : '#2a2c30')); }
      for (let k = 0; k < 8; k++) set(92 + Math.round(k * 0.2), 59 - k, '#3a3c42');
      for (let y = 76; y <= 82; y++) for (let x = 54; x <= 60; x++) set(x, y, (x + y) % 3 ? '#3a2a1c' : '#4a3424');
    }
    if (arme === 'lf') {
      // les sangles du réservoir dorsal, le tuyau, la lance et sa veilleuse
      for (let y = 77; y < 96; y++) { set(36, y, '#4a3a26'); set(37, y, '#5a4a32'); set(60, y, '#4a3a26'); set(59, y, '#5a4a32'); }
      for (let x = 37; x <= 59; x++) set(x, 91, '#4a3a26');
      for (let k = 0; k < 22; k++) { const x = 66 + Math.round(Math.sin(k / 6) * 3) + Math.round(k * 0.4), y = 95 - k; set(x, y, '#1a1a1c'); set(x + 1, y, '#2e2e32'); }
      for (let k = 0; k < 16; k++) { const x = 74 + k, y = 74 - Math.round(k * 0.5); set(x, y, '#3a3c42'); set(x, y + 1, '#24262a'); }
      set(90, 66, '#ffd060'); set(91, 66, '#ff8a20'); set(91, 65, '#ff6a10'); set(92, 65, '#ffb040');
    }
  }
  function soldatColonie(canvas, lieu, v) {
    const VS = VAR_SOLDAT[(v || 0) % VAR_SOLDAT.length], femme = !!VS.femme;
    const g = preparer(canvas, lieu || 'colonie'), { set, ell } = g, p = PEAU.clair;
    const A = { D: '#121417', S: '#1c1f23', M: '#272b30', L: '#3a3f46', R: '#5a6068', bord: '#08090a' };
    if (femme) ell(48, 66, 9, 5, (x, y, nx, ny) => ny < -0.3 ? '#d8bf82' : '#ae9054');     // chignon bas sous le casque
    uniformeColonie(g, femme ? 30 : 33, false);
    for (let y = 79; y < 96; y++) { set(33 + Math.round((y - 79) * 0.2), y, '#2e241a'); set(34 + Math.round((y - 79) * 0.2), y, '#3e3022'); set(62 - Math.round((y - 79) * 0.15), y, '#2e241a'); }
    cou(g, p, femme ? 43 : 42, femme ? 53 : 54, 66, 76);
    const hw = visageGermanique(g, femme);
    if (femme) for (let y = 47; y <= 63; y++) { set(Math.ceil(48 - hw(y)) - 1, y, '#c9ad6a'); set(Math.floor(48 + hw(y)) + 1, y, '#ae9054'); }
    for (let y = 50; y <= 69; y++) { set(Math.ceil(48 - hw(y)), y, '#1e1812'); set(Math.floor(47.99 + hw(y)), y, '#1e1812'); }    // jugulaire
    ombreHaut(g, (x, y) => Math.abs(x - 48) < hw(y) + 2, 30, 56, 4);
    // casque : calotte, bord avant, couvre-nuque évasé, rivets d'aération
    ell(48, 33, 21.5, 13.5, (x, y, nx, ny) => {
      let c = A.M;
      if (ny < -0.55 && nx > -0.2) c = A.L;
      if (ny < -0.75 && nx > 0.1 && nx < 0.45) c = A.R;
      if (nx < -0.5) c = A.S;
      if (nx < -0.8) c = A.D;
      return c;
    });
    for (let y = 34; y <= 56; y++) {
      const ev = 21.5 + Math.pow(Math.max(0, y - 37) / 19, 1.5) * 6;
      for (let x = Math.round(48 - ev); x <= Math.round(48 + ev); x++) {
        if (Math.abs(x - 48) < 18.5 && y > 45) continue;
        let c = x < 48 - ev + 3 ? A.D : (x > 48 + ev - 3 ? A.L : A.M);
        if (y >= 54) c = A.S;
        if (y === 56) c = A.bord;
        set(x, y, c);
      }
    }
    for (let x = 27; x <= 69; x++) { set(x, 44, A.L); set(x, 45, A.S); set(x, 46, A.bord); }
    for (let y = 46; y <= 55; y++) { set(Math.round(48 - 18.5), y, A.bord); set(Math.round(48 + 18.5), y, A.bord); }
    [[30, 40], [66, 40]].forEach(([x, y]) => { ell(x, y, 1.6, 1.6, () => A.R); set(x, y, A.D); });
    for (let x = 34; x <= 62; x++) if (x % 5 === 0) set(x, 34 + Math.round(Math.pow((x - 48) / 14, 2) * 2), A.S);   // traces d'usure
    if (ANIM.reflet != null) {                       // reflet qui glisse sur la calotte
      const xr = Math.round(28 + ANIM.reflet * 40), metal = new Set([A.D, A.S, A.M, A.L, A.R]);
      for (let y = 19; y <= 45; y++) for (let x = xr; x <= xr + 1; x++) if (metal.has(g.get(x, y))) set(x, y, x === xr ? A.R : '#7a818a');
    }
    if (VS.arme === 'lf') { set(40, 58, '#5a4a44'); set(41, 59, '#5a4a44'); set(56, 57, '#5a4a44'); set(57, 59, '#6a5a50'); }   // de la suie sur les joues
    brassard(g, VS.brassard, femme ? 30 : 33); armeSoldat(g, VS.arme);
    finir(g, canvas);
  }
  function officierColonie(canvas, lieu, v) {
    const VO = VAR_OFFICIER[(v || 0) % VAR_OFFICIER.length], femme = !!VO.femme;
    const g = preparer(canvas, lieu || 'colonie'), { set, ell } = g, p = PEAU.clair;
    if (femme) ell(48, 66, 8, 5, (x, y, nx, ny) => ny < -0.3 ? '#d8bf82' : '#ae9054');
    uniformeColonie(g, femme ? 30 : 33, true);
    cou(g, p, femme ? 43 : 42, femme ? 53 : 54, 68, 75);
    const hw = visageGermanique(g, femme);
    if (femme) for (let y = 40; y <= 64; y++) { set(Math.ceil(48 - hw(y)) - 1, y, '#c9ad6a'); set(Math.floor(48 + hw(y)) + 1, y, '#ae9054'); }
    else for (let y = 37; y <= 50; y++) { set(Math.ceil(48 - hw(y)), y, '#3a3228'); set(Math.floor(47.99 + hw(y)), y, '#4a4034'); }
    ombreHaut(g, (x, y) => Math.abs(x - 48) < hw(y) + 2, 30, 55, 4);
    casquette(g, { ombre: false });
    if (ANIM.reflet != null) {                       // reflet qui glisse sur la visière vernie
      const xr = Math.round(28 + ANIM.reflet * 40);
      for (let y = 32; y <= 35; y++) if (g.get(xr, y) === '#0b0a0f' || g.get(xr, y) === '#4a4a5c') { set(xr, y, '#9a9aae'); set(xr + 1, y, '#5a5a6e'); }
    }
    brassard(g, VO.brassard, femme ? 30 : 33);
    finir(g, canvas);
  }

  /* ================= LEUTNANT BRAUER, LE PILOTE DU BF 109 (chapitre XV) =================
     Vingt-quatre ans, petit, sec. Visage étroit, brûlé par le vent sur le haut des pommettes, là où les lunettes
     ne protègent pas. Casque de vol en cuir brun (Fliegerhaube d'été) : coutures, écouteurs ronds sur les oreilles,
     jugulaire défaite qui pend, le cordon de l'écouteur qui descend sur la poitrine. Les lunettes relevées sur le front.
     Combinaison de vol couleur sable ouverte sur la chemise bleu-gris, fermeture éclair en biais ; sur la manche,
     l'insigne de grade des tenues de vol (une aile, une barre : Leutnant). Pattes de col jaunes, comme le nez de son avion.
     Variante 1 : tête nue, les cheveux aplatis et la marque rouge du casque sur le front. */
  function pilote(canvas, lieu, v) {
    const g = preparer(canvas, lieu || 'colonie'), { set, ell } = g, p = PEAU.clair;
    const C = { D: '#24160d', S: '#3e2818', M: '#5c3c24', L: '#7a5232', R: '#a0744a' };        // cuir du casque
    const S = { D: '#3e3a2c', S: '#5a5440', M: '#7a7258', L: '#968c6e', R: '#b0a684' };        // toile de la combinaison
    const H = { D: '#3a2c1c', M: '#6a5236', L: '#8a6e4a' };                                     // cheveux châtain clair
    const casque = v !== 1;
    // la combinaison : épaules étroites, grand col rabattu ouvert en V sur la chemise
    const hwB = buste(g, { cou: 13, epaules: 30, M: S.M, S: S.S, L: S.L, y0: 77 });
    for (let y = 80; y < 96; y++) { const hw = hwB(y); for (let x = Math.ceil(48 - hw) + 4; x <= Math.floor(47.99 + hw) - 5; x++) if ((x * 5 + y * 3) % 17 === 0) set(x, y, S.S); }   // grain de la toile
    const ouv = y => Math.max(0, 9 - (y - 74) * 0.32);                    // demi-largeur de l'ouverture
    for (let y = 74; y < 96; y++) {
      const o = ouv(y);
      for (let x = Math.ceil(48 - o); x <= Math.floor(47.99 + o); x++) {
        let c = (x + y) % 5 === 0 ? '#76809a' : '#8a94ab';                   // la chemise bleu-gris
        if (x > 48 + o - 2) c = '#5e6880';
        set(x, y, c);
      }
      // le col de la chemise, ouvert, sans cravate
      if (y >= 74 && y <= 79) { set(Math.ceil(48 - o) + 1 + (y - 74), y, '#a6aec2'); set(Math.floor(47.99 + o) - 1 - (y - 74), y, '#9aa2b8'); }
      // les revers de la combinaison, rabattus de chaque côté de l'ouverture
      const r = Math.max(0, 6 - (y - 74) * 0.3);
      for (let k = 1; k <= r; k++) { set(Math.ceil(48 - o) - k, y, k === 1 ? S.D : (k > r - 1 ? S.S : S.L)); set(Math.floor(47.99 + o) + k, y, k === 1 ? S.D : (k > r - 1 ? S.R : S.L)); }
    }
    // pattes de col jaunes sur la chemise (couleur d'arme du personnel volant), une mouette blanche
    [[40, 77], [53, 77]].forEach(([x0, y0]) => { for (let y = y0; y <= y0 + 3; y++) for (let x = x0; x <= x0 + 4; x++) set(x, y, (y === y0 + 3 || x === x0 || x === x0 + 4) ? '#a88a20' : '#d8b830'); set(x0 + 1, y0 + 1, '#f0ece0'); set(x0 + 2, y0 + 2, '#f0ece0'); set(x0 + 3, y0 + 1, '#f0ece0'); });
    // la fermeture éclair en biais, à moitié ouverte : dents de métal le long du revers droit
    for (let k = 0; k < 14; k++) { const x = 56 + Math.round(k * 0.45), y = 82 + k; set(x, y, k % 2 ? '#c4c2b4' : '#6a685c'); }
    set(62, 95, '#d8d6c8'); set(62, 94, '#8a887a');
    // insigne de grade des tenues de vol, sur le haut de la manche droite (à gauche de l'image) : une aile, une barre
    for (let y = 85; y <= 92; y++) for (let x = 21; x <= 28; x++) set(x, y, (y === 85 || y === 92 || x === 21 || x === 28) ? '#1a1e28' : '#2c3242');
    [[22, 88], [23, 87], [24, 87], [25, 88], [26, 88], [27, 87], [23, 88], [24, 88]].forEach(([x, y]) => set(x, y, '#e8e6de'));
    for (let x = 23; x <= 26; x++) set(x, 90, '#e8e6de');
    // le cou, puis le visage étroit
    cou(g, p, 43, 53, 66, 76);
    const hw = tete(g, { peau: p, top: 30, chin: 71, cheekY: 50, largeur: 15, forme: 'ovale', menton: 6.5, oreilles: !casque });
    for (let y = 53; y <= 61; y++) set(Math.ceil(48 - hw(y)) + 3, y, p.S);                // joues creuses
    for (let y = 62; y <= 70; y++) set(Math.ceil(48 - hw(y)) + 1, y, p.S);
    yeux(g, { y: 47, ecart: 7, couleur: 'gris', taille: 'petit', homme: true, reflets: 1, sourcils: { couleur: '#5a4630', forme: 'bas' } }, p);
    // le haut des pommettes brûlé par le vent, juste sous le bord des lunettes : rouge sec, un peu pelé
    for (let y = 51; y <= 53; y++) {
      const c = y === 51 ? '#d49a86' : (y === 52 ? '#c8826c' : '#d6a08e');
      for (let x = Math.ceil(48 - hw(y)) + 3; x <= 42 - (y - 51); x++) set(x, y, (x * 7 + y) % 5 === 0 ? '#b8735e' : c);
      for (let x = 54 + (y - 51); x <= Math.floor(47.99 + hw(y)) - 3; x++) set(x, y, (x * 7 + y) % 5 === 0 ? '#b8735e' : c);
    }
    set(48, 51, '#d49a86'); set(49, 51, '#c8826c');                                          // et l'arête du nez
    set(37, 52, '#f2ddd2'); set(58, 51, '#f2ddd2');                                          // la peau qui pèle
    nezDroit(g, 50, 57, p);
    bouche(g, { y: 63, l: 3, D: '#965c56', M: '#ad7670', mince: true, levre: false }, p);
    set(48, 67, p.S);
    if (!casque) {
      // tête nue : cheveux courts aplatis par le cuir, coiffés en arrière d'un coup de main, raie à peine marquée
      for (let x = 31; x <= 65; x++) for (let y = 21; y <= 40; y++) {
        if (Math.pow((x - 48) / 17.5, 2) + Math.pow((y - 37) / 16, 2) > 1) continue;
        if (y > 33 && Math.abs(x - 48) < 12) continue;
        if (y > 36 && Math.abs(x - 48) < 15) continue;
        let c = (x + y * 2) % 5 === 0 ? H.D : H.M;
        if (y < 27 && x > 46 && (x + y) % 3 === 0) c = H.L;
        if (y === 32 && Math.abs(x - 48) < 12) c = H.D;                // le pli laissé par le bord du casque
        set(x, y, c);
      }
      for (let x = 37; x <= 59; x++) set(x, 34 + Math.round(Math.pow((x - 48) / 11, 2) * 2), '#d8a090');   // la marque rouge du casque
      for (let x = 36; x <= 60; x += 3) set(x, 33, H.L);
      finir(g, canvas);
      return;
    }
    // le casque de cuir : calotte, côtés qui descendent sur les joues, ouverture du visage
    const haut = x => 37 + Math.round(Math.pow((x - 48) / 12, 2) * 2);
    const ouvert = (x, y) => y >= haut(x) && y <= 71 && Math.abs(x - 48) < hw(y) - 3;
    ell(48, 41, 18.5, 23, (x, y, nx, ny) => {
      if (y > 61 || ouvert(x, y)) return null;
      if (y > 44 && Math.abs(x - 48) > Math.max(hw(y), 13) + 1.5) return null;          // le cuir colle aux joues : pas de volume sous les oreilles
      let c = C.M;
      if (nx < -0.5) c = C.S;
      if (nx < -0.82) c = C.D;
      if (ny < -0.5 && nx > -0.1 && nx < 0.5) c = C.L;
      if (ny < -0.78 && nx > 0.05 && nx < 0.35) c = C.R;
      if (y === 61) c = C.D;
      return c;
    });
    // le bourrelet qui borde le visage
    for (let y = 36; y <= 61; y++) for (let x = 28; x <= 68; x++) {
      if (ouvert(x, y) || !g.fig[y][x]) continue;
      if (ouvert(x + 1, y) || ouvert(x - 1, y) || ouvert(x, y + 1)) { set(x, y, C.D); const d = x < 48 ? -1 : 1; if (!ouvert(x + d, y)) set(x + d, y, C.S); }
    }
    // les coutures : une au milieu, deux en arc sur les côtés, points de piqûre clairs
    for (let y = 19; y <= 35; y++) { set(48, y, C.D); if (y % 2 === 0) set(49, y, C.L); }
    for (let y = 22; y <= 50; y++) {
      const dx = 11 + Math.round(Math.sin((y - 22) / 28 * Math.PI) * 4);
      if (!ouvert(48 - dx, y)) { set(48 - dx, y, C.D); if (y % 3 === 0) set(49 - dx, y, C.S); }
      if (!ouvert(48 + dx, y)) { set(48 + dx, y, C.D); if (y % 3 === 0) set(47 + dx, y, C.L); }
    }
    // les écouteurs, sous des coques de cuir rondes sur les oreilles
    [[30, 51, -1], [66, 51, 1]].forEach(([cx, cy, s]) => {
      ell(cx, cy, 4.6, 6.6, (x, y, nx, ny) => {
        const r = nx * nx + ny * ny;
        if (r > 0.72) return C.D;
        if (r < 0.25 && ny < 0.1) return s < 0 ? C.M : C.R;
        return s < 0 ? C.S : (ny < -0.2 ? C.L : C.M);
      });
      set(cx + s, cy - 2, s < 0 ? C.L : '#c09060');
    });
    // la jugulaire défaite : la boucle de laiton au bout du rabat droit, la languette percée au bout du rabat gauche
    for (let y = 58; y <= 60; y++) { set(Math.floor(47.99 + hw(y)) - 1, y, '#a8883a'); set(Math.floor(47.99 + hw(y)) + 1, y, '#a8883a'); }
    set(Math.floor(47.99 + hw(58)), 58, '#c8a850'); set(Math.floor(47.99 + hw(60)), 60, '#7a6228');
    for (let y = 61; y <= 64; y++) { const x = Math.ceil(48 - hw(y)) - 1; set(x, y, C.M); set(x + 1, y, C.S); }
    set(Math.ceil(48 - hw(63)), 63, C.D);
    // le cordon de l'écouteur, qui descend derrière l'épaule et sur la poitrine, avec sa fiche
    for (let k = 0; k < 30; k++) { const x = 28 - Math.round(Math.sin(k / 9) * 3) + Math.round(k * 0.25), y = 57 + k; set(x, y, '#141210'); }
    for (let y = 87; y <= 90; y++) { set(35, y, '#2a2826'); set(36, y, '#4a4640'); } set(35, 91, '#8a8478'); set(36, 91, '#b0a898');
    // le laryngophone, desserré, qui pend sur le col
    for (let x = 42; x <= 54; x++) set(x, 74 + Math.round(Math.pow((x - 48) / 6, 2) * 1.2), '#2e2418');
    [[44, 75], [51, 75]].forEach(([x, y]) => { set(x, y, '#3a3630'); set(x + 1, y, '#3a3630'); set(x, y + 1, '#1e1c18'); set(x + 1, y + 1, '#1e1c18'); set(x, y - 1, '#6a6458'); });
    // les lunettes relevées sur le front : sangle élastique, deux verres ronds cerclés de métal, coussinets de caoutchouc
    for (let x = 28; x <= 68; x++) { const y = 30 + Math.round(Math.pow((x - 48) / 20, 2) * 4); if (Math.abs(x - 41) > 6 && Math.abs(x - 55) > 6) { set(x, y, '#5e5c4c'); set(x, y + 1, '#7a7862'); set(x, y + 2, '#4a4838'); } }
    [[41, 31], [55, 31]].forEach(([cx, cy]) => {
      ell(cx, cy, 6.2, 5.2, (x, y, nx, ny) => nx * nx + ny * ny > 0.62 ? '#1c1a18' : null);
      ell(cx, cy, 4.8, 3.9, (x, y, nx, ny) => {
        const r = nx * nx + ny * ny;
        if (r > 0.7) return ny < 0 ? '#c8ccd0' : '#7a7e84';                  // le cerclage
        if (nx - ny > 0.9) return '#cfe0ea';
        return ny < -0.1 ? '#6c8ca4' : '#4a6880';                             // le verre teinté, le ciel dedans
      });
      set(cx - 2, cy - 1, '#eef6fa');
    });
    for (let x = 46; x <= 50; x++) { set(x, 31, '#2a2826'); set(x, 32, '#5a5854'); }   // le pont
    if (ANIM.reflet != null) {                       // un reflet qui passe sur les verres
      const xr = Math.round(34 + ANIM.reflet * 28);
      for (let y = 28; y <= 34; y++) for (let x = xr; x <= xr + 1; x++) { const c = g.get(x, y); if (c === '#6c8ca4' || c === '#4a6880') set(x, y, x === xr ? '#e4f0f6' : '#a8c4d4'); }
    }
    finir(g, canvas);
  }

  /* ================= LE GOUVERNEUR DE LA COLONIE (chapitre IV) =================
     Grand, jeune, beau, svelte, sans cicatrice. Cheveux blond cendré coiffés en arrière, raie nette.
     Visage étroit et rasé de près, sourire facile. Tenue d'officier supérieur : col blanc, pattes argentées,
     aigle d'argent sur la poitrine, cordon tressé à l'épaule. */
  function gouverneur(canvas, lieu) {
    const g = preparer(canvas, lieu || 'colonie'), { set, ell } = g, p = PEAU.clair;
    const H = { D: '#7a6a4a', M: '#b59c6a', S: '#9a8458', L: '#d7c08c', R: '#ecdcae' };
    ell(48, 41, 17.5, 17, () => H.D);
    uniformeColonie(g, 30, true);
    // cordon tressé argenté sur l'épaule droite (côté gauche de l'image)
    for (let k = 0; k < 22; k++) { const x = 22 + k, y = 81 + Math.round(Math.sin(k / 3.5) * 2 + k * 0.45); set(x, y, k % 2 ? '#c8ccd6' : '#8d93a3'); set(x, y + 1, '#5d6272'); }
    // aigle d'argent sur la poitrine gauche (côté droit de l'image)
    [[60, 88], [61, 87], [62, 88], [63, 88], [64, 87], [65, 88], [59, 87], [66, 87], [62, 89], [63, 89], [62.5, 90]].forEach(([x, y]) => set(Math.round(x), y, '#dfe3ea'));
    set(62, 87, '#a3a9bc'); set(63, 87, '#a3a9bc');
    // rubans de décoration au-dessus
    for (let x = 58; x <= 67; x++) { set(x, 84, x % 3 === 0 ? '#1a1a1a' : (x % 3 === 1 ? '#e8e8e8' : '#8a2c3a')); set(x, 85, '#0b0a0f'); }
    cou(g, p, 43, 53, 67, 76);
    const hw = tete(g, { peau: p, top: 29, chin: 72, cheekY: 49, largeur: 15.5, forme: 'ovale', menton: 6 });
    // pommettes hautes, mâchoire fine, fossette de sourire
    for (let y = 52; y <= 59; y++) set(Math.ceil(48 - hw(y)) + 3, y, p.S);
    for (let y = 63; y <= 71; y++) set(Math.ceil(48 - hw(y)) + 1, y, p.S);
    yeux(g, { y: 47, ecart: 7.5, couleur: 'bleu', taille: 'normal', homme: true, reflets: 2, sourcils: { couleur: H.S, forme: 'arque' } }, p);
    nezDroit(g, 50, 57, p);
    bouche(g, { y: 63, l: 3, D: '#9a5e58', M: '#b87a72', levre: false, sourire: true }, p);
    if (!EX.bouche) { set(43, 62, p.S); set(53, 62, p.S); }        // le sourire ne le quitte pas
    set(48, 68, p.S);
    // cheveux coiffés en arrière, raie à gauche, ondulation brillante
    for (let x = 31; x <= 65; x++) for (let y = 20; y <= 34 + (Math.abs(x - 48) > 13 ? 7 : 0); y++) {
      if (Math.pow((x - 48) / 18, 2) + Math.pow((y - 38) / 18.5, 2) > 1) continue;
      if (y > 31 && Math.abs(x - 48) > 9 && Math.abs(x - 48) < 14) continue;
      let c = H.M;
      if (x === 41 && y < 31) c = H.D;                                 // la raie
      else if (x < 41) c = (x + y) % 4 === 0 ? H.S : H.M;
      else c = ((x - 41) + Math.round(Math.sin(y / 2.2) * 2)) % 6 === 0 ? H.R : ((x + y) % 5 === 0 ? H.L : H.M);
      set(x, y, c);
    }
    for (let x = 42; x <= 60; x++) set(x, 22 + Math.round(Math.pow((x - 51) / 9, 2) * 3), H.L);
    casquette(g, { ombre: false });
    for (let x = 25; x <= 71; x++) set(x, 30, (x % 4 === 0) ? '#8a2c3a' : g.get(x, 30));      // passepoil rouge des officiers supérieurs
    finir(g, canvas);
  }


  /* ================= EVA ACHENHAUS, DIRECTRICE GÉNÉRALE DE LA GESTAPO =================
     Pupille d'Io. Apparence de vingt ans (des cachets ont arrêté sa croissance et allongé sa vie).
     Extrêmement belle, impassible. Yeux blanc-gris totalement vides : ni pupille, ni reflet.
     Longs cheveux gris clair lâchés, une tresse qui tombe à sa gauche. Casquette du plus haut rang. */
  function eva(canvas, lieu) {
    const g = preparer(canvas, lieu || 'colonie'), { set, ell } = g, p = PEAU.pale;
    const H = { D: '#666a73', S: '#8f949d', M: '#b9bdc5', L: '#dadde2', R: '#f3f4f6' };
    const h = (x, y) => ((x * 73856093) ^ (y * 19349663)) >>> 0;
    // une mèche : une bande de 3 pixels qui ondule, bord sombre d'un côté, reflet au milieu
    const meche = (x0, y0, y1, amp, phase, cote) => {
      for (let y = y0; y <= y1; y++) {
        const x = Math.round(x0 + Math.sin(y / 6 + phase) * amp);
        const pointe = y1 - y;                                          // la pointe s'affine
        set(x + (cote < 0 ? 0 : 2), y, H.D);
        if (pointe > 0) set(x + 1, y, (y + Math.round(phase * 3)) % 5 === 0 ? H.R : H.L);
        if (pointe > 1) set(x + (cote < 0 ? 2 : 0), y, H.M);
      }
    };
    // la masse des cheveux, derrière : longue, jusque sous les épaules, faite de mèches sombres
    for (let y = 26; y < 96; y++) { const w = y < 50 ? 20 + (y - 26) * 0.15 : 23.5 - Math.max(0, y - 82) * 0.3; for (let x = Math.round(48 - w); x <= Math.round(48 + w); x++) set(x, y, (x + Math.round(Math.sin(y / 5) * 1.5)) % 4 === 0 ? H.D : H.S); }
    uniformeColonie(g, 29, true);
    // les longues mèches lâchées devant l'épaule droite (à gauche de l'image)
    [[25, 0, 1, -1], [28, 1.3, 1.2, -1], [31, 2.6, 0.9, 1], [34, 3.9, 0.7, 1]].forEach(([x, ph, amp, c], i) => meche(x, 50 + i * 2, 92 - i * 4, amp, ph, c));
    cou(g, p, 44, 52, 66, 77);
    // visage plus doux : ovale court, menton arrondi, pas de mâchoire marquée
    const hw = tete(g, { peau: p, top: 31, chin: 69, cheekY: 50, largeur: 15.5, forme: 'ovale', menton: 6.5 });
    for (let y = 53; y <= 55; y++) set(Math.ceil(48 - hw(y)) + 2, y, p.S);
    for (let x = 44; x <= 52; x++) { set(x, 70, p.D); set(x, 71, p.S); set(x, 72, p.S); }      // l'ombre sous le menton
    yeux(g, { y: 47, ecart: 7, couleur: 'vide', vide: true, taille: 'enfant', cils: '#3a3c46', cilsDoux: true, blanc: '#eef0f3', sourcils: { couleur: '#a2a6ae', forme: 'droit' } }, p);
    // le regard vide, redessiné bien centré : du blanc, un anneau à peine visible, aucune pupille
    const oeil = new Set(['#eef0f3', YEUX.vide.D, YEUX.vide.M, YEUX.vide.L, '#110b13', '#ffffff']);
    [41, 55].forEach((ex, i) => {
      const side = i ? 1 : -1;
      for (let y = 48; y <= 51; y++) for (let x = ex - 3; x <= ex + 3; x++) {
        if (!oeil.has(g.get(x, y))) continue;
        let c = '#eceef1';
        if (y === 48) c = '#e2e4e8';                                    // l'ombre de la paupière
        else if (Math.abs(x - ex) === 2) c = '#c9ccd3';                 // l'anneau de l'iris, à peine
        set(x, y, c);
      }
      // cils longs : trois fouets vers l'extérieur, et des cils du bas
      {
        set(ex + side * 5, 46, '#3a3c46'); set(ex + side * 6, 45, '#3a3c46'); set(ex + side * 4, 45, '#5a5c66');
        set(ex + side * 4, 51, '#6a6c76'); set(ex + side * 3, 52, '#9a9ca6'); set(ex - side * 1, 52, '#b0b2ba');
      }
    });
    // cernes permanentes, sous chaque œil : un croissant gris-mauve
    [41, 55].forEach(ex => {
      for (let x = ex - 3; x <= ex + 3; x++) set(x, 53, Math.abs(x - ex) === 3 ? '#bea8ae' : '#ad959d');
      for (let x = ex - 2; x <= ex + 2; x++) set(x, 54, '#c6b1b5');
    });
    rougeurs(g, [39, 57], 55, '#ecc8c8');
    nez(g, { y: 57, taille: 'petit' }, p);
    bouche(g, { y: 62, l: 2, D: '#a86a78', M: '#c98e9c' }, p);
    // l'ombre de la visière, comme pour Adelheid en uniforme : le haut du visage dans l'ombre, les yeux blancs restent clairs
    {
      const peauV = new Set([p.L, p.M, p.S, p.D]), cernesV = { '#bea8ae': '#8a777b', '#ad959d': '#7d6a70', '#c6b1b5': '#9a878a' };
      for (let y = 31; y <= 56; y++) for (let x = 28; x <= 68; x++) {
        const c = g.get(x, y);
        if (peauV.has(c)) set(x, y, y < 46 ? '#857470' : (y < 54 ? '#ab9890' : p.D));
        else if (cernesV[c]) set(x, y, cernesV[c]);
      }
    }
    // la frange : des mèches pointues de longueurs différentes, qui effleurent les sourcils
    for (let x = 32; x <= 64; x += 3) {
      const bas = 41 + (h(x, 3) % 3) + (Math.abs(x - 48) < 6 ? 1 : 0);
      for (let y = 22; y <= bas; y++) {
        const pointe = bas - y;
        set(x, y, H.D);
        if (pointe > 0) set(x + 1, y, (x + y) % 7 === 0 ? H.R : (y < 28 ? H.L : H.M));
        if (pointe > 1) set(x + 2, y, H.M);
      }
    }
    // les côtés qui encadrent le visage, en mèches
    [[29, 0.4, -1, 66], [32, 1.5, -1, 62], [62, 2.2, 1, 64], [65, 3.1, 1, 60]].forEach(([x, ph, c, fin]) => meche(x, 26, fin, 0.7, ph, c));
    for (let x = 33; x <= 63; x++) for (let y = 18; y <= 23; y++) if (Math.pow((x - 48) / 16, 2) + Math.pow((y - 26) / 8, 2) <= 1) set(x, y, (x + y) % 4 === 0 ? H.L : H.M);
    // la tresse, à sa gauche (à droite de l'image) ; son bout, noué d'un ruban noir, finit en pinceau
    for (let y = 46; y <= 79; y++) {
      const cx = 65 + Math.round(Math.sin(y / 7) * 1), seg = (y - 46) % 4, w = y > 74 ? 1 : 2;
      for (let x = cx - w; x <= cx + w; x++) {
        let c = H.M;
        if ((seg < 2 && x < cx) || (seg >= 2 && x > cx)) c = H.L;
        if (seg === 0 || x === cx - w) c = H.S;
        if (x === cx + w && seg === 3) c = H.R;
        set(x, y, c);
      }
    }
    const bx = 65 + Math.round(Math.sin(80 / 7));
    for (let x = bx - 2; x <= bx + 2; x++) { set(x, 80, '#1a1922'); set(x, 81, '#121117'); }
    set(bx - 3, 79, '#1a1922'); set(bx + 3, 79, '#1a1922'); set(bx - 3, 82, '#2a2834'); set(bx + 3, 83, '#2a2834');   // le nœud
    for (let k = -2; k <= 2; k++) for (let y = 82; y <= 85 + (k === 0 ? 1 : 0) - Math.abs(k) % 2; y++) set(bx + k + Math.round(k * (y - 82) * 0.3), y, k % 2 ? H.M : H.L);
    casquette(g, { ombre: false });
    for (let x = 25; x <= 71; x++) set(x, 30, (x % 4 === 0) ? '#8a2c3a' : g.get(x, 30));
    ell(48, 26, 2.6, 2.6, (x, y, nx, ny) => nx * nx + ny * ny > 0.45 ? '#e0e4ec' : '#121117'); set(48, 26, '#e0e4ec');
    for (let k = 1; k <= 7; k++) { set(44 - k, 26 + (k % 2), '#a3a9bc'); set(52 + k, 26 + (k % 2), '#a3a9bc'); if (k % 2) { set(44 - k, 25, '#e0e4ec'); set(52 + k, 25, '#e0e4ec'); } }
    finir(g, canvas);
  }

  /* ================= OBERST MATTHIAS VAHL, LE RÉFORMATEUR =================
     Chef de l'Administration civile de la Colonie à Trières. La quarantaine, mince, lunettes rondes à
     monture d'acier, cheveux bruns grisonnants aux tempes, rasé. Parle la langue d'Argoos sans accent.
     Pas gentil : plus doux. Il remplace le Gouverneur si les réformateurs gagnent. */
  function vahl(canvas, lieu) {
    const g = preparer(canvas, lieu || 'colonie'), { set, ell } = g, p = PEAU.clair;
    const H = { D: '#2e241c', M: '#4e3e30', S: '#3e3226', L: '#6e5a46', G: '#a8a4a0' };
    ell(48, 41, 17.5, 17, () => H.D);
    uniformeColonie(g, 31, true);
    for (let x = 58; x <= 64; x++) set(x, 84, x % 2 ? '#1a1a1a' : '#e8e8e8');
    cou(g, p, 43, 53, 67, 77);
    const hw = tete(g, { peau: p, top: 30, chin: 72, cheekY: 50, largeur: 16, forme: 'ovale', menton: 6 });
    for (let y = 63; y <= 71; y++) set(Math.ceil(48 - hw(y)) + 1, y, p.S);
    yeux(g, { y: 48, ecart: 7.5, couleur: 'noisette', taille: 'normal', homme: true, reflets: 1, rides: true, sourcils: { couleur: H.S, forme: 'arque' } }, p);
    // lunettes rondes, monture d'acier fine
    [[40.5, 50], [55.5, 50]].forEach(([cx, cy]) => {
      for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2; set(Math.round(cx + Math.cos(t) * 5.2), Math.round(cy + Math.sin(t) * 4.2), '#8a8e98'); }
      set(Math.round(cx) + 2, cy - 2, '#e8ecf2');
    });
    for (let x = 46; x <= 50; x++) set(x, 49, '#8a8e98');
    for (let x = 30; x <= 35; x++) { set(x, 49, '#8a8e98'); set(61 + x - 30, 49, '#8a8e98'); }
    nezDroit(g, 50, 57, p);
    bouche(g, { y: 64, l: 3, D: '#8a5c58', M: '#a87a74', levre: false, mince: true }, p);
    set(43, 63, p.S); set(53, 63, p.S); set(48, 69, p.S);                                      // plis d'un homme qui sourit en écoutant
    // cheveux courts, peignés sur le côté, gris aux tempes
    for (let x = 31; x <= 65; x++) for (let y = 21; y <= 34 + (Math.abs(x - 48) > 13 ? 8 : 0); y++) {
      if (Math.pow((x - 48) / 18, 2) + Math.pow((y - 38) / 18.5, 2) > 1) continue;
      if (y > 31 && Math.abs(x - 48) > 9 && Math.abs(x - 48) < 14) continue;
      let c = (x + y) % 5 === 0 ? H.L : H.M;
      if (x === 55 && y < 31) c = H.D;
      if (Math.abs(x - 48) > 13 && y > 30) c = (x + y) % 2 ? H.G : '#8a8680';
      set(x, y, c);
    }
    casquette(g, { ombre: false });
    finir(g, canvas);
  }


  /* ================= FERRAND II, ROI DE GERMIE =================
     La cinquantaine solide, large d'épaules, barbe auburn taillée court, cheveux mi-longs ondulés.
     Couronne d'or à fleurons et pierres vertes, velours vert sombre, col et cape d'hermine, chaîne d'or.
     Un conquérant qui flatte : le sourire est sincère, et c'est ce qui le rend dangereux. */
  function roiGermie(canvas, lieu) {
    const g = preparer(canvas, lieu || 'grande-salle'), { set, ell } = g, p = PEAU.mat;
    const C = { D: '#4e2412', M: '#84401e', L: '#b4662e' };
    const V = { M: '#1f5a3a', S: '#143e28', L: '#2e7a50' };
    // cheveux, derrière : ondulés jusqu'aux épaules
    for (let y = 30; y <= 76; y++) { const w = 19 + Math.min(4, (y - 30) * 0.15); for (let x = Math.round(48 - w); x <= Math.round(48 + w); x++) set(x, y, (x + Math.round(Math.sin(y / 3) * 2)) % 4 === 0 ? C.D : C.M); }
    const hwB = buste(g, { cou: 15, epaules: 38, M: V.M, S: V.S, L: V.L, y0: 78 });
    motif(g, 'brocart', '#c9a860', '#e8d088', 86, hwB);
    // la cape d'hermine sur les épaules : blanc, queues noires
    for (let y = 74; y <= 88; y++) for (let x = 8; x <= 88; x++) {
      const dCol = Math.hypot((x - 48) / 40, (y - 74) / 13), dCou = Math.hypot((x - 48) / 11, (y - 72) / 8);
      if (dCol > 1 || dCou < 1 || y < 76 && Math.abs(x - 48) < 14) continue;
      let c = (x + y) % 5 === 0 ? '#e8e4dc' : '#f6f3ee';
      if ((x * 7 + y * 3) % 23 === 0) { c = '#14120f'; set(x, y + 1, '#14120f'); }
      if (dCol > 0.93) c = '#cfc8bc';
      set(x, y, c);
    }
    // la chaîne d'or et son médaillon : un cerf
    for (let x = 34; x <= 62; x++) { const y = 82 + Math.round(Math.pow((x - 48) / 14, 2) * -5) + 5; set(x, y, x % 2 ? '#e8c860' : '#a5843f'); }
    ell(48, 89, 3, 3, (x, y, nx, ny) => nx * nx + ny * ny > 0.5 ? '#d4af5a' : '#1f5a3a'); set(47, 88, '#f0d88a'); set(49, 88, '#f0d88a');
    cou(g, p, 41, 55, 68, 79);
    const hw = tete(g, { peau: p, top: 31, chin: 72, cheekY: 51, largeur: 17.5, forme: 'carre', menton: 8, oreilles: false });
    for (let y = 54; y <= 60; y++) set(Math.ceil(48 - hw(y)) + 3, y, p.S);
    yeux(g, { y: 49, ecart: 8, couleur: 'vert', taille: 'normal', homme: true, reflets: 1, rides: true, sourcils: { couleur: C.D, forme: 'arque' } }, p);
    set(37, 51, p.S); set(36, 52, p.S); set(59, 51, p.S); set(60, 52, p.S);                  // pattes d'oie : il sourit souvent
    nezDroit(g, 51, 58, p);
    bouche(g, { y: 65, l: 3, D: '#7a4a40', M: '#a06a5c', levre: false }, p);
    barbe(g, { mouthY: 65, chin: 72, type: 'courte', couleur: C }, hw);
    bouche(g, { y: 65, l: 3, D: '#5e3a32', levre: false }, p);
    for (let y = 38; y <= 62; y++) { const w = hw(y); for (let k = 0; k < 2; k++) { set(Math.ceil(48 - w) + k, y, C.D); set(Math.floor(47.99 + w) - k, y, C.M); } }
    // mèches sur le front, rejetées en arrière
    for (let x = 32; x <= 64; x++) for (let y = 27; y <= 36 - Math.round(Math.abs(x - 48) / 6); y++) if (Math.pow((x - 48) / 17, 2) + Math.pow((y - 37) / 11, 2) <= 1) set(x, y, (x + y * 2) % 5 === 0 ? C.L : (x % 4 === 0 ? C.D : C.M));
    // la couronne : bandeau d'or, fleurons, pierres vertes, velours vert au-dessus
    ell(48, 22, 14, 7, (x, y, nx, ny) => ny < -0.3 ? V.L : V.M);
    for (let x = 31; x <= 65; x++) for (let y = 25; y <= 29; y++) {
      let c = y === 25 ? '#f0d88a' : (y === 29 ? '#8a6a2c' : ((x + y) % 3 === 0 ? '#e8c860' : '#c9a040'));
      set(x, y, c);
    }
    [34, 41, 48, 55, 62].forEach((x, i) => {
      for (let k = 0; k < 6; k++) { const w = k < 2 ? 2 : (k < 4 ? 1 : 0); for (let dx = -w; dx <= w; dx++) set(x + dx, 24 - k, k === 5 ? '#fff4c8' : '#d4af5a'); }
      set(x, 27, i % 2 ? '#c8202a' : '#2ea860'); set(x, 26, i % 2 ? '#ff6a70' : '#8ef0b0');
    });
    finir(g, canvas);
  }

  /* ================= CHEVALIERS DE ROMEN =================
     L'armure de l'empire de Romen : un médiéval presque futuriste. Plaques lisses, sculptées comme des
     carrosseries, laquées rouge sombre, filets d'or et de noir, sous-couche noire articulée. Heaume fermé
     à visière en T, crête de métal, gorgerin haut. Les épaulières se superposent comme des écailles.
     Variantes : chevalier au heaume, chevalier tête nue, le Légat (cape blanche, couronne de laurier). */
  const VAR_ROMEN = [
    { nom: 'Chevalier (heaume)', heaume: true },
    { nom: 'Chevalier (tête nue)', heaume: false, peau: 'mat', cheveux: '#1e1a1c', yeux: 'brun', age: 'jeune' },
    { nom: 'Le Légat', heaume: false, peau: 'age', cheveux: '#9a9690', yeux: 'gris', age: 'vieux', cape: true }
  ];
  function romen(canvas, lieu, v) {
    const V = VAR_ROMEN[(v || 0) % VAR_ROMEN.length];
    const g = preparer(canvas, lieu || 'exterieur'), { set, ell } = g;
    const R = { D: '#3a0a10', S: '#6a1420', M: '#9a1e2c', L: '#c8343e', R: '#f07a78' };   // la laque
    const N = { D: '#0a0a0e', M: '#17171d', L: '#2a2a33' };                                  // la sous-couche
    const O = { D: '#8a6a2c', M: '#d4af5a', L: '#fff0b0' };                                  // les filets d'or
    if (V.cape) for (let y = 70; y < 96; y++) { const w = 40 - (95 - y) * 0.2; for (let x = Math.round(48 - w); x <= Math.round(48 + w); x++) set(x, y, (x + Math.floor(y / 3)) % 7 === 0 ? '#c8c4bc' : '#ece8e0'); }
    // le buste : cuirasse sculptée, arête centrale, deux lignes d'or qui descendent en chevron
    const hwB = y => 15 + Math.min(1, (y - 78) / 8) * 19;
    for (let y = 78; y < 96; y++) { const w = hwB(y); for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
      const e = (x - 48) / w;
      let c = e < -0.55 ? R.S : (e < -0.05 ? R.M : (e < 0.35 ? R.L : (e < 0.7 ? R.M : R.S)));
      if (Math.abs(x - 48) <= 0) c = R.R;
      if (Math.abs(Math.abs(x - 48) - (y - 80) * 0.9) < 0.6 && y > 82) c = O.M;
      if (Math.abs(Math.abs(x - 48) - (y - 80) * 0.9 - 2) < 0.5 && y > 84) c = N.D;
      set(x, y, c);
    } }
    // l'emblème : un soleil à huit branches gravé sur la poitrine
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; for (let r = 2; r <= 4; r++) set(Math.round(48 + Math.cos(a) * r), Math.round(90 + Math.sin(a) * r), O.M); }
    ell(48, 90, 1.5, 1.5, () => O.L);
    // les épaulières en écailles superposées : trois lames, chacune ourlée d'or, bord noir
    [-1, 1].forEach(sd => {
      for (let k = 2; k >= 0; k--) ell(48 + sd * (25 + k * 2), 78 + k * 5, 12 - k, 5, (x, y, nx, ny) => {
        if (ny < -0.7) return O.M;
        if (ny > 0.75) return N.D;
        if (ny < -0.35) return sd * nx > 0 ? R.R : R.L;
        return sd * nx > 0.4 ? R.L : (sd * nx < -0.5 ? R.S : R.M);
      });
      // l'arête qui court sur l'épaulière du haut
      for (let k = 0; k < 10; k++) set(48 + sd * (17 + k), 76 + Math.round(k * 0.2), O.L);
    });
    // le gorgerin haut : bandes horizontales articulées, noir et rouge
    for (let y = 64; y <= 79; y++) { const w = 11 + (y - 64) * 0.3; for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
      let c = (y % 3 === 0) ? N.D : ((x - 48) / w < -0.3 ? R.S : R.M);
      if (y % 3 === 1 && (x - 48) / w > 0.2 && (x - 48) / w < 0.5) c = R.L;
      if (y === 64 || y === 79) c = O.M;
      set(x, y, c);
    } }
    if (V.heaume) {
      // heaume fermé, lisse, en goutte : le timbre, la crête, la visière en T
      const hwH = y => y < 40 ? 17.5 * Math.sqrt(Math.max(0, (y - 17) / 23)) : 17.5 - Math.max(0, y - 56) * 0.55;
      for (let y = 17; y <= 66; y++) { const w = hwH(y); for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
        const e = (x - (48 - w)) / (2 * w);
        let c = e < 0.12 ? R.D : (e < 0.32 ? R.S : (e < 0.58 ? R.M : (e < 0.7 ? R.L : (e < 0.76 ? R.R : R.M))));
        set(x, y, c);
      } }
      // la crête : une lame de métal noir et or, du front à la nuque
      for (let y = 10; y <= 40; y++) { const w = y < 17 ? 1 : 2; for (let x = 48 - w; x <= 48 + w; x++) set(x, y, x === 48 ? O.M : (x < 48 ? N.M : N.L)); if (y % 4 === 0) set(48, y, O.L); }
      // les filets d'or qui dessinent le front et les joues
      for (let x = 33; x <= 63; x++) set(x, 36 + Math.round(Math.pow((x - 48) / 15, 2) * 3), O.M);
      for (let y = 48; y <= 64; y++) { const w = hwH(y); set(Math.ceil(48 - w) + 2, y, O.D); set(Math.floor(47.99 + w) - 2, y, O.M); }
      // la visière en T : fente horizontale, fente verticale, une lueur ambrée au fond
      for (let x = 35; x <= 61; x++) { set(x, 42, N.D); set(x, 43, (x + (ANIM.reflet != null ? Math.round(ANIM.reflet * 20) : 0)) % 9 === 0 ? '#ffb040' : '#2a1208'); set(x, 44, N.D); set(x, 41, R.R); }
      for (let y = 44; y <= 60; y++) { set(47, y, N.D); set(48, y, y % 5 === 0 ? '#ffb040' : '#2a1208'); set(49, y, N.D); set(50, y, R.L); }
      // les cannelures du timbre : des rayons fins qui descendent de la crête
      [-1, 1].forEach(sd => { for (let k = 1; k <= 3; k++) for (let y = 21; y <= 35; y++) { const x = Math.round(48 + sd * (k * 4) * Math.sqrt((y - 17) / 18)); if (Math.abs(x - 48) < hwH(y) - 1) set(x, y, sd > 0 ? R.L : R.D); } });
      // le cadre d'or de la visière
      for (let x = 34; x <= 62; x++) { set(x, 40, O.M); set(x, 45, x < 46 || x > 50 ? O.D : N.D); }
      for (let y = 45; y <= 61; y++) { set(46, y, O.D); set(51, y, O.M); }
      // les rondelles d'oreille : disques d'or ciselés, avec une pierre noire
      [[31, 48], [65, 48]].forEach(([x, y]) => { ell(x, y, 3.2, 3.2, (xx, yy, nx, ny) => nx * nx + ny * ny > 0.55 ? O.M : (nx + ny < 0 ? O.L : O.D)); set(x, y, N.D); });
      // les plaques de joue, à arêtes
      [-1, 1].forEach(sd => { for (let k = 0; k < 9; k++) set(48 + sd * (7 + k), 50 + Math.round(k * 0.6), sd > 0 ? R.R : R.D); });
      // les ventailles : petites fentes de respiration en éventail
      for (let k = 0; k < 4; k++) { set(41 - k, 54 + k, N.D); set(55 + k, 54 + k, N.D); set(40 - k, 56 + k, N.D); set(56 + k, 56 + k, N.D); }
      if (ANIM.reflet != null) {
        const xr = Math.round(32 + ANIM.reflet * 32), laque = new Set([R.D, R.S, R.M, R.L]);
        for (let y = 15; y <= 66; y++) for (let x = xr; x <= xr + 1; x++) if (laque.has(g.get(x, y)) && Math.abs(x - 48) < hwH(y) - 1) set(x, y, x === xr ? R.R : R.L);
      }
      finir(g, canvas, '#050506');
      return;
    }
    // tête nue : le chevalier ou le Légat, au-dessus du gorgerin
    const p = PEAU[V.peau], C = { D: nuance(V.cheveux, 0.6), M: V.cheveux, L: nuance(V.cheveux, 1.35) };
    if (V.age === 'jeune') ell(48, 40, 18, 14, () => C.D);
    cou(g, p, 42, 54, 64, 66);
    const hw = tete(g, { peau: p, top: 30, chin: 70, cheekY: 50, largeur: 16, forme: V.age === 'vieux' ? 'carre' : 'ovale', menton: 6, oreilles: false });
    yeux(g, { y: 48, ecart: 7.5, couleur: V.yeux, taille: 'normal', homme: true, reflets: 1, rides: V.age === 'vieux', sourcils: { couleur: C.D, forme: 'droit' } }, p);
    nezDroit(g, 50, 57, p);
    bouche(g, { y: 63, l: 3, D: '#7a4a40', M: '#9a6a5c', levre: false, mince: true }, p);
    if (V.age === 'vieux') {
      barbe(g, { mouthY: 63, chin: 70, type: 'carree', couleur: C }, hw);
      bouche(g, { y: 63, l: 3, D: '#5e3a32', levre: false }, p);
      for (let x = 34; x <= 62; x++) for (let y = 29; y <= 35; y++) if (Math.pow((x - 48) / 15, 2) + Math.pow((y - 36) / 7, 2) <= 1) set(x, y, (x + y) % 3 ? C.M : C.L);
      // la couronne de laurier d'or
      for (let x = 31; x <= 65; x++) { const y = 32 + Math.round(Math.pow((x - 48) / 17, 2) * 3); set(x, y, O.D); if (x % 3 === 0) { set(x, y - 1, O.M); set(x + 1, y - 2, O.L); } }
      // la fibule de la cape, sur l'épaule gauche
      ell(66, 76, 2.5, 2.5, () => O.M); set(66, 76, O.L);
    } else {
      // cheveux noirs très courts, coupés au rasoir sur les tempes ; une cicatrice fine à la pommette
      for (let x = 33; x <= 63; x++) for (let y = 27; y <= 37; y++) if (Math.pow((x - 48) / 16, 2) + Math.pow((y - 37) / 10, 2) <= 1) set(x, y, (x * 3 + y) % 5 === 0 ? C.L : C.M);
      for (let y = 38; y <= 46; y++) { const w = hw(y); set(Math.ceil(48 - w), y, C.D); set(Math.floor(47.99 + w), y, C.D); }
      for (let k = 0; k < 4; k++) set(57 + k, 54 + k, p.D);
    }
    finir(g, canvas);
  }

  /* ================= L'EMPEREUR DES TARGAIENS (chapitre XV) =================
     Quarante ans, une barbe teinte au henné, un manteau de feutre rouge brodé, un bras en écharpe.
     Les cheveux noirs tirés en arrière, deux tresses aux tempes avec des anneaux d'argent, une peau de loup
     sur les épaules. Le nez cassé autrefois. Sous le henné, la racine grise de la barbe. */
  function empereurTarg(canvas, lieu) {
    const g = preparer(canvas, lieu || 'exterieur'), { set, ell } = g, p = PEAU.burine;
    const F = { D: '#3a0c0e', S: '#5e1418', M: '#86201e', L: '#a4342a', R: '#c4523a' };      // le feutre rouge
    const B = { D: '#5a3e14', M: '#b8902e', L: '#e8c868', N: '#1a1410' };                  // la broderie
    const P = { D: '#2a241e', S: '#4a4036', M: '#6e6252', L: '#948876', R: '#bcb2a0' };      // la peau de loup
    const H = { D: '#4a1a0a', M: '#9a3c14', L: '#c45a1e', R: '#e07a30' };                  // le henné
    const C = { D: '#100c0a', M: '#221a16', L: '#3c302a' };                                  // les cheveux noirs
    const A = { D: '#6a6e74', M: '#b4b8be', L: '#eef0f2' };                                  // l'argent
    const T = { D: '#8a8070', S: '#b0a690', M: '#d2c8b2', L: '#e8e0cc' };                    // le lin de l'écharpe
    // les cheveux, longs, tirés en arrière, qui tombent derrière les épaules
    ell(48, 46, 20, 24, (x, y) => (x * 3 + y) % 7 === 0 ? C.L : C.M);
    // le manteau de feutre, croisé de droite à gauche, épais
    const hwB = buste(g, { cou: 14, epaules: 35, M: F.M, S: F.S, L: F.L, y0: 77 });
    for (let y = 80; y < 96; y++) { const hw = hwB(y); for (let x = Math.ceil(48 - hw) + 3; x <= Math.floor(47.99 + hw) - 3; x++) if ((x * 7 + y * 5) % 19 === 0) set(x, y, F.S); }   // le grain du feutre
    const bord = y => 36 + (y - 78) * 1.15;                                                 // le bord du pan croisé
    for (let y = 80; y < 96; y++) {
      const xb = Math.round(bord(y));
      for (let k = -1; k <= 4; k++) {
        const x = xb + k;
        let c = k === -1 ? F.D : (k === 0 || k === 4 ? B.D : B.M);
        if (k >= 1 && k <= 3) {                                                             // les cornes de bélier brodées, en volutes
          const u = (y + k * 2) % 6;
          c = u === 0 || (u === 3 && k === 2) ? B.N : (u === 1 && k !== 2 ? B.L : B.M);
        }
        set(x, y, c);
      }
      if (y > 84) set(xb + 6, y, F.L);                                                       // le pli du pan
    }
    // la peau de loup sur les épaules : poils en mèches, plus clairs au bout, la tête vide sur l'épaule droite
    for (let y = 72; y <= 86; y++) for (let x = 12; x <= 84; x++) {
      const dx = (x - 48) / 34, dy = (y - 79) / 7.5;
      if (dx * dx + dy * dy > 1) continue;
      if (Math.hypot((x - 48) / 13, (y - 74) / 7) < 1) continue;
      const brin = (x * 37) % 5, m = (brin + Math.floor((y + (x % 3)) / 3)) % 6;
      let c = m < 2 ? P.M : (m < 4 ? P.L : (m < 5 ? P.S : P.R));
      if ((x * 11 + y) % 13 === 0) c = P.D;
      if (y > 83 && (x % 3) === 0) c = P.D;
      if (Math.abs(dx) > 0.86) c = (x + y) % 2 ? P.D : P.S;
      set(x, y, c);
    }
    for (let x = 14; x <= 82; x += 2) { const y = 79 + Math.round(Math.sqrt(Math.max(0, 1 - Math.pow((x - 48) / 34, 2))) * 7.5); set(x, y, P.L); set(x, y + 1, (x % 4) ? P.S : null); }   // les mèches qui pendent
    // le museau du loup sur l'épaule droite (à gauche de l'image) : l'oreille, l'œil vide cousu, la truffe
    ell(22, 77, 6, 4, (x, y, nx, ny) => ny < -0.3 ? P.L : (nx < -0.5 ? P.D : P.M));
    set(17, 73, P.D); set(18, 72, P.M); set(19, 73, P.D); set(16, 78, '#0e0c0a'); set(17, 78, '#0e0c0a'); set(23, 76, '#0e0c0a'); set(24, 76, P.D);
    for (let x = 19; x <= 26; x++) if (x % 2) set(x, 80, P.R);                              // les crocs, usés
    // le bras gauche en écharpe : l'avant-bras plié en travers de la poitrine, dans un lin sale noué derrière le cou
    for (let y = 84; y < 96; y++) for (let x = 46; x <= 78; x++) {
      const haut = 84 + Math.max(0, (x - 66) * 0.25);
      if (y < haut || x > 78 - (y - 84) * 0.2) continue;
      let c = T.M;
      if (y === Math.ceil(haut)) c = T.L;
      if ((x + y * 2) % 9 === 0 || (x - y + 99) % 11 === 0) c = T.S;                          // les plis
      if (y > 93) c = T.S;
      if (x > 74) c = T.D;
      set(x, y, c);
    }
    for (let x = 50; x <= 70; x += 6) for (let y = 86; y < 93; y++) if ((y + x) % 3 === 0) set(x, y, '#7a3a2a');   // le sang sec qui a traversé
    // la main qui sort de l'écharpe : de gros doigts, les jointures, deux bagues d'argent
    for (let y = 83; y <= 90; y++) for (let x = 38; x <= 46; x++) {
      if (Math.hypot((x - 43) / 5, (y - 86.5) / 4) > 1) continue;
      set(x, y, x < 40 ? p.D : (y < 85 ? p.L : p.M));
    }
    for (let y = 84; y <= 89; y += 2) set(38, y, p.D);
    set(40, 85, A.M); set(40, 86, A.D); set(40, 87, A.L); set(41, 88, A.M);
    // la sangle de l'écharpe, qui monte vers le cou des deux côtés
    for (let k = 0; k <= 10; k++) { const x = 44 - Math.round(k * 0.3), y = 83 - k; set(x, y, T.S); set(x + 1, y, T.M); set(x + 2, y, T.D); }
    for (let k = 0; k <= 14; k++) { const x = 74 - Math.round(k * 1.2), y = 84 - Math.round(k * 0.8); set(x, y, T.M); set(x, y + 1, T.S); }
    // le cou, épais, puis le visage large et tanné
    cou(g, p, 41, 55, 66, 76);
    const hw = tete(g, { peau: p, top: 30, chin: 69, cheekY: 50, largeur: 16.5, forme: 'carre', menton: 9, oreilles: false });
    for (let y = 40; y <= 45; y++) set(Math.floor(47.99 + hw(y)) - 1, y, p.S);
    yeux(g, { y: 46, ecart: 7.5, couleur: 'brun', taille: 'normal', homme: true, reflets: 1, rides: true, sourcils: { couleur: C.D, forme: 'bas', epais: true } }, p);
    for (let x = 42; x <= 54; x++) if (x < 46 || x > 50) set(x, 42, p.S);                    // le pli du front, au-dessus des sourcils
    // le nez cassé : l'arête qui dévie, la bosse
    nezDroit(g, 50, 57, p); set(49, 52, p.L); set(50, 52, p.S); set(50, 53, p.S); set(48, 53, p.M); set(47, 54, p.S);
    // la barbe teinte, longue, carrée, et la moustache tombante
    const barbeH = { D: H.D, M: H.M, L: H.L };
    barbe(g, { mouthY: 62, chin: 69, type: 'carree', couleur: barbeH }, hw);
    for (let y = 70; y <= 81; y++) {
      const w = 10 - Math.max(0, y - 74) * 0.8;
      for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
        let c = (x * 3 + y) % 5 === 0 ? H.L : H.M;
        if ((x + y * 2) % 7 === 0) c = H.R;
        if (x < 48 - w + 2) c = H.D;
        if (y > 79 && (x + y) % 2) c = H.D;
        set(x, y, c);
      }
    }
    for (let y = 70; y <= 79; y += 3) set(48, y, H.D);                                       // la raie qui partage la barbe
    // la racine grise, sous le henné, le long des joues
    [[35, 57], [36, 59], [60, 57], [61, 59], [37, 61], [59, 61], [34, 55], [62, 55]].forEach(([x, y]) => set(x, y, (x + y) % 2 ? '#8a847a' : '#a8a296'));
    // les anneaux d'argent tressés dans la barbe
    for (let x = 45; x <= 51; x++) { set(x, 76, A.M); set(x, 77, A.D); } set(46, 76, A.L);
    for (let x = 43; x <= 53; x++) { set(x, 61, x % 2 ? H.D : H.M); set(x, 62, (x > 44 && x < 52) ? H.M : H.D); }
    set(42, 63, H.D); set(42, 64, H.D); set(54, 63, H.D); set(54, 64, H.D); set(41, 65, H.M); set(55, 65, H.M);
    bouche(g, { y: 63, l: 3, D: '#5e2a20', M: '#8a4a3a', levre: false, mince: true }, p);
    // les cheveux : front dégagé, tirés en arrière, une ligne nette
    for (let x = 30; x <= 66; x++) for (let y = 22; y <= 38; y++) {
      if (Math.pow((x - 48) / 18, 2) + Math.pow((y - 38) / 16, 2) > 1) continue;
      if (y > 33 && Math.abs(x - 48) < 13 - (y - 33) * 0.4) continue;
      set(x, y, (x * 2 + y * 3) % 7 === 0 ? C.L : ((x + y) % 5 === 0 ? C.D : C.M));
    }
    for (let x = 36; x <= 60; x += 3) for (let y = 24; y <= 32; y++) if ((y + x) % 4 === 0) set(x + Math.round((y - 24) * (x < 48 ? -0.2 : 0.2)), y, C.L);   // le peigne
    // les deux tresses aux tempes, avec des anneaux d'argent
    [[31, -1], [65, 1]].forEach(([x0, s]) => {
      for (let y = 38; y <= 80; y++) {
        const x = x0 + s * Math.round(Math.max(0, y - 66) * 0.25);
        const alt = Math.floor(y / 2) % 2;
        set(x - 1, y, alt ? C.L : C.M); set(x, y, alt ? C.M : C.L); set(x + 1, y, C.D);
        if (y === 52 || y === 60 || y === 68) { set(x - 1, y, A.M); set(x, y, A.L); set(x + 1, y, A.D); set(x - 1, y + 1, A.D); set(x, y + 1, A.M); set(x + 1, y + 1, A.D); }
      }
      set(x0 + s * 4, 81, '#7a1f24'); set(x0 + s * 4 - 1, 81, '#7a1f24'); set(x0 + s * 4, 82, '#4a1216');   // le fil rouge au bout
    });
    finir(g, canvas);
  }

  /* ================= L'EMPEREUR AURÈLE (chapitre XV) =================
     Le grand-père de Marcian : soixante-dix ans passés. Maigre, rasé, le nez busqué, les yeux pâles sous des
     paupières lourdes. Cheveux blancs coupés court, peignés en frange sur le front, la couronne de laurier d'or.
     Toge blanche à large bande pourpre, agrafée sur l'épaule par le soleil de Romen ; tunique rouge laque dessous. */
  function aurele(canvas, lieu) {
    const g = preparer(canvas, lieu || 'grande-salle'), { set, ell } = g;
    const p = { L: '#f2e4da', M: '#e0cabd', S: '#c2a89a', D: '#94786c' };                   // une peau qui ne sort pas
    const W = { D: '#9a9284', S: '#bcb4a4', M: '#dcd6c8', L: '#f0ece2' };                    // la laine de la toge
    const PO = { D: '#2e0814', M: '#5a1028', L: '#7a1e3a' };                                  // la bande pourpre
    const R = { D: '#3a0a10', S: '#5a1018', M: '#7e1a24', L: '#a02a32' };                     // la tunique
    const O = { D: '#7a5a20', M: '#c8a048', L: '#f4dc8a', N: '#3a2a0c' };                    // l'or
    const C = { D: '#a8a49e', M: '#d6d4d0', L: '#f4f4f2' };                                  // les cheveux blancs
    // la tunique : épaules étroites et tombantes
    const hwB = y => 13 + Math.min(1, (y - 75) / 11) * 20;
    for (let y = 75; y < 96; y++) { const w = hwB(y); for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) set(x, y, x < 48 - w + 4 ? R.S : (x > 47 + w - 4 ? R.L : R.M)); }
    // la toge : jetée sur l'épaule gauche, elle descend en travers de la poitrine ; plis en diagonale
    const bordT = y => 64 - (y - 75) * 2.1;
    for (let y = 73; y < 96; y++) { const w = hwB(Math.max(75, y)) + 1; for (let x = Math.ceil(bordT(y)); x <= Math.floor(47.99 + w); x++) {
      if (y < 75 && x < 58) continue;
      const d = x - bordT(y);
      let c = W.M;
      const pli = (x + y * 2.1) % 7;
      if (pli < 1.2) c = W.S; else if (pli < 2) c = W.D; else if (pli > 5.2) c = W.L;
      if (d < 4) c = d < 1 ? PO.D : (d < 3 ? PO.M : PO.L);                                     // la bande pourpre
      if (d >= 1.4 && d < 1.9 + 0) c = O.M;                                                    // le filet d'or tissé dedans
      if (x > 47 + w - 2) c = W.S;
      set(x, y, c);
    } }
    // l'encolure ronde de la tunique, avec son galon d'or
    for (let x = 38; x <= 58; x++) { const y = 75 + Math.round(Math.pow((x - 48) / 10, 2) * -2 + 2); if (x < bordT(y)) { set(x, y, O.D); set(x, y + 1, (x % 2) ? O.M : O.D); } }
    // le soleil de Romen qui agrafe la toge sur l'épaule
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.39; for (let r = 3; r <= 5; r++) set(Math.round(65 + Math.cos(a) * r), Math.round(78 + Math.sin(a) * r), r === 5 ? O.D : O.M); }
    ell(65, 78, 2.4, 2.4, (x, y, nx, ny) => nx + ny < -0.4 ? O.L : O.M); set(65, 78, O.N);
    // le cou maigre, les tendons, la pomme d'Adam
    cou(g, p, 43, 53, 66, 76);
    for (let y = 68; y <= 75; y++) { set(45, y, p.S); set(51, y, p.S); }
    set(48, 72, p.L); set(48, 73, p.S); set(49, 73, p.L);
    for (let x = 44; x <= 52; x++) if (x % 3 === 0) set(x, 75, p.S);
    // le visage : long, creusé, la mâchoire qui s'affaisse
    const hw = tete(g, { peau: p, top: 30, chin: 70, cheekY: 49, largeur: 15, forme: 'ovale', menton: 6, oreilles: true });
    for (let y = 52; y <= 61; y++) { set(Math.ceil(48 - hw(y)) + 3, y, p.S); set(Math.floor(47.99 + hw(y)) - 3, y, p.S); }   // les joues creuses
    for (let y = 62; y <= 69; y++) { set(Math.ceil(48 - hw(y)) + 1, y, p.D); set(Math.floor(47.99 + hw(y)) - 1, y, p.S); }  // les bajoues
    yeux(g, { y: 47, ecart: 7, couleur: 'glace', taille: 'normal', homme: true, reflets: 1, rides: true, cerne: true, sourcils: { couleur: '#a8a29a', forme: 'droit', epais: true, couleur2: '#d4d0ca' } }, p);
    for (let x = 38; x <= 58; x++) { if (x % 3 !== 1) set(x, 37, p.S); if (x % 4 === 2 && Math.abs(x - 48) < 7) set(x, 39, p.S); }   // les rides du front
    // le nez busqué, long
    for (let y = 49; y <= 58; y++) { set(48, y, p.L); set(49, y, p.S); }
    set(50, 52, p.S); set(50, 53, p.S); set(49, 52, p.M); set(50, 54, p.S);                    // la bosse
    set(48, 59, p.S); set(49, 59, p.D); set(47, 59, p.D); set(50, 59, p.D); set(47, 58, p.S); set(50, 58, p.S);
    // les plis amers de la bouche, la bouche fine qui tombe aux coins
    for (let k = 0; k <= 5; k++) { set(42 - Math.round(k * 0.3), 57 + k, p.S); set(54 + Math.round(k * 0.3), 57 + k, p.S); }
    bouche(g, { y: 63, l: 3, D: '#8a5a56', M: '#a87872', levre: false, mince: true }, p);
    set(44, 64, p.D); set(52, 64, p.D);
    // les taches de vieillesse sur la tempe et la joue
    [[38, 41], [39, 42], [57, 54], [60, 42]].forEach(([x, y]) => set(x, y, '#b89884'));
    // les cheveux blancs, rares, peignés en avant en frange courte
    for (let x = 31; x <= 65; x++) for (let y = 26; y <= 38; y++) {
      if (Math.pow((x - 48) / 17, 2) + Math.pow((y - 38) / 12, 2) > 1) continue;
      if (y > 34 && Math.abs(x - 48) < 14) continue;
      const peigne = (x + Math.floor(y * 0.6)) % 3;
      set(x, y, peigne === 0 ? C.D : (peigne === 1 ? C.M : (y < 30 ? C.L : C.M)));
    }
    for (let x = 36; x <= 60; x++) if ((x * 7) % 5 < 3) set(x, 35, (x % 2) ? C.M : C.D);        // la frange, en mèches
    for (let y = 38; y <= 46; y++) { set(Math.ceil(48 - hw(y)), y, C.D); set(Math.floor(47.99 + hw(y)), y, C.M); }
    // la couronne de laurier d'or : deux branches qui se rejoignent sur le front, feuilles par paires
    const yc = x => 33 + Math.round(Math.pow((x - 48) / 17, 2) * 4);
    for (let x = 30; x <= 66; x++) set(x, yc(x), O.D);
    for (let x = 31; x <= 65; x += 3) {
      if (Math.abs(x - 48) < 2) continue;
      const s = x < 48 ? 1 : -1, y = yc(x);                                                  // les feuilles pointent vers le front
      set(x, y - 1, O.M); set(x + s, y - 2, O.L); set(x + 2 * s, y - 2, O.M);
      set(x, y + 1, O.D); set(x + s, y + 1, O.M); set(x + 2 * s, y + 2, O.D);
    }
    set(47, 31, O.L); set(48, 31, O.M); set(49, 31, O.L); set(48, 30, O.L);                   // le nœud de devant
    finir(g, canvas);
  }

  /* ================= LE GÉNÉRAL MARCIAN (chapitres XV) =================
     Trente-deux ans, le petit-fils d'Aurèle. Six mois de campagne : la cuirasse de travail cabossée,
     râpée aux arêtes, sans or ni plumet, le soleil de Romen à peine lisible dessus. Les cheveux noirs
     coupés court et mal, une barbe de quatre jours, un visage jeune que la fatigue a creusé. Il regarde
     comme quelqu'un qui prend des notes. */
  function marcian(canvas, lieu) {
    const g = preparer(canvas, lieu || 'grande-salle'), { set, ell } = g, p = PEAU.mat;
    const F = { D: '#1e2228', S: '#343c46', M: '#4e5862', L: '#6e7a86', R: '#9aa6b2' };     // le fer, terni
    const R = { D: '#4a0e14', M: '#7a1a20', L: '#a0302e' };                                   // l'écharpe de commandement
    const U = { D: '#241a12', M: '#3e2e1e', L: '#584228' };                                   // le cuir des lanières, noirci par la sueur
    const O = { D: '#8a6c2c', M: '#c0a048' };                                                  // le bronze, sale
    const C = { D: '#120f10', M: '#241d1e', L: '#3e3334' };                                   // les cheveux noirs
    ell(48, 42, 18, 15, () => C.D);
    // la cuirasse : une coque de fer, arête centrale, sans ornement ; les bosses prennent la lumière de travers
    const hwB = y => 13 + Math.min(1, (y - 74) / 10) * 22;
    for (let y = 74; y < 96; y++) { const w = hwB(y); for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
      const e = (x - 48) / w;
      let c = e < -0.6 ? F.D : (e < -0.1 ? F.S : (e < 0.3 ? F.M : (e < 0.66 ? F.L : F.S)));
      if (Math.abs(x - 48) <= 0) c = F.L;
      if (y < 78 && Math.abs(x - 48) > w - 2) c = F.D;                                        // l'arête du bord supérieur
      set(x, y, c);
    } }
    for (let x = 36; x <= 60; x++) { const y = 77 + Math.round(Math.pow((x - 48) / 12, 2) * 3); set(x, y, F.D); set(x, y + 1, F.R); }   // l'échancrure du cou
    // les bosses et les éraflures : des coups qu'on n'a pas fait redresser
    [[32, 87, 5, 3], [60, 91, 6, 2], [42, 94, 4, 2], [66, 85, 3, 3]].forEach(([cx, cy, rx, ry]) => {
      ell(cx, cy, rx, ry, (x, y, nx, ny) => { if (nx * nx + ny * ny > 1) return null; return ny < -0.2 ? F.D : (ny > 0.4 ? F.R : F.S); });
    });
    for (let k = 0; k < 8; k++) { const x = 28 + k * 6, y = 89 + (k % 3); set(x, y, F.D); set(x + 1, y, F.R); }
    for (let k = 0; k < 6; k++) { set(52 + k, 85 + k, F.D); set(53 + k, 85 + k, F.R); }        // une entaille en biais, profonde
    // le soleil de Romen gravé sur la poitrine, usé : il ne reste que la moitié des rayons
    for (let k = 0; k < 8; k++) { if (k === 2 || k === 5 || k === 6) continue; const a = k * Math.PI / 4; for (let r = 2; r <= 5; r++) set(Math.round(48 + Math.cos(a) * r), Math.round(89 + Math.sin(a) * r), r > 3 ? O.D : O.M); }
    ell(48, 89, 1.8, 1.8, (x, y, nx, ny) => nx + ny < 0 ? '#d8bc68' : O.M);
    // les lanières de cuir aux épaules, raides de sueur sèche, avec leurs boucles de bronze
    [-1, 1].forEach(sd => {
      for (let k = 0; k < 3; k++) {
        const x0 = 48 + sd * (16 + k * 5);
        for (let y = 76; y <= 96; y++) {
          const w = hwB(y); if (Math.abs(x0 - 48) > w - 2) continue;
          if (y > 84 + k * 2) break;
          for (let d = 0; d <= 4; d++) { const x = x0 + sd * d; if (Math.abs(x - 48) > w - 1) continue; set(x, y, d === 0 ? U.L : ((x + y) % 4 === 0 ? U.D : (d === 4 ? U.D : U.M))); }
        }
        const yb = 80 + k * 2; set(x0 + sd, yb, O.M); set(x0 + sd * 2, yb, O.D); set(x0 + sd, yb + 1, O.D);
      }
    });
    // l'écharpe de commandement, nouée en travers, délavée et tachée
    for (let y = 84; y < 96; y++) { const x0 = 22 + (y - 84) * 1.5; for (let x = Math.round(x0); x <= Math.round(x0) + 7; x++) {
      if (Math.abs(x - 48) > hwB(y) - 1) continue;
      let c = (x + y) % 5 === 0 ? R.L : R.M;
      if ((x * 3 + y * 7) % 11 === 0) c = R.D;
      if (x <= Math.round(x0) || x >= Math.round(x0) + 7) c = R.D;
      set(x, y, c);
    } }
    for (let k = 0; k < 5; k++) set(29 + k, 92 + Math.round(k * 0.4), R.D);                     // un pli de l'écharpe, qui retombe
    // le cou, les épaules hautes, le visage
    cou(g, p, 42, 54, 67, 77);
    for (let y = 70; y <= 76; y++) { set(44, y, p.S); set(52, y, p.S); }
    const hw = tete(g, { peau: p, top: 31, chin: 70, cheekY: 50, largeur: 15.5, forme: 'carre', menton: 7, oreilles: true });
    for (let y = 53; y <= 62; y++) { set(Math.ceil(48 - hw(y)) + 3, y, p.S); set(Math.floor(47.99 + hw(y)) - 3, y, p.S); }   // les joues creusées
    yeux(g, { y: 47, ecart: 7.5, couleur: 'noisette', taille: 'normal', homme: true, reflets: 1, cerne: true, sourcils: { couleur: C.D, forme: 'droit', epais: true } }, p);
    for (let x = 44; x <= 52; x++) if (x % 3 !== 0) set(x, 40, p.S);                            // le pli entre les sourcils, creusé à force
    set(43, 53, p.S); set(44, 54, p.S); set(53, 53, p.S); set(52, 54, p.S);                      // les cernes qui descendent sur la pommette
    nezDroit(g, 50, 57, p);
    bouche(g, { y: 63, l: 3, D: '#7a4238', M: '#9c5e4e', levre: false, mince: true }, p);
    barbeNaissante(g, hw, 58, 70, '#2a2220');                                                    // quatre jours de barbe
    for (let x = 42; x <= 54; x++) if (x % 2) set(x, 61, '#2a2220');
    // la cicatrice fraîche sur la tempe droite, encore rouge, mal refermée
    for (let k = 0; k < 8; k++) { const x = 61 - Math.round(k * 0.4), y = 41 + k; set(x, y, '#8e4436'); set(x + 1, y, '#b8705c'); if (k % 2 === 0) set(x - 1, y, '#6e3228'); }
    // la poussière de plâtre sur la joue gauche et la tempe, prise dans la sueur
    for (let y = 44; y <= 58; y++) for (let x = 33; x <= 41; x++) { if ((x * 7 + y * 5) % 9 > 1) continue; if (Math.abs(x - 48) > hw(y) - 1) continue; set(x, y, (x + y) % 2 ? '#cdc3b4' : '#b3a898'); }
    // les cheveux noirs, coupés court au couteau : inégaux, collés au front par la sueur
    for (let x = 32; x <= 64; x++) for (let y = 25; y <= 40; y++) {
      if (Math.pow((x - 48) / 16.5, 2) + Math.pow((y - 40) / 15, 2) > 1) continue;
      if (y > 35 && Math.abs(x - 48) < 12.5) continue;
      const h = (x * 5 + y * 3) % 7;
      set(x, y, h === 0 ? C.L : (h < 3 ? C.M : C.D));
    }
    for (let x = 36; x <= 60; x += 2) { const y = 35 + ((x * 29) % 3) - 1; for (let k = 0; k < 2; k++) set(x + k * (x < 48 ? -1 : 1), y + k, C.M); }   // les mèches sur le front
    for (let x = 40; x <= 56; x += 5) { set(x, 34, C.L); set(x + 1, 35, C.L); }                  // les mèches collées, qui luisent
    finir(g, canvas, '#070708');
  }

  /* ================= NOBLES ================= */
  const VAR_NOBLE_H = [
    { nom: 'Bordeaux', M: '#6e1f2a', S: '#4e141c', L: '#8a2d38', motif: 'losanges', c1: '#d4af5a', c2: '#f0d88a', chapeau: '#3a1015', plume: '#e8e0d0', barbe: 'courte', cheveux: '#5a3a22', peau: 'mat' },
    { nom: 'Forêt', M: '#1f4a3a', S: '#143429', L: '#2d6450', motif: 'rayures', c1: '#c9c2a8', c2: '#c9c2a8', chapeau: '#122a20', plume: '#c9a860', barbe: 'moustache', cheveux: '#2a2420', peau: 'clair' },
    { nom: 'Pourpre', M: '#3a2f5e', S: '#281f44', L: '#4e4278', motif: 'brocart', c1: '#b8b0c8', c2: '#b8b0c8', chapeau: '#1e1830', plume: '#b8b0c8', barbe: 'carree', cheveux: '#8c8a86', peau: 'age' },
    { nom: 'Ocre', M: '#8a6a2c', S: '#6a4f1e', L: '#a8853c', motif: 'damier', c1: '#5a3f1a', c2: '#5a3f1a', chapeau: '#3e2c12', plume: '#7a1f24', barbe: 'rase', cheveux: '#a07a3a', peau: 'mat' }
  ];
  function nobleHomme(canvas, lieu, v) {
    const V = VAR_NOBLE_H[(v || 0) % VAR_NOBLE_H.length];
    const g = preparer(canvas, lieu || 'grande-salle'), { set, ell } = g, p = PEAU[V.peau];
    const C = { D: nuance(V.cheveux, 0.6), M: V.cheveux, L: nuance(V.cheveux, 1.35) };
    ell(48, 44, 20, 17, () => C.D);
    const hwB = buste(g, { cou: 14, epaules: 33, M: V.M, S: V.S, L: V.L, y0: 79 });
    motif(g, V.motif, V.c1, V.c2, 82, hwB);
    for (let y = 75; y <= 84; y++) for (let x = 30; x <= 66; x++) if (Math.hypot((x - 48) / 18, (y - 76) / 8) <= 1 && Math.hypot((x - 48) / 9, (y - 74) / 6) > 1) set(x, y, (x * 3 + y) % 4 === 0 ? '#8a7560' : ((x + y) % 3 === 0 ? '#5a4a3a' : '#6e5c48'));
    for (let x = 41; x <= 55; x++) set(x, 88 - Math.round(Math.pow((x - 48) / 7, 2) * 2) + 2, (x % 2) ? '#d4af5a' : '#a5843f');
    cou(g, p, 42, 54, 68, 78);
    const hw = tete(g, { peau: p, top: 31, chin: 72, cheekY: 51, largeur: 17, forme: 'carre', menton: 8, oreilles: false });
    for (let y = 55; y <= 62; y++) set(Math.ceil(48 - hw(y)) + 3, y, p.S);
    nezDroit(g, 51, 57, p);
    bouche(g, { y: 64, l: 3, D: '#86584e', M: '#a8766a', levre: false }, p);
    if (V.barbe === 'courte') barbe(g, { mouthY: 64, chin: 72, type: 'courte', couleur: C }, hw);
    if (V.barbe === 'carree') barbe(g, { mouthY: 64, chin: 72, type: 'carree', couleur: C }, hw);
    if (V.barbe === 'moustache') for (let x = 43; x <= 53; x++) { set(x, 62, x % 2 ? C.M : C.D); if (x > 44 && x < 52) set(x, 63, C.M); }
    if (V.barbe !== 'rase') bouche(g, { y: 64, l: 2, D: '#6e463e', levre: false }, p);
    for (let y = 38; y <= 60; y++) { const w = hw(y); for (let k = 0; k < 2; k++) { set(Math.ceil(48 - w) + k, y, C.D); set(Math.floor(47.99 + w) - k, y, C.M); } }
    ombreHaut(g, (x, y) => Math.abs(x - 48) < hw(y) + 3, 30, 55, 4);
    // chaperon : bourrelet et cornette, avec plume
    ell(48, 30, 25, 10, (x, y, nx, ny) => ny < -0.4 ? V.L : (nx < -0.4 ? V.S : V.chapeau));
    for (let x = 22; x <= 74; x++) for (let y = 35; y <= 39; y++) if (Math.abs(x - 48) <= 26 - (y - 35)) set(x, y, (x + y) % 4 === 0 ? V.L : V.chapeau);
    for (let k = 0; k < 14; k++) { const yv = 26 - Math.round(k * 0.9) + Math.round((ANIM.vent || 0) * k / 9); set(62 + k, yv, V.plume); set(63 + k, yv, k % 3 ? V.plume : '#ffffff'); }
    for (let x = 23; x <= 73; x++) set(x, 40, OMBRE);
    finir(g, canvas);
  }
  const VAR_NOBLE_F = [
    { nom: 'Azur', M: '#2f4f86', S: '#213a66', L: '#4469a6', motif: 'brocart', c1: '#d8d0b8', coiffe: '#1c2a48', voile: '#1a1f30', bijou: '#e8e2d4', cheveux: '#6d4a31' },
    { nom: 'Rose', M: '#9a4a62', S: '#783849', L: '#b85e7a', motif: 'losanges', c1: '#e8c8a0', coiffe: '#4a1a28', voile: '#2e1018', bijou: '#d4af5a', cheveux: '#a07a3a' },
    { nom: 'Émeraude', M: '#2c6648', S: '#1e4a33', L: '#3c825e', motif: 'pieces', c1: '#e0c060', coiffe: '#173a28', voile: '#10261a', bijou: '#d4af5a', cheveux: '#2a2420' },
    { nom: 'Deuil', M: '#26232c', S: '#17151b', L: '#36323e', motif: 'rayures', c1: '#4a4654', coiffe: '#121015', voile: '#0e0c10', bijou: '#9aa0ac', cheveux: '#5a5550' }
  ];
  function nobleFemme(canvas, lieu, v) {
    const V = VAR_NOBLE_F[(v || 0) % VAR_NOBLE_F.length];
    const g = preparer(canvas, lieu || 'grande-salle'), { set, ell } = g, p = PEAU.clair;
    // voile de velours qui tombe dans le dos
    for (let y = 44; y <= 95; y++) { const w = 20 + (y - 44) * 0.16, dv = Math.round((ANIM.vent || 0) * Math.max(0, y - 60) / 18); for (let x = Math.round(48 - w) + dv; x <= Math.round(48 + w) + dv; x++) set(x, y, (x + Math.floor(y / 4)) % 6 === 0 ? nuance(V.voile, 1.5) : V.voile); }
    const hwB = buste(g, { cou: 11, epaules: 29, M: V.M, S: V.S, L: V.L, y0: 81 });
    motif(g, V.motif, V.c1, V.c1, 87, hwB);
    cou(g, p, 43, 53, 68, 82);
    for (let y = 81; y <= 85; y++) for (let x = 40; x <= 56; x++) set(x, y, y < 83 ? p.S : p.M);
    for (let x = 39; x <= 57; x++) set(x, 86, V.c1);
    for (let x = 43; x <= 53; x++) set(x, 78 + Math.round(Math.pow((x - 48) / 5, 2)), x % 2 ? '#e6e8ee' : '#b8bcc8');
    const hw = tete(g, { peau: p, top: 32, chin: 71, cheekY: 51, largeur: 15.5, forme: 'ovale', menton: 4.5, oreilles: false });
    nez(g, { y: 57, taille: 'petit' }, p); set(49, 55, p.S); set(49, 56, p.S);
    bouche(g, { y: 64, l: 2, D: '#a0606c', M: '#cc8692' }, p);
    // cheveux séparés au milieu, visibles sous la coiffe
    for (let y = 32; y <= 40; y++) { const w = Math.min(hw(y), 14); for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) if (y < 34 + Math.abs(x - 48) * 0.45) set(x, y, x === 48 ? nuance(V.cheveux, 0.6) : (x < 48 ? nuance(V.cheveux, 0.8) : V.cheveux)); }
    ombreHaut(g, (x, y) => Math.abs(x - 48) < hw(y) + 1, 30, 53, 4);
    // coiffe en arc (« attifet ») : ourlet de perles ou d'or autour du visage, velours derrière
    for (let y = 18; y <= 66; y++) for (let x = 22; x <= 74; x++) {
      const dExt = Math.pow((x - 48) / 23, 2) + Math.pow((y - 40) / 22, 2);
      const dOuv = Math.pow((x - 48) / 16.5, 2) + Math.pow((y - 50) / 20.5, 2);
      if (dExt > 1 || y > 64) continue;
      if (dOuv < 1) continue;
      let c = (x > 52 && dExt < 0.8) ? nuance(V.coiffe, 1.5) : V.coiffe;
      if (dOuv < 1.18) c = ((x + y) % 2 === 0) ? V.bijou : nuance(V.bijou, 0.7);
      else if (dOuv < 1.3) c = '#ece6da';
      set(x, y, c);
    }
    finir(g, canvas);
  }

  /* ================= CHEVALIER ================= */
  const VAR_CHEVALIER = [
    { nom: 'Vermillon', acier: 'clair', c1: '#26385e', c2: '#7a1f24', motif: 'parti', or: '#c9a860', plume: '#7a1f24' },
    { nom: 'Sable et or', acier: 'noir', c1: '#1c1a20', c2: '#c9a860', motif: 'chevron', or: '#d4af5a', plume: '#1c1a20' },
    { nom: 'Argent et vert', acier: 'clair', c1: '#d8dce2', c2: '#2c6648', motif: 'croix', or: '#b8bec8', plume: '#2c6648' },
    { nom: 'Gueules', acier: 'sombre', c1: '#7a1f24', c2: '#d4af5a', motif: 'bandes', or: '#d4af5a', plume: null }
  ];
  const ACIERS = {
    clair:  { D: '#2a2f37', S: '#46505c', M: '#6d7784', L: '#a3adb9', R: '#e2e8ef' },
    sombre: { D: '#1c1f25', S: '#2f343c', M: '#4a515b', L: '#757e8a', R: '#b9c1cb' },
    noir:   { D: '#0b0c0f', S: '#17191e', M: '#24272e', L: '#3c4049', R: '#767c86' }
  };
  function chevalier(canvas, lieu, v) {
    const V = VAR_CHEVALIER[(v || 0) % VAR_CHEVALIER.length], A = ACIERS[V.acier];
    const g = preparer(canvas, lieu || 'exterieur'), { set, ell } = g;
    // panache qui flotte derrière le casque
    if (V.plume) for (let k = 0; k < 28; k++) {
      const x = 52 + k, y = 16 + Math.round(k * 0.55 + Math.sin(k / 3.5 + (ANIM.vent || 0) * 0.9) * 1.6 - (ANIM.vent || 0) * k / 14);
      for (let d = -2; d <= 2; d++) set(x, y + d, ((k + d) % 4 === 0) ? nuance(V.plume, 1.5) : (d === 2 ? nuance(V.plume, 0.7) : V.plume));
    }
    // camail de mailles
    for (let y = 58; y <= 84; y++) { const w = 15 + (y - 58) * 0.6; for (let x = Math.round(48 - w); x <= Math.round(48 + w); x++) set(x, y, ((x + y) % 2 === 0) ? A.L : ((x * y) % 3 === 0 ? A.R : A.S)); }
    // plastron et tabard armorié
    buste(g, { cou: 16, epaules: 36, M: A.M, S: A.S, L: A.L, y0: 82 });
    for (let y = 85; y < 96; y++) for (let x = 35; x <= 61; x++) {
      let c = V.c1;
      if (V.motif === 'parti' && x > 48) c = V.c2;
      if (V.motif === 'chevron' && Math.abs((y - 85) - (12 - Math.abs(x - 48) * 0.7)) < 1.6) c = V.c2;
      if (V.motif === 'croix' && (Math.abs(x - 48) < 2 || Math.abs(y - 90) < 2)) c = V.c2;
      if (V.motif === 'bandes' && (x + y) % 8 < 3) c = V.c2;
      if (x === 35 || x === 61 || y === 85) c = V.or;
      set(x, y, c);
    }
    // épaulières à lames, liserés
    [-1, 1].forEach(s => {
      for (let k = 0; k < 3; k++) ell(48 + s * 28, 80 + k * 4, 10 - k * 0.6, 4.2, (x, y, nx, ny) => {
        if (ny < -0.6) return V.or;
        if (ny < -0.2) return s * nx > 0 ? A.R : A.L;
        if (ny > 0.55) return A.D;
        return s * nx > 0.3 ? A.L : A.M;
      });
    });
    // bassinet : timbre pointu, mézail en bec de passereau
    const hwC = y => y < 36 ? 18 * Math.sqrt(Math.max(0, (y - 11) / 25)) : 18 - Math.max(0, y - 58) * 0.7;
    for (let y = 11; y <= 64; y++) {
      const w = hwC(y);
      for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
        const e = (x - (48 - w)) / (2 * w);
        let c = A.M;
        if (e < 0.12) c = A.D; else if (e < 0.3) c = A.S; else if (e > 0.6 && e < 0.72) c = A.L; else if (e > 0.72 && e < 0.78) c = A.R;
        set(x, y, c);
      }
    }
    for (let y = 12; y <= 35; y++) { set(48, y, A.R); set(47, y, A.L); set(49, y, A.S); }
    for (let x = 30; x <= 66; x++) { set(x, 34, V.or); set(x, 35, A.D); }
    // mézail : deux faces qui convergent vers la pointe, arête centrale
    for (let y = 36; y <= 63; y++) {
      const w = hwC(y) - 1;
      for (let x = Math.ceil(48 - w); x <= Math.floor(48 + w); x++) {
        const dx = x - 48;
        let c = dx < 0 ? A.S : A.M;
        if (dx > 6 && dx < 10) c = A.L;
        if (Math.abs(Math.abs(dx) - Math.abs(y - 50) * 0.9) < 0.6) c = dx < 0 ? A.D : A.L;
        if (Math.abs(dx) <= 1) c = y < 50 ? A.R : A.L;
        set(x, y, c);
      }
      set(Math.ceil(48 - w), y, V.or); set(Math.floor(48 + w), y, V.or);
    }
    // fentes de vision inclinées, ourlées de lumière
    for (let k = 0; k < 12; k++) {
      const dy = Math.round(k * 0.18);
      set(46 - k, 40 - dy, k % 2 ? A.L : A.R); set(50 + k, 40 - dy, A.R);
      set(46 - k, 41 - dy, '#040405'); set(46 - k, 42 - dy, '#040405');
      set(50 + k, 41 - dy, '#040405'); set(50 + k, 42 - dy, '#040405');
      set(46 - k, 43 - dy, A.D); set(50 + k, 43 - dy, A.D);
    }
    // trous de respiration en éventail
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) { set(52 + k * 2 + r, 52 + r * 3, '#040405'); set(44 - k * 2 - r, 52 + r * 3, '#040405'); }
    // pivots du mézail
    [[31, 38], [65, 38]].forEach(([x, y]) => { ell(x, y, 1.8, 1.8, () => V.or); set(x, y, '#fff4c8'); });
    if (ANIM.reflet != null) {                       // reflet qui glisse sur le bassinet
      const xr = Math.round(31 + ANIM.reflet * 34), metal = new Set([A.D, A.S, A.M, A.L, A.R]);
      for (let y = 11; y <= 64; y++) for (let x = xr; x <= xr + 1; x++) if (metal.has(g.get(x, y)) && Math.abs(x - 48) < hwC(y) - 1) set(x, y, x === xr ? A.R : nuance(A.R, 0.85));
    }
    finir(g, canvas, '#050506');
  }

  /* ================= PAYSAN ================= */
  const VAR_PAYSAN = [
    { nom: 'Paille et cuir', chapeau: 'paille', chemise: '#d8cdb4', gilet: '#6b4a2c', foulard: '#7a2a24', barbe: 'courte', cheveux: '#4a3524' },
    { nom: 'Feutre gris', chapeau: 'feutre', chemise: '#c9c2b0', gilet: '#4a4a46', foulard: '#2f4a6e', barbe: 'pleine', cheveux: '#6a5a48' },
    { nom: 'Paille et vert', chapeau: 'paille', chemise: '#d0c8a8', gilet: '#46523a', foulard: '#a8843c', barbe: 'rase', cheveux: '#2a221c' },
    { nom: 'Feutre roux', chapeau: 'feutre', chemise: '#d8cdb4', gilet: '#7a5230', foulard: '#5a3a5e', barbe: 'courte', cheveux: '#8a4a24' }
  ];
  function paysan(canvas, lieu, v) {
    const V = VAR_PAYSAN[(v || 0) % VAR_PAYSAN.length];
    const g = preparer(canvas, lieu || 'exterieur'), { set, ell } = g, p = PEAU.burine;
    const C = { D: nuance(V.cheveux, 0.6), M: V.cheveux, L: nuance(V.cheveux, 1.35) };
    ell(48, 46, 19, 15, () => C.D);
    // chemise de lin, gilet de cuir ouvert
    const hwB = buste(g, { cou: 14, epaules: 34, M: V.chemise, S: nuance(V.chemise, 0.8), L: nuance(V.chemise, 1.05), y0: 79 });
    for (let y = 79; y < 96; y++) {
      const hw = hwB(y), ouvert = 7 + (y - 79) * 0.2;
      for (let x = Math.ceil(48 - hw); x <= Math.floor(47.99 + hw); x++) {
        const d = Math.abs(x - 48);
        if (d < ouvert) continue;
        let c = V.gilet;
        if (x < 48 - hw + 4) c = nuance(V.gilet, 0.7);
        if (d < ouvert + 1) c = nuance(V.gilet, 0.6);
        if ((x + y * 3) % 9 === 0) c = nuance(V.gilet, 1.25);
        if (d > ouvert + 1 && d < ouvert + 3 && y % 3 === 0) c = nuance(V.gilet, 0.55);
        set(x, y, c);
      }
    }
    for (let y = 80; y < 96; y++) for (let x = 44; x <= 52; x++) if ((x + y * 2) % 7 === 0) set(x, y, nuance(V.chemise, 0.85));
    cou(g, p, 42, 54, 67, 79);
    for (let y = 76; y <= 84; y++) { const o = Math.max(0, 4 - (y - 76) * 0.5); for (let x = Math.ceil(48 - o); x <= Math.floor(48 + o); x++) set(x, y, p.S); }
    for (let y = 77; y <= 83; y += 2) { set(47, y, '#5a4430'); set(49, y + 1, '#5a4430'); }
    // foulard noué
    for (let x = 38; x <= 58; x++) { set(x, 75, V.foulard); set(x, 76, nuance(V.foulard, 0.75)); }
    { const dv = ANIM.vent || 0; ell(57, 78, 2.5, 2, () => V.foulard); set(58 + dv, 81, nuance(V.foulard, 0.75)); set(59 + dv, 82, V.foulard); set(56 + dv, 81, V.foulard); set(60 + dv, 83, V.foulard); }
    const hw = tete(g, { peau: p, top: 32, chin: 72, cheekY: 52, largeur: 17, forme: 'carre', menton: 8, oreilles: false });
    for (let y = 56; y <= 63; y++) set(Math.ceil(48 - hw(y)) + 3, y, p.S);
    for (let y = 58; y <= 63; y++) { set(43, y, p.S); set(53, y, p.S); }
    nez(g, { y: 57, taille: 'fort' }, p);
    bouche(g, { y: 65, l: 3, D: '#7a4e44', M: '#96655a', levre: false }, p);
    if (V.barbe === 'courte') barbe(g, { mouthY: 65, chin: 72, type: 'courte', couleur: C }, hw);
    if (V.barbe === 'pleine') barbe(g, { mouthY: 65, chin: 72, type: 'carree', couleur: C }, hw);
    if (V.barbe === 'rase') barbeNaissante(g, hw, 61, 72, nuance(p.S, 0.85));
    if (V.barbe !== 'rase') bouche(g, { y: 65, l: 2, D: '#5e3a32', levre: false }, p);
    for (let y = 40; y <= 58; y++) { const w = hw(y); set(Math.ceil(48 - w), y, C.D); set(Math.ceil(48 - w) + 1, y, C.M); set(Math.floor(47.99 + w), y, C.M); }
    ombreHaut(g, (x, y) => Math.abs(x - 48) < hw(y) + 2, 30, 54, 4);
    // chapeau
    if (V.chapeau === 'paille') {
      const S = { D: '#7a5a22', S: '#9c7a34', M: '#c4a04c', L: '#e2c878' };
      ell(48, 30, 15, 10, (x, y, nx, ny) => ((x + y * 2) % 5 === 0) ? S.S : (ny < -0.4 && nx > -0.2 ? S.L : (nx < -0.5 ? S.S : S.M)));
      for (let x = 34; x <= 62; x++) { set(x, 36, '#4a3a2a'); set(x, 37, '#5e4a36'); }
      for (let y = 36; y <= 44; y++) for (let x = 14; x <= 82; x++) {
        if (Math.pow((x - 48) / 33, 2) + Math.pow((y - 40) / 4.5, 2) > 1) continue;
        if (Math.pow((x - 48) / 15, 2) + Math.pow((y - 37) / 3, 2) < 1 && y < 38) continue;
        let c = y < 40 ? S.L : S.M;
        if ((x * 2 + y) % 6 === 0) c = S.S;
        if (y > 42) c = S.D;
        set(x, y, c);
      }
      [[15, 41], [19, 44], [78, 42], [81, 40], [24, 45], [72, 45]].forEach(([x, y]) => set(x, y, S.S));   // brins qui dépassent
    } else {
      const F = { D: '#241c16', S: '#3a2e24', M: '#4e3e30', L: '#6e5a46' };
      ell(48, 28, 14.5, 11, (x, y, nx, ny) => ny < -0.5 && nx > -0.2 ? F.L : (nx < -0.5 ? F.S : F.M));
      for (let x = 34; x <= 62; x++) for (let y = 35; y <= 37; y++) set(x, y, y === 36 ? nuance(V.foulard, 0.6) : '#1a1410');
      for (let x = 17; x <= 79; x++) {
        const dx = Math.abs(x - 48), y0 = 37 + Math.round(Math.pow(dx / 31, 2.2) * 6), ep = 5 - Math.round(dx / 16);
        for (let k = 0; k < ep; k++) set(x, y0 + k, k === 0 ? (x > 48 ? F.L : F.M) : (k === ep - 1 ? F.D : F.S));
      }
    }
    finir(g, canvas);
  }

  /* ================= REGISTRE ================= */
  const ALEX = ['neutre', 'joie', 'rire', 'triste', 'larmes', 'colere', 'peur', 'surprise', 'determination'];
  // Dessine avec une expression : réglée le temps du dessin, puis remise à neutre.
  // les personnages du côté de la Colonie, qui portent le masque à gaz dans les scènes où LC.masqueScene est vrai
  const MASQUABLES = ['alexandra-ado', 'alexandra-adulte', 'licht', 'karl', 'eva', 'ludovic', 'agent', 'soldat-colonie', 'officier-colonie', 'pilote'];
  const avec = fn => (c, l, v, e, anim) => {
    EX = EXPRESSIONS[e] || EXPRESSIONS.neutre; VISAGE = null; ANIM = anim || {};
    const masque = LC.masqueScene && MASQUABLES.includes(LC._cleDessin);
    if (masque) LC.avantRendu = g => {
      if (!VISAGE) return;
      const p = VISAGE.p, Y = VISAGE.yeux || { y: Math.round(VISAGE.top + (VISAGE.chin - VISAGE.top) * 0.45), ecart: 8 };   // sous un casque, les yeux sont dans l'ombre
      LC.poserMasque(g, { cx: 48, yeux: Y.y, ecart: Y.ecart, top: VISAGE.top, chin: VISAGE.chin, peau: [p.L, p.M, p.S, p.D] });
    };
    try { fn(c, l, v); } finally { EX = EXPRESSIONS.neutre; VISAGE = null; ANIM = {}; LC.avantRendu = null; }
  };
  LC.EXPRESSIONS_PERSOS = Object.fromEntries(Object.entries(EXPRESSIONS).map(([k, v]) => [k, v.nom]));
  LC.PERSONNAGES = {
    'alexandra-enfant': { nom: 'Alexandra, 9 ans', groupe: 'Personnages', speciales: ['regard', 'sourire', 'vent', 'baille'], expressions: ALEX, dessiner: avec((c, l) => alexandra(c, l, 'enfant')) },
    'alexandra-ado':    { nom: 'Alexandra, 14 ans', groupe: 'Personnages', speciales: ['regard', 'vent', 'baisse'], variantes: ['Robe', 'Uniforme de la Colonie', 'Duchesse en guerre', 'Reine de Vermhen'], expressions: ALEX, dessiner: avec((c, l, v) => alexandra(c, l, 'ado', v || 0)) },
    licht:      { nom: 'Licht Stein', groupe: 'Personnages', speciales: ['regard', 'sourire', 'baisse'], variantes: ['Tête nue', 'Calot de cadet', 'Dans le char (écouteurs, laryngophone)'], expressions: ['neutre', 'joie', 'rire', 'triste', 'larmes', 'surprise', 'inquiet', 'determination', 'peur', 'moue', 'froide'], dessiner: avec(licht) },
    'alexandra-adulte': { nom: 'Alexandra, adulte', groupe: 'Personnages', speciales: ['regard', 'vent', 'baisse'], variantes: ['Robe', 'Uniforme de la Colonie', 'Duchesse en guerre'], expressions: [...ALEX, 'froide'], dessiner: avec((c, l, v) => alexandra(c, l, 'adulte', v || 0)) },
    general:   { nom: 'Le général de Reyon', groupe: 'Personnages', speciales: ['regard', 'plisse', 'sourire'], expressions: ['neutre', 'mepris', 'colereFroide', 'sourireCruel', 'surprise', 'mefiance'], dessiner: avec(general) },
    lothar:    { nom: 'Lothar', groupe: 'Personnages', speciales: ['regard', 'sourire', 'baisse'], variantes: VAR_LOTHAR.map(v => v.nom), expressions: ['neutre', 'joie', 'peur', 'larmes', 'determination', 'inquiet', 'surprise'], dessiner: avec(lothar) },
    agent:     { nom: 'L\'agent de la Colonie', groupe: 'Personnages', speciales: ['regard', 'plisse', 'reflet'], variantes: VAR_AGENT.map(v => v.nom), expressions: ['neutre', 'froide', 'mefiance', 'sourireCruel', 'severe', 'surprise'], dessiner: avec(agent) },
    duc:       { nom: 'Le Duc', groupe: 'Personnages', speciales: ['regard', 'sourire', 'soupir'], variantes: ['Tenue de cour', 'En armure'], expressions: ['neutre', 'joie', 'colere', 'colereCri', 'inquiet', 'triste', 'surprise', 'fatigue'], dessiner: avec(duc) },
    duchesse:  { nom: 'La Duchesse', groupe: 'Personnages', speciales: ['regardCoin', 'soupir', 'baisse', 'vent'], expressions: ['neutre', 'mepris', 'colere', 'joie', 'inquiet', 'triste', 'peur'], dessiner: avec(duchesse) },
    clovis:    { nom: 'Clovis', groupe: 'Personnages', speciales: ['regard', 'rire', 'grimace', 'baille'], variantes: ['Enfant', 'Adolescent'], expressions: ['neutre', 'rire', 'moue', 'peur', 'larmes', 'surprise'], dessiner: avec(clovis) },
    senechal:  { nom: 'Le sénéchal', groupe: 'Personnages', speciales: ['regardCoin', 'cruel', 'plisse'], expressions: ['neutre', 'sourireCruel', 'colere', 'mepris', 'peur', 'surprise'], dessiner: avec(senechal) },
    capitaine: { nom: 'Le capitaine', groupe: 'Personnages', speciales: ['regard', 'fronce', 'soupir'], expressions: ['neutre', 'colereCri', 'rire', 'triste', 'inquiet', 'surprise', 'fatigue'], dessiner: avec(capitaine) },
    karl:      { nom: 'Karl Strategger', groupe: 'Personnages', speciales: ['moqueur', 'regardCoin', 'exaspere'], expressions: ['neutre', 'mepris', 'rireMoqueur', 'colereFroide', 'exaspere', 'surprise'], dessiner: avec(karl) },
    gouverneur: { nom: 'Le Gouverneur', groupe: 'Personnages', speciales: ['sourire', 'moqueur', 'regardCoin', 'rire'], expressions: ['neutre', 'joie', 'rire', 'rireMoqueur', 'sourireCruel', 'colereFroide', 'surprise', 'mepris', 'determination'], dessiner: avec(gouverneur) },
    eva:       { nom: 'Eva Achenhaus', groupe: 'Personnages', speciales: ['regardCoin', 'baisse'], expressions: ['neutre', 'froide', 'severe', 'mefiance', 'mepris', 'triste'], dessiner: avec(eva) },
    vahl:      { nom: 'Oberst Matthias Vahl', groupe: 'Personnages', speciales: ['regard', 'sourire', 'plisse'], expressions: ['neutre', 'joie', 'mefiance', 'severe', 'triste', 'surprise', 'froide'], dessiner: avec(vahl) },
    'roi-germie': { nom: 'Ferrand II, roi de Germie', groupe: 'Personnages', speciales: ['sourire', 'rire', 'regardCoin'], expressions: ['neutre', 'joie', 'rire', 'sourireCruel', 'colereFroide', 'surprise', 'mefiance', 'mepris'], dessiner: avec(roiGermie) },
    romen:     { nom: 'Chevaliers de Romen', groupe: 'Personnages', speciales: ['reflet', 'respiration', 'regard'], variantes: VAR_ROMEN.map(v => v.nom), expressions: ['neutre', 'severe', 'mefiance', 'joie', 'surprise', 'mepris'], dessiner: avec(romen) },
    ludovic:   { nom: 'Ludovic', groupe: 'Personnages', speciales: ['regard', 'plisse', 'soupir'], expressions: ['neutre', 'mefiance', 'joie', 'inquiet', 'colere', 'peur'], dessiner: avec(ludovic) },
    pilote:    { nom: 'Leutnant Brauer, pilote', groupe: 'Personnages', speciales: ['regard', 'plisse', 'reflet'], variantes: ['Casque de vol, lunettes relevées', 'Tête nue'], expressions: ['neutre', 'joie', 'severe', 'fatigue', 'surprise', 'inquiet', 'determination', 'mefiance', 'triste'], dessiner: avec(pilote) },
    'emp-targ': { nom: 'L\'empereur des Targaiens', groupe: 'Personnages', speciales: ['regard', 'moqueur', 'respiration'], expressions: ['neutre', 'rireMoqueur', 'mepris', 'severe', 'colereFroide', 'fatigue', 'surprise', 'mefiance'], dessiner: avec(empereurTarg) },
    aurele:    { nom: 'L\'empereur Aurèle', groupe: 'Personnages', speciales: ['regardCoin', 'plisse', 'soupir'], expressions: ['neutre', 'mepris', 'colereFroide', 'sourireCruel', 'froide', 'peur', 'surprise'], dessiner: avec(aurele) },
    marcian:   { nom: 'Le général Marcian', groupe: 'Personnages', speciales: ['regard', 'plisse', 'soupir'], expressions: ['neutre', 'severe', 'fatigue', 'triste', 'determination', 'mefiance', 'surprise', 'froide'], dessiner: avec(marcian) },
    nourrice:  { nom: 'La nourrice', groupe: 'Personnages', speciales: ['sourire', 'regard', 'baisse'], expressions: ['neutre', 'joie', 'inquiet', 'triste', 'severe'], dessiner: avec(nourrice) },
    'noble-homme':  { nom: 'Noble', groupe: 'Figurants', speciales: ['vent', 'respiration'], variantes: VAR_NOBLE_H.map(v => v.nom), dessiner: avec(nobleHomme) },
    'noble-femme':  { nom: 'Noble dame', groupe: 'Figurants', speciales: ['vent', 'respiration'], variantes: VAR_NOBLE_F.map(v => v.nom), dessiner: avec(nobleFemme) },
    chevalier:      { nom: 'Chevalier', groupe: 'Figurants', speciales: ['vent', 'reflet', 'respiration'], variantes: VAR_CHEVALIER.map(v => v.nom), dessiner: avec(chevalier) },
    paysan:         { nom: 'Paysan', groupe: 'Figurants', speciales: ['vent', 'respiration'], variantes: VAR_PAYSAN.map(v => v.nom), dessiner: avec(paysan) },
    'soldat-colonie':   { nom: 'Soldat de la Colonie', groupe: 'Figurants', speciales: ['reflet', 'respiration'], variantes: VAR_SOLDAT.map(v => v.nom), dessiner: avec(soldatColonie) },
    'officier-colonie': { nom: 'Officier de la Colonie', groupe: 'Figurants', speciales: ['reflet', 'respiration'], variantes: VAR_OFFICIER.map(v => v.nom), dessiner: avec(officierColonie) }
  };
  /* ================= ANIMATION =================
     4 images par seconde : respiration (le buste monte d'un pixel) et clignements (sauf pour les visages
     cachés). Toutes les 35 s, une animation propre au personnage. Le décor ne bouge pas. */
  const SEQ = {
    regard:      [[{ regard: -1 }, 900], [{ regard: 0 }, 300], [{ regard: 1 }, 1000], [{ regard: 0 }, 0]],
    regardCoin:  [[{ regard: 1 }, 1700], [{ regard: 0 }, 0]],
    sourire:     [[{ expr: 'joie' }, 1500], [{ expr: null }, 0]],
    rire:        [[{ expr: 'rire' }, 1300], [{ expr: 'joie' }, 500], [{ expr: null }, 0]],
    soupir:      [[{ cligne: 2, forceSouffle: 1 }, 900], [{ cligne: 2, forceSouffle: 0 }, 600], [{ cligne: 0, forceSouffle: null }, 0]],
    baille:      [[{ expr: 'baille', forceSouffle: 1 }, 1300], [{ expr: null, forceSouffle: null }, 0]],
    baisse:      [[{ bas: true }, 1600], [{ bas: false }, 0]],
    plisse:      [[{ expr: 'mefiance' }, 1500], [{ expr: null }, 0]],
    fronce:      [[{ expr: 'severe' }, 1500], [{ expr: null }, 0]],
    cruel:       [[{ expr: 'sourireCruel' }, 1400], [{ expr: null }, 0]],
    moqueur:     [[{ expr: 'rireMoqueur' }, 1400], [{ expr: null }, 0]],
    exaspere:    [[{ expr: 'exaspere' }, 1300], [{ expr: null }, 0]],
    grimace:     [[{ expr: 'grimace' }, 1100], [{ expr: null }, 0]],
    vent:        [[{ vent: 1 }, 350], [{ vent: 2 }, 600], [{ vent: 1 }, 350], [{ vent: 0 }, 300], [{ vent: 1 }, 350], [{ vent: 0 }, 0]],
    reflet:      [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1].map(r => [{ reflet: r }, 110]).concat([[{ reflet: null }, 0]]),
    respiration: [[{ forceSouffle: 1 }, 1600], [{ forceSouffle: 0 }, 900], [{ forceSouffle: null }, 0]]
  };
  LC.NOMS_SPECIALES = { regard: 'Regard', regardCoin: 'Regard en coin', sourire: 'Sourire', rire: 'Rire', soupir: 'Soupir', baille: 'Bâillement',
    baisse: 'Yeux baissés', plisse: 'Plisse les yeux', fronce: 'Froncement', cruel: 'Sourire cruel', moqueur: 'Rire moqueur', exaspere: 'Exaspération',
    grimace: 'Grimace', vent: 'Souffle de vent', reflet: 'Reflet', respiration: 'Grande inspiration' };

  LC.animerPersonnage = function (canvas, cle, lieu, variante, expr, options) {
    const P = LC.PERSONNAGES[cle], opt = Object.assign({ fps: 4, intervalleSpeciale: 35000 }, options || {});
    const yeuxVisibles = P.groupe !== 'Figurants';
    const etat = { souffle: 0, cligne: 0, regard: 0, bas: false, vent: 0, reflet: null, expr: null, forceSouffle: null };
    let image = 0, enCours = false, arrete = false, dernierDessin = '';
    const minuteurs = [];
    const plusTard = (fn, ms) => { const t = setTimeout(() => { if (!arrete) fn(); }, ms); minuteurs.push(t); };
    const dessiner = () => {
      if (arrete) return;
      const cleEtat = JSON.stringify(etat) + expr + (LC.masqueScene ? 'm' : '');
      if (cleEtat === dernierDessin) return;               // ne redessine que si quelque chose a changé
      dernierDessin = cleEtat;
      LC._cleDessin = cle;
      try { P.dessiner(canvas, lieu, variante, etat.expr || expr, etat); } finally { LC._cleDessin = null; }
    };
    const CYCLE = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0];
    const boucle = setInterval(() => {
      if (arrete) return;
      image++;
      etat.souffle = etat.forceSouffle != null ? etat.forceSouffle : CYCLE[image % CYCLE.length];
      dessiner();
    }, 1000 / opt.fps);
    function cligner() {
      if (enCours) return planifier();
      let t = 0;
      [[1, 60], [2, 90], [1, 60], [0, 0]].forEach(([c, d]) => { plusTard(() => { etat.cligne = c; dessiner(); }, t); t += d; });
      if (Math.random() < 0.15) plusTard(cligner, t + 160); else planifier(t);
    }
    function planifier(apres = 0) { plusTard(cligner, apres + 2500 + Math.random() * 3500); }
    if (yeuxVisibles) planifier();
    function jouer(nom) {
      if (enCours || !SEQ[nom]) return;
      enCours = true;
      let t = 0;
      SEQ[nom].forEach(([chgt, d]) => { plusTard(() => { Object.assign(etat, chgt); if (chgt.forceSouffle != null) etat.souffle = chgt.forceSouffle; dessiner(); }, t); t += d; });
      plusTard(() => { enCours = false; }, t + 50);
    }
    let derniere = null;
    function speciale() {
      const liste = (P.speciales || []).filter(n => n !== derniere || P.speciales.length === 1);
      if (liste.length) { derniere = liste[Math.floor(Math.random() * liste.length)]; jouer(derniere); }
      plusTard(speciale, opt.intervalleSpeciale);
    }
    plusTard(speciale, opt.intervalleSpeciale);
    dessiner();
    function auHasard() {
      const liste = (P.speciales || []).filter(n => n !== derniere || P.speciales.length === 1);
      if (liste.length && !enCours) { derniere = liste[Math.floor(Math.random() * liste.length)]; jouer(derniere); }
    }
    return { jouer, auHasard, expression(e) { expr = e; dessiner(); }, stop() { arrete = true; clearInterval(boucle); minuteurs.forEach(clearTimeout); } };
  };
})();
