/* Chapitre XV — acte 75 : le sud. Les plateaux des Targaiens, la terre brûlée, les puits empoisonnés,
   puis l'embuscade des cavaliers aux pots à feu, sur la route du défilé du Loup. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, pays, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { capLa, ludoLa } = LC.c14;
  const { K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;

  LC.scene("c15r_plateau", { acte: 75, titre: "Le Sud", lieu: "plateau-targaien", nomLieu: "Les plateaux targaiens, le 5 mai", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le 5 mai, la neige tient encore au-dessus de deux mille mètres. Le matin, il gèle dans les gamelles. À midi, le soleil brûle les nuques. L'herbe des plateaux est rase, jaune, coupée court par les moutons, et le vent ne s'arrête jamais : il vient du sud, il sent la pierre."),
    N("Le premier village targaien que l'armée atteint s'appelle Ouskar, d'après la carte de la Colonie. Il n'y a plus de toits. Les Targaiens l'ont brûlé eux-mêmes en partant, il y a quatre ou cinq jours : les cendres sont froides, mais les poutres fument encore quand on les retourne. Dans le puits, il y a deux moutons morts, la tête en bas."),
    N("Le deuxième village est pareil. Le troisième aussi. Ils ont emmené les troupeaux, ils ont brûlé le foin, ils ont crevé les citernes. Ils n'ont rien laissé qui se mange ou qui se boive sur trente kilomètres de profondeur."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Ils nous laissent le vide. C'est intelligent. Trente mille hommes et quatre mille chevaux boivent cent cinquante tonnes d'eau par jour. Nos camions en portent vingt. Faites le calcul, Hauptmann, je l'ai fait cette nuit et je n'ai pas dormi après."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra a un cahier sous le bras, relié de toile, gonflé par l'humidité de plusieurs hivers. Le registre des Targaiens. Quarante pages de villages pillés, de sa main d'enfant, avec le nombre de morts, de bêtes, de granges, et les dates."),
    SI(e => d(e).registreTargaien, [P("Je le reconnais de loin. C'est moi qui lui ai dit de le tenir. « Le jour viendra où on le leur présentera. »")], [P("Je ne l'avais jamais vu. Elle l'a tenu seule, l'année de ses treize ans, sans le montrer à personne. Pas même à moi.")]),
    D("alexandra", "neutre", e => "Ouskar n'est pas dedans. Ni les deux autres. Ce sont les leurs, " + appel(e) + ". Ils brûlent leurs propres maisons pour que je ne puisse pas y dormir. Chez moi, ils brûlaient les nôtres pour s'amuser."),
    SI(capLa, [
      ENTRE("capitaine", "neutre"),
      D("capitaine", "neutre", "Il y a quarante-deux ans, on est passés par ici avec votre grand-père. Il y avait un village là-bas, sous la crête, avec une source chaude. Les femmes y lavaient le linge en hiver. On l'a brûlé aussi, ce jour-là. Je ne sais pas s'ils l'ont reconstruit."),
      N("Il plisse les yeux vers la crête. Il reste un moment sans rien dire."),
      D("capitaine", "neutre", "Ils l'ont reconstruit. Il fume."),
      SORT("capitaine")
    ]),
    N("Le soir du 6, dans une vallée haute, une patrouille de Caldenais trouve un camp de bergers que l'arrière-garde targaienne a oublié, ou laissé : six tentes de feutre, une quarantaine de personnes, des femmes, des vieux, des enfants, deux cents moutons. Les bergers connaissent les sources. Ils ne parlent pas la langue d'Argoos, sauf un vieil homme qui a été prisonnier à Reyon dans sa jeunesse."),
    D("karl", "neutre", "Ils savent où est l'eau propre. Il y en a toujours, dans ces montagnes, des sources dans les éboulis que les cavaliers ne connaissent pas. Il suffit de leur demander gentiment. Ou pas gentiment. C'est votre armée, Hauptmann, et c'est votre soif."),
    CHOIX([
      { t: "Garder les familles au camp et envoyer les hommes montrer les sources. S'ils mentent, les familles le paieront.", tag: "Les otages", effets: { traits: { discipline: 0.5 }, fn: et(m(1), e => { K(e).bergers = "otages"; }) }, suite: [
        A("neutre", "Les femmes et les enfants restent au camp, sous garde. Les hommes partent avec nos patrouilles et nous montrent les sources. Une par jour. S'ils nous mènent dans un piège, on ne les ramènera pas, et on saura ce qu'il faut faire des autres."),
        N("Le vieil homme traduit. Les bergers écoutent sans rien dire. Le lendemain, ils mènent les Caldenais à trois sources dans des éboulis, à des endroits où personne n'aurait cherché. L'eau est froide, propre. Ils ne mentent pas une seule fois. Les femmes, au camp, ne parlent à personne pendant onze jours."),
        D("karl", "neutre", "Efficace. Elle aurait fait pareil. Elle l'aurait fait plus vite.")
      ] },
      { t: "Les payer. En sel et en sous d'argent, une part maintenant, une part à chaque source.", tag: "Les payer", effets: { fn: et(r(1), e => { K(e).bergers = "payes"; }) }, suite: [
        A("neutre", "Le sel, ici, vaut plus que l'argent. On a quatre tonnes de sel dans les camions. Un sac par source, payé quand l'eau est là. Et pour le vieux, qui traduit, un cheval."),
        SI(e => e.traits.lucidite >= 12, [
          N("Alexandra fait parler le vieil homme pendant une heure avant de conclure. Elle lui demande les noms des sources, puis, un quart d'heure plus tard, les noms des mêmes sources dans l'autre sens, en remontant. Il se trompe une fois, se reprend, sourit. Ils mènent l'armée à quatre sources en cinq jours."),
          EFFETS({ fn: r(1) })
        ], [
          N("Ils mènent l'armée à deux sources en trois jours. La troisième fois, le guide qu'on a payé d'avance disparaît dans la nuit avec son sac de sel et un cheval. Le lendemain, la route qu'il a indiquée descend dans une vallée étroite, sous des crêtes."),
          EFFETS({ fn: e => { K(e).guide = "piege"; } })
        ])
      ] },
      { t: "Ne pas toucher aux bergers. Monter l'eau par camions depuis la vallée de Vermillon, jour et nuit.", tag: "Les camions", effets: { fn: et(m(-1), e => { K(e).bergers = "camions"; }) }, suite: [
        A("neutre", "On laisse les bergers. On monte l'eau. Les dix-neuf camions, les deux citernes, en rotation, jour et nuit. On rationne les chevaux."),
        D("karl", "neutre", "Vingt tonnes par jour sur cent cinquante. Et l'essence des camions vient de Trières. Elle va adorer la ligne dans le rapport."),
        N("L'armée avance de neuf kilomètres par jour au lieu de vingt. Quatre cents chevaux meurent en une semaine, de soif et de froid. On les mange. Le soir, dans le camp des seigneuries de l'est, on fait cuire de la viande de cheval sur des feux de crottin, parce qu'il n'y a pas de bois.")
      ] }
    ]),
    N("Les cavaliers targaiens suivent l'armée depuis le premier jour. On ne les voit jamais à moins de deux kilomètres. Ils sont sur les crêtes, par groupes de dix ou vingt, immobiles, sur des petits chevaux à crinière longue. Quand une patrouille monte vers eux, ils disparaissent. Quand elle redescend, ils sont revenus."),
    N("La nuit du 10, ils entrent dans le camp des Ostrellois et repartent avec cent trente chevaux. Ils ont tué deux sentinelles à l'arc, sans un bruit. Les sentinelles avaient froid, et elles s'étaient assises."),
    SORT("karl"), SORT("alexandra"),
    ALLER("c15r_cavaliers")
  ]);

  LC.scene("c15r_cavaliers", { acte: 75, titre: "Les Pots à feu", lieu: "defile-loup", nomLieu: "La route du défilé du Loup, le 12 mai, onze heures", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le 12 mai, l'armée est à dix kilomètres du défilé du Loup. La route monte entre deux pentes d'éboulis, assez large pour un camion, coupée tous les trois cents mètres par un ravin sec qui descend de la crête de droite."),
    N(e => "L'état-major d'Alexandra marche en tête, comme elle l'a voulu : sa garde, deux cents cavaliers de " + pays(e) + ", ses secrétaires à cheval, les officiers de liaison, ses estafettes. Le groupement Sud suit à un kilomètre et demi, avec les camions. Adelheid est dans la voiture de tête, le Kübelwagen, avec le chauffeur et un mitrailleur à l'arrière."),
    SI(e => K(e).guide === "piege", [N("C'est la route que le guide disparu avait indiquée. Personne ne l'a oublié. Personne n'avait d'autre route.")]),
    SI(e => K(e).deserteur === "premierRang", [N("Mercœur marche à pied à trois cents mètres devant la garde, avec l'avant-garde. Il ne s'est pas retourné une fois depuis Trières.")]),
    N("À onze heures cinq, Adelheid entend un bruit qu'elle ne connaît pas. Un sifflement aigu, en série, qui vient de la crête. Puis elle les voit."),
    EFFET("chevaux"),
    N("Ils descendent le troisième ravin à toute vitesse, à pic, dans les éboulis, à un angle où aucun cheval ne devrait pouvoir tenir. Six cents, huit cents. Ils portent à l'arçon de la selle un cordon de mèche qui fume, et contre la cuisse, dans un filet, des pots de terre gros comme deux poings."),
    N("Le premier cavalier allume son pot à sa mèche sans ralentir, le fait tourner deux fois au bout d'une courroie, et le lâche dans la garde d'Alexandra."),
    EFFET("explosion"), EFFET("secousse"),
    N("Le pot éclate au milieu des chevaux. Poudre noire, clous, morceaux de fer. Un nuage blanc, épais, qui sent l'œuf pourri. Les chevaux de la garde se cabrent tous en même temps. Un deuxième pot. Un troisième. On n'entend plus les cris à cause des explosions, puis on n'entend plus que les cris."),
    P("Alexandra est au milieu de ce nuage. À un kilomètre et demi. Je ne la vois pas."),
    CHOIX([
      { t: "Foncer vers Alexandra avec la voiture, la mitrailleuse en batterie à l'arrière.", tag: "Foncer", effets: { fn: e => { K(e).embuscade = "foncer"; } }, suite: [
        A("neutre", "Fahr! Vers la garde. Plein gaz. Wolff, tu tires sur tout ce qui a un pot à la main."),
        EFFET("moteur"),
        N("Le Kübelwagen bondit sur la route. Le chauffeur passe la troisième dans un hurlement de boîte. Derrière, le mitrailleur se cale sur son siège, les genoux contre le dossier, la MG42 sur son support. À cinq cents mètres, il ouvre le feu."),
        EFFET("rafale")
      ] },
      { t: "Faire mettre en batterie les mitrailleuses des camions et balayer le ravin, à distance.", tag: "Les mitrailleuses", effets: { fn: et(m(1), e => { K(e).embuscade = "mitrailleuses"; }) }, suite: [
        A("neutre", "Halt! Les MG des camions en batterie, sur le talus. Le ravin, de haut en bas. Pas la route : il y a nos gens sur la route. Le ravin."),
        N("Les six mitrailleuses sont en place en quarante secondes. Les hommes de la colonne ont fait ça cent fois depuis le pré. Elles ouvrent le feu ensemble dans le troisième ravin, à mille deux cents mètres, sur les cavaliers qui descendent encore."),
        EFFET("rafale"),
        N("Les cavaliers qui sont dans le ravin tombent, chevaux et hommes, et roulent dans les éboulis. Ceux qui sont déjà sur la route, au milieu de la garde, ne peuvent plus être touchés sans toucher la garde. Ceux-là, il faut laisser la garde s'en occuper.")
      ] },
      { t: "Se jeter dans le fossé, faire descendre tout le monde, et attendre de comprendre.", tag: "À couvert", defaut: true, effets: { fn: et(m(-1), e => { K(e).embuscade = "fosse"; }) }, suite: [
        A("neutre", "Raus! Au fossé! Tout le monde à terre!"),
        N("Adelheid se retrouve à plat ventre dans les cailloux, le pistolet à la main, sans cible. Autour d'elle, la colonne fait comme elle. Pendant quarante secondes, personne ne tire. Quarante secondes, c'est le temps qu'il faut à un cheval targaien pour traverser l'état-major d'Alexandra d'un bout à l'autre."),
        N("Quand elle relève la tête, il y a de la fumée blanche sur toute la route, à un kilomètre et demi, et des chevaux sans cavalier qui reviennent vers la colonne au galop.")
      ] }
    ], { minuteur: 9 }),
    // la garde d'Alexandra : sa discipline décide si elle tient
    SI(e => e.traits.discipline >= 13, [
      N("Au milieu de la fumée, la garde d'Alexandra fait ce qu'on lui a appris tout l'hiver. Les cavaliers mettent pied à terre, lâchent les chevaux, et forment un cercle à genoux autour d'elle et de son étendard, l'épée et le pistolet à rouet à la main. Ceux qui ont des arbalètes tirent dans les visages."),
      N("Les Targaiens ne chargent pas un cercle d'hommes à pied. Ils tournent autour, ils lancent leurs pots par-dessus. Chaque pot tue deux ou trois hommes. Le cercle se resserre à chaque fois. Il ne se rompt pas.")
    ], [
      N("Au milieu de la fumée, la garde d'Alexandra éclate. Les chevaux blessés emportent leurs cavaliers dans toutes les directions. Ceux qui restent essaient de former un cercle et n'y arrivent pas : les officiers crient trois ordres différents, dans deux langues. Les Targaiens passent dans les trous.")
    ]),
    SI(e => K(e).embuscade === "foncer", [
      N("Le Kübelwagen entre dans la fumée à soixante à l'heure. Le chauffeur ne voit rien. Il roule sur quelque chose de mou, puis sur quelque chose de dur. Un cheval sans cavalier passe en hurlant à un mètre de la portière. Adelheid voit Alexandra."),
      N("Elle est à terre, à côté de son cheval mort, à genoux, son pistolet à la main, et elle tire sur un cavalier qui tourne autour d'elle en faisant tournoyer un pot à feu au bout de sa courroie. Elle le manque. La mèche du pot crépite."),
      CHOIX([
        { t: "Tirer sur le cavalier, debout dans la voiture.", tag: "Tirer", effets: { fn: et(r(1), e => { K(e).sauve = "tir"; }) }, suite: [
          N("Adelheid se lève dans la voiture qui roule, le bras gauche sur le pare-brise, et tire trois fois. Le premier coup touche le cheval. Le deuxième touche l'homme au côté. Il lâche le pot, qui tombe derrière lui, dans les jambes de son propre cheval."),
          EFFET("tir"), EFFET("explosion"),
          N("L'explosion jette le cheval sur le flanc. Le cavalier ne se relève pas. Alexandra a de la poussière blanche sur tout le visage, comme de la farine. Elle regarde Adelheid, puis le pot qui n'est plus là, puis Adelheid."),
          EFFETS({ alexandra: 2 })
        ] },
        { t: "Sauter de la voiture et la plaquer au sol, sous le cheval mort.", tag: "La plaquer", effets: { fn: et(r(1), e => { K(e).sauve = "plaque"; }) }, suite: [
          N("Adelheid saute avant que la voiture soit arrêtée. Elle roule, se relève, fait trois pas et se jette sur Alexandra. Elles tombent ensemble derrière le ventre du cheval mort."),
          EFFET("explosion"), EFFET("secousse"),
          N("Le pot éclate de l'autre côté du cheval. Le cheval reçoit tout. Les clous entrent dans sa panse avec un bruit de grêle sur un toit. Adelheid a le visage dans les cheveux d'Alexandra, et elle sent le cœur d'Alexandra contre sa main, à toute vitesse, et le sien, aussi vite."),
          N("Derrière, le mitrailleur de la voiture fauche le cavalier avant qu'il ait sorti un deuxième pot."),
          EFFET("rafale"),
          EFFETS({ alexandra: 3 })
        ] },
        { t: "Crier à Alexandra de se jeter à terre.", tag: "Crier", defaut: true, effets: { fn: e => { K(e).sauve = "cri"; } }, suite: [
          A("neutre", e => "Alexandra ! À terre !"),
          N("Alexandra n'entend pas. Personne n'entend rien. Le cavalier lâche son pot.")
        ] }
      ], { minuteur: 6 })
    ]),
    // ce qui arrive à Alexandra quand Adel n'est pas là, ou quand le cri ne suffit pas
    SI(e => K(e).embuscade !== "foncer" || K(e).sauve === "cri", [
      SI(e => e.traits.discipline >= 13 && K(e).embuscade === "mitrailleuses", [
        N("Le cercle tient jusqu'à ce que les mitrailleuses aient vidé le ravin. Alors les Targaiens qui sont sur la route se retrouvent sans personne derrière eux. Ils tournent bride. Ils remontent par le quatrième ravin, sous le feu, et en laissent la moitié dans les éboulis."),
        N("Quand Adelheid arrive, Alexandra est debout au milieu du cercle, l'épée à la main. Il y a du sang sur la lame. Elle ne sait pas de qui. Elle ne s'en souvient pas."),
        EFFETS({ fn: r(2) })
      ], [
        SI(capLa, [
          N("Un pot tombe à deux pas d'Alexandra, qui s'est relevée pour rallier sa garde. La mèche fume. Le capitaine est à côté d'elle, à pied, sans casque, son vieux sabre à la main. Il ne réfléchit pas. Il a soixante et un ans et il n'a pas besoin de réfléchir pour ce genre de chose."),
          N("Il la pousse en arrière d'une main, de toutes ses forces, et il se met entre elle et le pot. Il n'essaie pas de le ramasser. Il sait que c'est trop tard."),
          EFFET("explosion"), EFFET("mort"),
          N("Il tombe sur le dos. Il a reçu les clous dans la poitrine et dans le visage. Alexandra est à quatre pas, assise dans les cailloux, avec une entaille ouverte sur la joue gauche, de la pommette à l'oreille, qui saigne sur son col."),
          N("Elle rampe jusqu'à lui. Il vit encore. Il cherche quelque chose avec sa main gauche, à tâtons, dans les cailloux. Elle la prend. Il meurt pendant qu'elle la tient."),
          EFFETS({ fn: et(mort("capitaineMort15", "Le capitaine"), e => { K(e).blessure = "joue"; }) })
        ], [
          N("Un pot tombe à deux pas d'Alexandra, qui s'est relevée pour rallier sa garde. Le sergent de sa garde, un homme de Malbec qui s'appelle Fournier, se jette entre elle et le pot. Il est tué sur le coup. Alexandra est projetée en arrière, avec une entaille ouverte sur la joue gauche, de la pommette à l'oreille."),
          EFFET("explosion"),
          EFFETS({ fn: e => { K(e).morts.push("Fournier, sergent de la garde"); K(e).blessure = "joue"; } })
        ])
      ])
    ]),
    // le char, quand il est là
    SI(lichtSud, [
      N("À onze heures dix-huit, le char arrive par la route, à pleine vitesse, en klaxonnant, ce qui ne sert à rien mais que Licht fait toujours. Les chevaux targaiens le voient. Ils ne l'ont jamais vu. Un monstre gris qui hurle et qui fume, qui crache du feu par la tourelle."),
      EFFET("moteur"), EFFET("tir"),
      N("Les chevaux font ce que leurs cavaliers ne veulent pas : ils fuient. Tous. En une minute, la route est vide de cavaliers. Il ne reste que ceux qui sont à terre.")
    ], [
      N("À onze heures dix-huit, le char de Vermillon arrive par la route, à pleine vitesse. Les chevaux targaiens ne l'ont jamais vu. Ils fuient avant que leurs cavaliers aient compris pourquoi. En une minute, la route est vide."),
      EFFET("moteur")
    ]),
    SI(clovisVa, [
      SI(e => e.traits.discipline >= 13 || K(e).embuscade === "foncer", [
        N("Clovis a passé l'embuscade à porter des ordres entre la garde et l'arrière-garde, à plat sur l'encolure de sa jument, dans la fumée. Deux fois. La deuxième fois, sa jument a reçu un clou dans la croupe et l'a jeté par-dessus. Il est remonté. Il ne l'a dit à personne. C'est un officier de liaison allemand qui le raconte, le soir, avec un respect qu'il ne cherche pas à cacher."),
        EFFETS({ fn: e => { K(e).clovisFait = true; } })
      ], [
        N("Clovis est retrouvé assis contre un rocher, le bras droit plié dans un sens où un bras ne se plie pas. Sa jument l'a jeté contre les pierres quand le premier pot a éclaté. Il ne pleure pas. Il dit : « Elle est vivante ? » Il parle de sa sœur. Puis il dit : « Et la jument ? »"),
        EFFETS({ fn: e => { K(e).clovisBras = true; } })
      ])
    ]),
    N(e => "Le soir, on compte. Cent quatre-vingt-dix Targaiens morts sur la route et dans les ravins. Leurs chevaux, autant. " + (e.traits.discipline >= 13 ? "Quatre-vingts morts dans la garde et l'avant-garde." : "Cent quarante morts dans la garde et l'avant-garde.") + (K(e).embuscade === "fosse" ? " Trois Allemands, tués par des chevaux affolés qui sont revenus sur la colonne." : " Un seul Allemand : le mitrailleur d'un camion, une flèche dans le cou.")),
    EFFETS({ fn: e => { perteA(e.traits.discipline >= 13 ? 80 : 140)(e); perte(K(e).embuscade === "fosse" ? 3 : 1)(e); } }),
    SI(e => K(e).deserteur === "premierRang", [N("Mercœur est vivant. Il a tué deux cavaliers à la hallebarde, à pied, devant l'avant-garde, et il a perdu deux doigts de la main gauche. Il ne s'est pas retourné.")]),
    ALLER("c15r_soir_loup")
  ]);

  LC.scene("c15r_soir_loup", { acte: 75, lieu: "camp-nuit", nomLieu: "Le camp, la nuit du 12 mai", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    SI(e => K(e).blessure === "joue", [
      N("Le Stabsarzt de la compagnie de Trières recoud la joue d'Alexandra sous une lampe tempête, dans la tente de l'état-major. Onze points. Il a proposé de l'endormir. Elle a refusé. Elle tient la main d'Adelheid, ou plutôt son poignet, et elle serre à chaque point, sans un bruit."),
      ENTRE("alexandra", "triste"),
      D("alexandra", "triste", "Il va rester une marque."),
      A("neutre", "Oui."),
      D("alexandra", "triste", "Bien. Comme ça, ils sauront que j'y étais.")
    ], [
      ENTRE("alexandra", "neutre"),
      N("Alexandra n'a rien. Une égratignure au dos de la main gauche, qu'elle ne remarque qu'au moment de dîner, en voyant le sang séché sur sa fourchette.")
    ]),
    SI(e => d(e).capitaineMort15, [
      N("On enterre le capitaine à l'aube, au bord de la route, sous un cairn de pierres plates, à la manière des Targaiens, parce qu'il n'y a pas de terre assez profonde. Alexandra met elle-même la dernière pierre. Elle a écrit son nom sur une planche, avec son grade, et en dessous : « Il connaissait les pistes. »"),
      D("alexandra", "triste", e => "Il était au château avant ma naissance. Il m'a appris à tenir une épée quand j'avais six ans, en cachette de ma mère. Il disait toujours que j'avais le poignet de mon grand-père. " + appel(e) + ", je ne sais même pas s'il avait une famille."),
      A("neutre", "Une sœur, à Roncel. Elle a soixante-sept ans. Je lui écrirai."),
      D("alexandra", "triste", "Non. Moi.")
    ]),
    SI(e => K(e).embuscade === "foncer", [
      D("alexandra", "neutre", e => "Tu es venue dans la fumée. Avec une voiture. " + Appel(e) + ", si tu étais morte là-dedans, qui aurait commandé le groupement ?"),
      A("neutre", "Karl."),
      D("alexandra", "neutre", "Karl. Bien sûr. Il aurait été content."),
      N("Elle sourit pour la première fois de la journée, d'un seul côté de la bouche, celui qui n'a pas de points.")
    ]),
    SI(e => K(e).embuscade === "fosse", [
      D("alexandra", "neutre", e => "Où étais-tu ?"),
      A("neutre", "Dans le fossé, avec la colonne. Le temps de comprendre."),
      D("alexandra", "neutre", "Tu as compris quoi ?"),
      N("Adelheid ne répond pas. Alexandra n'insiste pas. Elle se retourne vers la carte. C'est pire que si elle avait insisté."),
      EFFETS({ alexandra: -3 })
    ]),
    EFFET("radio"),
    V("La Direktorin Achenhaus", e => "Stein. J'ai lu votre rapport de midi. " + (K(e).embuscade === "mitrailleuses" ? "Six mitrailleuses en quarante secondes, et le ravin vidé sans toucher la route. C'est ce que j'appelle dépenser ce qui n'est pas à nous." : K(e).embuscade === "foncer" ? "Un Hauptmann dans une voiture découverte au milieu d'une charge de cavalerie. C'est spectaculaire. Ne recommencez pas." : "Quarante secondes dans un fossé. J'ai calculé ce que ça a coûté, à la minute. Je vous enverrai le chiffre.")),
    V("La Direktorin Achenhaus", "Mon groupement sera devant le défilé le 26. D'ici là, vous ne bougez pas, et vous m'envoyez tout ce que vous voyez. Je vous envoie quelque chose pour voir plus loin. Vous le reconnaîtrez au bruit. Fin."),
    SORT("alexandra"),
    ALLER("c15r_avion")
  ]);
})();
