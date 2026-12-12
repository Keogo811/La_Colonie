/* Chapitre II — scènes 5 à 9 : l'armée, la marche, Malvau, la forêt, le camp. */
(function () {
  const LC = window.LA_COLONIE;

  LC.scene('c2_armee', { acte: 8, titre: 'Le souffle du guet-apens', lieu: 'armee', nomLieu: 'Cour d\'armes, à l\'aube', garde: 'forte', presents: [] }, [
    N('L\'aube pointe à peine quand Adelheid descend dans la cour d\'armes.'),
    N('Et elle s\'arrête net.'),
    N('Cinq cents hommes en rangs. Pas les soldats rustiques qu\'elle attendait d\'un duché médiéval.'),
    N('Chaque guerrier porte une armure complète : plaques articulées, jointures si fines qu\'aucun interstice ne laisse voir la chair. Les courbures du métal sont pensées pour dévier les coups.'),
    P('Plus avancé que nos ancêtres germains.', 'surprise'),
    P('Hallebardes aux fers dentelés. Arbalètes composites, tendues par des mécanismes à poulies. Des épées longues dont l\'acier a un éclat que je ne connais pas.'),
    P('Ce ne sont pas des miliciens. Ce sont des professionnels.'),
    SI(e => e.drapeaux.pistoletPris, [
      P('Neuf millimètres contre ces plaques. Une fois sur deux, peut-être. Selon l\'angle.'),
      P('Viser ce qui n\'est pas couvert. Le visage, la gorge, les aisselles. Retenir ça. Ça peut servir dès aujourd\'hui.')
    ], [
      P('Une dague contre ces plaques, c\'est une aiguille contre une marmite. Il faudrait trouver les jointures. La gorge. Les aisselles.')
    ]),
    EFFETS({ drapeaux: { armuresVues: true } }),
    ENTRE('duc_armure', 'neutre'),
    N('Au centre, le Duc se détache dans son armure personnelle. Dorures discrètes, gravures de sa lignée, la visière relevée sur un visage dur et concentré. Il la repère aussitôt.'),
    D('duc_armure', 'neutre', 'Vous voilà, mademoiselle Stein. Gardes, « protégez »-la.'),
    SORT('duc_armure'),
    SI(e => e.drapeaux.escorteRenforcee,
      [N('Six hommes d\'armes l\'encadrent. Courtois, fermes. Deux de plus que pour un invité ordinaire.')],
      [N('Quatre hommes d\'armes l\'encadrent. Courtois, mais fermes.')]),
    P('Le message est clair. Je suis une invitée, et une prisonnière. Comme au premier jour.'),
    ENTRE('garde_a', 'neutre'),
    ENTRE('lothar', 'neutre'),
    N('Deux d\'entre eux chevaucheront à ses côtés toute la journée. Un vieux soldat au visage fermé, et un autre, très jeune, qui n\'arrête pas de lui jeter des coups d\'œil.'),
    D('lothar', 'neutre', 'Vous… vous montez bien, mademoiselle ? Si la jument vous gêne, je peux…'),
    D('garde_a', 'severe', 'Tais-toi, petit. On ne parle pas aux gens qu\'on garde.'),
    CHOIX([
      { t: 'Répondre au jeune garde. Lui demander son nom.', tag: 'Relâchement', effets: { drapeaux: { nomLothar: true, parleLothar: true } }, suite: [
        A('neutre', 'Je monte assez bien. Comment vous appelez-vous ?'),
        D('lothar', 'joie', 'Lothar, mademoiselle. Lothar de Malvau. Enfin… de Malvau, c\'est là que je suis né. Ma mère y vit encore.'),
        P('Malvau. Le village attaqué.'),
        D('lothar', 'inquiet', 'C\'est pour ça que j\'ai demandé à venir. Personne ne sait qui est vivant, là-bas.'),
        D('garde_a', 'severe', 'Lothar.'),
        D('lothar', 'neutre', 'Pardon, sergent.'),
        P('Dix-sept ans, peut-être. Mon âge. Une mère dans un village en cendres.'),
        P('Il ne fallait pas demander son nom. Maintenant, il en a un.', 'triste')
      ] },
      { t: 'Ne pas répondre. Le vieux a raison.', tag: 'Distance', effets: { soupcons: -1 }, suite: [
        N('Adelheid ne répond pas. Elle tire sur les rênes de sa jument et regarde droit devant elle.'),
        N('Le jeune garde rougit et ne parle plus de la matinée.')
      ] },
      { t: '« Votre sergent a raison. Mais vous, vous avez de meilleures manières. »', tag: 'Charme', effets: { rel: { capitaine: 0 }, drapeaux: { nomLothar: true, parleLothar: true }, soupcons: -1 }, suite: [
        A('facade', 'Votre sergent a raison. Mais vous avez de meilleures manières que lui.'),
        D('garde_a', 'mepris', 'Hmph.'),
        D('lothar', 'joie', 'Lothar, mademoiselle. Pour vous servir.'),
        P('Un garçon qui rougit. Un vieux qui grogne. Deux hommes qui me surveilleront moins s\'ils ne s\'entendent pas entre eux.')
      ] }
    ]),
    SORT('garde_a'), SORT('lothar'),
    ALLER('c2_marche')
  ]);

  LC.scene('c2_marche', { acte: 8, lieu: 'village', nomLieu: 'La route de l\'est', garde: 'forte', presents: [] }, [
    N('La colonne quitte Vermillon par la porte basse. Les sabots sonnent sur le pont, puis s\'étouffent dans la terre battue.'),
    N('Et presque aussitôt, la troupe se défait.'),
    P('Pas de colonne compacte. Ils se dispersent.', 'surprise'),
    N('Les hommes progressent en groupes de cinq à dix. Chaque groupe est complet : deux arbalétriers, un officier, le reste en hallebardes ou en épées.'),
    N('Les groupes s\'étalent sur le terrain comme les mailles d\'une cotte. Chacun peut agir seul. Aucun n\'est jamais hors de vue d\'un autre.'),
    P('Tactique de petites unités. Flexible. Adaptable. Pas si loin de nos propres doctrines.'),
    P('S\'il y a un jour une guerre ouverte, nous aurons plus de pertes que prévu.'),
    N('Le capitaine mène l\'avant-garde. Le Duc et la préceptrice occupent le centre protégé. Deux escadrons de cavalerie couvrent les flancs.'),
    P('Les signaux. Il faut que je retienne les signaux.'),
    CHOIX([
      { t: 'Tout observer en silence : signaux, rotations, distances.', tag: 'Discipline', effets: { colonie: 4, drapeaux: { tactiques: true } }, suite: [
        N('Elle ne parle à personne de la matinée. Elle compte.'),
        P('Poing levé : halte. Main ouverte vers le bas : à couvert. Deux doigts vers un flanc : éclaireurs.'),
        P('Les éclaireurs tournent toutes les heures. Les officiers ne crient jamais. Les cors ne servent qu\'à la cavalerie.'),
        P('Une heure de marche, quatre kilomètres. Avec les chariots, trois.'),
        N('Le soir, elle pourra tout réciter. Chaque geste, chaque distance.')
      ] },
      { t: 'Rejoindre le capitaine à l\'avant. Le faire parler.', tag: 'Manipulation', effets: e => e.drapeaux.duelGagne ? { rel: { capitaine: 1 }, colonie: 3, soupcons: 3, drapeaux: { tactiques: true, capitaineParle: true } } : { rel: { capitaine: 1 }, colonie: 3, drapeaux: { tactiques: true, capitaineParle: true } }, suite: [
        N('Elle pousse sa jument jusqu\'à l\'avant-garde. Ses deux gardes suivent, mal à l\'aise.'),
        ENTRE('capitaine', 'neutre'),
        A('neutre', 'Vos hommes marchent en grappes, capitaine. Chez nous, on marche en colonne.'),
        D('capitaine', 'rire', 'En colonne ! Et vous vous faites tirer comme des lapins dans les bois ?'),
        D('capitaine', 'neutre', 'Ici, chaque groupe se débrouille. Si l\'un tombe dans une embuscade, les deux voisins le prennent de flanc. Le père du Duc l\'a appris aux Targaiens. Ça lui a coûté deux fils.'),
        SI(e => e.drapeaux.duelGagne, [
          D('capitaine', 'mefiance', 'Mais vous savez déjà tout ça, demoiselle. Une femme qui m\'a mis à genoux en deux coups n\'a pas besoin que je lui explique la guerre.'),
          A('neutre', 'Un duel n\'est pas une guerre, capitaine.'),
          D('capitaine', 'neutre', 'Non. Mais celui qui gagne un duel comme ça a fait la guerre. Ou il s\'y est préparé longtemps.')
        ], [
          D('capitaine', 'neutre', 'Vous posez de bonnes questions, pour une préceptrice.'),
          A('facade', 'Je prépare une leçon sur les jeux de guerre.')
        ]),
        SORT('capitaine')
      ] },
      { t: 'Rester près du Duc. Gagner sa confiance plutôt que ses secrets.', tag: 'Patience', effets: { rel: { duc: 1 }, soupcons: -2 }, suite: [
        ENTRE('duc_armure', 'neutre'),
        N('Elle reste à la hauteur du Duc, un demi-corps en arrière, sans un mot. Pendant une heure, puis deux.'),
        D('duc_armure', 'neutre', 'Vous ne posez pas de questions, mademoiselle Stein. Je m\'attendais à un interrogatoire.'),
        A('neutre', 'Je regarde, Monseigneur. Vous m\'avez emmenée pour ça.'),
        D('duc_armure', 'neutre', '…Mon père disait qu\'on apprend plus en se taisant à côté d\'un homme qu\'en lui parlant.'),
        A('neutre', 'Votre père avait raison.'),
        P('Et un homme à qui on ne demande rien finit toujours par dire quelque chose.'),
        SORT('duc_armure')
      ] }
    ]),
    ALLER('c2_halte')
  ]);

  LC.scene('c2_malvau', { acte: 8, lieu: 'village-brule', nomLieu: 'Malvau', garde: 'forte', presents: [] }, [
    N('Malvau apparaît dans un matin gris. Ses toits effondrés fument encore.'),
    N('L\'odeur arrive avant les images. Le bois brûlé, la paille humide. Et en dessous, une autre odeur, plus sucrée, qu\'Adelheid connaît.'),
    P('La chair. Les granges brûlées avec ce qu\'il y avait dedans.'),
    N('Des corps au bord de la route. On les a alignés, un drap jeté sur certains. Pas sur tous. Il n\'y avait pas assez de draps.'),
    SI(e => e.drapeaux.parleLothar, [
      N('Derrière elle, un bruit étranglé. Lothar est descendu de cheval. Il court vers les maisons.'),
      D('garde_a', 'colere', 'Lothar ! Reviens ici !'),
      N('Il ne revient pas. Il s\'arrête devant une maison dont il ne reste que deux murs, et il ne bouge plus.'),
      P('Sa mère. Ou il ne sait pas encore. Les deux se ressemblent beaucoup, à ce moment-là.', 'triste')
    ]),
    N('Devant la petite église restée debout, une dizaine de gardes. Et au milieu d\'eux, une cape rouge.'),
    ENTRE('senechal', 'fatigue'),
    N('Le sénéchal s\'avance en boitant légèrement, l\'air épuisé.'),
    ENTRE('duc_armure', 'mefiance'),
    D('senechal', 'fatigue', 'Monseigneur ! Grâce aux saints, vous voilà !'),
    D('duc_armure', 'mefiance', 'Sénéchal. Vous avez défendu le village ?'),
    D('senechal', 'triste', 'Tant bien que mal, Monseigneur. Nous sommes arrivés pendant l\'attaque. J\'ai pu sauver quelques familles, mais…'),
    N('Il désigne les ruines d\'un geste las.'),
    D('senechal', 'triste', 'Les brigands étaient trop nombreux.'),
    P('Regarde-le. Pas ce qu\'il dit. Lui.'),
    P('Ses hommes portent des traces de combat. Lui, non.'),
    P('Ses bottes sont propres. Trop propres pour un homme qui a couru dans les cendres. Ses mains n\'ont pas une coupure.'),
    P('Menteur. Mais menteur habile.', 'mepris'),
    D('duc_armure', 'neutre', 'Où sont-ils partis ?'),
    D('senechal', 'neutre', 'Vers la forêt de l\'est, Monseigneur. Ils connaissaient les chemins. Comme s\'ils avaient des guides.'),
    P('Trop précis. Il veut nous envoyer quelque part.'),
    CHOIX([
      { t: 'Se pencher vers le Duc. Lui murmurer : « Ses bottes. »', tag: 'Lucidité', effets: { rel: { duc: 2 }, drapeaux: { murmureBottes: true } }, suite: [
        N('Elle pousse sa jument d\'un pas, à la hauteur du Duc. Deux mots, à peine audibles.'),
        A('neutre', 'Ses bottes, Monseigneur.'),
        N('Le Duc ne la regarde pas. Il regarde les bottes du sénéchal. Une seconde. Deux.'),
        P('Il a vu.'),
        N('Mais le sénéchal, lui, a vu la préceptrice se pencher vers son maître. Et ses yeux se sont plissés.'),
        P('Il a vu aussi. Ça, je ne l\'avais pas prévu.'),
        EFFETS({ drapeaux: { senechalVuMurmure: true } })
      ] },
      { t: 'Le dire tout haut, avec un sourire : « Vos bottes ont eu de la chance, messire. »', tag: 'Provocation', effets: { soupcons: 4, rel: { duc: 1, senechal: -3 }, drapeaux: { senechalProvoque: true } }, suite: [
        A('facade', 'Vos bottes ont eu beaucoup de chance, messire. Pas une trace de cendre.'),
        N('Un silence. Les gardes du sénéchal se regardent. Les chevaliers du Duc aussi.'),
        D('senechal', 'colere', 'Je les ai changées ce matin, demoiselle. Un homme de rang se présente propre à son seigneur.'),
        A('neutre', 'Bien sûr.'),
        N('Le Duc ne dit rien. Mais sa main s\'est posée sur le pommeau de son épée.'),
        P('Maintenant tout le monde sait qu\'il ment. Et lui sait que c\'est moi qui l\'ai dit.'),
        P('Un homme acculé ne négocie plus. Il frappe.', 'neutre')
      ] },
      { t: 'Ne rien dire. Regarder qui il regarde, lui.', tag: 'Observation', effets: { traits: { lucidite: 0 }, drapeaux: { observeSenechal: true }, colonie: 1 }, suite: [
        N('Elle se tait. Elle regarde les yeux du sénéchal.'),
        N('Ils passent sur le Duc, sur le capitaine, sur les chevaliers. Et s\'attardent, une seconde de trop, sur trois d\'entre eux. Trois chevaliers qui détournent les yeux.'),
        P('Ceux-là le connaissent mieux qu\'ils ne devraient. Ceux-là sont avec lui.'),
        P('Trois chevaliers. Peut-être plus. Le Duc ne le sait pas.')
      ] }
    ]),
    N('Le Duc hoche lentement la tête.'),
    D('duc_armure', 'neutre', 'Bien. Nous les poursuivrons. Sénéchal, vous restez ici avec vos hommes. Organisez les secours.'),
    D('senechal', 'surprise', 'Monseigneur, permettez-moi de vous accompagner ! Ma connaissance du terrain…'),
    D('duc_armure', 'colereFroide', 'Non.'),
    N('La réponse claque comme un couperet. Le Duc éperonne sa monture.'),
    SORT('duc_armure'),
    N('Le sénéchal reste planté devant les ruines. Son regard ne suit pas le Duc. Il suit la préceptrice.'),
    SORT('senechal'),
    P('Ce Duc est moins naïf que je ne le croyais.'),
    N('Avant de partir, elle remarque une femme assise contre un muret, un enfant endormi sur les genoux. Elle regarde les chevaliers passer sans les voir.'),
    CHOIX([
      { t: 'S\'arrêter. Lui parler.', tag: 'Empathie', effets: { rel: { duc: 0 } }, suite: [
        ENTRE('survivante', 'peur'),
        N('Adelheid descend de sa jument. Ses gardes protestent. Elle les ignore.'),
        A('neutre', 'Vous les avez vus ? Les hommes de cette nuit ?'),
        D('survivante', 'peur', '…Ils parlaient comme les gens du sud. Comme les marchands de Reyon qui passent au printemps.'),
        D('survivante', 'peur', 'Et ils avaient tous les mêmes bottes. De belles bottes. Les brigands, ils ont pas des bottes pareilles.'),
        P('Des bottes d\'ordonnance. Une troupe équipée par un même intendant.'),
        D('survivante', 'triste', 'Ils ont pris le grain et ils ont brûlé le reste. Ils ont même pas cherché l\'argent. Ils voulaient juste que ça brûle.'),
        P('Pas des pillards. Des incendiaires. On ne pille pas un village pour l\'or : on le brûle pour qu\'il appelle au secours.'),
        EFFETS({ colonie: 3, drapeaux: { indiceReyon: true } }),
        SI(e => e.drapeaux.parleLothar, [
          D('survivante', 'neutre', 'Le petit garde, là-bas. C\'est le fils de la Margot. Dites-lui qu\'elle est à l\'abri, chez les sœurs, à Rondepierre. Elle s\'est sauvée par le ruisseau.'),
          P('Il ne sait pas encore. Je pourrais le lui dire.'),
          EFFETS({ drapeaux: { nouvelleMereLothar: true } })
        ]),
        SORT('survivante')
      ] },
      { t: 'Passer. La colonne n\'attend pas.', tag: 'Discipline', effets: {}, suite: [
        N('Elle ne s\'arrête pas. La femme ne la regarde pas non plus.'),
        P('Des milliers de femmes assises contre des murets. J\'ai grandi entourée d\'elles. On ne peut pas s\'arrêter pour chacune.')
      ] }
    ]),
    SI(e => e.drapeaux.nouvelleMereLothar, [
      N('Quand Lothar remonte en selle, les yeux rouges, elle se penche vers lui.'),
      A('neutre', 'Ta mère est vivante. Chez les sœurs de Rondepierre. Elle s\'est sauvée par le ruisseau.'),
      ENTRE('lothar', 'surprise'),
      D('lothar', 'larmes', '…Vous… comment vous…'),
      A('neutre', 'J\'ai demandé.'),
      N('Il ne dit plus rien. Mais pendant tout le reste du jour, il chevauche un peu plus près d\'elle que nécessaire.'),
      EFFETS({ drapeaux: { lotharDette: true } }),
      SORT('lothar')
    ]),
    ALLER('c2_foret')
  ]);

  LC.scene('c2_foret', { acte: 8, lieu: 'foret', nomLieu: 'La forêt de l\'est', garde: 'forte', presents: [] }, [
    N('La recherche prend des heures.'),
    N('Les groupes ratissent la forêt de l\'est, fouillent chaque taillis, chaque ravine. Les chiens tirent sur leurs laisses, reniflent, repartent.'),
    N('Rien. Pas un feu de camp. Pas une branche cassée. Pas même une trace de passage récent.'),
    P('Cent hommes ne traversent pas une forêt sans laisser de traces. Ils ne sont jamais passés par ici.'),
    P('Le sénéchal nous a envoyés là où il n\'y avait rien. Pour nous fatiguer. Ou pour nous éloigner.'),
    P('Ou pour que la nuit nous surprenne loin du château.'),
    SI(e => !e.drapeaux.indiceReyon, [
      P('Et si c\'était la Colonie ? C\'est bien dans notre style : brûler, disparaître, laisser l\'ennemi s\'épuiser.'),
      P('Non. On m\'aurait prévenue. On m\'aurait… Je crois qu\'on m\'aurait prévenue.')
    ]),
    ENTRE('capitaine', 'fatigue'),
    ENTRE('duc_armure', 'colere'),
    D('capitaine', 'fatigue', 'Monseigneur, c\'est formel. Aucun brigand dans ces bois. Ils ont disparu.'),
    D('duc_armure', 'colere', 'Disparu ?'),
    D('capitaine', 'neutre', 'Vu le temps écoulé, s\'ils ont passé la frontière, aucune chance de les rattraper.'),
    N('Le poing ganté du Duc se serre sur ses rênes. Il fait quelques pas rageurs avec son destrier avant de se ressaisir.'),
    CHOIX([
      { t: '« Ils ne sont jamais venus ici, Monseigneur. On vous a envoyé chasser le vent. »', tag: 'Lucidité', effets: e => e.rel.duc >= 2 ? { rel: { duc: 1 }, soupcons: 1 } : { rel: { duc: -1 }, soupcons: 3 }, suite: [
        A('neutre', 'Ils ne sont jamais venus ici, Monseigneur. Pas une trace. On vous a envoyé chasser le vent.'),
        SI(e => e.rel.duc >= 3, [
          D('duc_armure', 'colereFroide', '…Je sais. Je voulais voir jusqu\'où il oserait me mentir.'),
          D('duc_armure', 'neutre', 'Maintenant je sais.')
        ], [
          D('capitaine', 'colere', 'Et vous en savez quelque chose, vous, de la chasse au vent ?'),
          D('duc_armure', 'colere', 'Gardez vos leçons pour ma fille, mademoiselle.'),
          P('Il savait déjà. Mais il ne voulait pas l\'entendre de ma bouche, devant ses hommes.')
        ])
      ] },
      { t: 'Se taire. Il le sait déjà.', tag: 'Silence', effets: { soupcons: -1 }, suite: [
        N('Elle ne dit rien. Le Duc la regarde un instant, comme s\'il attendait qu\'elle parle. Elle ne parle pas.'),
        P('Il le sait. Un homme qui sait n\'a pas besoin qu\'on le lui dise. Il a besoin qu\'on le laisse décider.')
      ] },
      { t: '« Les chiens ne trouvent rien parce qu\'il n\'y a rien. Mais les chiens sont fatigués, eux. »', tag: 'Humour sec', effets: { rel: { capitaine: 1 } }, suite: [
        A('neutre', 'Les chiens ne trouvent rien parce qu\'il n\'y a rien, capitaine. Mais eux, au moins, ont bien couru.'),
        D('capitaine', 'rire', 'Ha ! Comme mes hommes, demoiselle. Comme mes hommes.'),
        N('Le Duc lui-même a un souffle de rire, malgré lui.'),
        D('duc_armure', 'fatigue', '…Assez. Retour au village.')
      ] }
    ]),
    SORT('capitaine'), SORT('duc_armure'),
    ALLER('c2_camp')
  ]);

  LC.scene('c2_camp', { acte: 8, lieu: 'camp-nuit', nomLieu: 'Le camp, près de Malvau', garde: 'forte', presents: [] }, [
    N('Au retour vers Malvau, le soleil disparaît déjà derrière la cime des arbres.'),
    V('Le Duc', 'Il est trop tard pour regagner le château. Dressez le camp.'),
    N('Les tentes fleurissent dans la clairière au bord du village. Les feux s\'allument un à un. On entend les chevaux mâcher, les hommes rire trop fort, pour ne pas penser aux draps sur les corps.'),
    N('La préceptrice a droit à sa propre tente. Modeste. Flanquée de ses deux gardes.'),
    P('Mes deux surveillants, plutôt.'),
    N('Plus tard, un page vient la chercher. Le Duc l\'invite à son feu.'),
    ENTRE('duc_armure', 'fatigue'),
    N('Il a ôté son heaume et ses gantelets. À la lueur des flammes, il a l\'air d\'un homme fatigué, rien de plus.'),
    D('duc_armure', 'fatigue', 'Asseyez-vous. Vous avez mangé ?'),
    P('Lui aussi. Il me demande si j\'ai mangé. Comme sa fille.'),
    A('neutre', 'Oui, Monseigneur.'),
    D('duc_armure', 'neutre', 'Vous avez vu Malvau. Qu\'en pensez-vous ?'),
    P('Une question de chef, pas de père. Il veut savoir ce que je vois.'),
    CHOIX([
      { t: '« Ce n\'étaient pas des brigands. C\'était une invitation pour Reyon. »', tag: 'Lucidité', si: e => e.drapeaux.indiceReyon || e.drapeaux.compriseReyon, effets: { rel: { duc: 2 }, soupcons: 2, drapeaux: { ditReyon: true } }, suite: [
        A('neutre', 'Ce n\'étaient pas des brigands, Monseigneur. Ils ont brûlé le grain au lieu de le voler, et laissé l\'argent. Ils voulaient que Malvau appelle au secours.'),
        A('neutre', 'Et Reyon avait une armée prête à répondre avant que la fumée soit retombée.'),
        N('Le Duc fixe les flammes.'),
        D('duc_armure', 'colereFroide', 'Mon suzerain brûle mes paysans pour avoir le droit de venir les sauver.'),
        D('duc_armure', 'neutre', 'Vous dites ça comme si c\'était un problème d\'arithmétique.'),
        A('neutre', 'C\'en est un.'),
        D('duc_armure', 'fatigue', '…Oui. C\'est ça le pire.')
      ] },
      { t: '« J\'en pense que vos hommes sont bien meilleurs que ce qu\'on dit de vous dans les montagnes. »', tag: 'Flatterie calculée', effets: { rel: { duc: 1 }, colonie: 1 }, suite: [
        A('facade', 'J\'en pense que vos hommes valent bien mieux que leur réputation. Chez nous, on vous croit tous paysans en armure.'),
        D('duc_armure', 'rire', 'Et vous rapporterez ça chez vous ?'),
        A('neutre', 'Si on me le demande.'),
        D('duc_armure', 'neutre', 'Faites. Qu\'ils sachent à quoi s\'en tenir.'),
        P('Il croit me menacer. Il me donne la permission.')
      ] },
      { t: '« J\'en pense que j\'ai déjà vu ça. Ailleurs. »', tag: 'Vérité', effets: { rel: { duc: 2 }, soupcons: 2, traits: { empathie: 0 }, drapeaux: { confidenceDuc: true } }, suite: [
        A('triste', 'J\'en pense que j\'ai déjà vu ça, Monseigneur. Ailleurs. En plus grand.'),
        D('duc_armure', 'surprise', '…Chez vous ?'),
        A('neutre', 'Chez moi, on ne compte plus les villages. On compte ce qu\'il en reste.'),
        LIEU('souvenir:hambourg-ruines'),
        P('La flèche de l\'église. La file devant le camion. Les draps, là aussi. Pas assez de draps, là aussi.'),
        LIEU('camp-nuit'),
        N('Le Duc ne dit rien pendant un long moment. Puis il lui tend sa propre coupe de vin.'),
        D('duc_armure', 'triste', 'Buvez. Vous n\'aviez pas mangé, n\'est-ce pas ?'),
        P('Il a vu que je mentais. Il n\'a rien dit. Il m\'a donné son vin.')
      ] }
    ]),
    D('duc_armure', 'neutre', 'Allez dormir, mademoiselle Stein. Demain, nous rentrons.'),
    SORT('duc_armure'),
    N('Elle regagne sa tente. Elle ne dort pas. Elle écoute.'),
    N('Plus tard dans la nuit, des pas s\'approchent. Une voix qu\'elle reconnaît.'),
    V('Le sénéchal', 'J\'ai un sujet à discuter avec la préceptrice. En privé.'),
    V('Le vieux garde', 'Ordres du Duc, messire. Nous devons garder mademoiselle Stein.'),
    P('Le sénéchal. La nuit. Loin du feu du Duc.'),
    P('Le moment de vérité, peut-être.'),
    SI(e => e.drapeaux.pistoletPris, [N('Sa main effleure l\'étui sous sa cape.')], [N('Sa main effleure le pommeau de la dague, sous sa robe.')]),
    CHOIX([
      { t: 'Sortir. « Si mes gardes viennent avec nous, ce n\'est pas un problème, n\'est-ce pas ? »', tag: 'Audace', effets: {}, aller: 'c2_clairiere' },
      { t: 'Refuser de sortir. Appeler le Duc.', tag: 'Prudence', effets: { soupcons: -2, rel: { duc: 1 } }, aller: 'c2_camp_attaque' },
      { t: 'Sortir seule, en renvoyant ses gardes.', tag: 'Orgueil', si: e => !e.drapeaux.escorteRenforcee, effets: { soupcons: 2 }, suite: [
        A('neutre', 'Restez ici. Je serai de retour avant que le feu s\'éteigne.'),
        V('Le vieux garde', 'Mademoiselle, les ordres…'),
        A('neutre', 'Les ordres sont de me garder. Gardez la tente. Je ne vais pas loin.'),
        P('Sans témoins. Quoi qu\'il arrive, il n\'y aura que lui et moi pour le raconter.')
      ], aller: 'c2_clairiere_seule' }
    ])
  ]);
})();
