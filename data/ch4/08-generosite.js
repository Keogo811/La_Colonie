/* Chapitre IV — Acte 19, la générosité étrangère. Les camps, les Targaiens, le pétrole, la conseillère, les deux semaines du capitaine. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, role, blessee, lotharLa, appel, Appel } = LC.c4;

  LC.scene("c4_retour", { tenue: "colonie", acte: 19, titre: "La générosité étrangère", lieu: "cour", nomLieu: "Cour d'honneur, le retour", garde: "forte", presents: ["duc:inquiet", "duchesse:inquiet"] }, [
    N("Le retour de l'expédition surprend le Duc par sa rapidité. En un seul jour, Karl et la préceptrice ont vidé le sud de ses habitants."),
    N("Mais ce qui l'inquiète davantage, c'est sa fille."),
    ENTRE("alexandra", "fatigue"),
    N("Alexandra est revenue silencieuse, le regard fixe. Elle descend du cheval sans aide. Elle a encore les pieds nus, noirs, entaillés. Elle passe devant ses parents sans s'arrêter."),
    D("duchesse", "inquiet", "Sophie ? Ma chérie ?"),
    D("alexandra", "neutre", "Oui, maman."),
    D("duchesse", "triste", "Tu as faim ? Tu veux un bain ?"),
    D("alexandra", "neutre", "Non. Oui. Je ne sais pas."),
    SORT("alexandra"),
    N("Le Duc se tourne vers la préceptrice. Elle porte encore l'uniforme noir. Il le regarde comme s'il le voyait pour la première fois, ce qui est le cas."),
    D("duc", "colere", "Qu'avez-vous fait à ma fille ?"),
    CHOIX([
      { t: "« Je lui ai montré ce que coûte une décision, monseigneur. Celle que vous avez prise. »", tag: "Franchise", effets: { rel: { duc: -2 }, traits: { lucidite: 1 }, colonie: 1 }, suite: [
        A("neutre", "Je lui ai montré ce que coûte une décision, monseigneur. La vôtre. Elle était au conseil quand vous l'avez prise."),
        N("Le Duc ouvre la bouche. Il la referme. Il n'a pas de réponse, et il le sait."),
        D("duc", "fatigue", "…Et ne portez plus cet uniforme devant ma femme, mademoiselle Stein. Elle a assez peur comme ça.")
      ] },
      { t: "« Rien. C'est Karl. Elle a vu Karl travailler. »", tag: "Accuser Karl", effets: { rel: { duc: 2, karl: -2 }, colonie: -2, soupcons: -1 }, suite: [
        A("neutre", "Rien, monseigneur. Elle a vu l'Oberleutnant travailler. J'ai essayé de la tenir à l'écart. Pas assez."),
        D("duc", "colere", "Cet homme…"),
        A("neutre", "Cet homme a vidé le sud en un jour. Les Targaiens n'ont rien brûlé. C'est ce que vous lui aviez demandé."),
        P("Je me suis lavé les mains dans le dos de Karl. Il le saura. Il ne m'en voudra même pas : c'est ce qu'il aurait fait.")
      ] },
      { t: "« Elle a donné son premier ordre. Les chevaliers lui ont obéi. Soyez fier d'elle. »", tag: "Fierté", si: e => !!d(e).vieuxACheval, effets: { rel: { duc: 3 }, alexandra: 2 }, suite: [
        A("neutre", "Elle a donné son premier ordre, monseigneur. Cette nuit, sur la route. Les vieillards en croupe. Vos chevaliers lui ont obéi sans discuter."),
        D("duc", "surprise", "…Mes chevaliers ? À elle ?"),
        A("neutre", "Et Karl n'a rien pu dire. Elle a été plus duchesse en une nuit que bien des ducs en une vie."),
        N("Le Duc reste longtemps dans la cour après qu'elle est partie. Il regarde la fenêtre de sa fille.")
      ] }
    ]),
    SORT("duchesse"),
    SORT("duc"),
    N("Le soir, Alexandra ne vient pas à la leçon. Elle ne vient pas le lendemain non plus. Le troisième jour, elle frappe à la porte, comme avant. Elle ne demande pas de promenade."),
    ALLER("c4_camps")
  ]);

  LC.scene("c4_camps", { tenue: "colonie", acte: 19, lieu: "camp-refugies", nomLieu: "Les camps, sous les murs", garde: "forte", presents: ["duc:neutre", "karl:mepris"] }, [
    N("Les déportés doivent survivre jusqu'à la fin de l'hiver pour retourner au sud. Le duché, la trésorerie vide, n'offre aucune aide."),
    N("Certains trouvent refuge chez des cousins des villages du nord. Les autres, avec les moyens du bord, montent des campements autour du château. Abris de toile, huttes de branchages, feux qui fument jour et nuit."),
    D("karl", "mepris", "Ces camps sont une nuisance et un risque sanitaire, Duc. Il faut les disperser. Je sens leur odeur d'ici."),
    D("duc", "colere", "Non. Ils resteront. Ce sont mes sujets, et ils ont besoin de protection."),
    N("Pour une fois, le Duc s'oppose à son sénéchal. Puis il se tourne vers la préceptrice. Il cherche un appui. Ou un témoin."),
    CHOIX([
      { t: "Appuyer le Duc. « Ils restent. Et vos chevaliers font des rondes, pour éviter les vols. »", tag: "Loyauté", effets: { rel: { duc: 2, karl: -1 }, colonie: -1, alexandra: 1 }, suite: [
        A("neutre", "Monseigneur a raison. Ils restent. Des rondes de chevaliers autour des camps, la nuit, pour éviter les bagarres et les vols."),
        D("karl", "exaspere", "Des rondes. Pour garder des tentes. Vous perdez des hommes, Duc, et vous gagnez des poux."),
        N("Karl hausse les épaules. Il n'insiste pas. Il la regarde, en sortant, d'un œil qui compte.")
      ] },
      { t: "Appuyer Karl. « Un camp sous vos murs, c'est une épidémie en hiver. »", tag: "Rigueur", effets: { rel: { duc: -2, karl: 1 }, colonie: 2, alexandra: -2 }, suite: [
        A("neutre", "L'Oberleutnant a raison sur un point, monseigneur. Un camp sous vos murs, l'hiver, c'est une épidémie au printemps. Et elle entrera par la porte."),
        D("duc", "colere", "Alors elle entrera. Je ne chasserai pas des gens qu'on a déjà chassés une fois."),
        N("Le Duc tient bon. Karl hausse les épaules. Les camps restent. Le Duc ne regarde plus la préceptrice de la journée.")
      ] },
      { t: "« Faites-les travailler. Le canal vers le fleuve. Ils mangent, le duché boit. »", tag: "Projet", verrou: e => e.traits.lucidite >= 5 || !!d(e).corveeMoulin, raison: "Il faudrait avoir déjà fait travailler des gens contre du grain.", effets: { rel: { duc: 1, karl: 1 }, colonie: 2, alexandra: 3, traits: { lucidite: 1 }, drapeaux: { canal: true } }, suite: [
        A("neutre", "Monseigneur. Le fleuve est à deux lieues. Les champs du bas meurent de soif. Vous avez trois cents bras sous vos murs qui ne font rien."),
        A("neutre", "Un canal. Ils creusent, le château les nourrit. Au printemps, ils rentrent chez eux, et vos champs ont de l'eau."),
        D("duc", "surprise", "…Un canal. Avec quel grain ?"),
        D("karl", "neutre", "Celui que vous auriez dépensé à les enterrer après l'épidémie. Stein, c'est une bonne idée. Je déteste quand vous avez des bonnes idées."),
        N("Le Duc accepte. Le soir, Alexandra apprend la nouvelle. Elle vient dans l'étude, pour la première fois depuis le retour."),
        ENTRE("alexandra", "surprise"),
        D("alexandra", "surprise", "Le canal. C'était mon idée. Sur le chemin de ronde, l'été dernier."),
        A("neutre", "C'était votre idée. Il manquait les bras. Maintenant, il y en a."),
        D("alexandra", "triste", "Il fallait déporter trois villages pour avoir des bras."),
        P("Elle a fait le calcul. Elle fait toujours le calcul. Elle ne sait pas encore si elle doit me remercier."),
        SORT("alexandra")
      ] }
    ]),
    SORT("karl"), SORT("duc"),
    SI(e => d(e).garconSauve === "bras" || d(e).garconSauve === "ampute", [
      N("Dans le camp, un garçon de dix ans court entre les tentes avec d'autres enfants. Il a une cicatrice qui lui fait le tour du bras" + "."),
      N("Il reconnaît la préceptrice étrangère, même en noir. Il s'arrête, et il la salue comme il a vu les chevaliers le faire, la main sur le cœur."),
      SI(e => d(e).garconSauve === "ampute", [N("La main droite sur le cœur. Il n'en a plus d'autre.")]),
      P("Je l'ai sauvé il y a un an. Je l'ai chassé de chez lui il y a dix jours. Il me salue.")
    ]),
    ALLER("c4_rapports")
  ]);

  LC.scene("c4_rapports", { tenue: "colonie", acte: 19, lieu: "salle-conseil", nomLieu: "La salle du conseil, les rapports du sud", garde: "forte", presents: ["duc:inquiet", "karl:neutre", "capitaine:mefiance"] }, [
    N("Ravis de l'installation rapide et de leurs nouvelles terres d'hiver, les Targaiens se lancent sur les bandits de l'est. Karl conseille de ne pas les accompagner."),
    D("karl", "neutre", "Un rassemblement bâclé a plus de chances de produire des incidents que des résultats. Laissez-les faire. Sans supervision."),
    N("Les résultats arrivent. Avec des dégâts. Dans leur poursuite acharnée, les Targaiens se font plaisir à terroriser la région sur leur passage."),
    V("Un messager", "Le hameau de Fougerolles pillé, monseigneur. « Par erreur », disent-ils."),
    V("Un autre", "Deux paysans pendus à Saint-Aubin. « En représailles. » Contre on ne sait quoi."),
    D("duc", "colere", "Ce sont mes sujets. Ils étaient censés les protéger."),
    CHOIX([
      { t: "« À ignorer, monseigneur. Pour l'instant. »", tag: "Froideur", effets: { colonie: 3, rel: { duc: -1 }, traits: { discipline: 1 } }, suite: [
        A("neutre", "À ignorer, monseigneur. Pour l'instant."),
        D("karl", "neutre", "Vous pourrez prendre votre vengeance plus tard, Duc, quand votre situation sera meilleure. Pour le moment, vous dépendez d'eux pour éliminer la criminalité."),
        N("Le Duc serre les poings sur la table. Il ne dit rien.")
      ] },
      { t: "« Envoyez Ludovic auprès d'eux. Un homme qui parle, qui écrit, qui note tout. »", tag: "Liaison", effets: { rel: { duc: 1, karl: -1 }, traits: { lucidite: 1 }, drapeaux: { ludovicLiaison: true } }, suite: [
        A("neutre", "Envoyez l'aide de l'Oberleutnant auprès d'eux, monseigneur. Il parle trois langues, il écrit, et il sait ce que c'est qu'un village pillé. Les Targaiens se tiennent mieux quand quelqu'un écrit."),
        D("karl", "colereFroide", "Ludovic est mon aide de camp, Stein. Pas le vôtre."),
        D("duc", "neutre", "Il est sous mon toit, Karl. Il ira."),
        N("Karl cède. Ludovic part le lendemain vers l'est. Les « erreurs » diminuent de moitié. Pas toutes."),
        P("Ludovic loin de Karl. Ludovic qui note tout. Je viens de mettre un homme qui nous déteste en position de tout voir. C'était peut-être une erreur. Ou un investissement.")
      ] },
      { t: "« Tenez un registre. Chaque village, chaque mort. Le jour viendra où on le leur présentera. »", tag: "Mémoire", effets: { rel: { duc: 2 }, alexandra: 2, traits: { lucidite: 1, discipline: 1 }, drapeaux: { registreTargaien: true } }, suite: [
        A("neutre", "Tenez un registre, monseigneur. Chaque village, chaque mort, chaque grange. Avec des dates. Le jour viendra où vous le leur présenterez."),
        D("duc", "neutre", "…Qui le tiendra ?"),
        A("neutre", "Votre fille. Elle écrit bien, et elle n'oublie rien."),
        N("Alexandra tient le registre. Elle y passe une heure chaque soir. À la fin du mois, il fait quarante pages. Elle ne le montre à personne. Elle le relit souvent."),
        P("Je lui ai donné un livre de comptes de la vengeance. Je ne sais pas encore contre qui elle s'en servira.")
      ] }
    ]),
    N("Les routes de l'est sont rouvertes. Les marchands recommencent à circuler. Des revenus, enfin, après trois ans."),
    N("Les Targaiens sont ensuite envoyés à l'ouest, contre les déserteurs de Reyon. Cette fois, avec plus de difficulté."),
    SORT("capitaine"),
    ALLER("c4_petrole")
  ]);

  LC.scene("c4_petrole", { tenue: "colonie", acte: 19, lieu: "salle-conseil", nomLieu: "La salle du conseil, un mois plus tard", garde: "forte", presents: ["duc:neutre", "karl:neutre", "intendant:neutre", "alexandra:neutre"] }, [
    N("Un mois plus tard, au rapport habituel des officiers du duché, une information attire l'attention des deux étrangers en uniforme."),
    D("intendant", "neutre", "Monseigneur, les paysans des terres de l'ouest rapportent un phénomène étrange. Une huile noire qui suinte du sol. Gluante. Inflammable."),
    D("intendant", "fatigue", "Elle rend les terres infertiles là où elle affleure. Ils s'en plaignent : ils ne peuvent s'en servir que pour se chauffer."),
    N("Le Duc s'apprête à classer l'affaire. À sa gauche, Adelheid. À sa droite, Karl. Leurs regards se croisent au-dessus de sa tête."),
    P("Du pétrole. Ici. Dans ce duché que personne ne voulait."),
    SI(e => d(e).promesseGenie, [P("« Trouvez-moi une bonne excuse, Stein. Quelque chose qui vaille la peine qu'on creuse. » La voilà, son excuse. Elle suintait du sol depuis le début.")]),
    D("karl", "neutre", "Mes excuses, Duc. Je crois que nous avons là une occasion en or. Pour vous, comme pour ma patrie."),
    N("Adelheid prend le relais. Sa voix adopte le ton du professeur."),
    A("neutre", "Pour la Colonie, cette huile noire, que nous appelons pétrole, est un produit très recherché. Nous serions disposés à soutenir le duché économiquement en échange des droits d'exploitation, et d'un droit de passage pour sécuriser le lieu et la route d'acheminement."),
    N("Elle parle à présent comme une représentante de la Colonie. Le Duc le remarque. Il écarquille les yeux."),
    N("Une nation lointaine, si avancée, prête à aider une contrée de rien pour de la simple huile ? Il comprend qu'on ne lui dit pas tout. Il comprend que le marché sera très avantageux pour eux, et peut-être ruineux pour lui."),
    N("Mais il n'a pas les informations pour réagir. Il regarde sa fille, qui assiste au conseil depuis l'expédition."),
    D("duc", "neutre", "Qu'en penses-tu, ma fille ?"),
    N("Alexandra lève les yeux vers son père, puis vers sa préceptrice et Karl. Son regard s'attarde sur sa préceptrice. Elle cherche un signe."),
    D("alexandra", "determination", "Père. Si cette huile est si précieuse pour eux, peut-être devrions-nous d'abord comprendre pourquoi. On m'a toujours enseigné qu'il faut connaître la valeur réelle des choses avant de négocier."),
    P("Mes mots. Ma leçon. Contre moi."),
    D("duc", "neutre", "Sage conseil. Que savons-nous exactement de cette huile ? Pourquoi serait-elle si importante pour la Colonie ?"),
    N("Karl et Adelheid se regardent à nouveau. Il faut doser. Assez pour convaincre. Pas assez pour éveiller trop de soupçons."),
    CHOIX([
      { t: "Doser. « Des combustibles, des lubrifiants. Il faut que nos ingénieurs examinent d'abord. »", tag: "Dosage", effets: { colonie: 4, traits: {}, drapeaux: { petrole: "dose" } }, suite: [
        D("karl", "neutre", "Le pétrole permet de fabriquer des combustibles très efficaces, des lubrifiants, et… d'autres produits utiles. Chez nous, c'est la base de nombreuses industries."),
        A("neutre", "Mais pour vous en dire plus, il faudrait que nos ingénieurs examinent d'abord les gisements. Nous ne pouvons pas faire d'offre précise sans connaître la qualité et la quantité."),
        P("Le piège se referme doucement. Pour connaître la valeur de ses propres terres, le Duc va devoir laisser entrer des experts de la Colonie sur son territoire.")
      ] },
      { t: "Minimiser. « De l'huile à lampe, en mieux. Nous vous en débarrasserions. »", tag: "Mensonge", effets: e => e.traits.lucidite >= 7 ? { soupcons: 7, alexandra: -3, colonie: 1, drapeaux: { petrole: "mensonge", alexMensonge: true } } : { soupcons: 3, colonie: 3, drapeaux: { petrole: "mensonge" } }, suite: [
        A("neutre", "De l'huile à lampe, monseigneur, en un peu mieux. Elle salit vos terres. Nous vous en débarrasserions, et vous y gagneriez quelque chose."),
        SI(e => e.traits.lucidite >= 7, [
          D("alexandra", "mefiance", "Si c'est de l'huile à lampe, pourquoi tu veux des ingénieurs ? Et un droit de passage ? Pour de l'huile à lampe ?"),
          N("Le silence tombe sur la table. Karl regarde Adelheid. Le Duc regarde sa fille, puis la préceptrice."),
          P("Elle m'a prise la main dans le sac. Devant son père. Devant Karl. Avec ma propre méthode : la question qui ne laisse pas d'issue."),
          D("karl", "neutre", "…La petite a raison. C'est plus que de l'huile à lampe. Combustibles, lubrifiants. Nos ingénieurs vous diront le reste.")
        ], [
          D("duc", "mefiance", "Vous débarrasser de nos ennuis. Vous êtes bien généreux, mademoiselle Stein."),
          P("Il ne me croit pas. Mais il n'a rien pour me contredire.")
        ])
      ] },
      { t: "Dire la vérité. « Avec cette huile, on fait avancer les chars, voler des machines. Elle vaut plus que l'or. »", tag: "Vérité", effets: { colonie: -8, rel: { duc: 3, karl: -3 }, alexandra: 3, soupcons: 2, drapeaux: { petrole: "verite", contratJuste: true } }, suite: [
        A("neutre", "Monseigneur, je vais être honnête. Avec cette huile, on fait avancer les chars sans chevaux. On fait voler des machines. Elle vaut plus que l'or, pour un pays qui sait s'en servir."),
        N("Karl se tourne vers elle. Son œil unique ne cligne pas. Il ne dit rien devant le Duc. Il ne dira rien devant le Duc."),
        D("duc", "surprise", "…Plus que l'or."),
        D("alexandra", "surprise", "Alors c'est nous qui fixons le prix."),
        D("duc", "neutre", "C'est nous qui fixons le prix. Merci, mademoiselle Stein. Je ne l'oublierai pas."),
        P("Karl l'écrira ce soir. Le Gouverneur le lira demain. Et le Duc, pour la première fois, me fait confiance pour une bonne raison.")
      ] }
    ]),
    D("duc", "neutre", "Soit. J'accepte le principe. Mais j'exige un réajustement du contrat selon les résultats de l'inspection de vos ingénieurs. Je ne signerai rien à l'aveugle."),
    D("karl", "neutre", "Naturellement, Duc. La Colonie apprécie la prudence en affaires."),
    D("duc", "neutre", "Cependant. Avant toute exploitation, il faut régler le problème de l'ouest. Ces terres sont toujours aux mains des déserteurs de Reyon."),
    A("neutre", "Ce sont des professionnels, monseigneur. Des hommes de métier qui ont fui la préparation de la guerre entre Germie et Reyon. Reyon les a poursuivis jusqu'à votre frontière, et vous a laissé le problème."),
    ENTRE("capitaine", "colere"),
    D("capitaine", "colere", "Et ils se sont bien installés. Ils ont fortifié plusieurs positions. Ils pillent toute la région."),
    A("neutre", "Je suggère une approche graduée. D'abord isoler leurs bases par des barrages sur les routes, puis négocier depuis une position de force…"),
    ENTRE("conseiller", "mepris"),
    D("conseiller", "mepris", "Une préceptrice qui donne des conseils militaires, maintenant ?"),
    N("Le murmure fait le tour de la table. Adelheid s'interrompt. Sa légitimité vient d'être remise en question. Karl fronce les sourcils."),
    N("Les conseillers du Duc, souvent tenus à l'écart, semblent là pour le décor plus que pour leur avis. Ils l'ont compris. Leur honneur est blessé."),
    N("Le Duc regarde les visages tendus. Ses conseillers, déjà humiliés par Karl. Et les crises qui s'accumulent : le banditisme, Reyon, le pétrole. Il dépend de plus en plus d'elle."),
    SI(e => e.jauges.soupcons >= 60, [N("Il se méfie d'elle. Il le sait. Il n'a personne d'autre.")]),
    D("duc", "neutre", "Mademoiselle Stein. Vos avis se sont révélés… précieux, ces dernières années. Je vous nomme officiellement conseillère spéciale de ce duché. Veuillez me partager vos « meilleurs » conseils à « nos » problèmes."),
    EFFETS({ drapeaux: { conseillere: true }, colonie: 4 }),
    N("Le choc se lit sur tous les visages."),
    D("alexandra", "neutre", e => "Papa. Ça veut dire " + (appel(e) === "mademoiselle Stein" ? "que mademoiselle Stein" : "qu'" + appel(e)) + " aura plus de poids dans tes décisions ?"),
    D("duc", "neutre", "Précisément. Je m'attends à ce qu'elle redouble d'efforts. Et que toi, ma fille, tu l'aides à y mettre tout ton cœur."),
    ENTRE("clovis", "joie"),
    N("À côté d'Alexandra, Clovis, à qui on espérait une intelligence semblable à celle de sa sœur, gigote sur sa chaise. Il ne suit rien de la conversation."),
    D("clovis", "joie", "Moi aussi je veux donner des conseils !"),
    D("alexandra", "colere", "Clovis, tais-toi. C'est important."),
    N("Le garçon continue de se balancer. La chaise grince. L'assemblée se tourne vers lui."),
    CHOIX([
      { t: "Laisser le Duc le renvoyer à sa nourrice.", tag: "Ordre", effets: { traits: { discipline: 1 } }, suite: [
        D("duc", "fatigue", "Clovis. Va retrouver ta nourrice."),
        N("Clovis descend de sa chaise et sort, les yeux brillants. Personne ne le regarde partir, sauf la préceptrice.")
      ] },
      { t: "« Un conseil, Clovis ? Lequel ? Nous écoutons. »", tag: "Écoute", effets: e => d(e).clovisEleve || d(e).clovisJeu || d(e).clovisSuit ? { rel: { duc: 1, duchesse: 1 }, traits: { empathie: 1 }, drapeaux: { clovisConseil: true } } : { rel: { duc: -1 }, traits: { empathie: 1 } }, suite: [
        A("neutre", "Un conseil, Clovis ? Lequel ? Le conseil vous écoute."),
        N("Le garçon s'arrête de se balancer. Tout le monde le regarde. Il rougit jusqu'aux oreilles."),
        SI(e => d(e).clovisEleve || d(e).clovisJeu || d(e).clovisSuit, [
          D("clovis", "neutre", "…Les gens dans les tentes. Sous les murs. Ils ont pas de chat. Les souris mangent leur pain. Il faudrait leur donner des chats."),
          N("Un conseiller ricane. Le Duc, non. Il regarde son fils longuement."),
          D("duc", "neutre", "…Des chats. Contre les souris. Intendant, notez."),
          P("Il a pensé aux gens des tentes. Il a huit ans et il a pensé à eux avant le conseil entier. Ce n'est pas rien.")
        ], [
          D("clovis", "moue", "…Je sais pas. Je voulais juste parler."),
          D("duc", "fatigue", "Va retrouver ta nourrice, Clovis."),
          P("Il voulait juste parler. Personne ne lui a appris quoi dire. Moi non plus.")
        ])
      ] }
    ]),
    SORT("clovis"),
    N("Une fois le calme revenu, Adelheid reprend ses explications. L'atmosphère reste tendue. Sa nouvelle influence déplaît. On voit déjà les premières rancunes se former dans le cœur des conseillers."),
    SORT("conseiller"), SORT("capitaine"), SORT("intendant"),
    ALLER("c4_explosion")
  ]);

  LC.scene("c4_explosion", { tenue: "colonie", acte: 19, lieu: "salle-conseil", nomLieu: "La salle du conseil, trois semaines plus tard", garde: "forte", presents: ["duc:inquiet", "karl:neutre", "capitaine:severe", "conseiller:mefiance", "conseiller2:mefiance"] }, [
    N("Trois semaines plus tard, les nouvelles du front ouest sont décourageantes."),
    V("Un éclaireur", "Les Targaiens ont du mal, monseigneur. Leurs adversaires sont des hommes de métier. On dirait des batailles entre nations, pas des escarmouches."),
    N("Karl se penche en avant. Son œil unique brille."),
    D("karl", "neutre", "Puisque le pétrole fait maintenant partie de l'équation, la Colonie serait ravie de vous débarrasser de ces intrus, en gage de bonne volonté. Nous pourrions envoyer une compagnie d'élite…"),
    N("L'explosion est immédiate."),
    D("conseiller", "colereCri", "Encore plus d'envahisseurs de la Colonie !"),
    D("conseiller2", "colere", "Karl est d'une arrogance détestable, Stein une vipère manipulatrice ! Leurs mots se veulent doux et intelligents ! Ces deux-là suffisent largement à notre patience !"),
    D("conseiller", "colereCri", "Mille fois assez ! Ils veulent faire de notre duché un vassal de leur nation ! Duc, écoutez la sagesse de vos loyaux sujets !"),
    N("La résistance est féroce. Le capitaine voit enfin ses pairs faire front contre l'ingérence étrangère. Il se lève et frappe la table du poing."),
    D("capitaine", "colereCri", "Monseigneur, donnez-nous une chance ! Nous n'avons pas besoin d'étrangers pour nous débarrasser des déserteurs. Mes chevaliers et moi pouvons nous en charger. Les Targaiens les ont déjà affaiblis !"),
    ENTRE("alexandra", "inquiet"),
    N("Le Duc regarde tour à tour ses conseillers et ses nouveaux « alliés ». Alexandra observe la confrontation, fascinée."),
    D("alexandra", "inquiet", e => "Pourquoi tout le monde semble si en colère contre " + (appel(e) === "mademoiselle Stein" ? "toi" : appel(e)) + " et Karl ?"),
    N("Elle l'a demandé à voix basse. Juste pour sa préceptrice."),
    CHOIX([
      { t: "Laisser échapper un rire bref. « Ils craignent pour leur pouvoir. Les vieilles méthodes les rassurent, même quand elles échouent… lamentablement. »", tag: "Cynisme", effets: { colonie: 3, soupcons: 4, rel: { duc: -1, capitaine: -2 }, traits: { lucidite: 1 }, drapeaux: { conseilEnnemi: true } }, suite: [
        N("Dans un instant de relâchement, un rire lui échappe, bref. Il révèle tout le cynisme qu'elle cache d'habitude."),
        A("mepris", "Parce qu'ils craignent de perdre leur pouvoir, petite duchesse. Les méthodes anciennes les rassurent, même quand elles échouent… lamentablement."),
        N("Un conseiller l'a entendue."),
        D("conseiller", "colereCri", "Insolence ! Nous voyons l'invasion ! Aucun de nous n'est dupe ! Votre Colonie place ses pions un à un dans notre duché ! Vos complots méritent…"),
        A("mepris", "Et ces fameux pions que vous imaginez vous sauvent, apparemment. Vos routes sont-elles sûres ? Oui. Vos revenus augmentent-ils ? Oui. Avez-vous une autre solution pour les déserteurs ? Non. L'insolence, je crois, est plutôt votre monopole."),
        EFFET("secousse"),
        N("La réplique fait déborder la salle. Les conseillers se mettent à hurler, l'insultent de tous les noms d'oiseaux. La dispute menace d'en venir aux mains. Karl s'amuse du tact de sa subordonnée. Il semble se préparer à une mêlée.")
      ] },
      { t: "Répondre bas, sans sourire : « Parce qu'ils ont peur. Et qu'ils ont un peu raison. »", tag: "Retenue", effets: { alexandra: 3, traits: { lucidite: 1, empathie: 1 }, colonie: -1 }, suite: [
        A("neutre", "Parce qu'ils ont peur de perdre leur place, jeune duchesse. Et qu'ils ont un peu raison d'avoir peur."),
        D("alexandra", "surprise", "…Un peu raison ?"),
        A("neutre", "Regardez qui est assis à la droite de votre père, depuis deux mois."),
        N("Alexandra regarde. Karl. Puis la chaise à la gauche de son père. La sienne, à la préceptrice. Elle ne dit plus rien. Autour d'elles, la dispute enfle quand même. Karl la nourrit avec plaisir.")
      ] },
      { t: "Ne pas répondre. Laisser Karl parler pour la Colonie.", tag: "Retrait", effets: { soupcons: -1, rel: { karl: 1 }, traits: { discipline: 1 } }, suite: [
        N("Adelheid ne répond pas. Elle regarde Karl. Karl a déjà ouvert la bouche."),
        D("karl", "rireMoqueur", "Ils sont en colère parce qu'ils ont perdu, petite. Les perdants sont toujours en colère. C'est même à ça qu'on les reconnaît."),
        D("conseiller", "colereCri", "Insolence ! Nous voyons l'invasion ! Aucun de nous n'est dupe !"),
        N("La salle explose pour de bon. Les conseillers hurlent. Karl rit. Le capitaine a la main sur la garde de son épée.")
      ] }
    ]),
    N("C'est alors qu'Alexandra intervient. Elle se lève. Elle surprend tout le monde."),
    D("alexandra", "determination", "Si je puis me permettre… Pourquoi ne pas laisser le capitaine essayer d'abord ? S'il échoue, nous pourrons toujours accepter l'aide de la Colonie. Comme ça, nous aurons essayé toutes les options."),
    N("Le Duc sourit, fier. Il cherchait un moyen de calmer la salle. Sa fille vient de le lui tendre."),
    D("duc", "neutre", "Sage conseil, ma fille. Capitaine, vous avez deux semaines. Si la situation ne s'améliore pas…"),
    N("Le capitaine, d'abord déçu par le manque de confiance de la jeune duchesse, se reprend. C'est son occasion de prouver leur valeur."),
    D("duc", "neutre", "…nous reconsidérerons l'offre de la Colonie."),
    P("Alexandra devient gênante malgré elle. Elle trouve des compromis qui retardent nos plans."),
    SI(e => d(e).alexMensonge, [P("Et elle m'a déjà prise à mentir une fois devant tout le conseil. Elle n'aura plus besoin de le faire deux fois.")]),
    ALLER("c4_radio")
  ]);

  LC.scene("c4_radio", { tenue: "colonie", acte: 19, lieu: "bureau", nomLieu: "Le cabinet du sénéchal, la nuit", nuit: true, garde: "faible", presents: ["karl:neutre"] }, [
    N("Le soir même, Karl la fait venir dans le petit cabinet qu'on lui a donné, l'ancien bureau du sénéchal mort. Sur la table, une boîte métallique, un cadran éclairé, un écouteur, un micro au bout d'un fil."),
    D("karl", "neutre", "Fermez la porte, Stein. Il veut vous parler."),
    N("Un grésillement. Puis une voix, petite, métallique, qu'elle reconnaît aussitôt. Et derrière la voix, très loin, une marche militaire sur un gramophone."),
    V("Le Gouverneur", "Stein ! Du pétrole ! Vous m'avez trouvé du pétrole ! Je vous avais demandé une excuse, vous m'avez trouvé une raison d'État. Je vous aime, Stein. C'est une façon de parler, ne vous inquiétez pas."),
    SI(e => d(e).petrole === "verite", [
      V("Le Gouverneur", "Karl me dit que vous avez dit la vérité au Duc. Sur le pétrole. Toute la vérité. Chars, avions, plus que l'or."),
      V("Le Gouverneur", "C'est très beau. Vraiment. Le Duc doit vous adorer, maintenant. Ça me coûtera un peu plus cher. Vous me rembourserez autrement."),
      P("Il rit. Il rit toujours. On ne sait jamais combien coûte son rire.")
    ]),
    V("Le Gouverneur", "Le génie part de Trières à la fin du mois. Officiellement, des ingénieurs qui viennent mesurer un gisement. Ils mesureront. Ils mesureront très lentement."),
    V("Le Gouverneur", "Et j'apprends que votre petite duchesse a inventé deux semaines pour le capitaine. Deux semaines ! Quelle générosité ! Je les lui offre aussi."),
    V("Le Gouverneur", "Si le capitaine réussit, j'ai perdu un prétexte. S'il échoue, j'en ai un. Vous voyez le problème, Stein ? Moi je n'en vois aucun. Karl, lui, en voit un : il veut que le capitaine échoue un peu plus sûrement."),
    D("karl", "neutre", "Les déserteurs ne savent pas quelles routes le capitaine prendra. Vous, si. Vous êtes conseillère spéciale, maintenant."),
    V("Le Gouverneur", "Qu'en dit la conseillère spéciale ?"),
    CHOIX([
      { t: "« Je leur ferai savoir. Le capitaine échouera. »", tag: "Trahison", effets: { colonie: 7, rel: { karl: 2 }, traits: { empathie: -1 }, drapeaux: { sabotageCapitaine: true } }, suite: [
        A("neutre", "Je leur ferai savoir par où il passe. Le capitaine échouera."),
        V("Le Gouverneur", "Voilà. Voilà pourquoi je vous ai choisie. Karl, tu me dois une bouteille, toi aussi."),
        SI(e => d(e).pacteCapitaine, [P("Le capitaine a gardé mon secret, il y a trois ans. Pour une douille. Je viens de vendre ses hommes pour un baril.", "triste")]),
        P("Des chevaliers vont mourir dans une embuscade, sur une route que j'aurai choisie. Je ne connais pas leurs noms. C'est pour ça que c'est facile.")
      ] },
      { t: "« Inutile. Il échouera seul. Vingt chevaliers contre des professionnels retranchés. »", tag: "Analyse", effets: e => e.traits.lucidite >= 6 ? { colonie: 3, rel: { karl: -1 }, traits: { lucidite: 1 } } : { colonie: 1, rel: { karl: -1 } }, suite: [
        A("neutre", "Inutile, Herr Gouverneur. Il échouera seul. Vingt chevaliers en armure contre des soldats de métier retranchés, en hiver ? Il n'a pas besoin de notre aide pour perdre."),
        A("neutre", "Et s'il découvre un jour que nous l'avons trahi, la conseillère spéciale ne conseillera plus personne."),
        V("Le Gouverneur", "…Elle a raison, Karl. C'est agaçant. Elle a souvent raison, ces temps-ci."),
        D("karl", "exaspere", "Et s'il réussit ?"),
        V("Le Gouverneur", "Alors nous l'applaudirons. Et nous trouverons un autre prétexte. Il y en a toujours un autre. C'est ce qu'il y a de bien, avec les prétextes.")
      ] },
      { t: "« Laissez-lui sa chance. Il a gardé mes secrets ; je garderai sa route. »", tag: "Loyauté", effets: { colonie: -5, rel: { karl: -2, capitaine: 1 }, traits: { empathie: 1 }, drapeaux: { capitaineChance: true } }, suite: [
        A("neutre", "Laissez-lui sa chance, Herr Gouverneur. Si le capitaine tombe dans une embuscade le jour où je deviens conseillère, le Duc fera le lien. Et moi aussi."),
        V("Le Gouverneur", "« Et moi aussi. » Vous l'aimez bien, celui-là aussi ? Vous aimez tout le monde, Stein. La petite, le Duc, le capitaine. C'est épuisant de vous lire."),
        V("Le Gouverneur", "Très bien. Pas d'embuscade. Karl, laisse le capitaine perdre tout seul. S'il gagne, je saurai à qui envoyer la facture."),
        P("Il a cédé. Il cède quand ça l'amuse. Un jour, ça ne l'amusera plus.")
      ] }
    ]),
    V("Le Gouverneur", "Une dernière chose. La petite. Elle a dit « connaître la valeur réelle des choses avant de négocier ». Karl me l'a répété mot pour mot. C'est de vous, ça ?"),
    A("neutre", "C'est de moi."),
    V("Le Gouverneur", "Elle s'en sert contre nous. Avec vos mots. Je l'adore. Faites attention à elle, Stein. Ou plutôt : faites attention à vous. Heil Io."),
    N("Le grésillement s'arrête. Karl éteint le cadran. Il la regarde dans le noir, avec son œil unique."),
    D("karl", "neutre", "Il vous aime bien. Profitez-en. Ça ne dure pas."),
    SORT("karl"),
    ALLER("c4_fin")
  ]);

  LC.scene("c4_fin", { tenue: "colonie", acte: 19, lieu: "jardin-nuit", nomLieu: "Jardin intérieur, la nuit", garde: "faible", nuit: true, presents: [] }, [
    N("Elle sort dans le jardin. Il fait froid, enfin. Le premier vrai froid depuis trois ans. Peut-être qu'il pleuvra, cet hiver."),
    N("Au-dessus des remparts, la lueur des feux du camp. On entend une femme chanter, quelque part sous les murs. Un air du sud."),
    P("Quatre ans. Le duché a faim. Les Targaiens tiennent le sud. Un Oberleutnant borgne siège à la droite du Duc. Moi, à sa gauche."),
    P("Le pétrole. Les ingénieurs à la fin du mois. Une compagnie d'élite dans deux semaines, si le capitaine perd. Tout ce que le Gouverneur voulait, et plus vite qu'il ne l'espérait."),
    SI(e => d(e).frondeurMort, [P("Un homme avec une pierre. Un trou dans la poitrine. Son sang sur un muret, et sur le visage d'un enfant.", "triste")]),
    SI(e => d(e).garconFourMort, [P("Un cri d'enfant, bref, dans un four à pain. J'ai choisi le traité.", "triste")]),
    SI(e => d(e).garconFour, [P("Un garçon de douze ans dort sous une tente, la jambe dans une attelle. Il dit à tout le monde qu'une femme en noir l'a porté huit lieues.")]),
    N("Une fenêtre s'allume à l'étage des appartements. Celle d'Alexandra. Une silhouette s'y découpe, immobile, qui regarde dans le jardin."),
    N("Elle ne fait pas signe. Elle regarde, simplement."),
    SI(e => d(e).registreTargaien, [P("Elle relit son registre. Quarante pages. Elle n'oublie rien. Je lui ai appris à ne rien oublier.")]),
    SI(e => d(e).appelleAdel, [P("Adel. Elle m'appelle encore Adel. Pour combien de temps ?")]),
    SI(e => d(e).distanceStein, [P("Mademoiselle Stein. Elle n'a jamais cédé là-dessus. Elle avait raison de garder ses distances. C'est moi qui les lui avais apprises.")]),
    P("Elle est devenue exactement ce que je devais en faire. Brillante. Lucide. Capable de retourner une salle de conseil avec une phrase."),
    P("Et c'est contre nous qu'elle s'en sert."),
    P("Le Gouverneur dit qu'il l'adore. Je crois que c'est la phrase la plus inquiétante que je l'aie entendu prononcer."),
    N("La fenêtre s'éteint."),
    FIN("c5_depart")
  ]);

  // l'âge d'Alexandra dans chaque scène du chapitre (utile quand on reprend depuis l'arbre)
  const AGES = { c4_ouverture: 10, c4_levee: 10, c4_verrier: 10, c4_onze: 11, c4_hiver_douze: 11, c4_adel: 12, c4_reyon_bureau: 12, c4_treize: 13, c4_lettre_trieres: 13, c4_targaiens: 13 };
  Object.keys(LC.scenes).filter(id => id.startsWith('c4_')).forEach(id => { LC.scenes[id].age = AGES[id] != null ? AGES[id] : 14; });

  LC.bilans[4] = function (e) {
    const l = [], d = e.drapeaux;
    l.push(d.appelleAdel ? "Elle t'appelle Adel." : d.distanceStein ? "Elle t'appelle mademoiselle Stein, et te tutoie pour te le faire payer." : d.appelleAdelheid ? "Elle t'appelle Adelheid." : "");
    if (d.lotharParti) l.push("Lothar est parti avec la levée de Reyon.");
    else if (d.lotharGarde) l.push("Tu as gardé Lothar au château. Un autre est parti à sa place.");
    l.push({ bras: "Tu as sauvé le bras d'un enfant avec la pharmacie de la Colonie.", ampute: "Tu as amputé un enfant pour le sauver, devant Alexandra." }[d.garconSauve] || (d.garconMort ? "Tu as laissé mourir un enfant pour garder ta couverture." : ""));
    l.push(d.gouvDefie ? "Tu as refusé un doigt au Gouverneur. Il s'en souviendra." : d.guideSauve ? "Tu as sauvé un voleur de cuivre à Trières, pour un doigt." : "Tu as rencontré le Gouverneur.");
    l.push({ brutale: "Au village, tu as frappé jusqu'à ce que Karl tire.", propre: "Au village, tu as maîtrisé l'homme sans le briser.", parole: "Au village, tu as parlé. Karl a tiré.", refus: "Au village, tu as refusé l'ordre. Karl a tiré à ta place." }[d.bagarre] || "");
    if (d.vieuxACheval) l.push("Alexandra a donné son premier ordre aux chevaliers de son père.");
    if (d.garconFour) l.push("Tu as ramené le garçon du four à pain, dans ton uniforme.");
    if (d.canal) l.push("Les déportés creusent le canal dont rêvait Alexandra.");
    l.push({ dose: "Le pétrole : tu as dosé la vérité. Les ingénieurs arrivent.", mensonge: "Le pétrole : tu as menti au conseil." + (d.alexMensonge ? " Alexandra t'a démasquée." : ""), verite: "Le pétrole : tu as dit la vérité au Duc. Il fixera le prix." }[d.petrole] || "");
    l.push("Te voilà conseillère spéciale du duché.");
    l.push(d.sabotageCapitaine ? "Tu as vendu la route du capitaine aux déserteurs." : d.capitaineChance ? "Tu as laissé sa chance au capitaine." : "Le capitaine a deux semaines.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    return l.filter(Boolean);
  };
})();
