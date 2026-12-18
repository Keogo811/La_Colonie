/* Chapitre VIII — scènes intercalées : la radio de la nuit, le cartographe, le chantier, le dispensaire, la Duchesse,
   la pâtisserie, la bibliothèque de Vahl, la caserne de Licht, le bivouac de la frontière, le capitaine, Karl, la barrière brûlée. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht, ducMort, col } = LC.c8;
  const vac = e => !!d(e).vacances;
  const vassal = e => d(e).vassal === "germie";

  /* ---------- acte 31 ---------- */
  LC.scene("c8_radio_nuit", { acte: 31, lieu: "baraque-garnison", nomLieu: "La baraque de la garnison, minuit", tenue: "colonie", nuit: true, garde: "faible", presents: ["karl:neutre"] }, [
    N("À minuit, Karl la fait chercher. La baraque de la garnison sent le tabac et l'huile de moteur. La radio est allumée ; une voix grésille en allemand, très loin, et se tait."),
    D("karl", "neutre", "Le Gouverneur. En personne, pas un opérateur. Il veut vous parler. Il ne veut pas me parler à moi : il dit que je lui raconte toujours la même chose, et que vous lui racontez des choses qu'il ne savait pas."),
    N("Il lui tend le casque d'écoute. Le casque est encore chaud de ses oreilles à lui."),
    V("Le Gouverneur", "« Stein. Ferrand est venu en personne. C'est flatteur pour nous. Il aurait pu envoyer un duc. Il est venu voir. Dites-moi ce qu'il a vu. »"),
    CHOIX([
      { t: "« Il a vu un duché fatigué, Excellence. Et une Colonie qu'il ne comprend pas encore. »", tag: "Rapport", effets: { colonie: 3, traits: { discipline: 1 } }, suite: [
        A("neutre", "Il a vu un duché fatigué, Excellence. Un capitaine qui sait qu'il ne tiendra pas un mois. Et une Colonie qu'il ne comprend pas encore. Il a regardé Strategger comme on regarde un chien d'une race inconnue."),
        V("Le Gouverneur", "« Une race inconnue. Je le noterai pour Strategger, il sera vexé. Bien. Pas d'hommage, Stein. Trouvez-moi un prétexte. Un bon. Je ne veux pas de guerre avec Germie cette année : j'ai besoin de mes chars pour le pétrole, pas pour un duché. »")
      ] },
      { t: "« Il a vu qu'il pouvait gagner sans se battre. Il a raison. »", tag: "Franchise", effets: { colonie: 1, traits: { lucidite: 2 } }, suite: [
        A("neutre", "Il a vu qu'il pouvait gagner sans se battre, Excellence. Et il a raison. Le duché a envie de dire oui. Pas par peur : par fatigue. C'est plus difficile à combattre."),
        V("Le Gouverneur", "« Par fatigue. Oui. C'est le pire ennemi des empires, la fatigue des autres. Les gens fatigués signent n'importe quoi. Trouvez-leur une raison de ne pas signer, Stein. Une raison qui les repose. »")
      ] }
    ]),
    V("Le Gouverneur", "« Et Stein. Si par hasard vous pensiez que l'hommage était la bonne solution… pensez-y très fort, une nuit entière. Puis oubliez-le. Je vous fais confiance pour oublier. Gute Nacht. »"),
    N("La voix s'éteint dans un crachotement. Karl reprend le casque, sans un mot."),
    P(e => col(e) >= LC.SEUILS_C8.accepter ? "« Je vous fais confiance pour oublier. » Il ne me le demande pas. Il me le rappelle." : "« Je vous fais confiance pour oublier. » Il sait que j'y pense. Il le sait avant moi. C'est son métier, de savoir avant."),
    SORT("karl"),
    ALLER("c8_conseil")
  ]);

  LC.scene("c8_cartographe", { acte: 31, lieu: "camp-germie", nomLieu: "Le camp de Germie, avant le départ", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le matin du départ de Germie, Adelheid descend au camp. Seule, à pied, en uniforme. Les sentinelles en vert la regardent passer sans l'arrêter : on leur a dit de laisser passer la femme en noir."),
    P("La carte de la tente royale. Celle de Vermillon, plus précise que la nôtre. Quelqu'un est venu au château pour la dessiner. Je veux savoir qui."),
    N("Elle le trouve près des chariots de l'intendance, en train de rouler des cartes dans des étuis de cuir. Un homme sec aux yeux fatigués, qu'elle a déjà vu. Un matin de novembre, dans la salle du conseil, entre deux bouchées."),
    ENTRE("marchandGermie", "neutre"),
    D("marchandGermie", "neutre", "Mademoiselle. Vous êtes venue acheter du sel ? Je n'en ai plus. Je ne vends plus que des cartes, maintenant. Elles se vendent mieux."),
    A("neutre", "Le marchand de novembre. Une heure de nouvelles contre un repas chaud. Et vous avez compté nos tours en mangeant."),
    D("marchandGermie", "neutre", "J'ai compté vos tours, vos portes, vos puits, et la marche qui grince dans l'escalier du capitaine. Je m'appelle Anselme. Je suis cartographe du roi. Marchand, c'était pour la route."),
    D("marchandGermie", "neutre", "Je ne vous mens pas, vous voyez. Le roi dit qu'avec vous, ça ne sert à rien. Il dit aussi que vous faites exactement le même métier que moi, avec de plus jolies chaussures."),
    CHOIX([
      { t: "Lui proposer un échange : la carte de Vermillon contre une carte de Germie.", tag: "Échange", effets: { colonie: 3, traits: { lucidite: 1 }, drapeaux: { carteGermie: true } }, suite: [
        A("neutre", "Vous avez la carte de Vermillon. Je voudrais celle de Varenne. Les routes, les ponts, les gués. Entre gens du même métier."),
        D("marchandGermie", "joie", "Ha. Le roi m'avait prévenu. « Elle viendra, et elle demandera quelque chose en échange de rien. » Tenez. Une carte de Varenne. Elle a deux ans. Elle est fausse au sud du fleuve, exprès. Vous trouverez où."),
        P("Une carte fausse exprès. Le cadeau d'un homme honnête dans un métier de menteurs. Karl la trouvera très utile. Le Gouverneur aussi.")
      ] },
      { t: "Le dénoncer à Karl. Un espion reste un espion.", tag: "Dénoncer", effets: { colonie: 2, rel: { karl: 1 }, soupcons: -2 }, suite: [
        A("neutre", "Vous savez que je vais le dire à l'Oberleutnant."),
        D("marchandGermie", "neutre", "Je pars dans une heure, avec cinq mille hommes autour de moi. Dites-le-lui. Il fera une note. Le roi aime beaucoup les notes de la Colonie : on les lui rapporte toutes."),
        P("Il a raison. Et ça ne change rien. Karl aura sa note, le Gouverneur aura son nom. Anselme. Un nom, c'est déjà un fil.")
      ] },
      { t: "Le laisser partir. Retenir son visage.", tag: "Retenir", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Bon voyage, Anselme."),
        D("marchandGermie", "neutre", "Bon courage, mademoiselle. Vous en aurez besoin plus que moi. Moi, je ne sers qu'un roi."),
        P("Je ne sers qu'un Reich. Il le sait. Il veut dire autre chose. Il veut dire que je sers aussi une enfant.")
      ] }
    ]),
    SORT("marchandGermie"),
    ALLER("c8_lettre_pere")
  ]);

  /* ---------- acte 32 ---------- */
  LC.scene("c8_chantier", { acte: 32, lieu: "route", nomLieu: "La route de Trières, le chantier", tenue: "colonie", garde: "faible", presents: [] }, [
    N("La route avance de trois cents mètres par jour. Des ingénieurs de la Colonie avec des théodolites, des contremaîtres avec des sifflets, un rouleau compresseur qui fume et qui fait peur aux chevaux. Et des hommes du duché, deux cents, qui cassent des pierres et portent des paniers de gravier."),
    N("Ils sont payés. Peu, mais en pièces de la Colonie, qui valent plus que celles de Reyon. Ce n'est pas une corvée. Ça y ressemble beaucoup."),
    ENTRE("ludovic", "neutre"),
    N("Ludovic surveille un tronçon, en capote, avec un sifflet qu'il n'utilise jamais. Il a l'air de quelqu'un qui préférerait conduire."),
    D("ludovic", "neutre", "Ils travaillent bien. Mieux que les nôtres, à Trières. Ils ne se plaignent pas. Ça me met mal à l'aise. Chez nous, on se plaint, c'est comme ça qu'on sait que ça va."),
    N("Un garçon d'une quinzaine d'années tombe sous un panier de gravier trop lourd. Un contremaître de la Colonie crie quelque chose en allemand. Le garçon ne comprend pas. Il se relève, reprend le panier, retombe."),
    CHOIX([
      { t: "Dire au contremaître de doubler les porteurs sur les paniers lourds.", tag: "Organiser", effets: { alexandra: 1, colonie: 1, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Contremaître. Deux porteurs par panier, sur cette pente. Vous perdez plus de temps à les relever qu'à les doubler."),
        N("Le contremaître regarde l'uniforme, le grade, et siffle. Les paniers passent à deux porteurs. Le chantier avance plus vite l'après-midi que le matin. Personne ne remercie personne ; tout le monde le remarque."),
        D("ludovic", "joie", "Vous voyez ? Maintenant ils vont se plaindre. Que ça va trop vite.")
      ] },
      { t: "Ne rien dire. Le chantier n'est pas ta mission.", tag: "Passer", effets: { traits: { discipline: 1 } }, suite: [
        N("Adelheid passe. Derrière elle, le garçon se relève une troisième fois. Ludovic lui prend le panier des mains, sans rien dire, et le porte jusqu'en haut de la pente. Puis il revient à sa place, et il ne siffle toujours pas."),
        P("Ludovic a un fils de cet âge, dans un camp de relogement de la Colonie, avec sa mère et ses deux sœurs. Il ne me l'a jamais redit. C'est écrit dans son dossier, à la ligne « garanties ».")
      ] }
    ]),
    SORT("ludovic"),
    ALLER("c8_ecole")
  ]);

  LC.scene("c8_dispensaire", { acte: 32, lieu: "cuisine", nomLieu: "L'ancienne lingerie, devenue dispensaire", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le dispensaire ouvre deux jours par semaine dans l'ancienne lingerie, à côté des cuisines. Un lit de fer, une table, une armoire vitrée pleine de flacons. Le Stabsarzt Brenner vient de Trières le mardi et le vendredi, avec une sacoche et une infirmière silencieuse."),
    N("Le premier mardi, personne ne vient. Le deuxième, une vieille femme, pour voir. Le troisième, il y a une queue jusqu'à la cour."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra traduit. Le médecin parle allemand, l'infirmière un peu la langue d'Argoos, les paysans ne parlent que la leur. Alexandra fait le pont, debout entre le lit et la table, pendant des heures."),
    V("Le Stabsarzt Brenner", "Fieber. Seit wann ? Depuis quand, la fièvre ?"),
    N("Une femme tient une petite fille de trois ans, brûlante, les yeux mi-clos. Depuis cinq jours. Ils l'ont soignée avec des cataplasmes d'oignon et une prière à saint Ours. Le médecin l'examine longtemps. Il sort un flacon de son armoire. Un seul."),
    V("Le Stabsarzt Brenner", "Sulfonamide. Ich habe nur drei. Pour tout le duché, jusqu'au prochain convoi."),
    P("Trois flacons. Il y en a des caisses à Trières. Elles sont pour les soldats. Les indigènes en auront quand le Gouverneur jugera qu'ils les ont mérités."),
    D("alexandra", "neutre", e => "Qu'est-ce qu'il dit, " + appel(e) + " ? Il n'en a que trois ? Et quand il n'y en aura plus ?"),
    CHOIX([
      { t: "Écrire à Trières pour en demander davantage, au nom de la mission.", tag: "Demander", effets: { colonie: -1, alexandra: 2, traits: { empathie: 1 }, drapeaux: { sulfamides: true } }, suite: [
        A("neutre", "J'écrirai à Trières ce soir. Au nom de la mission. Un dispensaire sans médicaments fait plus de tort à la Colonie qu'un dispensaire fermé : les gens se souviennent de ce qu'on leur a promis."),
        N("Elle écrit. La réponse viendra trois semaines plus tard, avec dix flacons et un mot de Vahl : « Bien vu. Ne le dites pas au Gouverneur, il croirait que c'est son idée. »")
      ] },
      { t: "« Ce sont les règles, Sophie. On en recevra quand on les aura méritées. »", tag: "Les règles", effets: { colonie: 2, alexandra: -2, traits: { discipline: 1 } }, suite: [
        A("neutre", "Ce sont les règles, Sophie. Le duché en recevra quand il aura montré qu'il les mérite. Trois, c'est déjà trois de plus qu'avant."),
        D("alexandra", "colere", "Et cette petite fille, elle les mérite comment ?"),
        A("neutre", "Elle a eu le premier. Elle a déjà mérité. C'est la suivante qui n'aura pas de chance.")
      ] }
    ]),
    N("La petite fille guérit en quatre jours. Sa mère revient au dispensaire avec un panier d'œufs pour le médecin, et un pour l'héritière. Elle n'en apporte pas pour la préceptrice."),
    SORT("alexandra"),
    ALLER("c8_duchesse")
  ]);

  LC.scene("c8_duchesse", { acte: 32, lieu: "appartements", nomLieu: "Les appartements de la Duchesse", tenue: "colonie", garde: "faible", presents: ["duchesse:neutre"] }, [
    N("La Duchesse la fait appeler un soir de juin. Elle est assise près de la fenêtre ouverte, une broderie sur les genoux. Elle ne brode pas."),
    D("duchesse", "neutre", "Mademoiselle Stein. Je vais vous poser une question, et je voudrais que vous me répondiez comme vous avez répondu à ma fille, l'hiver dernier. Sans mentir."),
    D("duchesse", "neutre", "Quand est-ce que votre Colonie prendra le duché ? Pas avec des chars. Avec des écoles, des routes, des médecins, des registres. Quand est-ce que ce sera fait ?"),
    SI(ducMort, [D("duchesse", "triste", "Mon mari est mort dans la cour. Je l'ai vu sur la table du conseil. Je ne veux pas voir ma fille signer la fin de Vermillon avec une plume allemande, en croyant qu'elle le sauve.")], [D("duchesse", "inquiet", "Mon mari pense qu'il gagne du temps. Il gagne du temps comme on gagne de la distance en reculant.")]),
    CHOIX([
      { t: "« Dans une génération. Quand les enfants de l'école seront grands. »", tag: "Vérité", effets: { soupcons: 3, rel: { duchesse: 2 }, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Dans une génération, madame. Quand les enfants de l'école seront grands et qu'ils diront « nous » sans savoir de qui ils parlent. Pas avant. Le Gouverneur est patient pour les choses qui durent."),
        D("duchesse", "neutre", "…Merci. C'est la première fois qu'un Allemand me donne une date."),
        D("duchesse", "triste", "Je serai morte. Ma fille aura trente-cinq ans. Clovis en aura trente. Je les aurai élevés pour rien, ou pour vous."),
        A("neutre", "Ou pour eux. Ce n'est pas encore décidé.")
      ] },
      { t: "« Jamais, si votre fille ne le veut pas. C'est elle qui décidera, pas nous. »", tag: "Alexandra", effets: { alexandra: 1, rel: { duchesse: 1 }, traits: { empathie: 1 }, colonie: -1 }, suite: [
        A("neutre", "Jamais, si votre fille ne le veut pas. Je ne mens pas, madame. Le Gouverneur peut tout prendre, sauf ce qu'on lui refuse avec assez d'intelligence. Votre fille commence à en avoir assez."),
        D("duchesse", "neutre", "Et c'est vous qui la lui avez donnée."),
        A("neutre", "Je lui ai donné des outils. Ce qu'elle construit avec, je ne le contrôle plus.")
      ] },
      { t: "« Je ne réponds pas à cette question, madame. »", tag: "Se taire", effets: { colonie: 1, rel: { duchesse: -1 } }, suite: [
        A("neutre", "Je ne réponds pas à cette question, madame."),
        D("duchesse", "neutre", "Vous venez d'y répondre."),
        N("Elle reprend sa broderie. Elle fait trois points, très serrés. Elle ne relève pas la tête quand Adelheid sort.")
      ] }
    ]),
    SORT("duchesse"),
    ALLER("c8_invitation")
  ]);

  /* ---------- acte 33 ---------- */
  LC.scene("c8_patisserie", { acte: 33, lieu: "trieres-ville", nomLieu: "Trières, la pâtisserie de la rue principale", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le deuxième jour, Licht exécute sa liste. Il l'a écrite au crayon sur une page de carnet, avec des numéros. Il coche."),
    ENTRE("licht", "joie"), ENTRE("alexandra", "joie"),
    N("Un : la pâtisserie. Des choux à la crème, des Berliner fourrés à la confiture, un gâteau de la Forêt-Noire avec des cerises d'Argoos, parce que celles d'Allemagne ne passent pas le portail. Alexandra mange deux Berliner et se met du sucre jusqu'aux sourcils. Licht ne le lui dit pas. Adelheid non plus."),
    N("Deux : le cinéma. Un film de montagne, en noir et blanc, avec des alpinistes qui chantent et une avalanche. La salle est pleine de soldats en permission. Quand la lumière s'éteint, Alexandra agrippe le bras de sa préceptrice. Quand l'image apparaît, géante, elle le lâche et elle oublie qu'il existe."),
    D("alexandra", "surprise", "Ils sont où, les gens ? Derrière le drap ?"),
    D("licht", "joie", "Nulle part ! C'est de la lumière. Les gens sont en Bavière, il y a cinq ans. Ou morts. On ne sait jamais, avec les films."),
    N("Alexandra regarde l'écran tout le film, sans bouger. À l'avalanche, elle crie. Trois soldats se retournent, puis rient avec elle. Personne ne se moque. C'est une duchesse qui crie à une avalanche ; c'est charmant."),
    N("Trois : la caserne. Licht leur montre son Panzer, la nouvelle radio, sa couchette, la photo de Père punaisée au-dessus, et la photo d'Adelheid à côté, celle de la remise des diplômes, qu'elle ne savait pas qu'il avait."),
    CHOIX([
      { t: "Lui demander où il a eu cette photo.", tag: "La photo", effets: {}, suite: [
        A("neutre", "Où as-tu eu cette photo, Lili ?"),
        D("licht", "joie", "Père me l'a donnée quand je suis parti. Il a dit : « Elle ne t'écrira pas souvent. Regarde-la quand même. » Tu m'as écrit trois fois, en deux ans. Je les ai toutes."),
        P("Trois fois. Je n'avais pas compté. Il a compté.")
      ] },
      { t: "Regarder Alexandra regarder la caserne.", tag: "Observer", effets: { traits: { lucidite: 1 }, fn: rom("romLicht", 0.5) }, suite: [
        N("Alexandra regarde tout : les couchettes alignées, les casiers numérotés, les fusils au râtelier, les bottes cirées. Puis elle regarde Licht, qui explique chaque chose avec la même joie. Elle a l'air de comprendre quelque chose sur la Colonie qu'aucun livre ne lui avait appris : qu'il y a des garçons dedans."),
        P("Des garçons gentils, avec des photos de leur père. Qui tirent quand on leur dit. C'est ça, la Colonie. Les deux en même temps.")
      ] }
    ]),
    SORT("licht"), SORT("alexandra"),
    ALLER("c8_cocktail")
  ]);

  LC.scene("c8_bibliotheque", { acte: 33, lieu: "etude", nomLieu: "Le bureau de Vahl, au Gouvernement", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le quatrième jour, Vahl invite Alexandra à voir sa bibliothèque. Il demande la permission à sa préceptrice d'abord, avec une courtoisie appuyée. Il sait très bien que la permission ne lui appartient pas, et il le dit."),
    ENTRE("vahl", "joie"), ENTRE("alexandra", "neutre"),
    N("Le bureau de Vahl est plein de livres. Des chroniques d'Argoos reliées en cuir, achetées à des moines, à des marchands, à des seigneurs ruinés. Des traductions en cours, sur des feuilles volantes. Une carte d'Argoos plus grande que celle de l'Europe, accrochée juste au-dessus."),
    D("vahl", "joie", "La chronique de Saint-Ours. Le récit de la fondation de Vermillon, il y a quatre cents ans. Votre ancêtre, madame, était un chef de bande qui a volé un troupeau, épousé la fille du propriétaire, et bâti un château pour qu'on ne lui reprenne pas le troupeau. C'est écrit là."),
    D("alexandra", "surprise", "Ce n'est pas ce qu'on m'a appris."),
    D("vahl", "neutre", "Non. On vous a appris la version des chansons. Moi, je lis la version des moines. Les moines sont moins flatteurs. Ils n'avaient pas besoin d'être payés par vos ancêtres : ils étaient payés par Dieu, qui paie mal mais qui ne se vexe pas."),
    D("alexandra", "neutre", "Pourquoi vous lisez nos chroniques, Herr Oberst ? Le Gouverneur ne les lit pas."),
    D("vahl", "neutre", "Parce qu'on ne gouverne pas longtemps un peuple dont on ne connaît pas les histoires. Le Gouverneur pense qu'on gouverne avec des chars. On gouverne avec des chars cinq ans. Après, il faut des histoires."),
    D("vahl", "joie", "Et parce que je les aime. C'est une raison moins utile, mais c'est la vraie."),
    CHOIX([
      { t: "Laisser Alexandra et Vahl parler. Sortir dans le couloir.", tag: "Sortir", effets: { alexandra: 1, drapeaux: { alexVahlSeule: true } }, suite: [
        N("Adelheid sort dans le couloir. Elle laisse la porte entrouverte. Elle entend Vahl lire à voix haute, en langue d'Argoos, la chronique de la fondation. Elle entend Alexandra rire, deux fois, et poser des questions, beaucoup. Une heure passe."),
        P("Je la laisse seule avec l'homme qui veut remplacer mon Gouverneur. Je devrais m'inquiéter. Je m'inquiète. Je reste dans le couloir quand même.")
      ] },
      { t: "Rester. Écouter chaque mot.", tag: "Rester", effets: { traits: { lucidite: 1 }, colonie: 1 }, suite: [
        N("Adelheid reste, debout près de la porte, les bras croisés. Vahl lit quand même. Il lit pour Alexandra, mais il choisit ses passages pour la préceptrice : des passages sur des seigneurs qui ont gardé leurs terres en pliant, et sur d'autres qui les ont perdues en se battant trop tôt."),
        P("Il me parle à travers elle. Il sait que je l'entends. C'est sa façon de frapper à ma porte sans faire de bruit.")
      ] }
    ]),
    D("vahl", "neutre", "Gardez ce livre, madame. Il est à vous. C'est votre histoire. Je n'ai fait que la garder au sec."),
    N("Alexandra repart avec la chronique de Saint-Ours sous le bras, serrée contre elle, comme une enfant qui a gagné quelque chose à la foire."),
    SORT("vahl"), SORT("alexandra"),
    ALLER("c8_ski")
  ]);

  LC.scene("c8_licht_caserne", { acte: 33, lieu: "parc-blindes", nomLieu: "Le parc des blindés, le soir", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le dernier soir du rapport, Adelheid va au parc des blindés. Personne ne l'en empêche. Personne ne lui a dit non plus qu'elle pouvait. Elle n'a pas demandé."),
    ENTRE("licht", "surprise"),
    N("Licht est assis sur le garde-boue de son Panzer, en bleu de travail, les mains noires de graisse. Il se lève d'un bond."),
    D("licht", "surprise", "Adelheid ! On m'a dit que tu étais à Trières. On ne m'a pas dit pourquoi. On m'a dit de ne pas te chercher."),
    A("neutre", "Qui ?"),
    D("licht", "inquiet", "Le capitaine Ritter. De la part du Gouverneur. Il a dit : « Votre sœur est en rapport, cadet. Les rapports, ça se fait seul. » J'ai obéi. Mais tu es venue. Alors ce n'est pas moi qui ai désobéi."),
    N("Ils s'assoient sur le garde-boue. Il lui donne un chiffon pour ne pas salir son uniforme. Elle ne s'en sert pas."),
    D("licht", "neutre", "Le Gouverneur est fâché contre toi ?"),
    CHOIX([
      { t: "« Il me regarde. C'est pire. »", tag: "Vérité", effets: { traits: { lucidite: 0.5 } }, suite: [
        A("neutre", "Il me regarde, Lili. C'est pire que fâché."),
        D("licht", "inquiet", "Tu as fait quelque chose de mal ?"),
        A("neutre", "J'ai fait quelque chose de bien pour quelqu'un d'autre que lui."),
        D("licht", "neutre", "…Pour la duchesse ?"),
        A("neutre", "Pour la duchesse."),
        D("licht", "joie", "Alors tu as bien fait. Je ne le dirai à personne. Même pas au Gouverneur. Même s'il me le demande. Surtout s'il me le demande.")
      ] },
      { t: "« Non. Tout va bien. Ne t'inquiète pas. »", tag: "Rassurer", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Non. Tout va bien, Lili. Un rapport, c'est un rapport."),
        D("licht", "neutre", "D'accord."),
        P("Il me croit. Il me croit toujours. Ses yeux froids, son visage gentil. Il me croit, et c'est le plus lourd de tout.")
      ] }
    ]),
    D("licht", "joie", "Tu dis bonjour à Alexandra ? De ma part ? Dis-lui que les chenilles ne collent plus, en été. Elle avait demandé."),
    SI(e => (d(e).romLicht || 0) >= 1, [EFFETS({ fn: rom("romLicht", 0.5) })]),
    SORT("licht"),
    ALLER("c8_route_romen")
  ]);

  /* ---------- acte 34 ---------- */
  LC.scene("c8_bivouac", { acte: 34, lieu: "frontiere-romen", nomLieu: "Le poste frontière, au crépuscule", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Le Gouverneur décide de dormir au poste frontière, « pour leur montrer qu'on n'a pas peur du noir ». Il dort dans la Mercedes. Les autres dans le poste, sur des lits de camp."),
    N("Au crépuscule, la porte de bronze s'entrouvre. Un seul chevalier en sort. Sans heaume, sans cape. Il marche jusqu'à la borne, s'arrête exactement à la ligne, et attend."),
    ENTRE("romenJeune", "neutre"),
    N("Il a vingt ans peut-être. Des cheveux noirs coupés court, rasés aux tempes. Une cicatrice fine sur la pommette. L'armure rouge, sans le heaume, a l'air encore plus étrange : une tête d'homme ordinaire posée sur une machine."),
    V("Le chevalier", "Vous êtes celle qui a tiré. On m'envoie demander… non. Personne ne m'envoie. Je voulais voir le fer qui crache. De près."),
    SI(vac, [ENTRE("licht", "surprise"), N("Licht est sorti du poste, lui aussi, attiré par la lueur des torches. Il regarde l'armure avec la même expression que le chevalier regarde le fusil d'Adelheid. Deux garçons du même âge, de chaque côté d'une borne.")]),
    CHOIX([
      { t: "Lui montrer le Mauser. Démonté. Sans les cartouches.", tag: "Montrer", effets: { traits: { lucidite: 1, empathie: 0.5 }, drapeaux: { romenAmi: true } }, suite: [
        N("Elle démonte le fusil sur la borne, pièce par pièce, comme à l'école. La culasse, le ressort, le percuteur. Le chevalier regarde chaque pièce sans la toucher. Il demande à quoi sert chacune. Elle répond. Elle ne garde rien pour elle, sauf les cartouches."),
        V("Le chevalier", "C'est tout ? Des petits morceaux de fer qui se poussent les uns les autres ?"),
        A("neutre", "C'est tout. Votre armure est plus compliquée."),
        V("Le chevalier", "…Oui. Mais elle ne tue personne. Je m'appelle Marcus. Je me souviendrai de votre fusil."),
        SI(vac, [D("licht", "joie", "Et votre armure, on peut la voir ? De près ?"), V("Marcus", "Demain. Si le légat dit oui. Il dira oui : il veut que vous voyiez qu'il n'y a pas de soudure."), EFFETS({ drapeaux: { lichtRomen: true } })])
      ] },
      { t: "Lui offrir une cigarette. Ne rien montrer d'autre.", tag: "Cigarette", effets: { traits: { discipline: 1 } }, suite: [
        N("Elle lui tend une cigarette de Trières. Il ne sait pas ce que c'est. Elle lui montre. Il tousse à la première bouffée, puis il rit, puis il fume jusqu'au bout, très sérieusement, en regardant la Mercedes du Gouverneur."),
        V("Le chevalier", "Chez nous, on brûle de l'encens pour les dieux. Vous, vous le brûlez pour vous. C'est plus pratique."),
        P("Il n'a rien appris de nos armes. Il a appris que nous avons des habitudes. C'est peut-être plus dangereux.")
      ] },
      { t: "Lui demander de retourner derrière sa muraille.", tag: "Renvoyer", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [
        A("neutre", "Retournez derrière votre muraille, chevalier. Ce soir, la borne est une frontière. Demain matin, ce sera une ligne de mire."),
        N("Il hoche la tête. Il recule de trois pas, toujours face à elle, et seulement alors il se retourne. Comme on fait devant un animal qu'on respecte.")
      ] }
    ]),
    SORT("romenJeune"), SI(vac, [SORT("licht")]),
    ALLER("c8_confidence")
  ]);

  /* ---------- acte 35 ---------- */
  LC.scene("c8_capitaine", { acte: 35, lieu: "cour", nomLieu: "La cour, au retour", tenue: "colonie", garde: "faible", presents: ["capitaine:neutre"] }, [
    N("Le capitaine l'attend dans la cour, au retour. Il ne fait pas semblant d'être là par hasard."),
    D("capitaine", "neutre", "Quatre barrières entre Trières et nous. Une autre sur la route de Saint-Ours, depuis hier. Une autre sur le pont du moulin, depuis ce matin. Les gens font des détours de trois lieues pour ne pas passer devant."),
    D("capitaine", "neutre", "Je vais vous poser la question que ma femme me pose tous les soirs. Je n'ai jamais su quoi lui répondre. Vous, vous saurez. Est-ce que je sers encore le duché, mademoiselle Stein ? Ou est-ce que je sers la Colonie avec un blason de Vermillon sur la poitrine ?"),
    CHOIX([
      { t: "« Vous servez le duché. La Colonie se sert de vous. Ce n'est pas la même chose. »", tag: "Nuance", effets: { rel: { capitaine: 2 }, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Vous servez le duché, capitaine. La Colonie se sert de vous. Ce n'est pas la même chose, et ça ne le sera jamais, tant que vous saurez faire la différence. Le jour où vous ne la ferez plus, posez le blason."),
        D("capitaine", "neutre", "…Ma femme va trouver ça trop compliqué."),
        A("neutre", "Dites-lui que vous servez sa fille. Ça, elle comprendra.")
      ] },
      { t: "« Les deux. Comme tout le monde ici. Comme moi. »", tag: "Les deux", effets: { colonie: 1, rel: { capitaine: 1 }, traits: { empathie: 0.5 } }, suite: [
        A("neutre", "Les deux, capitaine. Comme tout le monde ici. Comme moi, d'ailleurs, dans l'autre sens."),
        D("capitaine", "surprise", "Vous ? Vous servez le duché ?"),
        A("neutre", "Je sers une enfant qui sera votre duchesse. Le Gouverneur pense que c'est la même chose que le servir lui. Pour l'instant, il a raison.")
      ] },
      { t: "« Vous servez l'ordre. C'est ce que vous avez toujours servi. »", tag: "L'ordre", effets: { colonie: 2, rel: { capitaine: -1 }, traits: { discipline: 1 } }, suite: [
        A("neutre", "Vous servez l'ordre, capitaine. C'est ce que vous avez toujours servi : sous Reyon, sous le Duc, maintenant sous nous. Ce n'est pas une honte. C'est un métier."),
        D("capitaine", "colere", "Sous Reyon, je n'avais pas de barrières à lever pour les miens."),
        A("neutre", "Sous Reyon, vous n'aviez pas de miens. Vous aviez des contribuables.")
      ] }
    ]),
    SORT("capitaine"),
    ALLER("c8_garnison")
  ]);

  LC.scene("c8_karl_prive", { acte: 35, lieu: "baraque-garnison", nomLieu: "La baraque de la garnison, après le conseil", tenue: "colonie", garde: "faible", presents: ["karl:neutre"] }, [
    N("Karl la retient à la sortie du conseil, et l'emmène à la baraque. Il sort une bouteille de schnaps et deux verres. Il n'a jamais fait ça. Il en remplit un. Il pousse l'autre vers elle, vide, et attend."),
    D("karl", "neutre", "Vous étiez à Romen. Vahl était à Romen. Le Gouverneur était à Romen. Et ici, le capitaine a compté les barrières, la Duchesse a compté les années, et la petite a compté les flacons du dispensaire. Tout le monde compte, Stein. C'est une épidémie."),
    D("karl", "neutre", "Moi aussi, je compte. Je compte les gens qui prennent le thé chez Vahl. Ils sont de plus en plus nombreux. Des officiers. Des ingénieurs du pétrole. Des types de l'intendance. Ils ne complotent pas. Ils prennent le thé. Et ils parlent de « l'après ». L'après le passage."),
    SI(e => d(e).vahlThe || d(e).vahlFranc || d(e).alexVahlSeule, [D("karl", "neutre", "Vous y êtes allée aussi. Ne niez pas, ça m'ennuierait. Je ne vous reproche rien. Le thé n'est pas encore interdit.")]),
    D("karl", "neutre", "Je vous l'ai demandé à la frontière de Reyon. Je vous le redemande avec un verre. De quel côté vous réveillerez-vous, le jour où il faudra choisir ?"),
    CHOIX([
      { t: "Remplir son verre. Trinquer. « Du côté du Gouverneur, Oberleutnant. »", tag: "Gouverneur", effets: { colonie: 3, rel: { karl: 2 }, drapeaux: { penchant8: "gouverneur" } }, suite: [
        N("Elle se sert. Ils trinquent. Le schnaps est mauvais, très fort, et Karl le boit comme de l'eau."),
        A("neutre", "Du côté du Gouverneur, Oberleutnant."),
        D("karl", "joie", "Bien. C'est le bon côté. C'est le côté qui a les chars. Les gens du thé n'ont que des théières."),
        P("Je l'ai dit. Je ne sais pas si je le pense. Je sais que c'est ce qu'il fallait dire, ce soir, dans cette baraque, avec ce schnaps.")
      ] },
      { t: "Laisser le verre vide. « Du côté où elle survit. Je vous l'ai déjà dit. »", tag: "Elle", effets: { colonie: -2, rel: { karl: -1 }, drapeaux: { penchant8: "elle" } }, suite: [
        A("neutre", "Du côté où elle survit, Oberleutnant. Je vous l'ai déjà dit. Ça n'a pas changé."),
        D("karl", "neutre", "Non. Ça n'a pas changé. C'est bien ce qui m'inquiète. Les gens changent, Stein. Vous, vous vous enfoncez."),
        N("Il remplit son propre verre une deuxième fois. Il le boit. Il range la bouteille, et le verre vide d'Adelheid avec.")
      ] },
      { t: "Se servir. Ne pas répondre. « Et vous, Oberleutnant ? »", tag: "Retourner", effets: { traits: { lucidite: 2 }, drapeaux: { penchant8: "question" } }, suite: [
        N("Elle se sert. Elle ne boit pas."),
        A("neutre", "Et vous, Oberleutnant ? Vous saurez où vous êtes. Vous l'avez dit l'automne dernier. Où ?"),
        N("Karl la regarde longtemps, avec son œil unique. Pour la première fois, il ne sourit pas, il ne se moque pas, il ne s'ennuie pas."),
        D("karl", "neutre", "Là où il y aura de la logique, Stein. Je l'ai toujours dit. Je suis fidèle à la logique. Si un jour la logique prend le thé chez Vahl… je prendrai le thé. Ça ne me plaira pas. Je le prendrai quand même."),
        P("Les hommes sans cœur comprennent la logique. Ils comprennent aussi quand elle change. Vahl l'avait dit. Karl vient de le confirmer, avec du schnaps.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c8_barriere")
  ]);

  LC.scene("c8_barriere", { acte: 35, lieu: "route-controle", nomLieu: "Le pont du moulin, à l'aube", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Trois jours plus tard, à l'aube, la barrière du pont du moulin brûle."),
    N("Personne n'a rien vu. Les deux soldats de garde ont été retrouvés ligotés dans la guérite, bâillonnés avec leurs propres mouchoirs, vivants. Sur le poteau calciné, quelqu'un a cloué un morceau de bois avec trois mots gravés au couteau, en langue d'Argoos : « Ni Reyon, ni vous. »"),
    ENTRE("karl", "colereFroide"),
    D("karl", "colereFroide", "Les ordres du Gouverneur, pour ce genre de cas, sont clairs. Le village le plus proche fournit dix otages. Ils sont gardés jusqu'à ce qu'on livre les coupables. Si on ne les livre pas en une semaine…"),
    N("Il n'a pas besoin de finir."),
    ENTRE("alexandra", "colere"),
    D("alexandra", "colere", "Personne n'est mort ! Ils ont ligoté vos soldats, ils ne les ont pas tués ! Ils auraient pu !"),
    D("karl", "neutre", "C'est précisément pour ça, madame. La prochaine fois, ils pourraient. On arrête les choses quand elles sont petites."),
    P("Dix otages. Le village du moulin. Le vieil homme au grain y habite peut-être. La petite fille du dispensaire, peut-être. Les ordres sont clairs. Karl attend que je les répète, ou que je les contredise."),
    CHOIX([
      { t: "Appliquer les ordres. Dix otages.", tag: "Les ordres", effets: { colonie: 5, alexandra: -5, traits: { discipline: 2 }, drapeaux: { otagesMoulin: true } }, suite: [
        A("neutre", "Les ordres sont les ordres, madame. Dix otages. Une semaine. Ils seront bien traités. Personne ne mourra si les coupables se livrent."),
        D("alexandra", "larmes", "Tu sais qu'ils ne se livreront pas."),
        A("neutre", "Je sais qu'ils y penseront, chaque nuit, pendant une semaine. Et qu'ils ne brûleront plus de barrières."),
        N("Les coupables se livrent le sixième jour. Deux garçons de dix-sept ans. Le recensement avait leurs noms ; il avait aussi leurs âges exacts. On ne les fusille pas : le Gouverneur les envoie au chantier pétrolier, pour trois ans. Les otages rentrent chez eux. Personne au village ne salue plus la préceptrice en noir.")
      ] },
      { t: "Proposer à Karl de trouver les coupables autrement. Sans otages. En trois jours.", tag: "Enquêter", effets: { colonie: 2, traits: { lucidite: 2 }, alexandra: 1, drapeaux: { enqueteMoulin: true } }, suite: [
        A("neutre", "Oberleutnant. Donnez-moi trois jours. Sans otages. Je vous trouve les coupables. Si j'échoue, vous appliquerez les ordres, et je les appliquerai avec vous."),
        D("karl", "exaspere", "Trois jours. Et comment, sans otages ?"),
        A("neutre", "Avec le recensement. Celui que j'ai fait faire en premier. Il dit qui habite à moins d'une heure du pont, qui a l'âge de courir la nuit, et qui a un frère, un père ou un fils mort sous Reyon. Ça fait très peu de noms."),
        N("Ça fait quatre noms. Le deuxième jour, elle en raye deux. Le troisième jour, les deux autres sont au château, devant le capitaine, et ils ne nient pas."),
        SI(e => d(e).priorite === "recensement", [P("Le recensement. Je l'ai choisi pour savoir qui ils sont. Je ne savais pas que ce serait pour ça. Si, je le savais.")]),
        D("karl", "neutre", "…Joli. Vraiment joli. Le Gouverneur va adorer. Vahl aussi. Pour des raisons opposées.")
      ] },
      { t: "Laisser Alexandra décider. C'est son duché, ce sont ses gens.", tag: "Alexandra", effets: { alexandra: 3, colonie: -3, soupcons: 3, drapeaux: { alexMoulin: true } }, suite: [
        A("neutre", "Oberleutnant. Le duché est sous protection, pas sous administration. Pour les affaires de justice, c'est la souveraine qui décide. Madame ?"),
        N("Karl la regarde comme on regarde quelqu'un qui vient de faire un pas dans le vide. Alexandra, elle, ne regarde personne. Elle regarde le morceau de bois calciné. « Ni Reyon, ni vous. »"),
        D("alexandra", "determination", "Pas d'otages. Je ferai annoncer, dans tous les villages, que les coupables seront jugés par moi, au château, et pas par la Colonie. Qu'ils ont une semaine pour venir. Et que s'ils ne viennent pas, c'est moi qui irai les chercher."),
        D("karl", "colereFroide", "Le Gouverneur…"),
        D("alexandra", "determination", "Le Gouverneur m'a appris qu'on ne refuse pas une offre de vainqueur. Je suis chez moi, Oberleutnant. Ici, le vainqueur, c'est moi."),
        N("Les deux garçons viennent le cinquième jour. Ils s'agenouillent devant elle, dans la grande salle. Elle les condamne à reconstruire la barrière de leurs mains, et à la garder un mois, avec les soldats de la Colonie, côte à côte. Karl trouve ça grotesque. Le village trouve ça juste."),
        P("Elle a pris une décision que ni la Colonie ni Germie n'auraient prise. Le Gouverneur l'apprendra demain. Il dira « intéressant ». Il dit ça de plus en plus souvent.")
      ] }
    ]),
    SORT("karl"), SORT("alexandra"),
    ALLER("c8_saint_jean")
  ]);

})();
