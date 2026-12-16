/* Chapitre V — Acte 23 (suite) : la convocation, Trières avec Alexandra, le Panzer IV, Licht. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel } = LC.c5;
  const garantie = e => d(e).garantie || "aucune";
  const enUniforme = e => d(e).alexTrieres !== "robe" || d(e).alexCadeau ? "colonie" : "robe";
  // Licht peut rejoindre la garnison du gisement si la Colonie et la famille sont assez hautes
  LC.LICHT_SEUILS = { colonie: 60, famille: 65 };
  const lichtVient = e => e.jauges.colonie >= LC.LICHT_SEUILS.colonie && e.jauges.famille >= LC.LICHT_SEUILS.famille;

  LC.scene("c5_convocation", { acte: 23, lieu: "bureau", nomLieu: "Le cabinet du sénéchal, au matin", tenue: "colonie", garde: "faible", presents: ["karl:neutre"] }, [
    N("Au matin, Karl la fait appeler dans son cabinet. La boîte métallique grésille déjà sur la table."),
    SI(e => d(e).nuitChambre, [D("karl", "rireMoqueur", "On dit qu'une servante a trouvé l'héritière dans votre fauteuil, ce matin. Je ne veux pas savoir. Lui non plus, probablement. Il va vouloir savoir quand même.")]),
    V("Le Gouverneur", "Stein ! Bonne nuit ? Moi, très bonne. J'ai lu le rapport de Karl sur le gisement. Deux fois. La deuxième fois, j'ai ri."),
    SI(e => garantie(e) === "alexandra", [V("Le Gouverneur", "Une garantie de protection pour la petite. Proposée par vous, à Karl, au milieu d'une négociation. C'est moi qui la signe, cette garantie, Stein. Et je ne signe jamais rien sans avoir vu.")]),
    SI(e => garantie(e) === "duche", [V("Le Gouverneur", "Vous avez défendu le Duc contre Karl. Pour le calendrier, dites-vous. Peut-être. Je voudrais voir pour qui vous avez transpiré.")]),
    SI(e => garantie(e) === "aucune", [V("Le Gouverneur", "Karl me dit que la petite a posé des questions au conseil. Des bonnes. J'aime les gens qui posent des bonnes questions. Je les aime de près.")]),
    V("Le Gouverneur", "Amenez-la-moi. À Trières. Elle a quatorze ans : c'est l'âge où la Direktorin Achenhaus a été présentée au Leader. Vous voyez, je fais les choses dans les règles."),
    V("Le Gouverneur", "Le véhicule sera au col après-demain. Heil Io."),
    N("Le grésillement s'arrête."),
    D("karl", "neutre", "Le Duc ne la laissera jamais partir chez nous."),
    A("neutre", "Il la laissera."),
    SORT("karl"),
    LIEU("bureau"),
    ENTRE("duc", "mefiance"),
    ENTRE("alexandra", "neutre"),
    N("Dans le cabinet du Duc, une heure plus tard. Alexandra est là, sur ordre de sa préceptrice. Elle a les yeux cernés. Elle se tient très droite."),
    CHOIX([
      { t: "La laisser demander elle-même.", tag: "Alexandra", effets: { alexandra: 2, rel: { duc: -1 }, drapeaux: { demandeAlex: true } }, suite: [
        N("Adelheid ne dit rien. Elle regarde Alexandra. Alexandra a compris."),
        D("alexandra", "determination", "Père. Je veux aller voir leur pays. Trois jours. Pour savoir avec qui tu as signé."),
        D("duc", "colere", "Chez eux ? Toi ?"),
        D("alexandra", "neutre", "Tu as dit que je devais apprendre. Tu as dit : tout est politique, même un banquet. Alors leur pays aussi."),
        N("Le Duc regarde sa fille. Il ne la reconnaît pas tout à fait. Il reconnaît ses propres mots, retournés contre lui."),
        D("duc", "fatigue", "…Deux chevaliers jusqu'au col. Et tu rentres le troisième jour, ou j'envoie la garde.")
      ] },
      { t: "« C'est la faveur dont Karl a parlé, monseigneur. Elle exige que l'héritière la reçoive en personne. »", tag: "La faveur", si: e => garantie(e) === "alexandra", effets: { rel: { duc: 1 }, soupcons: 2 }, suite: [
        A("neutre", "Monseigneur. La faveur dont Karl vous a parlé. C'est une protection personnelle, accordée par notre Gouverneur à votre fille. Elle exige qu'il la reçoive. En personne."),
        D("duc", "mefiance", "Une protection. Contre qui, mademoiselle Stein ?"),
        A("neutre", "Contre ce qui vient, monseigneur. Vous l'avez senti au gisement."),
        N("Le Duc se tait longtemps. Il a senti, oui."),
        D("duc", "fatigue", "…Deux chevaliers jusqu'au col. Et vous me la ramenez le troisième jour.")
      ] },
      { t: "Faire donner l'ordre par Karl, en sénéchal.", tag: "Karl", effets: { rel: { duc: -3, karl: 1 }, colonie: 2 }, suite: [
        N("Karl vient lui-même. Il n'enlève pas sa casquette."),
        ENTRE("karl", "neutre"),
        D("karl", "neutre", "Duc, notre Gouverneur désire recevoir votre héritière pour la ratification du contrat. C'est l'usage chez nous. Trois jours."),
        D("duc", "colere", "C'est un ordre, Karl ?"),
        D("karl", "sourireCruel", "C'est une invitation, Duc. Chez nous, la différence est subtile."),
        D("duc", "colereFroide", "…Deux chevaliers jusqu'au col."),
        SORT("karl")
      ] }
    ]),
    SORT("duc"),
    N("Le soir, dans l'étude, Adelheid pose sur la table un paquet ficelé. Dedans : une vareuse noire, une chemise grise, une cravate, une jupe-culotte de cavalière. Les mesures de l'héritière. La couturière du château ne sait pas pour qui elle a cousu."),
    D("alexandra", "surprise", "C'est… pour moi ?"),
    CHOIX([
      { t: "« Là-bas, vous porterez ça. On ne regarde pas une robe. On la mesure. »", tag: "Ordre", effets: { colonie: 2, alexandra: -1, drapeaux: { alexTrieres: "uniforme" } }, suite: [
        A("neutre", "Là-bas, vous porterez ça. Chez nous, on ne regarde pas une robe, on la mesure. Je ne veux pas qu'on vous mesure."),
        D("alexandra", "neutre", "Oui, mademoiselle Stein."),
        P("Elle obéit. Elle a dit qu'elle obéirait. Je ne sais pas si c'est ce que je voulais entendre.")
      ] },
      { t: "« C'est à vous de choisir. La robe, ou ça. »", tag: "Choix", effets: e => e.jauges.alexandra >= 45 ? { alexandra: 2, traits: { empathie: 1 }, drapeaux: { alexTrieres: "choisi" } } : { alexandra: 1, drapeaux: { alexTrieres: "robe" } }, suite: [
        A("neutre", "C'est à vous de choisir. La robe de Vermillon, ou ça."),
        SI(e => e.jauges.alexandra >= 45, [
          N("Alexandra prend la vareuse. Elle la tient devant elle. Elle regarde l'uniforme noir de sa préceptrice, puis le sien."),
          D("alexandra", "determination", "Si je dois y entrer, j'y entre comme toi."),
          P("Comme moi. Elle a dit comme moi. Pas comme eux.")
        ], [
          N("Alexandra repose la vareuse sur la table, bien pliée."),
          D("alexandra", "froide", "La robe. Ils doivent savoir d'où je viens."),
          P("Ils le sauront. Le Gouverneur adore qu'on lui dise d'où on vient.")
        ])
      ] }
    ]),
    ALLER("c5_route_col")
  ]);

  LC.scene("c5_route_col", { acte: 23, lieu: "route", nomLieu: "La route du col de Trières", tenue: "colonie", tenueAlex: e => enUniforme(e), garde: "aucune", presents: ["alexandra:surprise"] }, [
    N("Deux chevaliers les escortent jusqu'à la borne des trois pins. Le demi-chenillé les attend, moteur tournant. Les chevaliers regardent l'héritière monter dans le char de fer comme on regarde quelqu'un descendre dans un puits."),
    N("À l'intérieur, l'odeur d'huile, le bruit. Alexandra se tient au montant de la portière à deux mains. Puis elle lâche une main. Puis l'autre."),
    D("alexandra", "joie", "On va plus vite qu'un cheval au galop. Et il ne se fatigue pas !"),
    D("alexandra", "neutre", "Comment je dois faire, là-bas ? Je salue ? Je me tais ? Je fais comme toi ?"),
    CHOIX([
      { t: "Lui apprendre le salut. Le bras, la paume, les deux mots.", tag: "Salut", effets: { colonie: 3, alexandra: -1, drapeaux: { alexSalut: true } }, suite: [
        A("neutre", "Le bras droit, tendu, la paume vers le bas. Le talon. Et deux mots : Heil Io."),
        D("alexandra", "inquiet", "Heil… Io ? Qui c'est, Io ?"),
        A("neutre", "Notre Leader. Celui qui commande à tous ceux qui commandent."),
        N("Alexandra essaie, assise dans le véhicule qui cahote. Le bras tendu, maladroit. Elle le refait, plus droit."),
        P("Elle apprend vite. Elle apprend tout vite. C'est ce qui me fait peur, depuis le début.")
      ] },
      { t: "« Vous ne saluez pas. Vous êtes une duchesse étrangère. Vous inclinez la tête, c'est tout. »", tag: "Rang", effets: { alexandra: 2, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Vous ne saluez pas. Vous êtes une duchesse, pas une recrue. Vous inclinez la tête. Vous laissez le Gouverneur parler, il aime ça. Vous répondez court."),
        D("alexandra", "neutre", "Et s'il me pose une question piège ?"),
        A("neutre", "Toutes ses questions sont des pièges. Répondez à côté, avec un compliment. Il adore les compliments. Il sait qu'ils sont faux, et il les adore quand même.")
      ] },
      { t: "« Soyez vous-même. Il le verra de toute façon. »", tag: "Elle-même", effets: { alexandra: 3, traits: { empathie: 1 }, soupcons: 1 }, suite: [
        A("neutre", "Soyez vous-même. Il le verra de toute façon. Il voit tout ce qu'on essaie de cacher, et il s'ennuie de tout ce qu'on lui montre."),
        D("alexandra", "surprise", "…Alors il vaut mieux tout montrer ?"),
        A("neutre", "Il vaut mieux ne rien essayer.")
      ] }
    ]),
    N("Le col. Les montagnes de l'Himeron, plus hautes que tout ce qu'Alexandra a jamais vu. Puis la plaine de Trières, et dans la plaine, une ville grise qui fume par cent cheminées."),
    D("alexandra", "surprise", "C'est… plus grand que la capitale de Reyon."),
    A("neutre", "C'est un poste avancé, jeune duchesse. Le plus petit de tous."),
    ALLER("c5_parc")
  ]);

  LC.scene("c5_parc", { acte: 23, lieu: "parc-blindes", nomLieu: "Trières, le parc des blindés", tenue: "colonie", tenueAlex: e => enUniforme(e), garde: "forte", presents: ["alexandra:surprise"],
    echecs: { rappel: { titre: "Le Gouverneur ne rit plus", texte: ["Le Gouverneur sourit encore. Mais ce sourire-là, Adelheid ne le lui connaissait pas.", "« Ramenez la petite à son père, Lindner. Avec mes compliments. »", "On ne ramène pas Adelheid. On ne ramène pas le cadet Stein non plus.", "À Vermillon, une héritière en uniforme noir attend trois jours au col. Personne ne vient la chercher. Elle rentre seule."] } } }, [
    N("On ne les mène pas au bureau du Gouverneur. On les mène au parc des blindés, derrière les casernes : une aire de béton immense, des hangars ouverts sur le noir, des camions, et au milieu, une machine."),
    N("Une machine de fer gris, longue comme trois charrettes, posée sur des chenilles, avec une tourelle et un canon. Une croix noire, bordée de blanc, sur le flanc."),
    D("alexandra", "peur", "…C'est vivant ?"),
    ENTRE("gouverneur", "joie"),
    N("Le Gouverneur est assis sur le garde-boue, les jambes dans le vide, comme un garçon sur un mur. Il saute à terre en les voyant."),
    D("gouverneur", "joie", "Vivant ? Presque ! Il mange plus que vous et moi réunis, et il a mauvais caractère le matin. Bienvenue à Trières, mademoiselle la duchesse."),
    SI(e => d(e).alexSalut, [
      N("Alexandra tend le bras. La paume vers le bas. Le talon claque mal sur le béton."),
      D("alexandra", "neutre", "Heil Io."),
      D("gouverneur", "rire", "Elle salue ! Stein, vous lui avez appris à saluer ! C'est la plus belle chose que j'aie vue depuis le Nouvel An."),
      EFFETS({ colonie: 3 })
    ], [
      N("Alexandra incline la tête, comme une duchesse devant un seigneur voisin."),
      D("gouverneur", "rireMoqueur", "Une révérence. Comme dans les gravures. Stein, elle est parfaite. Vous l'avez gardée intacte, c'est presque cruel.")
    ]),
    SI(e => enUniforme(e) === "robe", [
      D("gouverneur", "neutre", "Et en robe de Vermillon. Pour que je sache d'où vous venez, c'est ça ? Je le savais déjà. Mais j'aime qu'on me le dise."),
      D("gouverneur", "joie", "Lindner ! La vareuse de cadet, taille quatorze ans. Un cadeau de la Colonie. Vous la porterez si vous voulez, mademoiselle. Les cadeaux, chez nous, on ne les refuse pas, mais on a le droit de ne pas s'en servir."),
      N("Un aide de camp apporte un paquet. Alexandra le prend. Elle regarde sa préceptrice. Puis elle va se changer derrière le camion le plus proche, sans un mot."),
      SORT("alexandra"),
      EFFETS({ drapeaux: { alexCadeau: true }, fn: e => { e.drapeaux.alexTenue = "colonie"; } }),
      ENTRE("alexandra", "froide"),
      D("gouverneur", "joie", "Voilà. Maintenant on dirait une des nôtres. C'est ça, le secret, mademoiselle : il suffit de s'habiller."),
      P("Elle l'a mise. Pour ne pas être mesurée. Elle a compris en une phrase ce que j'ai mis cinq ans à apprendre.")
    ]),
    D("alexandra", "neutre", "Qu'est-ce que c'est ?"),
    D("gouverneur", "joie", "Ça ? Un Panzerkampfwagen IV. Un char. Vingt tonnes d'acier, un canon de soixante-quinze, un moteur de trois cents chevaux. Vous imaginez trois cents chevaux, mademoiselle ? Votre père en a combien, dans toute sa cavalerie ?"),
    D("alexandra", "neutre", "…Moins."),
    D("gouverneur", "rire", "Moins ! Elle a dit « moins » ! Pas « cent », pas « deux cents ». Elle protège les chiffres de son père. Stein, je l'adore."),
    D("alexandra", "determination", "C'est votre arme la plus puissante ?"),
    D("gouverneur", "rireMoqueur", "Celui-ci ? Oh non. Celui-ci est un vieux. Un modèle d'avant la guerre d'avant. Canon court, blindage de carton. Là-bas, dans la Patrie, il ne tiendrait pas une matinée."),
    D("gouverneur", "neutre", "Le Reich a besoin de ses derniers modèles chez lui. Il y a là-bas des gens qui ont les mêmes que nous, et qui nous détestent avec méthode. Alors il garde le neuf, et il nous envoie le vieux."),
    D("gouverneur", "joie", "Et vous savez quoi ? Sur Argoos, un modèle obsolète suffit largement. Un vieux Panzer IV, ici, c'est un dieu de fer. Il n'y a pas une muraille sur ce continent qui lui résiste. Pas une. Même pas celles de Romen. Surtout pas celles de Romen."),
    N("Il pose la main à plat sur le blindage, comme sur le flanc d'un cheval."),
    D("gouverneur", "neutre", "Le Leader dit qu'un peuple se reconnaît à ce qu'il jette. Nous, nous jetons des choses comme celle-là. Ça vous donne une idée de ce que nous gardons."),
    SI(e => d(e).revele === "tout" && e.jauges.alexandra < 55, [
      D("alexandra", "froide", "Et quand le portail s'ouvrira, il en viendra combien, des nouveaux ?"),
      N("Le Gouverneur ne bouge pas. Il ne cesse pas de sourire. Il tourne seulement la tête, très lentement, vers Adelheid."),
      D("gouverneur", "sourireCruel", "Le portail. Elle a dit « le portail », Stein."),
      P("Elle l'a dit exprès. Pour me punir de la rivière. Ou pour voir ce qu'il ferait. Les deux."),
      CHOIX([
        { t: "L'assumer. « Je lui ai tout dit. Pour qu'elle sache ce qu'elle sert. »", tag: "Assumer", effets: e => d(e).voie === "complice" ? { colonie: -4 } : { colonie: -8 }, suite: [
          A("neutre", "Je lui ai tout dit, Herr Gouverneur. Le Reich, le portail. Pour qu'elle sache ce qu'elle sert, et qu'elle choisisse de le servir."),
          D("gouverneur", "neutre", "Sans ordre."),
          A("neutre", "Sans ordre."),
          D("gouverneur", "joie", "C'est exactement ce que j'aurais fait. Mais je suis le Gouverneur, et vous non. Ne recommencez pas, Stein. Je ne vous le dirai pas deux fois, parce que la deuxième fois, je ne dirai rien."),
          EFFETS({ drapeaux: { gouvSaitRevelation: true } })
        ] },
        { t: "Accuser Karl. « L'Oberleutnant parle fort, au conseil. »", tag: "Karl", effets: { colonie: -1, rel: { karl: -3 }, drapeaux: { karlAccuse: true } }, suite: [
          A("neutre", "L'Oberleutnant parle fort, au conseil, Herr Gouverneur. Et en allemand, il oublie que la petite en comprend la moitié."),
          D("gouverneur", "rire", "Karl ! Évidemment. Karl ne sait pas chuchoter, il n'a jamais su. Je lui écrirai une lettre très drôle."),
          P("Karl recevra une lettre. Il saura de qui elle vient. Il ne l'oubliera pas.")
        ] },
        { t: "« Elle devine. Elle a vu le film, les machines. Elle met des mots dessus. »", tag: "Mentir", effets: { colonie: -5, soupcons: 0 }, suite: [
          A("neutre", "Elle devine, Herr Gouverneur. Le film, les machines, le pétrole. Elle met des mots dessus. Elle en a trouvé un juste."),
          D("gouverneur", "sourireCruel", "Elle devine « le portail ». Le mot exact. Stein, ne me prenez pas pour un ingénieur."),
          D("gouverneur", "joie", "Mais j'aime qu'on me mente bien. Celui-là était moyen. Vous ferez mieux la prochaine fois.")
        ] }
      ])
    ], [
      SI(e => d(e).revele === "tout", [N("Alexandra ne dit rien du portail. Ni du Reich. Elle regarde le char, et le Gouverneur, et elle garde pour elle tout ce qu'elle sait depuis la rivière."), P("Elle se tait. Pour moi. Elle a compris ce qui ne se dit pas ici.")])
    ]),
    D("gouverneur", "joie", "Assez de théorie. Une démonstration ! Cadet Stein !"),
    N("La trappe de la tourelle s'ouvre. Une tête en sort, des écouteurs sur des cheveux noirs, un laryngophone serré sur la gorge. Un garçon. Dix-sept ans. Le visage de sa sœur."),
    EFFETS({ drapeaux: { lichtCasque: true } }),
    ENTRE("licht", "surprise"),
    D("licht", "surprise", "…Adelheid ?"),
    P("Lili."),
    SI(e => d(e).frereEloigne, [D("gouverneur", "joie", "Je l'ai fait revenir du poste du sud. Pour l'occasion. Vous voyez, Stein, je vous écoute, et puis je fais le contraire, mais je vous écoute.")]),
    N("Il manque de sauter de la tourelle. Il se reprend. Il se met au garde-à-vous, à moitié sorti de la trappe, ce qui est difficile et un peu ridicule. Il rougit."),
    D("licht", "joie", "Cadet Licht Stein, Herr Gouverneur ! Je… Bonjour, ma sœur."),
    CHOIX([
      { t: "Lui répondre en sœur. « Bonjour, Lili. »", tag: "Lili", effets: { famille: 4, colonie: -1, drapeaux: { retrouvailles: "lili" } }, suite: [
        A("joie", "Bonjour, Lili."),
        N("Il rougit jusqu'aux oreilles. Il jette un coup d'œil vers ses camarades dans le hangar, qui ont entendu. Il sourit quand même, un sourire qui lui prend tout le visage."),
        D("gouverneur", "rireMoqueur", "Lili ! Un tankiste qui s'appelle Lili. Je vais devoir le faire changer d'arme.")
      ] },
      { t: "Lui répondre en officier. « Cadet. »", tag: "Cadet", effets: { colonie: 2, famille: 1, drapeaux: { retrouvailles: "cadet" } }, suite: [
        A("neutre", "Cadet."),
        N("Il comprend. Il hoche la tête, sérieux comme un pape. Mais ses yeux brillent, et elle voit qu'il compte les jours qu'elle a passés loin de lui, comme quand il avait six ans."),
        D("gouverneur", "joie", "Quelle tenue ! Vous voyez, mademoiselle la duchesse, chez nous, même les familles saluent.")
      ] }
    ]),
    D("gouverneur", "neutre", "Le cadet Stein est le meilleur pointeur de sa promotion. Il va nous montrer ce que fait un obus de soixante-quinze sur un mur de pierre. Le hangar au bout du terrain. Vous le voyez, mademoiselle ? Ce petit bâtiment ?"),
    D("gouverneur", "joie", "Dedans, il y a le soldat Brandt. Stein, vous vous souvenez de Brandt ? Trois poules pour quarante mètres de cuivre. Il s'est évadé de la carrière la semaine dernière, et il a tué un gardien en s'évadant. Alors aujourd'hui, il sert de cible. Deux leçons pour le prix d'une : la balistique, et la discipline."),
    N("Il dit ça avec le même sourire. Le sourire d'un homme qui annonce un spectacle."),
    D("gouverneur", "neutre", "Cadet. Feu à volonté."),
    N("Licht ne bouge pas. Il regarde le hangar. Puis il regarde sa sœur. Juste une seconde. La même seconde que quand il avait six ans et qu'il fallait sauter dans la rivière froide."),
    P("Il attend que je lui dise que c'est bien."),
    CHOIX([
      { t: "Hocher la tête. Une fois.", tag: "Soutenir", effets: { colonie: 5, famille: 5, alexandra: -3, traits: { empathie: -1 }, drapeaux: { lichtTire: true } }, suite: [
        N("Elle hoche la tête. Une fois."),
        N("Licht redescend dans la tourelle. Le canon pivote, s'abaisse d'un degré."),
        EFFET("eclair"),
        EFFET("secousse"),
        N("Le coup part avec un bruit qui fait trembler le béton sous leurs pieds. Le petit hangar, au bout du terrain, n'est plus là. Il y a un nuage de poussière et de pierre, et dans le nuage, quelque chose de rouge qui retombe."),
        D("gouverneur", "rire", "Magnifique ! Premier coup ! Vous voyez, mademoiselle ? Ça, c'est ce que fait la discipline. Le reste, c'est de la balistique."),
        N("Alexandra ne répond pas. Elle regarde l'endroit où il y avait un hangar. Elle regarde Licht, qui ressort de la tourelle, blanc comme un linge, et qui cherche sa sœur des yeux."),
        D("licht", "inquiet", "…C'était bien, Adelheid ?"),
        A("neutre", "C'était bien, Lili."),
        P("Il l'a fait parce que j'étais là. Il fera tout ce qu'on lui demande, tant que je serai là pour hocher la tête.")
      ] },
      { t: "Secouer la tête. Non.", tag: "Refuser", effets: { colonie: -5, famille: -6, alexandra: 3, traits: { empathie: 1 }, drapeaux: { lichtRefus: true } }, suite: [
        N("Elle secoue la tête. Imperceptiblement. Il le voit."),
        N("Licht reste immobile dans la trappe. Ses mains ne descendent pas vers les commandes."),
        D("gouverneur", "sourireCruel", "Cadet ?"),
        D("licht", "peur", "Je… Herr Gouverneur, je…"),
        D("gouverneur", "joie", "Le cadet Stein obéit à sa sœur avant d'obéir à son Gouverneur. C'est touchant. C'est très allemand, la famille. C'est aussi très dangereux. Trois jours de cachot, cadet. Schmidt, à la pièce."),
        N("Un autre cadet monte dans la tourelle. Le coup part. Le hangar n'est plus là. Quelque chose de rouge retombe dans la poussière."),
        EFFET("eclair"),
        EFFET("secousse"),
        N("On emmène Licht. Il ne se retourne pas. Il se tient très droit."),
        P("Je l'ai protégé de son premier mort. Je lui ai donné trois jours de cachot et une marque dans son dossier. Et Brandt est mort quand même.")
      ] },
      { t: "Monter à sa place. « Je tire. Il regardera. »", tag: "À sa place", effets: { colonie: 1, famille: 1, alexandra: -1, drapeaux: { adelTireTank: true } }, suite: [
        A("neutre", "Herr Gouverneur. Permettez. Je tire. Le cadet regardera. Il apprendra mieux."),
        D("gouverneur", "rireMoqueur", "Elle protège tout le monde ! La petite, le Duc, le capitaine, et maintenant son frère. Stein, c'est épuisant de vous regarder vivre. Allez-y."),
        N("Elle monte. Licht lui fait de la place dans la tourelle, les yeux grands ouverts. Elle cale l'œil contre le viseur, règle la hausse. Elle tire."),
        EFFET("eclair"),
        EFFET("secousse"),
        N("Le petit hangar, au bout du terrain, n'est plus là."),
        D("licht", "surprise", "…Tu as corrigé de deux millièmes sans le télémètre."),
        A("neutre", "Toi aussi tu l'aurais fait. Une autre fois.")
      ] }
    ]),
    SI(e => !d(e).lichtRefus, [
      SORT("licht"),
      EFFETS({ drapeaux: { lichtCasque: false, lichtCalot: true } }),
      ENTRE("licht", "joie"),
      N("Licht saute de la tourelle. Il a ôté les écouteurs, remis son calot de travers. Il s'approche d'Alexandra et s'incline, maladroitement, comme dans les livres d'images. Il a le même visage que sa préceptrice, en plus doux, en plus jeune. Il a l'air de ne pas savoir quoi faire de ses mains."),
      D("licht", "joie", "Mademoiselle la duchesse. Ma sœur m'a écrit que vous étiez la meilleure élève du monde. Elle n'écrit jamais ça. Elle n'a jamais écrit ça pour moi."),
      D("alexandra", "surprise", "…Elle a écrit ça ?"),
      D("licht", "rire", "Trois fois ! Je les ai comptées. Pardon. Je parle trop. Elle me le dit toujours."),
      N("Alexandra le regarde. Puis elle regarde sa préceptrice. Elle a l'air de quelqu'un qui découvre une pièce de plus dans une maison qu'elle croyait connaître."),
      D("alexandra", "neutre", e => "Vous lui ressemblez. " + (d(e).appelleAdel ? "À Adel." : "À votre sœur.") + " Mais vous souriez plus."),
      D("licht", "joie", "C'est parce que c'est elle qui a pris tout le sérieux de la famille. Il n'en restait plus pour moi.")
    ]),
    D("gouverneur", "neutre", "Bon. Les affaires."),
    SI(e => garantie(e) === "alexandra", [
      D("gouverneur", "neutre", "La garantie. Je la signe. Mademoiselle la duchesse est sous ma protection personnelle. Tant qu'elle est utile."),
      D("gouverneur", "joie", "Et Stein : à partir d'aujourd'hui, si elle tombe, c'est vous qui tombez avec elle. Vous, et tout ce qui porte votre nom. C'est une garantie, après tout. Il faut bien que quelqu'un garantisse."),
      EFFETS({ drapeaux: { garantieSignee: true } })
    ]),
    SI(lichtVient, [
      D("gouverneur", "joie", "Et une dernière chose. La garnison du gisement de Vermillon a besoin d'un pointeur. Et la conseillère spéciale a besoin d'une ordonnance. Cadet Stein : vous partez avec le prochain convoi."),
      D("licht", "surprise", "Moi ? Avec… avec Adelheid ?"),
      D("gouverneur", "rireMoqueur", "Avec Adelheid. Pour lui tenir compagnie. Et pour qu'elle se souvienne, chaque matin au petit déjeuner, de ce qui lui est cher. C'est un cadeau, Stein. Les cadeaux, chez nous…"),
      A("neutre", "…on ne les refuse pas."),
      D("gouverneur", "joie", "Voilà. Vous apprenez, vous aussi."),
      EFFETS({ drapeaux: { lichtVient: true } }),
      P("Mon frère à côté de moi. Mon frère sous sa main. C'est la même phrase. Il l'a dite en souriant.")
    ], [
      D("gouverneur", "neutre", e => "Le cadet Stein reste à Trières. " + (d(e).lichtRefus ? "Après son cachot. " : "") + "Vous aimeriez l'avoir près de vous, Stein, je le vois. Redonnez-moi envie de vous faire plaisir. Ce n'est pas difficile. Il suffit de réussir."),
      P("Il me le montre, et il le garde. C'est sa façon de dire : plus tard. Ou : jamais. On ne sait jamais lequel, avec lui.")
    ]),
    D("gouverneur", "joie", "Mademoiselle la duchesse. Revenez quand vous voulez. Nous avons des tas de choses à vous montrer. Des choses qui roulent, des choses qui volent, des choses qui brûlent. Toutes très éducatives."),
    SI(e => e.jauges.alexandra >= 55, [
      D("alexandra", "neutre", "Merci, Herr Gouverneur. J'ai beaucoup appris. Surtout sur ce que vous jetez."),
      D("gouverneur", "rire", "Ha ! Elle me rend ma phrase ! Stein, rendez-la-moi dans cinq ans. Je veux la même, en plus grande.")
    ], [
      D("alexandra", "froide", "Merci. Je n'oublierai pas votre démonstration."),
      D("gouverneur", "joie", "J'y compte bien, mademoiselle. C'était fait pour ça.")
    ]),
    SORT("gouverneur"),
    SI(e => !d(e).lichtRefus, [SORT("licht")]),
    ALLER("c5_fin")
  ]);

  LC.scene("c5_fin", { acte: 23, lieu: e => d(e).lichtVient ? "chantier-petrole" : "jardin-nuit", nomLieu: e => d(e).lichtVient ? "Le gisement, une semaine plus tard" : "Jardin intérieur, la nuit du retour", tenue: "colonie", nuit: e => !d(e).lichtVient, garde: "faible", presents: [] }, [
    SI(e => d(e).lichtVient, [
      N("Une semaine plus tard, le convoi de la garnison arrive au gisement. Des camions, deux demi-chenillés, et sur le plateau du dernier camion, bâché, un Panzer IV. Le vieux. Le dieu de fer."),
      N("Un cadet saute du camion avant qu'il ne s'arrête, un sac sur l'épaule, le calot de travers. Il cherche quelqu'un des yeux. Il la trouve. Il se retient de courir. Il n'y arrive pas tout à fait."),
      ENTRE("licht", "joie"),
      D("licht", "joie", "Cadet Stein, au rapport ! Ordonnance de la conseillère spéciale ! …Je ne sais pas ce que fait une ordonnance, Adelheid. On ne me l'a pas dit."),
      A("joie", "Tu porteras mes rapports. Tu cireras mes bottes. Et tu mangeras avec moi."),
      D("licht", "rire", "Les bottes, je sais faire !"),
      ENTRE("alexandra", "neutre"),
      N("Alexandra est venue aussi, à cheval, sans prévenir. Elle descend de Braise. Elle regarde le char sur le camion, longtemps. Puis elle regarde Licht."),
      D("licht", "joie", "Mademoiselle la duchesse ! Vous voulez voir l'intérieur ? Je vous montrerai. C'est moi qui vais m'occuper du canon. Enfin, je crois."),
      D("alexandra", "neutre", "…Plus tard, Licht."),
      P("Plus tard. Le mot de Clovis. Celui qu'elle a appris de moi."),
      SORT("alexandra"),
      SORT("licht"),
      P("Mon frère est là. À une lieue de ma chambre. Dans une garnison qui obéit au Gouverneur, sur une terre que le Gouverneur veut prendre, à côté d'un char qu'il a appelé un dieu."),
      P("Si j'échoue, il est le premier à portée de main. Si je réussis, il sera le premier à tirer.")
    ], [
      N("La nuit du retour. Le jardin est froid. Il a plu l'après-midi, la première vraie pluie depuis trois ans. La terre sent la terre."),
      P("Lili est resté à Trières. Il a grandi. Il a le menton de Père et mes yeux. Il a demandé si c'était bien."),
      SI(e => d(e).lichtTire, [P("Il a tiré parce que j'ai hoché la tête. Il dormira mal cette nuit. Ou il dormira très bien, et c'est pire.")]),
      SI(e => d(e).lichtRefus, [P("Il est au cachot, à cause de moi. Il se tenait très droit. Il ne m'en voudra pas. C'est ça qui est insupportable.")])
    ]),
    P("Trois piliers. Ma famille. Ma patrie. Alexandra."),
    SI(e => d(e).doutePatrie, [P("Le deuxième a une fissure. Je l'ai vue aujourd'hui, au parc, dans un sourire.")]),
    SI(e => d(e).aveu === true, [P("Elle sait, maintenant. Elle sait que je l'aime. C'est la chose la plus dangereuse que j'aie jamais dite, et je l'ai dite au bord d'une rivière, en uniforme.")]),
    SI(e => d(e).garantieSignee, [P("Une garantie. Signée. Si elle tombe, je tombe. Et Lili. Le Gouverneur a fait de mon troisième pilier la clé de voûte des deux autres.")]),
    P("Le Gouverneur a dit qu'il l'adorait. Elle a dit qu'elle n'oublierait pas. Ce sont les deux phrases les plus vraies de la journée."),
    FIN("c6_reveil")
  ]);

  Object.keys(LC.scenes).filter(id => id.startsWith('c5_')).forEach(id => { LC.scenes[id].age = 14; });

  LC.bilans[5] = function (e) {
    const l = [], d = e.drapeaux;
    l.push({ chateau: "Tu es restée au château pendant la bataille.", suivie: "Tu as suivi la bataille depuis la crête." }[d.batailleAdel] || "");
    if (d.adelTire) l.push("Quatre cartouches. Dix chevaliers vivants qui ne le sauront jamais.");
    if (d.sauveeCrete) l.push("Tu as abattu les déserteurs de ta propre embuscade pour sauver Alexandra.");
    if (d.banquetIntruse) l.push("Tu t'es invitée au banquet de la victoire.");
    l.push({ alexandra: "Au gisement, tu as obtenu une garantie pour Alexandra. Karl a parlé de ta famille.", aucune: "Au gisement, tu n'as rien fait. Alexandra t'a suppliée devant tout le monde.", duche: "Au gisement, tu as défendu le duché contre Karl." }[d.garantie] || "");
    l.push({ intacte: "Ta patrie : intacte.", doute: "Ta patrie : une fissure.", ferveur: "Ta patrie : plus que jamais." }[d.piliersPatrie] || "");
    l.push({ complice: "Tu as choisi d'en faire une complice.", verite: "Tu as choisi de tout lui dire, et de la laisser choisir.", ignorance: "Tu voulais la garder dans l'ignorance." }[d.voie] || "");
    if (d.alexVenue) l.push("C'est elle qui est venue te chercher, par la fenêtre.");
    l.push(d.revele === "tout" ? "Elle sait tout : le Reich, le portail." : "Elle sait la moitié.");
    l.push(d.aveu === true ? "« Et maintenant… pour toi. »" : d.aveu === "geste" ? "Tu n'as rien dit. Tu l'as prise dans tes bras." : "Tu ne lui as pas dit pourquoi elle.");
    l.push(d.lichtTire ? "Lili a tiré parce que tu as hoché la tête." : d.lichtRefus ? "Lili a refusé de tirer, parce que tu as secoué la tête." : d.adelTireTank ? "Tu as tiré à la place de Lili." : "");
    l.push(d.lichtVient ? "Lili est ton ordonnance, au gisement." : "Lili est resté à Trières.");
    if (d.garantieSignee) l.push("Le Gouverneur a signé la garantie. Si elle tombe, tu tombes.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    return l.filter(Boolean);
  };
})();
