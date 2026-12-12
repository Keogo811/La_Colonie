/* La Colonie — décors larges en pixel art (256 × 80, affichés en grand).
   Ce sont des décors provisoires : la bande du haut aura plus tard ses propres illustrations. */
(function () {
  const LC = window.LA_COLONIE;
  const W = 256, H = 80;

  function grille() {
    const px = Array.from({ length: H }, () => Array(W).fill('#000'));
    const set = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < W && y < H && c) px[y][x] = c; };
    const rect = (x0, y0, w, h, c) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) set(x, y, typeof c === 'function' ? c(x, y) : c); };
    return { px, set, rect };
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
    halo(g, x, y - 2, 9, '#4a3a2a');
    g.rect(x - 1, y + 1, 3, 6, '#3a2a1c'); g.rect(x - 2, y, 5, 1, '#5a4430');
    g.set(x, y - 1, '#ffe7a0'); g.set(x, y - 2, '#ffd060'); g.set(x - 1, y - 1, '#f0a040'); g.set(x + 1, y - 1, '#f0a040'); g.set(x, y - 3, '#ff9a40');
  }
  function bougie(g, x, y) {
    halo(g, x, y - 1, 6, '#3c3226');
    g.rect(x, y, 1, 3, '#e8e0cc'); g.set(x, y - 1, '#ffe7a0'); g.set(x, y - 2, '#ffc860');
  }
  function fenetre(g, x0, y0, w, h, nuit) {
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
      for (let i = 0; i < 18; i++) { const tx = (i * 37) % W, th = 14 + (i * 7) % 10; for (let y = 0; y < th; y++) { const w = Math.round((th - y) * 0.45); for (let x = tx - w; x <= tx + w; x++) g.set(x, 50 - y, '#121016'); } }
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
  LC.LIEUX_DECORS = Object.keys(DECORS);

  LC.dessinerDecor = function (canvas, lieu) {
    const g = grille();
    (DECORS[lieu] || DECORS.noir)(g);
    if (canvas.width !== W) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext('2d');
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { ctx.fillStyle = g.px[y][x]; ctx.fillRect(x, y, 1, 1); }
  };
})();
