/* La Colonie — moteur de visual novel.
   Lit les scènes écrites avec js/script.js, une ligne par clic.
   Ne dessine rien : il appelle LC.ui (js/ecran.js). */
(function () {
  const LC = window.LA_COLONIE = window.LA_COLONIE || {};
  LC.scenes = LC.scenes || {};

  const CLE = 'la-colonie-vn-v2';
  const JAUGES = ['colonie', 'famille', 'alexandra', 'soupcons'];
  const TRAITS = ['discipline', 'lucidite', 'empathie'];
  const copie = o => JSON.parse(JSON.stringify(o));
  const borne = (v, a, b) => Math.max(a, Math.min(b, v));

  LC.JAUGES = JAUGES;
  LC.etatInitial = () => ({
    version: 2, chapitre: 1, scene: null,
    jauges: { colonie: 50, famille: 60, alexandra: 20, soupcons: 35 },
    traits: { discipline: 2, lucidite: 2, empathie: 5 },
    rel: { duc: 0, duchesse: 0, senechal: 0, capitaine: 0, nourrice: 0, karl: 0 },
    drapeaux: {}, journal: [], tentatives: 1, reprise: null
  });
  LC.etat = LC.etatInitial();

  /* ---------- sauvegarde (au début de chaque scène) ---------- */
  LC.sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(LC.etat)); } catch (e) { } };
  LC.lireSauvegarde = () => {
    try { const e = JSON.parse(localStorage.getItem(CLE)); return e && e.version === 2 && LC.scenes[e.scene] ? e : null; } catch (e) { return null; }
  };
  LC.effacerSauvegarde = () => { try { localStorage.removeItem(CLE); } catch (e) { } };

  /* ---------- effets ---------- */
  LC.appliquerEffets = function (fx) {
    const e = LC.etat, variations = {};
    if (!fx) return variations;
    if (typeof fx === 'function') fx = fx(e) || {};
    JAUGES.forEach(j => {
      if (typeof fx[j] === 'number' && fx[j]) { const av = e.jauges[j]; e.jauges[j] = borne(av + fx[j], 0, 100); if (e.jauges[j] !== av) variations[j] = e.jauges[j] - av; }
    });
    if (fx.traits) TRAITS.forEach(t => { if (typeof fx.traits[t] === 'number') { e.traits[t] = borne(e.traits[t] + fx.traits[t], 0, LC.plafondTraits || 10); if (fx.traits[t]) variations['trait:' + t] = fx.traits[t]; } });
    if (fx.rel) Object.keys(fx.rel).forEach(p => { e.rel[p] = borne((e.rel[p] || 0) + fx.rel[p], -5, 5); });
    if (fx.drapeaux) Object.assign(e.drapeaux, fx.drapeaux);
    if (fx.fn) fx.fn(e);
    return variations;
  };
  LC.jaugesTouchees = function (fx) {
    if (typeof fx === 'function') { try { fx = fx(copie(LC.etat)); } catch (er) { return []; } }
    return fx ? JAUGES.filter(j => typeof fx[j] === 'number' && fx[j]) : [];
  };

  /* ---------- échecs ---------- */
  const ECHECS = {
    rappel: { titre: 'Rappelée', texte: [
      'La lettre du QG ne porte aucun croquis dans les marges. On ne lui parle plus en initiée.',
      '« Agente Stein. Résultats insuffisants. Vous êtes relevée. Un remplaçant sera désigné. »',
      'Elle sait ce que le Parti fait des agents relevés. Elle sait ce qu\'il fait de leurs pères.'] },
    famille: { titre: 'Le prix de l\'échec', texte: [
      'La lettre porte l\'écriture de son petit frère. Les mots ne sont pas les siens.',
      '« Père a été relevé de la ferme collective. Nous avons été relogés. Je ne pourrai plus t\'écrire aussi souvent. »',
      'Dans la marge, un seul signe : un cercle barré. Faute constatée.'] },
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
    if (j.soupcons >= 100) return Object.assign({ type: 'demasquee' }, perso('demasquee_' + garde));
    if (j.colonie <= 0) return Object.assign({ type: 'rappel' }, perso('rappel'));
    if (j.famille <= 0) return Object.assign({ type: 'famille' }, perso('famille'));
    if (j.alexandra <= 0 && !e.drapeaux.revelation) return Object.assign({ type: 'alexandra' }, perso('alexandra'));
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
      LC.etat.chapitre = s.debutChapitre; LC.etat.scene = id; LC.etat.reprise = null;
      LC.etat.reprise = copie(LC.etat);
    }
    LC.etat.scene = id;
    LC.sauver();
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
        case 'effet': LC.ui.effet(L.nom); break;
        case 'adel': LC.ui.adel(L.visible, L.look); break;
        case 'effets': LC.ui.variations(LC.appliquerEffets(L.fx)); break;
        case 'si': R.pile.push({ l: (L.test(LC.etat) ? L.alors : L.sinon) || [], i: 0 }); break;
        case 'aller': if (controle()) return; return R.entrer(L.id);
        case 'fin': if (controle()) return; R.attente = 'fin'; return LC.ui.finChapitre();
        case 'echec': return echouer({ type: 'script', titre: L.titre, texte: L.texte });
        case 'choix': {
          if (controle()) return;
          const options = L.options.filter(o => !o.si || o.si(LC.etat)).map(o => ({ o, ouvert: !o.verrou || !!o.verrou(LC.etat) }));
          R.attente = 'choix';
          return LC.ui.choix(options, L.minuteur);
        }
        default: R.attente = 'ligne'; return LC.ui.ligne(L);
      }
    }
    throw new Error('Boucle infinie dans ' + R.scene.id);
  };

  R.choisir = function (o) {
    LC.etat.journal.push({ scene: R.scene.id, choix: val(o.t) });
    LC.ui.variations(LC.appliquerEffets(o.effets));
    const suite = (o.suite || []).slice();
    if (o.aller) suite.push(ALLER(o.aller));
    R.pile.push({ l: suite, i: 0, choix: true });
    R.avancer();
  };

  R.nouvellePartie = function () { LC.etat = LC.etatInitial(); R.entrer(LC.premiereScene); };
  R.continuer = function () { const e = LC.lireSauvegarde(); if (!e) return R.nouvellePartie(); LC.etat = e; R.entrer(e.scene, true); };
  R.recommencerChapitre = function () {
    const r = LC.etat.reprise, n = (LC.etat.tentatives || 1) + 1;
    LC.etat = r ? copie(r) : LC.etatInitial();
    LC.etat.reprise = r ? copie(r) : null;
    LC.etat.tentatives = n;
    LC.etat.drapeaux.dernierEchec = R.dernierEchec || null;
    if (LC.etat.reprise) LC.etat.reprise.tentatives = n;
    R.entrer(LC.etat.scene, true);
  };
})();
