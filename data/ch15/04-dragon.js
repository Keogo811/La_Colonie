/* Chapitre XV — acte 76 : le dragon de fer. Le 109 arrive au sud. La Kampfgruppe de la Direktorin.
   Le conseil devant le défilé du Loup, puis le défilé : par le névé, ou par les Hilfswillige. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, roy, pays, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { capLa, ludoLa } = LC.c14;
  const { rd, K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;
  const majV = e => roy(e) ? "Votre Majesté" : "Votre Grâce";

  LC.scene("c15r_avion", { acte: 76, titre: "Le Dragon de fer", lieu: "plateau-targaien", nomLieu: "Le camp du plateau, le 18 mai", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le 18 mai, à sept heures quarante, les sentinelles allemandes l'entendent avant tout le monde. Un bourdonnement qui vient du nord, régulier, qui grossit. Un soldat de la colonne lève la tête, sourit, et dit seulement : « Daimler. »"),
    EFFET("avion"),
    N("Il passe au-dessus du camp à trois cents mètres, dans un bruit qui couvre tout. Une croix noire sous chaque aile. Un nez jaune. Il ne vole pas en ligne droite : il fait un virage serré au-dessus des tentes d'Alexandra, l'aile basse, pour que le pilote puisse voir, puis il remonte vers le sud, vers le défilé, et grossit encore le bruit en remontant."),
    N("Trente mille hommes regardent en l'air."),
    N("Les Ostrellois se jettent à plat ventre. Les Caldenais aussi, la moitié d'entre eux. Un aumônier de la Haute-Valdris tombe à genoux et récite à voix haute, de plus en plus fort, pour couvrir le moteur. Quatre-vingts chevaux cassent leurs piquets et partent dans la plaine. Dans l'enclos des prisonniers targaiens, un homme se met à hurler un mot, toujours le même, et les autres reprennent."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra est restée debout devant sa tente. Elle ne s'est pas baissée. Elle a la main en visière, et elle suit l'appareil jusqu'à ce qu'il ne soit plus qu'un point au-dessus des crêtes."),
    D("alexandra", "neutre", e => "Combien en avez-vous, " + appel(e) + " ?"),
    CHOIX([
      { t: "« Un seul. »", tag: "La vérité", effets: { fn: e => { K(e).avionDit = "un"; } }, suite: [
        A("neutre", "Un seul. Un pilote, un mécanicien, et de l'essence pour une sortie par jour, à peu près, jusqu'à l'automne."),
        D("alexandra", "neutre", "Un seul."),
        N("Elle regarde le camp, les Ostrellois qui se relèvent en époussetant leurs genoux, l'aumônier qui ne s'est pas encore relevé."),
        D("alexandra", "neutre", "Ne le dis à personne d'autre. Qu'ils croient qu'il y en a cent. Moi, j'ai besoin de savoir qu'il n'y en a qu'un."),
        EFFETS({ alexandra: 1 })
      ] },
      { t: "« Assez. »", tag: "Ne pas dire", effets: { fn: e => { K(e).avionDit = "assez"; } }, suite: [
        A("neutre", "Assez."),
        D("alexandra", "neutre", "C'est ce que tu réponds à un roi qui te demande combien tu as de soldats. Je ne suis pas un roi."),
        N("Elle n'insiste pas. Le soir, elle apprend le chiffre par un officier de liaison allemand qui croit qu'elle le connaît déjà."),
        EFFETS({ alexandra: -1 })
      ] }
    ]),
    N("Un quart d'heure plus tard, l'avion revient, plus bas. Au-dessus du camp, quelque chose tombe de la carlingue avec une longue banderole rouge et blanche. Un sac de toile lesté, que les soldats appellent un Meldebeutel. Il tombe à quarante mètres de la tente de l'état-major. Un Caldenais le ramasse en le tenant à bout de bras, comme un serpent."),
    N("Dedans, il y a quatre feuilles de carnet, griffonnées au crayon sur la cuisse, entre deux virages. L'écriture penche. Les traits sont sûrs."),
    V("Le message du pilote", "Défilé du Loup. Trois murs de pierre sèche en travers, à 400, 900 et 1 400 mètres de l'entrée. Hauteur 3 m environ. Deux cents à trois cents hommes derrière chaque mur. Dans le cirque derrière le troisième, deux mille chevaux au moins, des tentes. Machines de jet sur l'éperon de droite (4). À gauche : un névé continu jusqu'au col, pente 30 à 35°, une trace de bêtes au milieu. Personne dessus. Brauer, Lt."),
    N("Sous la signature, il a dessiné le défilé vu d'en haut, avec les murs, le cirque, le névé, une petite flèche qui monte. À côté de la flèche, un point d'interrogation."),
    SI(e => e.traits.lucidite >= 12, [
      D("alexandra", "neutre", "Personne sur le névé. Parce que personne ne passe par là, ou parce qu'ils veulent qu'on passe par là ?"),
      A("neutre", "C'est la question du point d'interrogation."),
      D("alexandra", "neutre", "Il est bien, ce pilote.")
    ]),
    N("Le lendemain, et les jours suivants, les cavaliers targaiens ne se montrent plus sur les crêtes pendant le jour. Ils ne viennent plus que la nuit. Les vols de chevaux s'arrêtent. Trois déserteurs targaiens se présentent au camp le 22 mai, avec leurs familles, et expliquent, par un prisonnier qui parle la langue d'Argoos, qu'ils ne veulent pas se battre contre un peuple qui a apprivoisé un dragon."),
    D("alexandra", "neutre", "Un dragon. Ils ont raison, d'une certaine manière. Mon grand-père en parlait dans ses lettres : les Targaiens ont des histoires de dragons pour tout ce qui vient d'en haut. Les avalanches, la foudre, la grêle."),
    P("Deux tonnes d'aluminium et un moteur de onze cents chevaux. Et toute une armée qui change ses habitudes en une matinée."),
    SORT("alexandra"),
    ALLER("c15r_kampfgruppe")
  ]);

  LC.scene("c15r_kampfgruppe", { acte: 76, lieu: "poste-commandement", nomLieu: "Le poste de commandement, devant le défilé, le 26 mai", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("La Kampfgruppe de la Direktorin arrive le 26 mai à midi, par la route que l'armée d'Alexandra a ouverte. Quatre mille hommes, neuf chars, douze obusiers tractés, cent soixante camions. Elle a mis seize jours depuis Trières. Elle n'en avait prévu que quinze, et elle le dit en descendant de voiture, à personne en particulier."),
    N("Elle installe son poste de commandement dans une ferme targaienne dont il ne reste que les murs, à six kilomètres du défilé. Les transmissions tirent leurs câbles avant même que les tentes soient montées. À trois heures, le premier téléphone de campagne sonne."),
    ENTRE("eva", "neutre"),
    D("eva", "neutre", e => "Hauptmann. " + (K(e).embuscade === "mitrailleuses" ? "Votre rapport du 12 était bon." : "Votre rapport du 12 m'a appris des choses.") + " Je vous présente le Leutnant Brauer. Vous avez déjà lu son écriture."),
    ENTRE("pilote", "neutre"),
    N("Brauer a vingt-quatre ans. Il est petit, sec, avec des mains de pianiste et un visage brûlé par le vent sur le haut des pommettes, là où les lunettes ne protègent pas. Il porte encore sa combinaison de vol, ouverte sur sa chemise. Il ne se met pas au garde-à-vous : il fait un signe de tête, comme on salue un collègue."),
    D("pilote", "neutre", "Hauptmann. Je suis passé trois fois sur le défilé ce matin. Ils ont ajouté des pieux devant le premier mur depuis hier. Et sur le névé, il y a des traces fraîches. Pas de bêtes. D'hommes. Ils montent la nuit, ils redescendent avant le jour."),
    D("eva", "neutre", "Ils l'ont vu passer, ils ont lu sa carte dans leur tête, et ils ont compris qu'on regarderait le névé. Ils sont moins naïfs que leurs dragons."),
    SI(lichtEva, [
      ENTRE("licht", "neutre"),
      N("Derrière la Direktorin, un jeune Leutnant aux épaulettes neuves se tient avec une raideur qu'il n'avait pas l'été dernier. Il a maigri. Il voit Adelheid et ne bouge pas, parce qu'on ne bouge pas devant la Direktorin. Quand elle tourne le dos, il fait avec deux doigts le salut qu'ils faisaient au pré, entre la tempe et le calot."),
      SORT("licht")
    ]),
    N(e => "Autour de la table, il y a les officiers de la Kampfgruppe, Karl, et " + reine(e) + " de " + pays(e) + ", qu'un officier de liaison a fait venir. Personne n'a pensé à lui donner une chaise. Elle en prend une elle-même, dans le coin, et l'apporte à la table."),
    ENTRE("alexandra", "neutre"),
    ENTRE("karl", "neutre"),
    D("eva", "neutre", "Je vous écoute, Hauptmann. Vous avez eu quinze jours devant ce défilé. Moi, j'ai eu seize jours de route pour y penser. Je veux savoir si nous avons pensé la même chose."),
    P("Elle a déjà son plan. Elle veut voir si j'en ai un."),
    CHOIX([
      { t: "« Les chars par la route. Ils écrasent les murs l'un après l'autre. Les Targaiens n'ont rien contre un blindage. »", tag: "Les chars", effets: { fn: et(m(-1), e => { K(e).loup = "chars"; }) }, suite: [
        A("neutre", "Les chars par la route. Les murs sont en pierre sèche, trois mètres de haut. Un Panzer IV passe à travers. Les Targaiens n'ont rien qui perce un blindage."),
        D("eva", "neutre", "Ils ont des pieux plantés devant le premier mur depuis hier, et la route fait trois mètres de large entre deux pentes d'éboulis. Le premier char qui casse une chenille sur un pieu bouche le défilé pour les huit autres. Et sur l'éperon, ils ont des machines qui lancent des blocs de cinquante kilos."),
        D("eva", "neutre", "J'ai neuf chars, Hauptmann, et le vôtre. Pour tout le continent. Il me les faudra tous devant Romen."),
        N("Elle ne hausse pas la voix. Elle passe à la suite comme on tourne une page."),
        D("eva", "neutre", "Alors ce seront les Hilfswillige.")
      ] },
      { t: "« Le névé, de nuit, avec un détachement léger. On tombe dans le dos du troisième mur pendant que vous tenez les deux autres sous le feu. »", tag: "Le névé", effets: { fn: e => { K(e).loup = "neve"; } }, suite: [
        A("neutre", "Le névé. De nuit, avec un détachement léger : mes pionniers, deux sections de la colonne, et des montagnards d'Argoos qui savent marcher sur la neige. On monte en quatre heures, on redescend dans le cirque au lever du jour, dans le dos du troisième mur. Pendant ce temps, vos obusiers tiennent les deux premiers murs et l'éperon sous le feu, pour qu'ils regardent devant."),
        D("eva", "neutre", "Ils montent sur le névé la nuit. Brauer vient de vous le dire."),
        SI(e => e.traits.lucidite >= 13, [
          D("alexandra", "neutre", "Ils montent parce qu'ils ont peur qu'on monte. Donc ils mettront du monde sur le névé, mais pas tout. Ils ne peuvent pas dégarnir les murs, parce que vous êtes devant. Ce qu'ils mettront là-haut, ce sont des guetteurs. Dix, vingt hommes, avec des cors."),
          D("alexandra", "neutre", "Il suffit que les guetteurs ne sonnent pas."),
          N("La Direktorin tourne la tête vers elle pour la première fois de la réunion. Elle la regarde trois ou quatre secondes."),
          D("eva", "neutre", e => majV(e) + " a raison. C'est exactement le calcul."),
          EFFETS({ fn: et(m(2), r(1)), alexandra: 1 })
        ], [
          A("neutre", "Ils montent la nuit pour guetter. Ils ne peuvent pas dégarnir les murs, avec vous devant. Ce qu'ils auront là-haut, ce sont des guetteurs. Il suffit qu'ils ne sonnent pas."),
          D("eva", "neutre", "C'est le calcul que j'ai fait. Vous l'avez fait un peu plus lentement."),
          EFFETS({ fn: m(1) })
        ])
      ] },
      { t: "« L'armée d'Argoos attaque les murs. Nos obusiers les appuient. C'est pour ça qu'ils sont là, et ils sont trente mille. »", tag: "Les Hilfswillige", effets: { fn: et(m(1), r(-2), e => { K(e).loup = "hilfs"; }), alexandra: -2 }, suite: [
        A("neutre", e => "L'armée de " + reine(e) + " attaque les murs, un par un, avec des échelles et des fascines. Nos obusiers et nos mortiers les appuient jusqu'au dernier moment. Ils sont trente mille. Les Targaiens sont peut-être trois mille."),
        N("Alexandra ne dit rien. Dans le coin de la table, sa main se referme sur le dossier de sa chaise."),
        D("eva", "neutre", "C'est le plan le moins cher. Pour nous. C'est aussi le plus lent. Mais c'est pour cela qu'ils sont là, effectivement.")
      ] }
    ]),
    SI(e => K(e).loup === "neve", [
      D("eva", "neutre", "Le névé, donc. Vous partez demain à vingt-deux heures. Je veux le détachement le plus léger possible : trois cents hommes, pas plus. Pas de mitrailleuses lourdes, des MG34 et des grenades. Le Leutnant Brauer survolera le cirque à quatre heures quarante-cinq, au lever du jour, pour que tout le monde regarde en l'air au moment où vous descendrez."),
      D("eva", "neutre", e => "Et " + majV(e) + " fournira cent montagnards. Les meilleurs qu'elle ait. Elle les choisira elle-même."),
      D("alexandra", "neutre", "Je les choisirai, et je monterai avec eux."),
      D("eva", "neutre", "Non."),
      D("alexandra", "neutre", e => "Si je reste en bas, ils diront que je les envoie. Si je monte, ils diront que je les mène. Avec une armée comme la mienne, Frau Direktorin, c'est la seule différence qui compte."),
      N("La Direktorin la regarde. Puis elle regarde Adelheid. C'est à Adelheid qu'elle pose la question, sans un mot."),
      CHOIX([
        { t: "« Elle a raison. Je la garde à côté de moi. »", tag: "Elle monte", effets: { fn: et(r(2), e => { K(e).alexMonte = true; }), alexandra: 2 }, suite: [
          A("neutre", "Elle a raison. Je la garde à côté de moi, tout le temps."),
          D("eva", "neutre", "Si elle meurt là-haut, Hauptmann, je perds trente mille hommes en une nuit. Ils rentreront chez eux. Vous comprenez ce que vous me demandez."),
          A("neutre", "Oui."),
          D("eva", "neutre", "Bien. Alors elle ne mourra pas.")
        ] },
        { t: "« Elle reste en bas. C'est trop important. »", tag: "Elle reste", effets: { fn: et(m(1), e => { K(e).alexMonte = false; }), alexandra: -2 }, suite: [
          A("neutre", "Elle reste en bas. Elle commande ceux qui attaqueront les murs quand on sera dans le cirque. Il faut quelqu'un pour ça."),
          N("Alexandra ne proteste pas. Elle a vu, à la façon dont Adelheid a répondu sans la regarder, que ce n'était pas une discussion."),
          D("eva", "neutre", "Bien.")
        ] }
      ])
    ]),
    SI(e => K(e).loup !== "neve", [
      D("eva", "neutre", "Les Hilfswillige attaqueront le premier mur après-demain, à six heures. Mes obusiers tireront de cinq heures à six heures moins deux. Pas une minute de plus : je n'ai pas d'obus pour une minute de plus. Brauer survolera l'éperon et marquera les machines à la fumée pour les obusiers."),
      D("eva", "neutre", e => majV(e) + " choisira les régiments. Je lui conseille de commencer par ceux qui lui obéissent le moins."),
      N("Alexandra se lève. Elle salue la Direktorin d'une inclinaison de la tête, exacte, au centimètre, et elle sort."),
      SORT("alexandra")
    ]),
    SORT("pilote"), SORT("karl"), SORT("eva"),
    SI(e => K(e).loup === "neve", [ALLER("c15r_neve")], [ALLER("c15r_murs")])
  ]);

  // ----- Le névé : la nuit du 27 au 28 mai
  LC.scene("c15r_neve", { acte: 76, titre: "Le Névé", lieu: "defile-loup", nomLieu: "Le névé du Loup, la nuit du 27 mai", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true }, [
    N("Trois cent douze hommes. Les pionniers de Karl, deux sections de la colonne, et cent montagnards de la Haute-Valdris et des seigneuries de l'est, des chasseurs de chamois, des contrebandiers, deux guides qui ont fait la route du sel quand ils étaient jeunes. Ils ont des crampons de forgeron attachés aux bottes avec des lanières de cuir, et les Allemands ont enroulé des chiffons autour de leurs gamelles pour qu'elles ne cognent pas."),
    N("Il fait moins huit degrés. Il n'y a pas de lune. On ne voit que la neige, un peu plus claire que le ciel, et le dos de l'homme qui marche devant."),
    SI(e => K(e).alexMonte, [
      ENTRE("alexandra", "neutre"),
      N("Alexandra marche juste devant Adelheid. Elle a laissé sa cape, son étendard, tout ce qui la distingue. Elle porte une veste de chasseur de la Haute-Valdris, trop grande, et un bonnet de laine. Elle tombe deux fois dans la première heure. Elle se relève sans attendre qu'on l'aide.")
    ]),
    N("À une heure du matin, ils sont aux deux tiers de la pente. Le guide de tête lève le poing. Tout le monde s'arrête. Personne ne respire."),
    N("Il y a de la lumière à cent mètres au-dessus d'eux. Pas un feu. Une braise, dans un trou de neige, que quelqu'un vient de souffler pour se réchauffer les mains, et qui s'est ravivée une seconde."),
    D("karl", "neutre", "(à voix basse) Guetteurs. Trois, quatre. Peut-être plus, plus haut. Si l'un d'eux sonne, on a trois cents hommes sur un névé en pente, éclairés par les fusées des Targaiens, sous des machines de jet. Je n'ai pas besoin de vous faire un dessin."),
    CHOIX([
      { t: "Envoyer les montagnards. Au couteau. Sans un bruit.", tag: "Les couteaux", si: e => e.traits.discipline >= 11 || K(e).alexMonte, effets: { fn: e => { K(e).guetteurs = "couteaux"; } }, suite: [
        N("Huit montagnards montent sans crampons, en chaussettes de laine, à quatre pattes. Ils mettent vingt minutes à faire cent mètres. Puis la braise s'éteint, et quelque chose glisse sur la neige, et s'arrête."),
        N("Le guide redescend. Il montre quatre doigts, puis il fait le geste de quelqu'un qui dort."),
        SI(e => K(e).alexMonte, [N("Alexandra a vu le geste. Elle reste immobile un moment, puis elle reprend la marche. Elle ne pose aucune question.")])
      ] },
      { t: "Contourner largement par la droite, quitte à perdre une heure.", tag: "Contourner", effets: { fn: e => { K(e).guetteurs = "contourne"; } }, suite: [
        N("Ils obliquent vers la droite, vers les rochers, là où la pente est plus raide et la neige plus dure. Ils perdent une heure et dix minutes. Un pionnier de Karl glisse, part sur le dos, et ne s'arrête qu'au bout de soixante mètres contre un rocher, avec un bruit sourd. Personne ne sonne."),
        N("Il a la jambe cassée. On le laisse là, avec une couverture et un pistolet. On le reprendra au retour, s'il y a un retour.")
      ] },
      { t: "Avancer droit, vite, et tirer les premiers si on est vus.", tag: "Foncer", effets: { fn: e => { K(e).guetteurs = "fonce"; } }, suite: [
        N("Ils avancent droit sur la braise. À trente mètres, quelqu'un les voit."),
        EFFET("cri"),
        N("Un cor sonne. Deux notes graves, longues, qui font le tour du cirque et reviennent en écho. Puis un deuxième cor, plus haut, et un troisième, de l'autre côté du défilé.")
      ] }
    ], { minuteur: 12 }),
    SI(e => K(e).guetteurs === "fonce" || (K(e).guetteurs === "contourne" && e.traits.lucidite < 11), [
      SI(e => K(e).guetteurs === "contourne", [
        N("À trois heures, au moment de franchir la crête, un guetteur qu'ils n'avaient pas vu, posté plus haut que les autres, les aperçoit. Il sonne.")
      ]),
      EFFET("alarme"),
      N("En dix minutes, le cirque s'allume. Des fusées de résine, des feux qu'on rallume, des torches. Les machines de jet de l'éperon se tournent vers le névé. Le premier bloc de pierre arrive en grondant dans la pente, rebondit, passe à vingt mètres et emporte deux montagnards dans le noir."),
      EFFET("chute"),
      N("Il n'y a plus de discrétion à garder. Il y a deux cent soixante mètres de neige à descendre jusqu'au cirque, et en bas, des cavaliers qui sellent leurs chevaux."),
      SI(e => K(e).alexMonte, [
        N("Un bloc arrive droit sur elles. Adelheid le voit au dernier moment, une masse noire qui saute sur la neige. Elle attrape Alexandra par le col de sa veste trop grande et se jette sur la gauche. Elles roulent ensemble dans la pente, sur quinze, vingt mètres, et s'arrêtent dans un creux de neige molle, emmêlées, l'une sur l'autre."),
        EFFET("secousse"),
        N("Le bloc passe à l'endroit où elles étaient, et continue. Alexandra a de la neige dans la bouche. Elle crache, elle rit, un rire bref, nerveux, qu'elle ne contrôle pas, et elle se relève."),
        D("alexandra", "neutre", e => "Mon épée. " + Appel(e) + ", j'ai perdu mon épée."),
        A("neutre", "Prends la mienne. Moi, j'ai un pistolet."),
        EFFETS({ alexandra: 2 })
      ]),
      N("Ils descendent en courant, en glissant, en tombant. Au pied du névé, les MG34 se mettent en batterie sur un replat. Les cavaliers targaiens arrivent du fond du cirque. Il fait encore nuit."),
      EFFET("rafale"),
      N("Ils tiennent le replat pendant quarante minutes. Les cavaliers chargent quatre fois. À la quatrième, les pots à feu arrivent jusqu'aux mitrailleuses. Puis, à cinq heures moins le quart, on entend le moteur."),
      EFFET("avion:pique"),
      N("Brauer passe au-dessus du cirque à cinquante mètres, plein gaz, et tire avec ses deux mitrailleuses de capot dans les chevaux. Puis il revient, et il repasse. Les cavaliers ne chargent plus. Ils regardent en l'air."),
      EFFETS({ fn: et(perte(31), perteA(46), m(-1)) }),
      EFFETS({ fn: e => { K(e).neveBilan = "dur"; } })
    ], [
      N("À trois heures dix, ils sont sur la crête. En dessous, le cirque, avec des centaines de feux presque éteints, des tentes, des chevaux qui dorment debout. Le troisième mur, de dos, avec ses sentinelles qui regardent vers la route."),
      N("Ils descendent lentement, dans le noir, en file. À quatre heures et demie, ils sont en position sur un éperon rocheux à deux cents mètres derrière le troisième mur. Les MG34 en batterie. Les montagnards derrière les rochers, les arbalètes armées. Personne ne les a vus."),
      SI(e => K(e).alexMonte, [
        N("Alexandra est accroupie à côté d'Adelheid, derrière un rocher. Elle tremble. De froid, probablement. Elle a les lèvres bleues. Elle regarde le cirque qui commence à grisailler, les feux, les chevaux, les hommes qui dorment enroulés dans leur feutre."),
        D("alexandra", "neutre", "(très bas) Ils ont des enfants, là-bas. Regarde. Les tentes du fond."),
        A("neutre", "(très bas) Je sais."),
        D("alexandra", "neutre", "(très bas) Dans le registre, j'ai noté qu'à Pierrelaine, ils ont tué les enfants aussi. Je les avais comptés. Quarante et un."),
        N("Elle ne dit rien d'autre.")
      ]),
      N("À quatre heures quarante-cinq exactement, le bourdonnement arrive du nord."),
      EFFET("avion"),
      N("Tout le cirque se réveille et lève la tête. Au même moment, en bas, devant le premier mur, les douze obusiers de la Direktorin ouvrent le feu."),
      EFFET("explosion"), EFFET("secousse"),
      A("neutre", "Feuer."),
      EFFET("rafale"),
      N("Les MG34 prennent le troisième mur par derrière, en enfilade, sur toute sa longueur. Les sentinelles tombent sans comprendre d'où ça vient. Les montagnards descendent dans le cirque et ouvrent le portail du mur de l'intérieur."),
      EFFETS({ fn: et(perte(6), perteA(14), m(1)) }),
      EFFETS({ fn: e => { K(e).neveBilan = "propre"; } })
    ]),
    // la charge du cirque : danger direct, et la discipline d'Alexandra si elle est là
    N("Ce qui reste des cavaliers, peut-être huit cents, se regroupe au fond du cirque, autour d'un homme en armure de cuir rouge sur un cheval blanc. Ils chargent vers l'éperon. C'est la seule direction où ils ont encore une chance de sortir."),
    EFFET("chevaux"),
    SI(e => K(e).alexMonte, [
      N("La charge arrive sur le côté de l'éperon où sont les montagnards d'Argoos. Les montagnards sont des chasseurs de chamois. Ils n'ont jamais tenu une ligne de leur vie. Ils voient huit cents chevaux arriver sur eux et commencent à reculer, un pas, puis deux."),
      SI(e => e.traits.discipline >= 12 || e.traits.empathie >= 14, [
        N(e => "Alexandra se lève. Elle monte sur le rocher, " + (K(e).neveBilan === "dur" ? "l'épée d'Adelheid" : "son épée") + " à la main, en pleine vue, et elle appelle les montagnards par leurs villages. Pas par leurs noms : elle ne les connaît pas. Par leurs villages. « Hautecombe ! Saint-Aulde ! Le Roc ! Avec moi ! »"),
        N("Les montagnards s'arrêtent. Ils reviennent. Ils tirent leurs carreaux d'arbalète dans les chevaux de tête à vingt mètres, et les chevaux de tête tombent, et ceux qui suivent tombent dessus."),
        EFFETS({ fn: r(3), alexandra: 1 }),
        N("Un cavalier passe quand même. Il arrive sur le rocher où est Alexandra, le sabre haut. Adelheid tire. Deux fois. Le cavalier tombe aux pieds d'Alexandra. Son cheval continue sans lui et saute par-dessus le rocher."),
        EFFET("tir")
      ], [
        N("Alexandra se lève et crie quelque chose. Personne ne l'entend dans le bruit. Les montagnards reculent encore, puis se mettent à courir vers les rochers du haut."),
        N("La charge arrive sur l'éperon. Adelheid jette Alexandra derrière un rocher et vide son chargeur dans les chevaux qui passent. Un sabot frappe le rocher à côté de sa tête. Les MG34, sur la droite, tirent à bout portant, et la charge se brise sur l'éperon, mais elle a coûté vingt-trois montagnards."),
        EFFET("rafale"),
        EFFETS({ fn: perteA(23) })
      ])
    ], [
      N("La charge arrive sur l'éperon. Les MG34 tirent à bout portant. Adelheid est au milieu des mitrailleurs, le pistolet à la main, et elle tire, elle aussi, sur des chevaux qui sont à dix mètres, puis à cinq. Un pot à feu éclate sur le rocher à sa gauche. Elle ne l'entend pas. Elle le voit seulement : un éclair blanc, et le mitrailleur qui était là n'y est plus."),
      EFFET("explosion"), EFFET("secousse"),
      EFFETS({ fn: perte(2) })
    ]),
    N("À six heures, il fait jour. Le premier mur a été pris à cinq heures et demie par la Kampfgruppe, le deuxième à six heures moins dix. Le troisième est à eux depuis le début. Il n'y a plus de défilé du Loup. Il y a une route, avec des morts dessus."),
    N("L'homme à l'armure de cuir rouge est retrouvé sous son cheval blanc, au pied de l'éperon. Ce n'est pas l'empereur des Targaiens. C'est son neveu. L'empereur est à Haut-Targ, à quarante kilomètres."),
    SI(e => K(e).alexMonte, [SORT("alexandra")]),
    ALLER("c15r_apres_loup")
  ]);

  // ----- Les murs : les Hilfswillige à l'assaut
  LC.scene("c15r_murs", { acte: 76, titre: "Les Murs", lieu: "defile-loup", nomLieu: "Le défilé du Loup, le 28 mai, six heures", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("À cinq heures, les douze obusiers ouvrent le feu sur le premier mur et sur l'éperon. Pendant cinquante-huit minutes, ils tirent un obus toutes les vingt secondes, chacun. Le premier mur s'effondre sur la moitié de sa longueur. Sur l'éperon, une machine de jet bascule dans le vide, avec ses servants."),
    EFFET("explosion"), EFFET("secousse"),
    N("À six heures moins deux, ils s'arrêtent. Le silence qui suit est si épais que tout le monde l'entend."),
    N("À six heures, les Caldenais partent à l'assaut. Quatre mille hommes, avec des échelles et des fascines, dans un défilé de trois mètres de large entre deux pentes d'éboulis. Ils courent sur trois cents mètres. Les Targaiens se relèvent derrière ce qui reste du mur."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra est au deuxième rang de la deuxième vague, à cheval. Elle n'a pas demandé la permission à la Direktorin. Elle l'a annoncée à Adelheid à quatre heures du matin, à la lampe, en mettant ses gants."),
    D("alexandra", "neutre", e => "Si j'envoie des hommes sur ces murs, je vais avec eux. C'est la seule chose que je peux leur donner, " + appel(e) + ". Le reste, c'est la Colonie qui le leur donne."),
    CHOIX([
      { t: "Monter avec elle, à pied, avec le groupe de mitrailleuses de la colonne.", tag: "Avec elle", effets: { fn: et(r(2), e => { K(e).murs = "avec"; }), alexandra: 2 }, suite: [
        N("Adelheid prend deux équipes de MG34 de la colonne et marche derrière le cheval d'Alexandra. Les Caldenais les voient passer : une Allemande, dans le défilé, devant les murs. Ils ne disent rien. Ils font de la place.")
      ] },
      { t: "Rester au poste d'observation et diriger le feu des mortiers.", tag: "Les mortiers", effets: { fn: et(m(1), e => { K(e).murs = "mortiers"; }) }, suite: [
        N("Adelheid reste sur le promontoire avec les observateurs, la carte, les jumelles et le téléphone. D'ici, elle voit tout le défilé, comme sur le dessin de Brauer. Elle voit le cheval gris d'Alexandra, au deuxième rang, qui entre dans la fumée.")
      ] }
    ]),
    N("La première vague arrive au mur. Les échelles montent. Les pots à feu tombent sur les échelles. Les Caldenais montent quand même, et tombent, et d'autres montent derrière eux."),
    EFFET("explosion"), EFFET("cri"),
    SI(e => K(e).murs === "mortiers", [
      N("Adelheid règle le tir des mortiers sur le deuxième mur, cent mètres derrière le premier, là où les Targaiens envoient leurs renforts. Chaque coup tombe un peu plus près. Au quatrième, un groupe de cavaliers qui descendait vers le premier mur disparaît dans la fumée. Les renforts n'arrivent plus."),
    ]),
    SI(e => e.traits.discipline >= 13, [
      N("Les Caldenais prennent le premier mur à six heures vingt. Alexandra les fait s'arrêter derrière, se compter, refaire les rangs, pendant que les mortiers tirent sur le deuxième. C'est la seule chose qui compte dans un assaut, et c'est la plus difficile : que des hommes qui viennent de survivre s'arrêtent au lieu de courir. Ils s'arrêtent."),
      N("Le deuxième mur tombe à sept heures. Le troisième à huit heures et demie."),
      EFFETS({ fn: et(perteA(1900), r(2)) })
    ], [
      N("Les Caldenais prennent le premier mur à six heures vingt et continuent sur leur élan, sans s'arrêter, sans se compter, vers le deuxième. Ils arrivent au deuxième mur en désordre, sans échelles. Les cavaliers targaiens sortent par une brèche et les prennent de flanc."),
      N("Il faut trois vagues de plus. Le deuxième mur tombe à huit heures, le troisième à onze heures, quand la Kampfgruppe engage enfin deux chars sur ce qui reste de la route."),
      EFFETS({ fn: et(perteA(3400), m(-1)) })
    ]),
    SI(e => K(e).murs === "avec", [
      N("Au deuxième mur, le cheval d'Alexandra reçoit une flèche dans le poitrail et s'abat. Alexandra roule dans les éboulis et se retrouve à genoux, sans cheval, au pied du mur, avec trois Caldenais morts autour d'elle et des Targaiens au-dessus, sur le mur, qui la voient."),
      N("Ils la reconnaissent. Ils savent qui elle est. L'un d'eux crie quelque chose, et les autres se penchent par-dessus le mur avec leurs pots."),
      CHOIX([
        { t: "Faire tirer les MG sur le haut du mur, même avec des Caldenais sur les échelles.", tag: "Tirer", effets: { fn: et(perteA(3), e => { K(e).mursTir = true; }) }, suite: [
          A("neutre", "Der Mauerkamm! Feuer! Tout le haut du mur!"),
          EFFET("rafale"),
          N("Les deux MG34 balaient le haut du mur. Les Targaiens penchés tombent en arrière avec leurs pots, qui explosent derrière le mur. Trois Caldenais qui montaient à une échelle tombent aussi. Adelheid court jusqu'à Alexandra, la relève par le bras, la tire vers un rocher."),
          D("alexandra", "neutre", "(haletante) Il y avait des nôtres sur les échelles."),
          A("neutre", "Je sais.")
        ] },
        { t: "Courir la chercher, sans attendre les MG.", tag: "Courir", defaut: true, effets: { fn: e => { K(e).mursTir = false; } }, suite: [
          N("Adelheid court. Elle ne sait pas comment elle traverse les quarante mètres. Elle se souviendra plus tard d'un pot à feu qui roule devant ses bottes, éteint, et qu'elle enjambe."),
          EFFET("explosion"),
          N("Un pot éclate derrière elle. Elle sent quelque chose de chaud dans son dos, en haut, sous l'omoplate. Elle attrape Alexandra par le bras et la tire derrière un rocher. Ce n'est qu'en s'asseyant qu'elle sent le sang couler sous sa vareuse. Un clou, enfoncé de deux centimètres."),
          D("alexandra", "neutre", e => appel(e) + ". Ton dos."),
          A("neutre", "Ce n'est rien."),
          N("Ce n'est pas rien, mais ce n'est pas grave. Un infirmier de la colonne le retire le soir avec une pince. Il le lui donne. Elle le garde."),
          EFFETS({ alexandra: 2, fn: e => { K(e).clou = true; } })
        ] }
      ], { minuteur: 7 })
    ]),
    N(e => "À midi, la route du défilé est ouverte. Les Caldenais ont perdu " + (e.traits.discipline >= 13 ? "mille cinq cents" : "trois mille") + " hommes. Les autres régiments, quatre cents. La Kampfgruppe, onze."),
    EFFETS({ fn: perte(11) }),
    D("alexandra", "neutre", "Calden en avait onze mille. Le gouverneur allemand de Calden va me demander combien il en reste. Il ne me demandera pas comment."),
    SORT("alexandra"),
    ALLER("c15r_apres_loup")
  ]);

  LC.scene("c15r_apres_loup", { acte: 76, lieu: "poste-commandement", nomLieu: "Le poste de commandement, le soir du 28 mai", tenue: "colonie", garde: "faible", presents: [] }, [
    ENTRE("eva", "neutre"),
    N("Le soir, la Direktorin dicte son rapport à Berlin dans la ferme sans toit, sous une bâche, avec une lampe tempête. Elle dicte sans notes. Adelheid attend à l'entrée qu'elle ait fini."),
    D("eva", "neutre", e => "…défilé du Loup ouvert le 28 mai à " + (K(e).loup === "neve" ? "six heures" : "midi") + ". Pertes allemandes : " + nb(K(e).pertes) + " depuis le début de la campagne. Pertes des auxiliaires : non significatives pour l'appréciation des opérations. Fin."),
    N("Elle se tourne vers Adelheid."),
    D("eva", "neutre", e => K(e).loup === "neve" ? (K(e).neveBilan === "propre" ? "Trois cents hommes sur un névé, et six morts. C'est le genre de chiffre qu'on cite dans les écoles de guerre. On le citera." : "Ils vous ont vue sur le névé et vous êtes passée quand même. Brauer vous a sauvée. Il me coûte quatre cents litres d'essence par sortie. Je les compte.") : "Les Caldenais ont pris les murs. C'était leur travail. Le gouverneur de Calden m'a demandé si je comptais lui en rendre. Je lui ai dit que je lui rendrai ceux qui auront gagné une terre."),
    D("eva", "neutre", "Haut-Targ, maintenant. Ils ont quarante kilomètres de plateau pour se replier, et ils vont tout brûler sur le chemin. Je veux être devant leurs murs dans dix jours."),
    P(e => "Le Loup est pris. Il reste Haut-Targ. Puis Germie. Puis Romen. Il y a deux mois, il y avait quatre cent quarante-cinq mille hommes contre nous. Ce soir, il en manque peut-être cinq mille. Mais c'est un chiffre qui commence à baisser."),
    SI(e => K(e).loup === "neve" && K(e).alexMonte && K(e).neveBilan === "dur", [
      N("En sortant, Adelheid croise Alexandra, qui attend sous la bâche des transmissions. Elle a toujours l'épée d'Adelheid à la ceinture. Elle la décroche et la lui tend, par la poignée."),
      ENTRE("alexandra", "neutre"),
      D("alexandra", "neutre", "Je l'ai nettoyée."),
      CHOIX([
        { t: "« Garde-la. »", tag: "La garder", effets: { alexandra: 2, fn: e => { K(e).epee = "donnee"; } }, suite: [
          A("neutre", e => rd(e, "Garde-la. La tienne est quelque part dans le névé. Un chasseur de chamois la trouvera dans cent ans et il se demandera ce qu'une épée de reine faisait là.")),
          D("alexandra", "neutre", "Une épée d'officier allemand. À la ceinture de la chienne de Trières."),
          N("Elle la raccroche quand même. Elle la portera jusqu'à la fin de la guerre.")
        ] },
        { t: "La reprendre.", tag: "La reprendre", effets: { fn: e => { K(e).epee = "reprise"; } }, suite: [
          N("Adelheid la reprend. Alexandra la regarde la raccrocher à sa ceinture. Elle hoche la tête, comme si c'était normal, et ça l'est."),
          D("alexandra", "neutre", "Merci de me l'avoir prêtée.")
        ] }
      ]),
      SORT("alexandra")
    ]),
    EFFETS({ fn: col(2500) }),
    N(e => "Dans la semaine qui suit, deux mille cinq cents hommes arrivent du nord, à pied, par la route de Trières : des compagnies franches de la côte, des fils cadets sans terre, des mercenaires qui ont attendu de voir de quel côté tombaient les premiers dés. Ils demandent à servir sous " + reine(e) + " de " + pays(e) + ". Pas sous la Colonie. Sous elle."),
    SORT("eva"),
    ALLER("c15r_hauttarg")
  ]);
})();
