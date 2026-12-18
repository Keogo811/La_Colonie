/* Chapitre XII — acte 54 : le troisième jour. L'assaut général, la poterne, « Baïonnette au canon ! », le char, le moment de sortir. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, ducMort, vivant, chef, Chef, A_, B, sc, mu, mo, et, mourir, estOuvert, genie, issue, perte, lettres } = LC.c12;

  LC.scene("c12r_assaut", { acte: 54, titre: "Le Troisième Jour", lieu: "colline-bataille", nomLieu: "Le 9 avril", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Le 9, à l'aube, le pré fume. Ferrand a fait apporter toute la nuit de la paille mouillée et du fumier, en tas, tous les cinquante mètres, et il a fait mettre le feu à tout en même temps."),
    N("La fumée est jaune et lourde, elle colle au sol. Le vent l'amène doucement vers le gisement. À sept heures, on ne voit plus le barbelé depuis les casemates."),
    ENTRE("karl", "colereFroide"),
    D("karl", "colereFroide", "Il a compris. Il ne peut pas tirer, alors il nous empêche de voir. Quand il sortira de là-dedans, il sera à cinquante mètres, et il viendra avec tout ce qu'il a."),
    EFFET("tirsLoin"),
    N("Dans la fumée, on entend des trompettes, des tambours, des chevaux. Puis on entend une seule voix, très loin, qui crie quelque chose, et des milliers d'hommes qui lui répondent en même temps."),
    CHOIX([
      { t: "Prendre place à la tranchée avec les hommes. Qu'ils me voient.", tag: "En ligne", effets: { colonie: 2, fn: et(mo(2), sc(1), e => { B(e).place = "ligne"; }) }, suite: [
        A("neutre", "Je prends la tranchée du centre. Karl, vous gardez le poste."),
        D("karl", "neutre", e => d(e).karlRole === "etat-major" ? "Si vous tombez, Stein, je n'ai personne pour signer mes rapports. Gardez la tête basse." : "Comme vous voudrez. Prenez un fusil, pas le pistolet."),
        N("Adelheid descend dans la tranchée du centre avec un fusil et deux bandes de cartouches. Les hommes s'écartent pour lui faire de la place sur la banquette de tir. Le pionnier à côté d'elle lui passe sa gourde sans rien dire.")
      ] },
      { t: "Rester au poste de commandement, avec la radio et la vue sur les deux fronts.", tag: "Au poste", effets: { traits: { discipline: 0.5, lucidite: 0.5 }, fn: et(sc(1), e => { B(e).place = "poste"; }) }, suite: [
        A("neutre", "Je reste ici. Il me faut le château à la radio et quelqu'un qui voit tout. Karl, la tranchée du centre est à vous."),
        D("karl", "neutre", "Enfin une décision raisonnable."),
        N("Karl descend avec Ludovic. Adelheid reste seule au poste avec l'opérateur et un guetteur. Pendant que la fumée arrive, elle ne voit plus rien, mais elle entend tout.")
      ] }
    ]),
    EFFET("rafale"), EFFET("cri"),
    N("Ils sortent de la fumée à quarante mètres. Ce ne sont plus des paysans de Reyon. Ce sont les chevaliers de Ferrand, à pied, en armure, avec des haches et des masses, et des centaines d'hommes d'armes derrière eux."),
    N("Les mitrailleuses fauchent les premiers rangs. Les plaques d'acier arrêtent certaines balles, pas toutes. Un chevalier prend une rafale en pleine poitrine, son plastron se creuse comme une casserole, il fait encore trois pas, puis tombe à genoux dans le barbelé et reste là, le buste droit, accroché au fil."),
    EFFET("mort-balle"),
    N("Ceux qui suivent se servent de lui comme d'un marchepied pour passer le barbelé."),
    EFFETS({ fn: mu(-1) }),
    SI(e => B(e).s < 8, [
      N("Le barbelé cède au centre. Il n'y avait pas assez de mines, pas assez de pièces, pas assez d'hommes. Ferrand le savait, peut-être depuis le premier jour."),
      EFFET("explosion"), EFFET("secousse"),
      N("Les chevaliers entrent dans la tranchée du centre. Ensuite, c'est une affaire de pelles et de couteaux, et ils sont dix fois plus nombreux. À midi, le drapeau de Germie flotte sur le réservoir numéro un. À trois heures, le réservoir brûle."),
      ECHEC("Le gisement est tombé", ["Ferrand a pris le gisement le troisième jour. Il manquait trop de choses : des mines, des pièces, des hommes, des barons fidèles. Ce qui a été fait avant la bataille comptait autant que ce qui a été fait pendant."])
    ]),
    // la poterne nord, au même moment
    LIEU("muraille-nuit"),
    N("Au même moment, au château, quelqu'un agite un drap blanc à une fenêtre de la tour nord. C'est le signal promis dans les lettres de Ferrand."),
    SI(e => B(e).lettres === "piege", [
      N("Trois cents hommes de Germie se présentent à la poterne nord. Elle est ouverte. Ils entrent dans le couloir, trois de front, et au bout du couloir il y a le capitaine, deux cents piques, et le baron de Lusse avec ses hommes."),
      EFFET("epee"), EFFET("cri"),
      N("On referme la poterne derrière eux. Ça dure une demi-heure. À la fin, il faut des seaux pour laver le couloir, et le sang descend jusqu'aux caves."),
      EFFETS({ fn: sc(3) })
    ]),
    SI(e => B(e).lettres === "arret", [
      N("Le drap blanc s'agite pour rien. La poterne reste fermée, ceux qui devaient l'ouvrir sont à la tour. Les trois cents hommes de Germie attendent au pied du mur une heure, sous les flèches, puis ils s'en vont."),
      EFFETS({ fn: sc(1) })
    ]),
    SI(e => B(e).lettres === "alexandra" && A_(e).L >= 1, [
      N("Le drap blanc ne s'agite pas. Les trois barons dînaient avec la duchesse la veille au soir et ont passé la nuit dans les chambres qu'elle leur a données, avec des gardes à la porte, par politesse. Les trois cents hommes de Germie attendent au pied du mur pour rien."),
      EFFETS({ fn: sc(1) })
    ]),
    SI(e => B(e).lettres === "alexandra" && A_(e).L === 0, [
      N("Les trois barons ont été pendus la veille, devant leurs hommes. À l'aube, leurs hommes ont ouvert la poterne eux-mêmes."),
      ENTRE("capitaine", "colereCri"),
      N("Le capitaine arrive avec la garde quand les premiers hommes de Germie sont déjà dans la cour. Il ne recule pas. Il se met dans l'encadrement de la poterne avec six hommes et il tient la porte le temps qu'on la referme derrière lui."),
      EFFET("epee"), EFFET("mort"),
      N("On la referme. Il est resté de l'autre côté. Le soir, quand on rouvre, on le retrouve assis contre le battant, comme s'il s'était endormi en montant la garde. Il a dix-sept blessures. On en compte quatre de trop dans le dos pour un homme qui aurait reculé."),
      SORT("capitaine"),
      EFFETS({ fn: et(mourir("capitaineMort", "le capitaine"), sc(-1)) })
    ]),
    LIEU("colline-bataille"),
    SI(e => B(e).mun <= 1, [ALLER("c12r_baionnette")], [
      N("La matinée coûte quatre morts à la colonne, et sept blessés. Des carreaux d'arbalète, tirés au jugé dans la fumée, qui tombent dans la tranchée par-dessus le parapet."),
      EFFETS({ fn: perte(4, 7) }),
      ALLER("c12r_char")
    ])
  ]);

  LC.scene("c12r_baionnette", { acte: 54, titre: "Baïonnette au canon", lieu: "colline-bataille", nomLieu: "Le gisement, le 9 avril, onze heures", tenue: "colonie", garde: "forte", presents: [] }, [
    N(e => B(e).tonneaux === "attendus" ? "À onze heures, la seule mitrailleuse qui reste, celle de la casemate sud, s'arrête. Le chef de pièce lève le bras et crie qu'il n'a plus de bandes." : "À onze heures, la mitrailleuse de gauche s'arrête. Le chef de pièce lève le bras et crie qu'il n'a plus de bandes. Une minute plus tard, celle de droite."),
    N("Dans la tranchée, les hommes fouillent leurs cartouchières. Il leur reste à chacun quinze, dix, cinq cartouches. Les caisses de réserve sont vides depuis le matin. Les chevaliers de Ferrand ne savent pas ce qui se passe, mais ils entendent que le bruit a changé."),
    ENTRE("karl", "colereFroide"),
    N("Karl monte sur le parapet. Il reste debout au milieu de la fumée, en plein jour, pendant que des flèches passent. Il a la voix d'un homme qui a fait ça dans une autre vie, dans d'autres tranchées, et qui n'a rien oublié."),
    D("karl", "colereFroide", "Seitengewehr pflanzt auf ! Baïonnette au canon !"),
    EFFET("epee"),
    N("Le bruit d'une centaine de baïonnettes qu'on enclenche en même temps. Un bruit sec, métallique, qui ne ressemble à rien de ce qu'on entend dans ce monde. En face, au bord du barbelé, certains s'arrêtent."),
    CHOIX([
      { t: "« Nos troupes se battent toujours, même sans munitions ! Montrons-leur que le corps-à-corps de 14 est plus terrifiant que le leur ! »", tag: "Quatorze", effets: { colonie: 3, fn: et(mo(3), sc(2), e => { B(e).baionnette = "quatorze"; }) }, suite: [
        A("colere", "Vous m'entendez ? Nos troupes se battent même sans munitions ! Vos pères ont tenu à Verdun avec des pelles ! Montrons-leur que le corps-à-corps de 14 est plus terrifiant que le leur !"),
        N("Un cri monte de la tranchée, pas un hourra. Un cri de gorge, sans mots, que personne n'a donné l'ordre de pousser."),
        N("Ils sortent tous ensemble.")
      ] },
      { t: "« Restez dans la tranchée. Qu'ils descendent. On les attend en bas, à la baïonnette et à la pelle. »", tag: "Dans la tranchée", effets: { traits: { lucidite: 0.5, discipline: 0.5 }, fn: et(sc(2), e => { B(e).baionnette = "tranchee"; }) }, suite: [
        A("neutre", "Personne ne sort ! On reste dans la tranchée. Ils sont lourds, ils vont descendre en armure dans deux mètres de boue. On les attend en bas. Les pelles, la baïonnette, au visage et sous les bras, là où il n'y a pas de fer."),
        N("Ils descendent. Le premier chevalier qui saute dans la tranchée s'enfonce jusqu'aux genoux dans la boue et ne peut plus lever sa hache. Trois pionniers lui tombent dessus avec leurs pelles.")
      ] },
      { t: "Sortir la première, sans un mot.", tag: "Sortir", si: e => B(e).place === "ligne", effets: { colonie: 4, traits: { empathie: -0.5 }, fn: et(mo(4), sc(2), e => { B(e).baionnette = "devant"; d(e).adelBlessee12 = true; }) }, suite: [
        N("Adelheid enjambe le parapet. Elle ne crie pas. Elle n'a pas pensé à crier."),
        N("Derrière elle, il y a d'abord un silence d'une seconde. Puis toute la tranchée sort."),
        P("Je n'ai rien décidé. J'étais déjà dehors.")
      ] }
    ]),
    EFFET("epee"), EFFET("cri"), EFFET("sang"),
    N("Ce qui suit dure vingt minutes. Plus tard, personne ne saura le raconter dans l'ordre."),
    N("Un chevalier tient une masse d'armes à deux mains. Il défonce le casque d'un pionnier et le pionnier tombe sans plier les genoux, comme une planche. Le chevalier lève la masse une deuxième fois. Une baïonnette lui entre sous l'aisselle, là où le plastron s'arrête, et ressort de l'autre côté du cou. Il lâche la masse sur lui-même."),
    N("Un homme d'armes et un soldat de la colonne roulent dans la boue en se tenant à la gorge. Le soldat a perdu son fusil, il a seulement les mains. Il enfonce ses pouces dans les yeux de l'homme d'armes. Quand ils se relèvent, il n'y en a qu'un qui se relève."),
    SI(e => B(e).baionnette === "devant", [
      N("Adelheid tire sa dernière balle à bout portant dans la visière d'un écuyer. Le suivant arrive sur elle avec une épée courte. Elle pare avec le fusil en travers, la lame glisse sur le canon et lui ouvre l'avant-bras jusqu'au coude. Elle le frappe à la gorge avec la crosse. Elle frappe encore quand il est par terre. Haas lui prend le bras pour l'arrêter."),
      EFFET("coup"), EFFET("sang")
    ]),
    // les morts du corps à corps
    SI(e => B(e).place === "poste" || d(e).karlRole === "etat-major", [
      N("Ludovic, l'ordonnance de Karl, se bat à côté de lui avec une pelle de tranchée. Un chevalier lui fend l'épaule d'un coup de hache. La pelle tombe. Ludovic s'assoit dans la boue et regarde son bras, qui ne tient plus à rien, avec l'air de chercher à comprendre ce que c'est."),
      EFFET("decoupe"), EFFET("mort"),
      N("Karl tue le chevalier d'un coup de baïonnette dans la cuisse puis un autre au visage quand l'homme tombe. Il se met à genoux à côté de Ludovic. Ludovic a trente et un ans. Il est mort avant que Karl ait fini de lui dire quelque chose."),
      EFFETS({ fn: mourir("ludovicMort", "Ludovic") })
    ], [
      N("Haas se bat comme un homme qui a appris à le faire à vingt ans et qui n'a jamais rien appris d'autre depuis : sans un mot, au plus près, avec le couteau plus souvent qu'avec la baïonnette. Il reçoit un coup de masse sur l'épaule, se relève, et continue."),
      SI(e => B(e).tonneaux === "sortie", [
        N("Il a encore les mains brûlées de la veille, bandées. Il ne peut pas serrer le fusil correctement. Un homme d'armes lui enfonce une dague dans le ventre, sous le ceinturon, en le tenant par l'épaule, et le regarde dans les yeux pendant qu'il le fait."),
        EFFET("decoupe"), EFFET("mort"),
        N("Haas s'appuie sur lui pour ne pas tomber, comme sur un ami. Puis il tombe quand même."),
        EFFETS({ fn: mourir("haasMort", "le Feldwebel Haas") })
      ])
    ]),
    N(e => "Au bout de vingt minutes, les chevaliers reculent vers la fumée. Ils ne courent pas. Ils reculent à pas lents, ensemble, en se retournant, et personne ne les poursuit. Dans la tranchée et devant, il reste plus de trois cents corps. Il y en a " + (B(e).baionnette === "tranchee" ? "douze" : "dix-neuf") + " de la Colonie, avec ceux que les carreaux ont tués dans la matinée. Et " + (B(e).baionnette === "tranchee" ? "quinze" : "vingt") + " blessés qu'on traîne vers l'infirmerie."),
    EFFETS({ fn: e => B(e).baionnette === "tranchee" ? perte(12, 15)(e) : perte(19, 20)(e) }),
    D("karl", "neutre", "Ils reviendront dans une heure. Avec les mêmes. Il n'en a plus d'autres."),
    EFFETS({ fn: mu(0.5) }),
    N("Le chauffeur du camion de ravitaillement arrive au même moment par le chemin du château, sans phares, en roulant au pas. Il ramène quatre caisses de cartouches trouvées à l'armurerie du château, qui n'avaient jamais été comptées. Personne ne lui demande pourquoi il a fallu attendre midi pour les trouver."),
    SORT("karl"),
    ALLER("c12r_char")
  ]);

  LC.scene("c12r_char", { acte: 54, titre: "Le Char", lieu: "colline-bataille", nomLieu: "Le 9 avril, midi", tenue: "colonie", garde: "forte", presents: [] }, [
    N("À midi, la fumée se lève d'un coup. Le vent a tourné. On voit tout le pré, jusqu'à la lisière du bois de Malbec."),
    N("Ferrand a encore sa réserve. Quatre cents chevaliers à cheval, en ligne, sur la crête du bois. Il ne les a pas engagés depuis trois jours. Il les garde pour le moment où quelque chose cédera."),
      EFFET("radio"),
      SI(vivant, [V("Licht", e => B(e).charEst ? "Ici le char. On est revenus de Hautbois, on est derrière la crête du château, à un kilomètre de ta tranchée. Moteur chaud. J'attends." : ({ reserve: "Ici le char, dans la forêt de Malvau. Je vois leurs chevaliers, à huit cents mètres. Ils ne me voient pas. J'attends.", chateau: "Ici le char, devant la porte du château. Je peux être au pré dans dix minutes. J'attends.", gisement: "Ici le char, au gisement, dans mon trou. Je peux sortir quand tu veux. J'attends.", col: "Ici le char. Je redescends du col par la route, je suis à trois kilomètres. J'attends." }[d(e).prepChar] || "Ici le char. J'attends."))],
    [V("Le chef de char", e => B(e).charEst ? "Ici le char. Revenus de Hautbois, derrière la crête du château. Moteur chaud. J'attends vos ordres, Frau Oberleutnant." : ({ reserve: "Ici le char, forêt de Malvau. Je vois leurs chevaliers à huit cents mètres. Ils ne me voient pas. J'attends vos ordres.", chateau: "Ici le char, devant la porte du château. Dix minutes jusqu'au pré. J'attends vos ordres.", gisement: "Ici le char, dans le trou du gisement. Prêt à sortir. J'attends vos ordres.", col: "Ici le char. Je redescends du col, à trois kilomètres. J'attends vos ordres." }[d(e).prepChar] || "Ici le char. J'attends vos ordres."))]),
      CHOIX([
        { t: "« Sors maintenant. Prends-les dans la fumée, avant qu'ils puissent se regrouper. »", tag: "Maintenant", effets: { fn: e => { B(e).charMoment = "tot"; } }, suite: [
          A("neutre", e => vivant(e) ? "Sors maintenant, Licht. Fonce sur leur infanterie au pied du barbelé. Je veux qu'ils cassent avant que leurs chevaliers bougent." : "Sortez maintenant. Sur leur infanterie, au pied du barbelé. Je veux qu'ils cassent avant que leurs chevaliers bougent."),
          SI(vivant, [V("Licht", "Compris.")], [V("Le chef de char", "Zu Befehl.")]),
          EFFET("moteur"), EFFET("rafale"),
          N("Le char traverse le pré. Les hommes de Ferrand qui reprenaient leur souffle au pied du barbelé le voient arriver sur eux. Ils se dispersent dans tous les sens."),
          SI(e => B(e).tonneaux !== "vises", [
            N("Il restait des tonneaux. Quatre hommes de Reyon en sortent un de derrière un pavois brûlé et le font rouler sous la chenille gauche."),
            EFFET("explosion"), EFFET("feuPrise"),
            N("Le pétrole enflammé s'étale sur le capot, entre par les fentes du moteur. Le char continue sur vingt mètres, puis s'arrête. La trappe s'ouvre. Le chargeur sort en flammes. Puis le conducteur." + ""),
            SI(vivant, [N("Licht ne sort pas.")], [N("Le chef de char ne sort pas.")]),
            N("Le char brûle tout l'après-midi au milieu du pré. Les munitions de bord éclatent par séries de dix ou douze, pendant des heures. Personne ne peut s'approcher."),
            EFFET("mort"),
            SI(vivant, [
              P("Il avait dit « compris ». C'est le dernier mot. Je lui avais dit « maintenant »."),
              EFFETS({ fn: et(mourir("lichtMort12", "Licht"), e => { d(e).lichtMort = true; }, sc(1), mo(-2), perte(1, 2)) })
            ], [
              EFFETS({ fn: et(mourir("chefCharMort", "le chef de char"), sc(1), mo(-2), perte(1, 2)) })
            ])
          ], [
            N("Le char ne rencontre plus de tonneaux : les derniers ont sauté la veille, dans le pré, devant les mitrailleuses. L'infanterie de Ferrand se débande devant lui. Les chevaliers de la crête restent là, et regardent."),
            EFFETS({ fn: sc(2) })
          ])
        ] },
        { t: "« Attends. Leurs chevaliers vont charger quand ils verront qu'on n'a plus de munitions. C'est eux qu'il faut prendre. »", tag: "Attendre", effets: { traits: { lucidite: 0.5 }, fn: e => { B(e).charMoment = "tard"; } }, suite: [
          A("neutre", e => vivant(e) ? "Attends. Ferrand croit que ses chevaliers vont finir le travail. Quand ils descendront, ils seront à découvert dans le pré. Sors à ce moment-là, sur leur flanc." : "Attendez. Ferrand croit que ses chevaliers vont finir le travail. Quand ils descendront, ils seront à découvert dans le pré. Sortez à ce moment-là, sur leur flanc."),
          SI(vivant, [V("Licht", "Ça peut être long.")], [V("Le chef de char", "Ça peut être long, Frau Oberleutnant.")]),
          A("neutre", "Alors ce sera long."),
          N("À une heure, les chevaliers de la crête descendent. Ils ont vu les mitrailleuses s'arrêter le matin, ils pensent qu'il n'y a plus rien. Quatre cents cavaliers en ligne, au trot puis au galop, sur le pré piétiné."),
          EFFET("chevaux"),
          N(e => "Le char sort " + (d(e).prepChar === "reserve" ? "de la forêt de Malvau, dans leur dos" : "sur leur flanc") + " à deux cents mètres. Il tire avec le canon et la mitrailleuse de caisse en même temps. Dans la tranchée, les caisses du château sont distribuées. " + (B(e).tonneaux === "attendus" ? "La mitrailleuse de la casemate sud reprend." : "Les deux mitrailleuses reprennent ensemble.")),
          EFFET("moteur"), EFFET("rafale"), EFFET("explosion"),
          N("Les chevaux tombent les premiers. Puis il y a des chevaliers à pied dans le pré, qui ne savent pas de quel côté se tourner. Puis il n'y a plus que des chevaux sans cavaliers qui courent dans tous les sens."),
          EFFETS({ fn: e => { B(e).s += d(e).prepChar === "reserve" ? 4 : 3; } })
        ] }
      ]),
    ALLER("c12r_tournant")
  ]);

  LC.scene("c12r_tournant", { acte: 54, titre: "Le Moment", lieu: "colline-bataille", nomLieu: "Le 9 avril, deux heures de l'après-midi", tenue: "colonie", garde: "forte", presents: [] }, [
    N("À deux heures, il se passe quelque chose dans les rangs de Germie. On ne voit pas bien quoi. Les bannières hésitent. Certains groupes reculent vers le bois, d'autres restent sur place. On entend des trompettes qui ne sonnent pas la même chose."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Il est en train de décider s'il continue. C'est maintenant qu'on gagne ou qu'on se contente de ne pas perdre, Stein."),
    EFFET("radio"),
    SI(e => A_(e).L >= 1, [
      V("Le poste du château", e => "Message de la duchesse : « Leur bagage s'en va. Je vois les chariots de Ferrand partir sur la route de Varenne depuis la tour. Lui reste. Ses barons, non. " + (A_(e).L === 2 ? "Attendez que les chariots aient passé le moulin. Ensuite, ils n'auront plus de pain derrière eux, et ils le sauront. »" : "Je ne sais pas s'il faut attendre. »"))
    ], [
      V("Le poste du château", "Message de la duchesse : « Ils bougent. Je ne sais pas ce que ça veut dire. Mes hommes veulent sortir. »")
    ]),
    CHOIX([
      { t: "Ne pas sortir. On a tenu, c'est ce que j'ai promis. Qu'il reparte s'il veut.", tag: "Tenir", effets: { colonie: 1, traits: { discipline: 0.5 }, fn: e => { B(e).plafond = true; B(e).sortie = "non"; } }, suite: [
        A("neutre", "Personne ne sort. On tient la ligne. S'il veut repartir, on le laisse repartir. Je ne vais pas perdre en rase campagne ce qu'on a gardé derrière le barbelé."),
        D("karl", "neutre", "C'est défendable."),
        N("À cinq heures, Germie se retire vers le col en bon ordre, avec ses blessés et ce qui lui reste de bagages. Les arbalétriers couvrent la retraite. Personne ne les poursuit.")
      ] },
      { t: "Sortir maintenant, tout le monde, colonne et levée ensemble. Avant qu'il se reprenne.", tag: "Sortir", effets: { colonie: 3, fn: e => { B(e).sortie = "tot"; B(e).s += A_(e).L === 2 ? 0 : A_(e).D >= 1 ? 1 : -2; perte(3, 5)(e); } }, suite: [
        A("colere", "Tout le monde sort ! La colonne au centre, la levée à gauche. Karl, prévenez le château !"),
        N("La colonne sort de la tranchée et traverse le barbelé par les passages des pionniers. La levée du duché descend du château en criant, avec les chevaliers qui restent."),
        SI(e => !B(e).morts.includes("le capitaine"), [
          ENTRE("capitaine", "colereCri"),
          N("Le capitaine marche à la tête de la levée, à pied, l'épée à la main. Il a soixante ans, il marche vite."),
          SI(e => A_(e).L === 2 || B(e).s >= 26, [
            N("Germie ne tient pas. Le premier rang de la levée arrive sur les arbalétriers de Ferrand au moment où les sergents essaient de les mettre en ligne. Les arbalétriers lâchent leurs armes et s'enfuient. Le capitaine reçoit un carreau dans la cuisse et continue en boitant jusqu'à la lisière."),
            EFFETS({ fn: sc(1) })
          ], [
            N("Les arbalétriers de Ferrand sont encore en ligne à la lisière. Ils tirent une seule volée, à soixante pas, sur la tête de la levée."),
            EFFET("tir"), EFFET("mort"),
            N("Le capitaine prend deux carreaux, un dans le cou et un dans la poitrine. Il tombe sur le dos. La levée passe sur lui et autour de lui, elle continue, elle arrive sur les arbalétriers avant qu'ils aient rechargé. Personne ne s'arrête pour le relever. Lui, il aurait trouvé ça normal."),
            EFFETS({ fn: mourir("capitaineMort", "le capitaine") })
          ]),
          SORT("capitaine")
        ])
      ] },
      { t: "Attendre le signal du château, puis sortir. Alexandra voit ce que je ne vois pas.", tag: "Le signal", effets: { alexandra: 2, fn: e => { B(e).sortie = "signal"; B(e).s += [1, 3, 4][A_(e).L]; perte(1, 3)(e); } }, suite: [
        A("neutre", "On attend le signal du château. Que tout le monde se tienne prêt à sortir. Personne ne bouge avant."),
        N(e => A_(e).L >= 1 ? "Vingt minutes. Puis une fusée verte monte de la tour du château, la fusée de la Colonie qu'Alexandra a gardée pour ça depuis mars. Les chariots de Ferrand ont passé le moulin." : "Une heure. Le signal arrive tard, une fusée qui part de travers. Ceux de Germie ont eu le temps de reformer une ligne à la lisière, mais elle est mince."),
        EFFET("flash"),
        N("La colonne et la levée sortent ensemble. Les gens de Germie voient arriver devant eux la levée et ses piques, sur leur flanc les hommes de la colonne avec leurs baïonnettes, et derrière eux, sur la route de Varenne, plus personne."),
        SI(e => !B(e).morts.includes("le capitaine"), [
          N("Le capitaine conduit la levée. Il n'a pas eu à crier une seule fois.")
        ])
      ] }
    ]),
    SORT("karl"),
    ALLER("c12r_soir3")
  ]);
})();
