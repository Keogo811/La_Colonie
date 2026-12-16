/* Chapitre XII — acte 56 : l'est de Germie. Saint-Lié (le village, l'arbalétrier, le collaborateur, la guérilla), Varenne (la ville, le bourgmestre, Anselme). */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, ducMort, vivant, A_, B, sc, mo, et, mourir, issue, perte, debout, lettres } = LC.c12;
  const cq = n => e => { B(e).conquete += n; };
  const avecAlex = e => B(e).galva === "duche" || B(e).galva === "deux";

  LC.scene("c12r_saintlie", { acte: 56, titre: "Saint-Lié", lieu: "village-sud", nomLieu: "Saint-Lié, en Germie, le 12 avril", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Saint-Lié, c'est quarante feux, une église en pierre avec un clocher carré, un moulin, et une place en terre battue avec un puits. La colonne y entre à midi le 12. Les volets sont fermés. Il y a encore du linge qui sèche sur une haie."),
    N(e => avecAlex(e) ? "Les chevaliers du duché entrent les premiers, au pas, l'étendard déployé. Personne ne sort pour les voir. Un chien les suit en aboyant jusqu'au puits." : "Le camion s'arrête sur la place. Les hommes descendent, le fusil à la main, et regardent les fenêtres. Personne ne sort. Un chien aboie quelque part derrière l'église."),
    ENTRE("cure", "neutre"),
    N("Le curé sort de l'église en premier, une soixantaine d'années, la soutane boutonnée de travers. Il tient ses mains écartées du corps pour montrer qu'il n'a rien dedans."),
    D("cure", "neutre", "Il n'y a ici que des vieux et des femmes. Les hommes sont partis avec le roi, il y a quinze jours. Ils ne sont pas revenus. Je ne sais pas si vous en avez vu."),
    A("neutre", "On en a vu."),
    N("Il comprend et fait un signe de croix, lentement, sans baisser les yeux."),
    EFFET("tir"), EFFET("mort"),
    N("Un carreau d'arbalète arrive du clocher et frappe un soldat de la colonne, Gefreiter Hahn, à la base du cou, au-dessus du col de sa vareuse. Il s'assoit sur la margelle du puits, porte la main au carreau, et tombe en arrière dans le puits avant que quelqu'un l'attrape."),
    N("On l'entend heurter la paroi deux fois, puis l'eau."),
    EFFETS({ fn: perte(1, 0) }),
    SI(e => !d(e).haasMort, [
      ENTRE("haas", "neutre"),
      D("haas", "neutre", "Le clocher ! Un seul, mon lieutenant, il recharge !")
    ], [
      V("Un soldat", "Le clocher ! Il n'y en a qu'un, il recharge !")
    ]),
    D("cure", "neutre", e => "C'est le fils Arnoul. Il a seize ans. Son père est mort " + ({ gue: "au gué", col: "au col" }[d(e).prepGenie] || "dans le pré, devant les puits") + ", avec les autres. Je vous en prie."),
    CHOIX([
      { t: "« Brûlez le clocher. Avec lui dedans. Que tout le village le voie. »", tag: "Le feu", effets: { colonie: 3, traits: { empathie: -1 }, fn: et(cq(-1), e => { B(e).saintlie = "feu"; }) }, suite: [
        A("mepris", "Brûlez le clocher. De la paille contre la porte, et de l'huile du camion."),
        D("cure", "neutre", "C'est la maison de Dieu."),
        A("neutre", "Dieu n'avait qu'à le faire descendre."),
        EFFET("feuPrise"),
        N("La porte du clocher prend en cinq minutes. Le garçon tire encore deux carreaux dans la fumée, puis on ne l'entend plus. La charpente du clocher s'effondre vers quatre heures, avec la cloche. Le son qu'elle fait en tombant, tout le village l'entend, et on l'entend jusqu'à la borne."),
        EFFET("cloche"),
        N("Le soir, Saint-Lié obéit à tout ce qu'on lui demande. Les femmes apportent du pain, des œufs, du lard. Elles posent tout sur la margelle du puits sans regarder personne. Cette nuit-là, trois maisons se vident par l'arrière et leurs habitants partent dans la forêt."),
        P("Le puits est empoisonné, avec Hahn au fond. Il faudra le combler.")
      ] },
      { t: "« Montez le chercher. Je le veux vivant. Il sera pendu sur la place, demain, devant tout le monde. »", tag: "La corde", effets: { colonie: 2, traits: { discipline: 0.5 }, fn: et(cq(1), e => { B(e).saintlie = "corde"; }) }, suite: [
        A("neutre", "Quatre hommes dans le clocher, par l'escalier. Je le veux vivant."),
        N("Ça prend dix minutes. Le garçon tire encore une fois dans l'escalier et blesse un homme à la main. Puis il n'a plus de carreaux. Ils le descendent avec un œil fermé par les coups."),
        N("On le pend le lendemain matin, à la poutre du moulin, devant le village qu'on a fait sortir. Le curé lui tient la main jusqu'à la fin. Le garçon ne dit rien. Il ne pleure pas, il regarde la colonne, un par un, comme pour retenir les visages."),
        EFFET("glas"),
        N("Ensuite, Saint-Lié se tient tranquille. Personne ne sourit, mais tout le monde obéit.")
      ] },
      { t: "Laisser le curé monter. Il redescend avec le garçon ; le garçon aura la vie sauve, il sera prisonnier.", tag: "Le curé", effets: { traits: { empathie: 1 }, fn: et(e => { B(e).conquete += avecAlex(e) ? 2 : 1; B(e).saintlie = "cure"; }) }, suite: [
        A("neutre", "Montez, mon père. Vous avez cinq minutes. Il descend avec vous, il vit. Il ne descend pas, on brûle le clocher."),
        N("Le curé monte. On entend des voix en haut, une voix d'homme âgé, calme, et une voix de garçon qui crie. Puis plus rien. Au bout de sept minutes, ils redescendent ensemble. Le garçon tient encore son arbalète. Le curé la lui prend des mains et la tend à Adelheid par le fût, comme on rend un outil."),
        SI(avecAlex, [
          ENTRE("alexandra", "neutre"),
          D("alexandra", "neutre", "Comment tu t'appelles ?"),
          D("arbaletrier", "neutre", "Jehan Arnoul."),
          D("alexandra", "neutre", e => "Ton père était " + ({ gue: "au gué", col: "au col" }[d(e).prepGenie] || "dans le pré") + ", Jehan. " + (d(e).ducMort12 ? "Le mien est mort au pont de Hautbois. Nous voilà quittes, tous les deux." : d(e).ducMort ? "Le mien est mort aussi. Je n'en ai pas tué un seul de plus pour autant." : "Le mien était à Hautbois. Il est rentré. C'est la seule différence entre nous.") + " Tu vivras, et tu travailleras au château jusqu'à la paix."),
          N("Le village a entendu. Le soir, on vient demander qui il faut nourrir et combien. Deux femmes viennent dire à la duchesse que leurs maris sont au camp de prisonniers, au moulin de Vermillon, et elle leur donne un laissez-passer pour aller les voir."),
          SORT("alexandra")
        ], [
          N("Le village a vu. Le soir, des femmes apportent du pain à la colonne sans qu'on le leur demande. Le curé vient demander qu'on sorte Hahn du puits pour l'enterrer. Il dit qu'il ne sait pas de quelle Église il était, mais que le cimetière en a de toutes sortes.")
        ])
      ] }
    ]),
    SORT("cure"), SORT("haas"),
    // le collaborateur
    LIEU("auberge"),
    N("Le soir, un homme demande à parler à « celle qui commande ». C'est le meunier de Saint-Lié, Thibaut Gros, cinquante ans, gras, les mains pleines de farine. Il entre dans l'auberge son bonnet à la main et ne s'assoit pas."),
    ENTRE("meunier", "neutre"),
    D("meunier", "neutre", e => ({ appel: "J'ai entendu ce que vous avez dit à ceux de Reyon, par le diable qui chante. Que vous payez ce que vous promettez.", chants: "J'ai entendu votre diable qui chante, la nuit, de l'autre côté de la Sorne. Et on dit chez nous que vous payez ce que vous promettez." }[B(e).hautParleur] || "On dit chez nous que vous payez ce que vous promettez. Je suis venu voir si c'est vrai.")),
    D("meunier", "neutre", "Le bailli du roi m'a pris mon moulin il y a quatre ans pour une dette de son frère. Je sais qui dans ce village a caché des arcs et des piques dans le foin. Je sais aussi qui fait passer des messages au bois, la nuit. Je peux vous le dire."),
    D("meunier", "neutre", "Je veux mon moulin. Et que personne ne sache que c'est moi."),
    P("Le premier. Il y en aura d'autres, dans chaque village, avec chaque fois une bonne raison et un moulin."),
    CHOIX([
      { t: "Accepter. Il aura son moulin, et il en saura davantage la semaine prochaine.", tag: "Le moulin", effets: { colonie: 2, traits: { lucidite: 0.5 }, fn: et(cq(2), e => { B(e).collabo = true; }) }, suite: [
        A("neutre", "Vous aurez votre moulin. Vous donnez les noms au sergent, ce soir, pas à moi. Dans huit jours, vous me direz ce qui se dit à Varenne."),
        N("Il donne onze noms. On trouve des arcs dans quatre granges sur onze. Les sept autres, on ne trouve rien. On les arrête quand même, parce qu'il faut bien que la liste serve à quelque chose. Thibaut Gros ne regarde pas quand on les emmène."),
        P("Sept sur onze n'avaient rien. Il réglait aussi ses comptes. Il continuera.")
      ] },
      { t: "L'en faire le maire de Saint-Lié, au nom de la Colonie. Ouvertement.", tag: "Le maire", effets: { colonie: 3, fn: et(cq(1), e => { B(e).collabo = "maire"; }) }, suite: [
        A("neutre", "Vous n'aurez pas seulement votre moulin. Vous serez le maire de Saint-Lié. Demain, devant la place, avec un brassard et un papier signé. Les gens sauront qui commande ici après nous."),
        D("meunier", "neutre", "Ils me tueront."),
        A("neutre", "Pas tant qu'on sera là. Et on est là pour longtemps."),
        N("Le lendemain, Thibaut Gros reçoit son brassard sur la place, aux couleurs de la Colonie, et lit d'une voix blanche une proclamation qu'il ne comprend qu'à moitié. Le village l'écoute en silence. Le soir, quelqu'un a tracé une croix au charbon sur la porte de son moulin."),
        P("Un village qui sait qui le trahit obéit mieux qu'un village qui le soupçonne. Il faudra voir si c'est aussi vrai la deuxième semaine.")
      ] },
      { t: "Refuser. On n'achète pas un homme qui vend ses voisins pour un moulin.", tag: "Refuser", effets: { traits: { empathie: 0.5 }, fn: e => { B(e).collabo = false; } }, suite: [
        A("neutre", "Non. Rentrez chez vous."),
        N("Il remet son bonnet, puis l'enlève encore, et sort sans un mot. Deux nuits plus tard, il fait passer les noms à Alexandra, par un garçon. Elle les garde et ne les transmet pas."),
        EFFETS({ fn: e => { if (avecAlex(e)) B(e).conquete += 1; } })
      ] }
    ]),
    SORT("meunier"),
    // la guérilla
    LIEU("foret"),
    N("Dans la nuit du 13, le camion de ravitaillement tombe dans une embuscade, sur la route entre la borne et Saint-Lié. Un arbre en travers de la route, des pierres, des fourches. Le chauffeur s'en sort en marche arrière. Le soldat qui était à côté de lui a pris un coup de serpe dans le bras à travers la portière."),
    EFFETS({ fn: perte(0, 1) }),
    N("Le matin, on retrouve trois jeunes gens de Saint-Lié couchés dans le fossé, à côté de l'arbre. Le chauffeur a tiré au jugé, en reculant, deux fois. Il ne savait pas qu'il les avait touchés. L'un des trois respire encore."),
    CHOIX([
      { t: "Des otages. Dix hommes de Saint-Lié au moulin de Vermillon. Le prochain arbre sur la route, on en fusille deux.", tag: "Otages", effets: { colonie: 2, traits: { empathie: -0.5, discipline: 0.5 }, fn: et(cq(1), e => { B(e).guerilla = "otages"; }) }, suite: [
        A("neutre", "Dix hommes. Les plus vieux, ceux dont on se souviendra. Au moulin de Vermillon. On fait savoir que s'il y a un autre arbre sur la route, deux d'entre eux ne reviendront pas."),
        N("On les choisit sur la place, devant leurs femmes. Le curé demande à être pris à la place du plus vieux. On le prend en plus."),
        N("Il n'y a plus d'arbre sur la route jusqu'à la paix. Le camion passe dix fois. Les gens de Saint-Lié s'arrêtent de faucher quand il passe, et le regardent sans bouger.")
      ] },
      { t: "Faire soigner le blessé par notre médecin, devant le village. Rendre les deux morts à leurs mères.", tag: "Les mères", effets: { traits: { empathie: 1 }, fn: et(e => { B(e).conquete += avecAlex(e) || B(e).saintlie === "cure" ? 2 : 0; B(e).guerilla = "soins"; }) }, suite: [
        A("neutre", "Le médecin soigne celui qui respire. Sur la place, pas derrière une porte. Les deux autres, on les rend à leurs familles. Personne ne touche aux familles."),
        SI(e => B(e).saintlie === "feu", [
          N("Ça ne sert à rien. Le village a vu brûler son clocher. Les deux mères prennent leurs fils sans un mot pour personne. Trois nuits plus tard, il y a un autre arbre sur la route, plus gros. Cette fois, il y a des arcs derrière."),
          EFFETS({ fn: cq(-1) })
        ], [
          N("Les deux mères viennent chercher leurs fils avec une charrette. L'une d'elles s'arrête devant Adelheid et lui crache aux pieds. L'autre s'arrête aussi, ne fait rien, et regarde longtemps le médecin qui recoud le troisième. Après, il n'y a plus d'arbre sur la route.")
        ])
      ] },
      { t: "Envoyer le meunier et les chevaliers du duché fouiller les bois. Que ce soient des gens d'ici qui s'en chargent.", tag: "Les bois", si: e => !!B(e).collabo || avecAlex(e), effets: { traits: { lucidite: 0.5 }, fn: et(cq(1), e => { B(e).guerilla = "bois"; }) }, suite: [
        A("neutre", "Ce n'est pas à la colonne de courir après des gamins dans les bois. Le meunier sait où ils dorment. Les chevaliers du duché connaissent ce genre de bois depuis l'enfance."),
        N("Les chevaliers reviennent le lendemain soir avec huit garçons attachés à une corde, et trois arcs. Ils en ont tué deux qui se sont défendus. Ce qu'on fait des huit, c'est le duché qui en décide. Pour les gens de Saint-Lié, ce ne sont plus les étrangers qui ont fait ça. Ce sont leurs voisins de l'autre côté de la borne.")
      ] }
    ]),
    ALLER("c12r_varenne")
  ]);

  LC.scene("c12r_varenne", { acte: 56, titre: "Varenne", lieu: "bourg-reyon", nomLieu: "Varenne, le 15 avril", tenue: "colonie", garde: "forte", presents: [] }, [
    N(e => "Varenne a trois mille habitants, des murs de la fin du siècle dernier, une halle, deux couvents et une foire aux draps qui fait vivre la moitié de l'est de Germie. " + (d(e).prepAction === "raid" ? "Les greniers de la ville ont brûlé le mois dernier. Tout le monde sait qui les a brûlés." : "Les greniers sont pleins : Ferrand y avait entassé le fourrage de sa campagne.")),
    SI(e => issue(e) === "deroute", [
      N("Ferrand a laissé quatre mille hommes derrière les murs, avec le sénéchal de l'est, un homme du nom d'Aimery qui n'a jamais perdu une ville. Les portes sont fermées. On voit des arbalètes à tous les créneaux."),
      ENTRE("karl", "neutre"),
      D("karl", "neutre", e => "On n'a pas de quoi faire un siège, Stein. " + lettres(Math.max(debout(e) - 12, 15)).replace(/^./, c => c.toUpperCase()) + " fusils, une fois qu'on a laissé la garde au col et au gisement. La levée, un camion, et ce qui reste du char. S'il tient trois semaines, la levée rentre chez elle et on repart à pied."),
      CHOIX([
        { t: "Leur faire peur. Le haut-parleur, la radio, les tirs de nuit. Qu'ils croient qu'on est mille.", tag: "Le bluff", effets: { traits: { lucidite: 0.5 }, fn: e => { B(e).conquete += B(e).hautParleur === "chants" ? 2 : 1; B(e).varenne = "bluff"; } }, suite: [
          A("neutre", "On a un haut-parleur, une radio, et des fusées. Pendant trois nuits, on les fait vivre comme si on était mille. Le jour, on ne bouge pas."),
          EFFET("radio"), EFFET("rafale"), EFFET("flash"),
          N("Trois nuits de chœurs militaires, de fusées éclairantes et de rafales tirées au hasard dans les toits. La quatrième nuit, une poterne s'ouvre. Ce n'est pas Aimery. Ce sont les drapiers de la ville, qui ont pendu deux sergents du roi au lustre de la halle pour avoir la clé."),
          EFFETS({ fn: e => { B(e).varennePrise = true; } })
        ] },
        { t: "Donner l'assaut. Une nuit, au pétard, sur la porte du marché.", tag: "L'assaut", effets: { colonie: 3, fn: e => { B(e).varenne = "assaut"; if (B(e).s >= 25) { B(e).varennePrise = true; B(e).conquete += 1; perte(6, 9)(e); } else { B(e).conquete -= 1; perte(11, 11)(e); } } }, suite: [
          A("neutre", "La porte du marché. Les pionniers posent la charge à deux heures. La colonne passe avant que la fumée retombe."),
          EFFET("explosion"), EFFET("secousse"), EFFET("rafale"),
          SI(e => B(e).varennePrise, [
            N("La porte saute avec ses deux battants et un morceau de la tour. La colonne entre dans la fumée. On se bat jusqu'au matin dans les rues, de maison en maison. Aimery se rend à l'aube dans la halle, avec six cents hommes. Il demande qu'on n'enchaîne pas ses chevaliers. On les enchaîne."),
            N("Six morts dans la colonne, neuf blessés. Varenne est prise.")
          ], [
            N("La porte saute, mais pas assez. Il reste un battant, et derrière, une barricade de charrettes que personne n'avait vue. La colonne entre à moitié et se fait prendre sous les arbalètes des maisons. On repart à l'aube avec onze morts et autant de blessés. La colonne n'a plus les moyens de recommencer."),
            N("Varenne n'est pas prise. On n'en reparle pas pendant deux jours.")
          ])
        ] },
        { t: "Ne pas insister. On garde Saint-Lié et la vallée, et on négocie sur Varenne.", tag: "Négocier", effets: { traits: { discipline: 0.5 }, fn: e => { B(e).varenne = "attente"; } } }
      ]),
      SORT("karl")
    ], [
      N("Il n'y a plus d'armée à Varenne. Ferrand est parti vers sa capitale avec sa garde. Les portes sont ouvertes. Quand la colonne arrive, le bourgmestre attend sur la route, à cent pas des murs, avec six échevins et les clés de la ville sur un coussin de velours."),
      EFFETS({ fn: e => { B(e).varennePrise = true; } })
    ]),
    SI(e => B(e).varennePrise, [
      ENTRE("bourgmestre", "neutre"),
      D("bourgmestre", "neutre", "Madame. La ville de Varenne n'a pas voulu cette guerre. Elle ne l'a pas votée. Elle n'a pas été consultée. Elle demande qu'on lui garde sa foire, ses chartes, et qu'on ne touche pas aux couvents."),
      D("bourgmestre", "neutre", "Et elle demande aussi, si ce n'est pas trop, qui viendra percevoir ses taxes désormais. Pour qu'elle sache à qui elle les doit."),
      P("Il pose la seule question qui compte pour lui, et il l'a mise à la fin pour qu'elle ait l'air secondaire."),
      CHOIX([
        { t: "« Votre foire, vos chartes, vos couvents. Vos taxes iront au château de Vermillon, en marks, au cours que je fixerai. »", tag: "La main légère", effets: { colonie: 2, alexandra: 2, traits: { lucidite: 0.5 }, fn: et(cq(2), e => { B(e).varenneRegime = "leger"; }) }, suite: [
          A("neutre", "Vous gardez votre foire, vos chartes, vos couvents. Vos taxes, vous les paierez au château de Vermillon. En marks, au cours que je fixerai la semaine prochaine. Vos draps passeront sans péage jusqu'à Trières."),
          N("Le bourgmestre ne répond pas tout de suite. On voit qu'il fait un calcul. Trières, c'est dix fois le marché de la capitale de Ferrand."),
          D("bourgmestre", "neutre", "Varenne remercie Madame."),
          N("Il dit « remercie », pas « se soumet ». Dans sa bouche, ça veut dire plus.")
        ] },
        { t: "« Le grain de vos couvents pour mes hommes, trente otages de vos meilleures familles, et un gouverneur de la Colonie à la halle. »", tag: "La main lourde", effets: { colonie: 4, traits: { empathie: -0.5, discipline: 0.5 }, fn: et(cq(1), e => { B(e).varenneRegime = "lourd"; }) }, suite: [
          A("neutre", "Le grain des couvents, pour mes hommes et pour la vallée de Vermillon que vos soldats ont dévastée. Trente otages, vos fils, pas vos domestiques. Un officier de la Colonie à la halle, qui signera tout ce qui s'y décide."),
          N("Le bourgmestre s'incline très bas, plus bas qu'il n'est nécessaire. Il a perdu la ville et le sait."),
          N("Les trente otages partent pour Vermillon le lendemain sur des charrettes. Leurs mères suivent les charrettes jusqu'à la sortie de la ville. Il y a, cette nuit-là, un incendie dans l'écurie où on avait mis les chevaux de la colonne. On ne sait pas qui l'a allumé. Neuf chevaux brûlent."),
          EFFETS({ fn: e => { B(e).resistance = true; } })
        ] }
      ]),
      SORT("bourgmestre"),
      // Anselme
      ENTRE("marchandGermie", "neutre"),
      SI(e => d(e).prepAction === "anselme", [
        N("Anselme attend dans l'antichambre de la halle, rasé de près, avec un habit neuf. Il a passé le mois de mars à dire à Ferrand ce qu'Adelheid voulait qu'il entende. Ferrand ne l'a jamais su, ou trop tard."),
        D("marchandGermie", "neutre", e => d(e).anselmeDose === "carte" ? "On m'a soupçonné, après la carte. Ils m'ont mis aux fers quinze jours. Je suis sorti quand la ville a ouvert ses portes. Vous me devez quinze jours, Madame." : "Vous m'aviez promis que je ne le regretterais pas. Je viens voir si c'est vrai.")
      ], [
        N("Anselme, le cartographe de Ferrand, qui tenait boutique à Vermillon avant la guerre, attend dans l'antichambre de la halle avec un rouleau de cartes sous le bras. Il a dessiné toutes les routes de l'est de Germie. Il les a vendues au roi pendant vingt ans. Il vient les proposer à quelqu'un d'autre.")
      ]),
      D("marchandGermie", "neutre", "Varenne a cent familles qui ont de l'argent et pas de seigneur. Elles détestent Ferrand depuis qu'il a pris les droits de la foire pour payer Reyon. Il leur faut quelqu'un à qui parler. Quelqu'un qui parle votre langue et la leur."),
      D("marchandGermie", "neutre", "Je peux être cet homme-là. Vous aurez un conseil de la ville qui vous obéira, et des noms, avant que les noms ne fassent de mal."),
      CHOIX([
        { t: "Le nommer prévôt de Varenne. Le premier de nos médiévaux, publiquement.", tag: "Prévôt", effets: { colonie: 3, fn: et(cq(2), e => { B(e).anselme = "prevot"; }) }, suite: [
          A("neutre", "Vous serez prévôt de Varenne. Au nom de la Colonie, avec un sceau et un traitement. Vous me ferez un rapport chaque semaine, en allemand. Apprenez-le."),
          D("marchandGermie", "neutre", "Je le lis déjà. Je l'écrirai."),
          N("Il sort par la grande porte de la halle, pas par celle de l'antichambre. Sur la place, on le voit passer et on se tait. À la fin de la semaine, il y a dix-huit familles de Varenne qui demandent à le voir. Ce n'est pas pour le menacer.")
        ] },
        { t: "Le garder dans l'ombre. Il est utile tant que personne ne sait qu'il est à nous.", tag: "Dans l'ombre", effets: { traits: { lucidite: 0.5 }, fn: et(cq(1), e => { B(e).anselme = "ombre"; }) }, suite: [
          A("neutre", "Personne ne doit savoir. Vous restez cartographe. Vous continuez à voir tout le monde. Vous me dites tout."),
          N("Il hoche la tête avec un peu de déception. Il espérait un titre. Il dit qu'il comprend. C'est peut-être vrai.")
        ] }
      ]),
      SORT("marchandGermie")
    ]),
    SI(e => B(e).resistance && !B(e).collabo, [
      N("Le 18, dans la nuit, un officier de la colonne est égorgé dans une ruelle derrière la halle. On ne trouve personne. On ne trouvera personne. Les drapiers ferment leurs boutiques deux jours de suite, sans raison officielle."),
      EFFETS({ fn: cq(-1) })
    ]),
    ALLER("c12r_paix")
  ]);
})();
