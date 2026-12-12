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
    const image = () => { ctx.putImageData(base, 0, 0); animerCommun(a, t, g.anims); if (anim) anim(a, t, g.anims); t++; };
    image();
    boucles.set(canvas, setInterval(() => { if (!document.hidden && canvas.isConnected) image(); }, 125));
  };
})();
