/* Chapitre XII — acte 55 : le soir du troisième jour, les morts, la poursuite. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, ducMort, vivant, chef, Chef, A_, B, sc, mu, mo, et, mourir, estOuvert, genie, issue, pertes, blesses, debout, lettres } = LC.c12;
  const mort = (e, nom) => B(e).morts.includes(nom);

  LC.scene("c12r_soir3", { acte: 55, titre: "Le Pré", lieu: "colline-bataille", nomLieu: "Le soir du 9 avril", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    SI(e => issue(e) === "tenu", [
      N("Le soir du 9, l'armée de Ferrand campe de l'autre côté du col. Elle a laissé dans la vallée à peu près quatre mille morts, et elle emporte presque autant de blessés. Elle repart avec ses bannières, ses chariots, son roi."),
      N("Elle reviendra peut-être l'année prochaine. Ou elle ne reviendra pas. Ferrand a appris quelque chose, ce n'est pas sûr que ses barons le lui pardonnent.")
    ]),
    SI(e => issue(e) === "deroute", [
      N("Le soir du 9, l'armée de Ferrand n'est plus une armée. Elle reflue vers le col et la route de Varenne en petits groupes qui ne s'attendent pas. Les chariots sont restés dans le pré, bœufs compris. Le chemin du col est jonché de piques, de boucliers, de bottes."),
      N("Ferrand a passé le col à cheval vers cinq heures, avec sa garde. Ses barons sont partis chacun de leur côté.")
    ]),
    SI(e => issue(e) === "ecrase", [
      N("Le soir du 9, l'armée de Ferrand n'existe plus. Ce qui n'est pas mort dans le pré s'est rendu, ou court encore dans les bois de Malbec. On compte plus de trois mille prisonniers, il n'y a plus assez de corde pour les attacher. On les garde dans l'enclos à bétail du moulin, assis, et ils ne cherchent pas à partir."),
      N("Ferrand s'est enfui par la route de Varenne avec moins de deux cents cavaliers. Sa bannière personnelle est restée dans le pré, dans la boue, à côté de son porte-étendard. On la plie et on la porte au château.")
    ]),
    N("Dans le pré, les gens de la vallée sont sortis des murs avec des brouettes. Ils ramassent ce qui peut servir : des bottes, des ceintures, des casques, des couteaux. Personne ne les en empêche. Ils retournent les morts pour les fouiller et les laissent sur le ventre."),
    N(e => "Chez nous : " + lettres(pertes(e)) + " morts dans la colonne et les pionniers, " + lettres(blesses(e)) + " blessés à l'infirmerie du château. Il reste " + lettres(debout(e)) + " hommes debout sur les cent sept partis du gisement. Le duché en compte plus de six cents. On ne saura jamais le nombre exact pour la levée : des hommes sont rentrés chez eux pendant la nuit sans rien dire à personne."),
    SI(e => mort(e, "Licht"), [
      LIEU("village-brule"),
      N("Le char finit de brûler vers neuf heures du soir. On attend encore une heure qu'il refroidisse. C'est Karl qui monte sur la caisse et ouvre la trappe. Il regarde dedans longtemps, puis redescend, et dit seulement qu'il ne faut pas que la sœur regarde."),
      N("Elle regarde quand même. Ce qu'il y a dedans n'a plus de forme. Les plaques d'identité ont fondu. Il y a la chaîne de la montre que leur père lui avait donnée au départ de Hambourg, collée à quelque chose."),
      SI(e => d(e).romLicht >= 1, [
        ENTRE("alexandra", "neutre"),
        N("Alexandra est venue à pied du château, sans gardes. Elle reste à dix mètres du char. Elle tient dans la main le papier plié en quatre de la nuit précédente. Elle ne l'ouvre pas devant Adelheid."),
        D("alexandra", "neutre", "Il m'avait écrit qu'il viendrait me montrer comment marchait le moteur, après."),
        N("Elle ne pleure pas. Elle attend qu'Adelheid dise quelque chose. Adelheid ne dit rien. Au bout d'un moment, Alexandra repart vers le château."),
        SORT("alexandra")
      ]),
      P("Il faudra écrire à notre père. La Colonie enverra sa lettre à elle, avec un tampon. Je veux que la mienne arrive avant."),
      LIEU("colline-bataille")
    ]),
    SI(e => mort(e, "le Duc"), [
      N("On ramène le corps du Duc au château sur une civière faite de deux lances et d'un manteau. On le met dans la chapelle. Alexandra veille seule jusqu'à l'aube. Le matin, elle sort avec la bague de son père au pouce. Il n'y a qu'à ce doigt qu'elle tienne."),
      N("Les barons qui restent viennent tous, un par un, mettre un genou en terre devant elle dans la cour. Elle ne leur demande pas de se relever avant d'avoir tous été passés en revue.")
    ]),
    SI(e => mort(e, "le capitaine"), [
      N("Le capitaine est enterré le soir même, dans le cimetière du bourg, contre le mur, dans la terre que le curé lui avait réservée il y a quinze ans « pour quand tu seras sage ». On lui laisse son épée. Personne ne sait qui la porterait.")
    ]),
    SI(e => mort(e, "Ludovic") || mort(e, "le Feldwebel Haas"), [
      N(e => "On enterre les nôtres derrière le réservoir numéro deux, en ligne, chacun avec une planche et un nom écrit au crayon gras. " + (mort(e, "Ludovic") ? "Karl taille lui-même celle de Ludovic, au couteau, pour que le nom ne s'efface pas à la première pluie. " : "") + (mort(e, "le Feldwebel Haas") ? "Celle de Haas porte son grade, son nom, et « Lüneburg ». Personne ne savait qu'il venait de Lüneburg avant de lire sa plaque." : ""))
    ]),
    EFFET("radio"),
    V("La Direktorin Achenhaus", e => "Stein. J'ai le rapport du château. " + ({ tenu: "Vous avez tenu. C'est ce que vous m'aviez dit.", deroute: "Il fuit. C'est plus que ce que je pensais.", ecrase: "Trois mille prisonniers. Je l'ai fait répéter deux fois à l'opérateur." }[issue(e)])),
    SI(e => B(e).ambition === "conquerir" && issue(e) === "tenu", [
      V("La Direktorin Achenhaus", "Vous m'aviez parlé de Varenne. Je ne vous en parlerai pas. Vous non plus. Fin."),
      P("Elle n'a pas besoin d'en parler. Elle l'a noté.")
    ]),
    SI(e => B(e).ambition === "tenir" && issue(e) !== "tenu", [
      V("La Direktorin Achenhaus", "Vous m'aviez promis de tenir, rien de plus. Vous avez fait mieux. Je vous ai dit ce que je pensais de ceux qui laissent passer une occasion. Je ne vais pas vous le répéter.")
    ]),
    V("La Direktorin Achenhaus", "Ici, la ligne des puits tient toujours. Ils sont descendus à cinquante mille. Ils ont des catapultes. Des catapultes, Stein. Je croyais qu'il n'en restait que dans les musées… Fin."),
    N("Le casque se tait. Elle a coupé au milieu de sa phrase sur les musées. Quelqu'un l'appelait."),
    SI(e => issue(e) === "tenu", [ALLER("c12r_paix")], [ALLER("c12r_poursuite")])
  ]);

  LC.scene("c12r_poursuite", { acte: 55, titre: "La Poursuite", lieu: "route-sud", nomLieu: "La route de Varenne, le 10 avril", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le 10, à l'aube, il faut décider ce qu'on fait des fuyards. Il y en a sur les deux routes, le col et Varenne. Ils n'ont plus de chefs, plus de pain, et c'est encore le printemps : les nuits sont froides."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Le camion peut faire deux voyages par jour avec vingt hommes. La levée peut marcher trente kilomètres. Les chevaliers du duché, plus. Ce qu'on fait de tout ça, c'est à vous de voir, mais il faut décider maintenant. Dans deux jours, ils auront retrouvé leurs barons."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => (mort(e, "le Duc") ? "Mes chevaliers sont prêts. Ils ont enterré mon père hier soir. Ils voudraient quelque chose à faire de leurs mains." : "Mes chevaliers sont prêts. Mon père aussi, il ne tient plus en place.") + " Ma levée, elle, voudrait rentrer chez elle pour les semailles. Je peux la garder dix jours. Pas plus."),
    P("Qui poursuit, c'est qui revient avec la victoire. Si c'est la colonne, Trières le racontera. Si c'est elle, ce sera dans les chansons du duché pendant cent ans."),
    CHOIX([
      { t: "La colonne poursuit, sous le drapeau de la Colonie. Je veux que Trières l'entende.", tag: "La Colonie", effets: { colonie: 6, alexandra: -2, fn: e => { B(e).galva = "colonie"; } }, suite: [
        A("neutre", "La colonne prend la route de Varenne, avec le camion et la moitié des chevaliers sous les ordres de Karl. Drapeau devant. L'opérateur suit avec le poste portatif. Je veux un rapport toutes les quatre heures à Trières."),
        D("alexandra", "neutre", "Et moi ?"),
        A("neutre", "Toi, tu tiens le duché. Quelqu'un doit le faire."),
        N("Alexandra ne répond pas. Elle sort dans la cour donner ses ordres d'une voix qu'on entend jusqu'aux écuries."),
        EFFET("radio"),
        V("Radio Trières", "…dans le sud, une colonne de la Colonie, appuyée par les troupes du duché allié de Vermillon, poursuit les débris de l'armée de Germie vers la frontière. L'ennemi abandonne armes et bagages. Nos pertes sont légères…"),
        N("La colonne l'entend dans le camion, sur le poste portatif. Les hommes se regardent. Puis ils chantent « Erde und Eisen » à tue-tête sur la route de Varenne, en passant dans les villages."),
        N("Dans les villages, les gens sortent sur le pas de leur porte pour voir passer le camion et entendre la chanson qu'ils ne comprennent pas.")
      ] },
      { t: "Alexandra conduit la poursuite, avec sa chevalerie et la levée. La colonne la suit et la soutient.", tag: "Alexandra", effets: { colonie: -1, alexandra: 6, fn: e => { B(e).galva = "duche"; } }, suite: [
        A("neutre", "C'est toi qui la conduis. Avec tes chevaliers devant et ta levée derrière. La colonne vient avec le camion, mais elle reste derrière tes bannières."),
        N("Alexandra la regarde sans comprendre, puis elle comprend."),
        D("alexandra", "neutre", e => "Ils vont dire que c'est moi qui ai gagné, " + appel(e) + "."),
        A("neutre", "Ils le diront de toute façon. Je préfère qu'ils le disent pour une bonne raison."),
        N("Elle part une heure plus tard, à cheval, sous l'étendard du duché, avec l'étendard de Ferrand roulé sur l'arçon de sa selle. Dans les villages de la vallée, on sonne les cloches sur son passage. Des femmes courent à côté du cheval pour toucher sa botte."),
        EFFET("cloche"),
        N("La colonne suit, à un kilomètre derrière. Quelqu'un de la colonne fait remarquer que personne n'a sonné les cloches pour eux. Karl lui répond qu'on sonne les cloches pour ceux qui partent, pas pour ceux qui reviennent.")
      ] },
      { t: "Les deux ensemble. Elle devant, nous au flanc. Que chaque village voie les deux drapeaux côte à côte.", tag: "Les deux", si: e => issue(e) === "ecrase" || A_(e).E >= 1, effets: { colonie: 4, alexandra: 4, fn: e => { B(e).galva = "deux"; } }, suite: [
        A("neutre", "Les deux. Tes chevaliers sur la route, la colonne sur le flanc. Ton étendard et le nôtre, à la même hauteur. Que chaque village de Germie où on entrera voie qu'il y a deux drapeaux, et qu'ils vont ensemble."),
        D("alexandra", "neutre", "Les tiens et les miens ne s'aiment pas beaucoup."),
        A("neutre", "Ils viennent de passer trois jours dans la même boue. Ils s'aimeront assez pour une semaine."),
        N("Ça marche presque. Le deuxième jour, un soldat de la colonne et un écuyer du duché se battent pour une jument abandonnée. Alexandra les fait fouetter tous les deux, côte à côte, devant les deux troupes réunies. Ensuite, plus personne ne se bat."),
        EFFET("radio"),
        V("Radio Trières", "…le duché de Vermillon et la Colonie, au coude à coude, refoulent l'envahisseur…")
      ] }
    ]),
    SORT("alexandra"), SORT("karl"),
    N("Le 11 au soir, on est à la frontière. Une borne de pierre au bord de la route, avec un lion d'un côté et le cerf de Germie de l'autre, à moitié mangés par la mousse. Au-delà, la route descend vers la vallée de la Sorne, le village de Saint-Lié, et, à quinze kilomètres, les toits de Varenne."),
    SI(e => issue(e) === "deroute", [
      N("Les éclaireurs reviennent de l'autre côté de la borne. Ferrand a réuni à Varenne environ quatre mille hommes. Ce n'est plus une armée de campagne. C'est assez pour tenir des murs.")
    ], [
      N("Les éclaireurs reviennent de l'autre côté de la borne. À Varenne, il n'y a presque plus personne. Ferrand n'y est pas resté. Il est parti vers sa capitale avec sa garde, en laissant la ville à son bourgmestre.")
    ]),
    P(e => B(e).ambition === "conquerir" ? "J'ai dit à la Direktorin : Varenne. Je l'ai dit avant le premier mort. La borne est là." : "La borne est là. Je n'ai rien promis au-delà. Personne ne me reprocherait de m'arrêter ici, ni de continuer."),
    CHOIX([
      { t: "Passer la borne. Saint-Lié, puis Varenne.", tag: "Passer", effets: { colonie: 3, fn: e => { B(e).envahir = true; } }, aller: "c12r_saintlie" },
      { t: "S'arrêter à la borne. On a gagné, on rentre. Ferrand négociera.", tag: "S'arrêter", effets: { traits: { lucidite: 0.5 }, fn: e => { B(e).envahir = false; } }, suite: [
        A("neutre", "On s'arrête ici. On n'a pas les hommes pour tenir une ville, et la levée doit rentrer pour les semailles. Ferrand négociera. Il n'a pas le choix."),
        N("Karl approuve d'un hochement de tête. Les hommes de la colonne sont un peu déçus et beaucoup soulagés. On plante le drapeau sur la borne pour une nuit, pour qu'on le voie depuis Saint-Lié, et on le retire le matin."),
        SI(e => B(e).ambition === "conquerir", [
          P("Varenne. Je l'avais dit. Elle ne me le reprochera pas à voix haute.")
        ])
      ], aller: "c12r_paix" }
    ])
  ]);
})();
