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
    SI(e => !ducMort(e), [
      N("Le 6 janvier, jour des Rois, le Duc a remis le duché à sa fille dans la grande salle, devant le chapelain, le trésorier et quatre barons qui ont signé comme témoins. Il a gardé sa chambre, ses chevaux et une chaise au conseil, sur le côté."),
      N("On disait déjà « la duchesse » pour Alexandra depuis la conférence de Trières, où le Gouverneur l'avait présentée ainsi. Depuis l'Épiphanie, c'est écrit. Sa mère est devenue la duchesse mère. Lui, on l'appelle « Monsieur le Duc » quand il est là, et « le vieux Duc » quand il n'y est pas.")
    ]),
    SI(e => d(e).fin10 === "vahl", [ALLER("c11f_reconstruire")]),
    ALLER("c11r_radio")
  ]);

  LC.scene("c11r_radio", { acte: 46, lieu: "station-radio", nomLieu: "La tour est, la salle radio, fin février", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Fin février. Il reste de la neige sur les crêtes ; au fond de la vallée, les chemins ont dégelé et les charrettes s'enfoncent jusqu'au moyeu."),
    N("Depuis trois semaines, Trières n'envoie presque plus rien par radio. Des indicatifs, des accusés de réception, l'heure. L'opérateur a cessé de tout recopier dans le cahier."),
    N("Le 27, vers six heures du soir, il appelle Adelheid dans l'escalier. Un message prioritaire, chiffré, avec la mention « en personne »."),
    ENTRE("karl", "neutre"),
    N("Karl est déjà dans la salle, à lire les relevés de la semaine. Il ne porte plus l'écharpe depuis dix jours, mais il évite encore de lever le bras gauche. Il pose les feuilles et ne sort pas."),
    N("L'opérateur tend le casque. Du souffle, un sifflement qui monte et descend, puis une voix assez nette pour qu'on l'entende un peu dans la pièce."),
    V("La Direktorin Achenhaus", "Oberleutnant Stein. J'ai quatre minutes de fenêtre, ne m'interrompez pas."),
    V("La Direktorin Achenhaus", "Les royaumes, les duchés et les comtés autour de la Colonie ont su ce qui s'est passé à Trières cet hiver. Ils se sont entendus. D'après mes renseignements, environ quatre-vingt-dix mille hommes se mettent en route vers la plaine, par trois routes au moins."),
    V("La Direktorin Achenhaus", "Je défends la plaine avec ce que j'ai. Je ne peux rien vous envoyer, ni hommes ni munitions, et je ne pourrai pas avant d'en avoir fini."),
    V("La Direktorin Achenhaus", "Germie ne fait pas partie de la coalition. Ferrand rassemble des troupes à Varenne pour son propre compte. S'il pense que la plaine va tomber, il prendra le duché de Vermillon, et le gisement avec."),
    V("La Direktorin Achenhaus", "Vos ordres : défendre le pétrole et les intérêts de la Colonie dans la région, par la méthode que vous jugerez bonne. Vous avez l'autonomie, et le commandement de toutes les troupes de la Colonie présentes dans la région."),
    V("La Direktorin Achenhaus", "Ne décevez ni moi, ni le Reich, ni le Leader. Tenez ou conquérez. J'attends le rapport quand j'aurai fini de mon côté. Fin."),
    N("Le sifflement reprend. L'opérateur attend encore une minute, la main sur le bouton, puis il coupe."),
    N("Karl a entendu « toutes les troupes ». Il reprend ses feuilles, les remet en ordre, et ne dit rien tant que l'opérateur est dans la pièce."),
    P("Quatre-vingt-dix mille. Trières a perdu quatorze chars sur trente-deux cet hiver. Si elle a pris le temps de m'appeler moi, c'est qu'il n'y a plus personne d'autre au sud à qui donner l'ordre."),
    ALLER("c11r_karl")
  ]);

  LC.scene("c11r_karl", { acte: 46, lieu: "station-radio", nomLieu: "La tour est, après la radio", tenue: "colonie", garde: "forte", presents: [] }, [
    ENTRE("karl", "neutre"),
    N("L'opérateur prend son paquet de cigarettes et descend. Karl attend que la porte du bas ait claqué."),
    D("karl", "neutre", "Je commandais la garnison du sud depuis quatre ans. Depuis six heures, c'est vous. Elle aurait pu m'appeler, je suis dans la même tour."),
    A("neutre", "Elle ne vous a pas retiré votre grade."),
    D("karl", "neutre", "Non. Elle a fait ça proprement, je le reconnais. Vous parlez aux barons, vous connaissez la duchesse, vous avez la confiance de Berlin depuis l'automne. Moi, j'ai été blessé, et je suis l'homme qui voulait garder la fille du Duc en otage. Ce n'est pas un mauvais choix, de son point de vue."),
    D("karl", "neutre", "Bon. Je ne vais pas faire la tête pendant six semaines, on n'a pas le temps. Qu'est-ce que vous voulez faire de moi ?"),
    CHOIX([
      { t: "« Vous gardez les troupes. Je décide où elles vont, vous décidez comment elles y vont. »", tag: "Partager", effets: { rel: { karl: 2 }, colonie: 1, drapeaux: { karlRole: "troupes" } }, suite: [
        A("neutre", "Vous gardez le commandement des troupes. Je fixe les objectifs, vous décidez comment on les atteint. Quand on n'est pas d'accord, je tranche, et je mets la décision par écrit."),
        D("karl", "neutre", "Ça me va. Si vous tranchez contre moi, je mettrai aussi mon avis par écrit, à côté du vôtre. Qu'elle puisse comparer après."),
        A("neutre", "Faites.")
      ] },
      { t: "« Vous serez mon chef d'état-major. Vous proposez, je décide. Tout passe par moi. »", tag: "Garder la main", effets: { rel: { karl: -1 }, traits: { discipline: 0.5 }, drapeaux: { karlRole: "etat-major" } }, suite: [
        A("neutre", "Vous serez mon chef d'état-major. Vous préparez, vous me présentez les options, je décide. Les ordres partent sous ma signature."),
        D("karl", "mepris", "Donc j'écris des notes."),
        A("neutre", "Vous connaissez les MG et les fossés mieux que moi. J'ai besoin de vos notes. Je n'ai pas besoin de deux chefs."),
        D("karl", "neutre", "…D'accord. Vous les aurez demain matin. Lisez-les en entier, je ne les écris pas pour les archives.")
      ] },
      { t: "« Si vous préférez rester à part, je ne vous en voudrai pas. Le gisement a besoin d'un chef. »", tag: "L'éloigner", effets: { rel: { karl: -2 }, soupcons: 2, traits: { lucidite: 0.5 }, drapeaux: { karlRole: "gisement" } }, suite: [
        A("neutre", "Prenez le gisement. Les puits, les réservoirs, les pionniers qui y travaillent. C'est la seule chose qu'elle a nommée. Le reste, je m'en occupe."),
        D("karl", "neutre", "Huit kilomètres du château. Je ne verrai rien de ce que vous décidez."),
        A("neutre", "Vous verrez ce qui compte pour Berlin. Si on perd tout sauf les puits, elle considérera qu'on a tenu."),
        D("karl", "neutre", "C'est vrai, et c'est bien pour ça que je ne peux pas refuser. Très bien. Je prends le gisement. Je viendrai au château quand vous m'appellerez, pas avant.")
      ] }
    ]),
    D("karl", "neutre", "On fait l'inventaire demain matin, à sept heures. Je veux savoir combien on a de cartouches avant de parler de quoi que ce soit."),
    SORT("karl"),
    ALLER("c11r_inventaire")
  ]);

  LC.scene("c11r_inventaire", { acte: 46, titre: "L'Inventaire", lieu: "cour-hiver", nomLieu: "La cour du château, le lendemain matin", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le lendemain, à sept heures, ils font le tour de ce qui reste à la Colonie dans le sud. Karl lit à voix haute dans son carnet ; Adelheid vérifie sur place, caisse par caisse."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Infanterie : les douze hommes venus avec la colonne de la Direktorin, et vingt de l'ancienne garnison. Trente-deux, dont trois sous-officiers. Deux MG42, quatre mille cartouches pour elles, un peu moins de deux cents par fusil."),
    D("karl", "neutre", "Une compagnie de pionniers. Ils sont arrivés en novembre pour le chantier du gisement, et personne ne les a rappelés. Soixante-huit hommes. Ils savent creuser, couler du béton, poser des mines, faire sauter un pont. Au tir, ils sont mauvais."),
    D("karl", "neutre", "Dans leur dépôt : soixante mines antichars, douze tonnes de ciment, du barbelé pour deux kilomètres environ."),
    D("karl", "neutre", "Le lance-flammes ramené de Trières, avec trois charges. Il a été révisé en janvier."),
    SI(vivant, [
      D("karl", "neutre", "Le Panzer IV de votre frère, avec son équipage. Le plein, et quatre-vingts obus. On n'en recevra pas d'autres."),
      ENTRE("licht", "neutre"),
      N("Licht est debout sur la plage arrière, le char garé contre le mur des écuries, les mains noires jusqu'aux poignets. Il salue Karl, puis sa sœur."),
      D("licht", "neutre", "Le moteur et les chenilles, ça ira. Le problème, c'est l'essence. Si on le fait rouler partout, on a deux cents kilomètres, à peu près. Après il ne bouge plus."),
      SORT("licht")
    ], [
      D("karl", "neutre", "Le Panzer IV envoyé avec la colonne, et un équipage de Trières qui ne connaît pas la vallée. Le plein, et quatre-vingts obus. On n'en recevra pas d'autres."),
      P("C'est le char qui devait revenir avec Licht. On a repeint le numéro sur la tourelle.")
    ]),
    D("karl", "neutre", "Un camion, une voiture, le fusil à lunette. La radio, qu'on n'utilisera plus que pour écouter Trières."),
    D("karl", "neutre", "En face, Ferrand. Entre dix et quinze mille hommes, ça dépend de ce qu'il ose retirer de ses frontières. De bons chevaliers, de l'infanterie qui a battu Reyon, et des ingénieurs de siège. Il nous observe depuis trois ans, il sait ce que fait un char."),
    A("neutre", "Et le duché ?"),
    D("karl", "neutre", "La levée du duché, c'est l'affaire de la duchesse. Je n'ai pas les chiffres et je ne les commande pas."),
    P(e => (ducMort(e) ? "Sophie est duchesse depuis le siège. La levée lui revient." : "Le Duc lui a remis le duché à l'Épiphanie. La levée est à elle.") + " Elle ne m'a rien demandé jusqu'ici. Je ne vais pas aller lui dire comment faire."),
    N("Devant le dépôt du génie, le lieutenant des pionniers les attend à côté des caisses de mines. Il a une trentaine d'années, le visage maigre, le col de sa capote remonté jusqu'aux oreilles."),
    ENTRE("officier", "neutre"),
    D("officier", "neutre", "Frau Oberleutnant. En cinq semaines, mes hommes peuvent faire une chose correctement, ou trois à moitié. Je voudrais savoir laquelle avant de commander le sable."),
    D("officier", "neutre", "Le béton, il lui faut trois semaines pour prendre. Les mines, on les pose en deux jours, mais après on ne passe plus à l'endroit, nous non plus. Et un pont, une fois sauté, c'est un an pour le refaire."),
    SORT("officier"), SORT("karl"),
    ALLER("c11r_genie")
  ]);
})();
