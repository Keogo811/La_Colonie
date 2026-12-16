/* La Colonie — Adelheid sur l'écran titre, en plan rapproché, de trois quarts.
   Corps tourné vers la gauche (vers le menu), visage dans l'ombre de la visière : seuls le bas du visage
   et les yeux violets ressortent. Uniforme de la Colonie, fusil dans le dos (bretelle sur l'épaule).
   Le regard se déplace (vers le joueur surtout, vers le menu, devant elle), elle cligne, elle respire.
   Grille 120 × 180, affichée à l'échelle 4 ; coupée à mi-cuisse. */
(function () {
  const LC = window.LA_COLONIE;
  const W = 120, H = 180;

  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const C = {
    veste: '#17161d', vesteL: '#24222c', vesteS: '#0d0c11', vesteSS: '#08070b', reflet: '#34323f',
    peauL: '#d3b6ab', peau: '#b4958b', peauS: '#866963', peauSS: '#5c4743',
    orbite: '#2c2224', ombreVis: '#3d3031', ombreVis2: '#5a4642',
    levre: '#8f5560', levreL: '#ad6c77',
    cheveu: '#0e0c13', cheveuH: '#262a3e', cheveuL: '#3a4160',
    argent: '#b9bece', argentD: '#717689', argentDD: '#43464f',
    chemise: '#cfd2d9', chemiseS: '#8c8f99', cravate: '#0c0b10',
    cuir: '#2a2019', cuirL: '#45362a', metal: '#30333b', metalL: '#666b7a',
    gemme: '#9a6ee6'
  };

  function construire(oy) {
    const px = new Array(W * H).fill(null);
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H && c) px[y * W + x] = c; };
    const get = (x, y) => (x >= 0 && y >= 0 && x < W && y < H) ? px[y * W + x] : null;
    // remplissage de polygone ligne par ligne (bords nets, pas d'anticrénelage)
    const poly = (pts, fn) => {
      const ys = pts.map(p => p[1]);
      for (let y = Math.floor(Math.min(...ys)); y <= Math.ceil(Math.max(...ys)); y++) {
        const yc = y + 0.5, xs = [];
        for (let i = 0; i < pts.length; i++) {
          const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length];
          if ((y0 <= yc && y1 > yc) || (y1 <= yc && y0 > yc)) xs.push(x0 + (yc - y0) * (x1 - x0) / (y1 - y0));
        }
        xs.sort((a, b) => a - b);
        for (let k = 0; k + 1 < xs.length; k += 2)
          for (let x = Math.ceil(xs[k] - 0.5); x <= Math.floor(xs[k + 1] - 0.5); x++) set(x, y, typeof fn === 'function' ? fn(x, y) : fn);
      }
    };
    const ligne = (x0, y0, x1, y1, ep, fn) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let i = 0; i <= n; i++) {
        const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n);
        for (let e = 0; e < ep; e++) set(x + e, y, typeof fn === 'function' ? fn(x + e, y, i / n) : fn);
      }
    };
    const T = pts => pts.map(([x, y]) => [x, y + oy]);   // la tête monte avec la respiration
    const S = (x, y, c) => set(x, y + oy, c);

    /* ---------- fusil dans le dos : le canon dépasse derrière l'épaule proche ---------- */
    ligne(93, 0, 99, 96, 3, (x, y) => x === 93 + Math.round(y * 6 / 96) ? C.metalL : C.metal);
    for (let y = 30; y < 34; y++) for (let x = 94; x < 99; x++) set(x, y, C.metal);

    /* ---------- cheveux, arrière (le carré dépasse derrière la nuque) ---------- */
    poly(T([[66, 40], [82, 40], [85, 52], [85, 68], [83, 79], [74, 80], [70, 72]]), C.cheveu);
    poly(T([[36, 42], [42, 42], [41, 56], [41, 70], [37, 74], [33, 70], [33, 54]]), C.cheveu);

    /* ---------- bras éloigné (à gauche de l'écran) ---------- */
    poly([[44, 92], [36, 96], [32, 106], [31, 126], [32, 152], [33, 180], [40, 180], [40, 150], [39, 126], [40, 108]],
      (x, y) => x <= 33 + (y > 150 ? 1 : 0) ? C.vesteL : x > 37 ? C.vesteS : C.veste);

    /* ---------- torse : veste cintrée, sans exagérer ---------- */
    poly([[44, 91], [54, 88], [66, 87], [80, 89], [92, 93], [94, 108], [93, 128], [90, 146], [88, 158], [90, 170], [92, 180],
          [41, 180], [42, 168], [41, 158], [42, 146], [41, 128], [40, 108]],
      (x, y) => {
        if (x < 46) return C.vesteL;
        if (x > 86) return C.vesteSS;
        if (x > 78) return C.vesteS;
        // léger modelé de la poitrine : une ombre courbe sous les poches
        if (y >= 123 && y <= 129 && x > 44 && x < 84 && Math.abs(y - (123 + Math.abs(x - 62) / 10)) < 0.8) return C.vesteS;
        return C.veste;
      });
    ligne(48, 130, 46, 164, 1, C.vesteS); ligne(76, 130, 79, 164, 1, C.vesteSS);   // pinces de la taille
    ligne(44, 150, 52, 160, 1, C.vesteS);

    /* ---------- bras proche ---------- */
    poly([[92, 93], [100, 96], [104, 104], [106, 126], [107, 152], [108, 180], [96, 180], [95, 150], [94, 128], [95, 110]],
      (x, y) => y < 100 && x < 101 ? C.reflet : (x > 104 || x < 97) ? C.vesteSS : C.vesteS);
    ligne(95, 112, 95, 180, 1, '#050407');

    /* ---------- cou ---------- */
    poly(T([[55, 73], [67, 71], [68, 88], [54, 89]]), (x, y) => y < 79 + oy ? C.peauSS : x < 58 ? C.peauS : C.peauSS);

    /* ---------- chemise, cravate ---------- */
    poly([[52, 86], [72, 85], [64, 112], [61, 112]], (x) => x > 64 ? C.chemiseS : C.chemise);
    poly([[59, 92], [64, 92], [63, 97], [60, 97]], C.cravate);
    poly([[60, 97], [63, 97], [64, 122], [61, 124], [59, 121]], C.cravate);
    set(61, 93, '#2a2833');

    /* ---------- revers ---------- */
    poly([[44, 91], [54, 87], [62, 113], [57, 120], [48, 106]], (x) => x < 48 ? C.vesteL : C.veste);
    ligne(54, 88, 61, 112, 1, C.reflet);
    poly([[70, 86], [86, 90], [83, 104], [66, 120], [63, 113]], C.vesteS);
    ligne(70, 87, 64, 112, 1, '#2b2935');
    // pattes de col : barrette d'argent de la Colonie
    const patte = (pts, b) => {
      poly(pts, C.argentD);
      poly(pts.map(([x, y], i) => [x + (i === 0 || i === 3 ? 1 : -1), y + (i < 2 ? 1 : -1)]), '#0a090d');
      ligne(b[0], b[1], b[2], b[3], 1, C.argent);
    };
    patte([[47, 93], [53, 90], [55, 98], [49, 101]], [49, 97, 53, 95]);
    patte([[75, 91], [83, 93], [82, 101], [74, 99]], [76, 96, 80, 97]);

    /* ---------- épaulettes ---------- */
    ligne(86, 90, 100, 97, 2, (x, y) => (x + y) % 2 ? C.argent : C.argentD);
    ligne(36, 96, 44, 92, 2, (x, y) => (x + y) % 2 ? C.argentD : C.argentDD);

    /* ---------- poches, boutons ---------- */
    poly([[46, 112], [56, 110], [56, 113], [46, 115]], C.vesteL); ligne(46, 115, 56, 113, 1, C.vesteSS); set(50, 114, C.argentD);
    poly([[68, 109], [80, 110], [80, 113], [68, 112]], C.vesteS); ligne(68, 112, 80, 113, 1, C.vesteSS); set(75, 112, C.argentDD);
    [[57, 132], [57, 147], [58, 162], [58, 176]].forEach(([x, y]) => { set(x, y, C.argentD); set(x + 1, y, C.argentDD); set(x, y - 1, C.argent); });

    /* ---------- bretelle du fusil ---------- */
    ligne(89, 90, 81, 180, 3, (x, y) => y % 9 === 0 ? C.cuirL : C.cuir);
    for (let y = 120; y < 124; y++) for (let x = 84; x < 88; x++) set(x, y, (x + y) % 2 ? C.metalL : C.metal);

    /* ---------- visage, de trois quarts ---------- */
    poly(T([[40, 46], [39, 54], [40, 60], [42, 66], [46, 72], [50, 76], [55, 77], [62, 75], [70, 70], [75, 63], [76, 54], [75, 46]]),
      (x, y) => {
        const yy = y - oy;
        const d = (x + yy) % 2;   // tramage pour adoucir le passage de l'ombre à la lumière
        if (yy <= 50) return C.orbite;
        if (yy <= 53) return '#3a2d2e';
        if (yy <= 57) return x < 52 ? C.ombreVis2 : C.ombreVis;
        if (yy <= 59) return d ? (x < 52 ? C.ombreVis2 : C.ombreVis) : (x < 56 ? C.peauS : C.peauSS);
        if (yy <= 61) return x < 56 ? (d ? C.peauS : C.peau) : C.peauSS;
        if (x < 52) return C.peauL;
        if (x < 63) return C.peau;
        if (x < 70) return C.peauS;
        return C.peauSS;
      });
    S(41, 61, C.peauS); S(42, 62, C.peau); S(66, 66, C.peauSS); S(67, 65, C.peauSS); S(65, 67, C.peauSS);
    // nez : arête dans l'ombre, pointe éclairée, ombre portée
    for (let y = 56; y <= 63; y++) S(50 - Math.floor((y - 56) / 3), y, y < 60 ? '#4d3c3a' : C.peauS);
    S(46, 64, C.peauL); S(47, 64, C.peauL); S(48, 65, C.peauS); S(47, 66, C.peauSS); S(48, 66, C.peauSS); S(49, 66, C.peauS);
    // bouche fermée, sans sourire
    for (let x = 46; x <= 55; x++) S(x, 69, x > 53 ? '#6e434b' : C.levre);
    for (let x = 47; x <= 54; x++) S(x, 70, x < 51 ? C.levreL : C.levre);
    S(48, 71, C.peauS); S(49, 71, C.peauS); S(50, 71, C.peauS); S(56, 70, C.peauSS);
    S(51, 75, C.peauS); S(52, 75, C.peauS);
    for (let x = 56; x < 70; x++) if (get(x, 74 + oy)) S(x, 74, C.peauSS);

    /* ---------- sourcils sévères ---------- */
    [[41, 50], [42, 50], [43, 50], [44, 51], [45, 51], [46, 51], [47, 52], [48, 52]].forEach(([x, y]) => S(x, y, '#120e12'));
    [[54, 52], [55, 51], [56, 51], [57, 51], [58, 50], [59, 50], [60, 50], [61, 50], [62, 50], [63, 50], [64, 51]].forEach(([x, y]) => S(x, y, '#120e12'));

    /* ---------- cheveux, devant : frange droite, carré à la mâchoire ---------- */
    poly(T([[39, 43], [76, 43], [76, 49], [68, 50], [58, 49], [48, 50], [40, 49]]), C.cheveu);
    poly(T([[72, 42], [82, 42], [83, 54], [83, 70], [80, 78], [74, 79], [73, 66], [74, 54]]), C.cheveu);
    poly(T([[34, 43], [41, 43], [40, 58], [41, 68], [43, 73], [37, 74], [34, 66], [33, 52]]), C.cheveu);
    for (let y = 50; y < 76; y += 3) { S(79, y, C.cheveuH); S(80, y + 1, C.cheveuH); }
    S(38, 60, C.cheveuH); S(38, 63, C.cheveuH); S(39, 66, C.cheveuL);

    /* ---------- casquette d'officier, de trois quarts ---------- */
    poly(T([[27, 30], [30, 20], [40, 11], [54, 6], [70, 7], [86, 12], [97, 21], [95, 30], [87, 35], [35, 37]]), (x, y) => {
      const yy = y - oy;
      if (x < 30 || yy - 6 < Math.abs(x - 56) / 9 + 1.2) return '#24222c';
      if (x > 84) return '#0b0a0e';
      return '#141318';
    });
    poly(T([[35, 35], [87, 32], [87, 40], [37, 43]]), (x) => x > 80 ? '#060508' : '#0d0c10');
    ligne(37, 40 + oy, 80, 37 + oy, 1, (x) => x % 3 === 0 ? C.argent : C.argentD);      // cordon tressé
    ligne(37, 41 + oy, 80, 38 + oy, 1, (x) => x % 3 === 1 ? C.argentD : C.argentDD);
    S(38, 40, C.argent); S(38, 41, C.argentD); S(79, 37, C.argentD);
    poly(T([[27, 44], [38, 41], [70, 42], [79, 44], [72, 48], [50, 50], [33, 49]]), '#08070b');   // visière
    ligne(28, 44 + oy, 46, 42 + oy, 1, '#4a4a5c'); ligne(47, 42 + oy, 66, 42 + oy, 1, '#26252f');
    // insigne : ailes d'argent, pierre violette
    [[44, 19], [45, 18], [46, 18], [47, 19], [48, 18], [49, 19], [53, 19], [54, 18], [55, 19], [56, 18], [57, 18], [58, 19],
     [46, 20], [47, 20], [48, 20], [54, 20], [55, 20], [56, 20]].forEach(([x, y]) => S(x, y, (x + y) % 2 ? C.argent : C.argentD));
    S(50, 18, C.argentD); S(51, 18, C.argentD); S(52, 18, C.argentD);
    S(50, 19, C.argentD); S(51, 19, C.gemme); S(52, 19, C.argentD);
    S(50, 20, C.argentDD); S(51, 20, C.argentD); S(52, 20, C.argentDD);
    ligne(32, 20 + oy, 46, 10 + oy, 1, '#33313d');

    /* ---------- liseré de lumière à gauche, puis l'ombre qui monte du bas et de la droite ---------- */
    const out = new Uint8ClampedArray(W * H * 4);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = px[y * W + x]; if (!c) continue;
      let [r, g, b] = hex(c);
      if (!get(x - 1, y) && y < 150) { r = r * 0.45 + 92 * 0.55; g = g * 0.45 + 88 * 0.55; b = b * 0.45 + 112 * 0.55; }
      const fy = y < 95 ? 1 : Math.max(0.18, 1 - (y - 95) / 110);
      const fx = x < 60 ? 1 : Math.max(0.55, 1 - (x - 60) / 120);
      const i = (y * W + x) * 4, f = fy * fx;
      out[i] = r * f; out[i + 1] = g * f; out[i + 2] = b * f; out[i + 3] = 255;
    }
    return new ImageData(out, W, H);
  }

  const cache = {};
  LC.dessinerAdelTitre = function (canvas, e) {
    e = e || {};
    const oy = e.souffle ? -1 : 0;
    if (canvas.width !== W) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext('2d');
    if (!cache[oy]) cache[oy] = construire(oy);
    ctx.putImageData(cache[oy], 0, 0);
    const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y + oy, w, h); };

    /* ---------- les yeux, seule chose vraiment visible sous la visière ---------- */
    const g = e.regard == null ? 1 : e.regard;   // 1 : vers le joueur ; -1 : vers le menu ; 0 : devant elle
    if (e.cligne) {
      R(42, 54, 6, 3, '#3a2d2e'); R(42, 56, 6, 1, '#08070a');
      R(55, 54, 9, 3, '#3a2d2e'); R(55, 56, 9, 1, '#08070a');
      return;
    }
    // blanc de l'œil, dans l'ombre
    R(42, 54, 6, 3, '#4a4052'); R(55, 54, 9, 3, '#4a4052');
    R(43, 57, 4, 1, '#2e2324'); R(56, 57, 7, 1, '#2e2324');   // paupière basse
    // halo violet autour des iris
    ctx.fillStyle = 'rgba(160,110,255,0.20)';
    ctx.fillRect(43 + g, 52 + oy, 4, 7); ctx.fillRect(57 + g, 52 + oy, 5, 7);
    ctx.fillStyle = 'rgba(160,110,255,0.10)';
    ctx.fillRect(41 + g, 51 + oy, 8, 9); ctx.fillRect(55 + g, 51 + oy, 9, 9);
    // iris (lointain : 2 de large ; proche : 3)
    R(44 + g, 54, 2, 3, '#8e5fe0'); R(44 + g, 56, 2, 1, '#5d3aa8'); R(44 + g, 54, 1, 1, '#efe4ff');
    R(58 + g, 54, 3, 3, '#a273f0'); R(59 + g, 55, 1, 1, '#1a0f2a'); R(58 + g, 56, 3, 1, '#6c45c0'); R(58 + g, 54, 1, 1, '#f4ecff'); R(60 + g, 54, 1, 1, '#c9a8ff');
    // cils : trait épais, paupière lourde qui coupe le haut de l'iris
    R(41, 53, 7, 1, '#08070a'); R(42, 54, 6, 1, 'rgba(8,7,10,0.55)'); R(41, 54, 1, 1, '#08070a');
    R(55, 53, 9, 1, '#08070a'); R(64, 52, 1, 2, '#08070a'); R(55, 54, 9, 1, 'rgba(8,7,10,0.55)');
  };

  // Anime le portrait tant que l'écran titre est visible. Renvoie une fonction d'arrêt.
  LC.animerAdelTitre = function (canvas) {
    if (canvas._arret) canvas._arret();
    const e = { regard: 1, cligne: false, souffle: false };
    const minuteurs = [];
    const plus_tard = (f, ms) => { minuteurs.push(setTimeout(f, ms)); if (minuteurs.length > 40) minuteurs.splice(0, 20); };
    const dessiner = () => { if (canvas.offsetParent !== null) LC.dessinerAdelTitre(canvas, e); };
    const cligner = () => { e.cligne = true; dessiner(); plus_tard(() => { e.cligne = false; dessiner(); }, 130); };
    const regarder = () => {
      // elle fixe surtout le joueur ; parfois le menu, parfois droit devant, jamais longtemps
      const v = e.regard !== 1 ? 1 : (Math.random() < 0.6 ? -1 : 0);
      if (Math.random() < 0.35) cligner();
      plus_tard(() => { e.regard = v; dessiner(); }, 150);
      plus_tard(regarder, v === 1 ? 3500 + Math.random() * 4000 : 1400 + Math.random() * 1600);
    };
    const clignements = () => { cligner(); plus_tard(clignements, 3500 + Math.random() * 4000); };
    const respirer = () => { e.souffle = !e.souffle; dessiner(); plus_tard(respirer, e.souffle ? 1600 : 2400); };
    LC.dessinerAdelTitre(canvas, e);
    plus_tard(regarder, 2500); plus_tard(clignements, 3000); plus_tard(respirer, 1300);
    canvas._arret = () => { minuteurs.forEach(clearTimeout); minuteurs.length = 0; canvas._arret = null; };
    return canvas._arret;
  };
})();
