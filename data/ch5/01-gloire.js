/* Chapitre V — Les trois piliers. Acte 20, gloire éphémère : la bataille du capitaine, le défilé, le banquet. */
(function () {
  const LC = window.LA_COLONIE;
  const d = e => e.drapeaux;
  const appel = e => d(e).appelleAdel ? "Adel" : d(e).appelleAdelheid ? "Adelheid" : "mademoiselle Stein";
  const Appel = e => { const a = appel(e); return a[0].toUpperCase() + a.slice(1); };
  const blessee = e => d(e).blessure === 'mutilee' || d(e).blessure === 'grave';
  const sabote = e => !!d(e).sabotageCapitaine;
  LC.c5 = { d, appel, Appel, blessee, sabote };

  LC.scene("c5_depart", { debutChapitre: 5, acte: 20, titre: "Gloire éphémère", carte: ["Chapitre V", "Les trois piliers"], lieu: "cour", nomLieu: "La cour d'armes, à l'aube", tenue: "colonie", garde: "forte", presents: ["duc:inquiet", "karl:neutre", "capitaine:determination"] }, [
    EFFETS({ soupcons: -8 }),
    N("Deux semaines. Le capitaine n'en a pas perdu une heure."),
    N("Dans la cour d'armes, il prépare ses hommes. À peine une centaine de chevaliers : les autres restent affectés à la défense du château. Cent hommes, c'est un nombre respectable. Comparé aux anciens effectifs du duché, c'est la marque flagrante du déclin."),
    N("Ils vont combattre des déserteurs de métier, retranchés depuis des semaines dans un village pillé puis fortifié. Leur seul avantage : la cavalerie lourde."),
    SI(e => sabote(e), [P("Ils ne savent pas que les déserteurs savent déjà par où ils passeront. Moi, si.", "triste")]),
    N("Le Duc, désormais habitué à voir sa fille mêlée aux affaires du duché, se tourne vers son sénéchal."),
    D("duc", "neutre", "Karl, vous nous accompagnez ? L'expérience serait instructive pour Alexandra."),
    D("karl", "exaspere", "Si vous voulez y aller, faites donc. Mais sans moi. Cette bataille ne m'intéresse pas. Je préfère organiser la suite ici."),
    D("duc", "inquiet", "Qui gardera ma fille, alors ?"),
    A("neutre", "Il me semble évident que…"),
    ENTRE("alexandra", "determination"),
    D("alexandra", "determination", e => "Je peux le faire sans " + (appel(e) === "mademoiselle Stein" ? "mademoiselle Stein" : appel(e)) + " ni Karl, père ! Un chevalier suffit pour me protéger. Je ne participe pas, j'observe."),
    D("duc", "inquiet", "Ma chérie, c'est dangereux. Les batailles sont imprévisibles."),
    D("alexandra", "neutre", e => "Mais tu voulais que j'apprenne ! Et " + appel(e) + " dit toujours qu'il faut voir les choses par soi-même pour les comprendre."),
    A("neutre", "La petite duchesse a raison. L'observation directe vaut tous les livres de stratégie."),
    D("duc", "inquiet", "Et si quelque chose tourne mal ?"),
    D("alexandra", "moue", "Père, j'ai quatorze ans, pas six. Je sais rester en retrait et suivre les ordres quand il le faut."),
    D("karl", "rireMoqueur", "Laissez-la donc y aller. Ça lui forgera le caractère. Et si elle se fait tuer… eh bien…"),
    N("Le silence qui suit est glacial."),
    CHOIX([
      { t: "« L'Oberleutnant plaisante, évidemment. ABSOLUMENT rien n'arrivera à la jeune duchesse. »", tag: "Sécheresse", effets: { rel: { duc: 1 } }, suite: [
        N("Adelheid fusille Karl du regard."),
        A("colere", "L'Oberleutnant plaisante, évidemment. ABSOLUMENT rien n'arrivera à la jeune duchesse."),
        D("karl", "rireMoqueur", "Évidemment.")
      ] },
      { t: "En allemand, très bas : « Encore un mot, et le Gouverneur saura que vous la croyez remplaçable. »", tag: "Menace", effets: { rel: { karl: -2, duc: 1 }, colonie: -1, drapeaux: { menaceKarl: true } }, suite: [
        N("Elle se penche vers lui. Elle parle en allemand, assez bas pour que personne d'autre n'entende."),
        A("colere", "Encore un mot, Oberleutnant, et le Gouverneur saura que vous considérez sa pièce maîtresse comme remplaçable."),
        D("karl", "sourireCruel", "Vous ? Un rapport sur moi ? …Vous avez pris du poil, Stein. Ou de l'attachement. On verra lequel."),
        P("Il l'écrira. Avec le mot « attachement » souligné.")
      ] },
      { t: "Ne rien dire. Le regarder, simplement, jusqu'à ce qu'il détourne l'œil.", tag: "Regard", effets: { traits: { discipline: 1 } }, suite: [
        N("Adelheid ne dit rien. Elle regarde Karl. Longtemps. Il finit par hausser les épaules et regarder ailleurs."),
        D("karl", "exaspere", "On ne peut plus plaisanter, dans ce château.")
      ] }
    ]),
    N("Le Duc finit par céder."),
    D("duc", "fatigue", "Soit. Mais tu restes avec le capitaine, loin du combat. Au moindre danger, tu te retires."),
    SORT("duc"), SORT("karl"), SORT("capitaine"),
    N("Le soir, Alexandra prépare ses affaires comme pour un voyage. Elle vient montrer sa cape et ses bottes à sa préceptrice. Elle ne demande pas si elle doit venir. Elle ne veut pas qu'elle vienne. C'est la première fois."),
    D("alexandra", "joie", "Je te raconterai tout. Tout ce que j'aurai compris toute seule."),
    SORT("alexandra"),
    P("Toute seule. Avec cent chevaliers et des arbalétriers de métier en face."),
    CHOIX([
      { t: "Rester au château. Elle doit apprendre sans toi.", tag: "Confiance", effets: { alexandra: 2, traits: { empathie: 1 }, drapeaux: { batailleAdel: "chateau" } }, suite: [
        P("Elle doit apprendre sans moi. Un jour, elle n'aura plus que ce qu'elle aura appris sans moi."),
        ALLER("c5_bataille_alex")
      ] },
      { t: "La suivre en secret. Le fusil de Karl, un cheval, une crête au-dessus du champ.", tag: "Ombre", effets: { soupcons: 2, traits: { discipline: 1 }, drapeaux: { batailleAdel: "suivie" } }, suite: [
        N("Elle va trouver Karl dans son cabinet. Elle n'a pas besoin d'expliquer."),
        ENTRE("karl", "rireMoqueur"),
        D("karl", "rireMoqueur", "Le fusil ? Prenez. Il y a une lunette. Ne la rayez pas, elle vient de Thuringe."),
        D("karl", "neutre", "Et Stein : si vous tirez, qu'on ne vous voie pas. Ces gens sont en train de se prouver qu'ils peuvent vivre sans nous. Laissez-les se le prouver, ça les rendra moins méfiants."),
        SORT("karl"),
        ALLER("c5_bataille_adel")
      ] }
    ])
  ]);

  LC.scene("c5_bataille_alex", { acte: 20, lieu: "colline-bataille", nomLieu: "Le village fortifié, vu de la hauteur", adel: false, garde: "aucune", presents: ["capitaine:determination", "alexandra:neutre"] }, [
    N("L'aube se lève pâle quand la colonne quitte le château. Alexandra chevauche aux côtés du capitaine. Sans Adelheid, sans Karl."),
    N("Pour la première fois de sa vie, elle est seule parmi les soldats du duché, sans ses tuteurs de la Colonie. Cette liberté l'inquiète autant qu'elle l'exalte."),
    N("Elle se demande si elle est capable de comprendre ce qui va se passer sans leurs explications. Et si elle rate quelque chose d'important."),
    N("Le village fortifié apparaît vers midi, perché sur une colline. Palissades de fortune, fossés creusés, positions de tir aménagées. Elle compte une trentaine d'hommes visibles. Elle devine les autres."),
    D("alexandra", "neutre", "Ils sont moins nombreux que nous."),
    D("capitaine", "severe", "Mais ils sont retranchés, jeune duchesse. Et ce sont des vétérans, comme nous."),
    N("La bataille commence par une charge de cavalerie. Alexandra, sur une hauteur en retrait avec une escorte réduite, regarde les chevaliers galoper vers les palissades."),
    N("Ce n'est pas comme dans les leçons. Dans les livres de sa préceptrice, tout paraissait ordonné, lisible."),
    EFFET("secousse"),
    N("Le choc est brutal. Des chevaux s'empalent sur des pieux cachés, leurs cavaliers projetés au sol. Les arbalétriers tirent depuis des angles morts que les éclaireurs n'ont pas repérés."),
    N("Un chevalier qu'elle connaît s'effondre, un carreau dans la gorge. Elle le connaît : il lui faisait des grimaces dans la cour quand elle avait sept ans."),
    D("alexandra", "peur", "Mon Dieu…"),
    N("La deuxième charge est mieux coordonnée. Le capitaine a divisé ses forces, il attaque sur deux flancs. Cette fois, les chevaliers percent."),
    N("Alexandra se demande pourquoi il garde des réserves. Il pourrait tout envoyer, finir plus vite. Puis elle comprend : des déserteurs surgissent d'embuscades, pour prendre les assaillants à revers. Les réserves les interceptent juste à temps."),
    N("Il avait prévu. Il avait anticipé leur piège."),
    SI(sabote, [
      N("Mais l'ennemi aussi avait prévu. Trop bien. Une troisième embuscade sort du bois, exactement sur la route que le capitaine avait choisie pour ses réserves. Comme si quelqu'un la leur avait dite."),
      N("Une dizaine de déserteurs remontent vers la hauteur. Vers elle."),
      ENTRE("chevalier", "colere"),
      D("chevalier", "colereCri", "Jeune duchesse, derrière moi !"),
      ENTRE("deserteur", "colere"),
      EFFET("mort:chevalier"),
      N("Le chevalier de son escorte prend une hache dans la nuque. Son sang gicle sur le cou du cheval d'Alexandra, sur ses gants, sur sa joue."),
      SORT("chevalier"),
      N("La réserve du capitaine arrive au galop. Les déserteurs tombent un à un. Le dernier lâche sa hache à trois pas d'elle."),
      SORT("deserteur"),
      EFFETS({ drapeaux: { alexVuMort: true, pertesBataille: 40 } }),
      N("Alexandra ne crie pas. Elle essuie sa joue avec sa manche. Elle regarde la manche.")
    ], [
      EFFETS({ drapeaux: { pertesBataille: 25 } })
    ]),
    N("Le combat dure depuis deux heures quand la résistance ennemie se brise. Les survivants, une dizaine, jettent leurs armes."),
    N("Elle regarde les corps éparpillés, les blessés qui gémissent, le sang qui rougit la terre. Elle a la gorge serrée et les mains qui tremblent."),
    N("Le capitaine revient vers elle, l'armure cabossée, du sang sur l'épée. Et un grand sourire aux lèvres, au milieu de chevaliers en joie."),
    D("capitaine", "joie", "C'est fini, jeune duchesse. Nous avons gagné !"),
    D("alexandra", "triste", "À quel prix ?"),
    D("capitaine", "surprise", "Le prix de la victoire, jeune duchesse. Toujours le même. C'est une excellente journée pour le duché !"),
    N("Sur le chemin du retour, Alexandra reste silencieuse. Elle pense aux mots de sa préceptrice, à ceux de Karl."),
    N("Ils ont raison, finit-elle par conclure. La guerre est nécessaire. Mais elle est horrible."),
    N("Le pouvoir se paie toujours en sang. Ceux qui gouvernent portent le poids de chaque mort qu'ils ordonnent. Elle n'est pas sûre d'être prête pour ça. Elle sait seulement qu'elle n'a plus le droit de l'ignorer."),
    ALLER("c5_defile")
  ]);

  LC.scene("c5_bataille_adel", { acte: 20, lieu: "colline-bataille", nomLieu: "La crête, au-dessus du village fortifié", tenue: "colonie", garde: "aucune", presents: [],
    echecs: {} }, [
    N("Elle part avant l'aube, par la poterne du verger, en noir, le fusil de Karl roulé dans une couverture. Elle suit la colonne à une demi-lieue, par les bois."),
    N("Vers midi, elle s'allonge sur une crête boisée, à l'est du village fortifié. Huit cents pas. Assez loin pour qu'on ne l'entende pas. Assez près pour tout voir à la lunette."),
    SI(blessee, [P("La main gauche tient mal le garde-main. Je cale le fusil sur une racine. Ça ira.")]),
    N("Elle trouve Alexandra en premier. Sur une hauteur en retrait, à cheval, avec une escorte réduite. Droite sur sa selle. Elle regarde tout."),
    P("Elle compte les hommes visibles. Je le vois à ses lèvres. Une trentaine. Elle devine les autres. Bien."),
    N("La première charge part. Les chevaux s'empalent sur des pieux cachés. Les arbalétriers tirent depuis des angles morts, dans les ruines d'une grange, à droite de la palissade. Des chevaliers tombent."),
    EFFET("secousse"),
    P("Quatre arbalétriers dans la grange. Personne ne les voit d'en bas. Moi, si. Quatre balles."),
    CHOIX([
      { t: "Tirer. Quatre arbalétriers, quatre balles.", tag: "Tir", effets: { soupcons: 5, alexandra: 1, rel: { capitaine: 1 }, drapeaux: { adelTire: true, pertesBataille: 15 } }, suite: [
        N("Elle règle la lunette. Elle respire. Elle tire."),
        EFFET("tir"),
        N("Le premier arbalétrier bascule par-dessus le muret. Le deuxième se retourne, ne comprend pas. Le troisième comprend, trop tard. Le quatrième s'enfuit. Elle le laisse fuir : il racontera aux autres qu'un démon tire depuis le ciel."),
        N("En bas, dans le vacarme, personne n'a entendu. Un écuyer, peut-être, a vu un éclair sur la crête. Il le racontera. On ne le croira pas."),
        P("Dix chevaliers qui ne mourront pas aujourd'hui. Ils ne sauront jamais pourquoi. Le capitaine croira à sa chance.")
      ] },
      { t: "Observer. C'est leur victoire, ou leur défaite. Pas la tienne.", tag: "Retenue", effets: { colonie: 1, traits: { discipline: 1 }, drapeaux: { pertesBataille: 25 } }, suite: [
        N("Elle ne tire pas. Elle regarde les chevaliers tomber, un à un, sous les carreaux de la grange."),
        P("Karl a raison : qu'ils se prouvent qu'ils peuvent vivre sans nous. Ça leur coûtera dix hommes. Ça leur rapportera la confiance. C'est un prix qu'ils peuvent payer.")
      ] },
      { t: "Descendre prévenir le capitaine de la seconde embuscade, dans le bois.", tag: "Avertir", effets: { soupcons: 4, rel: { capitaine: -2 }, drapeaux: { adelVue: true, pertesBataille: 25 } }, suite: [
        N("Elle descend la crête au galop, contourne le champ par le bois, et surgit derrière la réserve du capitaine, en noir, le fusil en bandoulière."),
        A("neutre", "Capitaine. Le bois, à gauche. Une vingtaine d'hommes, ils attendent votre deuxième charge pour vous prendre à revers."),
        D("capitaine", "colere", "Je le sais, mademoiselle Stein. C'est pour ça que j'ai une réserve. Et c'est pour ça qu'elle est ici, et pas là-bas."),
        D("capitaine", "colereFroide", "Qu'est-ce que vous faites sur mon champ de bataille ?"),
        P("Il avait prévu. Je ne lui ai rien appris. Je lui ai seulement montré que la conseillère spéciale le suit avec un fusil."),
        N("Les chevaliers de la réserve la regardent. Personne ne dit rien. Tout le monde s'en souviendra.")
      ] }
    ]),
    N("La deuxième charge part sur deux flancs. Les chevaliers percent. Les déserteurs du bois sortent pour prendre les assaillants à revers ; les réserves du capitaine les attendent."),
    SI(sabote, [
      N("Mais une troisième embuscade sort du bois de l'est. Exactement sur la route qu'Adelheid a fait passer aux déserteurs par un colporteur, il y a dix jours. Une dizaine d'hommes. Ils remontent vers la hauteur. Vers Alexandra."),
      P("Ma route. Mon embuscade. Et elle est au bout."),
      CHOIX([
        { t: "Tirer. Tous. Peu importe qui voit.", tag: "Sauver", effets: { soupcons: 7, alexandra: 2, drapeaux: { sauveeCrete: true, pertesBataille: 30 } }, suite: [
          EFFET("tir"),
          N("Elle tire jusqu'à vider le chargeur. Recharge. Tire encore. Les déserteurs tombent dans l'herbe haute, l'un après l'autre, à cinquante pas de l'escorte, à trente, à dix."),
          ENTRE("deserteur", "colere"),
          EFFET("mort-balle:deserteur"),
          N("Le dernier arrive presque au cheval d'Alexandra. Sa tête éclate. Son sang éclabousse la jument, les bottes, la cape de l'héritière."),
          SORT("deserteur"),
          N("Alexandra se retourne vers la crête. Elle ne voit rien, que des arbres. Elle regarde longtemps."),
          P("Elle sait. Elle ne sait pas comment, mais elle sait qui."),
          EFFETS({ drapeaux: { alexVuMort: true } })
        ] },
        { t: "Ne pas se trahir. L'escorte et le capitaine suffiront.", tag: "Couverture", effets: {}, suite: [
          N("Elle ne tire pas. L'escorte d'Alexandra est de trois chevaliers. Ils se battent bien. Le premier tombe. Le deuxième. La réserve du capitaine est trop loin, occupée à revers."),
          ECHEC("Sur la hauteur", ["Le troisième chevalier tombe à son tour. Il reste une jeune fille de quatorze ans sur une jument baie, et dix hommes qui n'ont plus rien à perdre.", "Adelheid tire, enfin. Trop tard d'une seconde. Le corps d'Alexandra glisse de la selle dans l'herbe haute.", "On rapporte l'héritière au château sur une civière, sous une cape. Le Duc ne pleure pas devant ses hommes.", "Il n'y a plus de mission. Il n'y a plus rien. Une route vendue pour un baril."])
        ] }
      ])
    ]),
    N("Le combat dure deux heures. La résistance se brise. Une dizaine de survivants jettent leurs armes."),
    N("À la lunette, elle voit le capitaine revenir vers Alexandra, l'armure cabossée, le sourire aux lèvres. Elle voit l'héritière lui répondre trois mots. Elle lit sur ses lèvres : « À quel prix ? »"),
    P("C'est la bonne question. Je ne la lui ai pas apprise. Le champ la lui a apprise."),
    N("Elle redescend la crête avant que la colonne ne reparte, et rentre au château par la poterne une heure avant eux. Elle rend le fusil à Karl sans un mot. Il compte les cartouches."),
    SI(e => d(e).adelTire, [ENTRE("karl", "rireMoqueur"), D("karl", "rireMoqueur", "Quatre. Pas une de gâchée. Vous étiez toujours la meilleure au tir, au centre ? Ou c'est la petite qui vous rend précise ?"), SORT("karl")]),
    ALLER("c5_defile")
  ]);

  LC.scene("c5_defile", { acte: 20, lieu: "cour-defile", nomLieu: "La cour d'honneur, le défilé de la victoire", tenue: "colonie", garde: "forte", presents: ["karl:rireMoqueur", "ludovic:neutre"] }, [
    N("Au retour des chevaliers, le Duc ordonne que la grande porte reste ouverte toute la journée. Les cloches sonnent depuis l'aube. Des banderoles aux couleurs ducales flottent au vent, les domestiques ont sorti les plus belles tapisseries pour orner les balcons."),
    N("Le capitaine, encore marqué par la bataille, mène la procession des survivants. Derrière eux, dans des chariots décorés, les premières recettes du commerce retrouvé : sacs de grain, ballots de tissu, jarres d'huile venues des routes de l'est enfin sûres."),
    V("Le Duc", "Voici nos héros de Vermillon ! Voici ceux qui ont rendu nos terres sûres et puni nos malfaiteurs !"),
    N("Les acclamations fusent. Les paysans des camps applaudissent avec ferveur. Les artisans et les marchands sourient en calculant les profits."),
    N("Adelheid regarde depuis une fenêtre de la tour est, à côté de Karl et de Ludovic. Personne ne les a invités sur les marches. Personne ne le leur a interdit."),
    N("Dans le petit récepteur glissé à son oreille, les voix de la galerie d'honneur. Les micros sont là depuis trois ans, dans les tentures, sous les bancs."),
    V("Le comte de Malvern", "Un beau spectacle, certes. Mais regardez qui ne défile pas…"),
    V("Un baron", "Karl et cette femme Stein. Comme par hasard, ils sont absents d'une victoire qui ne leur doit rien."),
    V("Un troisième noble", "C'est justement le message de notre Duc. Il nous rappelle que nous pouvons encore nous passer de ces étrangers."),
    V("Le comte de Malvern", "Sage décision. Ces gens de la Colonie commençaient à se croire indispensables. Ce défilé leur rappelle qu'ils ne sont que des invités."),
    P("Habile. Il renforce le moral de ses fidèles, et il nous signale qu'il ne nous croit pas essentiels. Il se trompe sur un point : nous ne sommes pas des invités."),
    SI(e => d(e).adelTire, [P("« Une victoire qui ne leur doit rien. » Quatre cartouches. Quinze morts au lieu de vingt-cinq. Elle me doit dix chevaliers, cette victoire. Personne ne le saura.")]),
    D("karl", "mepris", "Ils font la fête comme s'ils avaient gagné une guerre."),
    D("ludovic", "neutre", "N'est-ce pas une victoire, Oberleutnant ?"),
    D("karl", "rireMoqueur", "Une victoire ? Ils ont vaincu une bande de déserteurs démoralisés avec des pertes évitables, et ils appellent ça un triomphe. Ils ont oublié les Targaiens. Et surtout moi."),
    D("karl", "neutre", "Regardez-les parader avec leurs sacs de grain. Ils sont assis sur une fortune en pétrole qui éclipse tout ça. Dans quelques jours, quand nos ingénieurs arriveront, ils comprendront qui détient le vrai pouvoir ici."),
    N("Ludovic ne répond pas. Il regarde la parade. Il y a, sur son visage, quelque chose qui ressemble à de la satisfaction : son peuple d'adoption qui célèbre."),
    CHOIX([
      { t: "« Laissez-les. Une victoire qu'on croit sienne rend docile, Oberleutnant. »", tag: "Calcul", effets: { colonie: 2, rel: { karl: 1 } }, suite: [
        A("neutre", "Laissez-les, Oberleutnant. Un peuple qui croit sa victoire à lui est un peuple qui dort bien. Les gens qui dorment bien signent sans lire."),
        D("karl", "joie", "Ha. La petite vous a rendue cynique, Stein. Ou c'était déjà là ?")
      ] },
      { t: "« Ludovic. Vous êtes content pour eux ? »", tag: "Ludovic", effets: { traits: { empathie: 1 }, rel: { karl: -1 }, drapeaux: { ludovicConfie: true } }, suite: [
        A("neutre", "Ludovic. Vous êtes content pour eux ?"),
        N("Ludovic regarde Karl avant de répondre. Karl hausse les épaules : réponds, qu'est-ce que ça change."),
        D("ludovic", "triste", "À Bois-Vert, on n'a jamais eu de défilé, mademoiselle. On n'a pas eu le temps. Oui. Je suis content pour eux."),
        P("Il n'a pas eu de défilé. Il a eu nous.")
      ] },
      { t: "Se taire. Écouter la galerie. Retenir chaque nom.", tag: "Renseignement", effets: { traits: { lucidite: 1 }, drapeaux: { listeMalvern: true } }, suite: [
        N("Adelheid ne répond pas à Karl. Elle écoute la galerie jusqu'au bout. Malvern. Le baron de Sorel. Le vieux conseiller. Trois autres, dont un qu'elle n'attendait pas."),
        P("Une liste. Elle servira. Je ne sais pas encore à quoi. Les listes servent toujours.")
      ] }
    ]),
    N("Dans la cour, le Duc serre la main du capitaine devant la foule."),
    V("Le Duc", "Capitaine, vous avez prouvé aujourd'hui que les hommes de ce duché valent toutes les armées étrangères !"),
    V("Le capitaine", "Monseigneur, c'est l'honneur de servir sous votre bannière qui nous a donné la force !"),
    N("Dans le récepteur, une autre voix. Plus jeune. Alexandra, à côté de sa mère."),
    V("Alexandra", e => "Maman, pourquoi " + appel(e) + " et Karl ne sont pas là ? Ils font partie du conseil, maintenant…"),
    V("La Duchesse", "Parce que cette victoire ne leur appartient pas, ma chérie. Ils nous aident, oui. Mais ils ne sont pas nous. Ton père veut que chacun se souvienne de cette différence. Souviens-t'en, ma fille. Et profite."),
    SORT("karl"), SORT("ludovic"),
    ALLER("c5_banquet")
  ]);

  LC.scene("c5_banquet", { acte: 20, lieu: "salle-a-manger", nomLieu: "La salle du banquet, le soir", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le soir, la fête continue dans la salle du banquet. Les chevaliers racontent leurs exploits, les nobles trinquent à la santé du Duc, les musiciens jouent des airs martiaux."),
    N("Personne n'a invité la conseillère spéciale. Le Duc ne lui a pas interdit de venir."),
    CHOIX([
      { t: "Y aller. En uniforme. S'asseoir au bout de la table d'honneur.", tag: "Présence", effets: { rel: { duc: -2 }, alexandra: 2, soupcons: 2, colonie: 2, drapeaux: { banquetIntruse: true } }, suite: [
        N("Elle entre au milieu d'un récit de bataille. En noir. Le conteur s'arrête au milieu d'une phrase. Les musiciens ratent une mesure."),
        N("Elle traverse la salle, s'incline devant le Duc, et s'assied au bout de la table d'honneur, sur la seule chaise libre. Celle qu'on avait laissée pour un mort."),
        ENTRE("duc", "colereFroide"),
        D("duc", "colereFroide", "Mademoiselle Stein. Je ne vous attendais pas."),
        A("neutre", "Monseigneur ne me l'avait pas interdit. J'ai voulu honorer vos chevaliers."),
        N("Le comte de Malvern se lève, verre en main, sans la quitter des yeux."),
        ENTRE("malvern", "mepris"),
        D("malvern", "mepris", "À notre Duc, qui sait honorer les hommes de valeur ! À nos chevaliers, qui prouvent que l'acier du duché vaut tous les conseils étrangers !"),
        N("Les acclamations fusent. Tout le monde boit en la regardant."),
        N("Elle lève son verre avec eux. Elle boit. Elle sourit au comte."),
        ENTRE("alexandra", "joie"),
        N("Au milieu de la table, Alexandra la regarde avec un sourire qu'elle ne cache pas. Elle a l'air soulagée. Elle a l'air fière d'elle, aussi, et de personne d'autre."),
        P("J'ai gâché le message du Duc. Il s'en souviendra. Malvern aussi. Elle, elle se souviendra que je suis venue."),
        SORT("malvern"), SORT("duc"), SORT("alexandra")
      ] },
      { t: "Rester dans sa chambre. Écouter par les micros.", tag: "Écoute", effets: { traits: { lucidite: 1 }, rel: { duc: 1 } }, suite: [
        N("Elle reste dans sa chambre, le récepteur à l'oreille. La salle du banquet est la mieux équipée du château : trois micros dans les tentures, un sous la table d'honneur."),
        V("Alexandra", e => "Père. " + appel(e) + " va-t-elle se vexer de ne pas être ici ?"),
        V("Le Duc", "Ma fille, il faut savoir montrer sa gratitude, mais aussi rappeler sa souveraineté. Mademoiselle Stein et Karl sont nos conseillers, pas nos seigneurs. Et si cela peut te rassurer, je ne leur ai pas interdit de venir."),
        V("Alexandra", "C'est de la politique ?"),
        V("Le Duc", "Tout est politique, ma chérie. Même un banquet. Surtout un banquet."),
        V("Le comte de Malvern", "À notre Duc, qui sait honorer les hommes de valeur ! À nos chevaliers, qui prouvent que l'acier du duché vaut tous les conseils étrangers !"),
        P("Ils célèbrent l'apparence, pas l'indépendance. Voilà ce que je lui dirais. Elle le pense peut-être déjà.")
      ] },
      { t: "Faire porter un billet à Alexandra : « Profitez-en. Vous l'avez vue de près. »", tag: "Billet", effets: { alexandra: 3, rel: { duchesse: -1 }, traits: { empathie: 1 } }, suite: [
        N("Elle écrit trois mots sur un billet plié, et le confie à une servante pour l'héritière. Pas de signature. Il n'en faut pas."),
        N("Dans le récepteur, au milieu du bruit, un froissement de papier. Puis la voix de la Duchesse, bas."),
        V("La Duchesse", "Qui t'écrit, à table ?"),
        V("Alexandra", "Personne, maman."),
        N("Un silence. Puis Alexandra rit, d'un rire clair, au milieu d'un récit de bataille qui n'avait rien de drôle."),
        P("Elle a gardé le billet. Elle l'a mis dans sa manche. Je l'entends au froissement quand elle lève son verre.")
      ] }
    ]),
    ALLER("c5_rapport")
  ]);
})();
