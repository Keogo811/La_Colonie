/* Chapitre XII — acte 53 : le deuxième jour. Les pavois roulants, les tonneaux de pétrole, la nuit, la radio, les lettres de Ferrand. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, ducMort, vivant, chef, Chef, A_, B, sc, mu, mo, et, mourir, estOuvert, genie, perte } = LC.c12;

  LC.scene("c12r_tonneaux", { acte: 53, titre: "Les Tonneaux", lieu: "colline-bataille", nomLieu: "Le 8 avril, à l'aube", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("À l'aube du 8, il y a dans le pré des choses qui n'y étaient pas la veille. Des sortes de murs en planches, hauts comme deux hommes, montés sur des roues de charrette. Une trentaine, alignés à six cents mètres du barbelé."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Des pavois. Ils ont démonté des granges toute la nuit. Les planches font trois doigts d'épaisseur, en chêne. Ça arrête une flèche. Une balle de mitrailleuse, pas toujours, mais ils ne le savent pas encore."),
    N("Les pavois se mettent en mouvement à sept heures, poussés de l'intérieur. Ils avancent lentement, en ligne, comme une haie qui marcherait. Derrière chacun, on devine trente ou quarante hommes courbés."),
    EFFET("tir"),
    N("Les mitrailleuses tirent. Les balles traversent le chêne, pas toujours. Sur chaque pavois, il y a des trous, puis des cris derrière, puis il continue d'avancer, plus lentement, parce que d'autres ont pris la place de ceux qui poussaient."),
    P("Ferrand a perdu deux mille hommes hier et il a trouvé une parade en une nuit. Avec des granges."),
    N("À quatre cents mètres, les pavois s'arrêtent. Pendant un moment, il ne se passe rien. Puis, entre deux pavois, quatre hommes sortent en courant. Ils portent un tonneau sur un brancard."),
    ENTRE("haas", "neutre"),
    D("haas", "neutre", "Mon lieutenant, ce qu'ils portent, là, à quatre ! Ça goutte noir sur l'herbe. C'est notre huile !"),
    N("Il y a plusieurs mois, Germie a récupéré du pétrole brut dans les suintements au-dessus de Varenne. Personne ne sait comment ils ont appris pour le reste : la poudre dans un tonneau, la mèche, le feu. Peut-être Anselme, peut-être un pionnier trop bavard dans une auberge. Ils ont fait ce qu'ils ont pu avec ce qu'ils avaient."),
    N("Il y a six porteurs de tonneaux. Puis dix. Ils courent vers le barbelé et les casemates de flanc, là où le fossé est le moins profond."),
    D("karl", "colereFroide", "S'ils arrivent à la casemate nord avec ça, elle flambe avec les huit hommes dedans."),
    CHOIX([
      { t: "« Les tonneaux ! Visez les tonneaux en priorité ! Tout le reste peut attendre ! »", tag: "Les tonneaux", effets: { traits: { lucidite: 0.5, discipline: 0.5 }, fn: et(sc(2), mu(-0.5), e => { B(e).tonneaux = "vises"; }) }, suite: [
        A("colere", "Les tonneaux ! Toutes les pièces, sur les porteurs de tonneaux ! Laissez les pavois, ils n'iront nulle part sans eux !"),
        N("L'ordre court le long de la tranchée en trois secondes. Les deux mitrailleuses pivotent ensemble."),
        EFFET("rafale"), EFFET("explosion"), EFFET("feuPrise"),
        N("Le premier tonneau prend une balle à cent cinquante mètres. Il n'explose pas tout de suite. Le pétrole coule sur les porteurs, la mèche est déjà allumée. Puis ça prend."),
        N("Les quatre porteurs courent encore une dizaine de mètres en flammes, dans quatre directions différentes. Le deuxième brancard leur rentre dedans, et son tonneau explose aussi. Il reste dans le pré un cercle d'herbe noire de vingt mètres, avec des choses au milieu qu'il vaut mieux ne pas regarder trop longtemps."),
        EFFET("mort"),
        N("Sur les dix tonneaux, deux arrivent jusqu'au barbelé. L'un d'eux saute en arrachant trente mètres de fil et un piquet de béton. L'autre ne saute pas du tout : la mèche s'est éteinte dans l'herbe mouillée."),
        N("Les pavois les plus proches ont pris feu avec le pétrole. Les hommes qui étaient derrière sortent d'un coup, à découvert. Les mitrailleuses font le reste.")
      ] },
      { t: "« Laissez-les venir jusqu'au fossé. Personne ne tire avant. Les tonneaux sauteront chez eux, au milieu des leurs. »", tag: "Laisser venir", effets: { colonie: 1, traits: { lucidite: -0.5 }, fn: et(e => { B(e).tonneaux = "attendus"; }) }, suite: [
        A("neutre", "Personne ne tire avant le fossé. Quand ils arriveront au bord, il y aura trois cents hommes derrière eux, tassés. Les tonneaux leur sauteront dessus."),
        D("karl", "neutre", "C'est joli, sur une carte, Stein."),
        N("Ça marche à moitié. Quand les porteurs arrivent au fossé, les mitrailleuses ouvrent le feu et trois tonneaux sautent comme prévu, au milieu de la piétaille qui suivait."),
        EFFET("explosion"), EFFET("explosion"), EFFET("feuPrise"),
        N("Mais le quatrième tonneau, on n'a pas tiré dessus à temps. Il roule dans le fossé au pied de la casemate nord. La mèche fait encore deux mètres. Elle brûle."),
        EFFET("explosion"), EFFET("secousse"),
        N("Le pétrole entre par la meurtrière. Quatre servants sortent en flammes par l'arrière de la casemate. On les roule dans la boue. Deux survivent, mais ils ne verront plus jamais d'un œil. Les deux autres meurent à l'infirmerie avant midi, sans avoir repris connaissance."),
        EFFET("mort"),
        N("La casemate nord brûle jusqu'au soir. On ne peut pas sauver la mitrailleuse."),
        EFFETS({ fn: et(sc(-1), mo(-1), mu(-0.5), perte(2, 2)) })
      ] },
      { t: "« Grenades sur les pavois. Haas, prenez six hommes et allez les chercher dans le fossé. »", tag: "Sortie", effets: { colonie: 2, fn: et(sc(1), e => { B(e).tonneaux = "sortie"; }) }, suite: [
        A("neutre", "Haas. Six hommes, des grenades, par la sape du fossé. Vous les prenez sur le flanc, à vingt mètres. Les tonneaux d'abord."),
        D("haas", "neutre", "Zu Befehl."),
        N("Haas sort avec six hommes par la sape. Ils arrivent sur le flanc des porteurs à vingt mètres, comme prévu, et lancent leurs grenades avant que les autres les voient."),
        EFFET("explosion"), EFFET("explosion"), EFFET("feuPrise"),
        N("Trois tonneaux sautent ensemble. Le souffle couche Haas et deux de ses hommes. Le pétrole en feu retombe sur un quatrième, Ziegler, qui avait voulu s'approcher trop près pour bien lancer."),
        N("Ziegler brûle debout. Haas le plaque au sol et l'enroule dans sa propre capote, en se brûlant les mains. Ziegler ne crie pas. Quand on le ramène à la tranchée, il ne respire déjà plus."),
        EFFET("mort"),
        N("Les pavois les plus proches reculent. Ceux qui poussaient ont vu leurs tonneaux sauter, ils n'en veulent plus."),
        EFFETS({ fn: et(mo(1), perte(1, 1)) })
      ] }
    ]),
    N("Vers onze heures, Ferrand fait rentrer ses pavois. Il en reste dix-neuf. On les voit remonter le pré, lentement, et il y a des hommes accrochés derrière qui ne peuvent plus marcher."),
    D("karl", "neutre", e => B(e).tonneaux === "vises" ? "Bonne journée. Il est malin, votre roi. Il va réfléchir encore cette nuit, et c'est ce qui m'inquiète." : "Il est malin, votre roi. Il a des tonneaux et des granges, et demain il aura autre chose. Ce soir, je fais réparer ce qui est réparable."),
    SORT("haas"), SORT("karl"),
    ALLER("c12r_chateau1")
  ]);

  // pendant ce temps, l'escalade du château : Alexandra seule, selon ses traits
  LC.scene("c12r_chateau1", { acte: 53, titre: "Les Échelles", lieu: "muraille-nuit", nomLieu: "Le château, le 8 avril, l'après-midi", tenue: "colonie", garde: "forte", presents: [] }, [
    N("L'après-midi, Ferrand essaie autre chose ailleurs. Deux mille hommes de sa seconde colonne sortent de la vallée de la Sorne et montent au château avec les échelles neuves."),
    N("Adelheid les voit partir depuis le gisement, à quatre kilomètres, sans pouvoir rien faire. La radio du château crache par intermittence. L'opérateur que Karl y a laissé décrit ce qu'il voit, en allemand, à un rythme de commentateur sportif."),
    EFFET("radio"),
    V("Le poste du château", "…ils sont au pied du mur ouest, trente échelles, quarante peut-être. La duchesse est sur le mur. Elle n'a pas de casque. Elle…"),
    SI(e => A_(e).D === 2, [
      V("Le poste du château", "Elle a fait attendre. Personne n'a tiré avant que les échelles soient posées. Maintenant, ils renversent les échelles avec des fourches, toutes en même temps, au sifflet. Elle a un sifflet ! C'est notre sifflet, un sifflet de la Colonie !"),
      N("Les échelles basculent l'une après l'autre en arrière, chargées d'hommes, et tombent sur ceux qui attendaient en bas. Les fosses au pied du mur ont été creusées en mars, et garnies de pieux. Alexandra s'en souvenait. Ceux de Germie, non."),
      EFFETS({ fn: sc(2) })
    ]),
    SI(e => A_(e).D === 1, [
      V("Le poste du château", "Ils sont sur le mur, à la tour ronde ! Une vingtaine… Les gens de la levée reculent… Non. La duchesse y va. Elle y va elle-même, avec ses gardes."),
      N("Le combat sur la tour ronde dure un quart d'heure. Alexandra n'a jamais tenu une épée pour de bon. Elle tient la sienne à deux mains, et elle ne frappe pas, elle pousse. Les hommes de la levée la voient faire et reviennent."),
      EFFET("epee"),
      N("Les vingt hommes de Germie sont jetés du haut du mur, un par un. Le dernier s'accroche aux créneaux. Quelqu'un lui écrase les doigts avec une pierre. On l'entend tomber."),
      EFFETS({ fn: sc(1) })
    ]),
    SI(e => A_(e).D === 0, [
      V("Le poste du château", "Ils sont dans la cour basse ! La levée a cédé au mur ouest, ils sont trop… ils ouvrent la poterne…"),
      N("Pendant vingt minutes, la radio ne dit plus rien. Puis elle revient. Le capitaine et les gardes de la duchesse ont repris la cour basse à la hache, en refermant la poterne. Ceux qui étaient entrés n'ont pas pu ressortir."),
      N("Quatre-vingts morts dans la cour basse, la moitié sont des gens du château. On ne fait pas de prisonniers dans un endroit aussi petit."),
      EFFETS({ fn: sc(-1) })
    ]),
    SI(e => d(e).prepArmes === "quarante" || d(e).prepArmes === "garde", [
      N(e => d(e).prepArmes === "quarante" ? "Les quarante fusils donnés à la levée ont tiré au bon moment. Les hommes de la levée ne savent pas viser, mais à vingt mètres, ça n'a presque pas d'importance." : "Les fusils de la garde ont tiré depuis la tour d'angle, de flanc, pendant toute l'escalade. Les échelles qu'ils voyaient en enfilade, personne n'est arrivé en haut.")
    ]),
    SI(e => d(e).prepChar === "chateau" && !B(e).charEst, [
      N("Le char sort par la porte principale à la fin de l'assaut et longe le pied du mur. Les gens de Germie qui sont encore dans les fosses n'ont nulle part où aller. Le char n'arrête pas la mitrailleuse de caisse avant d'avoir fait tout le tour."),
      EFFET("moteur"), EFFET("rafale"),
      EFFETS({ fn: sc(1) })
    ]),
    V("Le poste du château", e => "Fin de l'assaut. La duchesse fait dire au gisement : « Le château tient. " + (A_(e).E >= 1 ? "Je sais combien des miens sont tombés. Je vous enverrai les noms. »" : "Les pertes ne vous regardent pas. »")),
    ALLER("c12r_nuit2")
  ]);

  LC.scene("c12r_nuit2", { acte: 53, titre: "La Deuxième Nuit", lieu: "station-radio", nomLieu: "La nuit du 8 au 9 avril", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("La nuit du 8, il pleut. On entend la radio de Trières dans toutes les casemates qui ont un poste, et dans celles qui n'en ont pas, quelqu'un a fait passer un fil."),
    EFFET("radio"),
    V("Radio Trières", "…le chœur des pionniers de Brandebourg. « Wir bauen, wir halten. » Nous bâtissons, nous tenons."),
    N("C'est une chanson pour les pionniers, écrite en vitesse à Trières il y a trois ans, quand on coulait les premières fondations. Les pionniers du gisement la connaissent tous. Ils la chantent faux, toute la nuit, par petits groupes."),
    V("Radio Trières", "Message de la Chancellerie du Reich aux soldats de la Colonie, lu par la Direction. « Soldats. Berlin sait ce que vous endurez. Berlin sait aussi que vous ne céderez pas. Une nation qui a franchi un portail entre deux mondes ne recule pas devant des chevaux. »"),
    N("Vers minuit, l'opérateur a une idée. Il a un haut-parleur de chantier, qui servait pour les équipes de nuit du forage, et assez de fil pour le poser sur la crête du gisement, face au camp de Germie."),
    CHOIX([
      { t: "Mettre la radio de Trières à plein volume sur le camp de Germie. Les chœurs, les tambours, toute la nuit.", tag: "Les chants", effets: { colonie: 2, fn: et(sc(1), mo(1), e => { B(e).hautParleur = "chants"; }) }, suite: [
        A("neutre", "Mettez Trières. Fort. Toute la nuit."),
        EFFET("radio"),
        N("Le chœur d'hommes descend dans la vallée et remonte jusqu'aux feux de Germie, déformé par le haut-parleur, énorme. On n'a jamais entendu de chœur de cette taille dans ce pays. Les tambours de marche résonnent sur les falaises du col."),
        N("Dans le camp de Germie, les chiens aboient jusqu'à l'aube. Au matin, les éclaireurs du capitaine rapportent que trois compagnies de Reyon se sont débandées pendant la nuit. Certains ont dit que c'était le diable qui chantait sous la terre.")
      ] },
      { t: "Leur parler dans leur langue. Ceux qui jettent leur pique et passent la rivière à l'aube auront du pain et la vie.", tag: "Leur parler", effets: { traits: { lucidite: 0.5, empathie: 0.5 }, fn: et(sc(1), e => { B(e).hautParleur = "appel"; }) }, suite: [
        A("neutre", "Donnez-moi le micro."),
        A("neutre", "Gens de Reyon. Ferrand vous a fait marcher sur le barbelé hier, et sur nos mitrailleuses ce matin. Demain, il recommencera. Celui qui jette sa pique et passe la Sorne à l'aube, la main levée, aura du pain, et sa vie."),
        A("neutre", "Ferrand a pris Reyon il y a deux ans. Il vous doit encore votre solde de l'été dernier. Nous, nous payons ce que nous promettons."),
        N("À l'aube, il en passe soixante-dix. On leur donne du pain, comme promis. Ils racontent que dans leur compagnie, il y en avait deux cents qui voulaient passer, et que les sergents ont pendu les quatre premiers à un chêne devant tout le monde."),
        P("Soixante-dix. Et les quatre du chêne. J'ai parlé dans un micro, et quatre hommes sont morts. C'était le marché.")
      ] },
      { t: "Laisser les hommes dormir. Pas de haut-parleur, pas de bruit. On a besoin d'eux reposés demain.", tag: "Dormir", effets: { traits: { discipline: 0.5 }, fn: et(mo(1), e => { B(e).hautParleur = "rien"; }) }, suite: [
        A("neutre", "Non. Coupez la radio dans les casemates à onze heures. Ils dormiront. Demain, je veux qu'ils puissent tenir debout."),
        N("Les hommes protestent un peu, puis ils dorment. La pluie aussi, finit par s'arrêter. Pour la première fois depuis trois nuits, le gisement est silencieux.")
      ] }
    ]),
    ALLER("c12r_lettres")
  ]);

  LC.scene("c12r_lettres", { acte: 53, lieu: "grande-salle", nomLieu: "Le château, la nuit du 8 au 9", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("À deux heures du matin, Adelheid monte au château par le chemin creux, avec Haas et deux hommes. Alexandra l'a fait demander."),
    ENTRE("alexandra", "froide"),
    N("Alexandra est dans la grande salle, seule, à la table du conseil. Elle porte encore le gambison de l'après-midi. Il y a du sang séché sur le bas de sa manche et elle ne s'en est pas aperçue. Devant elle, quatre lettres, avec des sceaux brisés."),
    D("alexandra", "neutre", "Elles sont arrivées ce soir, par un garçon de cuisine qui s'est fait payer en route. Ferrand écrit à quatre de mes barons. Ce sont les mêmes lettres, avec le même nombre de fautes."),
    D("alexandra", "neutre", "Il leur promet de garder leurs fiefs, s'ils ouvrent la poterne du nord demain, au signal. Il leur promet aussi ma main, pour son neveu. Il la promet aux quatre."),
    N("Elle a dit ça sans sourire. Elle pose le doigt sur la deuxième lettre."),
    D("alexandra", "neutre", e => "Celle-là était pour le baron de Lusse. Il est venu me l'apporter lui-même, à minuit, sans l'ouvrir. Les trois autres, je les ai fait prendre au garçon. Leurs destinataires ne savent pas que je les ai. " + Appel(e) + ", je te demande ce que tu en ferais, toi."),
    CHOIX([
      { t: "« Les arrêter cette nuit, tous les trois. Pas de procès avant la fin de la bataille. »", tag: "Arrêter", effets: { colonie: 1, alexandra: -1, traits: { discipline: 0.5 }, fn: et(sc(1), e => { B(e).lettres = "arret"; }) }, suite: [
        A("neutre", "Tu les arrêtes cette nuit. Tous les trois. Tu les enfermes à la tour, séparément, et on verra après la bataille. Leurs hommes, tu les mets au milieu de la levée, loin de toute poterne."),
        D("alexandra", "neutre", "Leurs hommes vont savoir pourquoi."),
        A("neutre", "Alors ils sauront que leur baron les vendait pour un fief."),
        N("Alexandra se lève et sort. Une heure plus tard, trois barons sont à la tour. Il n'a fallu tirer qu'une fois, en l'air, dans la chambre du troisième.")
      ] },
      { t: "« Ne rien faire. Garder la poterne avec des gens de confiance. Les laisser donner le signal, et attendre Germie derrière. »", tag: "Le piège", effets: { colonie: 2, traits: { lucidite: 1 }, fn: et(sc(2), e => { B(e).lettres = "piege"; }) }, si: e => A_(e).L >= 1 || e.traits.lucidite >= 12, suite: [
        A("neutre", "Tu ne fais rien. Ils croient que leurs lettres ne sont pas arrivées ou qu'elles sont arrivées sans problème. Tu mets ta garde à la poterne du nord, et le capitaine derrière, avec deux cents piques."),
        A("neutre", "Demain, quand ils donneront le signal, Ferrand enverra ses meilleurs hommes, et dans un couloir où ils seront trois de front."),
        N("Alexandra réfléchit. Elle reprend la lettre du baron de Lusse et la relit en entier, lentement."),
        D("alexandra", "neutre", "Et Lusse ?"),
        A("neutre", "Lusse, tu le mets à la poterne avec le capitaine. Il l'a mérité.")
      ] },
      { t: "« Ça te regarde. C'est ton duché, tes barons, ton conseil. Je te fais confiance. »", tag: "Sa décision", effets: { alexandra: 3, traits: { empathie: 0.5 }, fn: e => { B(e).lettres = "alexandra"; B(e).s += A_(e).L; } }, suite: [
        A("neutre", "Ce sont tes barons. Tu les connais depuis que tu es née. Moi, je les vois au conseil depuis sept ans, ce n'est pas la même chose. Décide, toi."),
        N("Alexandra la regarde un moment, comme si elle attendait autre chose. Puis elle rassemble les lettres en tas, et tapote le tas sur la table pour aligner les bords."),
        SI(e => A_(e).L >= 1, [
          D("alexandra", "neutre", "Alors je ferai ce que mon père aurait fait s'il avait été plus intelligent. Je les invite tous les trois à souper ce soir, à ma table. Ils ne quitteront pas ma vue avant la fin de la bataille. Et ils ne sauront jamais pourquoi.")
        ], [
          D("alexandra", "neutre", "Je les ferai pendre demain, devant leurs hommes, et je lirai les lettres à voix haute avant.")
        ])
      ] }
    ]),
    SI(e => vivant(e) && d(e).romLicht >= 1, [
      N("En sortant, Adelheid remarque sur la table, sous les lettres, un morceau de papier plié en quatre, avec l'écriture de son frère. Alexandra le reprend et le glisse dans sa manche sans rien dire. Adelheid ne demande rien.")
    ]),
    D("alexandra", "neutre", e => "Demain, c'est le dernier jour, n'est-ce pas ? Il n'a plus de pavois, plus de lettres, plus de tonneaux. Il ne lui reste que ses hommes."),
    A("neutre", "Il lui en reste beaucoup."),
    SORT("alexandra"),
    ALLER("c12r_assaut")
  ]);
})();
