/* Chapitre IX — route médiévale (v15.13). Colonie haute, Alexandra basse (ou duché vassal de Germie).
   Une entrevue secrète entre Vermillon et Germie ; l'assaut contre les Allemands du duché ; Alexandra demande pardon
   et demande à Adelheid de rester ; elle refuse. Combats de près, repli sur le gisement, abandon, retour à Trières.
   Le Gouverneur passe le portail, revient avec le feu vert de Berlin, Brauer, des hommes et du matériel.
   L'état-major : la Colonie sera une forteresse sur forteresse.
   À partir du refus, les jauges Alexandra et Soupçons se retirent (drapeau « rupture », js/vn.js et js/ecran.js).
   Fin rapide (Colonie et Alexandra basses) : Adelheid dégradée, retirée de la mission (c9dg_*).
   Drapeaux : e.drapeaux.md9 = { refus, poterne, balles, fenetre, blesses, tranchee, lichtChar, magnetos, gue, ludovic, rapport, pertes } */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, ducMort } = LC.c9;
  const { chef, Chef } = LC.c8;
  const M = e => (e.drapeaux.md9 = e.drapeaux.md9 || {});
  const vassal = e => d(e).vassal === "germie";
  const licht = e => !!d(e).lichtVient;
  const capitaine = e => !d(e).capitaineMort;
  const proche = e => e.jauges.alexandra >= 50;
  const nb = n => LC.cR && LC.cR.nb ? LC.cR.nb(n) : String(n);
  const perte = n => e => { M(e).pertes = (M(e).pertes || 0) + n; };
  const arrives = e => (M(e).gue ? 288 : 280) - (M(e).pertes || 0);
  const et = (...fs) => e => fs.forEach(f => f(e));
  // le Duc, ou la duchesse s'il est mort
  const chefEntre = ex => SI(ducMort, [ENTRE("duchesse", ex)], [ENTRE("duc", ex)]);
  const chefDit = (ex, t) => SI(ducMort, [D("duchesse", ex, t)], [D("duc", ex, t)]);
  const chefSort = () => SI(ducMort, [SORT("duchesse")], [SORT("duc")]);
  LC.cMd = { M, vassal, licht, capitaine };

  /* ================= acte 36 : l'été ================= */
  LC.scene("c9md_ete", { acte: 36, titre: "L'Été de Vermillon", lieu: "jardin", nomLieu: "Le jardin du château, juillet", tenue: "colonie", garde: "faible", presents: [] }, [
    EFFETS({ fn: e => { M(e).pertes = 0; } }),
    N("Juillet. Les tilleuls du jardin sont en fleur. Le duché a eu une moisson, la première depuis des années sans collecteurs de Reyon pour en prendre la moitié."),
    N("La Colonie, elle, a eu son pétrole. Quatorze camions-citernes par jour sur la route pavée, de l'aube au soir, et les barrières de la Feldgendarmerie au pont du moulin, à Roncel et au gué de la Brise."),
    N("Les paysans saluent les camions, parce qu'on leur a dit de le faire. Les enfants courent derrière pour respirer l'odeur."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra a quinze ans dans six mois. La Duchesse a fait défaire tous les ourlets en juin. En juillet, il n'y en avait plus à défaire."),
    N(e => proche(e) ? "Elle vient encore en cours. Elle écoute, elle répond juste, elle part à l'heure. Depuis le printemps, elle ne reste plus après." : "Elle vient en cours deux matins sur trois. Elle répond juste, sans lever les yeux de la table. Quand la cloche sonne, elle est déjà debout."),
    D("alexandra", "neutre", e => "Le cadastre est fini, " + appel(e) + ". Le Leutnant de Karl me l'a montré hier. Il a numéroté nos puits. Il y a un numéro sur le puits du jardin de ma grand-mère."),
    CHOIX([
      { t: "« Un numéro, c'est un puits qu'on entretient. »", tag: "La ligne", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [
        A("neutre", "Un puits numéroté, c'est un puits qu'on entretient. Celui de ta grand-mère aura une margelle neuve avant l'hiver."),
        D("alexandra", "froide", "Il en avait une. Elle était à nous.")
      ] },
      { t: "« Je sais. Je l'ai lu avant toi. »", tag: "Franchise", effets: { traits: { lucidite: 1 } }, suite: [
        A("neutre", "Je sais. J'ai relu le cadastre avant qu'on te le montre."),
        D("alexandra", "neutre", "Et tu n'as rien dit."),
        A("neutre", "Il n'y avait rien à corriger. Les chiffres sont justes."),
        D("alexandra", "neutre", "Oui. C'est ce qui me fait peur, chez vous. Les chiffres sont toujours justes.")
      ] }
    ]),
    N("Dans l'allée des tilleuls, le haut de sa tête arrive à l'épaule de sa préceptrice. Elle marche un demi-pas devant, ou un demi-pas derrière. Plus jamais à côté."),
    SORT("alexandra"),
    ALLER("c9md_signes")
  ]);

  LC.scene("c9md_signes", { acte: 36, lieu: "cour", nomLieu: "La cour du château, fin juillet", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Les signes, Adelheid les relèvera plus tard, dans l'ordre, sur une page de son carnet. Sur le moment, aucun ne pèse plus qu'une plume."),
    N("Le 19 juillet, Anselme passe au château avec ses rouleaux de toile et ses pots de miel. Il reste deux jours au lieu d'un. Il ne vient pas la saluer."),
    N(e => capitaine(e) ? "Le 22, le capitaine change le tour de garde des portes. Les hommes qu'il y met sont ceux qui ont fait le siège de l'hiver, et pas un seul des jeunes conscrits du printemps." : "Le 22, le nouveau capitaine change le tour de garde des portes. Il y met les hommes qui ont fait le siège de l'hiver, pas un seul des jeunes conscrits."),
    N(e => "Le 25, " + chef(e) + " et Alexandra partent chasser au pavillon de Roncel. Deux jours. Sans chiens."),
    ENTRE("karl", "rireMoqueur"),
    D("karl", "rireMoqueur", "Une chasse sans chiens. Ils vont rabattre le cerf avec des sonnets ?"),
    D("karl", "neutre", "Laissez-les jouer, Stein. Le duché nous livre son pétrole, ses routes et son blé à l'heure. Un duc qui chasse n'est pas un duc qui complote. Il est un duc qui s'ennuie."),
    CHOIX([
      { t: "« Je voudrais doubler la garde du gué de la Brise. »", tag: "Prudence", effets: { colonie: 1, traits: { lucidite: 1 }, fn: e => { M(e).gue = true; } }, suite: [
        A("neutre", "Doublez au moins la barrière du gué, Herr Oberleutnant. C'est par là qu'on arrive de Germie sans passer par le col."),
        D("karl", "mefiance", "Quatre gendarmes de plus au gué. Pour une chasse sans chiens. Bon. Je les prendrai au chantier, le chantier ne s'en apercevra pas."),
        N("Il le fait le soir même. Il ne le dira à personne, et il le lui reprochera, plus tard, de ne pas avoir insisté davantage.")
      ] },
      { t: "Ne rien demander. Karl a raison : rien ne se passe.", tag: "Laisser", effets: { traits: { discipline: 1 } }, suite: [
        N("Elle ne demande rien. Il n'y a rien, sur le papier. Une chasse, un marchand, un tour de garde."),
        P("Trois plumes. On ne se méfie pas de trois plumes.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c9md_entrevue")
  ]);

  /* ================= acte 37 : l'entrevue ================= */
  LC.scene("c9md_entrevue", { acte: 37, titre: "L'Entrevue de Roncel", lieu: "pavillon-chasse", nomLieu: "Le pavillon de chasse de Roncel, la nuit du 25 juillet", tenue: "colonie", nuit: true, garde: "aucune", presents: [], adel: false }, [
    N("Adelheid n'y est pas. Elle dort à quatorze kilomètres de là, la fenêtre ouverte sur les tilleuls."),
    N("Ce qui suit, elle le lira en octobre, à Trières, dans la transcription de l'interrogatoire d'un écuyer de Germie pris au gué. Trois pages. Elle les relira souvent."),
    N("Le pavillon est une maison de bois au fond d'une clairière, avec une salle unique et une cheminée qu'on n'allume pas. Douze cavaliers de Germie sont arrivés à la nuit, par le gué de la Brise, sans bannière."),
    ENTRE("roi-germie", "neutre"),
    N("Le treizième n'est pas un cavalier. Il porte un manteau de laine brune et une barbe de quatre jours. Ferrand II de Germie est venu lui-même, parce qu'il pense qu'on ne signe bien que les choses qu'on a vues."),
    chefEntre("neutre"),
    ENTRE("alexandra", "determination"),
    SI(vassal, [
      D("roi-germie", "neutre", "Mon vassal, ma pupille. Je vous ai fait attendre un an. J'avais besoin de savoir si vos Allemands partiraient d'eux-mêmes. Ils ne partiront pas. Ils posent des numéros sur vos puits."),
    ], [
      D("roi-germie", "neutre", "Je vous ai offert l'amitié au printemps, vous m'avez répondu par un traité de commerce. J'ai compris. On ne prend pas un allié qui a déjà un maître. Vous m'appelez parce que le maître vous pèse."),
    ]),
    D("alexandra", "determination", "Nous vous appelons parce qu'il y a quatorze camions par jour sur notre route, Majesté, et que dans un an il y en aura trente. Ensuite ils n'auront plus besoin de nous demander la route."),
    ENTRE("marchandGermie", "neutre"),
    D("marchandGermie", "neutre", "Trois cent quarante, Majesté. Quarante-six à la baraque sous le château. Vingt-deux gendarmes aux barrières. Cent quatre-vingt-dix au gisement, avec deux chars. Quatre-vingt-deux ingénieurs et chauffeurs sur le chantier de la route, qui ont des fusils et ne savent pas où ils les ont mis."),
    D("roi-germie", "rire", "Anselme compte même les fusils égarés. Et moi j'ai neuf mille hommes à trois jours d'ici, qui croient aller à la foire de Varenne."),
    chefDit("neutre", e => "Vermillon lève deux mille quatre cents hommes. Les anciens du siège, et les garçons du printemps. " + (capitaine(e) ? "Le capitaine les tient." : "Le nouveau capitaine les tient, autant qu'on peut les tenir.")),
    D("marchandGermie", "neutre", "Et trois cents fusils de Varenne. Copiés sur un fusil allemand perdu l'hiver dernier. Un coup, puis il faut rouvrir la culasse. Les forges en sortent onze par semaine. L'an prochain, quarante."),
    N("Ils discutent le partage jusqu'à deux heures. Le gisement revient à Vermillon. Germie en prend la moitié du produit pendant dix ans, contre ses hommes et ses forges. La route pavée restera, puisqu'elle est faite."),
    D("roi-germie", "sourireCruel", "Et votre préceptrice ? Elle commandait vos soldats, l'hiver dernier. On me dit qu'elle tire bien."),
    D("alexandra", "froide", "On ne la touche pas. Je lui parlerai moi-même, cette nuit-là."),
    D("roi-germie", "neutre", "Et si elle refuse de vous entendre ?"),
    D("alexandra", "neutre", "Alors elle partira avec les siens. Ceux qui se rendent vivront, Majesté. C'est ma seconde condition. Je n'en ai pas d'autre."),
    D("roi-germie", "joie", "Quinze ans, ou presque. Et elle me fait des conditions. Mes ducs vont me la demander en mariage pour leurs fils et elle leur fera signer des traités."),
    N("L'écuyer se souvient de la date fixée, parce qu'on la lui a fait répéter : la nuit du 9 au 10 août, à la troisième heure, la cloche de la chapelle."),
    SORT("marchandGermie"), SORT("roi-germie"), chefSort(), SORT("alexandra"),
    N("Les douze cavaliers repartent avant l'aube. Ils passent le gué de la Brise à cinq heures. La barrière est fermée, et les gendarmes dorment."),
    ALLER("c9md_nuit")
  ]);

  /* ================= acte 38 : la nuit du 9 au 10 août ================= */
  LC.scene("c9md_nuit", { acte: 38, titre: "La Nuit de la cloche", lieu: "chambre", nomLieu: "La chambre de la préceptrice, la nuit du 9 au 10 août", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Deux heures et demie. On frappe à la porte, trois coups légers, comme quand Alexandra avait dix ans et faisait des cauchemars."),
    ENTRE("alexandra", "neutre"),
    N("Elle est habillée pour monter à cheval. Bottes, culotte de daim, un manteau de son père. Une épée courte à la ceinture, celle qu'on lui a offerte après le siège. Elle n'a pas de bougie."),
    D("alexandra", "neutre", e => Appel(e) + ". Ne te lève pas. Écoute-moi jusqu'au bout, ensuite tu feras ce que tu voudras."),
    D("alexandra", "neutre", "Dans une demi-heure, la cloche de la chapelle sonnera. Les hommes du capitaine prendront la baraque, sous le château. Ceux de Germie prendront les barrières. Ensuite le chantier. Ensuite le gisement."),
    P("Le pistolet est sous l'oreiller. La dague est dans la botte, au pied du lit. Elle le sait. Elle s'est assise entre le lit et la botte."),
    D("alexandra", e => proche(e) ? "triste" : "neutre", "Je te demande pardon."),
    D("alexandra", "neutre", "Pas pour ce qui va arriver. Ça, je ne le regrette pas, et je ne te mentirai pas cette nuit. Je te demande pardon de ne pas te l'avoir dit avant. Tu m'as appris à dire les choses en face. Je ne l'ai pas fait. J'avais peur de ce que tu ferais."),
    D("alexandra", "neutre", e => proche(e) ? "Reste. Ne prends pas d'arme. Demain matin tu seras ma préceptrice, comme hier, et dans dix ans tu seras ce que tu voudras, ici. Ma conseillère. Ma sœur, si le mot ne te fait pas rire. Personne ne te touchera." : "Reste. Ne prends pas d'arme. Tu m'as appris presque tout ce que je sais, même ce qui va servir cette nuit. Ici, personne ne te touchera. Tu enseigneras. Tu feras ce que tu voudras."),
    N("Elle se tait. Dehors, un cheval souffle dans la cour. Un seul. Puis le bruit de beaucoup de pas, sur la terre battue, que des gens essaient d'étouffer."),
    CHOIX([
      { t: "« Je suis allemande, Alexandra. Je ne choisis pas mon pays. »", tag: "La patrie", effets: { colonie: 3, traits: { discipline: 1 }, fn: e => { M(e).refus = "patrie"; } }, suite: [
        A("neutre", e => "Je suis allemande. Mon père est à Hambourg, avec une jambe qui ne plie plus. Mon frère est dans un char, " + (licht(e) ? "à neuf kilomètres d'ici" : "à Trières") + ". Je ne choisis pas mon pays, Alexandra. Personne ne le choisit."),
        D("alexandra", "neutre", "Moi, je le choisis. Cette nuit.")
      ] },
      { t: "« Tu m'as demandé pardon. Je ne peux pas te le donner. »", tag: "Le pardon", effets: { traits: { lucidite: 1 }, fn: e => { M(e).refus = "pardon"; } }, suite: [
        A("neutre", "Tu me demandes pardon pour le silence. Je ne peux pas te le donner. Dans une demi-heure, on va tuer des hommes avec qui j'ai mangé. Le silence, c'est ce qui les tue."),
        D("alexandra", "froide", "Ils ont numéroté nos puits. Ils sont venus pour ça. Tu l'as dit toi-même à la rivière : ils sont venus pour tout prendre.")
      ] },
      { t: "Ne rien dire. Se lever, et lacer ses bottes.", tag: "Les bottes", effets: { colonie: 2, traits: { discipline: 1, empathie: -0.5 }, fn: e => { M(e).refus = "bottes"; } }, suite: [
        N("Adelheid se lève. Elle ne répond pas. Elle passe devant Alexandra, prend la botte, sort la dague, la glisse à sa place, et lace. Ses mains ne tremblent pas. Elle s'en étonne."),
        D("alexandra", "neutre", "C'est une réponse.")
      ] }
    ]),
    EFFET("chat"),
    N("Le chat de la cuisine passe dans le couloir. La porte est restée entrouverte. Il s'arrête, les regarde toutes les deux, et continue."),
    D("alexandra", e => proche(e) ? "larmes" : "froide", e => proche(e) ? "Alors la poterne du verger. Elle sera ouverte jusqu'à la cloche. Après, je ne commande plus rien. Va." : "La poterne du verger est ouverte jusqu'à la cloche. Après, je ne peux plus rien pour toi."),
    N("Elle sort. Elle ne referme pas la porte. Ses pas descendent l'escalier de la tour, vite, sans courir."),
    P("Elle m'a appelée par mon nom, en entrant. Elle ne le fera plus."),
    EFFETS({ drapeaux: { rupture: true, alexRupture: true } }),
    N("Elle ne reviendra plus en cours."),
    SORT("alexandra"),
    ALLER("c9md_poterne")
  ]);

  LC.scene("c9md_poterne", { acte: 38, lieu: "chateau-assaut", nomLieu: "Le chemin de ronde et le verger, trois heures moins le quart", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Le Luger, huit cartouches dans le chargeur, un chargeur de rechange. La dague. Une lampe qu'elle n'allume pas. Elle connaît le château par cœur depuis cinq ans, dans le noir et en chemise de nuit."),
    N("La baraque de la garnison est en bas, au pied du rocher, à trois cents mètres par le verger. Quarante-six hommes qui dorment. Karl dort dans la maison du sénéchal, à côté."),
    N("Dans l'escalier de la tour du nord, un homme monte. Elle reconnaît le pas avant la silhouette : Guérin, un des anciens du siège. Il a une arbalète. Il l'a vue."),
    CHOIX([
      { t: "Le frapper au visage avec la crosse, avant qu'il ne lève l'arbalète.", tag: "La crosse", defaut: true, effets: { fn: e => { M(e).poterne = "crosse"; } }, suite: [
        EFFET("coup"),
        N("Deux marches d'un coup. La crosse du Luger lui ouvre l'arcade. Il tombe assis, l'arbalète part en l'air et le carreau se plante dans la poutre au-dessus d'eux, avec un bruit de hache."),
        N("Elle ne l'achève pas. Elle prend l'arbalète et la jette dans la cage de l'escalier."),
        V("Guérin", "(le sang dans les yeux) La petite a dit de vous laisser passer. Je voulais juste… vous voir passer.")
      ] },
      { t: "Tirer. Un seul coup.", tag: "Tirer", effets: { fn: e => { M(e).poterne = "tir"; M(e).balles = 1; } }, suite: [
        EFFET("tir"),
        N("Un coup, dans l'escalier de pierre, qui sonne comme un coup de canon. Guérin tombe en arrière, deux marches, et ne bouge plus. Il n'avait pas levé l'arbalète."),
        N("Plus tard, elle saura qu'Alexandra avait donné l'ordre de la laisser passer, et que Guérin montait pour lui ouvrir la poterne du chemin de ronde. Sur le moment, elle ne sait qu'une chose : le coup a réveillé la cour."),
        EFFETS({ colonie: 1 })
      ] },
      { t: "Lui parler. « Guérin. C'est moi. Laisse-moi passer. »", tag: "Parler", effets: { fn: e => { M(e).poterne = "parole"; } }, suite: [
        A("neutre", "Guérin. C'est moi. Laisse-moi passer."),
        V("Guérin", "La petite a dit de vous laisser passer, mademoiselle. Je venais vous ouvrir la poterne du chemin de ronde. Par le verger, ils sont déjà quarante."),
        N("Il passe devant, ouvre une porte basse qu'elle ne connaissait pas, et lui tend une corde. Il ne lui souhaite pas bonne chance. Il la regarde descendre, et referme.")
      ] }
    ], { minuteur: 8 }),
    EFFET("alarme"),
    N("Trois heures. La cloche de la chapelle sonne, et le duché entier se lève avec elle. Des cris dans le verger, des torches, et en bas, la première rafale d'un MG 34, longue, de quelqu'un qui n'a pas visé."),
    SI(e => M(e).poterne === "parole", [
      N("Elle descend la corde le long du rocher, du côté que personne ne surveille. Elle se brûle les deux paumes. En bas, la baraque est déjà encerclée."),
    ], [
      N("Elle prend le verger. Quarante hommes de Vermillon y attendent, accroupis sous les pommiers, avec des échelles. Ils ne l'attendaient pas, elle, à cette heure-là, par ce chemin-là."),
      N("Un garçon se lève devant elle avec une pique. Il a seize ans, peut-être. Elle lui a appris à lire en mai, à l'école de la cour. Il ne la reconnaît pas tout de suite, dans le noir."),
      CHOIX([
        { t: "Le bousculer et courir.", tag: "Courir", defaut: true, suite: [
          N("Elle lui rentre dans l'épaule, la pique tombe, il tombe dans l'herbe mouillée. Elle court. Quelque chose siffle à côté de son oreille, un carreau ou une pierre. Elle saute le mur bas du verger et roule dans le fossé de la route."),
        ] },
        { t: "Tirer sur lui, et sur celui qui arrive derrière.", tag: "Tirer", effets: { fn: e => { M(e).balles = (M(e).balles || 0) + 3; } }, suite: [
          EFFET("tir"), EFFET("sang"),
          N("Deux coups pour le garçon, parce que le premier ne l'arrête pas. Un pour l'homme derrière lui, qui lève une hache. Les autres se jettent au sol sous les pommiers. Elle passe."),
          P("Il s'appelait Bastien. Il écrivait les « s » à l'envers.")
        ] }
      ], { minuteur: 7 })
    ]),
    ALLER("c9md_baraque")
  ]);

  LC.scene("c9md_baraque", { acte: 38, lieu: "chateau-assaut", nomLieu: "La baraque de la garnison, sous le château, trois heures dix", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("La baraque brûle par un bout. Les hommes de Vermillon ont lancé des pots de poix sur le toit de bardeaux avant la cloche. L'autre bout tient : les sacs de sable de l'hiver, une MG 34 à la fenêtre, et Karl en chemise, la casquette sur la tête, qui crie des ordres."),
    ENTRE("karl", "colereCri"),
    D("karl", "colereCri", "Stein ! D'où vous sortez ? Non, ne me dites rien. Prenez la fenêtre de gauche. Il nous reste un camion dans la cour et quarante mètres jusqu'à lui."),
    N("Elle prend la fenêtre de gauche. Un Gefreiter lui donne un MP 40 et quatre chargeurs, sans un mot. Il a la moitié du visage noire de suie. Dehors, dans la lueur de l'incendie, les hommes du capitaine avancent derrière des mantelets de planches."),
    N("Le premier fusil de Varenne tire. Un bruit sec, plus aigu qu'un Mauser. La balle traverse la planche à côté d'elle. Puis le tireur doit rouvrir sa culasse, à la main, en comptant ; elle le voit faire, à vingt mètres."),
    CHOIX([
      { t: "Viser le tireur pendant qu'il recharge.", tag: "Le tireur", defaut: true, effets: { fn: e => { M(e).fenetre = "tireur"; } }, suite: [
        EFFET("tir"),
        N("Une rafale courte. Le tireur tombe sur son fusil. Celui d'à côté le ramasse, regarde la culasse ouverte, ne sait pas quoi en faire, et le laisse tomber dans la boue."),
        P("Il n'y en a qu'un sur dix qui sait s'en servir. Pour l'instant.")
      ] },
      { t: "Arroser les mantelets, tout le chargeur.", tag: "Le chargeur", effets: { fn: e => { M(e).fenetre = "rafale"; } }, suite: [
        EFFET("tir"), EFFET("secousse"),
        N("Trente-deux coups en trois secondes. Les planches éclatent. Deux mantelets tombent, et derrière eux des hommes qui ne se relèvent pas. Les autres reculent jusqu'aux pommiers."),
        D("karl", "neutre", "Bien. Maintenant vous avez trois chargeurs. Comptez-les.")
      ] }
    ], { minuteur: 8 }),
    N("Ils sortent à quatre heures moins vingt, en courant, sous le feu, vers le camion. Le moteur démarre à la deuxième fois. Il y a un conducteur au volant, en capote, qui serre le volant à deux mains."),
    ENTRE("ludovic", "peur"),
    D("ludovic", "peur", "Montez, montez ! Ils sont au portail de la cour !"),
    N("Ludovic. L'aide de Karl, un homme d'ici, qui a choisi la Colonie il y a trois ans pour que sa femme et ses enfants mangent dans un camp de relogement plutôt que dans la rue."),
    N("Les hommes de Vermillon voient qui conduit. L'un d'eux crie un mot qu'Adelheid ne connaît pas encore, le mot d'ici pour « vendu »."),
    N("Trente et un hommes s'entassent dans un camion fait pour vingt. Quinze restent. Des morts, et des blessés qu'on ne peut pas porter."),
    CHOIX([
      { t: "Retourner chercher le Gefreiter qui saigne contre le mur.", tag: "Le blessé", effets: { fn: e => { M(e).blesses = true; } }, suite: [
        N("Elle retourne. Douze mètres. Le Gefreiter du MP 40 est assis contre le mur, une flèche d'arbalète dans la cuisse. Elle le prend sous les bras. Il pèse le poids de deux sacs de blé et il crie à chaque pas."),
        EFFET("tir"),
        N("Une balle de Varenne prend le montant de la portière à dix centimètres de sa tête. Karl la tire par le col. Le blessé roule dans la caisse. Il s'appelle Ostermann, il a dix-neuf ans, il vivra."),
        D("karl", "colereFroide", "La prochaine fois que vous désobéissez sous le feu, je vous laisse dehors avec eux.")
      ] },
      { t: "Monter. Karl a dit : personne ne retourne.", tag: "Monter", defaut: true, suite: [
        N("Elle monte. Le camion part. Dans la lueur de la baraque, le Gefreiter du MP 40 lève la main, assis contre le mur. Elle ne sait pas si c'est pour les appeler ou pour leur dire adieu."),
      ] }
    ], { minuteur: 6 }),
    N("Le camion passe le pont du moulin à cinquante à l'heure. La barrière est arrachée. Les gendarmes sont étendus en travers de la route, quatre, la lanterne encore allumée à côté d'eux."),
    SI(e => M(e).gue, [N("Au gué de la Brise, les huit gendarmes de la barrière doublée ont tenu une heure, ce qui a donné une heure au chantier. Cinquante-huit ingénieurs et chauffeurs sur quatre-vingt-deux arrivent au gisement à l'aube, avec leurs fusils retrouvés.")],
      [N("Au gué de la Brise, la barrière est tombée en dix minutes. Le chantier n'a pas eu le temps de comprendre. Cinquante ingénieurs et chauffeurs sur quatre-vingt-deux arrivent au gisement à l'aube, à pied, sans fusils.")]),
    SORT("ludovic"), SORT("karl"),
    ALLER("c9md_gisement")
  ]);

  /* ================= acte 39 : le gisement ================= */
  LC.scene("c9md_gisement", { acte: 39, titre: "Le Gisement", lieu: "gisement-siege", nomLieu: "Le gisement, du 10 au 13 août", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le gisement est un plateau de terre grise à neuf kilomètres du château, six tours de forage, trois cuves, une clôture de barbelés de deux kilomètres et des tranchées que personne n'avait jamais crues utiles."),
    N(e => "Au matin du 10 août, ils sont " + (M(e).gue ? "deux cent quatre-vingt-huit" : "deux cent quatre-vingts") + " à l'intérieur. Deux Panzer IV, six MG 34, deux mortiers de 8 cm, trente-huit mille cartouches. L'eau d'une citerne. Le pétrole, à ne savoir qu'en faire."),
    N("Le Hauptmann Rössler commande le gisement. Karl commande ses hommes à lui, ceux de la baraque. Adelheid ne commande rien. Elle a un MP 40, trois chargeurs, et un créneau dans la tranchée du nord-est."),
    SI(licht, [
      ENTRE("licht", "inquiet"),
      D("licht", "inquiet", "Adel ! On a cru… Rössler a dit que la baraque était tombée."),
      A("neutre", "Elle est tombée. On n'était plus dedans."),
      D("licht", "determination", "Mon char est au coin de la cuve deux. Si ça passe par chez toi, je te couvre. Je te jure que je te couvre."),
      SORT("licht")
    ]),
    N("Ils arrivent à midi. Par la route du château, par la crête, par les champs de seigle. Vermillon à gauche, en rouge, derrière ses bannières. Germie à droite, en vert, en carrés de piquiers, et derrière eux des chariots tirés par des bœufs, avec des tubes de bronze dessus."),
    N("Le soir, Rössler fait compter par les guetteurs : quatre mille. Le lendemain, sept mille. Le 12, onze mille."),
    EFFET("secousse"),
    N("Les bombardes de Germie tirent à huit cents mètres. Elles ne touchent presque rien. Chaque boulet qui tombe dans l'enceinte fait lever toutes les têtes vers les cuves."),
    ALLER("c9md_tranchee")
  ]);

  LC.scene("c9md_tranchee", { acte: 39, lieu: "gisement-siege", nomLieu: "La tranchée du nord-est, l'aube du 12 août", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("L'assaut vient à l'aube du 12, dans le brouillard qui monte des champs. Sans trompettes. Les hommes de Vermillon ont appris, l'hiver dernier, qu'on n'annonce pas une attaque à des gens qui ont des mitrailleuses."),
    EFFET("tir"),
    N("Les MG ouvrent à deux cents mètres. Le brouillard se remplit de cris. Des fagots roulent sur les barbelés ; des hommes passent dessus, d'autres meurent dessus, d'autres passent sur ceux-là."),
    N("À quatre-vingts mètres de son créneau, la clôture cède. Une vingtaine d'hommes de Vermillon sautent dans la tranchée, à dix mètres à sa gauche, là où la MG vient de s'enrayer."),
    CHOIX([
      { t: "Prendre la tranchée en enfilade, depuis le coude.", tag: "L'enfilade", defaut: true, effets: { fn: e => { M(e).tranchee = "enfilade"; } }, suite: [
        EFFET("tir"),
        N("Elle recule jusqu'au coude de la tranchée et tire dans la longueur, à hauteur d'homme. Un chargeur. Dans un boyau d'un mètre de large, on ne peut pas se coucher. Personne ne se couche."),
        N("Le servant de la MG désenraye pendant ce temps-là. Quand l'arme repart, il n'y a plus personne debout entre elle et lui.")
      ] },
      { t: "Au corps à corps, avec la pelle et la dague, pour sauver le servant de la MG.", tag: "La pelle", effets: { fn: e => { M(e).tranchee = "pelle"; } }, suite: [
        EFFET("coup"), EFFET("sang"),
        N("Elle n'a plus le temps de changer de chargeur. La pelle de tranchée est plantée dans le parapet. Elle la prend. Le premier homme a une hache ; elle lui coupe le poignet avec le tranchant de la pelle. Le second a une dague, et il est plus lourd qu'elle."),
        N("Ils tombent ensemble au fond du boyau, dans l'eau. Elle le tue avec sa propre dague, sous le bras, là où il n'y a pas de cuir. Elle a appris ça à l'école des cadettes, sur un mannequin de paille. Le servant de la MG vit."),
        P("J'ai appris le même geste à Alexandra, dans la cour du château, il y a trois ans. Sur un mannequin de paille.")
      ] }
    ], { minuteur: 8 }),
    EFFETS({ fn: perte(19) }),
    N("À huit heures, l'assaut reflue. Devant la clôture, sur deux cents mètres, il y a des morts sur trois rangs. Rössler fait compter : six cent quarante. Dans les tranchées, dix-neuf Allemands."),
    SI(licht, [
      N("À droite, l'assaut de Germie a percé jusqu'à la cuve deux. Le Panzer de Licht a reculé contre la cuve et a tiré à mitraille à trente mètres, puis il a roulé dessus."),
      N("Des piquiers ont escaladé le char. Ils ont enfoncé des coins de fer dans la tourelle pour la bloquer, et versé de la poix allumée sur les grilles du moteur."),
      CHOIX([
        { t: "Courir jusqu'au char, sous le feu, nettoyer le dessus avec le MP.", tag: "Courir", defaut: true, effets: { fn: e => { M(e).lichtChar = "adel"; } }, suite: [
          N("Elle court. Cent dix mètres le long de la cuve un. Elle tire en courant, ce qu'on lui a toujours dit de ne pas faire, et elle touche quand même, parce qu'à dix mètres on touche. Trois hommes tombent du char."),
          N("Elle grimpe sur la caisse brûlante et éteint la poix avec la capote d'un mort. La trappe s'ouvre. Licht sort la tête, noir de fumée, les yeux rouges."),
          D("licht", "peur", "Adel. T'es folle."),
          A("neutre", "Tu avais juré de me couvrir. On fait le compte plus tard.")
        ] },
        { t: "Faire tirer le mortier sur le char. Le blindage tiendra.", tag: "Le mortier", effets: { fn: e => { M(e).lichtChar = "mortier"; } }, suite: [
          EFFET("secousse"),
          N("Elle hurle les coordonnées au servant du mortier, au mètre près, parce qu'elle a mesuré la cuve deux le premier jour. Quatre obus de 8 cm sur le dessus du char. Le blindage tient. Les hommes sur la caisse, non."),
          N("Dans le char, le bruit a été celui de la fin du monde. Le pointeur saigne des oreilles. Licht ne dira rien. Le soir, il ne lui adresse pas la parole, et le lendemain, si."),
        ] }
      ], { minuteur: 7 })
    ]),
    ALLER("c9md_abandon")
  ]);

  LC.scene("c9md_abandon", { acte: 39, lieu: "gisement-siege", nomLieu: "Le gisement, le 13 août au soir", tenue: "colonie", garde: "aucune", presents: [] }, [
    EFFETS({ fn: perte(28) }),
    N("Depuis le 10, vingt-huit autres morts. Les boulets, les carreaux qui tombent du ciel sans bruit, deux sentinelles égorgées dans la nuit du 11, sans un cri, par des gens qui connaissent le terrain mieux qu'elles."),
    N("Le 13 au matin, il reste neuf mille cartouches. Le mortier n'a plus d'obus. Les guetteurs comptent quatorze mille hommes autour du plateau, et des feux de camp jusqu'à la crête."),
    N("La radio de Rössler parle à Trières deux fois par jour. À midi, Trières répond. Rössler lit le message à voix haute, dans la tranchée de commandement, pour qu'il n'y ait pas de discussion."),
    ENTRE("karl", "fatigue"),
    V("Le message de Trières", "« Abandonnez les installations cette nuit. Repli sur Trières par la route. Ne détruisez ni les puits ni les pompes. Nous reviendrons les prendre. Le Gouverneur. »"),
    D("karl", "rireMoqueur", "« Nous reviendrons les prendre. » Il leur laisse le pétrole, et en plus il leur laisse les pompes. Pour qu'ils les gardent au chaud."),
    D("karl", "neutre", "Il a raison, et je déteste qu'il ait raison. Un puits sauté, c'est deux ans de travail. Un puits pris, c'est un puits qu'on reprend."),
    N("Les pompes sont des pompes à moteur, avec une magnéto chacune, de la taille d'un poing. Adelheid passe devant la première en allant chercher les cartouches."),
    CHOIX([
      { t: "Démonter les six magnétos et les mettre dans son sac. Ce n'est pas détruire.", tag: "Les magnétos", effets: { colonie: 1, fn: e => { M(e).magnetos = true; } }, suite: [
        N("Six magnétos, quatre vis chacune. Elle les démonte pendant que les autres chargent les camions. Elle les enveloppe dans une chemise. Le sac pèse onze kilos de plus."),
        P("L'ordre dit : ni les puits ni les pompes. Une pompe sans magnéto est toujours une pompe. Ils trouveront comment s'en passer. Dans un mois, ou dans six.")
      ] },
      { t: "Obéir à la lettre. Ne toucher à rien.", tag: "Obéir", suite: [
        N("Elle ne touche à rien. Les pompes restent comme elles sont, graissées, les magnétos en place, prêtes à démarrer au premier coup de manivelle."),
        P("Nous reviendrons. Il faudra bien.")
      ] }
    ]),
    N("Ils partent à minuit. Vingt-trois camions, tous feux éteints, les deux chars en arrière-garde, les blessés couchés sur des sacs de farine. Le pétrole reste dans les cuves, et les puits continuent de monter tout seuls, avec leurs balanciers qui grincent."),
    SORT("karl"),
    ALLER("c9md_repli")
  ]);

  LC.scene("c9md_repli", { acte: 39, lieu: "route-repli", nomLieu: "La route de Trières, la nuit du 13 au 14 août", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("La route pavée, celle que la Colonie a construite à trois cents mètres par jour, mène à Trières en soixante kilomètres. Cette nuit, elle les sauve. Les hommes de Germie ne marchent pas sur une route pavée aussi vite qu'un camion roule dessus."),
    N("Au gué de la Brise, la route descend dans la rivière, parce que le pont n'était pas encore construit. Les camions ralentissent jusqu'à l'eau. C'est là que les cavaliers attendent."),
    EFFET("alarme"),
    N("Deux cents cavaliers de Germie, sortis des peupliers sur la rive gauche. Le camion de tête cale dans l'eau. Les autres s'arrêtent derrière lui, phares éteints, moteurs qui tournent."),
    ENTRE("ludovic", "peur"),
    D("ludovic", "peur", "Je ne peux pas passer à côté ! Il y a le trou du vieux bac, à gauche, on va verser !"),
    CHOIX([
      { t: "Sauter dans l'eau, pousser le camion de tête avec les hommes, sous les lances.", tag: "Pousser", defaut: true, effets: { fn: et(perte(3), e => { M(e).gueFin = "pousser"; }) }, suite: [
        N("L'eau à la ceinture, froide comme en mars. Douze hommes à l'arrière du camion de tête. Les cavaliers chargent dans la rivière ; les chevaux glissent sur les galets, les lances passent au-dessus des têtes."),
        EFFET("coup"),
        N("Un cheval la renverse. Elle se relève sous lui, dans l'eau, et tire en l'air, dans le ventre de la bête, puis dans l'homme quand il tombe. Le camion repart. Trois hommes restent dans la Brise."),
      ] },
      { t: "Prendre le volant à la place de Ludovic et passer par le trou du bac, au jugé.", tag: "Le volant", effets: { fn: et(perte(1), e => { M(e).gueFin = "volant"; }) }, suite: [
        A("neutre", "Pousse-toi."),
        N("Elle prend le volant. Le camion entre dans le trou du bac, penche, ne verse pas. L'eau monte jusqu'aux portières. Le moteur tousse et tient. Elle remonte sur la rive droite en première, en écrasant un cavalier qui ne s'est pas écarté."),
        N("Les autres camions la suivent dans ses traces. Le camion de tête reste dans la rivière, moteur noyé. Ses hommes montent dans les autres, sauf un.")
      ] }
    ], { minuteur: 8 }),
    SI(licht, [N("Derrière, les deux Panzer de l'arrière-garde tirent à mitraille sur la rive. Licht tient le gué vingt minutes après le passage du dernier camion. Puis il passe à son tour, avec trois carreaux d'arbalète plantés dans le tube de la mitrailleuse de caisse.")],
      [N("Derrière, les deux Panzer de l'arrière-garde tirent à mitraille sur la rive. Ils tiennent le gué vingt minutes après le passage du dernier camion, puis passent à leur tour.")]),
    N(e => "À l'aube, les premières maisons de Trières. Les sentinelles de la ville les comptent en les voyant passer, comme on compte des moutons qui rentrent : " + nb(arrives(e)) + "."),
    N(e => "Ils étaient trois cent quarante dans le duché le 9 août. Il en manque " + nb(340 - arrives(e)) + ". Morts, prisonniers, ou dans les champs de seigle, à marcher vers le nord tout seuls. Il en arrivera onze dans la semaine."),
    SORT("ludovic"),
    ALLER("c9md_rapport")
  ]);

  /* ================= acte 40 : Trières ================= */
  LC.scene("c9md_rapport", { acte: 40, titre: "La Main douce", lieu: "bureau-gouverneur", nomLieu: "Le bureau du Gouverneur, le 14 août", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le bureau du Gouverneur, à onze heures. Elle n'a pas eu le temps de se changer. Sa vareuse a séché sur elle, raide de boue de rivière et de sang qui n'est pas à elle."),
    ENTRE("gouverneur", "neutre"), ENTRE("karl", "fatigue"),
    N("Karl fait son rapport debout, sans notes, en douze minutes. Les heures, les chiffres, les noms des morts qu'il connaît. Le Gouverneur l'écoute en regardant par la fenêtre, les mains derrière le dos."),
    D("gouverneur", "neutre", "Stein. Vous étiez au château. Vous étiez dans la chambre à côté de la sienne. Dites-moi ce que vous avez vu venir."),
    CHOIX([
      { t: "« Trois plumes, Excellence. Je ne les ai pas pesées. »", tag: "Avouer", effets: { colonie: 2, fn: e => { M(e).rapport = "plumes"; } }, suite: [
        A("neutre", "Un marchand qui reste un jour de trop, un tour de garde changé, une chasse sans chiens. Je les ai notés. Je ne les ai pas pesés. C'est ma faute, Excellence."),
        D("gouverneur", "neutre", "C'est la faute de tout le monde, Stein. C'est-à-dire de personne. Je ne fusille pas les gens pour des plumes. Je les mets là où ils ne peuvent plus en laisser passer.")
      ] },
      { t: "« Elle est venue me prévenir, Excellence. Une demi-heure avant. »", tag: "Alexandra", effets: { colonie: 1, fn: e => { M(e).rapport = "alexandra"; } }, suite: [
        A("neutre", "Elle est venue me le dire, Excellence. Dans ma chambre, une demi-heure avant la cloche. Elle m'a demandé de rester. J'ai refusé."),
        D("gouverneur", "rireMoqueur", "Elle vous a demandé pardon, je parie. Et elle vous a ouvert une porte. Les jeunes souverains ont toujours une porte ouverte pour leurs anciens maîtres. Les vieux, jamais. Ça lui passera."),
        D("gouverneur", "neutre", "Vous avez bien fait de refuser. Pour vous. Pour moi, ça ne change rien.")
      ] }
    ]),
    N("Il se retourne. Il a l'air reposé, rasé de près, comme un homme qui a attendu cette nouvelle depuis deux ans et qui a enfin le droit de dire ce qu'il pense."),
    D("gouverneur", "determination", "La main douce est finie."),
    D("gouverneur", "neutre", "Quatre ans, messieurs. Quatre ans qu'on m'explique que les indigènes sont des partenaires, qu'il faut des écoles, des routes, des dispensaires, des cadastres. J'ai laissé faire. J'ai même signé. Voilà le résultat : la route les a menés jusqu'à notre pétrole, et l'école leur a appris à lire nos manuels."),
    D("gouverneur", "colereFroide", "Des millions de familles allemandes attendent derrière ce miroir. Elles ont suffisamment attendu. Elles ne viendront pas dans une colonie qui se fait chasser de ses puits par des piquiers."),
    N("Il pose sur le bureau un fusil. Long, mal fini, la crosse en noyer brut, une culasse à levier qui ressemble à celle d'un Mauser sans en être un. Sur le canon, un petit poinçon : une tour et trois épis. Varenne."),
    D("gouverneur", "neutre", "Un coup par minute, si le tireur sait compter. Onze par semaine, me dit le renseignement. Dans un an, ils produiront leurs propres fusils, des centaines, et ils utiliseront nos infrastructures : notre route, nos pompes, notre pétrole dans leurs lampes. Dans cinq ans, des milliers. Ils apprennent vite. C'est la seule chose que ces gens-là font plus vite que nous."),
    D("gouverneur", "determination", "Ne leur laissons pas le temps."),
    D("karl", "neutre", "Avec quoi, Excellence ? Trente mille personnes, dont onze mille qui savent tenir un fusil. Et plus de pétrole que pour l'hiver."),
    D("gouverneur", "sourireCruel", "Avec Berlin, Strategger. Je pars ce soir."),
    ALLER("c9md_collabos")
  ]);

  LC.scene("c9md_collabos", { acte: 40, lieu: "trieres-ville", nomLieu: "La cour du Gouvernement, le même jour", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le premier ordre du Gouverneur est affiché à midi, sur la porte du Gouvernement, en allemand et en langue d'Argoos."),
    V("L'ordre n° 1", "« À compter de ce jour, aucun indigène ne porte d'arme au service de la Colonie, ni n'est employé dans ses services. Les auxiliaires sont désarmés et rejoignent les camps de relogement avec leurs familles. Il n'y aura pas de collaborateurs. Il y aura la Colonie, et ce qui est devant elle. »"),
    N("Dans la cour, la Feldgendarmerie trie. Les cuisiniers, les palefreniers, deux interprètes, une blanchisseuse. Et un homme en capote qui a conduit un camion toute la nuit, avec la portière criblée de carreaux."),
    ENTRE("ludovic", "inquiet"),
    D("ludovic", "inquiet", "Ils prennent mon permis de conduire, mademoiselle. Ils disent que je n'en ai plus besoin."),
    CHOIX([
      { t: "Aller trouver le Feldwebel, et demander pour Ludovic une place au camp de sa famille.", tag: "Demander", effets: { fn: e => { M(e).ludovic = "famille"; } }, suite: [
        A("neutre", "Feldwebel. Cet homme a conduit le camion de l'Oberleutnant Strategger sous le feu, cette nuit. Sa famille est au camp de Hohlweg. Mettez-le avec elle."),
        N("Le Feldwebel la regarde, regarde l'insigne de Leutnant, regarde l'ordre affiché. Il raye un nom sur une liste et en écrit un autre. Ludovic part dans le camion de Hohlweg."),
        D("ludovic", "triste", "Mon fils aura seize ans en septembre. Je serai là. C'est déjà ça."),
        P("C'est déjà ça. Un camp au lieu d'un autre. Voilà ce que j'ai à offrir à l'homme qui m'a sortie de la cour du château.")
      ] },
      { t: "Ne rien dire. L'ordre est l'ordre, et il est juste.", tag: "L'ordre", effets: { colonie: 2, fn: e => { M(e).ludovic = "ordre"; } }, suite: [
        N("Elle ne dit rien. Ludovic la regarde, une seconde. Puis il tend son permis au gendarme, et monte dans le camion qui part vers les camps du nord."),
        P("Trois ans de service, une nuit sous les carreaux. Le Gouverneur a raison : on ne sait jamais de quel côté se lève un homme d'ici à trois heures du matin. Ludovic le savait. Nous, non.")
      ] }
    ]),
    SORT("ludovic"),
    ALLER("c9md_portail")
  ]);

  LC.scene("c9md_portail", { acte: 40, lieu: "portail", nomLieu: "La tour du portail, du 21 août au 30 octobre", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("La prochaine ouverture du portail est prévue pour décembre. Les ingénieurs de la tour savent une chose que le Gouverneur sait aussi : le miroir s'ouvre plus tôt quand on n'y fait passer presque rien."),
    N("Le 21 août, à quatre heures du matin, il s'ouvre pour onze minutes. Le Gouverneur passe avec une valise et une serviette de cuir. Rien d'autre."),
    ENTRE("gouverneur", "joie"),
    D("gouverneur", "joie", "Tenez la ville, Strategger. Ne reprenez rien. Creusez. Je vous rapporte Berlin."),
    SORT("gouverneur"),
    N("Pendant dix semaines, Trières creuse. Les tranchées font le tour de la ville, puis le tour des fermes, puis le tour des villages. Les colons creusent avec les soldats ; les femmes remplissent les sacs."),
    N("Le pétrole est rationné le premier jour : quarante litres par camion et par semaine, rien pour les voitures des officiers. Les chars ne roulent plus. On les tire avec des tracteurs jusqu'à leurs alvéoles."),
    N("Germie et Vermillon ne viennent pas. Ils tiennent le gisement, la route jusqu'au gué, et les villages du sud. Le soir, de la tour du portail, on voit leurs feux au-delà de la Brise, un peu plus nombreux chaque semaine."),
    N("Le 30 octobre, à cinq heures, le portail s'ouvre en grand. Il reste ouvert neuf heures."),
    EFFET("flash"),
    N("Il en sort d'abord le Gouverneur, à pied, en tête, comme il l'avait annoncé. Puis mille huit cents hommes, en colonne par quatre, qui regardent le ciel d'Argoos avec méfiance. Six Panzer IV. Huit obusiers de 10,5 cm. Quatre cents tonnes de carburant en fûts."),
    N("Et, dans six caisses de bois longues comme des cercueils, un avion."),
    ENTRE("pilote", "neutre"),
    N("Le pilote marche à côté des caisses, la main sur la plus longue. Vingt-quatre ans, une veste de cuir, une casquette d'officier qu'il porte de travers et que personne n'ose lui faire remettre droite."),
    D("pilote", "neutre", "Leutnant Brauer. Il me faut une piste de huit cents mètres, plate, et trois mécaniciens qui ne fument pas. Dans dix jours, je vous montre ce qu'il y a derrière leurs collines."),
    ENTRE("gouverneur", "determination"),
    D("gouverneur", "determination", "Berlin dit oui. Berlin dit : guerre ouverte, sans limite de temps, jusqu'à la mer. Berlin dit aussi qu'il n'y aura pas d'autre ouverture de cette taille avant le printemps. Ce qui est sorti ce matin, c'est ce que nous avons."),
    SORT("pilote"), SORT("gouverneur"),
    ALLER("c9md_etatmajor")
  ]);

  LC.scene("c9md_etatmajor", { acte: 40, titre: "Forteresse sur forteresse", lieu: "salle-conseil", nomLieu: "La salle des cartes du Gouvernement, le 2 novembre", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("La salle des cartes, au deuxième étage. Une table de quatre mètres, la carte d'Argoos au 1/50 000 que les arpenteurs ont mis quatre ans à dessiner, des épingles rouges et vertes. Onze officiers. Adelheid est au fond, debout, parce que le Gouverneur l'a fait appeler sans lui dire pourquoi."),
    ENTRE("gouverneur", "neutre"), ENTRE("karl", "neutre"),
    N("L'officier du renseignement lit les chiffres. Personne ne l'interrompt."),
    V("Le renseignement", "« Colonie : trente et un mille huit cents personnes. Combattants : treize mille deux cents, renforts compris. Chars : quatorze en état, dont six neufs. Obusiers : vingt. Un avion. »"),
    V("Le renseignement", "« En face. Germie : cinquante mille hommes sous les armes au printemps, d'après Anselme lui-même, qui a eu l'amabilité de le dire à notre prisonnier. Vermillon : trois mille. Les vassaux de Germie : quinze à vingt mille de plus, s'ils viennent. Soixante-dix mille, Excellence. Un contre cinq. Un contre six au printemps. »"),
    V("Le renseignement", "« Pétrole. Le gisement fournissait quatre-vingt-deux pour cent de notre carburant. Réserves : mille neuf cents tonnes, plus les quatre cents de ce matin. Onze mois, au rationnement actuel. Quatre, si les chars roulent. »"),
    N("Un silence. Quelqu'un tousse. Un Major de l'artillerie propose de reprendre le gisement tout de suite, avec les chars neufs, avant l'hiver. Karl dit que les chars arriveraient au gisement avec un quart de réservoir et repartiraient à pied."),
    D("karl", "neutre", "Si on attaque, on gagne une bataille, Excellence. Une. Et on n'a de l'essence que pour celle-là."),
    D("gouverneur", "neutre", "Merci, Strategger. Vous avez dit ce que je voulais entendre, en moins de mots que moi. Asseyez-vous."),
    N("Il ne s'assied pas, lui. Il prend une craie, et il dessine sur le tableau noir derrière la table, en parlant, sans se retourner."),
    D("gouverneur", "determination", "Ils sont soixante-dix mille et nous sommes treize. Ils ont le pétrole et nous avons les machines qui le brûlent. Ils ont le temps, et c'est la seule chose que nous ne pouvons pas leur laisser. Bien. Alors nous allons leur faire payer le temps, en hommes."),
    D("gouverneur", "neutre", "Une zone de guerre autour de la Colonie. Douze kilomètres de profondeur. Trois lignes. La première pour les arrêter, la deuxième pour les tuer, la troisième pour que les survivants de la deuxième comprennent qu'il y en a une troisième. Des mines, des barbelés, des casemates en béton, des champs de tir dégagés à huit cents mètres. Chaque ferme est un fortin. Chaque village est une forteresse. Trières est la forteresse des forteresses."),
    D("gouverneur", "neutre", "Ils viendront. Ferrand est un roi : il ne peut pas regarder ses voisins le regarder attendre. Ils viendront par vagues, comme au gisement, et ils mourront devant nos lignes au lieu de mourir devant leurs propres murs. Chaque Allemand vivant vaut cent tonnes de pétrole. Je les compte. Je compterai aussi les litres."),
    D("gouverneur", "sourireCruel", "Pas de grandes offensives. Les chars restent dans leurs alvéoles, en réserve, prêts à tuer ce qui perce. Brauer volera pour voir, pas pour bombarder. Et derrière leurs lignes, des escarmouches : des groupes de vingt, d'élite, la nuit, qui brûlent les greniers, coupent les ponts et ramènent des prisonniers qui parlent. Ils ne dormiront plus."),
    D("gouverneur", "determination", "Et quand ils auront saigné un hiver devant nos barbelés, quand leurs paysans rentreront chez eux pour les semailles, quand Ferrand aura des ducs qui comptent leurs morts au lieu de leurs terres, alors, et seulement alors, nous sortirons. Une fois. Jusqu'au gisement, et plus loin."),
    N("Il pose la craie. Sur le tableau, trois cercles autour d'un point, et des flèches courtes qui partent des cercles et reviennent."),
    D("gouverneur", "neutre", "La Colonie sera une forteresse sur forteresse. Questions ?"),
    N("Il n'y en a pas. Le Major de l'artillerie a l'air d'un homme à qui on vient de prendre sa bataille. Les autres prennent des notes."),
    D("gouverneur", "neutre", "Stein. Vous ne commanderez plus d'indigènes ; il n'y en a plus. Vous ne commanderez pas d'Allemands non plus. Vous connaissez leurs chemins, leurs gués, leurs mots, et la façon dont ils pensent à trois heures du matin. Le premier groupe d'escarmouche part dans quinze jours. Vous serez dedans. Au rang."),
    CHOIX([
      { t: "« À vos ordres, Excellence. »", tag: "Au rang", effets: { colonie: 2 }, suite: [
        A("neutre", "À vos ordres, Excellence."),
        D("gouverneur", "joie", "Bien. Strategger me dit que vous tirez mieux que ses sous-officiers et que vous désobéissez moins que lui. C'est assez pour un rang.")
      ] },
      { t: "« Le gué de la Brise, Excellence. J'aimerais commencer par là. »", tag: "Le gué", effets: { colonie: 1 }, suite: [
        A("neutre", "Le gué de la Brise, Excellence. Ils y ont un poste depuis août. C'est par là qu'on entre dans le duché sans passer par la route."),
        D("gouverneur", "rireMoqueur", "Elle choisit déjà son terrain. Strategger, retenez-la. Et pas au sens où on retient un cheval.")
      ] }
    ]),
    SORT("gouverneur"), SORT("karl"),
    ALLER("c9md_ligne")
  ]);

  LC.scene("c9md_ligne", { acte: 40, lieu: "trieres-ligne", nomLieu: "La première ligne, au sud de Trières, le 11 novembre", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le 11 novembre, il pleut. La première ligne passe à quatre kilomètres au sud de Trières, sur une crête basse plantée de pommiers qu'on a abattus pour dégager le champ de tir. Les souches sont encore blanches."),
    N("Des casemates de béton gris, coulées en trois semaines, à trois cents mètres l'une de l'autre. Entre elles, des barbelés sur quatre rangs, et des petits panneaux de bois, à tête de mort, que les sapeurs plantent tous les cinquante pas. Il y a six mille mines dans le pré."),
    N("Plus loin, les fermes des colons. Chaque fenêtre a ses sacs de sable. Une femme étend du linge entre deux nids de mitrailleuse. Elle salue Adelheid d'un signe de tête, sans s'arrêter."),
    SI(licht, [
      ENTRE("licht", "neutre"),
      N("Le char de Licht est enterré jusqu'à la caisse dans une alvéole, à l'arrière de la crête. Il a peint sur la tourelle, à la craie, un trait par jour sans essence. Il y en a soixante-dix-neuf."),
      D("licht", "neutre", "Elle était là, au gisement ? Alexandra ?"),
      A("neutre", "Non. Elle était au château. Elle ne se bat pas. Elle signe."),
      D("licht", "triste", "Elle m'avait appris à monter à cheval. Je tombais tout le temps. Elle riait."),
      SORT("licht")
    ]),
    N("En haut, sous les nuages, un bruit de moteur qu'aucun paysan d'Argoos n'a jamais entendu. Le 109 de Brauer passe vers le sud, très bas, et disparaît derrière la crête de la Brise."),
    N("Il rentre au bout d'une heure. Le soir, il y a une photographie sur la table de la salle des cartes. Le gisement, vu d'en haut. Six tours de forage. Et dans la cour des pompes, une file de charrettes avec des tonneaux."),
    P(e => M(e).magnetos ? "Les balanciers ne bougent pas. Les pompes sont arrêtées. Elles ont toujours leurs magnétos dans mon sac, sous mon lit, à Trières. Ils remplissent les tonneaux au seau, dans les cuves. Ça durera ce que durent les cuves." : "Les balanciers bougent. Les pompes tournent. Ils ont trouvé la manivelle, et ils remplissent les tonneaux. Notre pétrole, dans leurs lampes, comme il l'avait dit."),
    P("Quelque part derrière cette crête, une fille de presque quinze ans signe des ordres à la lumière d'une lampe à pétrole. Je lui ai appris à écrire droit. Elle écrit droit."),
    N("La pluie continue. Le groupe d'escarmouche doit partir le 17."),
    EFFETS({ drapeaux: { fin9: "forteresse" } }),
    FIN("c10md_debut")
  ]);

  /* ================= la fin rapide : Colonie et Alexandra basses ================= */
  const BILAN_DISGRACE = e => [
    "La Colonie n'avait plus confiance en toi. Alexandra non plus.",
    "Le Gouverneur t'a retiré ton grade devant la garnison de Trières, le 2 août.",
    "Karl Strategger tient seul la mission de Vermillon.",
    licht(e) ? "Licht a appris la nouvelle par le tableau de service de sa compagnie." : "",
    "La route Colonie demande une Colonie et une Alexandra hautes ; la route médiévale, une Colonie haute ; la route de l'indépendance, une Alexandra haute."
  ].filter(Boolean);

  LC.scene("c9dg_lettre", { acte: 36, titre: "La Convocation", lieu: "etude", nomLieu: "L'étude, fin juillet", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Fin juillet, un motocycliste de la Colonie monte au château avec une enveloppe. Il ne la remet pas à Adelheid. Il la remet à Karl, qui la lit dans la cour et la lui apporte lui-même, ouverte."),
    ENTRE("karl", "sourireCruel"),
    D("karl", "sourireCruel", "Leutnant Stein. Vous vous présenterez au Gouvernement le 2 août, à neuf heures, en tenue. Il y a un paragraphe sur la tenue. Je vous laisse le lire, il est très bien écrit."),
    P("Six mois de rapports. Les chiffres du cadastre, du blé, du pétrole. Les miens sont en dessous de ceux de Karl, partout. Et l'enfant ne me parle plus depuis le printemps."),
    N("Elle va faire ses adieux à l'étude. Alexandra est à la fenêtre, avec un livre. Elle lève les yeux, la regarde, et les baisse."),
    ENTRE("alexandra", "froide"),
    D("alexandra", "froide", "Mon père dit que vous partez. Bon voyage, mademoiselle Stein."),
    N("C'est tout. Elle tourne une page. Elle ne lit pas : la page d'avant, elle ne l'avait pas lue non plus."),
    SORT("alexandra"), SORT("karl"),
    ALLER("c9dg_cour")
  ]);

  LC.scene("c9dg_cour", { acte: 36, lieu: "gouvernement-hall", nomLieu: "La cour du Gouvernement, le 2 août, neuf heures", tenue: "colonie", garde: "aucune", presents: [], finTitre: "Dégradée", bilan: BILAN_DISGRACE }, [
    N("La cour du Gouvernement. Une compagnie de la garnison en carré, l'arme au pied, sous un soleil déjà chaud. On l'a fait venir pour ça, une compagnie entière : pour que ce soit vu."),
    ENTRE("gouverneur", "froide"),
    D("gouverneur", "froide", "Leutnant Adelheid Stein. Envoyée à Vermillon il y a cinq ans avec une mission : tenir l'héritière, et par elle le duché."),
    D("gouverneur", "froide", "L'héritière ne vous adresse plus la parole. Le duché donne ce qu'on lui arrache, et c'est l'Oberleutnant Strategger qui l'arrache. Vos rapports sont longs. Ils ne disent rien que je ne sache par les siens, avec deux semaines de retard."),
    D("gouverneur", "neutre", "Je ne fusille pas les incapables, Stein. Ça leur donnerait de l'importance."),
    N("Un Feldwebel s'avance. Il a des ciseaux de tailleur. Il coupe les pattes d'épaule de sa vareuse, la gauche puis la droite, proprement, sans la regarder, comme on coupe un fil qui dépasse. Puis il arrache l'aigle de la poitrine, d'un seul coup, et le tissu se déchire autour."),
    EFFET("coup"),
    D("gouverneur", "neutre", "Retirée de la mission de Vermillon. Rétrogradée. Affectée au dépôt d'intendance de Trières, au registre des sacs de farine, jusqu'à la prochaine ouverture du portail, où Berlin décidera s'il veut vous reprendre."),
    N("Dans le carré, personne ne bouge. Un soldat du premier rang regarde ses bottes. Un autre la regarde, elle, avec quelque chose qui ressemble à de la pitié, et c'est pire."),
    SI(licht, [N("Au deuxième rang de la compagnie, à l'extrémité, il y a un garçon en combinaison noire de tankiste. Il a demandé à être là. Il ne la quitte pas des yeux, pour qu'elle ait quelqu'un à regarder.")]),
    N("Le Gouverneur s'en va sans attendre la fin. La compagnie rompt les rangs. La cour se vide en trois minutes."),
    P("Le registre des sacs de farine. Quarante kilos le sac. J'apprendrai à les compter juste."),
    N("Le soir, au dépôt, il y a une vareuse neuve sur son lit de camp, sans insigne. Elle est à sa taille."),
    FIN()
  ]);
})();
