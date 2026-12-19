/* Chapitre IX — La Fracture. Actes 36 et 37 (route Colonie) : l'été, Alexandra qui grandit, Fiedler, la conférence de Trières.
   Le choix de la route se fait à la première scène (v15.13) :
     Colonie > 60 et Alexandra ≥ 50, pas vassal de Germie → route Colonie (ce fichier) ;
     Colonie > 60 seulement (ou vassal de Germie)          → route médiévale (fichier 11) ;
     Alexandra ≥ 50 seulement                               → route de l'indépendance, en attente (fichier 05, l'ancienne route médiévale) ;
     les deux basses                                         → fin rapide : Adelheid dégradée et retirée de la mission (fichier 11). */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort } = LC.c8;
  const col = e => e.jauges.colonie;
  const lichtDuche = e => !!d(e).lichtVient;
  const routeColonie = e => col(e) > 60 && d(e).vassal !== "germie" && e.jauges.alexandra >= 50;
  const route9 = e => routeColonie(e) ? "colonie" : col(e) > 60 ? "medieval" : e.jauges.alexandra >= 50 ? "independance" : "disgrace";
  LC.c9 = { d, appel, Appel, rom, ducMort, col, lichtDuche, routeColonie, route9, camp: e => d(e).camp, vivantLicht: e => !d(e).lichtMort };

  LC.scene("c9_ete", { debutChapitre: 9, acte: 36, titre: "L'Été de Vermillon", carte: ["Chapitre IX", "La Fracture"], lieu: "jardin", nomLieu: "Le jardin du château, juillet", tenue: "colonie", garde: "faible", presents: [] }, [
    EFFETS({ fn: e => { e.drapeaux.route9 = route9(e); } }),
    SI(e => d(e).route9 === "medieval", [ALLER("c9md_ete")]),
    SI(e => d(e).route9 === "independance", [ALLER("c9m_ete")]),
    SI(e => d(e).route9 === "disgrace", [ALLER("c9dg_lettre")]),
    EFFETS({ soupcons: -6 }),
    N("Juillet. Les tilleuls du jardin sont en fleur, et leur odeur monte jusqu'aux fenêtres de l'étude."), N("Le duché a eu une moisson. Une vraie, la première depuis des années sans collecteurs de Reyon pour en prendre la moitié."),
    N("Alexandra a quatorze ans et demi. C'est la Duchesse qui le remarque la première, un matin, en lui faisant essayer la robe de la Saint-Jean pour la fête des moissons."),
    ENTRE("duchesse", "surprise"),
    D("duchesse", "surprise", "Elle t'arrivait aux chevilles en juin. Regarde. Elle t'arrive au mollet."),
    ENTRE("alexandra", "surprise"),
    D("alexandra", "surprise", "C'est la robe qui a rétréci, Mère."),
    D("duchesse", "joie", "Les robes ne rétrécissent pas, ma chérie. Les filles grandissent. Je vais faire défaire l'ourlet. Il n'y en a plus beaucoup à défaire."),
    N("La couturière vient l'après-midi. Elle prend les mesures avec un ruban jaune et une moue de spécialiste."), N("Elle annonce qu'il faudra trois robes neuves avant l'hiver, peut-être quatre, et que les épaules ne sont plus celles d'une enfant."),
    SORT("duchesse"),
    D("alexandra", "neutre", e => Appel(e) + ", tu as grandi d'un coup, toi aussi, à mon âge ?"),
    CHOIX([
      { t: "« En un été. Père disait que je sortais de mes chaussures comme un serpent de sa peau. »", tag: "Souvenir", effets: { alexandra: 2 }, suite: [
        A("neutre", "En un été. Quatorze ans, quinze ans. Père disait que je sortais de mes chaussures comme un serpent de sa peau. Il a dû vendre sa montre pour m'en acheter deux paires."),
        D("alexandra", "joie", "Tu ne parles presque jamais de ton père."),
        A("neutre", "Non. Il écrit assez pour nous deux.")
      ] },
      { t: "« Je ne me souviens pas. À ton âge, je m'entraînais. On ne regardait pas nos robes. »", tag: "Sec", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Je ne me souviens pas. À ton âge, j'étais à l'école des cadettes. On ne regardait pas nos robes : on n'en avait pas. On regardait si les bottes tenaient."),
        D("alexandra", "neutre", "Tu n'as jamais été une jeune fille, alors."),
        A("neutre", "Une jeune fille en uniforme. On grandit aussi, simplement on le remarque moins.")
      ] }
    ]),
    N("Ce jour-là, pour la première fois, quand elles marchent côte à côte dans l'allée des tilleuls, le haut de la tête d'Alexandra arrive à l'épaule de sa préceptrice. Pas au-dessus. Pas encore."),
    P("À l'épaule. L'an dernier, au coude."),
    // à la rivière, Adelheid n'avait pas tout dit : elle finit cet été-là, sur le banc des tilleuls
    SI(e => d(e).revele !== "tout", [
      N(e => d(e).revele === "moitie" ? "À la rivière, elle avait dit la Colonie, et gardé le reste. Le soir, sur le banc des tilleuls, elle dit le reste. Le Reich, de l'autre côté du portail. Les cent millions. Les plans pour le sud." : "À la rivière, elle n'avait rien dit. Le soir, sur le banc des tilleuls, elle dit tout, dans l'ordre, sans se presser. Le Reich, de l'autre côté du portail. Les cent millions. Les plans pour le sud."),
      N("Ça prend une heure. Alexandra pose deux questions, sur le portail et sur les familles, et ne dit rien d'autre. Elle rentre au château avant que la cloche sonne."),
      EFFETS({ soupcons: 3, drapeaux: { revele: "tout", reveleEte: true } })
    ]),
    SORT("alexandra"),
    ALLER("c9_lettre_pere")
  ]);

  LC.scene("c9_fiedler", { acte: 36, lieu: "baraque-garnison", nomLieu: "La baraque de la garnison, la relève", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Fin juillet, la moitié de la garnison du duché est relevée. Les hommes de Karl repartent à Trières en camion. D'autres arrivent, une section complète, avec un officier que personne ne connaît."),
    ENTRE("fiedler", "neutre"),
    N("Le Hauptmann Reinhold Fiedler a trente-cinq ans, des cheveux châtains coupés court, une alliance, et des lunettes de lecture qu'il range dans sa poche de poitrine avec soin."), N("Il serre la main du capitaine du duché avant de serrer celle de Karl. Les deux hommes le remarquent."),
    D("fiedler", "neutre", "Leutnant Stein. Hauptmann Fiedler, Administration civile. L'Oberst Vahl m'a chargé de vous saluer, et de vous remettre ceci : le nouveau plan des chantiers de la route."),
    ENTRE("karl", "colereFroide"),
    D("karl", "colereFroide", "Le Hauptmann est affecté par l'Administration civile. Pas par l'état-major. Pour « superviser la sécurité des chantiers ». Mes hommes gardent ces chantiers depuis deux ans."),
    D("fiedler", "neutre", "Et ils les gardent bien, Oberleutnant. Le problème n'est pas la garde, c'est l'avancement : quatre kilomètres en deux ans. Le Gouverneur a signé l'affectation. Elle est dans le dossier, si vous souhaitez la vérifier."),
    D("karl", "mepris", "Le Gouverneur signe ce qu'on lui présente entre deux rendez-vous. Vahl le sait, et choisit ses heures."),
    SORT("karl"),
    N("Le soir, Fiedler l'invite à boire le thé dans son bureau, une ancienne remise à bois qu'il a fait chauler. Une photo d'une femme et de deux enfants sur la caisse qui sert de bureau."), N("Des livres en allemand, et un en langue d'Argoos, une grammaire, avec un crayon glissé à la page des verbes irréguliers."),
    D("fiedler", "neutre", "Ma femme et mes enfants sont à Brême. Ils devaient venir à la prochaine ouverture du portail. En décembre. Vous savez ce que le Gouverneur veut faire, en décembre ?"),
    A("neutre", "Il veut beaucoup de choses, Herr Hauptmann."),
    D("fiedler", "neutre", "Il veut demander à Berlin l'autorisation d'une guerre ouverte. Contre Germie, contre Romen, contre tout ce qui se trouve entre nous et la mer."), D("fiedler", "neutre", "Il dit que suffisamment de temps a passé. Que chaque année de patience, c'est du temps volé au peuple allemand qui attend ses nouvelles terres."),
    D("fiedler", "triste", "Si Berlin accepte, l'ouverture de décembre n'amènera pas les familles. Elle amènera trois divisions. Les familles attendront la victoire. Personne ne sait combien de temps."),
    CHOIX([
      { t: "« Pourquoi vous me dites ça, Herr Hauptmann ? »", tag: "Méfiance", effets: { traits: { lucidite: 1 } }, suite: [
        A("neutre", "Pourquoi me dire tout cela, Herr Hauptmann ? Je dépends de l'Oberleutnant Strategger. Je lui fais mes rapports."),
        D("fiedler", "neutre", "Parce que vous le saurez de toute façon dans un mois, par lui. L'Oberst Vahl préfère que vous l'appreniez d'abord par nous, avec nos raisons."), D("fiedler", "neutre", "Il pense que vous jugez sur pièces. C'est tout ce qu'il demande : que vous ayez les pièces."),
        P("Un homme marié, deux enfants à Brême, le plan de la route sous le bras. Vahl choisit bien ses messagers.")
      ] },
      { t: "« La guerre ouverte, c'est la logique de la Colonie. Nous sommes venus pour ça. »", tag: "La ligne", effets: { colonie: 2, traits: { discipline: 1 }, drapeaux: { fiedlerFroid: true } }, suite: [
        A("neutre", "La guerre ouverte, c'est la logique de la Colonie, Herr Hauptmann. Trente mille hommes ne traversent pas un miroir pour faire des écoles. Nous sommes venus pour ça. Vous le saviez en signant."),
        D("fiedler", "neutre", "Je le savais. Depuis, j'ai vu ce que coûte un kilomètre de route ici, et ce qu'il rapporte. Je calcule autrement."),
        N("Il remet ses lunettes dans sa poche. Il ne parle plus de décembre de la soirée.")
      ] },
      { t: "Ne rien dire. Boire le thé.", tag: "Silence", effets: { traits: { discipline: 0.5, lucidite: 0.5 } }, suite: [
        N("Elle boit le thé. Il est bon, bien meilleur que celui de la cantine. Fiedler ne dit plus rien non plus. Ils écoutent la pluie sur le toit de la remise."),
        P("Je ne lui ai rien promis. Il repart avec mon silence, et il sait le lire.")
      ] }
    ]),
    SORT("fiedler"),
    ALLER("c9_querelle")
  ]);

  LC.scene("c9_automne", { acte: 36, lieu: "etude", nomLieu: "L'étude, septembre", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Septembre. Les leçons ont repris dans l'étude, avec la chronique de Saint-Ours ouverte sur la table, à côté des manuels allemands. Alexandra lit les deux, et elle compare. C'est elle qui a eu l'idée."),
    ENTRE("alexandra", "neutre"),
    N("Elle a encore grandi. Sa voix a changé, aussi : plus basse, plus posée, une voix qu'on écoute jusqu'au bout."), N("Les servantes se taisent quand elle parle dans un couloir. Elle ne l'a pas demandé. Elle l'a remarqué."),
    N("Elle porte ses cheveux relevés, maintenant. La Duchesse a cédé en août : une héritière de quinze ans ne laisse plus ses cheveux tomber dans le dos comme une fillette."), N("Son visage a perdu ses joues rondes, pas encore sa malice."),
    D("alexandra", "neutre", e => "Fiedler est venu me voir, " + appel(e) + ". Il m'a demandé ce que je pensais de la Colonie. Pas de toi, pas du Gouverneur. De la Colonie. Personne ne me demande jamais ça."),
    D("alexandra", "neutre", "Je lui ai répondu que je connaissais la vérité. Le Reich, le portail, les cent millions. Que je savais pourquoi vous étiez là. Il n'a pas eu l'air surpris. Il a eu l'air content."),
    P(e => d(e).reveleEte ? "Elle sait tout depuis juillet, depuis le banc des tilleuls. Ils viennent lui demander ce qu'elle en fait." : "Elle sait tout depuis la rivière. Ils viennent lui demander ce qu'elle en fait."),
    D("alexandra", "determination", "Il y a deux Colonies, n'est-ce pas ? Celle de Vahl et celle du Gouverneur. Et elles ne veulent pas la même chose de moi."),
    CHOIX([
      { t: "« Il n'y a qu'une Colonie. Elle a deux têtes, en ce moment. Ça ne dure jamais. »", tag: "Une Colonie", effets: { colonie: 2, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Il n'y a qu'une Colonie, Sophie. Mais elle a deux directions possibles, et deux hommes qui les défendent. Ça ne peut pas durer indéfiniment."),
        D("alexandra", "neutre", "Et ça se termine comment ?"),
        A("neutre", "En général, par celui qui a l'armée avec lui. Pour l'instant, c'est le Gouverneur.")
      ] },
      { t: "« Oui. Et un jour, ils te demanderont de choisir. Pas tout de suite. Prépare ta réponse. »", tag: "Préparer", effets: { alexandra: 2, traits: { lucidite: 1, discipline: 0.5 } }, suite: [
        A("neutre", "Oui. Vahl veut une duchesse qui administre avec lui. Le Gouverneur veut une duchesse qui obéit à côté de lui."), A("neutre", "Un jour, ils te demanderont de choisir. Prépare ta réponse maintenant. Le jour venu, tu n'auras pas le temps."),
        D("alexandra", "neutre", "Et toi, tu me demanderas quoi, ce jour-là ?"),
        A("neutre", "Rien. Ma mission, c'est que tu sois encore là pour répondre.")
      ] },
      { t: "« Ce n'est pas ton affaire. Ce sont nos affaires, à nous, les Allemands. »", tag: "Écarter", effets: { alexandra: -2, colonie: 1 }, suite: [
        A("neutre", "Ce n'est pas ton affaire, Sophie. C'est une affaire interne à la Colonie."),
        D("alexandra", "colere", "Une affaire interne qui décide de ce qu'il arrive à mon duché. Je suis concernée, que vous le vouliez ou non."),
        P("Elle a raison. Et elle le sait.")
      ] }
    ]),
    N("Elles reprennent la leçon. À la fin, quand Alexandra se lève pour sortir, elle se tient droite dans l'embrasure de la porte, et Adelheid remarque que leurs yeux sont presque à la même hauteur. Presque."),
    SORT("alexandra"),
    ALLER("c9_vendanges")
  ]);

  LC.scene("c9_karl_plan", { acte: 36, lieu: "salle-conseil", nomLieu: "La salle du conseil, un soir d'octobre", tenue: "colonie", nuit: true, garde: "faible", presents: ["karl:neutre"] }, [
    N("Un soir d'octobre, Karl étale une carte sur la table du conseil vide. Pas celle du duché."), N("Celle du continent, la grande, celle du bureau du Gouverneur, avec ses petites croix rouges. Il y en a beaucoup plus qu'au printemps."),
    D("karl", "neutre", "Le plan du Gouverneur, Stein. Il le présentera à la conférence de Trières, en novembre, à tous les officiers supérieurs."), D("karl", "neutre", "Puis il l'emportera à Berlin par le portail, en décembre, en personne. Il veut être là quand le Leader le lira."),
    D("karl", "joie", "Printemps prochain : trois divisions arrivent par le portail. Germie en premier : nous connaissons ses routes, grâce à une carte fausse au sud du fleuve que quelqu'un m'a rapportée."), D("karl", "joie", "Romen ensuite, s'il ne négocie pas. Les Targaiens après. Trois ans, d'après l'état-major, de Trières à la mer."),
    D("karl", "neutre", "Le Gouverneur dit qu'on a assez attendu. Chaque année ici, c'est une année de moins pour les familles qui attendent là-bas. Il y a encore des gens dans des caves, à Hambourg."),
    P("Hambourg, les caves. Père y a passé deux hivers. C'est dans mon dossier. Karl a lu mon dossier."),
    D("karl", "colereFroide", "Vahl dit : « Attendons, administrons, éduquons. » Dans trente ans, ces terres seront allemandes sans un coup de feu. Peut-être."), D("karl", "colereFroide", "Dans trente ans, Stein, Germie aura des canons. Ferrand fait déjà fondre des cloches. Le temps ne travaille pas pour nous. Il travaille pour ceux qui apprennent."),
    D("karl", "neutre", "Vous viendrez à la conférence. Avec la duchesse, et votre frère. Le Gouverneur l'a demandé lui-même."), D("karl", "neutre", "Il veut montrer aux officiers ce que quatre ans d'éducation ont donné. La duchesse est l'argument de la conférence. Et vous en êtes l'auteur."),
    CHOIX([
      { t: "« La guerre ouverte est la bonne logique, Oberleutnant. Je le dirai, s'il le faut. »", tag: "La guerre", effets: { colonie: 3, rel: { karl: 2 }, drapeaux: { avis9: "guerre" } }, suite: [
        A("neutre", "La guerre ouverte est la bonne logique, Oberleutnant. Germie se renforce chaque mois. Romen compte. Plus nous attendons, plus elle coûtera cher. Je le dirai à la conférence, s'il le faut."),
        D("karl", "joie", "Bien. Vous le direz devant tout le monde ? Le Gouverneur a besoin de voix qui ne viennent pas de l'état-major.")
      ] },
      { t: "« Trois divisions sur ce continent, c'est un incendie. Personne ne sait où il s'arrête. »", tag: "L'incendie", effets: { colonie: -1, traits: { lucidite: 2 }, drapeaux: { avis9: "prudence" } }, suite: [
        A("neutre", "Trois divisions sur ce continent, c'est un incendie, Oberleutnant. Germie brûlera. Romen brûlera peut-être."), A("neutre", "Mais le duché brûlera en premier, parce qu'il est sur la route. Et un incendie, personne ne sait où il s'arrête. Même pas celui qui l'allume."),
        D("karl", "colereFroide", "Vous prenez le point de vue du duché, Stein. C'est votre travail de le connaître. Ce n'est pas votre travail de l'adopter.")
      ] },
      { t: "« Je dirai ce que le Gouverneur me demandera de dire. »", tag: "Obéir", effets: { colonie: 1, traits: { discipline: 1 }, drapeaux: { avis9: "obeir" } }, suite: [
        A("neutre", "Je dirai ce que j'ai observé, Oberleutnant. Le Gouverneur jugera."),
        D("karl", "neutre", "Vous ne répondez pas. C'est noté.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c9_miroir")
  ]);

  LC.scene("c9_miroir", { acte: 37, titre: "La Conférence", lieu: "appartements", nomLieu: "Les appartements de la Duchesse, le grand miroir", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Novembre. La veille du départ pour Trières, la Duchesse fait venir sa fille dans ses appartements, devant le grand miroir de Venise qu'elle a apporté en dot."), N("La couturière a fini la robe de voyage pendant la nuit : bleu nuit, col haut, manches longues. Une robe de femme."),
    ENTRE("duchesse", "neutre"),
    N("Adelheid attend à la porte. On l'a fait appeler aussi. Elle ne sait pas pourquoi."),
    N("Alexandra se regarde dans le miroir. Elle a quinze ans. Elle a grandi de près d'une main depuis juillet. Les cheveux relevés, le col haut, la ligne des épaules, la taille marquée par la couture."), N("Elle penche la tête d'un côté, puis de l'autre, lentement, comme on regarde une inconnue qu'on croit avoir déjà vue quelque part."),
    D("duchesse", "triste", "Tu as les épaules de ta grand-mère."),
    SI(ducMort, [D("duchesse", "triste", "Ton père aurait… Il aurait été insupportable. Il aurait fait enfermer tous les garçons du duché dans la tour.")], [D("duchesse", "neutre", "Ton père va faire enfermer tous les garçons du duché dans la tour. Je l'ai déjà entendu y penser.")]),
    N("Alexandra se retourne vers la porte. Vers sa préceptrice. Elle a la même hauteur de regard qu'elle, maintenant."), N("Exactement la même. Ça s'est fait pendant l'automne, un centimètre après l'autre, sans que personne puisse dire quel jour."),
    EFFETS({ drapeaux: { alexAdulte: true } }),
    D("alexandra", "neutre", e => "Alors, " + appel(e) + " ? Tu me reconnais ?"),
    CHOIX([
      { t: "« Non. Et c'est très bien. »", tag: "Non", effets: { alexandra: 3, traits: { empathie: 1 } }, suite: [
        A("neutre", "Non. Pas tout à fait. Et c'est bien."),
        D("alexandra", "joie", "Pourquoi c'est bien ?"),
        A("neutre", "Parce que ce que tu es devenue, tu l'as choisi en partie. Ce n'est plus seulement ce qu'on t'a appris.")
      ] },
      { t: "« Je te reconnais. Tu te tiens comme moi. Ça va faire peur à Trières. »", tag: "Oui", effets: { colonie: 2, alexandra: 1, traits: { discipline: 1 } }, suite: [
        A("neutre", "Oui. Tu te tiens comme moi : le menton, les épaules, les mains derrière le dos quand tu écoutes. À Trières, ils le remarqueront."),
        D("duchesse", "neutre", "C'est bien ce qui m'inquiète, mademoiselle Stein.")
      ] }
    ]),
    P("Quatre ans. Une enfant qui trébuchait sur ses propres jupes, dans la grande salle, le premier jour."), P("Maintenant, elle me regarde à hauteur d'yeux. Ça s'est fait un centimètre après l'autre, et je l'ai vue tous les jours."),
    SORT("duchesse"), SORT("alexandra"),
    ALLER("c9_route")
  ]);

  LC.scene("c9_arrivee", { acte: 37, lieu: "trieres-ville", nomLieu: "Trières, l'hôtel des officiers", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Trières a changé depuis l'été. Il y a des chevaux de frise à l'entrée de la rue principale, et des soldats en armes devant le Gouvernement."), N("Des affiches neuves sur les murs : « Verdienst, Familie, Reich » et, en dessous, en plus petit, « Le temps de l'attente est fini »."),
    ENTRE("soldat-colonie", "neutre"),
    N("Au contrôle, un soldat vérifie les papiers deux fois. Il regarde Alexandra trois fois. Pas comme on regarde une indigène : comme on regarde une jeune femme dans une voiture d'état-major."),
    SORT("soldat-colonie"),
    ENTRE("licht", "joie"),
    N("Licht les attend devant l'hôtel des officiers, comme l'été dernier. Il a grandi lui aussi, un peu, et il a un galon de plus : Fähnrich."), N("Il ouvre la portière, se penche pour aider la duchesse à descendre, et s'arrête au milieu du geste."),
    D("licht", "surprise", "…Alexandra ?"),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "joie", "Tu ne me reconnais pas non plus ? Ta sœur ne m'a pas reconnue. Ma mère non plus. Je vais finir par me présenter à tout le monde."),
    D("licht", "joie", "Si, je… pardon. Je te reconnais. Tu es juste… plus grande. Sur le marchepied, surtout."),
    D("alexandra", "rire", "Alors aide-moi à descendre, Fähnrich."),
    N("Il lui tend la main. Il est rouge jusqu'aux oreilles. Elle descend. Elle n'est pas plus grande que lui, finalement : à peine plus petite. Il a l'air soulagé et déçu à la fois."),
    SI(e => (d(e).romLicht || 0) >= 1.5, [
      P("Il lui a tenu la main une seconde de plus que nécessaire. Elle ne l'a pas retirée."),
      CHOIX([
        { t: "Toussoter.", tag: "Toussoter", effets: { fn: rom("romLicht", -0.5), colonie: 1 }, suite: [N("Adelheid toussote. Licht lâche la main comme si elle brûlait. Alexandra rit. Il rit aussi, trop fort.")] },
        { t: "Regarder ailleurs. Les affiches.", tag: "Laisser", effets: { fn: rom("romLicht", 0.5), alexandra: 1 }, suite: [N("Adelheid regarde les affiches. « Le temps de l'attente est fini. » Derrière elle, la seconde de trop devient deux secondes.")] }
      ])
    ]),
    D("licht", "inquiet", "Adelheid. Il se passe des choses, ici. Les officiers ne mangent plus ensemble au mess. Ceux de l'Administration d'un côté, ceux de l'état-major de l'autre."), D("licht", "inquiet", "Mon chef de char dit que ça arrive avant les grandes décisions. Il dit aussi de ne pas poser de questions."),
    SORT("licht"), SORT("alexandra"),
    ALLER("c9_visite_portail")
  ]);

  LC.scene("c9_conference", { acte: 37, lieu: "salon-gouverneur", nomLieu: "La grande salle du Gouvernement, la conférence", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("La conférence a lieu dans le salon du Gouvernement, transformé en salle de guerre. Les cocktails de l'été ont disparu. Une immense carte du continent couvre le mur, sous le portrait d'Io."), N("Quarante officiers supérieurs, en deux blocs qui ne se mélangent pas. Les uniformes de l'état-major à droite. Ceux de l'Administration civile à gauche, autour de Vahl."),
    N("Alexandra est assise au premier rang, à la place des invités d'honneur, entre sa préceptrice et un général de blindés qui ne sait pas quoi lui dire. Elle a pris un carnet. Elle écrit."),
    ENTRE("gouverneur", "determination"),
    N("Le Gouverneur parle quarante minutes, sans notes. Il marche devant la carte. Il est brillant. Il fait rire la salle deux fois, la fait se taire trois fois."),
    D("gouverneur", "determination", "Messieurs. Il y a quatre ans, nous avons traversé un miroir avec trente mille hommes, des tracteurs et l'ordre de survivre."), D("gouverneur", "determination", "Nous avons survécu. Nous avons bâti des routes, une usine, un hôpital. Nous avons appris les langues et les coutumes. Tout cela était nécessaire."),
    D("gouverneur", "determination", "Mais nous ne sommes pas venus pour survivre. Nous sommes venus pour donner des terres à un peuple qui en manque."), D("gouverneur", "determination", "Et pendant que nous apprenons la langue des moines, des familles allemandes vivent dans des caves à Hambourg, à Brême, à Berlin. Chaque année d'attente, c'est une année que nous leur volons."),
    D("gouverneur", "sourireCruel", "Germie avale des royaumes pendant que nous administrons des cadastres. Romen compte nos balles. Dans cinq ans, ils sauront nous arrêter. Aujourd'hui, ils ne savent pas."), D("gouverneur", "sourireCruel", "Suffisamment de temps a passé, messieurs. En décembre, je porterai au Leader une demande de guerre ouverte. J'aimerais la porter avec vos signatures."),
    N("La droite de la salle applaudit. Debout. La gauche reste assise. Vahl se lève, lentement, quand les applaudissements se tarissent."),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "Excellence. Je serai bref."),
    D("vahl", "neutre", "Trente mille hommes ont survécu quatre ans sur ce continent parce que les royaumes d'Argoos ne se sont jamais coalisés contre nous. Et ils ne l'ont pas fait parce que chacun d'eux pensait pouvoir traiter avec nous séparément."), D("vahl", "neutre", "Une guerre ouverte supprime cette illusion. Germie, Romen, les Targaiens, les ducs : ils n'auront plus d'autre choix que de s'allier. Et nous serons ravitaillés une fois tous les deux ans."),
    D("vahl", "neutre", "Trois divisions suffisent pour gagner des batailles. Pas pour tenir un continent soulevé. Je ne signerai pas."),
    D("gouverneur", "rireMoqueur", "L'Oberst Vahl ne signera pas. C'est noté. L'Oberst Vahl n'a jamais commandé un régiment, c'est noté aussi."),
    N("Rires à droite. Silence à gauche. Puis le Gouverneur se tourne vers le premier rang. Vers Alexandra."),
    D("gouverneur", "joie", "Demandons plutôt à quelqu'un qui connaît ce continent de l'intérieur. Madame la duchesse de Vermillon."), D("gouverneur", "joie", "On m'a dit que vous saviez tout : le portail, le Reich, nos intentions. Alors, que pense le continent de notre guerre ?"),
    N("Quarante paires d'yeux. Alexandra ne se lève pas tout de suite. Elle regarde sa préceptrice. Une seconde."),
    CHOIX([
      { t: "Hocher la tête. Qu'elle dise ce qu'elle pense.", tag: "Sa voix", effets: { alexandra: 3, colonie: -1, drapeaux: { alexDiscours: "libre" } }, suite: [
        N("Adelheid hoche la tête. Alexandra se lève."),
        D("alexandra", "determination", "Excellence. Vous m'avez appris que le mérite se gagne. Mon peuple n'a pas encore eu le temps de mériter quoi que ce soit : il sort de vingt ans de Reyon."), D("alexandra", "determination", "Si la guerre vient maintenant, il n'aura rien eu le temps de mériter. Il mourra simplement. Je ne crois pas que ce soit ce que vous attendez de lui."),
        N("Silence. Puis Vahl applaudit. Seul, trois fois, lentement. Le Gouverneur sourit. Un sourire immense, sincère, et terrible."),
        D("gouverneur", "rire", "Stein, vous lui avez appris à utiliser mes propres discours. Je ne sais pas si je dois vous féliciter ou m'inquiéter.")
      ] },
      { t: "Se lever à sa place. « La duchesse est fatiguée du voyage. Je réponds pour elle. »", tag: "Répondre", effets: { colonie: 2, alexandra: -2, drapeaux: { alexDiscours: "adel" } }, suite: [
        A("neutre", "Excellence. La duchesse est fatiguée du voyage. Je réponds pour elle : une fille d'Argoos pense ce que son éducation lui a appris à penser. Elle pense que la Colonie est forte. Elle a raison."),
        D("gouverneur", "neutre", "Prudent, Stein. Vous ne vous engagez à rien. Je m'en souviendrai."),
        N("Alexandra se rassoit. Elle ne regarde plus sa préceptrice de toute la conférence. Elle écrit dans son carnet, très vite, en appuyant fort.")
      ] },
      { t: "Lui souffler, très bas : « Dis-lui que tu signeras ce que signera ton peuple. »", tag: "Souffler", effets: { alexandra: 1, traits: { lucidite: 1 }, drapeaux: { alexDiscours: "souffle" } }, suite: [
        A("neutre", "Dis-lui que tu signeras ce que signera ton peuple."),
        D("alexandra", "determination", "Excellence. Je signerai ce que mon peuple signera. Demandez-le-lui. Il est juste derrière les montagnes : il n'a pas encore de radio."),
        N("Rires, des deux côtés de la salle cette fois. Le Gouverneur rit aussi. Il note quelque chose sur son carton."),
        D("gouverneur", "joie", "Habile. Et sans conséquence, puisque son peuple ne peut pas répondre. Strategger m'avait prévenu, Stein : vous l'avez bien formée.")
      ] }
    ]),
    SORT("vahl"), SORT("gouverneur"),
    N("La conférence se termine sans vote. Le Gouverneur annonce qu'il recueillera les signatures demain, à dix heures, dans son bureau. Un par un. « Pour que chacun puisse signer sans être vu de ses amis. »"),
    ALLER("c9_mess_officiers")
  ]);

  LC.scene("c9_kessler", { acte: 37, lieu: "couloir", nomLieu: "Le couloir de l'hôtel, minuit", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("À minuit, on gratte à la porte de sa chambre d'hôtel. Une jeune femme en uniforme, sans casquette, les cheveux blonds tirés en chignon."), N("Une Leutnant, comme elle. Elle a un brassard blanc dans la main. Pas au bras : dans la main."),
    ENTRE("kessler", "neutre"),
    D("kessler", "neutre", "Leutnant Stein. Marga Kessler, Administration civile. L'Oberst souhaite vous voir. Ce soir. En civil, si possible. Seule."),
    N("Elle la conduit par l'escalier de service, une cour, une porte de cave, un autre escalier. Le bureau de Vahl, plein de livres, plein d'hommes aussi : six officiers, Fiedler parmi eux, revenu du duché sans prévenir."), N("Une carte de Trières sur la table, pas du continent. Des flèches au crayon rouge. Des brassards blancs empilés comme du linge propre."),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "Stein. Je ne vais pas vous faire perdre de temps avec des précautions. Vous comprendriez dans dix minutes de toute façon."),
    D("vahl", "neutre", "Demain, à dix heures, le Gouverneur aura ses signatures. Il en aura assez : l'état-major signera, et l'état-major a les chars. En décembre, il passe le portail avec."), D("vahl", "neutre", "Si Berlin accepte, nous perdons ce que quatre ans ont construit. S'il refuse, le Gouverneur ne rentrera pas à Trières pour obéir. Il me l'a dit un soir, sans détour. Il vous l'a dit aussi."),
    D("vahl", "triste", "Nous n'avons pas le choix. Avant dix heures, nous prenons le Gouvernement, la radio, le portail."), D("vahl", "triste", "Nous demanderons au Gouverneur de se rendre. Il passera le portail libre, et plaidera devant Berlin. Je préfère un procès à un cadavre."),
    D("vahl", "neutre", "Je ne vous demande pas de vous joindre à nous. Seulement de ne rien dire avant dix heures."), D("vahl", "neutre", "Et je vous préviens : demain matin, la duchesse et votre frère seront exposés. Gardez-les près de vous."),
    D("kessler", "neutre", "Les équipages de blindés obéissent à l'état-major. Votre frère sera du côté du Gouverneur sans l'avoir décidé. Nous connaissons la composition de chaque char."),
    CHOIX([
      { t: "« Je ne dirai rien. Jusqu'à dix heures. »", tag: "Se taire", effets: { traits: { lucidite: 1 }, drapeaux: { secretVahl: "garde" } }, suite: [
        A("neutre", "Je ne dirai rien, Herr Oberst. Jusqu'à dix heures. Ensuite, je ferai ce que je jugerai bon."),
        D("vahl", "neutre", "C'est tout ce que je demande. Pour la suite, je ne fais pas de pari sur vous.")
      ] },
      { t: "« Je vais prévenir le Gouverneur. Maintenant. »", tag: "Prévenir", effets: { colonie: 4, drapeaux: { secretVahl: "trahi" } }, suite: [
        A("neutre", "Je vais prévenir le Gouverneur, Herr Oberst. Maintenant. Vous le savez."),
        D("vahl", "triste", "Je m'y attendais. C'est pour cela que l'heure a été avancée il y a deux heures. Cinq heures du matin, pas dix."), D("vahl", "triste", "Vous arriverez au Gouvernement en même temps que nous. Allez-y, si vous le jugez juste. Je ne vous retiendrai pas."),
        D("kessler", "colereFroide", "Monsieur l'Oberst…"),
        D("vahl", "neutre", "Laissez, Kessler. Si nous la retenons de force, nous lui donnons raison de nous combattre.")
      ] },
      { t: "Prendre un brassard blanc. Le mettre dans sa poche.", tag: "Le brassard", effets: { colonie: -3, traits: { lucidite: 1 }, drapeaux: { secretVahl: "brassard" } }, suite: [
        N("Elle prend un brassard sur la pile. Elle ne le met pas. Elle le plie et le glisse dans la poche intérieure de son manteau, à côté du billet de Clovis, de l'hiver dernier, qu'elle a toujours."),
        D("vahl", "neutre", "Prenez-le. Ce n'est pas un serment. C'est un moyen d'être reconnue, demain, par nos hommes."),
        A("neutre", "Je le prends, Herr Oberst. Je ne promets pas de le porter.")
      ] }
    ]),
    SORT("vahl"), SORT("kessler"),
    ALLER("c9_veille")
  ]);

  LC.scene("c9_veille", { acte: 37, lieu: "chambre", nomLieu: "La chambre de l'hôtel, trois heures du matin", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Elle ne dort pas. À trois heures, elle va frapper chez Licht, au bout du couloir. Il ouvre en pyjama, les cheveux en épi, un livre de Vahl sur la danse de la Saint-Jean à la main."),
    ENTRE("licht", "surprise"),
    D("licht", "surprise", "Adelheid ? Il est trois heures !"),
    A("neutre", "Habille-toi. Tenue de campagne. Ton pistolet. Demain matin, tu ne vas pas à ton char, quoi qu'on te dise. Tu restes avec Alexandra et moi."),
    D("licht", "inquiet", "Mais mon chef de char… On a revue à huit heures…"),
    A("neutre", "Il n'y aura pas de revue à huit heures, Lili."),
    N("Il la regarde. Ses yeux pâles, froids, qui ne laissent rien passer. Puis son visage, qui laisse tout passer. Il comprend sans comprendre. Il hoche la tête."),
    D("licht", "neutre", "D'accord. Je réveille Alexandra ?"),
    A("neutre", "Je m'en occupe."),
    ENTRE("alexandra", "surprise"),
    N("Alexandra est déjà réveillée. Assise à sa fenêtre, habillée, la robe bleu nuit, les bottes de cheval. Elle regarde la rue vide, les lampadaires qui s'éteindront à six heures précises."),
    D("alexandra", "neutre", e => "Il va se passer quelque chose, " + appel(e) + ". Les sentinelles ont changé à deux heures. Celles d'avant avaient des casques. Celles de maintenant ont des brassards blancs sous leurs manches. On les voit quand elles lèvent le bras pour fumer."),
    P("Elle l'a vu avant moi. Elle compte les cigarettes à sa fenêtre."),
    SI(e => !!d(e).alexTire, [N("Sous l'oreiller, il y a le petit Luger de réserve. Celui de l'hiver, celui du siège. Elle l'a gardé."), N("Elle le sort, vérifie le chargeur, le glisse dans la poche de sa robe. Personne ne lui a dit de le faire.")]),
    SI(e => (d(e).romLicht || 0) >= 2, [
      N("Licht frappe à la porte entrouverte, habillé, le pistolet à la ceinture, le calot de travers. Il regarde Alexandra en robe de voyage, assise à la fenêtre dans le noir."),
      D("licht", "neutre", "Je reste devant ta porte jusqu'au matin."),
      D("alexandra", "joie", "Contre qui ?"),
      D("licht", "joie", "Je ne sais pas encore. Je préfère être là quand je le saurai."),
      EFFETS({ fn: rom("romLicht", 0.5) })
    ]),
    N("À quatre heures cinquante-huit, les lampadaires de Trières s'éteignent tous en même temps. Une heure trop tôt. Quelqu'un, à l'usine électrique, a appuyé sur un bouton."),
    SORT("licht"), SORT("alexandra"),
    ALLER("c9_aube")
  ]);

  Object.keys(LC.scenes).filter(id => id.startsWith('c9_')).forEach(id => { LC.scenes[id].age = 15; });
})();
