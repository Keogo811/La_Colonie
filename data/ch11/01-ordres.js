/* Chapitre XI — Tenir. Aiguillage des routes Colonie (la route médiévale attend : Keogo la reprendra après la fin du jeu).
   Route radicale, acte 46 : la radio de la Direktorin, la coalition, Germie, Karl, l'inventaire de ce qui reste au sud.
   Le chapitre s'arrête quand les préparatifs sont finis : pas encore de bataille. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort } = LC.c10;
  const vivant = e => !d(e).lichtMort;
  const chef = e => ducMort(e) ? "la duchesse" : "le Duc";
  const Chef = e => ducMort(e) ? "La duchesse" : "Le Duc";
  // ce que la Colonie a mis en place (choix du joueur) ; ce qu'Alexandra a préparé (ses traits seulement : le joueur n'y touche pas)
  const palier = v => v >= 15 ? 2 : v >= 10 ? 1 : 0;
  function prepAlex(e) {
    const t = e.traits, D = palier(t.discipline), L = palier(t.lucidite), E = palier(t.empathie);
    const levee = 900 + Math.round(t.discipline * 40 + t.empathie * 35 + t.lucidite * 10) + (ducMort(e) ? 0 : 150);
    const desertes = [Math.round(levee * 0.14), Math.round(levee * 0.06), Math.round(levee * 0.02)][D];
    const barons = [3, 1, 0][E];                       // barons qui passent à Germie avant la guerre
    const baronPris = L === 2;                          // elle voit venir la trahison de Sorel et le fait arrêter
    return { D, L, E, levee, desertes, tenus: levee - desertes, barons, baronPris,
      chevaliers: 60 + 18 * E - (baronPris ? 0 : barons * 12),
      moral: ['fragile', 'incertain', 'solide'][E], entrainement: ['à peine', 'correct', 'sérieux'][D],
      defenses: ['les murs, et rien d\'autre', 'des fossés au gué, du grain en réserve', 'des fossés et des pieux au gué, des feux de signaux sur les crêtes, le grain caché, les puits gardés, une route de repli'][L] };
  }
  LC.c11 = { d, appel, Appel, rom, ducMort, vivant, chef, Chef, palier, prepAlex };

  LC.scene("c11_debut", { debutChapitre: 11, acte: 46, titre: "Tenir", carte: ["Chapitre XI", "Tenir"], lieu: "cour-hiver", nomLieu: "Vermillon", tenue: "colonie", garde: "forte", presents: [] }, [
    SI(e => d(e).fin10 === "vahl", [ALLER("c11f_reconstruire")]),
    ALLER("c11r_radio")
  ]);

  LC.scene("c11r_radio", { acte: 46, lieu: "station-radio", nomLieu: "La tour est, la salle radio, fin février", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Fin février. La neige tient encore sur les crêtes, mais elle a quitté les chemins du fond de la vallée. Les ornières gèlent la nuit et dégèlent à midi."),
    N("Depuis trois semaines, la radio de Trières ne transmet presque plus rien. Des indicatifs, des accusés de réception, des heures. Pas une phrase complète."),
    P("Quand une administration se tait, ce n'est pas qu'elle n'a rien à dire. C'est qu'elle n'a plus le temps de le dire."),
    N("Le 27, à six heures du soir, l'opérateur se lève d'un coup de sa chaise. Un appel prioritaire, chiffré, pour l'Oberleutnant Stein. En personne. Pas de copie."),
    ENTRE("karl", "neutre"),
    N("Karl est déjà là. Il a enlevé son écharpe il y a dix jours ; il garde le bras gauche contre lui quand il ne pense pas à le bouger. Il ne demande pas pourquoi l'appel n'est pas pour lui."),
    N("L'opérateur tend le casque à Adelheid. Il y a du souffle, un sifflement, puis une voix, très proche, comme si elle parlait dans la pièce."),
    V("La Direktorin Achenhaus", "Oberleutnant Stein. Écoutez sans m'interrompre. Je n'ai que quatre minutes de fenêtre."),
    V("La Direktorin Achenhaus", "Les royaumes, les duchés et les comtés qui bordent la Colonie ont appris ce qui s'est passé à Trières. Ils ont vu nos chars brûler. Ils ont compté nos morts mieux que nous."),
    V("La Direktorin Achenhaus", "Ils ont peur de ce que nous serons dans un an. Ils ont compris que nous ne l'étions plus aujourd'hui. Ils ont formé une coalition. D'après mes renseignements, quatre-vingt-dix mille hommes se mettent en marche vers la plaine de Trières, par trois routes."),
    N("L'opérateur a cessé d'écrire. Karl regarde le sol."),
    V("La Direktorin Achenhaus", "Je défendrai Trières. Je n'aurai personne à vous envoyer, et je ne vous demanderai personne."),
    V("La Direktorin Achenhaus", "Autre chose. Germie n'est pas dans la coalition. Ferrand rassemble ses propres troupes à Varenne. Il ne vient pas m'aider à tenir la plaine : il attend de voir si je la tiens. S'il juge que non, il prendra le sud. Il commencera par Vermillon, parce que Vermillon a le pétrole."),
    V("La Direktorin Achenhaus", "Mes ordres. Défendre le pétrole et les intérêts de la Colonie dans la région. La méthode m'est indifférente. Vous avez l'autonomie complète, et le commandement de toutes les troupes de la Colonie au sud. Toutes."),
    N("Elle laisse une seconde de silence sur ce dernier mot. Karl relève les yeux."),
    V("La Direktorin Achenhaus", "Ne décevez ni moi, ni le Reich, ni le Leader. Tenez, ou conquérez. J'attends votre rapport quand j'en aurai fini de mon côté. Fin."),
    N("Le sifflement revient. Puis plus rien. L'opérateur coupe la fréquence sans qu'on le lui demande."),
    P("Quatre-vingt-dix mille. Trières a eu mille quatre cents morts et sept mille blessés il y a trois mois. Elle ne me dit pas qu'elle a peur. Elle me dit qu'elle ne m'enverra personne. C'est la même phrase."),
    ALLER("c11r_karl")
  ]);

  LC.scene("c11r_karl", { acte: 46, lieu: "station-radio", nomLieu: "La tour est, après la radio", tenue: "colonie", garde: "forte", presents: [] }, [
    ENTRE("karl", "neutre"),
    N("L'opérateur sort fumer. Il a compris qu'il n'avait rien à faire dans la pièce pour les minutes qui viennent."),
    D("karl", "neutre", "Toutes les troupes du sud. Elle a dit toutes. Elle savait que j'étais là. Elle sait toujours qui est dans la pièce."),
    A("neutre", "Vous êtes confirmé dans votre grade, Oberleutnant. Elle ne vous a rien retiré."),
    D("karl", "rireMoqueur", "Elle m'a retiré la seule chose qui compte cette année. Le commandement. Avec beaucoup d'élégance : sans le dire, devant un opérateur radio."),
    D("karl", "neutre", "Je ne vais pas me plaindre, Stein. Je comprends le calcul. Vous connaissez le duché, la duchesse, les barons. Je connais les chars et les fossés. Elle a besoin des deux. Elle a choisi de mettre au-dessus celui qu'elle peut le moins remplacer."),
    D("karl", "neutre", "Et elle a mis au-dessous celui qui la surveillera. Ça aussi, c'est un calcul."),
    P("Il a raison sur les deux points. Il n'a pas besoin que je le lui confirme."),
    D("karl", "neutre", "Alors. Qu'est-ce que vous faites de moi ?"),
    CHOIX([
      { t: "« Vous gardez les troupes. Je décide où elles vont, vous décidez comment elles y vont. »", tag: "Partager", effets: { rel: { karl: 2 }, colonie: 1, drapeaux: { karlRole: "troupes" } }, suite: [
        A("neutre", "Vous gardez le commandement des troupes, Oberleutnant. Je fixe les objectifs. Vous fixez la manière. Si nous ne sommes pas d'accord, c'est moi qui tranche, et je l'écris."),
        D("karl", "neutre", "C'est raisonnable. C'est même ce que j'aurais proposé, à votre place, pour me tenir tranquille."),
        D("karl", "neutre", "Je vous préviens quand même : quand vous trancherez contre moi, je l'écrirai aussi. Séparément."),
        A("neutre", "Je n'en attendais pas moins.")
      ] },
      { t: "« Vous serez mon chef d'état-major. Vous proposez, je décide. Tout passe par moi. »", tag: "Garder la main", effets: { rel: { karl: -1 }, traits: { discipline: 0.5 }, drapeaux: { karlRole: "etat-major" } }, suite: [
        A("neutre", "Chef d'état-major. Vous préparez, vous proposez, vous me présentez deux options quand il y en a deux. Je décide. Les ordres partent sous ma signature."),
        D("karl", "mepris", "Vous allez me faire écrire des notes."),
        A("neutre", "De bonnes notes. Vous les écrivez mieux que moi."),
        D("karl", "neutre", "…C'est vrai. Très bien. Vous aurez vos notes, Oberleutnant. Et le jour où vous ne les lirez pas, vous l'aurez aussi par écrit.")
      ] },
      { t: "« Si vous préférez rester à part, je ne vous en voudrai pas. Le gisement a besoin d'un chef. »", tag: "L'éloigner", effets: { rel: { karl: -2 }, soupcons: 2, traits: { lucidite: 0.5 }, drapeaux: { karlRole: "gisement" } }, suite: [
        A("neutre", "Le gisement a besoin de quelqu'un qui ne quitte pas les puits des yeux. Je vous le confie. Le reste, je le prends."),
        D("karl", "neutre", "Vous m'envoyez garder des tuyaux. À huit kilomètres de toute décision."),
        A("neutre", "Je vous envoie garder la seule chose que la Direktorin a nommée. Le pétrole. Si nous perdons tout le reste et que vous tenez les puits, elle dira que nous avons réussi."),
        N("Karl la regarde longtemps. Il cherche le mépris dans la phrase. Il ne le trouve pas tout à fait, et ça l'agace davantage."),
        D("karl", "neutre", "Bien joué. Vous m'éloignez en me donnant l'objectif principal. Je ne peux même pas refuser sans avoir l'air de mépriser les ordres de Berlin.")
      ] }
    ]),
    D("karl", "neutre", "Maintenant, comptons. Personne n'a envie de le faire, alors faisons-le tout de suite."),
    SORT("karl"),
    ALLER("c11r_inventaire")
  ]);

  LC.scene("c11r_inventaire", { acte: 46, titre: "L'Inventaire", lieu: "cour-hiver", nomLieu: "La cour du château, le lendemain matin", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le lendemain, à sept heures, Adelheid fait le tour de ce que la Colonie possède encore au sud. Il fait froid. Karl marche à côté d'elle avec un carnet. Il lit à voix haute ; elle compte avec lui."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Infanterie. Les douze hommes de la colonne de la Direktorin, et vingt de l'ancienne garnison. Trente-deux. Trois sous-officiers. Deux mitrailleuses MG42, quatre mille cartouches pour elles."),
    D("karl", "neutre", "Le génie. Une compagnie de pionniers, arrivée en novembre pour le chantier du gisement et restée faute d'ordre contraire. Soixante-huit hommes. Ils savent creuser, couler du béton, poser des mines et faire sauter un pont. Ils tirent mal."),
    D("karl", "neutre", "Soixante mines antichars dans leur dépôt. Douze tonnes de ciment. Du fil de fer barbelé pour deux kilomètres, si on le pose serré."),
    D("karl", "neutre", "Un lance-flammes, avec trois charges. Celui qu'on a ramené de Trières. Il marche."),
    SI(vivant, [
      D("karl", "neutre", "Un char. Le Panzer IV de votre frère, avec son équipage. Le plein, et quatre-vingts obus. Quand ils seront tirés, il n'y en aura pas d'autres."),
      ENTRE("licht", "neutre"),
      N("Licht est debout sur la plage arrière du char, garé contre le mur des écuries. Il a les mains noires de graisse. Il salue sa sœur, puis Karl, dans cet ordre. Karl le remarque."),
      D("licht", "neutre", "Le moteur tiendra, Oberleutnant. Les chenilles aussi. Ce qui ne tiendra pas, c'est le carburant si on le promène trop. Deux cents kilomètres, peut-être, en tout. Après, c'est un blockhaus."),
      SORT("licht")
    ], [
      D("karl", "neutre", "Un char. Le Panzer IV qu'on a envoyé avec la colonne, et un équipage qui n'a jamais vu Vermillon. Le plein, et quatre-vingts obus. Quand ils seront tirés, il n'y en aura pas d'autres."),
      P("Le char de Licht devait venir avec lui. Il est venu sans lui. On a repeint le numéro de la tourelle.")
    ]),
    D("karl", "neutre", "Un camion. Une voiture. Le fusil à lunette. La radio, qui ne servira plus qu'à écouter."),
    D("karl", "neutre", "En face, Ferrand aura entre dix et quinze mille hommes, selon ce qu'il ose dégarnir chez lui. Des chevaliers bien montés, de l'infanterie qui a battu Reyon, et des ingénieurs qui savent faire des sièges. Il a eu trois ans pour nous regarder faire."),
    A("neutre", "Et le duché ?"),
    D("karl", "neutre", "Le duché, c'est l'affaire de la duchesse. Je ne compte pas ce que je ne commande pas."),
    P(e => "Moi, si. Je compte tout. " + (ducMort(e) ? "Sophie est duchesse depuis l'hiver du siège. Elle lèvera ses hommes elle-même." : "Le Duc lui a laissé la levée. Il dit qu'elle compte mieux que lui.") + " Je ne lui dirai pas comment faire. Je verrai ce qu'elle a retenu."),
    N("Ils s'arrêtent devant le dépôt du génie. Le lieutenant des pionniers attend dehors, devant les caisses de mines rangées sous une bâche. Un homme de trente ans, maigre, qui a l'air de ne jamais avoir chaud."),
    ENTRE("officier", "neutre"),
    D("officier", "neutre", "Frau Oberleutnant. Mes hommes peuvent faire beaucoup de choses en cinq semaines. Ils ne peuvent pas toutes les faire. Il faut me dire laquelle d'abord."),
    D("officier", "neutre", "Le béton prend trois semaines pour sécher correctement. Les mines se posent en deux jours, mais on ne les repose pas : là où on les met, on ne passe plus. Et un pont qu'on fait sauter, il faut un an pour le rebâtir."),
    SORT("officier"), SORT("karl"),
    ALLER("c11r_genie")
  ]);
})();
