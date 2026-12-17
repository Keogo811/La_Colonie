/* Chapitre XV — acte 80 : Valcourt. Le siège sans la Kampfgruppe. Gaspard de Moreuil, qui parle aux deux camps.
   La porte d'eau, les rues, la prise de Ferrand de Germie. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, pays, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { ducLa, capLa, ludoLa } = LC.c14;
  const { rd, K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;
  const majV = e => roy(e) ? "Votre Majesté" : "Votre Grâce";
  const { targOk, tgx } = LC.c15;

  LC.scene("c15r_valcourt", { acte: 80, titre: "Valcourt", lieu: "valcourt", nomLieu: "Devant Valcourt, le 16 août", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N("Valcourt est une ville de vingt mille habitants dans une boucle de rivière. Une enceinte double, du siècle dernier, avec des tours rondes et basses, conçues pour résister aux bombardes. Sur les tours, des bannières vertes avec un cerf d'or. Au centre, sur une butte, le château des rois de Germie, et la cathédrale, et entre les deux, une place pavée où l'on couronne les rois."),
    N("Ferrand n'a pas livré bataille devant la ville. Il a vu la fumée de la forêt, et la veille, il a vu l'avion. Il s'est enfermé avec vingt-deux mille hommes. Les autres, il les a renvoyés dans les campagnes, en bandes, pour couper les routes."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "(étouffé par le masque) Huit obusiers. Quatre-vingts obus par pièce : la Kampfgruppe a gardé le reste pour Romen. Ça fait six cent quarante obus pour une enceinte double de trois kilomètres de tour. La Direktorin a fait ses comptes : elle sait très bien que ça ne suffit pas pour ouvrir la ville. Elle nous a donné de quoi faire peur, pas de quoi entrer."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Elle veut voir ce que je fais quand je n'ai pas assez. " + Appel(e) + ", c'est sa manière d'apprendre aux gens. Elle t'a fait la même chose, je suppose."),
    A("neutre", "Tout le temps."),
    N("Le siège dure quatre jours sans que rien ne se passe. Les obusiers tirent vingt coups par jour sur la porte de la route de Trières, pour que Ferrand croie que l'assaut viendra par là. Les sapeurs creusent des tranchées en zigzag vers la porte. Le 109 passe deux fois par jour au-dessus des toits. Chaque fois, on entend les cloches de la cathédrale sonner, pour rien, pour conjurer."),
    N(e => "Le cinquième jour, à la nuit, un homme sort de la rivière, à la nage, en aval de la ville, et se fait prendre par une patrouille de " + (targOk(e) ? "Targaiens" : "Caldenais") + ". Il porte autour du cou, dans une vessie de porc nouée, une lettre."),
    SORT("karl"),
    ALLER("c15r_moreuil")
  ]);

  LC.scene("c15r_moreuil", { acte: 80, lieu: "tente-duc", nomLieu: "La tente d'Alexandra, la nuit du 20 août", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    ENTRE("alexandra", "neutre"),
    N(e => rd(e, "La lettre est écrite sur un parchemin fin, d'une écriture de chancellerie. Elle est adressée « à la reine qui commande l'armée du nord ». Alexandra la lit à voix haute, sous la lampe.")),
    V("La lettre", "Madame. Je suis Gaspard de Moreuil, conseiller du roi Ferrand, seigneur de Moreuil et des moulins de la porte d'eau. La porte d'eau est l'arche où la rivière entre dans la ville. Elle est fermée par une herse que l'on manœuvre de ma tour. Je la ferai lever la nuit du 22, à deux heures, pendant un quart d'heure."),
    V("La lettre", "Je demande, pour prix de cette herse, mes terres et celles du comte de Lys, qui est mon voisin et mon ennemi. Je demande que ma famille, qui habite la rue des Moulins, soit épargnée. Je ne demande rien d'autre. Je ne demande pas votre parole : je sais ce que vaut la parole des rois, je suis conseiller d'un roi."),
    D("alexandra", "neutre", e => "Gaspard de Moreuil. Le nom souligné deux fois dans le carnet de Heyn."),
    A("neutre", "Il parle à Romen. Il parlait à un payeur allemand. Maintenant, il te parle à toi. Il joue avec tout le monde."),
    D("alexandra", "neutre", "Il joue avec tout le monde parce qu'il veut être du côté qui gagnera. C'est un homme qui se renseigne. Je ne sais pas si c'est un traître. Je sais que c'est un homme prudent."),
    D("alexandra", "neutre", "Si c'est un piège, ils nous attendent sous l'arche. Une herse qui retombe derrière trois cents hommes, dans l'eau jusqu'à la taille, sous des meurtrières. Il n'y aurait pas de survivants."),
    P("La Direktorin n'est pas là. Personne au-dessus de moi pour dire oui ou non. Je comprends maintenant pourquoi elle ne vient pas."),
    CHOIX([
      { t: e => tgx(e, "Accepter. Entrer par la porte d'eau avec un détachement : la colonne, les Targaiens à pied, la garde d'Alexandra. Et y aller soi-même."), tag: "La porte d'eau", effets: { fn: e => { K(e).porteEau = "entrer"; } }, suite: [
        A("neutre", e => tgx(e, "On y va. Trois cents de la colonne, cinq cents Targaiens à pied, la garde. Par l'arche. Si la herse est levée, on prend la porte de la route de Trières de l'intérieur et on fait entrer le reste. Si elle ne l'est pas, on rentre au camp mouillés.")),
        D("alexandra", "neutre", "Et si elle retombe derrière nous ?"),
        A("neutre", "Alors Karl fera sauter l'arche avec ses pionniers, et on sortira par le trou. Il aura deux tonnes d'explosif sur la rive, prêtes."),
        D("alexandra", "neutre", "Je viens."),
        SI(e => K(e).alexMonte === false, [
          A("neutre", "Non. Pas cette fois non plus."),
          D("alexandra", "neutre", e => "Cette fois, si, " + appel(e) + rd(e, ". Au Loup, tu as décidé pour moi. Ici, c'est ma guerre. C'est mon armée. Ce sont mes mots sur la lettre. Moreuil ne lèvera pas la herse pour une Allemande. Il la lèvera pour la reine qui commande l'armée du nord. Il voudra la voir passer."))
        ], [
          N("Adelheid ne discute pas. Au Loup, elle a dit oui. Elle ne peut pas dire non maintenant sans dire pourquoi.")
        ]),
        EFFETS({ fn: e => { K(e).alexEntre = true; } })
      ] },
      { t: "Accepter, mais envoyer les Caldenais. Garder la colonne et Alexandra en réserve, devant la porte principale.", tag: "Les Caldenais", effets: { fn: et(m(1), r(-1), e => { K(e).porteEau = "caldenais"; }) }, suite: [
        A("neutre", "On y va, mais pas nous. Mille Caldenais par l'arche. La colonne et le char devant la porte de la route de Trières, pour entrer dès qu'ils l'auront ouverte de l'intérieur. Toi avec nous. Si c'est un piège, on aura perdu mille Caldenais. S'il ne l'est pas, on aura une ville."),
        D("alexandra", "neutre", "Mille Caldenais. Encore les Caldenais. Ils vont finir par compter, eux aussi."),
        EFFETS({ fn: e => { K(e).alexEntre = false; } })
      ] },
      { t: "Refuser. C'est un piège, ou un homme qui en tendra un plus tard. Assiéger, affamer, attendre.", tag: "Assiéger", effets: { fn: et(m(-1), e => { K(e).porteEau = "refus"; }) }, suite: [
        A("neutre", "On ne répond pas. Un homme qui écrit à tout le monde finira par écrire à Ferrand pour lui dire qu'on a reçu sa lettre. On assiège. Ils ont du grain pour deux mois, pas plus : ils ont renvoyé leurs paysans sans la moisson."),
        D("alexandra", "neutre", "Deux mois, c'est fin octobre. La Direktorin veut être devant Romen en octobre."),
        A("neutre", "Je sais."),
        EFFETS({ fn: e => { K(e).alexEntre = false; } })
      ] }
    ]),
    SORT("alexandra"),
    SI(e => K(e).porteEau === "refus", [ALLER("c15r_siege_long")], [ALLER("c15r_arche")])
  ]);

  // ----- Le refus : le siège long, puis Moreuil ouvre quand même
  LC.scene("c15r_siege_long", { acte: 80, lieu: "valcourt", nomLieu: "Devant Valcourt, du 22 août au 9 septembre", tenue: "colonie", garde: "faible", presents: [], masque: true }, [
    N("Le siège dure dix-huit jours de plus. Les huit obusiers tirent leurs derniers obus le 30 août. Ferrand fait trois sorties de nuit contre les tranchées des Caldenais. La troisième atteint le parc des obusiers et met le feu à un camion de munitions vide."),
    EFFET("explosion"),
    N("Le 2 septembre, la Direktorin appelle à la radio. Elle ne dit qu'une phrase : « Je vous envoie quatre obusiers de plus et je retire le mot seules de mon rapport. » Le 6 septembre, les obusiers arrivent, avec trois cents obus et un Oberleutnant de la Kampfgruppe qui ne parle à personne."),
    EFFET("radio"),
    N("Le 9 septembre, à l'aube, la herse de la porte d'eau se lève. Personne n'a répondu à Moreuil. Il l'a levée quand même. Il a vu arriver les obusiers. Il a fait ses comptes. Les Caldenais qui veillent sur la rive voient l'arche ouverte au lever du jour et entrent sans ordre, en courant, dans l'eau jusqu'à la poitrine."),
    N("La ville est prise à midi, rue par rue. Ferrand est pris dans la cathédrale, au milieu de ses évêques. Les Caldenais pillent la ville basse pendant deux jours. Alexandra ne parvient pas à les arrêter avant le troisième."),
    EFFETS({ fn: et(perteA(2900), perte(4), r(-2), e => { K(e).valcourtPille = true; }) }),
    ALLER("c15r_ferrand")
  ]);

  // ----- L'arche : la nuit du 22 août
  LC.scene("c15r_arche", { acte: 80, titre: "La Porte d'eau", lieu: "riviere-nuit", nomLieu: "La rivière, sous les murs de Valcourt, la nuit du 22 août", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true, masque: true }, [
    SI(e => K(e).porteEau === "entrer", [
      N(e => tgx(e, "Une heure quarante. L'eau de la rivière est tiède, à cause de l'été, et noire. Elle arrive à la taille. Huit cents hommes avancent dedans, le long du mur, en file, sans un bruit, les armes au-dessus de la tête. Les Targaiens ont enlevé leurs bottes et les portent autour du cou. Les Allemands ont gardé leurs masques sur le visage, les verres embués par la nuit. On n'y voit presque rien.")),
      ENTRE("alexandra", "neutre"),
      N(e => tgx(e, "Alexandra marche devant Adelheid, derrière les deux premiers Targaiens. Elle a l'épée haute et le masque sur le visage. Elle se retourne une fois. Adelheid ne voit que les deux verres ronds, qui reflètent les étoiles.")),
      N("À deux heures moins cinq, ils sont devant l'arche. La herse est baissée. Des pointes de fer, rouillées, qui plongent dans l'eau. Au-dessus, une tour carrée, sans lumière. Ils attendent."),
      N("Deux heures. La herse ne bouge pas."),
      N(e => tgx(e, "Deux heures deux. Deux heures quatre. Quelqu'un, derrière, dans la file, commence à prier à voix basse. Un Targaien le fait taire d'une main sur la bouche.")),
      P("S'il ne lève pas, il a prévenu Ferrand. Et Ferrand a mis des archers derrière les meurtrières, au-dessus de nos têtes. Et il attend qu'on soit tous dans l'eau, serrés contre la grille."),
      CHOIX([
        { t: "Attendre encore cinq minutes.", tag: "Attendre", defaut: true, effets: { fn: e => { K(e).herse = "attendre"; } }, suite: [
          N("Deux heures six. Deux heures sept. À deux heures huit, un grincement, au-dessus, dans la tour. Un bruit de chaîne. La herse monte. Lentement, de quelques centimètres à chaque tour de treuil, en ruisselant."),
          N("Plus tard, on apprendra pourquoi. Le garde de la tour, qui n'était pas du complot, avait décidé de rester boire avec ses camarades. Moreuil a attendu qu'il s'endorme. Puis il l'a égorgé lui-même, avec un couteau à pain, et il a tourné le treuil seul.")
        ] },
        { t: "Faire repartir tout le monde. C'est un piège.", tag: "Repartir", effets: { fn: et(m(-1), e => { K(e).herse = "repartir"; }) }, suite: [
          A("neutre", "(à voix très basse) Zurück. On repart. Faites passer."),
          N("La file commence à faire demi-tour dans l'eau. C'est long, une file de huit cents hommes qui fait demi-tour dans le noir. À deux heures huit, quand les derniers sont encore sous l'arche, la herse se lève derrière eux, en grinçant."),
          N("Il faut tout recommencer. Faire revenir les hommes, en silence, dans l'autre sens. Ils perdent un quart d'heure. Quand les premiers entrent dans la ville, un guetteur sur le rempart les voit et sonne la cloche."),
          EFFET("cloche"),
          EFFETS({ fn: e => { K(e).alerte = true; } })
        ] },
        { t: "Envoyer Karl et deux pionniers poser une charge sur la herse.", tag: "La charge", effets: { fn: e => { K(e).herse = "charge"; } }, suite: [
          A("neutre", "(à voix très basse) Karl. Une charge de trois kilos, sur la herse. Mèche de trente secondes."),
          N("Karl et deux pionniers plongent jusqu'au milieu de la grille. Au moment où ils fixent la charge, la herse se met à monter. Karl reste une seconde immobile, la charge dans les mains, à regarder les pointes de fer qui s'élèvent au-dessus de lui en ruisselant. Puis il fait signe que tout va bien, et il reprend la charge sous son bras, sans l'amorcer."),
          D("karl", "neutre", "(chuchoté, sous le masque) Un peu plus et je faisais sauter le seul traître honnête de Germie.")
        ] }
      ], { minuteur: 10 }),
      N("Ils passent sous l'arche. Ils sont dans Valcourt. Une rue de moulins, avec des roues à aubes immobiles, et une odeur de farine mouillée. Un homme en robe noire, une lanterne sourde à la main, les attend sur un perron. Il a du sang sur ses manches jusqu'aux coudes."),
      ENTRE("baronGermie", "neutre"),
      D("baronGermie", "neutre", e => "Madame. La porte de la route de Trières est à six cents mètres, par la rue des Tanneurs. Il y a quarante hommes au corps de garde. Ils dorment. Pour une heure encore. Ma famille est dans la maison à volets bleus. Je vous la confie, " + majV(e) + "."),
      SORT("baronGermie"),
      SI(e => K(e).alerte, [
        N("Mais la cloche sonne déjà. Dans la rue des Tanneurs, des volets s'ouvrent. Des hommes sortent en chemise, avec des piques, des haches, des arbalètes. Au bout de la rue, sur une place, quelqu'un allume un feu de poix."),
        EFFETS({ fn: et(perte(9), perteA(70)) })
      ], [
        N(e => tgx(e, "La rue des Tanneurs est vide. Ils la remontent en courant, pieds nus pour les Targaiens, en bottes trempées pour les autres. Au corps de garde de la porte, les quarante hommes dorment. Les Targaiens entrent les premiers. Ils n'ont pas besoin d'aide."))
      ]),
      N("La porte de la route de Trières s'ouvre à deux heures cinquante. Dehors, dans le noir, deux mille Caldenais et le reste du groupement Sud attendent depuis une heure. Ils entrent."),
      SI(lichtSud, [
        N("Le char de Licht entre le premier, par la porte, et remonte la grande rue vers la butte du château. Il tire un obus explosif dans la première barricade, puis un deuxième, et il passe."),
        EFFET("tir"), EFFET("moteur")
      ]),
      ALLER("c15r_rues")
    ], [
      // Les Caldenais seuls
      N("Une heure quarante. Mille Caldenais entrent dans la rivière en aval de la ville, sous les ordres d'un capitaine de Calden qu'Adelheid connaît à peine. Adelheid, Alexandra et la colonne attendent devant la porte de la route de Trières, dans le noir, à quatre cents mètres des murs."),
      ENTRE("alexandra", "neutre"),
      N("Deux heures. Rien. Deux heures dix. Rien. Alexandra a sorti la montre qu'un officier de liaison lui a prêtée, et elle la regarde toutes les trente secondes, sans s'en rendre compte."),
      N("À deux heures quarante, on entend des cris dans la ville. Pas près de la porte. Loin, à gauche, du côté de la rivière. Puis la cloche. Puis plus rien. Puis, à trois heures et quart, la porte de la route de Trières s'ouvre. Il y a des Caldenais dedans. Ils sont deux cents."),
      N("Les autres sont dans la rue des Moulins, ou dans la rivière. Moreuil a levé la herse à deux heures huit. Un guetteur a vu les Caldenais monter la rue. Ils ont dû se battre jusqu'à la porte, maison par maison, sans officier allemand, sans mitrailleuses, et sans savoir où était la porte."),
      EFFETS({ fn: et(perteA(800), r(-1)) }),
      D("alexandra", "neutre", "(étouffé par le masque) Huit cents. Pour une porte. On aurait pu y aller."),
      SI(lichtSud, [N("Le char de Licht entre le premier. Derrière lui, la colonne, puis l'armée du nord."), EFFET("moteur")]),
      ALLER("c15r_rues")
    ])
  ]);

  // ----- Les rues de Valcourt : le danger direct pour Adel et Alexandra
  LC.scene("c15r_rues", { acte: 80, titre: "Les Rues", lieu: "valcourt", nomLieu: "Valcourt, la ville haute, quatre heures du matin", tenue: "colonie", nuit: true, garde: "faible", presents: [], masque: true }, [
    N("La ville basse tombe en une heure. La ville haute, non. Elle est bâtie en escalier sur la butte du château, avec des rues de deux mètres de large, des passages voûtés, des cours intérieures. Chaque maison est une forteresse. On jette des tuiles depuis les toits, de l'huile bouillante depuis les fenêtres, des meubles, des pierres."),
    N("Et, pour la première fois, autre chose."),
    EFFET("tir"),
    N(e => tgx(e, "Une détonation sourde, un nuage de fumée blanche à une fenêtre. Un garde d'Alexandra tombe, la jambe arrachée sous le genou. Une deuxième détonation, plus loin. Un Targaien est jeté en arrière, la poitrine ouverte.")),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "(étouffé par le masque) Des arquebuses. Romaines. Des tubes de fer forgé de un mètre, chargés par la bouche, avec une mèche. Ça ne touche rien à plus de trente mètres. Mais dans une rue de deux mètres, Hauptmann, tout est à moins de trente mètres."),
    SORT("karl"),
    ENTRE("alexandra", "neutre"),
    N(e => tgx(e, "À quatre heures vingt, en montant vers la place du couronnement par la rue des Orfèvres, le groupe d'Adelheid et d'Alexandra se fait couper. Une charrette en feu est poussée dans la rue derrière eux, par une ruelle. Devant, une barricade de tonneaux. Ils sont dix-sept : Adelheid, Alexandra, cinq gardes de " + pays(e) + ", six hommes de la colonne avec une MG34, trois Targaiens" + (clovisVa(e) && !K(e).clovisBras ? ", et Clovis, qui portait un message et qui n'a pas pu repartir" : ", et un officier de liaison") + ".")),
    N(e => tgx(e, "Des fenêtres, de chaque côté, des arquebuses. Une explosion. Une autre. Le mitrailleur de la MG34 tombe sur son arme. Le Targaien qui était à côté de lui aussi.")),
    EFFET("tir"), EFFET("cri"),
    P("Dix-sept. Quinze. Dans une rue de deux mètres de large, entre deux barricades, sous des fenêtres. Si je ne fais rien dans les dix secondes qui viennent, ce sera onze."),
    CHOIX([
      { t: "Enfoncer la porte de la maison de droite et tenir à l'intérieur.", tag: "La maison", effets: { fn: e => { K(e).rue = "maison"; } }, suite: [
        A("neutre", "Die Tür! Rechts! Rein!"),
        N("Deux hommes de la colonne enfoncent la porte à coups de crosse. Ils entrent tous, en tirant le mitrailleur blessé par le col. C'est une boutique d'orfèvre. Des vitrines vides, un comptoir, un escalier. En haut, quelqu'un tire par la fenêtre de l'étage, sur la rue. Il ne sait pas encore qu'ils sont entrés."),
        N("Adelheid monte la première, pistolet en main. La porte de l'étage est fermée. Elle tire à travers le bois, trois fois, à hauteur de poitrine. Elle entre. Il y a un homme par terre, et une femme accroupie dans un coin, avec deux enfants contre elle. L'homme a une arquebuse dans les mains. Il est mort."),
        EFFET("tir"),
        N("La femme regarde le masque d'Adelheid. Elle ne crie pas. Elle serre ses enfants. Le plus petit a trois ou quatre ans. Il regarde le masque, lui aussi, avec curiosité."),
        A("neutre", "(dans la langue d'ici, la voix déformée par le filtre) Restez là. Ne bougez pas."),
        N(e => tgx(e, "Ils tiennent la maison quarante minutes. Ils tirent par les fenêtres sur les fenêtres d'en face. À cinq heures, des Targaiens arrivent par les toits et nettoient la rue.")),
        EFFETS({ fn: et(m(1)) })
      ] },
      { t: "Foncer sur la barricade de devant, à la grenade, et passer.", tag: "La barricade", effets: { fn: e => { K(e).rue = "barricade"; } }, suite: [
        A("neutre", "Handgranaten! Die Barrikade! Los!"),
        N("Trois grenades à manche passent par-dessus les tonneaux. Les explosions. Les tonneaux s'envolent. Ils courent tous à travers la fumée. Derrière la barricade, il y a six hommes, à terre, dont trois bougent encore. Ils passent par-dessus."),
        EFFET("explosion"),
        N("Une arquebuse tire d'une fenêtre, à cinq mètres. Alexandra tombe."),
        EFFET("tir"),
        N("Adelheid s'arrête, revient sur ses pas. Alexandra est déjà en train de se relever. La balle de plomb a frappé la garde de l'épée qu'elle tenait devant elle, et l'a tordue. La main d'Alexandra est en sang. Deux doigts cassés. Elle regarde l'épée tordue, puis Adelheid."),
        D("alexandra", "neutre", e => K(e).epee === "donnee" ? "(étouffé) Ton épée. Elle m'a sauvée. Elle est fichue." : "(étouffé) Mon épée. Elle est fichue."),
        EFFETS({ fn: et(perte(2), perteA(3), r(2), e => { K(e).doigts = true; }), alexandra: 1 })
      ] },
      { t: "Laisser Alexandra appeler les Caldenais qui sont à la rue d'à côté, par-dessus les toits.", tag: "Sa voix", si: e => e.traits.discipline >= 14 || K(e).chienneEtendard, effets: { fn: e => { K(e).rue = "voix"; } }, suite: [
        N("Alexandra arrache son masque. Elle monte sur la charrette renversée, en pleine vue, sous les fenêtres, et elle crie, d'une voix qu'Adelheid ne lui connaissait pas, une voix d'en bas du ventre, qui passe par-dessus les toits."),
        D("alexandra", "neutre", e => K(e).chienneEtendard ? "CALDEN ! LA CHIENNE EST ICI ! RUE DES ORFÈVRES ! À MOI !" : "CALDEN ! RUE DES ORFÈVRES ! À MOI ! " + (roy(e) ? "À VOTRE REINE !" : "À VOTRE DUCHESSE !")),
        N("Une arquebuse tire. La balle passe à côté de sa tête et fait éclater un volet derrière elle. Elle ne bouge pas. Elle crie encore une fois."),
        EFFET("tir"),
        N("Les Caldenais arrivent. Ils sont à cinquante mètres, dans la rue parallèle. Ils l'ont entendue. Ils passent par les cours, par les toits, par les fenêtres. Ils sont deux cents. Ils nettoient les maisons de la rue des Orfèvres en vingt minutes, et ils ne font pas de prisonniers."),
        N("Après, un sergent caldenais, couvert de suie, vient se planter devant Alexandra. Il la regarde. Il a sans doute chanté les onze couplets, comme tout le monde. Il ne dit rien. Il lui tend la main pour l'aider à descendre de la charrette. Elle la prend."),
        EFFETS({ fn: et(r(4), m(1)), alexandra: 2 })
      ] }
    ], { minuteur: 8 }),
    SORT("alexandra"),
    N("À six heures, la place du couronnement est prise. Le château se rend à sept heures, quand le char tire dans le portail. La cathédrale ne se rend pas : elle est simplement ouverte, et il y a dedans quatre cents personnes, des femmes, des vieillards, des enfants, des prêtres. Et un homme de soixante ans en manteau vert, devant l'autel, avec une couronne de fer sur la tête."),
    EFFETS({ fn: et(perteA(1100), perte(6)) }),
    ALLER("c15r_ferrand")
  ]);

  LC.scene("c15r_ferrand", { acte: 80, titre: "Ferrand", lieu: "valcourt", nomLieu: "La cathédrale de Valcourt", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    ENTRE("roi-germie", "neutre"),
    N("Ferrand II de Germie a mis sa couronne pour être pris. Il a mis aussi son manteau de sacre, et il tient son épée par la lame, la garde tendue en avant, comme on le fait pour se rendre. Il a de la barbe de trois jours. Il sent le vin."),
    ENTRE("alexandra", "neutre"),
    SI(e => K(e).doigts, [N("Alexandra a la main droite bandée. Deux doigts tenus par une attelle de fortune, deux bouts de bois et du fil de pêche.")]),
    D("roi-germie", "neutre", e => "La chienne de Trières. Avec une figure d'insecte. Tu as tellement changé, " + (roy(e) ? "Majesté" : "duchesse") + ". On t'a mis une muselière."),
    N("Alexandra retire son masque. C'est devenu un geste, chez elle. Elle le retire avant de parler à ceux qui ne sont pas de la Colonie."),
    D("alexandra", "neutre", "Votre Majesté a renvoyé ses paysans sans la moisson. Ils vont mourir de faim cet hiver, dans les bois. Votre Majesté a laissé Romen lui promettre une armée qui n'est jamais venue. Votre Majesté a mis sa couronne pour être prise. Je ne vois pas lequel de nous deux porte une muselière."),
    D("roi-germie", "neutre", "Romen viendra. Il viendra pour toi. Aurèle a un poteau qui t'attend, sur la place de la ville blanche. Il l'a fait planter en juin. On y brûlait les sorcières, autrefois."),
    N("Alexandra se tourne vers Adelheid. C'est son armée qui l'a pris. Mais c'est la Colonie qui décidera de ce qu'on en fait, et ils le savent tous les trois."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", e => "Stein. Valcourt. Je l'apprends par Brauer avant vous. " + (K(e).porteEau === "refus" ? "Le 9 septembre. Dix-huit jours de retard sur mon calendrier." : "Le 23 août. Un jour d'avance sur mon calendrier.") + " Ferrand est à vous deux. C'est votre victoire. Décidez de ce que vous voulez qu'elle dise. Je m'adapterai."),
    CHOIX([
      { t: "Le livrer à la Direktorin. Il sera jugé à Trières, et Germie administrée par la Colonie.", tag: "À Trières", effets: { fn: et(m(2), r(-1), e => { K(e).ferrand = "trieres"; }), alexandra: -1 }, suite: [
        A("neutre", "Il part pour Trières sous escorte. Germie passe sous l'administration de la Colonie. Un fonctionnaire sera nommé, comme ailleurs."),
        D("alexandra", "neutre", "Comme ailleurs."),
        N("Alexandra remet son masque. Elle ne dit plus rien de la journée."),
        V("La Direktorin Achenhaus", "Bien. Il sera jugé en octobre, après Romen. Avec les autres.")
      ] },
      { t: "Que Ferrand abdique en faveur de son petit-fils, sous la tutelle d'Alexandra. Germie devient alliée, pas conquise.", tag: "La tutelle", effets: { fn: et(r(3), m(-1), col(5000), e => { K(e).ferrand = "tutelle"; }), alexandra: 2 }, suite: [
        A("neutre", e => "Ferrand abdique. Son petit-fils, qui a neuf ans, devient roi. " + Reine(e) + " de " + pays(e) + " sera sa tutrice jusqu'à sa majorité. Les troupes de Germie qui voudront servir marcheront avec l'armée du nord."),
        D("roi-germie", "neutre", "Mon petit-fils, sous la tutelle de la chienne. Elle aura deux couronnes à dix-sept ans. Et vous savez qui tiendra la laisse."),
        D("alexandra", "neutre", "Oui. Vous aussi. C'est pour ça que vous allez signer. Parce qu'au moins, avec moi, votre petit-fils aura encore une couronne quand la laisse sera lâchée."),
        V("La Direktorin Achenhaus", e => "Une tutelle. " + Reine(e) + " me construit un royaume pendant que je fais la guerre. Je le note, Stein. Je ne dis pas non. Cinq mille Germiens dans l'armée du nord, c'est cinq mille Germiens qui ne sont plus dans les bois."),
        N(e => "Cinq mille hommes de Germie rejoignent l'armée du nord dans la semaine. Ils marchent sous leur cerf d'or, à côté de " + (K(e).chienneEtendard ? "la chienne noire" : "la bannière de " + pays(e)) + ". Ils ne se parlent pas.")
      ] },
      { t: "Le faire exécuter sur la place du couronnement. Que Romen apprenne ce qui arrive aux rois qui lui font confiance.", tag: "La place", effets: { fn: et(m(1), r(1), col(2000), mort("ferrandMort", "Ferrand II de Germie"), e => { K(e).ferrand = "execute"; }) }, suite: [
        A("neutre", "Sur la place du couronnement. Demain, à midi. Il aura sa couronne. Que Romen l'apprenne par ses propres espions."),
        D("roi-germie", "neutre", e => rd(e, "Et toi, petite reine, tu le laisses faire ?")),
        D("alexandra", "neutre", "Je vais le faire. C'est mon armée qui t'a pris. Je ne laisserai pas une Allemande te tuer à ma place."),
        N("Le lendemain, à midi, Ferrand II de Germie est décapité sur la place du couronnement, par le bourreau de Valcourt, devant la cathédrale. Alexandra est au premier rang. Elle ne détourne pas les yeux. Deux mille Germiens s'engagent dans l'armée du nord la semaine suivante. Surtout des cadets sans terre et des sergents sans maître, qui ont fait leurs comptes pendant la nuit."),
        V("La Direktorin Achenhaus", "Spectaculaire. Aurèle va le prendre personnellement. C'est ce que je voulais.")
      ] }
    ]),
    SORT("roi-germie"),
    SI(e => K(e).porteEau !== "refus", [
      N("Gaspard de Moreuil reçoit ses terres et celles du comte de Lys. Le comte de Lys, le petit comte de la table en fer à cheval, était passé à Ferrand en juin, avec ses terres de la frontière. Il est mort dans la ville haute. Sa veuve reçoit l'ordre de quitter son château dans les trois jours. Moreuil vient remercier Alexandra. Il a lavé ses manches. Il s'incline profondément, et en se relevant, il regarde Adelheid, pas Alexandra. Il sait déjà à qui il faudra écrire, la prochaine fois.")
    ], [
      N("Gaspard de Moreuil réclame ses terres et celles du comte de Lys, le petit comte de la table en fer à cheval, passé à Ferrand en juin et mort dans la ville haute. Alexandra lui répond qu'il n'a rien fait que ses propres comptes. Il les obtient quand même, deux semaines plus tard, par un décret de la Direction de la Colonie. Il a écrit à Trières.")
    ]),
    N("Sur la grande carte de la Direktorin, à Trières, un officier d'ordonnance retire le cube gris de Germie et le pose dans la boîte. Il reste le cube jaune et le cube de toutes les couleurs. Trois cent cinquante mille hommes. Romen."),
    SORT("alexandra"),
    ALLER("c15r_conseil_romen")
  ]);
})();
