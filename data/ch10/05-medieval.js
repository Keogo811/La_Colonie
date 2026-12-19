/* Chapitre X — route de l'indépendance (en attente ; ancienne route médiévale) : un chapitre court au duché. L'hiver, Germie, les nouvelles de Trières qui arrivent tard. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, ducMort } = LC.c10;
  const vassal = e => d(e).vassal === "germie";
  const garnisonVerte = e => d(e).fin9m === "germie";
  const lichtParti = e => !!d(e).lichtVient;

  LC.scene("c10m_hiver", { acte: 41, titre: "L'Hiver", lieu: "cour-hiver", nomLieu: "La cour du château, février", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Février. La neige tient depuis six semaines. La route de Trières est fermée au col, et personne ne l'a ouverte."),
    N(e => garnisonVerte(e) ? "La garnison de Germie occupe la tour est depuis la fin janvier. Trente hommes en tabard vert, un capitaine poli qui demande la permission avant d'entrer dans la grande salle, et qui ne l'attend jamais longtemps." : "Il n'y a plus de garnison du tout. La tour est est vide. Les hommes du capitaine du Duc montent la garde sur le rempart, à quatre, avec des arbalètes et un seul Mauser, laissé par la Colonie dans l'armurerie."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra préside le conseil tous les mardis, maintenant. Elle a fait ajouter une chaise pour sa préceptrice, à côté de la sienne, et non plus derrière."),
    D("alexandra", "neutre", e => "Le trésorier dit que nous tiendrons jusqu'en avril, " + appel(e) + ". Après, il faudra acheter du grain. À Germie, puisqu'il n'y a plus personne d'autre."),
    A("neutre", "Ou à la Colonie, si elle revient au printemps."),
    D("alexandra", "neutre", "Si elle revient. Personne ne nous a dit qui avait gagné. Ni qui avait perdu."), D("alexandra", "neutre", "On a entendu les canons quatre jours, et puis plus rien. C'est comme si un pays entier avait été effacé derrière les montagnes."),
    SORT("alexandra"),
    ALLER("c10m_deserteur")
  ]);

  LC.scene("c10m_deserteur", { acte: 42, titre: "Les Nouvelles", lieu: "salle-conseil", nomLieu: "La salle du conseil, un soir de mars", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("En mars, la neige fond au col. Le premier à passer est un soldat allemand, seul, à pied, sans arme."), N("Les gardes du pont le ramènent au château. Il a des engelures aux mains et un brassard blanc cousu à l'envers, à l'intérieur de sa capote."),
    ENTRE("deserteur", "peur"),
    V("Le soldat", "Je m'appelle Dorn. J'étais dans la section du Hauptmann Fiedler, à Trières. Je cherche quelqu'un qui parle allemand et qui n'est pas de la Colonie."),
    A("neutre", "Je suis de la Colonie, soldat. Mais je vous écoute."),
    N("Il hésite. Puis il raconte, parce qu'il n'en peut plus de se taire. Le Gouverneur mort à la radio. Quatre jours de guerre dans les rues."), N("Le portail qui s'ouvre de lui-même, et une femme aux cheveux gris qui en sort avec une colonne entière."),
    V("Le soldat Dorn", "Elle avait le dossier de Vahl. Tous nos noms, avec l'heure où on avait mis le brassard."), V("Le soldat Dorn", "Elle a fait fusiller quatre-vingts officiers et sous-officiers contre le bunker, le premier jour. Vahl le surlendemain, après les funérailles du Gouverneur."),
    V("Le soldat Dorn", "Moi, j'étais au bataillon de travail. On déblayait la rue des Tanneurs. Un soir, ils ont commencé à rappeler ceux qui avaient rallié avant midi, un par un. Je n'ai pas attendu mon tour."),
    SI(lichtParti, [
      A("neutre", "Il y avait un Fähnrich de blindés, avec la garnison de Vermillon. Licht Stein. Vous l'avez vu ?"),
      V("Le soldat Dorn", "Stein… Un chargeur, très jeune, avec un casque d'écoute ? Il était au parc des blindés, chez Strategger."), V("Le soldat Dorn", "Vivant, la dernière fois que je l'ai vu. Il conduisait un camion de ravitaillement pour la colonne de la Directrice."),
      P("Vivant. Dans le camp qui a gagné. Il ne le sait sans doute même pas.")
    ]),
    CHOIX([
      { t: "Le cacher au château, et ne pas le signaler.", tag: "Le cacher", effets: { alexandra: 2, colonie: -3, traits: { empathie: 1 }, drapeaux: { dornCache: true } }, suite: [
        A("neutre", "Vous resterez ici, dans les écuries, sous un autre nom. Vous ne parlerez allemand à personne."),
        D("deserteur", "neutre", "Merci, Fräulein. Je ne savais pas qu'il restait des Allemands comme vous."),
        P("Il en reste. Je ne sais pas pour combien de temps.")
      ] },
      { t: "Lui donner du pain et le faire conduire au col, vers Germie.", tag: "Germie", effets: { traits: { lucidite: 1 }, drapeaux: { dornCache: false } }, suite: [
        A("neutre", "Vous ne pouvez pas rester ici. Si la Colonie revient, elle cherchera d'abord chez moi. Allez à Varenne. Changez de nom. On vous donnera du pain."),
        N("Il part le lendemain à l'aube, vers l'ouest, avec deux pains et une lettre d'Alexandra pour un aubergiste de Varenne.")
      ] }
    ]),
    SORT("deserteur"),
    ALLER("c10m_lettre")
  ]);

  LC.scene("c10m_lettre", { acte: 43, titre: "La Convocation", lieu: "etude", nomLieu: "L'étude, avril", tenue: "colonie", garde: "faible", presents: [] }, [
    N("En avril, une motocyclette de la Colonie franchit le pont du moulin. La première depuis l'automne."), N("Le motocycliste remet une enveloppe grise à la Leutnant Stein en mains propres, attend qu'elle signe le reçu, et repart sans boire, sans descendre de selle."),
    N("Une seule feuille dactylographiée, signée à l'encre violette."),
    N("« Leutnant Stein. La garnison de Vermillon a rejoint Trières le jour du message du Gouverneur. Vous ne l'avez pas suivie. Je voudrais savoir pourquoi. »"),
    N(e => garnisonVerte(e) ? "« Je voudrais aussi savoir pourquoi des soldats de Germie occupent la tour est d'un duché protégé par la Colonie, et qui les y a autorisés. »" : "« Je voudrais aussi savoir ce que vous avez fait de vos six mois sans ordres. »"),
    N("« Présentez-vous au portail le premier du mois prochain. Seule. — E. A., Direction générale, Gouvernement de Trières. »"),
    ENTRE("alexandra", "neutre"),
    N("Alexandra lit la lettre par-dessus son épaule, sans demander. Elle la lit deux fois."),
    D("alexandra", "neutre", e => "« Seule. » Tu n'iras pas, " + appel(e) + "."),
    A("neutre", "Si je n'y vais pas, elle viendra. Et elle ne viendra pas seule, elle."),
    D("alexandra", "neutre", "Alors on va réfléchir. Toi et moi. Il nous reste trois semaines. C'est plus de temps qu'on n'en a jamais eu."),
    P("Elle dit « on ». Elle a raison. C'est la première fois que c'est elle qui me le dit."),
    SORT("alexandra"),
    EFFETS({ drapeaux: { fin10: "independance" } }),
    FIN()
  ]);
})();
