/* Chapitre IX — scènes propres à chaque camp : le ravitaillement, le conseil de guerre ou le pont, les lettres de la
   troisième nuit, l'aube du dernier jour. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom } = LC.c9;
  const vivant = e => !d(e).lichtMort;

  /* ---------- radicaux ---------- */
  LC.scene("c9r_arsenal", { acte: 39, lieu: "armurerie", nomLieu: "L'arsenal radical, le soir du deuxième jour", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le soir du deuxième jour, Karl l'emmène à l'arsenal du nord, ce qu'il en reste. Les râteliers à moitié vides. Des caisses éventrées."), N("Un quartier-maître blessé qui compte les cartouches à voix haute, une par une, comme un avare compte ses pièces."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Prenez ce dont vous avez besoin, Stein. Demain, il n'y aura peut-être plus d'arsenal."),
    N("Elle fait le tour des caisses. Des Mauser sans culasse. Des grenades à manche, une caisse, à moitié pleine."), N("Des fumigènes à bague blanche. Une MG42 démontée, en pièces détachées sur une couverture, avec trois bandes de cartouches."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra la suit entre les râteliers. Elle touche les armes du bout des doigts, sans les prendre. Elle s'arrête devant la MG42 en pièces détachées, sur sa couverture, comme devant un animal mort."),
    D("alexandra", "neutre", "Celle-là, je sais la tenir. La bande, au moins."),
    CHOIX([
      { t: "Remonter la MG42 et la prendre, avec ses bandes.", tag: "La MG42", effets: { drapeaux: { mg42: true } }, suite: [
        N("Elle remonte la mitrailleuse en quatre minutes, sur la couverture, à la lumière d'une lampe à pétrole. Karl la chronomètre, par habitude, avec sa montre."),
        D("karl", "joie", "Quatre minutes. C'est mieux que la moyenne de Döberitz.")
      ] },
      { t: "Remplir les poches de grenades et de fumigènes.", tag: "Grenades", effets: { fn: e => { e.drapeaux.gren = (e.drapeaux.gren || 0) + 2; e.drapeaux.fumi = (e.drapeaux.fumi || 0) + 2; } }, suite: [
        N("Deux grenades, deux fumigènes de plus. Elle les accroche à la ceinture, et donne un fumigène à Alexandra, qui le glisse dans la poche de sa robe bleu nuit, à côté du parapluie en papier."),
        D("alexandra", "neutre", "Je tire la bague, je compte deux, je lance ?"),
        A("neutre", "Tu tires la bague, tu lances. Pas besoin de compter, ça ne fait que de la fumée.")
      ] }
    ]),
    D("karl", "neutre", "Le quartier-maître estime nos munitions à deux jours. Un seul, si on attaque. Les réformateurs tiennent le dépôt du chemin de fer."),
    D("karl", "rireMoqueur", "Le Gouverneur disait : on ne perd pas faute de balles, mais faute d'officiers qui savent quand tirer."), D("karl", "rireMoqueur", "Il en avait beaucoup. Nous, plus guère."),
    SORT("karl"), SORT("alexandra"),
    ALLER("c9r_veillee2")
  ]);

  LC.scene("c9r_conseil", { acte: 39, lieu: "baraque-garnison", nomLieu: "Le conseil de guerre des radicaux, la troisième nuit", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("Minuit, dans la baraque du chef de parc. Karl réunit ce qui reste d'officiers radicaux. Un major blessé, Brandt. Deux capitaines de blindés."), N("Un lieutenant de vingt-deux ans qui commande maintenant une compagnie de trente hommes. Et la Leutnant Stein, parce que Karl l'a demandé."),
    ENTRE("karl", "neutre"), ENTRE("brandt", "fatigue"),
    D("karl", "neutre", "Messieurs. Nous perdons. La question n'est plus Trières. La question est : qui Berlin verra en premier, quand le portail s'ouvrira, dans dix-neuf jours."),
    D("brandt", "fatigue", "Dix-neuf jours. Nous n'avons pas de munitions pour dix-neuf heures."),
    D("karl", "neutre", "Justement. Une seule chose compte : le portail. Si nous le tenons quand il s'ouvrira, c'est nous qui parlerons à Berlin."), D("karl", "neutre", "Si c'est Vahl, c'est son dossier que Berlin lira. Le nôtre n'existera pas."),
    D("karl", "neutre", "Demain à l'aube, tout ce qui roule part vers le portail. Deux kilomètres. Deux compagnies réformatrices. On les déloge, on tient les bunkers, on attend."),
    V("Un capitaine", "Dix-neuf jours dans des bunkers, sans munitions, sans ravitaillement ?"),
    D("karl", "rireMoqueur", "Vous avez une meilleure idée, capitaine ? Je vous écoute."),
    N("Le silence. Tout le monde regarde la Leutnant Stein, dans son coin. Karl aussi."),
    CHOIX([
      { t: "« Le plan est mauvais. C'est le seul. Je viens. »", tag: "Suivre", effets: { colonie: 3, rel: { karl: 2 } }, suite: [
        A("neutre", "Le plan est mauvais, Oberleutnant. C'est le seul. Je viens."),
        D("karl", "joie", "Merci, Stein.")
      ] },
      { t: "« Négociez avec Vahl. Il tiendra sa parole. Vous éviterez deux cents morts inutiles. »", tag: "Négocier", effets: { colonie: -2, traits: { lucidite: 1 }, rel: { karl: -2 } }, suite: [
        A("neutre", "Négociez, Oberleutnant. Vahl tient parole, il le répète toutes les heures. Vous épargnerez deux cents hommes."),
        D("karl", "colereFroide", "Vahl a tiré sur le Gouverneur, Stein. On ne négocie pas avec un mutin. Si on le fait, on lui reconnaît le droit de l'avoir été."), D("karl", "colereFroide", "Vous ne voyez pas ça comme moi. Vous avez rejoint notre camp parce qu'il avait les chars. Pas pour ce qu'il défendait."),
        P("C'est vrai. J'ai choisi les chars. Les chars brûlent aussi.")
      ] }
    ]),
    SORT("brandt"), SORT("karl"),
    ALLER("c9r_lettres")
  ]);

  LC.scene("c9r_lettres", { acte: 39, lieu: "baraque-garnison", nomLieu: "Le parc des blindés, trois heures du matin", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("Trois heures du matin. Dans le hangar, entre les chars, les soldats radicaux écrivent des lettres. Sur des caisses de munitions, sur leurs genoux, sur le garde-boue des Panzer."), N("Des lettres pour Hambourg, pour Munich, pour Breslau. Ils les confient au quartier-maître, qui les range dans une sacoche en cuir. « Pour le portail », disent-ils. Comme on dit « pour la poste »."),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      N("Licht écrit aussi. À Père. Il écrit lentement, en s'appliquant, en tirant la langue comme à dix ans."), N("Il s'arrête souvent. Il regarde Alexandra, qui dort contre une chenille, enroulée dans une couverture de l'armée."),
      D("licht", "neutre", "Adelheid. Comment on écrit « je n'ai pas eu peur » quand on a eu peur ?"),
      A("neutre", "On l'écrit quand même. Père fera semblant de te croire."),
      D("licht", "joie", "Alors j'écris que je n'ai pas eu peur. Et que la duchesse non plus. Et que toi, jamais."),
      SORT("licht")
    ], [
      N("Elle n'écrit pas. Elle a la lettre de Lili dans sa poche, celle qu'il n'a pas eu le temps de finir, trouvée dans son paquetage."), N("« Cher Père, on est à Trières, il se passe des choses, je suis avec Adelheid et la duchesse, je n'ai pas eu » — et rien après."),
      P("« Je n'ai pas eu ». Je l'enverrai comme ça.")
    ]),
    ENTRE("alexandra", "fatigue"),
    N("Alexandra se réveille vers quatre heures. Elle demande du papier. On lui en donne une feuille de rapport, avec l'aigle de la Colonie en en-tête."), N("Elle écrit en langue d'Argoos, d'une écriture penchée, rapide, qui ne ressemble plus à celle d'une enfant."),
    D("alexandra", "neutre", "À ma mère. Pour qu'elle sache où je suis. Si je ne reviens pas."),
    CHOIX([
      { t: "Lui proposer d'écrire aussi à sa place, en allemand, une lettre officielle.", tag: "Officielle", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [
        A("neutre", "Je peux en écrire une aussi. Officielle. En allemand, avec mon grade. Si quelqu'un trouve la tienne et ne la comprend pas, la mienne expliquera."),
        D("alexandra", "neutre", "Explique quoi ?"),
        A("neutre", "Que tu étais là à cause de moi. Que ce n'était pas ta guerre.")
      ] },
      { t: "Ne rien proposer. La laisser écrire.", tag: "Laisser", effets: { alexandra: 2, traits: { empathie: 0.5 } }, suite: [
        N("Elle la laisse écrire. Alexandra plie la feuille en quatre, et la donne au quartier-maître, avec les lettres allemandes. Il la range dans la sacoche, sans demander."), N("Une lettre en langue d'Argoos, entre une lettre pour Munich et une lettre pour Breslau. Elle attendra le portail avec les autres.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c9r_aube4")
  ]);

  /* ---------- réformateurs ---------- */
  LC.scene("c9f_haller", { acte: 39, lieu: "salle-a-manger", nomLieu: "L'hôpital des réformateurs, l'école de Fräulein Haller", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le soir du deuxième jour, l'hôpital des réformateurs est installé dans l'école allemande de Trières. Les pupitres poussés contre les murs."), N("Les blessés sur les estrades, sur des paillasses, sous les cartes de l'Europe et d'Argoos, accrochées côte à côte, de la même taille."),
    N("Une jeune femme en blouse grise passe entre les blessés avec une cuvette. Vingt-cinq ans, un accent appliqué. Fräulein Haller."), N("Elle est venue de Vermillon pour les vacances de la Saint-Michel, et elle est restée coincée à Trières, comme eux."),
    V("Fräulein Haller", "Leutnant Stein ! Et… madame la duchesse. Vous êtes en vie. Mes élèves vont être contents. Clovis surtout."), V("Fräulein Haller", "Il voulait un caillou de Trières. Je lui en rapporterai un."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra pose son manteau sur un pupitre et prend une cuvette. Elle passe entre les paillasses."), N("Elle reconnaît le pupitre : c'est le même modèle que ceux de l'école de Vermillon, celle de la salle d'étude."), N("Il y a des initiales gravées au couteau sur celui-ci : « K. W. ». Un enfant de la Colonie, à l'école, ici, avant la guerre."),
    D("alexandra", "neutre", e => "Il y avait des enfants ici, " + appel(e) + ". Des enfants allemands. À Trières. Je ne savais pas."),
    A("neutre", "Les familles des ingénieurs, des officiers. Une centaine d'enfants. On les a évacués dans les caves de l'usine, le premier matin."),
    N("Un blessé appelle, sur une estrade. Un soldat radical, prisonnier, les deux mains brûlées."), N("Il demande à boire, dans un dialecte de Souabe. Fräulein Haller hésite. Les infirmiers réformateurs regardent ailleurs."),
    CHOIX([
      { t: "Lui donner à boire soi-même.", tag: "Boire", effets: { alexandra: 2, traits: { empathie: 1 } }, suite: [
        N("Adelheid prend la gourde et monte sur l'estrade. Elle lui tient la tête. Il boit, les mains bandées en l'air comme des moufles."), N("Il la regarde, il voit le brassard blanc, il voit l'uniforme noir de la Leutnant. Il ne comprend pas. Il boit quand même."),
        P("Un soldat de Souabe, encore.")
      ] },
      { t: "Laisser Alexandra le faire.", tag: "Alexandra", effets: { alexandra: 3, traits: { empathie: 0.5 } }, suite: [
        N("Elle fait un signe à Alexandra. Alexandra monte sur l'estrade et donne à boire au soldat radical, en lui parlant en allemand, un allemand lent, appliqué, avec l'accent de Fräulein Haller."), N("Il est si surpris d'entendre une indigène lui parler sa langue qu'il en oublie d'avoir mal."),
        V("Fräulein Haller", "Elle a mon accent. Je ne savais pas que ça se transmettait si vite.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c9f_nuit2")
  ]);

  LC.scene("c9f_pont", { acte: 39, lieu: "route", nomLieu: "Le pont du canal, le matin du troisième jour", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le matin du troisième jour, Kessler l'envoie au pont du canal, à l'est de la ville. Les chars de Karl doivent le traverser pour prendre l'usine électrique à revers."), N("Si le pont saute, ils font un détour de quatre kilomètres, à découvert, sous les canons antichars."),
    ENTRE("kessler", "determination"),
    N("Le pont est en béton, construit par le génie il y a trois ans. Les sapeurs réformateurs ont posé des charges sous les piles pendant la nuit."), N("Le détonateur est relié par un fil de deux cents mètres à une cabane de cantonnier, au bord du canal."),
    D("kessler", "neutre", "Le sapeur qui devait appuyer est mort à l'aube. Un tireur radical sur le château d'eau."), D("kessler", "neutre", "Il faut appuyer au bon moment : quand le premier char est sur le pont. Pas avant, ils reculent. Pas après, ils sont passés."),
    ENTRE("alexandra", "neutre"), SI(vivant, [ENTRE("licht", "inquiet")]),
    N("La cabane de cantonnier. Le détonateur, une poignée en T sur une boîte verte."), N("Par la fente des volets, on voit le pont, la route, et, au bout de la route, dans la brume du canal, les formes basses des Panzer qui approchent."), N("Un. Deux. Trois. Le premier a un brassard rouge peint à la chaux sur la tourelle."),
    SI(vivant, [D("licht", "inquiet", "C'est le char de mon chef. Le sergent Hartmann. Je reconnais le numéro. Il m'a appris à charger. Onze obus en trois minutes.")]),
    N("Le premier char s'engage sur le pont. Lentement. La tourelle tourne vers la cabane, comme si elle sentait quelque chose."),
    CHOIX([
      { t: "Appuyer. Maintenant.", tag: "Appuyer", effets: { colonie: -2, traits: { discipline: 1 }, drapeaux: { pontSaute: true } }, suite: [
        N("Elle appuie. La poignée descend. Une seconde de rien."),
        EFFET("secousse"), EFFET("eclair"),
        N("Le pont se soulève par le milieu, se casse en deux comme une branche sèche, et retombe dans le canal avec le premier Panzer dessus."), N("Une gerbe d'eau et de béton monte à vingt mètres. Le char disparaît sous l'eau noire, tourelle en bas. Les deux autres s'arrêtent net, au bord, et reculent."),
        EFFET("mort"),
        SI(vivant, [N("Licht regarde l'endroit où le char a disparu. Les bulles qui remontent. Il ne dit rien. Il retire son calot. Il le tient à deux mains, contre sa poitrine, comme à un enterrement.")]),
        P("Le sergent Hartmann. C'est moi qui ai appuyé.")
      ] },
      { t: "Attendre que le deuxième char soit aussi sur le pont.", tag: "Attendre", effets: { colonie: -3, traits: { lucidite: 1 }, drapeaux: { pontSaute: true, pontDouble: true } }, suite: [
        N("Elle attend. Le premier char est au milieu du pont. Le deuxième s'engage derrière. Les chenilles mordent le béton. Elle appuie."),
        EFFET("secousse"), EFFET("eclair"),
        N("Deux chars dans le canal. Le troisième n'avance plus jamais. Son équipage sort par les trappes, mains en l'air, et se rend aux réformateurs du talus."),
        EFFET("mort"),
        D("kessler", "joie", "Deux ! Strategger n'a plus que quatre chars dans la ville !"),
        P("Deux chars. Dix hommes. J'ai attendu pour en avoir dix.")
      ] },
      { t: "Laisser Licht appuyer. C'est le char de son chef. C'est à lui de choisir.", tag: "Licht", si: vivant, raison: "Licht n'est plus là.", effets: { famille: -2, drapeaux: { pontSaute: true, lichtAppuie: true } }, suite: [
        A("neutre", "Lili. C'est ton chef. C'est à toi."),
        N("Licht la regarde. Ses yeux pâles, froids, qui ne laissent rien passer. Puis son visage, qui laisse tout passer. Il pose les mains sur la poignée. Il ne tremble pas."),
        D("licht", "froide", "Jawohl."),
        EFFET("secousse"), EFFET("eclair"),
        N("Il appuie. Le pont se casse. Le char du sergent Hartmann tombe dans le canal. Licht ne regarde pas. Il regarde la poignée, sous ses mains, longtemps."),
        D("licht", "neutre", "Je dors bien, Adelheid. Après le hangar, déjà. Je vais bien dormir cette nuit. C'est ça qui m'inquiète."),
        P("Je lui avais dit de venir me voir le jour où il sentirait quelque chose. Il est venu, et je n'ai rien à lui dire.")
      ] }
    ]),
    SORT("kessler"), SORT("alexandra"), SI(vivant, [SORT("licht")]),
    ALLER("c9f_toits")
  ]);

  LC.scene("c9f_aube4", { acte: 40, lieu: "cour-defile", nomLieu: "La place d'armes, l'aube du quatrième jour", tenue: "colonie", garde: "forte", presents: [] }, [
    N("L'aube du quatrième jour. Les compagnies réformatrices se rassemblent sur la place d'armes, devant les ruines de la poste."), N("Deux cents hommes et femmes aux brassards blancs, les visages gris de fatigue, les uniformes noirs de fumée."), N("Trois Panzer, les tourelles marquées à la chaux. Les lance-flammes, alignés à part, comme des outils."),
    ENTRE("vahl", "neutre"),
    N("Vahl monte sur la caisse d'un camion pour leur parler. Pas de micro, pas de radio. Sa voix, seulement, qui porte mal dans le froid du matin. Il a les yeux rouges. Il n'a pas dormi depuis lundi."),
    D("vahl", "neutre", "Je ne suis pas un chef de guerre. Je suis un administrateur."), D("vahl", "neutre", "Mais c'est moi qui ai commencé ceci. Je ne laisserai pas d'autres le terminer à ma place."),
    D("vahl", "neutre", "Ce matin, vous allez attaquer des hommes avec qui vous avez mangé, dormi, ri, pendant quatre ans. Certains sont vos amis."), D("vahl", "neutre", "Certains sont de votre village. Je ne vous demande pas de les haïr. Seulement de les arrêter. Et de traiter correctement ceux qui se rendent."),
    D("vahl", "triste", "Après, il faudra vivre ensemble, sur cette terre, avec ce que nous nous serons fait."), D("vahl", "triste", "Je ne sais pas encore comment. Mais il faudra être assez nombreux pour essayer."),
    N("Personne n'applaudit. Ce n'est pas un discours qu'on applaudit. Les soldats remettent leurs casques. Ils vérifient leurs armes. Ils montent dans les camions, en silence."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Il parle mieux que le Gouverneur, " + appel(e) + ". Je ne l'aurais pas cru."),
    CHOIX([
      { t: "« Il parle vrai. Le Gouverneur parlait bien. Ce n'est pas la même chose. »", tag: "Vrai", effets: { alexandra: 1, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Il dit les choses telles qu'elles sont. Le Gouverneur, lui, savait les rendre désirables."),
        D("alexandra", "neutre", "Et toi ?"),
        A("neutre", "Moi, je les exécute.")
      ] },
      { t: "« Ce matin, peu importe qui parle bien. Ce qui compte, c'est qui tire juste. »", tag: "Tirer juste", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [
        A("neutre", "Ce matin, ce qui compte, c'est la précision. Les discours viendront après."),
        D("alexandra", "triste", "Après quoi ?"),
        A("neutre", "Après l'assaut. S'il reste quelqu'un pour les écouter.")
      ] }
    ]),
    SORT("vahl"), SORT("alexandra"),
    ALLER("c9f_jour4")
  ]);
})();

/* Deux scènes de plus pour le dernier jour : le départ des radicaux vers le portail, la reddition du major Brandt. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel } = LC.c9;
  const vivant = e => !d(e).lichtMort;

  LC.scene("c9r_aube4", { acte: 40, lieu: "parc-blindes", nomLieu: "Le parc des blindés, avant l'aube du quatrième jour", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("Cinq heures du matin. Le parc des blindés sent le gazole, la poudre froide et le café brûlé. Les deux derniers Panzer tournent au ralenti, moteurs chauds, pour ne pas geler."),
    N("Quatre-vingts hommes attendent entre les chenilles, en capote, le casque à la ceinture. Ils ne parlent pas. Ils fument, ceux qui ont encore des cigarettes, et ils partagent avec les autres."),
    ENTRE("karl", "neutre"), ENTRE("soldat-rad", "fatigue"),
    N("Karl monte sur le garde-boue du premier char. Il n'a pas de micro, lui non plus."), N("Il a son œil de verre qui brille sous la lampe-tempête, et sa voix de cour de caserne, qui porte jusqu'au fond du hangar."),
    D("karl", "neutre", "Soldats. Nous allons probablement mourir ce matin. Le major Brandt a fait le calcul ; il était comptable avant la guerre, il ne se trompe pas."),
    D("karl", "neutre", "Je ne vous demande pas de mourir pour moi. Je vous demande que Berlin sache que le Gouverneur n'était pas seul."),
    D("karl", "neutre", "Qu'il restait à Trières des hommes fidèles à leur serment et à leur mission. Pas seulement des administrateurs."),
    D("karl", "rireMoqueur", "Si certains d'entre vous survivent, racontez-le à Berlin. Exactement comme c'était."),
    N("Personne ne crie « Heil ». Quelqu'un, au fond, dit « Heil Io », doucement, comme une prière. D'autres répètent. Une dizaine de voix. Pas plus."),
    SORT("soldat-rad"),
    ENTRE("alexandra", "neutre"),
    N("Alexandra est assise sur une caisse, près du char. Elle a mis ses bottes de cavalière, celles de Vermillon, et relevé ses cheveux, qui ont poussé, eux aussi, jusqu'au milieu du dos."),
    N("Elle regarde Karl descendre du garde-boue. Il passe à côté d'elle. Il s'arrête."),
    D("karl", "neutre", "Duchesse. Ce n'est pas votre guerre. Le camion de munitions part en dernier."), D("karl", "neutre", "Le chauffeur peut vous déposer à la sortie de la ville, sur la route de Varenne."),
    D("alexandra", "neutre", e => "Je reste avec " + (d(e).appel ? appel(e) : "elle") + ". Vous le savez, Oberleutnant. Vous l'avez écrit dans un rapport. Je l'ai lu."),
    D("karl", "rireMoqueur", "Le rapport sur les « attachements excessifs » de la Leutnant Stein. Le Gouverneur vous l'a montré, je suppose."),
    CHOIX([
      { t: "Insister : qu'elle prenne le camion. Elle ne doit pas mourir dans la boue d'un portail.", tag: "Le camion", effets: { alexandra: -2, traits: { empathie: 1 } }, suite: [
        A("neutre", "Il a raison, Sophie. Prends le camion. Attends-moi au domaine."),
        D("alexandra", "colere", "Non."),
        N("Un seul mot. Le même ton que la petite fille du premier jour, au bord de la rivière. Mais la voix d'une femme. Adelheid n'insiste pas. Elle sait reconnaître une défaite."),
        P("Elle ne cède plus.")
      ] },
      { t: "Ne rien dire. Lui tendre un casque.", tag: "Le casque", effets: { alexandra: 2, colonie: 1 }, suite: [
        N("Elle prend un casque sur la caisse d'à côté, un casque d'un mort du deuxième jour, et le tend à Alexandra. Alexandra le met. Trop grand. Elle serre la jugulaire jusqu'au dernier cran."),
        D("alexandra", "joie", e => "J'ai l'air d'un soldat, " + appel(e) + " ?"),
        A("neutre", "Une duchesse avec un casque. Les deux camps te prendront pour une cible.")
      ] }
    ]),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      N("Licht passe la tête par la trappe du char de tête. Il a remis son casque d'écoute, de travers, comme toujours. Il fait un signe de la main, aux deux. Un petit signe, de garçon qui part à l'école."),
      D("licht", "joie", "Je suis chargeur dans le char de Karl. Son chargeur a été tué hier."),
      SORT("licht")
    ]),
    N("Les moteurs montent en régime. Les portes du hangar s'ouvrent sur la nuit grise. La colonne s'ébranle vers l'ouest, vers la plaine, vers le miroir."),
    SORT("alexandra"), SORT("karl"),
    ALLER("c9r_jour4")
  ]);

  LC.scene("c9f_reddition", { acte: 40, lieu: "parc-blindes", nomLieu: "Le parc des blindés, midi du quatrième jour", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le major Brandt se rend au milieu du parc, debout entre deux chars qui brûlent. Il a enlevé son casque et ses gants. Il les tient dans la main gauche, comme pour entrer dans un salon."),
    N("Derrière lui, quarante hommes, les mains sur la tête, en file. Des radicaux. Des garçons de vingt ans, pour la plupart, avec des visages noirs de suie où les larmes ont tracé des lignes claires."),
    ENTRE("brandt", "fatigue"), ENTRE("kessler", "colereFroide"),
    D("brandt", "fatigue", "Major Brandt. Troisième bataillon. Je me rends, avec mes hommes. Je demande qu'ils soient traités conformément aux conventions."),
    D("kessler", "colereFroide", "Les conventions ? Vos hommes ont fusillé douze des nôtres dans la cour de l'école, le premier soir. Contre le mur. Avec les pupitres derrière. Fräulein Haller a nettoyé le mur."),
    D("brandt", "fatigue", "Je ne l'ai pas ordonné. Je ne l'ai pas empêché. Je demande pour mes hommes ce que je n'ai pas fait pour les vôtres."),
    N("Les soldats réformateurs regardent la file des prisonniers. Certains ont la main sur la crosse. Personne ne bouge. Tout le monde attend que quelqu'un décide."),
    N("Et tout le monde regarde la Leutnant Stein. Parce qu'elle a un grade. Parce qu'elle était au pont. Parce qu'elle est là."),
    CHOIX([
      { t: "« On les désarme. On les enferme dans l'école. Personne ne les touche. »", tag: "Conventions", effets: { colonie: -2, alexandra: 2, traits: { discipline: 1, empathie: 0.5 }, drapeaux: { brandtEpargne: true } }, suite: [
        A("neutre", "On les désarme. On les enferme dans l'école, avec les blessés. Personne ne les touche. C'est un ordre."),
        D("kessler", "colereFroide", "…À vos ordres."),
        N("Les prisonniers passent un à un devant elle, les mains sur la tête. Le dernier est un gamin, dix-huit ans à peine. Il la regarde en passant. Il dit « merci », sans voix, juste les lèvres."),
        P("Je l'aurais tué hier, dans une rue. Aujourd'hui il me remercie.")
      ] },
      { t: "« Le major répondra de la cour de l'école. Ses hommes, non. »", tag: "Le major seul", effets: { colonie: -1, traits: { lucidite: 1 }, drapeaux: { brandtJuge: true } }, suite: [
        A("neutre", "Les hommes, à l'école, désarmés. Personne ne les touche. Le major, à part. Il répondra de la cour de l'école devant le gouverneur Vahl. Pas devant nous. Pas aujourd'hui."),
        D("brandt", "fatigue", "C'est juste, Leutnant."),
        N("Il remet son casque et ses gants à Kessler, pliés, comme on rend un objet emprunté. Deux soldats l'emmènent vers le camion.")
      ] },
      { t: "Ne rien dire. Laisser Kessler décider.", tag: "Kessler", effets: { colonie: 1, alexandra: -3, traits: { empathie: -1 }, drapeaux: { brandtFusille: true } }, suite: [
        N("Elle ne dit rien. Elle regarde Kessler. Kessler comprend le silence comme on le comprend toujours, dans une guerre."),
        D("kessler", "colereFroide", "Le major contre le mur. Les autres, à l'école."),
        N("Ça prend une minute. Le major Brandt ne demande pas de bandeau. Il regarde les chars qui brûlent. Un coup de feu, puis le bruit sec du corps contre les sacs de sable."),
        EFFET("mort"),
        N("Alexandra, à côté d'elle, n'a pas détourné les yeux. Elle ne dit rien, elle non plus. Elle a appris. C'est ça le pire."),
        P("Elle a regardé sans rien dire. Je lui ai appris ça.")
      ] }
    ]),
    SORT("brandt"), SORT("kessler"),
    N("Il reste un hangar. Celui du chef de parc. Strategger est dedans, d'après les prisonniers. Seul. Il n'a pas voulu sortir."),
    ALLER("c9f_karl")
  ]);
})();
