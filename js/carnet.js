/* La Colonie — le carnet d'Adelheid : la carte d'Argoos, les personnages, le lexique, la chronologie, le mémorial.
   La carte part du dessin de Keogo (js/carte-argoos.js) et change avec la partie : chapitre, route, drapeaux.
   Les textes des autres onglets sont dans js/carnet-textes.js. Rien ici ne modifie l'état de la partie. */
(function () {
  const LC = window.LA_COLONIE;
  const $ = id => document.getElementById(id);
  const d = e => (e && e.drapeaux) || {};
  const echapper = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ROMAINS = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
  LC.ROMAINS = LC.ROMAINS || ROMAINS;

  /* ---------- la route suivie ---------- */
  // 'colonie' jusqu'au chapitre VIII, puis 'radical', 'reformateur', 'medieval' ou 'independance'
  // (v15.13 : l'ancienne route médiévale, fin9 « medieval », est devenue la route de l'indépendance, en attente)
  const route = (e, ch) => {
    const f = d(e);
    if (ch < 9) return 'colonie';
    if (f.route9 === 'independance' || f.fin9 === 'independance' || f.fin9 === 'medieval') return 'independance';
    if (f.route9 === 'medieval' || f.route9 === 'disgrace') return 'medieval';
    if (f.fin9 === 'eva' || f.fin10 === 'eva' || f.fin11 === 'radical') return 'radical';
    if (f.fin9 === 'vahl' || f.fin10 === 'vahl' || f.fin11 === 'reformateurs') return 'reformateur';
    if (f.camp === 'radicaux') return 'radical';
    if (f.camp === 'reformateurs') return 'reformateur';
    return 'colonie';        // chapitre IX, avant le choix du camp
  };
  LC.routeCarnet = route;

  /* ---------- la grille ---------- */
  const C = LC.ARGOOS;
  let grille = null, distMer = null;
  function decoder() {
    if (grille) return;
    grille = new Uint8Array(C.l * C.h);
    C.lignes.forEach((s, y) => {
      let x = 0;
      s.replace(/(\d*)([a-zA-Z])/g, (_, n, c) => {
        const v = c >= 'a' ? c.charCodeAt(0) - 97 : c.charCodeAt(0) - 65 + 26;
        for (let k = 0, m = n ? +n : 1; k < m; k++) grille[y * C.l + x++] = v;
        return '';
      });
    });
    // distance à la côte, pour les eaux peu profondes
    distMer = new Uint8Array(C.l * C.h).fill(255);
    const file = [];
    for (let i = 0; i < grille.length; i++) if (grille[i] !== 0) { distMer[i] = 0; file.push(i); }
    for (let t = 0; t < file.length; t++) {
      const i = file[t], x = i % C.l, y = (i / C.l) | 0, v = distMer[i] + 1;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
        const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= C.l || Y >= C.h) return;
        const j = Y * C.l + X; if (distMer[j] > v) { distMer[j] = v; file.push(j); }
      });
    }
  }
  const region = (x, y) => (x < 0 || y < 0 || x >= C.l || y >= C.h) ? 0 : grille[y * C.l + x];

  /* ---------- les puissances ---------- */
  const PUISSANCES = {
    romen: { nom: 'Empire Romen', c: [192, 64, 40] },
    germie: { nom: 'Royaume de Germie', c: [221, 188, 58] },
    reyon: { nom: 'Royaume de Reyon', c: [116, 152, 64] },
    vermillon: { nom: 'Duché de Vermillon', c: [228, 210, 150] },
    vermhen: { nom: 'Royaume de Vermhen', c: [196, 150, 190] },
    targaien: { nom: 'Empire de Targaien', c: [46, 62, 112] },
    colonie: { nom: 'La Colonie', c: [36, 36, 58] },
    duches: { nom: 'Principautés et duchés', c: [206, 158, 72] },
    himeron: { nom: 'Monts Himeron', c: [112, 82, 44] }
  };
  const REGIONS_DUCHES = C.regions.filter(r => /^(p\d+|calden|ostrelle|valdris|valdrisSud)$/.test(r));
  const ANNEXES_COLONIE = ['p1', 'p3', 'p7'], VASSAUX_ROMEN = ['p2', 'p4', 'p5'];
  const NOMS_REGIONS = { calden: 'Royaume de Calden', ostrelle: 'Comté d\'Ostrelle', valdris: 'Principauté de Valdris', valdrisSud: 'Principauté de Valdris', sorne: 'La vallée haute de la Sorne', varenne: 'Le pays de Varenne' };

  // position des lieux, en cases de la grille (voir docs/conception.md : les placements inventés sont « à valider »)
  const LIEUX = {
    trieres: [119, 106], vermillon: [97, 154], gisement: [87, 167], reyon: [72, 157], germie: [38, 135],
    romen: [55, 43], targaien: [55, 200], varenne: [68, 145], saintlie: [79, 151], col: [115, 87],
    hohlstein: [115, 111], plaine: [117, 101], marcy: [111, 139], hautbois: [90, 147]
  };

  /* ---------- ce que montre la carte, selon la partie ---------- */
  LC.etatCarte = function (e, ch) {
    const f = d(e), rt = route(e, ch);
    const proprio = {}, suzerain = {}, marques = [], notes = [], noms = {};
    C.regions.forEach(r => { proprio[r] = r === 'mer' ? null : /^(reyon|sorne|varenne)$/.test(r) ? 'reyon' : REGIONS_DUCHES.includes(r) ? 'duches' : r; });
    // dès le début du récit : la Colonie a annexé les principautés qui la touchent, Romen tient en vassaux les duchés du nord-ouest
    ANNEXES_COLONIE.forEach(r => { proprio[r] = 'colonie'; });
    VASSAUX_ROMEN.forEach(r => { suzerain[r] = 'romen'; });
    if (ch <= 3) notes.push('La Colonie a annexé les principautés autour de Trières. Au nord-ouest, entre Romen et la mer, les duchés sont vassaux de l\'Empire.');
    const m = (lieu, type, nom) => marques.push({ x: LIEUX[lieu][0], y: LIEUX[lieu][1], type, nom });
    m('romen', 'capitale', 'la ville blanche'); m('germie', 'capitale', ''); m('targaien', 'capitale', '');
    m('trieres', 'portail', 'Trières');
    m('vermillon', 'chateau', 'Vermillon');

    // chapitres I à V : Vermillon est un fief de la couronne de Reyon
    if (ch <= 5) { suzerain.vermillon = 'reyon'; notes.push('Le duché de Vermillon est vassal du royaume de Reyon.'); }
    if (ch <= 7) m('reyon', 'capitale', '');
    if (ch === 4 || ch === 5) notes.push('Des cavaliers targaiens ont pris leurs quartiers d\'hiver au sud du duché. Ils chassent les bandits, et terrorisent la région au passage.');
    if (ch >= 5) m('gisement', 'gisement', 'le gisement');
    if (ch === 6) notes.push('Vermillon rompt avec Reyon : le conseil est décimé, la conscription commence.');
    if (ch === 7) { notes.push('L\'hiver de la guerre : l\'armée de Reyon assiège le château.'); marques.push({ x: 92, y: 152, type: 'bataille', nom: '' }); }

    // à partir du chapitre VIII : Reyon n'existe plus, Germie l'a absorbé
    if (ch >= 8) {
      ['reyon', 'sorne', 'varenne'].forEach(r => { proprio[r] = 'germie'; });
      m('reyon', 'ville', 'Reyon');
      if (ch <= 11) notes.push('Reyon n\'existe plus : Germie l\'a absorbé, villes, maisons nobles et institutions.');
      if (f.vassal === 'germie') { suzerain.vermillon = 'germie'; notes.push('Vermillon a prêté hommage à Ferrand II : le duché est vassal de Germie.'); }
      else if (rt !== 'medieval' && rt !== 'independance') { suzerain.vermillon = 'colonie'; if (!(ch >= 12 && f.vermhen)) notes.push('Vermillon est sous la tutelle de la Colonie : cadastre, recensement, route pavée, école allemande.'); }
      if (ch === 8) m('col', 'col', 'le col de la frontière');
    }
    if (ch >= 9 && rt === 'medieval') {
      if (f.vassal === 'germie') suzerain.vermillon = 'germie'; else delete suzerain.vermillon;
      if (f.route9 === 'disgrace') notes.push('Adelheid Stein a été retirée de la mission de Vermillon.');
      else {
        marques.push({ x: 92, y: 152, type: 'bataille', nom: '' });
        notes.push('Après une entrevue secrète, Vermillon et Germie ont chassé la Colonie du duché. Le gisement est perdu.');
        notes.push('La Colonie se retranche autour de Trières : une zone de guerre, forteresse sur forteresse.');
        if (ch >= 10 && f.fin10 === 'lignes') notes.push('À Varenne, Ferrand a réuni la Coalition : Germie, Calden, Ostrelle, Aumont. Soixante-dix mille hommes au printemps.');
      }
    }
    if (ch >= 9 && rt === 'independance') {
      if (f.vassal === 'germie') suzerain.vermillon = 'germie'; else delete suzerain.vermillon;
      if (f.fin9m === 'germie') notes.push('Une petite garnison de Germie s\'est installée au château.');
      if (ch === 9) notes.push('De Trières, on n\'entend que la radio du Gouverneur, puis les canons.');
    }
    if (ch === 9 && rt !== 'medieval' && rt !== 'independance') { marques.push({ x: 121, y: 108, type: 'bataille', nom: '' }); notes.push('Guerre civile à Trières, entre radicaux et réformateurs.'); }
    if (ch >= 10 && rt === 'radical') notes.push('La Direktorin Achenhaus tient la Colonie. Il n\'y a plus de Gouverneur.');
    if (ch >= 10 && rt === 'reformateur') notes.push('L\'Oberst Vahl gouverne la Colonie depuis Trières.');

    // route radicale
    if (rt === 'radical' && ch >= 11) {
      if (ch <= 12) {
        ['calden', 'ostrelle', 'valdris', 'valdrisSud'].forEach(r => { suzerain[r] = 'coalition'; });
        notes.push('La Coalition marche sur Trières, environ 90 000 hommes. Germie rassemble 12 000 à 13 000 hommes contre Vermillon.');
      }
      if (ch === 12) {
        marques.push({ x: 120, y: 104, type: 'siege', nom: '' });
        marques.push({ x: 89, y: 160, type: 'bataille', nom: '' });
        notes.push('Du 7 au 9 avril, l\'armée de Ferrand attaque le gisement et le château.');
      }
      const b = (ch >= 12 && f.b12) || {};
      if (ch >= 11) m('varenne', 'ville', 'Varenne');
      if (b.envahir) { m('saintlie', 'ville', 'Saint-Lié'); suzerain.sorne = 'colonie'; }
      if (b.varennePrise) suzerain.varenne = 'colonie';
      const paix = b.paix;
      if (paix) {
        delete suzerain.sorne; delete suzerain.varenne;
        if (['vallee', 'rachat', 'varenne', 'reyon'].includes(paix)) proprio.sorne = 'vermillon';
        if (paix === 'varenne') proprio.varenne = 'vermillon';
        if (paix === 'reyon') proprio.reyon = 'vermillon';
        const texte = { treve: 'Trêve d\'un an avec Ferrand.', rien: 'Pas de paix avec Ferrand.', indemnite: 'Ferrand a payé trente mille écus et livré Sorel.', vallee: 'Ferrand a cédé la vallée haute de la Sorne.', rachat: 'Ferrand a racheté Varenne cinquante mille écus. La vallée haute reste au duché.', varenne: 'Varenne reste au duché, sans traité.', reyon: 'Ferrand a cédé Reyon pour récupérer Varenne.' }[paix];
        if (texte) notes.push(texte);
        if (paix === 'reyon' && f.vermhen) { ['vermillon', 'sorne', 'reyon'].forEach(r => { if (proprio[r] === 'vermillon') proprio[r] = 'vermhen'; }); }
      }
      if (ch >= 13) {
        ['calden', 'ostrelle', 'valdris'].forEach(r => { proprio[r] = 'colonie'; delete suzerain[r]; });
        delete suzerain.valdrisSud;
        m('hohlstein', 'camp', 'Hohlstein'); m('plaine', 'bataille', 'la Plaine-Haute'); m('marcy', 'brule', 'Marcy');
        noms.calden = 'Calden'; noms.ostrelle = 'Ostrelle'; noms.valdris = 'Valdris';
        notes.push('La Coalition est écrasée. Le Reich tient Calden, Ostrelle et la moitié de Valdris.');
        if (proprio.vermillon === 'vermhen' || f.vermhen) notes.push('Le royaume de Vermhen, sous la protection de la Colonie : Alexandra est reine.');
      }
      if (ch >= 14) {
        const k = f.c14 || {};
        m('col', 'col', 'le col de la frontière');
        notes.push('Romen a planté une tour de bois en deçà de la borne du col, l\'hiver de la levée.');
        notes.push('Les duchés vassaux de Romen paient la dîme de guerre de l\'empereur. Des familles d\'Aumont, de Lisle et de Courtenay passent la frontière.' + ({ accueillis: ' Elles ont été accueillies.', trieres: ' Elles travaillent à Trières.', renvoyes: ' Elles ont été renvoyées.' }[k.refugies] || ''));
        notes.push(`Quatre bataillons levés dans ${f.vermhen ? 'le royaume' : 'le duché'} sont à Trières, prêts pour l'été.`);
      }
      if (ch >= 15) {
        const k = f.c15 || {}, alex = f.vermhen ? 'vermhen' : 'vermillon';
        if (k.targ) {
          if (k.terresAlex === 'grandes' || k.terresAlex === 'moyennes') { proprio.targaien = alex; suzerain.targaien = 'colonie'; } else proprio.targaien = 'colonie';
          marques.push({ x: 60, y: 192, type: 'bataille', nom: 'le défilé du Loup' });
          notes.push('Haut-Targ est tombée le 27 juin. Les Targaiens ne descendront plus de leurs montagnes.');
        } else if (ch === 15) notes.push('La Colonie et ses alliés marchent contre la seconde Coalition : Romen, les Targaiens, Germie et les coalisés, environ 445 000 hommes.');
        if (k.ferrand) {
          if (k.ferrand === 'tutelle') suzerain.germie = 'colonie'; else proprio.germie = 'colonie';
          m('germie', 'siege', 'Valcourt');
          notes.push({ tutelle: 'Germie : le petit-fils de Ferrand règne sous la tutelle d\'Alexandra.', trieres: 'Germie est administrée par la Colonie. Ferrand est à Trières.', execute: 'Germie est administrée par la Colonie. Ferrand a été décapité à Valcourt.' }[k.ferrand]);
        }
        if (k.choixBornes) marques.push({ x: 62, y: 56, type: 'bataille', nom: 'la plaine des Bornes' });
        if (k.aurele || k.fin) {
          proprio.romen = 'colonie'; VASSAUX_ROMEN.forEach(r => { proprio[r] = 'colonie'; delete suzerain[r]; });
          notes.push('Romen est prise le 8 octobre. L\'Empire n\'existe plus.');
        }
        if (k.fin === 'gouverneure') notes.push('Tu es Gouverneure de la Colonie. Les premiers colons sont arrivés le 2 décembre.');
        if (k.fin === 'karl') notes.push('Karl est Gouverneur de la Colonie. Les premiers colons sont arrivés le 2 décembre.');
      }
      if (proprio.vermillon === 'vermhen') suzerain.vermillon = suzerain.reyon = suzerain.sorne = 'colonie';
      else ['sorne', 'varenne', 'reyon'].forEach(r => { if (proprio[r] === 'vermillon') suzerain[r] = 'colonie'; });
    }
    // route réformatrice : pas de Coalition, Reyon se soulève contre Ferrand
    if (rt === 'reformateur' && ch >= 12) {
      m('varenne', 'ville', 'Varenne');
      suzerain.reyon = 'revolte';
      marques.push({ x: 70, y: 160, type: 'siege', nom: '' });
      notes.push('Reyon se soulève contre la double taxe de guerre de Ferrand. En juin, son armée est devant la ville.');
      if (f.fin12f === 'victoire') notes.push('Le 1er septembre : la région du sud est tenue, comme Berlin le voulait.');
    }
    // route réformatrice, chapitres XIII à XV : la guerre de défense, sans la Direktorin
    if (rt === 'reformateur' && ch >= 13 && f.rf) {
      const r = f.rf;
      if (ch === 13) notes.push('Romen prépare une route et des camps au nord du col. L\'ultimatum de Castel-Aure : Romen, Germie, Calden, Ostrelle et le prince de Valdris en exil.');
      m('col', 'col', r.ultimatum === 'ceder' || r.paix === 'col' ? 'le col (Romen)' : 'le col de la frontière');
      if (ch >= 14) {
        ['calden', 'ostrelle'].forEach(k => { suzerain[k] = 'coalition'; });
        marques.push({ x: 120, y: 104, type: 'siege', nom: 'Trières' });
        notes.push('La coalition marche sur Trières. Le 9 avril, le portail ne s\'ouvre pas.');
        if (r.gisement === 'perdu') { suzerain.vermillon = 'germie'; notes.push('Ferrand tient le gisement de Vermillon.'); }
        if (r.gisement === 'brule') notes.push('Trois puits du gisement brûlent.');
        notes.push(r.gueTenu ? 'La Ligue a tenu le gué de la Sorne.' : 'Le connétable de Ferrand a brûlé trois bourgs de la Ligue.');
      }
      if (ch >= 15) {
        if (f.fin15f === 'echec') notes.push('La ville basse de Trières est tombée. Le 19 juillet, la Direktorin passe le portail avec ses chars.');
        else if (f.fin15f === 'partiel') { ['calden', 'ostrelle'].forEach(k => { delete suzerain[k]; }); notes.push('Romen a levé le siège de Trières. Le traité est signé le 9 juillet. Le portail s\'ouvre le 19.'); }
      }
    }
    return { proprio, suzerain, marques, notes, noms, route: rt };
  };

  /* ---------- le dessin ---------- */
  const S = 2;                                   // pixels de toile par case
  const hach = (x, y) => (((x * 2654435761) ^ (y * 2246822519)) >>> 0) % 997;
  const teinte = (c, k) => [Math.max(0, Math.min(255, c[0] * k)), Math.max(0, Math.min(255, c[1] * k)), Math.max(0, Math.min(255, c[2] * k))];
  const SUZ = { coalition: [120, 18, 22], revolte: [230, 110, 30] };
  const couleurSuz = k => SUZ[k] || (PUISSANCES[k] && PUISSANCES[k].c) || [0, 0, 0];

  // petits dessins des lieux, en cases (un caractère = une case)
  const SPRITES = {
    capitale: ['..#..', '.###.', '#####', '.###.', '.#.#.'],
    portail: ['.###.', '#...#', '#.o.#', '#...#', '.###.'],
    chateau: ['#.#.#', '#####', '##.##'],
    gisement: ['..#..', '.#.#.', '.###.', '#...#'],
    ville: ['###', '#.#', '###'],
    bataille: ['#...#', '.#.#.', '..#..', '.#.#.', '#...#'],
    siege: ['.#.#.', '#####', '.#.#.', '#####', '.#.#.'],
    camp: ['#####', '#.#.#', '#####', '#.#.#', '#####'],
    brule: ['..#..', '.##..', '.###.', '#####', '.###.'],
    col: ['..#..', '.#.#.', '#...#']
  };
  const COUL_SPRITE = { capitale: '#f4d35e', portail: '#b892ff', chateau: '#f1ead8', gisement: '#9fd8c8', ville: '#f1ead8', bataille: '#ff5a4a', siege: '#ff5a4a', camp: '#9a9aa6', brule: '#ff8a2a', col: '#f1ead8' };
  function dessinerSprite(ctx, type, cx, cy, s) {
    const sp = SPRITES[type]; if (!sp) return;
    const h = sp.length, w = sp[0].length, x0 = Math.round(cx - w / 2), y0 = Math.round(cy - h / 2);
    // contour sombre
    ctx.fillStyle = '#120e0a';
    sp.forEach((l, j) => [...l].forEach((c, i) => { if (c !== '.') for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) ctx.fillRect((x0 + i + dx) * s, (y0 + j + dy) * s, s, s); }));
    sp.forEach((l, j) => [...l].forEach((c, i) => { if (c === '.') return; ctx.fillStyle = c === 'o' ? '#fff' : COUL_SPRITE[type]; ctx.fillRect((x0 + i) * s, (y0 + j) * s, s, s); }));
  }
  LC.iconeCarnet = type => { const c = document.createElement('canvas'); c.width = c.height = 14; const x = c.getContext('2d'); dessinerSprite(x, type, 3.5, 3.5, 2); return c.toDataURL(); };

  function couleurRegion(r, et) {
    const nom = C.regions[r], p = et.proprio[nom];
    if (!p) return null;
    let c = PUISSANCES[p].c;
    if (p === 'duches') { const k = [0.92, 1.04, 0.97, 1.08, 0.88, 1.0, 1.06, 0.94][r % 8]; c = teinte(c, k); }
    return c;
  }

  function dessinerCarte(canvas, et) {
    decoder();
    canvas.width = C.l * S; canvas.height = C.h * S;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(canvas.width, canvas.height), px = img.data;
    const poser = (X, Y, c) => { const i = (Y * canvas.width + X) * 4; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2]; px[i + 3] = 255; };
    const cache = C.regions.map((_, r) => couleurRegion(r, et));
    const proprioDe = r => et.proprio[C.regions[r]] || null;
    for (let y = 0; y < C.h; y++) for (let x = 0; x < C.l; x++) {
      const r = region(x, y);
      for (let sy = 0; sy < S; sy++) for (let sx = 0; sx < S; sx++) {
        const X = x * S + sx, Y = y * S + sy;
        let c;
        if (r === 0) {
          const dm = distMer[y * C.l + x];
          c = dm <= 1 ? [86, 176, 200] : dm <= 4 ? [44, 140, 180] : dm <= 12 ? [30, 112, 156] : [22, 86, 128];
          const v = hach(X >> 1, Y);
          if (dm > 3 && v < 7 && (X + Y) % 2 === 0) c = [120, 196, 220];
        } else {
          c = cache[r];
          const n = hach(X, Y) % 9;
          if (n === 0) c = teinte(c, 0.9); else if (n === 1) c = teinte(c, 1.07);
          if (C.regions[r] === 'himeron' && (X + 2 * Y) % 7 === 0) c = teinte(c, 0.82);
          const sz = et.suzerain[C.regions[r]];
          if (sz && (X + Y) % 6 < (sz === 'coalition' ? 3 : 2)) c = teinte(couleurSuz(sz), sz === 'colonie' ? 1.25 : 1);
        }
        poser(X, Y, c);
      }
    }
    // frontières et côtes
    for (let y = 0; y < C.h; y++) for (let x = 0; x < C.l; x++) {
      const r = region(x, y); if (r === 0) continue;
      [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(([dx, dy]) => {
        const r2 = region(x + dx, y + dy); if (r2 === r) return;
        // le trait, sur le bord de la case, côté intérieur
        const trait = (c, plein) => {
          for (let k = 0; k < S; k++) {
            if (!plein && k % 2) continue;
            const X = dx === 1 ? x * S + S - 1 : dx === -1 ? x * S : x * S + k;
            const Y = dy === 1 ? y * S + S - 1 : dy === -1 ? y * S : y * S + k;
            poser(X, Y, c);
          }
        };
        if (r2 === 0) {
          trait([40, 26, 14], true);
          const X = (x + dx) * S, Y = (y + dy) * S;   // écume, côté mer
          if (X >= 0 && Y >= 0 && X < canvas.width && Y < canvas.height && hach(x, y) % 3 === 0) poser(X + (dx < 0 ? S - 1 : 0), Y + (dy < 0 ? S - 1 : 0), [150, 214, 230]);
        } else if (proprioDe(r) !== proprioDe(r2) || et.suzerain[C.regions[r]] !== et.suzerain[C.regions[r2]]) trait([34, 22, 12], true);
        else trait(teinte(cache[r], 0.6), false);
      });
    }
    ctx.putImageData(img, 0, 0);
    // les pics de l'Himeron
    const him = C.regions.indexOf('himeron');
    for (let y = 2; y < C.h - 3; y += 6) for (let x = (y / 6) % 2 ? 1 : 4; x < C.l - 2; x += 7) {
      if (![[0, 0], [-2, 2], [2, 2], [0, 2]].every(([dx, dy]) => region(x + dx, y + dy) === him)) continue;
      const X = x * S, Y = y * S;
      ctx.fillStyle = '#3a2814';
      for (let k = 0; k < 4; k++) { ctx.fillRect(X - k * S / 2 - 1, Y + k * S, 2, 2); ctx.fillRect(X + k * S / 2 + 1, Y + k * S, 2, 2); }
      ctx.fillStyle = '#e8e2d4'; ctx.fillRect(X, Y, 2, 2); ctx.fillRect(X - 1, Y + 2, 4, 1);
    }
    et.marques.forEach(mq => dessinerSprite(ctx, mq.type, mq.x, mq.y, S));
  }
  LC.dessinerCarteArgoos = dessinerCarte;

  /* ---------- la fenêtre ---------- */
  const ONGLETS = [['carte', 'Carte'], ['personnages', 'Personnages'], ['lexique', 'Lexique'], ['chronologie', 'Chronologie'], ['memorial', 'Mémorial']];
  let onglet = 'carte', chCarte = null;

  const titreChapitre = (e, ch) => {
    const rt = route(e, ch);
    const id = ch >= 12 && ch <= 15 && rt === 'reformateur' ? 'c' + ch + 'f_debut' : Object.keys(LC.scenes).find(k => LC.scenes[k].debutChapitre === ch && !/^c1[2-5]f_/.test(k));
    const s = id && LC.scenes[id];
    return 'Chapitre ' + ROMAINS[ch] + (s && s.carte ? ' · ' + s.carte[1] : '');
  };

  function rendreCarte(e) {
    const chMax = Math.max(1, e.chapitre || 1);
    if (chCarte == null || chCarte > chMax) chCarte = chMax;
    const ch = chCarte, et = LC.etatCarte(e, ch);
    const html = `
      <div class="cn-carte">
        <div class="cn-plan"><canvas id="cn-canvas"></canvas><div id="cn-noms"></div></div>
        <div class="cn-legende">
          <div class="cn-nav"><button id="cn-prec" ${ch <= 1 ? 'disabled' : ''} title="Chapitre précédent">◀</button><span>${echapper(titreChapitre(e, ch))}</span><button id="cn-suiv" ${ch >= chMax ? 'disabled' : ''} title="Chapitre suivant">▶</button></div>
          <p class="cn-survol" id="cn-survol">Survole la carte pour lire les noms.</p>
          <ul class="cn-puissances" id="cn-puissances"></ul>
          <ul class="cn-lieux">${[...new Map(et.marques.filter(mq => mq.nom).map(mq => [mq.nom, mq])).values()].map(mq => `<li><img src="${LC.iconeCarnet(mq.type)}" alt="">${echapper(mq.nom[0].toUpperCase() + mq.nom.slice(1))}</li>`).join('')}</ul>
          <ul class="cn-notes">${et.notes.map(n => `<li>${echapper(n)}</li>`).join('')}</ul>
          <p class="note cn-source">D'après la carte de Keogo. Le continent d'Argoos, à l'extrémité orientale de l'océan Occidental.</p>
        </div>
      </div>`;
    $('cn-contenu').innerHTML = html;
    const cv = $('cn-canvas');
    dessinerCarte(cv, et);
    // les noms des puissances, au cœur de leur plus grande région
    const vus = new Set(), noms = [];
    const ordre = C.regions.map((r, i) => i).filter(i => i > 0);
    const taille = {}; for (let i = 0; i < grille.length; i++) taille[grille[i]] = (taille[grille[i]] || 0) + 1;
    ordre.sort((a, b) => taille[b] - taille[a]);
    ordre.forEach(i => {
      const r = C.regions[i], p = et.proprio[r];
      const libre = et.noms[r];
      if (libre) { noms.push([C.centres[r], libre, 'petit']); return; }
      if (!p || p === 'duches' || vus.has(p)) return;
      vus.add(p);
      // Vermillon est trop petit pour un grand nom : son château le nomme
      if (p === 'vermillon') return;
      if (p === 'colonie') { noms.push([[104, 95], 'La Colonie', 'petit']); return; }
      const nom = { romen: 'Romen', germie: 'Germie', reyon: 'Reyon', vermhen: 'Vermhen', targaien: 'Targaien', himeron: 'Himeron' }[p];
      noms.push([p === 'reyon' ? [58, 168] : p === 'vermhen' ? [80, 170] : C.centres[r], nom, p === 'himeron' ? 'vertical' : '']);
    });
    $('cn-noms').innerHTML = noms.map(([[x, y], t, cl]) => `<span class="cn-nom ${cl}" style="left:${x * S}px;top:${y * S}px">${echapper(t)}</span>`).join('');
    // légende des puissances
    const presentes = [...new Set(Object.values(et.proprio).filter(Boolean))];
    const susp = [...new Set(Object.values(et.suzerain))];
    const ligne = (c, t) => `<li><i style="background:rgb(${c.map(Math.round).join(',')})"></i>${echapper(t)}</li>`;
    $('cn-puissances').innerHTML = presentes.filter(p => p !== 'himeron').map(p => ligne(PUISSANCES[p].c, PUISSANCES[p].nom)).join('')
      + (susp.includes('coalition') ? ligne(SUZ.coalition, 'La Coalition') : '')
      + (susp.includes('revolte') ? ligne(SUZ.revolte, 'Reyon soulevée') : '')
      + (Object.values(et.suzerain).some(s => s === 'colonie' || s === 'germie' || s === 'reyon' || s === 'romen') ? '<li><i class="raye"></i>Hachures : vassal, tutelle ou protection</li>' : '');
    // survol
    cv.onmousemove = ev => {
      const b = cv.getBoundingClientRect();
      const x = Math.floor((ev.clientX - b.left) / b.width * C.l), y = Math.floor((ev.clientY - b.top) / b.height * C.h);
      const r = C.regions[region(x, y)];
      let t = '';
      if (r === 'mer') t = 'L\'océan Occidental';
      else {
        const p = et.proprio[r], nomR = NOMS_REGIONS[r] && (r === 'sorne' || r === 'varenne' || ch >= 11) ? NOMS_REGIONS[r] : null;
        t = p === 'duches' ? (nomR || 'Une principauté ou un duché') : PUISSANCES[p].nom + (nomR && p !== 'duches' ? ' — ' + nomR.replace(/^Le |^La /, m => m.toLowerCase()) : '');
        if (p === 'duches' && nomR) t = nomR;
        const sz = et.suzerain[r];
        if (p === 'colonie' && ANNEXES_COLONIE.includes(r)) t += ', une principauté annexée';
        if (sz === 'colonie') t += r === 'vermillon' || p === 'vermhen' ? ', sous la protection de la Colonie' : ', tenu par la Colonie';
        else if (sz === 'germie') t += ', vassal de Germie';
        else if (sz === 'reyon') t += ', vassal de Reyon';
        else if (sz === 'romen') t += ', vassal de Romen';
        else if (sz === 'coalition') t += ', dans la Coalition';
        else if (sz === 'revolte') t += ', soulevé contre Ferrand';
      }
      const mq = et.marques.find(m => Math.abs(m.x - x) <= 3 && Math.abs(m.y - y) <= 3 && m.nom);
      $('cn-survol').textContent = mq ? mq.nom[0].toUpperCase() + mq.nom.slice(1) + ' · ' + t : t;
    };
    cv.onmouseleave = () => { $('cn-survol').textContent = 'Survole la carte pour lire les noms.'; };
    $('cn-prec').onclick = () => { chCarte = Math.max(1, ch - 1); rendreCarte(e); };
    $('cn-suiv').onclick = () => { chCarte = Math.min(chMax, ch + 1); rendreCarte(e); };
  }

  function rendre() {
    const e = LC.etat;
    $('cn-onglets').innerHTML = ONGLETS.map(([k, t]) => `<button data-o="${k}" class="${k === onglet ? 'actif' : ''}">${t}</button>`).join('');
    $('cn-onglets').querySelectorAll('button').forEach(b => b.onclick = ev => { ev.stopPropagation(); onglet = b.dataset.o; rendre(); });
    if (onglet === 'carte') return rendreCarte(e);
    const T = LC.CARNET_TEXTES;
    if (!T) { $('cn-contenu').innerHTML = '<p class="note">Rien encore.</p>'; return; }
    $('cn-contenu').innerHTML = T.rendre(onglet, e, { echapper, route, titreChapitre });
    $('cn-contenu').querySelectorAll('canvas[data-portrait]').forEach(c => LC.portraitCarnet(c, c.dataset.portrait, e));
    $('cn-contenu').scrollTop = 0;
  }

  LC.carnet = {
    remplir(o) { if (o) onglet = o; chCarte = null; rendre(); },
    route
  };
})();
