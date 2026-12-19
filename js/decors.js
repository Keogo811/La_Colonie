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

  /* ---------- chapitre II ---------- */
  function arbre(g, x, base, h, tronc, feuilles) {
    g.rect(x - 1, base - h, 3, h, tronc);
    for (let y = base - h - 12; y < base - h + 8; y++) for (let xx = x - 10; xx <= x + 10; xx++) { const d = Math.hypot((xx - x) / 10, (y - (base - h - 2)) / 10); if (d < 1 && hash(xx, y) % 5) g.set(xx, y, feuilles[hash(xx, y) % feuilles.length]); }
  }
  function tente(g, x0, base, w, h, c1, c2) {
    for (let y = 0; y < h; y++) { const half = Math.round((y + 1) * w / (2 * h)); for (let x = -half; x <= half; x++) g.set(x0 + x, base - h + y, x < 0 ? c2 : c1); }
    for (let y = base - Math.round(h * 0.6); y < base; y++) { const half = Math.round((y - base + h * 0.6) * 0.4); for (let x = -half; x <= half; x++) g.set(x0 + x, y, '#120e0a'); }
    g.rect(x0, base - h - 3, 1, 3, '#3a2a1c');
  }
  DECORS.jardin = function (g) {
    for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 14 ? '#8a9ab8' : '#a2b0c8');
    mur(g, PIERRE.gris, 56);
    for (let y = 0; y < 18; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 10 ? '#8a9ab8' : '#a2b0c8');
    for (let i = 0; i < 8; i++) { const x0 = 4 + i * 32; for (let y = 22; y < 56; y++) for (let x = x0; x < x0 + 22; x++) { const arc = y < 32 && Math.pow((x - x0 - 11) / 11, 2) + Math.pow((32 - y) / 10, 2) > 1; if (!arc) g.set(x, y, y > 48 ? '#151319' : '#1b1920'); } g.rect(x0 + 22, 20, 10, 36, '#3a3742'); }
    for (let x = 0; x < W; x++) g.set(x, 20, '#4a4652');
    for (let y = 56; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, (x + y * 3) % 9 === 0 ? '#4a5a3a' : (hash(x, y) % 4 ? '#5a6e44' : '#66784c'));
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) if (Math.abs(x - 128) < 14 + (y - 58)) g.set(x, y, hash(x, y) % 3 ? '#7a7468' : '#86806e');
    ell2(g, 128, 64, 12, 5, '#5a5660'); ell2(g, 128, 63, 9, 3, '#18202c'); g.rect(117, 48, 2, 14, '#3a2a1c'); g.rect(137, 48, 2, 14, '#3a2a1c'); for (let x = 114; x < 143; x++) g.set(x, 47 - Math.round(4 - Math.abs(x - 128) / 4), '#5a4434');
    arbre(g, 40, 70, 16, '#3a2a1c', ['#3e5a30', '#4a6a38', '#567a40']); arbre(g, 214, 72, 18, '#3a2a1c', ['#3e5a30', '#4a6a38', '#567a40']);
    for (let x = 60; x < 100; x += 3) g.set(x, 66 + (x % 2), ['#c44a5a', '#e0c060', '#e8e0e0'][x % 3]);
    for (let x = 156; x < 196; x += 3) g.set(x, 67 + (x % 2), ['#c44a5a', '#e0c060', '#e8e0e0'][x % 3]);
  };
  function ell2(g, cx, cy, rx, ry, c) { for (let y = cy - ry; y <= cy + ry; y++) for (let x = cx - rx; x <= cx + rx; x++) if (Math.pow((x - cx) / rx, 2) + Math.pow((y - cy) / ry, 2) <= 1) g.set(x, y, c); }
  DECORS.armee = function (g) {
    for (let y = 0; y < 26; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 10 ? '#5a6078' : y < 18 ? '#8a7a88' : '#c49a88');
    mur(g, PIERRE.gris, H);
    for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 10 ? '#5a6078' : y < 16 ? '#8a7a88' : '#c49a88');
    for (let x = 0; x < W; x += 12) g.rect(x, 18, 7, 5, '#2b2935');
    sol(g, 50, DALLES.gris);
    // cinq rangs d'hommes en armure, du fond vers l'avant
    for (let r = 0; r < 5; r++) {
      const y = 46 + r * 6, pas = 5 + r, taille = 4 + r;
      for (let x = (r % 2) * 2; x < W; x += pas) {
        g.rect(x, y - taille, Math.max(2, r), taille, r % 2 ? '#7a808c' : '#6a707c');
        g.rect(x, y - taille - 2, Math.max(2, r), 2, '#9aa2ae');
        if (x % (pas * 3) === 0) { g.rect(x + 1, y - taille - 10 - r, 1, 10 + r, '#4a3a2a'); g.set(x + 1, y - taille - 11 - r, '#c8ccd4'); }
        g.anims.reflets = g.anims.reflets || []; if (hash(x, r) % 7 === 0) g.anims.reflets.push([x, y - taille - 2]);
      }
    }
    banniere(g, 20, 2, '#1f3a6e', '#172c54', '#d4af5a'); banniere(g, 225, 2, '#1f3a6e', '#172c54', '#d4af5a');
  };
  DECORS['village-brule'] = function (g) {
    for (let y = 0; y < 44; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 20 ? '#6e7076' : ((x + y) % 5 ? '#80807e' : '#8a8884'));
    for (let x = 0; x < W; x++) { const c = 42 + Math.round(Math.sin(x / 14) * 2); for (let y = c; y < H; y++) g.set(x, y, hash(x, y) % 6 ? '#4a4a3a' : '#3e3e30'); }
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#3a342c' : '#2e2924');
    // maisons incendiées : murs noircis, charpentes à nu
    [[10, 30], [50, 26], [150, 28], [196, 32]].forEach(([x0, w], k) => {
      g.rect(x0, 44, w, 16, k % 2 ? '#3a342e' : '#2e2a26');
      for (let x = x0; x < x0 + w; x++) if (hash(x, k) % 3 === 0) g.rect(x, 44 + hash(x, 1) % 6, 1, 3, '#1a1714');
      for (let x = x0 + 2; x < x0 + w - 2; x += 5) for (let y = 0; y < 10; y++) if (Math.abs(x - x0 - w / 2) <= (10 - y) * w / 20) g.set(x + (y % 2), 34 + y, '#1e1a16');
      g.rect(x0 + 4, 50, 5, 10, '#100e0c');
      g.anims.braises = g.anims.braises || []; g.anims.braises.push([x0 + w / 2, 44]);
    });
    // l'église, presque intacte
    g.rect(104, 30, 34, 30, '#5e5a52'); g.rect(114, 14, 14, 18, '#5e5a52'); for (let x = 104; x < 138; x++) if (hash(x, 4) % 3 === 0) g.rect(x, 30, 1, 2 + hash(x, 8) % 5, '#3a3632'); for (let y = 6; y < 14; y++) { const w = (y - 6); g.rect(121 - w, y, 2 * w, 1, '#4a4440'); }
    g.rect(118, 44, 6, 16, '#2a2420'); g.rect(119, 20, 4, 6, '#2a2420'); g.rect(120, 2, 1, 5, '#3a3430'); g.rect(118, 3, 5, 1, '#3a3430');
    // charrette renversée, clôture brisée
    g.rect(80, 62, 14, 4, '#4a3624'); ell2(g, 84, 67, 3, 3, '#2a1e14'); for (let x = 170; x < 196; x += 4) g.rect(x, 60 + (x % 8 === 0 ? 2 : 0), 1, 5 - (x % 3), '#3a2a1c');
  };
  DECORS.foret = function (g) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 30 ? (hash(x, y) % 3 ? '#2e3a26' : '#3a4a2e') : '#26301e');
    for (let i = 0; i < 26; i++) { const x = (i * 41) % W, w = 2 + i % 4, c = i % 3 ? '#1e1610' : '#2a2016'; g.rect(x, 0, w, 66, c); }
    for (let i = 0; i < 12; i++) { const x = (i * 67 + 20) % W, w = 4 + i % 3; g.rect(x, 0, w, H, '#16100c'); g.rect(x, 0, 1, H, '#2e2418'); }
    for (let y = 60; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#2a2a18' : '#3a3420');
    for (let x = 0; x < W; x++) for (let y = 54; y < 64; y++) if (hash(x, y) % 3 === 0 && y > 56 + hash(x, 1) % 6) g.set(x, y, hash(x, y) % 2 ? '#3a5028' : '#2e4220');
    g.anims.rayons = [[60, 0], [150, 0], [210, 0]];
  };
  DECORS['camp-nuit'] = function (g) {
    for (let y = 0; y < 40; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 97 === 0 ? '#c8c8d8' : (y < 20 ? '#0c0e1a' : '#121628'));
    for (let x = 0; x < W; x++) { const c = 26 + Math.round(Math.sin(x / 5) * 3 + Math.sin(x / 13) * 4); for (let y = c; y < 48; y++) g.set(x, y, '#080a0c'); }
    for (let y = 48; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#14180e' : '#1a1e12');
    tente(g, 40, 56, 30, 16, '#4a4030', '#3a3226'); tente(g, 110, 52, 24, 12, '#3e3628', '#30291e'); tente(g, 196, 58, 34, 18, '#4a4030', '#3a3226'); tente(g, 236, 52, 20, 10, '#3e3628', '#30291e');
    g.anims.feux = [[76, 66], [160, 62]];
    [[76, 66], [160, 62]].forEach(([x, y]) => { halo(g, x, y - 3, 16, '#2e2014'); g.rect(x - 4, y, 9, 2, '#2a1c10'); });
    for (let k = 0; k < 6; k++) g.rect(60 + k * 5 + (k > 2 ? 18 : 0), 62 + (k % 2), 2, 5, '#0a0806');
  };
  DECORS['clairiere-nuit'] = function (g) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 20 ? '#0a0c14' : '#0c0e10');
    for (let i = 0; i < 22; i++) { const x = (i * 37 + 5) % W, w = 3 + i % 4; if (Math.abs(x - 128) > 40) g.rect(x, 0, w, 64, i % 2 ? '#050505' : '#08080a'); }
    for (let x = 0; x < W; x++) for (let y = 0; y < 24; y++) if (Math.abs(x - 128) > 30 - y && hash(x, y) % 3) g.set(x, y, '#060708');
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#141610' : '#1a1c14');
    ell2(g, 128, 66, 46, 8, '#1a1c14');
  };
  DECORS['clairiere-pluie'] = function (g) {
    DECORS['clairiere-nuit'](g);
    ell2(g, 100, 70, 10, 2, '#1e2430'); ell2(g, 160, 72, 14, 2, '#1e2430');
    g.anims.pluie = true;
  };
  DECORS['tente-duc'] = function (g) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const pli = Math.abs(((x + 32) % 64) - 32); g.set(x, y, y < 64 ? (pli < 3 ? '#6a5a40' : pli > 28 ? '#8a7656' : '#7e6c4e') : (hash(x, y) % 4 ? '#3a3024' : '#463a2a')); }
    for (let x = 0; x < W; x++) g.set(x, 63, '#4a3c2a');
    g.rect(127, 0, 2, 64, '#4a3a26');
    for (let y = 8; y < 64; y++) for (let x = 200; x < 236; x++) if (Math.abs(x - 218) < (y - 8) * 0.35) g.set(x, y, (x + y) % 4 ? '#c8c2a8' : '#b8b296');
    g.rect(60, 50, 50, 4, '#4a3422'); g.rect(62, 54, 2, 12, '#3a2818'); g.rect(106, 54, 2, 12, '#3a2818'); g.rect(70, 46, 22, 4, '#d8cdb0'); for (let x = 72; x < 90; x += 3) g.set(x, 47, '#6a5a40');
    g.rect(152, 30, 10, 3, '#848c99'); g.rect(150, 33, 14, 14, '#6a707c'); g.rect(156, 47, 2, 18, '#3a3024'); g.rect(153, 22, 8, 8, '#9aa2ae');
    g.rect(14, 54, 40, 6, '#5a4a36'); g.rect(14, 52, 12, 3, '#d8d0c0');
    g.anims.flammes.push({ x: 100, y: 40, t: 'bougie' });
    halo(g, 100, 38, 14, '#9a8460');
    g.rect(98, 40, 5, 6, '#3a3a3a'); g.rect(97, 39, 7, 1, '#5a5a5a');
  };

  /* ---------- chapitre III ---------- */
  function assombrir(g, f, teinte) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = g.px[y][x]; if (!c || c[0] !== '#') continue;
      const r = parseInt(c.slice(1, 3), 16), v = parseInt(c.slice(3, 5), 16), b = parseInt(c.slice(5, 7), 16);
      const h = n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
      g.px[y][x] = '#' + h(r * f + teinte[0]) + h(v * f + teinte[1]) + h(b * f + teinte[2]);
    }
  }
  DECORS['jardin-nuit'] = function (g) {
    DECORS.jardin(g); assombrir(g, 0.32, [4, 6, 16]);
    for (let x = 0; x < W; x++) for (let y = 0; y < 18; y++) if (hash(x, y) % 89 === 0) g.set(x, y, '#d8d8e8');
    [[36, 40], [100, 40], [164, 40], [228, 40]].forEach(([x, y]) => { halo(g, x, y, 10, '#3a2e1e'); g.rect(x - 1, y, 3, 4, '#c89a40'); g.anims.flammes.push({ x, y, t: 'bougie' }); });
  };
  DECORS.fete = function (g) {
    DECORS['grande-salle'](g);
    for (let x = 0; x < W; x++) { const y = 3 + Math.round(Math.abs(Math.sin(x / 10)) * 6); g.set(x, y, '#3a5a30'); if (x % 5 === 0) g.set(x, y + 1, ['#d04a5a', '#e8d070', '#f0e8f0', '#6aa0d8'][x % 4]); }
    for (let x = 20; x < 240; x += 13) { g.rect(x, 54, 6, 4, '#e8d8c0'); g.set(x + 2, 53, '#c04a4a'); g.set(x + 3, 53, '#f0f0f0'); }
    g.anims.confettis = true;
  };
  DECORS.examen = function (g) {
    mur(g, PIERRE.chaud, H);
    for (let i = 0; i < 4; i++) { const x0 = 20 + i * 64; for (let y = 6; y < 56; y++) for (let x = x0; x < x0 + 26; x++) { const arc = y < 18 && Math.pow((x - x0 - 13) / 13, 2) + Math.pow((18 - y) / 12, 2) > 1; if (!arc) g.set(x, y, '#17120f'); } }
    banniere(g, 120, 2, '#1f3a6e', '#172c54', '#d4af5a');
    sol(g, 60, DALLES.chaud);
    // le dais ducal, la table des juges, la petite table de l'élève
    g.rect(96, 40, 64, 4, '#5a1e24'); g.rect(96, 44, 64, 16, '#3a1418');
    g.rect(20, 56, 60, 4, '#5a3a24'); g.rect(22, 60, 2, 10, '#2e1e14'); g.rect(76, 60, 2, 10, '#2e1e14'); for (let x = 26; x < 76; x += 9) g.rect(x, 53, 6, 3, '#d8cdb0');
    g.rect(170, 60, 26, 3, '#5a3a24'); g.rect(172, 63, 2, 8, '#2e1e14'); g.rect(192, 63, 2, 8, '#2e1e14');
    for (let i = 0; i < 4; i++) { const x = 178 + (i % 2) * 6, y = 56 + Math.floor(i / 2) * 2; g.rect(x, y, 2, 2, i % 2 ? '#f0ece4' : '#1a1814'); }
    [54, 182].forEach(x => torche(g, x, 30));
  };
  // le film projeté : un rectangle de lumière sur le mur de la chambre, image sépia qui tremble
  const IMAGES = {
    plaine(c) { for (let y = 0; y < 34; y++) for (let x = 0; x < 64; x++) c(x, y, y < 18 ? 0.25 + y * 0.01 : 0.55 + ((x + y * 3) % 7 < 2 ? 0.15 : 0)); [[30, 24], [31, 24], [30, 25], [31, 25], [30, 26]].forEach(([x, y]) => c(x, y, 0.95)); },
    noir(c) { for (let y = 0; y < 34; y++) for (let x = 0; x < 64; x++) c(x, y, 0.04 + ((x * 7 + y * 13) % 17 === 0 ? 0.08 : 0)); },
    foret(c) { for (let y = 0; y < 34; y++) for (let x = 0; x < 64; x++) c(x, y, (x * 5) % 9 < 3 ? 0.12 : 0.35); [[32, 25], [32, 26], [32, 27]].forEach(([x, y]) => c(x, y, 0.95)); [[22, 22], [26, 21], [38, 21], [42, 22]].forEach(([x, y]) => { for (let k = 0; k < 8; k++) c(x, y + k, 0.06); }); },
    prison(c) { for (let y = 0; y < 34; y++) for (let x = 0; x < 64; x++) c(x, y, x % 8 === 0 ? 0.08 : 0.3 + (y > 28 ? 0.1 : 0)); [[26, 24], [26, 25], [26, 26], [36, 24], [36, 25], [36, 26]].forEach(([x, y]) => c(x, y, 0.95)); },
    fuite(c) { for (let y = 0; y < 34; y++) for (let x = 0; x < 64; x++) c(x, y, y < 16 ? 0.3 : 0.55); for (let k = 0; k < 3; k++) { c(28 + k, 25, 0.95); c(34 + k, 25, 0.95); } c(28, 24, 0.95); c(36, 24, 0.95); },
    lune(c) { for (let y = 0; y < 34; y++) for (let x = 0; x < 64; x++) { const d = Math.hypot(x - 46, y - 9); c(x, y, d < 5 ? 0.95 : 0.12 + (y > 26 ? 0.2 : 0)); } [[28, 28], [29, 28], [31, 28], [32, 28]].forEach(([x, y]) => c(x, y, 0.8)); }
  };
  const SEPIA = v => { const k = Math.max(0, Math.min(1, v)); const h = n => Math.round(n).toString(16).padStart(2, '0'); return '#' + h(40 + 210 * k) + h(32 + 190 * k) + h(22 + 150 * k); };
  function chambreNoire(g) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, (x + y) % 7 === 0 ? '#0e0c0a' : '#090807');
    for (let y = 64; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#14100c' : '#1a140e');
    g.rect(224, 50, 12, 8, '#2a2a2e'); g.rect(226, 58, 1, 14, '#1e1e20'); g.rect(233, 58, 1, 14, '#1e1e20'); ell2(g, 222, 53, 2, 2, '#3a3a40');
  }
  Object.keys(IMAGES).forEach(nom => {
    DECORS['film-' + nom] = function (g) {
      chambreNoire(g);
      for (let x = 168; x < 222; x++) for (let y = 8; y < 76; y++) { const t = (222 - x) / 54, half = 2 + t * 32; if (Math.abs(y - 53 + t * 11) < half && hash(x, y) % 7 === 0) g.set(x, y, '#2a2418'); }
      g.rect(38, 6, 132, 72, '#1a1610');
      IMAGES[nom]((x, y, v) => g.rect(40 + 2 * x, 8 + 2 * y, 2, 2, SEPIA(v)));
      g.anims.film = nom;
    };
  });

  /* ---------- chapitre IV : l'automne du Duc ---------- */
  function merlons(g, y0, P) {          // créneaux du chemin de ronde, au premier plan
    for (let y = y0; y < H; y++) for (let x = 0; x < W; x++) {
      const m = Math.floor(x / 22) % 2 === 0;
      if (y < y0 + 8 && !m) continue;
      const joint = (y - y0) % 6 === 5 || (x + ((Math.floor((y - y0) / 6) % 2) * 6)) % 12 === 11;
      g.set(x, y, joint ? P[3] : P[(hash(Math.floor(x / 12), Math.floor((y - y0) / 6)) % 3)]);
    }
  }
  function vehicule(g, x0, base, sombre) {   // le char de métal sans cheval : demi-chenillé gris, capot long
    const C = sombre ? { D: '#16181c', M: '#24282e', L: '#343a42', R: '#4a525c' } : { D: '#24272c', M: '#3a3f46', L: '#545a63', R: '#737b86' };
    for (let x = 0; x < 58; x++) {               // caisse
      const top = x < 22 ? 9 : x < 30 ? 9 - (x - 22) : 1;
      for (let y = top; y < 16; y++) g.set(x0 + x, base - 16 + y, y === top ? C.R : (y < top + 2 ? C.L : (x % 9 === 0 ? C.D : C.M)));
    }
    for (let x = 30; x < 50; x++) for (let y = 2; y < 6; y++) g.set(x0 + x, base - 16 + y, y === 2 ? '#6a7a8a' : '#2a3440');   // pare-brise et ouverture
    for (let x = 0; x < 20; x += 3) g.set(x0 + x + 1, base - 5, C.D);                                                           // calandre
    g.rect(x0 + 2, base - 7, 3, 2, '#c8c2a0');                                                                                  // phare
    ell2(g, x0 + 10, base, 5, 5, '#121315'); ell2(g, x0 + 10, base, 2, 2, C.L);                                                // roue avant
    g.rect(x0 + 28, base - 4, 30, 8, '#121315'); for (let x = 28; x < 58; x += 3) g.set(x0 + x, base - 4, C.L);               // chenille
    [32, 39, 46, 53].forEach(x => { ell2(g, x0 + x, base, 3, 3, '#1a1c20'); g.set(x0 + x, base, C.R); });
    g.rect(x0 + 40, base - 12, 1, 2, '#b8bcc4'); g.rect(x0 + 41, base - 12, 6, 1, '#b8bcc4');                                   // signe blanc peint, illisible
    g.rect(x0 + 52, base - 26, 1, 12, '#5a5e66');                                                                               // antenne
  }
  function foule(g, x0, x1, y, n, couleurs) {
    for (let i = 0; i < n; i++) {
      const x = x0 + (hash(i, 7) % (x1 - x0)), h = 6 + hash(i, 3) % 4, yy = y + (hash(i, 5) % 4);
      const c = couleurs[i % couleurs.length];
      g.rect(x, yy - h, 2, h, c); g.set(x, yy - h - 1, '#d2b8a0'); g.set(x + 1, yy - h - 1, '#b89a84');
      if (hash(i, 9) % 4 === 0) g.rect(x - 1, yy - h + 2, 4, 3, '#5a4a36');   // ballots
    }
  }
  DECORS['champs-secs'] = function (g) {
    for (let y = 0; y < 40; y++) for (let x = 0; x < W; x++) { const k = y / 40; g.set(x, y, k < 0.4 ? '#b8b4a6' : ((x + y * 3) % 7 < k * 6 ? '#d2c4a0' : '#c4bca6')); }
    for (let y = 2; y < 26; y++) for (let x = 190; x < 236; x++) { const d = Math.hypot(x - 212, (y - 12) * 1.2); if (d < 5) g.set(x, y, '#f8f0d8'); else if (d < 12 && (x + y) % 2 === 0) g.set(x, y, '#e2d6b4'); }
    for (let x = 0; x < W; x++) { const h = 34 + Math.round(Math.sin(x / 23) * 2 + Math.sin(x / 7) * 0.8); for (let y = h; y < 40; y++) g.set(x, y, '#9a8e76'); }
    // les champs : terre fendue, tiges clairsemées, quelques fermes
    for (let y = 40; y < 64; y++) for (let x = 0; x < W; x++) {
      const sillon = (y + Math.floor(x / 9)) % 4 === 0, fente = hash(x, y) % 23 === 0 || (hash(Math.floor(x / 3), y) % 41 === 0);
      g.set(x, y, fente ? '#5a4632' : sillon ? '#7a6248' : (hash(x, y) % 5 ? '#94785a' : '#a08466'));
      if (hash(x, y * 7) % 19 === 0 && y > 44) { g.set(x, y - 1, '#a8a060'); g.set(x, y - 2, '#8a8248'); }
    }
    [[40, 38], [120, 37], [176, 39]].forEach(([x, y]) => { g.rect(x, y, 10, 5, '#7a6a58'); for (let k = 0; k < 4; k++) g.rect(x - 1 + k, y - 4 + k, 12 - 2 * k, 1, '#5a4a3c'); });
    for (let x = 84; x < 92; x++) for (let y = 34; y < 40; y++) if ((x + y) % 2) g.set(x, y, '#6a6a5a');   // moulin brûlé, au loin
    merlons(g, 64, PIERRE.gris);
  };
  DECORS['salle-conseil'] = function (g) {
    mur(g, PIERRE.chaud, H);
    fenetre(g, 14, 8, 18, 34, false); fenetre(g, 224, 8, 18, 34, false);
    // la grande carte du duché, punaisée au mur
    g.rect(80, 6, 96, 40, '#3a2a1c'); g.rect(82, 8, 92, 36, '#d6c8a2');
    for (let y = 8; y < 44; y++) for (let x = 82; x < 174; x++) if (hash(x, y) % 9 === 0) g.set(x, y, '#c8b894');
    const bord = [[92, 14], [110, 11], [130, 13], [150, 12], [164, 18], [166, 30], [156, 38], [134, 40], [112, 38], [94, 34], [88, 24]];
    for (let i = 0; i < bord.length; i++) { const [a, b] = bord[i], [c, d] = bord[(i + 1) % bord.length]; for (let k = 0; k <= 10; k++) g.set(a + (c - a) * k / 10, b + (d - b) * k / 10, '#6a4a30'); }
    [[128, 24, '#8a2a2a'], [100, 30, '#2a2a2a'], [150, 34, '#2a2a2a'], [140, 16, '#2a2a2a'], [112, 18, '#3a5a3a']].forEach(([x, y, c]) => { g.set(x, y, c); g.set(x + 1, y, c); g.set(x, y + 1, c); });
    for (let x = 100; x < 160; x++) if (x % 4 < 2) g.set(x, 36 + Math.round((x - 100) / 30), '#8a2a2a');                           // la frontière sud, au crayon rouge
    banniereFixe(g, 54, 6, '#7a1f24', '#5e171b', '#d4af5a'); banniereFixe(g, 191, 6, '#1f3a6e', '#172c54', '#d4af5a');
    torche(g, 44, 34); torche(g, 212, 34);
    sol(g, 62, DALLES.chaud);
    // la table du conseil, chargée de registres
    g.rect(30, 56, 196, 5, '#5a3a24'); g.rect(30, 61, 196, 2, '#2e1e14');
    for (let x = 36; x < 222; x += 14) { g.rect(x, 52, 9, 4, hash(x, 1) % 3 ? '#d8cdb0' : '#b8a888'); if (hash(x, 2) % 2) g.rect(x + 2, 50, 5, 2, '#6a3a2a'); }
    for (let x = 34; x < 226; x += 24) { g.rect(x, 63, 8, 6, '#3a2618'); g.rect(x, 48, 2, 8, '#3a2618'); }
    bougie(g, 128, 50);
  };
  DECORS.armurerie = function (g) {
    mur(g, PIERRE.gris, H);
    fenetre(g, 120, 6, 14, 22, false);
    // râteliers à moitié vides : des lances, des trous, de la rouille
    for (let r = 0; r < 3; r++) {
      const x0 = 12 + r * 84; g.rect(x0, 18, 64, 2, '#4a3424'); g.rect(x0, 54, 64, 2, '#4a3424');
      for (let k = 0; k < 16; k++) {
        if (hash(k, r) % 5 < 3) continue;                                                // emplacement vide
        const x = x0 + 2 + k * 4; g.rect(x, 8, 1, 50, '#5a4430'); g.set(x, 7, '#a3a9bc'); g.set(x, 6, '#c8ccd4');
        if (hash(k, r + 7) % 3 === 0) { g.set(x, 6, '#8a5a3a'); g.set(x, 7, '#6a4a30'); }
      }
      for (let k = 0; k < 16; k += 4) g.rect(x0 + 2 + k * 4, 20, 2, 2, '#2a2620');      // crochets nus
    }
    // un mannequin d'armure sans armure, deux épées rouillées sur une table
    g.rect(178, 22, 2, 40, '#4a3424'); g.rect(172, 26, 14, 2, '#4a3424'); ell2(g, 179, 19, 3, 3, '#5a4430');
    g.rect(60, 60, 40, 3, '#5a3a24'); g.rect(62, 58, 30, 1, '#7a6a5a'); g.rect(66, 57, 28, 1, '#8a5a3a'); for (let x = 70; x < 92; x += 5) g.set(x, 58, '#9a5a2a');
    sol(g, 66, DALLES.gris);
  };
  DECORS['poste-trieres'] = function (g) {
    ciel(g, '#7a7e86', '#8a8e94', 40);
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 17) * 3 + Math.sin(x / 6)); for (let y = h; y < 42; y++) g.set(x, y, '#5a6058'); }
    // le mur de béton coulé, les meurtrières, la tour de guet
    g.rect(0, 30, W, 26, '#8e8a82'); for (let x = 0; x < W; x += 16) g.rect(x, 30, 1, 26, '#7a766e'); for (let x = 0; x < W; x++) if (hash(x, 1) % 5 === 0) g.set(x, 30 + hash(x, 3) % 26, '#7e7a72');
    for (let x = 12; x < W; x += 32) g.rect(x, 38, 8, 2, '#1a1a1c');
    g.rect(196, 4, 22, 26, '#7e7a72'); g.rect(192, 2, 30, 4, '#5e5a54'); g.rect(200, 10, 14, 4, '#1a1a1c'); g.rect(214, 0, 1, 4, '#3a3a3a');
    g.rect(150, 0, 1, 30, '#4a4a4a'); for (let y = 2; y < 28; y += 5) { g.set(149, y, '#4a4a4a'); g.set(151, y, '#4a4a4a'); }   // antenne
    g.rect(40, 6, 1, 24, '#3a3836'); g.anims.drapeaux.push({ x0: 41, y0: 7, w: 12, h: 16 });
    // le portail, les barbelés
    g.rect(96, 36, 32, 20, '#2a2a2c'); for (let x = 96; x < 128; x += 4) g.rect(x, 36, 1, 20, '#4a4a4e');
    for (let x = 0; x < W; x++) { if (x > 92 && x < 132) continue; g.set(x, 58 + (x % 4 === 0 ? 1 : 0), (x % 3) ? '#5a5a58' : '#3a3a3a'); g.set(x, 61, (x % 2) ? '#5a5a58' : '#2e2e2e'); if (x % 14 === 0) g.rect(x, 56, 1, 8, '#4a4038'); }
    for (let y = 64; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#5e5a54' : '#6e6a62');
    for (let y = 56; y < 64; y++) for (let x = 92; x < 132; x++) g.set(x, y, hash(x, y) % 3 ? '#5a5650' : '#66625a');
    vehicule(g, 160, 72);
    g.rect(20, 52, 8, 3, '#3a3a3a'); g.rect(22, 50, 4, 2, '#d8d4b0');   // projecteur
  };
  DECORS['bureau-gouverneur'] = function (g) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 46 ? ((x + y * 2) % 11 === 0 ? '#c8c0ae' : '#d2cab8') : (x % 12 === 0 ? '#4a3626' : '#5e4430'));
    for (let x = 0; x < W; x++) { g.set(x, 46, '#3a2a1c'); g.set(x, 45, '#e2dccc'); }
    fenetre(g, 196, 8, 36, 32, false);
    // la carte du continent, sous verre ; le portrait encadré
    g.rect(16, 6, 70, 34, '#2a2a2c'); g.rect(18, 8, 66, 30, '#c8d2c0');
    for (let y = 8; y < 38; y++) for (let x = 18; x < 84; x++) { const n = Math.sin(x / 7) + Math.sin(y / 4 + x / 13); if (n > 0.6) g.set(x, y, '#a6b48e'); if (n > 1.3) g.set(x, y, '#8a9a72'); }
    [[62, 24], [63, 24], [62, 25]].forEach(([x, y]) => g.set(x, y, '#9a1b1f')); for (let x = 66; x < 82; x++) if (x % 2) g.set(x, 22, '#9a1b1f');
    g.rect(108, 4, 30, 38, '#6a5226'); g.rect(110, 6, 26, 34, '#3a3a40');
    for (let y = 6; y < 40; y++) for (let x = 110; x < 136; x++) { const d = Math.hypot((x - 123) / 8, (y - 18) / 9); if (d < 1) g.set(x, y, d < 0.75 ? '#d8c8b4' : '#b8a48e'); if (y > 26 && Math.abs(x - 123) < 10 + (y - 26) * 0.4) g.set(x, y, '#1e1e24'); }
    for (let y = 9; y < 16; y++) for (let x = 115; x < 132; x++) if (Math.hypot((x - 123) / 9, (y - 13) / 4) < 1) g.set(x, y, '#d8c070');   // cheveux clairs, sous la lampe
    g.rect(112, 42, 22, 2, '#c8b070');
    // le drapeau roulé à la hampe, dans l'angle
    g.rect(170, 4, 1, 52, '#5a4a30'); g.anims.drapeaux.push({ x0: 171, y0: 6, w: 9, h: 22, fixe: true });
    // le bureau, la lampe électrique, le poste de radio, le téléphone de campagne
    g.rect(60, 52, 120, 6, '#4a3020'); g.rect(60, 58, 120, 2, '#2a1a12'); g.rect(64, 60, 6, 14, '#3a2418'); g.rect(170, 60, 6, 14, '#3a2418');
    halo(g, 151, 46, 11, '#c8bea6'); g.rect(150, 41, 2, 11, '#2a2a2a'); g.rect(146, 50, 10, 2, '#2a2a2a'); for (let k = 0; k < 4; k++) g.rect(146 - k, 37 + k, 11 + 2 * k, 1, k % 2 ? '#2a4a2a' : '#3a5a36'); g.rect(147, 41, 9, 1, '#f0e6b8');
    g.rect(80, 46, 22, 6, '#3a3a36'); for (let x = 82; x < 100; x += 4) g.set(x, 48, '#c8a040'); g.set(98, 50, '#e04030');
    g.rect(110, 49, 8, 3, '#1a1a1a'); g.rect(118, 50, 10, 2, '#d8d0bc'); g.rect(130, 50, 8, 2, '#d8d0bc');
    for (let y = 62; y < H; y++) for (let x = 0; x < W; x++) if (hash(x, y) % 7 === 0) g.set(x, y, '#6a4c36');
    g.rect(90, 66, 70, 14, '#6a1a1e'); for (let x = 92; x < 158; x += 4) g.set(x, 67, '#8a2a2a');   // tapis
  };
  DECORS['route-sud'] = function (g) {
    for (let y = 0; y < 36; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 16 ? '#a8b4c4' : ((x + y) % 5 ? '#c4c6c0' : '#d2cebe'));
    for (let y = 0; y < 18; y++) for (let x = 20; x < 56; x++) { const d = Math.hypot(x - 38, (y - 6) * 1.2); if (d < 5) g.set(x, y, '#fffaea'); else if (d < 11 && (x + y) % 2 === 0) g.set(x, y, '#e8e2cc'); }
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 19) * 4 + Math.sin(x / 8) * 1.5); for (let y = h; y < 40; y++) g.set(x, y, '#8a8a6a'); }
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#a89a6a' : '#b8a878');
    for (let x = 0; x < W; x += 2) if (hash(x, 3) % 3 === 0) { g.set(x, 44 + hash(x, 1) % 20, '#c8b880'); g.set(x, 43 + hash(x, 1) % 20, '#d8c88a'); }
    for (let y = 46; y < H; y++) { const w = 6 + (y - 46) * 2.8; for (let x = 128 - w; x <= 128 + w; x++) g.set(x + (y - 46) * 0.8, y, hash(x, y) % 4 ? '#c2ae84' : '#ccb890'); }
    [[30, 44], [214, 48]].forEach(([x, b]) => arbre(g, x, b, 10, '#4a3a2a', ['#7a7a48', '#8a8a50', '#6a6a40']));
  };
  DECORS['village-sud'] = function (g) {
    for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 12 ? '#9aaabe' : '#bcc2c4');
    for (let x = 0; x < W; x++) { const c = 26 + Math.round(Math.sin(x / 21) * 2); for (let y = c; y < 34; y++) g.set(x, y, '#8a8a68'); }
    for (let y = 34; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#b49e74' : '#a48e66');
    // maisons de torchis et de pierre, toits de chaume
    [[4, 26, 36], [44, 30, 30], [150, 28, 34], [190, 24, 40], [232, 30, 26]].forEach(([x0, top, w], k) => {
      g.rect(x0, top + 8, w, 46 - top, k % 2 ? '#c8b494' : '#a89a86');
      for (let x = x0; x < x0 + w; x++) if (hash(x, k) % 6 === 0) g.rect(x, top + 10, 1, 30 - top, '#8a7a62');
      for (let y = 0; y < 9; y++) for (let x = -2; x < w + 2; x++) if (Math.abs(x - w / 2) <= (y + 1) * w / 16 + 2) g.set(x0 + x, top + y, hash(x, y) % 3 ? '#8a7448' : '#9a8454');
      g.rect(x0 + Math.floor(w / 2) - 2, 46, 5, 8, '#3a2a1c'); g.rect(x0 + 4, 40, 4, 4, '#2a2018');
    });
    // le puits, le muret, les charrettes
    g.rect(110, 44, 16, 8, '#8a8274'); g.rect(108, 42, 20, 2, '#6a6458'); g.rect(110, 32, 1, 10, '#4a3a2a'); g.rect(125, 32, 1, 10, '#4a3a2a'); g.rect(109, 31, 18, 2, '#5a4430');
    g.rect(0, 60, 96, 6, '#9a9284'); for (let x = 0; x < 96; x += 6) g.set(x, 61, '#7a7264');
    g.rect(170, 58, 22, 5, '#5a4028'); ell2(g, 174, 65, 3, 3, '#3a2a1c'); ell2(g, 188, 65, 3, 3, '#3a2a1c');
    foule(g, 70, 190, 62, 30, ['#6a5a48', '#5a4a3c', '#7a6a58', '#4a5a4a', '#7a5a4a']);
  };
  DECORS['colonne-nuit'] = function (g) {
    for (let y = 0; y < 34; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 89 === 0 ? '#c8c8d8' : (y < 16 ? '#0a0c16' : '#10131f'));
    for (let x = 0; x < W; x++) { const h = 28 + Math.round(Math.sin(x / 13) * 3); for (let y = h; y < 40; y++) g.set(x, y, '#07080b'); }
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#0e100c' : '#13150f');
    for (let y = 44; y < 72; y++) { const yy = y, x = Math.round(256 - (y - 44) * 9.2); for (let k = -3; k <= 3; k++) g.set(x + k * 2, yy, '#1a1812'); }
    g.anims.colonne = true;
  };
  DECORS['camp-refugies'] = function (g) {
    for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 12 ? '#7a7e88' : '#8a8c92');
    // les murs du château, au fond
    for (let y = 8; y < 44; y++) for (let x = 0; x < W; x++) { const row = Math.floor(y / 5); if ((x + (row % 2) * 4) % 8 === 7 || y % 5 === 4) g.set(x, y, '#3a3842'); else g.set(x, y, hash(Math.floor(x / 8), row) % 3 ? '#56545e' : '#5e5c66'); }
    for (let x = 0; x < W; x += 10) g.rect(x, 4, 6, 4, '#56545e');
    g.rect(110, 24, 26, 20, '#1e1c22');
    for (let y = 44; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#4a4434' : '#3e3a2c');
    // abris de toile, huttes de branchages, cordes à linge
    [[20, 62, 26, 14], [62, 58, 22, 12], [150, 60, 28, 14], [204, 64, 30, 16], [244, 56, 18, 10]].forEach(([x, b, w, h], i) => tente(g, x, b, w, h, i % 2 ? '#7a7058' : '#8a8064', i % 2 ? '#5e5644' : '#6a624c'));
    [[100, 60], [186, 54]].forEach(([x0, b]) => { for (let k = 0; k < 14; k++) for (let y = 0; y < 10; y++) if (Math.abs(k - 7) <= y * 0.8) g.set(x0 + k, b - 10 + y, (k + y) % 3 ? '#3a2e1c' : '#4a3a24'); });
    for (let x = 30; x < 60; x++) g.set(x, 46 + Math.round(Math.pow((x - 45) / 15, 2) * 3), '#6a6050'); [34, 40, 47, 53].forEach(x => g.rect(x, 48, 3, 4, ['#a8a090', '#7a6a8a', '#9a7a6a', '#c8c0b0'][x % 4]));
    g.anims.feux = [[86, 70], [136, 66], [232, 72]];
    [[86, 70], [136, 66], [232, 72]].forEach(([x, y]) => g.rect(x - 4, y, 9, 2, '#2a1c10'));
    foule(g, 40, 220, 74, 16, ['#3a342a', '#4a4032', '#2e2a24']);
  };
  DECORS.petrole = function (g) {
    ciel(g, '#8a8a88', '#9c9a94', 36);
    for (let x = 0; x < W; x++) { const h = 32 + Math.round(Math.sin(x / 15) * 2); for (let y = h; y < 40; y++) g.set(x, y, '#6e6c5e'); }
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#7a7056' : '#6a624c');
    for (let x = 0; x < W; x += 2) if (hash(x, 5) % 3 === 0) { const y = 42 + hash(x, 2) % 34; g.set(x, y, '#8a8060'); g.set(x, y - 1, '#9a9070'); }
    // la terre noircie, la flaque qui suinte
    for (let y = 52; y < 76; y++) for (let x = 60; x < 200; x++) { const d = Math.hypot((x - 128) / 64, (y - 64) / 11); if (d < 1 && hash(x, y) % 100 < (1 - d) * 140) g.set(x, y, '#3a3428'); }
    ell2(g, 128, 64, 40, 7, '#0e0c0c'); ell2(g, 104, 60, 14, 3, '#141010'); ell2(g, 156, 68, 16, 3, '#141010');
    for (let x = 96; x < 160; x++) if (hash(x, 8) % 4 === 0) g.set(x, 63 + hash(x, 2) % 3, '#2a2626');
    g.anims.irise = [[128, 64, 40, 7]];
    // piquets et rubans, l'arbre mort
    [[70, 58], [186, 62], [96, 74], [170, 52]].forEach(([x, y], i) => { g.rect(x, y - 8, 1, 8, '#5a4430'); g.rect(x + 1, y - 8, 3, 1, i % 2 ? '#c8a040' : '#d8d0c0'); });
    [[230, 30], [231, 38], [231, 46]].forEach(([x, y]) => g.rect(x, y, 2, 8, '#3c3833')); [[226, 34], [236, 32]].forEach(([x, y]) => { g.set(x, y, '#3c3833'); g.set(x + (x < 230 ? 1 : -1), y + 1, '#3c3833'); });
  };
  DECORS['cour-auto'] = function (g) { DECORS.cour(g); vehicule(g, 150, 74); };
  DECORS['jardin-automne'] = function (g) {
    DECORS.jardin(g);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = g.px[y][x];
      if (['#3e5a30', '#4a6a38', '#567a40'].includes(c)) g.px[y][x] = ['#8a4a20', '#b0642a', '#c88a3a'][hash(x, y) % 3];
      if (['#5a6e44', '#66784c', '#4a5a3a'].includes(c)) g.px[y][x] = hash(x, y) % 3 ? '#6a6440' : '#7a6a42';
    }
    for (let x = 0; x < W; x++) for (let y = 0; y < 18; y++) g.px[y][x] = y < 10 ? '#9aa0aa' : '#b0b2b4';
  };

  /* ---------- chapitre V : gloire éphémère, huile rouge et noire, Trières ---------- */
  // Panzerkampfwagen IV, Ausf. D : canon court de 75, gris panzer, croix des blindés. Vu de profil, tourné vers la gauche.
  function panzer4(g, x0, base) {
    const C = { D: '#1f2327', S: '#2c3136', M: '#3a4046', L: '#4e555c', R: '#6a727a', B: '#14161a' };
    // chenille
    for (let x = 2; x < 108; x++) for (let y = base - 11; y <= base; y++) {
      const bord = y === base - 11 || y === base;
      if (!bord && y > base - 10 && y < base - 1 && x > 8 && x < 102) continue;
      g.set(x0 + x, y, (x + (y === base ? 1 : 0)) % 3 === 0 ? C.B : C.D);
    }
    for (let y = base - 11; y <= base; y++) { g.set(x0 + 2, y, C.B); g.set(x0 + 107, y, C.B); }
    // barbotin à l'avant, roue folle à l'arrière, galets porteurs par paires, rouleaux de retour
    ell2(g, x0 + 9, base - 6, 5, 5, C.S); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.set(x0 + 9 + Math.round(Math.cos(a) * 5), base - 6 + Math.round(Math.sin(a) * 5), C.B); } ell2(g, x0 + 9, base - 6, 2, 2, C.L);
    ell2(g, x0 + 101, base - 6, 4, 4, C.S); ell2(g, x0 + 101, base - 6, 1, 1, C.L);
    [20, 29, 40, 49, 60, 69, 80, 89].forEach(x => { ell2(g, x0 + x, base - 4, 4, 4, C.M); ell2(g, x0 + x, base - 4, 2, 2, C.D); g.set(x0 + x, base - 4, C.R); });
    [26, 46, 66, 86].forEach(x => { ell2(g, x0 + x, base - 11, 2, 1, C.L); });
    // caisse, garde-boue, plaque avant inclinée
    for (let x = 4; x < 106; x++) for (let y = base - 22; y < base - 11; y++) {
      if (x < 12 && y < base - 22 + (12 - x)) continue;
      g.set(x0 + x, y, y === base - 22 ? C.R : (x % 17 === 0 ? C.S : C.M));
    }
    for (let x = 2; x < 108; x++) { g.set(x0 + x, base - 12, C.L); g.set(x0 + x, base - 11, C.S); }
    // superstructure, visière du pilote, mitrailleuse de caisse
    for (let x = 14; x < 96; x++) for (let y = base - 28; y < base - 22; y++) g.set(x0 + x, y, y === base - 28 ? C.R : C.L);
    g.rect(x0 + 16, base - 27, 6, 2, C.B); g.rect(x0 + 10, base - 25, 5, 1, C.D);
    // la croix des blindés : noire, bordée de blanc
    const cx = x0 + 62, cy = base - 17;
    for (let d = -4; d <= 4; d++) for (let e = -1; e <= 1; e++) { g.set(cx + d, cy + e, '#e8e8e8'); g.set(cx + e, cy + d, '#e8e8e8'); }
    for (let d = -3; d <= 3; d++) { g.set(cx + d, cy, '#101010'); g.set(cx, cy + d, '#101010'); }
    // outils et maillons de rechange sur l'avant
    g.rect(x0 + 6, base - 21, 6, 2, '#5a4a36'); g.rect(x0 + 30, base - 23, 16, 1, '#5a4a36'); [12, 15].forEach(x => g.rect(x0 + x, base - 19, 2, 3, C.D));
    // tourelle, mantelet, canon court de 75, tourelle de chef, coffre arrière
    for (let x = 36; x < 82; x++) for (let y = base - 40; y < base - 28; y++) {
      if (x < 42 && y < base - 40 + (42 - x) * 2) continue;
      g.set(x0 + x, y, y === base - 40 ? C.R : ((x === 58 || x === 59) && y > base - 37 ? C.S : C.L));
    }
    g.rect(x0 + 60, base - 38, 6, 7, C.M); g.rect(x0 + 61, base - 37, 4, 1, C.R);               // trappe latérale
    g.rect(x0 + 70, base - 44, 9, 4, C.L); g.rect(x0 + 69, base - 45, 11, 1, C.R); for (let x = 71; x < 78; x += 2) g.set(x0 + x, base - 42, C.B);
    g.rect(x0 + 82, base - 38, 7, 8, C.M);
    g.rect(x0 + 31, base - 37, 6, 7, C.M); g.rect(x0 + 31, base - 37, 6, 1, C.R);
    g.rect(x0 + 8, base - 35, 24, 3, C.L); g.rect(x0 + 8, base - 35, 24, 1, C.R); g.rect(x0 + 6, base - 36, 3, 5, C.M);
    g.rect(x0 + 90, base - 44, 1, 16, '#5a5e66');                                                  // antenne
    g.rect(x0 + 46, base - 36, 3, 2, '#e8e8e8'); g.rect(x0 + 50, base - 36, 3, 2, '#e8e8e8');   // numéro de tourelle
  }
  DECORS['parc-blindes'] = function (g) {
    ciel(g, '#868a90', '#949890', 24);
    // le hangar : béton, portes ouvertes sur le noir, poutrelles
    g.rect(0, 6, W, 46, '#8e8a82'); for (let x = 0; x < W; x += 16) g.rect(x, 6, 1, 46, '#7a766e');
    g.rect(0, 4, W, 3, '#5e5a54');
    [[14, 60], [176, 66]].forEach(([x, w]) => { g.rect(x, 16, w, 36, '#141416'); for (let k = 0; k < w; k += 6) g.rect(x + k, 16, 1, 36, '#1e1e22'); g.rect(x - 2, 14, w + 4, 2, '#5e5a54'); });
    // un camion dans le hangar, à demi dans l'ombre
    g.rect(24, 36, 36, 12, '#2a2e2a'); g.rect(24, 30, 12, 8, '#323632'); g.rect(26, 31, 8, 3, '#4a5a6a'); ell2(g, 30, 49, 3, 3, '#101010'); ell2(g, 52, 49, 3, 3, '#101010');
    // l'aire de béton, les marques au sol
    for (let y = 52; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, (hash(x, y) % 5) ? '#7a766e' : '#706c64');
    for (let x = 0; x < W; x++) if (Math.floor(x / 6) % 2) g.set(x, 74, '#c8b040');
    for (let y = 52; y < H; y += 9) for (let x = 0; x < W; x++) if (x % 32 === 0) g.set(x, y, '#5e5a54');
    panzer4(g, 74, 72);
    // bidons, mât, drapeau
    [[232, 70], [238, 70], [235, 66]].forEach(([x, y]) => { g.rect(x, y - 6, 5, 7, '#3a4a30'); g.rect(x, y - 6, 5, 1, '#5a6a50'); });
    g.rect(248, 0, 1, 52, '#3a3836'); g.anims.drapeaux.push({ x0: 236, y0: 2, w: 12, h: 14 });
  };
  DECORS['colline-bataille'] = function (g) {
    ciel(g, '#9aa0a8', '#aeb0ac', 30);
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 21) * 2); for (let y = h; y < 46; y++) g.set(x, y, y < 40 ? '#6e7460' : (hash(x, y) % 6 ? '#6a7050' : '#5e6446')); }
    // la colline, le village fortifié : palissade, fossé, toits brûlés
    for (let x = 100; x < 230; x++) { const top = 22 + Math.round(Math.pow((x - 165) / 65, 2) * 18); for (let y = top; y < 46; y++) g.set(x, y, (x + y) % 6 ? '#6a6a4e' : '#62624a'); }
    for (let x = 128; x < 204; x++) { const top = 22 + Math.round(Math.pow((x - 165) / 65, 2) * 18); g.rect(x, top - 6, 1, 6, x % 3 ? '#5a4430' : '#4a3424'); if (x % 3 === 0) g.set(x, top - 7, '#6a5440'); }
    [[140, 14], [160, 10], [180, 12]].forEach(([x, y]) => { g.rect(x, y, 12, 6, '#7a6a58'); for (let k = 0; k < 4; k++) g.rect(x - 1 + k, y - 4 + k, 14 - 2 * k, 1, (x + k) % 2 ? '#2a2420' : '#3a2e24'); });
    for (let x = 120; x < 212; x++) { const top = 24 + Math.round(Math.pow((x - 165) / 65, 2) * 18) + 4; g.set(x, top, '#2a2a22'); }
    // le champ de bataille : herbe piétinée, pieux, carcasses
    for (let y = 46; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#6a7050' : '#5e6446');
    for (let x = 110; x < 220; x += 5) { const y = 46 + hash(x, 3) % 4; g.set(x, y - 2, '#4a3424'); g.set(x + 1, y - 3, '#5a4430'); g.set(x + 2, y - 4, '#6a5440'); }
    [[60, 62], [150, 58], [200, 66], [96, 72]].forEach(([x, y]) => { g.rect(x, y, 10, 3, '#3a2e24'); g.rect(x + 2, y - 2, 4, 2, '#5a5a5e'); g.set(x + 8, y - 1, '#6a1a1a'); });
    // la hauteur d'observation, au premier plan à gauche
    for (let x = 0; x < 70; x++) { const top = 62 + Math.round(Math.pow(x / 70, 2) * 14); for (let y = top; y < H; y++) g.set(x, y, hash(x, y) % 4 ? '#4e5438' : '#565c40'); }
    arbre(g, 18, 64, 14, '#3a2a1a', ['#4a5a30', '#566838', '#3e4e28']);
  };
  DECORS['cour-defile'] = function (g) {
    DECORS.cour(g);
    for (let x = 0; x < W; x++) { const y = 8 + Math.round(Math.sin(x / 10) * 3 + Math.abs(Math.sin(x / 20)) * 4); g.set(x, y, '#5a4430'); if (x % 6 < 3) g.set(x, y + 1, x % 12 < 6 ? '#9a1f24' : '#1f3a6e'); }
    banniereFixe(g, 24, 10, '#7a1f24', '#5e171b', '#d4af5a'); banniereFixe(g, 220, 10, '#1f3a6e', '#172c54', '#d4af5a');
    foule(g, 0, 256, 78, 60, ['#6a5a48', '#5a4a3c', '#7a6a58', '#4a5a4a', '#7a5a4a', '#5a4a6a']);
  };
  DECORS['chantier-petrole'] = function (g) {
    DECORS.petrole(g);
    // le derrick en treillis, les câbles, la machine
    for (let y = 6; y < 62; y++) { const w = 3 + (y - 6) * 0.18; g.set(Math.round(150 - w), y, '#3a3a3c'); g.set(Math.round(150 + w), y, '#3a3a3c'); if (y % 6 === 0) for (let x = Math.round(150 - w); x <= 150 + w; x++) g.set(x, y, '#4a4a4e'); if (y % 6 === 3) { g.set(Math.round(150 - w * 0.5), y, '#4a4a4e'); g.set(Math.round(150 + w * 0.5), y, '#4a4a4e'); } }
    g.rect(146, 4, 9, 2, '#2a2a2c'); for (let y = 6; y < 58; y++) if (y % 2) g.set(150, y, '#6a6a6e');
    g.rect(162, 52, 20, 10, '#3a4a30'); g.rect(164, 48, 8, 4, '#2a3a24'); g.rect(176, 46, 2, 6, '#2a2a2a');
    // camions et demi-chenillé garés
    vehicule(g, 20, 70, false);
    g.rect(196, 54, 40, 12, '#3a3e38'); g.rect(196, 48, 12, 8, '#2e322c'); g.rect(198, 49, 8, 3, '#4a5a6a'); ell2(g, 202, 67, 3, 3, '#101010'); ell2(g, 228, 67, 3, 3, '#101010');
    for (let y = 46; y < 56; y++) for (let x = 210; x < 236; x++) if ((x + y) % 7 === 0) g.set(x, y, '#5a5e56');
    // ouvriers et soldats
    foule(g, 80, 140, 70, 10, ['#5a4a3c', '#6a5a48', '#2a2a30', '#1e1e24']);
  };
  DECORS['riviere-nuit'] = function (g) {
    for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 97 === 0 ? '#c8c8d8' : (y < 14 ? '#080a14' : '#0c0f1c'));
    for (let y = 2; y < 14; y++) for (let x = 196; x < 216; x++) { const d = Math.hypot(x - 206, y - 8); if (d < 5) g.set(x, y, '#e8e8f0'); else if (d < 7 && (x + y) % 2) g.set(x, y, '#3a3e54'); }
    // la forêt, noire, en dentelle sur le ciel
    for (let x = 0; x < W; x++) { const h = 14 + Math.round(Math.abs(Math.sin(x / 4.3)) * 8 + Math.sin(x / 17) * 4); for (let y = h; y < 46; y++) g.set(x, y, (x + y) % 9 === 0 ? '#0e1410' : '#070a08'); }
    // la rivière, le reflet de la lune
    for (let y = 46; y < 64; y++) for (let x = 0; x < W; x++) g.set(x, y, (x + y * 3) % 11 === 0 ? '#1a2234' : '#0e1424');
    for (let y = 47; y < 63; y++) if (y % 2) for (let x = 200 - (y - 46); x < 212 + (y - 46) * 0.5; x++) if ((x + y) % 3) g.set(x, y, '#3a4460');
    // la berge, le rocher plat
    for (let y = 64; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#121410' : '#181a14');
    ell2(g, 120, 68, 22, 5, '#2a2c30'); ell2(g, 120, 66, 20, 3, '#3a3c42'); for (let x = 104; x < 136; x += 3) g.set(x, 65, '#4a4c54');
    g.anims.irise = []; g.anims.riviere = true;
  };
  DECORS['muraille-nuit'] = function (g) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 91 === 0 ? '#b8b8c8' : '#0a0c16');
    // la muraille, une fenêtre éclairée, un balcon, la corde
    for (let y = 4; y < 72; y++) for (let x = 40; x < 216; x++) { const row = Math.floor(y / 5); g.set(x, y, ((x + (row % 2) * 4) % 9 === 8 || y % 5 === 4) ? '#14151c' : (hash(Math.floor(x / 9), row) % 3 ? '#20222c' : '#262833')); }
    for (let x = 40; x < 216; x += 12) g.rect(x, 0, 7, 4, '#20222c');
    g.rect(120, 14, 12, 18, '#3a2e1a'); g.rect(121, 15, 10, 16, '#d8a850'); g.rect(125, 15, 1, 16, '#3a2e1a'); g.rect(121, 22, 10, 1, '#3a2e1a');
    halo(g, 126, 22, 16, '#2a2418');
    g.rect(114, 32, 24, 3, '#2a2c36'); for (let x = 114; x < 138; x += 3) g.rect(x, 29, 1, 3, '#2a2c36');
    for (let y = 33; y < 74; y++) g.set(136 + Math.round(Math.sin(y / 9) * 1), y, '#8a7a5a');
    g.rect(78, 40, 8, 10, '#14151c'); g.rect(180, 44, 8, 10, '#14151c');
    for (let y = 72; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#0c0e0a' : '#12140e');
  };

  /* ---------- chapitre VI : la guerre d'indépendance ---------- */
  DECORS['baraque-garnison'] = function (g) {
    // une baraque de planches au gisement : poêle, poste de radio, affiche, table de bois blanc
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 56 ? ((x % 14 === 0 || y % 19 === 0) ? '#4a3a2a' : ((x + Math.floor(y / 3)) % 9 === 0 ? '#6a5640' : '#7a6448')) : ((x + y) % 5 ? '#4a3c2e' : '#423428'));
    fenetre(g, 200, 10, 30, 22, true);
    // affiche : l'aigle et trois mots
    g.rect(24, 8, 34, 40, '#d8d0b8'); g.rect(26, 10, 30, 36, '#9a1b1f');
    [[41, 18], [40, 19], [42, 19], [36, 20], [37, 20], [38, 20], [39, 20], [43, 20], [44, 20], [45, 20], [46, 20], [41, 20], [41, 21], [40, 22], [42, 22]].forEach(([x, y]) => g.set(x, y, '#101010'));
    for (let k = 0; k < 3; k++) { g.rect(30, 30 + k * 5, 22, 2, '#e8e0c8'); }
    // poste de radio, cadran éclairé
    g.rect(80, 30, 26, 16, '#2a2c2a'); g.rect(84, 33, 10, 6, '#c8a040'); for (let x = 96; x < 104; x += 3) g.set(x, 36, '#5a5a5a'); g.rect(80, 46, 26, 2, '#1a1a1a');
    // poêle et tuyau
    g.rect(160, 36, 16, 20, '#1e1e20'); g.rect(166, 0, 4, 36, '#2a2a2c'); g.rect(162, 44, 12, 6, '#3a1a10');
    // la table, les gamelles, la lampe
    g.rect(40, 58, 150, 4, '#a89470'); g.rect(40, 62, 150, 2, '#6a5a40'); for (const x of [46, 182]) g.rect(x, 64, 4, 14, '#6a5a40');
    [[62, 55], [96, 55], [130, 55], [160, 55]].forEach(([x, y]) => { g.rect(x, y, 7, 3, '#8a9a8a'); g.set(x + 7, y + 1, '#8a9a8a'); });
    g.rect(111, 52, 6, 6, '#3a3a2a'); g.rect(112, 47, 4, 5, '#f0d890'); g.rect(111, 46, 6, 1, '#3a3a2a'); g.set(113, 48, '#fff4c8');
  };
  DECORS['cour-recrues'] = function (g) {
    DECORS.cour(g);
    // des paysans en rangs, des piques trop longues, un tonneau d'armes
    for (let r = 0; r < 3; r++) for (let i = 0; i < 16; i++) {
      const x = 30 + i * 12 + (r % 2) * 5, y = 60 + r * 6;
      g.rect(x, y - 9, 3, 9, ['#6a5a48', '#5a4a3c', '#7a6a58', '#4a5a4a'][(i + r) % 4]); g.set(x + 1, y - 10, '#d2b8a0'); g.set(x, y - 10, '#c8ac94');
      g.rect(x + 3, y - 26, 1, 24, '#6a5440'); g.set(x + 3, y - 27, '#a3a9bc'); g.set(x + 3, y - 28, '#c8ccd4');
    }
    g.rect(226, 58, 14, 14, '#5a4028'); for (let k = 0; k < 6; k++) g.rect(228 + k * 2, 44, 1, 14, '#6a5440');
  };


  /* ---------- chapitre VII : l'assaut, l'hiver, le siège, le trophée ---------- */
  DECORS['bourg-reyon'] = function (g) {
    // l'aube grise vue depuis la lisière : le bourg fortifié, palissade, tour de guet en pierre, fumées droites
    ciel(g, '#8e94a2', '#b8b0a8', 34);
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 15) * 2); for (let y = h; y < 50; y++) g.set(x, y, hash(x, y) % 7 ? '#6e7462' : '#646a58'); }
    // les toits, derrière la palissade
    [[96, 11], [112, 13], [130, 11], [150, 13], [170, 11], [186, 9]].forEach(([x, w], i) => { const y = 34 - (i % 2) * 2, c = Math.floor(w / 2); g.rect(x, y, w, 5, '#7a6c5a'); for (let k = 0; k <= c; k++) g.rect(x + c - k, y - c - 1 + k, 2 * k + 1, 1, k % 2 ? '#4a3a2e' : '#5a4836'); });
    // la tour de guet en pierre
    for (let y = 12; y < 44; y++) for (let x = 200; x < 212; x++) g.set(x, y, (y % 4 === 3 || (x + (Math.floor(y / 4) % 2) * 3) % 6 === 5) ? '#5a5a60' : '#7a7a80');
    for (let x = 198; x < 214; x += 3) g.rect(x, 9, 2, 3, '#6a6a70');
    banniereFixe(g, 214, 8, '#a8202a', '#7a1820', '#d4af5a');
    // la palissade et la porte nord
    for (let x = 84; x < 222; x++) { const top = 38 + (x % 3 === 0 ? -1 : 0); g.rect(x, top, 1, 10, x % 2 ? '#5a4430' : '#4a3424'); }
    g.rect(140, 39, 14, 9, '#2a1e16'); for (let x = 141; x < 153; x += 3) g.rect(x, 39, 1, 9, '#3a2a1e'); g.rect(139, 37, 16, 2, '#4a3424');
    // le premier plan : la lisière, troncs noirs et fougères
    for (let y = 50; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#3a4230' : '#444c38');
    [[10, 80], [30, 78], [232, 80], [248, 79]].forEach(([x, b]) => g.rect(x, 0, 4, b, '#1a1612'));
    for (let x = 0; x < 50; x++) for (let y = 0; y < 26; y++) if (hash(x, y) % 3 === 0 && Math.hypot(x - 22, y - 6) < 26) g.set(x, y, hash(x, y + 1) % 2 ? '#2a3424' : '#222a1c');
    for (let x = 226; x < W; x++) for (let y = 0; y < 22; y++) if (hash(x, y) % 3 === 0 && Math.hypot(x - 246, y - 4) < 20) g.set(x, y, hash(x, y + 1) % 2 ? '#2a3424' : '#222a1c');
    for (let x = 0; x < W; x += 4) { const h = 4 + hash(x, 9) % 6; for (let k = 0; k < h; k++) g.set(x + (k % 2), 72 - k, '#4a5a34'); }
  };
  DECORS['cour-hiver'] = function (g) {
    DECORS.cour(g);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const c = g.px[y][x];
      if (y < 24) g.set(x, y, y < 12 ? '#9aa0ac' : '#b0b4bc');                      // ciel blanc d'hiver
      else if (y >= 68 && hash(x, y) % 3) g.set(x, y, hash(x, y) % 4 ? '#d8dce2' : '#c4c8d0');   // neige tassée sur les dalles
    }
    for (let x = 0; x < W; x += 12) g.rect(x, 19, 7, 1, '#e4e8ee');
  };
  DECORS['remparts-hiver'] = function (g) {
    // depuis le chemin de ronde : la plaine gelée, l'armée de Reyon, les feux, la brume
    ciel(g, '#9298a6', '#b6b8be', 30);
    for (let y = 30; y < 58; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#d4d8de' : '#c2c6ce');
    for (let x = 0; x < W; x++) { const h = 28 + Math.round(Math.sin(x / 19) * 2); for (let y = h; y < 31; y++) g.set(x, y, '#8a8e96'); }
    // la masse de l'armée : tentes, étendards rouge et or, foule
    for (let i = 0; i < 26; i++) { const x = 20 + (hash(i, 3) % 216), y = 36 + hash(i, 5) % 10; for (let k = 0; k < 4; k++) g.rect(x - k, y + k, 2 * k + 1, 1, k === 3 ? '#4a4038' : '#8a7a62'); }
    foule(g, 10, 246, 42, 70, ['#3a2e28', '#4a3a30', '#5a1a1e', '#2e2a28', '#6a5a48']);
    [[60, 32], [118, 30], [176, 33], [220, 31]].forEach(([x, y]) => { g.rect(x, y, 1, 12, '#3a2a1e'); g.rect(x + 1, y, 6, 4, '#a8202a'); g.set(x + 3, y + 1, '#d4af5a'); });
    // un scorpion sur un chariot
    g.rect(140, 48, 14, 3, '#4a3424'); g.rect(144, 44, 1, 4, '#3a2a1e'); for (let k = 0; k < 8; k++) g.set(140 + k, 44 - Math.round(k * 0.3), '#5a4430');
    // le chemin de ronde et les merlons au premier plan, couverts de neige
    for (let y = 58; y < 66; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#d4d8de' : '#c2c6ce');
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) {
      const m = Math.floor(x / 22) % 2 === 0;
      if (y < 66 && !m) continue;
      g.set(x, y, (y === 58 && m) || y === 66 ? '#e8ecf0' : (hash(Math.floor(x / 6), Math.floor(y / 4)) % 3 ? '#4a4852' : '#423f4a'));
    }
    g.anims.flammes.push({ x: 90, y: 40, t: 'torche' }, { x: 196, y: 42, t: 'torche' });
  };
  DECORS['geole'] = function (g) {
    mur(g, PIERRE.froid, H);
    // la cellule : barreaux, paillasse, seau, une lucarne très haute
    g.rect(196, 4, 14, 6, '#0a0c12'); for (let x = 198; x < 210; x += 3) g.rect(x, 4, 1, 6, '#3a3e48');
    for (let y = 60; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#1c1e24' : '#24262c');
    g.rect(150, 62, 60, 8, '#6a5a36'); for (let x = 150; x < 210; x += 2) g.set(x, 61 + (hash(x, 1) % 2), '#8a7a4a');
    g.rect(214, 60, 8, 9, '#3a3028'); g.rect(214, 60, 8, 1, '#5a4a3a');
    for (let x = 60; x < 236; x += 9) { g.rect(x, 0, 2, H, '#2a2c32'); g.set(x, 0, '#4a4e58'); for (let y = 0; y < H; y += 7) g.set(x + 1, y, '#4a4e58'); }
    g.rect(56, 14, 184, 2, '#2a2c32'); g.rect(56, 56, 184, 2, '#2a2c32');
    torche(g, 30, 30);
  };
  DECORS['rue-hiver'] = function (g) {
    // la rue principale du bourg, un matin de gel : façades, la foule des deux côtés, la carriole
    ciel(g, '#a0a6b2', '#b8bcc4', 14);
    g.rect(0, 14, W, 38, '#4a4038');
    for (let i = 0; i < 9; i++) {
      const x = i * 30 - 6, h = 26 + hash(i, 2) % 10, c = ['#7a6a58', '#6a5c4c', '#8a7a64'][i % 3];
      g.rect(x, 52 - h, 28, h, c);
      for (let k = 0; k < 6; k++) g.rect(x - 1 + k, 52 - h - 6 + k, 30 - 2 * k, 1, k === 0 ? '#e4e8ee' : '#4a3a2e');
      g.rect(x + 4, 52 - h + 6, 6, 7, '#2a2a34'); g.rect(x + 17, 52 - h + 6, 6, 7, '#2a2a34');
      for (let y = 52 - h; y < 52; y++) if (y % 6 === 0) g.rect(x, y, 28, 1, nuance2(c));
    }
    for (let y = 52; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#c8ccd2' : '#a8a49a');
    foule(g, 0, 90, 58, 34, ['#5a4a3c', '#6a5a48', '#4a3e34', '#7a6a58', '#3a3a40']);
    foule(g, 166, 256, 58, 34, ['#5a4a3c', '#6a5a48', '#4a3e34', '#7a6a58', '#3a3a40']);
    // la carriole, au centre
    g.rect(104, 60, 48, 6, '#5a4028'); g.rect(104, 56, 2, 4, '#5a4028'); g.rect(150, 56, 2, 4, '#5a4028');
    ell2(g, 112, 68, 4, 4, '#2a2018'); ell2(g, 144, 68, 4, 4, '#2a2018'); g.set(112, 68, '#6a5a40'); g.set(144, 68, '#6a5a40');
    g.rect(126, 48, 5, 12, '#6a3a3a'); g.rect(126, 45, 5, 4, '#d2b8a0'); g.rect(125, 51, 7, 1, '#c8a040');
    banniereFixe(g, 96, 18, '#7a1f24', '#5e171b', '#d4af5a');
  };
  function nuance2(c) { const n = parseInt(c.slice(1), 16); return '#' + [16, 8, 0].map(s => Math.round(((n >> s) & 255) * 0.8).toString(16).padStart(2, '0')).join(''); }


  /* ---------- chapitre VIII : Germie, Trières, la montagne, Romen, les routes ---------- */
  DECORS['camp-germie'] = function (g) {
    // depuis les remparts : la plaine de printemps, l'armée de Germie, ses tentes vertes et or, ses bannières au cerf
    ciel(g, '#9ab4cc', '#c4d2dc', 26);
    for (let y = 26; y < 58; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#6e8a52' : '#7a9a5c');
    for (let x = 0; x < W; x++) { const h = 22 + Math.round(Math.sin(x / 21) * 3 + Math.sin(x / 7)); for (let y = h; y < 27; y++) g.set(x, y, '#5a7a5a'); }
    for (let i = 0; i < 22; i++) { const x = 12 + (hash(i, 7) % 232), y = 32 + hash(i, 9) % 14, c = i % 3 ? '#2e6a46' : '#e8e0c8'; tente(g, x, y + 6, 10 + hash(i, 2) % 5, 6 + hash(i, 4) % 3, c, i % 3 ? '#1f4a30' : '#c8bea0'); }
    foule(g, 20, 236, 46, 80, ['#2e6a46', '#1f4a30', '#c9a860', '#4a4a50', '#6a6a70', '#2a2a30']);
    [[40, 28], [96, 26], [150, 27], [206, 25]].forEach(([x, y]) => { g.rect(x, y, 1, 14, '#3a2a1e'); g.rect(x + 1, y, 8, 6, '#2e6a46'); g.set(x + 4, y + 2, '#d4af5a'); g.set(x + 5, y + 2, '#d4af5a'); g.set(x + 4, y + 1, '#d4af5a'); g.set(x + 6, y + 1, '#d4af5a'); });
    // la grande tente royale, au centre, avec sa couronne
    tente(g, 118, 46, 26, 14, '#e8e0c8', '#2e6a46'); g.rect(129, 28, 2, 5, '#d4af5a'); g.set(128, 28, '#d4af5a'); g.set(131, 28, '#d4af5a');
    // le chemin de ronde au premier plan
    for (let y = 58; y < 66; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#6e8a52' : '#7a9a5c');
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) { const m = Math.floor(x / 22) % 2 === 0; if (y < 66 && !m) continue; g.set(x, y, y === 58 || y === 66 ? '#7a7a80' : (hash(Math.floor(x / 6), Math.floor(y / 4)) % 3 ? '#5a5a62' : '#525058')); }
  };
  DECORS['trieres-ville'] = function (g) {
    // Trières : une petite ville allemande posée sur Argoos. Béton, briques, lampadaires électriques, vitrines, affiches.
    ciel(g, '#a8b8c8', '#c8d0d8', 20);
    const fac = [['#b8a890', 34], ['#8a6a5a', 40], ['#c8c0b0', 30], ['#9a8a7a', 44], ['#b0a898', 36], ['#7a6a5e', 38], ['#c0b4a0', 32]];
    let x0 = -4;
    fac.forEach(([c, h], i) => {
      const w = 38; g.rect(x0, 58 - h, w, h, c);
      g.rect(x0, 58 - h - 3, w, 3, '#4a3a34');
      for (let r = 0; r < Math.floor((h - 14) / 10); r++) for (let k = 0; k < 3; k++) { const wx = x0 + 5 + k * 11, wy = 58 - h + 5 + r * 10; g.rect(wx, wy, 6, 6, (i + r + k) % 4 ? '#3a4a5a' : '#e8d8a0'); g.rect(wx, wy + 3, 6, 1, '#2a2a2a'); }
      g.rect(x0 + 4, 46, 30, 12, i % 2 ? '#2a2a30' : '#3a3026'); g.rect(x0 + 6, 48, 26, 7, i % 3 ? '#5a6a7a' : '#c8b070');   // vitrines
      for (let x = x0 + 4; x < x0 + 34; x++) g.set(x, 45, i % 2 ? '#9a1b1f' : '#2e4a3a');                      // auvents
      x0 += w;
    });
    // une affiche de cinéma, une affiche « Verdienst, Familie, Reich »
    g.rect(84, 20, 14, 18, '#e8dcc0'); g.rect(85, 21, 12, 9, '#3a3a5a'); for (let x = 85; x < 97; x += 2) g.set(x, 33, '#9a1b1f'); g.rect(86, 35, 10, 1, '#2a2a2a');
    g.rect(160, 18, 12, 16, '#9a1b1f'); g.rect(162, 20, 8, 8, '#e8e2d6'); g.rect(163, 30, 6, 1, '#e8e2d6'); g.rect(163, 32, 6, 1, '#e8e2d6');
    // les lampadaires électriques, les fils
    [30, 110, 190].forEach(x => { g.rect(x, 26, 1, 34, '#2a2a2e'); g.rect(x - 3, 26, 7, 2, '#2a2a2e'); g.set(x - 3, 28, '#fff0b0'); g.set(x + 3, 28, '#fff0b0'); });
    for (let x = 0; x < W; x++) g.set(x, 12 + Math.round(Math.abs(Math.sin(x / 40)) * 4), '#3a3a3e');
    // le trottoir, la chaussée pavée, une automobile noire
    for (let y = 58; y < 62; y++) for (let x = 0; x < W; x++) g.set(x, y, y === 58 ? '#c8c4bc' : '#a8a49c');
    for (let y = 62; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, ((x + (y % 2) * 3) % 6 === 0 || y % 3 === 0) ? '#4a4a4e' : '#5e5e62');
    g.rect(140, 60, 44, 9, '#141418'); g.rect(148, 54, 26, 7, '#141418'); g.rect(151, 55, 9, 4, '#5a6a7a'); g.rect(162, 55, 9, 4, '#5a6a7a'); ell2(g, 150, 69, 4, 4, '#0a0a0a'); ell2(g, 176, 69, 4, 4, '#0a0a0a'); g.set(150, 69, '#8a8a8a'); g.set(176, 69, '#8a8a8a'); g.rect(182, 62, 2, 2, '#fff0b0');
    for (let k = 0; k < 2; k++) g.anims.drapeaux.push({ x0: 60 + k * 120, y0: 8, w: 9, h: 14 });
    g.rect(59, 6, 1, 18, '#3a3a3e'); g.rect(179, 6, 1, 18, '#3a3a3e');
  };
  DECORS['salon-gouverneur'] = function (g) {
    // le salon de réception du Gouverneur : boiseries claires, lustre électrique, gramophone, portrait d'Io, bar
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 50 ? ((x % 24 === 0 || x % 24 === 23) ? '#a89878' : (y % 16 === 0 ? '#c0b090' : '#d8ccb0')) : ((Math.floor(x / 8) + Math.floor(y / 4)) % 2 ? '#5a3a24' : '#6a4a2e'));
    for (let x = 0; x < W; x++) { g.set(x, 50, '#3a2a1c'); g.set(x, 49, '#e8dcc0'); g.set(x, 40, '#b8a888'); }
    // le portrait d'Io : cheveux blancs mi-longs, uniforme ; cadre doré
    g.rect(112, 4, 32, 34, '#a8843f'); g.rect(114, 6, 28, 30, '#2a2a34');
    for (let y = 6; y < 36; y++) for (let x = 114; x < 142; x++) { const d = Math.hypot((x - 128) / 7, (y - 18) / 8); if (d < 1) g.set(x, y, d < 0.8 ? '#e0cbb8' : '#c8b09c'); if (y > 26 && Math.abs(x - 128) < 9 + (y - 26) * 0.5) g.set(x, y, '#16161c'); }
    for (let y = 9; y < 26; y++) for (let x = 119; x < 138; x++) if (Math.hypot((x - 128) / 9.5, (y - 14) / 6) < 1 && !(y > 13 && Math.abs(x - 128) < 6)) g.set(x, y, (x + y) % 3 ? '#f0eee8' : '#d8d6d0');
    g.set(128, 25, '#c8a898'); g.rect(122, 31, 12, 1, '#c8a040');
    // le lustre et son halo
    halo(g, 64, 10, 16, '#f0e4c0'); halo(g, 196, 10, 16, '#f0e4c0');
    [64, 196].forEach(cx => { g.rect(cx, 0, 1, 6, '#8a6a2c'); for (let k = -6; k <= 6; k += 3) { g.rect(cx + k, 6 + Math.abs(k) / 3, 1, 3, '#d4af5a'); g.set(cx + k, 5 + Math.abs(k) / 3, '#fff8d8'); } });
    // le bar, les verres ; le gramophone
    g.rect(10, 38, 60, 14, '#3a2416'); g.rect(10, 37, 60, 2, '#c8a060'); for (let x = 16; x < 66; x += 6) { g.rect(x, 33, 2, 4, '#c8dce8'); g.set(x, 32, x % 12 ? '#e8a040' : '#c8203a'); }
    g.rect(200, 40, 14, 10, '#4a2a18'); g.rect(206, 30, 2, 10, '#c8a040'); for (let k = 0; k < 6; k++) g.rect(206 - k, 24 + k, 2 + 2 * k, 1, '#d4af5a');
    fenetre(g, 228, 8, 22, 30, true);
    for (let y = 56; y < H; y++) for (let x = 60; x < 196; x++) if (Math.abs(x - 128) / 68 + Math.abs(y - 68) / 12 < 1) g.set(x, y, (x + y) % 4 ? '#7a1a20' : '#8a2a2a');
    // des invités en silhouette
    foule(g, 70, 110, 74, 6, ['#16161c', '#2a2a34', '#6a2a3a', '#1a1a20']); foule(g, 150, 190, 74, 6, ['#16161c', '#2a2a34', '#2a4a6a', '#1a1a20']);
  };
  DECORS['montagne-ski'] = function (g) {
    // les montagnes au nord de Trières : ciel d'un bleu dur, sommets, sapins, la piste, un chalet, le téléphérique
    ciel(g, '#4a7ab8', '#8ab0d8', 30);
    for (let x = 0; x < W; x++) {
      const h1 = 10 + Math.round(Math.abs(Math.sin(x / 31)) * 14 + Math.sin(x / 9) * 2), h2 = 24 + Math.round(Math.sin(x / 17 + 1) * 5);
      for (let y = h1; y < 40; y++) g.set(x, y, y < h1 + 6 ? '#f4f6fa' : ((x + y) % 7 ? '#b8c4d4' : '#9aa8bc'));
      for (let y = h2; y < 46; y++) g.set(x, y, y < h2 + 3 ? '#e8ecf2' : '#c8d2de');
    }
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 9 ? '#f2f4f8' : '#dfe4ec');
    // la piste damée, en diagonale ; les traces de skis
    for (let y = 40; y < H; y++) for (let k = 0; k < 2; k++) g.set(Math.round(80 + (y - 40) * 1.6 + k * 6), y, '#c8d0dc');
    // les sapins
    [[14, 62], [26, 58], [36, 66], [210, 60], [224, 64], [238, 57], [248, 66]].forEach(([x, b]) => { for (let k = 0; k < 14; k++) for (let dx = -Math.floor(k / 2); dx <= Math.floor(k / 2); dx++) g.set(x + dx, b - 14 + k, (dx + k) % 4 === 0 ? '#f4f6fa' : '#1e3a2a'); g.rect(x, b, 1, 3, '#3a2a1e'); });
    // le chalet de bois, son drapeau
    g.rect(166, 44, 30, 14, '#6a4a2e'); for (let k = 0; k < 8; k++) g.rect(162 + k, 36 + k, 38 - 2 * k, 1, k === 0 ? '#f4f6fa' : '#4a3020'); g.rect(176, 50, 6, 8, '#2a1a12'); g.rect(168, 47, 5, 4, '#e8d8a0'); g.rect(188, 47, 5, 4, '#e8d8a0');
    g.rect(198, 26, 1, 20, '#3a3a3e'); g.anims.drapeaux.push({ x0: 199, y0: 27, w: 8, h: 11 });
    // le câble du téléphérique et sa cabine
    for (let x = 60; x < 160; x++) g.set(x, Math.round(8 + (x - 60) * 0.3), '#2a2a2e');
    g.rect(108, 21, 1, 4, '#2a2a2e'); g.rect(104, 25, 10, 7, '#9a1b1f'); g.rect(105, 26, 8, 3, '#c8dce8');
  };
  DECORS['frontiere-romen'] = function (g) {
    // le col de la frontière : la route de la Colonie s'arrête à une borne ; en face, la muraille blanche de Romen
    ciel(g, '#b8bcc8', '#d8d4cc', 28);
    for (let x = 0; x < W; x++) { const h = 6 + Math.round(Math.abs(Math.sin(x / 26)) * 16); for (let y = h; y < 40; y++) g.set(x, y, y < h + 4 ? '#e8e8ee' : ((x + y) % 6 ? '#8a8e9a' : '#7a7e8a')); }
    for (let y = 38; y < 50; y++) for (let x = 0; x < 120; x++) g.set(x, y, hash(x, y) % 6 ? '#8a8676' : '#7a7666');
    // la muraille de Romen : pierre blanche, lisse, tours rondes, toits de cuivre vert
    for (let y = 22; y < 50; y++) for (let x = 120; x < W; x++) g.set(x, y, (y % 6 === 0 || (x + Math.floor(y / 6) * 5) % 14 === 0) ? '#c8c4b8' : '#e4e0d4');
    [[136, 12], [196, 8], [240, 14]].forEach(([x, top]) => {
      for (let y = top; y < 50; y++) for (let dx = -7; dx <= 7; dx++) g.set(x + dx, y, dx < -3 ? '#cfcabd' : (dx > 4 ? '#d8d4c8' : '#ece8de'));
      for (let k = 0; k < 7; k++) g.rect(x - 7 + k, top - 7 + k, 15 - 2 * k, 1, k % 2 ? '#5a8a76' : '#4a7a66');
      g.rect(x - 1, top + 8, 3, 5, '#2a2a30');
    });
    // les bannières rouges au soleil d'or
    [[150, 24], [180, 24], [220, 24]].forEach(([x, y]) => { g.rect(x, y, 8, 18, '#9a1e2c'); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.set(Math.round(x + 4 + Math.cos(a) * 2.5), Math.round(y + 7 + Math.sin(a) * 2.5), '#d4af5a'); } g.set(x + 4, y + 7, '#fff0b0'); for (let k = 0; k < 8; k++) g.set(x + k, y + 18 + (k % 2), '#9a1e2c'); });
    // la grande porte de bronze
    g.rect(170, 34, 20, 16, '#6a4a2a'); for (let y = 34; y < 50; y += 4) g.rect(170, y, 20, 1, '#8a6a3a'); g.rect(179, 34, 1, 16, '#3a2a1a');
    // côté Colonie : la route, la borne, le poste et son drapeau
    for (let y = 50; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#8a8676' : '#7a7666');
    for (let y = 50; y < H; y++) for (let x = Math.round(150 - (y - 50) * 2.5); x < 210 + (y - 50) * 2; x++) g.set(x, y, (x + y) % 5 ? '#6a6a66' : '#5e5e5a');
    g.rect(140, 46, 4, 10, '#e4e0d4'); g.rect(140, 46, 4, 2, '#9a1e2c');                                   // la borne
    g.rect(14, 36, 40, 20, '#8e8a82'); g.rect(12, 34, 44, 3, '#5e5a54'); g.rect(22, 44, 8, 12, '#2a2a2c'); g.rect(38, 42, 10, 5, '#1a1a1c');
    g.rect(60, 18, 1, 38, '#3a3836'); g.anims.drapeaux.push({ x0: 61, y0: 19, w: 12, h: 16 });
    for (let x = 0; x < 120; x++) if (x % 10 < 6) g.set(x, 60 + (x % 3 === 0 ? 1 : 0), '#4a4a4a');
  };
  DECORS['route-controle'] = function (g) {
    // une route du duché, un poste de contrôle de la Colonie : barrière rouge et blanche, sacs de sable, panneau
    ciel(g, '#a8b8c4', '#c8ccc4', 26);
    for (let x = 0; x < W; x++) { const h = 22 + Math.round(Math.sin(x / 23) * 4 + Math.sin(x / 9)); for (let y = h; y < 44; y++) g.set(x, y, (x + y) % 5 ? '#6a7a4e' : '#5e6e44'); }
    [[20, 40], [48, 38], [214, 40], [240, 39]].forEach(([x, b]) => { g.rect(x, b - 8, 2, 9, '#3a2a1e'); for (let y = b - 22; y < b - 6; y++) for (let dx = -8; dx <= 8; dx++) if (Math.hypot(dx / 8, (y - (b - 14)) / 8) < 1) g.set(x + dx, y, hash(x + dx, y) % 4 ? '#3e5a30' : '#527040'); });
    for (let y = 44; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#7a8a56' : '#6e7e4c');
    for (let y = 44; y < H; y++) for (let x = Math.round(110 - (y - 44) * 1.6); x < 146 + (y - 44) * 1.6; x++) g.set(x, y, hash(x, y) % 4 ? '#8a7a5e' : '#7a6a50');
    // la barrière, peinte en rouge et blanc
    g.rect(80, 50, 4, 14, '#3a3a3a'); for (let x = 84; x < 176; x++) { g.set(x, 52, Math.floor(x / 8) % 2 ? '#e8e2d6' : '#9a1b1f'); g.set(x, 53, Math.floor(x / 8) % 2 ? '#c8c2b6' : '#7a1418'); }
    // les sacs de sable, la guérite, le panneau bilingue
    for (let k = 0; k < 6; k++) for (let r = 0; r < 3; r++) ell2(g, 186 + k * 6 + r * 3, 66 - r * 4, 3, 2, (k + r) % 2 ? '#a8986e' : '#988a62');
    g.rect(52, 40, 18, 26, '#5a6250'); g.rect(50, 38, 22, 3, '#3a4232'); g.rect(56, 46, 10, 6, '#2a2a2a');
    g.rect(196, 30, 30, 14, '#e8e2d6'); g.rect(196, 30, 30, 2, '#1a1a1a'); for (let x = 199; x < 223; x += 2) { g.set(x, 35, '#1a1a1a'); if (x < 215) g.set(x, 39, '#4a4a4a'); } g.rect(210, 44, 1, 20, '#4a4a4a');
    g.rect(32, 16, 1, 40, '#3a3836'); g.anims.drapeaux.push({ x0: 33, y0: 17, w: 10, h: 14 });
    vehicule(g, 4, 72, false);
  };


  /* ---------- chapitre IX : la guerre civile de Trières ---------- */
  DECORS['trieres-guerre'] = function (g) {
    // la rue principale de Trières, au deuxième jour : façades éventrées, barricade, voiture retournée, fumées, un Panzer
    DECORS['trieres-ville'](g);
    g.anims.drapeaux.length = 0;
    for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#4a4648' : '#565052');        // ciel de fumée
    // des trous dans les façades, noircis, avec des poutres
    [[30, 22, 14, 12], [120, 18, 18, 16], [196, 26, 12, 10]].forEach(([x0, y0, w, h]) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) if (Math.hypot((x - x0 - w / 2) / (w / 2), (y - y0 - h / 2) / (h / 2)) < 1 + (hash(x, y) % 3) * 0.1) g.set(x, y, hash(x, y) % 3 ? '#121012' : '#2a2422'); g.rect(x0 + 2, y0 + h / 2, w - 4, 1, '#3a2a1c'); });
    for (let x = 0; x < W; x++) for (let y = 44; y < 58; y++) if (hash(x, y) % 9 === 0) g.set(x, y, '#1a1416');                     // vitrines brisées
    // la barricade : sacs de sable, pavés, un tramway de meubles, des barbelés
    for (let k = 0; k < 14; k++) for (let r = 0; r < 3; r++) ell2(g, 20 + k * 6 + r * 3, 70 - r * 4, 3, 2, (k + r) % 2 ? '#a8986e' : '#8a7c5a');
    g.rect(60, 56, 16, 10, '#5a3a24'); g.rect(62, 52, 3, 4, '#5a3a24'); g.rect(70, 50, 2, 6, '#3a2a1c');
    for (let x = 4; x < 110; x++) if (x % 4 < 2) g.set(x, 60 + (x % 3), '#4a4a4a');
    // la voiture retournée, qui brûle
    g.rect(150, 64, 40, 6, '#141418'); ell2(g, 156, 62, 3, 3, '#0a0a0a'); ell2(g, 182, 62, 3, 3, '#0a0a0a'); g.rect(154, 70, 32, 3, '#2a2a2e');
    g.anims.flammes.push({ x: 160, y: 64, t: 'torche' }, { x: 170, y: 64, t: 'torche' }, { x: 180, y: 64, t: 'torche' });
    // la silhouette d'un Panzer au bout de la rue, dans la fumée
    g.rect(214, 40, 36, 10, '#2e3034'); g.rect(222, 34, 16, 7, '#34363a'); g.rect(196, 36, 26, 2, '#2a2c30'); for (let x = 214; x < 250; x += 4) ell2(g, x + 2, 51, 2, 2, '#1a1a1c');
    g.anims.braisesRue = [[40, 30], [128, 26], [200, 34], [170, 62]];
  };
  DECORS['gouvernement-hall'] = function (g) {
    // le grand hall du Gouvernement : marbre, escalier à double révolution, l'immense drapeau, un balcon
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 52 ? ((x % 32 === 0) ? '#a8a29a' : ((x + y * 3) % 23 === 0 ? '#d4cec4' : '#c8c2b8')) : (((Math.floor(x / 8) + Math.floor((y - 52) / 4)) % 2) ? '#e8e4dc' : '#3a3a40'));
    // les colonnes
    [16, 64, 192, 240].forEach(x => { g.rect(x - 4, 0, 9, 52, '#dcd6cc'); g.rect(x - 4, 0, 2, 52, '#bab4aa'); g.rect(x + 3, 0, 2, 52, '#ece8e0'); g.rect(x - 6, 50, 13, 3, '#a8a29a'); });
    // l'escalier central
    for (let k = 0; k < 10; k++) g.rect(100 - k * 2, 30 + k * 2, 56 + k * 4, 2, k % 2 ? '#d8d2c8' : '#bcb6ac');
    g.rect(96, 28, 64, 2, '#7a6a5a');
    // l'immense drapeau de la Colonie, et le portrait d'Io au-dessus du palier
    g.rect(108, 0, 40, 4, '#5a4a30'); g.anims.drapeaux.push({ x0: 110, y0: 4, w: 36, h: 22, fixe: true });
    // les lustres, les traces de balles dans le marbre
    halo(g, 40, 8, 10, '#f0e4c0'); halo(g, 216, 8, 10, '#f0e4c0');
    for (let i = 0; i < 26; i++) { const x = hash(i, 3) % W, y = 6 + hash(i, 5) % 44; g.set(x, y, '#3a3434'); g.set(x + 1, y, '#5a5452'); }
    // des papiers par terre, un fauteuil renversé
    for (let i = 0; i < 30; i++) g.rect(hash(i, 8) % W, 56 + hash(i, 9) % 22, 3, 2, '#f4f0e6');
    g.rect(200, 64, 14, 6, '#6a1a1e'); g.rect(200, 58, 3, 6, '#6a1a1e');
  };
  DECORS['station-radio'] = function (g) {
    // la station radio du Gouvernement : murs capitonnés, pupitres, lampes de cadran, micro, horloge
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 56 ? (((x >> 3) + (y >> 3)) % 2 ? '#4a4038' : '#52463c') : '#2e2a26');
    for (let x = 0; x < W; x++) g.set(x, 56, '#1a1612');
    g.rect(20, 18, 216, 34, '#3a3e42'); g.rect(20, 18, 216, 2, '#6a6e72');
    for (let i = 0; i < 18; i++) { const x = 28 + i * 12; ell2(g, x, 28, 3, 3, '#1a1a1a'); g.set(x, 28, i % 3 ? '#e8b040' : '#60e080'); g.rect(x - 3, 38, 7, 4, '#1a1c1e'); for (let k = 0; k < 5; k++) g.set(x - 2 + k, 39, k % 2 ? '#c8a040' : '#2a2a2a'); }
    // le micro sur son pied, le pupitre du speaker
    g.rect(118, 56, 30, 10, '#3a2a1e'); g.rect(132, 44, 2, 12, '#2a2a2a'); ell2(g, 133, 42, 3, 4, '#5a5e64'); for (let y = 39; y < 46; y += 2) g.rect(131, y, 5, 1, '#3a3e44');
    // l'horloge, la lampe rouge « EN ONDES »
    ell2(g, 228, 8, 6, 6, '#e8e2d6'); g.rect(228, 4, 1, 4, '#1a1a1a'); g.rect(228, 8, 3, 1, '#1a1a1a');
    g.rect(20, 4, 30, 8, '#3a0a0c'); g.rect(22, 6, 26, 4, '#c8202a');
    for (let y = 60; y < H; y++) for (let x = 0; x < W; x++) if (hash(x, y) % 11 === 0) g.set(x, y, '#3a3430');
  };
  DECORS['cave-abri'] = function (g) {
    // une cave voûtée sous une maison de Trières : briques, tonneaux, lit de camp, bougie, l'escalier vers la lumière
    mur(g, PIERRE.froid, H);
    for (let y = 0; y < 14; y++) for (let x = 0; x < W; x++) if (Math.pow((x - 128) / 140, 2) + Math.pow((y - 30) / 30, 2) > 1) g.set(x, y, '#0a0a0c');
    for (let y = 62; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#1c1a18' : '#24201c');
    [[30, 50], [44, 52], [210, 50]].forEach(([x, y]) => { ell2(g, x, y, 7, 10, '#4a3020'); for (let k = -1; k <= 1; k++) g.rect(x - 7, y + k * 6, 15, 1, '#2a2018'); });
    g.rect(120, 60, 40, 6, '#5a5030'); g.rect(120, 66, 2, 6, '#2a2018'); g.rect(158, 66, 2, 6, '#2a2018');
    bougie(g, 100, 58);
    for (let k = 0; k < 8; k++) g.rect(230 - k * 3, 20 + k * 5, 26, 2, k % 2 ? '#3a3632' : '#4a4642');
    for (let y = 0; y < 20; y++) for (let x = 226; x < 256; x++) if (hash(x, y) % 2) g.set(x, y, '#8a8070');
  };
  DECORS['entrepot'] = function (g) {
    // un entrepôt de l'intendance : charpente métallique, caisses, fûts de carburant, un camion, la porte à glissière ouverte sur la rue en feu
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 60 ? ((x % 20 === 0) ? '#3a3c40' : '#2a2c30') : (hash(x, y) % 5 ? '#3a3836' : '#423f3c'));
    for (let x = 0; x < W; x++) { g.set(x, 8, '#4a4c52'); if (x % 10 === 0) for (let k = 0; k < 8; k++) g.set(x + k, 8 + k, '#4a4c52'); }
    // la porte ouverte : la rue rouge de flammes
    g.rect(170, 18, 60, 42, '#6a2a14'); for (let y = 18; y < 60; y++) for (let x = 170; x < 230; x++) if (hash(x, y) % 3 === 0) g.set(x, y, y < 36 ? '#8a3a1a' : '#c85a1a');
    g.anims.braisesRue = [[190, 40], [214, 44]];
    // caisses et fûts
    [[10, 46], [28, 46], [10, 32], [46, 50], [64, 50], [28, 32]].forEach(([x, y]) => { g.rect(x, y, 16, 14, '#6a5434'); g.rect(x, y, 16, 1, '#8a7044'); g.rect(x + 7, y, 1, 14, '#4a3a24'); g.rect(x, y + 7, 16, 1, '#4a3a24'); });
    [[100, 54], [110, 54], [120, 54], [105, 44]].forEach(([x, y]) => { ell2(g, x, y, 5, 7, '#3a4a32'); g.rect(x - 5, y - 2, 10, 1, '#2a3624'); g.rect(x - 5, y + 2, 10, 1, '#2a3624'); g.set(x, y - 6, '#c8a040'); });
    // le camion
    g.rect(130, 52, 32, 12, '#3a3e38'); g.rect(130, 46, 12, 8, '#2e322c'); ell2(g, 136, 65, 3, 3, '#101010'); ell2(g, 156, 65, 3, 3, '#101010');
  };
  DECORS['egouts'] = function (g) {
    // les égouts sous Trières : un tunnel de briques, l'eau noire, une échelle vers une plaque, une lampe à pétrole
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const d = Math.pow((x - 128) / 150, 2) + Math.pow((y - 64) / 62, 2);
      g.set(x, y, d > 1 ? '#060607' : (((x >> 3) + (y >> 2)) % 2 ? '#3a2e26' : '#33281f'));
      if (d <= 1 && y % 4 === 3) g.set(x, y, '#241c16');
    }
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) if (Math.abs(x - 128) < 110) g.set(x, y, (x + y * 3) % 13 === 0 ? '#2a3230' : '#121614');
    for (let y = 2; y < 58; y++) { g.set(196, y, '#5a4a3a'); g.set(204, y, '#5a4a3a'); if (y % 5 === 0) g.rect(196, y, 9, 1, '#6a5a4a'); }
    g.rect(192, 0, 17, 2, '#2a2a2e');
    halo(g, 60, 40, 14, '#4a3a2a'); g.rect(58, 38, 4, 5, '#c8a040'); g.set(60, 37, '#ffe080');
    for (let y = 30; y < 58; y++) if (y % 3 === 0) g.set(128 + Math.round(Math.sin(y / 3) * 2), y, '#2a2420');
  };
  DECORS['toits'] = function (g) {
    // les toits de Trières, au crépuscule du troisième jour : tuiles, cheminées, la ville qui brûle en bas, les traçantes
    for (let y = 0; y < 34; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 14 ? '#2a1c24' : (y < 26 ? '#5a2a24' : '#8a3a22'));
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.abs(Math.sin(x / 13)) * 6); for (let y = h; y < 44; y++) g.set(x, y, '#140e10'); }
    g.anims.braisesRue = [[40, 36], [110, 34], [180, 38], [230, 35]];
    // les toits au premier plan
    for (let y = 44; y < H; y++) for (let x = 0; x < W; x++) { const r = Math.floor((x + (y - 44) * 2) / 8) % 2; g.set(x, y, (y - 44) % 4 === 3 ? '#2a1a16' : (r ? '#6a3a2a' : '#5a3224')); }
    [[40, 34], [150, 30], [214, 36]].forEach(([x, y]) => { g.rect(x, y, 8, 14, '#4a3a34'); g.rect(x - 1, y, 10, 2, '#2a2220'); });
    g.rect(0, 42, W, 2, '#1a1010');
  };

  // Chapitre X : le bureau d'Eva Achenhaus (l'ancien bureau du Gouverneur, tapissé de portraits d'Io) ; l'atelier du verrier.
  function portraitIo(g, x, y, w, h, cadre) {
    g.rect(x, y, w, h, cadre); g.rect(x + 1, y + 1, w - 2, h - 2, '#26262e');
    const cx = x + w / 2, cy = y + h * 0.42, rx = w * 0.22, ry = h * 0.24;
    for (let yy = y + 1; yy < y + h - 1; yy++) for (let xx = x + 1; xx < x + w - 1; xx++) {
      const d = Math.hypot((xx - cx) / rx, (yy - cy) / ry);
      if (d < 1) g.set(xx, yy, d < 0.8 ? '#e0cbb8' : '#c8b09c');
      if (yy > cy + ry * 0.9 && Math.abs(xx - cx) < rx * 1.3 + (yy - cy - ry) * 0.6) g.set(xx, yy, '#16161c');
      if (Math.hypot((xx - cx) / (rx * 1.35), (yy - cy + ry * 0.25) / (ry * 0.9)) < 1 && !(yy > cy - ry * 0.3 && Math.abs(xx - cx) < rx * 0.75)) g.set(xx, yy, (xx + yy) % 3 ? '#f0eee8' : '#d8d6d0');
    }
    if (h > 14) g.set(Math.round(cx), Math.round(cy + ry * 0.8), '#b89888');   // la petite cicatrice au menton
  }
  DECORS['bureau-eva'] = function (g) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 46 ? ((x + y * 2) % 11 === 0 ? '#bcb4a2' : '#c8c0ae') : (x % 12 === 0 ? '#3e2e20' : '#523c2a'));
    for (let x = 0; x < W; x++) { g.set(x, 46, '#2e2218'); g.set(x, 45, '#d8d2c2'); }
    fenetre(g, 224, 8, 26, 30, false);
    // les portraits, partout, de toutes les tailles
    [[4, 4, 18, 22, '#a8843f'], [24, 10, 12, 15, '#6a5226'], [38, 3, 22, 27, '#a8843f'], [62, 12, 10, 13, '#3a3a40'], [74, 5, 16, 20, '#a8843f'],
     [93, 2, 30, 38, '#c8a040'], [126, 6, 14, 18, '#6a5226'], [142, 13, 10, 12, '#a8843f'], [154, 4, 18, 22, '#3a3a40'], [175, 9, 14, 18, '#a8843f'],
     [192, 3, 12, 15, '#6a5226'], [192, 22, 12, 15, '#a8843f'], [207, 12, 14, 18, '#3a3a40'], [6, 28, 12, 14, '#6a5226'], [62, 28, 10, 12, '#a8843f'],
     [144, 28, 12, 14, '#6a5226'], [176, 30, 10, 12, '#3a3a40']].forEach(([x, y, w, h, c]) => portraitIo(g, x, y, w, h, c));
    g.rect(98, 41, 20, 2, '#c8a040');
    // sur le bureau : des photographies encadrées, encore ; une rose dans un verre ; un dossier fermé
    g.rect(50, 52, 150, 6, '#3a2618'); g.rect(50, 58, 150, 2, '#22160e'); g.rect(54, 60, 6, 14, '#2e1e14'); g.rect(190, 60, 6, 14, '#2e1e14');
    [[66, 45], [82, 46], [170, 45]].forEach(([x, y]) => portraitIo(g, x, y, 8, 7, '#c8a040'));
    g.rect(120, 49, 14, 3, '#d8d0bc'); g.rect(120, 49, 14, 1, '#7a1a1e');
    g.rect(150, 46, 2, 6, '#c8dce8'); g.set(151, 44, '#b8202a'); g.set(150, 45, '#b8202a'); g.set(151, 45, '#8a1a20'); g.set(152, 47, '#3a6a3a');
    halo(g, 186, 44, 9, '#bcb29a'); g.rect(185, 40, 2, 12, '#2a2a2a'); g.rect(181, 38, 10, 3, '#3a5a36');
    for (let y = 62; y < H; y++) for (let x = 0; x < W; x++) if (hash(x, y) % 7 === 0) g.set(x, y, '#5e4430');
    g.rect(90, 66, 70, 14, '#5a161a');
  };
  DECORS['atelier-verrier'] = function (g) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 52 ? ((Math.floor(x / 10) + Math.floor(y / 5)) % 2 ? '#4a3a30' : '#54423a') : (hash(x, y) % 6 ? '#3a2e26' : '#2e241e'));
    for (let x = 0; x < W; x++) g.set(x, 52, '#22180f');
    // le four, sa gueule rouge
    g.rect(14, 14, 50, 40, '#6a4a3a'); for (let y = 14; y < 54; y += 4) for (let x = 14 + (y % 8 ? 0 : 5); x < 64; x += 10) g.rect(x, y, 9, 3, '#7a5644');
    halo(g, 39, 38, 18, '#8a3a1a'); g.rect(30, 32, 18, 12, '#1a0e08'); g.rect(32, 34, 14, 9, '#e8701a'); g.rect(35, 36, 8, 5, '#ffd060');
    g.anims.flammes.push({ x: 39, y: 40, t: 'torche' });
    // les vitres en attente, appuyées au mur ; les cannes ; l'établi, les lunettes
    for (let k = 0; k < 6; k++) { const x = 84 + k * 13; g.rect(x, 18 + (k % 2) * 4, 11, 32 - (k % 2) * 4, '#2a3640'); g.rect(x + 1, 19 + (k % 2) * 4, 9, 30 - (k % 2) * 4, k % 3 ? '#9ab4c4' : '#b8ccd8'); g.set(x + 3, 24, '#e8f4fa'); g.set(x + 4, 25, '#e8f4fa'); }
    for (let k = 0; k < 4; k++) g.rect(170 + k * 3, 8, 1, 44, '#8a8a8e');
    g.rect(150, 54, 96, 5, '#5a3a24'); g.rect(150, 59, 96, 2, '#3a2416'); g.rect(154, 61, 5, 13, '#3a2416'); g.rect(238, 61, 5, 13, '#3a2416');
    g.rect(196, 51, 6, 2, '#c8c8cc'); g.set(195, 51, '#3a3a3e'); g.set(202, 51, '#3a3a3e');
    g.rect(214, 48, 18, 6, '#8a6a3a'); g.rect(216, 49, 14, 1, '#d8c8a0');   // une caisse, et dans la caisse, des papiers
    fenetre(g, 222, 8, 22, 26, false);
  };
  DECORS['portail'] = function (g) {
    // le portail : un immense miroir brisé, debout dans la plaine, scintillant, aux arêtes irrégulières,
    // entouré des installations de la Colonie (projecteurs, béton, barbelés, la tour de contrôle)
    ciel(g, '#4a5468', '#7a8498', 34);
    for (let x = 0; x < W; x++) { const h = 22 + Math.round(Math.abs(Math.sin(x / 30)) * 10 + Math.sin(x / 9) * 2); for (let y = h; y < 40; y++) g.set(x, y, y < h + 3 ? '#d8dce4' : '#6a7080'); }
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#4a5240' : '#545c48');
    // le miroir : un polygone irrégulier, qui reflète un ciel qui n'est pas celui-ci
    const pts = [[96, 6], [132, 2], [164, 10], [170, 36], [158, 62], [118, 66], [92, 52], [88, 24]];
    const dedans = (x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
    for (let y = 0; y < 70; y++) for (let x = 84; x < 174; x++) if (dedans(x + 0.5, y + 0.5)) {
      const n = Math.sin(x / 5 + y / 7) + Math.sin(y / 3 - x / 11);
      g.set(x, y, n > 1.2 ? '#f4f8ff' : n > 0.4 ? '#b8c8e8' : n > -0.6 ? '#8aa0c8' : '#6a7aa0');
      if (hash(x, y) % 31 === 0) g.set(x, y, '#ffffff');
    }
    for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= n; k++) g.set(Math.round(x0 + (x1 - x0) * k / n), Math.round(y0 + (y1 - y0) * k / n), '#e8f0ff'); }
    // les fissures du miroir
    [[[110, 20], [126, 34], [120, 50]], [[140, 14], [134, 30], [150, 44]]].forEach(l => { for (let s = 0; s < l.length - 1; s++) { const [x0, y0] = l[s], [x1, y1] = l[s + 1]; for (let k = 0; k <= 16; k++) g.set(Math.round(x0 + (x1 - x0) * k / 16), Math.round(y0 + (y1 - y0) * k / 16), '#ffffff'); } });
    // les installations : béton, projecteurs, tour de contrôle, barbelés
    g.rect(20, 34, 44, 30, '#8e8a82'); g.rect(18, 32, 48, 3, '#5e5a54'); g.rect(30, 42, 10, 6, '#1a1a1c'); g.rect(44, 42, 10, 6, '#e8d8a0');
    g.rect(210, 14, 10, 50, '#7e7a72'); g.rect(204, 8, 22, 8, '#5e5a54'); g.rect(208, 10, 14, 4, '#e8d8a0');
    [[76, 62], [180, 62]].forEach(([x, y]) => { g.rect(x, y - 6, 2, 8, '#2a2a2a'); g.rect(x - 2, y - 9, 6, 3, '#3a3a3a'); g.set(x, y - 8, '#fffbe0'); });
    for (let x = 0; x < W; x++) if (x < 80 || x > 178) g.set(x, 70 + (x % 3 === 0 ? 1 : 0), '#3a3a3a');
  };

  /* ---------- le mouvement ---------- */
  const NUAGE = [[0, 1, 4], [2, 0, 6], [1, 2, 8]];
  function nuages(a, t, y0, n, coul, vitesse) {
    for (let i = 0; i < n; i++) {
      const x = Math.round(((i * 83 + t * vitesse * (1 + i % 3) * 0.12) % (W + 40)) - 20), y = y0 + (i * 7) % 12;
      NUAGE.forEach(([dx, dy, w]) => a.rect(x + dx + (i % 2) * 3, y + dy, w + i % 4, 1, coul));
    }
  }
  /* ---------- chapitre XIV : le col en hiver, les remparts au dégel ---------- */
  DECORS['col-hiver'] = function (g) {
    // le col en janvier : la même borne, la neige partout, et une tour de bois neuve de Romen plantée de notre côté
    DECORS['frontiere-romen'](g);
    const ciel = { '#b8bcc8': '#a4a8b2', '#d8d4cc': '#b8bac0', '#8a8e9a': '#9a9ea8', '#7a7e8a': '#8a8e98' };
    for (let y = 0; y < 40; y++) for (let x = 0; x < W; x++) { const c = ciel[g.px[y][x]]; if (c) g.set(x, y, c); }
    for (let y = 22; y < H; y++) for (let x = 0; x < W; x++) {
      const c = g.px[y][x];
      if (c === '#8a8676' || c === '#7a7666') g.set(x, y, hash(x, y) % 5 ? '#e4e8ee' : '#cfd4dc');        // la neige sur les deux versants
      else if (c === '#6a6a66' || c === '#5e5e5a') g.set(x, y, (hash(x, y) % 3) ? '#a8a49c' : '#8a867e');  // la route damée, traces de roues
    }
    for (let x = 120; x < W; x++) g.set(x, 22, '#f4f6fa');                                                   // neige sur le chemin de ronde de Romen
    [[136, 12], [196, 8], [240, 14]].forEach(([x, top]) => g.rect(x - 7, top - 7, 15, 1, '#f4f6fa'));
    // la tour de Romen, en rondins, trois kilomètres en deçà de la borne : quatre poteaux, une plateforme, un toit, une bannière
    const tx = 92, ty = 30;
    for (let y = ty; y < 58; y++) { g.set(tx, y, '#4a3626'); g.set(tx + 14, y, '#4a3626'); if (y % 2) { g.set(tx + 4, y, '#5a4430'); g.set(tx + 10, y, '#5a4430'); } }
    for (let y = ty + 8; y < 58; y += 9) for (let k = 0; k < 14; k++) g.set(tx + k, y + Math.round(k * 0.5) % 2, '#5a4430');
    g.rect(tx - 2, ty, 19, 3, '#5a4430'); g.rect(tx - 2, ty - 1, 19, 1, '#f0f2f6');
    for (let k = 0; k < 5; k++) g.rect(tx - 1 + k, ty - 7 + k, 17 - 2 * k, 1, k === 0 ? '#f0f2f6' : '#3a2a1e');
    g.rect(tx + 7, ty - 16, 1, 9, '#3a2a1e'); g.rect(tx + 8, ty - 16, 6, 4, '#9a1e2c'); g.set(tx + 10, ty - 15, '#d4af5a');
    g.rect(tx + 3, ty - 3, 2, 3, '#2a2a30');                                                                  // un guetteur
    // le poste de la Colonie : toit enneigé, tas de bois, la fumée de son poêle (animée)
    g.rect(12, 33, 44, 2, '#f0f2f6'); g.rect(56, 50, 10, 6, '#6a4a2e'); for (let x = 56; x < 66; x += 2) g.set(x, 50, '#8a6a3e'); g.rect(56, 49, 10, 1, '#f0f2f6');
    for (let x = 140; x < 144; x++) g.set(x, 45, '#f4f6fa');                                                 // neige sur la borne
    for (let i = 0; i < 18; i++) { const x = 70 + i * 3, y = 60 + (i % 2); g.set(x, y, '#9ea4ae'); }           // des traces de pas vers la tour
  };
  DECORS['remparts-degel'] = function (g) {
    // le chemin de ronde de Vermillon en mars : la plaine qui dégèle, champs bruns, flaques, la route neuve, le bourg
    ciel(g, '#8aa0b8', '#b4c0cc', 26);
    for (let x = 0; x < W; x++) { const h = 20 + Math.round(Math.sin(x / 23) * 3 + Math.sin(x / 9)); for (let y = h; y < 27; y++) g.set(x, y, y < h + 2 && x % 11 < 4 ? '#d8dce2' : '#6a7a6a'); }
    for (let y = 26; y < 58; y++) for (let x = 0; x < W; x++) {
      const bande = Math.floor((x + y * 3) / 26) % 3;
      g.set(x, y, hash(x, y) % 37 === 0 ? '#e0e4ea' : ['#6a5a44', '#5e6a46', '#7a6a50'][bande]);
    }
    for (let i = 0; i < 14; i++) { const x = 8 + hash(i, 11) % 236, y = 30 + hash(i, 13) % 24, w = 6 + hash(i, 3) % 10; g.rect(x, y, w, 1, '#8aa0b8'); g.rect(x + 1, y + 1, w - 2, 1, '#9ab0c4'); }  // les flaques
    for (let y = 26; y < 58; y++) { const x = Math.round(170 - (y - 26) * 1.6); g.rect(x, y, 4 + Math.floor((y - 26) / 6), 1, '#8a867c'); }  // la route neuve
    for (let i = 0; i < 6; i++) { const x = 26 + i * 12, h = 6 + hash(i, 4) % 5; g.rect(x, 34 - h, 9, h, '#8a7a64'); for (let k = 0; k < 4; k++) g.rect(x - 1 + k, 34 - h - 4 + k, 11 - 2 * k, 1, '#5a3a2e'); }   // le bourg
    g.rect(44, 18, 3, 12, '#7a6a58'); for (let k = 0; k < 3; k++) g.rect(44 - k + 1, 18 - 3 + k, 1 + 2 * (k), 1, '#4a3a30');   // le clocher
    // le chemin de ronde au premier plan, mouillé
    for (let y = 58; y < 66; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#6a6a6e' : '#7a8a9a');
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) { const m = Math.floor(x / 22) % 2 === 0; if (y < 66 && !m) continue; g.set(x, y, y === 58 || y === 66 ? '#7a7a80' : (hash(Math.floor(x / 6), Math.floor(y / 4)) % 3 ? '#5a5a62' : '#525058')); }
    for (let x = 0; x < W; x++) if (hash(x, 66) % 7 === 0) g.set(x, 67, '#3a3a42');   // l'eau qui coule des créneaux
  };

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
  ANIM.jardin = (a, t) => { nuages(a, t, 1, 4, '#b8c4d8', 0.5); if (t % 50 < 18) { const x = 250 - (t % 50) * 14, y = 6 + Math.sin(t / 2) * 2; a.set(x, y, '#2a2832'); a.set(x - 1, y - 1, '#2a2832'); a.set(x + 1, y - 1, '#2a2832'); } particules(a, t, 6, ['#5a7a3a', '#7a9a48'], -0.5, 0.35, 40, 76, 20, 240); };
  ANIM.armee = (a, t, an) => { nuages(a, t, 2, 4, '#9a8a98', 0.4); (an.reflets || []).forEach(([x, y], i) => { if ((t + i * 7) % 23 < 2) a.set(x, y, '#ffffff'); }); particules(a, t, 14, ['#b8b8c0'], 0.3, -0.2, 34, 70); };
  ANIM['village-brule'] = (a, t, an) => {
    (an.braises || []).forEach(([x, y], i) => { fumee(a, t + i * 11, x, y - 2, 24, ['#2a2826', '#3a3634', '#4a4644']); for (let k = 0; k < 3; k++) if ((t + k * 5 + i) % 7 < 3) a.set(x - 6 + ((i * 5 + k * 7) % 12), y + 2 + k * 3, k % 2 ? '#d8602a' : '#a8401c'); });
    particules(a, t, 14, ['#c86a2a', '#8a4a2a'], 0.2, -0.6, 10, 50);
    if (t % 60 < 20) { const x = 20 + (t % 60) * 11, y = 12 + Math.sin(t / 3) * 3; a.rect(x, y, 3, 1, '#111'); a.set(x + 1, y - 1, '#111'); }
  };
  ANIM.foret = (a, t, an) => {
    (an.rayons || []).forEach(([x0], i) => { const o = Math.sin((t + i * 30) / 20) * 2; for (let y = 0; y < 60; y++) for (let k = 0; k < 4; k++) if ((x0 + y * 0.5 + k + o + y) % 3 < 1) a.set(x0 + y * 0.5 + k + o, y, '#4a5a32'); });
    particules(a, t, 16, ['#6a7a30', '#8a7a2a', '#5a6a28'], -0.4, 0.45, 0, 66);
  };
  ANIM['camp-nuit'] = (a, t, an) => {
    (an.feux || []).forEach(([x, y], i) => { for (let k = 0; k < 7; k++) { const h = 2 + hash(k + t, i) % 5; for (let j = 0; j < h; j++) a.set(x - 3 + k, y - 1 - j, j > 2 ? '#e06a30' : j > 0 ? '#ffb040' : '#ffe8a0'); } for (let s = 0; s < 4; s++) { const yy = y - 6 - ((t * 2 + s * 9) % 22); a.set(x + Math.sin((t + s * 7) / 3) * 3, yy, s % 2 ? '#ffb060' : '#c86030'); } });
    for (let k = 0; k < 10; k++) { const x = hash(k, 3) % W, y = hash(k, 5) % 20; if ((t + k * 4) % 17 < 2) a.set(x, y, '#ffffff'); }
  };
  ANIM['clairiere-nuit'] = (a, t) => { particules(a, t, 8, ['#1e2418'], 0.2, 0.1, 30, 70); if ((t % 90) < 2) a.rect(0, 0, W, 3, '#14161c'); };
  ANIM['clairiere-pluie'] = (a, t) => {
    for (let i = 0; i < 140; i++) { const x = (i * 53 + t * 2) % W, y = (i * 29 + t * 9) % H; a.set(x, y, '#5a6478'); a.set(x - 1, y - 1, '#3a4252'); }
    for (let i = 0; i < 8; i++) { const x = (i * 37 + t) % W; if ((t + i) % 5 === 0) a.set(x, 69 + i % 4, '#8a94a8'); }
    if (t % 160 === 0 || t % 160 === 3) a.rect(0, 0, W, H, 'rgba(200,210,230,0.18)');
  };
  ANIM['tente-duc'] = (a, t) => { const o = Math.round(Math.sin(t / 9)); for (let y = 8; y < 64; y++) a.set(218 + o + (y - 8) * 0.35, y, '#e8e2c8'); particules(a, t, 8, ['#b8a888'], 0.1, 0.2, 10, 60, 190, 240); };
  ANIM.fete = (a, t) => { particules(a, t, 26, ['#d04a5a', '#e8d070', '#f0e8f0', '#6aa0d8'], 0.3, 0.35, 0, 56, 10, 246); };
  ANIM['jardin-nuit'] = (a, t) => { for (let k = 0; k < 6; k++) { const x = hash(k, 7) % W, y = hash(k, 9) % 16; if ((t + k * 5) % 15 < 2) a.set(x, y, '#ffffff'); } particules(a, t, 8, ['#9ac850', '#c8e070'], 0.2, -0.05, 30, 60, 20, 236); };
  ANIM.examen = (a, t) => particules(a, t, 14, ['#5a4636'], 0.2, 0.25, 6, 56, 20, 236);
  Object.keys(IMAGES).forEach(nom => {
    ANIM['film-' + nom] = (a, t) => {
      for (let i = 0; i < 60; i++) a.set(40 + (hash(i, t) % 128), 8 + (hash(t, i) % 68), (i + t) % 2 ? '#d8c8a0' : '#1a1410');      // grain
      if (t % 9 === 0) a.rect(40 + (t * 7) % 128, 8, 1, 68, 'rgba(240,230,200,0.25)');                                                 // rayure
      if (t % 5 < 1) a.rect(40, 8, 128, 68, 'rgba(0,0,0,0.18)');                                                                        // scintillement
    };
  });

  ANIM['champs-secs'] = (a, t) => {
    particules(a, t, 30, ['#c8b48a', '#b8a47e'], 0.8, 0.05, 36, 62);
    if (t % 70 < 26) { const x = 10 + (t % 70) * 9, y = 18 + Math.sin(t / 2) * 2; a.set(x, y, '#1a1816'); a.set(x - 1, y - 1, '#1a1816'); a.set(x + 1, y - 1, '#1a1816'); }
    for (let x = 0; x < W; x += 2) if ((hash(x, 2) + t) % 9 === 0) a.set(x, 33 + Math.round(Math.sin((t + x) / 3)), '#d8ccaa');
  };
  ANIM['salle-conseil'] = (a, t) => particules(a, t, 16, ['#5a4636'], 0.2, 0.25, 6, 56, 30, 226);
  ANIM.armurerie = (a, t) => particules(a, t, 20, ['#6a6878', '#7a7888'], 0.1, 0.2, 8, 60, 100, 160);
  ANIM['poste-trieres'] = (a, t) => {
    nuages(a, t, 2, 5, '#9a9ea4', 0.3);
    if (t % 24 < 12) a.set(150, 0, '#e04030');                                    // la lampe rouge de l'antenne
    fumee(a, t, 213, 56, 8, ['#4a4c50', '#5a5c60']);                             // le moteur qui tourne
    const p = (t * 0.7) % 120; a.rect(60 + Math.round(p), 52, 2, 6, '#2a2a2e'); a.set(60 + Math.round(p), 51, '#3a3a3e');   // la sentinelle
  };
  ANIM['bureau-gouverneur'] = (a, t) => { particules(a, t, 10, ['#e0d4b0'], 0.1, 0.15, 30, 56, 130, 175); if (t % 16 < 2) a.set(98, 50, '#ff8060'); };
  ANIM['route-sud'] = (a, t) => { particules(a, t, 24, ['#d8c890', '#c8b880'], 1.2, 0.02, 40, 78); for (let x = 0; x < W; x += 3) if ((hash(x, 9) + t) % 11 === 0) a.set(x, 31 + Math.round(Math.sin((t + x) / 4)), '#d8d6c8'); };
  ANIM['village-sud'] = (a, t) => { fumee(a, t, 66, 28, 12, ['#c8c4bc', '#b4b0a8']); fumee(a, t, 208, 22, 14, ['#c8c4bc', '#b4b0a8']); particules(a, t, 18, ['#cbb88a'], 0.8, 0.05, 50, 78); };
  ANIM['colonne-nuit'] = (a, t) => {
    for (let i = 0; i < 26; i++) {
      const p = ((i * 11 + t * 0.35) % 290) / 290, y = Math.round(44 + p * 28), x = Math.round(256 - p * 260);
      const h = 4 + Math.round(p * 6);
      a.rect(x, y - h, 1 + Math.round(p * 2), h, '#050506'); a.set(x, y - h - 1, '#0a0a0c');
      if (i % 4 === 0) { const f = (t + i) % 3; a.set(x + 2, y - h - 2, '#ffb040'); a.set(x + 2, y - h - 3 - f % 2, '#ffe0a0'); for (let k = 0; k < 8; k++) if (hash(k, i) % 2) a.set(x + 2 + (hash(k, i + t) % 9) - 4, y - h + (hash(i, k) % 7) - 3, 'rgba(255,160,60,0.18)'); }
    }
  };
  ANIM['camp-refugies'] = (a, t, an) => {
    (an.feux || []).forEach(([x, y], i) => { for (let k = 0; k < 7; k++) { const h = 1 + hash(k + t, i) % 4; for (let j = 0; j < h; j++) a.set(x - 3 + k, y - 1 - j, j > 1 ? '#e06a30' : '#ffb040'); } fumee(a, t + i * 9, x, y - 4, 20, ['#6a6a6c', '#7a7a7c', '#5a5a5c']); });
    nuages(a, t, 1, 3, '#9a9ca2', 0.3);
  };
  ANIM.petrole = (a, t, an) => {
    (an.irise || []).forEach(([cx, cy, rx, ry]) => { for (let k = 0; k < 40; k++) { const ang = (k * 0.7 + t * 0.05), r = (hash(k, 3) % 100) / 100; const x = cx + Math.cos(ang) * rx * r, y = cy + Math.sin(ang) * ry * r; a.set(x, y, ['#3a2a4a', '#2a3a4a', '#4a3a2a', '#2a4a3a'][(k + Math.floor(t / 3)) % 4]); } });
    nuages(a, t, 2, 4, '#a4a29c', 0.3);
    if (t % 30 < 3) { const x = 110 + hash(t, 1) % 40; a.set(x, 62, '#2a2828'); a.set(x, 61, '#1a1818'); }
  };
  ANIM['cour-auto'] = (a, t) => { ANIM.cour(a, t); fumee(a, t, 203, 58, 8, ['#4a4c50', '#5a5c60']); };
  ANIM['jardin-automne'] = (a, t) => { particules(a, t, 22, ['#b0642a', '#c88a3a', '#8a4a20'], -0.5, 0.45, 0, 74); };

  ANIM['parc-blindes'] = (a, t) => { nuages(a, t, 1, 3, '#a0a4a8', 0.3); fumee(a, t, 182, 58, 10, ['#3a3c40', '#4a4c50', '#5a5c60']); if (t % 40 < 20) { const x = 60 + (t % 40) * 2; a.rect(x, 64, 2, 7, '#1a1a1e'); a.set(x, 63, '#2a2a2e'); } };
  ANIM['colline-bataille'] = (a, t) => { nuages(a, t, 2, 4, '#b8bab6', 0.3); fumee(a, t, 150, 12, 14, ['#6a6a6a', '#7a7a7a']); fumee(a, t + 13, 186, 10, 12, ['#5a5a5a', '#6a6a6a']); if (t % 50 < 30) { const x = 230 - (t % 50) * 5, y = 14 + Math.sin(t / 2) * 2; a.set(x, y, '#141210'); a.set(x - 1, y - 1, '#141210'); a.set(x + 1, y - 1, '#141210'); } };
  ANIM['cour-defile'] = (a, t) => { ANIM.cour(a, t); particules(a, t, 26, ['#c8a040', '#9a1f24', '#1f3a6e', '#e8e0d0'], 0.2, 0.5, 0, 60); };
  ANIM['chantier-petrole'] = (a, t, an) => { ANIM.petrole(a, t, an); fumee(a, t, 177, 44, 16, ['#3a3a3c', '#4a4a4c']); const k = Math.round(Math.sin(t / 2) * 2); a.rect(147, 24 + k, 7, 2, '#5a5a5e'); fumee(a, t + 7, 34, 62, 8, ['#4a4c50', '#5a5c60']); };
  ANIM['riviere-nuit'] = (a, t) => {
    for (let k = 0; k < 40; k++) { const x = (hash(k, 3) + t * (1 + k % 3)) % W, y = 47 + hash(k, 7) % 16; a.set(x, y, k % 4 ? '#24304a' : '#4a5678'); }
    for (let k = 0; k < 6; k++) { const x = (hash(k, 11) % W + Math.round(Math.sin((t + k * 9) / 6) * 6)), y = 38 + hash(k, 5) % 20 + Math.round(Math.sin((t + k) / 4) * 2); if ((t + k * 5) % 12 < 8) a.set(x, y, '#d8e890'); }
  };
  ANIM['muraille-nuit'] = (a, t) => { if (t % 7 < 4) a.set(126, 22 + (t % 3), '#f0c870'); a.set(136 + Math.round(Math.sin(t / 3)), 60 + (t % 4), '#a89a7a'); };

  ANIM['baraque-garnison'] = (a, t) => { fumee(a, t, 168, 0, 6, ['#5a5a5c']); if (t % 5 < 3) { a.set(165, 46, '#ff8040'); a.set(170, 47, '#ffb050'); } if (t % 14 < 2) a.set(88, 35, '#ffe080'); particules(a, t, 8, ['#e8d8a8'], 0.1, 0.1, 40, 56, 100, 130); };
  ANIM['cour-recrues'] = (a, t) => { ANIM.cour(a, t); };

  ANIM['bourg-reyon'] = (a, t) => { fumee(a, t, 118, 30, 18, ['#b4b4b8', '#a4a4a8']); fumee(a, t, 160, 30, 16, ['#b4b4b8', '#a4a4a8']); nuages(a, t, 2, 3, '#a2a8b4', 0.3); };
  ANIM['cour-hiver'] = (a, t) => { particules(a, t, 60, ['#f2f4f8', '#dfe3ea'], -0.2, 0.6, 0, 80); };
  ANIM['remparts-hiver'] = (a, t) => { particules(a, t, 50, ['#f2f4f8', '#dfe3ea'], -0.3, 0.5, 0, 80); fumee(a, t, 70, 34, 10, ['#6a6a70']); fumee(a, t, 200, 36, 10, ['#6a6a70']); if (t % 9 < 2) { a.set(100 + (t % 40), 46, '#ff9040'); } };
  ANIM['geole'] = (a, t) => { if (t % 11 < 1) a.set(203, 11 + (t % 3), '#c8ccd8'); particules(a, t, 6, ['#3a3e48'], 0, 0.2, 10, 60, 190, 216); };
  ANIM['rue-hiver'] = (a, t) => { particules(a, t, 40, ['#f2f4f8', '#dfe3ea'], -0.2, 0.5, 0, 80); fumee(a, t, 40, 10, 8, ['#c8c8cc']); fumee(a, t, 220, 12, 8, ['#c8c8cc']); };

  ANIM['camp-germie'] = (a, t) => { fumee(a, t, 60, 34, 12, ['#b4b4b8']); fumee(a, t, 180, 36, 12, ['#b4b4b8']); nuages(a, t, 3, 3, '#e4eaf0', 0.25); };
  ANIM['trieres-ville'] = (a, t) => { nuages(a, t, 2, 2, '#dfe4ea', 0.2); if (t % 20 < 10) { a.set(92, 25, '#ffe080'); a.set(90, 25, '#ffe080'); } };
  ANIM['salon-gouverneur'] = (a, t) => { particules(a, t, 8, ['#f0e4c0'], 0.05, 0.1, 4, 30, 40, 220); if (t % 6 < 3) a.set(207, 22 - (t % 3), '#2a2a2a'); };
  ANIM['montagne-ski'] = (a, t) => { nuages(a, t, 2, 3, '#ffffff', 0.3); const x = (t * 2) % 120; a.set(80 + x * 1.6 / 1.6, 40 + x / 1.6, '#9a1b1f'); a.set(81 + x * 1.6 / 1.6, 40 + x / 1.6, '#1a1a1a'); fumee(a, t, 172, 34, 8, ['#d8d8dc']); };
  ANIM['frontiere-romen'] = (a, t) => { nuages(a, t, 2, 3, '#eceae4', 0.2); if (t % 14 < 2) a.set(179, 36, '#fff0b0'); };
  ANIM['col-hiver'] = (a, t) => { particules(a, t, 40, ['#f4f6fa', '#dfe3ea'], -0.5, 0.45, 0, 80); fumee(a, t, 46, 33, 12, ['#9a9aa0', '#b0b0b4']); if (t % 16 < 3) a.set(95, 27, '#d8a050'); };
  ANIM['remparts-degel'] = (a, t) => { nuages(a, t, 3, 4, '#c8d0d8', 0.25); for (let k = 0; k < 6; k++) { const x = 11 + k * 44, y = 67 + ((t + k * 3) % 13); if (y < 80) a.set(x, y, '#9ab0c4'); } if (t % 20 < 10) a.set(60 + (t % 10), 40, '#e8ecf2'); };
  ANIM['route-controle'] = (a, t) => { nuages(a, t, 2, 3, '#e4e8ec', 0.25); };

  const animBraises = (a, t, an) => { (an.braisesRue || []).forEach(([x, y], i) => { fumee(a, t + i * 13, x, y, 26, ['#2a2626', '#3a3434', '#4a4442']); if ((t + i) % 5 < 2) a.set(x + (i % 3) - 1, y + 1, '#ff8a30'); }); };
  ANIM['trieres-guerre'] = (a, t, an) => { animBraises(a, t, an); particules(a, t, 18, ['#c86a2a', '#6a5a52'], 0.3, -0.5, 10, 60); if (t % 23 < 2) { a.rect(0, 0, W, 1, '#ffb060'); } if (t % 9 < 1) a.set(30 + (t * 7) % 200, 20 + (t % 5), '#ffe080'); };
  ANIM['gouvernement-hall'] = (a, t) => { particules(a, t, 16, ['#d8d2c8', '#a8a29a'], 0.05, 0.3, 0, 52); };
  ANIM['station-radio'] = (a, t) => { if (t % 4 < 2) for (let k = 0; k < 6; k++) a.set(28 + ((t * 3 + k * 37) % 18) * 12, 28, '#ffe080'); if (t % 8 < 4) a.rect(22, 6, 26, 4, '#ff3a3a'); };
  ANIM['cave-abri'] = (a, t) => { if (t % 30 < 2) particules(a, t, 30, ['#6a6460'], 0, 0.6, 0, 20); };
  ANIM['entrepot'] = (a, t, an) => { animBraises(a, t, an); };
  ANIM['egouts'] = (a, t) => { for (let k = 0; k < 6; k++) a.set(30 + ((t * 2 + k * 41) % 190), 60 + (k % 3) * 5, '#3a4440'); if (t % 13 < 1) a.set(200, 40 + (t % 15), '#5a6a70'); };
  ANIM['toits'] = (a, t, an) => { animBraises(a, t, an); for (let k = 0; k < 3; k++) { const x = (t * 5 + k * 80) % W; a.set(x, 20 + k * 5, '#ffd060'); a.set(x - 1, 20 + k * 5, '#ff9030'); } };

  ANIM['bureau-eva'] = (a, t) => particules(a, t, 8, ['#e0d4b0'], 0.05, 0.1, 4, 50, 20, 220);
  ANIM['atelier-verrier'] = (a, t) => { particules(a, t, 10, ['#ffb040', '#e8701a'], 0.05, -0.25, 10, 50, 26, 54); if (t % 10 < 5) a.set(39, 36, '#fff0a0'); };
  ANIM['portail'] = (a, t) => { for (let k = 0; k < 14; k++) { const x = 90 + ((t * 3 + k * 29) % 80), y = 6 + ((k * 17 + t) % 58); a.set(x, y, k % 3 ? '#ffffff' : '#c8e0ff'); } nuages(a, t, 2, 2, '#8a94a8', 0.2); };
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

  /* ---------- chapitre XI : la levée, Varenne, l'auberge ---------- */
  // Le pré sous le château : la levée en rangs de piques, les bannières vermillon, le château sur sa butte.
  DECORS['pre-levee'] = function (g) {
    ciel(g, '#9aa8b8', '#b8c0c8', 30);
    for (let x = 0; x < W; x++) { const h = 24 + Math.round(Math.sin(x / 19) * 2 + Math.sin(x / 6)); for (let y = h; y < 32; y++) g.set(x, y, '#6a7464'); }
    // la butte et le château, à gauche
    for (let x = 0; x < 110; x++) { const h = 20 + Math.round(Math.pow((x - 50) / 50, 2) * 12); for (let y = h; y < 34; y++) g.set(x, y, hash(x, y) % 4 ? '#5a6450' : '#4e5846'); }
    g.rect(30, 6, 44, 16, '#6a6670'); g.rect(24, 2, 10, 20, '#5e5a64'); g.rect(70, 4, 10, 18, '#5e5a64');
    for (let x = 24; x < 80; x += 4) g.rect(x, x < 34 || x >= 70 ? 0 : 4, 2, 2, '#5e5a64');
    [[40, 10], [52, 10], [62, 12], [28, 8], [74, 9]].forEach(([x, y]) => g.rect(x, y, 2, 3, '#1c1a22'));
    g.rect(47, 15, 6, 7, '#1c1a22'); g.rect(76, -2, 1, 6, '#3a2a1e'); g.rect(77, -2, 6, 4, '#a8302a');
    // le pré, l'herbe de mars encore jaune
    for (let y = 32; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 7 === 0 ? '#7a7448' : (hash(x, y) % 3 ? '#6a7046' : '#62683e'));
    for (let y = 60; y < H; y++) for (let x = 0; x < W; x++) if (Math.abs(x - 40 - (y - 60) * 1.4) < 6) g.set(x, y, hash(x, y) % 3 ? '#6a5a40' : '#5e4e36');   // le chemin boueux
    // les rangs : des hommes et des piques, par dizaines
    for (let r = 0; r < 4; r++) for (let i = 0; i < 26; i++) {
      const x = 110 + i * 5 + (r % 2) * 2, y = 44 + r * 7, c = ['#5a4a36', '#4a4a50', '#6a5a44', '#3e3a34'][hash(i, r) % 4];
      g.rect(x, y - 6, 2, 6, c); g.set(x, y - 7, '#c8a890'); g.set(x + 1, y - 7, '#b08e78');
      g.rect(x + 2, y - 15, 1, 12, '#6a5232'); g.set(x + 2, y - 16, '#a8acb4');
    }
    // les bannières des fiefs, et celle de Vermillon devant
    [[104, 30, '#a8302a', '#e0c060'], [160, 32, '#2e4a6a', '#e8e0d0'], [214, 30, '#5a3a5a', '#e0c060'], [130, 28, '#a8302a', '#e8e0d0']].forEach(([x, y, c1, c2]) => {
      g.rect(x, y, 1, 18, '#3a2a1e'); g.rect(x + 1, y, 7, 9, c1); g.rect(x + 3, y + 3, 3, 3, c2);
    });
    // la table de l'intendance, les ballots
    g.rect(20, 56, 26, 3, '#5a4430'); g.rect(22, 59, 2, 6, '#3a2a1c'); g.rect(42, 59, 2, 6, '#3a2a1c');
    [[24, 54], [30, 53], [37, 54]].forEach(([x, y]) => g.rect(x, y, 4, 2, '#d8d0b8'));
    foule(g, 4, 90, 70, 14, ['#5a4a36', '#6a5a44', '#4a4038']);
  };

  // Varenne la nuit : les quatre greniers de bois au bord de la rivière, le corps de garde éclairé, la lune.
  DECORS['greniers-varenne'] = function (g) {
    for (let y = 0; y < 34; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 97 === 0 ? '#c8c8d8' : (y < 16 ? '#0c0e1a' : '#121628'));
    ell2(g, 214, 10, 5, 5, '#e8e6d0'); ell2(g, 216, 9, 4, 4, '#d4d2bc');
    for (let x = 0; x < W; x++) { const h = 26 + Math.round(Math.sin(x / 17) * 3 + Math.sin(x / 5)); for (let y = h; y < 36; y++) g.set(x, y, '#0a0c12'); }   // collines
    for (let y = 36; y < 58; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#14161c' : '#181a20');
    // les greniers : longs, bas, toits de bardeaux
    [[8, 50], [66, 50], [124, 50], [182, 50]].forEach(([x0, base], i) => {
      for (let x = 0; x < 50; x++) for (let y = base - 14; y < base; y++) g.set(x0 + x, y, x % 6 === 0 ? '#1a1410' : '#2a2018');
      for (let x = -2; x < 52; x++) { const t = Math.round(Math.abs(x - 25) / 25 * 6); for (let y = base - 22 + t; y < base - 14; y++) g.set(x0 + x, y, (x + y) % 3 ? '#221c18' : '#2c241e'); }
      g.rect(x0 + 21, base - 9, 8, 9, '#0c0a08'); g.rect(x0 + 24, base - 18, 3, 2, '#0c0a08');
      if (i === 3) { g.rect(x0 + 52, base - 12, 18, 12, '#2a2420'); g.rect(x0 + 52, base - 15, 18, 3, '#1c1814'); g.rect(x0 + 57, base - 9, 5, 4, '#e8b860'); g.rect(x0 + 64, base - 9, 4, 4, '#c89848'); halo(g, x0 + 60, base - 7, 12, '#2e2618'); }
    });
    // la bannière au cerf, au-dessus de la porte principale
    g.rect(146, 22, 1, 12, '#2a1e14'); g.rect(147, 22, 7, 6, '#1f4a30'); g.set(150, 24, '#c9a860');
    // la rivière
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 11 === 0 ? '#2a3448' : (y < 62 ? '#141a26' : '#10141e'));
    for (let x = 200; x < 230; x++) if (hash(x, 3) % 2) g.set(x, 62 + hash(x, 4) % 6, '#8a8a7a');   // le reflet de la lune
    // deux sentinelles contre le mur
    [[4, 50], [60, 50]].forEach(([x, y]) => { g.rect(x, y - 7, 2, 7, '#3a3a30'); g.set(x, y - 8, '#7a6a5a'); g.rect(x + 2, y - 12, 1, 10, '#4a3a2a'); });
  };
  ANIM['greniers-varenne'] = (a, t) => {
    for (let x = 200; x < 232; x++) if ((hash(x, t >> 1) % 3) === 0) a.set(x, 62 + hash(x, t) % 6, '#9a9a88');
    if ((t >> 3) % 5 === 0) { a.rect(239, 41, 5, 4, '#f0c870'); }
  };

  // L'auberge du bourg : salle basse, poutres, cheminée, tables de bois, chandelles.
  DECORS.auberge = function (g) {
    mur(g, PIERRE.chaud, 56);
    for (let x = 0; x < W; x++) for (let y = 0; y < 8; y++) g.set(x, y, y === 7 ? '#120c08' : '#2a1c12');
    [30, 100, 170, 240].forEach(x => g.rect(x, 0, 6, 9, '#3a2618'));
    // la cheminée, au fond à droite
    g.rect(176, 18, 52, 38, '#3a2c24'); g.rect(184, 30, 36, 26, '#120c0a'); g.rect(172, 14, 60, 5, '#4a3a2e');
    g.anims.feux = [[202, 54]]; halo(g, 202, 48, 22, '#3a2a1a');
    g.rect(196, 52, 14, 2, '#2a1a10');
    // le comptoir, les tonneaux
    g.rect(8, 38, 60, 18, '#4a3222'); g.rect(6, 36, 64, 3, '#5a4030');
    [[16, 26], [30, 26], [44, 26]].forEach(([x, y]) => { ell2(g, x + 5, y + 5, 6, 5, '#5a3a22'); g.rect(x, y + 5, 11, 1, '#2a1a10'); });
    fenetre(g, 108, 14, 22, 20, true);
    // le plancher et les tables
    sol(g, 56, DALLES.bois);
    [[86, 62], [150, 66]].forEach(([x, y]) => { g.rect(x, y, 40, 3, '#6a4a30'); g.rect(x + 2, y + 3, 3, 10, '#3a2618'); g.rect(x + 35, y + 3, 3, 10, '#3a2618'); bougie(g, x + 20, y - 3); g.rect(x + 8, y - 2, 3, 2, '#a8a090'); g.rect(x + 28, y - 2, 3, 2, '#a8a090'); });
    [[80, 70], [126, 70], [144, 74], [192, 74]].forEach(([x, y]) => { g.rect(x, y - 6, 8, 2, '#5a3a24'); g.rect(x + 1, y - 4, 2, 6, '#3a2618'); g.rect(x + 5, y - 4, 2, 6, '#3a2618'); });
  };
  ANIM.auberge = (a, t, an) => (an.feux || []).forEach(([x, y], i) => { for (let k = 0; k < 7; k++) { const h = 2 + hash(k + t, i) % 5; for (let j = 0; j < h; j++) a.set(x - 3 + k, y - 1 - j, j > 2 ? '#e06a30' : j > 0 ? '#ffb040' : '#ffe8a0'); } });

  /* ---------- chapitre XIII ---------- */
  DECORS['trieres-defile'] = function (g) {
    // le défilé du 21 juin : la grande rue de Trières pavoisée, les gens aux fenêtres, la foule, les prisonniers enchaînés, un Panzer
    ciel(g, '#9cb4cc', '#bccad6', 18);
    const fac = [['#b8a890', 40], ['#9a8a7a', 46], ['#c8c0b0', 38], ['#8a6a5a', 44], ['#b0a898', 40], ['#c0b4a0', 46], ['#7a6a5e', 40]];
    let x0 = -6;
    fac.forEach(([c, h], i) => {
      const w = 38; g.rect(x0, 56 - h, w, h, c); g.rect(x0, 53 - h, w, 3, '#4a3a34');
      for (let r = 0; r < Math.floor((h - 12) / 9); r++) for (let k = 0; k < 3; k++) {
        const wx = x0 + 3 + k * 12, wy = 60 - h + r * 9; g.rect(wx, wy, 6, 5, '#3a4a5a');
        if ((i + r + k) % 3 === 0) { g.rect(wx + 1, wy + 1, 2, 2, '#d2b8a0'); g.rect(wx + 1, wy + 3, 2, 2, '#5a4a3c'); }   // des gens aux fenêtres
      }
      g.anims.drapeaux.push({ x0: x0 + 15, y0: 56 - h, w: 9, h: Math.min(24, h - 10), fixe: true });
      x0 += w;
    });
    for (let y = 56; y < 62; y++) for (let x = 0; x < W; x++) g.set(x, y, y === 56 ? '#c8c4bc' : '#a8a49c');
    foule(g, 0, 256, 62, 96, ['#3a3e46', '#5a4a3c', '#2a2a30', '#6a5a48', '#4a4e3a', '#7a2a24', '#3a4030']);
    for (let y = 62; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, ((x + (y % 2) * 3) % 6 === 0 || y % 3 === 0) ? '#4a4a4e' : '#5e5e62');
    for (let i = 0; i < 70; i++) g.set(hash(i, 11) % W, 63 + hash(i, 13) % 17, i % 3 ? '#c8202a' : '#e8e2d6');      // fleurs et papiers sur les pavés
    // les prisonniers de la Coalition, une chaîne d'un cou à l'autre, entre deux gardes
    for (let k = 0; k < 14; k++) { const x = 20 + k * 7, y = 77 + (k % 2); g.rect(x, y - 9, 3, 9, k % 3 ? '#6a6050' : '#7a7468'); g.rect(x, y - 11, 3, 2, '#b89a84'); if (k % 4 === 0) g.rect(x - 1, y - 9, 5, 2, '#8a8478'); }
    for (let x = 20; x < 118; x++) g.set(x, 67 + (x % 7 === 0 ? 1 : 0), '#2a2622');
    [13, 120].forEach(x => { g.rect(x, 67, 3, 10, '#3a4030'); g.rect(x - 1, 65, 5, 2, '#2a3024'); g.rect(x + 3, 60, 1, 9, '#2a2a2a'); });
    panzer4(g, 140, 79);
  };
  DECORS['camp-travail'] = function (g) {
    // le camp de la carrière de Hohlstein : les gradins de calcaire, les baraques, les barbelés, le mirador, la boue
    ciel(g, '#8e9298', '#9ea2a4', 40);
    for (let x = 96; x < W; x++) { const top = 6 + Math.round(Math.abs(Math.sin(x / 31)) * 6); for (let y = top; y < 44; y++) { const gr = Math.floor((y - top) / 6), bord = (y - top) % 6 === 0; g.set(x, y, bord ? '#8a8a84' : (hash(x, y) % 7 ? (gr % 2 ? '#c8c4b8' : '#d4d0c4') : '#b0aca0')); } }
    for (let i = 0; i < 28; i++) { const x = 100 + hash(i, 4) % 150, y = 13 + (hash(i, 6) % 5) * 6; g.rect(x, y - 3, 1, 3, '#3a3634'); g.set(x, y - 4, '#7a6a5a'); }
    for (let x = 0; x < 96; x++) { const h = 30 + Math.round(Math.sin(x / 17) * 2); for (let y = h; y < 44; y++) g.set(x, y, hash(x, y) % 5 ? '#6a6a5e' : '#626256'); }
    for (let y = 44; y < H; y++) for (let x = 0; x < W; x++) { const flaque = Math.sin(x / 13 + y / 4) + Math.sin(x / 5 - y / 3) * 0.5 > 1.1; g.set(x, y, flaque ? '#5e646a' : (hash(x, y) % 5 ? '#5a4a3a' : '#4e4032')); }
    [[4, 34, 56], [66, 36, 50], [124, 38, 44]].forEach(([x0, top, w]) => {
      g.rect(x0, top, w, 48 - top, '#3a3028'); for (let x = x0; x < x0 + w; x += 4) g.rect(x, top, 1, 48 - top, '#2e261f');
      for (let x = x0 - 1; x < x0 + w + 1; x++) { g.set(x, top - 1, '#1e1c1c'); g.set(x, top - 2, '#2a2828'); }
      for (let k = 4; k < w - 4; k += 10) g.rect(x0 + k, top + 4, 4, 3, '#1a1614');
      g.rect(x0 + w - 6, top - 7, 2, 5, '#2a2828');
    });
    for (let x = 0; x < W; x += 14) { g.rect(x, 51, 1, 15, '#4a3a2a'); g.set(x + 1, 51, '#4a3a2a'); }
    for (let r = 0; r < 4; r++) for (let x = 0; x < W; x++) if ((x + r) % 3) g.set(x, 53 + r * 3 + Math.round(Math.sin(x / 7) * 0.6), '#7a7a76');
    g.rect(222, 26, 1, 40, '#3a2e22'); g.rect(238, 26, 1, 40, '#3a2e22'); for (let y = 30; y < 64; y += 8) for (let k = 0; k < 16; k++) g.set(222 + k, y + Math.round(k / 4), '#3a2e22');
    g.rect(218, 18, 24, 8, '#4a3a2a'); g.rect(216, 15, 28, 3, '#2a2420'); g.rect(224, 20, 6, 3, '#d8d4b8');
    foule(g, 40, 200, 77, 22, ['#4a4440', '#5a5248', '#3e3a36', '#6a5e50']);
    [30, 206].forEach(x => { g.rect(x, 65, 2, 12, '#2e3428'); g.rect(x - 1, 63, 4, 2, '#22281e'); g.rect(x + 2, 60, 1, 9, '#1e1e1e'); });
  };
  DECORS['ballon'] = function (g) {
    // la plaine au nord de Trières : le ballon captif, son câble, le camion-treuil ; à l'horizon, la ligne des puits
    ciel(g, '#8ab0d4', '#a8c4dc', 48);
    for (let i = 0; i < 4; i++) { const cx = 30 + i * 62, cy = 8 + (i % 2) * 6; for (let x = cx - 14; x < cx + 14; x++) for (let y = cy - 3; y < cy + 3; y++) if (Math.hypot((x - cx) / 14, (y - cy) / 3) < 1 && hash(x, y) % 4) g.set(x, y, '#e8eef4'); }
    for (let x = 0; x < W; x++) { const h = 48 + Math.round(Math.sin(x / 29) * 1.5); for (let y = h; y < 54; y++) g.set(x, y, '#7a8a6a'); }
    [20, 58, 160, 196, 238].forEach(x => { for (let y = 40; y < 49; y++) { const w = Math.round((y - 40) * 0.3); g.set(x - w, y, '#3a3a3c'); g.set(x + w, y, '#3a3a3c'); } g.set(x, 39, '#3a3a3c'); });
    for (let y = 54; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#8a8a5a' : '#7a7a4e');
    for (let x = 0; x < W; x++) { g.set(x, 62 + Math.round(Math.sin(x / 20) * 2), '#6a6040'); g.set(x, 66 + Math.round(Math.sin(x / 20) * 2), '#6a6040'); }
    for (let y = 55; y < 60; y++) for (let x = 112; x < 146; x++) if (hash(x, y) % 3) g.set(x, y, '#2a2622');     // ce qui reste d'un village
    const bx = 96, by = 18;
    for (let x = bx - 30; x <= bx + 30; x++) for (let y = by - 9; y <= by + 9; y++) if (Math.pow((x - bx) / 30, 2) + Math.pow((y - by) / 9, 2) <= 1)
      g.set(x, y, (x - bx) % 8 === 0 ? '#8a8c84' : (y < by - 4 ? '#c8cac0' : (y > by + 5 ? '#7a7c74' : '#a8aaa0')));
    ell2(g, bx - 30, by + 6, 6, 4, '#9a9c92'); ell2(g, bx - 31, by - 6, 5, 3, '#b0b2a8'); ell2(g, bx - 27, by + 10, 3, 3, '#8a8c84');
    for (let y = by + 9; y < by + 22; y++) { g.set(bx - 8 + Math.round((y - by - 9) * 0.6), y, '#4a4a4a'); g.set(bx + 8 - Math.round((y - by - 9) * 0.6), y, '#4a4a4a'); }
    g.rect(bx - 3, by + 22, 7, 4, '#6a5034'); g.rect(bx - 3, by + 22, 7, 1, '#8a6a44'); g.rect(bx - 1, by + 20, 1, 2, '#d2b8a0'); g.rect(bx + 2, by + 20, 1, 2, '#d2b8a0');
    for (let k = 0; k < 80; k++) { const t = k / 80; g.set(Math.round(bx + 2 + t * (184 - bx)), Math.round(by + 26 + t * (62 - by - 26) + Math.sin(t * Math.PI) * 3), '#2a2a2a'); }
    vehicule(g, 170, 76, false);
    foule(g, 120, 168, 77, 6, ['#3a4030', '#2e3428', '#4a4e3a']);
  };
  DECORS['chantier-route'] = function (g) {
    // Vermhen, l'été : la route empierrée qui descend vers la Sorne, le pont neuf sur ses cintres, le château au loin
    ciel(g, '#a8c0d8', '#c4d2dc', 26);
    for (let x = 0; x < W; x++) { const h = 22 + Math.round(Math.sin(x / 26) * 4 + Math.sin(x / 9)); for (let y = h; y < 44; y++) g.set(x, y, y < h + 2 ? '#6e8256' : (hash(x, y) % 5 ? '#5e7048' : '#566842')); }
    g.rect(18, 10, 30, 14, '#7a7068'); g.rect(14, 4, 8, 20, '#6e645c'); g.rect(44, 6, 7, 18, '#6e645c');
    for (let x = 14; x < 51; x += 3) g.set(x, x < 22 ? 3 : (x > 43 ? 5 : 9), '#6e645c');
    g.rect(16, 0, 1, 4, '#3a3836'); g.anims.drapeaux.push({ x0: 17, y0: 0, w: 6, h: 6 });
    for (let y = 44; y < 56; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#7a8a50' : '#8a9a5a');
    for (let y = 56; y < 66; y++) for (let x = 0; x < W; x++) g.set(x, y, (x + y * 3) % 11 === 0 ? '#9ab8c8' : (y < 58 ? '#4a6a7a' : '#5a7a8a'));
    for (let y = 66; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#6a7a46' : '#76864e');
    for (let y = 44; y < H; y++) { if (y >= 56 && y < 66) continue; const c = 160 + (y - 44) * 0.5, w = 5 + (y - 44) * 0.8; for (let x = Math.round(c - w); x <= c + w; x++) g.set(x, y, hash(x, y) % 3 ? '#b0a898' : '#9a9282'); g.set(Math.round(c - w) - 2, y, y % 4 ? '#7a8a50' : '#c8202a'); }
    g.rect(112, 50, 96, 6, '#a09888'); for (let x = 112; x < 208; x += 5) g.set(x, 50, '#7a7266');
    [[136, 14], [184, 14]].forEach(([cx, r]) => {
      for (let x = cx - r; x <= cx + r; x++) { const y = 56 + Math.round(Math.sqrt(Math.max(0, r * r - (x - cx) * (x - cx))) * 0.5); for (let yy = Math.min(y, 66); yy < 66; yy++) g.set(x, yy, '#2a3a44'); }
      for (let k = -r; k <= r; k += 4) g.rect(cx + k, 58, 1, 8, '#8a6a44'); g.rect(cx - r, 61, 2 * r, 1, '#8a6a44');
    });
    g.rect(157, 50, 6, 16, '#a09888');
    for (let y = 30; y < 50; y += 5) g.rect(204, y, 14, 1, '#6a5434'); g.rect(204, 30, 1, 20, '#6a5434'); g.rect(217, 30, 1, 20, '#6a5434');
    g.rect(226, 14, 2, 42, '#5a4a34'); for (let k = 0; k < 26; k++) g.set(228 + k, 16 + Math.round(k * 0.15), '#5a4a34'); g.rect(244, 18, 1, 14, '#2a2a2a'); g.rect(242, 32, 5, 3, '#a09888');
    foule(g, 120, 210, 75, 18, ['#5a4a3c', '#6a5a48', '#4a4038', '#3e4a3a']);
    g.rect(60, 70, 18, 6, '#6a4a2a'); ell2(g, 64, 77, 3, 3, '#3a2a1a'); ell2(g, 74, 77, 3, 3, '#3a2a1a'); g.rect(48, 70, 10, 4, '#7a5a3a');
  };

  /* ---------- le mouvement des décors du chapitre XIII (et du pré de la levée) ---------- */
  const teinteSombre = (c, f) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
  const oiseaux = (a, t, periode, y0, c) => { const p = t % periode; if (p < 40) { const x = W + 10 - p * 7, y = y0 + Math.sin(t / 2) * 2; [[0, 0], [-1, -1], [1, -1], [3, 2], [2, 1], [4, 1]].forEach(([dx, dy], k) => { if (k < 3 || Math.floor(t / 2) % 2) a.set(x + dx + (k > 2 ? 6 : 0), y + dy, c); }); } };
  // un pli qui court sur une étoffe déjà dessinée : une colonne plus sombre se déplace, sans décaler les pixels
  const pli = (a, t, x0, y0, w, h, c, i) => { const k = Math.floor((t / 2 + i * 3) % (w + 4)); for (let y = y0; y < y0 + h; y++) { if (k < w) a.set(x0 + k, y, teinteSombre(c, 0.72)); if (k - 1 >= 0 && k - 1 < w) a.set(x0 + k - 1, y, teinteSombre(c, 0.86)); } };

  ANIM['pre-levee'] = (a, t) => {
    nuages(a, t, 0, 3, '#c4ccd6', 0.3);
    pli(a, t, 77, 0, 6, 2, '#a8302a', 9);                                                   // l'étendard sur la tour
    fumee(a, t, 36, 1, 8, ['#8a8a90', '#9a9aa0']);                                           // une cheminée du château
    [[104, 30, '#a8302a'], [160, 32, '#2e4a6a'], [214, 30, '#5a3a5a'], [130, 28, '#a8302a']].forEach(([x, y, c], i) => pli(a, t, x + 1, y, 7, 3, c, i * 5));
    for (let r = 0; r < 4; r++) for (let i = 0; i < 26; i++) {                               // un éclat sur un fer de pique, une tête qui tourne
      const x = 110 + i * 5 + (r % 2) * 2, y = 44 + r * 7, h = hash(i, r);
      if ((t + h) % 47 === 0) a.set(x + 2, y - 16, '#ffffff');
      if ((t + h) % 61 < 6 && h % 5 === 0) a.set(x + 1, y - 7, '#c8a890');
    }
    for (let x = 0; x < W; x += 3) if ((hash(x, 5) + t) % 9 === 0) a.set(x, 33 + hash(x, 8) % 26, '#8a8650');   // le vent dans l'herbe
  };

  ANIM['trieres-defile'] = (a, t) => {
    nuages(a, t, 0, 1, '#dfe6ee', 0.2);
    // aux fenêtres, des bras qui s'agitent
    let x0 = -6;
    [40, 46, 38, 44, 40, 46, 40].forEach((h, i) => {
      for (let r = 0; r < Math.floor((h - 12) / 9); r++) for (let k = 0; k < 3; k++) {
        const wx = x0 + 3 + k * 12, wy = 60 - h + r * 9;
        if ((i + r + k) % 3 === 0 && (t + i * 3 + k * 5 + r) % 8 < 4) { a.set(wx + 3, wy + 1, '#d2b8a0'); a.set(wx + 4, wy, '#d2b8a0'); }
      }
      x0 += 38;
    });
    // la foule : des chapeaux et des bras levés au passage
    for (let i = 0; i < 96; i++) {
      const x = hash(i, 7) % 256, h = 6 + hash(i, 3) % 4, yy = 62 + hash(i, 5) % 4, ph = (t + i * 7) % 18;
      if (i % 4 === 0 && ph < 9) { a.set(x + 2, yy - h - 1, '#d2b8a0'); a.set(x + 2, yy - h - 2, '#d2b8a0'); if (i % 8 === 0) a.set(x + 2, yy - h - 3, '#c8202a'); }
      if (i % 9 === 1 && ph < 4) a.set(x, yy - h - 2, '#2a2a30');
    }
    particules(a, t, 26, ['#c8202a', '#e8e2d6', '#f0d878'], 0.3, 0.45, 2, 76);              // fleurs et papiers lancés
    // les prisonniers avancent d'un pas traînant : la chaîne tressaute
    for (let x = 20; x < 118; x++) if ((x + t) % 7 === 0) a.set(x, 68, '#2a2622');
    fumee(a, t, 244, 58, 10, ['#3a3c40', '#4a4c50', '#5a5c60']);                              // l'échappement du Panzer
  };

  ANIM['camp-travail'] = (a, t) => {
    [[55, 26], [111, 28], [163, 30]].forEach(([x, y], i) => fumee(a, t + i * 11, x, y, 12, ['#5a5c60', '#6a6c70', '#7a7c80']));
    // sur les gradins, des files de détenus qui portent les blocs
    for (let j = 0; j < 5; j++) for (let n = 0; n < 3; n++) {
      const y = 13 + j * 6, sens = j % 2 ? 1 : -1, x = 100 + (((j * 37 + n * 50 + sens * t * 0.35) % 150) + 150) % 150;
      a.rect(x, y - 3, 1, 3, '#3a3634'); a.set(x, y - 4, '#7a6a5a'); if (sens > 0) a.set(x + 1, y - 3, '#e4e0d4');
    }
    if (t % 30 < 15) a.set(225 + (t % 15) / 3, 21, '#1a1614');                                 // la sentinelle dans le mirador
    particules(a, t, 46, ['#9ca0a6', '#a8acb2'], -0.3, 1.6, 0, 80);                            // la bruine
    for (let k = 0; k < 10; k++) { const x = hash(k, t % 40) % W, y = 46 + hash(t % 40, k) % 34; if (Math.sin(x / 13 + y / 4) + Math.sin(x / 5 - y / 3) * 0.5 > 1.1) a.set(x, y, '#8a9298'); }   // des ronds dans les flaques
  };

  ANIM['ballon'] = (a, t) => {
    nuages(a, t, 1, 3, '#f0f4f8', 0.25);
    oiseaux(a, t, 120, 30, '#2a2a30');
    [20, 58, 160, 196, 238].forEach((x, i) => {                                                 // les torchères des puits
      const f = (t + i * 3) % 5; a.set(x, 38, f < 3 ? '#ffd060' : '#ff9a40'); if (f % 2) a.set(x, 37, '#ff7030'); if (f === 1) a.set(x + (i % 2 ? 1 : -1), 36, '#e06a30');
      if (i % 2 === 0) fumee(a, t + i * 9, x, 35, 6, ['#5a5a5c', '#6a6a6c']);
    });
    const o = Math.round(Math.sin(t / 10));                                                     // la nacelle oscille, les hommes regardent
    a.set(97 + o, 37, '#d2b8a0');
    for (let x = 0; x < W; x += 4) if ((hash(x, 2) + t) % 7 === 0) a.set(x + (t % 2), 55 + hash(x, 6) % 6, '#a4a468');   // le vent dans les herbes
  };

  ANIM['chantier-route'] = (a, t) => {
    nuages(a, t, 0, 3, '#e8eef4', 0.25);
    oiseaux(a, t, 140, 12, '#3a3a40');
    for (let k = 0; k < 34; k++) {                                                              // la Sorne coule
      const x = (hash(k, 3) + t * (1 + k % 2)) % W, y = 57 + hash(k, 7) % 9;
      if (x < 112 || x > 210) { a.set(x, y, k % 3 ? '#9ab8c8' : '#c8dce6'); a.set(x + 1, y, '#7a9aaa'); }
    }
    // les pierres qu'on casse sur la route : de petits nuages de poussière
    [[150, 70], [176, 74], [196, 69], [134, 76]].forEach(([x, y], i) => { const f = (t + i * 5) % 12; if (f < 4) { a.set(x + f, y - f, '#cfc8b8'); a.set(x - f, y - f, '#cfc8b8'); a.set(x, y - f - 1, '#b8b0a0'); } });
    const g = Math.round(Math.sin(t / 8) * 2); a.rect(242 + g, 32, 5, 3, '#a09888'); a.set(244 + Math.round(g / 2), 31, '#2a2a2a');   // la charge de la grue se balance
    fumee(a, t, 58, 68, 6, ['#a89878', '#b8a888']);                                             // la poussière derrière la charrette
  };

  /* ---------- chapitre XV : la seconde Coalition (Targaien, Germie, Romen) ---------- */
  // un BF 109 vu de profil, posé (x0 : le bout du capot, base : les roues)
  function bf109(g, x0, base, vol) {
    const V = '#4a5638', V2 = '#5e6a48', V3 = '#38422a', B = '#8ea6b6', B2 = '#6e8696', N = '#16181a', J = '#d4b030';
    for (let x = 0; x < 58; x++) {
      const t = x / 58, h = Math.round(7 - Math.max(0, t - 0.35) * 8), y0 = base - 12 - Math.round(Math.max(0, t - 0.5) * 6);
      for (let y = y0; y < y0 + Math.max(2, h); y++) g.set(x0 + x, y, y < y0 + Math.max(2, h) / 2 ? (x % 9 < 5 ? V : V2) : B);
    }
    g.rect(x0 - 3, base - 10, 3, 4, J); g.rect(x0 - 5, base - 9, 2, 2, N);                                    // la casserole jaune, l'hélice
    for (let y = base - 19; y < base - 1; y++) g.set(x0 - 5, y, '#2a2a2a');
    for (let x = 12; x < 22; x++) { const h = x < 15 ? x - 11 : 4; for (let y = 0; y < h; y++) g.set(x0 + x, base - 13 - y, y === h - 1 ? '#9ab4c4' : '#58707e'); }   // la verrière
    for (let x = 14; x < 30; x++) g.set(x0 + x, base - 7, V3);                                                // l'aile, vue de profil
    for (let y = 0; y < 8; y++) for (let x = 52 - y; x < 58; x++) g.set(x0 + x, base - 16 - y, x % 3 ? V : V2);   // la dérive
    g.rect(x0 + 50, base - 15, 9, 1, V3);
    const cx = x0 + 38, cy = base - 9;                                                                         // la croix
    for (let d = -2; d <= 2; d++) { g.set(cx + d, cy, '#101010'); g.set(cx, cy + d, '#101010'); g.set(cx + d, cy - 3, d === 0 ? '#eee' : null); }
    g.set(cx - 3, cy, '#eee'); g.set(cx + 3, cy, '#eee'); g.set(cx, cy - 3, '#eee'); g.set(cx, cy + 3, '#eee');
    if (!vol) { g.rect(x0 + 16, base - 6, 1, 5, N); g.rect(x0 + 14, base - 2, 4, 2, N);                       // le train
    g.rect(x0 + 55, base - 5, 1, 3, N); g.set(x0 + 55, base - 2, N); }
    for (let x = 2; x < 9; x++) g.set(x0 + x, base - 12, '#2a2e26');                                         // les échappements
  }
  // un petit 109 en vol, pour les animations : il traverse le ciel de droite à gauche toutes les `periode` images
  function avionVol(a, t, periode, y0) {
    const p = t % periode; if (p > 60) return;
    const x = W + 20 - p * 5, y = y0 + Math.round(Math.sin(p / 6));
    for (let k = 0; k < 10; k++) a.set(x + k, y, k < 2 ? '#d4b030' : '#3a4430');
    a.set(x + 3, y - 1, '#9ab4c4'); a.set(x + 8, y - 1, '#3a4430'); a.set(x + 9, y - 2, '#3a4430');
    for (let k = -3; k <= 3; k++) a.set(x + 4, y + k, k === 0 ? '#3a4430' : '#2a3022');
    if (p % 2) a.set(x - 1, y, '#e8e8e8');
  }
  function montagnes(g, y0, amp, c1, c2, neige, seed) {
    for (let x = 0; x < W; x++) {
      const h = y0 - Math.round(Math.abs(Math.sin((x + seed) / 31)) * amp + Math.abs(Math.sin((x + seed * 3) / 13)) * amp * 0.35);
      for (let y = h; y < y0 + 6; y++) g.set(x, y, y < h + neige ? ((x + y) % 7 ? '#eef0f4' : '#cfd6e0') : ((x * 3 + y) % 5 ? c1 : c2));
    }
  }
  function maisonPierre(g, x, base, w, h, toit, brule) {
    g.rect(x, base - h, w, h, brule ? '#3a3632' : '#8a8478');
    for (let y = base - h; y < base; y += 3) for (let xx = x + ((y / 3) % 2 ? 2 : 0); xx < x + w; xx += 4) g.set(xx, y, brule ? '#2a2624' : '#6e695e');
    if (brule) { g.rect(x + 2, base - h - 1, w - 4, 1, '#1a1816'); g.rect(x + Math.floor(w / 2) - 1, base - h + 2, 3, 3, '#ff7a2a'); }
    else for (let k = 0; k < 4; k++) g.rect(x - 1 + k, base - h - 4 + k, w + 2 - 2 * k, 1, toit);
    g.rect(x + 2, base - 4, 3, 4, '#1a1614');
  }
  function legion(g, x0, y0, cols, rows, c) {           // un bloc de fantassins de Romen : boucliers rouges, pointes de lances
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      const x = x0 + k * 2 + (r % 2), y = y0 + r * 2;
      g.set(x, y, c); g.set(x, y + 1, '#2a1a16'); if ((k + r) % 3 === 0) g.set(x, y - 2, '#c8c4b8');
    }
  }
  function obusier(g, x0, base) {                       // un obusier de campagne de 10,5 cm, en batterie
    const C = '#3a4036', L = '#525a4c', D = '#22261f';
    ell2(g, x0 + 10, base - 5, 5, 5, D); ell2(g, x0 + 10, base - 5, 2, 2, L);
    for (let k = 0; k < 26; k++) { const x = x0 + 8 + k, y = base - 9 - Math.round(k * 0.45); g.rect(x, y, 1, 3, k > 22 ? D : C); }
    g.rect(x0 + 4, base - 12, 12, 6, L); g.rect(x0 + 4, base - 12, 12, 1, '#6a7262');
    for (let k = 0; k < 18; k++) g.set(x0 + 10 - k, base - 3 + Math.round(k * 0.15), C);
    for (let i = 0; i < 4; i++) g.rect(x0 - 14 + i * 3, base - 2, 2, 2, '#8a7a3a');                         // les douilles
  }
  function sacs(g, x0, x1, base, rangs) {
    for (let r = 0; r < rangs; r++) for (let x = x0 + (r % 2) * 3; x < x1; x += 6) { g.rect(x, base - 3 - r * 3, 5, 3, r % 2 ? '#8a7a5a' : '#9a8a64'); g.set(x + 5, base - 2 - r * 3, '#5a4c36'); }
  }
  function fourches(g, xs, base, c) { xs.forEach(x => { g.rect(x, base - 10, 1, 10, c); g.set(x - 1, base - 11, c); g.set(x + 1, base - 11, c); }); }

  /* ================= CHAPITRE XV : LA GUERRE TOTALE =================
     Outils communs. Ceux qui n'utilisent que set et rect servent aussi bien au décor fixe (g) qu'à l'animation (a). */
  const PCOL = { u: '#4a5040', c: '#30362a', p: '#c8a890', d: '#2a2e24' };       // la Colonie : feldgrau, casque
  const PHIL = { u: '#6a5a40', c: '#30362a', p: '#c0a088', d: '#3a3024' };       // les Hilfswillige : leurs habits, nos casques
  const PROM = { u: '#8a1e26', c: '#b8b0a0', p: '#c8a890', d: '#3a1a16' };       // Romen
  const PTAR = { u: '#5a4630', c: '#2e2218', p: '#b8987a', d: '#3a2a1c' };       // les Targaiens
  const PVER = { u: '#2e5a3e', c: '#8a8a84', p: '#c8a890', d: '#1e3a28' };       // la Germie
  const FUMEE = ['#3a3634', '#4a4644', '#2e2a28', '#5a5654'];
  const FUMEE_C = ['#8a8680', '#9a968e', '#7a766e', '#aaa69e'];                  // fumée claire (poudre, poussière)
  const TERRE = ['#5a4a36', '#4a3c2c', '#6a5a44', '#3a2e22'];
  const PIERRES = ['#9a9488', '#7a7468', '#b0aa9c', '#5a5448'];

  // une bande de fumée qui barre l'horizon
  function bancFumee(g, yc, h, c1, c2, seed) {
    for (let x = 0; x < W; x++) {
      const e = h * (0.55 + 0.45 * Math.sin((x + seed) / 23) * Math.sin((x + seed * 2) / 9));
      for (let y = Math.round(yc - e); y <= Math.round(yc + e * 0.6); y++) {
        const d = Math.abs(y - yc) / (e + 1);
        if (hash(x + seed, y) % 100 < (1 - d) * 85) g.set(x, y, hash(x >> 1, (y + seed) >> 1) % 3 ? c1 : c2);
      }
    }
  }
  // un panache fixe, qui s'élargit en montant et que le vent couche
  function panache(g, x0, base, h, larg, c1, c2, vent = -0.6) {
    for (let k = 0; k < h; k++) {
      const y = base - k, w = 1 + larg * Math.pow(k / h, 0.8), cx = x0 + vent * k * k / h * 0.8 + Math.sin(k / 5) * 1.5;
      for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) {
        const d = Math.abs(x - cx) / (w + 0.5);
        if (hash(x, y) % 100 < (1 - d * d) * 95) g.set(x, y, hash(x >> 1, y >> 1) % 4 ? c1 : c2);
      }
    }
  }
  function cratere(g, cx, cy, r, eau) {
    for (let y = -r; y <= r; y++) for (let x = -2 * r - 1; x <= 2 * r + 1; x++) {
      const d = Math.hypot(x / 2, y) / r; if (d > 1.3) continue;
      let c = null;
      if (d <= 0.65) c = y < 0 ? '#241e18' : '#342c22';
      else if (d <= 1.0) c = y < 0 ? '#3a3026' : '#6a5a44';
      else if (hash(cx + x, cy + y) % 3 === 0) c = '#4a3e30';
      g.set(cx + x, cy + y, c);
    }
    if (eau && r >= 2) g.rect(cx - r, cy, 2 * r, 1, '#4a545a');
  }
  function barbele(g, x0, x1, y) {
    for (let x = x0; x < x1; x += 9) { g.rect(x, y - 5, 1, 6, '#3a2e22'); g.set(x - 1, y - 5, '#3a2e22'); }
    for (let x = x0; x < x1; x++) { g.set(x, y - 4 + Math.round(Math.abs(Math.sin(x / 3)) * 2), '#2e2a26'); if (x % 3 === 0) g.set(x, y - 2 + (x % 2), '#2e2a26'); if (hash(x, y) % 5 === 0) g.set(x, y - 3, '#6a6460'); }
  }
  // un homme, vu de loin. h : la taille (4 à 9), f : la foulée, fusil : l'arme sur l'épaule
  function bonhomme(g, x, base, h, P, f, fusil) {
    x = Math.round(x); base = Math.round(base);
    const w = h >= 7 ? 2 : 1;
    g.rect(x, base - h + 1, w, h - 2, P.u);
    g.rect(x - (h >= 7 ? 1 : 0), base - h, w + (h >= 7 ? 2 : 0), 1, P.c);
    if (h >= 6) g.set(x + w - 1, base - h + 1, P.p);
    if (f === 1) { g.set(x - 1, base, P.d); g.set(x + w, base, P.d); g.set(x - 1, base - 1, P.d); }
    else if (f === 2) { g.set(x + w, base, P.d); g.set(x, base, P.d); g.set(x + w, base - 1, P.d); }
    else g.rect(x, base - 1, w, 2, P.d);
    if (fusil && h >= 6) g.rect(x + w, base - h - 1, 1, h - 2, '#2a241c');
  }
  function gisant(g, x, base, P) { g.rect(x, base - 2, 6, 2, P.u); g.rect(x + 6, base - 3, 2, 2, P.c); g.set(x - 1, base - 1, P.d); g.rect(x + 1, base, 7, 1, '#2a2218'); }
  function cheval(g, x, base, robe, f, cavalier) {   // tourné vers la gauche
    x = Math.round(x); base = Math.round(base);
    g.rect(x, base - 5, 6, 3, robe); g.rect(x - 2, base - 7, 2, 3, robe); g.set(x - 3, base - 6, robe); g.set(x + 6, base - 4, '#1a1410');
    if (f) { g.set(x, base - 1, robe); g.set(x - 1, base, robe); g.set(x + 5, base - 1, robe); g.set(x + 6, base, robe); }
    else { g.rect(x + 1, base - 2, 1, 3, robe); g.rect(x + 4, base - 2, 1, 3, robe); }
    if (cavalier) { g.rect(x + 2, base - 9, 2, 4, cavalier.u); g.rect(x + 2, base - 10, 2, 1, cavalier.c); if (cavalier.lance) g.rect(x - 4, base - 12, 1, 9, '#6a5232'); }
  }
  function camion(g, x, base, bache) {
    g.rect(x, base - 9, 14, 7, bache || '#4a4e3c'); g.rect(x, base - 9, 14, 1, '#5e624c'); for (let k = 3; k < 14; k += 4) g.rect(x + k, base - 8, 1, 6, '#3e4232');
    g.rect(x + 14, base - 7, 6, 5, '#3a3f34'); g.rect(x + 15, base - 6, 3, 2, '#7a8a94'); g.rect(x + 20, base - 4, 3, 2, '#3a3f34');
    g.rect(x, base - 2, 23, 1, '#24261f');
    [x + 3, x + 10, x + 19].forEach(r => { g.rect(r - 1, base - 2, 3, 3, '#141412'); g.set(r, base - 1, '#4a4a46'); });
  }
  function souche(g, x, base, h, c) {
    c = c || '#2a2420';
    g.rect(x, base - h, 2, h, c); for (let k = 0; k < 3; k++) g.set(x + (k % 2), base - h - 1 - k, c);
    g.set(x - 1, base - Math.round(h * 0.6), c); g.set(x - 2, base - Math.round(h * 0.6) - 1, c); g.set(x + 2, base - Math.round(h * 0.4), c); g.set(x + 3, base - Math.round(h * 0.4) - 1, c);
  }
  function poteaux(g, x0, x1, y, h, pas) {
    for (let x = x0; x <= x1; x += pas) { g.rect(x, y - h, 1, h, '#3a2e22'); g.rect(x - 2, y - h + 1, 5, 1, '#3a2e22'); }
    for (let x = x0; x < x1; x++) { const u = ((x - x0) % pas) / pas; g.set(x, y - h + 1 + Math.round(Math.sin(u * Math.PI) * 2), '#1e1c1a'); }
  }
  function caisses(g, x, base, n) { for (let k = 0; k < n; k++) { const xx = x + (k % 3) * 5, yy = base - 3 - Math.floor(k / 3) * 3; g.rect(xx, yy, 4, 3, '#5a5236'); g.set(xx + 1, yy + 1, '#c8c0a0'); g.rect(xx, yy, 4, 1, '#6a6244'); } }

  /* ---------- le mouvement de la guerre ---------- */
  // un obus qui tombe : l'éclair, la boule de feu, la gerbe de terre ou de pierre, puis la fumée qui monte et se couche
  function explosion(a, x, y, p, s, debris) {
    debris = debris || TERRE;
    if (p === 0) { a.rect(0, 0, W, H, 'rgba(255,230,180,0.08)'); ell2(a, x, y - 2 * s, 3 * s + 1, 2 * s + 1, '#fff6d0'); return; }
    if (p === 1) { ell2(a, x, y - 3 * s, 4 * s + 1, 3 * s + 1, '#ff9a30'); ell2(a, x, y - 3 * s, 2 * s + 1, 2 * s, '#fff0b0'); }
    if (p === 2) { ell2(a, x, y - 4 * s, 4 * s + 1, 3 * s + 1, '#a8401c'); ell2(a, x, y - 4 * s, 2 * s, 2 * s, '#ff9a40'); }
    if (p < 11) for (let k = 0; k < 10 + 6 * s; k++) {                    // la gerbe, en paraboles
      const ang = -Math.PI / 2 + ((hash(k, x) % 100) - 50) / 60, v = (1.2 + (hash(k, y) % 30) / 10) * s;
      const px = x + Math.cos(ang) * v * p, py = y + Math.sin(ang) * v * p + 0.32 * p * p;
      if (py <= y + 1) a.set(px, py, debris[k % debris.length]);
    }
    if (p >= 2 && p < 28) {                                               // la fumée
      const k = p - 2, r = (2 + k * 0.35) * s, cy = y - 3 * s - k * 0.8 * s, cx = x - k * 0.5, dens = 92 - k * 3.2;
      for (let yy = Math.round(cy - r); yy <= cy + r; yy++) for (let xx = Math.round(cx - r * 1.3); xx <= cx + r * 1.3; xx++) {
        const d = Math.hypot((xx - cx) / 1.3, yy - cy) / r;
        if (d < 1 && hash(xx, yy + p) % 100 < dens * (1 - d * 0.6)) a.set(xx, yy, FUMEE[hash(xx >> 1, yy >> 1) % 4]);
      }
    }
  }
  // des obus sur des points donnés ; chaque point change un peu de place à chaque salve
  function obus(a, t, periode, pts, s, debris, dec) {
    pts.forEach(([x, y], i) => {
      const off = (dec || 0) + i * Math.floor(periode / pts.length) + hash(i, 5) % 7, p = (t + off) % periode, cyc = Math.floor((t + off) / periode);
      if (p < 28) explosion(a, x + (hash(cyc, i) % 13) - 6, y + (hash(i, cyc) % 5) - 2, p, s || 1, debris);
    });
  }
  // les canons qui tirent au loin : des éclairs sur l'horizon
  function eclairsLoin(a, t, y, x0, x1, n, freq) {
    for (let i = 0; i < n; i++) {
      const per = freq || 13, p = (t + i * 5) % per; if (p > 1) continue;
      const x = x0 + hash(i, Math.floor((t + i * 5) / per)) % (x1 - x0);
      a.set(x, y, p ? '#ff9a40' : '#fff0b0'); a.set(x + 1, y, p ? '#a8501c' : '#ffb040'); a.set(x, y - 1, p ? '#6a4a3a' : '#ffd080');
      if (!p) a.rect(x - 4, y - 3, 10, 5, 'rgba(255,190,120,0.22)');
    }
  }
  // une lueur d'incendie qui palpite sur la fumée
  function lueur(a, t, x, y, w, h, rgb, base, amp, ph) {
    const k = base + amp * (0.5 + 0.5 * Math.sin(t / 2.3 + (ph || 0)) * Math.sin(t / 1.3 + 1 + (ph || 0)));
    // une tache ovale qui s'éteint vers les bords, par cases de 2 px, pour ne pas dessiner de rectangle
    const cx = x + w / 2, cy = y + h * 0.6, rx = w / 2, ry = h * 0.6;
    for (let yy = y; yy < y + h; yy += 2) for (let xx = x; xx < x + w; xx += 2) {
      const d = ((xx + 1 - cx) / rx) ** 2 + ((yy + 1 - cy) / ry) ** 2; if (d >= 1) continue;
      const al = k * 1.6 * (1 - d) * (1 - d); if (al < 0.008) continue;
      a.rect(xx, yy, 2, 2, 'rgba(' + rgb + ',' + al.toFixed(3) + ')');
    }
  }
  function flammes(a, t, x0, base, w, hmax, seed) {
    seed = seed || 0;
    for (let k = 0; k < w; k++) {
      const env = Math.sin(Math.PI * (k + 0.5) / w), h = Math.round(env * hmax * (0.45 + (hash(k + seed, t) % 60) / 100));
      for (let j = 0; j < h; j++) { const r = j / Math.max(1, h), dx = j > h * 0.6 && hash(k, t + j) % 3 === 0 ? (t % 2 ? 1 : -1) : 0; a.set(x0 + k + dx, base - j, r < 0.25 ? '#ffe8a0' : r < 0.55 ? '#ffb040' : r < 0.85 ? '#e86a2a' : '#a83a1a'); }
    }
    for (let s = 0; s < Math.ceil(w / 3) + 1; s++) { const p = (t * 1.5 + s * 11 + seed) % (hmax * 3 + 6); a.set(x0 + (hash(s, seed) % w) + Math.sin((t + s * 5) / 3) * 2, base - hmax * 0.6 - p, p % 4 < 2 ? '#ffb060' : '#c86030'); }
  }
  // une colonne de fumée épaisse, qui roule sur elle-même en montant
  function fumeeLourde(a, t, x0, base, h, larg, coul, vent, vit) {
    vent = vent == null ? -0.5 : vent; vit = vit || 1; coul = coul || FUMEE;
    const tt = Math.floor(t * vit);
    for (let k = 0; k < h; k++) {
      const y = base - k, w = 1 + larg * Math.pow(k / h, 0.7), cx = x0 + vent * k * k / h + Math.sin((k + tt) / 5) * (1 + k / 12);
      for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) {
        const d = Math.abs(x - cx) / (w + 0.5), n = hash(x >> 1, (y + tt) >> 1) % 100;
        if (n < (1 - d * d) * (88 - (k / h) * 34)) a.set(x, y, coul[(hash(x >> 1, (y + tt) >> 2) >> 2) % coul.length]);
      }
    }
  }
  // une brume ou une fumée basse qui traverse le décor
  function nappe(a, t, y0, h, rgb, dens, vit) {
    for (let y = y0; y < y0 + h; y++) for (let x = 0; x < W; x += 2) {
      const n = hash(((x + Math.floor(t * vit)) >> 3), y >> 1) % 100, e = 1 - Math.abs(y - y0 - h / 2) / (h / 2);
      if (n < dens * e * 100) a.rect(x, y, 2, 1, 'rgba(' + rgb + ',0.35)');
    }
  }
  function tracantes(a, t, x0, y0, x1, y1, periode, duree, dec, c) {
    const p = (t + (dec || 0)) % periode; if (p >= duree) return;
    c = c || '#f8e070';
    const L = Math.hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L;
    for (let j = 0; j < 3; j++) {
      const u = ((p * 0.42 + j * 0.33) % 1) * L, e = ((hash(j, Math.floor((t + j) / 2)) % 9) - 4) * u / L;
      for (let k = 0; k < 4; k++) a.set(x0 + dx * (u + k), y0 + dy * (u + k) + e, k < 2 ? c : '#c89a40');
    }
    a.set(x0, y0, p % 2 ? '#fff0b0' : '#ffb040'); if (p % 2 === 0) a.set(x0 + dx * 2, y0 + dy * 2, '#ffe080');
  }
  // un tir de canon : la flamme de bouche, le souffle, la fumée de poudre
  function coupCanon(a, t, x, y, periode, dec, dir) {
    const p = (t + (dec || 0)) % periode; dir = dir || 1;
    if (p === 0) { a.rect(0, 0, W, H, 'rgba(255,220,160,0.06)'); ell2(a, x + dir * 3, y, 4, 2, '#fff0b0'); ell2(a, x + dir * 2, y, 2, 1, '#ffffff'); }
    else if (p === 1) ell2(a, x + dir * 3, y, 3, 2, '#ff9a40');
    if (p >= 1 && p < 16) { const r = 1.5 + p * 0.45; for (let k = 0; k < 18; k++) { const ang = hash(k, p) % 628 / 100, rr = r * (hash(p, k) % 100) / 100; a.set(x + dir * (4 + p * 0.8) + Math.cos(ang) * rr * 1.4, y - p * 0.5 + Math.sin(ang) * rr, FUMEE_C[k % 4]); } }
  }
  // un projectile qui suit une parabole (pot à feu, pierre, flèche), avec ce qu'il laisse en tombant
  function arc(a, t, x0, y0, x1, y1, haut, periode, duree, dec, c, traine) {
    const p = (t + (dec || 0)) % periode; if (p > duree + 4) return;
    if (p > duree) { if (traine) flammesPetites(a, x1, y1, p - duree, c); return; }
    const u = p / duree, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u - haut * 4 * u * (1 - u);
    a.set(x, y, c); a.set(x + 1, y, c);
    if (traine) for (let k = 1; k < 4; k++) { const uu = Math.max(0, u - k * 0.04); a.set(x0 + (x1 - x0) * uu, y0 + (y1 - y0) * uu - haut * 4 * uu * (1 - uu), traine[k % traine.length]); }
  }
  function flammesPetites(a, x, y, p, c) { for (let k = -2; k <= 2; k++) a.set(x + k * 2, y - ((p + k) % 3), k % 2 ? '#ffb040' : c); a.set(x, y - 2 - p % 2, '#ffe080'); }
  // des hommes qui marchent sur une ligne, de (xa, ya) à (xb, yb) ; la taille change avec la distance
  function colonne(a, t, xa, ya, xb, yb, n, vit, P, ha, hb, fusil) {
    for (let i = 0; i < n; i++) {
      const u = ((t * vit + i / n) % 1 + 1) % 1, h = Math.round(ha + (hb - ha) * u);
      bonhomme(a, xa + (xb - xa) * u, ya + (yb - ya) * u, h, P, ((Math.floor(t / 2) + i) % 3), fusil);
    }
  }
  function escadrille(a, t, periode, y0, n, c) {
    const p = t % periode; if (p > 100) return;
    c = c || '#2a2c2e';
    for (let i = 0; i < n; i++) {
      const x = W + 20 - p * 3 + i * 10, y = y0 + i * 2 + (i % 2) * 2;
      for (let k = 0; k < 7; k++) a.set(x + k, y, c); for (let k = -3; k <= 3; k++) a.set(x + 2, y + k * 0.6, c); a.set(x + 6, y - 1, c); a.set(x + 6, y - 2, c);
    }
  }
  function fusee(a, t, x0, periode, dec) {
    const p = (t + (dec || 0)) % periode; if (p > 50) return;
    let x, y;
    if (p < 7) { x = x0 + p; y = 60 - p * 7; a.set(x - 1, y + 2, '#9a968e'); }
    else { x = x0 + 7 + (p - 7) * 0.25; y = 11 + (p - 7) * 0.7; a.rect(x - 2, y - 3, 5, 1, '#d8d8d0'); a.rect(x - 16, y - 12, 33, 28, 'rgba(255,250,215,0.07)'); a.rect(x - 7, y - 5, 15, 12, 'rgba(255,250,215,0.10)'); a.rect(0, 0, W, H, 'rgba(255,250,220,0.03)'); }
    a.set(x, y, '#ffffff'); a.set(x, y + 1, '#fff0b0');
  }

  const impact = (a, t, periode, pts, i0) => obus(a, t, periode, pts, 1, TERRE, i0);

  /* ================= LES DÉCORS ================= */
  DECORS['plateau-targaien'] = function (g) {
    // le haut plateau targaien en mai : les villages brûlés par les leurs, la piste, la colonne qui monte, le camp d'Alexandra
    ciel(g, '#7e8896', '#a2a8b2', 30);
    bancFumee(g, 15, 6, '#8a8890', '#7a7880', 31);
    montagnes(g, 30, 18, '#6a7080', '#5a6070', 3, 11);
    panache(g, 52, 24, 18, 6, '#6e6a72', '#5e5a62', -0.7); panache(g, 214, 26, 16, 5, '#6e6a72', '#5e5a62', -0.7);   // d'autres villages, plus loin
    for (let y = 30; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 11 === 0 ? '#8a8a6a' : (hash(x >> 2, y >> 1) % 3 ? '#6e7256' : '#646a4e'));
    for (let i = 0; i < 40; i++) g.set(hash(i, 3) % W, 34 + hash(i, 7) % 40, '#dfe4ea');
    // la terre noircie autour du village, les champs brûlés
    for (let y = 40; y < 62; y++) for (let x = 14; x < 146; x++) { const d = Math.hypot((x - 80) / 66, (y - 51) / 11); if (d < 1 && hash(x, y) % 100 < (1 - d) * 140) g.set(x, y, hash(x, y) % 3 ? '#3a3830' : '#2e2c26'); }
    [[30, 52, 16, 9], [50, 54, 12, 8], [70, 51, 18, 10], [96, 53, 12, 8], [116, 52, 14, 9]].forEach(([x, b, w, h]) => {
      maisonPierre(g, x, b, w, h, '#4a4038', true);
      for (let k = 0; k < w - 2; k += 3) g.set(x + 1 + k, b - h - 2 - (k % 2), '#1a1612');                     // les poutres du toit effondré
      for (let k = 0; k < 4; k++) g.set(x + 2 + k * 3, b - h + 3 + (k % 2), '#1a1612');
    });
    for (let x = 22; x < 140; x++) if (hash(x, 55) % 3) g.set(x, 55, '#3a3830');
    souche(g, 88, 48, 9); souche(g, 142, 50, 7);
    // le bétail abattu pour qu'on ne le mange pas
    [[18, 64], [136, 66], [60, 70]].forEach(([x, y]) => { g.rect(x, y - 2, 6, 2, '#4a3a2a'); g.set(x - 1, y - 2, '#4a3a2a'); g.set(x + 1, y, '#3a2a1c'); g.set(x + 4, y, '#3a2a1c'); g.set(x + 2, y - 3, '#d8d0c0'); });
    // le camp d'Alexandra : tentes, chevaux au piquet, bannières
    for (let i = 0; i < 9; i++) tente(g, 164 + i * 10, 40 + (i % 2), 8, 5, '#b8ae94', '#8a8270');
    for (let i = 0; i < 12; i++) cheval(g, 160 + i * 8, 46 + (i % 3), ['#4a3424', '#6a4a30', '#2a2018'][i % 3], 0, null);
    [[172, 30], [222, 31]].forEach(([x, y], i) => { g.rect(x, y, 1, 10, '#3a2a1e'); g.rect(x + 1, y, 6, 4, i ? '#1f4a6a' : '#9a1b1f'); g.set(x + 3, y + 1, '#e8e0d0'); });
    // les cairns de la piste
    [160, 182, 204, 226].forEach(x => { g.rect(x, 50, 3, 4, '#7a7a70'); g.rect(x + 1, 48, 1, 2, '#8a8a80'); });
    for (let y = 58; y < H; y++) for (let x = Math.round(190 - (y - 58) * 3); x < 214 + (y - 58) * 2; x++) g.set(x, y, (x + y) % 5 ? '#7a7464' : '#6a6456');
    for (let k = 0; k < 40; k++) g.set(150 + k * 2.5, 52 - k * 0.2, '#5a584a');
    for (let y = 60; y < H; y++) { g.set(Math.round(196 - (y - 60) * 2.6), y, '#5a5446'); g.set(Math.round(208 + (y - 60) * 1.6), y, '#5a5446'); }   // les ornières
    g.anims.feux = [[34, 43, 9], [52, 46, 7], [74, 41, 10], [98, 45, 7], [119, 43, 9]];
  };
  DECORS['defile-loup'] = function (g) {
    // le défilé du Loup : les falaises, le névé à gauche, les trois murs de pierre sèche, les machines de jet sur l'éperon
    ciel(g, '#8a92a0', '#b0b6c0', 26);
    bancFumee(g, 18, 5, '#7a7a82', '#6a6a72', 9);
    for (let x = 0; x < W; x++) {
      const gauche = 96 - Math.round(Math.abs(Math.sin(x / 9)) * 6), droite = 160 + Math.round(Math.abs(Math.sin(x / 7)) * 6);
      for (let y = 0; y < H; y++) {
        const prof = x < 128 ? (gauche - x) : (x - droite);
        const falaise = x < gauche - y * 0.4 || x > droite + y * 0.4;
        if (falaise) g.set(x, y, (hash(x >> 1, y >> 2) % 4 ? '#5a5650' : '#4a4640'));
        else if (y < 24) continue;
        else g.set(x, y, y < 30 ? '#e6eaf0' : (hash(x, y) % 6 ? '#8a8476' : '#7a7466'));
        if (falaise && prof < 3 && prof > -1) g.set(x, y, '#3a3632');
        if (falaise && hash(x, y * 3) % 37 === 0) g.set(x, y, '#3a3632');                               // les fissures
      }
    }
    for (let x = 0; x < W; x++) for (let y = 0; y < 8; y++) if (g.px[y][x] === '#5a5650' && hash(x, y) % 3 === 0) g.set(x, y, '#e6eaf0');
    // le névé : une coulée de neige sur la falaise de gauche, jusqu'au col, avec la trace des bêtes
    for (let y = 0; y < 48; y++) {
      const xa = 14 + y * 1.1 + Math.sin(y / 4) * 3 + (hash(1, y) % 3), xb = 30 + y * 1.35 + Math.sin(y / 3 + 1) * 4 - (hash(2, y) % 3);
      for (let x = Math.round(xa); x < xb; x++) { if (x >= 96 - y * 0.4 - 2) break; const bord = x - xa < 2 || xb - x < 2; if (!bord || hash(x, y) % 2) g.set(x, y, hash(x, y) % 9 ? (x - xa < 3 ? '#c8d0dc' : '#e8ecf2') : '#b8c0cc'); }
      if (y % 2 === 0) g.set(Math.round((xa + xb) / 2 + Math.sin(y / 3) * 2), y, '#8a929e');           // la trace des bêtes
      for (let k = 0; k < 2; k++) if (hash(k, y) % 3 === 0) g.set(Math.round(xa + hash(y, k) % Math.max(1, xb - xa)), y, '#6a6a70');   // les rochers qui percent
    }
    for (let y = 40; y < H; y++) { const l = 10 + (y - 40) * 1.5; for (let x = Math.round(128 - l); x < 128 + l; x++) g.set(x, y, (x + y) % 4 ? '#6e6a5e' : '#625e52'); }
    // les trois murs, de loin en près, leurs défenseurs, et les pieux devant le premier
    [[34, 3, 14], [44, 4, 22], [58, 5, 34]].forEach(([y, h, l], m) => {
      for (let x = 128 - l; x < 128 + l; x++) for (let yy = y - h; yy < y; yy++) { const rang = yy - (y - h), joint = (x + (rang % 2) * 2) % 4 === 0; g.set(x, yy, yy === y - h ? '#aaa496' : (joint ? '#4a4438' : (hash(x >> 2, yy) % 3 ? '#8a8476' : '#7a7466'))); }
      for (let x = 128 - l; x < 128 + l; x++) g.set(x, y, '#3a3630');
      for (let x = 128 - l; x < 128 + l; x += 3 + m) g.set(x, y - h - 1, '#3a2a1c');                                 // les têtes derrière le mur
      if (m === 2) for (let x = 128 - l + 2; x < 128 + l; x += 4) { g.set(x, y + 1, '#4a3a26'); g.set(x + 1, y, '#4a3a26'); g.set(x + 2, y - 1, '#6a5232'); }
    });
    // les machines de jet sur l'éperon de droite
    [[190, 16], [204, 18], [218, 15], [232, 17]].forEach(([x, y]) => { g.rect(x, y, 7, 2, '#4a3420'); g.rect(x + 1, y - 3, 1, 3, '#4a3420'); g.rect(x + 5, y - 3, 1, 3, '#4a3420'); for (let k = 0; k < 7; k++) g.set(x + 3 - k * 0.4, y - 3 - k, '#5a4028'); g.rect(x + 7, y - 1, 2, 2, '#2a2420'); });
    // la colonne au fond, à l'arrêt : camions, demi-chenillés
    [100, 118, 136].forEach((x, i) => { g.rect(x, 34 + 2, 12, 5, i === 1 ? '#3a4036' : '#4a4e44'); g.rect(x + 1, 34, 4, 2, '#3a3e36'); g.set(x + 2, 41, '#1a1a1a'); g.set(x + 9, 41, '#1a1a1a'); });
    // les morts sur la route, devant le dernier mur
    [[104, 66, PHIL], [140, 70, PTAR], [120, 74, PHIL], [150, 64, PHIL]].forEach(([x, y, P]) => gisant(g, x, y, P));
    cratere(g, 112, 68, 3); cratere(g, 148, 75, 4); cratere(g, 130, 50, 2);
  };
  DECORS['piste-avion'] = function (g) {
    // la piste : un pré roulé, la manche à air, le 109 dans son alvéole de sacs, ses fûts, sa bombe, la Flak
    ciel(g, '#8eb0d0', '#c4d6e4', 34);
    panache(g, 236, 32, 20, 6, '#8a8a90', '#7a7a82', -0.8); panache(g, 8, 32, 12, 4, '#9a9aa0', '#8a8a92', -0.8);   // au loin, la guerre
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 30) * 2); for (let y = h; y < 36; y++) g.set(x, y, '#5a6a6a'); }
    for (let y = 34; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 7 ? (y > 50 && y < 60 ? '#7a8a5a' : '#6a7a4a') : '#5a6a3e');
    for (let x = 0; x < W; x += 16) g.rect(x, 54, 8, 1, '#e8e4d8');
    for (let x = 0; x < W; x++) if (hash(x, 3) % 4) g.set(x, 57 + (hash(x, 5) % 2), '#5e6c40');                       // les traces des roues
    g.rect(20, 40, 1, 18, '#4a4a4a');
    // l'alvéole : un fer à cheval de sacs de sable autour de l'avion, un filet de camouflage
    sacs(g, 104, 118, 70, 3); sacs(g, 178, 192, 70, 3); sacs(g, 104, 192, 72, 1);
    for (let x = 98; x < 198; x++) for (let y = 38; y < 44; y++) if ((x + y) % 4 === 0 || (x - y) % 4 === 0) g.set(x, y + Math.round(Math.sin((x - 98) / 100 * Math.PI) * -3), (x + y) % 8 ? '#4a5a3a' : '#6a5a3a');
    [100, 196].forEach(x => g.rect(x, 38, 1, 28, '#4a3a2a'));
    bf109(g, 120, 66);
    // la bombe de 250 kilos sur son chariot, les caisses de munitions
    g.rect(190, 72, 14, 1, '#2a2a2a'); g.set(192, 74, '#1a1a1a'); g.set(201, 74, '#1a1a1a');
    ell2(g, 196, 69, 6, 2, '#4a5240'); g.rect(193, 68, 1, 3, '#d4b030'); g.rect(202, 67, 3, 5, '#3a4232');
    caisses(g, 206, 76, 5);
    [[214, 66], [221, 66], [228, 66], [217, 61]].forEach(([x, b]) => { g.rect(x, b - 6, 6, 6, '#3a4a3a'); g.rect(x, b - 6, 6, 1, '#5a6a5a'); g.set(x + 2, b - 4, '#c8c8c8'); });
    tente(g, 240, 50, 20, 10, '#6a6e52', '#4a4e3a');
    // le camion-citerne et son tuyau
    g.rect(60, 46, 26, 8, '#4a4e44'); g.rect(62, 43, 8, 3, '#3a3e36'); g.set(64, 54, '#1a1a1a'); g.set(80, 54, '#1a1a1a');
    for (let x = 86; x < 136; x++) g.set(x, 52 + Math.round(Math.sin((x - 86) / 50 * Math.PI) * 4), '#1a1a1a');
    // la Flak de 20 dans son trou, à gauche
    for (let k = 0; k < 14; k++) { const ang = Math.PI + k / 13 * Math.PI; g.rect(Math.round(42 + Math.cos(ang) * 11), Math.round(62 + Math.sin(ang) * 3), 3, 2, k % 2 ? '#8a7a5a' : '#9a8a64'); }
    g.rect(38, 58, 8, 3, '#3a4032'); for (let k = 0; k < 12; k++) g.set(44 + k, 57 - k * 0.8, '#2a2e26'); g.rect(36, 56, 3, 3, '#4a5040');
    bonhomme(g, 34, 62, 7, PCOL, 0, false); bonhomme(g, 50, 62, 7, PCOL, 0, false);
    // les mécaniciens : un sur le capot, un au pied du train
    bonhomme(g, 126, 52, 7, { u: '#5a5a52', c: '#3a3a34', p: '#c8a890', d: '#3a3a34' }, 0, false); g.rect(124, 53, 1, 13, '#6a6a6a'); g.rect(129, 53, 1, 13, '#6a6a6a');
    for (let y = 55; y < 66; y += 3) g.rect(124, y, 6, 1, '#6a6a6a');
  };
  DECORS['haut-targ'] = function (g) {
    // Haut-Targ sous les obus : la citadelle crevée, les sapes qui montent vers le rocher, la batterie au premier plan
    ciel(g, '#6a6c76', '#888a92', 30);
    bancFumee(g, 14, 7, '#5a5860', '#4e4c54', 40);
    montagnes(g, 26, 14, '#5e6270', '#4e5260', 3, 40);
    panache(g, 132, 12, 14, 10, '#3a3634', '#2e2a28', -0.9);
    for (let y = 30; y < 58; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#6e6a58' : '#625e4e');
    for (let x = 20; x < 236; x++) { const h = 58 - Math.round(Math.pow(Math.sin((x - 20) / 216 * Math.PI), 0.7) * 34) + hash(x >> 2, 9) % 2; for (let y = h; y < 58; y++) g.set(x, y, (hash(x >> 1, y >> 1) % 4) ? '#5a5248' : '#4a4238'); }
    for (let x = 84; x < 176; x++) { const top = 26 + (x % 14 < 3 ? -3 : 0) + (x > 120 && x < 136 ? -8 : 0); for (let y = top; y < 34; y++) g.set(x, y, y === top ? '#9a9488' : (hash(x, y) % 5 ? '#7a7468' : '#6a6458')); }
    [[100, 18], [128, 10], [160, 18]].forEach(([x, t], i) => { g.rect(x - 4, t, 9, 16, '#7a7468'); for (let k = 0; k < 9; k += 2) g.set(x - 4 + k, t - 1, '#7a7468'); g.rect(x - 1, t + 4, 2, 3, '#1a1614'); });
    for (let y = 16; y < 22; y++) for (let x = 156; x < 166; x++) if (y < 16 + Math.abs(x - 160) * 0.8 + hash(x, y) % 3) g.set(x, y, '#6e6a72');   // la tour de droite, décapitée
    // les brèches, les trous, les traces noires, l'éboulis au pied
    [[112, 26, 10, 6], [146, 27, 6, 5], [92, 28, 5, 4]].forEach(([x, y, w, h]) => { g.rect(x, y, w, h, '#2a2420'); for (let k = 0; k < w; k++) g.set(x + k, y - 1 - hash(k, x) % 2, '#4a4238'); for (let k = 0; k < 8; k++) g.set(x - 2 + hash(k, y) % (w + 4), y - 3 - hash(y, k) % 5, '#3a3430'); });
    for (let y = 34; y < 50; y++) for (let x = 104 - (y - 34) * 0.8; x < 128 + (y - 34) * 0.8; x++) if (hash(x | 0, y) % 3) g.set(x, y, PIERRES[hash(x | 0, y) % 4]);
    // les sapes en zigzag qui montent vers le rocher
    let sx = 60, sy = 76; for (let k = 0; k < 9; k++) { const nx = sx + (k % 2 ? -14 : 18), ny = sy - 3; for (let u = 0; u <= 1; u += 0.04) { const x = sx + (nx - sx) * u, y = sy + (ny - sy) * u; g.set(x, y, '#2a241c'); g.set(x, y - 1, '#8a7a5a'); } sx = nx; sy = ny; }
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) if (g.px[y][x] !== '#2a241c' && g.px[y][x] !== '#8a7a5a') g.set(x, y, hash(x, y) % 5 ? '#6a6250' : '#5a5242');
    sx = 60; sy = 76; for (let k = 0; k < 9; k++) { const nx = sx + (k % 2 ? -14 : 18), ny = sy - 3; for (let u = 0; u <= 1; u += 0.04) { const x = sx + (nx - sx) * u, y = sy + (ny - sy) * u; if (y >= 58) { g.set(x, y, '#2a241c'); g.set(x, y - 1, '#8a7a5a'); } } sx = nx; sy = ny; }
    [[40, 66, 3], [150, 70, 4], [180, 62, 3], [100, 64, 2], [230, 66, 2], [120, 76, 3]].forEach(([x, y, r]) => cratere(g, x, y, r, r > 2));
    souche(g, 168, 74, 8); souche(g, 92, 72, 6);
    obusier(g, 22, 74); obusier(g, 206, 76);
    sacs(g, 0, 60, 78, 2); sacs(g, 190, W, 78, 2);
    caisses(g, 4, 72, 6); caisses(g, 240, 74, 3);
    bonhomme(g, 14, 77, 8, PCOL, 0, false); bonhomme(g, 54, 77, 8, PCOL, 0, false); bonhomme(g, 198, 79, 8, PCOL, 0, false); bonhomme(g, 244, 79, 8, PCOL, 0, false);
    g.anims.flammes.push({ x: 140, y: 24 }, { x: 96, y: 30 }, { x: 166, y: 28 });
  };
  DECORS['camp-peste'] = function (g) {
    // le camp devant Haut-Targ : les tentes de l'infirmerie, les civières dehors, la fosse à la chaux, les bûchers, la charrette
    ciel(g, '#666870', '#828286', 26);
    bancFumee(g, 14, 5, '#5a5a62', '#4e4e56', 70);
    montagnes(g, 26, 10, '#5a5e68', '#4a4e58', 3, 70);
    // Haut-Targ au loin, toujours sous les obus
    for (let x = 30; x < 74; x++) { const h = 24 - Math.round(Math.sin((x - 30) / 44 * Math.PI) * 6); for (let y = h; y < 28; y++) g.set(x, y, '#4a4850'); }
    g.rect(40, 15, 24, 4, '#55535a'); g.rect(48, 11, 4, 4, '#55535a'); panache(g, 52, 14, 12, 5, '#3e3c40', '#343236', -0.8);
    for (let y = 26; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#5e5a4a' : '#544e40');
    for (let i = 0; i < 12; i++) { const x = 10 + hash(i, 3) % 230, y = 40 + hash(i, 5) % 36; g.rect(x, y, 6 + i % 5, 1, '#6a7076'); }   // les flaques
    for (let i = 0; i < 6; i++) tente(g, 18 + i * 18, 40, 12, 6, '#a8a290', '#7a7464');                                // la deuxième rangée
    [[16, 52], [52, 50], [88, 53]].forEach(([x, b]) => { tente(g, x, b, 30, 14, '#b8b2a0', '#8a8474'); g.rect(x + 13, b - 9, 4, 4, '#f0ece0'); g.rect(x + 14, b - 9, 2, 4, '#b02020'); g.rect(x + 13, b - 8, 4, 2, '#b02020'); });
    // les malades dehors, sur des civières, sous des couvertures
    for (let i = 0; i < 8; i++) { const x = 8 + i * 12, y = 60 + (i % 2) * 2; g.rect(x, y, 9, 2, '#8a7a5a'); g.rect(x + 1, y - 1, 6, 1, '#6a6458'); g.rect(x + 7, y - 2, 2, 2, '#c8b098'); }
    // la corde de la quarantaine
    for (let x = 4; x < 252; x += 16) g.rect(x, 64, 1, 6, '#4a3a2a'); for (let x = 4; x < 252; x++) g.set(x, 65 + Math.round(Math.sin(((x - 4) % 16) / 16 * Math.PI)), '#c8c0a0');
    for (let y = 60; y < 70; y++) for (let x = 130 + (y - 60); x < 200 - (y - 60); x++) g.set(x, y, y === 60 ? '#e8e8e0' : (hash(x, y) % 3 ? '#d8d8cc' : '#c4c4b4'));
    for (let i = 0; i < 7; i++) g.rect(138 + i * 8, 62 + (i % 2), 6, 2, '#6a6458');
    for (let y = 52; y < 60; y++) for (let x = 196; x < 210 - (y - 52) * 0.5; x++) if (y > 52 + Math.abs(x - 202) * 0.9) g.set(x, y, '#e0e0d6');   // le tas de chaux
    g.rect(199, 46, 1, 10, '#5a4a36'); g.rect(197, 45, 5, 2, '#6a6a6a'); g.rect(206, 48, 1, 8, '#5a4a36');
    // la charrette des morts, bâchée
    g.rect(150, 46, 26, 5, '#4a3a26'); for (let k = 0; k < 6; k++) ell2(g, 154 + k * 4, 45, 2, 2, '#b8b0a0'); g.rect(150, 44, 26, 2, '#a8a090');
    ell2(g, 155, 52, 3, 3, '#2a2018'); ell2(g, 171, 52, 3, 3, '#2a2018'); g.rect(176, 48, 10, 1, '#4a3a26');
    [[214, 58], [238, 60]].forEach(([x, b]) => { for (let k = 0; k < 5; k++) g.rect(x - 8 + k, b - k * 2, 16 - 2 * k, 2, k % 2 ? '#4a3a2a' : '#5a4632'); });
    [[120, 62], [112, 64]].forEach(([x, y]) => { g.rect(x, y - 10, 4, 10, '#2e3229'); g.rect(x, y - 13, 4, 3, '#2e3229'); g.set(x + 1, y - 12, '#8fa6ac'); g.set(x + 3, y - 12, '#8fa6ac'); g.set(x + 2, y - 11, '#5c6150'); });
    g.rect(100, 66, 14, 2, '#8a7a5a');
    // le panneau, en deux langues : Seuche, la peste
    g.rect(232, 66, 1, 10, '#4a3a2a'); g.rect(226, 62, 14, 5, '#d8d0b8'); g.rect(228, 64, 10, 1, '#1a1a1a'); g.set(233, 63, '#b02020');
  };
  DECORS['foret-germie'] = function (g) {
    // la forêt de Germie : l'embuscade. Le demi-chenillé en feu, le camion renversé, l'arbre abattu en travers, la fumée sous les hêtres
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 50 ? (hash(x >> 1, y >> 1) % 4 ? '#2a3820' : '#344428') : (hash(x, y) % 5 ? '#3a3626' : '#46402e'));
    bancFumee(g, 30, 9, '#3e423a', '#4a4c44', 3);
    for (let i = 0; i < 26; i++) {
      const x = hash(i, 5) % W, w = 3 + hash(i, 9) % 4, brule = Math.abs(x - 190) < 30;
      for (let y = 0; y < 66; y++) g.rect(x, y, w, 1, brule ? ((y + i) % 5 === 0 ? '#1a1816' : '#2a2622') : ((y + i) % 9 === 0 ? '#5a5a50' : '#6e6e64'));
      if (!brule) for (let k = 0; k < 3; k++) g.set(x + hash(k, i) % w, 40 + hash(i, k) % 20, '#d8d0b8');        // les éclats de balles dans l'écorce
      g.set(x, 66, '#2a2a20');
    }
    for (let i = 0; i < 120; i++) { const x = hash(i, 21) % W; if (Math.abs(x - 190) > 30) g.set(x, hash(i, 23) % 40, hash(i, 2) % 3 ? '#8aa860' : '#5a7a3c'); }
    for (let y = 50; y < H; y++) { const l = 12 + (y - 50) * 2.4; for (let x = Math.round(128 - l); x < 128 + l; x++) g.set(x, y, (x + y) % 5 ? '#6a604a' : '#5e5440'); }
    // l'arbre abattu en travers de la route, au fond
    for (let x = 98; x < 160; x++) { g.set(x, 51 + Math.round((x - 98) * 0.05), '#3a2e22'); g.set(x, 52 + Math.round((x - 98) * 0.05), '#2a2018'); }
    for (let k = 0; k < 6; k++) g.set(152 + k, 48 + k % 3, '#4a6a30');
    // le camion renversé, roues en l'air
    g.rect(52, 56, 22, 7, '#3a3e34'); g.rect(56, 52, 14, 4, '#2e3228'); [56, 66].forEach(x => { ell2(g, x, 51, 2, 2, '#141412'); g.set(x, 51, '#4a4a46'); });
    vehicule(g, 170, 72, true);
    for (let x = 160; x < 236; x++) for (let y = 58; y < 74; y++) if (hash(x, y) % 9 === 0) g.set(x, y, '#1a1612');               // la suie
    for (let k = 0; k < 12; k++) g.set(120 + k * 3, 54 + (k % 2), '#2a2620');
    cratere(g, 104, 70, 3); cratere(g, 146, 64, 2);
    // les casques, un cheval tombé, les morts du convoi
    [[94, 76], [150, 72], [112, 62]].forEach(([x, y]) => { g.rect(x, y - 1, 3, 1, PCOL.c); g.set(x + 1, y - 2, PCOL.c); });
    g.rect(28, 70, 9, 3, '#4a3424'); g.rect(26, 69, 2, 2, '#4a3424'); g.set(30, 73, '#2a2018'); g.set(34, 73, '#2a2018');
    gisant(g, 138, 76, PCOL); gisant(g, 86, 68, PCOL);
  };
  DECORS['valcourt'] = function (g) {
    // Valcourt assiégée : les remparts de grès, les toits qui brûlent derrière, la brèche et son éboulis, les échelles, les tranchées
    ciel(g, '#8a98a8', '#b4bcc4', 22);
    bancFumee(g, 10, 6, '#7a7a80', '#6a6a72', 15);
    panache(g, 70, 22, 22, 8, '#3a3634', '#2e2a28', -0.9); panache(g, 134, 22, 22, 10, '#3a3634', '#2e2a28', -0.9); panache(g, 196, 22, 18, 7, '#4a4644', '#3a3634', -0.9);
    for (let y = 22; y < 40; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#6e8a52' : '#7a9a5c');
    // les toits de la ville derrière la muraille, dont certains effondrés
    for (let i = 0; i < 16; i++) { const x = 32 + i * 12, h = 3 + hash(i, 2) % 3; for (let k = 0; k < h; k++) g.rect(x + k, 21 - h + k, 11 - 2 * k, 1, hash(i, 7) % 3 ? '#7a4a36' : '#2a2420'); }
    for (let x = 30; x < 230; x++) { for (let y = 24; y < 44; y++) g.set(x, y, (y % 4 === 0 || (x + Math.floor(y / 4) * 3) % 9 === 0) ? '#a08a62' : '#b89c70'); if (x % 6 < 3) g.rect(x, 22, 1, 2, '#b89c70'); }
    for (let i = 0; i < 40; i++) g.set(30 + hash(i, 3) % 200, 24 + hash(i, 4) % 18, '#5a4a36');                          // les impacts
    [[40, 12], [90, 10], [150, 8], [214, 12]].forEach(([x, t], i) => { g.rect(x - 6, t, 13, 34 - t + 10, '#b0946a'); for (let k = 0; k < 13; k += 3) g.rect(x - 6 + k, t - 2, 2, 2, '#b0946a'); g.rect(x - 1, t + 6, 2, 4, '#2a2018'); if (i === 1) { for (let y = t - 2; y < t + 5; y++) for (let k = 0; k < 13; k++) if (y < t - 2 + Math.abs(k - 4) + hash(k, y) % 2) g.set(x - 6 + k, y, '#7e8e9a'); g.rect(x - 4, t + 5, 4, 3, '#2a2018'); } });
    for (let y = 26; y < 44; y++) for (let x = 112 - (y - 26) * 0.4; x < 130 + (y - 26) * 0.6; x++) g.set(x, y, hash(x | 0, y) % 3 ? '#4a3a2a' : '#6a5a44');
    for (let y = 44; y < 54; y++) for (let x = 100 - (y - 44) * 1.4; x < 146 + (y - 44) * 1.4; x++) if (hash(x | 0, y) % 3) g.set(x, y, hash(x | 0, y) % 4 ? '#a08a62' : '#6a5a44');   // l'éboulis de la brèche
    [[60, 26], [180, 26], [214, 14]].forEach(([x, y]) => g.anims.bannieres.push({ x0: x, y0: y - 12, c1: '#2e6a46', c2: '#1f4a30', or: '#d4af5a' }));
    for (let y = 44; y < H; y++) for (let x = 0; x < W; x++) if (g.px[y][x] === '#000') g.set(x, y, hash(x, y) % 6 ? '#6a7a4a' : '#5a6a3e');
    for (let y = 54; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#6a7a4a' : '#5a6a3e');
    for (let y = 44; y < 54; y++) for (let x = 0; x < W; x++) if (!(x > 100 - (y - 44) * 1.4 && x < 146 + (y - 44) * 1.4)) g.set(x, y, hash(x, y) % 6 ? '#6a7a4a' : '#5a6a3e');
    // les échelles contre la muraille
    [[66, 26], [188, 25]].forEach(([x, y]) => { for (let k = 0; k < 20; k++) { g.set(x + k * 0.3, y + k, '#5a4028'); g.set(x + 4 + k * 0.3, y + k, '#5a4028'); if (k % 3 === 0) g.rect(x + k * 0.3, y + k, 5, 1, '#6a4a30'); } });
    // les tranchées d'approche, les barbelés, les cratères, les morts sur le glacis
    for (let x = 0; x < W; x++) { const y = 60 + Math.round(Math.abs((x % 24) - 12) / 4); g.set(x, y, '#2a241c'); g.set(x, y - 1, '#8a7a5a'); }
    barbele(g, 0, 90, 56); barbele(g, 160, W, 56);
    [[60, 50, 3], [150, 48, 2], [210, 52, 3], [96, 68, 3], [236, 72, 2]].forEach(([x, y, r]) => cratere(g, x, y, r, true));
    [[92, 52, PVER], [130, 50, PHIL], [148, 54, PHIL], [116, 56, PCOL], [80, 48, PVER]].forEach(([x, y, P]) => gisant(g, x, y, P));
    obusier(g, 30, 76); sacs(g, 0, 70, 79, 2);
    for (let i = 0; i < 18; i++) bonhomme(g, 150 + i * 5 + (i % 2), 66 + (i % 3), 7, i % 3 ? PHIL : PCOL, 0, true);
    g.anims.flammes.push({ x: 118, y: 30 }, { x: 126, y: 34 });
  };
  DECORS['telepherique'] = function (g) {
    // une gorge de l'Himeron : l'aqueduc de Romen sur ses arches, les câbles de bronze des cabines, le poste de garde
    ciel(g, '#98a4b4', '#c2cad4', 18);
    bancFumee(g, 12, 4, '#a2a6b0', '#9296a2', 22);
    panache(g, 20, 20, 14, 5, '#7a7a82', '#6a6a72', -0.8); panache(g, 244, 22, 12, 4, '#7a7a82', '#6a6a72', -0.8);
    montagnes(g, 24, 16, '#6e7280', '#5e6270', 7, 5);
    for (let x = 0; x < W; x++) for (let y = 24; y < H; y++) {
      const bord = x < 70 - (y - 24) * 0.6 || x > 186 + (y - 24) * 0.6;
      g.set(x, y, bord ? (hash(x >> 1, y >> 1) % 4 ? '#6a6458' : '#5a5448') : (y > 66 ? (hash(x, y) % 3 ? '#4a6a7a' : '#5a7a8a') : (hash(x >> 1, y >> 1) % 5 ? (y < 44 ? '#4a4a50' : '#3a3a40') : '#2e2e34')));
    }
    for (let x = 40; x < 216; x++) { for (let y = 30; y < 34; y++) g.set(x, y, y === 30 ? '#e8e4d8' : '#d4cec0'); }
    for (let k = 0; k < 8; k++) { const x0 = 48 + k * 21; for (let y = 34; y < 66; y++) { g.set(x0, y, '#cec8b8'); g.set(x0 + 1, y, '#bcb6a6'); g.set(x0 + 2, y, '#cec8b8'); } for (let a = 0; a <= 18; a++) g.set(x0 + 3 + a, 34 + Math.round(Math.sin(a / 18 * Math.PI) * 4), '#bcb6a6'); }
    for (let k = 0; k < 30; k++) g.set(48 + hash(k, 2) % 170, 34 + hash(k, 3) % 30, '#a8a292');                      // la mousse, les coulures
    [[28, 20], [226, 22]].forEach(([x, t]) => { g.rect(x - 3, t, 6, 46, '#7a6a4a'); g.rect(x - 6, t - 2, 12, 3, '#9a7a3a'); ell2(g, x, t + 20, 4, 4, '#8a6a30'); ell2(g, x, t + 20, 2, 2, '#4a3a20'); });
    for (let x = 28; x < 226; x++) { const y = Math.round(18 + Math.pow((x - 127) / 99, 2) * -6 + 6); g.set(x, y, '#9a7a3a'); g.set(x, y + 4, '#7a6030'); }
    // le poste de garde de Romen au pied de la tour de gauche, et sa bannière
    g.rect(4, 52, 18, 10, '#b8b0a0'); g.rect(3, 50, 20, 2, '#8a3a2a'); g.rect(10, 56, 4, 6, '#2a2420'); g.rect(8, 40, 1, 12, '#3a2a1e'); g.rect(9, 40, 5, 6, '#9a1e2c'); g.set(11, 42, '#d4af5a');
    bonhomme(g, 24, 62, 7, PROM, 0, true); bonhomme(g, 30, 63, 7, PROM, 0, true);
    // une patrouille de la Colonie sur la crête de droite, couchée
    [[204, 30], [212, 31], [222, 30]].forEach(([x, y]) => { g.rect(x, y, 6, 2, PCOL.u); g.rect(x + 6, y - 1, 2, 2, PCOL.c); g.rect(x + 8, y, 3, 1, '#2a241c'); });
  };
  DECORS['marche-brulee'] = function (g) {
    // la Marche orientale : les blés brûlés par Romen jusqu'à l'horizon, l'aqueduc coupé qui se vide, les fermes, le bétail mort
    ciel(g, '#7a6a5e', '#9a8478', 30);
    bancFumee(g, 12, 8, '#5a4e48', '#4a403c', 7); bancFumee(g, 26, 5, '#6a5a50', '#5a4a42', 50);
    panache(g, 30, 30, 26, 9, '#2e2a28', '#3a3432', -0.9); panache(g, 180, 30, 22, 8, '#2e2a28', '#3a3432', -0.9); panache(g, 244, 30, 18, 6, '#3a3432', '#4a4442', -0.9);
    for (let y = 30; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? (y < 44 ? '#3a342c' : '#2e2a24') : '#4a4036');
    for (let y = 46; y < H; y += 3) for (let x = 0; x < W; x++) if (hash(x, y) % 3) g.set(x, y, '#26221c');                // les sillons
    for (let i = 0; i < 60; i++) g.set(hash(i, 8) % W, 32 + hash(i, 9) % 46, '#b8a888');
    for (let k = 0; k < 9; k++) { const x0 = 10 + k * 26; if (k === 4 || k === 5) continue; for (let y = 22; y < 44; y++) { g.set(x0, y, '#c8c0ae'); g.set(x0 + 1, y, '#b0a896'); } for (let a = 0; a < 24; a++) g.set(x0 + 2 + a, 22 + Math.round(Math.sin(a / 24 * Math.PI) * 3), '#b0a896'); g.rect(x0, 19, 26, 3, '#d4ccba'); }
    for (let y = 19; y < 24; y++) { g.set(113 + (y % 2), y, '#8a8476'); g.set(166 - (y % 2), y, '#8a8476'); }                // les bouts coupés
    for (let k = 0; k < 26; k++) g.set(112 + hash(k, 2) % 56, 38 + hash(k, 3) % 8, PIERRES[k % 4]);
    for (let x = 110; x < 170; x++) for (let y = 44; y < 50; y++) if (Math.hypot((x - 140) / 30, (y - 46) / 3) < 1) g.set(x, y, hash(x, y) % 4 ? '#3a4a52' : '#4a5a62');   // la mare de boue
    [[40, 58], [200, 56], [92, 40]].forEach(([x, b], i) => maisonPierre(g, x, b, i === 2 ? 10 : 18, i === 2 ? 6 : 10, '#5a3a2e', true));
    souche(g, 10, 60, 12); souche(g, 74, 52, 9); souche(g, 232, 64, 11); souche(g, 160, 58, 7);
    [[70, 70], [122, 66], [180, 74]].forEach(([x, y]) => { g.rect(x, y - 3, 8, 3, '#5a4434'); g.rect(x - 2, y - 4, 2, 2, '#5a4434'); g.set(x + 1, y, '#3a2a1c'); g.set(x + 1, y + 1, '#3a2a1c'); g.set(x + 6, y, '#3a2a1c'); g.set(x + 7, y + 1, '#3a2a1c'); });
    // une charrette abandonnée, une roue arrachée
    g.rect(214, 72, 18, 3, '#4a3a26'); ell2(g, 228, 76, 3, 3, '#2a2018'); ell2(g, 228, 76, 1, 1, '#4a3a26'); ell2(g, 240, 77, 3, 1, '#2a2018'); for (let k = 0; k < 8; k++) g.set(204 + k, 71 + k * 0.3, '#4a3a26');
    g.anims.feux = [[60, 40, 6], [150, 42, 5], [230, 38, 6], [49, 47, 4], [209, 45, 4]];
  };
  DECORS['plaine-bataille'] = function (g) {
    // la plaine des Bornes : les légions en carrés rouges, les vassaux, les ailes de cavalerie, la tranchée de la Colonie, les chars
    ciel(g, '#8a96a6', '#b4bcc6', 22);
    bancFumee(g, 12, 6, '#7a7a82', '#6a6a72', 3);
    panache(g, 20, 22, 16, 6, '#4a4644', '#3a3634', -0.8); panache(g, 232, 22, 18, 7, '#4a4644', '#3a3634', -0.8);
    for (let x = 0; x < W; x++) { const h = 20 + Math.round(Math.sin(x / 40) * 2); for (let y = h; y < 24; y++) g.set(x, y, '#6a7466'); }
    for (let y = 23; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? (y < 44 ? '#7a7c56' : '#6e7050') : '#64664a');
    for (let k = 0; k < 6; k++) legion(g, 30 + k * 34, 22, 12, 3, '#7a1a24');                                       // la deuxième ligne
    for (let k = 0; k < 7; k++) legion(g, 14 + k * 34, 26 + (k % 2) * 3, 12, 5, k % 3 === 1 ? '#a8323a' : '#9a1e2c');
    for (let k = 0; k < 7; k++) { const x = 25 + k * 34; g.rect(x, 18, 1, 8, '#4a3a2a'); ell2(g, x, 17, 2, 2, '#d4af5a'); }   // les soleils d'or
    for (let k = 0; k < 4; k++) legion(g, 40 + k * 52, 38, 16, 3, '#6a5a3a');
    for (let x = 0; x < W; x += 2) if (hash(x, 1) % 3) g.set(x, 33 + (x % 4 === 0 ? 1 : 0), '#c8c4b8');
    // les lances d'Ostrelle sur les ailes
    for (let i = 0; i < 10; i++) { cheval(g, 4 + i * 3, 46 + (i % 2) * 2, '#3a2a1c', 0, { u: '#5a5a62', c: '#8a8a90', lance: i % 2 === 0 }); cheval(g, 228 + i * 3, 44 + (i % 2) * 2, '#4a3424', 0, { u: '#5a5a62', c: '#8a8a90', lance: i % 2 === 0 }); }
    // le no man's land : cratères, morts, le barbelé
    [[60, 50, 3], [110, 48, 2], [150, 52, 3], [200, 50, 2], [30, 54, 2], [90, 55, 2], [228, 55, 3]].forEach(([x, y, r]) => cratere(g, x, y, r, false));
    for (let i = 0; i < 14; i++) gisant(g, 10 + hash(i, 4) % 230, 44 + hash(i, 6) % 10, i % 4 ? PROM : { u: '#6a5a3a', c: '#5a4a32', d: '#3a2e20' });
    barbele(g, 0, W, 57);
    for (let y = 58; y < 62; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 3 ? '#5a5038' : '#4a4230');
    sacs(g, 0, W, 62, 1);
    for (let x = 4; x < 170; x += 7) { g.rect(x, 57, 3, 1, PCOL.c); g.set(x + 1, 56, PCOL.c); }                    // les casques dans la tranchée
    [[48, 58], [120, 58]].forEach(([x, y]) => { g.rect(x, y - 2, 6, 2, '#2a2e26'); g.rect(x + 6, y - 2, 6, 1, '#1a1a1a'); });   // les MG
    poteaux(g, 6, 250, 70, 9, 40);
    // deux autres chars au loin, sur l'aile droite
    [[196, 40], [222, 42]].forEach(([x, b]) => { g.rect(x, b - 4, 16, 3, '#3a4046'); g.rect(x + 4, b - 6, 7, 2, '#4e555c'); g.rect(x + 11, b - 6, 6, 1, '#2c3136'); g.rect(x - 1, b - 1, 18, 2, '#1f2327'); });
    panzer4(g, 176, 78);
    g.anims.drapeaux.push({ x0: 31, y0: 44, w: 10, h: 12 }); g.rect(30, 43, 1, 20, '#3a3836');
  };
  DECORS['poste-commandement'] = function (g) {
    // le poste de la Direktorin : la ferme à mi-pente, la table des cartes sous la bâche, la radio, les motos, la bataille à l'horizon
    ciel(g, '#98a2ae', '#c0c6ce', 24);
    bancFumee(g, 20, 5, '#7a7a80', '#6a6a72', 12);
    panache(g, 40, 23, 16, 6, '#4a4644', '#3a3634', -0.8); panache(g, 150, 23, 20, 7, '#3a3634', '#2e2a28', -0.8); panache(g, 226, 23, 14, 5, '#5a5654', '#4a4644', -0.8);
    for (let y = 24; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#6a6c50' : '#5e6046');
    for (let y = 26; y < 40; y++) for (let x = 0; x < W; x++) if (hash(x, y) % 3 === 0) g.set(x, y, '#7a7c5a');
    for (let y = 40; y < H; y++) { const x = Math.round(240 - (y - 40) * 2.2); g.rect(x, y, 6 + (y - 40) * 0.3, 1, hash(x, y) % 3 ? '#7a7260' : '#6a6250'); }   // le chemin
    maisonPierre(g, 10, 56, 50, 22, '#6a4a36', false);
    g.rect(22, 44, 6, 6, '#2a2a30'); g.rect(40, 44, 6, 6, '#2a2a30'); for (let k = 0; k < 10; k++) g.set(14 + hash(k, 1) % 42, 36 + hash(k, 2) % 18, '#5a5448');   // éclats
    // le Kübelwagen et la moto à side-car, sous le filet
    for (let x = 60; x < 92; x++) for (let y = 48; y < 58; y++) if ((x + y) % 4 === 0 || (x - y) % 4 === 0) g.set(x, y, (x + y) % 8 ? '#4a5a3a' : '#5a4a32');
    g.rect(64, 58, 16, 4, '#5a5a48'); g.rect(68, 55, 6, 3, '#4a4a3a'); ell2(g, 67, 62, 2, 2, '#141412'); ell2(g, 77, 62, 2, 2, '#141412');
    g.rect(84, 60, 8, 2, '#3a3e34'); ell2(g, 85, 63, 1, 1, '#141412'); ell2(g, 91, 63, 1, 1, '#141412'); g.rect(88, 58, 2, 2, '#3a3e34');
    // la bâche, la table, la carte, les officiers penchés dessus
    for (let x = 90; x < 190; x++) g.set(x, 34 + Math.round(Math.sin((x - 90) / 100 * Math.PI) * -3), '#6a6e52');
    for (let x = 90; x < 190; x++) g.rect(x, 35 + Math.round(Math.sin((x - 90) / 100 * Math.PI) * -3), 1, 2, '#5a5e44');
    [92, 188].forEach(x => g.rect(x, 34, 1, 26, '#4a3a2a'));
    g.rect(110, 50, 60, 3, '#6a5a40'); g.rect(112, 53, 2, 8, '#4a3a2a'); g.rect(166, 53, 2, 8, '#4a3a2a');
    g.rect(114, 48, 52, 2, '#e8e0c8'); for (let k = 0; k < 9; k++) g.set(118 + k * 5, 48 + (k % 2), k % 3 ? '#9a1e2c' : '#2a2a6a');
    [[108, 50], [174, 50], [130, 47], [154, 47]].forEach(([x, b], i) => bonhomme(g, x, b, 8, i === 2 ? { u: '#1a1922', c: '#121117', p: '#c8a890', d: '#121117' } : PCOL, 0, false));
    // la radio, son antenne en fouet, les fils du téléphone de campagne, la Flak légère
    g.rect(196, 46, 14, 10, '#3a4036'); g.rect(198, 48, 4, 2, '#1a1a1a'); g.rect(204, 48, 4, 4, '#5a6050');
    bonhomme(g, 212, 56, 8, PCOL, 0, false); g.rect(212, 47, 2, 1, '#1a1a1a');
    for (let x = 60; x < 250; x++) g.set(x, 66 + Math.round(Math.sin(x / 8)), '#2a2a24');
    poteaux(g, 6, 246, 40, 8, 48);
    sacs(g, 80, 250, 66, 3);
    g.rect(232, 54, 8, 2, '#2a2e26'); for (let k = 0; k < 9; k++) g.set(238 + k * 0.5, 53 - k, '#1a1a1a'); g.rect(234, 56, 1, 4, '#2a2e26'); g.rect(238, 56, 1, 4, '#2a2e26');
    caisses(g, 216, 64, 5);
    g.rect(64, 24, 1, 18, '#3a3836'); g.anims.drapeaux.push({ x0: 65, y0: 24, w: 9, h: 7 });
  };
  DECORS['ville-blanche'] = function (g) {
    // la ville blanche en décembre : les quartiers qui brûlent, les dômes crevés, la muraille ouverte, les batteries au premier plan
    ciel(g, '#5a5a64', '#7a7880', 50);
    bancFumee(g, 10, 8, '#3e3a3c', '#4a4446', 5); bancFumee(g, 22, 6, '#5a4a44', '#6a5448', 60);
    for (let i = 0; i < 18; i++) {
      const x = 4 + i * 14, h = 14 + hash(i, 3) % 16, ruine = hash(i, 9) % 3 === 0;
      g.rect(x, 50 - h, 12, h, hash(i, 1) % 3 ? '#d8d2c4' : '#c8c2b4');
      for (let r = 0; r < h - 4; r += 5) for (let c = 0; c < 2; c++) g.rect(x + 2 + c * 6, 52 - h + r, 2, 3, hash(i + c, r) % 4 === 0 ? '#e86a2a' : '#2a2a30');
      if (ruine) for (let y = 50 - h; y < 50 - h + 6; y++) for (let k = 0; k < 12; k++) if (y < 50 - h + Math.abs(k - 5) + hash(k, y) % 3) g.set(x + k, y, '#5a5a64');
      for (let k = 0; k < 4; k++) g.set(x + hash(k, i) % 12, 50 - h + 2 + hash(i, k) % (h - 2), '#3a3a40');      // les traces noires
    }
    [[60, 18], [130, 8], [196, 16]].forEach(([x, t], i) => { ell2(g, x, t + 8, 12, 9, '#4a7a66'); g.rect(x - 12, t + 8, 25, 10, '#dcd6c8'); g.rect(x, t - 3, 1, 4, '#d4af5a'); if (i === 2) for (let y = t; y < t + 9; y++) for (let k = -12; k <= 12; k++) if (y < t + 2 + Math.abs(k) * 0.4 + hash(k + 20, y) % 3) g.set(x + k, y, '#5a5a64'); });
    for (let k = 0; k < 7; k++) g.set(128 + hash(k, 5) % 8, 8 + hash(k, 6) % 7, '#2a2a30');
    for (let y = 46; y < 60; y++) for (let x = 0; x < W; x++) g.set(x, y, (y % 6 === 0 || (x + Math.floor(y / 6) * 5) % 14 === 0) ? '#c8c4b8' : '#e4e0d4');
    for (let x = 0; x < W; x++) if (hash(x, 46) % 5 === 0) g.rect(x, 44, 1, 2, '#e4e0d4');
    for (let i = 0; i < 30; i++) g.set(hash(i, 3) % W, 46 + hash(i, 4) % 14, '#6a6460');
    for (let y = 46; y < 60; y++) for (let x = 90 + (y - 46); x < 120 - (y - 46) * 0.3; x++) g.set(x, y, hash(x, y) % 3 ? '#4a4440' : '#6a6460');
    for (let y = 60; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#6a645c' : (hash(x, y) % 7 ? '#5a544c' : '#e8e8ec'));
    for (let y = 58; y < 70; y++) for (let x = 86 - (y - 58) * 2; x < 124 + (y - 58) * 1.5; x++) if (hash(x | 0, y) % 3) g.set(x, y, PIERRES[hash(x | 0, y) % 4]);   // l'éboulis de la brèche
    // le premier plan : la batterie, le blindé brûlé, les barbelés, les cratères dans la neige
    obusier(g, 8, 78);
    sacs(g, 0, 50, 79, 2);
    g.rect(188, 66, 36, 8, '#1e1c1c'); g.rect(196, 62, 16, 4, '#262424'); g.rect(212, 63, 12, 1, '#1a1818'); g.rect(186, 74, 40, 3, '#121010');   // le blindé brûlé
    for (let k = 0; k < 8; k++) g.set(188 + hash(k, 2) % 36, 66 + hash(k, 3) % 8, '#4a2a1c');
    barbele(g, 130, 186, 70); barbele(g, 228, W, 72);
    [[60, 68, 3], [150, 74, 3], [236, 64, 2], [176, 62, 2]].forEach(([x, y, r]) => cratere(g, x, y, r, false));
    [[64, 74, PCOL], [140, 66, PROM], [160, 72, PCOL]].forEach(([x, y, P]) => gisant(g, x, y, P));
    g.anims.feux = [[30, 34, 6], [70, 30, 7], [160, 32, 6], [222, 36, 6], [104, 44, 5], [186, 28, 5], [118, 24, 6]];
  };
  DECORS['palais-romen'] = function (g) {
    // la salle du trône : le marbre, les colonnes dont l'une est tombée, le dôme crevé et la lumière qui entre, les bannières déchirées
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 56 ? ((x + y * 2) % 23 === 0 ? '#c8c2b4' : '#ddd8cc') : ((Math.floor(x / 16) + Math.floor(y / 6)) % 2 ? '#bab4a6' : '#a8a294'));
    for (let x = 100; x < 156; x++) for (let y = 0; y < 14 - Math.abs(x - 128) / 5; y++) g.set(x, y, '#5a6070');
    for (let x = 96; x < 160; x++) { const y = Math.round(14 - Math.abs(x - 128) / 5); if (y >= 0) for (let k = 0; k < 2; k++) g.set(x, y + k, hash(x, k) % 2 ? '#8a8478' : '#6a6458'); }
    // la lumière grise qui tombe du trou jusqu'au pied du trône
    for (let y = 12; y < 74; y++) for (let x = 104 + (y - 12) * 0.15; x < 152 + (y - 12) * 0.25; x++) { const c = g.px[y][x | 0]; if ((x + y) % 2 === 0 || y > 56) g.set(x, y, y < 56 ? '#eeece6' : (c === '#bab4a6' ? '#cac4b8' : '#bcb6a8')); }
    for (let k = 0; k < 6; k++) { const x = 16 + k * 44; if (k === 4) continue; g.rect(x, 4, 10, 52, '#ece8de'); g.rect(x + 2, 4, 2, 52, '#d4cec0'); g.rect(x - 2, 2, 14, 3, '#c8c2b4'); g.rect(x - 2, 54, 14, 3, '#c8c2b4'); for (let j = 0; j < 4; j++) g.set(x + 1 + hash(j, k) % 8, 10 + hash(k, j) % 40, '#8a8478'); }
    // la cinquième colonne : le moignon debout sur sa base, le fût tombé en travers des dalles, en tambours, le chapiteau plus loin
    g.rect(190, 2, 14, 3, '#c8c2b4'); g.rect(190, 54, 14, 3, '#c8c2b4');
    for (let y = 40; y < 54; y++) for (let x = 192; x < 202; x++) if (y > 40 + hash(x, 3) % 6) g.set(x, y, x < 194 ? '#d4cec0' : (x > 199 ? '#c8c2b4' : '#ece8de'));
    for (let k = 0; k < 5; k++) {
      const x = 156 + k * 12, y = 64 + Math.round(k * 0.6);
      const ombre = ['#d8d2c4', '#f8f6f0', '#ece8de', '#e0dace', '#ece8de', '#d8d2c4', '#e0dace', '#c4beb0', '#aca698', '#8a8476'];
      for (let r = 0; r < 10; r++) for (let xx = x; xx < x + 12; xx++) g.set(xx, y - 5 + r, (r === 0 || r === 9) && (xx === x || xx === x + 11) ? null : ombre[r]);
      for (let r = 1; r < 9; r++) g.set(x + 11, y - 5 + r, '#9a9486');                                              // le joint entre deux tambours
      if (k === 2) for (let xx = x + 2; xx < x + 7; xx++) g.set(xx, y - 5 + (xx % 2), '#7a7466');                    // un éclat
      for (let xx = x; xx < x + 12; xx++) g.set(xx, y + 5, '#6a6458');   // l'ombre portée
    }
    ell2(g, 156, 63, 3, 5, '#d4cec0'); ell2(g, 156, 63, 2, 3, '#e8e4da');                                          // la section
    g.rect(220, 68, 16, 4, '#d4cec0'); g.rect(218, 66, 20, 2, '#c8c2b4'); for (let k = 0; k < 4; k++) g.set(221 + k * 4, 67, '#a8a294');   // le chapiteau tombé
    // les bannières : une déchirée, une tombée
    [[48, 8]].forEach(([x, y]) => { g.rect(x, y, 12, 30, '#9a1e2c'); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.set(Math.round(x + 6 + Math.cos(a) * 3), Math.round(y + 12 + Math.sin(a) * 3), '#d4af5a'); } for (let k = 0; k < 12; k++) if (hash(k, x) % 2) g.set(x + k, y + 30 + hash(k, 1) % 4, '#9a1e2c'); g.rect(x + 7, y + 18, 3, 9, '#ddd8cc'); for (let yy = y + 20; yy < y + 34; yy++) g.set(x + 3 + Math.round((yy - y - 20) * 0.3), yy, '#ddd8cc'); });
    g.rect(180, 8, 12, 4, '#9a1e2c'); for (let k = 0; k < 12; k++) g.set(180 + k, 12 + hash(k, 3) % 3, '#9a1e2c');
    for (let y = 70; y < 74; y++) for (let x = 200; x < 226; x++) if (hash(x, y) % 5) g.set(x, y, y === 70 ? '#7a1420' : '#9a1e2c'); for (let k = 0; k < 6; k++) g.set(210 + k, 71 + (k % 2), '#d4af5a');
    for (let k = 0; k < 4; k++) g.rect(104 + k * 3, 56 - k * 3, 48 - k * 6, 3, '#c8c2b4');
    g.rect(120, 28, 16, 20, '#8a6a30'); g.rect(122, 30, 12, 12, '#9a1e2c'); g.rect(118, 26, 20, 3, '#d4af5a');
    for (let i = 0; i < 70; i++) g.set(86 + hash(i, 2) % 90, 56 + hash(i, 3) % 22, hash(i, 4) % 2 ? '#8a8478' : '#6a6458');
    for (let i = 0; i < 8; i++) ell2(g, 100 + hash(i, 5) % 60, 64 + hash(i, 6) % 12, 2, 1, PIERRES[i % 4]);
    // le brasero renversé, des traces de feu sur le marbre, une lance, un casque de la garde
    g.rect(30, 70, 8, 3, '#3a2a1a'); g.rect(38, 72, 3, 1, '#2a1a10'); for (let k = 0; k < 14; k++) g.set(20 + hash(k, 7) % 26, 64 + hash(k, 8) % 12, '#4a4440');
    for (let k = 0; k < 22; k++) g.set(60 + k, 76 - k * 0.15, '#6a5232'); g.set(82, 72, '#c8c4b8'); g.set(83, 72, '#c8c4b8');
    g.rect(92, 70, 4, 2, '#d4af5a'); g.set(93, 69, '#9a1e2c');
    g.anims.feux = [[34, 69, 4]];
  };

  /* ================= L'ANIMATION ================= */
  const feuxDecor = (a, t, an, vent) => (an.feux || []).forEach(([x, y, w], i) => { flammes(a, t, x - (w >> 1), y, w, Math.round(w * 0.9), i * 13); fumeeLourde(a, t + i * 7, x, y - w + 2, 18 + w * 2, w * 0.9, FUMEE, vent == null ? -0.45 : vent); });
  ANIM['plateau-targaien'] = (a, t, an) => {
    lueur(a, t, 14, 26, 132, 30, '255,120,50', 0.04, 0.06);
    feuxDecor(a, t, an);
    // la colonne qui monte la piste : fantassins, et de temps en temps un camion dans sa poussière
    colonne(a, t, 214, 82, 150, 52, 14, 0.004, PCOL, 9, 4, true);
    const u = (t * 0.004 + 0.53) % 1; camion(a, 216 - 66 * u, 84 - 32 * u, '#4a4e3c'); fumee(a, t, 238 - 66 * u, 82 - 32 * u, 5, ['#8a8270', '#9a9280']);
    // une patrouille targaienne qui passe au galop
    for (let i = 0; i < 5; i++) { const x = W + 20 - ((t * 2.2 + i * 12) % (W + 60)), y = 60 + (i % 2) * 3; cheval(a, x, y, ['#3a2a1c', '#5a3a24'][i % 2], Math.floor(t / 2 + i) % 2, PTAR); if (t % 3 === i % 3) a.set(x + 8, y, '#8a7a60'); }
    particules(a, t, 18, ['#eef0f4'], -0.6, 0.3, 0, 60);
    particules(a, t, 14, ['#ffb060', '#c86030'], -0.3, -0.5, 20, 52, 20, 140);
    particules(a, t, 30, ['#4a4644', '#5a5654'], -0.5, 0.35, 0, 80);
    oiseaux(a, t, 90, 14, '#1a1a1a'); avionVol(a, t, 240, 8);
  };
  ANIM['defile-loup'] = (a, t) => {
    // les cavaliers sur la crête de droite, avec leurs pots à feu
    for (let i = 0; i < 9; i++) { const x = 176 + i * 8 - (t % 60) * 0.6, y = 10 + (i % 3); cheval(a, x, y + 2, '#3a2a22', Math.floor(t / 2 + i) % 2, PTAR); if (i % 2) a.set(x - 1, y - 2 - (t % 2), '#ff9030'); }
    // les obus sur les murs, la fumée qui remonte le défilé
    obus(a, t, 30, [[128, 54], [118, 44], [140, 43], [128, 33]], 1, PIERRES);
    obus(a, t, 44, [[100, 62], [156, 66]], 1, TERRE, 11);
    nappe(a, t, 30, 16, '120,116,110', 0.5, 0.6);
    // les machines de jet : les pots à feu qui tombent sur la route
    arc(a, t, 196, 12, 120, 66, 14, 40, 14, 0, '#ff7a20', ['#ffb040', '#6a5a4a']); arc(a, t, 224, 11, 146, 70, 16, 46, 16, 19, '#ff7a20', ['#ffb040', '#6a5a4a']);
    // les MG de la Colonie qui tirent depuis le bas
    tracantes(a, t, 40, 78, 112, 54, 17, 7, 0); tracantes(a, t, 220, 79, 146, 55, 21, 8, 9);
    // les Hilfswillige qui montent vers le dernier mur, par bonds
    colonne(a, t, 96, 84, 114, 62, 3, 0.012, PHIL, 9, 7, true); colonne(a, t, 166, 84, 144, 62, 3, 0.011, PHIL, 9, 7, true); colonne(a, t, 128, 86, 128, 62, 2, 0.01, PHIL, 9, 7, true);
    particules(a, t, 10, ['#e6eaf0'], -0.4, 0.2, 0, 30, 90, 170); particules(a, t, 16, ['#6a6660', '#7a7670'], -0.2, 0.3, 24, 80, 70, 190);
  };
  ANIM['piste-avion'] = (a, t) => {
    // la manche à air, qui se gonfle et retombe
    const gonfle = Math.sin(t / 9) > -0.2; for (let k = 0; k < 6; k++) a.set(21 + k, 40 + (gonfle ? 0 : Math.round(k * 0.6)) + Math.round(Math.sin((t + k) / 2) * (k / 5)), k % 2 ? '#e8e8e8' : '#e86a2a');
    nuages(a, t, 4, 4, '#e8eef4', 0.3);
    fumeeLourde(a, t, 236, 32, 22, 6, FUMEE_C, -0.6, 0.6); fumeeLourde(a, t + 5, 8, 32, 14, 4, FUMEE_C, -0.6, 0.6);
    // le moteur qu'on fait tourner : le disque de l'hélice, la fumée des échappements, l'herbe couchée derrière
    if (t % 90 < 50) {
      for (let y = 47; y < 65; y++) if ((y + t) % 2 === 0) a.set(115, y, '#7a7a7a');
      a.set(115, 47 + (t * 5) % 18, '#d8d8d8');
      for (let k = 0; k < 6; k++) a.set(124 + k * 2 + (t % 2), 54 - (k % 2), k % 2 ? '#6a6a6a' : '#5a5a5a');
      for (let x = 180; x < 230; x += 2) a.set(x + (t % 2), 64 + hash(x, t) % 6, '#8a9a6a');
    }
    // le mécanicien qui porte une bande de cartouches de la caisse à l'avion, et revient
    const p = (t % 120) / 60, u = p < 1 ? p : 2 - p; bonhomme(a, 206 - u * 60, 74, 8, { u: '#5a5a52', c: '#3a3a34', p: '#c8a890', d: '#3a3a34' }, Math.floor(t / 2) % 3, false); if (p < 1) a.rect(206 - u * 60 - 2, 70, 3, 1, '#c8a040');
    // au loin, une file de camions dans la poussière
    for (let i = 0; i < 3; i++) { const x = ((t * 0.6 + i * 16) % (W + 40)) - 20; a.rect(x, 33, 6, 2, '#4a4e44'); a.set(x + 6, 34, '#3a3e36'); a.rect(x - 6, 32, 6, 2, 'rgba(180,170,140,0.5)'); }
    escadrille(a, t, 300, 6, 3, '#3a3c40');
  };
  ANIM['haut-targ'] = (a, t) => {
    lueur(a, t, 84, 6, 92, 36, '255,110,40', 0.05, 0.08);
    fumeeLourde(a, t, 132, 12, 14, 9, FUMEE, -0.9, 0.7); fumeeLourde(a, t + 4, 98, 24, 20, 6, FUMEE, -0.7); fumeeLourde(a, t + 9, 162, 24, 18, 6, FUMEE, -0.7);
    obus(a, t, 26, [[104, 28], [132, 20], [150, 30], [118, 34], [170, 26], [90, 36]], 1, PIERRES);
    // la batterie : les quatre pièces tirent l'une après l'autre
    coupCanon(a, t, 56, 54, 26, 0, 1); coupCanon(a, t, 240, 56, 26, 13, 1);
    eclairsLoin(a, t, 41, 0, 60, 2, 9); eclairsLoin(a, t, 41, 196, 256, 2, 11);
    // les Hilfswillige dans les sapes
    colonne(a, t, 60, 76, 96, 52, 7, 0.005, PHIL, 7, 5, true);
    particules(a, t, 24, ['#3a3634', '#4a4644'], -0.4, 0.3, 0, 60);
    particules(a, t, 10, ['#ffb060', '#e86a2a'], -0.2, -0.6, 10, 40, 90, 170);
    if (t % 60 < 30) { const x = 160 - (t % 60) * 3, y = 6 + Math.sin(t / 3) * 2; a.set(x, y, '#141210'); a.set(x - 1, y - 1, '#141210'); a.set(x + 1, y - 1, '#141210'); }
  };
  ANIM['camp-peste'] = (a, t) => {
    // les bûchers : un feu gras, une fumée jaunâtre qui reste basse
    flammes(a, t, 206, 52, 16, 10, 1); flammes(a, t, 230, 54, 16, 9, 7);
    fumeeLourde(a, t, 214, 44, 26, 8, ['#5a5440', '#4a4434', '#6a6250', '#3a3628'], -1.1, 0.6); fumeeLourde(a, t + 6, 238, 46, 22, 7, ['#5a5440', '#4a4434', '#6a6250'], -1.1, 0.6);
    lueur(a, t, 196, 36, 56, 24, '255,140,60', 0.04, 0.06);
    // Haut-Targ, au loin : on bombarde encore
    eclairsLoin(a, t, 18, 34, 72, 2, 8); obus(a, t, 34, [[46, 16], [58, 18]], 0.5, PIERRES);
    // deux brancardiers masqués qui portent une civière vers la fosse
    const p = (t % 160) / 160, x = 30 + p * 120, f = Math.floor(t / 2) % 3, PM = { u: '#2e3229', c: '#2e3229', p: '#8fa6ac', d: '#22261e' };
    bonhomme(a, x, 64, 9, PM, f, false); bonhomme(a, x + 14, 64, 9, PM, (f + 1) % 3, false); a.rect(x + 1, 58, 14, 1, '#8a7a5a'); a.rect(x + 3, 57, 9, 1, '#b8b0a0');
    nappe(a, t, 46, 20, '160,156,130', 0.35, 0.3);
    for (let i = 0; i < 60; i++) { const xx = (i * 53 + t * 2) % W, y = (i * 29 + t * 6) % H; a.set(xx, y, '#8a8c94'); }   // la bruine
    particules(a, t, 12, ['#e0e0d6'], 0.2, -0.1, 52, 62, 186, 214);
  };
  ANIM['foret-germie'] = (a, t) => {
    flammes(a, t, 172, 60, 22, 12, 3); flammes(a, t, 196, 46, 6, 9, 9); flammes(a, t, 58, 54, 8, 5, 5);
    fumeeLourde(a, t, 186, 50, 46, 10, FUMEE, 0.3, 0.8); fumeeLourde(a, t + 7, 62, 50, 30, 6, FUMEE, 0.3, 0.7);
    lueur(a, t, 150, 30, 80, 46, '255,120,40', 0.05, 0.08);
    nappe(a, t, 34, 22, '70,72,66', 0.55, 0.5);
    // l'échange de tirs : les Germiens dans le sous-bois, la Colonie derrière ses véhicules
    tracantes(a, t, 22, 52, 150, 66, 19, 7, 0, '#f0f0c0'); tracantes(a, t, 40, 46, 164, 62, 23, 9, 7, '#f0f0c0'); tracantes(a, t, 236, 62, 112, 50, 17, 7, 4);
    for (let i = 0; i < 5; i++) if ((t + i * 7) % 11 < 1) { const x = 10 + hash(i, Math.floor(t / 11)) % 60, y = 44 + hash(Math.floor(t / 11), i) % 16; a.set(x, y, '#fff0b0'); a.set(x + 1, y, '#ffb040'); }
    obus(a, t, 70, [[110, 66]], 1, TERRE);
    // les rayons de soleil dans la fumée
    for (let k = 0; k < 3; k++) { const x0 = 60 + k * 70 + Math.sin((t + k * 20) / 15) * 4; for (let y = 0; y < 60; y += 2) a.rect(x0 + y * 0.5, y, 3, 2, 'rgba(220,210,150,0.07)'); }
    particules(a, t, 16, ['#6a7a30', '#8a7a2a', '#5a6a28'], -0.4, 0.45, 0, 66);
    particules(a, t, 12, ['#ffb060', '#c86030'], 0.2, -0.6, 10, 56, 160, 230);
  };
  ANIM['valcourt'] = (a, t, an) => {
    fumeeLourde(a, t, 70, 22, 22, 8, FUMEE, -0.9, 0.7); fumeeLourde(a, t + 4, 134, 22, 22, 10, FUMEE, -0.9, 0.7); fumeeLourde(a, t + 8, 196, 22, 18, 7, FUMEE, -0.9, 0.7);
    flammes(a, t, 64, 21, 10, 6, 1); flammes(a, t, 128, 21, 12, 7, 5); flammes(a, t, 190, 21, 9, 5, 9);
    lueur(a, t, 30, 0, 200, 24, '255,120,40', 0.04, 0.07);
    obus(a, t, 24, [[100, 30], [122, 28], [150, 32], [70, 34], [180, 36], [214, 22]], 1, PIERRES);
    coupCanon(a, t, 64, 56, 24, 6, 1);
    // les MG qui balaient le haut de la muraille, les flèches qui tombent sur les tranchées
    tracantes(a, t, 150, 64, 118, 30, 15, 7, 0); tracantes(a, t, 240, 66, 196, 26, 19, 8, 6); tracantes(a, t, 20, 62, 66, 26, 23, 7, 12);
    for (let i = 0; i < 4; i++) arc(a, t, 60 + i * 50, 22, 40 + i * 56, 60, 6, 30, 10, i * 7, '#2a2018');
    // la vague d'assaut : de la tranchée vers la brèche
    colonne(a, t, 70, 62, 112, 46, 8, 0.009, PHIL, 7, 6, true); colonne(a, t, 190, 64, 134, 46, 8, 0.008, PHIL, 7, 6, true);
    nappe(a, t, 20, 16, '110,106,100', 0.4, 0.5);
    particules(a, t, 20, ['#3a3634', '#5a5654'], -0.4, 0.3, 0, 60);
  };
  ANIM['telepherique'] = (a, t) => {
    [0, 70, 140].forEach(o => { const x = 28 + ((t * 1.2 + o) % 198), y = Math.round(18 + Math.pow((x - 127) / 99, 2) * -6 + 6) + 1; a.rect(x - 3, y + 1, 7, 6, '#8a6a30'); a.rect(x - 2, y + 2, 5, 2, '#c8b070'); a.set(x, y, '#5a4a2a'); });
    for (let k = 0; k < 6; k++) { const y = 34 + ((t + k * 9) % 32); a.set(120 + k * 2, y, '#9ab8c8'); a.set(76 + k, 34 + ((t + k * 7) % 30), '#9ab8c8'); }   // les fuites de l'aqueduc
    for (let k = 0; k < 8; k++) a.set(110 + hash(k, t) % 40, 66 + hash(t, k) % 3, '#c8dce4');
    fumeeLourde(a, t, 20, 20, 14, 5, ['#7a7a82', '#6a6a72', '#8a8a92'], -0.8, 0.5); fumeeLourde(a, t + 6, 244, 22, 12, 4, ['#7a7a82', '#6a6a72', '#8a8a92'], -0.8, 0.5);
    eclairsLoin(a, t, 12, 160, 250, 2, 15);
    nappe(a, t, 46, 18, '200,206,214', 0.4, 0.4);
    // l'aigle qui tourne au-dessus de la gorge ; la sentinelle qui fait les cent pas
    const ang = t / 14, x = 150 + Math.cos(ang) * 40, y = 12 + Math.sin(ang) * 5; a.rect(x - 2, y, 5, 1, '#2a2420'); a.set(x, y - 1, '#2a2420'); if (t % 4 < 2) { a.set(x - 3, y - 1, '#2a2420'); a.set(x + 3, y - 1, '#2a2420'); }
    const s = (t % 60) / 30, us = s < 1 ? s : 2 - s; bonhomme(a, 36 + us * 20, 62, 7, PROM, Math.floor(t / 2) % 3, true);
    avionVol(a, t, 280, 6);
  };
  ANIM['marche-brulee'] = (a, t, an) => {
    lueur(a, t, 0, 20, W, 16, '255,110,40', 0.05, 0.07);
    // les lignes de feu dans les blés, au loin, qui avancent
    for (let s = 0; s < 4; s++) { const x0 = ((s * 70 + t * 0.4) % (W + 40)) - 20; flammes(a, t, x0, 31, 18, 4, s * 5); }
    feuxDecor(a, t, an, -0.9);
    fumeeLourde(a, t, 30, 30, 26, 9, FUMEE, -0.9, 0.6); fumeeLourde(a, t + 8, 180, 30, 22, 8, FUMEE, -0.9, 0.6);
    // l'aqueduc coupé qui se vide dans le champ
    for (let k = 0; k < 10; k++) { const y = 22 + ((t * 2 + k * 5) % 24); a.set(114 + Math.round(Math.sin((y + k) / 3)), y, k % 2 ? '#8aa8c0' : '#c8dce8'); a.set(165 - Math.round(Math.sin((y + k) / 3)), y + 1, k % 2 ? '#8aa8c0' : '#c8dce8'); }
    for (let k = 0; k < 6; k++) a.set(118 + hash(k, t) % 44, 45 + hash(t, k) % 3, '#9ab0c0');
    // une file de réfugiés, très loin
    for (let i = 0; i < 9; i++) { const x = ((t * 0.3 + i * 7) % (W + 30)) - 10; a.rect(x, 33, 1, 2, '#2a2420'); a.set(x, 32, '#3a302a'); if (i % 4 === 0) a.rect(x + 2, 33, 3, 2, '#3a2e24'); }
    particules(a, t, 40, ['#8a8478', '#6a6458', '#9a9488'], -0.5, 0.4, 0, 80);
    particules(a, t, 16, ['#ffb060', '#c86030'], -0.3, -0.6, 10, 50);
    oiseaux(a, t, 70, 16, '#141210');
  };
  ANIM['plaine-bataille'] = (a, t) => {
    fumeeLourde(a, t, 20, 22, 16, 6, FUMEE, -0.8, 0.6); fumeeLourde(a, t + 5, 232, 22, 18, 7, FUMEE, -0.8, 0.6);
    // le barrage sur les carrés
    obus(a, t, 22, [[40, 30], [96, 28], [150, 32], [210, 30], [120, 40], [68, 38], [180, 26]], 1, TERRE);
    // les MG de la tranchée sur les légions ; les tubes de Romen qui crachent leur fumée blanche
    tracantes(a, t, 54, 56, 70, 34, 13, 7, 0); tracantes(a, t, 126, 56, 140, 32, 15, 7, 5); tracantes(a, t, 24, 56, 30, 36, 17, 6, 9);
    for (let i = 0; i < 6; i++) { const p = (t + i * 9) % 31; if (p < 10) { const x = 30 + i * 36 + (hash(i, Math.floor((t + i * 9) / 31)) % 10), y = 41; if (p === 0) a.set(x, y, '#ffe080'); for (let k = 0; k < p + 2; k++) a.set(x + hash(k, i) % (p + 2) - 1, y - hash(i, k) % (p / 2 + 1), '#e8e6e0'); } }
    for (let i = 0; i < 5; i++) arc(a, t, 30 + i * 46, 34, 26 + i * 50, 58, 10, 26, 10, i * 5, '#2a2018');
    // les chars au loin qui avancent, leur poussière ; le 109 qui mitraille
    [[196, 40], [222, 42]].forEach(([x, b], i) => { const dx = -((t * 0.25 + i * 20) % 50); a.rect(x + dx + 17, b - 3, 10, 2, 'rgba(170,160,130,0.45)'); if ((t + i * 7) % 25 === 0) { a.set(x + dx - 2, b - 6, '#fff0b0'); a.set(x + dx - 3, b - 6, '#ffb040'); } });
    avionVol(a, t, 130, 14); if (t % 130 < 40) tracantes(a, t, 256 - (t % 130) * 5 + 2, 15, 220 - (t % 130) * 5, 34, 4, 4, 0);
    nappe(a, t, 36, 14, '200,196,186', 0.4, 0.6);
    particules(a, t, 14, ['#5a5654', '#4a4644'], -0.4, 0.3, 0, 50);
  };
  ANIM['poste-commandement'] = (a, t) => {
    // la bataille, à l'horizon : les éclairs, les fumées, la terre qui saute
    eclairsLoin(a, t, 23, 0, W, 5, 9);
    obus(a, t, 36, [[30, 24], [96, 23], [170, 24], [230, 24]], 0.5, TERRE);
    fumeeLourde(a, t, 40, 23, 16, 6, FUMEE, -0.8, 0.5); fumeeLourde(a, t + 4, 150, 23, 20, 7, FUMEE, -0.8, 0.5); fumeeLourde(a, t + 8, 226, 23, 14, 5, FUMEE, -0.8, 0.5);
    // la radio qui clignote, l'antenne qui oscille
    if (t % 8 < 4) a.set(205, 49, '#ff4040');
    const o = Math.round(Math.sin(t / 3) * 1.5); for (let k = 0; k < 30; k++) a.set(203 + Math.round(o * k / 30), 46 - k, '#2a2a2a');
    // l'estafette à moto qui arrive par le chemin, dans sa poussière
    const p = (t % 140) / 80; if (p < 1) { const x = 240 - p * 56, y = 40 + p * 26; a.rect(x, y - 3, 5, 2, '#3a3e34'); a.set(x + 1, y - 1, '#141412'); a.set(x + 4, y - 1, '#141412'); a.rect(x + 2, y - 6, 2, 3, PCOL.u); a.rect(x + 2, y - 7, 2, 1, PCOL.c); a.rect(x + 6, y - 4, 6, 3, 'rgba(170,160,130,0.5)'); }
    // un officier qui montre la carte ; un coureur qui va de la ferme à la table
    if (t % 30 < 12) { a.rect(132, 41, 4, 1, PCOL.u); a.set(136, 42, '#c8a890'); }
    const c = (t % 100) / 50, uc = c < 1 ? c : 2 - c; bonhomme(a, 62 + uc * 40, 66, 8, PCOL, Math.floor(t / 2) % 3, true);
    avionVol(a, t, 220, 8);
    particules(a, t, 10, ['#5a5654'], -0.3, 0.3, 0, 30);
  };
  ANIM['ville-blanche'] = (a, t, an) => {
    lueur(a, t, 0, 0, W, 50, '255,110,40', 0.06, 0.08);
    feuxDecor(a, t, an, -0.7);
    obus(a, t, 20, [[52, 26], [128, 16], [190, 24], [100, 48], [160, 40], [30, 40], [222, 30]], 1, PIERRES);
    coupCanon(a, t, 40, 60, 20, 4, 1);
    tracantes(a, t, 160, 70, 108, 52, 13, 7, 0); tracantes(a, t, 240, 68, 120, 50, 17, 8, 7); tracantes(a, t, 112, 50, 60, 72, 23, 6, 3, '#e8f0a0');
    // l'infanterie qui monte l'éboulis de la brèche
    colonne(a, t, 150, 80, 106, 54, 9, 0.008, PCOL, 9, 6, true);
    fusee(a, t, 60, 90, 0); fusee(a, t, 180, 90, 45);
    particules(a, t, 40, ['#e8e8ec', '#c8c8cc', '#8a8682'], -0.2, 0.5, 0, 80);
    particules(a, t, 18, ['#ffb060', '#e86a2a'], -0.2, -0.6, 0, 50);
  };
  ANIM['palais-romen'] = (a, t, an) => {
    // les éclats de la bataille dehors qui éclairent le trou du dôme
    const p = t % 37; if (p < 2) { a.rect(100, 0, 56, 14, p ? 'rgba(255,190,120,0.25)' : 'rgba(255,230,180,0.45)'); a.rect(96, 12, 70, 60, 'rgba(255,220,170,0.06)'); }
    // la neige, la cendre et la poussière qui tombent dans la lumière
    particules(a, t, 30, ['#eef0f4', '#c8c8d0', '#8a8682'], -0.1, 0.4, 0, 56, 104, 152);
    particules(a, t, 16, ['#f4f2ea'], 0.05, 0.1, 14, 72, 106, 160);
    if (t % 23 < 6) for (let k = 0; k < 4; k++) a.set(104 + hash(k, Math.floor(t / 23)) % 46, (t % 23) * 6 + k * 2, '#8a8478');   // des gravats qui se détachent
    // la fumée qui entre par le dôme
    fumeeLourde(a, t, 128, 14, 12, 12, ['#5a5a62', '#6a6a72', '#7a7a82'], 0, 0.4);
    // le brasero qui couve, la bannière dans le courant d'air
    flammes(a, t, 30, 69, 8, 4, 2); fumeeLourde(a, t, 34, 66, 16, 4, ['#6a6a6c', '#7a7a7c'], 0.4, 0.5);
    const dx = Math.round(Math.sin(t / 5)); for (let y = 38; y < 42; y++) a.set(48 + 4 + dx + (y % 3), y, '#9a1e2c');
  };

  /* ================= ÉPILOGUE DE LA ROUTE RADICALE : le pays d'après ================= */
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const melange = (c1, c2, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c1.slice(i, i + 2), 16) * (1 - k) + parseInt(c2.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  // un ciel en dégradé tramé, de plusieurs couleurs
  function degrade(g, y0, y1, cs) {
    for (let y = y0; y < y1; y++) {
      const u = (y - y0) / Math.max(1, y1 - y0 - 1) * (cs.length - 1), i = Math.min(cs.length - 2, Math.floor(u)), f = u - i;
      for (let x = 0; x < W; x++) g.set(x, y, BAYER[(y % 4) * 4 + (x % 4)] / 16 < f ? cs[i + 1] : cs[i]);
    }
  }
  // une maison de colon : murs crépis, toit de tuiles, deux fenêtres, une cheminée
  function maisonColon(g, x, base, w, h, toit, mur, lumiere) {
    mur = mur || '#e6dece'; toit = toit || '#a8442e';
    g.rect(x, base - h, w, h, mur); g.rect(x + w - 1, base - h, 1, h, melange(mur, '#000000', 0.18));
    const rh = Math.min(Math.ceil(w / 2), Math.max(2, Math.ceil(h * 0.9)));
    for (let k = 0; k <= rh; k++) g.rect(x - 1 + k, base - h - k, w + 2 - 2 * k, 1, k === 0 ? melange(toit, '#000000', 0.25) : (k % 2 ? toit : melange(toit, '#ffffff', 0.1)));
    if (w >= 6) {
      const fc = lumiere || '#5a7088';
      if (h >= 4) { g.set(x + 1, base - h + 1, fc); g.set(x + w - 3, base - h + 1, fc); if (w >= 9) { g.set(x + 2, base - h + 1, fc); g.set(x + w - 2, base - h + 1, fc); } }
      if (h >= 6 && w >= 8) { const dx = x + Math.floor(w / 2) - 1; g.rect(dx, base - 3, 2, 3, '#6a4a2e'); }
      g.rect(x + w - 3, base - h - rh + 1, 1, 2, '#7a4a3a');
    } else g.set(x + 1, base - h + 1, lumiere || '#5a6a7a');
  }
  // une grange de ferme collective : planches rouges, grand portail en croix, toit à la Mansart
  function grange(g, x, base, w, h) {
    g.rect(x, base - h, w, h, '#8a3a2a'); for (let xx = x; xx < x + w; xx += 2) g.rect(xx, base - h, 1, h, '#7a3224');
    const dh = Math.max(3, Math.round(h * 0.75)), dw = Math.max(4, Math.round(w / 3)), dx = x + Math.round((w - dw) / 2);
    g.rect(dx, base - dh, dw, dh, '#5e2418');
    for (let k = 0; k < dw; k++) { const v = Math.round(k * (dh - 1) / (dw - 1)); g.set(dx + k, base - 1 - v, '#e8e0d0'); g.set(dx + k, base - dh + v, '#e8e0d0'); }
    g.rect(dx - 1, base - dh - 1, dw + 2, 1, '#e8e0d0');
    let l = x - 1, r = x + w, y = base - h - 1;
    for (let k = 0; l <= r; k++) { g.rect(l, y, r - l + 1, 1, k % 2 ? '#6a6662' : '#5a5654'); y--; if (k < 2) { l += 1; r -= 1; } else { l += 3; r -= 3; } }
  }
  function silo(g, x, base, h) {
    const C = ['#8a867e', '#b0aca4', '#c8c4bc', '#bcb8b0', '#9a968e', '#7a766e'];
    for (let y = base - h; y < base; y++) for (let k = 0; k < 6; k++) g.set(x + k, y, (base - y) % 5 === 0 ? melange(C[k], '#000000', 0.15) : C[k]);
    g.rect(x + 1, base - h - 1, 4, 1, '#6a6e74'); g.rect(x + 2, base - h - 2, 2, 1, '#6a6e74');
  }
  // un pylône de la ligne haute tension ; rend les points d'accroche des câbles
  function pylone(g, x, base, h, c) {
    c = c || '#4a4c52';
    for (let k = 0; k <= h; k++) { const e = Math.round(3 * (1 - k / h)) + 1; g.set(x - e, base - k, c); g.set(x + e, base - k, c); if (k % 4 === 0) g.rect(x - e, base - k, 2 * e + 1, 1, c); if (k % 4 === 2) g.set(x, base - k, c); }
    g.rect(x - 6, base - h + 3, 13, 1, c); g.rect(x - 5, base - h + 8, 11, 1, c); g.rect(x, base - h - 2, 1, 2, c);
    [x - 6, x + 6, x - 5, x + 5].forEach((xx, i) => g.set(xx, base - h + (i < 2 ? 4 : 9), '#c8c8c0'));
    return [[x - 6, base - h + 5], [x + 6, base - h + 5], [x - 5, base - h + 10], [x + 5, base - h + 10]];
  }
  function cable(g, x0, y0, x1, y1, fleche, c) {
    const n = Math.abs(x1 - x0); for (let k = 0; k <= n; k++) { const u = k / n; g.set(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + fleche * 4 * u * (1 - u), c); }
  }
  // un enfant, de profil ; f : la foulée ; cours : les bras écartés
  function enfant(a, x, base, h, chev, habit, f, cours) {
    x = Math.round(x); base = Math.round(base);
    const tete = base - h, corps = Math.max(2, Math.round(h * 0.45));
    a.rect(x, tete, 2, 1, chev); a.set(x, tete + 1, chev); a.set(x + 1, tete + 1, '#e8c8a8');
    a.rect(x, tete + 2, 2, corps, habit);
    if (cours) { a.set(x - 1, tete + 2 + (f % 2), '#e0bc9c'); a.set(x + 2, tete + 3 - (f % 2), '#e0bc9c'); }
    const j = tete + 2 + corps;
    for (let y = j; y < base; y++) { if (f % 2) { a.set(x - (y - j > 0 ? 1 : 0), y, '#d8b898'); a.set(x + 1 + (y - j > 0 ? 1 : 0), y, '#d8b898'); } else a.rect(x, y, 2, 1, '#d8b898'); }
  }
  function voiture(a, x, base, c, droite) {
    x = Math.round(x);
    a.rect(x + 1, base - 4, 8, 2, c); a.rect(x + 2, base - 6, 5, 2, c); a.rect(x + 3, base - 6, 3, 1, '#9ab0c0');
    a.rect(x + 1, base - 2, 2, 2, '#141414'); a.rect(x + 7, base - 2, 2, 2, '#141414');
    a.set(droite ? x + 9 : x, base - 3, '#f8f0c8'); a.set(droite ? x : x + 9, base - 3, '#a82020');
  }
  function poidsLourd(a, x, base, bache, droite) {
    x = Math.round(x);
    const cab = droite ? x + 14 : x, caisse = droite ? x : x + 7;
    a.rect(caisse, base - 8, 14, 6, bache); a.rect(caisse, base - 8, 14, 1, melange(bache, '#ffffff', 0.15));
    a.rect(cab, base - 6, 7, 4, '#3a3f34'); a.rect(droite ? cab + 3 : cab + 1, base - 5, 3, 2, '#8a9aa4');
    a.rect(x, base - 2, 21, 1, '#1e1e1a');
    [x + 3, x + 10, x + 18].forEach(r => a.rect(r - 1, base - 2, 3, 2, '#121210'));
    a.set(droite ? x + 20 : x, base - 3, '#f8f0c8');
  }
  function tracteur(a, x, base, t) {   // tourné vers la droite, une lieuse attelée derrière
    x = Math.round(x);
    a.rect(x - 14, base - 5, 10, 3, '#8a6a3a'); a.rect(x - 15, base - 7, 12, 1, '#6a4a2a');
    for (let k = 0; k < 4; k++) { const ang = t / 2 + k * Math.PI / 2; a.set(x - 9 + Math.round(Math.cos(ang) * 3), base - 7 + Math.round(Math.sin(ang) * 2), '#c8a040'); }
    a.rect(x - 4, base - 3, 4, 1, '#3a3a3a');
    a.rect(x, base - 6, 9, 3, '#3a6a7a'); a.rect(x + 1, base - 8, 2, 2, '#2a2a2e'); a.set(x + 1, base - 9, '#c8a890'); a.rect(x + 7, base - 9, 1, 3, '#2a2a2a');
    ell2(a, x + 2, base - 2, 2, 2, '#1a1a1a'); a.set(x + 2, base - 2, '#c83a2a'); a.rect(x + 7, base - 2, 2, 2, '#1a1a1a');
    if (t % 4 < 2) a.set(x + 7, base - 11, '#8a8a8a'); else a.set(x + 8, base - 12, '#9a9a9a');
  }
  const VERM = { c1: '#b81e26', c2: '#8a1418', or: '#d4af5a' };
  function fanion(a, t, x, y, w, h, c1, c2, i) {
    for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) {
      const dy = Math.round(Math.sin(t / 3 + xx / 2 + (i || 0)) * (xx / w) * 1.2);
      a.set(x + xx, y + yy + dy, yy === Math.floor(h / 2) && xx > 0 && xx < w - 1 ? c2 : c1);
    }
  }

  /* --- les noces : la place de la cathédrale de Vermillon, le soir de la Saint-Jean --- */
  DECORS['noces-vermillon'] = function (g) {
    degrade(g, 0, 42, ['#3e5a8a', '#7a90b8', '#d8a888', '#f2cc98']);
    // les maisons à colombages, de part et d'autre de la place
    const colomb = (x, w, h, toit, i) => {
      const base = 64;
      g.rect(x, base - h, w, h, i % 2 ? '#e8dcc4' : '#e0d0b0');
      for (let y = base - h; y < base; y += 8) g.rect(x, y, w, 1, '#5a3e2a');
      for (let xx = x; xx < x + w; xx += 5) g.rect(xx, base - h, 1, h, '#5a3e2a');
      for (let y = base - h + 1; y < base - 8; y += 8) for (let xx = x + 1; xx < x + w - 4; xx += 5) { if (hash(xx, y) % 2) { for (let k = 0; k < 4; k++) g.set(xx + k, y + k + 1, '#5a3e2a'); } else { g.rect(xx + 1, y + 2, 3, 3, '#f0c870'); g.rect(xx + 1, y + 5, 3, 1, '#c8202a'); } }
      const rh = Math.round(w * 0.7);
      for (let k = 0; k < rh; k++) { const m = Math.round(k * (w / 2 + 1) / rh); g.rect(x - 1 + m, base - h - k, w + 2 - 2 * m, 1, k % 2 ? toit : melange(toit, '#000000', 0.15)); }
      g.rect(x + 2, base - 7, 3, 7, '#5a3a24');
    };
    [[0, 18, 44, '#7a3a2e'], [18, 21, 38, '#6a4a3e'], [39, 19, 48, '#8a3e2e'], [58, 20, 42, '#6a3a30'], [78, 20, 36, '#7a4434'],
     [158, 20, 38, '#7a4434'], [178, 19, 46, '#6a3a30'], [197, 22, 40, '#8a3e2e'], [219, 18, 48, '#6a4a3e'], [237, 20, 42, '#7a3a2e']].forEach(([x, w, h, t], i) => colomb(x, w, h, t, i));
    // la cathédrale : deux tours, la rose, le portail ouvert
    const P = ['#c8bca8', '#bcb09c', '#a89c88', '#8a7e6c'];
    const tour = x => {
      for (let y = 10; y < 64; y++) for (let k = 0; k < 15; k++) g.set(x + k, y, k > 11 ? P[2] : (y % 6 === 0 ? P[2] : P[hash(x + k, y) % 2]));
      for (let k = 0; k < 9; k++) { const w = 15 - Math.round(k * 1.6); g.rect(x + Math.round((15 - w) / 2), 9 - k, w, 1, k % 2 ? '#5a8a7a' : '#4e7a6c'); }
      g.set(x + 7, 0, '#d4af5a');
      [[16, 7], [30, 8]].forEach(([y, h]) => { g.rect(x + 4, y, 2, h, '#2e2838'); g.rect(x + 9, y, 2, h, '#2e2838'); g.set(x + 4, y - 1, P[3]); g.set(x + 10, y - 1, P[3]); });
      g.rect(x + 3, 46, 9, 1, P[3]);
    };
    tour(97); tour(144);
    for (let y = 18; y < 64; y++) for (let x = 112; x < 144; x++) g.set(x, y, y % 6 === 0 ? P[2] : P[hash(x, y) % 2]);
    for (let k = 0; k < 9; k++) g.rect(112 + k * 2, 17 - k, 32 - k * 4, 1, P[k % 2 ? 1 : 2]);
    for (let y = 22; y <= 38; y++) for (let x = 120; x <= 136; x++) {
      const dx = x - 128, dy = y - 30, d = Math.hypot(dx, dy); if (d > 8) continue;
      const ang = Math.atan2(dy, dx), sect = ((Math.round(ang / (Math.PI / 6)) % 12) + 12) % 12;
      g.set(x, y, d > 7 ? P[3] : d < 1.5 ? '#e8c050' : (Math.abs(Math.sin(ang * 6)) < 0.25 ? '#2a2440' : ['#c84a4a', '#4a6ac8', '#e8c050', '#5a9a6a'][sect % 4]));
    }
    for (let y = 42; y < 64; y++) {
      const hw = y < 50 ? Math.max(1, 8 - Math.round((50 - y) * (50 - y) / 9)) : 8;
      for (let x = 128 - hw - 2; x <= 127 + hw + 2; x++) {
        const bord = x < 128 - hw || x > 127 + hw;
        g.set(x, y, bord ? (x % 2 ? P[3] : P[2]) : melange('#f8d888', '#b86a3a', Math.min(1, (y - 42) / 30 + Math.abs(x - 128) / 16)));
      }
    }
    for (let k = 0; k < 6; k++) g.set(122 + k * 2 + (k > 2 ? 1 : 0), 52 + (k % 2), '#fff4c0');                 // les cierges au fond
    // le parvis, les pavés, le tapis rouge du portail à la foule
    for (let y = 64; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, (x + (y % 2) * 2) % 4 === 0 || y % 3 === 0 ? '#7a6c60' : (hash(x, y) % 3 ? '#a8988a' : '#9a8a7c'));
    g.rect(110, 62, 36, 2, P[2]); g.rect(108, 63, 40, 1, P[3]);
    for (let y = 62; y < H; y++) { const hw = 6 + (y - 62) * 0.6; for (let x = Math.round(128 - hw); x <= Math.round(127 + hw); x++) g.set(x, y, Math.abs(x - 128) > hw - 1 ? '#d4af5a' : (hash(x, y) % 5 ? '#9a1b1f' : '#8a1418')); }
    // les guirlandes de fanions d'une maison à l'autre
    [[0, 96, 24], [158, 256, 22]].forEach(([x0, x1, y]) => { for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0), yy = y + Math.round(Math.sin(u * Math.PI) * 6); g.set(x, yy, '#3a2a22'); if (x % 4 === 0) { const c = ['#c8202a', '#f0ece0', '#d4af5a', '#2e5a3e'][(x >> 2) % 4]; g.set(x, yy + 1, c); g.set(x + 1, yy + 1, c); g.set(x, yy + 2, c); } } });
    // les mariés sur le seuil : lui en uniforme noir, elle en blanc, voile et couronne
    g.rect(124, 52, 2, 7, '#24262c'); g.rect(124, 59, 2, 4, '#1a1a1e'); g.rect(124, 50, 2, 2, '#e8c8b0'); g.rect(124, 49, 2, 1, '#14141e'); g.set(126, 54, '#24262c');
    for (let y = 52; y < 63; y++) { const w = 2 + Math.floor((y - 52) / 3); g.rect(130 - Math.floor(w / 2), y, w, 1, '#f4efe4'); }
    g.rect(129, 50, 2, 2, '#e8c8b0'); g.rect(129, 49, 2, 1, '#6d4a31'); g.set(131, 50, '#6d4a31'); g.set(129, 48, '#d4af5a'); g.set(130, 48, '#e8c050'); g.set(131, 48, '#d4af5a');
    for (let y = 49; y < 60; y++) g.set(132 + Math.floor((y - 49) / 4), y, '#fbf8f0');
    g.set(127, 55, '#e8c8b0'); g.set(128, 55, '#e8c8b0');                                                       // les mains jointes
    // la foule : la ville, les soldats de la Colonie, les gens des fermes
    foule(g, 14, 112, 71, 30, ['#3a4a6a', '#6a2a2a', '#e8e0d0', '#4a5040', '#2a2a2e', '#7a5a3a', '#c8b898']);
    foule(g, 146, 242, 71, 30, ['#4a5040', '#2a2a2e', '#e8e0d0', '#5a3a5a', '#3a4a6a', '#8a6a3a']);
    g.anims.bras = [];
    for (let i = 0; i < 26; i++) { const cote = i % 2, x0 = cote ? 146 : 14; g.anims.bras.push([x0 + (hash(i, 7) % 96), 71 + (hash(i, 5) % 4) - 6 - hash(i, 3) % 4]); }
    g.anims.drapeaux.push({ x0: 100, y0: 34, w: 9, h: 11, fixe: true }, { x0: 147, y0: 34, w: 9, h: 11, fixe: true });
    g.anims.bannieres.push({ x0: 44, y0: 22, ...VERM }, { x0: 202, y0: 22, ...VERM });
  };
  ANIM['noces-vermillon'] = (a, t, an) => {
    lueur(a, t, 112, 40, 32, 28, '255,214,150', 0.07, 0.04);
    particules(a, t, 46, ['#c8202a', '#f4f0e8', '#e8a0b0', '#d4af5a', '#f4f0e8'], 0.15, 0.4, 0, 80);
    oiseaux(a, t, 64, 8, '#f8f8f4'); oiseaux(a, t + 30, 76, 16, '#ecece6');
    // les cloches dans les abat-son
    [97, 144].forEach((x, i) => { const s = Math.round(Math.sin(t / 2 + i * 1.5) * 1.5); a.rect(x + 6 + s, 18, 3, 3, '#d4af5a'); a.set(x + 7 + s, 21, '#8a6a2a'); });
    if (t % 16 < 2) a.rect(96, 0, 64, 1, 'rgba(255,240,200,0.4)');
    // les bras levés, les chapeaux lancés
    (an.bras || []).forEach(([x, y], i) => { const p = (t + i * 7) % 18; if (p < 5) { a.set(x + (i % 2 ? 2 : -1), y - 1 - (p % 2), '#d2b8a0'); a.set(x + (i % 2 ? 2 : -1), y, '#d2b8a0'); } if (i % 9 === 0 && p < 9) a.rect(x, y - 3 - p, 3, 1, '#2a2a2e'); });
    // les lampions des guirlandes
    for (let k = 0; k < 14; k++) { const x = k < 7 ? 6 + k * 13 : 164 + (k - 7) * 13, x0 = k < 7 ? 0 : 158, x1 = k < 7 ? 96 : 256, y0 = k < 7 ? 24 : 22, u = (x - x0) / (x1 - x0); if ((t + k * 3) % 10 < 6) a.set(x, y0 + Math.round(Math.sin(u * Math.PI) * 6) + 3, '#ffd870'); }
  };

  /* --- les fermes : les terres partagées, le blé des colons, les enfants du pays au bord du champ --- */
  DECORS['fermes-colons'] = function (g) {
    degrade(g, 0, 24, ['#4a80c4', '#7aa6d6', '#bcd4e6', '#dce6ea']);
    for (let x = 0; x < W; x++) { const h = 16 + Math.round(Math.sin(x / 31) * 3 + Math.sin(x / 11 + 2)); for (let y = h; y < 24; y++) g.set(x, y, y < h + 2 ? '#8aa4b0' : '#7a9a94'); }
    for (let x = 0; x < W; x++) { const h = 21 - (hash(x >> 1, 3) % 3); for (let y = h; y < 24; y++) g.set(x, y, hash(x, y) % 3 ? '#4a6a48' : '#3e5e3e'); }
    // les champs en lanières, qui fuient vers l'horizon
    const bords = [24, 26, 29, 33, 38, 45, 52];
    const CH = [['#d8b850', '#c8a840'], ['#cdb47c', '#bca46c'], ['#7a9a48', '#6a8a40'], ['#5e7e3c', '#4a6a30'], ['#8a6a48', '#7a5a3e'], ['#e0bc4c', '#d0ac40']];
    for (let b = 0; b < bords.length - 1; b++) for (let y = bords[b]; y < bords[b + 1]; y++) {
      let sPrec = null;
      for (let x = 0; x < W; x++) {
        const s = Math.floor((x - 128) / (y - 6) * 2.4 + 50), type = hash(b, s) % CH.length, [c1, c2] = CH[type];
        let c = hash(x, y) % 4 ? c1 : c2;
        if (type === 3) c = Math.round((x - 128) / (y - 6) * 14) % 2 ? c1 : c2;
        if (type === 4) c = y % 2 ? c1 : c2;
        if ((sPrec !== null && s !== sPrec) || y === bords[b]) c = '#4e6a36';
        sPrec = s; g.set(x, y, c);
      }
    }
    // la ferme collective : granges, silos, l'étable longue, le mât
    grange(g, 14, 37, 24, 8); grange(g, 44, 35, 20, 7);
    g.rect(14, 39, 38, 4, '#d8d0c0'); for (let x = 16; x < 50; x += 3) g.set(x, 40, '#4a5a6a'); g.rect(13, 38, 40, 1, '#6a5a50');
    silo(g, 68, 37, 15); silo(g, 75, 37, 17); silo(g, 82, 37, 13);
    g.rect(94, 22, 1, 15, '#5a5a5a'); g.anims.drapeaux.push({ x0: 95, y0: 22, w: 7, h: 5 });
    // les rangées de maisons familiales, toutes pareilles
    for (let x = 144; x < 252; x += 11) maisonColon(g, x, 29, 6, 3, '#b04a30');
    for (let x = 136; x < 256; x += 15) maisonColon(g, x, 35, 9, 5, x % 2 ? '#a8442e' : '#b85a3a');
    for (let x = 150; x < 256; x += 20) { g.rect(x - 2, 36, 16, 1, '#5e7e3c'); for (let k = 0; k < 16; k += 2) g.set(x - 2 + k, 37, '#8a7a5a'); }
    // la route, et ses poteaux télégraphiques
    for (let y = 24; y < H; y++) { const cx = 176 + (y - 24) * 1.5, w = 1 + (y - 24) * 0.16; for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) g.set(x, y, hash(x, y) % 4 ? '#b0aa98' : '#a09a88'); g.set(Math.round(cx + w) + 1, y, '#8a8a6a'); }
    [[30, 4], [38, 6], [49, 9], [64, 13]].forEach(([y, h]) => { const x = Math.round(176 + (y - 24) * 1.5 - 3 - (y - 24) * 0.2); g.rect(x, y - h, 1, h, '#4a3a2a'); g.rect(x - 1, y - h + 1, 3, 1, '#4a3a2a'); });
    // le chemin de bordure, les gerbes en moyettes, les tas de cailloux
    for (let y = 52; y < 57; y++) for (let x = 0; x < W; x++) if (Math.abs(x - 176 - (y - 24) * 1.5) > 1 + (y - 24) * 0.16) g.set(x, y, y === 52 ? '#6a7a40' : (hash(x, y) % 4 ? '#a88e66' : '#987e58'));
    for (let x = 8; x < 150; x += 17) { for (let k = 0; k < 5; k++) g.rect(x + k, 52 - (k < 3 ? k : 4 - k) - 2, 1, 3 + (k < 3 ? k : 4 - k), k % 2 ? '#c8a040' : '#d8b450'); }
    [[30, 56], [96, 55], [132, 56]].forEach(([x, y]) => { g.rect(x, y - 1, 4, 1, '#8a8478'); g.rect(x + 1, y - 2, 2, 1, '#9a948a'); });
    // le blé au premier plan
    for (let y = 57; y < H; y++) for (let x = 0; x < W; x++) {
      const c0 = g.px[y][x]; if (c0 === '#b0aa98' || c0 === '#a09a88' || c0 === '#8a8a6a') continue;
      g.set(x, y, hash(x, y) % 6 === 0 ? '#f0d878' : (hash(x >> 1, y) % 5 === 0 ? '#b89838' : (y % 2 ? '#d8b850' : '#ccac44')));
    }
    arbre(g, 246, 46, 8, '#4a3626', ['#4a6a30', '#5a7a3a', '#3e5e2a']);
  };
  ANIM['fermes-colons'] = (a, t) => {
    nuages(a, t, 2, 3, '#f4f6f8', 0.25); oiseaux(a, t, 96, 10, '#3a3a40');
    // le vent dans le blé
    for (let k = 0; k < 3; k++) { const x0 = ((t * 2 + k * 97) % (W + 60)) - 30; for (let y = 58; y < H; y += 2) for (let dx = 0; dx < 12; dx += 2) { const x = Math.round(x0 + dx + (y - 58) * 0.5); if (hash(x, y) % 3 === 0) a.set(x, y, '#f4dc88'); } }
    // le tracteur et sa lieuse, sur la lanière du milieu
    tracteur(a, ((t * 0.7) % (W + 70)) - 30, 44, t);
    // les enfants des colons qui courent dans le blé ; l'un tient un cerf-volant
    const HAB = ['#f0ece4', '#8ab0d8', '#c84a4a', '#f0ece4', '#e8c8d8'];
    for (let i = 0; i < 5; i++) {
      const v = 1.1 + (i % 3) * 0.35, x = ((t * v + i * 61) % (W + 30)) - 15, base = 64 + (i * 5) % 12 + (Math.floor(t / 2 + i) % 2 ? 0 : -1);
      enfant(a, x, base, 8 + (i % 2), i === 3 ? '#c8a060' : '#ecd070', HAB[i], Math.floor(t / 2) + i, true);
      for (let k = -1; k < 4; k++) if (hash(Math.round(x) + k, t >> 2) % 2) a.set(x + k, base - 1, '#d8b850');
      if (i === 0) { const kx = x + 26 + Math.sin(t / 7) * 3, ky = 16 + Math.sin(t / 5) * 2; for (let k = 1; k < 9; k++) a.set(x + 2 + (kx - x - 2) * k / 9, base - 7 + (ky - base + 7) * k / 9 + Math.sin(k / 3) * 1.5, '#e8e8e0'); a.set(kx, ky - 1, '#c8202a'); a.rect(kx - 1, ky, 3, 1, '#c8202a'); a.set(kx, ky + 1, '#f0ece0'); a.set(kx + 1, ky + 2, '#2e5a3e'); a.set(kx, ky + 3, '#c8202a'); }
    }
    // les enfants du pays, sur le bord : les gerbes sur le dos, les cailloux ramassés
    for (let i = 0; i < 4; i++) {
      const u = ((t * 0.006 + i * 0.27) % 2), aller = u < 1, x = 12 + (aller ? u : 2 - u) * 120, base = 56, f = Math.floor(t / 3) + i;
      a.rect(x, base - 6, 2, 3, '#5a4a3a'); a.rect(x, base - 7, 2, 1, '#2a1e16'); a.set(aller ? x + 1 : x, base - 6, '#b8906c');
      a.rect(x, base - 3, 2, 3, '#4a3e32'); if (f % 2) { a.set(x - 1, base - 1, '#4a3e32'); a.set(x + 2, base - 1, '#4a3e32'); }
      if (aller) { a.rect(x + (i % 2 ? -3 : 2), base - 9, 3, 4, '#d8b450'); a.set(x + (i % 2 ? -2 : 3), base - 10, '#c8a040'); }
    }
    [[40, 56], [104, 56]].forEach(([x, base], i) => { const b = Math.floor((t + i * 7) / 6) % 2; a.rect(x, base - 5 + b, 2, 3, '#6a5a44'); a.set(x + 2, base - 5 + b, '#2a1e16'); a.set(x + 2, base - 3 + b, '#b8906c'); a.rect(x, base - 2, 2, 2, '#4a3e32'); });
    // la patrouille sur la route
    const u0 = (t * 0.0035) % 1;
    for (let i = 0; i < 3; i++) { const u = (u0 + i * 0.025) % 1, y = 78 - u * 50, x = 176 + (y - 24) * 1.5 - 1; bonhomme(a, x, y, Math.max(3, Math.round(3 + (y - 28) / 7)), PCOL, (Math.floor(t / 3) + i) % 3, true); }
  };

  /* --- les routes, l'eau, le courant : l'autoroute, le barrage, la ligne haute tension --- */
  DECORS['autobahn'] = function (g) {
    degrade(g, 0, 30, ['#5a90cc', '#8ab0da', '#c4d6e4', '#dce6ea']);
    montagnes(g, 24, 12, '#8a98a8', '#7a8898', 2, 5);
    for (let y = 28; y < 50; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? (y < 36 ? '#7a9a5a' : '#6e9050') : '#64864a');
    // le lac de retenue et le barrage, entre deux collines
    for (let y = 22; y < 29; y++) for (let x = 14; x < 78; x++) g.set(x, y, (x + y * 3) % 13 === 0 ? '#9ab8d0' : '#5a7a9a');
    for (let x = 18; x < 74; x++) { const top = 27 + Math.round(Math.pow((x - 46) / 28, 2) * 3); for (let y = top; y < 42; y++) g.set(x, y, y === top ? '#e8e4dc' : (x > 60 ? '#a8a49a' : ((x + y) % 9 === 0 ? '#b4b0a6' : '#c8c4b8'))); }
    for (let k = 0; k < 4; k++) g.rect(38 + k * 5, 30, 3, 2, '#5a5a60');
    for (let x = 0; x < 20; x++) for (let y = 20 + Math.round(x * 0.3); y < 42; y++) g.set(x, y, hash(x, y) % 3 ? '#5a7a48' : '#4e6e40');
    for (let x = 72; x < 96; x++) for (let y = 22 + Math.round((95 - x) * 0.2); y < 42; y++) g.set(x, y, hash(x, y) % 3 ? '#5a7a48' : '#4e6e40');
    g.rect(84, 38, 8, 4, '#d8d4c8'); g.rect(84, 37, 8, 1, '#8a8a8a');                                       // la centrale
    // la rivière qui sort du barrage, passe sous l'autoroute
    for (let y = 42; y < H; y++) { const cx = 46 + (y - 42) * 2.6 + Math.sin(y / 4) * 4, w = 2 + (y - 42) * 0.12; for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) g.set(x, y, (x + y) % 7 === 0 ? '#9ab8d0' : '#6a8aa8'); }
    // le village neuf, le château d'eau
    for (let x = 104; x < 190; x += 12) maisonColon(g, x + (x % 3), 46 - (x % 2), 7, 4, x % 2 ? '#a8442e' : '#b85a3a');
    for (let k = 0; k < 4; k++) g.rect(200 + k * 3, 28, 1, 18, '#7a766e');
    for (let y = 28; y < 44; y += 4) g.rect(200, y, 10, 1, '#7a766e');
    for (let y = 16; y < 28; y++) { const w = y < 19 ? 5 + (y - 16) * 2 : 11; g.rect(205 - Math.floor(w / 2), y, w, 1, y < 19 ? '#8a5a44' : (y % 4 === 0 ? '#a8a49a' : '#c8c4b8')); }
    // les pylônes et les câbles
    const pts = [pylone(g, 96, 46, 30), pylone(g, 160, 50, 34), pylone(g, 228, 48, 32)];
    for (let c = 0; c < 4; c++) {
      cable(g, 0, pts[0][c][1] + 3, pts[0][c][0], pts[0][c][1], 2, '#2a2c30');
      cable(g, pts[0][c][0], pts[0][c][1], pts[1][c][0], pts[1][c][1], 4, '#2a2c30');
      cable(g, pts[1][c][0], pts[1][c][1], pts[2][c][0], pts[2][c][1], 4, '#2a2c30');
      cable(g, pts[2][c][0], pts[2][c][1], 255, pts[2][c][1] + 3, 2, '#2a2c30');
    }
    // l'autoroute sur son remblai : deux chaussées, le terre-plein, le pont sur la rivière
    for (let y = 48; y < 66; y++) for (let x = 0; x < W; x++) {
      let c;
      if (y === 48 || y === 50) c = '#5a7a3a'; else if (y === 49 || y === 63) c = '#d8d8d0';
      else if (y >= 51 && y <= 55) c = y === 53 && x % 10 < 5 ? '#ecece4' : (hash(x, y) % 6 ? '#8a8a86' : '#7e7e7a');
      else if (y === 56 || y === 57) c = y === 56 ? (x % 6 === 0 ? '#d8d8d0' : '#4a6a34') : '#5a7a3a';
      else if (y <= 62) c = y === 60 && x % 10 < 5 ? '#ecece4' : (hash(x, y) % 6 ? '#8e8e8a' : '#828280');
      else c = hash(x, y) % 3 ? '#5a7a40' : '#4e6e38';
      g.set(x, y, c);
    }
    const pont = [120, 176];
    for (let y = 64; y < 74; y++) for (let x = pont[0]; x < pont[1]; x++) { const cx = 46 + (y - 42) * 2.6 + Math.sin(y / 4) * 4; g.set(x, y, Math.abs(x - cx) < 6 + (y - 42) * 0.12 ? '#6a8aa8' : '#5a7a40'); }
    g.rect(pont[0], 63, pont[1] - pont[0], 2, '#c8c4b8'); for (let x = pont[0] + 6; x < pont[1]; x += 16) g.rect(x, 65, 4, 9, '#b8b4a8');
    // le premier plan : le pré, les fleurs, le panneau bleu
    for (let y = 66; y < H; y++) for (let x = 0; x < W; x++) { if (x >= pont[0] && x < pont[1] && y < 74) continue; if (g.px[y][x] === '#6a8aa8' || g.px[y][x] === '#9ab8d0') continue; g.set(x, y, hash(x, y) % 29 === 0 ? (x % 2 ? '#f0e060' : '#f4f4ec') : (hash(x, y) % 4 ? '#5e8a44' : '#52783c')); }
    g.rect(24, 66, 1, 12, '#5a5a5e'); g.rect(48, 66, 1, 12, '#5a5a5e'); g.rect(20, 66, 32, 8, '#2a4a8a'); g.rect(21, 67, 30, 6, '#3060a8');
    for (let k = 0; k < 5; k++) g.rect(23 + k * 6, 68, 4, 1, '#f0f0f0'); g.rect(23, 70, 10, 1, '#f0f0f0'); g.rect(40, 70, 8, 1, '#f0f0f0'); g.set(45, 69, '#f0f0f0');
  };
  ANIM['autobahn'] = (a, t) => {
    nuages(a, t, 3, 4, '#f4f6f8', 0.3); oiseaux(a, t, 110, 12, '#3a3a40');
    // le déversoir du barrage
    for (let y = 32; y < 42; y++) for (let k = 0; k < 4; k++) if ((y + t + k) % 3) a.set(39 + k * 5 + (y + t) % 2, y, (y + t) % 4 ? '#e8f0f8' : '#b8d0e4');
    particules(a, t, 10, ['#f4f8fc', '#d8e4f0'], 0.1, -0.3, 40, 46, 34, 60);
    // les reflets sur les câbles
    if (t % 12 < 2) a.set(110 + (t * 3) % 40, 27 + (t % 3), '#ffffff');
    // la circulation : vers la gauche sur la chaussée du haut, vers la droite sur celle du bas
    [[0.9, 0, 'v', '#8a2a24'], [0.6, 90, 'c', '#5a5e4a'], [1.1, 170, 'v', '#2a3a5a'], [0.7, 220, 'c', '#6a5a3a']].forEach(([v, d, type, c]) => {
      const x = W + 10 - ((t * v + d) % (W + 40)); if (type === 'v') voiture(a, x, 55, c, false); else poidsLourd(a, x, 55, c, false);
    });
    [[1.0, 0, 'v', '#e8e4d8'], [0.55, 60, 'c', '#4a4e3c'], [1.2, 140, 'v', '#1e1e22'], [0.65, 200, 'c', '#7a3a2a'], [0.95, 260, 'v', '#3a5a3a']].forEach(([v, d, type, c]) => {
      const x = ((t * v + d) % (W + 40)) - 30; if (type === 'v') voiture(a, x, 62, c, true); else poidsLourd(a, x, 62, c, true);
    });
    // le courant qui file : un éclat sur les isolateurs
    [[90, 21], [102, 21], [154, 21], [166, 21], [222, 21], [234, 21]].forEach(([x, y], i) => { if ((t + i * 5) % 30 < 2) a.set(x, y, '#e8f4ff'); });
    for (let k = 0; k < 4; k++) { const y = 70 + ((t + k * 5) % 10); a.set(146 + Math.sin((t + k) / 2) * 2, y, '#b8d0e4'); }
  };

  /* --- la ville de la Colonie au crépuscule : réverbères, cinéma, patrouilles, le barrage de contrôle --- */
  const LETTRES = { K: ['X..X', 'X.X.', 'XX..', 'X.X.', 'X..X'], I: ['X', 'X', 'X', 'X', 'X'], N: ['X..X', 'XX.X', 'X.XX', 'X..X', 'X..X'], O: ['.XX.', 'X..X', 'X..X', 'X..X', '.XX.'] };
  function ecrire(g, x, y, mot, c) { for (const l of mot) { const m = LETTRES[l]; m.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === 'X') g.set(x + i, y + j, c); })); x += m[0].length + 1; } }
  DECORS['ville-colonie'] = function (g) {
    degrade(g, 0, 40, ['#1a2040', '#2e3456', '#6a4a66', '#b86a5a', '#e08a5a']);
    for (let i = 0; i < 30; i++) g.set(hash(i, 3) % W, hash(i, 5) % 12, '#d8dce8');
    // la vieille ville, en ombre : toits, tours, les flèches de Trières
    for (let x = 0; x < W; x++) { const h = 28 + Math.round(Math.abs(Math.sin(x / 7)) * 4 + (hash(x >> 3, 1) % 5)); for (let y = h; y < 44; y++) g.set(x, y, '#2a2434'); }
    [[36, 8], [58, 14], [196, 10], [228, 16]].forEach(([x, top]) => { g.rect(x, top + 6, 6, 30, '#2a2434'); for (let k = 0; k < 6; k++) g.rect(x + Math.floor(k / 2), top + k, 6 - 2 * Math.floor(k / 2), 1, '#2a2434'); });
    for (let i = 0; i < 26; i++) { const x = hash(i, 11) % W, y = 32 + hash(i, 13) % 10; if (g.px[y][x] === '#2a2434') g.set(x, y, '#e8b860'); }
    // les immeubles neufs : quatre étages, des fenêtres partout
    const bloc = (x, w, top, mur) => {
      g.rect(x, top, w, 62 - top, mur); g.rect(x, top, w, 1, melange(mur, '#ffffff', 0.2)); g.rect(x + w - 1, top, 1, 62 - top, melange(mur, '#000000', 0.25));
      for (let y = top + 3; y < 54; y += 6) for (let xx = x + 2; xx < x + w - 3; xx += 5) { const on = hash(xx, y) % 5 > 1; g.rect(xx, y, 3, 3, on ? (hash(y, xx) % 3 ? '#f0c870' : '#f8e0a0') : '#2a2a3a'); if (on) g.set(xx + 1, y + 1, '#ffe8b0'); }
      g.rect(x + 2, 55, w - 4, 6, '#3a3440'); for (let xx = x + 3; xx < x + w - 4; xx += 7) g.rect(xx, 56, 5, 4, '#e0b060');
    };
    bloc(0, 30, 26, '#7a6a6a'); bloc(30, 38, 20, '#6a6070'); bloc(68, 30, 28, '#806a62'); bloc(98, 46, 22, '#6e6474');
    // le cinéma
    g.rect(146, 24, 52, 38, '#8a7a6a'); g.rect(146, 24, 52, 2, '#a8988a'); g.rect(196, 24, 2, 38, '#5a4e48');
    g.rect(150, 28, 44, 8, '#2a1e24'); ecrire(g, 162, 29, 'KINO', '#ff5a5a');
    g.rect(148, 40, 48, 6, '#3a2a2a'); g.rect(148, 46, 48, 1, '#1a1214');
    [[152, 48], [176, 48]].forEach(([x, y]) => { g.rect(x, y, 14, 12, '#2a2430'); g.rect(x + 1, y + 1, 12, 10, '#c8b898'); g.rect(x + 4, y + 3, 6, 7, '#3a3040'); g.rect(x + 5, y + 2, 4, 2, '#e8c8b0'); });
    g.rect(168, 52, 6, 10, '#f0d090');
    // le barrage de contrôle : sacs, guérite rayée, barrière, projecteur
    sacs(g, 206, 232, 64, 3);
    for (let y = 44; y < 64; y++) for (let x = 234; x < 244; x++) g.set(x, y, (Math.floor((x + y) / 3) % 3) === 0 ? '#e8e2d6' : (Math.floor((x + y) / 3) % 3 === 1 ? '#1a1a1a' : '#9a1b1f'));
    g.rect(233, 42, 12, 2, '#3a3a3a'); g.rect(236, 48, 6, 4, '#f0c870');
    for (let x = 196; x < 234; x++) g.set(x, 60, Math.floor(x / 4) % 2 ? '#e8e2d6' : '#c8202a'); g.rect(232, 58, 3, 5, '#3a3a3a');
    g.rect(250, 16, 2, 46, '#2a2a2e'); g.rect(247, 14, 7, 3, '#3a3a40'); g.set(249, 15, '#fff8d8');
    // la rue : trottoir, pavés, les rails du tramway
    for (let y = 62; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 65 ? (x % 8 === 0 ? '#4a4a54' : '#5a5a64') : (y === 71 || y === 76 ? '#8a8a96' : ((x + (y % 2) * 2) % 4 === 0 ? '#2e2e38' : (hash(x, y) % 3 ? '#3a3a46' : '#42424e'))));
    // les réverbères
    g.anims.lampes = [16, 72, 128, 204];
    g.anims.lampes.forEach(x => { g.rect(x, 40, 1, 24, '#1a1a20'); g.rect(x - 2, 64, 5, 1, '#1a1a20'); g.rect(x - 2, 38, 5, 2, '#2a2a30'); g.rect(x - 1, 40, 3, 2, '#fff0c0'); });
    // l'automitrailleuse garée, la file des gens du pays qui montrent leurs papiers
    vehicule(g, -6, 79, true);
    foule(g, 206, 232, 72, 6, ['#5a4a3a', '#4a4038', '#6a5a48', '#3e3a34']);
    bonhomme(g, 238, 72, 10, PCOL, 0, true); bonhomme(g, 226, 71, 9, PCOL, 0, false);
    g.anims.drapeaux.push({ x0: 120, y0: 6, w: 10, h: 8 }); g.rect(119, 6, 1, 16, '#3a3a3a');
  };
  ANIM['ville-colonie'] = (a, t, an) => {
    (an.lampes || []).forEach((x, i) => { lueur(a, t, x - 10, 40, 21, 28, '255,214,150', 0.1, 0.03, i); a.rect(x - 1, 40, 3, 2, '#fff6d0'); });
    // les ampoules de la marquise qui courent, le néon qui grésille
    for (let k = 0; k < 24; k++) a.set(149 + k * 2, 46, (k + t) % 4 === 0 ? '#fff4b0' : '#8a6a3a');
    if (t % 47 < 2) a.rect(162, 29, 20, 5, '#2a1e24');
    // le faisceau du projecteur qui balaie le ciel
    const ang = -Math.PI / 2 + Math.sin(t / 30) * 0.9;
    for (let k = 4; k < 60; k++) { const x = 250 + Math.cos(ang) * k, y = 15 + Math.sin(ang) * k; if (y < 0) break; a.rect(Math.round(x) - 1, Math.round(y), 3, 1, 'rgba(255,250,220,' + (0.25 - k / 300).toFixed(2) + ')'); }
    // les familles qui se promènent
    for (let i = 0; i < 3; i++) {
      const x = ((t * 0.5 + i * 90) % (W + 40)) - 20, f = Math.floor(t / 3) + i;
      bonhomme(a, x, 66, 10, { u: ['#8a6a5a', '#5a6a8a', '#6a5a4a'][i], c: '#3a2a22', p: '#e0c0a8', d: '#2a2420' }, f % 3, false);
      bonhomme(a, x + 4, 66, 9, { u: ['#a85a5a', '#c8b898', '#5a7a5a'][i], c: '#c8a060', p: '#e8c8b0', d: '#2a2420' }, (f + 1) % 3, false);
      enfant(a, x + 8, 66, 6, '#e8d070', '#f0ece4', f, false);
    }
    // la patrouille et son chien
    const xp = W + 20 - ((t * 0.7) % (W + 60));
    for (let i = 0; i < 3; i++) bonhomme(a, xp + i * 6, 78, 11, PCOL, (Math.floor(t / 2) + i) % 3, true);
    const xc = xp - 7, pc = Math.floor(t / 2) % 2; a.rect(xc, 74, 5, 2, '#5a4a30'); a.rect(xc - 1, 72, 2, 2, '#3a2e20'); a.set(xc - 2, 73, '#2a2218'); a.set(xc + 5, 73, '#3a2e20');
    a.set(xc + pc, 76, '#3a2e20'); a.set(xc + 4 - pc, 76, '#3a2e20'); a.set(xc, 77, '#3a2e20'); a.set(xc + 4, 77, '#3a2e20');
    // les fenêtres qui s'allument et s'éteignent
    for (let k = 0; k < 6; k++) { const x = 4 + hash(k, Math.floor(t / 40)) % 136, y = 30 + hash(Math.floor(t / 40), k) % 20; if (k % 2) a.rect(x - x % 5 + 2, y - y % 6 + 3, 3, 3, '#f8e0a0'); }
  };

  /* --- Vermhen : le château électrifié, l'école, l'usine, le viaduc, le train --- */
  DECORS['vermhen-essor'] = function (g) {
    degrade(g, 0, 28, ['#5a8ec4', '#94b6d8', '#d8dcd0', '#ecdcb8']);
    montagnes(g, 22, 8, '#8a9aa8', '#7a8a98', 1, 40);
    for (let y = 26; y < 56; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? (y < 40 ? '#7a9a58' : '#6a8a4c') : '#5e7e44');
    // la butte et le château, ses fenêtres qui brillent, l'antenne de la radio
    for (let y = 26; y < 48; y++) { const w = 10 + (y - 26) * 1.6; for (let x = Math.round(42 - w); x <= 42 + w; x++) g.set(x, y, hash(x, y) % 4 ? '#6a7a4a' : '#5a6a42'); }
    const PC = ['#b8ac98', '#a89c88', '#8a7e6c'];
    g.rect(20, 18, 44, 12, PC[0]); g.rect(20, 18, 44, 1, PC[2]); for (let x = 20; x < 64; x += 3) g.rect(x, 16, 2, 2, PC[0]);
    [[18, 10], [60, 10]].forEach(([x, top]) => { g.rect(x, top, 7, 20, PC[1]); for (let k = 0; k < 4; k++) g.rect(x - 1 + k, top - k - 1, 9 - 2 * k, 1, '#6a4a3e'); });
    g.rect(34, 4, 12, 26, PC[0]); g.rect(44, 4, 2, 26, PC[2]); for (let x = 34; x < 46; x += 3) g.rect(x, 2, 2, 2, PC[0]);
    [[37, 8], [41, 8], [37, 14], [41, 14], [37, 20], [24, 22], [28, 22], [52, 22], [56, 22], [20, 14], [62, 14]].forEach(([x, y]) => { g.rect(x, y, 2, 3, '#f0d880'); });
    g.rect(48, 0, 1, 18, '#4a4a50'); for (let y = 2; y < 18; y += 3) { g.set(47, y, '#4a4a50'); g.set(49, y, '#4a4a50'); }
    // la ville neuve sous le château : maisons, l'école et son horloge, l'usine et ses cheminées
    for (let x = 4; x < 72; x += 9) maisonColon(g, x, 46 + (x % 3), 7, 5, x % 2 ? '#8a3a2e' : '#a8442e', '#e0d4bc');
    g.rect(74, 38, 34, 12, '#e8dcc0'); g.rect(74, 37, 34, 1, '#8a4a3a'); for (let x = 76; x < 106; x += 4) { g.rect(x, 40, 2, 3, '#7a98b0'); g.rect(x, 45, 2, 3, '#7a98b0'); }
    g.rect(88, 28, 6, 10, '#e0d4b8'); g.rect(87, 27, 8, 1, '#8a4a3a'); g.set(90, 31, '#2a2a2a'); g.set(91, 30, '#2a2a2a'); g.rect(89, 30, 4, 3, '#f4f0e4'); g.set(91, 31, '#2a2a2a'); g.set(90, 31, '#2a2a2a');
    g.rect(90, 20, 1, 7, '#4a4a4a');
    g.rect(112, 36, 40, 14, '#9a5a44'); for (let x = 112; x < 152; x += 8) for (let k = 0; k < 8; k++) g.set(x + k, 35 - Math.min(k, 3), k < 4 ? '#5a5a5e' : '#8ab0c8');
    for (let x = 114; x < 150; x += 5) g.rect(x, 42, 3, 4, '#3a3036');
    g.rect(118, 16, 3, 20, '#8a4a3a'); g.rect(140, 20, 3, 16, '#8a4a3a'); g.rect(117, 16, 5, 1, '#5a3a2e'); g.rect(139, 20, 5, 1, '#5a3a2e');
    // la Sorne
    for (let y = 54; y < 62; y++) for (let x = 0; x < W; x++) g.set(x, y, (x + y * 5) % 17 === 0 ? '#b8d0e0' : (y < 56 ? '#4a6a84' : '#5a7a94'));
    // le viaduc du chemin de fer
    for (let x = 150; x < W; x++) { g.set(x, 42, '#5a5a5e'); g.rect(x, 43, 1, 3, x % 4 ? '#b8ac98' : '#a89c88'); }
    for (let p = 156; p < W + 16; p += 18) {
      for (let x = p - 9; x < p + 9; x++) { const ar = Math.round(Math.sqrt(Math.max(0, 49 - (x - p) * (x - p))) * 1.1); for (let y = 46; y < 62 - ar - 8 + 8; y++) if (Math.abs(x - p) > 6 || y < 46 + (8 - ar)) g.set(x, y, (x + y) % 5 ? '#b0a490' : '#9a8e7c'); }
      g.rect(p - 9, 46, 3, 16, '#a89c88'); g.rect(p + 7, 46, 2, 16, '#a89c88');
    }
    // les vergers et les champs du premier plan, la route, la charrette
    for (let y = 62; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? (y % 3 ? '#7a8a48' : '#6e7e40') : '#8a9a50');
    for (let r = 0; r < 2; r++) for (let x = 8 + r * 7; x < 130; x += 15) {   // le verger, en rangs
      const b = 70 + r * 8; g.rect(x, b - 4, 1, 4, '#4a3626');
      for (let y = b - 10; y < b - 3; y++) for (let xx = x - 4; xx <= x + 4; xx++) { const d = ((xx - x) / 4.5) ** 2 + ((y - b + 7) / 3.6) ** 2; if (d < 1) g.set(xx, y, hash(xx, y) % 13 === 0 ? '#c83a2a' : (y < b - 7 ? '#6a8a40' : (hash(xx, y) % 3 ? '#4a6a30' : '#3e5e2a'))); }
    }
    for (let y = 62; y < H; y++) for (let x = 150 + Math.round((y - 62) * 0.8); x < 162 + Math.round((y - 62) * 1.4); x++) g.set(x, y, hash(x, y) % 3 ? '#b0a48a' : '#a0947a');
    foule(g, 190, 250, 76, 7, ['#6a5a40', '#7a6a4a', '#5a4a38']);
    g.anims.drapeauxV = [[35, 0], [66, 6]];
  };
  ANIM['vermhen-essor'] = (a, t, an) => {
    nuages(a, t, 2, 3, '#f4f2ec', 0.25); oiseaux(a, t, 90, 14, '#3a3a40');
    (an.drapeauxV || []).forEach(([x, y], i) => { a.rect(x - 1, y, 1, 7, '#3a3a3a'); fanion(a, t, x, y, 7, 4, VERM.c1, VERM.or, i); });
    if (t % 10 < 5) a.set(48, 0, '#ff3a3a');
    fumeeLourde(a, t, 119, 16, 14, 5, ['#8a8a8e', '#9a9a9e', '#aaaaae'], -0.5, 0.6);
    fumeeLourde(a, t + 9, 141, 20, 12, 4, ['#8a8a8e', '#9a9a9e', '#aaaaae'], -0.5, 0.6);
    // le train sur le viaduc : la locomotive, son panache, cinq voitures vertes
    const xt0 = W + 30 - ((t * 1.3) % (W + 220));
    // le train ne se voit que sur le viaduc : il passe derrière l'usine
    const ac = { set: (x, y, c) => { if (x >= 152) a.set(x, y, c); }, rect: (x, y, w, h, c) => { const x0 = Math.max(x, 152); if (x + w > x0) a.rect(x0, y, x + w - x0, h, c); } };
    if (xt0 < W + 10) { const xt = xt0, a = ac;
      a.rect(xt, 36, 14, 5, '#1e1e22'); a.rect(xt + 10, 33, 5, 8, '#2a2a30'); a.rect(xt + 2, 34, 2, 2, '#2a2a30'); a.set(xt, 38, '#f8f0c8');
      [2, 6, 10].forEach(k => { a.rect(xt + k, 41, 2, 1, (t + k) % 2 ? '#8a1e1e' : '#5a1414'); });
      for (let c = 0; c < 5; c++) { const x = xt + 16 + c * 17; a.rect(x, 35, 16, 6, '#2e5a3e'); a.rect(x, 35, 16, 1, '#3e6a4e'); for (let k = 2; k < 15; k += 3) a.rect(x + k, 37, 2, 2, '#f0e0a8'); a.rect(x + 2, 41, 2, 1, '#1a1a1a'); a.rect(x + 12, 41, 2, 1, '#1a1a1a'); }
      if (xt > 150) fumeeLourde(a, t, xt + 3, 33, 12, 4, ['#d8d8dc', '#c8c8cc', '#e8e8ec'], 0.9, 1);
    }
    for (let k = 0; k < 8; k++) { const x = (hash(k, 3) % W + t * (k % 3 + 1) * 0.5) % W; if ((t + k * 3) % 8 < 4) a.set(x, 56 + (k % 5), '#d8e8f4'); }
    // la charrette qui monte la route
    const u = (t * 0.004) % 1, yc = 78 - u * 16, xc = 156 + (yc - 62) * 1.1;
    a.rect(xc, yc - 4, 6, 3, '#6a4a2a'); a.set(xc + 1, yc - 1, '#2a1e14'); a.set(xc + 5, yc - 1, '#2a1e14'); a.rect(xc + 6, yc - 5, 4, 3, '#5a4030'); a.set(xc + 10, yc - 6, '#5a4030');
  };

  /* --- les retrouvailles : l'esplanade du portail au printemps, le père et ses enfants --- */
  function retrouvailles(g, seule) {
    DECORS['portail'](g);
    const R = { '#4a5468': '#7aa0c8', '#7a8498': '#a8c0d8', '#4a5240': '#5e7e40', '#545c48': '#6a8a48', '#6a7080': '#7a8a90' };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = R[g.px[y][x]]; if (c) g.set(x, y, c); }
    for (let y = 42; y < H; y++) for (let x = 0; x < W; x++) if ((g.px[y][x] === '#5e7e40' || g.px[y][x] === '#6a8a48') && hash(x, y) % 19 === 0) g.set(x, y, ['#e8d050', '#f4f4ec', '#d86a8a', '#e8d050'][hash(y, x) % 4]);
    foule(g, 176, 206, 66, 8, ['#6a5a4a', '#8a6a5a', '#4a4e5a', '#c8b898', '#5a6a8a']);
    for (let x = 178; x < 206; x += 7) { g.rect(x, 64, 4, 3, '#7a5a3a'); g.set(x + 1, 63, '#4a3424'); }
    // la valise, le chapeau tombé, la canne lâchée dans l'herbe
    g.rect(104, 71, 10, 8, '#7a5a3a'); g.rect(104, 71, 10, 1, '#8a6a44'); g.rect(108, 69, 3, 2, '#4a3424'); g.rect(106, 73, 3, 2, '#e8e2d0'); g.rect(104, 75, 10, 1, '#5a4028');
    g.rect(30, 77, 8, 2, '#2e2a26'); g.rect(31, 75, 6, 2, '#3a342e'); g.rect(31, 76, 6, 1, '#5a4e40');
    for (let k = 0; k < 15; k++) g.set(36 + k, 79 - Math.round(k * 0.25), '#6a4a2e'); g.set(51, 75, '#6a4a2e'); g.set(52, 76, '#6a4a2e');
    // le père, de face : il serre ses enfants contre lui, les yeux fermés
    const px = seule ? 80 : 76;
    const MA = '#5a4a3c', MAs = '#46382c', MAl = '#6e5c4a', PEAU = '#dcbca4', PEAUs = '#c4a088', GRIS = '#c0bcb4', GRISs = '#9a968e';
    g.rect(px - 4, 68, 3, 10, '#3a342e'); g.rect(px + 1, 68, 3, 10, '#3a342e'); g.rect(px - 5, 78, 4, 2, '#1e1a16'); g.rect(px + 1, 78, 4, 2, '#1e1a16');
    for (let y = 41; y < 70; y++) {
      const w = (y === 41 ? 5 : y === 42 ? 6 : 7) + (y > 56 ? 1 : 0);
      for (let x = px - w; x <= px + w; x++) {
        let c = x >= px + w - 1 ? MAs : (x <= px - w + 1 ? MAl : MA);
        if (y < 48 && Math.abs(x - px) < (48 - y) * 0.6) c = x === px ? '#6a2a2a' : '#e8e0d0';            // le col ouvert, la chemise, la cravate
        else if (y < 49 && Math.abs(x - px) === Math.round((48 - y) * 0.6)) c = MAs;                     // les revers
        if (x === px + 1 && y > 49 && y % 5 === 2) c = '#2a2018';                                        // les boutons
        g.set(x, y, c);
      }
    }
    // Adel, de trois quarts dos, la tête contre l'épaule gauche de son père : le carré noir, l'uniforme de la Colonie
    const ax = px - 11, hax = ax + 3, CA = '#363442', CAs = '#24222c', CAl = '#4a4858';
    g.rect(ax - 3, 75, 3, 5, '#101014'); g.rect(ax + 1, 75, 3, 5, '#101014');
    for (let y = 43; y < 76; y++) {
      const w = (y === 43 ? 4 : 5) + Math.floor((y - 43) / 14);
      for (let x = ax - w; x <= ax + w; x++) g.set(x, y, x <= ax - w + 1 ? CAs : (x >= ax + w ? CAl : ((x === ax - 1 && y > 58) ? CAs : CA)));
    }
    g.rect(ax - 5, 57, 11, 1, '#141218'); g.set(ax - 3, 57, '#8a8a90');                                  // le ceinturon
    g.rect(ax - 4, 44, 2, 1, '#6a6a74'); g.rect(ax + 3, 44, 2, 1, '#6a6a74');                            // les pattes d'épaule
    g.rect(ax - 7, 45, 2, 15, CAs); g.rect(ax - 7, 60, 2, 2, '#e8c8b0');                                // le bras qui pend, la casquette à la main
    g.rect(ax - 10, 62, 6, 2, '#2a2834'); g.rect(ax - 10, 64, 7, 1, '#0e0d13'); g.rect(ax - 9, 62, 4, 1, '#8a8a90');
    // son bras par-dessus l'épaule du père
    for (let k = 0; k <= 6; k++) g.rect(hax + 2 + k, 44 - Math.round(k * 0.55), 1, 2, k < 6 ? CA : CAs);
    // la tête : la nuque, l'oreille, le carré qui tombe droit
    g.rect(hax - 1, 40, 3, 2, '#d9bbae');
    for (let y = 31; y < 41; y++) {
      const w = y < 33 ? 2 + (y - 31) : (y < 39 ? 4 : 3);
      for (let x = hax - w; x <= hax + w; x++) g.set(x, y, (x === hax - 1 && y < 37) || (x === hax && y === 32) ? '#2f3650' : (x === hax - 2 && y > 33 && y < 38 ? '#1d2030' : '#121019'));
    }
    g.rect(hax + 2, 36, 3, 3, '#f0dcd1'); g.set(hax + 2, 36, '#121019'); g.rect(hax + 3, 36, 2, 1, '#121019'); g.set(hax + 4, 37, '#5a4740'); g.set(hax + 2, 38, '#d9bbae'); g.set(hax - 3, 33, '#4d5779');   // la joue contre l'épaule, l'œil fermé
    if (!seule) {
      // Licht, de trois quarts dos, la tête contre l'épaule droite : plus grand que son père, l'uniforme gris, les gants de coton
      const lx = px + 11, hlx = lx - 3, CL = '#3d4048', CLs = '#2a2c34', CLl = '#4e525c';
      g.rect(lx - 3, 62, 3, 15, '#24262c'); g.rect(lx + 1, 62, 3, 15, '#24262c'); g.rect(lx - 4, 77, 4, 3, '#0e0e10'); g.rect(lx + 1, 77, 4, 3, '#0e0e10');
      for (let y = 42; y < 63; y++) { const w = y === 42 ? 4 : 5; for (let x = lx - w; x <= lx + w; x++) g.set(x, y, x >= lx + w - 1 ? CLs : (x <= lx - w ? CLl : CL)); }
      g.rect(lx - 5, 60, 11, 1, '#141218'); g.rect(lx - 3, 43, 2, 1, '#6a6a74'); g.rect(lx + 3, 43, 2, 1, '#6a6a74');
      g.rect(lx + 6, 44, 2, 14, CLs); g.rect(lx + 6, 58, 2, 2, '#f0ece4');                               // le bras qui pend, le gant blanc
      for (let k = 0; k <= 6; k++) g.rect(hlx - 2 - k, 43 - Math.round(k * 0.55), 1, 2, k < 6 ? CL : CLs);
      g.set(hlx - 8, 39, '#f0ece4'); g.set(hlx - 8, 40, '#f0ece4');
      g.rect(hlx - 1, 38, 3, 2, '#e4d0c4');
      for (let y = 29; y < 39; y++) {
        const w = y < 31 ? 2 + (y - 29) : 4;
        for (let x = hlx - w; x <= hlx + w; x++) g.set(x, y, (x === hlx + 1 && y < 35) || (x === hlx && y === 30) ? '#2f3650' : '#121019');
      }
      g.rect(hlx - 4, 34, 3, 3, '#f0dcd1'); g.rect(hlx - 4, 34, 2, 1, '#121019'); g.set(hlx - 2, 34, '#121019'); g.set(hlx - 4, 35, '#5a4740'); g.set(hlx - 2, 36, '#d9bbae'); g.set(hlx + 3, 31, '#4d5779');
      // la main droite du père dans le dos de Licht
      for (let x = px + 6; x <= lx + 1; x++) g.rect(x, 49 - Math.round((x - px - 6) * 0.12), 1, 2, x > lx - 1 ? MAs : MA);
      g.rect(lx + 2, 47, 2, 3, PEAU); g.set(lx + 4, 48, PEAUs);
    } else {
      g.rect(px + 8, 43, 2, 17, MAs); g.rect(px + 8, 60, 2, 2, PEAU);                                     // le bras droit qui pend, la main ouverte
    }
    // la main gauche du père dans le dos d'Adel
    for (let x = px - 6; x >= ax - 1; x--) g.rect(x, 50 - Math.round((px - 6 - x) * 0.12), 1, 2, x < ax + 1 ? MAs : MA);
    g.rect(ax - 3, 48, 2, 3, PEAU); g.set(ax - 4, 49, PEAUs);
    // le cou et la tête du père, qui recouvrent les bras de ses enfants
    g.rect(px - 1, 39, 3, 2, PEAUs);
    ell2(g, px, 35, 3, 4, PEAU); for (let y = 32; y < 39; y++) g.set(px + 3, y, PEAUs);
    g.rect(px - 2, 31, 5, 1, GRIS); g.rect(px - 3, 32, 7, 1, GRIS); [33, 34, 35].forEach(y => { g.set(px - 3, y, GRIS); g.set(px + 3, y, GRISs); });
    g.set(px - 4, 35, PEAUs); g.set(px + 4, 35, PEAUs);
    g.rect(px - 2, 35, 2, 1, '#5a4030'); g.rect(px + 1, 35, 2, 1, '#5a4030');                            // les yeux fermés
    g.set(px - 2, 34, GRISs); g.set(px + 2, 34, GRISs);
    g.rect(px - 2, 37, 5, 1, GRISs); g.set(px - 1, 38, '#a86a62'); g.set(px, 38, '#b87a70'); g.set(px + 1, 38, '#a86a62');   // la moustache, le sourire
    g.set(px - 2, 38, PEAUs); g.set(px + 2, 38, PEAUs);
    g.anims.larme = [[px + 2, 36]];
    g.anims.drapeaux.push({ x0: 211, y0: 0, w: 9, h: 7 });
  }
  DECORS['retrouvailles'] = g => retrouvailles(g, false);
  DECORS['retrouvailles-seule'] = g => retrouvailles(g, true);
  const animRetrouvailles = (a, t, an) => {
    for (let k = 0; k < 12; k++) { const x = 100 + ((t * 3 + k * 29) % 72), y = 6 + ((k * 17 + t) % 58); a.set(x, y, k % 3 ? '#ffffff' : '#c8e0ff'); }
    nuages(a, t, 2, 3, '#e8eef4', 0.2); oiseaux(a, t, 80, 10, '#3a3a40');
    particules(a, t, 18, ['#f8f4d8', '#f4f4ec', '#e8d050'], 0.3, 0.12, 20, 78);
    // les familles qui sortent du portail, valises à la main
    [[{ u: '#6a5a4a', c: '#3a2a22', p: '#e0c0a8', d: '#2a2420' }, 0], [{ u: '#8a6a5a', c: '#c8a060', p: '#e8c8b0', d: '#2a2420' }, 0.33], [{ u: '#4a4e5a', c: '#2a2420', p: '#e0c0a8', d: '#2a2420' }, 0.66]].forEach(([P, d0], i) => {
      const u = (t * 0.005 + d0) % 1, x = 150 + u * 110, y = 64 + u * 12;
      bonhomme(a, x, y, Math.round(7 + u * 4), P, (Math.floor(t / 3) + i) % 3, false); a.rect(x + 2, y - 4, 2, 2, '#7a5a3a');
      enfant(a, x - 4, y, Math.round(5 + u * 2), '#e8d070', '#f0ece4', Math.floor(t / 3) + i, false);
    });
    (an.larme || []).forEach(([x, y]) => { const p = t % 24; if (p < 12) a.set(x, y + Math.floor(p / 4), '#c8e0f4'); });
  };
  ANIM['retrouvailles'] = animRetrouvailles;
  ANIM['retrouvailles-seule'] = animRetrouvailles;

  /* --- le dernier tableau : Adel et Alexandra sur le chemin de ronde de Vermillon, au soleil couchant --- */
  function tableauFinal(g, gouverneure) {
    const e = LC.etat || {}, dr = e.drapeaux || {}, roy = !!dr.vermhen, proche = ((e.jauges || {}).alexandra || 0) >= 65;
    degrade(g, 0, 44, ['#1e2048', '#4a3a66', '#9a4a5a', '#e07a4a', '#f6b860']);
    for (let i = 0; i < 18; i++) g.set(hash(i, 21) % W, hash(i, 23) % 8, '#c8c8dc');
    for (let y = 30; y < 44; y++) for (let x = 182; x < 212; x++) { const d = Math.hypot(x - 197, (y - 40) * 1.1); if (d < 9) g.set(x, y, d < 6 ? '#fff4c8' : '#ffd890'); else if (d < 12 && BAYER[(y % 4) * 4 + (x % 4)] < 8) g.set(x, y, '#f8c878'); }
    // le pays au loin, déjà dans l'ombre : collines, plaine, la rivière qui prend le soleil
    for (let x = 0; x < W; x++) { const h = 40 + Math.round(Math.sin(x / 19) * 2 + Math.sin(x / 7) * 1); for (let y = h; y < 46; y++) g.set(x, y, '#4a3a5e'); }
    for (let y = 44; y < 64; y++) for (let x = 0; x < W; x++) g.set(x, y, melange('#5a4660', '#3a2e44', (y - 44) / 20));
    for (let y = 44; y < 64; y++) { const cx = 197 - (y - 44) * 3.2 + Math.sin(y / 3) * 6, w = 1 + (y - 44) * 0.25; for (let x = Math.round(cx - w); x <= Math.round(cx + w); x++) g.set(x, y, (x + y) % 3 ? '#f0a868' : '#f8d090'); }
    // les villes, les fermes et les routes, en points de lumière
    g.anims.villes = [];
    [[30, 50, 14, 5], [88, 47, 8, 3], [140, 54, 18, 6], [226, 49, 10, 3], [60, 58, 10, 4], [180, 60, 12, 4]].forEach(([cx, cy, rx, ry]) => {
      for (let k = 0; k < rx * ry / 2; k++) { const x = cx + (hash(k, cx) % (2 * rx)) - rx, y = cy + (hash(cy, k) % (2 * ry)) - ry; g.set(x, y, hash(x, y) % 3 ? '#f8d890' : '#ffeec0'); g.anims.villes.push([x, y]); }
    });
    for (let x = 0; x < W; x++) if (x % 3 === 0) g.set(x, 52 + Math.round(Math.sin(x / 40) * 3), '#c88a5a');
    for (let x = 6; x < W; x += 46) { g.rect(x, 41, 1, 6, '#2a2238'); g.rect(x - 2, 42, 5, 1, '#2a2238'); }
    // le parapet et les merlons, à contre-jour, la lumière sur les arêtes
    for (let y = 62; y < H; y++) for (let x = 0; x < W; x++) {
      const merlon = Math.floor((x + 8) / 24) % 2 === 0;
      if (y < 68 && !merlon) continue;
      const top = merlon ? 62 : 68, joint = (y - top) % 5 === 4 || (x + (Math.floor((y - top) / 5) % 2) * 6) % 12 === 11;
      g.set(x, y, y === top ? '#e8986a' : (joint ? '#1e1820' : (hash(x >> 2, y >> 2) % 3 ? '#3a3038' : '#433840')));
    }
    // les deux figures, de dos
    const ax = proche ? 110 : 98, lx = proche ? 140 : 152;
    const BORD = '#e89a6a';
    // Adel : la capote longue, la casquette ; gouverneure : col de fourrure et pattes d'épaule dorées
    const capote = gouverneure ? '#2e2c38' : '#3d4048', capoteS = gouverneure ? '#201e28' : '#2a2c34';
    for (let y = 31; y < H; y++) { const w = y < 34 ? 7 + (y - 31) : 10 + Math.floor((y - 34) / 9); for (let x = ax - w; x <= ax + w; x++) g.set(x, y, x >= ax + w - 1 ? BORD : (x < ax - w + 3 ? capoteS : ((x - ax) % 7 === 0 && y > 50 ? capoteS : capote))); }
    g.rect(ax - 1, 48, 3, 30, capoteS); g.rect(ax - 6, 50, 12, 2, capoteS); g.set(ax - 3, 50, '#8a8a80'); g.set(ax + 3, 50, '#8a8a80');
    if (gouverneure) { for (let x = ax - 7; x <= ax + 7; x++) g.rect(x, 30 + (Math.abs(x - ax) > 5 ? 1 : 0), 1, 3, hash(x, 30) % 2 ? '#5a5048' : '#6a6058'); g.rect(ax - 10, 33, 3, 1, '#d4af5a'); g.rect(ax + 8, 33, 3, 1, '#d4af5a'); }
    else { g.rect(ax - 10, 33, 3, 1, '#a8a8a0'); g.rect(ax + 8, 33, 3, 1, '#a8a8a0'); g.rect(ax + 6, 40, 1, 20, '#2a2218'); g.rect(ax + 5, 58, 5, 7, '#3a2a1e'); g.rect(ax + 5, 58, 5, 1, '#4a3a2a'); }
    g.rect(ax - 1, 30, 3, 2, '#b89482');                                                           // la nuque
    // le carré noir, coupé droit à la hauteur de la mâchoire
    for (let y = 20; y < 30; y++) {
      const w = y < 21 ? 3 : (y < 27 ? 4 : 5);
      for (let x = ax - w; x <= ax + w; x++) {
        const r = x - ax;
        let c = '#141220';
        if (r === w) c = BORD; else if (r === w - 1 && y > 22) c = '#5a3a44';
        else if (r <= -w + 1 && y > 23) c = '#0c0a12';
        else if ((r === -2 && y > 21 && y < 25) || (r === -1 && y > 22 && y < 26) || (r === 0 && y > 23 && y < 27)) c = '#2a3048';
        if (y === 29 && (x & 1)) c = '#1d2030';
        g.set(x, y, c);
      }
    }
    g.set(ax - 6, 27, '#c8a898');
    if (gouverneure) { g.rect(ax - 5, 18, 11, 3, '#2e2c38'); g.rect(ax - 4, 21, 9, 2, '#1a1a1a'); g.rect(ax - 4, 20, 9, 1, '#b8b8b0'); g.set(ax + 5, 18, BORD); }
    else { g.rect(ax - 4, 19, 9, 3, '#3d4048'); g.rect(ax - 4, 19, 9, 1, '#4e525c'); g.set(ax + 4, 19, BORD); }
    // Alexandra : la cape de la reine (vermillon, hermine) ou de la duchesse (vert, galon d'or), les cheveux bruns, la couronne
    const ay = 30, cape = roy ? '#9a1b1f' : '#2e4a3a', capeS = roy ? '#7a1418' : '#22382c';
    const capeW = y => y < ay + 8 ? 4 + Math.round((y - ay - 4) * 1.4) : 10 + Math.floor((y - ay - 8) / 7);
    for (let y = ay + 4; y < H; y++) { const w = capeW(y); for (let x = lx - w; x <= lx + w; x++) g.set(x, y, x >= lx + w - 1 ? BORD : (x < lx - w + 2 || ((x - lx + 40) % 7 === 0 && y > ay + 14) ? capeS : cape)); }
    if (roy) { g.rect(lx - 9, ay + 8, 19, 2, '#f4f0e8'); for (let x = lx - 9; x < lx + 10; x += 3) g.set(x, ay + 9, '#1a1a1a'); }
    else g.rect(lx - 9, ay + 8, 19, 1, '#d4af5a');
    if (roy) for (let x = lx - 18; x <= lx + 18; x++) for (let y = 76; y < H; y++) if (g.px[y][x] === cape || g.px[y][x] === capeS) g.set(x, y, (x + y) % 5 === 0 ? '#1a1a1a' : '#f4f0e8');
    else for (let x = lx - 18; x <= lx + 18; x++) if (g.px[77][x] === cape || g.px[77][x] === capeS) g.set(x, 77, '#d4af5a');
    const tilt = proche ? -1 : 0;
    ell2(g, lx + tilt, ay - 1, 4, 5, '#55392a');
    for (let y = ay - 2; y < ay + 22; y++) { const w = 4 + Math.min(2, Math.floor((y - ay) / 5)) + (Math.sin(y / 2.6) > 0.3 ? 1 : 0) - (y > ay + 18 ? y - ay - 18 : 0); for (let x = lx + tilt - w; x <= lx + tilt + w; x++) { const r = x - lx - tilt; g.set(x, y, r === w ? BORD : (Math.abs(r) > w - 1 ? '#6d4a31' : ((r + 9) % 3 === 0 && (y + r) % 4 < 2 ? '#7a5238' : '#4a3022'))); } }
    g.set(lx + tilt + 5, ay - 1, BORD);
    if (roy) { g.rect(lx + tilt - 4, ay - 6, 9, 2, '#d4af5a'); [-4, -2, 0, 2, 4].forEach(k => g.set(lx + tilt + k, ay - 7 - (k === 0 ? 1 : 0), '#e8c050')); g.set(lx + tilt, ay - 5, '#c8202a'); g.set(lx + tilt - 3, ay - 5, '#2e6ab0'); g.set(lx + tilt + 3, ay - 5, '#2e6ab0'); }
    else { g.rect(lx + tilt - 4, ay - 5, 9, 1, '#d4af5a'); [-3, 0, 3].forEach(k => g.set(lx + tilt + k, ay - 6, '#d4af5a')); }
    // les bras : main dans la main si Alexandra lui fait confiance, sinon chacune les siens le long du corps
    if (proche) {
      for (let x = ax + 8; x <= lx - 7; x++) { const y = 46 + Math.round(Math.abs(x - (ax + lx) / 2) * 0.35); g.rect(x, y, 1, 3, x < (ax + lx) / 2 ? capote : cape); }
      g.rect(Math.round((ax + lx) / 2) - 1, 47, 3, 2, '#e8c8b0');
    }
    g.anims.fin = { ax, lx, ay, cape, roy, proche };
    g.rect(232, 30, 1, 32, '#2a2228'); g.anims.drapeaux.push({ x0: 233, y0: 30, w: 10, h: 7 });
  }
  DECORS['final-gouverneure'] = g => tableauFinal(g, true);
  DECORS['final-commandante'] = g => tableauFinal(g, false);
  const animFinal = (a, t, an) => {
    lueur(a, t, 176, 22, 44, 28, '255,200,130', 0.08, 0.04);
    (an.villes || []).forEach(([x, y], i) => { if ((t + i * 7) % 23 < 2) a.set(x, y, '#2a2238'); else if ((t + i * 5) % 31 === 0) a.set(x, y, '#ffffff'); });
    for (let k = 0; k < 4; k++) { const x = ((t * (0.6 + k * 0.2) + k * 70) % (W + 20)) - 10; a.set(x, 52 + Math.round(Math.sin(x / 40) * 3) - 1, k % 2 ? '#fff4c0' : '#ff8060'); }
    for (let k = 0; k < 10; k++) { const y = 46 + (k * 7) % 17; const x = 197 - (y - 44) * 3.2 + Math.sin(y / 3) * 6 + Math.sin(t / 3 + k) * 2; if ((t + k) % 6 < 3) a.set(x, y, '#fff4d0'); }
    oiseaux(a, t, 120, 24, '#2a2030');
    const f = an.fin; if (!f) return;
    // le vent dans la cape et dans les cheveux
    for (let y = 60; y < H; y++) { const w = 10 + Math.floor((y - f.ay - 8) / 7), dx = Math.round(Math.sin(t / 4 + y / 5) * 1.2); if (dx > 0) a.set(f.lx + w + dx, y, f.cape); }
    for (let k = 0; k < 4; k++) { const y = f.ay + 8 + k * 4, dx = Math.round(Math.sin(t / 3 + k) * 1.5); a.set(f.lx + 6 + Math.max(0, dx) + (f.proche ? -1 : 0), y, '#6d4a31'); }
    for (let y = 66; y < H; y++) { const dx = Math.round(Math.sin(t / 4 + y / 4)); if (dx > 0) a.set(f.ax + 11 + Math.floor((y - 34) / 9), y, '#2a2c34'); }
  };
  ANIM['final-gouverneure'] = animFinal;
  ANIM['final-commandante'] = animFinal;


  /* ================= route réformatrice, chapitres XIII à XV et épilogue ================= */
  // le château de Vermillon de loin, sur sa colline : donjon, courtines crénelées, la bannière
  function chateauLoin(g, x, base, P) {
    P = P || { m: '#7e7a78', o: '#5e5a5a', f: '#2a2628' };
    for (let k = 0; k < 70; k++) { const h = Math.round(10 * Math.sin(Math.PI * k / 70)); for (let y = base - h; y < base + 2; y++) g.set(x - 5 + k, y, hash(k, y) % 6 ? '#5a6a4a' : '#4e5e40'); }
    const b = base - 8;
    g.rect(x + 6, b - 12, 48, 12, P.m); for (let k = 0; k < 48; k += 4) g.rect(x + 6 + k, b - 14, 2, 2, P.m);
    g.rect(x + 22, b - 24, 14, 24, P.m); for (let k = 0; k < 14; k += 4) g.rect(x + 22 + k, b - 26, 2, 2, P.m);
    g.rect(x + 2, b - 18, 8, 18, P.m); g.rect(x + 50, b - 18, 8, 18, P.m);
    [[x + 2, 8], [x + 50, 8]].forEach(([xx, w]) => { for (let k = 0; k < w; k += 3) g.rect(xx + k, b - 20, 2, 2, P.m); });
    for (let y = b - 24; y < b; y++) { g.set(x + 35, y, P.o); g.set(x + 9, y, P.o); g.set(x + 57, y, P.o); }
    [[x + 27, b - 19], [x + 31, b - 19], [x + 14, b - 7], [x + 42, b - 7], [x + 5, b - 12], [x + 53, b - 12]].forEach(([xx, yy]) => g.rect(xx, yy, 1, 2, P.f));
    g.rect(x + 27, b - 5, 4, 5, P.f);
    g.rect(x + 29, b - 34, 1, 10, '#3a3230');
    return { mx: x + 30, my: b - 34 };
  }
  // une tour de forage en bois, avec son balancier
  function derrick(g, x, base, h) {
    for (let k = 0; k < h; k++) { const e = Math.round(4 * (1 - k / h)) + 1; g.set(x - e, base - k, '#4a3a2a'); g.set(x + e, base - k, '#4a3a2a'); if (k % 5 === 0) g.rect(x - e, base - k, 2 * e + 1, 1, '#5a4a36'); }
    g.rect(x - 1, base - h - 1, 3, 1, '#3a2a1e');
  }
  function cuve(g, x, base, w, h, c) { g.rect(x, base - h, w, h, c); g.rect(x, base - h, w, 1, melange(c, '#ffffff', 0.2)); g.rect(x + w - 2, base - h, 2, h, melange(c, '#000000', 0.2)); }
  // le Fieseler à deux places de l'épilogue : aile haute, long train, vu de profil, vers la gauche
  function storch(a, x, y) {
    x = Math.round(x); y = Math.round(y);
    a.rect(x - 2, y - 4, 26, 1, '#6a7a5a'); a.rect(x, y - 3, 22, 1, '#56664a');                       // l'aile haute
    a.rect(x + 2, y - 2, 18, 3, '#7a8a66'); a.rect(x + 3, y - 2, 6, 2, '#a8c0cc');                     // le fuselage, la verrière
    a.rect(x + 20, y - 1, 8, 1, '#6a7a5a'); a.rect(x + 26, y - 4, 2, 4, '#6a7a5a');                     // la queue
    a.rect(x, y - 1, 2, 2, '#d4b030'); a.set(x - 1, y - 2, '#8a8a8a'); a.set(x - 1, y + 1, '#8a8a8a');   // le nez, l'hélice
    a.set(x + 5, y + 2, '#2a2a2a'); a.set(x + 4, y + 3, '#1a1a1a'); a.set(x + 12, y + 2, '#2a2a2a'); a.set(x + 13, y + 3, '#1a1a1a');
    a.set(x + 14, y - 1, '#101010'); a.set(x + 13, y - 1, '#eeeeee'); a.set(x + 15, y - 1, '#eeeeee');
  }

  /* --- le pré sous le château : la tente-hangar, le 109, les fûts jaunes, la manche à air --- */
  DECORS['pre-vermillon'] = function (g) {
    degrade(g, 0, 34, ['#9aaabc', '#b4c0cc', '#d0d4d4']);
    montagnes(g, 30, 7, '#7a8490', '#6e7884', 0, 12);
    for (let y = 30; y < 40; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#6e7a5e' : '#647052');
    const c = chateauLoin(g, 8, 40);
    g.anims.mat = c;
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) { const givre = hash(x, y) % 29 === 0; g.set(x, y, givre ? '#c8ccc4' : (y > 60 ? (hash(x >> 2, y) % 3 ? '#6a7656' : '#5e6a4c') : (hash(x, y) % 4 ? '#77845e' : '#6c7854'))); }
    // la rivière, à droite, et ses saules
    for (let y = 40; y < H; y++) { const xr = 236 + Math.round(Math.sin(y / 7) * 3) + (y - 40) / 4; for (let x = Math.round(xr); x < W; x++) g.set(x, y, (x + y) % 5 ? '#5a6e7e' : '#7a8e9e'); }
    [[230, 44], [246, 42]].forEach(([x, b]) => souche(g, x, b, 10, '#4a4034'));
    // la piste roulée : deux traces plus claires
    for (let x = 60; x < 228; x++) { if (hash(x, 1) % 5) g.set(x, 64, '#8a9670'); if (hash(x, 2) % 5) g.set(x, 67, '#8a9670'); }
    // la manche à air
    g.rect(84, 44, 1, 14, '#3a3a3a'); g.anims.manche = [85, 44];
    // la grange et la tente-hangar
    g.rect(196, 36, 30, 16, '#7a5a3e'); for (let x = 196; x < 226; x += 3) g.rect(x, 36, 1, 16, '#6a4a32');
    for (let k = 0; k < 8; k++) g.rect(194 + k, 35 - k, 34 - 2 * k, 1, k % 2 ? '#5a4a40' : '#4e4038');
    for (let y = 0; y < 18; y++) { const hw = Math.round(6 + y * 1.2); for (let x = -hw; x <= hw; x++) g.set(172 + x, 38 + y, x < -hw + 2 ? '#9a9478' : (x > 0 ? '#b8b294' : '#aaa486')); }
    g.rect(166, 46, 12, 10, '#2a2620'); g.rect(171, 31, 1, 7, '#3a3226');
    bf109(g, 98, 70);
    // les fûts d'essence, peints en jaune, sous une bâche
    for (let k = 0; k < 9; k++) { const x = 140 + (k % 5) * 5 + (k > 4 ? 2 : 0), b = k > 4 ? 66 : 70; g.rect(x, b - 5, 4, 5, '#c8a030'); g.rect(x, b - 5, 4, 1, '#e0c050'); g.rect(x, b - 3, 4, 1, '#8a6a20'); }
    for (let x = 138; x < 166; x++) g.set(x, 60 + Math.round(Math.abs(x - 152) / 7), '#4a5240');
    // l'échelle, la caisse à outils, le mécanicien
    g.rect(118, 56, 1, 13, '#6a6a6a'); g.rect(122, 56, 1, 13, '#6a6a6a'); for (let y = 58; y < 69; y += 3) g.rect(118, y, 5, 1, '#6a6a6a');
    caisses(g, 126, 76, 2);
    bonhomme(g, 112, 72, 8, { u: '#5a5a52', c: '#3a3a34', p: '#c8a890', d: '#3a3a34' }, 0, false);
    // la clôture des vaches, au fond
    poteaux(g, 60, 150, 47, 4, 10);
  };
  ANIM['pre-vermillon'] = (a, t, an) => {
    nuages(a, t, 3, 4, '#e4e8ec', 0.25);
    oiseaux(a, t, 150, 16, '#2a2a30');
    const m = an.mat; if (m) fanion(a, t, m.mx + 1, m.my, 6, 4, VERM.c1, VERM.c2, 0);
    fumee(a, t, 40, 7, 9, ['#c8ccd0', '#b0b4b8']);
    // la manche à air, gonflée par le vent d'ouest
    const [mx, my] = an.manche || [85, 44];
    for (let k = 0; k < 7; k++) { const dy = Math.round(Math.sin(t / 3 + k / 2) * (k / 7) * 1.5); a.set(mx + k, my + 1 + dy, k % 2 ? '#e8e4dc' : '#e86a2a'); if (k < 5) a.set(mx + k, my + 2 + dy, k % 2 ? '#d8d4cc' : '#c85a22'); }
    // les enfants qui regardent par la fente de la tente
    if ((t >> 4) % 3) { enfant(a, 182, 58, 6, '#4a3020', '#6a5a7a', 0, false); enfant(a, 186, 58, 5, '#c89a50', '#8a4a3a', 0, false); }
    // le givre qui scintille, le vent dans l'herbe
    for (let k = 0; k < 6; k++) { const x = (hash(k, t >> 3) % 220) + 10, y = 46 + hash(k, 7) % 30; if ((t + k * 3) % 9 === 0) a.set(x, y, '#f4f8fc'); }
    particules(a, t, 8, ['#e8ecf0'], -0.6, 0.4, 0, 60);
  };

  /* --- en vol : le 109 au-dessus d'Argoos, le pays qui défile en dessous --- */
  DECORS['ciel-vol'] = function (g) {
    degrade(g, 0, 36, ['#3e5a86', '#5a78a4', '#88a2c4', '#b8c8d8']);
    // une bande de pays, deux fois la largeur de l'écran, que l'animation fait défiler
    const L = 2 * W, bande = [];
    for (let y = 0; y < 44; y++) {
      const row = []; const prof = y / 44;
      for (let x = 0; x < L; x++) {
        const cx = Math.floor(x / (10 + prof * 10)), cy = Math.floor(y / (3 + prof * 4));
        const champ = hash(cx, cy) % 6;
        let c = ['#6e8456', '#8a9a5e', '#a8a46a', '#5e744c', '#7a8a52', '#9a8a5a'][champ];
        if (prof < 0.25) c = melange(c, '#9aaac0', 0.55 - prof * 2);
        const riv = 20 + Math.sin(x / 37) * 8 + Math.sin(x / 13) * 2;
        if (Math.abs(y - riv) < 0.8 + prof) c = '#7aa0c0';
        if (Math.abs(y - (8 + x / 40 % 30)) < 0.5 && prof > 0.2) c = '#c8bca0';
        if (hash(x >> 2, y >> 1) % 47 === 0 && prof > 0.3) c = '#3e5a3a';
        if (hash(x >> 3, y >> 2) % 151 === 0 && prof > 0.4) c = '#a85a40';
        row.push(c);
      }
      bande.push(row);
    }
    g.anims.bande = bande;
    for (let y = 0; y < 44; y++) for (let x = 0; x < W; x++) g.set(x, 36 + y, bande[y][x]);
  };
  ANIM['ciel-vol'] = (a, t, an) => {
    const b = an.bande; if (b) {
      for (let y = 0; y < 44; y++) { const v = 0.6 + y / 20, off = Math.floor(t * v) % (2 * W); const r = b[y]; let x0 = 0, c0 = r[off % (2 * W)]; for (let x = 1; x <= W; x++) { const c = x < W ? r[(x + off) % (2 * W)] : null; if (c !== c0) { a.rect(x0, 36 + y, x - x0, 1, c0); x0 = x; c0 = c; } } }
    }
    // les nuages, au-dessus et en dessous
    nuages(a, t * 3, 30, 5, '#f4f6f8', 0.9);
    nuages(a, t * 2, 4, 3, '#e8ecf0', 0.5);
    // le 109, qui tangue un peu
    const y = 34 + Math.round(Math.sin(t / 7) * 1.5), x = 98;
    bf109(a, x, y, true);
    for (let k = -9; k <= 3; k++) if ((k + t) % 2) a.set(x - 5, y - 6 + k, '#9a9a9a');
    for (let k = 0; k < 4; k++) if ((t + k) % 3) a.set(x + 60 + k * 3, y - 9 + (k % 2), 'rgba(255,255,255,0.4)');
  };

  /* --- le portail éteint, la nuit du 9 avril --- */
  DECORS['portail-eteint'] = function (g) {
    degrade(g, 0, 36, ['#0e1220', '#1a2032', '#2a3044']);
    for (let i = 0; i < 40; i++) g.set(hash(i, 9) % W, hash(i, 4) % 24, i % 5 ? '#8a90a4' : '#d8dce8');
    for (let x = 0; x < W; x++) { const h = 26 + Math.round(Math.abs(Math.sin(x / 30)) * 8 + Math.sin(x / 9) * 2); for (let y = h; y < 40; y++) g.set(x, y, '#1e2230'); }
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#22281e' : '#2a3024');
    const pts = [[96, 6], [132, 2], [164, 10], [170, 36], [158, 62], [118, 66], [92, 52], [88, 24]];
    const dedans = (x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
    for (let y = 0; y < 70; y++) for (let x = 84; x < 174; x++) if (dedans(x + 0.5, y + 0.5)) { const n = Math.sin(x / 9 + y / 11); g.set(x, y, n > 0.6 ? '#4a4e58' : n > -0.2 ? '#3c4048' : '#30333a'); }
    for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= n; k++) g.set(Math.round(x0 + (x1 - x0) * k / n), Math.round(y0 + (y1 - y0) * k / n), '#5a606c'); }
    [[[110, 20], [126, 34], [120, 50]], [[140, 14], [134, 30], [150, 44]]].forEach(l => { for (let s = 0; s < l.length - 1; s++) { const [x0, y0] = l[s], [x1, y1] = l[s + 1]; for (let k = 0; k <= 16; k++) g.set(Math.round(x0 + (x1 - x0) * k / 16), Math.round(y0 + (y1 - y0) * k / 16), '#6a707c'); } });
    g.rect(20, 34, 44, 30, '#4a4844'); g.rect(18, 32, 48, 3, '#34322e'); g.rect(30, 42, 10, 6, '#121214'); g.rect(44, 42, 10, 6, '#c8a860');
    g.rect(210, 14, 10, 50, '#46443e'); g.rect(204, 8, 22, 8, '#34322e'); g.rect(208, 10, 14, 4, '#c8a860');
    sacs(g, 70, 84, 72, 2); sacs(g, 176, 196, 72, 2);
    // la compagnie, en ligne, et Vahl sur sa caisse
    for (let k = 0; k < 14; k++) bonhomme(g, 30 + k * 4 + (k > 6 ? 130 : 0), 74, 7, PCOL, 0, true);
    g.rect(124, 72, 8, 5, '#5a5236'); g.rect(124, 72, 8, 1, '#6a6244'); bonhomme(g, 127, 72, 8, { u: '#3a3e44', c: '#2a2a30', p: '#c8a890', d: '#2a2a30' }, 0, false);
    [[76, 62], [180, 62]].forEach(([x, y]) => { g.rect(x, y - 6, 2, 8, '#2a2a2a'); g.rect(x - 2, y - 9, 6, 3, '#3a3a3a'); });
    g.anims.proj = [[77, 53], [181, 53]];
  };
  ANIM['portail-eteint'] = (a, t, an) => {
    // les projecteurs qui balaient le miroir mort, les bombardes de Romen sur les collines du nord
    (an.proj || []).forEach(([x, y], i) => {
      const ang = -Math.PI / 2 + Math.sin(t / 14 + i * 2) * 0.7;
      for (let k = 4; k < 60; k++) { const xx = x + Math.cos(ang) * k, yy = y + Math.sin(ang) * k; for (let w = -1; w <= 1; w++) if (yy >= 0) a.set(xx + w, yy, 'rgba(230,230,200,' + (0.18 - k * 0.0025).toFixed(3) + ')'); }
      a.set(x, y, '#fffbe0');
    });
    [[24, 30, 0], [230, 28, 17], [60, 32, 33]].forEach(([x, y, d]) => { const p = (t + d) % 48; if (p < 2) { ell2(a, x, y, 3, 1, p ? '#ff9a40' : '#fff0b0'); a.rect(0, 0, W, 40, 'rgba(255,200,140,0.05)'); } });
    lueur(a, t, 120, 66, 16, 10, '255,220,150', 0.05, 0.03);
    particules(a, t, 6, ['#c8ccd4'], -0.2, 0.3, 0, 70);
  };

  /* --- Vermillon assiégé : le château, le gisement, le camp de Ferrand, ses tranchées en zigzag --- */
  DECORS['vermillon-siege'] = function (g) {
    degrade(g, 0, 32, ['#5a5e6a', '#7a7a80', '#9a9086']);
    montagnes(g, 26, 6, '#5e6470', '#545a66', 0, 30);
    for (let y = 26; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? (y < 44 ? '#5e6a4a' : '#66704e') : '#565e42');
    const c = chateauLoin(g, 4, 42); g.anims.mat = c;
    // le gisement : tours de forage, cuves, clôture
    [[94, 44, 16], [109, 46, 14], [124, 44, 18], [140, 46, 14], [155, 44, 16], [170, 46, 14]].forEach(([x, b, h]) => derrick(g, x, b, h));
    cuve(g, 98, 52, 9, 6, '#6a6e72'); cuve(g, 128, 53, 10, 7, '#5e6266'); cuve(g, 174, 52, 7, 5, '#6a6e72');
    for (let x = 88; x < 182; x += 3) g.rect(x, 52, 1, 3, '#3a3630');
    for (let x = 88; x < 182; x++) g.set(x, 53, '#4a4640');
    // les tranchées de Germie, en zigzag, qui montent vers la clôture
    for (let k = 0; k < 120; k++) { const x = 60 + k, y = 70 - Math.round(k / 12) + ((k >> 3) % 2 ? (k & 7) : 7 - (k & 7)) * 0.6; g.rect(x, Math.round(y), 1, 2, '#3a3024'); g.set(x, Math.round(y) - 1, '#7a6a4e'); }
    // le camp de Ferrand, au premier plan à droite
    [[196, 70, 14, 9], [214, 66, 12, 8], [232, 71, 14, 10], [248, 64, 10, 7], [186, 62, 10, 6]].forEach(([x, b, w, h]) => tente(g, x, b, w, h, '#c8c0a8', '#9a927a'));
    g.anims.banniere = [[204, 50], [240, 46], [180, 50]];
    [[204, 50], [240, 46], [180, 50]].forEach(([x, y]) => g.rect(x, y, 1, 18, '#3a2a1c'));
    // les tubes sur fourches, les arquebusiers
    for (let k = 0; k < 6; k++) { const x = 70 + k * 18, b = 76 - (k % 2); bonhomme(g, x, b, 6, PVER, 0, false); g.rect(x - 4, b - 6, 5, 1, '#6a5a3a'); g.set(x - 4, b - 5, '#4a3a2a'); }
  };
  ANIM['vermillon-siege'] = (a, t, an) => {
    const m = an.mat; if (m) fanion(a, t, m.mx + 1, m.my, 6, 4, VERM.c1, VERM.c2, 0);
    (an.banniere || []).forEach(([x, y], i) => fanion(a, t, x + 1, y, 7, 5, '#2e6a3e', '#1e4a2a', i));
    // un puits qui brûle, une cuve qui fume
    flammes(a, t, 124, 44, 8, 14, 3); fumeeLourde(a, t, 128, 30, 26, 6, FUMEE, -0.7, 1);
    fumeeLourde(a, t, 170, 46, 16, 4, FUMEE, -0.6, 0.8);
    // les coups de tube : une bouffée blanche
    for (let k = 0; k < 6; k++) { const p = (t + k * 9) % 40; if (p < 6) { const x = 66 + k * 18, y = 69 - (k % 2); for (let j = 0; j < 6; j++) a.set(x - 5 - p - (hash(j, p) % 3), y - (hash(p, j) % 3), FUMEE_C[j % 4]); if (p === 0) a.set(x - 5, y, '#fff0b0'); } }
    // les mitrailleuses du réservoir
    tracantes(a, t, 140, 50, 110, 68, 30, 8, 0); tracantes(a, t, 102, 48, 80, 70, 37, 6, 11);
    particules(a, t, 8, ['#b8a890', '#8a7a64'], -0.3, -0.4, 10, 60, 90, 180);
  };

  /* --- le champ au nord de Malbec : le 109 sur le ventre, la ferme au toit rouge, les bœufs --- */
  DECORS['champ-avion'] = function (g) {
    degrade(g, 0, 40, ['#0e1424', '#1a2236', '#2e3448', '#4a4a5a']);
    for (let i = 0; i < 50; i++) g.set(hash(i, 2) % W, hash(i, 8) % 28, i % 4 ? '#7a8098' : '#e8ecf4');
    ell2(g, 210, 10, 4, 4, '#e8e4d0'); ell2(g, 211, 9, 3, 3, '#f4f0e0');
    for (let x = 0; x < W; x++) { const h = 36 + Math.round(Math.sin(x / 40) * 2); for (let y = h; y < 42; y++) g.set(x, y, '#1a2018'); }
    // les sillons, qui fuient vers la ferme
    for (let y = 42; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, ((x + (y - 42) * 2) >> 2) % 2 ? '#2a2620' : '#342e26');
    // la ferme au toit rouge et sa grange
    g.rect(196, 30, 34, 12, '#5a5450'); for (let k = 0; k < 9; k++) g.rect(194 + k, 29 - k, 38 - 2 * k, 1, k % 2 ? '#6a2a22' : '#5a2218');
    g.rect(204, 34, 3, 3, '#c89a50'); g.rect(220, 35, 4, 7, '#1a1612'); g.anims.fen = [204, 34];
    g.rect(234, 33, 20, 9, '#3e3428'); for (let k = 0; k < 5; k++) g.rect(233 + k, 32 - k, 22 - 2 * k, 1, '#2e2620');
    // le 109 sur le ventre, un peu de travers, l'hélice tordue
    bf109(g, 70, 71, true);
    for (let x = 64; x < 132; x++) g.set(x, 67 + (x % 3 === 0 ? 1 : 0), '#4a3e30');
    g.rect(64, 58, 1, 5, '#2a2a2a'); g.set(63, 57, '#2a2a2a'); g.set(65, 64, '#2a2a2a'); g.set(66, 65, '#2a2a2a');
    for (let k = 0; k < 10; k++) g.set(132 + k * 2, 66 - k % 2, '#4a3e30');
    // les quatre bœufs, déjà sous le joug, et le petit vacher
    [[150, 70], [162, 70], [150, 76], [162, 76]].forEach(([x, b]) => { g.rect(x, b - 5, 9, 4, '#6a5a48'); g.rect(x - 2, b - 6, 3, 3, '#5a4a3a'); g.set(x - 3, b - 7, '#c8c0a8'); g.rect(x + 1, b - 1, 1, 2, '#4a3a2a'); g.rect(x + 7, b - 1, 1, 2, '#4a3a2a'); });
    g.rect(147, 66, 1, 12, '#5a4030');
    enfant(g, 142, 76, 7, '#3a2a1a', '#5a4a3a', 0, false);
    // les soldats, un genou à terre, et la charrette de la caisse sept
    bonhomme(g, 120, 76, 8, PCOL, 0, true); bonhomme(g, 104, 78, 8, PCOL, 0, true); bonhomme(g, 182, 72, 7, PCOL, 0, true);
    g.rect(28, 66, 18, 6, '#5a4630'); g.rect(30, 62, 10, 4, '#6a5a3e'); ell2(g, 32, 73, 3, 3, '#2a2016'); ell2(g, 44, 73, 3, 3, '#2a2016');
    g.anims.lanterne = [124, 66];
  };
  ANIM['champ-avion'] = (a, t, an) => {
    for (let k = 0; k < 8; k++) if ((t + k * 7) % 25 === 0) a.set(hash(k, 3) % W, hash(k, 6) % 26, '#ffffff');
    const [lx, ly] = an.lanterne || [124, 66]; lueur(a, t, lx - 14, ly - 10, 28, 20, '255,190,110', 0.12, 0.05); a.set(lx, ly, '#ffd080'); a.set(lx, ly + 1, '#c89a50');
    const [fx, fy] = an.fen || [204, 34]; if ((t >> 3) % 5) a.rect(fx, fy, 3, 3, '#e8b060');
    // la queue des bœufs, le souffle
    [[159, 67], [171, 67]].forEach(([x, y], i) => a.set(x + ((t + i * 3) % 6 < 3 ? 1 : 0), y + 1, '#3a2e24'));
    if (t % 10 < 4) [[147, 65], [159, 65]].forEach(([x, y]) => a.set(x - 1 - (t % 10 >> 1), y, 'rgba(220,220,230,0.5)'));
  };

  /* --- Trières assiégée, vue des collines du sud --- */
  DECORS['trieres-siege'] = function (g) {
    degrade(g, 0, 30, ['#4a4c58', '#6a6668', '#8a7a6a']);
    bancFumee(g, 16, 5, '#5a5458', '#4e4a50', 7);
    // la ville, à l'horizon : remparts, toits, la cheminée de l'usine, la tour du portail
    for (let x = 40; x < 216; x++) { const h = 22 + (hash(x >> 2, 1) % 5); for (let y = h; y < 32; y++) g.set(x, y, (x >> 2) % 3 ? '#4a4648' : '#545052'); }
    g.rect(44, 28, 168, 5, '#6a665e'); for (let x = 44; x < 212; x += 4) g.rect(x, 27, 2, 1, '#6a665e');
    g.rect(150, 10, 4, 18, '#3e3a3a'); g.rect(186, 6, 8, 22, '#5a5650'); g.rect(184, 4, 12, 3, '#3a3634'); g.anims.tour = [190, 5];
    // la brèche future et la mine : le monticule devant le rempart est
    ell2(g, 196, 36, 8, 3, '#6a5638'); ell2(g, 196, 35, 5, 2, '#7a6644');
    // les lignes de Romen : fossé, palissade, camps carrés, tours roulantes
    for (let x = 0; x < W; x++) { g.set(x, 40, '#3a3226'); if (x % 3 === 0) g.rect(x, 37, 1, 3, '#5a4630'); }
    for (let i = 0; i < 9; i++) { const x0 = 8 + i * 28, y0 = 42 + (i % 2) * 3; for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) tente(g, x0 + k * 4, y0 + 4 + r * 3, 3, 3, i % 3 ? '#b8a890' : '#a8382e', '#8a2a24'); }
    [[70, 40], [130, 40], [200, 41]].forEach(([x, b]) => { g.rect(x, b - 14, 8, 14, '#6a5032'); for (let y = b - 14; y < b; y += 3) g.rect(x, y, 8, 1, '#4a3622'); g.rect(x - 1, b - 15, 10, 1, '#3a2a1a'); });
    g.anims.romen = [[40, 46], [110, 44], [170, 47], [236, 45]];
    [[40, 46], [110, 44], [170, 47], [236, 45]].forEach(([x, y]) => g.rect(x, y, 1, 10, '#3a2a1a'));
    // la colline du premier plan, et la colonne qui regarde
    for (let x = 0; x < W; x++) { const h = 60 + Math.round(Math.sin(x / 50) * 4 + Math.sin(x / 13)); for (let y = h; y < H; y++) g.set(x, y, hash(x, y) % 4 ? '#3e4630' : '#363e2a'); }
    for (let k = 0; k < 9; k++) bonhomme(g, 24 + k * 9, 62 + Math.round(Math.sin((24 + k * 9) / 50) * 4), 9, k % 3 ? PCOL : { u: '#5a4a3a', c: '#3a2e24', p: '#c8a890', d: '#2a2218' }, 0, k % 2 === 0);
    cheval(g, 120, 66, '#4a3a2a', 0, { u: '#2e3a3e', c: '#1a1a1e' });
  };
  ANIM['trieres-siege'] = (a, t, an) => {
    (an.romen || []).forEach(([x, y], i) => fanion(a, t, x + 1, y, 5, 4, '#a8202a', '#7a1418', i));
    const [tx, ty] = an.tour || [190, 5]; if (t % 16 < 12) { a.set(tx, ty, '#e8f0ff'); a.set(tx - 1, ty, '#b8c8e8'); }
    drapeauColonie((x, y, c) => a.set(x, y, c), tx - 2, ty - 8, 6, 4, t, true);
    // les bombardes, les incendies dans la ville, la fumée
    [[60, 44, 0], [140, 43, 13], [220, 45, 29]].forEach(([x, y, d]) => coupCanon(a, t, x, y, 42, d, 1));
    flammes(a, t, 98, 26, 5, 6, 1); flammes(a, t, 160, 25, 4, 5, 8);
    fumeeLourde(a, t, 100, 20, 18, 5, FUMEE, -0.5, 0.8); fumeeLourde(a, t, 162, 20, 14, 4, FUMEE, -0.5, 0.7);
    tracantes(a, t, 120, 28, 140, 42, 40, 7, 5); tracantes(a, t, 190, 27, 200, 40, 33, 6, 21);
    oiseaux(a, t, 140, 12, '#2a2626');
  };

  /* --- le portail qui s'ouvre sur la plaine des morts : les chars, les hommes en noir, la voiture --- */
  DECORS['portail-purge'] = function (g) {
    degrade(g, 0, 36, ['#2a2e3a', '#3e4250', '#5a5e6a']);
    for (let x = 0; x < W; x++) { const h = 24 + Math.round(Math.abs(Math.sin(x / 30)) * 8); for (let y = h; y < 40; y++) g.set(x, y, '#3a3e48'); }
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#3a3c34' : '#44463c');
    // le miroir, éblouissant
    const pts = [[96, 6], [132, 2], [164, 10], [170, 36], [158, 62], [118, 66], [92, 52], [88, 24]];
    const dedans = (x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
    for (let y = 0; y < 70; y++) for (let x = 84; x < 174; x++) if (dedans(x + 0.5, y + 0.5)) {
      const bord = !dedans(x - 1.5, y + 0.5) || !dedans(x + 2.5, y + 0.5) || !dedans(x + 0.5, y - 1.5) || !dedans(x + 0.5, y + 2.5);
      const bord2 = !dedans(x - 3.5, y + 0.5) || !dedans(x + 4.5, y + 0.5) || !dedans(x + 0.5, y - 3.5) || !dedans(x + 0.5, y + 4.5);
      g.set(x, y, bord ? (hash(x, y) % 3 ? '#9ab0d0' : '#c8d8f0') : bord2 ? '#dce8fa' : hash(x, y) % 7 ? '#ffffff' : '#eef4ff');
    }
    // les arêtes et les fissures du miroir
    [[96, 6, 118, 30], [132, 2, 128, 24], [164, 10, 140, 34], [92, 52, 116, 40], [158, 62, 138, 46]].forEach(([x0, y0, x1, y1]) => { for (let k = 0; k <= 20; k++) { const x = Math.round(x0 + (x1 - x0) * k / 20), y = Math.round(y0 + (y1 - y0) * k / 20); if (dedans(x + 0.5, y + 0.5)) g.set(x, y, '#d0dcf0'); } });
    // le béton, les sacs crevés, les morts
    g.rect(20, 34, 44, 30, '#5e5a54'); g.rect(18, 32, 48, 3, '#3e3a34'); g.rect(30, 42, 10, 6, '#121214');
    g.rect(210, 14, 10, 50, '#5a5650'); g.rect(204, 8, 22, 8, '#3e3a34');
    sacs(g, 6, 40, 74, 2); sacs(g, 214, 252, 74, 2);
    [[52, 70], [74, 76], [186, 72], [232, 78], [12, 78]].forEach(([x, b], i) => gisant(g, x, b, i % 2 ? PCOL : PROM));
    // les chars qui sortent de la lumière, et la voiture noire
    panzer4(g, 150, 70);
    g.rect(110, 64, 22, 6, '#141416'); g.rect(114, 60, 12, 4, '#1a1a1e'); g.rect(116, 61, 4, 2, '#5a6470'); ell2(g, 114, 70, 2, 2, '#060606'); ell2(g, 128, 70, 2, 2, '#060606');
    // la silhouette à la portière : une casquette, l'ombre de la visière
    g.rect(106, 58, 3, 12, '#101012'); g.rect(105, 56, 5, 2, '#101012'); g.rect(104, 57, 7, 1, '#08080a'); g.set(107, 58, '#2a2a2e');
    // les hommes en noir, au garde-à-vous, en deux rangs
    for (let k = 0; k < 10; k++) { bonhomme(g, 30 + k * 6, 66, 8, { u: '#141418', c: '#0c0c10', p: '#b8a890', d: '#0c0c10' }, 0, true); bonhomme(g, 184 + (k % 5) * 6, 64 + (k > 4 ? 4 : 0), 8, { u: '#141418', c: '#0c0c10', p: '#b8a890', d: '#0c0c10' }, 0, true); }
  };
  ANIM['portail-purge'] = (a, t) => {
    // la lumière qui déborde du miroir, et ses rayons sur la plaine
    lueur(a, t, 60, 0, 140, 80, '255,255,240', 0.14, 0.06);
    for (let k = 0; k < 9; k++) { const ang = Math.PI * (0.1 + k * 0.1) + Math.sin(t / 9 + k) * 0.03; for (let r = 36; r < 120; r += 2) { const x = 130 + Math.cos(ang) * r, y = 34 + Math.sin(ang) * r * 0.5; if (y < H && (r + t) % 6 < 4) a.set(x, y, 'rgba(255,255,230,' + (0.22 - r * 0.0016).toFixed(3) + ')'); } }
    for (let k = 0; k < 12; k++) if ((t + k * 5) % 7 === 0) a.set(88 + hash(k, t >> 2) % 84, 4 + hash(t >> 2, k) % 60, '#d8e8ff');
    particules(a, t, 14, ['#d8d0c0', '#a8a090'], 0.3, -0.2, 50, 80);
  };

  /* --- Trières en paix, l'automne : la ville basse qu'on rebâtit, l'école dans un hangar, le monument de bois --- */
  DECORS['trieres-paix'] = function (g) {
    degrade(g, 0, 34, ['#7a94b8', '#a4b8cc', '#d8d4c4']);
    for (let x = 0; x < W; x++) { const h = 26 + Math.round(Math.sin(x / 40) * 2); for (let y = h; y < 34; y++) g.set(x, y, '#8a9478'); }
    // la ville haute derrière, grise dans la brume, et le mur d'enceinte
    for (let x = 0; x < W; x++) { const h = 30 + (hash(x >> 3, 7) % 6); for (let y = h; y < 54; y++) g.set(x, y, y < 46 ? '#a8a49a' : '#9a968c'); if (hash(x >> 3, 7) % 3 === 0 && x % 8 === 3) g.set(x, h + 3, '#6a6e78'); }
    for (let x = 0; x < W; x++) g.set(x, 46, '#88847a');
    g.rect(214, 6, 8, 28, '#7a766c'); g.rect(212, 4, 12, 3, '#5a564e'); g.anims.drap = [218, 0];
    // les maisons : neuves, en réparation, avec échafaudages
    [[4, 54, 30, 22, '#d8ccb4', '#8a4a32'], [38, 54, 24, 18, '#c8bca4', '#7a3e2a'], [66, 54, 28, 24, '#e0d4bc', '#9a523a'], [168, 54, 26, 20, '#d0c4ac', '#8a4a32'], [198, 54, 28, 22, '#c4b8a0', '#7a4430'], [230, 54, 26, 18, '#dcd0b8', '#8a4a32']].forEach(([x, b, w, h, m, t], i) => {
      maisonColon(g, x, b, w, h, t, m, '#4a5a6a');
      if (i === 1 || i === 4) { for (let y = b - h - 2; y < b; y += 4) g.rect(x - 2, y, w + 4, 1, '#8a6a42'); g.rect(x - 2, b - h - 2, 1, h + 2, '#8a6a42'); g.rect(x + w + 1, b - h - 2, 1, h + 2, '#8a6a42'); }
    });
    // l'école dans un hangar, avec son tableau à la porte
    g.rect(100, 34, 62, 20, '#7a7a72'); for (let x = 100; x < 162; x += 4) g.rect(x, 34, 1, 20, '#6a6a62'); for (let k = 0; k < 6; k++) g.rect(98 + k, 33 - k, 66 - 2 * k, 1, '#5a5a56');
    g.rect(150, 26, 2, 7, '#3a3632');
    g.rect(122, 42, 18, 12, '#2a2622'); g.rect(104, 40, 14, 9, '#2e3a30'); for (let k = 0; k < 4; k++) g.rect(106, 42 + k * 2, 6 + (k * 3) % 5, 1, '#d8dcd0');
    // la place : les pavés, le monument de bois
    for (let y = 54; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, ((x >> 2) + (y >> 1)) % 2 ? '#8a8478' : '#7e786c');
    g.rect(86, 56, 6, 16, '#7a5a3a'); g.rect(84, 72, 10, 3, '#5a4a36'); g.rect(85, 54, 8, 2, '#6a4a2e'); for (let y = 58; y < 70; y += 2) g.rect(87, y, 4, 1, '#c8b890');
    // les pierres en tas, la charrette
    for (let k = 0; k < 14; k++) g.rect(170 + (k % 7) * 3, 70 - Math.floor(k / 7) * 2, 3, 2, PIERRES[k % 4]);
    g.rect(28, 66, 18, 5, '#6a5236'); ell2(g, 32, 72, 3, 3, '#3a2a1a'); ell2(g, 42, 72, 3, 3, '#3a2a1a');
  };
  ANIM['trieres-paix'] = (a, t, an) => {
    nuages(a, t, 4, 4, '#eef0f2', 0.2);
    const [dx, dy] = an.drap || [218, 0]; drapeauColonie((x, y, c) => a.set(x, y, c), dx, dy, 9, 5, t, true);
    fumee(a, t, 150, 25, 8, ['#d8d8d8', '#c4c4c4']);
    // les prisonniers de Romen qui portent des pierres, les passants, les enfants qui sortent de l'école
    for (let k = 0; k < 3; k++) { const x = 160 + ((t * 0.5 + k * 30) % 60); bonhomme(a, x, 72, 8, PROM, (t >> 1) % 3, false); a.rect(x - 1, 63, 3, 2, PIERRES[k]); }
    bonhomme(a, (t * 0.7) % (W + 20) - 10, 76, 9, PCOL, (t >> 1) % 3, false);
    bonhomme(a, W - (t * 0.5 + 80) % (W + 20), 78, 9, { u: '#6a4a3a', c: '#3a2a1e', p: '#c8a890', d: '#2a2018' }, (t >> 1) % 3, false);
    if ((t >> 5) % 2) for (let k = 0; k < 4; k++) enfant(a, 126 + k * 5 + ((t >> 1) % 3), 60 + (k % 2), 6, ['#4a3020', '#c89a50', '#2a2018', '#8a5a30'][k], ['#6a5a7a', '#8a4a3a', '#4a6a5a', '#7a6a4a'][k], t + k, true);
    oiseaux(a, t, 130, 12, '#3a3a40');
  };

  /* --- le lac de la Sorne, un an après : deux femmes dans l'herbe, l'avion de Brauer, ou un avion de bois --- */
  DECORS['lac-avion'] = function (g) {
    degrade(g, 0, 32, ['#6a8cc0', '#9ab4d4', '#e8d8b8', '#f0c890']);
    montagnes(g, 30, 10, '#6a7a8a', '#5e6e7e', 0, 70);
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 26) * 2); for (let y = h; y < 36; y++) g.set(x, y, hash(x, y) % 5 ? '#4e6a48' : '#445e40'); }
    // le lac, qui reflète le ciel
    for (let y = 36; y < 62; y++) for (let x = 0; x < W; x++) { const k = (y - 36) / 26; g.set(x, y, (x + y * 3) % 11 === 0 ? '#dcd8c8' : melange('#c8b898', '#5a7a9a', Math.min(1, k * 1.6))); }
    // la rive : herbe haute, deux saules, les deux femmes assises
    for (let y = 60; y < H; y++) for (let x = 0; x < W; x++) { const h = 60 + Math.round(Math.sin(x / 18) * 1.5); if (y >= h) g.set(x, y, hash(x, y) % 4 ? '#5e7a3e' : '#6a8646'); }
    arbre(g, 30, 64, 14, '#4a3a2a', ['#4a6a3a', '#5a7a44', '#3e5a32']); arbre(g, 236, 62, 12, '#4a3a2a', ['#4a6a3a', '#5a7a44', '#3e5a32']);
    // la duchesse, en robe, et l'autre
    g.rect(118, 68, 7, 6, '#7a1e26'); g.rect(119, 64, 5, 4, '#7a1e26'); g.rect(120, 61, 3, 3, '#e8c8b0'); g.rect(119, 60, 5, 2, '#6d4a31'); g.rect(124, 61, 1, 6, '#6d4a31');
    g.rect(130, 68, 7, 6, '#2e2c38'); g.rect(131, 64, 5, 4, '#2e2c38'); g.rect(132, 61, 3, 3, '#e8c8b0'); g.rect(131, 60, 5, 2, '#121019'); g.set(131, 62, '#121019'); g.set(135, 62, '#121019');
    g.rect(124, 73, 6, 2, '#d8d0b8'); g.set(126, 72, '#c89a50');
    // une barque, à l'autre bout
    g.rect(196, 46, 12, 2, '#5a3e28'); g.rect(198, 45, 8, 1, '#6a4a32');
    g.anims.brauer = !!(LC.etat && LC.etat.drapeaux && LC.etat.drapeaux.rf && LC.etat.drapeaux.rf.brauer !== 'mort');
  };
  ANIM['lac-avion'] = (a, t, an) => {
    for (let k = 0; k < 16; k++) { const x = (hash(k, 4) % W + t * 0.3) % W, y = 38 + hash(k, 9) % 22; if ((t + k) % 6 < 3) a.rect(x, y, 2 + k % 3, 1, '#f0e8d0'); }
    if (an.brauer) {
      const p = t % 260, x = W + 20 - p * 1.4, y = 14 + Math.sin(p / 20) * 3;
      storch(a, x, y);
      if (x > 0 && x < W) for (let k = 0; k < 26; k++) if ((k + t) % 3) a.set(x + k, 84 - y + 4, 'rgba(60,70,60,0.25)');
      // le bras qui fait signe
      if (x > 80 && x < 170 && (t >> 1) % 2) { a.set(124, 59, '#e8c8b0'); a.set(125, 58, '#e8c8b0'); }
    } else {
      // l'avion de bois du fils du meunier, au bout de sa corde
      const ang = t / 6, x = 70 + Math.cos(ang) * 22, y = 40 + Math.sin(ang) * 8;
      for (let k = 0; k <= 10; k++) a.set(56 + (x - 56) * k / 10, 66 + (y - 66) * k / 10, '#d8d0c0');
      a.rect(x - 3, y, 7, 1, '#b8a070'); a.rect(x - 1, y - 2, 1, 5, '#a88a5a'); a.set(x, y, '#101010');
      enfant(a, 56, 72, 8, '#3a2a1a', '#5a6a8a', 0, true);
    }
    oiseaux(a, t, 170, 20, '#3a3a40');
  };

  /* ================= v15.11 : plus de matière dans les décors de la route réformatrice =================
     Chaque décor garde son dessin de base ; on ajoute par-dessus le pays autour : le bourg, les bêtes, les gens, la guerre au loin. */
  function enrichir(nom, plus, anim) {
    const d0 = DECORS[nom], a0 = ANIM[nom];
    DECORS[nom] = g => { d0(g); plus(g); };
    if (anim) ANIM[nom] = (a, t, an) => { if (a0) a0(a, t, an); anim(a, t, an); };
  }
  function vache(g, x, base, c1, c2) {   // tournée vers la gauche
    g.rect(x, base - 4, 7, 3, c1); g.rect(x + 2, base - 4, 2, 2, c2); g.set(x + 5, base - 3, c2); g.set(x + 7, base - 3, c1);
    g.rect(x - 2, base - 5, 2, 2, c1); g.set(x - 2, base - 6, '#d8d0c0');
    g.set(x, base - 1, c1); g.set(x, base, '#2a2420'); g.set(x + 5, base - 1, c1); g.set(x + 5, base, '#2a2420');
  }
  const toitPays = ['#8a4a32', '#7a3e2a', '#6a6058'];
  function maisonPays(g, x, base, w, h, i) { maisonColon(g, x, base, w, h, toitPays[(i || 0) % 3], (i || 0) % 2 ? '#bcb09a' : '#c8bca4', '#3a3028'); }
  function cheminee(x, base, w, h) { return [x + w - 3, base - h - Math.min(Math.ceil(w / 2), Math.max(2, Math.ceil(h * 0.9)))]; }
  function clocher(g, x, base, h, mur, toit) {
    g.rect(x, base - h, 5, h, mur); g.rect(x + 4, base - h, 1, h, melange(mur, '#000000', 0.2)); g.set(x + 2, base - h + 2, '#2a2420');
    for (let k = 0; k < 6; k++) { const o = Math.floor(k / 2); g.rect(x + o, base - h - 1 - k, 5 - 2 * o, 1, toit); }
    g.set(x + 2, base - h - 7, '#3a3230'); g.set(x + 2, base - h - 8, '#3a3230');
  }
  function peuplier(g, x, base, h, c) { for (let y = 0; y < h; y++) { const e = Math.round(Math.sin(Math.PI * (y + 1) / (h + 1)) * 2.2); for (let k = -e; k <= e; k++) if (hash(x + k, y) % 6) g.set(x + k, base - y, c); } }
  function arbuste(g, x, base, h, r, tronc, feuilles) {
    g.rect(x, base - h, 1, h, tronc);
    const cy = base - h - Math.round(r * 0.5);
    for (let y = -r; y <= r; y++) for (let k = -r - 1; k <= r + 1; k++) if (k * k * 0.8 + y * y * 1.3 <= r * r && hash(x + k, cy + y) % 6) g.set(x + k, cy + y, feuilles[hash(x + k * 3, cy + y) % feuilles.length]);
  }
  function meule(g, x, base, r, c1, c2) { ell2(g, x, base - 3, r, 4, c1); ell2(g, x - 1, base - 4, r - 2, 2, c2); g.rect(x - r, base, 2 * r + 1, 1, '#2a2618'); }
  function bombarde(g, x, base) {   // un tube de bronze de Germie, sur son affût de bois, tourné vers la droite
    g.rect(x, base - 3, 12, 2, '#5a3e24'); ell2(g, x + 3, base - 1, 2, 2, '#3a2818'); ell2(g, x + 9, base - 1, 2, 2, '#3a2818');
    for (let k = 0; k < 14; k++) g.rect(x + 1 + k, base - 7 - Math.round(k * 0.18), 1, 3, k > 11 ? '#8a6428' : (k % 4 ? '#b08a3a' : '#c8a050'));
    g.set(x + 15, base - 9, '#1a140e');
    for (let k = 0; k < 3; k++) ell2(g, x - 4 + k * 2, base - 1, 1, 1, '#5a5650');
  }
  function futs(g, x, base, n, c) { for (let k = 0; k < n; k++) { const xx = x + k * 5; g.rect(xx, base - 5, 4, 5, c); g.rect(xx, base - 5, 4, 1, melange(c, '#ffffff', 0.25)); g.rect(xx, base - 3, 4, 1, melange(c, '#000000', 0.3)); } }
  function lampadaire(g, x, base) { g.rect(x, base - 14, 1, 14, '#2a2a2e'); g.rect(x - 1, base - 15, 3, 2, '#3a3a3e'); g.set(x, base - 13, '#e8d8a0'); g.rect(x - 1, base - 1, 3, 1, '#2a2a2e'); }
  function etal(g, x, base, rayure, fruits) {
    g.rect(x, base - 12, 1, 12, '#4a3a2a'); g.rect(x + 15, base - 12, 1, 12, '#4a3a2a');
    for (let k = 0; k < 18; k++) { g.rect(x - 1 + k, base - 13, 1, 3, k % 4 < 2 ? rayure : '#e8e0d0'); }
    g.rect(x - 1, base - 10, 18, 1, melange(rayure, '#000000', 0.3));
    g.rect(x + 1, base - 5, 14, 2, '#7a5a3a'); g.rect(x + 1, base - 3, 14, 3, '#5a4028');
    for (let k = 0; k < 12; k++) g.set(x + 2 + k, base - 6 - (k % 2), fruits[k % fruits.length]);
  }

  /* le pré : le bourg sous le château, les vaches derrière la clôture, le camion des fûts, le pilote */
  enrichir('pre-vermillon', g => {
    const bourg = [[74, 8, 5], [84, 10, 6], [96, 7, 5], [105, 9, 5], [129, 8, 6], [139, 10, 5], [151, 7, 4]];
    bourg.forEach(([x, w, h], i) => maisonPays(g, x, 41, w, h, i));
    clocher(g, 117, 41, 11, '#b8ac94', '#5a4a40');
    g.anims.chem = bourg.filter((_, i) => i % 2 === 0).map(([x, w, h]) => cheminee(x, 41, w, h));
    vache(g, 66, 46, '#e8e0d4', '#3a3230'); vache(g, 100, 46, '#8a5a3a', '#e8e0d4'); vache(g, 134, 45, '#e8e0d4', '#6a4a30');
    meule(g, 20, 55, 6, '#b89850', '#c8a860'); meule(g, 36, 57, 5, '#b89850', '#c8a860');
    camion(g, 6, 78, '#4e523e');
    futs(g, 36, 78, 5, '#c8a030');
    bonhomme(g, 32, 77, 8, PCOL, 0, true);
    // le pilote, en veste de cuir, devant la tente
    bonhomme(g, 190, 68, 8, { u: '#5a3e2a', c: '#3a2a1e', p: '#d8b8a0', d: '#2a2018' }, 0, false); g.set(189, 63, '#e8e4dc');
    // le T blanc de la piste
    g.rect(206, 66, 9, 1, '#e8e4dc'); g.rect(210, 66, 1, 5, '#e8e4dc');
  }, (a, t, an) => {
    (an.chem || []).forEach(([x, y], i) => fumee(a, t + i * 7, x, y, 6, ['#c8ccd0', '#b8bcc0']));
    // un homme qui porte un bidon, du camion à l'avion, et revient
    const p = (t * 0.6) % 120, x = p < 60 ? 62 + p * 0.5 : 92 - (p - 60) * 0.5;
    bonhomme(a, x, 78, 8, PCOL, (t >> 1) % 3, false); if (p < 60) a.rect(x + 2, 73, 2, 3, '#c8a030');
    // le chien du mécanicien
    const cx = 140 + Math.round(Math.sin(t / 10) * 16), j = (t >> 1) % 2;
    a.rect(cx, 77, 4, 2, '#6a4a2e'); a.rect(cx - 1, 76, 2, 1, '#6a4a2e'); a.set(cx + 4, 76 + j, '#6a4a2e'); a.set(cx + j, 79, '#4a3420'); a.set(cx + 3 - j, 79, '#4a3420');
  });

  /* en vol : la chaîne du nord à l'horizon, le soleil, les villages, les bois et les camps qui défilent, l'ombre de l'avion */
  enrichir('ciel-vol', g => {
    ell2(g, 34, 9, 8, 8, '#9ab0cc'); ell2(g, 34, 9, 6, 6, '#c8d4e0'); ell2(g, 34, 9, 4, 4, '#fff6e0');
    for (let x = 0; x < W; x++) { const h = 31 - Math.round(Math.abs(Math.sin(x / 23)) * 4) + Math.round(Math.sin(x / 7)); for (let y = h; y < 36; y++) g.set(x, y, y === h ? (hash(x, 3) % 3 ? '#c8d2e0' : '#aab8cc') : (hash(x, y) % 5 ? '#8a9cb4' : '#7e90aa')); }
    const b = g.anims.bande; if (!b) return;
    const L = b[0].length, pose = (x, y, c) => { if (y >= 0 && y < b.length) b[y][((x % L) + L) % L] = c; };
    // les villages : une grappe de toits autour d'un clocher (deux rangs au plus : chaque rang défile à sa vitesse)
    for (let i = 0; i < 12; i++) { const cx = hash(i, 31) % L, cy = 12 + hash(i, 32) % 30, n = 4 + hash(i, 33) % 5; for (let k = 0; k < n; k++) { const x = cx + (hash(i, k) % 9) - 4, y = cy + (hash(k, i) % 2); pose(x, y, k % 3 ? '#a85a40' : '#8a8478'); pose(x + 1, y, '#7a3e2e'); } pose(cx, cy - 1, '#d8d4c8'); }
    // les bois
    for (let i = 0; i < 18; i++) { const cx = hash(i, 41) % L, cy = 8 + hash(i, 42) % 34, r = 3 + hash(i, 43) % 5; for (let y = 0; y < 2; y++) for (let x = -r; x <= r; x++) if (hash(cx + x, cy + y) % 5) pose(cx + x, cy + y, hash(x, y) % 3 ? '#3e5a36' : '#34502e'); }
    g.anims.feuxVol = [[140, 24], [420, 33]];
  }, (a, t, an) => {
    // les fumées des villages qui brûlent, qui défilent avec leur rang
    (an.feuxVol || []).forEach(([x0, y]) => { const v = 0.6 + y / 20, x = ((x0 - Math.floor(t * v)) % (2 * W) + 2 * W) % (2 * W); if (x < W + 20) { flammes(a, t, x - 2, 36 + y, 4, 3, 2); fumeeLourde(a, t, x, 36 + y - 2, 16, 3, FUMEE, -1.4, 1); } });
    // l'ombre de l'avion sur les champs
    const yo = 72 + Math.round(Math.sin(t / 7) * 0.5);
    a.rect(102, yo, 40, 1, 'rgba(20,34,20,0.35)'); a.rect(116, yo - 2, 8, 5, 'rgba(20,34,20,0.30)'); a.rect(138, yo - 2, 3, 2, 'rgba(20,34,20,0.30)');
    oiseaux(a, t, 110, 58, '#2a3a2a');
  });

  /* le portail éteint : les feux de Romen sur les collines, l'échafaudage, les câbles, les camions, la table de Rehberg */
  enrichir('portail-eteint', g => {
    for (let i = 0; i < 50; i++) { const x = hash(i, 19) % W, y = hash(i, 23) % 22; if ((x < 82 || x > 176) && !(x > 200 && x < 228)) g.set(x, y, i % 6 ? '#5a6078' : '#b8c0d8'); }
    const crete = x => 26 + Math.round(Math.abs(Math.sin(x / 30)) * 8 + Math.sin(x / 9) * 2);
    g.anims.feux = [6, 13, 70, 77, 182, 191, 232, 241, 250].map(x => [x, crete(x) + 1]);
    g.anims.feux.forEach(([x, y]) => g.set(x, y + 1, '#3a2a1a'));
    // l'échafaudage contre le miroir
    [[78, 88], [170, 180]].forEach(([x0, x1]) => { [x0, x1].forEach(x => g.rect(x, 18, 1, 52, '#5a4630')); for (let y = 24; y < 68; y += 10) g.rect(x0 - 1, y, x1 - x0 + 3, 1, '#6a5438'); for (let k = 0; k < 10; k++) g.set(x0 + k, 24 + k, '#4a3a28'); });
    cable(g, 66, 38, 78, 26, 3, '#121216'); cable(g, 66, 42, 88, 36, 4, '#121216'); cable(g, 204, 30, 180, 26, 3, '#121216');
    camion(g, 230, 52, '#3e4232');
    futs(g, 2, 72, 3, '#3e4232');
    // la table de Rehberg, son registre, sa lampe
    g.rect(138, 66, 14, 1, '#5a4a36'); g.rect(139, 67, 1, 5, '#4a3a28'); g.rect(150, 67, 1, 5, '#4a3a28'); g.rect(142, 65, 5, 1, '#d8d0b8'); g.set(140, 64, '#f8e0a0'); g.set(140, 65, '#5a4a36');
    bonhomme(g, 154, 72, 7, { u: '#3a3e44', c: '#2a2a30', p: '#c8a890', d: '#2a2a30' }, 0, false);
    barbele(g, 0, 26, 79); barbele(g, 228, 256, 79);
  }, (a, t, an) => {
    (an.feux || []).forEach(([x, y], i) => { const f = (t + i * 5) % 7; a.set(x, y, f < 4 ? '#ff9a3a' : '#e86a2a'); if (f < 2) a.set(x, y - 1, '#ffd080'); a.rect(x - 2, y - 2, 5, 3, 'rgba(255,140,60,0.10)'); });
    lueur(a, t, 132, 58, 22, 14, '255,220,150', 0.08, 0.03);
  });

  /* Vermillon assiégé : le bourg, une maison qui brûle, les sacs et les barbelés de la Colonie, les bombardes et les chevaux de Germie */
  enrichir('vermillon-siege', g => {
    maisonPays(g, 64, 44, 7, 5, 0); maisonPierre(g, 74, 45, 8, 5, '#7a3e2a', true); maisonPays(g, 70, 49, 6, 4, 2);
    barbele(g, 86, 186, 60);
    sacs(g, 90, 108, 58, 2); sacs(g, 150, 168, 58, 2);
    g.rect(184, 34, 1, 18, '#2a2a2a'); g.anims.drapGis = [185, 34];
    [[112, 64, 2], [146, 66, 3], [132, 60, 2], [176, 64, 2]].forEach(([x, y, r]) => cratere(g, x, y, r));
    gisant(g, 120, 69, PVER); gisant(g, 160, 68, PVER); gisant(g, 98, 66, PVER); gisant(g, 138, 62, PCOL);
    bombarde(g, 8, 79); bombarde(g, 38, 78);
    bonhomme(g, 28, 79, 7, PVER, 0, false); bonhomme(g, 58, 78, 7, PVER, 0, true);
    caisses(g, 64, 80, 3);
    cheval(g, 204, 80, '#5a3a24', 0); cheval(g, 216, 79, '#3a2a1c', 0); cheval(g, 230, 80, '#8a6a4a', 0);
    g.rect(196, 74, 46, 1, '#3a2a1c');
  }, (a, t, an) => {
    const [dx, dy] = an.drapGis || [185, 34]; drapeauColonie((x, y, c) => a.set(x, y, c), dx, dy, 7, 4, t, true);
    fumeeLourde(a, t, 78, 38, 14, 3, FUMEE, -0.6, 0.8); flammes(a, t, 76, 40, 4, 4, 5);
    colonne(a, t, 64, 71, 176, 61, 4, 0.004, PVER, 6, 5, true);
    for (let k = 0; k < 2; k++) { const p = (t + k * 23) % 46; if (p < 5) { const x = 24 + k * 30; for (let j = 0; j < 7; j++) a.set(x + p + (hash(j, p) % 4), 70 - (hash(p, j) % 4), FUMEE_C[j % 4]); if (p === 0) a.set(x, 71, '#fff0b0'); } }
  });

  /* le champ, la nuit : les peupliers, la haie, les meules, le puits, la fermière à sa porte, les feux de Germie au loin */
  enrichir('champ-avion', g => {
    [[6, 13], [20, 16], [30, 11], [52, 14], [64, 10], [140, 15], [152, 12], [176, 14]].forEach(([x, h]) => peuplier(g, x, 38, h, '#10160f'));
    for (let x = 0; x < 192; x++) if (hash(x, 41) % 4) { g.set(x, 41, '#141a12'); if (hash(x, 42) % 3 === 0) g.set(x, 40, '#141a12'); }
    meule(g, 178, 47, 5, '#4a4428', '#5a5232'); meule(g, 166, 49, 4, '#4a4428', '#5a5232');
    g.rect(184, 41, 6, 4, '#3e3a36'); g.rect(184, 37, 1, 4, '#3a2e22'); g.rect(189, 37, 1, 4, '#3a2e22'); g.rect(183, 36, 8, 1, '#4a2a22');
    poteaux(g, 192, 254, 48, 4, 8);
    bonhomme(g, 216, 42, 7, { u: '#4a2e2e', c: '#2e1e1e', p: '#c8a888', d: '#1e1414' }, 0, false);
    g.rect(214, 32, 1, 10, '#5a4a36'); g.set(213, 31, '#7a6a50'); g.set(215, 31, '#7a6a50'); g.set(214, 31, '#7a6a50');
    g.anims.biv = [[22, 37], [30, 38], [41, 37], [48, 38]];
    caisses(g, 30, 62, 2);
    ell2(g, 136, 74, 2, 1, '#30362a');
  }, (a, t, an) => {
    lueur(a, t, 14, 28, 44, 12, '255,140,60', 0.06, 0.03);
    (an.biv || []).forEach(([x, y], i) => a.set(x, y, (t + i * 3) % 6 < 3 ? '#e87a2a' : '#c85a1a'));
    // la patrouille de Germie, avec ses torches, sur la route du nord
    const px = 196 - ((t * 0.35) % 230); [0, 6].forEach((d, i) => { const x = px + d; a.set(x, 38 + (i % 2), (t + i) % 4 < 2 ? '#ffb040' : '#ff8a2a'); a.rect(x - 2, 36, 5, 4, 'rgba(255,160,60,0.10)'); });
  });

  /* Trières assiégée : la citadelle, les clochers, les fenêtres qui brûlent, Germie au loin, les camions de la colonne sur la colline */
  enrichir('trieres-siege', g => {
    // le glacis entre les remparts et les lignes de Romen, resté vide jusqu'ici
    for (let y = 26; y < H; y++) for (let x = 0; x < W; x++) if (g.px[y][x] === '#000') g.set(x, y, y < 41 ? (hash(x, y) % 5 ? '#4a4434' : '#3e3a2c') : (hash(x, y) % 4 ? '#4a4a36' : '#40402e'));
    g.rect(46, 16, 20, 12, '#4e4a4a'); for (let x = 46; x < 66; x += 3) g.rect(x, 14, 2, 2, '#4e4a4a'); g.rect(54, 9, 6, 7, '#565250'); g.rect(56, 7, 2, 2, '#565250');
    [[80, 12], [118, 14], [166, 15]].forEach(([x, y]) => { g.rect(x, y, 3, 30 - y, '#46424a'); g.set(x + 1, y - 1, '#46424a'); g.set(x + 1, y - 2, '#3a363e'); g.set(x + 1, y + 3, '#1a1618'); });
    for (let i = 0; i < 16; i++) { const x = 44 + hash(i, 51) % 168, y = 24 + hash(i, 52) % 6; if (hash(i, 53) % 3) g.set(x, y, '#c86a2a'); }
    [6, 14, 22, 30].forEach(x => tente(g, x, 31, 4, 3, '#5a7a5a', '#2e5a3e'));
    camion(g, 150, 69, '#4a4e3c'); camion(g, 176, 70, '#3e4232');
    g.rect(190, 53, 1, 10, '#2a2a2a'); g.set(189, 53, '#2a2a2a'); g.set(191, 54, '#2a2a2a');
    voiture(g, 206, 71, '#2a2e2a', false);
    bonhomme(g, 136, 67, 9, { u: '#3a4038', c: '#2a2a2a', p: '#c8a890', d: '#1a1a1a' }, 0, false); g.rect(134, 59, 2, 1, '#101010');
    souche(g, 240, 66, 16, '#2a2420');
    cable(g, 96, 63, 150, 64, 2, '#1a1a1a');
    g.anims.verts = [[18, 22]];
    g.rect(18, 22, 1, 9, '#3a2a1a');
  }, (a, t, an) => {
    (an.verts || []).forEach(([x, y], i) => fanion(a, t, x + 1, y, 5, 3, '#2e6a3e', '#1e4a2a', i));
    // les cavaliers de Romen qui longent les lignes
    for (let k = 0; k < 3; k++) { const x = W + 20 - ((t * 0.9 + k * 12) % (W + 60)); cheval(a, x, 58, '#4a3020', (t >> 1) % 2, { u: '#8a1e26', c: '#c8c0b0', lance: true }); }
    oiseaux(a, t, 200, 18, '#1e1a1a');
  });

  /* le portail de la purge : les ruines qui fument, les fusils plantés sur les tombes, les cratères, le fanion de la voiture */
  enrichir('portail-purge', g => {
    [[66, 40, 8, 6], [74, 40, 7, 4], [0, 40, 8, 6], [8, 40, 9, 5]].forEach(([x, b, w, h]) => maisonPierre(g, x, b, w, h, '#4a3a30', true));
    [4, 10, 16].forEach(x => { g.rect(x, 66, 1, 7, '#3a2e22'); ell2(g, x, 65, 2, 1, '#30362a'); g.rect(x - 2, 73, 5, 1, '#4a3e30'); });
    [[96, 76, 2], [140, 78, 3], [36, 78, 2]].forEach(([x, y, r]) => cratere(g, x, y, r));
    g.rect(128, 55, 1, 5, '#2a2a2a');
    g.rect(52, 74, 10, 3, '#4a3a28'); ell2(g, 50, 77, 2, 2, '#2a2016'); g.rect(60, 72, 1, 4, '#4a3a28');
  }, (a, t) => {
    fanion(a, t, 129, 55, 4, 3, '#a82020', '#1a1a1a', 0);
    fumeeLourde(a, t, 70, 32, 22, 4, FUMEE, -0.6, 0.7); fumeeLourde(a, t, 6, 32, 26, 5, FUMEE, -0.6, 0.6);
    oiseaux(a, t, 150, 14, '#14141a');
  });

  /* Trières en paix : les arbres d'automne, le marché devant l'école, les réverbères, le cheval de la charrette */
  enrichir('trieres-paix', g => {
    for (let y = 1; y < H; y++) for (let x = 0; x < W; x++) if (g.px[y][x] === '#000') g.set(x, y, g.px[y - 1][x]);
    const feuilles = ['#c86a2a', '#d8a030', '#a84a20', '#b8802a'];
    arbuste(g, 7, 78, 9, 7, '#4a3424', feuilles); arbuste(g, 164, 77, 8, 6, '#4a3424', feuilles); arbuste(g, 249, 79, 9, 7, '#4a3424', feuilles);
    // une guirlande de fanions entre la maison et l'école, pour le marché
    for (let k = 0; k <= 38; k++) { const y = 36 + Math.round(12 * (k / 38) * (1 - k / 38)); g.set(62 + k, y, '#3a3a3a'); if (k % 4 === 2) { const c = ['#c83a3a', '#e8c040', '#3a6a9a', '#e8e0d0'][(k >> 2) % 4]; g.set(62 + k, y + 1, c); g.set(62 + k, y + 2, c); g.set(63 + k, y + 1, c); } }
    etal(g, 104, 76, '#a83a2a', ['#d86a2a', '#c83a2a', '#e0b040']); etal(g, 124, 76, '#3a6a8a', ['#8a9a4a', '#6a8a3a', '#d8c070']); etal(g, 144, 76, '#a8902a', ['#e8e0c8', '#c8a060', '#8a5a3a']);
    [[110, 70], [131, 71], [151, 70]].forEach(([x, b], i) => bonhomme(g, x, b, 7, [{ u: '#6a3a3a', c: '#2a1e18', p: '#c8a890', d: '#2a1e18' }, { u: '#3a4a5a', c: '#d8d0c0', p: '#c8a890', d: '#2a2018' }, { u: '#5a5a3a', c: '#3a2a1e', p: '#c8a890', d: '#2a2018' }][i], 0, false));
    lampadaire(g, 62, 79); lampadaire(g, 232, 79);
    cheval(g, 19, 72, '#6a4a30', 0); g.rect(25, 68, 4, 1, '#3a2a1a');
    [[4, 54, 30, 22], [66, 54, 28, 24], [168, 54, 26, 20], [230, 54, 26, 18]].forEach(([x, b, w, h]) => { g.rect(x + 1, b - h + 2, 2, 1, '#c83a3a'); g.rect(x + w - 3, b - h + 2, 2, 1, '#d8a030'); });
  }, (a, t) => {
    particules(a, t, 10, ['#d8802a', '#c8a030', '#a84a20'], 0.3, 0.35, 20, 80);
    for (let k = 0; k < 4; k++) { const x = 196 + k * 7 + ((t + k * 5) % 20 < 3 ? 1 : 0), y = 77 - ((t + k * 9) % 31 === 0 ? 1 : 0); a.rect(x, y, 2, 1, '#8a8a90'); a.set(x - 1, y - 1, '#6a6a70'); }
  });

  /* le lac : le village de l'autre rive et son moulin, les roseaux, les fleurs, le cheval d'Alexandra, le pêcheur, les canards */
  enrichir('lac-avion', g => {
    [[150, 5, 3], [157, 6, 3], [175, 5, 3], [182, 6, 4], [189, 5, 3]].forEach(([x, w, h], i) => maisonPays(g, x, 35, w, h, i));
    clocher(g, 166, 35, 7, '#c8bca4', '#5a4a40');
    maisonPays(g, 198, 36, 8, 4, 1); ell2(g, 208, 34, 3, 3, '#5a4630'); g.set(208, 34, '#3a2e22');
    for (let x = 0; x < W; x++) { if (x > 108 && x < 144) continue; if (hash(x, 61) % 3 === 0) { const h = 2 + hash(x, 62) % 4; g.rect(x, 61 - h, 1, h, hash(x, 63) % 2 ? '#3e5a2e' : '#4e6a36'); if (hash(x, 64) % 5 === 0) g.rect(x, 61 - h - 2, 1, 2, '#5a3e24'); } }
    for (let i = 0; i < 70; i++) { const x = hash(i, 71) % W, y = 64 + hash(i, 72) % 16; if (x > 114 && x < 140 && y < 76) continue; g.set(x, y, ['#e8e070', '#e8a0c0', '#f0f0f0', '#8ab0e8', '#e86a4a'][i % 5]); }
    cheval(g, 208, 78, '#5a3a24', 0); g.rect(209, 72, 3, 1, '#2a1e18'); g.set(205, 73, '#5a3a24'); g.set(204, 74, '#5a3a24');
    g.rect(138, 73, 1, 2, '#1a1612'); g.rect(140, 73, 1, 2, '#1a1612');
    bonhomme(g, 202, 45, 4, { u: '#4a4a3a', c: '#8a7a5a', p: '#c8a890', d: '#2a2018' }, 0, false); g.rect(203, 39, 1, 4, '#5a4a36'); g.set(204, 38, '#5a4a36');
  }, (a, t) => {
    nuages(a, t, 3, 3, '#f4f0e8', 0.15);
    for (let k = 0; k < 3; k++) { const x = 40 + k * 6 + ((t * 0.2) % 120), y = 52 + (k % 2); a.rect(x, y, 3, 1, '#5a4a3a'); a.set(x - 1, y - 1, k ? '#6a5a4a' : '#2e5a3a'); if (t % 8 < 4) a.set(x + 3, y + 1, 'rgba(255,255,255,0.4)'); }
    for (let k = 0; k < 3; k++) { if ((t + k * 7) % 12 < 8) a.set(20 + k * 70 + Math.round(Math.sin(t / 3 + k) * 4), 56 + Math.round(Math.cos(t / 2 + k) * 2), '#4a8ab0'); }
    for (let k = 0; k < 2; k++) { const x = 160 + k * 40 + Math.round(Math.sin(t / 5 + k * 2) * 10), y = 66 + Math.round(Math.sin(t / 3 + k) * 3); a.set(x, y, k ? '#f0e8f0' : '#e8d050'); if (t % 2) a.set(x + 1, y, k ? '#f0e8f0' : '#e8d050'); }
  });


  /* ================= ROUTE MÉDIÉVALE, CHAPITRE IX (v15.13) ================= */
  const PVRM = { u: '#8a2a26', c: '#7a7a74', p: '#c8a890', d: '#4a1a16' };      // les hommes d'armes de Vermillon
  // un Panzer IV vu de loin, tourné vers la droite (dir 1) ou la gauche (-1) : 26 px de long
  function charLoin(g, x, base, dir) {
    dir = dir || 1; const X = k => dir > 0 ? x + k : x + 25 - k;
    for (let k = 0; k < 26; k++) { g.set(X(k), base, '#141618'); g.set(X(k), base - 1, k % 3 ? '#2a2e32' : '#141618'); g.set(X(k), base - 2, '#1f2327'); }
    for (let k = 1; k < 25; k++) { g.set(X(k), base - 3, '#3a4046'); g.set(X(k), base - 4, '#3a4046'); g.set(X(k), base - 5, k < 3 ? '#3a4046' : '#4e555c'); }
    for (let k = 7; k < 17; k++) { g.set(X(k), base - 6, '#3a4046'); g.set(X(k), base - 7, '#3a4046'); g.set(X(k), base - 8, '#4e555c'); }
    for (let k = 17; k < 27; k++) g.set(X(k), base - 7, '#2c3136');
    g.set(X(9), base - 9, '#2c3136'); g.set(X(10), base - 9, '#2c3136');
    g.set(X(12), base - 4, '#e8e8e8'); g.set(X(11), base - 4, '#14161a'); g.set(X(13), base - 4, '#14161a');
  }

  /* --- le pavillon de chasse de Roncel : la clairière de nuit, les chevaux sans bannière, la lune dans les sapins --- */
  DECORS['pavillon-chasse'] = function (g) {
    degrade(g, 0, 44, ['#070a14', '#0c1220', '#141c2c', '#1c2434']);
    for (let i = 0; i < 70; i++) g.set(hash(i, 3) % W, hash(i, 9) % 30, i % 5 ? '#4a5470' : '#c8d0e0');
    ell2(g, 186, 9, 5, 5, '#d8d8c4'); ell2(g, 187, 8, 4, 4, '#ecead8'); g.set(185, 9, '#c4c4b0'); g.set(188, 7, '#d0d0bc');
    // les sapins, trois plans
    for (let x = -4; x < W + 4; x += 7) { const h = 18 + hash(x, 1) % 10, b = 46; for (let k = 0; k < h; k++) { const e = Math.round((k / h) * 5); g.rect(x - e + 3, b - h + k, 2 * e + 1, 1, '#0e1810'); } }
    for (let x = 0; x < W; x++) for (let y = 44; y < H; y++) g.set(x, y, hash(x, y) % 7 ? (y < 56 ? '#141c14' : '#18221a') : '#1e2a1e');
    for (let x = -2; x < W; x += 11) { if (x > 70 && x < 190) continue; const h = 26 + hash(x, 4) % 12, b = 62 + hash(x, 6) % 6; g.rect(x + 3, b - 4, 2, 5, '#1a1410'); for (let k = 0; k < h; k++) { const e = Math.round((k / h) * 6); g.rect(x - e + 4, b - h + k - 2, 2 * e + 1, 1, k % 4 ? '#0a120c' : '#101a12'); } }
    // le pavillon : une maison de bois, la cheminée éteinte, une seule fenêtre éclairée
    g.rect(98, 38, 60, 20, '#3a2a1c'); for (let y = 38; y < 58; y += 3) g.rect(98, y, 60, 1, '#2e2016');
    for (let k = 0; k < 12; k++) g.rect(95 + k, 37 - k, 66 - 2 * k, 1, k % 2 ? '#2a2420' : '#322a24');
    g.rect(146, 20, 5, 12, '#4a4440'); g.rect(145, 19, 7, 1, '#3a3430');
    g.rect(122, 46, 10, 12, '#1a1410'); g.rect(108, 43, 7, 6, '#e8b860'); g.rect(111, 43, 1, 6, '#5a3a1c'); g.rect(108, 46, 7, 1, '#5a3a1c');
    g.anims.fen = [108, 43];
    g.rect(140, 44, 7, 6, '#1a1612');
    // le perron, la torche du perron
    g.rect(118, 58, 18, 2, '#4a3e30');
    torche(g, 117, 48); torche(g, 137, 48);
    // les chevaux attachés, sans bannière, et deux qui viennent de la droite
    [[40, 66, '#3a2a1e'], [52, 67, '#1e1612'], [64, 66, '#5a4030'], [76, 67, '#2a2018']].forEach(([x, b, r], i) => { cheval(g, x, b, r, i % 2, null); g.rect(x - 4, b - 9, 1, 9, '#2a2018'); });
    g.rect(32, 58, 50, 1, '#3a2e20');
    cheval(g, 210, 72, '#4a3424', 1, { u: '#2e5a3e', c: '#6a6a60' }); cheval(g, 226, 74, '#2a2018', 0, { u: '#2e5a3e', c: '#6a6a60' });
    // deux gardes de Germie devant le pavillon, en vert, sans tabard
    bonhomme(g, 104, 62, 8, PVER, 0, true); bonhomme(g, 150, 62, 8, PVER, 0, true);
  };
  ANIM['pavillon-chasse'] = (a, t, an) => {
    const f = an.fen; if (f && (t % 37) < 2) a.rect(f[0] + 1, f[1] + 1, 2, 4, '#3a2410');     // une silhouette passe devant la fenêtre
    lueur(a, t, 100, 40, 50, 24, '255,190,110', 0.03, 0.02);
    particules(a, t, 5, ['#e8e0b0', '#c8c088'], 0.1, -0.05, 40, 70, 20, 240);              // des lucioles, au bord du bois
  };

  /* --- le château dans la nuit de la cloche : le rocher, le verger, la baraque qui brûle, les échelles --- */
  DECORS['chateau-assaut'] = function (g) {
    degrade(g, 0, 40, ['#0a0810', '#160e14', '#2a1616', '#4a2218']);
    for (let i = 0; i < 40; i++) g.set(hash(i, 5) % W, hash(i, 2) % 18, '#5a5068');
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#1a1a12' : '#22221a');
    // le rocher et le château, à gauche, haut
    for (let x = 0; x < 150; x++) { const h = Math.round((x < 84 ? 26 : 26 + (x - 84) * 0.45) + Math.sin(x / 4) * 1.5 + (hash(x, 9) % 3)); for (let y = h; y < H; y++) g.set(x, y, hash(x, y) % 5 ? (y - h < 2 ? '#3a322e' : '#2a2422') : '#221c1a'); }
    g.rect(22, 10, 56, 16, '#4a4446'); for (let k = 0; k < 56; k += 4) g.rect(22 + k, 8, 2, 2, '#4a4446');
    g.rect(40, -2, 16, 28, '#524c4e'); for (let k = 0; k < 16; k += 4) g.rect(40 + k, -4, 2, 2, '#524c4e');
    g.rect(16, 4, 9, 22, '#4a4446'); g.rect(76, 4, 9, 22, '#4a4446');
    [[46, 6], [52, 6], [30, 15], [66, 15], [19, 10], [79, 10]].forEach(([x, y]) => g.rect(x, y, 2, 3, '#e8a050'));
    g.rect(47, -2, 1, 2, '#3a3230'); g.anims.mat = { mx: 48, my: -2 };
    // le verger, les pommiers, les échelles contre le mur bas
    for (let k = 0; k < 9; k++) { const x = 92 + k * 15 + (hash(k, 1) % 5), b = 58 + (k % 2) * 3; arbuste(g, x, b, 4, 4, '#2a1e16', ['#16200e', '#1c2812', '#24301a']); }
    for (let x = 84; x < 240; x++) g.set(x, 52 + Math.round(Math.sin(x / 9)), '#3a3430');
    for (let y = 44; y < H; y++) for (let x = 84; x < W; x++) if (y > 52 + Math.round(Math.sin(x / 9))) g.set(x, y, hash(x, y) % 6 ? '#1a1a12' : '#22221a');
    [[100, 52], [130, 51], [176, 52]].forEach(([x, y]) => { for (let k = 0; k < 12; k++) { g.set(x + Math.round(k * 0.3), y - k, '#5a4430'); g.set(x + 3 + Math.round(k * 0.3), y - k, '#5a4430'); if (k % 3 === 0) g.rect(x + Math.round(k * 0.3), y - k, 4, 1, '#4a3626'); } });
    // la baraque de la garnison, en bas à droite : un bout qui brûle, l'autre derrière les sacs
    g.rect(184, 54, 56, 14, '#3e3a30'); for (let k = 0; k < 6; k++) g.rect(182 + k, 53 - k, 60 - 2 * k, 1, '#2a2822');
    g.rect(214, 48, 26, 6, '#1a1410'); for (let k = 0; k < 8; k++) g.set(214 + k * 3, 48 - (k % 3), '#2a1e16');           // le toit effondré
    [[190, 58], [200, 58]].forEach(([x, y]) => g.rect(x, y, 4, 3, '#e8c070'));
    sacs(g, 182, 212, 70, 2);
    camion(g, 150, 74, '#3e4232');
    // les mantelets de planches, les hommes du capitaine derrière
    [[120, 70], [134, 72], [160, 71]].forEach(([x, b]) => { g.rect(x, b - 8, 7, 8, '#5a4028'); for (let k = 0; k < 7; k += 2) g.rect(x + k, b - 8, 1, 8, '#4a3220'); bonhomme(g, x - 3, b, 7, PVRM, 1, false); });
    bonhomme(g, 112, 74, 7, PVRM, 2, true); bonhomme(g, 104, 76, 8, PVRM, 0, true);
    gisant(g, 170, 77, PVRM); gisant(g, 140, 78, PCOL);
    torche(g, 96, 66); torche(g, 146, 64);
    g.anims.feu = [[216, 52], [228, 52]];
  };
  ANIM['chateau-assaut'] = (a, t, an) => {
    if (an.mat) fanion(a, t, an.mat.mx, an.mat.my, 6, 4, VERM.c1, VERM.c2, 0);
    flammes(a, t, 214, 54, 12, 14, 1); flammes(a, t, 226, 54, 12, 18, 5); flammes(a, t, 236, 55, 5, 9, 9);
    fumeeLourde(a, t, 226, 38, 30, 7, FUMEE, -0.8, 1);
    lueur(a, t, 180, 36, 70, 40, '255,140,60', 0.07, 0.05);
    lueur(a, t, 20, 2, 70, 26, '255,190,120', 0.02, 0.02, 2);
    // la MG de la fenêtre, et les fusils de Varenne en réponse
    tracantes(a, t, 192, 59, 128, 64, 19, 7, 0); tracantes(a, t, 202, 59, 150, 66, 23, 5, 9);
    for (let k = 0; k < 3; k++) { const p = (t + k * 13) % 31; if (p < 3) { const x = 117 + k * 18, y = 63 + k; a.set(x, y, p ? '#c8c0a8' : '#fff0b0'); a.set(x - 1, y - 1, '#9a968e'); } }
    // les pots de poix qui partent du verger vers le toit
    arc(a, t, 110, 56, 220, 50, 22, 41, 18, 0, '#ff9a40', ['#e86a2a', '#a83a1a', '#5a3020']);
    particules(a, t, 12, ['#ffb060', '#e86a2a', '#ffd080'], -0.3, -0.7, 20, 60, 200, 250);
  };

  /* --- le gisement assiégé : les six tours, les cuves, les tranchées, et la marée rouge et verte sur la crête --- */
  DECORS['gisement-siege'] = function (g) {
    degrade(g, 0, 30, ['#7a7a80', '#8e8a86', '#a89a88']);
    montagnes(g, 22, 5, '#6a6e78', '#626670', 0, 51);
    // la crête, couverte d'hommes, de bannières, de chariots à bœufs
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 30) * 2 + Math.sin(x / 11)); for (let y = h; y < 40; y++) g.set(x, y, hash(x, y) % 4 ? '#6a6a4a' : '#5e5e42'); }
    for (let x = 0; x < W; x += 2) { const h = 30 + Math.round(Math.sin(x / 30) * 2 + Math.sin(x / 11)); if (hash(x, 7) % 3) { const c = x < 120 ? (hash(x, 1) % 3 ? '#8a2a26' : '#7a7a74') : (hash(x, 1) % 3 ? '#2e5a3e' : '#7a7a74'); g.set(x, h - 1, c); g.set(x, h - 2, '#c8a890'); if (hash(x, 3) % 4 === 0) g.rect(x, h - 5, 1, 3, '#4a3a2a'); } }
    g.anims.bannieres = [[30, 22, 'v'], [74, 23, 'v'], [148, 22, 'g'], [190, 21, 'g'], [232, 23, 'g']];
    [[30, 22], [74, 23], [148, 22], [190, 21], [232, 23]].forEach(([x, y]) => g.rect(x, y, 1, 8, '#3a2a1c'));
    for (let k = 0; k < 4; k++) bombarde(g, 150 + k * 22, 39);
    // le plateau gris du gisement
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? (y < 54 ? '#6e6a5e' : '#76705e') : '#5e5a4e');
    for (let k = 0; k < 6; k++) { const x = 40 + k * 32, b = 56 - (k % 2) * 2; derrick(g, x, b, 22 - (k % 2) * 3); g.rect(x + 4, b - 4, 10, 2, '#3a3430'); g.rect(x + 12, b - 2, 2, 2, '#2a2420'); }
    cuve(g, 56, 60, 16, 9, '#7a7e82'); cuve(g, 118, 61, 18, 10, '#6e7276'); cuve(g, 184, 60, 14, 8, '#7a7e82');
    g.rect(118, 55, 18, 1, '#a8acb0'); g.set(127, 54, '#2a2a2a');
    // la clôture et les barbelés, sur deux rangs, avec ce qui est resté pris dedans
    for (let x = 0; x < W; x += 4) g.rect(x, 64, 1, 4, '#3a3630');
    barbele(g, 0, W, 65); barbele(g, 0, W, 68);
    [[30, 66], [62, 67], [96, 66], [150, 67], [210, 66]].forEach(([x, b], i) => gisant(g, x, b, i % 2 ? PVER : PVRM));
    [[44, 64], [176, 64]].forEach(([x, b]) => { g.rect(x, b - 3, 8, 3, '#7a6a3a'); g.rect(x + 1, b - 4, 6, 1, '#8a7a4a'); });        // des fagots sur le fil
    // la tranchée du premier plan, sacs, MG, et un Panzer IV contre la cuve deux
    for (let x = 0; x < W; x++) { g.set(x, 72, '#3a3024'); g.set(x, 73, '#2a2218'); }
    sacs(g, 0, W, 72, 1);
    charLoin(g, 140, 62, 1); sacs(g, 136, 170, 63, 1);
    bonhomme(g, 24, 71, 8, PCOL, 0, true); bonhomme(g, 70, 71, 8, PCOL, 0, true); bonhomme(g, 196, 71, 8, PCOL, 0, true); bonhomme(g, 226, 71, 8, PCOL, 0, true);
    g.rect(98, 67, 9, 2, '#22261f'); g.rect(104, 66, 2, 1, '#22261f');
    cratere(g, 88, 58, 3, false); cratere(g, 206, 57, 3, false);
  };
  ANIM['gisement-siege'] = (a, t, an) => {
    (an.bannieres || []).forEach(([x, y, c], i) => fanion(a, t, x + 1, y, 6, 4, c === 'v' ? VERM.c1 : '#2e6a3e', c === 'v' ? VERM.c2 : '#1e4a2a', i));
    // les balanciers des pompes, qui continuent de monter tout seuls
    for (let k = 0; k < 6; k++) { const x = 40 + k * 32, b = 56 - (k % 2) * 2, u = Math.sin(t / 4 + k) > 0 ? 1 : 0; a.rect(x + 5, b - 6 - u, 8, 1, '#4a4440'); }
    // les bombardes de la crête : une bouffée blanche, un boulet qui tombe dans l'enceinte
    for (let k = 0; k < 4; k++) coupCanon(a, t, 166 + k * 22, 31, 44, k * 11, -1);
    obus(a, t, 44, [[70, 52], [160, 50], [104, 56]], 1, TERRE, 6);
    // la MG de la tranchée et les fusils de Varenne
    tracantes(a, t, 104, 66, 40, 40, 17, 6, 0); tracantes(a, t, 200, 69, 236, 36, 21, 5, 7);
    fumeeLourde(a, t, 192, 52, 18, 5, FUMEE, -0.7, 0.8);
    flammes(a, t, 186, 53, 6, 8, 2);
    particules(a, t, 10, ['#b8a890', '#8a7a64'], -0.2, -0.3, 30, 70);
  };

  /* --- la route du repli : la route pavée, le gué de la Brise, les peupliers, les camions sans phares, le gisement qui rougeoie derrière --- */
  DECORS['route-repli'] = function (g) {
    degrade(g, 0, 40, ['#06080e', '#0e1220', '#1a1a26', '#2a1e20']);
    for (let i = 0; i < 60; i++) g.set(hash(i, 11) % W, hash(i, 13) % 26, i % 4 ? '#3a4058' : '#b8c0d0');
    // au loin, à droite, le plateau du gisement : les six tours en ombre chinoise sur une lueur
    for (let x = 0; x < W; x++) { const h = 36 + Math.round(Math.sin(x / 26) * 2); for (let y = h; y < 52; y++) g.set(x, y, y < 44 ? '#121410' : (hash(x, y) % 5 ? '#141810' : '#1a1e14')); }
    for (let k = 0; k < 6; k++) { const x = 190 + k * 9; for (let j = 0; j < 9; j++) { const e = Math.round(2 * (1 - j / 9)); g.set(x - e, 35 - j, '#0a0a08'); g.set(x + e, 35 - j, '#0a0a08'); } }
    // les peupliers qui bordent la Brise
    for (let k = 0; k < 14; k++) peuplier(g, 6 + k * 18 + (hash(k, 2) % 6), 50, 16 + hash(k, 3) % 8, k % 2 ? '#0c140e' : '#101a12');
    // la rivière, le gué, la route pavée qui descend dedans
    for (let y = 50; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#141810' : '#1a1e14');
    for (let y = 56; y < 66; y++) for (let x = 0; x < W; x++) g.set(x, y, (x + y * 3) % 11 === 0 ? '#3a4a5a' : (hash(x >> 1, y) % 4 ? '#18242e' : '#1e2c38'));
    for (let y = 50; y < H; y++) { const x0 = 92 + Math.round((y - 50) * 1.6), x1 = 132 + Math.round((y - 50) * 2.2); for (let x = x0; x < x1; x++) if (y < 56 || y >= 66) g.set(x, y, ((x >> 1) + (y >> 1)) % 2 ? '#3a3830' : '#34322a'); }
    // la colonne : cinq camions, bâches, sans phares ; le premier calé dans l'eau
    camion(g, 112, 64, '#3a3e30'); for (let x = 108; x < 140; x++) if (hash(x, 1) % 2) g.set(x, 63, '#4a6a7a');
    camion(g, 80, 54, '#3e4232'); camion(g, 50, 52, '#3a3e30'); camion(g, 20, 51, '#3e4232');
    charLoin(g, 2, 50, 1);
    // sur la rive gauche, les cavaliers de Germie qui sortent des peupliers
    [[170, 70, 1], [186, 72, 0], [202, 69, 1], [220, 73, 0], [238, 70, 1], [158, 76, 0]].forEach(([x, b, f], i) => cheval(g, x, b, i % 2 ? '#3a2a1e' : '#2a2018', f, { u: '#2e5a3e', c: '#6a6a60', lance: true }));
    // des hommes dans l'eau, qui poussent
    for (let k = 0; k < 5; k++) bonhomme(g, 138 + k * 3, 64, 6, PCOL, k % 2, false);
  };
  ANIM['route-repli'] = (a, t, an) => {
    lueur(a, t, 176, 20, 80, 22, '255,120,50', 0.06, 0.04);
    fumeeLourde(a, t, 212, 30, 22, 6, FUMEE, -0.9, 0.7);
    // les reflets sur l'eau
    for (let k = 0; k < 18; k++) { const x = (hash(k, 4) % W + Math.floor(t / 2) * (k % 2 ? 1 : -1)) % W, y = 57 + hash(k, 9) % 8; a.rect((x + W) % W, y, 3, 1, 'rgba(160,190,210,0.25)'); }
    // le Panzer de l'arrière-garde tire à mitraille sur la rive
    coupCanon(a, t, 22, 42, 33, 0, 1);
    tracantes(a, t, 30, 44, 180, 66, 13, 6, 3);
    // les éclaboussures autour des chevaux
    for (let k = 0; k < 6; k++) { const p = (t + k * 7) % 12; if (p < 3) { const x = 160 + k * 15, y = 66 + (k % 3); a.set(x - p, y - p, '#8aa0b0'); a.set(x + p, y - p, '#8aa0b0'); } }
  };

  /* --- la première ligne au sud de Trières, en novembre : les casemates, les souches de pommiers, les panneaux à tête de mort, le 109 --- */
  DECORS['trieres-ligne'] = function (g) {
    degrade(g, 0, 34, ['#5a6068', '#6a7078', '#7e8288']);
    // la ville au loin, à gauche, et ses fumées de cheminée
    for (let k = 0; k < 18; k++) { const x = 4 + k * 5, h = 4 + hash(k, 2) % 7; g.rect(x, 30 - h, 4, h, hash(k, 3) % 2 ? '#4a4e56' : '#52565e'); }
    g.rect(40, 14, 3, 16, '#4a4e56'); g.rect(39, 12, 5, 2, '#3e424a');
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 40) * 1.5); for (let y = h; y < 40; y++) g.set(x, y, hash(x, y) % 4 ? '#5a6248' : '#525a42'); }
    // les fermes des colons, chaque fenêtre ensachée
    [[108, 9, 6], [128, 11, 7], [150, 8, 5], [222, 10, 6]].forEach(([x, w, h], i) => { maisonPays(g, x, 37, w, h, i); g.rect(x, 36, w, 1, '#9a8a64'); });
    // la crête de la première ligne
    for (let y = 40; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? (y < 58 ? '#4e5640' : '#565c44') : '#464c38');
    // les souches blanches des pommiers abattus
    for (let k = 0; k < 16; k++) { const x = 8 + k * 16 + hash(k, 5) % 6, b = 50 + hash(k, 6) % 6; g.rect(x, b - 2, 3, 2, '#c8c0a8'); g.set(x + 1, b - 3, '#d8d0b8'); }
    // deux casemates de béton, l'embrasure noire
    [[60, 56], [176, 57]].forEach(([x, b]) => { g.rect(x, b - 8, 26, 8, '#8a8a84'); g.rect(x - 2, b - 9, 30, 2, '#9a9a94'); g.rect(x + 8, b - 6, 10, 2, '#141414'); g.rect(x + 24, b - 8, 2, 8, '#6e6e68'); for (let k = 0; k < 30; k++) if (hash(x + k, 4) % 3) g.set(x - 2 + k, b - 10, '#5a6248'); });
    // les barbelés sur quatre rangs, les panneaux à tête de mort
    [62, 65, 68, 71].forEach(y => { for (let x = 0; x < W; x += 6) g.rect(x + (y % 2) * 3, y - 3, 1, 4, '#3a3226'); barbele(g, 0, W, y - 2); });
    for (let k = 0; k < 9; k++) { const x = 14 + k * 28, b = 77; g.rect(x + 2, b - 6, 1, 6, '#5a4430'); g.rect(x, b - 9, 5, 4, '#c8b890'); g.set(x + 1, b - 8, '#2a2420'); g.set(x + 3, b - 8, '#2a2420'); g.rect(x + 1, b - 6, 3, 1, '#2a2420'); }
    // une alvéole, à droite, avec un char enterré jusqu'à la caisse
    for (let x = 214; x < 252; x++) for (let y = 44; y < 52; y++) g.set(x, y, '#3a3226');
    charLoin(g, 222, 47, -1); for (let x = 214; x < 252; x++) for (let y = 48; y < 52; y++) g.set(x, y, hash(x, y) % 3 ? '#3a3226' : '#4a3e30');
    for (let k = 0; k < 12; k++) g.set(232 + k, 40, '#e8e4d8');      // les traits à la craie
    // deux sentinelles, une femme qui étend du linge
    bonhomme(g, 96, 55, 8, PCOL, 0, true); bonhomme(g, 206, 56, 8, PCOL, 0, true);
    g.rect(130, 29, 20, 1, '#3a3430'); [132, 137, 143].forEach((x, i) => g.rect(x, 30, 3, 3, ['#e8e4d8', '#8a9aa8', '#c8b890'][i]));
    bonhomme(g, 128, 37, 6, { u: '#5a4a5a', c: '#d8d0c0', p: '#c8a890', d: '#3a2a3a' }, 0, false);
  };
  ANIM['trieres-ligne'] = (a, t, an) => {
    // la fumée des cheminées de Trières
    [[41, 11], [12, 24], [70, 22]].forEach(([x, y], i) => fumeeLourde(a, t, x, y, 10, 2, FUMEE_C, -0.6, 0.5 + i * 0.1));
    // le 109 de Brauer qui passe vers le sud, très bas
    const p = t % 160; if (p < 60) { const x = W + 10 - p * 5, y = 16 + Math.round(p / 12); a.rect(x, y, 9, 1, '#3a3e3a'); a.rect(x + 3, y - 2, 1, 5, '#3a3e3a'); a.set(x + 8, y - 1, '#3a3e3a'); a.set(x + 8, y - 2, '#3a3e3a'); a.set(x - 1, y, '#c8c8c0'); }
    // la pluie de novembre
    for (let k = 0; k < 70; k++) { const x = (hash(k, 1) % W + Math.floor(t * 0.6)) % W, y = (hash(k, 2) % H + t * 3) % H; a.set(x, y, 'rgba(180,190,200,0.35)'); a.set(x - 1, y - 1, 'rgba(180,190,200,0.2)'); }
  };


  /* ================= ROUTE MÉDIÉVALE, CHAPITRE X (v15.14) ================= */
  /* --- le chantier du secteur Sud-3 en novembre : la glaise gelée, les tranchées en zigzag, les coffrages, les bétonnières, la corde des travailleurs --- */
  DECORS['chantier-lignes'] = function (g) {
    degrade(g, 0, 30, ['#6a6e76', '#7a7e84', '#8e8e8c']);
    for (let x = 0; x < W; x++) { const h = 26 + Math.round(Math.sin(x / 34) * 2); for (let y = h; y < 34; y++) g.set(x, y, hash(x, y) % 4 ? '#5a5e4c' : '#525644'); }
    // des peupliers dénudés au loin, une ferme
    for (let k = 0; k < 9; k++) peuplier(g, 160 + k * 10, 30, 12 + hash(k, 1) % 5, '#4a4a44');
    maisonPays(g, 30, 31, 10, 6, 1); maisonPays(g, 44, 31, 7, 5, 2);
    // la glaise : le champ de betteraves arraché, gris-brun, des flaques gelées
    for (let y = 34; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 7 ? (y < 50 ? '#5e5244' : '#665848') : '#4e4436');
    for (let k = 0; k < 10; k++) ell2(g, 12 + k * 26 + hash(k, 3) % 9, 42 + hash(k, 4) % 30, 4, 1, '#8a9aa4');
    // la tranchée principale, en zigzag, avec ses traverses, et les déblais clairs devant
    for (let x = 0; x < W; x++) { const y = 54 + ((x >> 4) % 2 ? (x & 15) >> 2 : 3 - ((x & 15) >> 2)); g.rect(x, y, 1, 4, '#2a2218'); g.set(x, y - 1, '#8a7a5e'); g.set(x, y - 2, hash(x, 1) % 2 ? '#7a6a50' : '#8a7a5e'); }
    for (let x = 6; x < W; x += 16) g.rect(x, 54, 3, 5, '#5e5244');                                    // les traverses
    // un boyau qui part vers l'arrière
    for (let k = 0; k < 24; k++) g.rect(120 + Math.round(Math.sin(k / 3) * 3), 58 + k, 3, 1, '#2a2218');
    // le coffrage d'une casemate, les bâches, la bétonnière, les sacs de ciment, les braseros
    g.rect(170, 40, 34, 12, '#9a9a90'); g.rect(170, 40, 34, 1, '#b0b0a6'); for (let x = 170; x < 204; x += 4) g.rect(x, 38, 1, 14, '#6a5236');
    g.rect(176, 44, 10, 3, '#2a2a28'); g.rect(192, 44, 8, 3, '#2a2a28');
    g.rect(206, 42, 20, 10, '#3e4a3a'); for (let x = 206; x < 226; x += 3) g.set(x, 42, '#4e5a4a');           // la bâche
    ell2(g, 150, 46, 5, 4, '#6a6e66'); g.rect(146, 48, 9, 4, '#4a4e46'); g.rect(153, 41, 2, 4, '#3a3e36'); ell2(g, 145, 52, 2, 2, '#1a1a18'); ell2(g, 155, 52, 2, 2, '#1a1a18');
    for (let k = 0; k < 6; k++) g.rect(228 + (k % 3) * 6, 48 - Math.floor(k / 3) * 3, 5, 3, k % 2 ? '#c8c4b8' : '#b8b4a8');
    // les barbelés en cours de pose, avec un trou large et invitant
    for (let x = 0; x < 160; x += 6) { if (x > 60 && x < 84) continue; g.rect(x, 64, 1, 5, '#3a3226'); }
    barbele(g, 0, 60, 65); barbele(g, 84, 160, 65); barbele(g, 0, 60, 68); barbele(g, 84, 160, 68);
    // la corde des travailleurs, et eux derrière, avec des pelles
    for (let x = 18; x < 110; x++) g.set(x, 46 + Math.round(Math.sin((x - 18) / 92 * Math.PI) * 2), '#c8b890');
    g.rect(18, 42, 1, 6, '#5a4430'); g.rect(110, 42, 1, 6, '#5a4430');
    for (let k = 0; k < 9; k++) bonhomme(g, 24 + k * 10, 45, 6, { u: '#5a5048', c: '#4a4038', p: '#c8a890', d: '#3a3028' }, k % 3, false);
    // pionniers dans la tranchée, un Feldgendarm, un sous-officier
    [[14, 57], [44, 57], [90, 58], [136, 57], [238, 58]].forEach(([x, b], i) => bonhomme(g, x, b, 7, PCOL, i % 3, false));
    bonhomme(g, 114, 47, 8, { u: '#5a6050', c: '#30362a', p: '#c8a890', d: '#2a2e24' }, 0, true);
    // des caisses grises de mines S, empilées
    caisses(g, 72, 76, 6);
    g.anims.braseros = [[166, 52], [212, 54], [40, 60]];
    [[166, 52], [212, 54], [40, 60]].forEach(([x, y]) => { g.rect(x - 2, y, 5, 3, '#2a2420'); g.rect(x - 1, y + 3, 1, 2, '#2a2420'); g.rect(x + 1, y + 3, 1, 2, '#2a2420'); });
  };
  ANIM['chantier-lignes'] = (a, t, an) => {
    (an.braseros || []).forEach(([x, y], i) => { flammes(a, t, x - 2, y, 5, 5, i * 3); fumeeLourde(a, t, x, y - 5, 12, 2, FUMEE_C, -0.6, 0.6); });
    // la bétonnière qui tourne
    const k = t % 4; a.set(146 + k * 2, 44, '#8a8e86'); a.set(154 - k * 2, 48, '#8a8e86');
    // les pelletées de terre qui volent hors de la tranchée
    for (let i = 0; i < 6; i++) { const p = (t + i * 9) % 18; if (p < 6) { const x = 14 + i * 40, y = 52 - p + Math.round(p * p / 8); a.set(x + p, y, '#8a7a5e'); a.set(x + p + 1, y + 1, '#7a6a50'); } }
    // le vent de novembre, des corbeaux
    oiseaux(a, t, 130, 12, '#2a2a2a');
    particules(a, t, 6, ['#c8ccd0'], -0.5, 0.2, 0, 50);
  };

  /* --- la Brise en janvier : la rive nord dans les saules enneigés, la rivière gelée, le fort de rondins de Germie sur la butte, le pont de bois --- */
  DECORS['brise-hiver'] = function (g) {
    degrade(g, 0, 32, ['#9aa2ae', '#aeb4bc', '#c4c6c8']);
    montagnes(g, 24, 4, '#9aa0aa', '#8e949e', 0, 77);
    // la rive sud, en face : la neige, la butte, le fort de rondins, les tours, la forge
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 22) * 1.5) - (x > 120 && x < 200 ? Math.round(6 * Math.sin((x - 120) / 80 * Math.PI)) : 0); for (let y = h; y < 44; y++) g.set(x, y, hash(x, y) % 6 ? '#e4e8ec' : '#d0d6dc'); }
    g.rect(134, 20, 52, 6, '#5a4430'); for (let x = 134; x < 186; x += 2) { g.rect(x, 18, 1, 8, '#4a3626'); g.set(x, 17, '#e8ecf0'); }
    g.rect(136, 10, 6, 10, '#4a3626'); g.rect(134, 9, 10, 2, '#e8ecf0'); g.rect(178, 10, 6, 10, '#4a3626'); g.rect(176, 9, 10, 2, '#e8ecf0');
    g.rect(156, 22, 8, 4, '#2a2018');
    g.anims.bannieres = [[150, 8, 'g'], [160, 8, 'v'], [170, 8, 'c']];
    [[150, 8], [160, 8], [170, 8]].forEach(([x, y]) => g.rect(x, y, 1, 10, '#3a2a1c'));
    g.rect(196, 30, 10, 6, '#5a4a3a'); for (let k = 0; k < 6; k++) g.rect(195 + k, 29 - k, 12 - 2 * k, 1, '#e8ecf0'); g.anims.forge = [202, 23];
    // la tranchée maladroite de Germie, trop large, sans traverses
    for (let x = 100; x < 230; x++) g.set(x, 38 + ((x >> 3) % 2 ? 1 : 0), '#6a5a48');
    // la rivière gelée, grise, et le pont de bois presque fini
    for (let y = 44; y < 58; y++) for (let x = 0; x < W; x++) g.set(x, y, (x * 3 + y * 7) % 23 === 0 ? '#e8eef2' : (hash(x >> 2, y) % 5 ? '#9aaab4' : '#8a9aa6'));
    for (let x = 40; x < 210; x += 7) g.rect(x, 40 + Math.round((x - 40) / 40), 1, 14, '#4a3626');
    g.rect(40, 42, 150, 2, '#6a5236'); for (let x = 40; x < 190; x += 3) g.set(x, 41, '#e8ecf0');
    // la rive nord, au premier plan : la neige, les saules enneigés, les trous des guetteurs
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 9 ? '#eef2f4' : '#d8dee2');
    [[10, 70], [48, 66], [92, 72], [214, 68], [244, 74]].forEach(([x, b]) => { g.rect(x, b - 12, 2, 12, '#3a3028'); for (let k = 0; k < 18; k++) { const a = -1.2 + k * 0.14, L = 8 + hash(x, k) % 6; for (let j = 0; j < L; j++) g.set(x + Math.round(Math.sin(a) * j), b - 12 - Math.round(Math.cos(a) * j * 0.7), j > L - 2 ? '#e8ecf0' : '#5a4a3a'); } });
    // les guetteurs en blouse blanche, à plat ventre, et la toile blanche du trou
    [[120, 66], [150, 68], [178, 66]].forEach(([x, b]) => { g.rect(x, b - 2, 12, 3, '#dfe4e8'); g.rect(x + 2, b - 3, 8, 1, '#c8ced4'); g.rect(x + 10, b - 2, 4, 1, '#2a2a28'); });
    g.rect(162, 67, 6, 1, '#1a1a1a'); g.set(161, 66, '#4a5a6a');                       // la lunette du Mauser
  };
  ANIM['brise-hiver'] = (a, t, an) => {
    (an.bannieres || []).forEach(([x, y, c], i) => fanion(a, t, x + 1, y, 5, 3, c === 'v' ? VERM.c1 : c === 'c' ? '#3a5a9a' : '#2e6a3e', c === 'v' ? VERM.c2 : c === 'c' ? '#e8ecf0' : '#1e4a2a', i));
    if (an.forge) fumeeLourde(a, t, an.forge[0], an.forge[1] + 6, 16, 3, FUMEE, -0.5, 0.7);
    // une sentinelle qui fait les cent pas sur la palissade
    const s = Math.abs(((t >> 1) % 40) - 20); bonhomme(a, 140 + s * 2, 17, 4, PVER, (t >> 1) % 3, true);
    // la neige qui tombe, fine
    for (let k = 0; k < 60; k++) { const x = (hash(k, 3) % W + Math.floor(t * 0.4)) % W, y = (hash(k, 5) % H + Math.floor(t * 0.7)) % H; a.set(x, y, '#ffffff'); }
  };

  /* --- Roncel, la nuit du 19 janvier : le moulin pris dans la glace, la maison du meunier éclairée à l'étage, les deux sentinelles au brasero, l'église --- */
  DECORS['roncel-nuit'] = function (g) {
    degrade(g, 0, 40, ['#04060c', '#0a0e1a', '#141a28', '#1c2232']);
    for (let i = 0; i < 70; i++) g.set(hash(i, 21) % W, hash(i, 22) % 30, i % 4 ? '#3a4058' : '#c8d0e0');
    // le bois, au fond
    for (let x = -2; x < W; x += 6) { const h = 10 + hash(x, 2) % 8; for (let k = 0; k < h; k++) { const e = Math.round((k / h) * 3); g.rect(x - e + 2, 36 - h + k, 2 * e + 1, 1, '#0a100c'); } }
    // la neige du village, bleutée sous la lune
    for (let y = 36; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 8 ? (y < 56 ? '#5a6478' : '#66708a') : '#4e586c');
    // l'église et son clocher, à gauche
    g.rect(14, 22, 26, 16, '#2e3240'); for (let k = 0; k < 8; k++) g.rect(12 + k, 21 - k, 30 - 2 * k, 1, k % 2 ? '#3a4050' : '#8a94a8');
    clocher(g, 34, 22, 12, '#2e3240', '#8a94a8');
    // les croix du cimetière
    for (let k = 0; k < 7; k++) { const x = 4 + k * 6, b = 48 + (k % 2); g.rect(x, b - 4, 1, 4, '#2a2a30'); g.rect(x - 1, b - 3, 3, 1, '#2a2a30'); }
    g.rect(0, 50, 48, 1, '#3a4050');
    // le moulin, la roue prise dans la glace, le bief gelé
    g.rect(150, 24, 30, 24, '#3a3a42'); for (let k = 0; k < 10; k++) g.rect(148 + k, 23 - k, 34 - 2 * k, 1, k % 2 ? '#4a505e' : '#9aa4b8');
    ell2(g, 184, 44, 7, 7, '#2a2018'); ell2(g, 184, 44, 5, 5, '#5a6478'); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.set(184 + Math.round(Math.cos(a) * 6), 44 + Math.round(Math.sin(a) * 6), '#3a2a1e'); }
    for (let y = 50; y < 58; y++) for (let x = 140; x < W; x++) g.set(x, y, (x + y) % 9 === 0 ? '#c8d8e8' : '#8a9cb0');
    g.rect(170, 49, 14, 4, '#2a2a32');                                                   // l'arche de pierre
    // deux maisons du village, derrière le bief, toits sous la neige, volets clos
    [[204, 46, 18, 12], [230, 47, 20, 14]].forEach(([x, b, w, h]) => { g.rect(x, b - h, w, h, '#34363e'); for (let k = 0; k < Math.ceil(w / 2); k++) g.rect(x - 1 + k, b - h - 1 - k, w + 2 - 2 * k, 1, k % 2 ? '#4a505e' : '#a0aac0'); g.rect(x + 3, b - h + 4, 3, 3, '#1a1a22'); g.rect(x + w - 6, b - h + 4, 3, 3, '#1a1a22'); });
    // la maison du meunier : un étage, une fenêtre éclairée, la cheminée qui fume
    g.rect(84, 26, 44, 28, '#3a3a40'); for (let k = 0; k < 11; k++) g.rect(82 + k, 25 - k, 48 - 2 * k, 1, k % 2 ? '#4a505e' : '#a0aac0');
    g.rect(116, 8, 4, 10, '#2e2e36');
    g.rect(96, 32, 6, 5, '#e8b860'); g.rect(98, 32, 1, 5, '#5a3a1c'); g.anims.fen = [96, 32];
    g.rect(112, 32, 6, 5, '#1a1a22'); g.rect(90, 44, 6, 5, '#1a1a22'); g.rect(104, 42, 8, 12, '#1e1610');
    // le brasero et les deux sentinelles
    g.rect(104, 60, 5, 3, '#2a2420');
    bonhomme(g, 96, 62, 8, PVER, 0, true); bonhomme(g, 116, 62, 8, PVER, 0, true);
    // les traces des blouses blanches dans la neige, depuis le cimetière
    for (let k = 0; k < 20; k++) g.set(48 + k * 2, 60 + Math.round(Math.sin(k / 3) * 2), '#3e4658');
  };
  ANIM['roncel-nuit'] = (a, t, an) => {
    flammes(a, t, 104, 60, 5, 5, 2);
    lueur(a, t, 88, 46, 40, 20, '255,170,90', 0.05, 0.03);
    fumeeLourde(a, t, 118, 8, 14, 3, ['#3a4050', '#4a5060', '#2e3440'], -0.6, 0.5);
    const f = an.fen; if (f && (t % 43) < 3) a.rect(f[0] + 3, f[1] + 1, 2, 4, '#3a2410');      // l'ombre de Moreuil qui écrit
    // trois silhouettes blanches qui rampent vers la maison
    for (let k = 0; k < 3; k++) { const x = 62 + k * 7 + ((t >> 3) % 4); a.rect(x, 63 + (k % 2), 5, 2, '#d8dee8'); }
  };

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
    const image = () => { ctx.putImageData(base, 0, 0); animerCommun(a, t, g.anims); if (anim) anim(a, t, g.anims); t++; };
    image();
    boucles.set(canvas, setInterval(() => { if (!document.hidden && canvas.isConnected) image(); }, 125));
  };
})();
