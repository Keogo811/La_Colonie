/* La Colonie — moteur de visual novel.
   Lit les scènes écrites avec js/script.js, une ligne par clic.
   Ne dessine rien : il appelle LC.ui (js/ecran.js). */
(function () {
  const LC = window.LA_COLONIE = window.LA_COLONIE || {};
  LC.scenes = LC.scenes || {};

  const CLE = 'la-colonie-vn-v2';
  const JAUGES = ['colonie', 'alexandra', 'soupcons'];      // la jauge Famille a été retirée (v14) : les anciennes sauvegardes la gardent, sans effet
  const TRAITS = ['discipline', 'lucidite', 'empathie'];
  const copie = o => JSON.parse(JSON.stringify(o));
  const borne = (v, a, b) => Math.max(a, Math.min(b, v));

  LC.JAUGES = JAUGES;
  LC.TRAIT_MAX = 20;
  // les traits d'Alexandra montent de moitié (sept chapitres à remplir) ; les baisses ne sont pas ralenties
  LC.ECHELLE_TRAITS = 0.5;
  // Les gains de jauge sont ralentis pour que Colonie et Alexandra montent sur plusieurs chapitres.
  // Les baisses et les soupçons ne sont pas ralentis.
  LC.ECHELLE_GAINS = { colonie: 0.45, alexandra: 0.6 };
  // Le chapitre IV est long (quatre ans) : ses gains sont encore ralentis, pour garder de la marge aux chapitres V à VII.
  LC.ECHELLE_CHAPITRE = { 4: { traits: 0.45, colonie: 0.6, alexandra: 0.8 }, 5: { traits: 0.6 }, 6: { traits: 0.55, colonie: 0.8, soupcons: 0.5 }, 7: { traits: 0.4, colonie: 0.8, soupcons: 0.5 }, 8: { traits: 0.35, colonie: 0.9, soupcons: 0.5 }, 9: { traits: 0.3, colonie: 0.9, soupcons: 0.4 }, 10: { traits: 0.3, colonie: 0.9, soupcons: 0.5 }, 11: { traits: 0.3, colonie: 0.9, soupcons: 0.5 }, 12: { traits: 0.3 }, 13: { traits: 0.3 } };   // au chapitre VI, tout le monde sait qu'elle est de la Colonie
  const echelleChap = (cle) => { const c = LC.ECHELLE_CHAPITRE[LC.etat.chapitre]; return c && c[cle] != null ? c[cle] : 1; };

  /* Paliers de la jauge Colonie (validés par Keogo) :
     0 : un assassin est envoyé (échec) · moins de 25 : méfiance des agents, plus aucun soutien, informations coupées
     25 à 39 : pénalités, perte de confiance graduelle · 40 à 49 : rien
     50 à 59 : petits avantages, informations minimes de l'arrière · 60 à 69 : objets envoyés
     70 à 79 : petit renfort (pas forcément des soldats) · 80 à 89 : renfort léger · 90 à 98 : renfort massif
     99-100 : fin spéciale (préparée par Keogo) */
  LC.palierColonie = v => v <= 0 ? 'assassin' : v < 25 ? 'abandon' : v < 40 ? 'malus' : v < 50 ? 'neutre' : v < 60 ? 'infos' : v < 70 ? 'objets' : v < 80 ? 'renfort-petit' : v < 90 ? 'renfort-leger' : v < 99 ? 'renfort-massif' : 'fin-speciale';
  LC.etatInitial = () => ({
    version: 3, chapitre: 1, scene: null,
    jauges: { colonie: 50, alexandra: 20, soupcons: 35 },
    traits: { discipline: 2, lucidite: 2, empathie: 10 },
    rel: { duc: 0, duchesse: 0, senechal: 0, capitaine: 0, nourrice: 0, karl: 0 },
    drapeaux: {}, journal: [], tentatives: 1, reprise: null
  });
  LC.etat = LC.etatInitial();

  /* ---------- sauvegarde (au début de chaque scène), en trois emplacements ---------- */
  // L'emplacement 1 garde l'ancienne clé : les parties d'avant la v14 s'y retrouvent.
  LC.EMPLACEMENTS = 3;
  const CLE_EMPLACEMENT = 'la-colonie-emplacement';
  LC.cleEmplacement = n => n > 1 ? CLE + '-' + n : CLE;
  LC.emplacement = (() => { try { const n = +localStorage.getItem(CLE_EMPLACEMENT); return n >= 1 && n <= LC.EMPLACEMENTS ? n : 1; } catch (e) { return 1; } })();
  LC.choisirEmplacement = n => { LC.emplacement = n; try { localStorage.setItem(CLE_EMPLACEMENT, n); } catch (e) { } };
  LC.sauver = () => { try { LC.etat.sauveLe = Date.now(); localStorage.setItem(LC.cleEmplacement(LC.emplacement), JSON.stringify(LC.etat)); } catch (e) { } };
  LC.lireEmplacement = n => {
    try {
      const e = JSON.parse(localStorage.getItem(LC.cleEmplacement(n)));
      if (e && e.version === 2) {           // anciennes parties : empathie passée de 5 à 10 au départ
        const maj = x => { if (x && x.traits) x.traits.empathie = Math.min(20, x.traits.empathie + 5); };
        maj(e); maj(e.reprise); e.version = 3; if (e.reprise) e.reprise.version = 3;
      }
      return e && e.version === 3 && LC.scenes[e.scene] ? e : null;
    } catch (e) { return null; }
  };
  LC.lireSauvegarde = () => LC.lireEmplacement(LC.emplacement);
  LC.effacerEmplacement = n => { try { localStorage.removeItem(LC.cleEmplacement(n)); } catch (e) { } };
  LC.effacerSauvegarde = () => LC.effacerEmplacement(LC.emplacement);

  /* ---------- effets ---------- */
  LC.appliquerEffets = function (fx) {
    const e = LC.etat, variations = {};
    if (!fx) return variations;
    if (typeof fx === 'function') fx = fx(e) || {};
    // route radicale, à partir du chapitre XII : la Colonie est à 100 pour de bon et les soupçons n'existent plus.
    // On garde l'annonce « Colonie ▲/▼ » à gauche, mais elle ne change plus la jauge.
    const fige = e.drapeaux.colonieFigee;
    JAUGES.forEach(j => {
      if (typeof fx[j] === 'number' && fx[j]) {
        if (fige && j === 'colonie') { variations.colonie = fx[j]; return; }
        if (fige && j === 'soupcons') return;
        // route médiévale : après la rupture avec Vermillon, Alexandra et les soupçons ne comptent plus
        if (e.drapeaux.rupture && (j === 'alexandra' || j === 'soupcons')) return;
        let d = fx[j];
        if (d > 0 && (LC.ECHELLE_GAINS[j] || echelleChap(j) !== 1)) d = Math.max(1, Math.round(d * (LC.ECHELLE_GAINS[j] || 1) * echelleChap(j)));
        const av = e.jauges[j]; e.jauges[j] = borne(av + d, 0, 100); if (e.jauges[j] !== av) variations[j] = e.jauges[j] - av; }
    });
    if (fx.traits && !e.drapeaux.rupture) TRAITS.forEach(   // les traits sont ceux d'Alexandra : après la rupture, Adelheid ne l'élève plus
      t => { const d0 = fx.traits[t]; if (typeof d0 === 'number' && d0) { const d = d0 > 0 ? d0 * LC.ECHELLE_TRAITS * echelleChap('traits') : d0; e.traits[t] = Math.round(borne(e.traits[t] + d, 0, LC.TRAIT_MAX) * 10) / 10; variations['trait:' + t] = d0; } });
    if (fx.rel) Object.keys(fx.rel).forEach(p => { e.rel[p] = borne((e.rel[p] || 0) + fx.rel[p], -5, 5); });
    if (fx.drapeaux) Object.assign(e.drapeaux, fx.drapeaux);
    if (fx.fn) fx.fn(e);
    if (e.drapeaux.colonieFigee) { e.jauges.colonie = 100; e.jauges.soupcons = 0; }
    if (e.drapeaux.rupture) e.jauges.soupcons = 0;
    return variations;
  };
  LC.jaugesTouchees = function (fx) {
    if (typeof fx === 'function') { try { fx = fx(copie(LC.etat)); } catch (er) { return []; } }
    return fx ? JAUGES.filter(j => typeof fx[j] === 'number' && fx[j] && !(j === 'soupcons' && LC.etat.drapeaux.colonieFigee) && !(LC.etat.drapeaux.rupture && j !== 'colonie')) : [];
  };

  /* ---------- échecs ---------- */
  const ECHECS = {
    rappel: { titre: 'Relevée', texte: [
      'La lettre du QG ne porte aucun croquis dans les marges. On ne lui parle plus en initiée.',
      '« Agente Stein. Résultats insuffisants. Vous êtes relevée. Un remplaçant sera désigné. »',
      'Trois nuits plus tard, un colporteur demande l\'hospitalité au château. Il a un accent qu\'elle reconnaît.',
      'Elle sait ce que le Parti fait des agents relevés. Elle comprend trop tard qu\'on ne la ramènera pas.'] },
    alexandra: { titre: 'Congédiée', texte: [
      'Alexandra ne vient plus en cours. Elle se serre contre sa mère quand la préceptrice passe dans un couloir.',
      'Le Duc n\'élève pas la voix : « Ma fille a peur de vous, mademoiselle Stein. Vous partirez demain à l\'aube. »',
      'Sans l\'enfant, il n\'y a plus de mission. Seulement une étrangère de trop.'] },
    demasquee_forte: { titre: 'Démasquée', texte: [
      'Les gardes entrent sans frapper. Quatre, puis six. Le capitaine derrière eux.',
      'Elle en abat deux. Le troisième lui brise le poignet contre la pierre.',
      'On ne la tue pas tout de suite. Le Duc veut savoir qui l\'a envoyée, et les geôles de Vermillon ont tout leur temps.'] },
    demasquee_faible: { titre: 'Démasquée', texte: [
      'Le regard du garde change. Elle le voit avant lui.',
      'Le premier ne voit pas la dague. Le second crie, trop tard.',
      'Elle quitte Vermillon par le ravin, sans rien emporter. La mission est perdue, et la Colonie n\'oublie pas.'] },
    demasquee_aucune: { titre: 'Démasquée', texte: [
      'Personne ne l\'arrête : personne n\'est là pour le faire. Mais demain, tout le château saura.',
      'Elle fuit avant l\'aube. Derrière elle, la cloche de Vermillon sonne pour la première fois depuis des années.'] }
  };
  LC.verifierEchec = function () {
    const e = LC.etat, j = e.jauges, s = LC.scenes[e.scene] || {};
    const garde = typeof s.garde === 'function' ? s.garde(e) : (s.garde || 'forte');
    const perso = cle => (s.echecs && s.echecs[cle]) || ECHECS[cle];
    if (j.soupcons >= 100 && !e.drapeaux.rupture) return Object.assign({ type: 'demasquee' }, perso('demasquee_' + garde));
    if (j.colonie <= 0) return Object.assign({ type: 'rappel' }, perso('rappel'));
    if (j.alexandra <= 0 && !e.drapeaux.revelation && !e.drapeaux.rupture) return Object.assign({ type: 'alexandra' }, perso('alexandra'));
    return null;
  };

  /* ---------- interprète ---------- */
  const R = { pile: [], scene: null, attente: null };
  LC.vn = R;
  const val = v => typeof v === 'function' ? v(LC.etat) : v;
  R.texte = val;

  function echouer(e) { R.attente = 'echec'; R.dernierEchec = e.type; LC.ui.echec(e); return true; }
  function controle() { const e = LC.verifierEchec(); return e ? echouer(e) : false; }

  R.entrer = function (id, depuisSauvegarde) {
    const s = LC.scenes[id];
    if (!s) throw new Error('Scène introuvable : ' + id);
    R.scene = s;
    if (!depuisSauvegarde && s.debutChapitre) {
      LC.etat.chapitre = s.debutChapitre; LC.etat.scene = id; LC.etat.reprise = null; LC.etat.repriseChapitre = null;
      LC.etat.reprise = copie(LC.etat);
      LC.etat.repriseChapitre = copie(LC.etat.reprise);      // le début du chapitre, gardé même après un point de reprise
    }
    LC.etat.scene = id;
    if (s.age != null) LC.etat.drapeaux.ageAlex = s.age;
    // point de reprise au milieu d'un chapitre (chapitre IX) : un échec ramène ici, pas au début du chapitre
    if (!depuisSauvegarde && s.pointReprise) {
      const rc = LC.etat.repriseChapitre || LC.etat.reprise;
      LC.etat.reprise = null; LC.etat.repriseChapitre = null;
      LC.etat.reprise = copie(LC.etat);
      LC.etat.repriseChapitre = rc;
    }
    LC.masqueScene = !!(typeof s.masque === 'function' ? s.masque(LC.etat) : s.masque);    // chapitre XV : masques à gaz
    LC.etat.drapeaux.alexTenue = (typeof s.tenueAlex === 'function' ? s.tenueAlex(LC.etat) : s.tenueAlex) || 'robe';      // Alexandra en robe, ou en uniforme de la Colonie   // l'âge d'Alexandra, pour les reprises depuis l'arbre
    LC.sauver();
    R.chemin = [];
    if (LC.arbre) LC.arbre.entreeScene(s, depuisSauvegarde);
    R.pile = [{ l: s.lignes, i: 0 }];
    LC.ui.scene(s);
    R.avancer();
  };

  R.avancer = function () {
    R.attente = null;
    for (let garde = 0; garde < 5000; garde++) {
      const f = R.pile[R.pile.length - 1];
      if (!f) { console.error('Scène sans suite :', R.scene.id); return LC.ui.finChapitre(); }
      if (f.i >= f.l.length) { R.pile.pop(); if (f.choix && controle()) return; continue; }
      const L = f.l[f.i++];
      switch (L.type) {
        case 'entre': LC.ui.entre(L.qui, L.e); break;
        case 'sort': LC.ui.sort(L.qui); break;
        case 'expr': LC.ui.expr(L.qui, L.e); break;
        case 'lieu': LC.ui.lieu(L.lieu); break;
        case 'effet': if (!R.rejeu) LC.ui.effet(L.nom); else if (LC.ui.persistant && LC.ui.persistant(L.nom)) LC.ui.effet(L.nom, true); break;
        case 'adel': LC.ui.adel(L.visible, L.look); break;
        case 'effets': { const v = LC.appliquerEffets(L.fx); if (!R.rejeu) LC.ui.variations(v); break; }
        case 'si': R.pile.push({ l: (L.test(LC.etat) ? L.alors : L.sinon) || [], i: 0 }); break;
        case 'aller': if (controle()) return; R.rejeu = null; return R.entrer(L.id);
        case 'fin': if (controle()) return; R.rejeu = null; R.attente = 'fin'; if (LC.arbre) LC.arbre.finChapitre(LC.etat.chapitre); return LC.ui.finChapitre(L.suite);
        case 'echec': return echouer({ type: 'script', titre: L.titre, texte: L.texte });
        case 'choix': {
          if (controle()) return;
          const options = L.options.filter(o => !o.si || o.si(LC.etat)).map(o => ({ o, ouvert: !o.verrou || !!o.verrou(LC.etat) }));
          R.choixCourant = L;
          if (R.rejeu) {
            if (L.id !== R.rejeu.cible) {
              const pas = R.rejeu.chemin.find(([id, n], k) => id === L.id && k >= R.rejeu.k);
              if (pas) { R.rejeu.k = R.rejeu.chemin.indexOf(pas) + 1; return R.choisir(L.options[pas[1]], true); }
            }
            const derniere = R.rejeu.derniere; R.rejeu = null;
            if (derniere) LC.ui.ligne(derniere);
          }
          if (LC.arbre) LC.arbre.pointDeChoix(L, options);
          R.attente = 'choix';
          return LC.ui.choix(options, L.minuteur);
        }
        default:
          if (R.rejeu) { R.rejeu.derniere = L; break; }
          R.attente = 'ligne'; return LC.ui.ligne(L);
      }
    }
    throw new Error('Boucle infinie dans ' + R.scene.id);
  };

  R.choisir = function (o) {
    const noeud = R.choixCourant;
    if (noeud) { const n = noeud.options.indexOf(o); R.chemin.push([noeud.id, n]); if (LC.arbre && !R.rejeu) LC.arbre.optionPrise(noeud, n); }
    LC.etat.journal.push({ scene: R.scene.id, choix: val(o.t) });
    if (LC.etat.journal.length > 60) LC.etat.journal.splice(0, LC.etat.journal.length - 60);
    const v = LC.appliquerEffets(o.effets); if (!R.rejeu) LC.ui.variations(v);
    const suite = (o.suite || []).slice();
    if (o.aller) suite.push(ALLER(o.aller));
    R.pile.push({ l: suite, i: 0, choix: true });
    R.avancer();
  };

  R.nouvellePartie = function (n) { if (n) LC.choisirEmplacement(n); LC.etat = LC.etatInitial(); R.entrer(LC.premiereScene); };
  R.continuer = function (n) {
    if (n) LC.choisirEmplacement(n);
    const e = LC.lireSauvegarde(); if (!e) return R.nouvellePartie();
    LC.etat = e;
    // partie quittée sur l'écran de fin de chapitre : la scène gardée est le début du chapitre suivant, pas encore entré.
    // On y entre normalement, pour poser son point de reprise (sinon un échec ramènerait au chapitre précédent).
    const s = LC.scenes[e.scene];
    R.entrer(e.scene, !(s && s.debutChapitre && e.chapitre !== s.debutChapitre));
  };
  R.recommencerChapitre = function () {
    const r = LC.etat.reprise, rc = LC.etat.repriseChapitre, n = (LC.etat.tentatives || 1) + 1;
    LC.etat = r ? copie(r) : LC.etatInitial();
    LC.etat.reprise = r ? copie(r) : null;
    LC.etat.repriseChapitre = rc || null;
    LC.etat.tentatives = n;
    LC.etat.drapeaux.dernierEchec = R.dernierEchec || null;
    if (LC.etat.reprise) LC.etat.reprise.tentatives = n;
    R.entrer(LC.etat.scene, true);
  };
  // repartir du début du chapitre, même si un point de reprise a été passé depuis
  // (les choix d'avant le point de reprise peuvent avoir rendu la suite impossible)
  R.recommencerDebutChapitre = function () {
    const r = LC.etat.repriseChapitre || (LC.arbre && LC.arbre.repriseDuChapitre ? LC.arbre.repriseDuChapitre(LC.etat.chapitre) : null);
    if (!r) return R.recommencerChapitre();
    const n = (LC.etat.tentatives || 1) + 1;
    LC.etat = copie(r);
    LC.etat.reprise = copie(r); LC.etat.repriseChapitre = copie(r);
    LC.etat.tentatives = n; LC.etat.reprise.tentatives = n;
    LC.etat.drapeaux.dernierEchec = R.dernierEchec || null;
    R.entrer(LC.etat.scene, true);
  };
})();
