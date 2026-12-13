/* Chapitre IX — La Fracture. Actes 36 et 37 (route Colonie) : l'été, Alexandra qui grandit, Fiedler, la conférence de Trières.
   Le choix de la route se fait à la première scène : Colonie > 60, pas vassal de Germie, révélation complète à la rivière,
   Alexandra ≥ 50. Sinon, la route médiévale (fichier 06). */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort } = LC.c8;
  const col = e => e.jauges.colonie;
  const lichtDuche = e => !!d(e).lichtVient;
  const routeColonie = e => col(e) > 60 && d(e).vassal !== "germie" && d(e).revele === "tout" && e.jauges.alexandra >= 50;
  LC.c9 = { d, appel, Appel, rom, ducMort, col, lichtDuche, routeColonie, camp: e => d(e).camp, vivantLicht: e => !d(e).lichtMort };

  LC.scene("c9_ete", { debutChapitre: 9, acte: 36, titre: "L'Été de Vermillon", carte: ["Chapitre IX", "La Fracture"], lieu: "jardin", nomLieu: "Le jardin du château, juillet", tenue: "colonie", garde: "faible", presents: [] }, [
    EFFETS({ soupcons: -6, fn: e => { e.drapeaux.route9 = routeColonie(e) ? "colonie" : "medieval"; } }),
    SI(e => d(e).route9 === "medieval", [ALLER("c9m_ete")]),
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
      { t: "« En un été. Père disait que je sortais de mes chaussures comme un serpent de sa peau. »", tag: "Souvenir", effets: { alexandra: 2, famille: 1 }, suite: [
        A("neutre", "En un été. Quatorze ans, quinze ans. Père disait que je sortais de mes chaussures comme un serpent de sa peau. Il a dû vendre sa montre pour m'en acheter deux paires."),
        D("alexandra", "joie", "Tu ne parles presque jamais de ton père."),
        A("neutre", "Non. Il parle assez pour deux, dans ses lettres.")
      ] },
      { t: "« Je ne me souviens pas. À ton âge, je m'entraînais. On ne regardait pas nos robes. »", tag: "Sec", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Je ne me souviens pas. À ton âge, j'étais à l'école des cadettes. On ne regardait pas nos robes : on n'en avait pas. On regardait si les bottes tenaient."),
        D("alexandra", "neutre", "Tu n'as jamais été une jeune fille, alors."),
        A("neutre", "J'ai été une jeune fille en uniforme. C'est une espèce à part.")
      ] }
    ]),
    N("Ce jour-là, pour la première fois, quand elles marchent côte à côte dans l'allée des tilleuls, le haut de la tête d'Alexandra arrive à l'épaule de sa préceptrice. Pas au-dessus. Pas encore."),
    P("À l'épaule. L'an dernier, elle arrivait au coude. Elle ne s'en rend pas compte. Moi, je compte."),
    SORT("alexandra"),
    ALLER("c9_lettre_pere")
  ]);

  LC.scene("c9_fiedler", { acte: 36, lieu: "baraque-garnison", nomLieu: "La baraque de la garnison, la relève", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Fin juillet, la moitié de la garnison du duché est relevée. Les hommes de Karl repartent à Trières en camion. D'autres arrivent, une section complète, avec un officier que personne ne connaît."),
    ENTRE("fiedler", "neutre"),
    N("Le Hauptmann Reinhold Fiedler a trente-cinq ans, des cheveux châtains coupés court, une alliance, et des lunettes de lecture qu'il range dans sa poche de poitrine avec soin."), N("Il serre la main du capitaine du duché avant de serrer celle de Karl. Les deux hommes le remarquent."),
    D("fiedler", "neutre", "Leutnant Stein. L'Oberst Vahl vous salue. Il m'a dit que vous préfériez le thé au schnaps. J'ai apporté du thé."),
    ENTRE("karl", "colereFroide"),
    D("karl", "colereFroide", "Le Hauptmann Fiedler est envoyé par l'Administration civile. Pas par le Gouverneur. Pour « superviser la sécurité des chantiers ». Comme si mes hommes ne savaient pas garder un rouleau compresseur."),
    D("fiedler", "neutre", "Vos hommes savent garder un rouleau compresseur, Oberleutnant. Ils savent moins bien le faire avancer. Le Gouverneur a signé mon affectation. Je peux vous montrer sa signature."),
    D("karl", "mepris", "Le Gouverneur signe tout ce que Vahl lui met sous le nez à l'heure du déjeuner. C'est un défaut que je lui connais."),
    SORT("karl"),
    N("Le soir, Fiedler l'invite à boire le thé dans son bureau, une ancienne remise à bois qu'il a fait chauler. Une photo d'une femme et de deux enfants sur la caisse qui sert de bureau."), N("Des livres en allemand, et un en langue d'Argoos, une grammaire, avec un crayon glissé à la page des verbes irréguliers."),
    D("fiedler", "neutre", "Ma femme et mes enfants sont à Brême. Ils devaient venir à la prochaine ouverture du portail. En décembre. Vous savez ce que le Gouverneur veut faire, en décembre ?"),
    A("neutre", "Il veut beaucoup de choses, Herr Hauptmann."),
    D("fiedler", "neutre", "Il veut demander à Berlin l'autorisation d'une guerre ouverte. Contre Germie, contre Romen, contre tout ce qui se trouve entre nous et la mer."), D("fiedler", "neutre", "Il dit que suffisamment de temps a passé. Que chaque année de patience, c'est du temps volé au peuple allemand qui attend ses nouvelles terres."),
    D("fiedler", "triste", "Et si Berlin dit oui, la prochaine ouverture n'amènera pas ma femme et mes enfants. Elle amènera trois divisions et des cercueils vides pour les remplir. Je préfère le thé."),
    CHOIX([
      { t: "« Pourquoi vous me dites ça, Herr Hauptmann ? »", tag: "Méfiance", effets: { traits: { lucidite: 1 } }, suite: [
        A("neutre", "Pourquoi vous me dites ça ? Je pourrais le répéter à l'Oberleutnant avant la fin de votre tasse."),
        D("fiedler", "neutre", "Vous pourriez. L'Oberst Vahl dit que vous ne le ferez pas. Il dit que vous êtes quelqu'un qui écoute d'abord et qui décide ensuite."), D("fiedler", "neutre", "Il est rare qu'il se trompe sur les gens. Il se trompe sur le thé, parfois."),
        P("Vahl m'a envoyé un homme avec une photo de ses enfants. Il sait exactement où appuyer. Il a raison, en plus : j'écoute.")
      ] },
      { t: "« La guerre ouverte, c'est la logique de la Colonie. Nous sommes venus pour ça. »", tag: "La ligne", effets: { colonie: 2, traits: { discipline: 1 }, drapeaux: { fiedlerFroid: true } }, suite: [
        A("neutre", "La guerre ouverte, c'est la logique de la Colonie, Herr Hauptmann. Trente mille hommes ne traversent pas un miroir pour faire des écoles. Nous sommes venus pour ça. Vous le saviez en signant."),
        D("fiedler", "neutre", "Je le savais. J'avais vingt-huit ans et pas d'enfants. Les gens changent. Les logiques aussi, à force."),
        N("Il remet ses lunettes dans sa poche. Il ne parle plus de décembre de la soirée.")
      ] },
      { t: "Ne rien dire. Boire le thé.", tag: "Silence", effets: { traits: { discipline: 0.5, lucidite: 0.5 } }, suite: [
        N("Elle boit le thé. Il est bon, bien meilleur que celui de la cantine. Fiedler ne dit plus rien non plus. Ils écoutent la pluie sur le toit de la remise."),
        P("Le silence, chez moi, c'est un « peut-être » très poli. Le Gouverneur l'a dit. Fiedler l'a entendu de Vahl, j'imagine.")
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
    P("Elle sait tout. Je le lui ai dit à la rivière, il y a un an et demi. Elle a choisi de rester à côté de moi quand même. Maintenant, d'autres viennent lui demander ce qu'elle a fait de ce choix."),
    D("alexandra", "determination", "Il y a deux Colonies, n'est-ce pas ? Celle de Vahl et celle du Gouverneur. Et elles ne veulent pas la même chose de moi."),
    CHOIX([
      { t: "« Il n'y a qu'une Colonie. Elle a deux têtes, en ce moment. Ça ne dure jamais. »", tag: "Une Colonie", effets: { colonie: 2, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Il n'y a qu'une Colonie, Sophie. Elle a deux têtes, en ce moment. Ça ne dure jamais, une bête à deux têtes. L'une finit par manger l'autre."),
        D("alexandra", "neutre", "Laquelle ?"),
        A("neutre", "Celle qui aura faim la première.")
      ] },
      { t: "« Oui. Et un jour, ils te demanderont de choisir. Pas tout de suite. Prépare ta réponse. »", tag: "Préparer", effets: { alexandra: 2, traits: { lucidite: 1, discipline: 0.5 } }, suite: [
        A("neutre", "Oui. Vahl veut une duchesse qui administre avec lui. Le Gouverneur veut une duchesse qui obéit à côté de lui."), A("neutre", "Un jour, ils te demanderont de choisir. Prépare ta réponse maintenant. Le jour venu, tu n'auras pas le temps."),
        D("alexandra", "neutre", "Et toi, tu me demanderas quoi, ce jour-là ?"),
        A("neutre", "Rien. Je serai trop occupée à te garder en vie.")
      ] },
      { t: "« Ce n'est pas ton affaire. Ce sont nos affaires, à nous, les Allemands. »", tag: "Écarter", effets: { alexandra: -2, colonie: 1 }, suite: [
        A("neutre", "Ce n'est pas ton affaire, Sophie. Ce sont nos affaires, à nous, les Allemands. Les disputes de famille ne regardent pas les invités."),
        D("alexandra", "colere", "Je suis votre invitée depuis quatre ans. Et c'est ma maison."),
        P("Elle a raison sur les deux points. Je déteste quand elle a raison sur les deux points.")
      ] }
    ]),
    N("Elles reprennent la leçon. À la fin, quand Alexandra se lève pour sortir, elle se tient droite dans l'embrasure de la porte, et Adelheid remarque que leurs yeux sont presque à la même hauteur. Presque."),
    SORT("alexandra"),
    ALLER("c9_vendanges")
  ]);

  LC.scene("c9_karl_plan", { acte: 36, lieu: "salle-conseil", nomLieu: "La salle du conseil, un soir d'octobre", tenue: "colonie", nuit: true, garde: "faible", presents: ["karl:neutre"] }, [
    N("Un soir d'octobre, Karl étale une carte sur la table du conseil vide. Pas celle du duché."), N("Celle du continent, la grande, celle du bureau du Gouverneur, avec ses petites croix rouges. Il y en a beaucoup plus qu'au printemps."),
    D("karl", "neutre", "Le plan du Gouverneur, Stein. Il le présentera à la conférence de Trières, en novembre, à tous les officiers supérieurs."), D("karl", "neutre", "Puis il l'emportera à Berlin par le portail, en décembre, en personne. Il veut être là quand le Leader le lira."),
    D("karl", "joie", "Printemps prochain : trois divisions arrivent par le portail. Germie en premier : nous connaissons ses routes, grâce à une carte fausse au sud du fleuve que quelqu'un m'a rapportée."), D("karl", "joie", "Romen ensuite. Les Targaiens n'en parlons pas, ils compteront leurs morts. En trois ans, de Trières à la mer."),
    D("karl", "neutre", "Le Gouverneur dit que nous avons assez attendu. Que chaque année de patience est une année volée au peuple allemand. Il a raison. Il y a des familles à Hambourg qui vivent encore dans des caves."),
    P("Hambourg. Les caves. Père a vécu dans une cave deux hivers. Karl le sait : c'est dans mon dossier. Il ne le dit pas par hasard."),
    D("karl", "colereFroide", "Et les tièdes disent non. Vahl dit : « Attendons, administrons, éduquons. » Il veut que nos petits-enfants aient ces terres."), D("karl", "colereFroide", "Le Gouverneur veut que nos enfants les aient. Moi, je veux les avoir moi-même. J'ai trente-neuf ans."),
    D("karl", "neutre", "Vous viendrez à la conférence. Avec la duchesse, et votre frère. Le Gouverneur l'a demandé lui-même."), D("karl", "neutre", "Il veut montrer à tout le monde ce que la Colonie a fait d'une enfant d'Argoos. Vous êtes sa meilleure preuve, Stein. Ne la gâchez pas."),
    CHOIX([
      { t: "« La guerre ouverte est la bonne logique, Oberleutnant. Je le dirai, s'il le faut. »", tag: "La guerre", effets: { colonie: 3, rel: { karl: 2 }, drapeaux: { avis9: "guerre" } }, suite: [
        A("neutre", "La guerre ouverte est la bonne logique, Oberleutnant. Germie se renforce chaque mois. Romen compte. Plus nous attendons, plus elle coûtera cher. Je le dirai à la conférence, s'il le faut."),
        D("karl", "joie", "Voilà. Voilà Stein. Celle de l'école des cadettes. Je commençais à croire que Vahl vous l'avait diluée dans du thé.")
      ] },
      { t: "« Trois divisions sur ce continent, c'est un incendie. Personne ne sait où il s'arrête. »", tag: "L'incendie", effets: { colonie: -1, traits: { lucidite: 2 }, drapeaux: { avis9: "prudence" } }, suite: [
        A("neutre", "Trois divisions sur ce continent, c'est un incendie, Oberleutnant. Germie brûlera. Romen brûlera peut-être."), A("neutre", "Mais le duché brûlera en premier, parce qu'il est sur la route. Et un incendie, personne ne sait où il s'arrête. Même pas celui qui l'allume."),
        D("karl", "colereFroide", "Vous parlez comme une indigène, Stein. Faites attention. Le Gouverneur aime les indigènes, mais pas chez ses officiers.")
      ] },
      { t: "« Je dirai ce que le Gouverneur me demandera de dire. »", tag: "Obéir", effets: { colonie: 1, traits: { discipline: 1 }, drapeaux: { avis9: "obeir" } }, suite: [
        A("neutre", "Je dirai ce que le Gouverneur me demandera de dire, Oberleutnant."),
        D("karl", "neutre", "Ce qui ne répond pas à la question. Vous devenez diplomate. C'est Romen, ça. Ils vous ont contaminée.")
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
    D("duchesse", "triste", "Tu as les épaules de ta grand-mère. Elle était la plus belle femme de trois duchés. Elle le savait. Ça ne l'a pas aidée."),
    SI(ducMort, [D("duchesse", "triste", "Ton père aurait… Il aurait été insupportable. Il aurait fait enfermer tous les garçons du duché dans la tour.")], [D("duchesse", "neutre", "Ton père va faire enfermer tous les garçons du duché dans la tour. Je l'ai déjà entendu y penser.")]),
    N("Alexandra se retourne vers la porte. Vers sa préceptrice. Elle a la même hauteur de regard qu'elle, maintenant."), N("Exactement la même. Ça s'est fait pendant l'automne, un centimètre après l'autre, sans que personne puisse dire quel jour."),
    EFFETS({ drapeaux: { alexAdulte: true } }),
    D("alexandra", "neutre", e => "Alors, " + appel(e) + " ? Tu me reconnais ?"),
    CHOIX([
      { t: "« Non. Et c'est très bien. »", tag: "Non", effets: { alexandra: 3, traits: { empathie: 1 } }, suite: [
        A("neutre", "Non. Et c'est très bien. On ne doit jamais reconnaître tout à fait quelqu'un qu'on a éduqué. Sinon, c'est qu'on a fabriqué une copie."),
        D("alexandra", "joie", "Je ne suis pas une copie ?"),
        A("neutre", "Tu as gardé la moitié de mes défauts. Tu as trouvé les tiens toi-même. C'est la définition d'une personne.")
      ] },
      { t: "« Je te reconnais. Tu te tiens comme moi. Ça va faire peur à Trières. »", tag: "Oui", effets: { colonie: 2, alexandra: 1, traits: { discipline: 1 } }, suite: [
        A("neutre", "Je te reconnais. Tu te tiens comme moi : le menton, les épaules, les mains derrière le dos quand tu écoutes. Ça va faire peur à Trières. Le Gouverneur va adorer."),
        D("duchesse", "neutre", "C'est bien ce qui m'inquiète, mademoiselle Stein.")
      ] }
    ]),
    P("Quatre ans. Une enfant qui trébuchait sur ses propres jupes, dans la grande salle, le premier jour."), P("Maintenant une jeune femme qui me regarde dans les yeux sans lever la tête. Je ne l'ai pas vue arriver. Je l'ai regardée tous les jours."),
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
    D("licht", "joie", "Si ! Si, je… vous… tu… Je te reconnais. C'est juste que… tu es plus grande que moi, sur le marchepied."),
    D("alexandra", "rire", "Alors descends-moi du marchepied, Fähnrich."),
    N("Il lui tend la main. Il est rouge jusqu'aux oreilles. Elle descend. Elle n'est pas plus grande que lui, finalement : à peine plus petite. Il a l'air soulagé et déçu à la fois."),
    SI(e => (d(e).romLicht || 0) >= 1.5, [
      P("Il a gardé la main d'Alexandra une seconde de trop. Elle l'a laissée. Personne d'autre n'a vu. Moi, si. Je vois tout. C'est mon métier, et parfois c'est une malédiction."),
      CHOIX([
        { t: "Toussoter.", tag: "Toussoter", effets: { fn: rom("romLicht", -0.5), colonie: 1 }, suite: [N("Adelheid toussote. Licht lâche la main comme si elle brûlait. Alexandra rit. Il rit aussi, trop fort.")] },
        { t: "Regarder ailleurs. Les affiches.", tag: "Laisser", effets: { fn: rom("romLicht", 0.5), alexandra: 1 }, suite: [N("Adelheid regarde les affiches. « Le temps de l'attente est fini. » Derrière elle, la seconde de trop devient deux secondes.")] }
      ])
    ]),
    D("licht", "inquiet", "Adelheid. Il se passe des choses, ici. Les officiers ne mangent plus ensemble au mess. Ceux de l'Administration d'un côté, ceux de l'état-major de l'autre."), D("licht", "inquiet", "Mon chef de char dit que c'est normal avant une grande décision. Il dit ça en nettoyant son pistolet."),
    SORT("licht"), SORT("alexandra"),
    ALLER("c9_visite_portail")
  ]);

  LC.scene("c9_conference", { acte: 37, lieu: "salon-gouverneur", nomLieu: "La grande salle du Gouvernement, la conférence", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("La conférence a lieu dans le salon du Gouvernement, transformé en salle de guerre. Les cocktails de l'été ont disparu. Une immense carte du continent couvre le mur, sous le portrait d'Io."), N("Quarante officiers supérieurs, en deux blocs qui ne se mélangent pas. Les uniformes de l'état-major à droite. Ceux de l'Administration civile à gauche, autour de Vahl."),
    N("Alexandra est assise au premier rang, à la place des invités d'honneur, entre sa préceptrice et un général de blindés qui ne sait pas quoi lui dire. Elle a pris un carnet. Elle écrit."),
    ENTRE("gouverneur", "determination"),
    N("Le Gouverneur parle quarante minutes, sans notes. Il marche devant la carte. Il est brillant. Il fait rire la salle deux fois, la fait se taire trois fois."),
    D("gouverneur", "determination", "Messieurs. Il y a quatre ans, nous avons traversé un miroir avec trente mille hommes, des tracteurs et l'ordre de survivre."), D("gouverneur", "determination", "Nous avons survécu. Nous avons bâti. Nous avons appris. Nous avons même appris à skier."),
    D("gouverneur", "determination", "Mais nous ne sommes pas venus pour survivre. Nous sommes venus pour donner des terres à un peuple qui en manque."), D("gouverneur", "determination", "Et pendant que nous apprenons la langue des moines, des familles allemandes vivent dans des caves à Hambourg, à Brême, à Berlin. Chaque année d'attente, c'est une année que nous leur volons."),
    D("gouverneur", "sourireCruel", "Germie avale des royaumes pendant que nous administrons des cadastres. Romen compte nos balles. Dans cinq ans, ils sauront nous arrêter. Aujourd'hui, ils ne savent pas."), D("gouverneur", "sourireCruel", "Suffisamment de temps a passé, messieurs. En décembre, je porterai au Leader une demande de guerre ouverte. J'aimerais la porter avec vos signatures."),
    N("La droite de la salle applaudit. Debout. La gauche reste assise. Vahl se lève, lentement, quand les applaudissements se tarissent."),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "Excellence. Je n'ai que trois minutes de choses à dire, et pas de plaisanterie, je vous prie de m'en excuser."),
    D("vahl", "neutre", "Trente mille hommes ont survécu parce que les gens d'Argoos ne se sont jamais unis contre nous. Ils ne se sont pas unis parce que nous leur avons donné des routes, des médecins, des écoles."), D("vahl", "neutre", "Une guerre ouverte leur donnera une raison de s'unir. Germie, Romen, les Targaiens, les ducs : tous contre nous, et le portail ouvert une fois tous les deux ans pour nous ravitailler."),
    D("vahl", "neutre", "Trois divisions, c'est beaucoup. Un continent, c'est davantage. Je ne signerai pas."),
    D("gouverneur", "rireMoqueur", "Ma nourrice ne signera pas. Nous voilà terrifiés."),
    N("Rires à droite. Silence à gauche. Puis le Gouverneur se tourne vers le premier rang. Vers Alexandra."),
    D("gouverneur", "joie", "Et si nous demandions à l'intéressée ? Madame la duchesse de Vermillon. Quatre ans d'éducation allemande."), D("gouverneur", "joie", "Vous savez tout, on me l'a rapporté : le portail, le Reich, nos plans. Que pense une fille d'Argoos de notre guerre ?"),
    N("Quarante paires d'yeux. Alexandra ne se lève pas tout de suite. Elle regarde sa préceptrice. Une seconde."),
    CHOIX([
      { t: "Hocher la tête. Qu'elle dise ce qu'elle pense.", tag: "Sa voix", effets: { alexandra: 3, colonie: -1, drapeaux: { alexDiscours: "libre" } }, suite: [
        N("Adelheid hoche la tête. Alexandra se lève."),
        D("alexandra", "determination", "Excellence. Vous m'avez appris que le mérite se gagne. Mon peuple n'a pas encore eu le temps de mériter quoi que ce soit : il sort de vingt ans de Reyon."), D("alexandra", "determination", "Si la guerre vient maintenant, il ne méritera rien. Il mourra. Et on ne peut pas aimer un peuple mort, même s'il l'aurait mérité."),
        N("Silence. Puis Vahl applaudit. Seul, trois fois, lentement. Le Gouverneur sourit. Un sourire immense, sincère, et terrible."),
        D("gouverneur", "rire", "Stein ! Vous lui avez appris à me citer contre moi-même. C'est magnifique. Je vais devoir vous fusiller toutes les deux.")
      ] },
      { t: "Se lever à sa place. « La duchesse est fatiguée du voyage. Je réponds pour elle. »", tag: "Répondre", effets: { colonie: 2, alexandra: -2, drapeaux: { alexDiscours: "adel" } }, suite: [
        A("neutre", "Excellence. La duchesse est fatiguée du voyage. Je réponds pour elle : une fille d'Argoos pense ce que son éducation lui a appris à penser. Elle pense que la Colonie est forte. Elle a raison."),
        D("gouverneur", "neutre", "Une réponse parfaite, Stein. Parfaitement vide. Je vous en remercie."),
        N("Alexandra se rassoit. Elle ne regarde plus sa préceptrice de toute la conférence. Elle écrit dans son carnet, très vite, en appuyant fort.")
      ] },
      { t: "Lui souffler, très bas : « Dis-lui que tu signeras ce que signera ton peuple. »", tag: "Souffler", effets: { alexandra: 1, traits: { lucidite: 1 }, drapeaux: { alexDiscours: "souffle" } }, suite: [
        A("neutre", "Dis-lui que tu signeras ce que signera ton peuple."),
        D("alexandra", "determination", "Excellence. Je signerai ce que mon peuple signera. Demandez-le-lui. Il est juste derrière les montagnes : il n'a pas encore de radio."),
        N("Rires, des deux côtés de la salle cette fois. Le Gouverneur rit aussi. Il note quelque chose sur son carton."),
        D("gouverneur", "joie", "Joli. Inutile, mais joli. Strategger a dit ça de vous un jour, Stein. Il avait raison.")
      ] }
    ]),
    SORT("vahl"), SORT("gouverneur"),
    N("La conférence se termine sans vote. Le Gouverneur annonce qu'il recueillera les signatures demain, à dix heures, dans son bureau. Un par un. « Pour que chacun puisse signer sans être vu de ses amis. »"),
    ALLER("c9_mess_officiers")
  ]);

  LC.scene("c9_kessler", { acte: 37, lieu: "couloir", nomLieu: "Le couloir de l'hôtel, minuit", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("À minuit, on gratte à la porte de sa chambre d'hôtel. Une jeune femme en uniforme, sans casquette, les cheveux blonds tirés en chignon."), N("Une Leutnant, comme elle. Elle a un brassard blanc dans la main. Pas au bras : dans la main."),
    ENTRE("kessler", "neutre"),
    D("kessler", "neutre", "Leutnant Stein. Marga Kessler, Administration civile. L'Oberst veut vous voir. Maintenant. Pas en uniforme : en manteau. Et pas votre frère, et pas la duchesse."),
    N("Elle la conduit par l'escalier de service, une cour, une porte de cave, un autre escalier. Le bureau de Vahl, plein de livres, plein d'hommes aussi : six officiers, Fiedler parmi eux, revenu du duché sans prévenir."), N("Une carte de Trières sur la table, pas du continent. Des flèches au crayon rouge. Des brassards blancs empilés comme du linge propre."),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "Stein. Je ne vais pas vous offrir de thé, il est trop tard pour le thé. Je vais vous dire la vérité, parce que vous la devinerez dans dix minutes de toute façon."),
    D("vahl", "neutre", "Demain, à dix heures, le Gouverneur aura ses signatures. Il en aura assez : l'état-major signera, et l'état-major a les chars. En décembre, il passe le portail avec."), D("vahl", "neutre", "Si Berlin dit oui, ce continent brûle. Si Berlin dit non, il reviendra roi, il me l'a dit lui-même un soir de cognac. Il vous l'a dit aussi, je crois."),
    D("vahl", "triste", "Nous n'avons pas le choix. Avant dix heures, nous prenons le Gouvernement, la radio, le portail."), D("vahl", "triste", "Nous demandons au Gouverneur de se rendre. Personne n'a envie qu'il meure. Lui, peut-être, en a envie. Il a toujours aimé les fins."),
    D("vahl", "neutre", "Je ne vous demande pas de vous joindre à nous ce soir. Je vous demande de ne rien dire jusqu'à dix heures."), D("vahl", "neutre", "Et je vous préviens, par honnêteté : demain matin, Trières sera un endroit dangereux pour une jeune duchesse et un Fähnrich de blindés."),
    D("kessler", "neutre", "Les blindés sont avec l'état-major. Votre frère sera dans le mauvais camp dès l'aube, sans le savoir. Nous savons qui est dans chaque char."),
    CHOIX([
      { t: "« Je ne dirai rien. Jusqu'à dix heures. »", tag: "Se taire", effets: { traits: { lucidite: 1 }, drapeaux: { secretVahl: "garde" } }, suite: [
        A("neutre", "Je ne dirai rien, Herr Oberst. Jusqu'à dix heures. Ensuite, je ferai ce que je jugerai bon."),
        D("vahl", "neutre", "C'est tout ce que je demande. Ensuite, vous ferez ce que vous ferez. Je vous connais assez pour ne pas parier dessus.")
      ] },
      { t: "« Je vais prévenir le Gouverneur. Maintenant. »", tag: "Prévenir", effets: { colonie: 4, drapeaux: { secretVahl: "trahi" } }, suite: [
        A("neutre", "Je vais prévenir le Gouverneur, Herr Oberst. Maintenant. Vous le savez."),
        D("vahl", "triste", "Je le savais. C'est pour ça que la décision a été prise il y a deux heures d'avancer l'heure. Pas dix heures : cinq heures du matin."), D("vahl", "triste", "Vous arriverez au Gouvernement en même temps que nous, Stein. Courez, si vous voulez. Je ne vous retiendrai pas."),
        D("kessler", "colereFroide", "Monsieur l'Oberst…"),
        D("vahl", "neutre", "Laissez-la, Kessler. On ne retient pas quelqu'un qui pense. On espère seulement qu'il pensera à temps.")
      ] },
      { t: "Prendre un brassard blanc. Le mettre dans sa poche.", tag: "Le brassard", effets: { colonie: -3, traits: { lucidite: 1 }, drapeaux: { secretVahl: "brassard" } }, suite: [
        N("Elle prend un brassard sur la pile. Elle ne le met pas. Elle le plie et le glisse dans la poche intérieure de son manteau, à côté du billet de Clovis, de l'hiver dernier, qu'elle a toujours."),
        D("vahl", "neutre", "Ça ne vous engage à rien, Stein. C'est un morceau de tissu."),
        A("neutre", "Tout ce qui m'a engagée, Herr Oberst, c'étaient des morceaux de papier. Le tissu, c'est nouveau.")
      ] }
    ]),
    SORT("vahl"), SORT("kessler"),
    ALLER("c9_veille")
  ]);

  LC.scene("c9_veille", { acte: 37, lieu: "chambre", nomLieu: "La chambre de l'hôtel, trois heures du matin", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Elle ne dort pas. À trois heures, elle va frapper chez Licht, au bout du couloir. Il ouvre en pyjama, les cheveux en épi, un livre de Vahl sur la danse de la Saint-Jean à la main."),
    ENTRE("licht", "surprise"),
    D("licht", "surprise", "Adelheid ? Il est trois heures !"),
    A("neutre", "Habille-toi. En tenue de campagne. Prends ton pistolet. Ne va pas à ton char demain matin, quoi qu'on te dise. Reste avec moi et avec Alexandra."),
    D("licht", "inquiet", "Mais mon chef de char… On a revue à huit heures…"),
    A("neutre", "Il n'y aura pas de revue à huit heures, Lili."),
    N("Il la regarde. Ses yeux pâles, froids, qui ne laissent rien passer. Puis son visage, qui laisse tout passer. Il comprend sans comprendre. Il hoche la tête."),
    D("licht", "neutre", "D'accord. Je réveille Alexandra ?"),
    A("neutre", "Je m'en occupe."),
    ENTRE("alexandra", "surprise"),
    N("Alexandra est déjà réveillée. Assise à sa fenêtre, habillée, la robe bleu nuit, les bottes de cheval. Elle regarde la rue vide, les lampadaires qui s'éteindront à six heures précises."),
    D("alexandra", "neutre", e => "Il va se passer quelque chose, " + appel(e) + ". Les sentinelles ont changé à deux heures. Celles d'avant avaient des casques. Celles de maintenant ont des brassards blancs sous leurs manches. On les voit quand elles lèvent le bras pour fumer."),
    P("Elle l'a vu avant moi. Depuis sa fenêtre, à trois heures du matin, en comptant les cigarettes."),
    SI(e => !!d(e).alexTire, [N("Sous l'oreiller, il y a le petit Luger de réserve. Celui de l'hiver, celui du siège. Elle l'a gardé."), N("Elle le sort, vérifie le chargeur, le glisse dans la poche de sa robe. Personne ne lui a dit de le faire.")]),
    SI(e => (d(e).romLicht || 0) >= 2, [
      N("Licht frappe à la porte entrouverte, habillé, le pistolet à la ceinture, le calot de travers. Il regarde Alexandra en robe de voyage, assise à la fenêtre dans le noir."),
      D("licht", "neutre", "Je reste devant la porte. Jusqu'au matin. Comme ça, personne n'entre."),
      D("alexandra", "joie", "Tu ne sais même pas qui pourrait vouloir entrer."),
      D("licht", "joie", "Non. Mais je sais qui est derrière la porte. Ça suffit."),
      EFFETS({ fn: rom("romLicht", 0.5) })
    ]),
    N("À quatre heures cinquante-huit, les lampadaires de Trières s'éteignent tous en même temps. Une heure trop tôt. Quelqu'un, à l'usine électrique, a appuyé sur un bouton."),
    SORT("licht"), SORT("alexandra"),
    ALLER("c9_aube")
  ]);

  Object.keys(LC.scenes).filter(id => id.startsWith('c9_')).forEach(id => { LC.scenes[id].age = 15; });
})();
