/* La Colonie — décors larges en pixel art (256 × 80, affichés en grand).
   Ce sont des décors provisoires : la bande du haut aura plus tard ses propres illustrations. */
(function () {
  const LC = window.LA_COLONIE;
  const W = 256, H = 80;

  function grille() {
    const px = Array.from({ length: H }, () => Array(W).fill('#000'));
    const anims = { flammes: [], bannieres: [], fenetres: [], drapeaux: [] };
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H && c) px[y][x] = c; };
    const rect = (x0, y0, w, h, c) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) set(x, y, typeof c === 'function' ? c(x, y) : c); };
    return { px, set, rect, anims };
  }
  const hash = (x, y) => ((x * 73856093) ^ (y * 19349663)) >>> 0;

  function mur(g, P, yMax = H) {
    for (let y = 0; y < yMax; y++) for (let x = 0; x < W; x++) {
      const row = Math.floor(y / 8), off = (row % 2) * 8;
      const joint = y % 8 === 7 || (x + off) % 16 === 15;
      g.px[y][x] = joint ? P[3] : P[(Math.floor((x + off) / 16) * 7 + row * 3) % 3];
    }
  }
  function sol(g, y0, P) {
    for (let y = y0; y < H; y++) for (let x = 0; x < W; x++) {
      const k = (y - y0), larg = 12 + k * 2, off = (Math.floor(k / 4) % 2) * (larg / 2);
      const joint = k % 4 === 3 || Math.floor((x + off) % larg) === 0;
      g.px[y][x] = joint ? P[2] : (hash(Math.floor((x + off) / larg), Math.floor(k / 4)) % 3 ? P[0] : P[1]);
    }
  }
  function halo(g, cx, cy, r, c) {
    for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d < r && (x + y) % 2 === 0 && hash(x, y) % 100 < (1 - d / r) * 90 && g.px[y]) g.set(x, y, c);
    }
  }
  function torche(g, x, y) {
    g.anims.flammes.push({ x, y, t: 'torche' });
    halo(g, x, y - 2, 9, '#4a3a2a');
    g.rect(x - 1, y + 1, 3, 6, '#3a2a1c'); g.rect(x - 2, y, 5, 1, '#5a4430');
    g.set(x, y - 1, '#ffe7a0'); g.set(x, y - 2, '#ffd060'); g.set(x - 1, y - 1, '#f0a040'); g.set(x + 1, y - 1, '#f0a040'); g.set(x, y - 3, '#ff9a40');
  }
  function bougie(g, x, y) {
    g.anims.flammes.push({ x, y, t: 'bougie' });
    halo(g, x, y - 1, 6, '#3c3226');
    g.rect(x, y, 1, 3, '#e8e0cc'); g.set(x, y - 1, '#ffe7a0'); g.set(x, y - 2, '#ffc860');
  }
  function fenetre(g, x0, y0, w, h, nuit) {
    g.anims.fenetres.push({ x0, y0, w, h, nuit });
    g.rect(x0 - 1, y0 - 1, w + 2, h + 2, '#0c0b10');
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
      let c = nuit ? '#1b2340' : '#a8afc0';
      if (!nuit && (x + y) % 7 < 2) c = '#cdd3de';
      if (!nuit && y > y0 + h * 0.7) c = '#8a93a8';
      if (nuit && hash(x, y) % 61 === 0) c = '#e8e4c8';
      if (nuit && y > y0 + h - 5) c = '#141a2c';
      if (x === x0 + Math.floor(w / 2) || y === y0 + Math.floor(h / 2)) c = '#16151c';
      g.set(x, y, c);
    }
    if (y0 > 2) for (let x = x0; x < x0 + w; x++) { const a = Math.round(Math.sqrt(Math.max(0, 1 - Math.pow((x - x0 - w / 2) / (w / 2), 2))) * 3); for (let k = 1; k <= a; k++) g.set(x, y0 - k, nuit ? '#1b2340' : '#a8afc0'); }
    if (!nuit) for (let y = y0 + h; y < Math.min(H, y0 + h + 30); y++) for (let x = x0 - 4; x < x0 + w + 12; x++) if ((x + y) % 2 === 0 && hash(x, y) % 100 < 30) g.set(x, y, '#3a3844');
  }
  function banniere(g, x0, y0, c1, c2, or) {
    g.rect(x0 - 1, y0 - 1, 13, 1, '#4a3a2a');
    g.anims.bannieres.push({ x0, y0, c1, c2, or });
  }
  function banniereFixe(g, x0, y0, c1, c2, or) {
    for (let y = y0; y < y0 + 34; y++) for (let x = x0; x < x0 + 11; x++) {
      if (y > y0 + 28 && Math.abs(x - x0 - 5) > y0 + 33 - y) continue;
      g.set(x, y, (x - x0) % 4 === 0 ? c2 : c1);
    }
    g.rect(x0 + 3, y0 + 10, 5, 7, or); g.set(x0 + 5, y0 + 13, c1);
    g.rect(x0 - 1, y0 - 1, 13, 1, '#4a3a2a');
  }

  const PIERRE = { gris: ['#24222c', '#2b2935', '#1e1c25', '#141319'], chaud: ['#2c2421', '#352a22', '#251e1b', '#17120f'], froid: ['#161923', '#1c202c', '#12141c', '#0b0c12'] };
  const DALLES = { gris: ['#2e2c36', '#34323e', '#1a1920'], chaud: ['#3a2e26', '#42342a', '#211a16'], bois: ['#4a3424', '#523a28', '#2a1d14'] };

  const DECORS = {
    noir(g) { g.rect(0, 0, W, H, '#060508'); },
    route(g) {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const t = y / 46;
        let c = t < 0.35 ? '#3a3350' : (t < 0.7 ? '#6a4a5a' : '#b0705a');
        if (y > 30 && y < 46 && (x + y) % 3 === 0) c = '#8a5a5a';
        g.set(x, y, c);
      }
      for (let x = 0; x < W; x++) { const h1 = 38 + Math.round(Math.sin(x / 19) * 4 + Math.sin(x / 7) * 1.5); for (let y = h1; y < H; y++) g.set(x, y, '#2a2633'); }
      for (let x = 0; x < W; x++) { const h2 = 46 + Math.round(Math.sin(x / 11 + 2) * 3); for (let y = h2; y < H; y++) g.set(x, y, '#1c1a22'); }
      for (let y = 56; y < H; y++) { const w = 20 + (y - 56) * 5; for (let x = 128 - w; x <= 128 + w; x++) g.set(x, y, hash(x, y) % 5 ? '#3a3028' : '#4a3e32'); }
      g.set(198, 8, '#f4ecd0'); g.set(199, 8, '#f4ecd0'); g.set(198, 9, '#f4ecd0');
    },
    cour(g) {
      for (let y = 0; y < 26; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 12 ? '#7d8698' : '#949cae');
      mur(g, PIERRE.gris, H);
      for (let y = 0; y < 24; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 12 ? '#7d8698' : '#949cae');
      for (let x = 0; x < W; x += 12) g.rect(x, 20, 7, 5, '#2b2935');
      // porche
      for (let y = 30; y < H; y++) for (let x = 100; x < 156; x++) { const a = 128 + Math.sqrt(Math.max(0, 784 - Math.pow(x - 128, 2))) * 0; if (y > 30 + Math.round(28 - Math.sqrt(Math.max(0, 784 - Math.pow(x - 128, 2))))) g.set(x, y, '#0e0d12'); }
      for (let x = 104; x < 152; x += 4) for (let y = 34; y < H; y++) if (g.px[y][x] === '#0e0d12') g.set(x, y, '#2a2620');
      torche(g, 92, 44); torche(g, 164, 44);
      sol(g, 68, DALLES.gris);
    },
    'grande-salle'(g) {
      mur(g, PIERRE.chaud, H);
      for (let i = 0; i < 4; i++) { const x0 = 20 + i * 64; for (let y = 6; y < 60; y++) for (let x = x0; x < x0 + 26; x++) { const arc = y < 18 && Math.pow((x - x0 - 13) / 13, 2) + Math.pow((18 - y) / 12, 2) > 1; if (!arc) g.set(x, y, (y + x) % 9 === 0 ? '#1c1612' : '#17120f'); } }
      banniere(g, 8, 4, '#7a1f24', '#5e171b', '#d4af5a'); banniere(g, 237, 4, '#1f3a6e', '#172c54', '#d4af5a');
      banniere(g, 120, 2, '#1f3a6e', '#172c54', '#d4af5a');
      [54, 118, 182].forEach(x => torche(g, x, 30));
      sol(g, 62, DALLES.chaud);
      // longue table et chandeliers
      g.rect(10, 60, 236, 4, '#5a3a24'); g.rect(10, 64, 236, 2, '#2e1e14');
      for (let x = 20; x < 240; x += 26) { bougie(g, x, 55); g.rect(x - 2, 58, 5, 2, '#b8913f'); }
      for (let x = 14; x < 244; x += 9) g.set(x, 59, hash(x, 3) % 2 ? '#c8c0b0' : '#8a6a40');
    },
    couloir(g) {
      mur(g, PIERRE.gris, H);
      for (let i = 0; i < 5; i++) { const x0 = 8 + i * 52; for (let y = 10; y < 66; y++) for (let x = x0; x < x0 + 30; x++) { const arc = y < 22 && Math.pow((x - x0 - 15) / 15, 2) + Math.pow((22 - y) / 12, 2) > 1; if (!arc) g.set(x, y, y > 50 ? '#0c0b10' : '#110f16'); } }
      [47, 151, 203].forEach(x => torche(g, x, 28));
      sol(g, 66, DALLES.gris);
    },
    bureau(g) {
      mur(g, PIERRE.chaud, H);
      for (let y = 4; y < 62; y++) for (let x = 6; x < 90; x++) {
        const etagere = y % 12 === 0;
        g.set(x, y, etagere ? '#3b2a1c' : (((x * 3 + Math.floor(y / 12) * 5) % 7 < 3) ? '#5a3c28' : (x % 4 === 0 ? '#2b1f16' : (hash(x, Math.floor(y / 12)) % 3 ? '#6e4a2f' : '#7a2a24'))));
      }
      fenetre(g, 186, 10, 26, 34, true);
      g.rect(100, 54, 110, 6, '#4a3020'); g.rect(100, 60, 110, 2, '#2a1a12'); g.rect(104, 62, 4, 12, '#2a1a12'); g.rect(202, 62, 4, 12, '#2a1a12');
      for (let x = 112; x < 150; x += 7) g.rect(x, 51, 6, 3, '#d8cdb0');
      bougie(g, 170, 50);
      sol(g, 70, DALLES.bois);
    },
    chambre(g) {
      mur(g, PIERRE.froid, H);
      fenetre(g, 40, 12, 16, 30, true);
      // lit étroit, table, valise
      g.rect(150, 50, 70, 10, '#3a3238'); g.rect(150, 48, 70, 3, '#d8d0c4'); g.rect(150, 44, 14, 6, '#e8e0d4'); g.rect(148, 46, 3, 20, '#2a1e18'); g.rect(219, 46, 3, 20, '#2a1e18');
      g.rect(90, 52, 34, 3, '#3a2a1c'); g.rect(92, 55, 2, 14, '#2a1e14'); g.rect(120, 55, 2, 14, '#2a1e14');
      bougie(g, 112, 48); g.rect(98, 50, 7, 2, '#d8cdb0');
      g.rect(228, 58, 18, 10, '#141217'); g.rect(228, 58, 18, 1, '#3a3640'); g.rect(236, 61, 2, 2, '#a3a9bc');
      sol(g, 66, DALLES.bois);
    },
    etude(g) {
      mur(g, PIERRE.gris, H);
      fenetre(g, 196, 6, 30, 44, false);
      // tableau noir avec la carte d'Argoos
      g.rect(40, 12, 92, 40, '#3a2a1c'); g.rect(42, 14, 88, 36, '#1e2a24');
      const carte = [[58, 22], [62, 20], [70, 21], [76, 24], [84, 22], [92, 25], [100, 23], [108, 27], [112, 32], [106, 38], [96, 42], [86, 40], [74, 43], [64, 40], [56, 34], [54, 28]];
      for (let i = 0; i < carte.length; i++) { const [a, b] = carte[i], [c, d] = carte[(i + 1) % carte.length]; for (let k = 0; k <= 8; k++) g.set(a + (c - a) * k / 8, b + (d - b) * k / 8, '#c8d0c8'); }
      [[80, 31], [81, 31], [80, 32]].forEach(([x, y]) => g.set(x, y, '#e8a0a0'));
      g.rect(44, 52, 86, 2, '#5a4430');
      // une seule chaise
      g.rect(150, 52, 12, 2, '#5a3c28'); g.rect(150, 40, 2, 12, '#4a3020'); g.rect(150, 54, 2, 12, '#4a3020'); g.rect(160, 54, 2, 12, '#4a3020');
      sol(g, 66, DALLES.bois);
    },
    'salle-a-manger'(g) {
      mur(g, PIERRE.chaud, H);
      fenetre(g, 30, 10, 22, 36, true); fenetre(g, 204, 10, 22, 36, true);
      g.rect(70, 52, 116, 6, '#5a3a24'); g.rect(70, 58, 116, 2, '#2e1e14');
      for (let x = 80; x < 180; x += 20) { bougie(g, x, 47); g.rect(x - 3, 50, 7, 2, '#c8c0b0'); }
      sol(g, 64, DALLES.chaud);
    },
    cuisine(g) {
      mur(g, PIERRE.chaud, H);
      // âtre
      g.rect(150, 20, 70, 46, '#1a120e'); g.rect(146, 16, 78, 5, '#4a3a2e');
      for (let y = 46; y < 66; y++) for (let x = 160; x < 210; x++) { const f = hash(x, y) % 100; if (f < (y - 44) * 4) g.set(x, y, y > 60 ? '#ff9a40' : (f % 3 ? '#e06a30' : '#ffd060')); }
      halo(g, 185, 50, 24, '#4a3020');
      g.rect(178, 30, 14, 12, '#2a2a2e'); g.rect(176, 30, 18, 2, '#3a3a40');
      for (let x = 20; x < 130; x += 14) { g.rect(x, 10, 1, 8, '#3a2a1c'); g.rect(x - 2, 18, 5, 6, hash(x, 1) % 2 ? '#4a6a3a' : '#8a7a3a'); }
      g.rect(14, 50, 110, 5, '#5a3a24'); for (let x = 22; x < 120; x += 16) g.rect(x, 45, 8, 5, hash(x, 2) % 2 ? '#8a6a4a' : '#6a7a8a');
      sol(g, 66, DALLES.chaud);
    },
    village(g) {
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 18 ? '#8e96a6' : (y < 34 ? '#a3a9b5' : '#6f7a62'));
      for (let x = 0; x < W; x++) { const c = 34 + Math.round(Math.sin(x / 14) * 3 + Math.sin(x / 5) * 1); for (let y = c; y < H; y++) g.set(x, y, hash(x, y) % 6 ? '#6a7559' : '#5d6852'); }
      for (let i = 0; i < 7; i++) {
        const x0 = 8 + i * 36, y0 = 40 + (i % 2) * 3, w = 22;
        for (let y = 0; y < 10; y++) for (let x = 0; x < w; x++) { if (Math.abs(x - w / 2) <= y + 1) g.set(x0 + x, y0 - 10 + y, hash(x, y) % 4 ? '#5a4a3c' : '#4a3a2e'); }
        g.rect(x0 + 2, y0, w - 4, 12, '#8a7a68'); g.rect(x0 + 8, y0 + 5, 5, 7, '#2a2018');
        if (i === 2 || i === 5) for (let y = y0 - 9; y < y0 - 3; y++) g.rect(x0 + 10, y, 3, 1, '#5a4a3c');
      }
      for (let y = 60; y < H; y++) for (let x = 0; x < W; x++) if (hash(x, y) % 3 === 0) g.set(x, y, '#4a4030');
      for (let y = 62; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#3e3428' : '#4a3e30');
    },
    halle(g) {
      mur(g, PIERRE.chaud, H);
      fenetre(g, 20, 8, 20, 36, false); fenetre(g, 216, 8, 20, 36, false);
      for (let y = 6; y < 50; y++) for (let x = 60; x < 196; x++) { const e = y % 11 === 0; g.set(x, y, e ? '#3b2a1c' : ((x * 5 + Math.floor(y / 11) * 3) % 6 < 4 ? '#6e5a3a' : '#4a3a26')); }
      g.rect(30, 56, 196, 5, '#5a3a24'); g.rect(30, 61, 196, 2, '#2e1e14');
      for (let x = 40; x < 220; x += 18) { g.rect(x, 52, 12, 4, '#e0d4b8'); g.rect(x + 5, 52, 1, 4, '#b8a888'); }
      sol(g, 66, DALLES.chaud);
    },
    appartements(g) {
      mur(g, PIERRE.chaud, H);
      // lit à baldaquin
      g.rect(150, 8, 90, 4, '#4a1a20'); for (let y = 12; y < 64; y++) for (let x = 150; x < 240; x++) if (x < 160 || x > 230) g.set(x, y, (x + y) % 5 === 0 ? '#5e1f28' : '#4a1a20');
      g.rect(160, 46, 70, 14, '#d8d0c4'); g.rect(160, 44, 70, 3, '#8a2a34');
      bougie(g, 120, 46); g.rect(112, 50, 18, 3, '#3a2a1c');
      fenetre(g, 40, 12, 20, 32, true);
      sol(g, 66, DALLES.chaud);
    }
  };
  /* ---------- l'emblème de la Colonie ----------
     Tant que LC.EMBLEME_VISIBLE est faux, le drapeau pend avec un pli profond au milieu :
     on devine le cercle blanc sur le rouge, jamais le signe lui-même. */
  LC.EMBLEME_VISIBLE = false;
  const CROIX = ['X.XXX', 'X.X..', 'XXXXX', '..X.X', 'XXX.X'];
  function signe(u, v) {               // u, v centrés, en unités du disque (rayon 1) ; signe incliné de 45°
    const a = Math.SQRT1_2, ru = (u + v) * a, rv = (v - u) * a;
    const i = Math.floor((rv * 0.72 + 0.5) * 5), j = Math.floor((ru * 0.72 + 0.5) * 5);
    return i >= 0 && i < 5 && j >= 0 && j < 5 && CROIX[i][j] === 'X';
  }
  // drapeau pendant (x0, y0, largeur, hauteur) ; ondule avec t
  function drapeauColonie(set, x0, y0, w, h, t, ondule) {
    const cx = x0 + w / 2, cy = y0 + h * 0.42, r = Math.min(w, h) * 0.3;
    for (let y = y0; y < y0 + h; y++) {
      const dx = ondule ? Math.round(Math.sin(t / 5 + (y - y0) / 6) * (y - y0) / h * 1.5) : 0;
      for (let x = x0; x < x0 + w; x++) {
        const u = (x - cx) / r, v = (y - cy) / r, d = Math.hypot(u, v);
        let c = (x - x0) % 5 === 0 ? '#7a1418' : '#9a1b1f';
        if (d < 1) c = '#e8e2d6';
        if (d < 0.86 && signe(u, v)) c = '#141214';
        if (!LC.EMBLEME_VISIBLE) {
          // le tissu se replie sur lui-même : le pli avale le centre, le côté droit passe dans l'ombre
          const dxp = x - cx;
          if (dxp > -r * 0.78) {
            if (dxp < r * 0.15) c = dxp < -r * 0.45 ? '#86181c' : dxp < -r * 0.1 ? '#5e1014' : '#4a0b0e';
            else c = d < 1 ? '#8e7a74' : '#6a1216';
          }
        }
        set(x + dx, y, c);
      }
    }
  }

  /* ---------- souvenirs : la région de Hambourg ---------- */
  function ciel(g, haut, bas, y1) { for (let y = 0; y < y1; y++) for (let x = 0; x < W; x++) { const k = y / y1; g.set(x, y, k < 0.5 ? haut : ((x * 7 + y * 3) % 5 < k * 4 - 1 ? bas : haut)); } }

  DECORS['village-gris'] = function (g) {
    ciel(g, '#8a8c90', '#9c9b98', 44);
    for (let y = 8; y < 30; y++) for (let x = 170; x < 210; x++) { const d = Math.hypot(x - 190, (y - 18) * 1.3); if (d < 7) g.set(x, y, '#c4c1b6'); else if (d < 13 && (x + y) % 3 === 0) g.set(x, y, '#a8a6a0'); }
    // la ville au loin : cheminées, tours tronquées
    for (let x = 0; x < W; x++) { const h = 40 + Math.round(Math.sin(x / 9) * 1.5); for (let y = h; y < 46; y++) g.set(x, y, '#6c6d70'); }
    [[18, 30], [26, 34], [40, 28], [52, 33], [60, 26], [74, 31]].forEach(([x, top]) => { g.rect(x, top, 3, 46 - top, '#5e5f63'); if (top < 30) g.set(x + 1, top, '#4c4d51'); });
    g.rect(64, 22, 2, 24, '#58595d'); g.rect(63, 22, 4, 1, '#58595d');
    // la plaine grise, l'herbe cendrée
    for (let y = 46; y < H; y++) for (let x = 0; x < W; x++) { const n = hash(x, y) % 9; g.set(x, y, n < 5 ? '#7b7a72' : n < 8 ? '#6d6c64' : '#6f7a5e'); }
    for (let x = 0; x < W; x++) if (hash(x, 1) % 3 === 0) g.set(x, 46, '#7f7d75');
    // la ferme
    g.rect(150, 40, 46, 16, '#76716a'); for (let y = 0; y < 10; y++) for (let x = 0; x < 52; x++) if (Math.abs(x - 26) <= y * 2.6 + 1) g.set(147 + x, 30 + y, hash(x, y) % 4 ? '#4e4a46' : '#5a5650');
    g.rect(160, 46, 6, 10, '#2e2b28'); g.rect(176, 44, 6, 5, '#3c3e44'); g.rect(186, 44, 6, 5, '#3c3e44');
    for (let x = 170; x < 178; x++) g.set(x, 31 + (x % 2), '#8a2a2a');   // tôle rouillée rapiécée
    g.rect(200, 36, 4, 20, '#4e4a46');
    // la clôture, l'arbre mort, le chemin
    for (let x = 100; x < 146; x += 5) { g.rect(x, 52, 1, 6, '#4a453e'); } for (let x = 100; x < 146; x++) g.set(x, 54, '#5a554c');
    [[226, 24], [227, 30], [228, 36], [229, 42], [229, 50]].forEach(([x, y]) => g.rect(x, y, 2, 8, '#3c3833'));
    [[222, 28], [233, 26], [221, 36], [234, 34]].forEach(([x, y]) => { g.set(x, y, '#3c3833'); g.set(x + (x < 228 ? 1 : -1), y + 1, '#3c3833'); g.set(x + (x < 228 ? 2 : -2), y + 2, '#3c3833'); });
    for (let y = 58; y < H; y++) { const w = 4 + (y - 58); for (let x = 128 - w; x <= 128 + w; x++) g.set(x - (y - 58), y, hash(x, y) % 4 ? '#5c5850' : '#66625a'); }
    // la maison commune et son drapeau, au mât, plié par le vent tombé
    g.rect(14, 42, 34, 14, '#6a665f'); g.rect(12, 40, 38, 3, '#4e4a46'); g.rect(28, 48, 5, 8, '#2e2b28');
    g.rect(52, 20, 1, 36, '#3a3836');
    g.anims.drapeaux.push({ x0: 53, y0: 21, w: 11, h: 15 });
  };

  DECORS['hambourg-ruines'] = function (g) {
    for (let y = 0; y < 62; y++) for (let x = 0; x < W; x++) { const k = Math.min(1, y / 50); g.set(x, y, k < 0.4 ? '#4a4442' : k < 0.75 ? ((x + y) % 4 ? '#5e524a' : '#6a5a4e') : ((x * 3 + y) % 5 ? '#7a6050' : '#8a6a52')); }
    for (let x = 0; x < W; x++) if (hash(x, 9) % 4 === 0) g.set(x, 46 + hash(x, 3) % 3, '#a2704c');   // lueur des incendies au loin
    // façades éventrées
    const blocs = [[0, 28, 22], [22, 36, 14], [36, 24, 18], [58, 34, 20], [84, 30, 16], [132, 26, 24], [160, 38, 12], [176, 22, 20], [200, 32, 18], [222, 27, 34]];
    blocs.forEach(([x0, top, w], k) => {
      for (let x = x0; x < x0 + w; x++) {
        const t = top + (hash(x, k) % 7) * (x % 5 === 0 ? 1 : 0.3) + (x > x0 + w * 0.6 ? Math.round((x - x0 - w * 0.6) * 0.9) : 0);
        for (let y = Math.round(t); y < 62; y++) g.set(x, y, (x + k) % 9 === 0 ? '#2a2422' : '#3a3230');
      }
      for (let y = top + 4; y < 58; y += 6) for (let x = x0 + 2; x < x0 + w - 2; x += 5) if (g.px[y] && g.px[y][x] !== undefined && hash(x, y) % 5) { g.rect(x, y, 2, 3, hash(x, y) % 3 ? '#191514' : '#8a5a3c'); }
    });
    // la flèche de l'église, seule debout
    for (let y = 2; y < 62; y++) { const w = y < 30 ? Math.max(0, Math.round((y - 2) / 6)) : 5; for (let x = 112 - w; x <= 112 + w; x++) g.set(x, y, y < 30 ? '#2e2828' : ((x + y) % 7 ? '#352e2c' : '#241e1e')); }
    g.rect(110, 36, 5, 8, '#1a1514'); g.rect(110, 48, 5, 8, '#1a1514');
    // gravats, rails tordus
    for (let y = 56; y < H; y++) for (let x = 0; x < W; x++) { const n = hash(x, y) % 11; g.set(x, y, n < 4 ? '#4a423c' : n < 7 ? '#3e3732' : n < 9 ? '#5a5048' : '#2c2622'); }
    for (let x = 140; x < 210; x++) { const y = 70 + Math.round(Math.sin(x / 6) * 1.5 + (x > 180 ? (x - 180) / 5 : 0)); g.set(x, y, '#6a5c50'); g.set(x, y + 4, '#6a5c50'); }
    // la file d'attente devant le camion de vivres
    g.rect(40, 62, 20, 8, '#3a3e32'); g.rect(56, 64, 7, 6, '#323628'); g.set(44, 70, '#111'); g.set(56, 70, '#111');
    for (let i = 0; i < 9; i++) { const x = 66 + i * 4 + (i % 2); g.rect(x, 63 + (i % 2), 2, 6, '#1e1b1a'); g.set(x, 62 + (i % 2), '#2a2624'); }
  };

  DECORS['ferme-collective'] = function (g) {
    for (let y = 0; y < 40; y++) for (let x = 0; x < W; x++) { const k = y / 40; g.set(x, y, k < 0.5 ? '#9aa2ac' : ((x + y * 2) % 6 < k * 5 ? '#b4b8b6' : '#a6acb2')); }
    for (let y = 4; y < 26; y++) for (let x = 40; x < 76; x++) { const d = Math.hypot(x - 58, (y - 14) * 1.2); if (d < 6) g.set(x, y, '#f2ead2'); else if (d < 11 && (x + y) % 2 === 0) g.set(x, y, '#d8d4c4'); }
    // champs en rangs : le vert revient, pas partout
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) {
      const rang = (y + Math.floor(x / 3)) % 3 === 0;
      const tache = Math.sin(x / 17 + Math.sin(y / 5)) + Math.sin(x / 7 + y / 3) * 0.6 + (y - 40) / 40 > 0.9;
      g.set(x, y, tache ? (rang ? '#74736a' : '#807e74') : (rang ? '#5a6e48' : (hash(x, y) % 5 ? '#6e8256' : '#76875e')));
    }
    for (let x = 0; x < W; x++) g.set(x, 40, '#6a6e62');
    // hangars neufs en béton, toits de tôle
    [[150, 26, 40], [196, 30, 34]].forEach(([x0, top, w]) => {
      g.rect(x0, top + 6, w, 40 - top, '#a29e96'); for (let x = x0; x < x0 + w; x += 3) g.rect(x, top + 6, 1, 40 - top, '#8e8a82');
      for (let y = top; y < top + 7; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) g.set(x, y, (x % 2) ? '#6e7276' : '#5e6266');
      g.rect(x0 + 6, top + 18, 8, 40 - top - 12, '#3e3c3a');
    });
    // échafaudage contre un mur encore en ruine
    g.rect(236, 18, 20, 34, '#6e665e'); for (let x = 236; x < 256; x++) if (hash(x, 2) % 3 === 0) g.rect(x, 18, 1, 3 + hash(x, 5) % 6, '#9aa2ac');
    for (let x = 232; x < 256; x += 6) g.rect(x, 14, 1, 38, '#6a5434'); for (let y = 18; y < 52; y += 8) g.rect(232, y, 24, 1, '#6a5434');
    // château d'eau, haut-parleur, barbelés
    g.rect(118, 6, 12, 8, '#8a8680'); g.rect(119, 14, 1, 26, '#6a6660'); g.rect(128, 14, 1, 26, '#6a6660'); for (let y = 16; y < 40; y += 6) g.rect(119, y, 10, 1, '#7a766e');
    g.rect(100, 12, 1, 28, '#4a4a4a'); g.rect(98, 11, 5, 3, '#3a3a3a');
    for (let x = 0; x < 96; x++) { g.set(x, 50, (x % 3) ? '#5a5a58' : '#3a3a3a'); if (x % 12 === 0) g.rect(x, 47, 1, 5, '#4a4038'); }
    // la grande bannière drapée sur le hangar
    g.anims.drapeaux.push({ x0: 162, y0: 33, w: 16, h: 22, fixe: true });
  };

  /* ---------- le mouvement ---------- */
  const NUAGE = [[0, 1, 4], [2, 0, 6], [1, 2, 8]];
  function nuages(a, t, y0, n, coul, vitesse) {
    for (let i = 0; i < n; i++) {
      const x = Math.round(((i * 83 + t * vitesse * (1 + i % 3) * 0.12) % (W + 40)) - 20), y = y0 + (i * 7) % 12;
      NUAGE.forEach(([dx, dy, w]) => a.rect(x + dx + (i % 2) * 3, y + dy, w + i % 4, 1, coul));
    }
  }
  function particules(a, t, n, coul, vx, vy, y0, y1, x0 = 0, x1 = W) {
    for (let i = 0; i < n; i++) {
      const span = y1 - y0, larg = x1 - x0;
      const y = y0 + ((i * 53 + t * vy * (0.6 + (i % 5) * 0.2)) % span + span) % span;
      const x = x0 + ((i * 97 + t * vx + Math.sin((t + i * 13) / 7) * 2) % larg + larg) % larg;
      a.set(x, y, coul[i % coul.length]);
    }
  }
  function fumee(a, t, x, y, h, coul) {
    for (let k = 0; k < h; k++) {
      const yy = y - k, xx = x + Math.round(Math.sin((t * 0.5 - k) / 4) * (k / 5)) + Math.floor(k / 4);
      const w = 1 + Math.floor(k / 3);
      for (let i = 0; i < w; i++) if (hash(i + k, Math.floor(t / 2) + k) % 4) a.set(xx - (w >> 1) + i, yy, coul[(k + i) % coul.length]);
    }
  }
  const ANIM = {
    route(a, t) {
      nuages(a, t, 4, 5, '#4a4060', 0.6);
      for (let i = 0; i < 22; i++) {
        const th = 14 + (i * 7) % 10, tx = Math.round(((i * 37 - t * 1.6) % (W + 40) + W + 40) % (W + 40)) - 20;
        for (let y = 0; y < th; y++) { const w = Math.round((th - y) * 0.45); a.rect(tx - w, 50 - y, 2 * w + 1, 1, '#121016'); }
      }
      for (let y = 56; y < H; y++) { const w = 20 + (y - 56) * 5, ph = (t * 2 + y * 3) % 11; for (let x = 128 - w + ph; x <= 128 + w; x += 11) a.set(x, y, '#54463a'); }
      particules(a, t, 10, ['#6a5a4a', '#57493c'], -3, 0.4, 60, 80);
    },
    cour(a, t) { nuages(a, t, 1, 4, '#a7aebd', 0.5); if (t % 40 < 12) { const x = 30 + (t % 40) * 6, y = 10 - Math.abs(6 - (t % 40)) / 2; a.set(x, y, '#2a2832'); a.set(x - 1, y - 1, '#2a2832'); a.set(x + 1, y - 1, '#2a2832'); } },
    'grande-salle'(a, t) { particules(a, t, 26, ['#5a4636', '#6a5440'], 0.2, 0.25, 6, 58, 20, 236); },
    etude(a, t) { particules(a, t, 18, ['#4a4858', '#56546a'], 0.15, 0.2, 10, 64, 150, 250); },
    halle(a, t) { particules(a, t, 22, ['#5a4636', '#6a5440'], 0.2, 0.25, 6, 60, 20, 240); },
    cuisine(a, t) {
      for (let y = 46; y < 66; y++) for (let x = 160; x < 210; x += 1) { const f = hash(x + t * 3, y + t) % 100; if (f < (y - 44) * 3.2) a.set(x, y, y > 60 ? '#ff9a40' : (f % 3 ? '#e06a30' : '#ffd060')); }
      fumee(a, t, 185, 29, 12, ['#3a3436', '#2e2a2c']);
      particules(a, t, 6, ['#ffb060', '#ff8040'], 0.3, -0.9, 22, 46, 170, 200);
    },
    village(a, t) { nuages(a, t, 2, 5, '#b4bac4', 0.4); fumee(a, t, 82, 30, 14, ['#c8c8cc', '#b4b4ba']); fumee(a, t, 190, 33, 14, ['#c8c8cc', '#b4b4ba']); for (let x = 0; x < W; x += 3) if (hash(x, 4) % 3 === 0) a.set(x + (Math.sin((t + x) / 5) > 0.3 ? 1 : 0), 59, '#5a6a48'); },
    'village-gris'(a, t) {
      nuages(a, t, 3, 4, '#7e8084', 0.3);
      fumee(a, t, 27, 33, 14, ['#6a6a6c', '#76767a']); fumee(a, t, 61, 25, 16, ['#6a6a6c', '#76767a']); fumee(a, t, 202, 35, 10, ['#86827e', '#76726e']);
      particules(a, t, 70, ['#d4d2cc', '#b8b6b0', '#c6c4be'], -0.4, 0.5, 0, 80);
      for (let x = 0; x < W; x += 2) if (hash(x, 7) % 3 === 0) a.set(x + (Math.sin((t + x) / 6) > 0.4 ? 1 : 0), 47 + hash(x, 2) % 3, '#8a897f');
      // trois silhouettes sur le chemin : un homme qui boite, deux enfants
      const p = (t * 0.25) % 140, x = 230 - p;
      [[0, 9, '#26231f'], [5, 6, '#2e2a26'], [9, 5, '#2e2a26']].forEach(([dx, h, c], i) => { const xx = Math.round(x + dx), b = 66 + Math.round(p / 14); a.rect(xx, b - h, 2, h, c); a.set(xx, b - h - 1, c); if (i === 0 && Math.floor(t / 3) % 2) a.set(xx + 2, b - 1, '#5a5650'); });
    },
    'hambourg-ruines'(a, t) {
      fumee(a, t, 30, 30, 26, ['#2a2422', '#342c28', '#3e3430']); fumee(a, t, 186, 24, 22, ['#2a2422', '#342c28']); fumee(a, t, 238, 28, 18, ['#2a2422', '#342c28']);
      for (let x = 0; x < W; x++) if ((hash(x, 9) + t) % 4 === 0) a.set(x, 46 + hash(x, 3) % 3, (t + x) % 3 ? '#b27a50' : '#8a6248');
      particules(a, t, 90, ['#9a928a', '#7c746c', '#b0a89e'], -0.6, 0.6, 0, 80);
    },
    'ferme-collective'(a, t) {
      nuages(a, t, 2, 6, '#c4c8cc', 0.35);
      for (let k = 0; k < 4; k++) { const ang = 0.7 + k * 0.18 + Math.sin(t / 30) * 0.03; for (let d = 12; d < 36; d += 3) if ((d + t + k) % 7 < 2) a.set(58 + Math.cos(ang) * d, 14 + Math.sin(ang) * d, '#c8c6ba'); }
      const tx = Math.round(((t * 0.6) % 200) + 10); a.rect(tx, 58, 8, 4, '#6a3a2a'); a.rect(tx + 5, 55, 3, 3, '#3a3a3a'); a.set(tx + 1, 62, '#111'); a.set(tx + 6, 62, '#111'); fumee(a, t, tx + 6, 54, 6, ['#8a8a8a']);
      for (let i = 0; i < 5; i++) { const x = 20 + i * 17 + Math.round(Math.sin((t + i * 20) / 12) * 3); a.rect(x, 64 + (i % 2) * 4, 1, 4, '#3a3630'); a.set(x, 63 + (i % 2) * 4, '#4a443c'); }
    }
  };
  ['bureau', 'chambre', 'salle-a-manger', 'appartements', 'couloir'].forEach(l => { ANIM[l] = ANIM[l] || (() => { }); });

  function animerCommun(a, t, anims) {
    anims.flammes.forEach(({ x, y, t: type }, i) => {
      const f = (t + i * 3) % 6, h = type === 'torche' ? 3 + (f % 3 === 0 ? 1 : 0) : 2 + (f === 2 ? 1 : 0), dx = (f === 1 ? -1 : f === 4 ? 1 : 0);
      for (let k = 0; k < h; k++) a.set(x + (k > 1 ? dx : 0), y - 1 - k, k === 0 ? '#ffe7a0' : k === 1 ? '#ffd060' : '#ff9a40');
      if (type === 'torche') { if (f % 2) { a.set(x - 1, y - 1, '#f0a040'); a.set(x + 1, y - 2, '#f0a040'); } if (f === 3) a.set(x + dx, y - 5, '#c06030'); }
    });
    anims.fenetres.forEach(({ x0, y0, w, h, nuit }, i) => {
      if (nuit) { for (let k = 0; k < 4; k++) { const x = x0 + (hash(k, i) % w), y = y0 + (hash(i, k) % (h - 6)); if ((t + k * 5) % 14 < 2) a.set(x, y, '#ffffff'); } }
      else { const c = (t * 0.2 + i * 10) % (w + 10) - 5; for (let y = y0 + 3; y < y0 + 6; y++) for (let x = Math.max(x0, x0 + c); x < Math.min(x0 + w, x0 + c + 6); x++) if (x !== x0 + Math.floor(w / 2)) a.set(x, y, '#dde2ea'); }
    });
    anims.bannieres.forEach(({ x0, y0, c1, c2, or }, i) => {
      for (let y = y0; y < y0 + 34; y++) {
        const dx = Math.round(Math.sin((t + i * 7) / 6 + (y - y0) / 9) * ((y - y0) / 34) * 1.6);
        for (let x = x0; x < x0 + 11; x++) {
          if (y > y0 + 28 && Math.abs(x - x0 - 5) > y0 + 33 - y) continue;
          let c = (x - x0) % 4 === 0 ? c2 : c1;
          if (y >= y0 + 10 && y < y0 + 17 && x >= x0 + 3 && x < x0 + 8) c = (x === x0 + 5 && y === y0 + 13) ? c1 : or;
          a.set(x + dx, y, c);
        }
      }
    });
    anims.drapeaux.forEach(({ x0, y0, w, h, fixe }) => drapeauColonie(a.set, x0, y0, w, h, t, !fixe));
  }

  LC.LIEUX_DECORS = Object.keys(DECORS);
  const boucles = new WeakMap();
  const enRGB = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  LC.dessinerDecor = function (canvas, lieu) {
    const g = grille();
    (DECORS[lieu] || DECORS.noir)(g);
    if (canvas.width !== W) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext('2d'), base = ctx.createImageData(W, H), cache = {};
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = g.px[y][x], rgb = cache[c] || (cache[c] = enRGB(c)), o = (y * W + x) * 4;
      base.data[o] = rgb[0]; base.data[o + 1] = rgb[1]; base.data[o + 2] = rgb[2]; base.data[o + 3] = 255;
    }
    const a = {
      set: (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); } },
      rect: (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); }
    };
    const anim = ANIM[lieu];
    const precedente = boucles.get(canvas); if (precedente) clearInterval(precedente);
    let t = Math.floor(Math.random() * 1000);
    const image = () => { ctx.putImageData(base, 0, 0); animerCommun(a, t, g.anims); if (anim) anim(a, t); t++; };
    image();
    boucles.set(canvas, setInterval(() => { if (!document.hidden && canvas.isConnected) image(); }, 125));
  };
})();
