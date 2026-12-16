/* La Colonie — Adelheid sur l'écran titre, en plan rapproché.
   La tête et le buste sont ceux du portrait du jeu (LC.dessinerAdelheid, uniforme, colère froide) ;
   le corps est dessiné dessous jusqu'à mi-cuisse. Une bande d'ombre couvre tout le visage, comme
   un rayon de soleil inversé : seuls les yeux violets en sortent. Fusil dans le dos.
   Le regard se déplace (vers le joueur, vers le menu), elle cligne, elle respire.
   Grille 120 × 180, cadrée en 96 × 144 et affichée à l'échelle 5. */
(function () {
  const LC = window.LA_COLONIE;
  const W = 120, H = 180;
  const OX = 24, OY = 6;          // position du portrait 80 × 80 du jeu dans la grille
  const EXPR = 'colere';
  const DX = 16, VW = 96, VH = 144;   // cadrage affiché : plan rapproché, coupé aux hanches

  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const C = {
    veste: '#1a1922', vesteL: '#2a2834', vesteS: '#0f0e14', vesteSS: '#0a090d',
    argent: '#a3a9bc', argentD: '#6d7286', argentL: '#e0e4ec',
    cuir: '#2a2019', cuirL: '#45362a', metal: '#30333b', metalL: '#666b7a',
    gant: '#0d0b0b', gantL: '#2e2622'
  };
  // couleurs des iris du portrait (uniforme) : elles seules restent hors de l'ombre
  const IRIS = new Set(['#6a40b4', '#9a6ee6', '#c4a1ff', '#ece0ff', '#14091f'].map(h => hex(h).join(',')));

  /* ---------- le corps, sous le buste du portrait ---------- */
  function corps() {
    const px = new Array(W * H).fill(null);
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H && c) px[y * W + x] = c; };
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
        for (let e = 0; e < ep; e++) set(x + e, y, typeof fn === 'function' ? fn(x + e, y) : fn);
      }
    };

    // fusil dans le dos : le canon dépasse derrière l'épaule droite (à droite de l'écran)
    ligne(97, 2, 90, 84, 3, (x, y) => x === 97 - Math.round((y - 2) * 7 / 82) ? C.metalL : C.metal);
    for (let y = 26; y < 30; y++) for (let x = 93; x < 98; x++) set(x, y, C.metal);

    // bras (épaules arrondies, les bras tombent le long du corps)
    poly([[36, 80], [31, 88], [29, 104], [29, 126], [30, 150], [31, 170], [40, 170], [40, 150], [39, 126], [39, 104]],
      x => x < 32 ? C.vesteL : x > 37 ? C.vesteS : C.veste);
    poly([[92, 80], [97, 88], [99, 104], [99, 126], [98, 150], [97, 170], [88, 170], [88, 150], [89, 126], [89, 104]],
      x => x > 96 ? C.vesteSS : x < 91 ? C.vesteSS : C.vesteS);
    // mains gantées
    poly([[31, 170], [40, 170], [40, 178], [37, 180], [32, 179]], x => x < 33 ? C.gantL : C.gant);
    poly([[88, 170], [97, 170], [96, 179], [91, 180], [88, 177]], C.gant);

    // torse : poitrine discrète, taille marquée, hanches légères
    poly([[38, 80], [90, 80], [89, 100], [88, 112], [85, 124], [82, 134], [83, 146], [86, 160], [88, 180],
          [40, 180], [42, 160], [45, 146], [46, 134], [43, 124], [40, 112], [39, 100]],
      (x, y) => {
        if (x < 44 + (y > 124 ? 3 : 0)) return C.vesteL;
        if (x > 80) return C.vesteSS;
        if (x > 72) return C.vesteS;
        return C.veste;
      });
    // modelé de la poitrine : deux ombres courbes, sobres
    for (let x = 48; x <= 80; x++) {
      const dx = x < 64 ? x - 55 : x - 73;
      if (Math.abs(dx) > 6) continue;
      set(x, 109 + Math.round(dx * dx / 18), '#14131a');
    }
    ligne(51, 103, 55, 101, 1, C.vesteL);      // reflet au-dessus, côté éclairé
    // pinces de la taille
    ligne(52, 118, 54, 146, 1, C.vesteS); ligne(76, 118, 74, 146, 1, C.vesteSS);
    // ceinturon et boucle
    poly([[45, 134], [83, 134], [83, 138], [45, 138]], (x) => x > 78 ? '#050407' : '#0b0a0e');
    for (let y = 134; y <= 138; y++) for (let x = 61; x <= 66; x++) set(x, y, (y === 134 || y === 138 || x === 61 || x === 66) ? C.argentD : '#0b0a0e');
    set(63, 136, C.argent); set(64, 136, C.argentD);
    // boutonnage et poches
    [92, 104, 118, 128, 148, 162].forEach(y => { set(64, y, C.argentD); set(64, y - 1, C.argent); });
    ligne(46, 96, 57, 95, 1, C.vesteS); ligne(71, 95, 82, 96, 1, C.vesteSS);
    set(51, 97, C.argentD); set(76, 97, C.argentD);
    // bretelle du fusil en travers du buste : de l'épaule droite à la hanche gauche
    ligne(88, 80, 44, 152, 3, (x, y) => y % 8 === 0 ? C.cuirL : C.cuir);
    for (let y = 108; y < 112; y++) for (let x = 70; x < 74; x++) set(x, y, (x + y) % 2 ? C.metalL : C.metal);
    // pans de la vareuse sous le ceinturon
    ligne(64, 139, 64, 180, 1, C.vesteSS);
    return px;
  }

  let base = null;
  const tampon = document.createElement('canvas');

  LC.dessinerAdelTitre = function (canvas, e) {
    e = e || {};
    if (canvas.width !== VW) { canvas.width = VW; canvas.height = VH; }
    if (!base) base = corps();
    // 1. portrait du jeu, sur fond transparent
    LC.dessinerAdelheid(tampon, 'colonie', 'transparent', EXPR, { regard: e.regard || 0, cligne: e.cligne || 0, souffle: e.souffle ? 1 : 0 });
    const tp = tampon.getContext('2d').getImageData(0, 0, 80, 80).data;
    // 2. composition dans la grille
    const out = new Uint8ClampedArray(W * H * 4), plein = new Uint8Array(W * H);
    const ecrire = (x, y, r, g, b) => { const i = (y * W + x) * 4; out[i] = r; out[i + 1] = g; out[i + 2] = b; out[i + 3] = 255; plein[y * W + x] = 1; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = base[y * W + x]; if (c) { const [r, g, b] = hex(c); ecrire(x, y, r, g, b); } }
    const yeux = [];
    for (let y = 0; y < 80; y++) for (let x = 0; x < 80; x++) {
      const i = (y * 80 + x) * 4; if (tp[i + 3] < 128) continue;
      const X = x + OX, Y = y + OY; if (X >= W || Y >= H) continue;
      let r = tp[i], g = tp[i + 1], b = tp[i + 2];
      // la bande d'ombre : tout le visage, de la visière au menton, bord bas légèrement en biais
      const bord = 63 + (x - 40) * 0.12;
      const oeil = y >= 33 && y <= 44 && ((x >= 25 && x <= 40) || (x >= 41 && x <= 56));
      if (oeil && IRIS.has(r + ',' + g + ',' + b)) { yeux.push([X, Y, r, g, b]); continue; }
      if (y < bord - 1) { r *= 0.09; g *= 0.085; b *= 0.12; }
      else if (y < bord + 1) { const f = (x + y) % 2 ? 0.09 : 0.45; r *= f; g *= f; b *= f * 1.1; }
      ecrire(X, Y, r, g, b);
    }
    // 3. liseré à gauche et ombre qui monte du bas et de la droite
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!plein[y * W + x]) continue;
      const i = (y * W + x) * 4;
      if ((x === 0 || !plein[y * W + x - 1]) && y > 70 && y < 150) { out[i] = out[i] * 0.5 + 40; out[i + 1] = out[i + 1] * 0.5 + 38; out[i + 2] = out[i + 2] * 0.5 + 52; }
      const f = (y < 100 ? 1 : Math.max(0.2, 1 - (y - 100) / 95)) * (x < 64 ? 1 : Math.max(0.5, 1 - (x - 64) / 90));
      out[i] *= f; out[i + 1] *= f; out[i + 2] *= f;
    }
    const ctx = canvas.getContext('2d');
    ctx.putImageData(new ImageData(out, W, H), -DX, 0);
    ctx.save(); ctx.translate(-DX, 0);
    // 4. les yeux, au-dessus de l'ombre, avec une lueur
    if (yeux.length) {
      const xs = yeux.map(p => p[0]), ys = yeux.map(p => p[1]);
      [[Math.min(...xs), OX + 40], [OX + 40, Math.max(...xs) + 1]].forEach(([a, b]) => {
        const grp = yeux.filter(p => p[0] >= a && p[0] < b); if (!grp.length) return;
        const cx = grp.reduce((s, p) => s + p[0], 0) / grp.length, cy = grp.reduce((s, p) => s + p[1], 0) / grp.length;
        const gr = ctx.createRadialGradient(cx + 0.5, cy + 0.5, 0, cx + 0.5, cy + 0.5, 7);
        gr.addColorStop(0, 'rgba(160,110,255,0.35)'); gr.addColorStop(1, 'rgba(160,110,255,0)');
        ctx.fillStyle = gr; ctx.fillRect(cx - 8, cy - 8, 17, 17);
      });
      yeux.forEach(([x, y, r, g, b]) => { ctx.fillStyle = `rgb(${Math.min(255, r * 1.1)},${Math.min(255, g * 1.05)},${Math.min(255, b * 1.1)})`; ctx.fillRect(x, y, 1, 1); });
    }
    ctx.restore();
  };

  // Anime le portrait tant que l'écran titre est visible. Renvoie une fonction d'arrêt.
  LC.animerAdelTitre = function (canvas) {
    if (canvas._arret) canvas._arret();
    const e = { regard: 0, cligne: 0, souffle: false };
    const minuteurs = [];
    const plus_tard = (f, ms) => { minuteurs.push(setTimeout(f, ms)); if (minuteurs.length > 40) minuteurs.splice(0, 20); };
    const dessiner = () => { if (canvas.offsetParent !== null) LC.dessinerAdelTitre(canvas, e); };
    const cligner = () => {
      [[1, 0], [2, 60], [1, 150], [0, 210]].forEach(([c, t]) => plus_tard(() => { e.cligne = c; dessiner(); }, t));
    };
    const regarder = () => {
      // elle fixe le joueur ; parfois elle tourne les yeux vers le menu, ou de l'autre côté, puis revient
      const v = e.regard !== 0 ? 0 : (Math.random() < 0.65 ? -1 : 1);
      plus_tard(() => { e.regard = v; dessiner(); }, 0);
      plus_tard(regarder, v === 0 ? 3500 + Math.random() * 4500 : 1300 + Math.random() * 1700);
    };
    const clignements = () => { cligner(); plus_tard(clignements, 3500 + Math.random() * 4000); };
    const respirer = () => { e.souffle = !e.souffle; dessiner(); plus_tard(respirer, e.souffle ? 1600 : 2400); };
    LC.dessinerAdelTitre(canvas, e);
    plus_tard(regarder, 2500); plus_tard(clignements, 3000); plus_tard(respirer, 1300);
    canvas._arret = () => { minuteurs.forEach(clearTimeout); minuteurs.length = 0; canvas._arret = null; };
    return canvas._arret;
  };
})();
