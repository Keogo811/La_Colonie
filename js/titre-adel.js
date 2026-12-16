/* La Colonie — Adelheid sur l'écran titre, en plan rapproché, de trois quarts.
   La tête et le buste viennent du portrait du jeu (LC.dessinerAdelheid, uniforme, colère froide),
   le visage reste de face, seul le buste est tourné vers la gauche par une perspective ;
   le corps est dessiné dessous jusqu'aux hanches. Une bande d'ombre couvre tout le visage :
   seuls les yeux violets en sortent. Croix de fer discrète sur la poche gauche ; fusil à l'épaule.
   Le regard se déplace (vers le joueur, vers le menu), elle cligne, elle respire.
   Grille 120 × 180, cadrée en 84 × 120 et affichée à l'échelle 6. */
(function () {
  const LC = window.LA_COLONIE;
  const W = 120, H = 180;
  const OX = 22, OY = 6;            // position du portrait (après perspective) dans la grille
  const EXPR = 'colere';
  const DX = 26, DY = 4, VW = 84, VH = 120;   // cadrage : plan rapproché, coupé sous la poitrine
  // bande d'ombre en biais (rayon inversé) : couvre le visage et descend sur l'épaule gauche et le haut du buste
  const OMBRE = (x, y) => y + 0.5 * (x - 65);
  const OMBRE_HAUT = 33, OMBRE_BAS = 72;
  const PW = 90;                    // largeur du portrait une fois tourné
  // perspective : à gauche du centre, le visage se resserre ; à droite, il s'élargit un peu
  const SRC = Array.from({ length: PW }, (_, d) => Math.round(d < 40 ? 40 - (40 - d) / 0.76 : 40 + (d - 40) / 1.1));

  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const C = {
    veste: '#1a1922', vesteL: '#2b2935', vesteS: '#100f15', vesteSS: '#0a090d',
    argent: '#a3a9bc', argentD: '#6d7286', argentL: '#e0e4ec',
    cuir: '#33261b', cuirL: '#54402e',
    acier: '#4a4e5a', acierL: '#8c92a3', acierD: '#2a2c33',
    bois: '#5a3a22', boisL: '#80563a', boisD: '#3a2414',
    gant: '#0d0b0b', gantL: '#2e2622'
  };
  const IRIS = new Set(['#6a40b4', '#9a6ee6', '#c4a1ff', '#ece0ff', '#14091f'].map(h => hex(h).join(',')));

  /* ---------- le corps, sous le buste du portrait ---------- */
  function corps() {
    const px = new Array(W * H).fill(null), fusil = new Uint8Array(W * H);
    let marque = false;
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H && c) { px[y * W + x] = c; fusil[y * W + x] = marque ? 1 : 0; } };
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

    /* fusil porté à l'épaule droite, canon en haut, crosse le long de la hanche : on le voit en entier */
    marque = true;
    const fx = y => 92 + y * 14 / 165;     // axe du fusil
    for (let y = 0; y <= 165; y++) {
      const x = Math.round(fx(y));
      if (y < 30) { set(x, y, C.acierL); set(x + 1, y, C.acier); }                       // canon
      else if (y < 96) { set(x - 1, y, C.boisL); set(x, y, C.bois); set(x + 1, y, C.boisD); }  // garde-main
      else if (y < 112) { set(x - 1, y, C.acierL); set(x, y, C.acier); set(x + 1, y, C.acierD); }   // boîte de culasse
      else if (y < 160) {                                                                   // crosse qui s'élargit
        const l = 2 + Math.round((y - 112) * 4 / 48);
        for (let k = -1; k < l; k++) set(x + k, y, k === -1 ? C.boisL : k === l - 1 ? C.boisD : C.bois);
      } else { const l = 6; for (let k = -1; k < l; k++) set(x + k, y, C.acierD); }          // plaque de couche
    }
    set(fx(4) - 1, 4, C.acierL); set(fx(4) - 1, 3, C.acierL);                                // guidon
    [30, 31, 62, 63].forEach(y => { for (let k = -1; k <= 2; k++) set(fx(y) + k, y, C.argent); });   // grenadières
    set(fx(104) + 2, 104, C.acierL); set(fx(104) + 3, 104, C.acierL); set(fx(104) + 3, 105, C.acierL);  // levier de culasse
    marque = false;

    /* bras éloigné, en partie derrière le torse */
    poly([[44, 82], [38, 90], [36, 106], [36, 128], [37, 150], [38, 170], [46, 170], [46, 128], [46, 100]],
      x => x < 39 ? C.vesteL : C.vesteS);
    poly([[38, 170], [46, 170], [46, 177], [40, 179]], x => x < 41 ? C.gantL : C.gant);

    /* torse de trois quarts : profil de la poitrine côté gauche, taille marquée, hanche légère */
    poly([[42, 80], [96, 80], [95, 100], [92, 114], [87, 128], [86, 138], [90, 158], [92, 180],
          [48, 180], [46, 166], [48, 152], [52, 138], [53, 128], [48, 118], [45, 110], [44, 102], [43, 92]],
      (x, y) => {
        const flanc = 51 + (y > 116 ? 3 : 0);
        if (x < flanc) return '#121118';             // flanc éloigné, qui fuit
        if (x < flanc + 10) return '#22202a';        // face, éclairée de face-gauche
        if (x > 84) return C.vesteSS;
        if (x > 76) return C.vesteS;
        return C.veste;
      });
    // dessous de la poitrine (côté éloigné, plus marqué par la lumière ; côté proche, à peine)
    for (let x = 46; x <= 60; x++) { const dx = x - 52; set(x, 112 + Math.round(dx * dx / 14), x < 50 ? C.veste : '#14131a'); }
    for (let x = 64; x <= 78; x++) { const dx = x - 71; if (Math.abs(dx) <= 6) set(x, 113 + Math.round(dx * dx / 14), '#0d0c11'); }
    ligne(50, 101, 55, 99, 1, C.vesteL);
    // pinces
    ligne(56, 120, 57, 146, 1, C.vesteS); ligne(78, 120, 76, 146, 1, C.vesteSS);
    // patte de boutonnage : le bord du rabat, à droite des boutons
    ligne(65, 86, 65, 180, 1, '#0c0b10'); ligne(66, 86, 66, 180, 1, '#1e1d26');
    // boutons d'argent grenés, à gros grain (quatre visibles)
    [92, 104, 116, 128, 148, 162].forEach(y => { set(62, y, C.argentL); set(63, y, C.argent); set(62, y + 1, C.argentD); set(63, y + 1, C.argentDD || '#43464f'); set(61, y + 1, '#08070b'); });
    // poches plaquées à soufflet, rabats à trois pointes boutonnés
    const rabat = (x0, x1, y0, sombre) => {
      const n = x1 - x0, mid = Math.round((x0 + x1) / 2);
      for (let x = x0; x <= x1; x++) {
        const t = (x - x0) / n, pointe = Math.abs(t - 0.5) < 0.08 || t < 0.06 || t > 0.94;
        const bas = y0 + 3 + (pointe ? 1 : 0) + (Math.abs(t - 0.25) < 0.1 || Math.abs(t - 0.75) < 0.1 ? -1 : 0);
        set(x, y0, sombre ? '#08070b' : C.vesteS);
        for (let y = y0 + 1; y < bas; y++) set(x, y, sombre ? C.vesteSS : '#1f1d27');
        set(x, bas, '#08070b');
      }
      set(mid, y0 + 2, C.argent); set(mid + 1, y0 + 2, C.argentD); set(mid, y0 + 3, C.argentD);
      // couture de la poche et pli central
      ligne(x0, y0 + 5, x0, y0 + 22, 1, sombre ? '#0d0c11' : '#15141b'); ligne(x1, y0 + 5, x1, y0 + 22, 1, sombre ? '#0b0a0f' : '#15141b');
    };
    rabat(48, 58, 96, false);
    rabat(68, 82, 96, true);
    ligne(53, 103, 53, 116, 1, '#18171e');              // pli central de la poche gauche
    // barrette de rubans au-dessus de la poche proche
    const RUBANS = [['#7a2a2a', '#d0d0d0', '#1a1a1a'], ['#2f5a3a', '#a08030', '#2f5a3a'], ['#d0d0d0', '#1a1a1a', '#7a2a2a'], ['#4a3a6a', '#d0d0d0', '#4a3a6a']];
    RUBANS.forEach((r, k) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) set(69 + k * 3 + i, 92 + j, j ? r[i] === '#d0d0d0' ? '#9a9a9a' : r[i] : r[i]); });
    ligne(69, 94, 80, 94, 1, '#06050a');
    // ruban de la croix à la deuxième boutonnière
    set(63, 101, '#1a1a1a'); set(64, 101, '#d0d0d0'); set(64, 102, '#7a2a2a'); set(63, 102, '#d0d0d0'); set(64, 103, '#1a1a1a');
    // ceinturon en biais, boucle
    poly([[50, 133], [88, 135], [88, 139], [50, 137]], x => x > 82 ? '#050407' : '#0b0a0e');
    for (let y = 134; y <= 138; y++) for (let x = 58; x <= 63; x++) set(x, y, (y === 134 || y === 138 || x === 58 || x === 63) ? C.argentD : '#0b0a0e');
    set(60, 136, C.argent); set(61, 136, C.argentD);
    ligne(62, 139, 63, 180, 1, C.vesteSS);
    // croix de fer, discrète, sur la poche gauche
    const CROIX = ['..SSSSS..', '..SKKKS..', 'S..SKS..S', 'SSSSKSSSS', 'SKKKKKKKS', 'SSSSKSSSS', 'S..SKS..S', '..SKKKS..', '..SSSSS..'];
    CROIX.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') set(71 + i, 102 + j, c === 'S' ? C.argentD : '#050407'); }));

    /* bras proche, devant le torse */
    poly([[91, 80], [100, 84], [104, 98], [104, 126], [103, 150], [102, 170], [89, 170], [89, 150], [88, 126], [89, 102]],
      x => x < 93 ? '#33313e' : x > 101 ? '#1b1a22' : '#25232d');
    ligne(88, 104, 88, 170, 1, '#050407');   // ombre portée du bras sur le torse
    poly([[89, 170], [102, 170], [101, 179], [96, 180], [89, 177]], x => x < 92 ? C.gantL : C.gant);
    // ombre du fusil là où il sort de derrière le bras
    for (let y = 118; y < 124; y++) set(Math.round(fx(y)) + 2, y, '#050407');
    ligne(104, 122, Math.round(fx(138)) - 1, 138, 1, C.cuir); for (let k = 0; k < 3; k++) set(fx(138) - 1 + k, 139, C.argentD);
    // bretelle : de l'épaule à la grenadière basse du fusil, par-dessus le bras
    for (let k = 0; k < 3; k++) set(fx(62) - 2 + k, 61, C.argentD);   // attache haute
    return { px, fusil };
  }

  let base = null;
  const tampon = document.createElement('canvas');

  LC.dessinerAdelTitre = function (canvas, e) {
    e = e || {};
    if (canvas.width !== VW) { canvas.width = VW; canvas.height = VH; }
    const ctx = canvas.getContext('2d');
    if (!base) base = corps();
    LC.dessinerAdelheid(tampon, 'colonie', 'transparent', EXPR, { regard: e.regard || 0, cligne: e.cligne || 0, souffle: e.souffle ? 1 : 0 });
    const tp = tampon.getContext('2d').getImageData(0, 0, 80, 80).data;
    const out = new Uint8ClampedArray(W * H * 4), plein = new Uint8Array(W * H);
    const ecrire = (x, y, r, g, b) => { const i = (y * W + x) * 4; out[i] = r; out[i + 1] = g; out[i + 2] = b; out[i + 3] = 255; plein[y * W + x] = 1; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = base.px[y * W + x]; if (c) { const [r, g, b] = hex(c); ecrire(x, y, r, g, b); } }
    const yeux = [];
    for (let y = 0; y < 80; y++) for (let d = 0; d < PW; d++) {
      const x = y >= 62 ? SRC[d] : d - 3; if (x < 0 || x >= 80) continue;   // visage de face, buste tourné
      const i = (y * 80 + x) * 4; if (tp[i + 3] < 128) continue;
      const X = d + OX, Y = y + OY; if (X >= W || Y >= H) continue;
      let r = tp[i], g = tp[i + 1], b = tp[i + 2];
      const oeil = y >= 33 && y <= 44 && x >= 25 && x <= 56;
      if (oeil && IRIS.has(r + ',' + g + ',' + b)) { yeux.push([X, Y, r, g, b]); continue; }
      ecrire(X, Y, r, g, b);
    }
    // ---- détails par-dessus le portrait : casquette d'officier, pattes d'épaule ----
    {
      const P = (x, y, h) => { if (x >= 0 && y >= 0 && x < W && y < H) { const [r, g, b] = hex(h); ecrire(x, y, r, g, b); } };
      const CX = 65;
      const demi = y => 25 * Math.sqrt(Math.max(0, 1 - ((y - 20) / 9) ** 2));
      // passepoil clair sur le bord du plateau
      for (let x = CX - 24; x <= CX + 24; x++) {
        const y = Math.round(20 - 9 * Math.sqrt(Math.max(0, 1 - ((x - CX) / 25) ** 2)));
        P(x, y, (x - CX) > 14 ? '#4b4e5c' : '#8a8fa0');
      }
      // bandeau de velours noir entre deux passepoils
      for (let y = 21; y <= 24; y++) for (let x = Math.ceil(CX - demi(y)); x <= Math.floor(CX + demi(y)); x++)
        P(x, y, (y === 21 || y === 24) ? ((x - CX) > 14 ? '#3a3c47' : '#7d8293') : ((x + y) % 3 ? '#0c0b10' : '#14131a'));
      // cocarde ronde au centre du bandeau
      [[0, -1], [1, -1], [-1, 0], [2, 0], [-1, 1], [2, 1], [0, 2], [1, 2]].forEach(([dx, dy]) => P(CX + dx, 22 + dy, C.argent));
      P(CX, 22, '#2a2833'); P(CX + 1, 22, '#2a2833'); P(CX, 23, '#5d3aa8'); P(CX + 1, 23, '#2a2833');
      // cordon tressé, fixé par deux petits boutons aux extrémités
      for (let x = CX - 22; x <= CX + 22; x++) {
        P(x, 25, (x % 3 === 0) ? C.argentL : (x % 3 === 1 ? C.argent : '#4b4e5c'));
        P(x, 26, (x % 3 === 1) ? C.argent : (x % 3 === 2 ? C.argentD : '#2a2c33'));
        P(x, 27, '#08070b');
      }
      [CX - 23, CX + 22].forEach(x => { P(x, 25, C.argentL); P(x + 1, 25, C.argent); P(x, 26, C.argentD); P(x + 1, 26, '#2a2c33'); });
      // visière vernie : reflet en arc
      for (let x = CX - 12; x <= CX + 6; x++) P(x, 29 + (Math.abs(x - CX + 3) > 7 ? 1 : 0), x % 2 ? '#5a5b6c' : '#3a3a48');
      // pattes d'épaule : bouton à l'extrémité, liseré
      const sy = e.souffle ? -1 : 0;
      P(85, 81 + sy, C.argentL); P(86, 81 + sy, C.argent); P(85, 82 + sy, C.argentD);
      for (let x = 83; x <= 95; x++) P(x, 79 + sy, '#4b4e5c');
      P(43, 81 + sy, C.argentD); P(44, 81 + sy, '#4b4e5c');
    }
    // la bretelle monte de la grenadière haute, passe par-dessus l'épaule et disparaît derrière
    {
      const x0 = Math.round(92 + 62 * 14 / 165) - 2, y0 = 62, x1 = 90, y1 = 84, n = y1 - y0;
      for (let k = 0; k <= n; k++) {
        const x = Math.round(x0 + (x1 - x0) * k / n), y = y0 + k;
        for (let e = 0; e < 2; e++) { const [r, g, b] = hex(k % 6 === 0 ? C.cuirL : C.cuir); ecrire(x + e, y, r, g, b); }
      }
    }
    // l'ombre en biais
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!plein[y * W + x]) continue;
      const u = OMBRE(x, y), i = (y * W + x) * 4;
      let f = 1;
      if (u > OMBRE_HAUT + 1 && u < OMBRE_BAS - 1) f = 0.09;
      else if (u >= OMBRE_HAUT - 1 && u <= OMBRE_BAS + 1) f = (x + y) % 2 ? 0.09 : 0.45;
      if (base.fusil[y * W + x]) f = Math.max(f, 0.6);   // le fusil reste lisible dans l'ombre
      out[i] *= f; out[i + 1] *= f; out[i + 2] *= f * (f < 1 ? 1.2 : 1);
    }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (!plein[y * W + x]) continue;
      const i = (y * W + x) * 4, arme = base.fusil[y * W + x] && out[i + 3];
      if ((x === 0 || !plein[y * W + x - 1]) && y > 70 && y < 150) { out[i] = out[i] * 0.5 + 40; out[i + 1] = out[i + 1] * 0.5 + 38; out[i + 2] = out[i + 2] * 0.5 + 52; }
      // contre-jour froid sur le bord droit : détache le bras proche du fond
      else if (!arme && (x === W - 1 || !plein[y * W + x + 1]) && y > 78 && y < 172) { out[i] = out[i] * 0.4 + 34; out[i + 1] = out[i + 1] * 0.4 + 33; out[i + 2] = out[i + 2] * 0.4 + 50; }
      let f = (y < 100 ? 1 : Math.max(0.25, 1 - (y - 100) / 100)) * (x < 80 ? 1 : Math.max(0.72, 1 - (x - 80) / 90));
      if (arme) f = Math.max(f, 0.8);       // le fusil reste lisible
      out[i] *= f; out[i + 1] *= f; out[i + 2] *= f;
    }
    ctx.clearRect(0, 0, VW, VH);
    ctx.putImageData(new ImageData(out, W, H), -DX, -DY);
    ctx.save(); ctx.translate(-DX, -DY);
    if (yeux.length) {
      const milieu = OX + 40;
      [yeux.filter(p => p[0] < milieu), yeux.filter(p => p[0] >= milieu)].forEach(grp => {
        if (!grp.length) return;
        const cx = grp.reduce((s, p) => s + p[0], 0) / grp.length, cy = grp.reduce((s, p) => s + p[1], 0) / grp.length;
        const gr = ctx.createRadialGradient(cx + 0.5, cy + 0.5, 0, cx + 0.5, cy + 0.5, 8);
        gr.addColorStop(0, 'rgba(165,110,255,0.42)'); gr.addColorStop(0.5, 'rgba(140,90,240,0.14)'); gr.addColorStop(1, 'rgba(140,90,240,0)');
        ctx.fillStyle = gr; ctx.fillRect(cx - 9, cy - 9, 19, 19);
      });
      yeux.forEach(([x, y, r, g, b]) => { ctx.fillStyle = `rgb(${Math.min(255, r * 1.15)},${Math.min(255, g * 1.05)},${Math.min(255, b * 1.15)})`; ctx.fillRect(x, y, 1, 1); });
    }
    ctx.restore();
  };

  // Anime le portrait tant que l'écran titre est visible. Renvoie une fonction d'arrêt.
  LC.animerAdelTitre = function (canvas) {
    if (canvas._arret) canvas._arret();
    const e = { regard: 1, cligne: 0, souffle: false };   // corps tourné vers la gauche : regard 1 = vers le joueur
    const minuteurs = [];
    const plus_tard = (f, ms) => { minuteurs.push(setTimeout(f, ms)); if (minuteurs.length > 40) minuteurs.splice(0, 20); };
    const dessiner = () => { if (canvas.offsetParent !== null) LC.dessinerAdelTitre(canvas, e); };
    const cligner = () => {
      [[1, 0], [2, 60], [1, 150], [0, 210]].forEach(([c, t]) => plus_tard(() => { e.cligne = c; dessiner(); }, t));
    };
    const regarder = () => {
      // elle fixe le joueur ; parfois elle tourne les yeux vers le menu, ou droit devant elle, puis revient
      const v = e.regard !== 1 ? 1 : (Math.random() < 0.6 ? -1 : 0);
      plus_tard(() => { e.regard = v; dessiner(); }, 0);
      plus_tard(regarder, v === 1 ? 3500 + Math.random() * 4500 : 1300 + Math.random() * 1700);
    };
    const clignements = () => { cligner(); plus_tard(clignements, 3500 + Math.random() * 4000); };
    const respirer = () => { e.souffle = !e.souffle; dessiner(); plus_tard(respirer, e.souffle ? 1600 : 2400); };
    LC.dessinerAdelTitre(canvas, e);
    plus_tard(regarder, 2500); plus_tard(clignements, 3000); plus_tard(respirer, 1300);
    canvas._arret = () => { minuteurs.forEach(clearTimeout); minuteurs.length = 0; canvas._arret = null; };
    return canvas._arret;
  };
})();
