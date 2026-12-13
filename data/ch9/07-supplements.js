/* Chapitre IX — scènes supplémentaires de la route Colonie : les vendanges, la route de Trières, le mess, l'après-midi du
   premier jour, l'hôpital et la veillée des radicaux, le duel de tireurs, l'usine électrique, la nuit des réformateurs,
   les prisonniers. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort } = LC.c9;
  const vivant = e => !d(e).lichtMort;
  const rad = e => d(e).camp === "radicaux";

  /* ---------- acte 36 : les vendanges ---------- */
  LC.scene("c9_vendanges", { acte: 36, lieu: "fete", nomLieu: "La fête des vendanges, au bourg", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Fin septembre, la fête des vendanges. Des tonneaux en perce sur la place, des lanternes de papier aux fenêtres, des violons, un taureau à la broche offert par le château."), N("On danse jusqu'à l'aube. On n'a pas dansé comme ça depuis la Saint-Jean, et avant la Saint-Jean, depuis vingt ans."),
    N("La garnison de la Colonie est là, une partie, sans armes. Les soldats de Fiedler ont appris trois danses d'Argoos."), N("Ceux de Karl n'en ont appris aucune. Les deux groupes ne se mélangent pas. Les filles du bourg ont remarqué ; elles dansent avec ceux de Fiedler."),
    ENTRE("alexandra", "joie"),
    N("Alexandra est là, en robe de laine verte, les cheveux relevés. Pour la première fois, les fils des familles nobles du duché l'invitent à danser."), N("Pas comme on invite une enfant pour faire plaisir à son père : comme on invite une jeune femme, en rougissant, en s'y reprenant à deux fois."),
    N("Le fils du sire de Malvau. Le neveu du chambellan. Un garçon de la maison d'Ours, très grand, qui lui marche sur les pieds et s'excuse pendant toute la danse."), N("Elle danse avec chacun, une fois. Elle remercie chacun, poliment. Elle ne danse jamais deux fois avec le même."),
    P("Elle a appris ça seule. Une fois chacun, et merci. Pas de favori, pas de jaloux, pas de père qui vient demander au Duc. Je ne lui ai pas appris ça. Je ne savais même pas que ça s'apprenait."),
    ENTRE("karl", "rireMoqueur"),
    D("karl", "rireMoqueur", "La petite démone fait des ravages, Stein. Dans six mois, ils se battront en duel pour elle."), D("karl", "rireMoqueur", "Dans un an, le Gouverneur la mariera à l'un d'eux pour avoir son père. Ou à un de nos officiers pour avoir le duché. Il a déjà une liste."),
    A("neutre", "Il a toujours une liste, Oberleutnant."),
    D("karl", "neutre", "Celle-là, il me l'a montrée. Votre frère est dessus. En troisième position. Derrière un Hauptmann de l'état-major et un comte de Germie qu'on voudrait acheter."),
    SORT("karl"),
    N("Plus tard, quand les violons ralentissent, Alexandra vient s'asseoir à côté de sa préceptrice, sur le banc de pierre sous le tilleul de la place."), N("Elle est essoufflée, les joues rouges, une mèche défaite."),
    D("alexandra", "joie", e => "Tu ne danses pas, " + appel(e) + " ? À la Saint-Jean, tu as dansé."),
    CHOIX([
      { t: "Danser avec elle. Une fois.", tag: "Danser", effets: { alexandra: 3, soupcons: -2, traits: { empathie: 1 } }, suite: [
        N("Adelheid se lève et lui tend la main. Alexandra rit, surprise, et la prend. Elles dansent la danse des vendanges, celle où l'on tourne en se tenant par les avant-bras, de plus en plus vite."), N("Les violons accélèrent pour elles. Les gens s'écartent pour regarder la duchesse et la femme de la Colonie tourner sous les lanternes."),
        N("À la fin, elles sont toutes les deux à bout de souffle. Alexandra rit si fort qu'elle doit s'asseoir par terre, dans sa robe verte."),
        P("Une danse. Les gens du bourg en parleront jusqu'à Noël. Karl aussi, à Trières, dans son rapport. Je m'en moque. C'est la première chose de la journée dont je me moque.")
      ] },
      { t: "« Je danse une fois par an. C'était à la Saint-Jean. »", tag: "Refuser", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Je danse une fois par an. C'était à la Saint-Jean. Le quota est atteint."),
        D("alexandra", "rire", "Tu as un quota pour danser ?"),
        A("neutre", "J'ai un quota pour tout. C'est allemand."),
        N("Alexandra repart danser. Adelheid la regarde tourner sous les lanternes, dans sa robe verte, une tête au-dessus des autres filles. Elle se demande à quel moment c'est arrivé. Elle ne trouve pas.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c9_conseil_alex")
  ]);

  /* ---------- acte 37 : la route de Trières, le mess ---------- */
  LC.scene("c9_route", { acte: 37, lieu: "route-controle", nomLieu: "La route de Trières, en novembre", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("La voiture de l'état-major vient les chercher au château, un matin de gel. Une Mercedes noire, un chauffeur en uniforme, des petits drapeaux de la Colonie aux ailes avant."), N("Le Gouverneur l'a envoyée lui-même. Il n'envoie pas sa voiture pour n'importe qui."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra s'assoit à l'arrière, droite, les mains sur les genoux, dans sa robe de voyage bleu nuit. Elle regarde défiler le duché."), N("Les champs gelés. Les villages. Les postes de contrôle de la Feldgendarmerie, un toutes les deux lieues."),
    N("Au poste du pont du moulin, la barrière neuve est peinte en rouge et blanc. Elle a été reconstruite par deux garçons du village, l'été dernier, sur l'ordre de la duchesse."), N("Les deux garçons sont là, d'ailleurs : ils gardent la barrière avec les soldats, comme elle l'avait ordonné. Ils saluent la voiture. Les soldats aussi."),
    SI(e => d(e).alexMoulin, [P("Elle a fait ça. Un jugement de quinze lignes, à quatorze ans, et deux garçons qui saluent la voiture d'un Gouverneur sous une barrière qu'ils avaient brûlée.")], [P("Le pont du moulin. La barrière, les sacs de sable, les soldats. On dirait qu'elle a toujours été là. C'est le but des barrières.")]),
    D("alexandra", "neutre", e => "Qu'est-ce que je dois faire, à Trières, " + appel(e) + " ? Le Gouverneur ne m'invite pas pour me montrer un film de montagne, cette fois."),
    A("neutre", "Non. Il t'invite pour te montrer à quarante officiers. Pour leur prouver que la Colonie peut faire d'une fille d'Argoos ce qu'elle veut."),
    D("alexandra", "neutre", "Et il peut ?"),
    CHOIX([
      { t: "« Il le croit. Laisse-le le croire. C'est ta meilleure protection. »", tag: "Le laisser croire", effets: { colonie: 2, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Il le croit. Laisse-le le croire. Tant qu'il croit que tu es sa preuve, personne ne te touchera. Les preuves, on les garde sous verre."),
        D("alexandra", "neutre", "Je n'aime pas être sous verre."),
        A("neutre", "Personne n'aime. Mais on y survit très bien.")
      ] },
      { t: "« Non. Il ne peut pas. Et c'est toi qui le lui montreras, quand ce sera le moment. »", tag: "Non", effets: { alexandra: 2, colonie: -1, traits: { empathie: 0.5 } }, suite: [
        A("neutre", "Non. Il ne peut pas. Personne ne peut faire de toi ce qu'il veut, plus maintenant. Même pas moi. Et un jour, tu le lui montreras. Choisis bien le jour."),
        D("alexandra", "determination", "Comment je saurai que c'est le bon ?"),
        A("neutre", "Tu le sauras parce que tu auras peur. Le bon jour, on a toujours peur.")
      ] }
    ]),
    N("Après le dernier poste, la route monte vers Trières. On voit la ville au loin, dans la plaine, avec ses cheminées d'usine, sa tour de contrôle et, au-delà, une forme pâle, haute, irrégulière, qui scintille faiblement au soleil d'hiver, même éteinte. Le miroir."),
    D("alexandra", "surprise", "C'est ça ? Le portail ? D'où vous êtes venus ?"),
    A("neutre", "C'est ça. Il s'ouvre dans un mois. Pour six heures. Le Gouverneur le passera avec son plan sous le bras."),
    D("alexandra", "neutre", "Il est plus petit que je l'imaginais. Et plus laid."),
    P("Plus petit et plus laid. Trente mille hommes sont passés par ce trou, avec des chars et des tracteurs. Elle a raison. Il est laid. Je ne l'avais jamais vu laid."),
    SORT("alexandra"),
    ALLER("c9_arrivee")
  ]);

  LC.scene("c9_mess", { acte: 37, lieu: "bureau-gouverneur", nomLieu: "Le bureau du Gouverneur, la veille de la conférence", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Le soir de l'arrivée, le Gouverneur la fait appeler dans son bureau. Seule. Il est en bras de chemise, les pieds sur le bureau, un cigare éteint aux dents."), N("Sur la carte du continent, sous le verre, il a ajouté des flèches au crayon gras. Beaucoup de flèches. Elles partent toutes de Trières."),
    ENTRE("gouverneur", "joie"),
    D("gouverneur", "joie", "Stein ! Asseyez-vous, pour une fois. Vous avez vu la petite ? Vous avez vu la tête de mes officiers quand elle est descendue de la voiture ?"), D("gouverneur", "joie", "Le général Dietrich a laissé tomber son monocle. Il n'en a pas, de monocle. Il a laissé tomber quelque chose, en tout cas."),
    D("gouverneur", "neutre", "Demain, je demande la guerre. Vous le savez. Strategger vous l'a dit, il dit tout, c'est un homme sans pudeur. Vahl dira non."), D("gouverneur", "neutre", "Les tièdes diront non. L'état-major dira oui. Et moi, j'aurai besoin de quelqu'un qui dira oui sans être de l'état-major."),
    D("gouverneur", "sourireCruel", "Quelqu'un qui connaît les indigènes. Qui a vécu chez eux, qui les aime, presque. Et qui dira quand même : il faut la guerre. Ça vaudrait vingt signatures de généraux, ça, Stein."),
    N("Il retire ses pieds du bureau. Il se penche vers elle. Il ne sourit plus."),
    D("gouverneur", "neutre", "Je ne vous l'ordonne pas. Je vous le demande. C'est très rare, que je demande. Profitez-en, ça ne durera pas."),
    CHOIX([
      { t: "« Je le dirai, Excellence. »", tag: "Promettre", effets: { colonie: 4, rel: { gouverneur: 2 }, drapeaux: { promesseGuerre: true } }, suite: [
        A("neutre", "Je le dirai, Excellence."),
        D("gouverneur", "joie", "Voilà. Je savais que je pouvais compter sur vous. Vous savez pourquoi ? Parce que vous détestez qu'on vous doive quelque chose, comme moi. Et je vous ai donné dix jours de ski."),
        P("Je l'ai promis. Une chaîne de plus. Il les collectionne, mes chaînes. Il a toujours su où étaient les anneaux.")
      ] },
      { t: "« Je dirai ce que je pense, Excellence. Je ne sais pas encore ce que ce sera. »", tag: "Réserver", effets: { traits: { lucidite: 1 }, rel: { gouverneur: -1 } }, suite: [
        A("neutre", "Je dirai ce que je pense, Excellence. Je ne sais pas encore ce que ce sera. Je le saurai demain, en vous écoutant."),
        D("gouverneur", "rireMoqueur", "« En vous écoutant. » Vous me flattez. Vous me flattez pour ne pas me répondre. C'est la technique de Vahl. Vous passez trop de temps à boire son thé."),
        N("Il remet ses pieds sur le bureau. Il rallume son cigare. L'entretien est fini. Il ne la congédie pas : il la laisse partir, ce qui est pire.")
      ] },
      { t: "« La guerre maintenant détruira tout ce que nous avons construit ici. Je ne peux pas le dire. »", tag: "Refuser", effets: { colonie: -4, rel: { gouverneur: -3 }, soupcons: 5, drapeaux: { refusGuerre: true } }, suite: [
        A("neutre", "La guerre maintenant détruira tout ce que nous avons construit ici, Excellence. Les routes, le dispensaire, la confiance d'une duchesse. Je ne peux pas le dire. Je ne le pense pas."),
        N("Il la regarde longtemps. Il ne se met pas en colère. Il sourit, lentement, et c'est le sourire qu'elle lui a vu devant les chevaliers de Romen."),
        D("gouverneur", "sourireCruel", "Merci, Stein. Vous venez de répondre à une question que je ne vous ai pas posée."), D("gouverneur", "sourireCruel", "Je me demandais de quel côté vous seriez, le jour où il faudrait choisir. Maintenant, je sais. C'est reposant, de savoir."),
        P("Il sait. Et il me laisse partir. Il ne fait jamais rien sans raison. Il me laisse partir parce qu'il a encore besoin de moi, ou parce qu'il n'en a plus besoin du tout.")
      ] }
    ]),
    SORT("gouverneur"),
    ALLER("c9_conference")
  ]);

  /* ---------- acte 38 : l'après-midi du premier jour ---------- */
  LC.scene("c9_apresmidi", { acte: 38, lieu: "trieres-guerre", nomLieu: "Trières, l'après-midi du premier jour", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le message passe en boucle, toute la matinée, sur un enregistrement que quelqu'un a fait et que personne n'arrive à arrêter."), N("La voix du Gouverneur, légère, avec un sourire dedans. « Éliminez cette souillure. Heil Io. » Toutes les vingt minutes, dans tous les postes de radio de la Colonie."),
    N("À midi, les chars de l'état-major sortent du parc des blindés. Huit Panzer, dans la rue principale, en colonne."), N("Ils tirent sur le Gouvernement, sur l'usine électrique, sur tout ce qui porte un brassard blanc."),
    EFFET("secousse"),
    ENTRE("soldat-rad", "colere"), ENTRE("soldat-ref", "peur"),
    N("Les soldats qui hésitaient depuis l'aube choisissent, maintenant. Pas avec leur tête : avec leurs voisins de chambrée. Une caserne entière passe aux radicaux parce que son sergent-chef était un ami du Gouverneur."), N("Une autre passe aux réformateurs parce que son lieutenant avait pris le thé chez Vahl. On tire sur des gens avec qui on a mangé la veille."),
    SORT("soldat-rad"), SORT("soldat-ref"),
    ENTRE("alexandra", "neutre"), SI(vivant, [ENTRE("licht", "inquiet")]),
    N(e => rad(e) ? "Ils quittent le Gouvernement à quatorze heures, avec les derniers radicaux, par la rue de l'arsenal, en portant les blessés. Karl ferme la marche, une MG42 sur la hanche. Ils doivent rejoindre le parc des blindés, au nord. Ils n'y arrivent pas : une contre-attaque réformatrice coupe la rue au carrefour des Tanneurs, à quinze heures." : "Ils quittent le Gouvernement à quatorze heures, quand les chars radicaux commencent à le bombarder. Kessler leur ordonne de rejoindre l'usine électrique, au sud. Ils n'y arrivent pas : la colonne de Panzer de Karl reprend la place d'armes à quinze heures, et coupe la ville en deux."),
    N("Ils se retrouvent du mauvais côté. Trois personnes, dans une ville en guerre, entre deux camps qui tirent sur tout ce qui n'a pas le bon brassard."),
    N("Dans une rue latérale, un soldat blessé, assis contre un mur, une jambe arrachée sous le genou, un garrot mal serré."), N("Il a un brassard. Pas du bon camp. Il les regarde passer. Il ne lève pas son fusil. Il demande de l'eau."),
    CHOIX([
      { t: "Lui donner de l'eau. Resserrer son garrot.", tag: "L'eau", effets: { alexandra: 2, traits: { empathie: 1 } }, suite: [
        N("Adelheid s'agenouille. Elle resserre le garrot, avec un bout de bois pour faire levier."), N("Alexandra lui donne à boire, à la gourde, en lui tenant la tête. Il boit. Il dit merci, en allemand, avec un accent de Souabe."),
        V("Le soldat", "Danke. Danke, Fräulein. Ma mère… dites à ma mère…"),
        N("Il ne dit pas quoi. Il s'évanouit. Ils le laissent là, à l'abri d'une porte cochère. Quelqu'un viendra. Ou pas."),
        P("Il était de l'autre camp. Ce matin, il aurait tiré sur nous. Cet après-midi, il demande de l'eau."), P("Demain, s'il vit, il tirera de nouveau. C'est ça, une guerre de frères : on donne à boire à quelqu'un qu'on tuera peut-être après-demain.")
      ] },
      { t: "Passer. Ne pas s'arrêter. Pas de son camp, pas de temps.", tag: "Passer", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [
        N("Elle passe sans s'arrêter, en poussant Alexandra devant elle. Le soldat les regarde passer. Il ne redemande pas d'eau."),
        D("alexandra", "colere", "Il avait soif !"),
        A("neutre", "Il avait le mauvais brassard. Et nous n'avons pas le temps d'avoir de la pitié pour tout le monde, Sophie. Aujourd'hui, la pitié, c'est une balle dans le dos."),
        P("Elle ne me le pardonnera pas tout de suite. Elle me le pardonnera peut-être quand elle aura passé trois jours dans cette ville.")
      ] }
    ]),
    N("Vers dix-sept heures, le ciel devient noir de fumée. Le Gouvernement brûle, au centre de la ville."), N("L'usine électrique tourne encore ; les lampadaires de Trières s'allument à dix-huit heures précises, au-dessus des rues pleines de morts. Quelqu'un, à l'usine, a appuyé sur le bouton, comme tous les soirs."),
    SORT("alexandra"), SI(vivant, [SORT("licht")]),
    ALLER("c9_cave_tailleur")
  ]);

  /* ---------- radicaux : l'hôpital, la veillée, le duel ---------- */
  LC.scene("c9r_hopital", { acte: 39, lieu: "salle-a-manger", nomLieu: "L'hôpital de campagne des radicaux, l'ancien mess", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Les lignes radicales. L'ancien mess des officiers, au nord de la place d'armes, transformé en hôpital de campagne."), N("Les tables du mess servent de tables d'opération. Les nappes blanches de l'été sont devenues des pansements."),
    N("Un médecin pour quatre-vingts blessés. Deux infirmières. Le Stabsarzt Brenner, celui du dispensaire de Vermillon, les manches retroussées jusqu'aux coudes, du sang jusqu'aux coudes aussi."), N("Il ne la reconnaît pas tout de suite. Puis il voit Alexandra derrière elle."),
    V("Le Stabsarzt Brenner", "Madame ! Vous ! Vous parlez allemand et la langue d'ici, et vous ne tremblez pas. Restez. J'ai besoin de quelqu'un qui tient des choses sans trembler."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra reste. Elle tient des lampes, des cuvettes, des mains. Elle tient la jambe d'un soldat de dix-neuf ans pendant que Brenner scie au-dessus du genou, sans éther, parce qu'il n'y a plus d'éther."), N("Elle ne tremble pas. Elle chante quelque chose au soldat, en langue d'Argoos, une berceuse de nourrice. Il ne comprend pas les mots. Il se calme quand même."),
    P("Elle a quinze ans. Elle tient une jambe pendant qu'on la scie, et elle chante une berceuse. Aucune école ne m'a appris ça. Aucune école ne le lui a appris non plus."),
    N("Au fond de la salle, il y a trois blessés avec des brassards blancs. Des prisonniers. Les infirmières les soignent en dernier."), N("Un sous-officier radical, le bras en écharpe, s'approche d'eux avec un pistolet. Il dit qu'il ne va pas gaspiller de la morphine pour des traîtres. Il arme."),
    ENTRE("soldat-rad", "colere"),
    CHOIX([
      { t: "S'interposer. « Ce sont des blessés, sergent. Des soldats allemands. »", tag: "S'interposer", effets: { alexandra: 2, colonie: -2, traits: { empathie: 1 }, drapeaux: { prisonniersSauves: true } }, suite: [
        A("neutre", "Ce sont des blessés, sergent. Des soldats allemands. Le Gouverneur a dit d'éliminer la souillure. Il n'a pas dit d'achever les blessés dans un hôpital."),
        V("Le sergent", "Le Gouverneur est mort, Frau Leutnant."),
        A("neutre", "Raison de plus pour ne pas lui faire dire ce qu'il n'a pas dit."),
        N("Il hésite. Il regarde la Leutnant en noir, la jeune femme qui tient une cuvette de sang derrière elle, le médecin qui ne lève même pas les yeux de sa table."), N("Il désarme son pistolet. Il s'en va en crachant par terre."),
        D("alexandra", "neutre", "Merci."),
        A("neutre", "Ne me remercie pas. Demain, il le fera quand je ne serai pas là.")
      ] },
      { t: "Ne pas intervenir. Ce sont des traîtres, et ce n'est pas ton hôpital.", tag: "Laisser", effets: { colonie: 3, alexandra: -4, traits: { discipline: 1 } }, suite: [
        N("Elle ne bouge pas. Trois coups de feu, dans le fond de la salle. Les autres blessés ne tournent même pas la tête."), N("Brenner continue de coudre, sans lever les yeux. Ses mains tremblent un peu plus, après."),
        N("Alexandra a lâché la cuvette. Le sang s'étale sur le parquet du mess. Elle ne la ramasse pas."), N("Elle regarde sa préceptrice, longtemps, sans rien dire, comme on regarde quelqu'un qu'on vient de rencontrer."),
        P("Ce n'est pas mon hôpital. Ce n'est pas ma guerre de frères. C'est mon camp. Je l'ai choisi. Ce que fait mon camp, je l'ai choisi aussi.")
      ] }
    ]),
    SORT("soldat-rad"), SORT("alexandra"),
    ALLER("c9r_arsenal")
  ]);

  LC.scene("c9r_veillee2", { acte: 39, lieu: "salon-gouverneur", nomLieu: "La chapelle ardente du Gouverneur, la deuxième nuit", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("La deuxième nuit. Karl a fait ramener le corps du Gouverneur dans les lignes radicales, par la rue de l'arsenal, sous le feu, sur un brancard porté par six hommes dont deux sont morts en route."), N("Il est exposé dans le salon de l'hôtel des officiers, sur une table couverte du drapeau de la Colonie."),
    N("On lui a fermé les yeux. On lui a remis une veste d'uniforme propre, sur la chemise ensanglantée. On n'a pas réussi à effacer le sourire."), N("Les soldats défilent devant lui toute la nuit, par groupes de trois, le casque sous le bras. Certains pleurent. La plupart ne pleurent pas : ils jurent."),
    ENTRE("karl", "neutre"),
    N("Karl est debout à la tête de la table, au garde-à-vous, depuis trois heures. Quand Adelheid entre, il ne bouge pas."), N("Il parle sans la regarder, en fixant le mur d'en face, où il n'y a plus de portrait d'Io : il est tombé pendant l'après-midi, sous un obus, et on l'a posé contre le mur, le verre brisé."),
    D("karl", "neutre", "Il m'a recruté à Berlin, il y a dix ans. Dans une brasserie. J'avais perdu un œil en Espagne et une femme à Munich, et je buvais."), D("karl", "neutre", "Il m'a dit : « Strategger, vous avez l'air d'un homme qui ne croit plus à rien. Parfait. Moi non plus. Venez, on va construire quelque chose. »"),
    D("karl", "neutre", "On a construit quelque chose, Stein. Une ville, sur une plaine de boue. Une colonie, au bout d'un miroir. Et un professeur de grammaire nous l'a prise en une matinée, pendant qu'on dormait."),
    N("Dans un coin du salon, quatre soldats commencent à chanter. Une chanson de marche, à voix basse, très lente, comme on ne la chante jamais."), N("D'autres reprennent. Toute la salle chante, à voix basse, autour du mort."),
    SI(vivant, [ENTRE("licht", "triste"), N("Licht chante aussi, au fond, le calot à la main. Il connaît toutes les paroles. Il chante faux. Personne ne lui en veut.")]),
    ENTRE("alexandra", "triste"),
    N("Alexandra est restée à la porte. Elle ne connaît pas la chanson. Elle regarde le mort, sur la table, sous son drapeau."), N("L'homme qui lui a offert un cocktail avec un parapluie. L'homme qui voulait la guerre. L'homme qui disait qu'elle était la seule chose de ce continent qu'il regretterait."),
    CHOIX([
      { t: "S'approcher de la table. Saluer le mort.", tag: "Saluer", effets: { colonie: 3, rel: { karl: 2 } }, suite: [
        N("Elle s'approche de la table. Elle claque des talons. Elle salue, le bras tendu, comme on le lui a appris à l'école des cadettes, comme on le fait pour les morts du Reich."), N("Karl, à la tête de la table, la salue en retour. C'est la première fois."),
        P("Il voulait brûler ce continent. Il m'a appris à skier. Il a ri de tout, jusqu'au bout. Je le salue pour les trois.")
      ] },
      { t: "Rester à la porte, avec Alexandra.", tag: "La porte", effets: { alexandra: 2, traits: { empathie: 0.5 } }, suite: [
        N("Elle reste à la porte, à côté d'Alexandra. Elles regardent la salle chanter."), N("Au bout d'un moment, Alexandra lui prend la main, comme elle le faisait à neuf ans, dans les couloirs du château, quand il y avait de l'orage."),
        D("alexandra", "neutre", "Il était cruel."),
        A("neutre", "Oui."),
        D("alexandra", "triste", "Il était drôle."),
        A("neutre", "Oui. Les deux. C'est le plus difficile à pardonner, chez les gens : quand ils sont les deux.")
      ] }
    ]),
    SORT("karl"), SORT("alexandra"), SI(vivant, [SORT("licht")]),
    ALLER("c9r_jour3")
  ]);

  LC.scene("c9r_duel", { acte: 39, lieu: "toits", nomLieu: "Les toits de la rue de l'Arsenal, le troisième soir", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le soir du troisième jour, un tireur réformateur s'installe dans le clocher du temple luthérien, à quatre cents mètres du parc des blindés."), N("En une heure, il tue cinq radicaux. Des hommes qui allaient chercher de l'eau, qui fumaient une cigarette à l'abri d'un char, qui se penchaient pour lacer une botte."),
    ENTRE("karl", "colereFroide"),
    D("karl", "colereFroide", "Stein. Le clocher. Il me tue un homme toutes les douze minutes. J'ai compté. Il a un Mauser à lunette, comme le vôtre. Il est meilleur que tous les miens. Je veux savoir s'il est meilleur que vous."),
    SORT("karl"),
    N("Les toits de la rue de l'Arsenal. Elle rampe sur les tuiles, avec le fusil à lunette d'un tireur mort et trois cartouches."), N("Alexandra est derrière elle, allongée dans une gouttière, avec les jumelles. Elles ne parlent pas. Elles ont appris, depuis trois jours, à se comprendre sans parler."),
    ENTRE("alexandra", "determination"),
    N("Le clocher. Quatre ouvertures, une par face. Il tire depuis l'une des quatre. Il change après chaque tir. Il est bon."),
    D("alexandra", "neutre", "L'ouverture est. Il vient de tirer. Je vois la fumée. Il va changer."),
    P("Il va changer. Pour laquelle ? Nord, sud, ouest. Il a tiré par l'est, avant par le sud, avant par le nord. Il tourne dans le sens des aiguilles d'une montre. Ou il veut qu'on le croie."),
    CHOIX([
      { t: "Viser l'ouverture sud. Il tourne : est, sud.", tag: "Sud", effets: {}, suite: [
        N("Elle vise le sud. Elle attend. Une minute. Deux. Le canon d'un fusil apparaît. À l'ouverture nord."),
        EFFET("tir"),
        SI(e => (e.traits.lucidite || 0) >= 13, [
          N("Mais Alexandra a vu la lumière du soleil couchant se refléter sur la lunette, au nord, une demi-seconde avant. Elle a poussé le bras de sa préceptrice."), N("La balle du réformateur passe dans la gouttière, entre elles deux. Celle d'Adelheid, au nord, ne passe pas à côté."),
          EFFET("mort"),
          D("alexandra", "neutre", "Il ne tournait pas. Il voulait qu'on le croie."),
          A("neutre", "Je sais. Tu l'as vu avant moi.")
        ], [
          N("Elle se retourne trop tard. La balle du réformateur la prend à l'épaule, la soulève, la rejette sur les tuiles. Elle glisse vers le bord du toit. La gouttière."),
          ECHEC("Le clocher", ["Il ne tournait pas. Il voulait qu'on le croie. Les bons tireurs veulent toujours qu'on croie quelque chose.", "Alexandra t'attrape par le col, au bord du toit. Elle te retient. Elle se lève pour te tirer, et le clocher tire une deuxième fois.", "Il fallait regarder où il ne voulait pas qu'on regarde. Ou laisser quelqu'un regarder pour toi."])
        ])
      ] },
      { t: "Demander à Alexandra d'observer les quatre ouvertures en même temps, et tirer quand elle dit « maintenant ».", tag: "Ses yeux", effets: { alexandra: 2, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Les quatre. Tu regardes les quatre. Tu me dis laquelle, et quand. Je ne regarde que la lunette."),
        N("Alexandra ne cligne pas des yeux pendant trois minutes. Puis elle souffle, sans bouger les lèvres."),
        D("alexandra", "determination", "Nord. Maintenant."),
        EFFET("tir"),
        N("Le tireur du clocher apparaît à l'ouverture nord au moment exact où la balle y arrive. Il bascule en avant, par-dessus le rebord, et tombe dans la rue, quarante mètres plus bas, avec son fusil."),
        EFFET("mort"),
        P("Ses yeux, ma main. Le Gouverneur aurait dit que c'était une belle allégorie de la Colonie. Il aurait ri.")
      ] },
      { t: "Ne pas jouer son jeu. Faire tirer le char numéro un dans le clocher.", tag: "Le canon", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [
        A("neutre", "Oberleutnant. Votre char numéro un. Un obus explosif dans le clocher. Les quatre ouvertures en même temps."),
        N("Le Panzer pivote. Un seul obus. Le haut du clocher disparaît dans un nuage de pierre et de poussière. La cloche tombe dans la nef, avec un son qu'on entend dans toute la ville, comme un glas."),
        EFFET("secousse"),
        D("karl", "joie", "Pas élégant. Mais je n'ai jamais eu de goût."),
        P("Un temple luthérien. Le seul de Trières. Vahl y faisait prier pour nous, le premier soir. Je n'avais pas le temps de jouer.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c9r_nuit3")
  ]);

  /* ---------- réformateurs : l'usine, la nuit, les prisonniers ---------- */
  LC.scene("c9f_usine", { acte: 39, lieu: "chantier-petrole", nomLieu: "L'usine électrique, le deuxième jour", tenue: "colonie", garde: "forte", presents: [] }, [
    N("L'usine électrique. Le cœur des lignes réformatrices. Trois turbines, une cheminée, des transformateurs entourés de barbelés, et la salle de contrôle où un ingénieur appuie chaque soir sur le bouton des lampadaires, à dix-huit heures précises. Il l'a encore fait hier, sous les obus."),
    ENTRE("kessler", "fatigue"),
    D("kessler", "fatigue", "Stein ! Vous êtes vivante ! L'Oberst va… il va faire une tasse de thé, sûrement. C'est sa façon de pleurer."),
    D("kessler", "neutre", "Les radicaux attaquent l'usine depuis ce matin. Par le nord, avec deux chars et une section de lance-flammes."), D("kessler", "neutre", "S'ils prennent les turbines, ils coupent le courant de l'hôpital et de la radio. On perd la radio, on perd la guerre : c'est elle qui dit aux casernes qui a gagné."),
    ENTRE("lf-rad", "neutre"),
    N("L'attaque reprend à midi. Les chars radicaux restent en retrait, sur la place, et tirent au canon sur la façade de l'usine."), N("Les sapeurs aux lance-flammes avancent derrière les murets du parking, sous la couverture des chars, vers les transformateurs."),
    EFFET("secousse"),
    ENTRE("alexandra", "neutre"), SI(vivant, [ENTRE("licht", "determination")]),
    SI(vivant, [D("licht", "determination", "Les transformateurs. S'ils les touchent avec les lance-flammes, tout saute. Il y a de l'huile dedans. Des tonnes. On l'apprend à l'école, pour les attaquer.")]),
    CHOIX([
      { t: "Prendre la MG42 du toit de la salle des turbines, et tenir le parking.", tag: "La MG42", effets: { colonie: -2, traits: { discipline: 1 }, drapeaux: { usineMG: true } }, suite: [
        N("Le toit de la salle des turbines. Une MG42 abandonnée par son servant, mort à côté, la bande engagée."), N("Elle prend sa place. Alexandra tient la bande, à genoux dans le gravier du toit, sans qu'on le lui demande."),
        EFFET("tir"),
        N("Les sapeurs, dans le parking, entre les murets. Elle balaie à hauteur de muret."), N("Les réservoirs des lance-flammes éclatent les uns après les autres, comme des pétards de Saint-Jean. Le parking brûle. Les chars radicaux reculent."),
        EFFET("eclair"), EFFET("mort:lf-rad"),
        D("kessler", "joie", "Ils reculent ! Ils reculent !"),
        P("Vingt balles par seconde. Le premier jour, je l'avais fait pour le Gouverneur, dans une autre version de cette guerre, dans une autre de mes vies."), P("Aujourd'hui, pour Vahl. Les balles ne font pas la différence.")
      ] },
      { t: "Couper le courant des transformateurs. Sans huile chaude, les lance-flammes ne font pas tout sauter.", tag: "Couper", effets: { traits: { lucidite: 2 }, colonie: -1, drapeaux: { usineCoupee: true } }, suite: [
        A("neutre", "Coupez les transformateurs. Tout de suite. L'huile refroidit en dix minutes, sans courant. Un transformateur froid brûle, mais il n'explose pas."),
        D("kessler", "inquiet", "L'hôpital… la radio…"),
        A("neutre", "Les groupes électrogènes de l'hôpital. Une heure d'autonomie. Une heure sans radio, ce n'est pas une guerre perdue. Une usine qui saute, si."),
        N("L'ingénieur abaisse les grandes manettes, une par une. Les turbines ralentissent. Le silence, dans l'usine, est presque pire que les obus. Quand les sapeurs radicaux atteignent les transformateurs, ils les brûlent."), N("Ils ne sautent pas. Les lance-flammes, sans cible qui explose, ne sont plus que des lance-flammes. Les fusiliers de Kessler les abattent à la sortie du parking."),
        SI(vivant, [D("licht", "joie", "Ça ne figurait pas dans le manuel ! Il faudra le leur écrire, à l'école !")])
      ] }
    ]),
    SORT("lf-rad"), SORT("kessler"), SORT("alexandra"), SI(vivant, [SORT("licht")]),
    ALLER("c9f_haller")
  ]);

  LC.scene("c9f_nuit2", { acte: 39, lieu: "etude", nomLieu: "La bibliothèque de Vahl, la deuxième nuit", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("La deuxième nuit. Vahl parle à la radio. Pas un message enregistré : il parle en direct, toutes les heures, jusqu'à l'aube, de sa voix calme, triste, avec des subjonctifs."),
    ENTRE("vahl", "triste"),
    V("Vahl, à la radio", "« Soldats de la Colonie. Je ne vous demande pas de m'aimer. Je vous demande de rentrer chez vous vivants. Vos femmes et vos enfants vous attendent à Brême, à Hambourg, à Munich. Ils ne vous attendent pas dans un fossé de Trières. Posez vos armes. Il n'y aura pas de représailles. Vous avez ma parole. »"),
    V("Vahl, à la radio", "« Le Gouverneur était un homme courageux. Je le dis, et je le pense. Il est mort pour ce qu'il croyait. Je ne vous demande pas de mourir pour ce que je crois. Je vous demande de vivre, et d'en discuter après. »"),
    N("Entre deux messages, il sert le thé. Il ne le boit pas. Il le laisse refroidir dans la tasse. Il en sert un autre, une heure plus tard, qu'il ne boit pas non plus."),
    D("vahl", "neutre", "Onze hommes sont passés de notre côté, ce soir. Onze, sur deux mille. Le Gouverneur, avec un seul message, en a fait passer huit cents de l'autre."), D("vahl", "neutre", "Il savait parler. Je sais seulement avoir raison. Ce n'est pas la même chose, dans une guerre."),
    CHOIX([
      { t: "« Parlez-leur de leurs mères, Herr Oberst. Pas de leurs femmes. »", tag: "Conseiller", effets: { traits: { lucidite: 1 }, drapeaux: { conseilVahl: true } }, suite: [
        A("neutre", "Parlez-leur de leurs mères, Herr Oberst. Pas de leurs femmes. Un soldat de vingt ans n'a pas de femme. Il a une mère, qui lui écrit toutes les semaines, et à qui il n'écrit pas assez."),
        N("Vahl la regarde. Puis il reprend le micro, à l'heure suivante, et il parle de mères, de lettres, de tartes aux pommes et de soldats qui n'écrivent pas assez."), N("Il parle bien. Il parle comme quelqu'un qui pense à sa propre mère."),
        N("À l'aube, trente-quatre hommes ont changé de camp."),
        P("Un soldat blessé, hier après-midi, contre un mur, a demandé de l'eau et a parlé de sa mère. Je m'en suis souvenue.")
      ] },
      { t: "Le laisser faire. Ce n'est pas ta guerre de mots.", tag: "Laisser", effets: { traits: { discipline: 1 } }, suite: [
        N("Elle le laisse parler. Toute la nuit. Elle dort deux heures, dans un fauteuil, entre deux piles de chroniques d'Argoos. Quand elle se réveille, Vahl parle toujours. Sa voix s'est cassée. Il continue.")
      ] }
    ]),
    ENTRE("alexandra", "neutre"),
    N("Alexandra, elle, ne dort pas. Elle lit. La chronique de Saint-Ours, celle que Vahl lui a donnée l'été dernier, qu'il a gardée ici parce qu'elle l'avait oubliée."), N("Le chapitre sur la guerre des deux frères de Vermillon, il y a trois cents ans, qui se sont battus pour le duché jusqu'à ce que Reyon vienne prendre les deux."),
    D("alexandra", "neutre", e => "Ils se sont tués pour rien, " + appel(e) + ". Les deux frères. C'est un troisième qui a gagné."),
    P("Un troisième. Germie. Romen. Qui regardent par-dessus les montagnes, et qui comptent."), P("Elle l'a compris en lisant une chronique de trois cents ans, pendant que les Allemands se tirent dessus dans la rue."),
    SI(e => vivant(e) && (d(e).romLicht || 0) >= 2.5, [
      ENTRE("licht", "fatigue"),
      N("Licht s'est endormi assis par terre, à côté du fauteuil d'Alexandra, la tête contre l'accoudoir."), N("Elle pose la main sur ses cheveux, distraitement, en lisant. Elle ne s'en rend pas compte. Lui, si, dans son sommeil : il sourit."),
      EFFETS({ fn: rom("romLicht", 0.5) }),
      SORT("licht")
    ]),
    SORT("vahl"), SORT("alexandra"),
    ALLER("c9f_pont")
  ]);

  LC.scene("c9f_prisonniers", { acte: 39, lieu: "armurerie", nomLieu: "L'arsenal, les prisonniers radicaux", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le soir du troisième jour, les réformateurs ont deux cents prisonniers radicaux. On les enferme dans l'arsenal, dans les salles vides où il y avait des fusils."), N("Ils sont assis par terre, en rangs, les mains sur la tête. Les brassards rouges qu'ils n'ont pas eu le temps d'arracher."),
    ENTRE("soldat-rad", "peur"),
    ENTRE("kessler", "colereFroide"),
    D("kessler", "colereFroide", "Stein. Parmi eux, il y a les hommes du lance-flammes de la rue des Tanneurs."), D("kessler", "colereFroide", "Ceux qui ont brûlé les maisons avec les gens dedans, le premier matin. Quatorze maisons. Les soldats veulent les fusiller. Ce soir. Dans la cour."),
    D("kessler", "neutre", "L'Oberst a dit : pas de représailles. L'Oberst est à la radio. Il ne sait pas ce que les soldats ont vu dans les caves de la rue des Tanneurs. Moi, je l'ai vu."),
    N("Dans la cour, des soldats aux brassards blancs attendent, le fusil à la main. Ils ne crient pas."), N("Ils attendent. Parmi les prisonniers, un sapeur, le visage noirci de suie, les sourcils brûlés, regarde le sol."),
    SI(vivant, [ENTRE("licht", "inquiet"), D("licht", "inquiet", "Le sapeur. C'est lui qui était dans la galerie, dans les égouts, avec la veilleuse. Je le reconnais. Il ne nous a pas vus.")]),
    CHOIX([
      { t: "« La parole de l'Oberst. Pas de représailles. Ils seront jugés. »", tag: "La parole", effets: { alexandra: 2, traits: { empathie: 1 }, drapeaux: { prisonniersJuges: true } }, suite: [
        A("neutre", "Il y a la parole de l'Oberst, Leutnant. Elle passe à la radio toutes les heures."), A("neutre", "Si on fusille ces hommes ce soir, les radicaux l'entendront demain matin, et plus personne ne posera les armes. Ils seront jugés. Après."),
        D("kessler", "colereFroide", "Jugés par qui ?"),
        A("neutre", "Par l'homme qui gagnera cette guerre. Ce sera Vahl, si on garde sa parole intacte jusqu'à demain."),
        N("Kessler la regarde longtemps. Puis elle sort dans la cour et parle aux soldats. Bas, longtemps. Ils baissent leurs fusils, un par un. Certains pleurent de rage. Ils rentrent dans la caserne.")
      ] },
      { t: "Laisser faire les soldats. Ce qu'ils ont vu leur donne le droit.", tag: "Laisser faire", effets: { colonie: -1, alexandra: -4, drapeaux: { prisonniersFusilles: true } }, suite: [
        N("Elle ne dit rien. Kessler non plus. On fait sortir les quatorze hommes du lance-flammes dans la cour, un par un. Le sapeur aux sourcils brûlés passe le dernier. Il ne regarde personne."),
        EFFET("tir"),
        N("Les salves, dans la cour de l'arsenal, s'entendent jusqu'à l'usine électrique. À la radio, la voix de Vahl s'interrompt une seconde, au milieu d'une phrase sur les mères. Puis elle reprend."),
        D("alexandra", "larmes", "Il a promis. À la radio. Il a promis pas de représailles."),
        A("neutre", "Il a promis. Pas nous."),
        P("Le Gouverneur l'aurait fait sans y penser. Vahl ne l'aurait jamais fait. Moi, j'ai regardé. C'est ma façon à moi d'être entre les deux, et c'est la pire.")
      ] }
    ]),
    SORT("soldat-rad"), SORT("kessler"), SI(vivant, [SORT("licht")]),
    ALLER("c9f_nuit3")
  ]);
})();
