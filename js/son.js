/* La Colonie — le son, entièrement synthétisé dans le navigateur (Web Audio), sans fichier audio.
   Trois bus : musique (générée, par ambiance), fond (vent, feu, foule, radio…), effets (tirs, coups, morts…).
   - LC.son.scene(s)   : à l'entrée d'une scène, choisit la musique et le fond d'après le lieu (ou s.musique / s.ambiance).
   - LC.son.lieu(l)    : changement de décor au milieu d'une scène.
   - LC.son.effet(nom) : les EFFET() du script (tir, mort, mort-balle, decoupe, secousse, eclair, flash, coup, sang, alarme, lettre…).
   - LC.son.texte(t)   : quelques bruitages tirés de la narration (une porte, une cloche, des chevaux, un moteur…), avec parcimonie.
   - LC.son.entre(qui) : la Direktorin entre, la musique se resserre.
   Le contexte audio ne démarre qu'au premier geste du joueur (règle des navigateurs). Réglage gardé dans localStorage. */
(function () {
  const LC = window.LA_COLONIE = window.LA_COLONIE || {};
  const CLE = 'la-colonie-son';
  let reglage = { actif: true, musique: 0.5, effets: 0.85 };
  try { Object.assign(reglage, JSON.parse(localStorage.getItem(CLE) || '{}')); } catch (e) { }
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(reglage)); } catch (e) { } };

  let ctx = null, maitre, busMus, busAmb, busFx, rev, bruitBuf;
  const voulu = { mus: null, amb: null };        // ce qui devrait jouer (même avant le premier geste)
  let pisteCourante = null, fondCourant = null, sceneMus = null;

  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  const hasard = a => a[Math.floor(Math.random() * a.length)];

  function init() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.connect(ctx.destination);
    maitre = ctx.createGain(); maitre.gain.value = reglage.actif ? 1 : 0; maitre.connect(comp);
    busMus = ctx.createGain(); busMus.gain.value = reglage.musique; busMus.connect(maitre);
    busAmb = ctx.createGain(); busAmb.gain.value = reglage.musique * 0.9; busAmb.connect(maitre);
    busFx = ctx.createGain(); busFx.gain.value = reglage.effets; busFx.connect(maitre);
    // réverbération : une salle de pierre, deux secondes et demie
    rev = ctx.createConvolver(); const L = ctx.sampleRate * 2.6, ir = ctx.createBuffer(2, L, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / L, 3.2); }
    rev.buffer = ir; const rg = ctx.createGain(); rg.gain.value = 0.55; rev.connect(rg); rg.connect(maitre);
    bruitBuf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const b = bruitBuf.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1;
    return ctx;
  }
  function debloquer() {
    if (!init()) return;
    const suite = () => {
      if (voulu.mus !== (pisteCourante && pisteCourante.nom)) jouerMusique(voulu.mus);
      if (voulu.amb !== (fondCourant && fondCourant.nom)) jouerFond(voulu.amb);
    };
    if (ctx.state === 'suspended') ctx.resume().then(suite); else suite();
  }
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, debloquer, { capture: true, passive: true }));
  const pret = () => ctx && ctx.state === 'running' && reglage.actif;

  /* ---------- briques ---------- */
  function bruit(t, dur, o = {}) {
    const s = ctx.createBufferSource(); s.buffer = bruitBuf; s.loop = true;
    const f = ctx.createBiquadFilter(); f.type = o.filtre || 'lowpass'; f.frequency.setValueAtTime(o.f || 1000, t); f.Q.value = o.q || 0.7;
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    const g = ctx.createGain(); const a = o.a || 0.005, pic = o.gain || 0.5;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(pic, t + a); if (o.tenue) g.gain.setValueAtTime(pic, t + Math.max(a, o.tenue)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(o.bus || busFx); if (o.rev) { const r = ctx.createGain(); r.gain.value = o.rev; g.connect(r); r.connect(rev); }
    s.start(t, Math.random() * 2); s.stop(t + dur + 0.05);
    return g;
  }
  function ton(t, dur, o = {}) {
    const s = ctx.createOscillator(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.f || 220, t);
    if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + (o.glisse || dur));
    if (o.detune) s.detune.value = o.detune;
    const g = ctx.createGain(); const a = o.a || 0.005, pic = o.gain || 0.3;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(pic, t + a); if (o.tenue) g.gain.setValueAtTime(pic, t + Math.max(a, o.tenue)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let n = s; if (o.filtre) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.filtre; s.connect(f); n = f; }
    n.connect(g); g.connect(o.bus || busFx); if (o.rev) { const r = ctx.createGain(); r.gain.value = o.rev; g.connect(r); r.connect(rev); }
    s.start(t); s.stop(t + dur + 0.05);
    return s;
  }

  /* ---------- effets ---------- */
  const FX = {
    tir(t) {           // un coup de fusil ou de pistolet dans un espace fermé : claquement, souffle, écho
      bruit(t, 0.09, { filtre: 'highpass', f: 1800, gain: 0.6, rev: 0.5 });
      bruit(t, 0.35, { f: 900, f2: 120, gain: 0.55, rev: 0.6 });
      ton(t, 0.25, { f: 110, f2: 38, gain: 0.5 });
      bruit(t + 0.18, 0.6, { f: 500, f2: 150, gain: 0.12, rev: 0.4 });
    },
    chute(t) {         // un corps qui tombe
      bruit(t, 0.22, { f: 240, gain: 0.55 }); ton(t, 0.2, { f: 80, f2: 42, gain: 0.45 });
      bruit(t + 0.16, 0.14, { f: 180, gain: 0.3 });
    },
    mort(t) { FX.coup(t); FX.chute(t + 0.35); ton(t + 0.1, 2.6, { type: 'sawtooth', f: mtof(38), gain: 0.06, a: 0.3, filtre: 300, bus: busFx, rev: 0.6 }); },
    'mort-balle'(t) { FX.tir(t); FX.chute(t + 0.55); },
    decoupe(t) {       // la lame : sifflement, puis l'entaille
      bruit(t, 0.16, { filtre: 'bandpass', f: 4200, f2: 900, q: 2, gain: 0.5 });
      bruit(t + 0.12, 0.35, { filtre: 'bandpass', f: 500, f2: 220, q: 3, gain: 0.5 });
      FX.sang(t + 0.2); FX.chute(t + 0.8);
    },
    sang(t) { for (let k = 0; k < 4; k++) bruit(t + k * 0.07 + Math.random() * 0.03, 0.09, { filtre: 'bandpass', f: 300 + Math.random() * 300, q: 4, gain: 0.25 }); },
    coup(t) { bruit(t, 0.12, { f: 600, gain: 0.7 }); ton(t, 0.15, { f: 120, f2: 50, gain: 0.6 }); },
    secousse(t) {      // une explosion, ou un obus pas loin
      bruit(t, 0.12, { f: 3000, gain: 0.6 });
      bruit(t, 2.4, { f: 400, f2: 40, gain: 0.9, a: 0.02, rev: 0.4 });
      ton(t, 1.6, { f: 55, f2: 28, gain: 0.8 });
      for (let k = 0; k < 10; k++) bruit(t + 0.4 + Math.pow(Math.random(), 1.3) * 2, 0.05, { filtre: 'highpass', f: 2500, gain: 0.12 });   // gravats
      bruit(t + 1.0, 2.8, { f: 200, f2: 55, gain: 0.2, a: 0.5, rev: 0.8 });                                                                // l'écho, qui roule
    },
    eclair(t) { bruit(t, 0.25, { filtre: 'highpass', f: 1200, gain: 0.5 }); bruit(t + 0.15, 3.5, { f: 260, f2: 50, gain: 0.7, a: 0.4, rev: 0.5 }); },
    flash(t) { ton(t, 3, { f: 3900, gain: 0.05, a: 0.05 }); bruit(t, 0.6, { filtre: 'highpass', f: 2000, gain: 0.2 }); },
    alarme(t) { for (let k = 0; k < 5; k++) { ton(t + k * 0.85, 0.8, { type: 'square', f: 620, f2: 880, glisse: 0.4, gain: 0.07, filtre: 1800, rev: 0.3 }); } },
    chat(t) { ton(t, 0.45, { type: 'triangle', f: 700, f2: 480, gain: 0.12, a: 0.05, filtre: 2400 }); },
    lettre(t) { for (let k = 0; k < 3; k++) bruit(t + k * 0.12, 0.18, { filtre: 'bandpass', f: 3000 + k * 400, q: 1, gain: 0.12 }); },
    'lettre-fin'(t) { bruit(t, 0.3, { filtre: 'bandpass', f: 2500, q: 1, gain: 0.12 }); },
    encre(t) { bruit(t, 0.4, { filtre: 'bandpass', f: 1200, q: 2, gain: 0.08 }); },
    // bruitages tirés du texte
    porte(t) { bruit(t, 0.5, { filtre: 'bandpass', f: 700, f2: 1100, q: 6, gain: 0.1 }); FX.coupSourd(t + 0.45); },
    coupSourd(t) { bruit(t, 0.18, { f: 300, gain: 0.45 }); ton(t, 0.18, { f: 90, f2: 55, gain: 0.35 }); },
    frappe(t) { for (let k = 0; k < 3; k++) { bruit(t + k * 0.22, 0.08, { f: 900, gain: 0.35, rev: 0.2 }); ton(t + k * 0.22, 0.08, { f: 160, gain: 0.25 }); } },
    cloche(t) { [[1, 0.25], [2.76, 0.08], [5.4, 0.04], [0.5, 0.12]].forEach(([r, g]) => ton(t, 5, { f: mtof(57) * r, gain: g, a: 0.003, rev: 0.8 })); },
    glas(t) { for (let k = 0; k < 3; k++) [[1, 0.22], [2.76, 0.07], [0.5, 0.12]].forEach(([r, g]) => ton(t + k * 2.6, 4.5, { f: mtof(45) * r, gain: g, a: 0.003, rev: 0.9 })); },
    chevaux(t) {       // un groupe au galop qui arrive, passe et s'éloigne : trois battues par foulée (5 s)
      const N = 26;
      for (let k = 0; k < N; k++) {
        const env = Math.sin(Math.PI * (k + 1) / (N + 1)), foulee = t + Math.floor(k / 3) * 0.52 + [0, 0.11, 0.2][k % 3] + Math.random() * 0.02;
        bruit(foulee, 0.06, { f: 420 + env * 300, gain: 0.06 + 0.24 * env }); ton(foulee, 0.06, { f: 130, gain: 0.03 + 0.1 * env });
        if (k % 2) bruit(foulee + 0.26, 0.05, { f: 380, gain: 0.04 + 0.14 * env });          // les autres chevaux, décalés
      }
      bruit(t, 5, { f: 260, gain: 0.18, a: 1.6, tenue: 3.2 });                                           // la terre qui gronde sous eux
    },
    /* Le 109 : un DB 601 de douze cylindres (le grondement) et une hélice à trois pales (le battement grave).
       Il s'entend de loin, grossit, passe avec l'effet Doppler, puis s'éloigne : le son dure aussi longtemps que le passage.
       avion            : il arrive, passe au-dessus, vire, remonte et s'éloigne (13 s)
       avion:pique      : il pique, mitraille avec ses deux mitrailleuses de capot, remonte, revient et repasse (16 s)
       avion:bombe      : il arrive, lâche sa bombe au passage ; l'explosion, puis l'éboulement (14 s)
       avion:loin       : un bourdonnement lointain, qu'on devine plus qu'on ne l'entend (9 s) */
    avion(t, v) {
      const P = {
        passage: [[0, 0, 1.03, 300, -0.8], [4.5, 0.17, 1.04, 1200, -0.35], [5.3, 0.34, 1.0, 2600, 0], [6.1, 0.24, 0.9, 1500, 0.35], [7.6, 0.2, 0.97, 1300, 0.5], [9.2, 0.13, 0.92, 850, 0.25], [13, 0, 0.9, 300, -0.1]],
        pique: [[0, 0, 1.0, 400, 0.7], [2.5, 0.14, 1.02, 1000, 0.4], [3.6, 0.3, 1.15, 2800, 0.1], [4.2, 0.36, 1.18, 3000, 0], [4.9, 0.26, 0.96, 1800, -0.35], [6.6, 0.12, 0.95, 900, -0.6], [8.6, 0.11, 1.0, 800, -0.2], [10.2, 0.3, 1.14, 2600, 0.05], [10.9, 0.34, 1.16, 2800, 0.15], [11.6, 0.22, 0.95, 1500, 0.5], [16, 0, 0.9, 300, 0.7]],
        bombe: [[0, 0, 1.02, 300, 0.6], [4.4, 0.17, 1.04, 1200, 0.3], [5.2, 0.32, 1.0, 2500, 0], [6.0, 0.22, 0.9, 1400, -0.35], [8.5, 0.12, 0.95, 800, -0.6], [14, 0, 0.9, 300, -0.7]],
        loin: [[0, 0, 1.0, 380, -0.2], [3, 0.05, 1.01, 520, 0], [6, 0.05, 0.99, 480, 0.15], [9, 0, 0.97, 300, 0.3]]
      };
      const cles = P[v] || P.passage, fin = cles[cles.length - 1][0];
      const sortie = ctx.createGain(); sortie.gain.value = 0;
      const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      const filtre = ctx.createBiquadFilter(); filtre.type = 'lowpass'; filtre.Q.value = 0.9;
      const trem = ctx.createGain(); trem.gain.value = 1; filtre.connect(trem); trem.connect(sortie); if (pan) { sortie.connect(pan); pan.connect(busFx); } else sortie.connect(busFx);
      const r = ctx.createGain(); r.gain.value = v === 'loin' ? 0.6 : 0.3; sortie.connect(r); r.connect(rev);
      // le moteur : battement de l'hélice, grondement des cylindres, un peu d'irrégularité
      const voix = [[72, 'sawtooth', 0.55], [144, 'sawtooth', 0.3], [240, 'square', 0.12], [36, 'triangle', 0.5]].map(([f, type, g]) => {
        const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.detune.value = (Math.random() - 0.5) * 14;
        const gg = ctx.createGain(); gg.gain.value = g; o.connect(gg); gg.connect(filtre); o.start(t); o.stop(t + fin + 0.1); return [o, f];
      });
      const am = ctx.createOscillator(); am.frequency.value = 13; const amg = ctx.createGain(); amg.gain.value = 0.22;
      am.connect(amg); amg.connect(trem.gain); am.start(t); am.stop(t + fin + 0.1);
      // le souffle de l'air sur les ailes et l'hélice
      const s = ctx.createBufferSource(); s.buffer = bruitBuf; s.loop = true; const sf = ctx.createBiquadFilter(); sf.type = 'bandpass'; sf.frequency.value = 900; sf.Q.value = 0.6;
      const sg = ctx.createGain(); sg.gain.value = 0.9; s.connect(sf); sf.connect(sg); sg.connect(filtre); s.start(t, Math.random() * 2); s.stop(t + fin + 0.1);
      sortie.gain.setValueAtTime(0.0001, t); filtre.frequency.setValueAtTime(cles[0][3], t); if (pan) pan.pan.setValueAtTime(cles[0][4], t);
      voix.forEach(([o, f]) => o.frequency.setValueAtTime(f * cles[0][2], t));
      cles.slice(1).forEach(([dt, g, k, cut, p]) => {
        sortie.gain.linearRampToValueAtTime(Math.max(0.0001, g), t + dt);
        filtre.frequency.linearRampToValueAtTime(cut, t + dt);
        if (pan) pan.pan.linearRampToValueAtTime(p, t + dt);
        voix.forEach(([o, f]) => o.frequency.linearRampToValueAtTime(f * k, t + dt));
      });
      // au passage, le sifflement de l'air
      const passages = v === 'pique' ? [4.0, 10.7] : v === 'loin' ? [] : [5.0];
      passages.forEach(tp => bruit(t + tp, 1.8, { filtre: 'bandpass', f: 2800, f2: 500, q: 0.8, gain: 0.22, a: 0.35, rev: 0.4 }));
      if (v === 'pique') [3.3, 10.0].forEach(t0 => {          // les deux MG 17 de capot, par rafales courtes
        for (let k = 0; k < 16; k++) { const tt = t + t0 + k * 0.045 + (k > 7 ? 0.25 : 0); bruit(tt, 0.04, { filtre: 'highpass', f: 2200, gain: 0.22 }); bruit(tt, 0.08, { f: 600, f2: 200, gain: 0.14 }); }
      });
      if (v === 'bombe') { FX.explosion(t + 6.4); FX.eboulement(t + 7.4); }
    },
    eboulement(t) {    // ce qui tombe après : pierres, poutres, terre, longtemps
      bruit(t, 4.5, { f: 260, f2: 70, gain: 0.45, a: 0.4, tenue: 2.2, rev: 0.6 });
      for (let k = 0; k < 26; k++) { const tt = t + Math.pow(Math.random(), 1.4) * 4; bruit(tt, 0.08 + Math.random() * 0.12, { f: 300 + Math.random() * 900, gain: 0.08 + Math.random() * 0.14, rev: 0.4 }); }
    },
    moteur(t) {        // un camion, un char : il démarre, il roule, il s'éloigne (6 s)
      ton(t, 6, { type: 'sawtooth', f: 36, f2: 54, glisse: 2.5, gain: 0.14, a: 1.0, tenue: 3.6, filtre: 220 });
      ton(t, 6, { type: 'square', f: 72, f2: 104, glisse: 2.5, gain: 0.04, a: 1.0, tenue: 3.6, filtre: 300 });
      bruit(t, 6, { f: 180, gain: 0.2, a: 1.0, tenue: 3.6 });
      for (let k = 0; k < 26; k++) bruit(t + 0.5 + k * 0.2, 0.05, { filtre: 'bandpass', f: 1400, q: 3, gain: 0.08 * (1 - k / 32) });   // les chenilles, les ridelles
    },
    radio(t) { bruit(t, 2.2, { filtre: 'bandpass', f: 2400, q: 1.5, gain: 0.18, a: 0.05 }); ton(t, 0.9, { type: 'square', f: 1100, gain: 0.02, filtre: 2000 }); ton(t + 1.3, 0.5, { type: 'square', f: 1180, gain: 0.015, filtre: 2000 }); },
    verre(t) { for (let k = 0; k < 9; k++) ton(t + Math.random() * 0.4, 0.4 + Math.random() * 0.6, { f: 2500 + Math.random() * 3500, gain: 0.05, a: 0.001, rev: 0.4 }); bruit(t, 0.2, { filtre: 'highpass', f: 3000, gain: 0.3 }); },
    lames(t) { for (let k = 0; k < 3; k++) { const tt = t + k * 0.42; [1, 2.3, 3.9, 5.1].forEach((r, i) => ton(tt, 0.7, { f: 620 * r, gain: 0.07 / (i + 1), a: 0.001, rev: 0.4 })); bruit(tt, 0.05, { filtre: 'highpass', f: 3000, gain: 0.3 }); } },
    explosion(t) {     // le choc, la retombée de terre et de pierres, l'écho qui roule (4 s)
      bruit(t, 0.1, { f: 2500, gain: 0.5 }); bruit(t, 1.8, { f: 350, f2: 45, gain: 0.75, a: 0.02, rev: 0.5 }); ton(t, 1.4, { f: 60, f2: 28, gain: 0.6 });
      for (let k = 0; k < 12; k++) bruit(t + 0.3 + Math.pow(Math.random(), 1.3) * 2.2, 0.04 + Math.random() * 0.05, { filtre: 'highpass', f: 1800 + Math.random() * 1500, gain: 0.06 + Math.random() * 0.08 });
      bruit(t + 0.7, 3.2, { f: 220, f2: 60, gain: 0.22, a: 0.5, tenue: 1.4, rev: 0.8 });
    },
    epee(t) {          // une lame qui frappe : sifflement, choc métallique, résonance
      bruit(t, 0.12, { filtre: 'bandpass', f: 3500, f2: 1200, q: 2, gain: 0.25 });
      [1, 2.31, 3.87, 5.13, 7.2].forEach((r, i) => ton(t + 0.1, 0.9 - i * 0.12, { f: 540 * r * (0.97 + Math.random() * 0.06), gain: 0.09 / (i + 1), a: 0.001, rev: 0.45 }));
      bruit(t + 0.1, 0.05, { filtre: 'highpass', f: 2800, gain: 0.45 });
      if (Math.random() < 0.6) { const t2 = t + 0.35 + Math.random() * 0.2; [1, 2.4, 4.1].forEach((r, i) => ton(t2, 0.6, { f: 610 * r, gain: 0.06 / (i + 1), a: 0.001, rev: 0.4 })); bruit(t2, 0.04, { filtre: 'highpass', f: 3000, gain: 0.3 }); }
    },
    rafale(t) { for (let k = 0; k < 9; k++) { const tt = t + k * 0.075; bruit(tt, 0.06, { filtre: 'highpass', f: 1600, gain: 0.5 }); bruit(tt, 0.12, { f: 700, f2: 150, gain: 0.4 }); } bruit(t + 0.7, 0.9, { f: 400, f2: 100, gain: 0.1, rev: 0.5 }); },
    tirsLoin(t) {      // un combat au loin : coups isolés, puis une mitrailleuse, puis encore des coups (7 s)
      for (let k = 0; k < 14; k++) bruit(t + k * 0.45 + Math.random() * 0.35, 0.5, { f: 500, f2: 120, gain: 0.12 + Math.random() * 0.14, rev: 0.6 });
      for (let k = 0; k < 7; k++) bruit(t + 3.1 + k * 0.09, 0.3, { f: 450, f2: 140, gain: 0.12, rev: 0.6 });
    },
    tonnerre(t) { bruit(t, 4, { f: 200, f2: 40, gain: 0.6, a: 0.6, rev: 0.5 }); bruit(t + 2.2, 4, { f: 150, f2: 35, gain: 0.35, a: 0.9, rev: 0.7 }); },
    chien(t) { for (let k = 0; k < 2; k++) { ton(t + k * 0.32, 0.14, { type: 'sawtooth', f: 420, f2: 300, gain: 0.08, filtre: 1500, rev: 0.4 }); bruit(t + k * 0.32, 0.12, { filtre: 'bandpass', f: 900, q: 2, gain: 0.12, rev: 0.4 }); } },
    cri(t) { ton(t, 0.9, { type: 'sawtooth', f: 520, f2: 380, gain: 0.05, a: 0.04, filtre: 1600, rev: 0.7 }); },
    pas(t) { for (let k = 0; k < 10; k++) bruit(t + k * 0.42, 0.07, { f: 400, gain: 0.25 * (1 - k / 14), rev: 0.25 }); },
    feuPrise(t) { bruit(t, 5, { f: 700, f2: 300, gain: 0.3, a: 1.5, tenue: 3.5 }); for (let k = 0; k < 40; k++) bruit(t + Math.sqrt(Math.random()) * 5, 0.02, { filtre: 'highpass', f: 2000, gain: 0.08 + Math.random() * 0.14 }); },
    lanceFlammes(t) { bruit(t, 3.2, { filtre: 'bandpass', f: 500, f2: 900, q: 0.8, gain: 0.6, a: 0.08, tenue: 2.4 }); bruit(t, 3.2, { f: 160, gain: 0.5, a: 0.1, tenue: 2.4 }); FX.feuPrise(t + 1.5); },
    echec(t) { ton(t, 4, { f: 55, f2: 41, gain: 0.5 }); bruit(t, 3, { f: 200, f2: 60, gain: 0.35, a: 0.05, rev: 0.6 }); },
    finChapitre(t) { FX.cloche(t); FX.cloche(t + 2.2); },
    clic(t) { bruit(t, 0.05, { filtre: 'bandpass', f: 1800, q: 3, gain: 0.12 }); ton(t, 0.06, { f: 220, gain: 0.05 }); }
  };

  /* ---------- fonds (boucles d'ambiance) ---------- */
  function lfo(t, freq, prof, cible) { const o = ctx.createOscillator(); o.frequency.value = freq; const g = ctx.createGain(); g.gain.value = prof; o.connect(g); g.connect(cible); o.start(t); return o; }
  const FONDS = {
    vent(t, sortie, arret) {
      [[350, 0.1], [900, 0.06]].forEach(([f, v], i) => {
        const s = ctx.createBufferSource(); s.buffer = bruitBuf; s.loop = true;
        const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = 1.2;
        const g = ctx.createGain(); g.gain.value = v;
        s.connect(fl); fl.connect(g); g.connect(sortie); s.start(t);
        const l1 = lfo(t, 0.07 + i * 0.05, f * 0.5, fl.frequency), l2 = lfo(t, 0.11 + i * 0.03, v * 0.8, g.gain);
        arret.push(s, l1, l2);
      });
    },
    feu(t, sortie, arret) {
      const s = ctx.createBufferSource(); s.buffer = bruitBuf; s.loop = true;
      const fl = ctx.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 350; const g = ctx.createGain(); g.gain.value = 0.12;
      s.connect(fl); fl.connect(g); g.connect(sortie); s.start(t); arret.push(s, lfo(t, 0.3, 0.05, g.gain));
      return () => { for (let k = 0; k < 3; k++) if (Math.random() < 0.55) bruit(ctx.currentTime + Math.random() * 0.5, 0.012 + Math.random() * 0.02, { filtre: 'highpass', f: 1500 + Math.random() * 2500, gain: 0.05 + Math.random() * 0.1, bus: sortie }); };
    },
    foule(t, sortie, arret) {
      for (let i = 0; i < 4; i++) {
        const s = ctx.createBufferSource(); s.buffer = bruitBuf; s.loop = true;
        const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 350 + i * 260; fl.Q.value = 5;
        const g = ctx.createGain(); g.gain.value = 0.13;
        s.connect(fl); fl.connect(g); g.connect(sortie); s.start(t, i * 0.7);
        arret.push(s, lfo(t, 1.3 + i * 0.9, 0.1, g.gain), lfo(t, 0.4 + i * 0.3, 120, fl.frequency));
      }
    },
    radio(t, sortie, arret) {
      const o = ctx.createOscillator(); o.frequency.value = 50; o.type = 'sawtooth'; const fo = ctx.createBiquadFilter(); fo.frequency.value = 160; const go = ctx.createGain(); go.gain.value = 0.03;
      o.connect(fo); fo.connect(go); go.connect(sortie); o.start(t);
      const s = ctx.createBufferSource(); s.buffer = bruitBuf; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 2600; fl.Q.value = 0.8;
      const g = ctx.createGain(); g.gain.value = 0.045; s.connect(fl); fl.connect(g); g.connect(sortie); s.start(t);
      arret.push(o, s, lfo(t, 0.2, 0.03, g.gain));
      return () => { if (Math.random() < 0.12) ton(ctx.currentTime, 0.06 + Math.random() * 0.12, { type: 'square', f: 900 + Math.random() * 400, gain: 0.015, filtre: 2200, bus: sortie }); };
    },
    machine(t, sortie, arret) {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 36; const f = ctx.createBiquadFilter(); f.frequency.value = 180;
      const g = ctx.createGain(); g.gain.value = 0.06; o.connect(f); f.connect(g); g.connect(sortie); o.start(t);
      arret.push(o, lfo(t, 0.55, 0.05, g.gain));
      FONDS.vent(t, sortie, arret);
    },
    pluie(t, sortie, arret) {
      [[5000, 'highpass', 0.05], [800, 'lowpass', 0.08]].forEach(([f, type, v]) => {
        const s = ctx.createBufferSource(); s.buffer = bruitBuf; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f;
        const g = ctx.createGain(); g.gain.value = v; s.connect(fl); fl.connect(g); g.connect(sortie); s.start(t); arret.push(s);
      });
    },
    eau(t, sortie, arret) {
      const s = ctx.createBufferSource(); s.buffer = bruitBuf; s.loop = true; const fl = ctx.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = 900; fl.Q.value = 0.9;
      const g = ctx.createGain(); g.gain.value = 0.13; s.connect(fl); fl.connect(g); g.connect(sortie); s.start(t);
      arret.push(s, lfo(t, 0.5, 300, fl.frequency), lfo(t, 0.23, 0.05, g.gain));
      return () => { if (Math.random() < 0.3) ton(ctx.currentTime, 0.06, { f: 900 + Math.random() * 900, f2: 1600 + Math.random() * 900, gain: 0.02, bus: sortie }); };
    },
    nuit(t, sortie, arret) {
      FONDS.vent(t, sortie, arret);
      return () => { if (Math.random() < 0.35) for (let k = 0; k < 3; k++) ton(ctx.currentTime + k * 0.06, 0.03, { f: 4300 + Math.random() * 300, gain: 0.006, bus: sortie }); };
    },
    silence() { }
  };
  function jouerFond(nom) {
    voulu.amb = nom;
    if (!ctx || ctx.state !== 'running') return;
    if (fondCourant && fondCourant.nom === nom) return;
    const t = ctx.currentTime;
    if (fondCourant) { const f = fondCourant; f.g.gain.cancelScheduledValues(t); f.g.gain.setTargetAtTime(0, t, 0.8); clearInterval(f.tick); setTimeout(() => { f.arret.forEach(n => { try { n.stop(); } catch (e) { } }); f.g.disconnect(); }, 4000); }
    fondCourant = null;
    if (!nom || !FONDS[nom]) return;
    const g = ctx.createGain(); g.gain.value = 0; g.connect(busAmb); g.gain.setTargetAtTime(1, t, 1.2);
    const arret = [], pas = FONDS[nom](t, g, arret);
    fondCourant = { nom, g, arret, tick: pas ? setInterval(() => { if (pret()) pas(); }, 250) : null };
  }

  /* ---------- musique générée ---------- */
  // instruments
  const cordes = {};
  function corde(m) {        // Karplus-Strong : luth, harpe
    if (cordes[m]) return cordes[m];
    const sr = ctx.sampleRate, n = Math.round(sr / mtof(m)), L = Math.round(sr * 2.2), b = ctx.createBuffer(1, L, sr), d = b.getChannelData(0);
    const tab = new Float32Array(n); for (let i = 0; i < n; i++) tab[i] = Math.random() * 2 - 1;
    for (let i = 0; i < L; i++) { const k = i % n, v = tab[k]; d[i] = v; tab[k] = 0.996 * 0.5 * (v + tab[(k + 1) % n]); }
    return (cordes[m] = b);
  }
  function pince(t, m, v, sortie) { const s = ctx.createBufferSource(); s.buffer = corde(m); const g = ctx.createGain(); g.gain.value = v; s.connect(g); g.connect(sortie); const r = ctx.createGain(); r.gain.value = 0.35; g.connect(r); r.connect(rev); s.start(t); }
  function vielle(t, m, dur, v, sortie, rauque) {     // vielle à roue / fidule : dent de scie, vibrato, filtre
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m);
    const vib = ctx.createOscillator(); vib.frequency.value = 5.2; const vg = ctx.createGain(); vg.gain.value = mtof(m) * 0.006; vib.connect(vg); vg.connect(o.frequency);
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = rauque ? 2400 : 1500; f.Q.value = 2;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.08); g.gain.setValueAtTime(v, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(sortie); const r = ctx.createGain(); r.gain.value = 0.4; g.connect(r); r.connect(rev);
    o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
  }
  function flute(t, m, dur, v, sortie) {
    ton(t, dur, { type: 'triangle', f: mtof(m), gain: v, a: 0.06, bus: sortie, rev: 0.5 });
    bruit(t, dur * 0.7, { filtre: 'bandpass', f: mtof(m) * 2, q: 8, gain: v * 0.25, a: 0.05, bus: sortie });
  }
  function nappe(t, notes, dur, v, sortie, coupe = 900) {   // cordes graves de la Colonie : dents de scie désaccordées, attaque lente
    notes.forEach(m => [-7, 6].forEach(dt => {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = dt;
      const f = ctx.createBiquadFilter(); f.frequency.value = coupe; const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(f); f.connect(g); g.connect(sortie); const r = ctx.createGain(); r.gain.value = 0.3; g.connect(r); r.connect(rev);
      o.start(t); o.stop(t + dur + 0.05);
    }));
  }
  function tambour(t, v, sortie, grave = true) { ton(t, 0.5, { f: grave ? 95 : 160, f2: grave ? 48 : 90, glisse: 0.25, gain: v, bus: sortie }); bruit(t, 0.08, { f: grave ? 700 : 1500, gain: v * 0.4, bus: sortie }); }
  function tambourin(t, v, sortie) { bruit(t, 0.12, { filtre: 'highpass', f: 6000, gain: v, bus: sortie }); }
  function caisse(t, v, sortie) { bruit(t, 0.1, { filtre: 'bandpass', f: 1800, q: 0.7, gain: v, bus: sortie }); ton(t, 0.06, { f: 190, gain: v * 0.4, bus: sortie }); }
  function bourdon(t, notes, v, sortie, arret, coupe = 700) {
    notes.forEach((m, i) => {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = i * 4;
      const f = ctx.createBiquadFilter(); f.frequency.value = coupe; f.Q.value = 1.5; const g = ctx.createGain(); g.gain.value = v;
      o.connect(f); f.connect(g); g.connect(sortie); o.start(t); arret.push(o, lfo(t, 0.05 + i * 0.03, coupe * 0.35, f.frequency));
    });
  }

  // une mélodie modale, en phrases : marche aléatoire qui revient à la tonique
  function phrase(gamme, long, depart = 0) {
    const p = []; let i = depart;
    for (let k = 0; k < long; k++) { if (k === long - 1) i = Math.random() < 0.6 ? 0 : 4; else i = Math.max(0, Math.min(gamme.length - 1, i + hasard([-2, -1, -1, 1, 1, 2, 0]))); p.push(gamme[i]); }
    return p;
  }
  const DORIEN = [62, 64, 65, 67, 69, 71, 72, 74, 76];
  const EOLIEN = [57, 59, 60, 62, 64, 65, 67, 69, 72];
  const PHRYGIEN = [62, 63, 65, 67, 69, 70, 72, 74];

  const PISTES = {
    // la cour du duché : vielle sur bourdon de quinte, tambour sur cadre, mesure à six temps
    medieval: { tempo: 168, mesure: 6, init(t, s, a) { bourdon(t, [38, 45], 0.035, s, a, 600); this.m = phrase(DORIEN, 6); this.n = 0; },
      pas(k, t, d, s) {
        const mes = Math.floor(k / 6), b = k % 6;
        if (b === 0) tambour(t, 0.22, s); if (b === 3) tambour(t, 0.12, s, false);
        if (mes % 8 === 7) return;
        if (b === 0 && mes % 2 === 0) this.m = Math.random() < 0.5 ? this.m : phrase(DORIEN, 6, Math.floor(Math.random() * 4));
        if ([0, 2, 3, 5].includes(b) || Math.random() < 0.15) { const note = this.m[(b + mes * 2) % 6]; vielle(t, note, d * (b === 0 ? 2.6 : 1.4), 0.05, s); }
        if (b === 0 && mes % 4 === 0) pince(t, 50, 0.25, s);
      } },
    // le bourg, les fêtes : luth en arpèges, flûte, tambourin
    folk: { tempo: 208, mesure: 8, init(t, s, a) { this.acc = [[57, 60, 64], [55, 59, 62], [53, 57, 60], [55, 59, 62]]; this.m = phrase(EOLIEN, 8, 4); },
      pas(k, t, d, s) {
        const mes = Math.floor(k / 8), b = k % 8, a = this.acc[mes % 4];
        pince(t, a[[0, 1, 2, 1, 0, 2, 1, 2][b]] + (b === 0 ? -12 : 0), b === 0 ? 0.3 : 0.16, s);
        if (b % 2 === 1) tambourin(t, 0.05, s); if (b === 0 || b === 5) tambour(t, 0.12, s);
        if (mes % 8 >= 4 && b % 2 === 0) { if (b === 0) this.m = phrase(EOLIEN, 4, 4); flute(t, this.m[b / 2] + 12, d * 1.8, 0.05, s); }
      } },
    // l'oppression : bourdon grave et seconde mineure qui bat, cœur au loin, une note de verre de temps en temps
    oppression: { tempo: 104, mesure: 4, init(t, s, a) { bourdon(t, [26, 27, 38], 0.04, s, a, 260); },
      pas(k, t, d, s) {
        const b = k % 8;
        if (b === 0) tambour(t, 0.25, s); if (b === 1) tambour(t, 0.14, s);
        if (k % 16 === 6 && Math.random() < 0.7) ton(t, 6, { f: mtof(hasard([74, 75, 80, 81])), gain: 0.02, a: 1.5, bus: s, rev: 0.9 });
        if (k % 32 === 20) vielle(t, hasard([39, 38]), d * 10, 0.035, s, true);
      } },
    // la guerre : tambours en ostinato, quintes rauques, un appel de cor
    guerre: { tempo: 230, mesure: 8, init(t, s, a) { bourdon(t, [26, 33, 38], 0.035, s, a, 500); },
      pas(k, t, d, s) {
        const b = k % 8, mes = Math.floor(k / 8);
        if ([0, 3, 6].includes(b)) tambour(t, 0.25, s); if (b === 4) tambour(t, 0.15, s, false);
        if (b === 7 && Math.random() < 0.5) caisse(t, 0.06, s);
        if (b === 0 && mes % 4 === 3) vielle(t, hasard([50, 53, 57]), d * 12, 0.05, s, true);
        if (b === 0 && mes % 8 === 0) nappe(t, [38, 45], d * 16, 0.03, s, 500);
      } },
    // la Colonie : nappes de cordes graves, accords mineurs, caisse claire militaire au loin
    colonie: { tempo: 132, mesure: 8, init(t, s, a) { this.acc = [[36, 48, 51, 55], [32, 48, 51, 56], [29, 48, 53, 56], [31, 47, 50, 55]]; },
      pas(k, t, d, s) {
        const b = k % 8, mes = Math.floor(k / 8);
        if (b === 0 && mes % 2 === 0) nappe(t, this.acc[(mes / 2) % 4], d * 17, 0.06, s, 900);
        if (mes % 4 === 3 && b >= 4) caisse(t, 0.04 + (b - 4) * 0.01, s);
        if (b === 0 && mes % 4 === 0) caisse(t, 0.08, s);
        if (b === 4 && mes % 8 === 5) ton(t, d * 6, { f: mtof(hasard([67, 68, 63])), gain: 0.025, a: 0.6, bus: s, rev: 0.6 });
      } },
    // le deuil : glas et nappe en ré mineur
    deuil: { tempo: 60, mesure: 4, init() { },
      pas(k, t, d, s) {
        if (k % 4 === 0) [[1, 0.12], [2.76, 0.04], [0.5, 0.07]].forEach(([r, g]) => ton(t, 5, { f: mtof(45) * r, gain: g, a: 0.003, bus: s, rev: 0.9 }));
        if (k % 8 === 0) nappe(t, [38, 50, 53, 57], d * 8.5, 0.018, s, 700);
      } },
    // la nuit : quelques notes de harpe, longues, sur presque rien
    nuit: { tempo: 80, mesure: 4, init(t, s, a) { bourdon(t, [38], 0.03, s, a, 300); },
      pas(k, t, d, s) { if (Math.random() < 0.3) pince(t, hasard([62, 65, 67, 69, 72, 74]) + (Math.random() < 0.3 ? -12 : 0), 0.32, s); } },
    // l'écran titre
    titre: { tempo: 90, mesure: 6, init(t, s, a) { bourdon(t, [38, 45], 0.025, s, a, 450); this.m = phrase(PHRYGIEN, 6); },
      pas(k, t, d, s) { const b = k % 6, mes = Math.floor(k / 6); if (b === 0) { tambour(t, 0.12, s); if (mes % 2 === 0) this.m = phrase(PHRYGIEN, 6); } if (mes % 4 !== 3 && (b === 0 || b === 3)) vielle(t, this.m[(b + mes) % 6], d * 3, 0.04, s); } }
  };

  let horloge = null;
  function jouerMusique(nom) {
    voulu.mus = nom;
    if (!ctx || ctx.state !== 'running') return;
    if (pisteCourante && pisteCourante.nom === nom) return;
    const t = ctx.currentTime;
    if (pisteCourante) { const p = pisteCourante; p.g.gain.cancelScheduledValues(t); p.g.gain.setTargetAtTime(0, t, 1.0); setTimeout(() => { p.arret.forEach(n => { try { n.stop(); } catch (e) { } }); p.g.disconnect(); }, 5000); }
    pisteCourante = null;
    if (!nom || !PISTES[nom]) return;
    const def = PISTES[nom], g = ctx.createGain(); g.gain.value = 0; g.connect(busMus); g.gain.setTargetAtTime(1, t + 0.3, 1.5);
    const etat = Object.create(def), arret = [];
    etat.init(t + 0.3, g, arret);
    pisteCourante = { nom, g, arret, etat, k: 0, prochain: t + 0.4, d: 60 / def.tempo };
    if (!horloge) horloge = setInterval(tic, 90);
  }
  function tic() {
    const p = pisteCourante; if (!p || !ctx) return;
    while (p.prochain < ctx.currentTime + 0.35) { try { p.etat.pas(p.k, p.prochain, p.d, p.g); } catch (e) { } p.k++; p.prochain += p.d; }
  }

  /* ---------- le choix d'après le lieu ---------- */
  const LIEUX = {
    medieval: 'salle-conseil chambre etude grande-salle bureau couloir appartements salle-a-manger cour cour-hiver jardin jardin-automne halle cuisine tente-duc examen pre-levee pre-vermillon',
    folk: 'plateau-targaien telepherique piste-avion village village-sud fete bourg-reyon champs-secs montagne-ski auberge chantier-route trieres-paix lac-avion champ-avion',
    colonie: 'chantier-lignes portail parc-blindes station-radio bureau-gouverneur salon-gouverneur trieres-ville gouvernement-hall poste-trieres route-controle baraque-garnison armurerie cour-defile cour-recrues entrepot petrole chantier-petrole cour-auto atelier-verrier trieres-defile ballon ciel-vol',
    guerre: 'defile-loup haut-targ valcourt plaine-bataille ville-blanche poste-commandement foret-germie trieres-guerre camp-germie remparts-hiver muraille-nuit colline-bataille armee toits colonne-nuit frontiere-romen vermillon-siege trieres-siege chateau-assaut gisement-siege route-repli trieres-ligne',
    oppression: 'geole bureau-eva cave-abri egouts film-prison film-noir camp-travail portail-purge',
    nuit: 'greniers-varenne clairiere-nuit camp-nuit jardin-nuit riviere-nuit clairiere-pluie foret route route-sud rue-hiver film-foret film-fuite film-lune film-plaine portail-eteint pavillon-chasse roncel-nuit brise-hiver',
    deuil: 'camp-refugies village-brule camp-peste marche-brulee palais-romen'
  };
  const FONDS_LIEUX = {
    vent: 'plateau-targaien defile-loup telepherique piste-avion plaine-bataille poste-commandement palais-romen ballon camp-travail remparts-hiver muraille-nuit cour-hiver route route-sud route-controle montagne-ski rue-hiver frontiere-romen colline-bataille champs-secs portail film-plaine ciel-vol portail-eteint trieres-ligne route-repli brise-hiver',
    feu: 'haut-targ camp-peste foret-germie valcourt marche-brulee ville-blanche auberge camp-germie camp-nuit camp-refugies village-brule trieres-guerre armee colonne-nuit vermillon-siege trieres-siege chateau-assaut gisement-siege cuisine grande-salle tente-duc atelier-verrier',
    foule: 'trieres-defile pre-levee village fete halle bourg-reyon cour-defile trieres-ville village-sud trieres-paix',
    radio: 'station-radio',
    machine: 'chantier-lignes petrole chantier-petrole parc-blindes chantier-route',
    pluie: 'clairiere-pluie',
    eau: 'greniers-varenne riviere-nuit egouts lac-avion',
    nuit: 'pavillon-chasse clairiere-nuit jardin-nuit foret film-foret film-lune champ-avion'
  };
  const table = src => { const m = {}; Object.keys(src).forEach(k => src[k].split(' ').forEach(l => { m[l] = k; })); return m; };
  const MUS = table(LIEUX), AMB = table(FONDS_LIEUX);
  const valeur = v => typeof v === 'function' ? v(LC.etat) : v;

  function choisir(lieu, s) {
    lieu = String(lieu || '').replace(/^souvenir:/, '');
    let mus = (s && valeur(s.musique)) || MUS[lieu] || 'medieval';
    if (/hambourg|village-gris|ferme-collective/.test(lieu)) mus = 'deuil';
    if (s && valeur(s.nuit) && mus === 'medieval') mus = 'nuit';
    if (sceneMus === 'oppression' && mus !== 'deuil') mus = 'oppression';      // la Direktorin est dans la pièce
    const amb = (s && s.ambiance !== undefined) ? valeur(s.ambiance) : (AMB[lieu] || null);
    jouerMusique(mus); jouerFond(amb);
  }

  /* ---------- bruitages tirés de la narration ---------- */
  // Bruitages tirés de la narration. Chaque entrée : expression, effet, famille (pour ne pas doubler un EFFET() du script).
  // Les combats d'abord (tirs, explosions, lames, morts), puis les bruits du décor. Une ligne peut en déclencher deux, dans l'ordre.
  const MOTS = [
    [/\brafales?\b|MG ?42 (tire|crache|balaie|ouvre)|mitrailleuses? (tire|crache|balaie|ouvre)|vide (le|son) chargeur/i, 'rafale', 'tir'],
    [/coups? de feu|détonations?|fusillade|coups? de fusil|coups? de pistolet|ouvre(nt)? le feu|fait feu|font feu|\b(une|la|les|des|deux|trois) balles?\b|\b(tire|tirent|tira|tirèrent)\b(?! (dessus|sur (sa|la|une|son) (cigarette|pipe)|la langue|les rideaux?|le rideau|une chaise|un tabouret|la chaise|la porte derrière))|\btirez\b|\bfeu !/i, 'tir', 'tir'],
    [/explos|\bobus\b|déflagration|grenades?\b|sautent en l'air|saute en l'air|fait sauter|font sauter|le pont saute/i, 'explosion', 'secousse'],
    [/lames? s'(abat|entrechoqu|enfonce)|fer contre fer|croise(nt)? le fer|coups? d'épée|l'épée (s'abat|frappe|tranche|heurte|pare|s'enfonce|siffle|ricoche)|d'estoc|\bde taille\b|pare le coup|pare la lame|la hache (s'abat|frappe|tombe|s'enfonce)|coups? de hache|transperce (la|le|sa|son) (poitrine|ventre|gorge|cuirasse|cou|flanc|épaule)|\btranche\b|égorge|dégaine|tire l'épée|tire son épée|tirent l'épée|les épées/i, 'epee', 'lame'],
    [/\btombe(nt)? (mort|morts|en arrière|à genoux|à la renverse|dans l'herbe|dans la boue|face contre|contre|sur le dos|sur les pavés|de cheval|de sa selle)|s'effondre|s'écroule|\bmeurt\b|\bmeurent\b|est tué|sont tués|abattu|s'affaisse|ne se relève pas/i, 'chute', 'mort'],
    [/(frappe|frappent|cogne) à la porte|on frappe/i, 'frappe'],
    [/la porte (s'ouvre|se referme|claque|s'est ouverte)|claque la porte|pousse la porte|enfonce la porte/i, 'porte'],
    [/\bglas\b/i, 'glas'],
    [/cloches? (sonne|sonnent|se met|se mettent)|son d'une cloche|la cloche (tombe|sonne)|sonner les cloches|le tocsin/i, 'cloche'],
    [/au galop|des sabots|les chevaux (arrivent|passent|chargent)|cavaliers (arrivent|chargent)|\bcharge\b de cavalerie|la cavalerie charge/i, 'chevaux'],
    [/\bl'avion (revient|repasse|plonge|pique)|le 109 (revient|repasse|plonge|pique)/i, 'avion', 'avion'],
    [/\bmoteur|les chenilles|un camion|le char (avance|démarre|recule|tourne)/i, 'moteur'],
    [/grésill|la radio crache|le casque siffle/i, 'radio'],
    [/le verre (se brise|éclate)|vitres? (vole|volent|éclate|éclatent)/i, 'verre'],
    [/\btonnerre\b/i, 'tonnerre'],
    [/un chien aboie|des chiens aboient/i, 'chien'],
    [/(?<!sans )un cri\b|un hurlement|\bhurle\b|\bhurlent\b|\bcrie\b de douleur/i, 'cri'],
    [/des bottes|des pas dans le couloir|bruit de pas/i, 'pas'],
    [/lance-flammes (crache|s'allume)|le jet de feu|lance-flammes crache/i, 'lanceFlammes'],
    [/prend feu|les flammes montent|ça brûle|s'embrase/i, 'feuPrise'],
    [/le papier|déplie la lettre|décachète/i, 'lettre']
  ];
  const FAMILLE_EFFET = { avion: 'avion', tir: 'tir', 'mort-balle': 'tir', rafale: 'tir', secousse: 'secousse', eclair: 'secousse', decoupe: 'lame', mort: 'mort', coup: 'mort' };
  const derniereFamille = {};
  let dernierMot = 0;

  /* ---------- interface publique ---------- */
  LC.son = {
    reglage,
    actif: () => reglage.actif,
    basculer() {
      reglage.actif = !reglage.actif; sauver();
      if (ctx) { maitre.gain.setTargetAtTime(reglage.actif ? 1 : 0, ctx.currentTime, 0.2); if (reglage.actif) debloquer(); }
      return reglage.actif;
    },
    volume(cle, v) { reglage[cle] = v; sauver(); if (ctx) { busMus.gain.value = reglage.musique; busAmb.gain.value = reglage.musique * 0.9; busFx.gain.value = reglage.effets; } },
    effet(nom) {
      if (!pret()) return; const [base, variante] = String(nom).split(':');
      const fam = FAMILLE_EFFET[base];
      if (fam && Date.now() - (derniereFamille[fam] || 0) < 1200) return;      // la narration vient de le jouer
      if (fam) derniereFamille[fam] = Date.now();
      if (FX[base]) FX[base](ctx.currentTime + 0.02, variante);
    },
    scene(s) { sceneMus = null; choisir(valeur(s.lieu), s); },
    lieu(l) { choisir(l, LC.vn && LC.vn.scene); },
    entre(qui) { if (qui === 'eva' && sceneMus !== 'oppression') { sceneMus = 'oppression'; jouerMusique('oppression'); } },
    musique: jouerMusique,
    fond: jouerFond,
    texte(t, aVenir) {
      if (!pret() || typeof t !== 'string') return;
      const prevus = new Set((aVenir || []).map(n => FAMILLE_EFFET[String(n).split(':')[0]]).filter(Boolean));   // l'EFFET() qui suit la ligne jouera lui-même le son
      const maintenant = Date.now(); if (maintenant - dernierMot < 900) return;
      let n = 0, d = 0.05;
      for (const [re, fx, fam] of MOTS) {
        if (n >= 2 || !re.test(t)) continue;
        if (fam && (prevus.has(fam) || maintenant - (derniereFamille[fam] || 0) < 1800)) continue;      // l'EFFET() du script vient de le jouer
        if (n === 1 && !fam) continue;                                               // un seul bruit de décor par ligne
        if (fx === 'moteur' && prevus.has('avion')) continue;                       // « on entend le moteur » : c'est l'avion qui arrive
        FX[fx](ctx.currentTime + d); n++; d += fx === 'tir' || fx === 'rafale' ? 0.45 : 0.3;
        if (fam) derniereFamille[fam] = maintenant;
      }
      if (n) dernierMot = maintenant;
    },
    echec() { jouerFond(null); jouerMusique('deuil'); if (pret()) FX.echec(ctx.currentTime); },
    fin() { if (pret()) FX.finChapitre(ctx.currentTime); },
    clic() { if (pret()) FX.clic(ctx.currentTime); },
    titre() { jouerFond('vent'); jouerMusique('titre'); },
    _FX: FX, _PISTES: PISTES, _noeuds: () => ({ ctx, maitre })
  };
})();
