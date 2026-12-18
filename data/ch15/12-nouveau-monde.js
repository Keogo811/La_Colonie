/* Chapitre XV — acte 84 : le Nouveau Monde. La victoire à Trières, le partage des terres,
   la nomination (le mérite d'Adel contre le SEUIL) et le départ de la Direktorin par le portail. Fin de la route radicale. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, pays, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { ducLa, capLa, ludoLa, hallerLa } = LC.c14;
  const { rd, K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne, SEUIL } = LC.c15;
  const gouv = e => K(e).merite >= SEUIL;
  const { targOk } = LC.c15;
  // ceux qui l'ont suivie, selon ce qui s'est passé
  const fideles = e => [K(e).aumontVient ? "le duc d'Aumont" : "", K(e).margrave === "alexandra" ? "le régent d'Ostrelle" : "", K(e).ferrand === "tutelle" ? "les barons de Germie" : "", "les capitaines des compagnies franches de la côte", targOk(e) ? "les chefs targaiens qui ont fait la route en tenue de feutre rouge" : ""].filter(Boolean);

  LC.scene("c15r_nouveau_monde", { acte: 84, titre: "Le Nouveau Monde", lieu: "trieres-ville", nomLieu: "Trières, le 11 novembre", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le 11 novembre, il gèle sur Trières. Les jardinières de la rue du Portail sont vides, la terre retournée pour l'hiver. Sur la façade du cinéma, l'affiche du printemps a été remplacée. La famille allemande est toujours là, devant sa ferme. Mais derrière la ferme, maintenant, il y a des collines blanches, une ville avec une coupole, une mer. Et en dessous, en allemand seulement : « Das Land ist da. » La terre est là."),
    N("Personne n'a plus de masque. La peste s'est arrêtée avec les premières gelées, comme Brenner l'avait prévu. Les masques sont rangés dans leurs boîtes cylindriques, au fond des paquetages. Certains soldats ont gardé l'habitude de toucher la boîte du bout des doigts, à la ceinture, avant d'entrer dans une maison."),
    N("Dans le grand hall du Gouvernement, la table en fer à cheval est revenue. Mais elle est deux fois plus longue. Il y a quarante et une chaises. Les cartons sont toujours rangés dans l'ordre des effectifs. Le carton d'Alexandra est au centre."),
    ENTRE("alexandra", "neutre"),
    SI(e => K(e).blessure === "joue", [N("Elle porte la robe noire des cérémonies de son pays, avec un col haut, et la cicatrice de Haut-Targ, rose maintenant, de la pommette à l'oreille. Elle n'a rien fait pour la cacher. Plusieurs dames de la cour de Calden se sont fait peindre une ligne rose sur la joue gauche, au fard, pour la soirée.")], [N("Elle porte la robe noire des cérémonies de son pays, avec un col haut. Elle a maigri depuis avril. Elle a pris quelque chose aussi, dans la façon de se tenir, que les autres regardent sans savoir le nommer.")]),
    N(e => "Autour de la table, on se lève quand elle entre. Pas tous. Mais plus de la moitié. " + (K(e).renom >= 10 ? (s => s.charAt(0).toUpperCase() + s.slice(1))(fideles(e).join(", ")) + ". Ceux qui l'ont suivie. " + nb(K(e).collabos) + " hommes, sur le papier, qui viennent de la regarder s'asseoir." : "Ceux qui ont marché avec elle. Les autres restent assis, et la regardent, comme ils la regardaient en avril. Mais ils ne chuchotent plus.")),
    SI(e => K(e).crachat === "ignore" && e.traits.lucidite >= 13, [N("Le margrave de la Haute-Valdris n'est pas là. Sa chaise est vide, avec son carton. Alexandra regarde le carton, puis elle sort de sa manche un petit carnet noir, l'ouvre à la page de juillet, et y trace un trait.")]),
    ENTRE("eva", "neutre"),
    N("La Direktorin entre à dix heures précises. Elle a son uniforme de cérémonie, gris, avec la croix au col que Berlin lui a envoyée par le convoi d'octobre. Elle n'a pas sa montre à la main. Elle s'arrête au centre du fer à cheval."),
    D("eva", "neutre", "Asseyez-vous. Je vais être brève, parce que, pour la première fois depuis que je suis sur ce continent, le temps n'est plus contre nous."),
    D("eva", "neutre", "Le 2 avril, dans cette salle, je vous ai dit qu'ils étaient quatre cent quarante-cinq mille. Aujourd'hui, l'empire de Romen n'existe plus. Le royaume de Germie n'existe plus sous sa forme ancienne. Les Targaiens ne descendront plus de leurs montagnes. Les coalisés sont rentrés chez eux, ou sont ici, à cette table. Il n'y a plus d'armée en Argoos qui ne soit pas la nôtre."),
    D("eva", "neutre", e => "Nous avons perdu " + nb(K(e).pertes) + " soldats allemands. Vos armées ont perdu " + nb(K(e).pertesA) + " hommes. En face, nous ne comptons plus. Les chiffres que j'ai sont faux d'un facteur deux dans un sens ou dans l'autre, et cela ne change plus rien."),
    D("eva", "neutre", "Je vous avais dit qu'il y aurait de la place. Il y en a. Je vous avais dit qu'il y aurait des terres. Les voici."),
    N("Un officier d'ordonnance déroule une carte sur la table. La carte d'Argoos, mais pas celle du mur. Une carte neuve, imprimée à Trières la semaine dernière, en couleurs. Toutes les frontières anciennes ont disparu. À leur place, des districts, numérotés, avec des noms allemands à côté des noms d'ici. Et de grandes zones hachurées en gris : la Marche de Romen, les plateaux targaiens, la moitié de Germie. Réservé."),
    D("eva", "neutre", "Les zones grises sont réservées aux colons. Le premier convoi de familles allemandes arrive par le portail le 2 décembre. Quatre mille personnes. Il y en aura quarante mille au printemps. Elles s'installeront dans la Marche d'abord, là où les Romens ont tout brûlé eux-mêmes. Il n'y aura personne à déplacer. C'est le seul service que Marcian nous aura rendu."),
    ALLER("c15r_terres")
  ]);

  LC.scene("c15r_terres", { acte: 84, lieu: "gouvernement-hall", nomLieu: "Le grand hall du Gouvernement", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le partage dure deux heures. La Direktorin lit les noms elle-même, sans notes. Chacun se lève à l'appel de son nom, et se rassied avec ce qu'on lui a donné. Personne ne discute. Ils ont tous fait leurs comptes en avril. Ils les refont en silence, à l'envers."),
    SI(e => K(e).porteEau !== "refus", [N("Gaspard de Moreuil reçoit les moulins de Valcourt et les terres du comte de Lys, comme promis. Il remercie à voix basse, avec une profonde inclinaison. Quand il se rassied, ses voisins écartent leurs chaises de quelques centimètres.")]),
    SI(e => K(e).aumontVient, [N("Le duc d'Aumont garde ses terres, et reçoit les deux duchés de la côte qui ont refusé de changer de camp aux Bornes. Il se lève, salue la Direktorin, puis, en se rasseyant, il salue Alexandra. Plus bas. Tout le monde le voit.")]),
    SI(e => K(e).margrave === "alexandra", [N("Le régent d'Ostrelle reçoit trois villages de la Marche, un pour chacun de ses fils. Il en a perdu un à Haut-Targ, de la peste. Il ne dit pas qu'un des trois villages ne servira à personne. Il remercie.")]),
    N(e => "Puis la Direktorin se tourne vers le centre de la table. " + Reine(e) + " de " + pays(e) + "."),
    D("eva", "neutre", e => "Elle a commandé l'armée du nord. Trente mille hommes en avril. " + nb(K(e).collabos) + " aujourd'hui. Personne d'autre sur ce continent n'aurait pu les faire marcher ensemble. Je l'ai choisie pour ça, et je ne me suis pas trompée."),
    SI(e => K(e).renom >= 12, [
      D("eva", "neutre", e => "La Colonie lui confie le gouvernement des plateaux targaiens, " + (K(e).ferrand === "tutelle" ? "de la régence de Germie, " : "") + "et de la Haute-Valdris, dont le margrave a été démis ce matin pour défaitisme. Sous l'autorité de la Colonie, comme tout le monde. Mais sous la sienne d'abord."),
      N("Un murmure fait le tour de la table, sans colère. Ils viennent de comprendre qu'il y a désormais, sur ce continent, deux personnes devant qui il faut se lever."),
      EFFETS({ fn: e => { K(e).terresAlex = "grandes"; } })
    ], [
      SI(e => K(e).renom >= 6, [
        D("eva", "neutre", e => "La Colonie lui confie le gouvernement des plateaux targaiens" + (K(e).ferrand === "tutelle" ? " et la régence de Germie" : "") + ". Sous l'autorité de la Colonie, comme tout le monde."),
        EFFETS({ fn: e => { K(e).terresAlex = "moyennes"; } })
      ], [
        D("eva", "neutre", e => "La Colonie lui confirme ses terres, et lui confie l'administration provisoire de la Marche de Romen jusqu'à l'arrivée des colons. Elle a l'habitude des terres brûlées."),
        N("Alexandra s'incline. Elle ne dit rien. Administrer, jusqu'à l'arrivée des colons, une terre qu'on lui retirera ensuite. Tout le monde à la table a compris. Elle aussi."),
        EFFETS({ fn: e => { K(e).terresAlex = "petites"; } })
      ])
    ]),
    N("Puis la Direktorin a fini. Il y a un silence, un de ceux où personne ne sait si la séance est levée. Karl se lève, à l'extrémité de la table, avec son verre. On a servi du vin de la Marche, du dernier pressoir que Marcian n'a pas brûlé."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Messieurs, mesdames. À la Direktorin Achenhaus. Sans qui rien de tout ça n'aurait été possible. Je crois que nous lui devons tous nos remerciements."),
    N("Quarante et un verres se lèvent, avec un temps de retard pour certains. La Direktorin ne lève pas le sien."),
    D("eva", "neutre", "Pas besoin de me remercier. Je n'ai fait que mon devoir envers la patrie. Remerciez plutôt le sang et la sueur des hommes de la Colonie."),
    D("eva", "neutre", "Et puisque nous en sommes aux vérités. Il y a deux ans, une partie de nos officiers a cru qu'on pouvait faire ce continent avec des écoles, des routes et de la patience. Les réformateurs. Cette traîtrise des réformateurs a vraiment été de la couardise, et un frein à tout. Nous avons perdu deux ans. La guerre ouverte du Gouverneur était bien la bonne décision. Je regrette seulement de ne pas l'avoir faite plus tôt."),
    N("Karl boit. Les autres boivent. Alexandra porte son verre à ses lèvres et le repose sans avoir bu. Adelheid la voit faire. Elle est la seule."),
    SORT("karl"), SORT("alexandra"), SORT("eva"),
    ALLER("c15r_nomination")
  ]);

  LC.scene("c15r_nomination", { acte: 84, titre: "La Nomination", lieu: "bureau-eva", nomLieu: "Le bureau de la Direktorin, le soir du 11 novembre", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le soir, un planton vient chercher Adelheid. Il n'y a plus de cubes sur la table du bureau de la Direktorin. Il n'y a plus de grande carte. Il y a des caisses, à moitié remplies de dossiers, et deux valises de cuir, fermées, près de la porte. Le portrait du Leader est encore au mur. Le poêle de faïence est allumé, pour la première fois de l'année."),
    ENTRE("eva", "neutre"),
    D("eva", "neutre", "Asseyez-vous, Hauptmann."),
    D("eva", "neutre", "Je pars le 2 décembre. Par le portail, avec le convoi qui amène les colons. Ma mission était de gagner cette guerre. Elle est gagnée. D'autres sujets m'attendent au Reich, et je ne peux pas vous en parler."),
    D("eva", "neutre", "Il faut quelqu'un ici. Je vous l'avais dit en avril, dans ce bureau. Berlin m'a demandé un nom. Un seul. J'ai eu sept mois pour le choisir. Je l'ai choisi en regardant ce que les gens faisaient quand je n'étais pas là pour leur dire quoi faire."),
    N("Elle ouvre un dossier. Il est épais. Adelheid reconnaît ses propres rapports, et d'autres papiers, des feuilles de transmissions, des notes de la main de la Direktorin, au crayon, dans la marge."),
    SI(e => K(e).embuscade === "mitrailleuses", [D("eva", "neutre", "Le 12 mai. Six mitrailleuses en quarante secondes, et pas une balle sur la route.")]),
    SI(e => K(e).embuscade === "fosse", [D("eva", "neutre", "Le 12 mai. Quarante secondes dans un fossé. Je l'ai noté. Je ne l'ai pas oublié.")]),
    SI(e => K(e).loup === "neve", [D("eva", "neutre", e => "Le 28 mai. Le névé. " + (K(e).neveBilan === "propre" ? "Six morts." : "Brauer vous a sortie de là. Mais c'était la bonne idée."))]),
    SI(e => K(e).loup === "chars", [D("eva", "neutre", "Le 26 mai. Vous vouliez jeter mes chars contre des murs. Vous avez appris depuis.")]),
    SI(e => K(e).masques === "reserve" || K(e).masques === "partage", [D("eva", "neutre", "Le 16 juin. Les masques. Vous avez su ce qui était à nous et ce qui ne l'était pas.")]),
    SI(e => K(e).masques === "auxiliaires", [D("eva", "neutre", "Le 16 juin. Les masques. Vous les avez donnés. Le docteur vous a donné raison. Moi, je n'ai pas décidé.")]),
    SI(e => K(e).heyn === "ostrellois", [D("eva", "neutre", "Le 11 août. Heyn, devant les Ostrellois. C'est la décision que j'aurais prise. Vous l'avez prise plus vite que je ne l'aurais fait.")]),
    SI(e => K(e).heyn === "trieres", [D("eva", "neutre", "Le 11 août. Heyn. Vous me l'avez envoyé. Je vous avais dit que c'était à vous.")]),
    SI(e => K(e).porteEau === "refus", [D("eva", "neutre", "Valcourt. Dix-huit jours de plus. Et j'ai dû vous envoyer des obusiers.")]),
    SI(e => K(e).choixBornes === "eva", [D("eva", "neutre", "Les Bornes. Le téléphone.")]),
    SI(e => K(e).choixBornes === "alex", [D("eva", "neutre", e => rd(e, "Les Bornes. Vous avez choisi la reine. Je ne vous le reproche pas. Je le note."))]),
    SI(e => K(e).severan === "rapporte", [D("eva", "neutre", "Severan. Vous me l'avez dit dans l'heure.")]),
    SI(e => K(e).severan === "accepte", [D("eva", "neutre", "Severan. Vous ne me l'avez pas dit. Je l'ai su quand même, à six heures, quand la porte s'est ouverte. C'est le genre de chose que je n'aime pas apprendre par une porte.")]),
    N("Elle referme le dossier. Elle pose la main dessus, à plat."),
    SI(gouv, [
      D("eva", "neutre", "Hauptmann Stein. À compter du 2 décembre, vous êtes Gouverneure de la Colonie. De toute la Colonie, sur tout le continent. Le télégramme de Berlin est arrivé ce matin. Il est là."),
      N("Elle pousse un feuillet vers Adelheid. Un formulaire de télégramme, le texte collé en bandes. Le nom. Le grade. Le mot. Gouverneurin. Adelheid le lit trois fois sans arriver à le lire."),
      D("eva", "neutre", "Votre mission. Pérenniser ce que nous avons gagné sur ce continent. Traquer les poches de résistance, et il y en aura : dans les forêts de Germie, sur les plateaux, dans les ruines de la Marche, dans les caves de la ville blanche. Accueillir les colons, à partir du 2 décembre. Quatre mille d'abord. Quarante mille au printemps. Des centaines de milliers ensuite. Et développer ce continent. Les routes, les ports, les mines, les écoles, tout."),
      D("eva", "neutre", "La méthode est la vôtre. Réformatrice, radicale, autre chose, je m'en moque. Vous avez carte blanche. Personne ici ne pourra revenir sur une de vos décisions. Berlin ne vous demandera que des résultats. Je vous connais : vous en donnerez."),
      P("Gouverneure. Toute la Colonie. Le portail, Trières, la plaine, le sud, Germie, la ville blanche. Les colons qui arrivent. Les Hoffmann du troisième, avec leurs deux enfants. Alexandra."),
      P("Il y a huit ans, je suis arrivée par ce portail avec une valise et un ordre de mission pour un duché dont personne n'avait entendu parler."),
      D("eva", "neutre", "Vous aurez une question. Posez-la."),
      CHOIX([
        { t: "« Pourquoi moi ? »", tag: "Pourquoi", effets: {}, suite: [
          A("neutre", "Pourquoi moi ?"),
          D("eva", "neutre", e => rd(e, "Parce que vous êtes la seule personne sur ce continent à qui une reine de dix-sept ans fait confiance et dont je n'ai jamais dû vérifier les rapports. Les deux à la fois. C'est plus rare que vous ne le croyez."))
        ] },
        { t: "« Et Karl ? »", tag: "Karl", effets: {}, suite: [
          A("neutre", "Et Karl ?"),
          D("eva", "neutre", "Karl sera votre adjoint pour les affaires militaires. Il a demandé à l'être. Il me l'a demandé avant que je lui dise que ce serait vous. Il avait fait ses comptes, lui aussi.")
        ] },
        { t: "« Et vous, Frau Direktorin ? Qu'est-ce que vous allez faire ? »", tag: "Elle", effets: {}, suite: [
          A("neutre", "Et vous ? Qu'est-ce que vous allez faire, là-bas ?"),
          D("eva", "neutre", "La même chose qu'ici. Ailleurs. On ne vous dira pas où, Gouverneure, et vous ne le demanderez plus. C'est la première règle de votre nouvelle fonction. Il y en aura d'autres.")
        ] }
      ]),
      N("Elle sort sa montre de sa poche. La montre en argent, avec le couvercle gravé, qu'elle a tenue dans sa main à chaque réunion depuis qu'Adelheid la connaît. Elle la pose sur le dossier, devant Adelheid."),
      D("eva", "neutre", "Elle avance de quarante secondes par semaine. Il faut la remettre à l'heure le dimanche. Je ne l'ai jamais fait réparer. Ça m'obligeait à y penser."),
      EFFETS({ fn: e => { K(e).fin = "gouverneure"; d(e).gouverneure = true; } })
    ], [
      D("eva", "neutre", "Le Gouverneur de la Colonie, à compter du 2 décembre, sera Karl Strategger. Oberleutnant hier soir, Major ce matin. Le télégramme de Berlin est arrivé. Il est là."),
      N("Elle pousse le feuillet vers Adelheid. Adelheid le lit. Le nom de Karl. Le grade. Le mot. Gouverneur."),
      D("eva", "neutre", "Il n'a pas toute la finesse, ni toutes les qualités qu'il faudrait. Je le sais. Vous le savez. Lui aussi, je crois, les soirs où il ne boit pas. Mais c'est un fidèle du parti, et je ne l'ai jamais vu hésiter. J'ai confiance : il agira en tout pour nos intérêts. Ce continent a besoin de quelqu'un qui n'hésite pas, pour les dix ans qui viennent. Après, on verra."),
      D("eva", "neutre", e => rd(e, "Vous restez. Vous gardez le sud, Vermillon, et les relations avec l'armée du nord. Vous serez la seule personne ici à qui sa reine parle. Karl le sait. Il aura besoin de vous. Il ne vous le dira pas.")),
      P("Karl. Gouverneur. Avec ses colonnes de chiffres et ses pendaisons à l'aube. Et moi au sud, avec Alexandra, à côté."),
      P(e => "Elle a ouvert le dossier pour que je voie pourquoi. Elle aurait pu ne pas l'ouvrir."),
      D("eva", "neutre", "Vous aurez une question. Posez-la."),
      CHOIX([
        { t: "« Qu'est-ce qui m'a manqué ? »", tag: "Pourquoi", effets: {}, suite: [
          A("neutre", "Qu'est-ce qui m'a manqué ?"),
          D("eva", "neutre", e => rd(e, "Rien de ce qui s'apprend. Vous avez choisi, à chaque fois, quelque chose qui n'était pas à nous. Une reine, des auxiliaires, une parole donnée à un Romen. Ce sont de bonnes choses. Elles ne font pas un Gouverneur. Pas encore."))
        ] },
        { t: "« Je servirai Karl. »", tag: "Servir", effets: {}, suite: [
          A("neutre", "Je servirai le Gouverneur."),
          D("eva", "neutre", "Je sais. C'est pour ça que je peux partir.")
        ] },
        { t: "Ne rien demander.", tag: "Se taire", effets: {}, suite: [
          N("Adelheid ne pose pas de question. La Direktorin la regarde un moment. Puis elle hoche la tête, comme si c'était la réponse qu'elle attendait.")
        ] }
      ]),
      N("Elle sort sa montre de sa poche, la regarde, la remet dans sa poche."),
      D("eva", "neutre", "Vingt heures quatorze. Elle avance. Je ne l'ai jamais fait réparer."),
      EFFETS({ fn: e => { K(e).fin = "karl"; d(e).gouverneurKarl = true; } })
    ]),
    SORT("eva"),
    ALLER("c15r_alexandra_fin")
  ]);

  LC.scene("c15r_alexandra_fin", { acte: 84, lieu: "trieres-ville", nomLieu: "Trières, la rue du Portail, la nuit", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Alexandra attend dans la voiture, devant le Gouvernement, avec le chauffeur qui fume dehors. Elle a vu les fenêtres du bureau de la Direktorin rester allumées une heure. Quand Adelheid ouvre la portière, elle ne demande rien. Elle regarde son visage."),
    ENTRE("alexandra", "neutre"),
    SI(e => gouv(e) && e.jauges.alexandra >= 65, [
      D("alexandra", "neutre", "C'est toi ?"),
      A("neutre", "Oui."),
      N("Alexandra est dehors avant qu'Adelheid ait fini le mot. Elle ne prend pas sa cape, restée sur la banquette. Elle se jette sur elle, sur le trottoir gelé de la rue du Portail, si fort qu'Adelheid recule d'un pas contre la portière et que le chauffeur lâche sa cigarette."),
      EXPR("alexandra", "larmes"),
      N("Elle pleure. Elle rit en même temps, le visage dans le col du manteau d'Adelheid, et elle serre. Dix-sept ans, une couronne, une armée qui l'a suivie de la frontière jusqu'au trône de Romen : elle serre sa préceptrice comme à neuf ans, quand elle ne savait pas encore qui était cette étrangère."),
      D("alexandra", "larmes", e => "Elle s'en va. " + Appel(e) + ", elle s'en va, et c'est toi qui restes. Toi."),
      D("alexandra", "larmes", "Plus de pendus à l'aube parce qu'il faut un exemple. Plus de villages rasés pour un baril de poudre. Plus de morts lus dans le hall comme une liste de fournitures. Plus elle."),
      N("Elle se recule, juste assez pour la regarder. Elle a les yeux rouges, le nez qui coule, du givre dans les cheveux. Elle ne fait rien pour s'essuyer."),
      D("alexandra", "neutre", "Depuis Romen, je me demandais ce que je ferais quand la guerre serait finie. Je me voyais à cette table, mon carton au milieu, à baisser la tête devant elle chaque année, en attendant le jour où elle déciderait que je ne servais plus à rien. Je n'osais pas penser plus loin."),
      EXPR("alexandra", "joie"),
      D("alexandra", "joie", "Maintenant je peux. Je veux des écoles. Des vraies, avec des pupitres et du chauffage. Je viendrai te demander de l'argent pour les routes de Vermhen, tu diras non, et je reviendrai le lendemain."),
      A("neutre", "Je dirai peut-être oui."),
      D("alexandra", "joie", "Tu vois. Je n'ai plus besoin de te le demander tous les jours. Je te fais confiance. C'est tout."),
      N("Le chauffeur ramasse sa cigarette, regarde le bout mouillé, et en allume une autre en tournant le dos. Sur la route de Vermillon, Alexandra s'endort contre l'épaule d'Adelheid, la montre de la Direktorin dans sa paume ouverte. Elle ne l'a pas regardée. Elle l'a seulement tenue.")
    ], [
    SI(gouv, [
      D("alexandra", "neutre", e => "C'est toi."),
      A("neutre", "Oui."),
      N("Alexandra ne dit rien pendant un long moment. Elle regarde la rue du Portail, les jardinières vides, l'affiche du cinéma éclairée par un réverbère. Das Land ist da."),
      D("alexandra", "neutre", e => "La veille des Bornes, je t'ai demandé si tu repartirais avec elle. Maintenant, je sais. " + Appel(e) + ", tu sais ce que ça veut dire, pour moi ?"),
      A("neutre", "Dis-le."),
      D("alexandra", "neutre", "Ça veut dire que la laisse est dans ta main. Que tu peux la tenir, la serrer, ou la lâcher. Elle ne l'aurait jamais lâchée. Toi, je ne sais pas. Personne ne sait. Même pas toi."),
      D("alexandra", "neutre", "Je ne te demande rien ce soir. Je te demanderai demain. Et après-demain. Et tous les jours."),
      N("Elle prend la main d'Adelheid sur la banquette. Elle sent la montre dans sa paume. Elle la regarde, la retourne, lit la gravure sur le couvercle à la lumière du réverbère. Elle ne dit pas ce qu'il y a d'écrit. Elle la rend.")
    ], [
      D("alexandra", "neutre", "Ce n'est pas toi."),
      A("neutre", "Karl."),
      N("Alexandra hoche la tête. Elle ne semble pas surprise. Elle regarde la rue du Portail, les jardinières vides, l'affiche du cinéma éclairée par un réverbère. Das Land ist da."),
      D("alexandra", "neutre", e => "Karl. Il pendra. Il comptera. Il fera venir les colons et il leur donnera les terres que j'ai prises. Et il te gardera au sud, parce qu'il a besoin de quelqu'un à qui je parle. " + Appel(e) + ", ce n'est pas la pire des fins. Ce n'est même pas une fin."),
      D("alexandra", "neutre", "On a gagné la guerre pour eux. On a dix ans pour savoir ce qu'on fera de la paix, nous. Moi, je compte. Comme toi."),
      N("Elle prend la main d'Adelheid sur la banquette, et la garde jusqu'à Vermillon.")
    ])
    ]),
    SORT("alexandra"),
    ALLER("c15r_portail")
  ]);

  LC.scene("c15r_portail", { acte: 84, titre: "Le Portail", finSuite: "Épilogue", lieu: "portail", nomLieu: "Le portail, le 2 décembre", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le 2 décembre, le portail s'ouvre à neuf heures du matin. Il neige. Sur l'esplanade, devant la haute forme pâle qui scintille, il y a une fanfare, des drapeaux, des fonctionnaires, une estrade, et deux files de camions vides qui attendent, moteurs tournants, pour emmener les familles vers les districts."),
    N("Les premières familles sortent du portail à neuf heures quatorze. Elles sortent à pied, avec des valises, des sacs, des enfants dans les bras, des paniers, un chien. Elles clignent des yeux. Elles regardent autour d'elles. Certaines regardent le ciel. Il est gris, chargé de neige. C'est un ciel ordinaire. Elles le regardent quand même."),
    SI(lichtLa, [
      ENTRE("licht", "neutre"),
      N("Licht est là, les mains encore gantées de coton à cause des brûlures, en uniforme de sortie. Il scrute chaque visage qui sort. Il cherche les Hoffmann. Il les a connus avant de partir : la cave de l'immeuble, les deux petits qui pleuraient pendant les alertes."),
      D("licht", "neutre", "Là. La femme au manteau bleu, avec les deux gamins. C'est elle. Elle a vieilli. Mais c'est elle. C'est les Hoffmann du troisième."),
      SORT("licht")
    ], [
      N("Adelheid cherche dans la foule les Hoffmann du troisième. Elle ne les a pas vus depuis huit ans. Elle les trouve quand même : la femme au manteau bleu, plus maigre, plus grise, avec deux enfants qui se tiennent par la main. Le plus grand marchait à peine quand elle est partie.")
    ]),
    N("La femme Hoffmann s'arrête au milieu de l'esplanade, avec ses deux enfants. Le plus petit tire sur sa manche et lui montre quelque chose en l'air. Un rayon de soleil, qui passe entre deux nuages, sur les toits de Trières. La femme le regarde. Elle ne bouge plus. Les gens qui sortent derrière elle doivent la contourner."),
    ENTRE("eva", "neutre"),
    N("La Direktorin traverse l'esplanade à dix heures, à pied, avec ses deux valises portées par un planton. Elle passe entre les familles qui arrivent, à contre-courant. Personne ne la reconnaît. Une femme lui demande, en allemand, où est le camion pour le district quatorze. La Direktorin lui montre, d'un geste précis, sans s'arrêter."),
    SI(gouv, [
      N("Au pied du portail, elle se retourne. Adelheid est sur l'estrade, avec les fonctionnaires, en manteau de Gouverneure. La Direktorin ne fait pas de signe. Elle regarde seulement l'heure, à son poignet, une montre d'officier ordinaire qu'elle a achetée à l'intendance la veille, et elle hoche la tête."),
      N("Puis elle entre dans la lumière, et elle n'est plus là."),
      P("Dix heures deux. Elle avance de quarante secondes par semaine. Je la remettrai à l'heure dimanche."),
      P(e => rd(e, "Il y a quatre mille personnes sur cette esplanade qui attendent que quelqu'un leur dise où aller. Il y a un continent derrière elles qui attend la même chose. Et il y a, à Vermillon, une reine de dix-sept ans qui me demandera demain ce que je vais faire.")),
      P("Je ne le sais pas encore. Pour la première fois, personne ne me le dira.")
    ], [
      N("Au pied du portail, elle se retourne. Karl est sur l'estrade, avec les fonctionnaires, en manteau de Gouverneur, droit, le menton levé. Adelheid est en bas, sur le côté, avec les officiers du sud. La Direktorin la regarde, elle, pas Karl. Elle sort sa montre, la regarde, la remet dans sa poche."),
      N("Puis elle entre dans la lumière, et elle n'est plus là."),
      ENTRE("karl", "neutre"),
      D("karl", "neutre", "Meine Damen und Herren! Willkommen in Argoos! Willkommen im neuen Land!"),
      N("La fanfare joue. Les familles applaudissent, sans trop savoir pourquoi, avec leurs valises entre les jambes."),
      P("Karl gouverne. Il fera ce qu'elle aurait fait, avec moins de finesse et sans jamais hésiter. Et moi, au sud, je ferai ce que je pourrai, avec ce qu'il me laissera."),
      P(e => rd(e, "Il y a, à Vermillon, une reine de dix-sept ans qui compte. Moi aussi.")),
      SORT("karl")
    ]),
    SORT("eva"),
    FIN("c15e_debut")
  ]);
})();
