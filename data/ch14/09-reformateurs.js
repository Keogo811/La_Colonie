/* Chapitre XIV — route réformatrice : « Le Portail éteint ». De mars à la fin de mai.
   La coalition entre en Argoos. Romen marche sur Trières par le col, Ferrand sur Vermillon, le gisement et la Ligue.
   Le 9 avril, le portail ne s'ouvre pas : le convoi d'octobre était trop lourd (Rehberg l'avait dit). La Direktorin ne viendra pas,
   pas avant des semaines. La Colonie de Vahl se défend seule, et mal : elle n'a jamais appris à se battre sans quelqu'un au-dessus d'elle.
   Brauer est les yeux de tout le monde, et le seul lien sûr entre Trières et le sud quand la radio se tait. */
(function () {
  const LC = window.LA_COLONIE;
  const { F, f, et, R12, lichtLa, capLa, pal, ligueNom, brauerLa, vol, mort, nb, d, appel, Appel, ducMort } = LC.cR;
  const S = (id, o, l) => LC.scene(id, Object.assign({ tenue: "colonie" }, o), l);
  const debut = e => F(e).ultimatum === "negocier" ? "14 mars" : "1er mars";
  const lichtSud = e => lichtLa(e) && F(e).lichtOu !== "trieres";
  const charLa = e => !(R12(e).intervention === "ligue" && R12(e).reyonSauvee === false);
  const emp = e => e.traits.empathie, dis = e => e.traits.discipline, luc = e => e.traits.lucidite;

  S("c14f_debut", { debutChapitre: 14, acte: 65, titre: "Le Portail éteint", carte: ["Chapitre XIV", "Le Portail éteint"], lieu: "station-radio", nomLieu: e => "Vermillon, la tour est, le " + debut(e), garde: "faible", presents: [] }, [
    // la coalition s'est rassemblée pendant l'hiver : Ferrand, Castel-Aure, les levées de Romen
    EFFETS({ fn: e => { e.drapeaux.colonieFigee = true; e.drapeaux.colonieCachee = true; e.jauges.soupcons = 0; F(e).ennemi += 3; } }),
    N("La radio de Trières appelle à vingt et une heures. Ce n'est pas Vahl, c'est Kessler. Elle lit un texte préparé, d'une voix plate, en s'arrêtant aux virgules, parce que la liaison est mauvaise."),
    V("La Leutnant Kessler, à la radio", "Ordre du Gouverneur à tous les districts. Les forces de la Colonie se regroupent sur deux points : Trières, et le gisement de Vermillon. Les postes isolés, les écoles, les bureaux du cadastre sont évacués sous quarante-huit heures. Le bourg de Vermillon n'est pas défendu. La Ligue de l'Est est informée que la Colonie ne peut pas garantir ses frontières. Fin du texte."),
    V("La Leutnant Kessler, à la radio", "Stein, c'est mon plan. Le Gouverneur l'a signé à six heures. On ne peut pas tout tenir avec six mille hommes. On tient ce qui compte pour Berlin, et on attend le 9 avril."),
    SI(e => F(e).base === "trieres", [N("Brauer est au pré de Vermillon depuis la fin de février. Vahl l'y a envoyé quand les éclaireurs de Romen sont apparus sur les collines du nord : le terrain derrière la caserne est à portée de leurs bombardes. Ses fûts ont suivi sur deux camions.")]),
    N("Adelheid regarde la carte épinglée au mur. Le gisement est à trois kilomètres du château. Entre les deux, il y a le bourg, l'école, le pré de Brauer, et quatre mille personnes."),
    P(e => "Ce qui compte pour Berlin : les puits. Ce qui compte pour Alexandra : tout le reste. " + (R12(e).promesse === "protection" ? "Et c'est moi qui ai promis la protection de la Colonie à la Diète, l'an dernier." : "Et les ducs de la Ligue ont signé parce qu'on leur avait dit que la Colonie tenait ses promesses.")),
    CHOIX([
      { t: "Obéir. Regrouper la garnison au gisement. Prévenir la duchesse.", tag: "Obéir", effets: { alexandra: -6, fn: et(f("def", 2), f("ligue", -3), e => { F(e).plan = "obeir"; }) }, suite: [
        A("neutre", "Bien reçu. Regroupement au gisement sous quarante-huit heures."),
        N("Elle monte prévenir Alexandra elle-même. Alexandra l'écoute debout, sans s'asseoir, et ne pose qu'une question : combien de soldats allemands resteront au château. Aucun."),
        ENTRE("alexandra", "froide"),
        D("alexandra", "froide", "Alors on se défendra avec ce qu'on a. Ce ne sera pas la première fois."),
        D("alexandra", "froide", "Je pars demain pour l'est avec la levée. Le doyen et les ducs ont signé avec moi. Ils ne savent pas encore que Trières ne signe plus. Je préfère qu'ils l'apprennent de quelqu'un qui vient quand même."),
        SORT("alexandra"),
        EFFETS({ fn: e => { F(e).alexSeule = true; } })
      ] },
      { t: "Garder la garnison au château et au bourg. Défendre la Ligue. Le gisement tiendra avec la section de Haas.", tag: "Tenir la Ligue", effets: { alexandra: 4, fn: et(f("ligue", 2), f("def", -1), e => { F(e).plan = "ligue"; }) }, suite: [
        A("neutre", "Kessler, ici Stein. Je garde mes hommes à Vermillon. Le gisement est à trois kilomètres du château, Haas le tient avec sa section. Si on abandonne le bourg, on abandonne la Ligue, et si on abandonne la Ligue, Ferrand a vingt mille hommes de plus. Je le note dans mon rapport. Vous le noterez dans le vôtre."),
        V("La Leutnant Kessler, à la radio", "C'est noté. Le commissaire est à côté de moi. Il l'a noté aussi."),
        N("Le lendemain, la garnison prend position au bourg et au château. La levée d'Alexandra part pour l'est avec quarante soldats allemands, deux mitrailleuses et le Feldwebel Haas, qui confie le gisement à son adjoint en jurant.")
      ] },
      { t: e => charLa(e) ? "Partager : envoyer le char et soixante hommes à Trières, garder le reste à Vermillon avec la levée." : "Partager : envoyer soixante hommes à Trières, garder le reste à Vermillon avec la levée.", tag: "Partager", effets: { alexandra: 1, fn: et(f("def", 1), e => { F(e).plan = "partage"; if (lichtLa(e)) F(e).lichtOu = "trieres"; }) }, suite: [
        A("neutre", e => charLa(e) ? "Kessler, je vous envoie le Panzer et soixante hommes. Le reste reste à Vermillon. Trières a besoin de chars, moi de gens qui connaissent le pays." : "Kessler, je vous envoie soixante hommes. Le reste reste à Vermillon. Trières a besoin de fusils, moi de gens qui connaissent le pays."),
        V("La Leutnant Kessler, à la radio", e => charLa(e) ? "C'est un compromis. Le Gouverneur aime les compromis. Moi, je les compte. Envoyez le char." : "C'est un compromis. Le Gouverneur aime les compromis. Moi, je les compte. Envoyez-les."),
        SI(e => lichtLa(e), [
          ENTRE("licht", "neutre"),
          D("licht", "neutre", "C'est mon char."),
          A("neutre", "Je sais."),
          D("licht", "neutre", "Je pars à quatre heures. Prends soin de la duchesse, Adel. Elle ne prendra soin de personne d'autre qu'elle."),
          N("Il l'embrasse, ce qu'il ne fait plus depuis qu'il a quinze ans. Il sent l'huile et le tabac. Il part à quatre heures."),
          SORT("licht")
        ])
      ] }
    ]),
    ALLER("c14f_ligue")
  ]);

  S("c14f_ligue", { acte: 66, titre: "Le Gué", lieu: "colline-bataille", nomLieu: "L'est, le gué de la Sorne, fin mars", garde: "faible", presents: [], pointReprise: true }, [
    N("L'armée de Ferrand passe la Sorne au gué de Hautbois, puis elle se coupe en deux. Le gros remonte vers le nord, vers Trières, avec Ferrand. Une colonne de sept à huit mille hommes tourne vers l'est, vers les bourgs de la Ligue, sous son connétable. Ferrand ne veut pas se casser les dents sur un château. Il veut d'abord ce qui ne se défend pas."),
    N(e => F(e).alexSeule ? "Alexandra l'attend au second gué, à onze kilomètres en aval, avec sa levée, les hommes des ducs et pas un Allemand. Adelheid la rejoint quand même, la deuxième nuit, à cheval, avec Haas et quatre hommes. Sans ordre. Ça fait six Allemands." : "Alexandra l'attend au second gué, à onze kilomètres en aval, avec sa levée, les hommes des ducs, les deux mitrailleuses de Haas et les quarante Allemands. Adelheid est avec eux."),
    N("Il y a, de l'autre côté, sept ou huit mille hommes. Il y en a deux mille de ce côté-ci, en comptant les garçons qui tiennent les chevaux."),
    ENTRE("alexandra", "determination"),
    D("alexandra", "determination", "Ils passeront demain à l'aube, quand l'eau aura baissé. Le gué fait quarante mètres de large. J'ai mis les piques au milieu, les arcs sur la berge haute, et les fusils derrière les arbres, là."),
    SI(e => e.traits.lucidite >= 12, [D("alexandra", "neutre", "Et j'ai fait abattre les saules de l'autre berge cette nuit. Ils n'auront rien pour se cacher en descendant.")]),
    N("À dix heures du matin, le moteur. Brauer passe très haut, puis descend en spirale au-dessus de l'armée de Ferrand, comme pour regarder. Il appelle le poste radio de la levée, qui est une caisse sur un mulet."),
    ENTRE("pilote", "neutre"),
    V("Le Leutnant Brauer, à la radio", e => "Hier ist Falke. La colonne de Germie est à quatre kilomètres du gué. Infanterie devant, cavalerie derrière, chariots en queue. Je vois des fourches à tubes. Une centaine. J'ai de quoi faire " + (F(e).vols >= 3 ? "trois passages, ou rentrer et revenir demain." : "un passage, peut-être deux. Après, je n'ai plus rien.")),
    CHOIX([
      { t: "« Les chariots, Falke. Tout ce que tu as. Qu'ils passent le gué sans manger. »", tag: "Mitrailler", verrou: e => F(e).vols >= 2, raison: "Il n'a plus l'essence pour ça.", effets: { fn: et(vol(2), f("ennemi", -1), f("ligue", 1), e => { F(e).gue = "mitraille"; }) }, suite: [
        A("neutre", "Falke, ici Stein. Les chariots. Tout ce que tu as. Je veux qu'ils passent le gué demain sans avoir mangé ce soir."),
        V("Le Leutnant Brauer, à la radio", "Verstanden."),
        N("Il fait trois passages au-dessus de la queue de colonne, à cinquante mètres, en tirant avec ses deux mitrailleuses de capot. Les bœufs s'emballent. Deux chariots de poudre explosent dans un champ de colza. On voit la fumée du gué."),
        N("Le soir, il se pose sur le pré de Vermillon avec quatre trous dans l'aile gauche. Le mécanicien les bouche avec de la toile et de la colle de peau, en jurant en dialecte.")
      ] },
      { t: "« Reste haut. Préviens les bourgs du nord par des sacs lestés, qu'ils envoient leurs hommes au gué. »", tag: "Les messages", effets: { fn: et(vol(1), f("ligue", 2), e => { F(e).gue = "messages"; }) }, suite: [
        A("neutre", "Falke, reste haut. Tu as les sacs lestés dans le cockpit ? Un message pour chaque bourg de la Ligue au nord du gué : qu'ils envoient leurs hommes ici avant demain matin. Alexandra signe. Je signe en dessous."),
        N("Il lâche six sacs de toile rouge, avec des rubans, sur six places de village. Le soir, quatre cents hommes de plus arrivent au gué, à pied, avec des faux et des arbalètes. Deux bourgs n'envoient personne."),
        D("alexandra", "neutre", "Il a mis les sacs au milieu des places. Exactement au milieu. Comment il fait ?")
      ] },
      { t: "« Rentre. Garde l'essence pour Trières. On fera sans toi. »", tag: "Garder l'essence", effets: { fn: e => { F(e).gue = "rien"; } }, suite: [
        A("neutre", "Falke, rentre. On fera sans toi. Garde ton essence pour Trières, ils en auront plus besoin que nous."),
        V("Le Leutnant Brauer, à la radio", "Verstanden. Bonne chance au gué."),
        N("Il bat des ailes au-dessus de la levée, puis il repart vers l'ouest. Les garçons qui tiennent les chevaux le regardent partir longtemps.")
      ] }
    ]),
    SORT("pilote"),
    N("À l'aube, l'armée de Germie descend vers le gué. Les premiers rangs entrent dans l'eau jusqu'à la taille. Les arcs tirent, puis les fusils. Les fourches à tubes répondent depuis l'autre berge, dans une fumée blanche qui couvre tout."),
    SI(e => F(e).ligue + (F(e).gue === "mitraille" ? 1 : 0) + pal(e.traits.discipline) + (F(e).alexSeule ? -1 : 1) >= 5, [
      N("Ils passent trois fois. Trois fois, ils repartent. À la troisième, les piques de la levée entrent dans l'eau derrière eux et les poussent dans le courant. Le gué se remplit de chevaux morts."),
      N("À midi, le connétable fait sonner la retraite. Il remonte la Sorne vers le nord, pour rejoindre Ferrand. Il laisse l'est. Il laisse aussi environ neuf cents morts dans la rivière et sur la berge."),
      EFFETS({ alexandra: 5, fn: et(f("ligue", 2), f("pertesL", 260), e => { F(e).gueTenu = true; }) }),
      D("alexandra", "fatigue", e => "On a tenu, " + appel(e) + ". On a tenu sans eux."),
      SI(e => F(e).alexSeule, [P("Sans nous. C'est ce qu'elle veut dire. Elle a raison de le dire.")])
    ], [
      N("Ils passent à la troisième fois. La levée tient la berge une heure de plus, au corps à corps, puis elle se défait. Alexandra fait sonner le repli à temps. On ramène les blessés sur des portes arrachées."),
      N("Le connétable prend trois bourgs de la Ligue, dont celui du doyen. Il les fait brûler. Puis il remonte la Sorne vers le nord, pour rejoindre Ferrand, en laissant des garnisons derrière lui. Le doyen signe avec lui quatre jours plus tard."),
      EFFETS({ alexandra: -2, fn: et(f("ligue", -2), f("pertesL", 620), f("ennemi", 1), e => { F(e).gueTenu = false; }) }),
      D("alexandra", "fatigue", "Six cents. On en a perdu six cents. Je les connaissais presque tous de vue.")
    ]),
    SORT("alexandra"),
    ALLER("c14f_garnison")
  ]);

  S("c14f_garnison", { acte: 67, titre: "Ceux qui veulent rentrer", lieu: "cour-hiver", nomLieu: e => F(e).plan === "obeir" ? "Vermillon, le camp du gisement, le 4 avril" : "Vermillon, la cour du château, le 4 avril", garde: "faible", presents: [] }, [
    N("Le 2 avril, la radio de Trières annonce que Romen a passé le col et que son avant-garde est à vingt kilomètres de la ville. Le 3, il n'y a plus de liaison téléphonique avec Trières. Le 4, à l'appel du matin, trente-deux soldats de la garnison de Vermillon ne se mettent pas en rang."),
    N("Ils sont dans la cour, avec leurs paquetages. Ils ont un porte-parole, un Unteroffizier de Leipzig qui a dix ans de service et une main bandée."),
    V("L'Unteroffizier", e => "Oberleutnant, on ne déserte pas. On veut rejoindre Trières, avec nos armes. Le 9, le portail s'ouvre, la Direktorin arrive avec des chars. Elle sera à Trières, pas ici. Ici, on attend d'être encerclés par des paysans" + (F(e).radicaux === "liberes" ? ". Et à Trières, les nôtres sont sortis de prison, ils se battent. On veut se battre avec des gens qui savent faire." : ".")),
    V("L'Unteroffizier", "Avant, on savait qui commandait. Le Gouverneur, puis elle. Maintenant, il y a un comité. On vote à Trières, à ce qu'on dit. Je n'ai pas fait dix ans de service pour voter."),
    P("Il n'a pas tort sur le comité. Il a tort sur le reste. Il n'arrivera jamais à Trières : il y a Ferrand entre lui et elle."),
    CHOIX([
      { t: "Leur parler. Leur expliquer la route, Ferrand, le 9 avril. Les convaincre.", tag: "Parler", effets: { traits: { empathie: 1 } }, suite: [
        A("neutre", "Écoutez-moi. Entre ici et Trières, il y a Ferrand et dix-huit mille hommes. Vous êtes trente-deux. Vous ne passerez pas la Sorne. Et le 9 avril, si le portail s'ouvre, la Direktorin aura besoin de trouver le sud tenu. Pas vide. Si vous voulez lui rendre service, restez."),
        SI(e => emp(e) >= 10, [
          N("Ils l'écoutent jusqu'au bout. L'Unteroffizier regarde ses hommes, un par un. Il pose son paquetage. Les autres l'imitent, sauf trois, qui partent quand même dans l'après-midi. On ne les reverra pas."),
          EFFETS({ fn: et(f("moral", 1), e => { F(e).garnison = "parle"; }) })
        ], [
          N("Ils l'écoutent jusqu'au bout, poliment. Puis l'Unteroffizier salue, et ils partent par la porte nord, à trente-deux. Six reviennent le lendemain, sans armes, et racontent le reste."),
          EFFETS({ fn: et(f("def", -1), f("pertes", 26), e => { F(e).garnison = "partis"; }) })
        ])
      ] },
      { t: "Menacer. Refus d'obéissance devant l'ennemi : la cour martiale, en avril, devant elle.", tag: "Menacer", effets: { traits: { discipline: 1 } }, suite: [
        A("severe", "Unteroffizier. Ce que vous faites a un nom dans le code militaire. En avril, ce n'est pas moi qui vous jugerai. Vous voulez la Direktorin ? Vous l'aurez. Elle lira votre nom en premier. Rompez."),
        SI(e => dis(e) >= 10, [
          N("Il hésite. Puis il rompt. Les autres rompent derrière lui. Personne ne part. Au mess, le soir, on ne parle pas de l'Oberleutnant Stein. Les sous-officiers la saluent plus vite qu'avant."),
          EFFETS({ fn: e => { F(e).garnison = "menace"; } })
        ], [
          N("Il ne rompt pas. Il dit seulement : « Elle n'est pas là, Oberleutnant. C'est bien le problème. » Puis ils partent par la porte nord. Six reviennent le lendemain, sans armes."),
          EFFETS({ fn: et(f("def", -1), f("moral", -1), f("pertes", 26), e => { F(e).garnison = "partis"; }) })
        ])
      ] },
      { t: "Les laisser partir. Ceux qui restent sauront pourquoi ils restent.", tag: "Laisser partir", effets: { fn: et(f("def", -1), f("moral", 1), f("pertes", 26), e => { F(e).garnison = "laisses"; }) }, suite: [
        A("neutre", "Partez. Je ne vous retiendrai pas. Je vous donne deux jours de vivres et les cartes. Laissez les mitrailleuses."),
        N("Ils partent à midi, à trente-deux, par la porte nord. Six reviennent le lendemain, sans armes, et racontent ce qui s'est passé à la Sorne. Les autres, personne ne sait."),
        N("Ceux qui sont restés ne parlent plus de rentrer.")
      ] }
    ]),
    SI(e => F(e).radicaux === "liberes", [
      N("Le 6 avril, une voix inconnue passe sur la fréquence de Trières, entre deux messages chiffrés. Un sous-officier radical, un de ceux qu'on a libérés en octobre, a pris le micro au dépôt du district nord."),
      V("Une voix, sur la fréquence de Trières", "Camarades du sud. Le comité de Vahl ne tiendra pas Trières. Nous tenons le dépôt nord, nous attendons la Direktorin. Le 9, nous lui ouvrirons le portail. Heil."),
      N("La liaison est coupée au milieu du mot. Le lendemain, Kessler fait savoir que l'incident du dépôt nord est clos. Elle ne dit pas comment. Il y a eu des coups de feu, d'après Brauer, qui a survolé la ville."),
      EFFETS({ fn: et(f("moral", -1), e => { F(e).depotNord = true; }) })
    ]),
    ALLER("c14f_portail")
  ]);

  S("c14f_portail", { acte: 68, titre: "Le 9 avril", lieu: "portail-eteint", nomLieu: "Trières, le portail, la nuit du 9 avril", garde: "faible", adel: false, nuit: true, presents: [] }, [
    N("Ce qui s'est passé à Trières, cette nuit-là, Adelheid l'a appris par trois voix : celle de Vahl à la radio, celle de Brauer, et plus tard celle du capitaine Rehberg, dans une lettre."),
    N("À minuit, il y a sur la plaine du portail tout ce que Trières peut y mettre sans dégarnir les remparts : une compagnie, les projecteurs, Vahl, Kessler, le commissaire, et Rehberg avec son registre. Les canons de Romen tirent depuis les collines du nord, toutes les dix minutes, sans viser. Ce sont des bombardes de bronze. Elles font beaucoup de bruit."),
    N("À six heures, l'heure de l'ouverture du printemps depuis trois ans, rien. À six heures quarante, rien. À huit heures, Rehberg referme son registre."),
    V("Le capitaine Rehberg", "Herr Gouverneur. Je l'avais noté en octobre. Deux cent douze tonnes, et on a fermé la tour derrière. Si la règle est bonne, et elle l'est, il va s'ouvrir plus tard. Je ne sais pas de combien. Six semaines. Quatorze. Je n'ai qu'un point de mesure."),
    V("L'Oberst Vahl", "Quatorze semaines, c'est juillet."),
    V("Le capitaine Rehberg", "Oui."),
    N("Vahl ne dit plus rien. Il reste sur la plaine jusqu'à midi, assis sur une caisse, dans son manteau, à regarder le miroir gris. Le commissaire reste debout à côté de lui. À midi, il lui tend son thermos de café. Vahl boit. C'est la seule chose qu'ils se soient jamais donnée."),
    LIEU("station-radio"),
    ADEL(true, "colonie"),
    N("À Vermillon, la radio grésille longtemps avant que la voix de Vahl passe. Il parle lentement."),
    V("L'Oberst Vahl, à la radio", "À tous les districts. Le portail ne s'est pas ouvert. Les ingénieurs l'expliquent et l'attendent dans les semaines qui viennent. Nous tenons jusqu'à son ouverture. Il n'y aura pas de renforts avant. Je n'ai rien d'autre à dire. Si, une chose. C'est ma faute. C'est moi qui ai chargé le convoi d'octobre."),
    P("Il l'a dit à la radio. Tous les districts l'ont entendu. Tous les soldats. Et Romen, si Romen écoute."),
    N("La garnison de Vermillon attend dans la cour. Les hommes ont entendu dire que la radio parlait de Trières. Ils regardent la fenêtre de la tour est."),
    CHOIX([
      { t: "Leur dire la vérité. Le portail est fermé pour des semaines. Personne ne viendra.", tag: "La vérité", effets: { fn: et(f("moral", -1), e => { F(e).verite = "verite"; }) }, suite: [
        A("neutre", "Le portail ne s'est pas ouvert ce matin. Les ingénieurs pensent qu'il s'ouvrira dans six à quatorze semaines. D'ici là, il n'y aura personne d'autre que nous. Je vous le dis maintenant parce que vous l'auriez appris demain par les gens du bourg, et que je préfère que vous l'appreniez de moi."),
        N("Personne ne parle. Un soldat crache par terre. Un autre se signe, ce qu'Adelheid n'a jamais vu faire dans la garnison. Puis ils retournent à leurs postes."),
        N("Dans les jours qui suivent, il n'y a pas de désertion. Il n'y a pas non plus de chants.")
      ] },
      { t: "Mentir : il y a un retard de quelques jours, la Direktorin arrive.", tag: "Mentir", effets: { fn: et(f("moral", 1), e => { F(e).verite = "mensonge"; }) }, suite: [
        A("neutre", "Le portail a du retard. Les ingénieurs parlent de quelques jours. La Direktorin et sa colonne passeront dès qu'il s'ouvrira. D'ici là, on tient."),
        N("Les hommes applaudissent. Quelqu'un crie « Ach-en-haus ». La moitié de la cour reprend en chœur, comme à Trières, autrefois. Adelheid redescend de la tour sans rien dire."),
        P("Dans deux semaines, ils sauront. Ce sera pire. Mais d'ici là, ils auront tenu deux semaines.")
      ] },
      { t: "Ne rien dire. Doubler les gardes, et laisser la rumeur faire son chemin.", tag: "Se taire", effets: { fn: e => { F(e).verite = "silence"; } }, suite: [
        A("neutre", "Gardes doublées sur les murs. Les hommes de repos à l'exercice. Pas de commentaire sur la radio."),
        N("Le soir, tout le château sait. Personne ne sait d'où ça vient. Chacun a une version différente de la date.")
      ] }
    ]),
    ALLER("c14f_siege")
  ]);

  S("c14f_siege", { acte: 69, titre: "Les Puits", lieu: "vermillon-siege", nomLieu: "Vermillon, le gisement, du 14 au 30 avril", garde: "faible", presents: [], pointReprise: true }, [
    N("Ferrand revient le 14 avril. Il n'a pas rejoint Romen, finalement : Aurèle lui a fait savoir qu'il voulait Trières seul. Ferrand veut le puits. Il revient avec ce qui lui reste, quatorze mille hommes, des tubes de bronze sur des charrettes, et des Allemands."),
    N("Des Allemands : quatre déserteurs de l'été, dont le Gefreiter marié à Malbec. Ils lui ont appris à creuser des tranchées en zigzag, et à attaquer de nuit. On les reconnaît aux casques."),
    SI(e => R12(e).reyon === "fusils" && !R12(e).controle, [N("Et ses arquebusiers ont des Mauser. Cent douze, d'après les douilles qu'on ramasse. Les fusils de Reyon, ceux qu'on avait donnés sans les compter, il y a un an.")]),
    N("Le gisement, ce sont six puits, deux réservoirs, une raffinerie de campagne et six cents mètres de clôture. Le château domine la vallée à trois kilomètres. Entre les deux, le bourg, et le pré de Brauer."),
    SI(e => F(e).verite === "mensonge", [N("Le 20, un caporal demande à l'Oberleutnant, devant les autres, à quel jour on en est, pour le retard du portail. Elle répond « le onzième ». Il ne dit rien. Le soir, deux hommes quittent leur poste au réservoir et passent chez Ferrand."), EFFETS({ fn: et(f("moral", -2), f("def", -1)) })]),
    N("Le 22 avril, les tranchées de Germie arrivent à deux cents mètres de la clôture nord du gisement. L'ingénieur du gisement vient voir Adelheid avec un plan, et une question qu'il n'ose pas poser."),
    ENTRE("ingenieur", "neutre"),
    D("ingenieur", "neutre", "Oberleutnant. Si la clôture nord tombe, ils sont aux puits un à trois en dix minutes. Je peux préparer les têtes de puits. Une charge par tête, un fil jusqu'au poste. Si on les fait sauter, le pétrole brûle pendant des mois. Ferrand n'a rien. Berlin non plus, pendant un an ou deux."),
    CHOIX([
      { t: "Préparer les charges. Si la clôture tombe, on fait sauter.", tag: "Les charges", effets: { fn: et(f("def", 1), e => { F(e).puits = "charges"; }) }, suite: [
        A("neutre", "Préparez les charges. Le fil jusqu'au poste du réservoir. Personne ne touche au détonateur sans mon ordre, ou celui du Feldwebel Haas si je suis morte."),
        D("ingenieur", "neutre", "Et Berlin ?"),
        A("neutre", "Berlin aura un rapport. Ferrand aura un trou qui brûle.")
      ] },
      { t: "Défendre les puits, mètre par mètre. Sans le puits, la Colonie n'a plus de raison d'être ici.", tag: "Défendre", effets: { fn: et(f("pertes", 18), f("mun", -1), e => { F(e).puits = "defendre"; }) }, suite: [
        A("neutre", "Non. On les défend. Sans le pétrole, Berlin n'a plus de raison de nous garder ici. Mettez les deux mitrailleuses lourdes au réservoir est. Je veux des sacs de sable autour de chaque tête de puits."),
        N("On les met. Ça coûte trois jours de travail et dix-huit hommes tués par les arquebusiers de Ferrand pendant qu'ils remplissent les sacs.")
      ] },
      { t: "Céder les puits extérieurs, un à trois. Tenir les autres et le château. Ferrand saura qu'il ne peut pas les exploiter.", tag: "Céder", effets: { fn: et(f("def", 1), f("ennemi", -1), e => { F(e).puits = "ceder"; }) }, suite: [
        A("neutre", "On recule derrière la deuxième clôture. Les puits un à trois, il les prendra. Il ne sait pas les faire marcher, et on aura les autres sous nos mitrailleuses. Il dépensera ses hommes à garder des trous."),
        D("ingenieur", "neutre", "Ils vont casser les pompes."),
        A("neutre", "Vous en referez.")
      ] }
    ]),
    SORT("ingenieur"),
    N("L'assaut vient dans la nuit du 26 au 27, sans lune. Les déserteurs ont appris à Ferrand à ne pas crier. On ne les entend qu'à cinquante mètres, quand ils coupent la clôture."),
    SI(e => lichtSud(e), [
      N("Licht est dans le char, dans la cour du réservoir, moteur coupé. Il a demandé à sortir dès qu'on les entendrait. Le char peut prendre la tranchée de Germie en enfilade par le chemin de la raffinerie. Le chemin est étroit. Il est à portée de leurs tubes."),
      CHOIX([
        { t: "« Sors, Licht. Par le chemin de la raffinerie. »", tag: "Le char", effets: { fn: et(f("def", 2), e => { F(e).charSort = true; }) }, suite: [
          A("neutre", "Licht. Sors. Le chemin de la raffinerie. Ne t'arrête pas."),
          SI(e => F(e).def + F(e).moral - F(e).ennemi + pal(e.traits.lucidite) < 3, [
            N("Le char sort, tire, avance. À la deuxième courbe du chemin, une charge de poudre lancée de la tranchée explose sous la chenille gauche. Le char s'arrête de travers. Les hommes de Ferrand montent dessus avec des haches et des pots de poix."),
            N("Licht sort par la trappe avec son pistolet. Il tire six fois. On le retrouve le lendemain matin à côté du char, avec le radio et le conducteur. Le pointeur a survécu, caché sous le char."),
            EFFET("mort:licht"),
            EFFETS({ fn: et(mort("lichtMort14", "Licht Stein"), e => { d(e).lichtMort = true; }, f("pertes", 3)) })
          ], [
            N("Le char sort, tire, avance. Il prend la tranchée en enfilade sur deux cents mètres. Les hommes de Ferrand sortent de la tranchée et courent vers les collines, dans le noir, sous les mitrailleuses du réservoir. Licht rentre à quatre heures, avec une chenille qui siffle et un trou dans le garde-boue."),
            N("Il descend, s'assied sur la chenille, et allume une cigarette. Ses mains tremblent. Il ne s'en cache pas.")
          ])
        ] },
        { t: "« Reste dans la cour. Le char, c'est la dernière réserve. »", tag: "Garder le char", effets: { fn: e => { F(e).charSort = false; } }, suite: [
          A("neutre", "Licht, tu restes. Si la deuxième clôture tombe, c'est toi qui fermes. Pas avant."),
          N("Il reste. La radio du char grésille toute la nuit. Il ne dit rien.")
        ] }
      ])
    ]),
    EFFETS({ fn: e => { const r = F(e); r.siege = r.def + r.moral + Math.floor(r.ligue / 2) - r.ennemi + (r.puits === "defendre" ? 1 : 0) + (r.plan === "obeir" ? 1 : 0); } }),
    SI(e => F(e).siege >= 5, [
      N("Ils coupent la clôture nord. Ils entrent. Les mitrailleuses du réservoir les prennent dans les allées entre les puits, là où l'ingénieur avait fait poser les tuyaux à hauteur de genou. À l'aube, ils sont repartis. On compte cinq cent quarante morts de Germie dans l'enceinte du gisement, et vingt-deux Allemands."),
      N("Ferrand lève le siège le 30 avril. Il remonte vers le nord, vers Trières, avec ses blessés, ses déserteurs et ses tubes. Il laisse une garnison de deux mille hommes au gué de Hautbois. Le gisement n'a pas cessé de pomper."),
      EFFETS({ fn: et(f("pertes", 22), f("def", 1), e => { F(e).gisement = "tenu"; }) })
    ], [
      SI(e => F(e).puits === "charges", [
        N("Ils coupent la clôture nord, puis la deuxième. À trois heures, ils sont aux puits un à trois. Le Feldwebel Haas tourne la manivelle du détonateur sans attendre l'ordre, parce que l'Oberleutnant est de l'autre côté du réservoir."),
        N("Les trois têtes de puits sautent l'une après l'autre. Le pétrole sort de terre en colonnes de feu de trente mètres. On les voit de Malbec, de la Sorne, de partout. Les hommes de Ferrand qui étaient entre les puits meurent dans le feu. Les autres s'enfuient."),
        N("Les puits quatre à six sont intacts. Le gisement brûlera jusqu'en juillet. Ferrand lève le siège le 30 avril, et remonte vers Trières."),
        EFFETS({ fn: et(f("pertes", 31), e => { F(e).gisement = "brule"; }) })
      ], [
        N("Ils coupent la clôture nord, puis la deuxième. À l'aube, ils tiennent les six puits et la raffinerie. La garnison se replie au château avec les blessés, les ingénieurs et ce qu'on a pu charger. Ferrand hisse sa bannière verte sur le grand réservoir."),
        N("Il ne sait pas faire marcher les pompes. Il le saura peut-être. Le 30 avril, il laisse quatre mille hommes au gisement et remonte vers Trières avec le reste."),
        EFFETS({ fn: et(f("pertes", 46), f("def", -1), f("moral", -1), e => { F(e).gisement = "perdu"; }) })
      ])
    ]),
    ALLER("c14f_brauer")
  ]);

  S("c14f_brauer", { acte: 70, titre: "Falke", lieu: "ciel-vol", nomLieu: "Au-dessus de la Sorne, le 3 mai", garde: "faible", adel: false, presents: [] }, [
    SI(e => F(e).vols <= 0, [N("Brauer n'a plus d'essence d'aviation depuis le 28 avril. Le mécanicien et l'ingénieur du gisement ont distillé, dans un alambic de la raffinerie, deux fûts d'un carburant qui sent le vernis. Brauer dit que le moteur le supportera une heure. Il décolle le 3 mai avec.")]),
    EFFETS({ fn: vol(1) }),
    N("Le 3 mai, Brauer décolle pour un vol que personne ne lui a demandé. Ferrand remonte vers Trières avec son parc de poudre : quarante chariots, d'après les éclaireurs. S'ils arrivent devant Trières, les tubes de Germie tireront sur la ville tout l'été."),
    V("Le carnet de vol de Brauer", "Vol n° 19. Départ 6 h 10, Vermillon. Objectif : la colonne de Germie sur la route de la Sorne, le parc de poudre. Je n'ai pas demandé l'autorisation. Je préviens l'Oberleutnant par la radio en vol. Elle ne pourra pas dire non à temps."),
    N("Il trouve la colonne à six heures quarante, au nord de Malbec, sur la route qui longe la rivière. Il descend. Premier passage : deux chariots sautent. Deuxième passage : quatre. Au troisième, il vole si bas qu'il voit le visage des conducteurs."),
    N("Au troisième passage, les arquebusiers de l'escorte tirent tous en même temps. Une balle de plomb entre dans le radiateur, sous le nez. L'aiguille de la température monte. Une fumée blanche sort du capot, puis grise."),
    V("Le Leutnant Brauer, à la radio", "Hier ist Falke. Touché. Radiateur. Je ne rentrerai pas. Je me pose. Champ au sud de la route, à côté d'une ferme avec un toit rouge, douze kilomètres au nord de Malbec. Douze à peu près. Fin."),
    LIEU("station-radio"),
    ADEL(true, "colonie"),
    N("À Vermillon, l'opérateur répète le message trois fois, en l'écrivant. Puis il le donne à l'Oberleutnant. Douze kilomètres au nord de Malbec, c'est derrière la garnison que Ferrand a laissée au gué de Hautbois, et sur la route qu'il prend pour monter vers Trières."),
    N("Le mécanicien est dans la pièce. Il n'a rien dit depuis octobre, à part des chiffres. Il dit : « Il y a une hélice de rechange dans la caisse sept. Et des tuyaux de radiateur. »"),
    CHOIX([
      { t: "Y aller soi-même, cette nuit, avec douze hommes, des chevaux, et les bœufs de la ferme du pré pour ramener l'avion.", tag: "Y aller", effets: { fn: e => { F(e).sauvetage = "adel"; } }, suite: [
        A("neutre", "J'y vais cette nuit. Douze hommes à cheval, le mécanicien, la caisse sept sur une charrette. Et quatre bœufs. On ramène le pilote, et si on peut, l'avion."),
        D("haas", "neutre", "Des bœufs, Oberleutnant ? Douze kilomètres derrière Ferrand ?"),
        A("neutre", "Les bœufs ne font pas de bruit, et ils tirent n'importe quoi. Vous restez ici. Vous tenez le château.")
      ] },
      { t: "Envoyer les cavaliers d'Alexandra. Ils connaissent les chemins, on ne les remarquera pas.", tag: "Les cavaliers", verrou: e => e.jauges.alexandra >= 35 && F(e).ligue >= 2, raison: "Alexandra ne risquera pas ses cavaliers pour vous.", effets: { alexandra: 2, fn: e => { F(e).sauvetage = "alexandra"; } }, suite: [
        A("neutre", "Votre Grâce. Il me faut vos cavaliers, ceux de la vallée de la Sorne. Ils connaissent les chemins. On ne remarquera pas des hommes d'ici, la nuit."),
        ENTRE("alexandra", "neutre"),
        D("alexandra", "neutre", "Il a joué l'épinette de ma grand-mère. J'envoie le fils du meunier de Hautbois. Il connaît la ferme au toit rouge. C'est celle de sa tante."),
        SORT("alexandra")
      ] },
      { t: "Ne pas y aller. Douze kilomètres derrière Ferrand, c'est perdre douze hommes pour un.", tag: "Ne pas y aller", effets: { fn: e => { F(e).sauvetage = "rien"; } }, suite: [
        A("neutre", "Non. On n'y va pas. On perdrait douze hommes pour un, et on en a besoin ici. S'il est vivant, Ferrand le gardera : un pilote, ça s'échange."),
        N("Le mécanicien sort sans saluer. On l'entend, la nuit, dans la tente du pré, ranger les outils un par un.")
      ] }
    ]),
    SI(e => F(e).sauvetage === "rien", [
      N("Ferrand trouve l'avion le lendemain, et le pilote dans la grange de la ferme au toit rouge, où la fermière l'avait caché sous le foin. Il fait pendre la fermière. Il garde Brauer. Il fait brûler l'avion sur la place de Malbec, avec du foin et de la poix, et le fait regarder brûler par les gens du bourg."),
      EFFETS({ fn: e => { F(e).brauer = "prisonnier"; F(e).vols = 0; } })
    ]),
    SI(e => F(e).sauvetage !== "rien", [ALLER("c14f_champ")]),
    ALLER("c14f_mai")
  ]);

  S("c14f_champ", { acte: 70, titre: "La Ferme au toit rouge", lieu: "champ-avion", nomLieu: "Au nord de Malbec, la nuit du 3 au 4 mai", garde: "faible", nuit: true, presents: [] }, [
    SI(e => F(e).sauvetage === "adel", [
      N("Ils partent à dix heures du soir, par le chemin de halage, sans lanternes. Les bœufs marchent devant, menés par un vacher de onze ans qui a demandé à venir et qu'on n'a pas su renvoyer. À deux heures du matin, ils voient le toit de la ferme, plus noir que le ciel."),
      N("L'avion est dans le champ, sur le ventre, l'hélice tordue, les ailes intactes. Il y a de la terre jusque dans la verrière. Il n'y a personne autour."),
      N("Brauer est dans la grange, sous le foin, avec une côte cassée et la fermière qui monte la garde à la porte avec une fourche. Quand elle voit les uniformes, elle lève la fourche. Puis elle voit l'Oberleutnant, qui est une femme, et elle la baisse."),
      ENTRE("pilote", "fatigue"),
      D("pilote", "fatigue", "Oberleutnant. Vous êtes venue avec des bœufs."),
      A("neutre", "Le mécanicien dit qu'il a une hélice dans la caisse sept."),
      D("pilote", "fatigue", "Il a raison. Il a toujours raison. C'est insupportable."),
      SI(e => e.traits.lucidite >= 10 || F(e).ligue >= 4, [
        N("Il faut trois heures pour atteler l'avion. On le tire sur la queue, par le chemin de halage, à la vitesse des bœufs. Une patrouille de Germie passe sur la route, à quatre cents mètres. Elle ne regarde pas vers la rivière. Les bœufs ne meuglent pas."),
        N("Ils arrivent au pré de Vermillon à midi. La fermière est venue avec eux, et ses deux enfants, sur la charrette de la caisse sept. Elle ne pouvait pas rester."),
        EFFETS({ fn: et(f("moral", 1), e => { F(e).brauer = "blesse"; F(e).avion = "repare"; F(e).fermiere = true; }) })
      ], [
        N("Il faut trois heures pour atteler l'avion. À quatre heures, une patrouille de Germie arrive par la route avec des torches. Elle a vu la charrette. On se bat dans le champ, entre les sillons. On perd quatre hommes. On abandonne l'avion, après lui avoir mis le feu avec l'essence qui restait dans le réservoir."),
        N("On ramène Brauer en travers d'une selle. On ramène la fermière et ses enfants. On laisse les bœufs."),
        EFFETS({ fn: et(f("pertes", 4), e => { F(e).brauer = "blesse"; F(e).avion = "perdu"; F(e).vols = 0; F(e).fermiere = true; }) })
      ]),
      SORT("pilote")
    ]),
    SI(e => F(e).sauvetage === "alexandra", [
      N("Les cavaliers d'Alexandra partent à la tombée de la nuit, six hommes de la Sorne, le fils du meunier de Hautbois devant. Ils reviennent à l'aube avec Brauer, une côte cassée, sur un cheval, attaché à la selle pour ne pas tomber."),
      N("L'avion est resté dans le champ. Le fils du meunier y a mis le feu avant de partir, avec l'essence du réservoir, pour que Ferrand n'ait rien. Il l'explique à l'Oberleutnant avec fierté. Personne n'a le cœur de lui dire."),
      ENTRE("pilote", "fatigue"),
      D("pilote", "fatigue", "C'était un bon avion. Il avait trois cent quarante heures de vol. Ce n'est rien, pour un avion."),
      SORT("pilote"),
      EFFETS({ fn: et(f("ligue", 1), e => { F(e).brauer = "blesse"; F(e).avion = "perdu"; F(e).vols = 0; }) })
    ]),
    ALLER("c14f_mai")
  ]);

  S("c14f_mai", { acte: 71, titre: "Trières appelle", lieu: "pre-vermillon", nomLieu: "Vermillon, fin mai", garde: "faible", presents: [] }, [
    SI(e => F(e).avion === "repare", [
      N("Il faut dix-neuf jours pour réparer l'avion. Le mécanicien change l'hélice, le radiateur, et redresse le volet gauche sur une enclume de la forge du bourg. Brauer le regarde faire, assis sur une caisse, le torse bandé. Il ne peut pas encore lever le bras."),
      N("L'essence d'aviation est finie depuis longtemps. Il reste le carburant de l'alambic, qui sent le vernis. L'ingénieur en distille un fût tous les trois jours. Brauer dit que c'est assez pour un vol de plus, peut-être deux, à condition de ne pas monter haut et de ne pas compter sur le moteur."),
      EFFETS({ fn: e => { F(e).vols = Math.max(F(e).vols, 2); } })
    ]),
    SI(e => F(e).brauer === "prisonnier", [
      N("On n'a aucune nouvelle de Brauer, sauf une, par un marchand de Malbec : il est vivant, enchaîné dans une charrette du convoi de Ferrand, en route vers Trières. Ferrand l'emmène pour le montrer."),
      N("Le mécanicien est resté au pré. Il entretient la tente vide et les outils. On ne lui a rien demandé. Il ne demande rien.")
    ]),
    N("La radio de Trières passe mal depuis la fin d'avril. Romen a coupé la ligne télégraphique, et ses bombardes tirent sur l'antenne. Le 27 mai, au milieu de la nuit, la voix de Vahl passe enfin, en clair, sans code. Il n'a plus le temps de coder."),
    V("L'Oberst Vahl, à la radio", "Stein. Ici Vahl. Romen tient tout autour de la ville depuis le 20 avril. Ferrand est arrivé au nord avec ses tubes. Ils creusent une mine sous le rempart est, vers la tour du portail. Kessler pense qu'ils y seront fin juin. Rehberg pense que le portail s'ouvrira en juillet."),
    V("L'Oberst Vahl, à la radio", e => "Il me reste trois mille deux cents hommes debout, et " + (F(e).mun >= 4 ? "trois semaines de cartouches" : "dix jours de cartouches") + ". J'ai fait ouvrir les écoles pour les blessés. J'ai fait distribuer les livres du convoi comme combustible, sauf les manuels de lecture."),
    V("L'Oberst Vahl, à la radio", "Je ne vous ordonne rien. Je vous dis que si Romen prend la tour avant que le portail s'ouvre, il n'y aura plus rien à ouvrir. Venez si vous pouvez. Amenez ce que vous pouvez. Vahl, fin."),
    P(e => "Trières est à cent dix kilomètres. J'ai " + (F(e).gisement === "perdu" ? "le château, et rien d'autre" : "le château et le gisement") + ", " + (F(e).ligue >= 4 ? "une Ligue qui a tenu, et " : "") + "ce qui reste de la garnison. Et il faut choisir ce qu'on laisse."),
    FIN("c15f_debut")
  ]);
})();
