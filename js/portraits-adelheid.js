/* La Colonie — portrait d'Adelheid Stein (référence validée : tests-de-style/04-adelheid-reference.html).
   look : 'infiltree' (tresse couronne, robe de tutrice) ou 'colonie' (carré, casquette, uniforme).
   expr : une des expressions ci-dessous. Adelheid ne surréagit jamais : tout passe par les paupières,
   les sourcils, la bouche et l'ombre. */
(function () {
  const LC = window.LA_COLONIE;

  // Réglages de chaque expression.
  // couvre : rangées d'iris cachées par la paupière ; sInt/sExt : décalage des sourcils (côté intérieur / extérieur, + = plus bas)
  // sTous : décalage de tout le sourcil ; reflet : lueur de vie dans l'iris ; cerne : 0 aucun, 1 léger, 2 marqué
  // bouche : forme de la bouche ; ombre : assombrissement du visage (1 = aucun) ; large : yeux un peu plus ouverts
  const EXPR = {
    neutre:  { nom: 'Neutre',            couvre: 0, sInt: 0,  sExt: 0, sTous: 0,  reflet: false, cerne: 1, bouche: 'neutre', ombre: 1 },
    colere:  { nom: 'Colère froide',     couvre: 1, sInt: 1,  sExt: 0, sTous: 0,  reflet: false, cerne: 1, bouche: 'serree', ombre: 0.8 },
    facade:  { nom: 'Sourire de façade', couvre: 0, sInt: 0,  sExt: 0, sTous: 0,  reflet: false, cerne: 1, bouche: 'facade', ombre: 1 },
    joie:    { nom: 'Joie sincère',      couvre: 0, sInt: 0,  sExt: 1, sTous: 0,  reflet: true,  cerne: 0, bouche: 'douce',  ombre: 1 },
    triste:  { nom: 'Tristesse',         couvre: 1, sInt: -1, sExt: 0, sTous: 0,  reflet: false, cerne: 2, bouche: 'triste', ombre: 0.93 },
    surprise:{ nom: 'Surprise contenue', couvre: 0, sInt: 0,  sExt: 0, sTous: -1, reflet: true,  cerne: 1, bouche: 'neutre', ombre: 1, large: true },
    mepris:  { nom: 'Mépris',            couvre: 1, sInt: 0,  sExt: 0, sTous: 0,  reflet: false, cerne: 1, bouche: 'mepris', ombre: 0.95, cote: 1 },
    fatigue: { nom: 'Épuisement',        couvre: 1, sInt: 0,  sExt: 1, sTous: 0,  reflet: false, cerne: 2, bouche: 'neutre', ombre: 0.9, terne: true }
  };
  LC.EXPRESSIONS_ADELHEID = Object.keys(EXPR).map(k => ({ cle: k, nom: EXPR[k].nom }));

  const assombrir = (hex, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.substr(i, 2), 16) * (i === 5 ? Math.min(1, f + 0.05) : i === 1 ? f - 0.02 : f)).toString(16).padStart(2, '0')).join('');

// anim (facultatif) : état d'une image d'animation, voir LC.animerAdelheid plus bas.
LC.dessinerAdelheid = function (canvas, look, lieu, expr, anim) {
  const colonie = look === 'colonie';
  const X = EXPR[expr] || EXPR.neutre;
  const A = anim || {};
  const C = {
    out: '#0a090e',
    skinL: colonie ? '#f9ede5' : '#ecd9cf', skin: colonie ? '#f0dcd1' : '#e2cabe', skinS: colonie ? '#d9bbae' : '#bf9e92', skinD: colonie ? '#b9968a' : '#8f736c',
    visorShade1: '#7f6660', visorShade2: '#a68a80',
    hair: '#121019', hairM: colonie ? '#1d2030' : '#221d2f',
    hairH: colonie ? '#2f3650' : '#3a3352', hairL: colonie ? '#4d5779' : '#5f5486',
    irisD: colonie ? '#6a40b4' : '#3a1d68', iris: colonie ? '#9a6ee6' : '#6c42b6',
    irisM: colonie ? '#c4a1ff' : '#9467da', irisL: colonie ? '#ece0ff' : '#bf9cf6',
    glow: '#6c4f9c', under: colonie ? '#977b73' : '#d6bcb0', pupil: '#14091f', white: '#ffffff',
    sclera: colonie ? '#5f5266' : '#ece5ea', lash: '#0c0911', brow: '#211a2b',
    lip: '#b07580', lipD: '#8f5c66',
    dress: colonie ? '#1a1922' : '#16151d', dressH: colonie ? '#2a2834' : '#24222d', dressS: '#0f0e14',
    silver: '#a3a9bc', silverD: '#6d7286', silverL: '#e0e4ec',
    shirt: '#e4e6ec', shirtS: '#b3b7c4', tie: '#0e0d13',
    cap: '#121117', capH: '#25232f', capL: '#3d3b4c', visor: '#0b0a0f', visorH: '#4a4a5c'
  };
  const W = 96, H = 96;
  const g = LC.grille(); const { px, fig, set, get, ell } = g;

  LC.fond(g, lieu || (colonie ? 'colonie' : 'etude'));

  /* ================= CHEVEUX ARRIÈRE ================= */
  if (colonie) ell(48, 42, 21, 22, (x, y, nx) => nx > 0.5 && (x + y) % 3 === 0 ? C.hairM : C.hair);
  else ell(48, 41, 18.5, 20, () => C.hair);
  if (colonie) {
    for (let y = 40; y <= 67; y++) for (let x = 29; x <= 67; x++) set(x, y, (x > 60 && x % 4 === 0) ? C.hairM : C.hair);
  } else {
    for (let y = 46; y < 58; y++) for (let x = 33; x <= 63; x++) if (Math.abs(x - 48) <= 15 - (y - 46) * 0.6) set(x, y, C.hair);
  }

  /* ================= BUSTE ================= */
  for (let y = 80; y < H; y++) {
    const t = Math.min(1, (y - 80) / 9);
    const hw = 11 + t * 19;
    for (let x = Math.ceil(48 - hw); x <= Math.floor(47.99 + hw); x++) {
      let c = C.dress;
      if (x > 47 + hw - 5) c = C.dressH;
      if (x < 48 - hw + 4) c = C.dressS;
      set(x, y, c);
    }
  }
  for (let y = 64; y < 80; y++) for (let x = (colonie ? 42 : 43); x <= (colonie ? 53 : 52); x++) {
    let c = C.skin;
    if (x < 45) c = C.skinS;
    if (y < 70 && x < 51) c = C.skinS;
    if (y < 67) c = C.skinD;
    set(x, y, c);
  }

  if (!colonie) {
    for (let y = 72; y < 82; y++) for (let x = 39; x <= 56; x++) {
      let c = y === 72 ? C.silver : (x > 53 ? C.dressH : C.dress);
      if (y === 72 && x % 3 === 0) c = C.silverL;
      set(x, y, c);
    }
    for (let x = 40; x <= 56; x += 2) set(x, 75, C.silver);
    for (let i = 0; i < 6; i++) { set(23 + i * 3, 90 + (i % 2), C.silver); set(58 + i * 3, 90 + ((i + 1) % 2), C.silver); }
    for (let y = 84; y < H; y += 3) { set(47, y, C.silverL); set(48, y + 1, C.silver); }
  } else {
    for (let y = 72; y < 80; y++) for (let x = 38; x <= 57; x++) set(x, y, x > 54 ? C.dressH : C.dress);
    for (let y = 73; y < H; y++) {
      const open = 7.5 - (y - 73) * 0.42;
      if (open <= 0) continue;
      for (let x = Math.ceil(48 - open); x <= Math.floor(47.99 + open); x++) {
        let c = C.shirt;
        if (Math.abs(x - 48) <= 1.5 && y > 76) c = C.tie;
        if (y >= 75 && y <= 77 && Math.abs(x - 48) <= 2) c = C.tie;
        if (x < 46 && y > 78 && c === C.shirt) c = C.shirtS;
        set(x, y, c);
      }
      set(48 - open - 1, y, '#2e2c3a'); set(48 + open, y, '#34323f');
    }
    for (let k = 0; k < 4; k++) { set(42 + k, 73 + k, C.shirt); set(54 - k, 73 + k, C.shirt); set(42 + k, 74 + k, C.shirtS); }
    const tab = (x0) => {
      for (let y = 78; y <= 84; y++) for (let x = x0; x <= x0 + 5; x++) {
        const edge = y === 78 || y === 84 || x === x0 || x === x0 + 5;
        set(x, y, edge ? C.silverD : '#0b0a0f');
      }
      for (let x = x0 + 1; x <= x0 + 4; x++) set(x, 81, C.silver);
      set(x0 + 2, 80, C.silverL); set(x0 + 3, 82, C.silverD);
    };
    tab(33); tab(58);
    for (let y = 84; y <= 86; y++) for (let x = 20; x <= 29; x++) set(x, y + Math.round((29 - x) * 0.15), (x + y) % 2 ? C.silver : C.silverD);
    for (let y = 84; y <= 86; y++) for (let x = 67; x <= 76; x++) set(x, y + Math.round((x - 67) * 0.15), (x + y) % 2 ? C.silverL : C.silver);
    set(42, 90, C.silver); set(54, 90, C.silverL);
  }

  if (!colonie) {
    ell(31, 51, 1.6, 3.5, (x, y, nx) => nx < -0.2 ? C.skinD : C.skinS);
    ell(65, 51, 1.6, 3.5, (x, y, nx) => nx > 0.2 ? C.skinS : C.skinS);
  }

  /* ================= VISAGE ================= */
  const top = 30, chin = 71, cheekY = 50;
  const hw = y => {
    if (y < top || y > chin) return -1;
    if (y <= cheekY) { const d = (y - cheekY) / (cheekY - top + 2); return 16.5 * Math.sqrt(Math.max(0, 1 - d * d)); }
    const t = (y - cheekY) / (chin - cheekY);
    return 4.5 + 12 * (1 - Math.pow(t, 1.6));
  };
  for (let y = top; y <= chin; y++) {
    const w = hw(y);
    for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
      const e = x - (48 - w);
      let c = C.skin;
      if (colonie) { if (e < 3.5) c = C.skinS; if (e < 1.2) c = C.skinD; }
      else {
        if (e < 5 || (y > 66 && x < 46)) c = C.skinS;
        if (e < 1.6) c = C.skinD;
        if (x > 48 + w - 3 && y < 56) c = C.skinL;
      }
      set(x, y, c);
    }
  }
  if (colonie) [[34, 56], [35, 57], [35, 58], [62, 56]].forEach(([x, y]) => set(x, y, C.skinS));
  else [[36, 57], [37, 58], [38, 59], [60, 57]].forEach(([x, y]) => set(x, y, C.skinS));

  /* ================= TRAITS : regard froid ================= */
  const y0 = 48, eyeL = 40, eyeR = 56;
  const underC = X.cerne === 2 ? (colonie ? '#7f655e' : '#c2a497') : C.under;
  function oeil(ex, side) {
    // sourcils (cachés par la frange en uniforme)
    if (!colonie) {
      for (let x = ex - 4; x <= ex + 4; x++) {
        const pos = side * (x - ex);                       // < 0 : côté intérieur
        let dy = X.sTous;
        if (pos < -1) dy += X.sInt;
        if (pos > 1) dy += X.sExt;
        set(x, y0 - 5 + dy, C.brow);
        if (X.sInt > 0 && pos < -2) set(x, y0 - 5 + dy - 1, C.brow);   // sourcil plus épais, froncé
      }
    }
    const haut = X.large ? y0 - 1 : y0;                    // ligne de la paupière supérieure
    // paupière supérieure et cils
    for (let x = ex - 4; x <= ex + 4; x++) set(x, haut, C.lash);
    for (let x = ex - 3; x <= ex + (colonie ? 4 : 3); x++) set(x, haut - 1, C.lash);
    if (colonie) {
      for (let k = 1; k <= 4; k++) if (k % 2 === 0) set(ex + side * k, haut - 2, C.lash);
      set(ex + side * 5, haut - 1, C.lash); set(ex + side * 6, haut - 1, C.lash);
      set(ex + side * 6, haut - 2, C.lash); set(ex + side * 7, haut - 2, C.lash);
    } else set(ex + side * 5, haut - 1, C.lash);
    // iris
    const rangs = X.large ? [C.irisD, C.iris, C.iris, colonie ? C.irisM : C.iris] : [C.irisD, C.iris, colonie ? C.irisM : C.iris];
    const ix = ex + Math.max(-1, Math.min(1, (X.cote || 0) + (A.regard || 0)));   // regard de côté
    for (let y = haut + 1; y <= haut + (X.large ? 3 : 2); y++) for (let x = ex - 3; x <= ex + 3; x++) set(x, y, C.sclera);
    rangs.forEach((c, r) => {
      const y = haut + 1 + r, w = r === rangs.length - 1 ? 1 : 2;
      for (let x = ix - w; x <= ix + w; x++) set(x, y, X.terne && r > 0 ? C.irisD : c);
    });
    const yp = X.large ? haut + 2 : y0 + 2;
    set(ix, yp, C.pupil);
    if (X.reflet) set(ix - 1, yp, colonie ? C.irisL : C.white);
    // paupière qui descend (colère, tristesse, mépris, fatigue)
    let couvre = X.couvre + (A.bas ? 1 : 0) + (A.cligne === 1 ? 1 : 0);
    const peauPaupiere = colonie ? '#5a4740' : C.skinS;
    if (A.cligne === 2) {
      // œil fermé : paupière pleine, cils vers le bas
      const lisse = colonie ? '#5a4740' : C.skin;
      for (let y = haut - 2; y <= y0 + 3; y++) for (let x = ex - 4; x <= ex + 4; x++) {
        if (y === y0 - 5 && !colonie) continue;                       // garder le sourcil
        if (get(x, y) === C.lash || y >= haut) set(x, y, y <= haut ? peauPaupiere : lisse);
      }
      for (let x = ex - 3; x <= ex + 3; x++) set(x, y0 + 2, C.lash);
      set(ex - 4, y0 + 1, C.lash); set(ex + 4, y0 + 1, C.lash);
      if (colonie) { set(ex + side * 3, y0 + 3, C.lash); set(ex + side * 1, y0 + 3, C.lash); }
      couvre = 0;
    }
    couvre = Math.min(couvre, 2);
    for (let k = 0; k < couvre; k++) for (let x = ex - 3; x <= ex + 3; x++) set(x, haut + 1 + k, k === couvre - 1 ? C.lash : peauPaupiere);
    // paupière inférieure plate
    for (let x = ex - 3; x <= ex + 3; x++) set(x, y0 + 4, C.skinS);
    if (!X.large) { set(ex - 2, y0 + 3, C.skinS); set(ex + 2, y0 + 3, C.skinS); }
    if (colonie) set(ex + side * 4, y0 + 4, C.lash);
    // cernes
    if (X.cerne >= 1) { set(ex - 1, y0 + 5, underC); set(ex + 1, y0 + 5, underC); }
    if (X.cerne >= 2) { set(ex, y0 + 5, underC); set(ex - 2, y0 + 5, underC); set(ex + 2, y0 + 5, underC); }
  }
  oeil(eyeL, -1); oeil(eyeR, 1);

  // nez
  set(49, 56, C.skinS); set(49, 57, C.skinS); set(48, 59, C.skinD); set(50, 59, C.skinS);
  if (!colonie) set(48, 56, C.skinL);
  // bouche : toujours fermée
  const levreD = C.lipD, levre = C.lip;
  switch (X.bouche) {
    case 'serree':   // lèvres pincées, plus sombres
      for (let x = 45; x <= 51; x++) set(x, 63, (x === 45 || x === 51) ? C.skinD : '#6e4450');
      for (let x = 47; x <= 49; x++) set(x, 64, C.skinS);
      for (let x = 47; x <= 49; x++) set(x, 66, C.skinS);
      break;
    case 'facade':   // coins relevés, les yeux ne suivent pas
      for (let x = 46; x <= 50; x++) set(x, 63, levreD);
      set(45, 62, levreD); set(51, 62, levreD);
      for (let x = 47; x <= 49; x++) set(x, 64, levre);
      break;
    case 'douce':    // l'ombre d'un sourire
      for (let x = 45; x <= 51; x++) set(x, 63, (x === 45 || x === 51) ? C.skinS : levreD);
      set(45, 62, C.skinS); set(51, 62, C.skinS);
      for (let x = 47; x <= 49; x++) set(x, 64, '#c48890');
      break;
    case 'triste':   // coins qui tombent à peine
      for (let x = 46; x <= 50; x++) set(x, 63, levreD);
      set(45, 64, C.skinD); set(51, 64, C.skinD);
      for (let x = 47; x <= 49; x++) set(x, 64, levre);
      break;
    case 'mepris':   // un coin plus bas que l'autre
      for (let x = 45; x <= 50; x++) set(x, 63, x === 45 ? C.skinS : levreD);
      set(51, 64, C.skinD);
      for (let x = 47; x <= 48; x++) set(x, 64, levre);
      break;
    default:
      for (let x = 45; x <= 51; x++) set(x, 63, (x === 45 || x === 51) ? C.skinS : levreD);
      for (let x = 47; x <= 49; x++) set(x, 64, levre);
  }
  set(48, 66, C.skinS);

  if (colonie) {
    const skins = [C.skin, C.skinS, C.skinL, C.skinD];
    for (let y = top; y <= 56; y++) for (let x = 28; x <= 68; x++)
      if (skins.includes(get(x, y))) set(x, y, y < 46 ? C.visorShade1 : (y < 54 ? C.visorShade2 : C.skinD));
    for (const ex of [eyeL, eyeR]) { set(ex - 3, y0 + 2, C.glow); set(ex + 3, y0 + 2, C.glow); }
  }
  if (X.ombre < 1) {
    const peau = new Set([C.skin, C.skinS, C.skinL, C.skinD, C.visorShade1, C.visorShade2, C.under, underC, C.lip, C.lipD]);
    for (let y = top; y <= chin; y++) for (let x = 28; x <= 68; x++) {
      const c = get(x, y);
      if (peau.has(c)) set(x, y, assombrir(c, X.ombre + (1 - X.ombre) * Math.max(0, Math.min(1, (y - 50) / 22)) * 0.6));
    }
  }

  /* ================= CHEVEUX AVANT ================= */
  if (!colonie) {
    // cheveux lisses tirés vers l'arrière, raie au milieu
    const hairline = x => 33 + Math.pow(Math.abs(x - 48) / 16, 2) * 7;
    for (let x = 29; x <= 67; x++) {
      const hl = hairline(x);
      for (let y = 21; y < hl; y++) {
        if (Math.pow((x - 48) / 19.5, 2) + Math.pow((y - 41) / 20.5, 2) > 1) continue;
        let c = C.hair;
        const ring = Math.round(Math.hypot(x - 48, (y - 46) * 1.15));
        if (ring % 5 === 0) c = x > 48 ? C.hairH : C.hairM;     // mèches qui suivent le crâne
        if (x === 48 && y > 26) c = C.hairM;                    // raie
        set(x, y, c);
      }
      for (let k = 0; k < 2; k++) {                              // ombre des cheveux sur le front
        const hy = Math.ceil(hl) + k, c0 = get(x, hy);
        if (c0 === C.skin || c0 === C.skinL) set(x, hy, C.skinS);
      }
    }
    for (let y = 36; y <= 48; y++) { set(30, y, C.hair); set(31, y, C.hair); set(65, y, C.hairM); set(66, y, C.hair); }
    // tresse couronne fine posée haut sur la tête
    const arcPt = a => [48 + 19.5 * Math.cos(a), 46 - 24.5 * Math.sin(a)];
    const a0 = Math.PI + 0.06, a1 = -0.06;
    for (let a = a0; a >= a1; a -= 0.01) {
      const [cx, cy] = arcPt(a), nx = Math.cos(a), ny = -Math.sin(a);
      for (let k = -3; k <= 3; k++) set(cx + nx * k, cy + ny * k, C.hair);
    }
    let i = 0;
    for (let a = a0; a >= a1; a -= 0.125, i++) {
      const [cx, cy] = arcPt(a);
      const tx = Math.sin(a), ty = Math.cos(a), tilt = (i % 2 ? 0.65 : -0.65);
      const ux = tx * Math.cos(tilt) - ty * Math.sin(tilt), uy = tx * Math.sin(tilt) + ty * Math.cos(tilt);
      const vx = -uy, vy = ux, A = 4.3, B = 2.3;
      for (let y = Math.floor(cy - 6); y <= cy + 6; y++) for (let x = Math.floor(cx - 6); x <= cx + 6; x++) {
        const dx = x - cx, dy = y - cy;
        const u = (dx * ux + dy * uy) / A, v = (dx * vx + dy * vy) / B, r = u * u + v * v;
        if (r > 1) continue;
        let c = C.hairM;
        if (v < -0.1) c = C.hairH;
        if (v < -0.5 && u > -0.3 && u < 0.5) c = C.hairL;
        if (r > 0.7 && v > 0) c = C.hair;
        set(x, y, c);
      }
    }
    // deux mèches fines qui tombent le long des joues
    for (let y = 35; y <= 70; y++) {
      const t = (y - 35) / 35, bow = Math.sin(t * Math.PI) * 2.2;
      const vent = (A.meche || 0) * Math.max(0, t - 0.35) * 1.6;      // brise qui fait bouger le bas des mèches
      set(34 - bow + t * 2.2 - vent, y, y % 5 === 0 ? C.hairH : C.hair);
      set(62 + bow - t * 2.2 - vent, y, y % 5 === 2 ? C.hairL : C.hairH);
      if (t < 0.3) { set(35 - bow, y, C.hair); set(61 + bow, y, C.hairH); }
    }
    set(37.2 - (A.meche || 0) * 1.0, 71, C.hair); set(58.8 - (A.meche || 0) * 1.0, 71, C.hairH);
  } else {
    for (let x = 29; x <= 67; x++) {
      const bottom = 44 + ((x % 3 === 0) ? 1 : 0) + (Math.abs(x - 48) > 13 ? 1 : 0);
      for (let y = 30; y < bottom; y++) set(x, y, (x % 4 === 0 && y > 38) ? C.hairM : C.hair);
    }
    for (let y = 40; y <= 67; y++) {
      const inner = 33 + (y > 56 ? (y - 56) * 0.55 : 0);
      for (let x = 29; x <= inner; x++) set(x, y, (x === Math.floor(inner) && y % 3 === 0) ? C.hairM : C.hair);
      for (let x = 96 - inner - 1; x <= 67; x++) {
        let c = C.hair;
        if (x % 4 === 1 && y > 44 && y < 64) c = C.hairH;
        if (x % 4 === 1 && y > 48 && y < 56) c = C.hairL;
        set(x, y, c);
      }
    }
    for (let x = 29; x <= 67; x++) if (get(x, 67) === C.hair || get(x, 67) === C.hairH) set(x, 68, C.hair);

    ell(48, 24, 25, 9, (x, y, nx, ny) => (ny < -0.6 || (nx > 0.55 && ny < 0.2)) ? C.capH : C.cap);
    for (let x = 30; x <= 66; x++) if ((x * 3) % 7 === 0) set(x, 16, C.capL);
    const wing = [[0,0],[1,0],[2,0],[3,1],[4,1],[5,1],[6,2],[2,1],[3,2],[4,2],[5,3],[1,1],[2,2]];
    wing.forEach(([dx, dy]) => { set(46 - dx, 19 + dy, dx % 2 ? C.silver : C.silverL); set(50 + dx, 19 + dy, dx % 2 ? C.silver : C.silverL); });
    set(48, 19, C.silverL); set(47, 20, C.silver); set(49, 20, C.silver); set(48, 21, C.silver); set(48, 20, '#8a2c3a');
    for (let y = 29; y <= 31; y++) for (let x = 25; x <= 71; x++) set(x, y, (x + y) % 3 === 0 ? C.silverD : ((x + y) % 3 === 1 ? C.silver : C.silverL));
    for (let y = 32; y <= 36; y++) {
      const vw = [21, 22, 22, 20, 16][y - 32];
      for (let x = Math.ceil(48 - vw); x <= Math.floor(48 + vw); x++) set(x, y, C.visor);
    }
    for (let x = 38; x <= 60; x++) if (x % 2 === 0) set(x, 33, C.visorH);
    set(61, 34, C.visorH); set(62, 34, C.visorH);
  }

  /* ================= MAIN (épousseter le vêtement) ================= */
  if (A.main != null) {
    const hx = Math.round(A.main), hy = 83;
    const peauMain = colonie ? '#2e2c38' : C.skin, ombreMain = colonie ? '#1c1a24' : C.skinS, refletMain = colonie ? '#55526a' : C.skinL;
    const manche = colonie ? C.dressH : C.dress;
    const forme = [[2, 6], [1, 8], [0, 9], [0, 9], [1, 7]];          // main à plat, doigts vers la gauche
    const yH = r => hy - 2 + r;
    // contour sombre autour de la main et de la manche
    forme.forEach(([d, n], r) => { for (let k = -1; k <= n; k++) for (let dy = -1; dy <= 1; dy++) set(hx + d + k, yH(r) + dy, C.out); });
    for (let y = hy - 3; y <= hy + 3; y++) for (let x = hx + 8; x <= hx + 22; x++) set(x, y, C.out);
    forme.forEach(([d, n], r) => { for (let k = 0; k < n; k++) set(hx + d + k, yH(r), r >= 3 ? ombreMain : (r <= 1 && k > 1 ? refletMain : peauMain)); });
    for (let y = hy - 2; y <= hy + 2; y++) for (let x = hx + 9; x <= hx + 22; x++) set(x, y, y === hy - 2 ? C.dressH : manche);
    for (let y = hy - 2; y <= hy + 2; y++) set(hx + 9, y, colonie ? C.silverD : C.silver);   // bord de la manche
  }

  g.contour(C.out);

  /* ================= RESPIRATION : le buste monte d'un pixel ================= */
  if (A.souffle) {
    const fond = LC.grille(); LC.fond(fond, lieu || (colonie ? 'colonie' : 'etude'));
    const src = px.map(r => r.slice()), fsrc = fig.map(r => r.slice());
    for (let y = 79; y < H - 1; y++) for (let x = 0; x < W; x++) {
      if (fsrc[y + 1][x]) { px[y][x] = src[y + 1][x]; fig[y][x] = true; }
      else if (fsrc[y][x]) { px[y][x] = fond.px[y][x]; fig[y][x] = false; }
    }
  }

  /* ================= POUSSIÈRE ================= */
  (A.poussiere || []).forEach(p => { const y = Math.round(p.y), x = Math.round(p.x); if (px[y] && x >= 0 && x < W) px[y][x] = p.v ? '#e6e1ea' : '#a7a1b2'; });

  g.rendu(canvas);
};

/* ================= ANIMATION ================= */
// 4 images par seconde : respiration et clignements en continu ; toutes les 35 s, une petite animation au hasard.
// Renvoie { stop(), jouer(nom) }. Seul le personnage bouge : le décor est redessiné identique.
LC.SPECIALES_ADELHEID = ['regard', 'baisse', 'poussiere', 'soupir', 'meche'];
LC.animerAdelheid = function (canvas, look, lieu, expr, options) {
  const opt = Object.assign({ fps: 4, intervalleSpeciale: 35000 }, options || {});
  const etat = { souffle: 0, cligne: 0, regard: 0, bas: false, meche: 0, main: null, poussiere: [] };
  let image = 0, enCours = false, arrete = false;
  const minuteurs = [];
  const plus_tard = (fn, ms) => { const t = setTimeout(() => { if (!arrete) fn(); }, ms); minuteurs.push(t); return t; };
  const dessiner = () => { if (!arrete) LC.dessinerAdelheid(canvas, look, lieu, expr, etat); };

  // respiration : cycle de 4 s (16 images)
  const CYCLE = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0];
  const boucle = setInterval(() => {
    if (arrete) return;
    image++;
    if (etat.forceSouffle == null) etat.souffle = CYCLE[image % CYCLE.length];
    // la poussière retombe et s'efface
    etat.poussiere = etat.poussiere.map(p => ({ x: p.x + p.vx, y: p.y + 1, v: p.v, vie: p.vie - 1, vx: p.vx })).filter(p => p.vie > 0);
    dessiner();
  }, 1000 / opt.fps);

  // clignements : toutes les 2,5 à 6 s, parfois deux de suite
  function cligner() {
    if (enCours) return planifierClignement();
    const seq = [[1, 60], [2, 90], [1, 60], [0, 0]];
    let t = 0;
    seq.forEach(([c, d]) => { plus_tard(() => { etat.cligne = c; dessiner(); }, t); t += d; });
    if (Math.random() < 0.15) plus_tard(cligner, t + 160); else planifierClignement(t);
  }
  function planifierClignement(apres = 0) { plus_tard(cligner, apres + 2500 + Math.random() * 3500); }
  planifierClignement();

  // animations spéciales
  const SEQ = {
    regard: [[{ regard: -1 }, 900], [{ regard: 0 }, 300], [{ regard: 1 }, 1100], [{ regard: 0 }, 0]],
    baisse: [[{ bas: true }, 1600], [{ bas: false }, 0]],
    soupir: [[{ cligne: 2, forceSouffle: 1, souffle: 1 }, 900], [{ cligne: 2, forceSouffle: 0, souffle: 0 }, 700], [{ cligne: 0, forceSouffle: null }, 0]],
    meche: [[{ meche: 1 }, 350], [{ meche: 2 }, 600], [{ meche: 1 }, 350], [{ meche: 0 }, 0]],
    poussiere: (() => {
      const pas = [];
      pas.push([{ bas: true }, 400]);
      for (let x = 74; x >= 40; x -= 6) pas.push([{ main: x, souffle_poussiere: x }, 250]);
      pas.push([{ main: null }, 500], [{ bas: false }, 0]);
      return pas;
    })()
  };
  function jouer(nom) {
    if (enCours || !SEQ[nom]) return;
    if (nom === 'meche' && look === 'colonie') nom = 'regard';
    enCours = true;
    let t = 0;
    SEQ[nom].forEach(([chgt, d]) => {
      plus_tard(() => {
        Object.assign(etat, chgt);
        if (chgt.souffle_poussiere != null) {
          for (let k = 0; k < 4; k++) etat.poussiere.push({ x: chgt.souffle_poussiere - 2 - k * 2, y: 81 + (k % 3), vx: -0.7 - Math.random() * 0.7, v: k % 2 === 0, vie: 3 + (k % 3) });
        }
        dessiner();
      }, t);
      t += d;
    });
    plus_tard(() => { enCours = false; }, t + 50);
  }
  let derniere = null;
  function speciale() {
    const choix = LC.SPECIALES_ADELHEID.filter(n => n !== derniere && !(n === 'meche' && look === 'colonie'));
    derniere = choix[Math.floor(Math.random() * choix.length)];
    jouer(derniere);
    plus_tard(speciale, opt.intervalleSpeciale);
  }
  plus_tard(speciale, opt.intervalleSpeciale);

  dessiner();
  return {
    jouer,
    stop() { arrete = true; clearInterval(boucle); minuteurs.forEach(clearTimeout); }
  };
};
})();
