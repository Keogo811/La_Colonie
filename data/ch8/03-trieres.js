/* Chapitre VIII — Acte 33 : Trières. Les vacances (cocktails, ski, dîner, défilé) ou le rapport, froid. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht, ducMort, col } = LC.c8;
  const titre = e => ducMort(e) ? "la duchesse" : "mademoiselle";

  LC.scene("c8_arrivee", { acte: 33, titre: "Trières", lieu: "trieres-ville", nomLieu: "Trières, la rue principale", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le Kübelwagen les dépose dans la rue principale de Trières en fin d'après-midi. Des trottoirs. Des lampadaires électriques qui s'allument tous en même temps, d'un coup, à sept heures précises. Une vitrine de pâtissier. Une affiche de cinéma. Une femme en tailleur qui promène un teckel."),
    ENTRE("alexandra", "surprise"),
    N("Alexandra s'arrête au milieu du trottoir. Elle regarde les lampadaires. Puis l'affiche. Puis le teckel. Elle a déjà vu Trières, une fois, l'automne dernier, en coup de vent. Elle ne l'avait pas vue comme ça : une ville où on vit, et pas seulement une caserne."),
    D("alexandra", "surprise", e => "Ils s'allument tout seuls, " + appel(e) + " ?"),
    A("neutre", "Quelqu'un appuie sur un bouton, dans une usine, à trois kilomètres. Tous en même temps."),
    D("alexandra", "neutre", "Un seul homme qui allume toute une ville."),
    A("neutre", "C'est à peu près le principe de tout, ici."),
    ENTRE("licht", "joie"),
    N("Licht les attend devant l'hôtel des officiers, en uniforme de sortie, le calot de travers. Il a l'air d'avoir attendu une heure. Il a attendu deux heures."),
    D("licht", "joie", "Adelheid ! Et… mademoiselle. Madame. Votre Altesse."),
    D("alexandra", "rire", "Alexandra. Ça suffira."),
    D("licht", "joie", "Alexandra. D'accord. Moi, c'est Licht. Lili, pour ma sœur. Seulement pour elle."),
    SI(e => d(e).fiance === "licht", [
      D("licht", "surprise", "Et… on m'a dit que j'étais fiancé. À vous. Le Gouverneur me l'a dit lui-même, en riant. Je ne savais pas si je devais rire aussi."),
      D("alexandra", "colere", "C'est un prétexte."),
      D("licht", "joie", "Oui ! C'est ce qu'il a dit. « Un excellent prétexte, cadet. Faites-lui honneur. » Je vais faire de mon mieux. Je ne sais pas comment on fait honneur à un prétexte."),
      EFFETS({ fn: rom("romLicht", 0.5) })
    ]),
    D("licht", "neutre", "J'ai une liste. Le cinéma, ce soir, ils passent un film avec des montagnes. La pâtisserie, demain, ils ont des choux à la crème. Et le char. Je peux vous montrer le char, il y a une nouvelle radio."),
    P("Une liste. Il a fait une liste. Il a dix-sept ans et il a fait une liste pour une duchesse de quatorze ans. Le Gouverneur nous a invités tous les trois pour voir exactement ça. Je le sais. Je regarde quand même."),
    SORT("licht"), SORT("alexandra"),
    ALLER("c8_patisserie")
  ]);

  LC.scene("c8_cocktail", { acte: 33, lieu: "salon-gouverneur", nomLieu: "Le salon du Gouverneur, la réception", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("La réception a lieu le premier soir, dans le salon du Gouvernement. Des lustres électriques, des boiseries claires, un parquet en damier. Un gramophone qui joue des valses viennoises, puis des chansons de cabaret quand le Gouverneur a le dos tourné. Au mur, un grand portrait d'Io : des cheveux blancs mi-longs, un visage très beau, une petite cicatrice au menton."),
    N("Des officiers en uniforme blanc d'été. Des femmes en robes du soir venues de Berlin par le passage, le mois dernier, qui parlent de Berlin comme d'un endroit qu'elles auraient quitté la veille."),
    ENTRE("gouverneur", "joie"),
    D("gouverneur", "joie", "Stein ! Enfin. Vous êtes en retard de onze mois. Je vous ai invitée l'année dernière, dans ma tête. Vous n'êtes pas venue."),
    D("gouverneur", "joie", e => "Et voici " + (ducMort(e) ? "la duchesse" : "la petite") + ". Madame. Vous avez grandi. Ou c'est moi qui rapetisse. Les deux, probablement. Venez, il y a des cocktails. Vous savez ce qu'est un cocktail ?"),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", "Non, Excellence."),
    D("gouverneur", "rire", "Parfait ! Personne ne le sait. C'est de l'alcool avec un parapluie. Le parapluie, c'est la civilisation."),
    N("Un serveur en veste blanche tend un plateau. Des verres coniques, des liquides roses, orange, verts. Une cerise au fond. Un petit parapluie en papier sur le bord. Alexandra regarde le plateau, puis sa préceptrice."),
    CHOIX([
      { t: "« Un seul. Celui avec la cerise. »", tag: "Un seul", effets: { alexandra: 2, rel: { gouverneur: 1 } }, suite: [
        A("neutre", "Un seul. Celui avec la cerise."),
        N("Alexandra boit une gorgée. Elle fait une grimace. Puis elle boit une deuxième gorgée, pour ne pas avoir l'air de quelqu'un qui fait des grimaces. Elle garde le parapluie. Elle le gardera toute sa vie, dans le cahier, entre deux pages."),
        D("gouverneur", "joie", "Voilà ! La civilisation entre au duché de Vermillon par un parapluie. Je l'écrirai à Berlin.")
      ] },
      { t: "« Pas d'alcool. Un jus de fruit. Elle a quatorze ans. »", tag: "Non", effets: { famille: 1, traits: { discipline: 1 } }, suite: [
        A("neutre", "Un jus de fruit. Elle a quatorze ans, Excellence."),
        D("gouverneur", "rireMoqueur", "Stein la mère poule. Je ne l'aurais jamais cru. Bon. Un jus d'orange. Avec un parapluie quand même : on n'est pas des barbares."),
        N("Alexandra a son parapluie. Elle a l'air presque contente que ce soit un jus d'orange.")
      ] }
    ]),
    SORT("gouverneur"),
    N("Le Gouverneur l'emmène présenter à tout le monde, comme on présente une pièce rare. Adelheid reste près du bar. Un homme à lunettes rondes s'y accoude à côté d'elle, une tasse de thé à la main, au milieu des cocktails."),
    ENTRE("vahl", "joie"),
    D("vahl", "joie", "Stein. Vous avez l'air de quelqu'un qui compte les sorties. Il y en a trois, plus la fenêtre de l'office. Je les ai comptées en arrivant, moi aussi. C'est une maladie de notre génération."),
    D("vahl", "neutre", "J'ai lu votre plan de priorités. Celui que l'Oberleutnant a transmis."),
    SI(e => d(e).priorite === "ecole", [D("vahl", "joie", "L'école d'abord. Le dispensaire. Vous savez que Strategger a écrit en marge : « Stein parle comme Vahl » ? Je l'ai fait encadrer. Il est dans mon bureau, à côté de mes diplômes.")]),
    SI(e => d(e).priorite === "routes", [D("vahl", "neutre", "Les routes d'abord. La gendarmerie. C'est logique. Le Gouverneur était ravi. Moi, j'ai été un peu triste. Ça ne vous regarde pas, mais je vous le dis quand même.")]),
    SI(e => d(e).priorite === "recensement", [D("vahl", "neutre", "Le recensement d'abord. Très bon choix. Le plus utile à tout le monde : au Gouverneur pour lever des hommes, à moi pour construire des écoles. Vous avez choisi l'article qui sert les deux camps. Je ne sais pas si c'est de la prudence ou du génie.")]),
    D("vahl", "neutre", "Votre petite duchesse. Elle a demandé à Fräulein Haller, à l'école, pourquoi la carte de l'Europe et la carte d'Argoos ont la même taille. Fräulein Haller m'a écrit pour me demander quoi répondre. Je lui ai dit : la vérité. Que c'est un choix. Que les cartes sont des choix."),
    A("neutre", "Et qu'est-ce qu'elle a répondu, Alexandra ?"),
    D("vahl", "joie", "« Alors je veux que ma carte soit plus grande. » Je l'aime beaucoup, cette enfant. Ça va lui causer des ennuis. Ça va nous en causer à tous."),
    SI(e => d(e).penchantVahl === "denonce", [D("vahl", "neutre", "Au fait. Vous m'aviez menacé de me dénoncer à Strategger. Vous l'avez fait ? Non ? Je m'en doutais. On menace beaucoup, à votre âge. On dénonce moins.")]),
    SI(e => d(e).penchantVahl === "ecoute", [D("vahl", "neutre", "Vous vous souvenez de ma voiture ? Celle que je vous ai promise ? Elle n'est pas encore prête. Mais j'ai commencé à la construire.")]),
    CHOIX([
      { t: "« Qu'est-ce que vous voulez de moi, Herr Oberst ? »", tag: "Directe", effets: { traits: { lucidite: 1 }, drapeaux: { vahlFranc: true } }, suite: [
        A("neutre", "Qu'est-ce que vous voulez de moi, Herr Oberst ?"),
        D("vahl", "neutre", "Rien, aujourd'hui. Je veux que vous sachiez que j'existe. Que, le jour où vous aurez besoin de quelqu'un qui ne pense pas comme le Gouverneur, vous sachiez à quelle porte frapper. Ce sera peut-être jamais. Ce sera peut-être dans un an."),
        D("vahl", "joie", "Je collectionne les gens qui pensent. Ce n'est pas une grosse collection, ici. Vous y êtes depuis votre premier rapport.")
      ] },
      { t: "« Le Gouverneur vous laisse parler comme ça, chez lui, sous le portrait du Leader ? »", tag: "Prudence", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [
        A("neutre", "Le Gouverneur vous laisse parler comme ça ? Chez lui ? Sous le portrait du Leader ?"),
        D("vahl", "neutre", "Le Gouverneur me laisse parler parce que je lui suis utile. Et parce qu'il pense que je n'ose rien faire. Il a raison, pour l'instant. Le Leader, lui…"),
        N("Il lève sa tasse de thé vers le portrait d'Io. Un vrai salut, sans ironie."),
        D("vahl", "neutre", "Le Leader a pleuré ses pupilles en public. Le Gouverneur n'a jamais pleuré personne. Je préfère le Leader. Je le dis à qui veut l'entendre. Ce n'est pas un crime, d'aimer le Leader un peu plus que son Gouverneur.")
      ] }
    ]),
    SORT("vahl"),
    ENTRE("licht", "joie"),
    N("Plus tard, le gramophone joue une valse. Licht traverse le salon, très droit, très rouge, et s'arrête devant Alexandra, qui est assise sur une chaise trop haute pour ses pieds."),
    D("licht", "joie", "Voulez-vous… on m'a appris la valse à l'école des cadets. Avec un sergent. Je ne marcherai pas sur vos pieds. Normalement."),
    SI(e => (d(e).romLicht || 0) >= 1, [
      N("Alexandra regarde sa préceptrice. Juste une seconde."),
      CHOIX([
        { t: "Hocher la tête.", tag: "Oui", effets: { alexandra: 2, fn: rom("romLicht", 1) }, suite: [
          N("Adelheid hoche la tête. Alexandra se lève. Ils valsent mal. Il marche sur ses pieds deux fois, elle sur les siens trois fois. Ils rient tous les deux à la même seconde, et les dames de Berlin se retournent pour regarder."),
          P("Le Gouverneur regarde aussi. Il sourit. Il a payé dix jours de vacances pour cette valse. Il trouve qu'il en a pour son argent.")
        ] },
        { t: "Détourner les yeux. Qu'elle décide.", tag: "Elle", effets: { traits: { lucidite: 0.5 }, fn: rom("romLicht", 0.5) }, suite: [
          N("Adelheid regarde ailleurs. Alexandra hésite, puis se lève quand même, parce qu'on ne refuse pas une valse devant des dames de Berlin. Ils dansent avec application. Elle ne rit pas. Lui non plus. Ils ont l'air de faire un exercice.")
        ] }
      ])
    ], [
      N("Alexandra accepte, poliment, comme on accepte une invitation d'un garçon qu'on ne connaît pas. Ils valsent avec application. Lui raconte le char pendant toute la danse. Elle écoute. Elle écoute vraiment."),
      EFFETS({ fn: rom("romLicht", 0.5) })
    ]),
    SORT("licht"), SORT("alexandra"),
    ALLER("c8_bibliotheque")
  ]);

  LC.scene("c8_ski", { acte: 33, lieu: "montagne-ski", nomLieu: "Les montagnes au nord de Trières, le troisième jour", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le troisième jour, le Gouverneur les emmène en montagne. Deux heures de route, puis un téléphérique, une cabine rouge qui monte en grinçant au-dessus des sapins. En juillet, il reste de la neige là-haut, sur le versant nord, sur les glaciers d'Argoos que personne n'avait jamais skiés avant la Colonie."),
    ENTRE("gouverneur", "joie"),
    D("gouverneur", "joie", "La seule chose que nous ayons découverte sur ce continent et qui soit vraiment à nous, Stein. Le pétrole, les indigènes l'avaient. Les montagnes, ils les avaient. Mais personne n'avait eu l'idée de les descendre sur deux planches. C'est ça, la civilisation : trouver une utilité inutile."),
    N("Il skie bien. Très bien. Il descend la première pente en riant, en grandes courbes élégantes, et il attend en bas en fumant."),
    N("Adelheid skie mal. Très mal. C'est écrit dans son dossier, il ne mentait pas. Elle descend en ligne droite, raide, les genoux bloqués, comme on avance sous le feu."),
    ENTRE("licht", "rire"),
    ENTRE("alexandra", "peur"),
    N("Alexandra n'a jamais vu de skis. Licht lui apprend. Il est patient d'une façon que sa sœur ne lui connaissait pas : il lui montre dix fois le même geste, il la relève dix fois, il ne rit jamais quand elle tombe."),
    D("licht", "joie", "Les genoux souples. Comme pour monter à cheval, mais à l'envers. Le poids sur l'avant. Ne regardez pas vos pieds. Regardez où vous voulez aller."),
    D("alexandra", "colere", "Je regarde où je veux aller ! C'est la neige qui ne veut pas !"),
    N("Elle tombe. Elle se relève. Elle tombe encore, dans la poudreuse jusqu'aux épaules. Elle reste un moment assise dans la neige, essoufflée, et puis elle éclate de rire. Un vrai rire. Adelheid ne l'a pas entendue rire comme ça depuis le conseil de l'automne. Depuis avant."),
    CHOIX([
      { t: "Descendre la rejoindre. Tomber aussi, exprès.", tag: "Tomber", effets: { alexandra: 3, famille: 1, traits: { empathie: 1 } }, suite: [
        N("Adelheid descend vers eux, raide, et tombe exprès à côté d'Alexandra, dans la poudreuse. Ce n'est pas difficile : elle allait tomber de toute façon."),
        D("alexandra", "rire", e => "Tu tombes aussi, " + appel(e) + " !"),
        A("joie", "Je tombe toujours. Je cache bien, c'est tout."),
        N("Licht les regarde toutes les deux, assises dans la neige. Il a l'air d'un garçon qui voit quelque chose qu'il n'aurait jamais cru voir. Sa sœur qui rit."),
        D("licht", "joie", "Père ne me croira jamais.")
      ] },
      { t: "Les laisser. Rester avec le Gouverneur, en bas de la pente.", tag: "Laisser", effets: { colonie: 2, fn: rom("romLicht", 1), drapeaux: { skiGouverneur: true } }, suite: [
        N("Adelheid laisse les deux jeunes gens sur la pente, et descend, en ligne droite, jusqu'au Gouverneur. Il lui tend une cigarette. Elle refuse. Il la garde tendue."),
        D("gouverneur", "neutre", "Ils sont charmants. Vous savez combien ça me coûte, ces dix jours ? Rien. Vous savez combien ça va me rapporter ? Une duchesse qui pensera à Trières, chaque fois qu'elle aura froid. Et un cadet qui aura une raison de plus de se faire tuer pour nous. Les meilleurs placements sont ceux qui ressemblent à des cadeaux."),
        A("neutre", "C'est mon frère, Excellence."),
        D("gouverneur", "joie", "C'est pour ça que c'est un bon placement, Stein. On ne mise pas sur un inconnu.")
      ] }
    ]),
    SORT("licht"), SORT("alexandra"), SORT("gouverneur"),
    ALLER("c8_diner")
  ]);

  LC.scene("c8_diner", { acte: 33, lieu: "salon-gouverneur", nomLieu: "La salle à manger du Gouverneur", tenue: "colonie", nuit: true, garde: "aucune", presents: ["gouverneur:joie"] }, [
    N("Le dîner du sixième soir. Douze couverts. Une nappe blanche, de l'argenterie apportée de Berlin, des bougies et l'électricité en même temps, parce que le Gouverneur aime les deux. Du chevreuil des forêts d'Argoos, du vin de Germie, un gâteau de la pâtisserie de la rue principale, avec de la crème."),
    N(e => "Alexandra est assise à la droite du Gouverneur. Adelheid à sa gauche. Vahl en face, Licht au bout de la table, entre deux capitaines de blindés qui lui parlent de moteurs. " + (ducMort(e) ? "On a donné à la duchesse la place d'honneur, celle d'un chef d'État." : "On a donné à l'héritière la place d'honneur. Personne ne commente.")),
    ENTRE("alexandra", "neutre"), ENTRE("vahl", "neutre"),
    N("Le Gouverneur parle. Il parle de tout et de rien, tout le repas, avec la même voix légère."),
    D("gouverneur", "joie", "Mon tailleur de Berlin m'envoie des costumes par le passage. Trois semaines de délai. Il prend mes mesures sur des photographies. Il me trouve maigri à chaque fois. Je n'ai pas maigri, c'est l'objectif de l'appareil."),
    D("gouverneur", "joie", "Ce vin est de Germie. Votre nouveau voisin, madame. Il fait du très bon vin et de très bonnes guerres. Les deux vieillissent bien."),
    D("gouverneur", "rire", "Le Leader s'est encore déguisé, au printemps. En marquise, cette fois. Perruque poudrée, mouche sur la joue. Les journaux de Berlin ont titré : « Le Reich a la plus jolie marquise d'Europe. » Il a ri. Tout le monde a ri. Je vous montrerai la photo."),
    N("Il parle du passage, comme d'un robinet qu'on ouvre et qu'on ferme. Il parle de l'opéra de Berlin, où il n'est pas allé depuis six ans. Il parle des Finlandais, qu'il a vus à un congrès, « un peuple de silence, ils ne parlent que quand ils ont quelque chose à dire, c'est terrifiant, on devrait les annexer par prudence »."),
    D("gouverneur", "neutre", "Et la Direktorin. Vous connaissez la Direktorin Achenhaus, Stein ? Non, bien sûr. Personne ne la connaît. Directrice générale de la Gestapo. La pupille du Leader. Elle a vingt ans depuis vingt ans."),
    D("gouverneur", "neutre", "Je l'ai rencontrée une fois. Elle ne rit pas. Elle ne crie pas. Elle ne transpire pas. Elle a fait disparaître un ministre pendant que je lui parlais du temps qu'il faisait. Je ne l'ai su que le lendemain. Elle avait les yeux comme… comme de la neige qu'on aurait oublié de colorier."),
    D("gouverneur", "joie", "Elle a des photos du Leader partout dans son bureau. Partout. Sur les murs, sur le bureau, dans les tiroirs. Une femme qui fait peur à tout le Reich, et qui garde des photos de son père adoptif comme une collégienne. C'est ce que je préfère chez elle. C'est la seule chose humaine qu'on lui connaisse."),
    D("vahl", "neutre", "C'est aussi la seule chose qu'il ne faudrait jamais toucher."),
    D("gouverneur", "rireMoqueur", "Ma nourrice a parlé ! Vahl, vous êtes trop prudent. Vous mourrez dans votre lit."),
    D("vahl", "joie", "C'est le projet, Excellence."),
    N("Alexandra a écouté tout le repas. Elle n'a presque rien mangé. Au dessert, elle pose sa cuillère."),
    D("alexandra", "neutre", "Excellence. Pourquoi m'avez-vous invitée ?"),
    N("Le silence se fait autour de la table. Même les capitaines de blindés se taisent. Licht a une fourchette en l'air."),
    D("gouverneur", "joie", "Parce que vous m'intéressez, madame. Vous êtes la seule personne d'Argoos qui pose des questions dont elle ne connaît pas la réponse. Les autres posent des questions pour qu'on leur dise oui."),
    D("gouverneur", "sourireCruel", "Et parce que, un jour, vous aurez à choisir entre nous et quelqu'un d'autre. Je voulais que vous ayez goûté au gâteau avant."),
    CHOIX([
      { t: "Ne rien dire. C'est son tour à elle.", tag: "Silence", effets: { traits: { lucidite: 1 } }, suite: [
        N("Adelheid ne dit rien. Alexandra reprend sa cuillère. Elle finit le gâteau. Entièrement. Puis elle répond, très poliment :"),
        D("alexandra", "neutre", "Il est très bon, Excellence. Il y a trop de crème."),
        D("gouverneur", "rire", "Ha ! Trop de crème ! Stein, je vous la vole. Je la nomme Gouverneur à ma place.")
      ] },
      { t: "« Elle a déjà goûté au gâteau de Germie, Excellence. Le vôtre est meilleur. Pour l'instant. »", tag: "Piquer", effets: { colonie: 2, rel: { gouverneur: 2 }, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Elle a déjà goûté au gâteau de Germie, Excellence. Le vôtre est meilleur. Pour l'instant."),
        D("gouverneur", "rire", "« Pour l'instant » ! Vous entendez, Vahl ? Ma propre Leutnant me menace avec un gâteau. Je l'adore. Je vais devoir la faire surveiller."),
        P("Il rit. Il le pense. Les deux en même temps. C'est sa façon de dire la vérité.")
      ] }
    ]),
    SORT("vahl"), SORT("alexandra"), SORT("gouverneur"),
    ALLER("c8_parade")
  ]);

  LC.scene("c8_parade", { acte: 33, lieu: "cour-defile", nomLieu: "La place d'armes, la fête du Mérite", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le défilé de la fête du Mérite a lieu le dernier matin, sur la place d'armes de Trières. Des tribunes de bois peintes en rouge. Des drapeaux à toutes les fenêtres. Une fanfare. Des enfants d'officiers sur les épaules de leurs pères, avec des petits drapeaux en papier."),
    N("D'abord l'infanterie, au pas de l'oie, le claquement des bottes qui revient en écho sur les façades. Puis les motocyclistes. Puis les demi-chenillés. Puis, en dernier, les chars. Douze Panzer en colonne, si lourds que les tribunes tremblent quand ils passent."),
    EFFET("secousse"),
    N("Dans la tourelle du quatrième, avec ses écouteurs et son laryngophone, Licht salue la tribune. Il cherche quelqu'un des yeux. Il trouve. Il oublie de baisser la main."),
    ENTRE("gouverneur", "determination"),
    D("gouverneur", "determination", "Verdienst ! Familie ! Reich !"),
    N("La place répond. Mille voix, deux mille. Le slogan rebondit sur les murs, trois fois, quatre fois. Le Gouverneur lève le bras, et la place se tait d'un coup, comme un lampadaire qu'on éteint."),
    D("gouverneur", "joie", "Il y a deux ans, ici, il y avait de la boue et des moustiques. Il y a maintenant une ville. Pas parce que nous sommes forts. Parce que nous l'avons mérité. Le Reich aime ses enfants qui le méritent. Et il en adopte de nouveaux, chaque jour, quand ils le méritent aussi."),
    N("Il ne regarde pas Alexandra en disant « adopte ». Il n'a pas besoin. Toute la tribune la regarde pour lui."),
    SORT("gouverneur"),
    ENTRE("alexandra", "neutre"),
    N("Pendant que les chars s'éloignent, Alexandra se penche vers sa préceptrice. Elle parle bas, en langue d'Argoos, sous le bruit des moteurs."),
    D("alexandra", "neutre", e => "L'Oberst Vahl. Il me semble mieux que le Gouverneur, " + appel(e) + ". Il dit la même chose, mais il a l'air de le penser pour nous. Pas pour lui."),
    P("Ce n'est pas une question. C'est une enfant de quatorze ans qui dit ce qu'elle a vu. Elle me demande juste si elle a bien vu."),
    CHOIX([
      { t: "« Tu as raison. Il pense à vous. C'est rare, ici. »", tag: "Vahl", effets: { alexandra: 2, traits: { lucidite: 1 }, drapeaux: { avisAdel: "vahl" } }, suite: [
        A("neutre", "Tu as raison. Il pense à vous. Il est le seul, ici, à penser à vous comme à des gens qui existeront encore dans cinquante ans. Le Gouverneur pense à vous comme à un pétrole qui marche."),
        D("alexandra", "neutre", "Alors c'est lui qu'il faudrait…"),
        A("neutre", "Je n'ai pas dit ça. Je t'ai donné un avis. Pas un camp."),
        P("Je n'ai pas dit ça. Mais je l'ai pensé assez fort pour qu'elle l'entende.")
      ] },
      { t: "« Vahl pense pour vous parce qu'il n'a pas le pouvoir. Le Gouverneur l'a. C'est la seule différence. »", tag: "Le Gouverneur", effets: { colonie: 2, traits: { lucidite: 1 }, drapeaux: { avisAdel: "gouverneur" } }, suite: [
        A("neutre", "Vahl pense pour vous parce qu'il n'a pas encore le pouvoir. Le Gouverneur l'a, et il le tient. Les hommes qui ont l'air de penser pour les autres, Sophie, changent souvent d'air le jour où ils s'assoient dans le grand fauteuil."),
        D("alexandra", "neutre", "Et le Gouverneur, lui, il ne change pas ?"),
        A("neutre", "Non. Il est cruel aujourd'hui, il sera cruel demain. On sait toujours où il est. C'est reposant, à sa manière."),
        D("alexandra", "triste", "C'est horrible, ce que tu dis."),
        A("neutre", "C'est un avis. Pas un camp.")
      ] },
      { t: "« Ils veulent la même chose. Ils ne sont pas d'accord sur le prix. Ne choisis pas. Regarde. »", tag: "Neutre", effets: { traits: { lucidite: 2 }, drapeaux: { avisAdel: "neutre" } }, suite: [
        A("neutre", "Ils veulent la même chose, Sophie : que la Colonie dure. Ils ne sont pas d'accord sur le prix, ni sur qui le paiera. Ne choisis pas. Personne ne te le demande encore. Regarde. Note. Garde ton cahier."),
        D("alexandra", "neutre", "Et toi, tu as choisi ?"),
        A("neutre", "Moi, je regarde aussi.")
      ] }
    ]),
    SORT("alexandra"),
    N("Le soir même, un officier d'état-major vient les trouver à l'hôtel. Le Gouverneur part demain à la frontière du nord, pour une rencontre avec une délégation de Romen. Il souhaite que la Leutnant Stein l'accompagne. Et ses invités, s'ils le désirent : « Il paraît que ça vaut le voyage. Ils ont des chevaliers rouges. »"),
    ALLER("c8_route_romen")
  ]);

  // si la jauge Colonie était sous 80 : pas de vacances, un rapport, froid
  LC.scene("c8_rapport", { acte: 33, titre: "Trières", lieu: "bureau-gouverneur", nomLieu: "Le bureau du Gouverneur, le rapport", tenue: "colonie", garde: "aucune", presents: ["gouverneur:neutre"] }, [
    N("Le bureau du Gouverneur n'a pas changé. La carte du continent sous verre, avec ses petites croix rouges, un peu plus nombreuses. Le portrait encadré. La lampe à abat-jour vert. Il la fait attendre debout, en tenue de service, pendant qu'il signe des papiers. Onze minutes. Elle compte."),
    D("gouverneur", "neutre", "Stein. Asseyez-vous. Non, restez debout, c'est plus court."),
    SI(e => d(e).vassal === "germie", [
      D("gouverneur", "neutre", "Le duché de Vermillon est vassal de Germie. Sur votre conseil. Je l'ai lu trois fois dans le rapport de Strategger. Il a souligné votre nom. Il ne souligne jamais rien, Strategger. Il trouve que c'est vulgaire."),
      D("gouverneur", "sourireCruel", "Expliquez-moi. Lentement. Je vous écoute comme j'écouterais un chirurgien qui m'expliquerait pourquoi il a coupé la mauvaise jambe."),
      CHOIX([
        { t: "« Germie aurait pris le château en un mois. Un duché rasé ne nous vend plus de pétrole. »", tag: "La logique", effets: { colonie: 4, traits: { lucidite: 1 } }, suite: [
          A("neutre", "Germie avait cinq mille hommes, Excellence. Il aurait pris le château en un mois. Un duché rasé ne nous vend plus de pétrole. Un duché vassal de Germie nous laisse ses routes : le roi l'a dit lui-même. Il n'a interdit que le château."),
          D("gouverneur", "neutre", "Il n'a interdit que le château. Oui. Pour l'instant. Et nous avions quarante chars, Stein."),
          A("neutre", "Que vous auriez engagés, pour un duché, contre un roi qui vient d'en avaler un autre ? Sans l'accord de Berlin ?"),
          N("Il la regarde longtemps. Puis il rit, une fois, sèchement."),
          D("gouverneur", "rire", "Non. Évidemment que non. Vous avez raison. Je déteste que vous ayez raison sur un sujet pareil.")
        ] },
        { t: "« J'ai eu tort, Excellence. »", tag: "Tort", effets: { colonie: 2, soupcons: -4, traits: { discipline: 1 } }, suite: [
          A("neutre", "J'ai eu tort, Excellence."),
          D("gouverneur", "surprise", "…Voilà qui est nouveau. Les gens n'ont jamais tort, dans ce bureau. Ils ont des circonstances."),
          D("gouverneur", "neutre", "Vous n'avez pas eu tort, Stein. Vous avez eu raison pour eux. C'est différent, et c'est plus grave. Rentrez. On réparera.")
        ] }
      ])
    ], [
      D("gouverneur", "neutre", "Votre travail est bon. Le duché est à nous, Germie est reparti, la duchesse apprend l'allemand. Je n'ai rien à vous reprocher. C'est ce qui m'inquiète."),
      D("gouverneur", "neutre", "Les gens à qui je n'ai rien à reprocher, Stein, je les invite en vacances. Je ne vous ai pas invitée. Vous savez pourquoi ?"),
      A("neutre", "Non, Excellence."),
      D("gouverneur", "sourireCruel", "Moi non plus. C'est une impression. Vous faites tout ce qu'il faut, et un peu moins. Vous tirez juste, mais lentement. Vous conseillez bien, mais vous conseillez aussi la petite pour elle-même. Ça se lit entre les lignes de Strategger, qui n'écrit pourtant pas entre les lignes."),
      D("gouverneur", "neutre", "Je ne vous punis pas. Je vous regarde. Faites en sorte que ce que je vois me plaise davantage l'année prochaine.")
    ]),
    D("gouverneur", "neutre", "Demain, je vais à la frontière de Romen. Vous venez. Une Leutnant qui sait regarder, ça sert, face à des gens qui ne disent rien. Rompez."),
    SORT("gouverneur"),
    ALLER("c8_vahl_couloir")
  ]);

  LC.scene("c8_vahl_couloir", { acte: 33, lieu: "couloir", nomLieu: "Le couloir du Gouvernement", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Dans le couloir, un homme à lunettes rondes l'attend, adossé au mur, une tasse de thé à la main. Il l'attendait. Il ne fait pas semblant du contraire."),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "Onze minutes debout, j'imagine ? C'est sa durée pour les gens qu'il n'a pas encore décidé de punir. Pour ceux qu'il a décidé de punir, c'est quatre minutes. Il ne perd pas de temps avec eux."),
    D("vahl", "joie", "Venez. Mon bureau est au bout. J'ai du thé. Le seul thé d'Argoos. Je le fais venir de Berlin dans des valises diplomatiques. C'est mon unique corruption."),
    N("Le bureau de Vahl est petit, encombré de livres, de chroniques d'Argoos reliées en cuir, de cartes annotées au crayon. Au mur, une feuille de papier encadrée, avec une seule phrase en marge, de l'écriture de Karl : « Stein parle comme Vahl. »"),
    SI(e => d(e).priorite !== "ecole", [N("Il remarque qu'elle la regarde. « Une vieille note de Strategger, sur quelqu'un d'autre. Il dit ça de tous ceux qui pensent plus de dix secondes. »")]),
    D("vahl", "neutre", "Le Gouverneur ne vous a pas invitée en vacances. Moi, je vous invite à boire un thé. Ce n'est pas la même chose. C'est même plutôt mieux, je trouve : le thé, au moins, on n'a pas à le mériter."),
    D("vahl", "neutre", "Il vous regarde, maintenant. C'est mauvais pour vous. C'est bon pour moi : les gens qu'il regarde finissent toujours par venir frapper ici. Je ne vous demande rien. Je mets la bouilloire à chauffer, c'est tout."),
    CHOIX([
      { t: "Accepter le thé. Écouter.", tag: "Le thé", effets: { traits: { lucidite: 1 }, drapeaux: { vahlThe: true } }, suite: [
        N("Elle s'assoit. Il parle une heure. Des écoles qu'il veut construire, des chroniques d'Argoos qu'il traduit le soir, de la fermeture du passage qu'il croit « plus proche qu'on ne le dit, les ingénieurs ont des têtes d'ingénieurs inquiets ». Il ne dit pas une fois le mot « Gouverneur »."),
        P("Il ne dit jamais rien qu'on puisse répéter. Il dit tout le reste.")
      ] },
      { t: "Refuser. « Je n'ai pas soif, Herr Oberst. »", tag: "Refuser", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [
        A("neutre", "Je n'ai pas soif, Herr Oberst."),
        D("vahl", "joie", "Personne n'a soif, la première fois. La bouilloire reste sur le feu.")
      ] }
    ]),
    SORT("vahl"),
    ALLER("c8_licht_caserne")
  ]);
})();
