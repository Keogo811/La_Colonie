/* La Colonie — moteur.
   Ne contient aucune histoire : il lit les scènes déclarées dans data/chapitreN.js,
   applique les effets, vérifie les échecs, gère la sauvegarde et le retour au début du chapitre. */
(function () {
  const LC = window.LA_COLONIE = window.LA_COLONIE || {};
  LC.scenes = LC.scenes || {};
  LC.chapitres = LC.chapitres || {};

  const CLE_SAUVEGARDE = 'la-colonie-sauvegarde-v1';
  const JAUGES = ['colonie', 'famille', 'alexandra', 'soupcons'];
  const TRAITS = ['discipline', 'lucidite', 'empathie'];

  /* ---------- déclaration du contenu (utilisé par les fichiers data/) ---------- */
  LC.declarerChapitre = function (ch) { LC.chapitres[ch.numero] = ch; };
  LC.declarerScenes = function (liste) {
    liste.forEach(s => {
      if (LC.scenes[s.id]) console.warn('Scène en double :', s.id);
      LC.scenes[s.id] = s;
    });
  };

  /* ---------- état ---------- */
  LC.etatInitial = function () {
    return {
      version: 1,
      chapitre: 1,
      scene: null,
      jauges: { colonie: 50, famille: 60, alexandra: 20, soupcons: 35 },
      traits: { discipline: 2, lucidite: 2, empathie: 5 },
      rel: { duc: 0, duchesse: 0, senechal: 0, capitaine: 0 },
      drapeaux: {},
      journal: [],
      reprise: null           // copie de l'état au début du chapitre
    };
  };
  const copie = o => JSON.parse(JSON.stringify(o));
  const borne = (v, a, b) => Math.max(a, Math.min(b, v));

  LC.etat = LC.etatInitial();

  /* ---------- sauvegarde ---------- */
  LC.sauver = function () {
    try { localStorage.setItem(CLE_SAUVEGARDE, JSON.stringify(LC.etat)); } catch (e) { /* stockage indisponible */ }
  };
  LC.charger = function () {
    try {
      const brut = localStorage.getItem(CLE_SAUVEGARDE);
      if (!brut) return false;
      const e = JSON.parse(brut);
      if (!e || e.version !== 1 || !LC.scenes[e.scene]) return false;
      LC.etat = e; return true;
    } catch (e) { return false; }
  };
  LC.aUneSauvegarde = function () {
    try { const b = localStorage.getItem(CLE_SAUVEGARDE); return !!b && !!LC.scenes[JSON.parse(b).scene]; } catch (e) { return false; }
  };
  LC.effacerSauvegarde = function () { try { localStorage.removeItem(CLE_SAUVEGARDE); } catch (e) { } };

  /* ---------- lecture des valeurs d'une scène ---------- */
  LC.valeur = function (v, ...args) { return typeof v === 'function' ? v(LC.etat, ...args) : v; };

  LC.choixDisponibles = function (scene) {
    return (scene.choix || [])
      .filter(c => !c.si || c.si(LC.etat))
      .map(c => ({ c, ouvert: !c.verrou || !!c.verrou(LC.etat) }));
  };

  /* ---------- effets ---------- */
  // Renvoie la liste des variations visibles, pour l'animation des jauges.
  LC.appliquerEffets = function (effets) {
    const e = LC.etat, variations = {};
    if (!effets) return variations;
    if (typeof effets === 'function') effets = effets(e) || {};
    JAUGES.forEach(j => {
      if (typeof effets[j] === 'number' && effets[j] !== 0) {
        const avant = e.jauges[j];
        e.jauges[j] = borne(avant + effets[j], 0, 100);
        variations[j] = e.jauges[j] - avant;
      }
    });
    if (effets.traits) TRAITS.forEach(t => {
      if (typeof effets.traits[t] === 'number') e.traits[t] = borne(e.traits[t] + effets.traits[t], 0, 10);
    });
    if (effets.rel) Object.keys(effets.rel).forEach(p => { e.rel[p] = borne((e.rel[p] || 0) + effets.rel[p], -5, 5); });
    if (effets.drapeaux) Object.assign(e.drapeaux, effets.drapeaux);
    if (effets.fn) effets.fn(e);
    return variations;
  };

  /* jauges touchées par un choix (affichées au survol, sans le sens) */
  LC.jaugesTouchees = function (effets) {
    if (typeof effets === 'function') { try { effets = effets(copie(LC.etat)); } catch (e) { return []; } }
    if (!effets) return [];
    return JAUGES.filter(j => typeof effets[j] === 'number' && effets[j] !== 0);
  };

  /* ---------- échecs ---------- */
  const textesEchec = {
    rappel: {
      titre: 'Rappelée',
      texte: [
        'La lettre du QG est courte. Aucun croquis dans les marges, aucun code : on ne prend plus la peine de lui parler en initiée.',
        '« Agente Stein. Résultats insuffisants. Vous êtes relevée de votre mission. Un remplaçant sera désigné. »',
        'Elle sait ce que veut dire « remplaçant ». Elle sait aussi ce que le Parti fait des familles de ceux qui échouent.'
      ]
    },
    famille: {
      titre: 'Le prix de l\'échec',
      texte: [
        'La lettre porte l\'écriture de son petit frère, mais ce n\'est pas lui qui a choisi les mots.',
        '« Père a été relevé de la ferme collective. Nous avons été relogés. Je ne pourrai plus t\'écrire aussi souvent. »',
        'En marge, un seul signe, celui que seuls les initiés connaissent : un cercle barré. Faute constatée.'
      ]
    },
    alexandra: {
      titre: 'Congédiée',
      texte: [
        'Alexandra ne vient plus en cours. Elle détourne les yeux dans les couloirs, se serre contre sa mère quand la préceptrice passe.',
        'Le Duc n\'élève pas la voix. Il n\'en a pas besoin : « Ma fille a peur de vous, mademoiselle Stein. Vous partirez demain à l\'aube. »',
        'Sans l\'enfant, il n\'y a plus de mission. Seulement une étrangère de trop dans un château qui la surveillait déjà.'
      ]
    }
  };
  const demasquee = {
    forte: {
      titre: 'Démasquée',
      texte: [
        'Les gardes entrent sans frapper. Quatre, puis six. Le Duc derrière eux, le visage fermé.',
        'Elle a le temps d\'en abattre deux. Le troisième lui brise le poignet contre la pierre.',
        'On ne la tue pas tout de suite. Les geôles du château sont humides, et le Duc veut savoir qui l\'a envoyée.'
      ]
    },
    faible: {
      titre: 'Démasquée',
      texte: [
        'Le regard du Duc a changé, et elle l\'a vu avant lui. Il n\'y a que deux gardes dans le couloir.',
        'Le premier ne voit pas la dague. Le second meurt en criant, et son cri arrive trop tard.',
        'Elle quitte Vermillon de nuit, par le ravin, sans rien emporter. La mission est perdue. La Colonie, elle, n\'oubliera pas.'
      ]
    },
    aucune: {
      titre: 'Démasquée',
      texte: [
        'Personne ne l\'arrête : personne n\'est là pour le faire. Mais tout le château sait, maintenant.',
        'Elle fuit avant l\'aube. Derrière elle, les cloches sonnent pour la première fois depuis des années.'
      ]
    }
  };

  LC.verifierEchec = function (scene) {
    const e = LC.etat, j = e.jauges;
    const ch = LC.chapitres[e.chapitre] || {};
    const sur = (cle) => (ch.echecs && ch.echecs[cle]) || null;
    if (j.soupcons >= 100) {
      const garde = (scene && scene.garde) || ch.garde || 'forte';
      return Object.assign({ type: 'demasquee' }, sur('demasquee_' + garde) || demasquee[garde] || demasquee.forte);
    }
    if (j.colonie <= 0) return Object.assign({ type: 'rappel' }, sur('rappel') || textesEchec.rappel);
    if (j.famille <= 0) return Object.assign({ type: 'famille' }, sur('famille') || textesEchec.famille);
    if (j.alexandra <= 0 && !e.drapeaux.revelation) return Object.assign({ type: 'alexandra' }, sur('alexandra') || textesEchec.alexandra);
    return null;
  };

  /* ---------- déplacement ---------- */
  // depuisSauvegarde : la scène a déjà été entrée avant la sauvegarde, on n'applique pas ses effets d'entrée une 2e fois.
  LC.entrerScene = function (id, depuisSauvegarde) {
    const s = LC.scenes[id];
    if (!s) throw new Error('Scène introuvable : ' + id);
    if (depuisSauvegarde) return { s, variations: {} };
    if (s.debutChapitre) {
      LC.etat.chapitre = s.debutChapitre;
      LC.etat.scene = id;
      LC.etat.reprise = null;
      LC.etat.reprise = copie(LC.etat);
    }
    LC.etat.scene = id;
    LC.etat.enAttente = false;
    const variations = s.entree ? LC.appliquerEffets(s.entree) : {};
    LC.sauver();
    return { s, variations };
  };

  LC.choisir = function (scene, choix) {
    LC.etat.journal.push({ scene: scene.id, choix: choix.texte });
    const variations = LC.appliquerEffets(choix.effets);
    LC.sauver();
    return variations;
  };

  LC.reprendreChapitre = function () {
    const r = LC.etat.reprise;
    if (!r) { LC.etat = LC.etatInitial(); return null; }
    LC.etat = copie(r);
    LC.etat.reprise = copie(r);
    LC.sauver();
    return LC.etat.scene;
  };

  LC.nouvellePartie = function () {
    LC.etat = LC.etatInitial();
    LC.effacerSauvegarde();
  };

  LC.JAUGES = JAUGES; LC.TRAITS = TRAITS;
})();
