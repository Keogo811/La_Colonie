/* La Colonie — portraits en pixel art (base : grille, décors, Alexandra, silhouettes).
   Chaque portrait est dessiné sur une grille 96×96 puis recadré en 80×80. */
(function () {
  const LC = window.LA_COLONIE = window.LA_COLONIE || {};
  const W = 96, H = 96;

  LC.grille = function () {
    const px = Array.from({ length: H }, () => Array(W).fill(null));
    const fig = Array.from({ length: H }, () => Array(W).fill(false));
    const set = (x, y, c, f = true) => {
      x = Math.round(x); y = Math.round(y);
      if (x < 0 || y < 0 || x >= W || y >= H || !c) return;
      px[y][x] = c; if (f) fig[y][x] = true;
    };
    const get = (x, y) => (px[y] && px[y][x]);
    const ell = (cx, cy, rx, ry, fn) => {
      for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++)
        for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
          const nx = (x - cx) / rx, ny = (y - cy) / ry;
          if (nx * nx + ny * ny <= 1) set(x, y, fn(x, y, nx, ny));
        }
    };
    const contour = (couleur) => {
      const pts = [];
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        if (fig[y][x]) continue;
        if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => fig[y + dy] && fig[y + dy][x + dx])) pts.push([x, y]);
      }
      pts.forEach(([x, y]) => px[y][x] = couleur);
    };
    const rendu = (canvas, X0 = 8, Y0 = 10) => {
      if (LC.avantRendu) LC.avantRendu(api);
      const S = 80, ctx = canvas.getContext('2d');
      if (canvas.width !== S) { canvas.width = S; canvas.height = S; }
      ctx.clearRect(0, 0, S, S);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c = px[y + Y0][x + X0]; if (c) { ctx.fillStyle = c; ctx.fillRect(x, y, 1, 1); } }
    };
    const api = { px, fig, set, get, ell, contour, rendu, W, H };
    return api;
  };

  /* ---------- le masque à gaz (chapitre XV) : caoutchouc, deux oculaires, la cartouche filtrante ----------
     z = { cx, yeux, ecart, top, chin, peau: [clair, moyen, ombre, sombre] } : la peau du visage devient du caoutchouc,
     en gardant ses ombres ; sous la ligne des sourcils, tout ce qui est entre les deux bords du visage est recouvert. */
  LC.masqueScene = false;
  LC.poserMasque = function (g, z) {
    const { px } = g, cx = z.cx || 48, peau = z.peau, CAOU = ['#4d5243', '#3a3e32', '#2a2d24', '#1c1e18'];
    const idx = c => peau.indexOf(c);
    const haut = z.yeux - Math.max(4, Math.round(z.ecart * 0.55));
    for (let y = z.top; y <= z.chin + 1; y++) {
      const row = px[y]; if (!row) continue;
      let x0 = -1, x1 = -1;
      for (let x = 0; x < 96; x++) if (idx(row[x]) >= 0) { if (x0 < 0) x0 = x; x1 = x; }
      if (x0 < 0) continue;
      for (let x = x0; x <= x1; x++) {
        const i = idx(row[x]);
        if (i >= 0) g.set(x, y, CAOU[i]);
        else if (y >= haut) g.set(x, y, x < cx - (x1 - x0) * 0.3 ? CAOU[2] : CAOU[1]);
      }
    }
    const r = Math.max(3, Math.round(z.ecart * 0.5)), ey = z.yeux + 1;
    [cx - z.ecart, cx + z.ecart].forEach(ex => {
      g.ell(ex, ey, r + 1.2, r + 1.2, () => '#121310', false);
      g.ell(ex, ey, r, r, (x, y, nx, ny) => (nx > 0.2 && ny < -0.2) ? '#cfe0e4' : (nx + ny < -0.6 ? '#3e5257' : '#6f8a90'), false);
      g.set(ex + Math.round(r * 0.4), ey - Math.round(r * 0.5), '#ffffff', false);
    });
    // les sangles, sur les tempes
    [[cx - z.ecart - r - 2, -1], [cx + z.ecart + r + 2, 1]].forEach(([x, s]) => { for (let k = 0; k < 5; k++) g.set(x + s * k, ey - 1 - Math.round(k * 0.6), '#17180f', false); });
    // la cartouche filtrante, rivetée sous le nez, qui descend sur le menton
    const cy = Math.round(z.yeux + (z.chin - z.yeux) * 0.62), w = Math.max(3, Math.round(z.ecart * 0.45)), h = Math.max(6, Math.round((z.chin - z.yeux) * 0.55));
    for (let y = cy; y < cy + h; y++) for (let x = cx - w; x <= cx + w; x++) {
      const bord = x === cx - w || x === cx + w, rainure = (y - cy) % 3 === 2;
      g.set(x, y, bord ? '#23251c' : rainure ? '#3c4031' : (x > cx ? '#7a806a' : '#5c6150'), false);
    }
    for (let x = cx - w + 1; x < cx + w; x++) g.set(x, cy + h, '#1a1b14', false);
    g.set(cx, cy - 1, '#8d937c', false); g.set(cx - 1, cy - 1, '#5c6150', false); g.set(cx + 1, cy - 1, '#5c6150', false);
  };

  /* ---------------- DÉCORS ---------------- */
  const murs = {
    gris: ['#22202a', '#292733', '#1c1a23', '#131219'],
    froid: ['#141721', '#1a1e2a', '#10121a', '#0a0b11'],
    chaud: ['#2a2220', '#33291f', '#231c19', '#16110f']
  };
  function mur(g, teinte) {
    const [a, b, c, m] = murs[teinte];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const row = Math.floor(y / 8), off = (row % 2) * 8;
      const mortar = y % 8 === 7 || (x + off) % 16 === 15;
      g.px[y][x] = mortar ? m : [a, b, c][(Math.floor((x + off) / 16) * 7 + row * 3) % 3];
    }
  }
  function fenetre(g, nuit) {
    const out = '#0a090e';
    for (let y = 6; y < 50; y++) for (let x = 76; x < 91; x++) {
      if (y < 11 && (x < 79 || x > 87)) continue;
      let c = nuit ? '#1b2340' : '#9aa1b4';
      if (x === 83 || y === 26) c = '#15141b';
      else if (!nuit && (x + y) % 6 < 2) c = '#c5cbd8';
      else if (!nuit && y > 40) c = '#6b738c';
      else if (nuit && (x * 7 + y * 11) % 37 === 0) c = '#e8e4c8';
      g.px[y][x] = c;
    }
    for (let y = 5; y < 51; y++) { g.px[y][75] = out; g.px[y][91] = out; }
    for (let x = 75; x < 92; x++) g.px[50][x] = out;
    if (!nuit) for (let y = 14; y < 80; y++) for (let x = 62; x < 75; x++)
      if ((x + y) % 2 === 0 && ((x * 7 + y * 13) % 20) < (x - 62)) g.px[y][x] = murs.gris[1];
  }
  function chandelle(g, cx, cy) {
    for (let y = cy - 6; y <= cy + 6; y++) for (let x = cx - 6; x <= cx + 6; x++) {
      const d = Math.hypot(x - cx, y - cy);
      if (d < 6 && (x + y) % 2 === 0 && g.px[y]) g.px[y][x] = d < 3 ? '#3a3226' : '#262229';
    }
    g.px[cy - 2][cx] = '#fff1c8'; g.px[cy - 1][cx] = '#f2d79a'; g.px[cy][cx] = '#d8b46a'; g.px[cy + 1][cx] = '#6e5a3a';
  }

  LC.fond = function (g, lieu) {
    if (lieu === 'transparent') return;            // sprite sans décor
    switch (lieu) {
      case 'grande-salle': {
        mur(g, 'chaud');
        const banniere = (x0, c1, c2) => {
          for (let y = 0; y < 62; y++) for (let x = x0; x < x0 + 9; x++) {
            let c = (x - x0) % 3 === 0 ? c2 : c1;
            if (y > 55 && Math.abs(x - x0 - 4) > 61 - y) continue;
            g.px[y][x] = c;
          }
          for (let y = 18; y < 26; y++) for (let x = x0 + 2; x < x0 + 7; x++) g.px[y][x] = '#d4af5a';
        };
        banniere(6, '#7a1f24', '#5e171b'); banniere(80, '#1f3a6e', '#172c54');
        chandelle(g, 22, 40); chandelle(g, 74, 40);
        break;
      }
      case 'chambre': mur(g, 'froid'); chandelle(g, 17, 34); break;
      case 'colonie': mur(g, 'froid'); chandelle(g, 17, 34); break;
      case 'salle-a-manger': mur(g, 'chaud'); fenetre(g, true); chandelle(g, 16, 38); break;
      case 'bureau': {
        mur(g, 'chaud');
        for (let y = 4; y < 70; y++) for (let x = 2; x < 24; x++) {
          const shelf = y % 12 === 0;
          g.px[y][x] = shelf ? '#3b2a1c' : (((x * 3 + Math.floor(y / 12) * 5) % 7 < 3) ? '#5a3c28' : (x % 4 === 0 ? '#2b1f16' : '#6e4a2f'));
        }
        chandelle(g, 80, 36);
        break;
      }
      case 'exterieur': {
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
          let c = y < 30 ? '#8e96a6' : (y < 50 ? '#a3a9b5' : '#6f7a62');
          if (y >= 30 && y < 50 && (x + y * 3) % 11 === 0) c = '#959cab';
          const colline = 52 + Math.round(Math.sin(x / 9) * 4);
          if (y > colline) c = ((x + y) % 5 === 0) ? '#5d6852' : '#6a7559';
          g.px[y][x] = c;
        }
        for (let x = 4; x < 30; x += 9) for (let y = 44; y < 54; y++) for (let k = 0; k < 7; k++) {
          const toit = y < 48 && Math.abs(k - 3) <= y - 44;
          if (y >= 48 || toit) g.px[y][x + k] = y < 48 ? '#5a4a3c' : '#8a7a68';
        }
        break;
      }
      default: mur(g, 'gris'); fenetre(g, false);
    }
  };

  /* ---------------- ALEXANDRA, 9 ANS ---------------- */
  LC.dessinerAlexandraEnfant = function (canvas, lieu) {
    const g = LC.grille(); const { set, get, ell } = g;
    const C = {
      out: '#120d10',
      skinL: '#fbf0ea', skin: '#f5e3da', skinS: '#e2c5b8', skinD: '#c7a597', blush: '#efb4b2',
      hairD: '#4a3324', hair: '#7a5539', hairM: '#9a6e4b', hairH: '#c0946a',
      irisD: '#3f6b46', iris: '#79ab74', irisL: '#b8dca6', pupil: '#1d2a1c', white: '#ffffff', sclera: '#f6f1f2',
      lash: '#2a1b14', brow: '#6b4a33', lip: '#e0959c', lipD: '#c27a83',
      dress: '#e7b3bf', dressS: '#c98f9e', dressD: '#a9737f', collar: '#f6eff2', collarS: '#d9cdd2'
    };
    LC.fond(g, lieu || 'etude');
    // cheveux arrière + boucles qui tombent aux épaules
    ell(48, 43, 21, 21, () => C.hair);
    const boucle = (cx, cy) => ell(cx, cy, 3.2, 3.6, (x, y, nx, ny) => ny < -0.3 ? C.hairH : (nx > 0.4 || ny > 0.5 ? C.hairD : C.hairM));
    for (let y = 46; y <= 80; y += 5) {
      const o = ((y / 5) % 2) * 2;
      boucle(29 + o, y); boucle(25 + o, y + 2); boucle(67 - o, y); boucle(71 - o, y + 2);
    }
    // buste : robe rose pastel, col brodé blanc
    for (let y = 78; y < H; y++) {
      const t = Math.min(1, (y - 78) / 8), hw = 10 + t * 16;
      for (let x = Math.ceil(48 - hw); x <= Math.floor(47.99 + hw); x++) set(x, y, x < 48 - hw + 4 ? C.dressS : (x > 47 + hw - 3 ? C.dress : C.dress));
    }
    for (let y = 66; y < 80; y++) for (let x = 43; x <= 52; x++) set(x, y, x < 45 || y < 69 ? C.skinS : C.skin);
    for (let y = 76; y < H; y++) {
      const half = Math.max(1, 6 - (y - 76) * 0.35);
      for (let x = Math.ceil(48 - half); x <= Math.floor(47.99 + half); x++) set(x, y, (x + y) % 3 === 0 ? C.collarS : C.collar);
    }
    for (let x = 41; x <= 55; x++) set(x, 76, C.collar);
    // visage rond
    const top = 32, chin = 69, cheekY = 53;
    for (let y = top; y <= chin; y++) {
      let w;
      if (y <= cheekY) { const d = (y - cheekY) / (cheekY - top + 2); w = 17 * Math.sqrt(Math.max(0, 1 - d * d)); }
      else { const t = (y - cheekY) / (chin - cheekY); w = 17 * Math.sqrt(Math.max(0, 1 - Math.pow(t, 2.4))); }
      for (let x = Math.ceil(48 - w); x <= Math.floor(47.99 + w); x++) {
        const e = x - (48 - w);
        let c = C.skin;
        if (e < 3) c = C.skinS;
        if (x > 48 + w - 4 && y < 60) c = C.skinL;
        set(x, y, c);
      }
    }
    // frange légère, raie de côté
    const hl = x => 38 + Math.pow(Math.abs(x - 44) / 16, 2) * 6 - (x > 52 ? 2 : 0);
    for (let x = 29; x <= 67; x++) {
      for (let y = 22; y < hl(x); y++) {
        if (Math.pow((x - 48) / 21, 2) + Math.pow((y - 43) / 21, 2) > 1.02) continue;
        let c = C.hair;
        if ((x * 2 + y) % 7 === 0) c = C.hairM;
        if (y < 30 && (x + y) % 5 === 0) c = C.hairH;
        set(x, y, c);
      }
      const hy = Math.ceil(hl(x));
      if (get(x, hy) === C.skin || get(x, hy) === C.skinL) set(x, hy, C.skinS);
    }
    for (let y = 40; y <= 56; y++) { set(30, y, C.hair); set(31, y, C.hairM); set(65, y, C.hairM); set(66, y, C.hair); }
    // grands yeux vert pâle, ouverts
    const y0 = 50;
    const oeil = (ex, side) => {
      for (let x = ex - 3; x <= ex + 3; x++) set(x, y0 - 6 + (Math.abs(x - ex) > 2 ? 1 : 0), C.brow);
      for (let x = ex - 4; x <= ex + 4; x++) set(x, y0, C.lash);
      set(ex + side * 5, y0 - 1, C.lash);
      const rows = [C.irisD, C.iris, C.iris, C.irisL, C.irisL];
      for (let r = 0; r < 5; r++) { const w = r === 4 ? 1 : 2; for (let x = ex - w; x <= ex + w; x++) set(x, y0 + 1 + r, rows[r]); }
      set(ex, y0 + 2, C.pupil); set(ex, y0 + 3, C.pupil);
      set(ex - 1, y0 + 1, C.white); set(ex - 1, y0 + 2, C.white); set(ex + 1, y0 + 4, C.white);
      for (let y = y0 + 1; y <= y0 + 4; y++) { set(ex - 3, y, C.sclera); set(ex + 3, y, C.sclera); }
      for (let x = ex - 2; x <= ex + 2; x++) set(x, y0 + 6, C.skinS);
    };
    oeil(41, -1); oeil(55, 1);
    for (const ex of [41, 55]) for (let x = ex - 3; x <= ex + 2; x++) if (x % 2 === 0) { set(x, 58, C.blush); set(x + 1, 59, C.blush); }
    set(49, 59, C.skinS); set(48, 61, C.skinD);
    for (let x = 46; x <= 50; x++) set(x, 64, x === 46 || x === 50 ? C.skinS : C.lipD);
    for (let x = 47; x <= 49; x++) set(x, 65, C.lip);
    g.contour(C.out);
    g.rendu(canvas);
  };

  /* ---------------- SILHOUETTES (personnages pas encore dessinés) ---------------- */
  const roles = {
    duc: { habit: '#26385e', cheveux: '#8c8a86', accent: '#c9a860' },
    duchesse: { habit: '#d8cdb8', cheveux: '#7a5a3e', accent: '#8a9a7a' },
    senechal: { habit: '#7a1f24', cheveux: '#3a2e26', accent: '#b8b0a0' },
    clovis: { habit: '#5f7b9c', cheveux: '#d9b866', accent: '#ffffff' },
    garde: { habit: '#5a5f6a', cheveux: '#4a4038', accent: '#a7adb8' },
    servante: { habit: '#6c6a70', cheveux: '#5a4636', accent: '#d8d2cc' },
    nourrice: { habit: '#6e5a4e', cheveux: '#9a958e', accent: '#e0d6c8' },
    capitaine: { habit: '#6a6e78', cheveux: '#9a968e', accent: '#c4c8d0' }
  };
  LC.dessinerSilhouette = function (canvas, role, lieu) {
    const g = LC.grille(); const { set, ell } = g;
    const r = roles[role] || roles.garde;
    LC.fond(g, lieu);
    for (let y = 78; y < H; y++) {
      const t = Math.min(1, (y - 78) / 9), hw = 12 + t * 20;
      for (let x = Math.ceil(48 - hw); x <= Math.floor(47.99 + hw); x++) set(x, y, x > 47 + hw - 5 ? r.accent : r.habit);
    }
    for (let y = 64; y < 80; y++) for (let x = 43; x <= 53; x++) set(x, y, '#1a171c');
    ell(48, 48, 16, 20, () => '#1a171c');
    ell(48, 38, 16, 12, (x, y, nx, ny) => ny < 0 ? r.cheveux : '#1a171c');
    g.contour('#0a090e');
    // voile d'ombre : personnage encore à dessiner
    for (let y = 26; y < 72; y++) for (let x = 30; x < 66; x++) if ((x + y) % 2 === 0 && g.fig[y][x]) g.px[y][x] = '#141217';
    g.rendu(canvas);
  };
})();
