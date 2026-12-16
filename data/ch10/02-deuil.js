/* Chapitre X — route radicale, actes 42 et 43 : les funérailles du Gouverneur, l'exécution de Vahl, l'état de Trières,
   la promotion, le bureau d'Eva, la mission de Vermillon. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, rom, vivant } = LC.c10;

  LC.scene("c10r_deuil", { acte: 42, titre: "Le Deuil", lieu: "cour-defile", nomLieu: "La place d'armes, les funérailles du Gouverneur", tenue: "colonie", tenueAlex: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Le matin des funérailles, un soldat de la colonne apporte un paquet à la chambre d'Alexandra."), N("Un uniforme noir de la Colonie, à sa taille, sans insigne de grade. Une carte, de la main de la Direktorin : « Vous avez porté nos munitions. Vous porterez notre deuil. »"),
    ENTRE("alexandra", "neutre"),
    N("Alexandra le met sans discuter. Elle attache ses cheveux avec un lien noir, à la place du ruban rose. Dans le miroir de la chambre, elle se regarde longtemps."),
    D("alexandra", "neutre", e => "Si ma mère me voyait, " + appel(e) + "."),
    A("neutre", "Elle comprendrait que tu n'as pas eu le choix."),
    D("alexandra", "neutre", "J'avais le choix. J'aurais pu refuser. La Direktorin l'aurait noté, et Vermillon aurait payé. Ce n'est pas la même chose que ne pas avoir le choix. C'est pire."),
    P("Elle a fait le calcul avant moi. Elle porte l'uniforme pour protéger le duché. La Direktorin savait qu'elle le ferait."),
    N("La place d'armes de Trières. Les façades noircies, les vitres soufflées, deux carcasses de Panzer qu'on n'a pas encore eu le temps de remorquer."), N("Au centre, sur un affût de canon, le cercueil du Gouverneur, couvert du drapeau."),
    N("Toute la garnison est là, ce qui en reste. Les radicaux au premier rang. Derrière, sans armes, les réformateurs du bataillon de travail, encadrés par la colonne de la Direktorin. On les a fait venir aussi."),
    ENTRE("karl", "neutre"),
    N("Karl est au premier rang, le bras gauche en écharpe, une plaie recousue sur la tempe, sous son bandeau. Il ne parle à personne. Quand il voit Alexandra en uniforme, il hausse le sourcil, une fois."),
    ENTRE("eva", "neutre"),
    N("La Direktorin arrive à pied, seule. Elle porte une couronne de lauriers, petite, avec un ruban noir et une carte. Elle la dépose elle-même sur le cercueil."),
    D("eva", "neutre", "Berlin m'a confié cette couronne pour son Gouverneur. La carte vient de la Chancellerie. Je ne la lirai pas. Elle ne m'est pas adressée."),
    D("eva", "neutre", "Le Gouverneur de Trières a gouverné quatre ans une terre que personne n'avait jamais vue. Il l'a fait avec trente mille hommes, une radio, et beaucoup d'esprit."),
    D("eva", "neutre", "Il a commis une erreur : il a cru qu'on ne trahit pas un homme qui vous fait rire. On trahit tout le monde. Il le savait pour les autres. Il ne l'a pas cru pour lui."),
    D("eva", "neutre", "Il est mort à son poste, en parlant à ses soldats. Je n'ai rien à ajouter à ce qu'il a dit ce jour-là. Je vais seulement faire en sorte que ce soit exécuté."),
    N("Elle salue. La garnison salue. Les hommes du bataillon de travail n'ont pas le droit de saluer ; ils restent au garde-à-vous, les bras le long du corps."), N("Trois salves, au fusil. Puis l'affût se met en route vers le cimetière de la plaine."),
    ENTRE("vahl", "neutre"),
    N("Vahl est là, au bord de la place, entre deux soldats. Sans ceinturon, sans casquette, les mains attachées devant lui."), N("Il a assisté à tout. Quand le cercueil passe devant lui, il baisse la tête. Personne ne lui a demandé de le faire."),
    SORT("karl"),
    ALLER("c10r_vahl")
  ]);

  LC.scene("c10r_vahl", { acte: 42, lieu: "cour-defile", nomLieu: "La cour de la caserne Nord, une heure plus tard", tenue: "colonie", tenueAlex: "colonie", garde: "forte", presents: [] }, [
    N("Une heure plus tard, dans la cour de la caserne Nord. Un poteau devant le mur du manège. Vahl se tient à côté, debout, les mains déliées. Il a demandé à ne pas avoir de bandeau. La Direktorin a accepté."),
    ENTRE("vahl", "neutre"), ENTRE("eva", "neutre"), ENTRE("alexandra", "neutre"),
    D("vahl", "neutre", "Stein. Je peux vous dire quelque chose, puisque c'est la dernière occasion ?"),
    A("neutre", "Je vous écoute, Herr Oberst."),
    D("vahl", "neutre", "Je ne regrette pas d'avoir essayé. Je regrette d'avoir mal calculé l'heure. Si le portail s'était ouvert à la date prévue, Berlin aurait lu mon dossier avant de lire le sien."),
    D("vahl", "neutre", "Elle le savait. Je ne sais pas comment. C'est la seule chose de cette semaine que je ne comprends pas."),
    D("eva", "neutre", "Vous me flattez, Oberst. Le portail s'ouvre plus tôt quand on y fait passer moins de matériel."), D("eva", "neutre", "Les ingénieurs de Berlin le savent depuis deux ans. Les vôtres ne vous l'ont pas dit, parce que vous ne le leur avez pas demandé."),
    N("Vahl la regarde. Pour la première fois de la semaine, il a l'air surpris. Puis il sourit, à peine, comme quelqu'un qui découvre une erreur de calcul dans un rapport bien présenté."),
    D("vahl", "neutre", "Une question technique. J'aurais dû la poser."),
    D("eva", "neutre", "On ne pose jamais assez de questions techniques."),
    N("La Direktorin se tourne vers Adelheid et Alexandra. Elle tient un Walther par le canon, la crosse en avant, comme on tend un outil."),
    D("eva", "neutre", "Le peloton est inutile pour un seul homme. Quelqu'un tire. Moi, vous, ou la duchesse. Je vous laisse choisir. C'est une décision qui en dit long, je la regarderai avec intérêt."),
    D("alexandra", "neutre", e => "Si je tire, Vermillon est au-dessus de tout soupçon. C'est ce qu'elle veut dire, " + appel(e) + "."),
    D("vahl", "neutre", "Elle a raison, Stein. C'est exactement ce que ça veut dire. Ne la laissez pas payer ça si vous pouvez l'éviter."),
    CHOIX([
      { t: "« Faites-le, Frau Direktorin. C'est votre exécution. »", tag: "La Direktorin", effets: { colonie: -1, soupcons: 3, alexandra: 2, drapeaux: { vahlTireur: "eva" } }, suite: [
        A("neutre", "C'est votre exécution, Frau Direktorin. Faites-la."),
        D("eva", "neutre", "Vous refusez de vous salir les mains devant la duchesse. Ou vous voulez qu'elle me voie le faire. Les deux sont intéressants."),
        N("Elle reprend le Walther par la crosse. Elle s'approche de Vahl à deux mètres. Il la regarde. Elle tire une fois, au cœur."),
        EFFET("mort:vahl"),
        N("Elle range l'arme. Elle sort un mouchoir et essuie une tache invisible sur son gant, puis regarde le corps encore une seconde."),
        D("eva", "neutre", "Il est resté debout jusqu'au bout. C'est plus que la plupart.")
      ] },
      { t: "Prendre le Walther. Tirer soi-même.", tag: "Adel", effets: { colonie: 4, soupcons: -6, alexandra: -2, traits: { discipline: 1, empathie: -1 }, drapeaux: { vahlTireur: "adel" } }, suite: [
        N("Adelheid prend le Walther. Il est lourd, plus que son Luger, et la crosse est encore tiède de la main de la Direktorin."),
        D("vahl", "neutre", "Merci, Stein. Visez bien. Je n'ai pas envie de recommencer."),
        A("neutre", "Je vise toujours bien, Herr Oberst."),
        EFFET("tir"), EFFET("mort:vahl"),
        N("Il tombe sur le côté, contre le poteau. Il n'a pas fermé les yeux."),
        D("eva", "neutre", "Vous avez fait en sorte qu'elle n'ait pas à le faire. Je le note, Oberleutnant. Pardon : Leutnant. L'habitude me vient trop tôt."),
        P("Oberleutnant. Elle l'a dit exprès. Elle veut que je sache que la récompense existe déjà, avant même que je l'aie méritée.")
      ] },
      { t: "Laisser Alexandra décider. C'est son duché qu'on évalue.", tag: "Alexandra", effets: { colonie: 6, soupcons: -8, alexandra: -4, traits: { lucidite: 1 }, drapeaux: { vahlTireur: "alexandra" } }, suite: [
        A("neutre", "C'est toi qu'elle évalue, Sophie. Toi et Vermillon. Décide."),
        N("Alexandra prend le Walther. Elle regarde Vahl. Il la regarde aussi. Il ne dit rien pour la décourager : il a compris que ce serait pire pour elle."),
        D("alexandra", "neutre", "Vous m'avez proposé des écoles, Herr Oberst. Je n'ai pas eu le temps de répondre."),
        D("vahl", "neutre", "Répondez à quelqu'un d'autre, madame. Il y en aura d'autres pour vous les proposer."),
        EFFET("tir"), EFFET("mort:vahl"),
        N("Elle a tiré une seule fois, comme on le lui a appris, l'index le long du pontet jusqu'au dernier moment."), N("Puis elle rend l'arme à la Direktorin par le canon, la crosse en avant, exactement comme la Direktorin la lui avait tendue."),
        D("eva", "neutre", "Merci, Votre Grâce. Vermillon n'a plus rien à prouver."),
        N("Alexandra ne répond pas. Elle se met au garde-à-vous à côté de sa préceptrice. Elle ne tremble pas. Elle ne tremblera que le soir, dans sa chambre, et Adelheid sera la seule à le voir."),
        P("Elle a fait le calcul de Vahl : elle a payé pour le duché. Je l'ai laissée payer.")
      ] }
    ]),
    SORT("vahl"), SORT("eva"),
    SI(vivant, [
      ENTRE("licht", "triste"),
      N("Le soir, Licht frappe à la porte d'Alexandra. Il ne demande pas à entrer. Il s'assoit dans le couloir, dos au mur, à côté de la porte, et il y reste."), N("Au bout d'une heure, la porte s'entrouvre. Elle s'assoit par terre de l'autre côté, sans sortir. Ils parlent à travers l'entrebâillement jusqu'à minuit."),
      EFFETS({ fn: rom("romLicht", 0.5) }),
      SORT("licht")
    ]),
    SORT("alexandra"),
    ALLER("c10r_degats")
  ]);

  LC.scene("c10r_degats", { acte: 42, lieu: "trieres-guerre", nomLieu: "Trières, la tournée d'inspection", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le lendemain, la Direktorin fait le tour de la ville en voiture découverte. Elle prend avec elle l'ingénieur en chef de l'usine, un commissaire de la colonne et la Leutnant Stein."), N("Elle ne dit pas pourquoi elle veut Adelheid. Elle pose des questions, et Adelheid répond, parce qu'elle était là."),
    ENTRE("eva", "neutre"), ENTRE("ingenieur", "neutre"),
    N("La rue des Tanneurs, brûlée sur trois cents mètres. Le Gouvernement, éventré, le toit effondré sur le hall."), N("Le parc des blindés : six chars détruits, quatre réparables. L'arsenal du nord, vide. Le dépôt du chemin de fer, à moitié pillé."),
    D("ingenieur", "neutre", "Mille quatre cent vingt morts, Frau Direktorin, dont trois cent douze civils allemands. Un peu plus de sept mille blessés, dont deux mille ne reprendront pas le service."), D("ingenieur", "neutre", "Quatorze blindés perdus sur trente-deux."), D("ingenieur", "neutre", "Le réseau électrique à quarante pour cent. Deux mois de munitions consommés en quatre jours."),
    D("eva", "neutre", "Et le plan du Gouverneur ? Les trois divisions, au printemps ?"),
    D("ingenieur", "neutre", "Mes équipes estiment qu'il faut un an pour remettre la Colonie en état de les recevoir. Les dépôts, les voies, les casernes. Peut-être davantage."),
    N("La Direktorin fait arrêter la voiture devant le parc des blindés. Elle descend."), N("Elle marche jusqu'à la carcasse d'un Panzer IV, la tourelle arrachée, couché sur le flanc. Elle pose la main sur le blindage noirci."),
    D("eva", "froide", "Quatre ans pour faire venir ces chars à travers un miroir, un par un, démontés. Quatre jours pour que des Allemands les brûlent eux-mêmes. Germie n'aurait pas fait mieux en dix ans de guerre."),
    D("eva", "froide", "Quelle honte."),
    N("Elle le dit à voix basse, sans colère apparente. C'est la seule fois de la journée où sa voix change."),
    D("eva", "neutre", "Leutnant Stein. Vous avez vu le moral des indigènes, ici et à Vermillon. Combien de temps avant que Germie comprenne ce qui s'est passé ?"),
    CHOIX([
      { t: "« Il le sait déjà. Ses marchands sont partout. Il attendra de voir si nous nous relevons. »", tag: "Germie sait", effets: { traits: { lucidite: 1 }, colonie: 1 }, suite: [
        A("neutre", "Il le sait déjà, Frau Direktorin. Ses marchands sont à Trières toutes les semaines. Il n'attaquera pas tout de suite : il attendra de voir à quelle vitesse nous nous relevons."),
        D("eva", "neutre", "Alors nous nous relèverons vite, et de façon visible. Ça coûte moins cher qu'une guerre.")
      ] },
      { t: "« Ce n'est pas Germie qu'il faut craindre maintenant. Ce sont les duchés qui comptaient sur nous. »", tag: "Les duchés", effets: { traits: { lucidite: 1 }, alexandra: 1 }, suite: [
        A("neutre", "Germie, ce n'est pas le plus urgent. Les duchés qui nous ont choisis contre Reyon se demandent maintenant si nous tiendrons. S'ils doutent, ils traiteront avec Ferrand, un par un."),
        D("eva", "neutre", "Vermillon aussi ?"),
        A("neutre", "Vermillon aussi, s'il a peur. La duchesse en uniforme à vos funérailles leur dira le contraire pendant quelque temps."),
        D("eva", "neutre", "C'était le but. Je suis contente que quelqu'un l'ait vu.")
      ] }
    ]),
    N("Au retour, la Direktorin dicte ses ordres dans la voiture, sans notes, pendant vingt minutes. Le commissaire les écrit. L'ingénieur écoute ceux qui le concernent."), N("Les ingénieurs de Vahl restent en place. Les écoles de l'Administration civile restent ouvertes. Le dispensaire de Vermillon aussi."),
    D("ingenieur", "neutre", "Les écoles, Frau Direktorin ? C'était un projet de Vahl."),
    D("eva", "neutre", "Elles apprennent l'allemand à des enfants qui seront adultes dans dix ans. C'était un bon projet."), D("eva", "neutre", "Il a été conduit par un traître. Je garde le projet et j'ai fusillé le traître. Il n'y a là aucune contradiction."),
    P("Karl aurait fermé les écoles par principe. Elle garde ce qui sert, même si ça vient de l'ennemi."),
    SORT("eva"), SORT("ingenieur"),
    ALLER("c10r_fuyard")
  ]);

  // Un réformateur du bataillon de travail a tenté de passer chez les médiévaux. Rattrapé au col. La Direktorin l'interroge, puis l'exécute.
  LC.scene("c10r_fuyard", { acte: 42, lieu: "geole", nomLieu: "La cave de la caserne Nord, la nuit", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("La troisième nuit, un planton vient chercher Adelheid dans sa chambre. La Direktorin la demande à la caserne Nord. Il ne sait pas pourquoi. Il a couru."),
    N("Un homme du bataillon de travail s'est enfui pendant la corvée de la voie ferrée, à la tombée du jour. Il a marché vers le sud, vers les cols, vers la frontière de Germie."), N("La Feldgendarmerie l'a rattrapé à quatre kilomètres du premier village médiéval, dans un fossé, les pieds en sang. Il avait jeté son brassard. Il avait gardé ses papiers."),
    N("La cave sent l'eau croupie et le charbon. Une ampoule nue, une table, une chaise vissée au sol. L'homme est sur la chaise. On lui a retiré ses bottes."),
    ENTRE("prisonnier-ref", "peur"), ENTRE("eva", "neutre"),
    N("Il a vingt-cinq ans, peut-être. Un caporal de l'infanterie, à en juger par ce qui reste de ses pattes d'épaule. Il regarde la porte quand Adelheid entre, comme si n'importe qui valait mieux que la personne qui est déjà là."),
    D("eva", "neutre", "Oberleutnant. Merci d'être venue. Vous connaissez les cols mieux que mes hommes. Il allait vers Vermillon, ou vers Varenne. Il ne veut pas me dire lequel."),
    P("Elle n'a pas besoin de moi pour les cols. Elle a des cartes. Elle veut que je voie."),
    D("eva", "neutre", "Caporal Heller. Vous n'êtes pas sur la liste du mur. Vous étiez au bataillon de travail. Vous auriez reconstruit la voie, et dans deux ans, vous seriez rentré chez vous. Pourquoi êtes-vous parti ?"),
    D("prisonnier-ref", "peur", "On disait… on disait que vous alliez reprendre les listes. Que le bataillon, c'était seulement pour attendre."),
    D("eva", "neutre", "Qui disait ça ?"),
    D("prisonnier-ref", "peur", "Tout le monde. Personne. On le disait."),
    D("eva", "neutre", "Personne, c'est un nom que je n'ai pas. Vous allez m'en donner un autre."),
    N("Elle retire son gant droit, doigt par doigt, et le pose sur la table, à plat. Puis elle prend la main gauche du caporal, posée sur l'accoudoir, et la tient, presque doucement, comme on tient la main d'un malade."),
    N("Il y a une pince sur la table. Elle ne la regarde pas en la prenant."),
    D("eva", "neutre", "Je vais vous poser trois questions. Qui vous a parlé des listes. Par quel village vous deviez passer. Qui vous y attendait. À chaque réponse fausse, un ongle. Vous en avez dix. J'ai le temps."),
    CHOIX([
      { t: "Rester contre le mur. Regarder.", tag: "Regarder", effets: { traits: { discipline: 0.5 } }, suite: [
        P("Elle veut que je regarde. Si je détourne les yeux, elle le notera. Je regarde.")
      ] },
      { t: "« Le col de Sarre. Il n'y a qu'un village à quatre kilomètres de la route : Malbec. Demandez-lui qui l'attendait à Malbec. »", tag: "Aider", effets: { colonie: 2, traits: { lucidite: 1 }, drapeaux: { fuyardMalbec: true } }, suite: [
        A("neutre", "Le col de Sarre, Frau Direktorin. À quatre kilomètres de l'endroit où on l'a pris, il n'y a qu'un village : Malbec. Il ne marchait pas au hasard."),
        N("Le caporal tourne la tête vers elle. Il a l'air de quelqu'un à qui on vient de prendre la dernière chose qu'il avait."),
        D("eva", "neutre", "Merci, Oberleutnant. Ça m'épargne une question. Il en reste deux. Ça lui épargne deux ongles, si vous voulez le voir ainsi."),
        P("Je l'ai aidé, d'une certaine façon. C'est ce que je me dirai.")
      ] },
      { t: "« Il ne sait rien, Frau Direktorin. Il a eu peur. C'est tout. »", tag: "Plaider", effets: { soupcons: 4, alexandra: 1, traits: { empathie: 1 } }, suite: [
        A("neutre", "Il ne sait rien, Frau Direktorin. Il a entendu une rumeur dans un dortoir, et il a eu peur. Ce n'est pas un réseau. C'est un homme qui a eu peur."),
        D("eva", "neutre", "C'est possible. C'est même probable. Mais s'il y a un réseau, je ne le saurai qu'en vérifiant. Et s'il n'y en a pas, je le saurai aussi. Dans les deux cas, je dois vérifier."),
        D("eva", "neutre", "Vous me rappelez qu'il a peur. Je le sais. C'est pour ça qu'il parlera.")
      ] }
    ]),
    N("Elle pose la première question. Il donne un nom de dortoir, un sobriquet. Elle serre la pince."),
    N("Il crie. Elle attend qu'il ait fini de crier. Elle ne parle pas pendant ce temps-là. Elle ne parle jamais pendant que les gens crient : elle attend, comme on attend qu'un train passe."),
    N("Au troisième ongle, il donne un vrai nom. Un sergent de la compagnie du dépôt, qui l'a nourri trois jours de rumeurs et qui comptait partir avec lui. Au quatrième, le nom d'un meunier de Malbec qui prend de l'argent pour cacher les gens dans son grenier."),
    D("eva", "neutre", "Merci. Vous voyez. Ce n'était pas si long."),
    N("Elle lâche la main. Elle s'essuie les doigts avec un mouchoir, un à un, puis remet son gant. Le caporal regarde sa main sans comprendre qu'elle est à lui."),
    D("prisonnier-ref", "larmes", "Je retourne au bataillon ? J'ai tout dit. J'ai tout dit, Frau Direktorin."),
    D("eva", "neutre", "Vous avez tout dit parce que je vous ai fait mal. Avant-hier, vous aviez un uniforme, une gamelle et une date de retour. Vous avez préféré aller vous cacher chez des gens qui vous auraient vendu pour un sac de sel."),
    D("eva", "neutre", "Vous saviez ce qu'ils ont fait à nos patrouilles, au sud. Vous saviez ce que vous leur apportiez : votre visage, votre grade, ce que vous avez vu de nos dépôts. Vous y alliez quand même."),
    N("Elle sort le Walther de son étui. Elle ne vérifie pas le chargeur. Elle sait."),
    D("eva", "froide", "Honte. Traître. Pourriture."),
    N("Elle le dit sans élever la voix, trois mots séparés, comme on lit les trois lignes d'un procès-verbal. Puis elle tire, une fois, à bout portant, derrière l'oreille."),
    EFFET("mort-balle:prisonnier-ref"),
    SORT("prisonnier-ref"),
    N("Le bruit dans la cave est énorme. L'ampoule se balance. La Direktorin range son arme. Elle ne regarde pas le corps."),
    D("eva", "neutre", "Le sergent du dépôt sera arrêté cette nuit. Le meunier de Malbec, demain. Je vais faire savoir au bataillon de travail ce qui est arrivé au caporal Heller. Pas pour qu'ils aient peur. Pour qu'ils sachent que les rumeurs sont fausses : je ne reprends pas les listes."),
    D("eva", "neutre", "Je ne reprends que ceux qui s'en vont."),
    SI(e => d(e).fuyardMalbec, [
      D("eva", "neutre", "Vous avez trouvé Malbec en dix secondes. Je retiens ça. Les cols du sud vont compter, bientôt.")
    ]),
    SORT("eva"),
    N("Dans l'escalier, Adelheid s'arrête une marche avant le haut. Elle reste là le temps qu'il faut pour que ses mains cessent d'être les siennes."),
    P("Elle n'a pas été cruelle, pas une seconde. Elle a été exacte. Le caporal aurait préféré qu'elle soit cruelle : on peut supplier quelqu'un de cruel."),
    ALLER("c10r_promotion")
  ]);

  LC.scene("c10r_promotion", { acte: 43, titre: "Le Bureau", lieu: "bureau-gouverneur", nomLieu: "L'ancien bureau du Gouverneur", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le quatrième jour, la Direktorin convoque Karl et Adelheid ensemble dans l'ancien bureau du Gouverneur, à l'aile ouest, la seule épargnée."), N("Les meubles sont les mêmes. Le cognac a disparu. La carte du continent est toujours au mur."),
    ENTRE("eva", "neutre"), ENTRE("karl", "neutre"),
    D("eva", "neutre", "Une précision d'abord, pour que les choses soient claires. Il n'y aura pas de nouveau Gouverneur. Trières reçoit désormais ses ordres de Berlin, directement. Ils sont signés de mon nom. Vous me rendez compte ; je rends compte à Berlin."),
    D("karl", "neutre", "Un bureau de moins entre le Reich et nous, Frau Direktorin."),
    D("eva", "neutre", "Un bureau de moins pour se tromper."),
    D("eva", "neutre", "Oberleutnant Strategger. Vous avez tenu le parc des blindés quatre jours avec des munitions pour deux. Vous êtes confirmé dans votre grade et dans votre commandement de Vermillon et du sud."),
    D("eva", "neutre", "Leutnant Stein. Vous avez défendu le Gouvernement le premier matin, tenu la mitrailleuse de l'escalier, et ramené la duchesse vivante à travers quatre jours de combats."), D("eva", "neutre", "Vous êtes promue Oberleutnant, à compter d'aujourd'hui."),
    N("Elle pose deux épaulettes sur le bureau, devant Adelheid. Elle ne les lui tend pas."),
    D("eva", "neutre", "Vous aurez le même grade. Vous ne commanderez pas les mêmes choses. Strategger, les troupes. Stein, les renseignements et les affaires civiles du sud. Vous me ferez vos rapports séparément."),
    N("Karl regarde les épaulettes, puis la Direktorin. Il ne regarde pas Adelheid."),
    D("karl", "neutre", "Séparément, Frau Direktorin. Pour que chacun de nous écrive ce que l'autre ne dit pas."),
    D("eva", "neutre", "Vous avez compris très vite, Oberleutnant. C'est pour ça que vous êtes confirmé."),
    D("karl", "rireMoqueur", "Le Gouverneur faisait pareil. Mais il prévenait en riant. Vous, vous prévenez franchement. Je ne sais pas ce que je préfère."),
    D("eva", "neutre", "Vous n'avez pas à préférer."),
    SI(e => !!d(e).renduePortail, [
      D("eva", "neutre", "Une dernière chose, Oberleutnant Stein. Au portail, vous aviez posé votre casque au bout de votre fusil. Pourquoi ?"),
      CHOIX([
        { t: "« Pour la duchesse. Elle se serait levée derrière moi. »", tag: "La vérité", effets: { soupcons: -4, traits: { lucidite: 1 } }, suite: [
          A("neutre", "Pour la duchesse, Frau Direktorin. Si j'avais chargé, elle se serait levée derrière moi. Elle me suit toujours."),
          D("eva", "neutre", "C'est la bonne réponse, parce que c'est la vraie. Vous auriez pu en inventer une meilleure. Vous ne l'avez pas fait. Je le note.")
        ] },
        { t: "« Une ruse. Pour approcher le bunker sans être abattue. »", tag: "Mentir", effets: { soupcons: 8 }, suite: [
          A("neutre", "Une ruse, Frau Direktorin. Pour approcher le bunker de gauche sans être abattue."),
          D("eva", "neutre", "Avec la duchesse derrière vous, et sans grenade. C'est une ruse très risquée. Je la noterai comme telle.")
        ] }
      ])
    ]),
    SORT("karl"),
    N("Karl sort le premier. Dans le couloir, il attend Adelheid. Il a allumé une cigarette, maladroitement, d'une seule main."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Félicitations, Stein. Elle vous a mise à ma hauteur pour que je vous surveille, et vous à la mienne pour que vous me surveilliez. Vous l'avez vu, j'espère."),
    A("neutre", "Je l'ai vu, Oberleutnant."),
    D("karl", "neutre", "Bien. Alors nous allons nous surveiller très correctement, vous et moi. Et nous ne nous ferons pas de cadeau. Ce sera plus simple que de faire semblant."),
    CHOIX([
      { t: "« Plus simple, et plus honnête. J'accepte. »", tag: "Accepter", effets: { rel: { karl: 1 }, traits: { discipline: 0.5 } }, suite: [
        A("neutre", "Plus simple, et plus honnête. J'accepte."),
        D("karl", "neutre", "Bien. Vous avez toujours été honnête quand ça ne coûtait rien. C'est déjà rare.")
      ] },
      { t: "« Ou nous pourrions lui envoyer les mêmes rapports. Elle ne saurait plus lequel de nous croire. »", tag: "S'entendre", effets: { rel: { karl: 2 }, soupcons: 3, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Ou nous pourrions écrire les mêmes rapports, Oberleutnant. Elle ne saurait plus lequel de nous deux vérifier l'autre."),
        N("Karl la regarde longtemps, la cigarette à mi-chemin."),
        D("karl", "neutre", "Elle le saurait en une semaine. Et elle nous ferait fusiller tous les deux pour la même raison. Non. Mais je retiens que vous l'avez proposé. Je ne le mettrai pas dans mon rapport."),
        P("Il ne le mettra pas. Il le gardera, pour le jour où il en aura besoin.")
      ] }
    ]),
    SORT("karl"), SORT("eva"),
    ALLER("c10r_io")
  ]);

  LC.scene("c10r_io", { acte: 43, lieu: "bureau-eva", nomLieu: "Le bureau de la Direktorin Achenhaus, le soir", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("Le soir, Adelheid revient à l'aile ouest avec le rapport sur les prisonniers du bataillon de travail. La Direktorin a fait savoir qu'elle voulait le lire le jour même, quelle que soit l'heure."),
    N("Le planton du couloir n'est pas à son poste. Il est parti chercher du café. La porte du bureau est entrouverte, et il y a de la lumière."),
    P("Il est vingt-trois heures. Je frappe, ou j'attends le planton ? Elle a dit quelle que soit l'heure."),
    N("Elle frappe, une fois, et pousse la porte."),
    N("Le bureau n'est plus le même que le matin. Les cartes ont disparu des murs. À leur place, des portraits. Partout."), N("Des grands, encadrés d'or, des petits, dans des cadres de bois, des photographies découpées dans des journaux et punaisées entre deux tableaux. Tous du même homme : des cheveux blancs mi-longs, une petite cicatrice au menton."),
    P("Io. Une quarantaine de fois. Elle a fait ça en une après-midi."),
    ENTRE("eva", "triste"),
    N("La Direktorin est assise au bureau, la casquette repoussée en arrière, une mèche défaite sur la joue. Elle tient dans ses deux mains un petit portrait encadré, à hauteur de visage."), N("Elle lui parle. Doucement, avec une voix qu'Adelheid ne lui connaissait pas, une voix presque d'enfant."),
    V("La Direktorin, au portrait", "…et ils ont tous été très courageux, et j'ai fait exactement comme tu as dit, j'ai gardé les écoles, tu verras, tu seras fier, tu seras tellement fier…"),
    N("Elle pose un baiser sur le verre. Puis elle relève les yeux."),
    N("Elle voit Adelheid dans l'encadrement de la porte, le dossier sous le bras."),
    N("Il ne se passe rien pendant trois secondes. La Direktorin ne lâche pas le portrait. Adelheid ne bouge pas. Dans le couloir, quelque part, le planton revient en sifflotant avec son café."),
    D("eva", "neutre", "Oberleutnant Stein."),
    A("neutre", "Frau Direktorin. Le rapport sur le bataillon de travail."),
    N("La Direktorin repose le portrait sur le bureau, face à elle, en l'ajustant d'un centimètre pour qu'il soit bien droit."), N("Elle essuie la trace de ses lèvres sur le verre avec son pouce. Elle tend la main pour le dossier."),
    D("eva", "neutre", "Posez-le ici. À côté du Leader."),
    N("Adelheid pose le dossier à côté du Leader. Il y a en réalité trois Leaders sur le bureau, et elle doit déplacer le plus petit pour faire de la place. Elle le déplace avec beaucoup de précaution."),
    D("eva", "neutre", "Merci. Attention à celui de gauche. C'est Cologne. Le carnaval de trente-quatre."),
    A("neutre", "Il est… très réussi, Frau Direktorin."),
    D("eva", "neutre", "Il l'est. Il était déguisé en marquise. Il avait fait les retouches de la robe lui-même. Les journaux n'ont pas osé en parler, et il a été déçu."),
    CHOIX([
      { t: "Sortir sans un mot de plus. Le plus vite possible, mais sans courir.", tag: "Sortir", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Je vous laisse travailler, Frau Direktorin. Bonne nuit."),
        D("eva", "neutre", "Bonne nuit, Oberleutnant. Fermez la porte. Et dites au planton qu'il a quatre jours d'arrêt. Pas pour le café. Pour la porte."),
        P("Quatre jours d'arrêt pour le planton. Pour moi, rien. Elle a décidé que je n'avais rien vu. Je n'ai rien vu.")
      ] },
      { t: "Faire comme si de rien n'était. Commenter le rapport.", tag: "Comme si de rien n'était", effets: { traits: { lucidite: 1 }, soupcons: -2 }, suite: [
        A("neutre", "Le bataillon compte deux cent cinquante-sept hommes valides, Frau Direktorin. Les ingénieurs en demandent cent pour l'usine."), A("neutre", "Je propose de leur donner ceux qui ont une formation technique, la liste est en annexe trois."),
        D("eva", "neutre", "Annexe trois. Bien."),
        N("Elle ouvre le dossier, trouve l'annexe trois, la parcourt. Elle a déjà repris sa voix habituelle. Seul le portrait, face à elle, rappelle ce qui s'est passé."),
        D("eva", "neutre", "C'est un bon rapport. Vous pouvez disposer. Et Oberleutnant : vous avez frappé. Je l'ai entendu. Je ne vous reproche rien."),
        P("Elle me dit qu'elle ne me reproche rien. Elle me dit surtout qu'elle a compris que j'avais tout vu.")
      ] },
      { t: "« Il doit être fier de vous, Frau Direktorin. »", tag: "Le Leader", effets: { soupcons: 4, traits: { empathie: 1 } }, suite: [
        A("neutre", "Il doit être fier de vous, Frau Direktorin. Pour les écoles."),
        N("La Direktorin la regarde. Longtemps. Ses yeux blancs ne disent rien du tout. Puis elle reprend le petit portrait, et le repose, de l'autre côté du dossier, plus loin d'Adelheid."),
        D("eva", "neutre", "Il le sera quand j'aurai fini. Pas avant. Bonne nuit, Oberleutnant."),
        P("Je n'aurais pas dû. C'était la seule chose ici qu'elle ne voulait pas partager.")
      ] }
    ]),
    N("Dans le couloir, le planton la croise avec sa tasse de café. Il la salue. Il ne se doute de rien."), N("Adelheid ne lui dit rien non plus. Elle marche jusqu'au bout du couloir, tourne à l'angle, et s'arrête contre le mur."),
    P("Quarante portraits. Une voix d'enfant. Et trois secondes plus tard, la voix qui a fait fusiller quatre-vingt-trois hommes contre un bunker."),
    P("Le Gouverneur avait peur d'elle. Je crois que je comprends pourquoi, maintenant. Ce n'est pas la cruauté. C'est qu'on ne sait jamais à laquelle des deux on parle."),
    SORT("eva"),
    ALLER("c10r_mission")
  ]);

  LC.scene("c10r_mission", { acte: 43, lieu: "bureau-eva", nomLieu: "Le bureau de la Direktorin Achenhaus, le lendemain", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le lendemain, à huit heures, la Direktorin la reçoit dans le même bureau. Les portraits sont toujours là. Personne n'en parle."),
    ENTRE("eva", "neutre"),
    D("eva", "neutre", "Vous rentrez à Vermillon demain, Oberleutnant, avec la duchesse. J'ai une mission pour vous."),
    D("eva", "neutre", "Le dossier de Vahl contient une section « Vermillon ». Elle est incomplète. Il y avait des réformateurs dans la garnison du duché, et parmi les Allemands civils installés au bourg."), D("eva", "neutre", "Vahl correspondait avec eux. Il ne les nomme pas tous : il protégeait ses sources."),
    D("eva", "neutre", "Vous les trouverez. Vous les tuerez."),
    A("neutre", "Ceux qui ont changé de camp depuis votre arrivée aussi, Frau Direktorin ? La moitié de la garnison de Fiedler a demandé à être réintégrée."),
    D("eva", "neutre", "Ceux-là d'abord. Ils ont trahi une fois le Gouverneur, une deuxième fois Vahl. Peu importe dans quel sens."), D("eva", "neutre", "Le fait qu'ils en soient capables suffit. Je n'ai pas besoin d'hommes qui changent de camp quand le vent tourne : le vent tournera encore."),
    D("eva", "neutre", "Une dernière chose. Elle est plus importante que la mission."),
    N("Elle ouvre un tiroir et en sort une chemise. Adelheid reconnaît la couverture. Ce sont ses propres rapports au Gouverneur, depuis le premier jour. Quatre ans. Une liasse épaisse comme une Bible."),
    D("eva", "neutre", "Je les ai lus cette nuit. Tous. Ils sont bons. Ils sont précis. Et il manque des choses."),
    D("eva", "neutre", "Je ne vous dirai pas lesquelles. Vous le savez. Je sais quand un rapport a été écrit pour être lu, plutôt que pour informer."), D("eva", "neutre", "Je sais quand il manque une phrase, parce que la phrase d'après n'a plus de raison d'être là."),
    D("eva", "froide", "Je veux tout, Oberleutnant. Même ce qui vous paraît insignifiant. Même ce qui n'a rien à voir avec la mission."), D("eva", "froide", "Qui dîne avec qui. Qui écrit à qui. Qui pleure, et pourquoi. C'est moi qui décide de ce qui est insignifiant. Pas vous."),
    D("eva", "neutre", "Aucune information ne m'échappe. Celles que vous ne me donnez pas, je les obtiens ailleurs. Et ensuite, je me demande pourquoi vous ne me les avez pas données."),
    CHOIX([
      { t: "« Vous aurez tout, Frau Direktorin. »", tag: "Tout", effets: { colonie: 2, traits: { discipline: 1 }, drapeaux: { promesseEva: "tout" } }, suite: [
        A("neutre", "Vous aurez tout, Frau Direktorin."),
        D("eva", "neutre", "C'est ce que vous aviez promis au Gouverneur. Nous verrons si vous tenez mieux vos promesses avec moi.")
      ] },
      { t: "« Les rapports d'avant étaient écrits pour le Gouverneur. Il aimait les choses bien racontées. »", tag: "Expliquer", effets: { traits: { lucidite: 1 }, soupcons: 2, drapeaux: { promesseEva: "explique" } }, suite: [
        A("neutre", "Les rapports d'avant étaient écrits pour le Gouverneur, Frau Direktorin. Il préférait les choses bien racontées aux choses complètes."),
        D("eva", "neutre", "C'est vrai. C'était un de ses défauts. Je n'ai pas ce défaut. Écrivez pour moi, maintenant.")
      ] }
    ]),
    N("Elle referme la chemise et la range. Puis elle prend sur le bureau une feuille dactylographiée et la tend à Adelheid. Une liste de quatre noms, avec des points d'interrogation."),
    D("eva", "neutre", "Ce que Vahl savait sur Vermillon, et qu'il a écrit. Le reste, c'est à vous de le trouver. Je veux les noms dans dix jours. Et les corps."),
    SORT("eva"),
    N("Dans le couloir, Adelheid lit la liste. Feldwebel Kröger, de la section de Fiedler. Deux soldats de la même section, Pfeiffer et Dorn."), N("Et une ligne, tout en bas, sans nom : « Le correspondant de Vermillon (code : oiseau ?) »."),
    P("Oiseau. Le code de mes lettres, il y a quatre ans. L'épingle de Vogel."),
    ALLER("c10r_retour")
  ]);
})();
