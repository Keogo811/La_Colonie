/* La Colonie — Adelheid en pied pour l'écran titre.
   Uniforme de la Colonie, fusil dans le dos, debout, elle attend. Presque tout est dans l'ombre :
   seul le bord gauche prend la lumière, et les yeux restent visibles sous la visière.
   Le regard se déplace (gauche, face, droite), elle cligne, la respiration soulève les épaules d'un pixel.
   Grille 60 × 200, affichée à l'échelle 3. */
(function () {
  const LC = window.LA_COLONIE;
  const W = 60, H = 200;
  const C = {
    uni: '#17161e', uniH: '#24222d', uniS: '#0e0d13',
    silver: '#a3a9bc', silverD: '#6d7286',
    skin: '#8f7369', skinD: '#5f4a45', ombreVisiere: '#3e302d',
    hair: '#121019', hairH: '#2f3650',
    cap: '#121117', capH: '#2a2834', visor: '#0b0a0f', visorH: '#4a4a5c',
    cuir: '#2b2119', cuirH: '#4a3a2c',
    metal: '#33363f', metalH: '#6b7080', bois: '#3a2617', boisH: '#5a3c24',
    botte: '#0c0b10', botteH: '#3a3a48',
    chemise: '#9a9eab', cravate: '#0e0d13',
    sclere: '#4c4252', iris: '#c4a1ff', paupiere: '#4a3935', bouche: '#6e4a50',
    liseré: '#4a4760'
  };

  LC.dessinerAdelPied = function (canvas, e) {
    e = e || {};
    const ctx = canvas.getContext('2d');
    if (canvas.width !== W) { canvas.width = W; canvas.height = H; }
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    const R = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
    const P = (x, y, c) => R(x, y, 1, 1, c);
    const ligne = (x0, y0, x1, y1, ep, couleur) => {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let i = 0; i <= n; i++) {
        const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n);
        const c = typeof couleur === 'function' ? couleur(x, y, i / n) : couleur;
        R(x, y, ep, 1, c);
      }
    };
    const oy = e.souffle ? -1 : 0;   // les épaules et la tête montent d'un pixel à l'inspiration

    /* ---- fusil dans le dos : canon au-dessus de l'épaule droite, crosse derrière la hanche gauche ---- */
    ligne(46, 12 + oy, 13, 116, 2, (x, y, t) => t < 0.55 ? (x % 5 === 0 ? C.metalH : C.metal) : (y % 6 === 0 ? C.boisH : C.bois));
    R(45, 10 + oy, 2, 2, C.metalH);                 // bouche du canon
    R(11, 112, 4, 6, C.bois); R(11, 112, 1, 6, C.boisH);   // talon de crosse

    /* ---- jambes et bottes ---- */
    for (let y = 100; y < 162; y++) {
      const t = y > 140 ? 1 : 0;
      R(20 + t, y, 9 - t, 1, C.uni); R(20 + t, y, 1, 1, C.uniH);
      R(31, y, 9 - t, 1, C.uni); R(38 - t, y, 2, 1, C.uniS);
      R(29, y, 2, 1, '#060508');
    }
    for (let y = 160; y < 186; y++) {
      const large = y > 180 ? 1 : 0;
      R(20 - large, y, 9 + large, 1, C.botte); R(31, y, 9 + large, 1, C.botte);
      P(20 - large, y, C.botteH);
    }
    R(20, 160, 9, 1, C.botteH); R(31, 160, 9, 1, '#24232d');   // revers des bottes
    P(23, 172, C.botteH); P(33, 174, '#2a2a36');

    /* ---- vareuse ---- */
    for (let y = 38 + oy; y <= 102; y++) {
      let hw;
      if (y < 42 + oy) hw = 12 + (y - 38 - oy);
      else if (y < 66) hw = 15;
      else if (y < 86) hw = 15 - (y - 66) / 7;
      else hw = 12 + (y - 86) / 8;
      hw = Math.round(hw);
      R(30 - hw, y, hw * 2, 1, C.uni);
      R(30 - hw, y, 1, 1, C.uniH);
      R(30 + hw - 3, y, 3, 1, C.uniS);
    }
    // col, chemise, cravate
    for (let y = 38 + oy; y < 47; y++) {
      const o = Math.max(0, 4 - Math.round((y - 38 - oy) / 2));
      if (o) R(30 - o, y, o * 2, 1, C.chemise);
    }
    R(30, 39 + oy, 1, 10, C.cravate);
    // pattes de col argent, épaulettes
    [[23, 40], [34, 40]].forEach(([x, y]) => { R(x, y + oy, 4, 4, C.silverD); R(x + 1, y + 1 + oy, 2, 2, '#0b0a0f'); });
    for (let x = 16; x <= 21; x += 2) P(x, 38 + oy, C.silver);
    for (let x = 39; x <= 44; x += 2) P(x, 38 + oy, C.silverD);
    // boutons, poches, ceinturon
    [53, 61, 69, 77].forEach(y => P(30, y, C.silverD));
    R(21, 50, 6, 1, C.uniS); R(34, 50, 6, 1, C.uniS);
    P(23, 51, C.silverD); P(36, 51, C.silverD);
    R(17, 86, 27, 3, '#09080c'); R(28, 86, 4, 3, C.silverD); P(29, 87, C.silver);
    R(36, 89, 5, 5, C.cuir); P(36, 89, C.cuirH);   // cartouchière

    /* ---- bretelle du fusil, en travers de la poitrine ---- */
    ligne(41, 38 + oy, 18, 88, 3, (x, y) => y % 7 === 0 ? C.cuirH : C.cuir);
    R(37, 41 + oy, 3, 2, C.metalH);   // boucle

    /* ---- bras le long du corps, mains gantées ---- */
    for (let y = 41 + oy; y < 95; y++) {
      R(11, y, 5, 1, C.uni); P(11, y, C.uniH); P(16, y, C.uniS);
      R(45, y, 5, 1, C.uni); R(47, y, 3, 1, C.uniS); P(44, y, C.uniS);
    }
    R(11, 92, 5, 1, C.uniS); R(45, 92, 5, 1, '#09080c');
    R(11, 95, 5, 7, '#14110f'); P(11, 96, '#3a302a'); R(12, 101, 3, 1, '#14110f');
    R(45, 95, 5, 7, '#0f0d0c'); R(45, 101, 3, 1, '#0f0d0c');

    /* ---- cou, visage, cheveux ---- */
    R(26, 33 + oy, 8, 6, C.skinD);
    const larg = [7, 7, 7, 7, 7, 7, 6, 6, 6, 5, 5, 4, 3, 2];
    larg.forEach((hw, r) => {
      const y = 20 + r + oy;
      R(30 - hw, y, hw * 2, 1, r < 5 ? C.ombreVisiere : C.skin);
      R(30 + hw - 3, y, 3, 1, r < 5 ? '#2c2220' : C.skinD);
    });
    P(31, 26 + oy, C.skinD); P(31, 27 + oy, C.skinD);        // ombre du nez
    R(29, 30 + oy, 3, 1, C.bouche);
    // carré noir
    for (let y = 18 + oy; y < 34 + oy; y++) {
      R(21, y, 3, 1, C.hair); R(36, y, 3, 1, C.hair);
      if (y % 4 === 0) P(22, y, C.hairH);
    }
    R(21, 33 + oy, 3, 1, C.hair); R(36, 33 + oy, 3, 1, C.hair);
    R(25, 20 + oy, 3, 1, C.hair); P(28, 20 + oy, C.hair);    // mèches sous la visière

    /* ---- casquette d'officier ---- */
    R(21, 10 + oy, 18, 2, C.cap);
    R(19, 12 + oy, 22, 5, C.cap); R(19, 12 + oy, 1, 5, C.capH); R(21, 11 + oy, 6, 1, C.capH);
    R(21, 17 + oy, 18, 2, '#08070b');
    P(30, 13 + oy, C.silverD); R(29, 14 + oy, 3, 1, C.silver); P(30, 15 + oy, C.silverD);
    R(20, 19 + oy, 20, 2, C.visor); R(21, 19 + oy, 6, 1, C.visorH);

    /* ---- liseré de lumière sur le bord gauche ---- */
    const img = ctx.getImageData(0, 0, W, H), d = img.data;
    const plein = (x, y) => x >= 0 && d[(y * W + x) * 4 + 3] > 0;
    const bord = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (plein(x, y) && !plein(x - 1, y)) bord.push([x, y]);
    bord.forEach(([x, y]) => { if (y < 100) P(x, y, C.liseré); });

    /* ---- l'ombre : tout s'éteint vers le bas et vers la droite ---- */
    ctx.globalCompositeOperation = 'source-atop';
    let gr = ctx.createLinearGradient(0, 40, 0, H);
    gr.addColorStop(0, 'rgba(5,4,7,0)'); gr.addColorStop(0.45, 'rgba(5,4,7,0.45)'); gr.addColorStop(1, 'rgba(5,4,7,0.92)');
    R(0, 0, W, H, gr);
    gr = ctx.createLinearGradient(14, 0, 48, 0);
    gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.5)');
    R(0, 0, W, H, gr);
    ctx.globalCompositeOperation = 'source-over';

    /* ---- ombre au sol ---- */
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.beginPath(); ctx.ellipse(30, 187, 15, 2.5, 0, 0, Math.PI * 2); ctx.fill();

    /* ---- les yeux, seuls vraiment visibles ---- */
    const g = e.regard || 0;
    [26, 33].forEach(cx => {
      if (e.cligne) { R(cx - 1, 24 + oy, 3, 1, C.paupiere); return; }
      R(cx - 1, 24 + oy, 3, 1, C.sclere);
      ctx.fillStyle = 'rgba(154,110,230,0.22)';
      ctx.fillRect(cx + g - 1, 23 + oy, 3, 1); ctx.fillRect(cx + g - 1, 25 + oy, 3, 1);
      P(cx + g, 24 + oy, C.iris);
    });
    R(25, 23 + oy, 3, 1, '#2a2025'); R(32, 23 + oy, 3, 1, '#2a2025');   // sourcils dans l'ombre
  };

  // Anime le portrait tant que l'écran titre est visible. Renvoie une fonction d'arrêt.
  LC.animerAdelTitre = function (canvas) {
    if (canvas._arret) canvas._arret();
    const e = { regard: 0, cligne: false, souffle: false };
    const minuteurs = [];
    const plus_tard = (f, ms) => { minuteurs.push(setTimeout(f, ms)); if (minuteurs.length > 40) minuteurs.splice(0, 20); };
    const visible = () => canvas.offsetParent !== null;
    const dessiner = () => { if (visible()) LC.dessinerAdelPied(canvas, e); };
    const cligner = () => { e.cligne = true; dessiner(); plus_tard(() => { e.cligne = false; dessiner(); }, 140); };
    const regarder = () => {
      // elle regarde surtout devant elle et vers la gauche (le menu), parfois à droite, jamais longtemps
      const suivants = [0, 0, -1, -1, 1].filter(v => v !== e.regard);
      const v = suivants[Math.floor(Math.random() * suivants.length)];
      if (Math.random() < 0.3) cligner();
      plus_tard(() => { e.regard = v; dessiner(); }, 160);
      plus_tard(regarder, 2200 + Math.random() * 3800);
    };
    const clignements = () => { cligner(); plus_tard(clignements, 3000 + Math.random() * 4000); };
    const respirer = () => { e.souffle = !e.souffle; dessiner(); plus_tard(respirer, e.souffle ? 1500 : 2300); };
    LC.dessinerAdelPied(canvas, e);
    plus_tard(regarder, 1800);
    plus_tard(clignements, 2600);
    plus_tard(respirer, 1200);
    canvas._arret = () => { minuteurs.forEach(clearTimeout); minuteurs.length = 0; canvas._arret = null; };
    return canvas._arret;
  };
})();
