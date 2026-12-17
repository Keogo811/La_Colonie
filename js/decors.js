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
  function bf109(g, x0, base) {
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
    g.rect(x0 + 16, base - 6, 1, 5, N); g.rect(x0 + 14, base - 2, 4, 2, N);                                   // le train
    g.rect(x0 + 55, base - 5, 1, 3, N); g.set(x0 + 55, base - 2, N);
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

  DECORS['plateau-targaien'] = function (g) {
    // le haut plateau targaien en mai : herbe rase, neige sur les crêtes, un village de pierre brûlé par les siens
    ciel(g, '#8a96a8', '#aeb6c2', 30);
    montagnes(g, 30, 18, '#6a7080', '#5a6070', 3, 11);
    for (let y = 30; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 11 === 0 ? '#8a8a6a' : (hash(x >> 2, y >> 1) % 3 ? '#6e7256' : '#646a4e'));
    for (let i = 0; i < 40; i++) g.set(hash(i, 3) % W, 34 + hash(i, 7) % 40, '#dfe4ea');                    // plaques de neige
    [[30, 52, 16, 9], [50, 54, 12, 8], [70, 51, 18, 10], [96, 53, 12, 8], [116, 52, 14, 9]].forEach(([x, b, w, h], i) => maisonPierre(g, x, b, w, h, '#4a4038', true));
    for (let x = 22; x < 140; x++) if (hash(x, 55) % 3) g.set(x, 55, '#3a3830');                            // le muret noirci
    // les cairns de la piste, et la colonne qui monte, au loin
    [160, 182, 204, 226].forEach(x => { g.rect(x, 44, 3, 4, '#7a7a70'); g.rect(x + 1, 42, 1, 2, '#8a8a80'); });
    for (let k = 0; k < 40; k++) { const x = 150 + k * 2.5, y = 46 - k * 0.3; g.set(x, y, k % 5 === 0 ? '#3a3a30' : '#4a4a3e'); }
    for (let y = 58; y < H; y++) for (let x = Math.round(190 - (y - 58) * 3); x < 214 + (y - 58) * 2; x++) g.set(x, y, (x + y) % 5 ? '#7a7464' : '#6a6456');
    g.anims.flammes.push({ x: 39, y: 45 }, { x: 78, y: 43 }, { x: 122, y: 45 });
  };
  DECORS['defile-loup'] = function (g) {
    // le défilé du Loup : un couloir entre deux falaises, la neige de printemps au fond, la route au milieu
    ciel(g, '#9aa4b4', '#c0c6d0', 26);
    for (let x = 0; x < W; x++) {
      const gauche = 96 - Math.round(Math.abs(Math.sin(x / 9)) * 6), droite = 160 + Math.round(Math.abs(Math.sin(x / 7)) * 6);
      for (let y = 0; y < H; y++) {
        const prof = x < 128 ? (gauche - x) : (x - droite);
        const falaise = x < gauche - y * 0.4 || x > droite + y * 0.4;
        if (falaise) g.set(x, y, (hash(x >> 1, y >> 2) % 4 ? '#5a5650' : '#4a4640'));
        else if (y < 24) continue;
        else g.set(x, y, y < 30 ? '#e6eaf0' : (hash(x, y) % 6 ? '#8a8476' : '#7a7466'));
        if (falaise && prof < 3 && prof > -1) g.set(x, y, '#3a3632');
      }
    }
    for (let x = 0; x < W; x++) for (let y = 0; y < 8; y++) if (g.px[y][x] === '#5a5650' && hash(x, y) % 3 === 0) g.set(x, y, '#e6eaf0');  // la neige sur les crêtes
    for (let y = 40; y < H; y++) { const l = 10 + (y - 40) * 1.5; for (let x = Math.round(128 - l); x < 128 + l; x++) g.set(x, y, (x + y) % 4 ? '#6e6a5e' : '#625e52'); }
    // les cavaliers targaiens sur la crête de droite, les pots à feu fumant à la selle
    for (let i = 0; i < 9; i++) { const x = 176 + i * 8, y = 10 + (i % 3); g.rect(x, y, 4, 2, '#3a2a22'); g.set(x + 1, y - 2, '#2a2420'); g.set(x + 1, y - 3, '#6a5a4a'); g.set(x + 4, y - 1, '#2a2420'); if (i % 2) g.set(x - 1, y - 1, '#c86a2a'); }
    // la colonne au fond du défilé : camions, demi-chenillés
    [100, 118, 136].forEach((x, i) => { g.rect(x, 34, 12, 5, i === 1 ? '#3a4036' : '#4a4e44'); g.rect(x + 1, 32, 4, 2, '#3a3e36'); g.set(x + 2, 39, '#1a1a1a'); g.set(x + 9, 39, '#1a1a1a'); });
  };
  DECORS['piste-avion'] = function (g) {
    // la piste de Trières-Nord : un pré roulé au rouleau compresseur, une manche à air, le 109 et ses fûts d'essence
    ciel(g, '#8eb0d0', '#c4d6e4', 34);
    for (let x = 0; x < W; x++) { const h = 30 + Math.round(Math.sin(x / 30) * 2); for (let y = h; y < 36; y++) g.set(x, y, '#5a6a6a'); }
    for (let y = 34; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 7 ? (y > 50 && y < 60 ? '#7a8a5a' : '#6a7a4a') : '#5a6a3e');
    for (let x = 0; x < W; x += 16) g.rect(x, 54, 8, 1, '#e8e4d8');                                          // le balisage de la piste
    g.rect(20, 40, 1, 18, '#4a4a4a');                                                                         // le mât de la manche à air
    bf109(g, 120, 66);
    [[200, 66], [207, 66], [214, 66], [203, 61]].forEach(([x, b]) => { g.rect(x, b - 6, 6, 6, '#3a4a3a'); g.rect(x, b - 6, 6, 1, '#5a6a5a'); g.set(x + 2, b - 4, '#c8c8c8'); });
    tente(g, 226, 50, 24, 12, '#6a6e52', '#4a4e3a');
    g.rect(60, 46, 26, 8, '#4a4e44'); g.rect(62, 43, 8, 3, '#3a3e36'); g.set(64, 54, '#1a1a1a'); g.set(80, 54, '#1a1a1a');  // le camion-citerne
  };
  DECORS['haut-targ'] = function (g) {
    // Haut-Targ : la citadelle des Targaiens, sur son rocher, sous les obus ; au premier plan, la batterie
    ciel(g, '#7a7e8a', '#9a9ca4', 30);
    montagnes(g, 26, 14, '#5e6270', '#4e5260', 3, 40);
    for (let y = 30; y < 58; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#6e6a58' : '#625e4e');
    for (let x = 60; x < 200; x++) { const h = 40 - Math.round(Math.sin((x - 60) / 140 * Math.PI) * 16); for (let y = h; y < 58; y++) g.set(x, y, (hash(x >> 1, y >> 1) % 4) ? '#5a5248' : '#4a4238'); }
    for (let x = 84; x < 176; x++) { const top = 26 + (x % 14 < 3 ? -3 : 0) + (x > 120 && x < 136 ? -8 : 0); for (let y = top; y < 34; y++) g.set(x, y, y === top ? '#9a9488' : (hash(x, y) % 5 ? '#7a7468' : '#6a6458')); }
    [[100, 18], [128, 10], [160, 18]].forEach(([x, t]) => { g.rect(x - 4, t, 9, 16, '#7a7468'); for (let k = 0; k < 9; k += 2) g.set(x - 4 + k, t - 1, '#7a7468'); g.rect(x - 1, t + 4, 2, 3, '#1a1614'); });
    g.rect(112, 26, 10, 6, '#2a2420'); for (let k = 0; k < 6; k++) g.set(112 + hash(k, 1) % 10, 25 - k % 3, '#4a4238');   // la brèche
    for (let y = 58; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#6a6250' : '#5a5242');
    obusier(g, 22, 74); obusier(g, 206, 76);
    sacs(g, 0, 60, 78, 2); sacs(g, 190, W, 78, 2);
    g.anims.flammes.push({ x: 140, y: 24 }, { x: 96, y: 30 }, { x: 166, y: 28 });
  };
  DECORS['camp-peste'] = function (g) {
    // le camp devant Haut-Targ, la deuxième semaine : les tentes de l'infirmerie, la fosse à la chaux, les bûchers
    ciel(g, '#6e7078', '#8a8a8e', 26);
    montagnes(g, 26, 10, '#5a5e68', '#4a4e58', 3, 70);
    for (let y = 26; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#5e5a4a' : '#544e40');
    [[16, 52], [52, 50], [88, 53]].forEach(([x, b]) => { tente(g, x, b, 30, 14, '#b8b2a0', '#8a8474'); g.rect(x + 13, b - 9, 4, 4, '#f0ece0'); g.rect(x + 14, b - 9, 2, 4, '#b02020'); g.rect(x + 13, b - 8, 4, 2, '#b02020'); });
    for (let y = 60; y < 70; y++) for (let x = 130 + (y - 60); x < 200 - (y - 60); x++) g.set(x, y, y === 60 ? '#e8e8e0' : (hash(x, y) % 3 ? '#d8d8cc' : '#c4c4b4'));   // la fosse, et la chaux
    for (let i = 0; i < 7; i++) g.rect(138 + i * 8, 62 + (i % 2), 6, 2, '#6a6458');                          // des formes sous la chaux
    [[214, 58], [238, 60]].forEach(([x, b]) => { for (let k = 0; k < 5; k++) g.rect(x - 8 + k, b - k * 2, 16 - 2 * k, 2, k % 2 ? '#4a3a2a' : '#5a4632'); });   // les bûchers
    g.anims.flammes.push({ x: 212, y: 50 }, { x: 216, y: 50 }, { x: 236, y: 52 }, { x: 240, y: 52 });
    // deux silhouettes masquées, des civières
    [[120, 62], [112, 64]].forEach(([x, y]) => { g.rect(x, y - 10, 4, 10, '#2e3229'); g.rect(x, y - 13, 4, 3, '#2e3229'); g.set(x + 1, y - 12, '#8fa6ac'); g.set(x + 3, y - 12, '#8fa6ac'); g.set(x + 2, y - 11, '#5c6150'); });
    g.rect(100, 66, 14, 2, '#8a7a5a');
  };
  DECORS['foret-germie'] = function (g) {
    // la forêt de Germie en août : hêtres, la route qui s'enfonce, un demi-chenillé qui brûle sur le bas-côté
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 50 ? (hash(x >> 1, y >> 1) % 4 ? '#2e3e24' : '#3a4a2c') : (hash(x, y) % 5 ? '#3e3a28' : '#4a4430'));
    for (let i = 0; i < 26; i++) { const x = hash(i, 5) % W, w = 3 + hash(i, 9) % 4; for (let y = 0; y < 66; y++) g.rect(x, y, w, 1, (y + i) % 9 === 0 ? '#5a5a50' : '#6e6e64'); g.set(x, 66, '#2a2a20'); }
    for (let i = 0; i < 120; i++) g.set(hash(i, 21) % W, hash(i, 23) % 40, hash(i, 2) % 3 ? '#9ab868' : '#6a8a44');     // le soleil dans les feuilles
    for (let y = 50; y < H; y++) { const l = 12 + (y - 50) * 2.4; for (let x = Math.round(128 - l); x < 128 + l; x++) g.set(x, y, (x + y) % 5 ? '#6a604a' : '#5e5440'); }
    vehicule(g, 170, 72, true);
    g.anims.flammes.push({ x: 180, y: 60 }, { x: 186, y: 59 }, { x: 192, y: 61 });
    for (let k = 0; k < 12; k++) g.set(120 + k * 3, 54 + (k % 2), '#2a2620');                                // le câble tendu en travers de la route
  };
  DECORS['valcourt'] = function (g) {
    // Valcourt, la capitale de Ferrand : remparts de grès, tours carrées, les bannières vertes au cerf, la brèche du matin
    ciel(g, '#9ab0c4', '#c8d2da', 22);
    for (let y = 22; y < 40; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#6e8a52' : '#7a9a5c');
    for (let x = 30; x < 230; x++) { for (let y = 24; y < 44; y++) g.set(x, y, (y % 4 === 0 || (x + Math.floor(y / 4) * 3) % 9 === 0) ? '#a08a62' : '#b89c70'); if (x % 6 < 3) g.rect(x, 22, 1, 2, '#b89c70'); }
    [[40, 12], [90, 10], [150, 8], [214, 12]].forEach(([x, t]) => { g.rect(x - 6, t, 13, 34 - t + 10, '#b0946a'); for (let k = 0; k < 13; k += 3) g.rect(x - 6 + k, t - 2, 2, 2, '#b0946a'); g.rect(x - 1, t + 6, 2, 4, '#2a2018'); });
    for (let y = 26; y < 44; y++) for (let x = 112 - (y - 26) * 0.4; x < 130 + (y - 26) * 0.6; x++) g.set(x, y, hash(x | 0, y) % 3 ? '#4a3a2a' : '#6a5a44');   // la brèche
    for (let k = 0; k < 20; k++) g.set(108 + hash(k, 4) % 30, 42 + hash(k, 6) % 6, '#9a8460');
    [[60, 26], [180, 26], [214, 14]].forEach(([x, y]) => g.anims.bannieres.push({ x0: x, y0: y - 12, c1: '#2e6a46', c2: '#1f4a30', or: '#d4af5a' }));
    for (let y = 44; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 6 ? '#6a7a4a' : '#5a6a3e');
    obusier(g, 30, 76); sacs(g, 0, 70, 79, 2);
    foule(g, 150, 250, 64, 30, ['#3a4036', '#4a4e44', '#5a4a3a', '#2e3229']);
    g.anims.flammes.push({ x: 118, y: 30 }, { x: 126, y: 34 });
  };
  DECORS['telepherique'] = function (g) {
    // une gorge de l'Himeron : l'aqueduc de Romen sur ses arches, et les câbles de bronze des cabines hydrauliques
    ciel(g, '#a0aec0', '#cad2dc', 18);
    montagnes(g, 24, 16, '#6e7280', '#5e6270', 7, 5);
    for (let x = 0; x < W; x++) for (let y = 24; y < H; y++) {
      const bord = x < 70 - (y - 24) * 0.6 || x > 186 + (y - 24) * 0.6;
      g.set(x, y, bord ? (hash(x >> 1, y >> 1) % 4 ? '#6a6458' : '#5a5448') : (y > 66 ? (hash(x, y) % 3 ? '#4a6a7a' : '#5a7a8a') : (hash(x >> 1, y >> 1) % 5 ? (y < 44 ? '#4a4a50' : '#3a3a40') : '#2e2e34')));
    }
    for (let x = 40; x < 216; x++) { for (let y = 30; y < 34; y++) g.set(x, y, y === 30 ? '#e8e4d8' : '#d4cec0'); }     // le canal de l'aqueduc
    for (let k = 0; k < 8; k++) { const x0 = 48 + k * 21; for (let y = 34; y < 66; y++) { g.set(x0, y, '#cec8b8'); g.set(x0 + 1, y, '#bcb6a6'); g.set(x0 + 2, y, '#cec8b8'); } for (let a = 0; a <= 18; a++) g.set(x0 + 3 + a, 34 + Math.round(Math.sin(a / 18 * Math.PI) * 4), '#bcb6a6'); }
    // les deux tours de câbles, les câbles, et les roues à aubes qui les tirent
    [[28, 20], [226, 22]].forEach(([x, t]) => { g.rect(x - 3, t, 6, 46, '#7a6a4a'); g.rect(x - 6, t - 2, 12, 3, '#9a7a3a'); ell2(g, x, t + 20, 4, 4, '#8a6a30'); ell2(g, x, t + 20, 2, 2, '#4a3a20'); });
    for (let x = 28; x < 226; x++) { const y = Math.round(18 + Math.pow((x - 127) / 99, 2) * -6 + 6); g.set(x, y, '#9a7a3a'); g.set(x, y + 4, '#7a6030'); }
  };
  DECORS['marche-brulee'] = function (g) {
    // la Marche orientale en septembre : les blés brûlés par Romen, l'aqueduc coupé, les fermes vides
    ciel(g, '#8a7a6a', '#a8968a', 30);
    for (let y = 30; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? (y < 44 ? '#3a342c' : '#2e2a24') : '#4a4036');
    for (let i = 0; i < 60; i++) g.set(hash(i, 8) % W, 32 + hash(i, 9) % 46, '#b8a888');                     // des épis épargnés
    for (let k = 0; k < 9; k++) { const x0 = 10 + k * 26; if (k === 4 || k === 5) continue; for (let y = 22; y < 44; y++) { g.set(x0, y, '#c8c0ae'); g.set(x0 + 1, y, '#b0a896'); } for (let a = 0; a < 24; a++) g.set(x0 + 2 + a, 22 + Math.round(Math.sin(a / 24 * Math.PI) * 3), '#b0a896'); g.rect(x0, 19, 26, 3, '#d4ccba'); }
    for (let k = 0; k < 14; k++) g.set(114 + hash(k, 2) % 40, 40 + hash(k, 3) % 6, '#c8c0ae');              // les pierres de l'arche tombée
    [[40, 58], [200, 56]].forEach(([x, b]) => maisonPierre(g, x, b, 18, 10, '#5a3a2e', true));
    g.anims.flammes.push({ x: 60, y: 40 }, { x: 150, y: 42 }, { x: 230, y: 38 });
  };
  DECORS['plaine-bataille'] = function (g) {
    // la plaine des Bornes, le 2 octobre au matin : les légions de Romen en carrés rouges, la ligne de la Colonie
    ciel(g, '#9aa8b8', '#c2cad2', 22);
    for (let x = 0; x < W; x++) { const h = 20 + Math.round(Math.sin(x / 40) * 2); for (let y = h; y < 24; y++) g.set(x, y, '#6a7466'); }
    for (let y = 23; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? (y < 44 ? '#7a7c56' : '#6e7050') : '#64664a');
    for (let k = 0; k < 7; k++) legion(g, 14 + k * 34, 26 + (k % 2) * 3, 12, 5, k % 3 === 1 ? '#a8323a' : '#9a1e2c');
    for (let k = 0; k < 4; k++) legion(g, 40 + k * 52, 38, 16, 3, '#6a5a3a');                                // les vassaux
    for (let x = 0; x < W; x += 2) if (hash(x, 1) % 3) g.set(x, 33 + (x % 4 === 0 ? 1 : 0), '#c8c4b8');     // les lances
    for (let y = 58; y < 62; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 3 ? '#5a5038' : '#4a4230');   // la tranchée
    sacs(g, 0, W, 62, 1);
    panzer4(g, 176, 78);
    g.anims.drapeaux.push({ x0: 31, y0: 44, w: 10, h: 12 }); g.rect(30, 43, 1, 20, '#3a3836');
  };
  DECORS['poste-commandement'] = function (g) {
    // le poste de la Direktorin : une ferme à mi-pente, la table des cartes sous une bâche, la radio, les sacs de sable
    ciel(g, '#a0acb8', '#c8ced6', 24);
    for (let y = 24; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 5 ? '#6a6c50' : '#5e6046');
    for (let y = 26; y < 40; y++) for (let x = 0; x < W; x++) if (hash(x, y) % 3 === 0) g.set(x, y, '#7a7c5a');
    maisonPierre(g, 10, 56, 50, 22, '#6a4a36', false);
    // la bâche, la table, la carte
    for (let x = 90; x < 190; x++) g.set(x, 34 + Math.round(Math.sin((x - 90) / 100 * Math.PI) * -3), '#6a6e52');
    for (let x = 90; x < 190; x++) g.rect(x, 35 + Math.round(Math.sin((x - 90) / 100 * Math.PI) * -3), 1, 2, '#5a5e44');
    [92, 188].forEach(x => g.rect(x, 34, 1, 26, '#4a3a2a'));
    g.rect(110, 50, 60, 3, '#6a5a40'); g.rect(112, 53, 2, 8, '#4a3a2a'); g.rect(166, 53, 2, 8, '#4a3a2a');
    g.rect(114, 48, 52, 2, '#e8e0c8'); for (let k = 0; k < 9; k++) g.set(118 + k * 5, 48 + (k % 2), k % 3 ? '#9a1e2c' : '#2a2a6a');
    // la radio, son antenne en fouet, les fils du téléphone de campagne
    g.rect(196, 46, 14, 10, '#3a4036'); g.rect(198, 48, 4, 2, '#1a1a1a'); g.rect(204, 48, 4, 4, '#5a6050'); g.rect(203, 16, 1, 30, '#2a2a2a');
    for (let x = 60; x < 250; x++) g.set(x, 66 + Math.round(Math.sin(x / 8)), '#2a2a24');
    sacs(g, 80, 250, 66, 3);
  };
  DECORS['ville-blanche'] = function (g) {
    // la ville blanche, en décembre : les murailles percées, les dômes verts, les incendies, la neige qui fond sur les gravats
    ciel(g, '#6a6c78', '#8a8a94', 50);
    for (let i = 0; i < 18; i++) { const x = 4 + i * 14, h = 14 + hash(i, 3) % 16; g.rect(x, 50 - h, 12, h, hash(i, 1) % 3 ? '#d8d2c4' : '#c8c2b4'); for (let r = 0; r < h - 4; r += 5) g.rect(x + 3, 52 - h + r, 2, 3, '#2a2a30'); }
    [[60, 18], [130, 8], [196, 16]].forEach(([x, t]) => { ell2(g, x, t + 8, 12, 9, '#4a7a66'); g.rect(x - 12, t + 8, 25, 10, '#dcd6c8'); g.rect(x, t - 3, 1, 4, '#d4af5a'); });
    for (let k = 0; k < 7; k++) g.set(128 + hash(k, 5) % 8, 8 + hash(k, 6) % 7, '#2a2a30');                  // le dôme du palais, percé
    for (let y = 46; y < 60; y++) for (let x = 0; x < W; x++) g.set(x, y, (y % 6 === 0 || (x + Math.floor(y / 6) * 5) % 14 === 0) ? '#c8c4b8' : '#e4e0d4');   // la muraille
    for (let y = 46; y < 60; y++) for (let x = 90 + (y - 46); x < 120 - (y - 46) * 0.3; x++) g.set(x, y, hash(x, y) % 3 ? '#4a4440' : '#6a6460');   // la brèche
    for (let y = 60; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, hash(x, y) % 4 ? '#6a645c' : (hash(x, y) % 7 ? '#5a544c' : '#e8e8ec'));
    g.anims.flammes.push({ x: 30, y: 34 }, { x: 70, y: 30 }, { x: 160, y: 32 }, { x: 222, y: 36 }, { x: 104, y: 44 });
  };
  DECORS['palais-romen'] = function (g) {
    // la salle du trône : marbre blanc, colonnes, le dôme crevé par un obus, les bannières au soleil d'or déchirées
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.set(x, y, y < 56 ? ((x + y * 2) % 23 === 0 ? '#c8c2b4' : '#ddd8cc') : ((Math.floor(x / 16) + Math.floor(y / 6)) % 2 ? '#bab4a6' : '#a8a294'));
    for (let x = 100; x < 156; x++) for (let y = 0; y < 14 - Math.abs(x - 128) / 5; y++) g.set(x, y, '#5a6070');   // le trou du dôme, le ciel gris
    for (let k = 0; k < 6; k++) { const x = 16 + k * 44; g.rect(x, 4, 10, 52, '#ece8de'); g.rect(x + 2, 4, 2, 52, '#d4cec0'); g.rect(x - 2, 2, 14, 3, '#c8c2b4'); g.rect(x - 2, 54, 14, 3, '#c8c2b4'); }
    [[48, 8], [180, 8]].forEach(([x, y]) => { g.rect(x, y, 12, 30, '#9a1e2c'); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.set(Math.round(x + 6 + Math.cos(a) * 3), Math.round(y + 12 + Math.sin(a) * 3), '#d4af5a'); } for (let k = 0; k < 12; k++) if (hash(k, x) % 2) g.set(x + k, y + 30 + hash(k, 1) % 4, '#9a1e2c'); g.rect(x + 7, y + 18, 3, 9, '#ddd8cc'); });
    // le trône, sur ses marches
    for (let k = 0; k < 4; k++) g.rect(104 + k * 3, 56 - k * 3, 48 - k * 6, 3, '#c8c2b4');
    g.rect(120, 28, 16, 20, '#8a6a30'); g.rect(122, 30, 12, 12, '#9a1e2c'); g.rect(118, 26, 20, 3, '#d4af5a');
    for (let i = 0; i < 30; i++) g.set(90 + hash(i, 2) % 80, 56 + hash(i, 3) % 20, hash(i, 4) % 2 ? '#8a8478' : '#6a6458');   // les gravats du dôme
  };
  const impact = (a, t, periode, pts, i0) => { pts.forEach(([x, y], i) => { const p = (t + i * 17 + (i0 || 0)) % periode; if (p === 0) { a.rect(x - 1, y - 1, 3, 3, '#fff0b0'); } else if (p < 3) { a.rect(x - 2, y - 2, 5, 4, p === 1 ? '#ffb040' : '#8a7a6a'); } else if (p < 14) fumee(a, t, x, y, Math.min(12, p), ['#5a5654', '#6a6664', '#7a7674']); }); };
  ANIM['plateau-targaien'] = (a, t) => { fumee(a, t, 38, 43, 26, ['#2a2626', '#3a3434']); fumee(a, t + 9, 77, 41, 30, ['#2a2626', '#3a3434']); fumee(a, t + 4, 121, 43, 22, ['#2a2626', '#3a3434']); particules(a, t, 18, ['#eef0f4'], -0.6, 0.3, 0, 60); oiseaux(a, t, 90, 14, '#1a1a1a'); };
  ANIM['defile-loup'] = (a, t) => { for (let i = 0; i < 9; i++) { const x = 176 + i * 8 - (t % 40) * 0.5, y = 10 + (i % 3) + ((t + i) % 4 < 2 ? 0 : 1); a.set(x + 1, y - 3, '#6a5a4a'); } impact(a, t, 46, [[110, 44], [140, 52], [124, 62]]); particules(a, t, 10, ['#e6eaf0'], -0.4, 0.2, 0, 30, 90, 170); };
  ANIM['piste-avion'] = (a, t) => { const f = t % 6; for (let k = 0; k < 6; k++) a.set(21 + k, 40 + Math.round(Math.sin((t + k) / 2) * (k / 4)) + (f < 3 ? 0 : 1) * (k > 3 ? 1 : 0), k % 2 ? '#e8e8e8' : '#e86a2a'); nuages(a, t, 4, 4, '#e8eef4', 0.3); if (t % 30 < 12) { for (let y = 47; y < 65; y++) if ((y + t) % 3 === 0) a.set(115, y, '#5a5a5a'); } };
  ANIM['haut-targ'] = (a, t) => { impact(a, t, 34, [[104, 28], [132, 22], [150, 30], [118, 34], [170, 26]]); if (t % 34 === 30) { a.rect(44, 60, 3, 3, '#fff0b0'); } if (t % 34 === 13) a.rect(228, 62, 3, 3, '#fff0b0'); fumee(a, t, 140, 22, 22, ['#3a3434', '#4a4442']); };
  ANIM['camp-peste'] = (a, t) => { fumee(a, t, 214, 50, 30, ['#3a3434', '#4a4442', '#5a5452']); fumee(a, t + 7, 238, 52, 26, ['#3a3434', '#4a4442']); particules(a, t, 30, ['#9a9aa2', '#8a8a92'], -0.2, 1.4, 0, 80); if (t % 20 < 10) a.set(122, 51, '#3a3e32'); };
  ANIM['foret-germie'] = (a, t) => { fumee(a, t, 186, 58, 34, ['#2a2626', '#3a3434', '#4a4442']); particules(a, t, 8, ['#9ab868', '#c8a040'], -0.3, 0.5, 0, 70); const p = t % 23; if (p < 2) a.set(40 + (t % 3) * 70, 30 + (t % 5), '#fff0b0'); };
  ANIM['valcourt'] = (a, t) => { impact(a, t, 30, [[100, 30], [122, 28], [150, 32], [70, 34]]); if (t % 30 === 25) a.rect(48, 58, 3, 3, '#fff0b0'); };
  ANIM['telepherique'] = (a, t) => { [0, 70, 140].forEach((o, i) => { const x = 28 + ((t * 1.2 + o) % 198), y = Math.round(18 + Math.pow((x - 127) / 99, 2) * -6 + 6) + 1; a.rect(x - 3, y + 1, 7, 6, '#8a6a30'); a.rect(x - 2, y + 2, 5, 2, '#c8b070'); a.set(x, y, '#5a4a2a'); }); for (let k = 0; k < 4; k++) { const y = 34 + ((t + k * 9) % 32); a.set(120 + k * 2, y, '#9ab8c8'); } };
  ANIM['marche-brulee'] = (a, t) => { fumee(a, t, 60, 40, 36, ['#2a2626', '#3a3434']); fumee(a, t + 5, 150, 42, 34, ['#2a2626', '#3a3434']); fumee(a, t + 11, 230, 38, 30, ['#2a2626', '#3a3434']); particules(a, t, 26, ['#8a8478', '#6a6458'], -0.5, 0.4, 0, 80); };
  ANIM['plaine-bataille'] = (a, t) => { impact(a, t, 40, [[40, 30], [96, 28], [150, 32], [210, 30], [120, 40]]); avionVol(a, t, 160, 10); nuages(a, t, 3, 3, '#dfe4ea', 0.2); };
  ANIM['poste-commandement'] = (a, t) => { if (t % 8 < 4) a.set(205, 49, '#ff4040'); impact(a, t, 60, [[30, 30], [240, 28]]); avionVol(a, t, 220, 8); };
  ANIM['ville-blanche'] = (a, t) => { impact(a, t, 32, [[52, 26], [128, 16], [190, 24], [100, 48]]); fumee(a, t, 70, 28, 28, ['#2a2626', '#3a3434']); fumee(a, t + 8, 160, 30, 26, ['#2a2626', '#3a3434']); particules(a, t, 24, ['#e8e8ec', '#c8c8cc'], -0.2, 0.5, 0, 80); };
  ANIM['palais-romen'] = (a, t) => { particules(a, t, 24, ['#eef0f4', '#c8c8d0'], -0.1, 0.4, 0, 56, 104, 152); particules(a, t, 10, ['#c8c2b4'], 0, 0.2, 10, 70, 100, 160); };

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
