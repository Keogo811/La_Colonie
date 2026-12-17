/* Chapitre VI — Entre les actes 25 et 26 : la radio, le dîner de la garnison (Mérite, Famille, Reich), la lettre de Germie, l'otage de luxe. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, blessee, rom } = LC.c6;
  const licht = e => !!d(e).lichtVient;

  LC.scene("c6_radio", { acte: 25, lieu: "bureau", nomLieu: "Le cabinet du sénéchal, le soir du massacre", tenue: "colonie", nuit: true, garde: "faible", presents: ["karl:joie"] }, [
    N("Le soir même, la boîte métallique grésille sur la table de Karl. Il ne l'a pas appelée. Elle est venue."),
    V("Le Gouverneur", "Stein ! Stein, Stein, Stein. Karl me raconte. Une lettre de cinq ans, une salle fermée, des dagues, un Luger. Vous m'avez volé ma guerre."),
    V("Le Gouverneur", "Et vous me l'avez offerte. Personne ne m'a jamais fait ça. Je ne sais pas si je dois vous décorer ou vous faire fusiller. Je vais faire les deux, peut-être, dans le désordre."),
    D("karl", "rireMoqueur", "Il plaisante. À moitié."),
    V("Le Gouverneur", "Vous voulez une bonne nouvelle ? Le passage s'est rouvert il y a trois semaines. Berlin a parlé. Berlin a dit oui. Pour l'est. Vous avez entendu parler des principautés ? Une semaine. Je l'avais promis en dix jours. J'ai menti, pour une fois, dans le bon sens."),
    V("Le Gouverneur", "Pour votre petit duché, Berlin ne dit rien. Il ne sait pas qu'il existe. Il le saura quand il sera à nous. C'est comme ça qu'on présente les cadeaux au Leader : tout emballés."),
    V("Le Gouverneur", "Verdienst, Familie, Reich, Stein. Le mérite, la famille, le Reich. Vous avez fait les trois aujourd'hui. Enfin, deux et demi. Le Reich n'avait rien demandé."),
    CHOIX([
      { t: "« Je n'ai fait que préparer le terrain, Herr Gouverneur. »", tag: "Modestie", effets: { colonie: 2 }, suite: [
        A("neutre", "Je n'ai fait que préparer le terrain, Herr Gouverneur. C'est vous qui récolterez."),
        V("Le Gouverneur", "Évidemment que c'est moi qui récolterai. Mais j'aime qu'on me le dise avec cet accent de paysanne de Hambourg. Ça fait authentique.")
      ] },
      { t: "« La guerre est la mienne. Les morts aussi. Je les porterai au rapport. »", tag: "Assumer", effets: { colonie: 3, traits: { discipline: 1 }, drapeaux: { guerreAdel: true } }, suite: [
        A("neutre", "La guerre est la mienne, Herr Gouverneur. Les morts aussi. Je les porterai au rapport, un par un."),
        V("Le Gouverneur", "Un par un ! Elle veut faire de la comptabilité ! Stein, gardez ça pour la petite. Moi, je compte en principautés.")
      ] },
      { t: "« Ma famille. Si la guerre tourne mal, je veux qu'elle soit à l'abri. »", tag: "Famille", effets: { famille: 3, colonie: -1 }, suite: [
        A("neutre", "Herr Gouverneur. Ma famille. Si la guerre tourne mal ici, je veux qu'elle soit à l'abri. Mon père. Mon frère."),
        V("Le Gouverneur", "Votre famille est à l'abri tant que vous réussissez. C'est la définition même de l'abri, chez nous. Mérite, famille. Dans cet ordre, Stein. C'est le Leader qui l'a voulu, et c'est très bien pensé."),
        SI(licht, [V("Le Gouverneur", "Et votre frère est à une lieue de vous, dans un char. On ne peut pas être plus à l'abri qu'à l'intérieur d'un char. Ha.")])
      ] }
    ]),
    V("Le Gouverneur", "Heil Io. Et Stein : la prochaine fois que vous déclenchez une guerre, prévenez-moi la veille. Par politesse."),
    N("Le grésillement s'arrête."),
    D("karl", "neutre", "Il est content. C'est le pire, quand il est content : il se met à vouloir plus."),
    SORT("karl"),
    ALLER("c6_compte")
  ]);

  LC.scene("c6_diner", { acte: 25, lieu: e => licht(e) ? "baraque-garnison" : "salle-a-manger", nomLieu: e => licht(e) ? "La baraque de la garnison, au gisement" : "La petite salle à manger, un soir", tenue: "colonie", tenueAlex: e => d(e).alexTrieres && d(e).alexTrieres !== "robe" ? "colonie" : "robe", nuit: true, garde: "faible", presents: [] }, [
    SI(licht, [
      N("Le lendemain soir, Licht l'invite à dîner à la garnison. Il a écrit l'invitation à la main, sur une page de carnet, avec une faute d'orthographe qu'il a corrigée deux fois."),
      N("Elle hésite à emmener Alexandra. Puis elle se dit qu'une héritière qui ne dort plus a besoin de voir autre chose que des murs. Elle l'emmène."),
      ENTRE("licht", "joie"),
      ENTRE("alexandra", "neutre"),
      D("licht", "joie", "Mademoiselle la duchesse ! Adelheid ! Asseyez-vous. Il y a du ragoût. Enfin, il y a quelque chose qui s'appelle ragoût sur le tableau de la cuisine."),
      N("La baraque sent la soupe, le bois, l'huile de moteur. Six soldats dînent à l'autre bout de la table ; en voyant l'uniforme d'Adelheid, ils se lèvent, saluent, et se rassoient en parlant plus bas."),
      D("licht", "rire", "Ils ont peur de toi. Tout le monde a peur de toi, ici. Je leur ai dit que tu chantais faux, ça n'a rien changé."),
      D("alexandra", "surprise", e => (appel(e) === "Adel" ? "Adel" : "Elle") + " chante ?"),
      D("licht", "joie", "Très mal ! À Noël, Père se bouchait les oreilles avec du pain.")
    ], [
      N("Le lendemain soir, le courrier du convoi apporte des journaux de la Patrie. Karl les lit au dîner, à voix haute, en traduisant ce qui l'amuse, pour personne en particulier."),
      N("Alexandra est là, à côté de sa préceptrice. Elle ne mange presque plus. Elle écoute tout."),
      ENTRE("karl", "rireMoqueur"),
      ENTRE("alexandra", "fatigue")
    ]),
    SI(licht, [
      D("licht", "joie", "Tu as vu les journaux ? Le convoi en a apporté. Le Leader s'est déguisé en femme pour le carnaval de Cologne ! En robe ! Avec un chapeau à fleurs !"),
      D("alexandra", "surprise", "…Votre Leader ? Celui qu'on salue ?")
    ], [
      D("karl", "rireMoqueur", "Écoutez ça. Le Leader s'est déguisé en femme pour le carnaval de Cologne. En robe. Avec un chapeau à fleurs. La photo est en première page de tous les journaux de la Patrie."),
      D("alexandra", "surprise", "…Votre Leader ? Celui qu'on salue ?")
    ]),
    N(e => (licht(e) ? "Licht" : "Karl") + " déplie le journal. Une photographie granuleuse : un homme en robe claire, un chapeau à fleurs, qui rit au milieu d'une foule qui rit avec lui."),
    SI(licht, [
      D("licht", "rire", "Ça a fait le tour de tous les journaux ! Et personne n'a rien dit. Personne n'a été arrêté. Tout le monde a ri, et lui aussi. Il fait ça, parfois. Pour qu'on se souvienne qu'il est un homme comme nous."),
      D("licht", "neutre", "Enfin. Pas comme nous. Il a sauvé le Reich. Après la guerre, quand tout était en cendres, c'est lui qui a tout porté. Il a perdu des pupilles, des enfants qu'il avait élevés. Il les a pleurés devant tout le monde, à la radio. Sans se cacher. Et après, il a travaillé deux fois plus."),
      D("licht", "determination", "À l'école des cadres, on dit qu'on peut se moquer de son chapeau. Pas de lui.")
    ], [
      D("karl", "neutre", "Personne n'a rien dit. Personne n'a été arrêté. On peut rire de son chapeau, chez nous. Pas de lui. Il a sauvé le Reich. Il a enterré ses pupilles et il a pleuré à la radio, et le lendemain il était à son bureau à cinq heures."),
      D("karl", "froide", "C'est plus qu'un culte, petite. C'est une dette.")
    ]),
    D("alexandra", "neutre", "Et votre devise ? Celle que le Gouverneur a dite à la radio ?"),
    SI(licht, [D("licht", "joie", "Verdienst, Familie, Reich ! Le mérite, la famille, le Reich. Avant, c'était « Ein Volk, ein Reich, ein Führer ». Mais le Leader a dit qu'un peuple n'est pas une chose qu'on a, c'est une chose qu'on mérite. Alors on a changé.")], [D("karl", "neutre", "Verdienst, Familie, Reich. Le mérite, la famille, le Reich. Ça a remplacé l'ancienne devise, petit à petit. « Un peuple, un Reich, un chef. » Le Leader a trouvé que ça ne disait pas ce qu'on devait faire pour en être.")]),
    P("Le mérite. La famille. Le Reich."),
    P("Ma patrie est totalitaire. Je le sais. Ce n'est pas un monstre. Elle aime son peuple, s'il la mérite. Et nous la méritons. Père l'a montré, avec sa jambe en moins et sa pelle dans la terre empoisonnée. Et c'est à notre tour."),
    P("Son peuple. Pas les autres. Les autres devront prouver leur valeur. Les Finlandais, par exemple : un peuple du froid, comme les Targaiens, mais clairement plus civilisés. Ils l'ont prouvé. Ici, personne ne l'a encore fait."),
    SI(e => d(e).doutePatrie, [P("Sauf peut-être une. Et ma patrie ne la regardera jamais que comme un instrument. C'est ça, la fissure. Elle a un visage.")]),
    SI(licht, [
      D("licht", "joie", "Et tu sais quoi, Adelheid ? Avec la loi du Mérite, maintenant, deux femmes peuvent se marier. Si elles contribuent efficacement et qu'elles adoptent des enfants. C'était dans le journal aussi, page trois."),
      D("licht", "rire", "Alors toi et mademoiselle la duchesse, vous pourriez ! Tu as déjà l'enfant, c'est elle ! Ha ! Ah… Non. Pardon. Elle est l'enfant ET la… Je me suis perdu dans ma blague."),
      N("Les six soldats au bout de la table ont arrêté de manger. L'un d'eux tousse dans sa gamelle.")
    ], [
      D("karl", "sourireCruel", "Et page trois, Stein : avec la loi du Mérite, deux femmes peuvent désormais se marier, si elles contribuent efficacement et adoptent des enfants. Vos états de service sont excellents. Et vous avez déjà l'enfant sous la main."),
      D("karl", "rireMoqueur", "Je vous vois très bien, toutes les deux, au bureau d'état civil de Trières. Le Gouverneur serait témoin. Il adorerait.")
    ]),
    D("alexandra", "surprise", "…Quoi ?"),
    N("Alexandra est devenue rouge jusqu'aux oreilles. Elle regarde sa préceptrice. Elle regarde son assiette. Elle regarde à nouveau sa préceptrice."),
    CHOIX([
      { t: "Impassible : « Elle n'a pas encore suffisamment contribué. »", tag: "Pince-sans-rire", effets: { alexandra: 2, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Elle n'a pas encore suffisamment contribué."),
        D("alexandra", "colere", "Je… J'ai déclenché une guerre d'indépendance, je te signale !"),
        A("neutre", "C'est un début."),
        SI(licht, [D("licht", "rire", "Elle a fait une blague ! Adelheid a fait une blague ! Mademoiselle la duchesse, vous avez vu ? Ça n'arrive jamais !")], [D("karl", "rire", "Ha ! Stein a de l'humour. Je l'écrirai au Gouverneur, il ne me croira pas.")]),
        N("Alexandra cache son visage dans ses mains. Ses épaules tremblent. Elle rit. Pour la première fois depuis le conseil.")
      ] },
      { t: "Sèchement : « Ça suffit. »", tag: "Couper", effets: { alexandra: -1, traits: { discipline: 1 } }, suite: [
        A("colere", "Ça suffit."),
        SI(licht, [D("licht", "triste", "…Pardon. Je voulais juste qu'elle rie un peu. Elle ne rit plus, ça se voit.")], [D("karl", "rireMoqueur", "Stein se fâche. C'est donc vrai.")]),
        N("Alexandra ne dit rien. Elle a toujours les oreilles rouges. Elle mange son ragoût jusqu'au bout, sans relever la tête.")
      ] },
      { t: "Entrer dans le jeu : « Il faudrait d'abord que le Duc accorde sa main. Je n'ai pas de dot. »", tag: "Jouer", effets: { alexandra: 3, soupcons: 1, traits: { empathie: 1 }, drapeaux: { blagueMariage: true } }, suite: [
        A("neutre", "Il faudrait d'abord que le Duc m'accorde sa main. Et je n'ai pas de dot. Juste un Luger et une lettre de cinq ans."),
        D("alexandra", "joie", "…Papa dirait non. Il dirait que tu es trop vieille."),
        A("neutre", "J'ai vingt-quatre ans."),
        D("alexandra", "rire", "C'est vieux !"),
        SI(licht, [D("licht", "rire", "C'est très vieux ! Elle a des cheveux blancs, je les ai vus !")], [D("karl", "rireMoqueur", "Vingt-quatre ans. Moi, à vingt-quatre ans, j'avais déjà perdu cet œil-là.")]),
        P("Elle rit. Elle avait du sang sous les ongles hier, et elle rit. Je me ferais marier par le Gouverneur en personne pour l'entendre rire encore.")
      ] }
    ]),
    SI(licht, [
      N("Plus tard, Licht raccompagne les deux femmes jusqu'à la route. Il marche à côté d'Alexandra. Il lui parle du char, de ses chenilles, de la façon dont on graisse un barbotin. Elle pose des questions précises. Il y répond avec un enthousiasme qui lui fait oublier qu'il parle à une duchesse."),
      D("licht", "joie", "…et alors le moteur, il faut le chauffer avant de démarrer, sinon il tousse comme un vieux, et… pardon. Je vous ennuie."),
      D("alexandra", "neutre", "Non. Personne ne m'explique les choses comme ça. Pour de vrai. Sans que ce soit une leçon."),
      P("Lili ne fait jamais de leçons. Il raconte. C'est pour ça que les gens l'écoutent."),
      CHOIX([
        { t: "Ralentir. Les laisser marcher devant.", tag: "Laisser faire", effets: { fn: rom("romLicht", 1), alexandra: 1, traits: { empathie: 1 } }, suite: [
          N("Adelheid ralentit le pas. Imperceptiblement. Les deux autres ne s'en rendent pas compte. Ils marchent devant, dans le noir, et on entend Licht rire, et Alexandra répondre."),
          P("Un garçon gentil qui l'écoute. Un garçon de la Colonie. Le Gouverneur adorerait. Je déteste quand je fais ce qu'il adorerait sans qu'il me le demande.")
        ] },
        { t: "Rester entre eux.", tag: "Chaperon", effets: { fn: rom("romLicht", -0.5), traits: { discipline: 1 } }, suite: [
          N("Adelheid marche entre les deux, d'un pas égal. Licht continue de parler de moteurs, par-dessus son épaule. Alexandra lui répond, par-dessus l'autre."),
          P("Elle a quatorze ans. Il en a dix-sept. Et la guerre commence dans une semaine.")
        ] },
        { t: "« Licht. Montre-lui le char, demain. Elle doit savoir ce qu'il fait. »", tag: "Instruire", effets: { fn: rom("romLicht", 0.5), traits: { lucidite: 1 }, colonie: 1, drapeaux: { visiteChar: true } }, suite: [
          A("neutre", "Licht. Montre-lui le char, demain. L'intérieur. Elle doit savoir ce qu'il fait."),
          D("licht", "joie", "Vrai ? Oui ! Je nettoierai le siège du chef !"),
          D("alexandra", "neutre", "…D'accord. Demain."),
          P("C'est une leçon. Je me raconte que c'est une leçon.")
        ] }
      ]),
      SORT("licht"),
      EFFETS({ traits: { empathie: 0.5 } })
    ], [SORT("karl")]),
    SORT("alexandra"),
    ALLER("c6_germie")
  ]);

  LC.scene("c6_germie", { acte: 25, lieu: "chambre", nomLieu: "Chambre de la préceptrice, une lettre de Germie", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Depuis le massacre, tout le courrier qui entre au château passe par la conseillère spéciale. C'est Karl qui l'a décidé. C'est elle qui l'applique."),
    N("Ce matin, parmi les lettres de marchands et les réclamations de villages, un pli à la cire verte. Le sceau d'une maison de Germie. Adressé à « Mademoiselle Alexandra, héritière de Vermillon »."),
    SI(e => d(e).danseGermie, [P("Le garçon du bal. Celui qui lui avait écrit après ses dix ans, avec une tache d'encre sur son nom. Le cadet. Il n'a pas oublié.")], [P("Un nom de Germie. Un garçon de la délégation, au bal des dix ans. Il était dans un coin, il n'avait pas osé l'inviter. Il a osé écrire.")]),
    P("Germie est en guerre contre Reyon. Vermillon vient de se dresser contre Reyon. L'ennemi de mon ennemi écrit à ma duchesse."),
    CHOIX([
      { t: "La lui donner, cachet intact.", tag: "Intacte", effets: { alexandra: 3, fn: rom("romGermie", 1), colonie: -2, drapeaux: { lettreGermie: "donnee" } }, suite: [
        N("Elle la lui donne dans l'étude, sans un mot. Alexandra regarde le sceau vert. Elle regarde sa préceptrice. Le cachet est intact."),
        D("alexandra", "surprise", "Tu ne l'as pas ouverte ?"),
        A("neutre", "Elle est à toi."),
        N("Alexandra la lit à la fenêtre. Elle sourit à un endroit, à la moitié de la deuxième page. Puis elle la plie en quatre et la glisse dans son corsage."),
        D("alexandra", "neutre", "Il dit que Germie salue le courage de Vermillon. Et qu'il a appris à danser, depuis. Qu'il ne marchera plus sur les pieds de personne."),
        P("Le cadet de Germie. Un ennemi de Reyon, un étranger à la Colonie. Si elle le choisit un jour, elle ne choisira pas que lui.")
      ] },
      { t: "L'ouvrir, la lire, la recacheter. Puis la lui donner.", tag: "Lire", effets: { traits: { lucidite: 1 }, fn: rom("romGermie", 0.5), drapeaux: { lettreGermie: "lue" } }, suite: [
        N("Une lame chauffée sous la cire. La lettre. Deux pages d'une écriture appliquée : Germie salue le courage de Vermillon ; le roi son père verrait d'un bon œil une amitié entre les deux maisons ; et lui, personnellement, a appris à danser."),
        N("Elle recachète. Elle donne la lettre. Alexandra la tourne entre ses doigts, examine le sceau longtemps."),
        SI(e => e.traits.lucidite >= 12, [D("alexandra", "mefiance", "La cire a été chauffée. Le bord est plus brillant. Tu l'as lue."), A("neutre", "Je lis tout ce qui entre dans ce château. Même ce qui t'est adressé."), D("alexandra", "froide", "Je sais. Je voulais juste que tu saches que je sais."), EFFETS({ alexandra: -2 })], [N("Elle ne voit rien. Elle lit. Elle sourit à la moitié de la deuxième page.")]),
        P("« Une amitié entre les deux maisons. » L'écriture est celle du cadet. Cette phrase-là, c'est son père qui la lui a dictée.")
      ] },
      { t: "La porter à Karl.", tag: "Rapport", effets: { colonie: 4, rel: { karl: 1 }, alexandra: -1, drapeaux: { lettreGermie: "karl" } }, suite: [
        N("Elle la porte à Karl. Il la lit sans la recacheter."),
        ENTRE("karl", "rireMoqueur"),
        D("karl", "rireMoqueur", "Germie courtise la petite. Par l'intermédiaire d'un fils cadet qui a appris à danser. C'est charmant. Le Gouverneur va adorer."),
        D("karl", "neutre", "On la lui donnera. Ouverte, et en disant qu'elle a été ouverte. Qu'elle sache que rien ne lui arrive sans passer par nous. C'est la meilleure leçon que vous puissiez lui donner cette semaine, Stein."),
        SORT("karl"),
        N("Alexandra reçoit la lettre ouverte, des mains de Karl, devant tout le monde, au déjeuner. Elle la lit. Elle ne sourit nulle part."),
        P("Elle ne me regarde pas. Elle sait qui l'a portée à Karl. Il n'y a que moi qui trie le courrier.")
      ] },
      { t: "La brûler. Personne ne le saura.", tag: "Brûler", effets: { colonie: 2, traits: { discipline: 1 }, drapeaux: { lettreGermie: "brulee" } }, suite: [
        N("Elle la tient au-dessus de la bougie. La cire verte fond, coule, grésille. Le papier se tord. Elle ne l'a pas lue."),
        P("Germie attendra une réponse qui ne viendra pas. Le garçon pensera qu'elle l'a oublié. C'est mieux comme ça. Pour lui, pour elle, pour moi."),
        P("Je me raconte que c'est mieux comme ça.")
      ] }
    ]),
    ALLER("c6_tir")
  ]);

  LC.scene("c6_otage", { acte: 25, lieu: "bureau", nomLieu: "Le cabinet du Duc, le troisième jour", tenue: "colonie", garde: "forte", presents: ["duc:fatigue", "karl:neutre", "alexandra:neutre"] }, [
    N("Le troisième jour, au matin, dans le cabinet du Duc, Karl partage les nouvelles."),
    D("karl", "neutre", "Les premières infrastructures du gisement sont établies. La garnison est prête à défendre les installations. Les premiers convois partent pour la Colonie demain."),
    A("neutre", "Production estimée ?"),
    D("karl", "neutre", "Suffisante pour justifier notre présence ici. Et maintenant que le duché s'est rebellé contre Reyon… nous pouvons demander un soutien militaire au haut commandement, si nécessaire."),
    N("Adelheid rapporte fidèlement l'information à Alexandra, qui la transmet au Duc. Le Duc écoute avec une expression de plus en plus sombre."),
    D("duc", "colere", "Donc nos nouveaux alliés font du profit sur notre territoire pendant que nous préparons une guerre…"),
    D("alexandra", "neutre", "Père, sans eux, nous sommes perdus."),
    D("karl", "rire", "Quel était l'intérêt, si l'information n'était pas confidentielle ?"),
    N("Il se penche vers le Duc. Son amusement se mue en menace voilée."),
    D("karl", "froide", "Cependant, je tiens à clarifier une chose. La Colonie ne se portera pas au secours de votre château ni de votre duché s'il n'a rien à nous offrir. Et vous avez déjà tout donné."),
    D("duc", "peur", "Que voulez-vous dire ?"),
    D("karl", "neutre", "Que votre survie dépend entièrement de votre utilité pour nous. Le pétrole, c'est acquis. Il nous faut autre chose."),
    D("duc", "inquiet", "Quoi ?"),
    N("Karl regarde Alexandra avec un sourire carnassier."),
    D("karl", "sourireCruel", "Une héritière parfaitement formée. Une future dirigeante qui comprend les réalités du monde moderne. Quelqu'un en qui la Colonie peut avoir confiance. Quelqu'un qui nous doit tout."),
    N("Alexandra sent son estomac se nouer. Elle comprend l'ampleur du piège. Ils ne sont plus des alliés. Ils sont des vassaux. Et elle est l'otage de luxe qui garantit leur soumission."),
    SI(e => d(e).garantieSignee, [P("La garantie du Gouverneur. Sous sa protection personnelle, tant qu'elle est utile. Karl ne fait que lire le contrat à voix haute.")]),
    CHOIX([
      { t: "Poser une main sur son épaule.", tag: "La main", effets: { colonie: 2, alexandra: -1 }, suite: [
        N("Adelheid pose une main rassurante sur l'épaule d'Alexandra. Alexandra y sent maintenant le poids des chaînes dorées qui l'entravent."),
        D("karl", "neutre", "Ne vous inquiétez pas, jeune duchesse. Votre éducation se poursuit. Bientôt, vous comprendrez que résister est futile. Et que collaborer… peut être très gratifiant.")
      ] },
      { t: "Se placer entre Karl et elle.", tag: "Entre eux", effets: { alexandra: 3, rel: { karl: -2 }, colonie: -2 }, suite: [
        N("Adelheid fait un pas. Un seul. Elle se retrouve entre Karl et l'héritière, de dos à Alexandra, face à son supérieur."),
        A("neutre", "Son éducation se poursuit, Oberleutnant. Avec moi. Comme convenu."),
        D("karl", "colereFroide", "« Comme convenu. » Vous êtes devenue très protectrice, Stein. Le Gouverneur appelle ça un placement. J'appelle ça une faiblesse. On verra lequel de nous deux a raison."),
        N("Derrière elle, Alexandra a posé le front entre ses omoplates. Une seconde. Personne d'autre ne l'a vu.")
      ] },
      { t: "Ne rien faire. Qu'elle porte ça seule, comme une duchesse.", tag: "Distance", effets: { traits: { discipline: 1 }, alexandra: -1, colonie: 1 }, suite: [
        N("Adelheid ne bouge pas. Alexandra se redresse toute seule. Elle regarde Karl en face."),
        D("alexandra", "froide", "Je vous dois déjà tout, Oberleutnant. Vous n'avez pas besoin de me le rappeler. Vous avez seulement besoin que je m'en souvienne."),
        D("karl", "joie", "Ha ! Petite démone."),
        P("Elle a trouvé ça seule. Je ne lui ai jamais appris à répondre à Karl. Elle a appris en me regardant ne pas le faire.")
      ] }
    ]),
    N("Le duché de Vermillon a-t-il réellement gagné son indépendance ?"),
    ALLER("c6_table")
  ]);
})();
