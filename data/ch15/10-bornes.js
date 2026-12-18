/* Chapitre XV — acte 82 : la plaine des Bornes, le 2 octobre. La veille, la bataille,
   la cavalerie aux pots à feu qui jaillit du lit de rivière, le choix entre le poste de la Direktorin et la ligne d'Alexandra. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, pays, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { ducLa, capLa, ludoLa } = LC.c14;
  const { rd, K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;
  const { targOk } = LC.c15;
  const c14 = e => e.drapeaux.c14 || {};
  const cede = e => !!K(e).alexBlessee;   // la jonction a cédé (poste de la Direktorin, armée du nord trop faible)
  const epeeAlex = e => K(e).doigts ? "une épée ramassée à Valcourt, dans la main gauche" : K(e).epee === "donnee" ? "l'épée d'Adelheid" : "son épée";
  const centre = e => K(e).bornes === "centre", aile = e => K(e).bornes === "aile", reserve = e => K(e).bornes === "reserve";

  LC.scene("c15r_veille_bornes", { acte: 82, titre: "Les Bornes", lieu: "camp-nuit", nomLieu: "Le camp, la nuit du 1er octobre", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true }, [
    N("La nuit du 1er octobre, personne ne dort dans le camp de la Colonie, sauf ceux qui ont déjà fait ça trop souvent pour ne pas dormir. Les Allemands nettoient leurs armes et écrivent des lettres sur leurs genoux. Dans le camp de l'armée du nord, on entend prier dans six langues. Au loin, sur la plaine, les feux de Romen font une deuxième voie lactée, posée sur le sol."),
    SI(lichtLa, [
      ENTRE("licht", "neutre"),
      N(e => lichtSud(e) ? "Licht est assis sur le garde-boue de son char, une craie à la main. Sur le blindage, sous la tourelle, il y a une colonne de bâtons, groupés par cinq. Il en ajoute un. Il compte à voix basse." : "Licht vient de la Kampfgruppe à pied, trois kilomètres dans le noir, sans permission, pour dix minutes. Il a des épaulettes de Leutnant et les ongles noirs de cambouis. Il s'assied à côté d'Adelheid sur une caisse."),
      D("licht", "neutre", e => lichtSud(e) ? "Cinq cent quarante jours depuis le pré. Demain, je te parie que j'arrête de compter. Ou que je compte autre chose. Les jours depuis la fin de la guerre. Ça fera du bien, de recommencer à zéro." : "Je n'ai pas le droit d'être là. Mon capitaine croit que je suis aux latrines. Je voulais te dire un truc avant demain, et maintenant que je suis là, je ne sais plus quoi."),
      D("licht", "neutre", "Papa m'a écrit, pour le soleil sur l'Elbe. Il m'a dit qu'il t'avait écrit à toi aussi. Il a dit qu'il t'avait remerciée en premier. Après les savants. Il a dit que tu lirais la lettre jusqu'au bout, et pas moi. Il a raison, je l'ai lue en diagonale. Je l'ai relue hier. En entier."),
      A("neutre", "Va dormir, Licht."),
      D("licht", "neutre", "Oui, Hauptmann."),
      N("Il ne bouge pas. Ils restent assis côte à côte un moment, sans rien dire, à regarder les feux de Romen. Puis il repart."),
      SORT("licht")
    ]),
    ENTRE("alexandra", "neutre"),
    N("Alexandra vient vers minuit. Elle a enlevé son masque, parce qu'ici, entre les tentes de la colonne, il n'y a pas d'auxiliaires malades, et parce qu'elle en a assez. Elle s'assied sur la même caisse que Licht. Elle a le registre des Targaiens sous le bras. Elle ne le lâche plus depuis Haut-Targ."),
    SI(e => K(e).doigts, [N("Sa main droite est encore dans l'attelle. Elle signe ses ordres de la main gauche, en lettres d'enfant.")]),
    D("alexandra", "neutre", e => "Je n'arrive pas à me représenter après-demain, " + appel(e) + ". J'ai essayé. Quand j'avais douze ans, je me représentais très bien le jour où les Targaiens ne descendraient plus. Je voyais les blés, les granges pleines, les gens qui ne regardent plus les crêtes. Je n'avais pas prévu qu'il y aurait tout ça entre les deux."),
    D("alexandra", "neutre", "Et je n'arrive pas à me représenter ce que tu feras, toi, après. Tu repartiras, avec elle ?"),
    CHOIX([
      { t: "« Je ne sais pas. Ce n'est pas moi qui décide. »", tag: "La vérité", effets: { traits: { lucidite: 0.5 } }, suite: [
        A("neutre", "Je ne sais pas. Ce n'est pas moi qui décide. Ça ne l'a jamais été."),
        D("alexandra", "neutre", "Si. Un peu. Tu décides ce qu'elle pense de toi. Elle décide le reste avec ça.")
      ] },
      { t: "« Je reste. D'une manière ou d'une autre. »", tag: "Rester", effets: { alexandra: 2, traits: { empathie: 0.5 } }, suite: [
        A("neutre", "Je reste. D'une manière ou d'une autre. Je ne sais pas encore laquelle."),
        D("alexandra", "neutre", "Tu ne peux pas le promettre."),
        A("neutre", "Non. Je le dis quand même."),
        N("Alexandra hoche la tête. Elle ne dit pas qu'elle la croit. Elle pose sa tête sur l'épaule d'Adelheid, une minute, puis elle se redresse, comme si de rien n'était.")
      ] },
      { t: "« On parlera d'après quand il y aura un après. Dors. »", tag: "Demain", effets: { traits: { discipline: 0.5 } }, suite: [
        A("neutre", "On parlera d'après quand il y aura un après. Dors. Demain, tu as quarante mille hommes à tenir debout."),
        D("alexandra", "neutre", e => "Quarante mille, non. " + nb(K(e).collabos) + ". Je les compte tous les soirs, moi aussi.")
      ] }
    ]),
    SI(e => K(e).lettreGardee, [N("Après son départ, Adelheid sort la lettre de son père de sa poche de poitrine. Elle la relit, à la lampe. « Il y en a, n'est-ce pas ? » Elle la remet dans sa poche.")]),
    SORT("alexandra"),
    ALLER("c15r_bornes")
  ]);

  LC.scene("c15r_bornes", { acte: 82, titre: "La Plaine", lieu: "plaine-bataille", nomLieu: "La plaine des Bornes, le 2 octobre, six heures", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N("À cinq heures cinquante, le Leutnant Brauer décolle de la piste improvisée derrière le camp, au phare, dans le noir. À six heures dix, il est au-dessus de la plaine, dans la première lumière. À six heures quatorze, sa voix arrive au poste de commandement, à travers les crachotements de la radio de bord."),
    EFFET("avion:loin"), EFFET("radio"),
    V("Le Leutnant Brauer, à la radio", "Hier ist Falke. Les légions sont au nord, sur la route, comme prévu. Six légions, en carrés, avec des pieux. Devant elles, des lignes de tireurs, des tubes, plusieurs milliers. Au centre, les coalisés, en masse. Au sud, rien sur les collines. Je répète, rien sur les collines."),
    V("Le Leutnant Brauer, à la radio", "Un point. Le lit de la rivière sèche, au centre, derrière les coalisés. Il y a des chevaux dedans. Beaucoup. Couchés. Ils les ont fait coucher. Deux mille, peut-être trois. Je ne vois pas les cavaliers, ils sont sous des bâches couleur de terre."),
    N("Au poste de commandement, la Direktorin écoute sans rien dire. Puis elle prend le téléphone de campagne."),
    V("La Direktorin Achenhaus, au téléphone", "Stein. Vous avez entendu Brauer. Marcian a gardé une carte. Une cavalerie couchée dans un lit de rivière, c'est une cavalerie qui veut sortir d'un coup, au moment où on ne l'attend plus. Vous êtes la réserve mobile, avec le groupement Sud. Vous êtes entre le lit de la rivière et moi. Vous décidez où vous allez quand elle sort. Pas avant."),
    N(e => centre(e) ? "Au centre, face aux coalisés, l'armée du nord est déployée sur trois kilomètres de front, en quatre lignes. Alexandra est au premier rang, à cheval, sous " + (K(e).chienneEtendard ? "la chienne noire." : "la bannière de " + pays(e) + ".") : aile(e) ? "Alexandra et l'armée du nord sont partis à deux heures du matin vers les collines du sud, derrière les chars de la Kampfgruppe, avec " + (targOk(e) ? "les cavaliers targaiens" : "les montagnards de la Haute-Valdris") + " en tête. Au centre, il y a les Caldenais et les Ostrellois, sous des officiers allemands." : "Au centre, il y a les Caldenais et les Ostrellois, sous des officiers allemands. L'armée du nord est en réserve, derrière la colline du poste de commandement. Alexandra est à cheval devant ses régiments, immobile, depuis quatre heures du matin."),
    N("À sept heures, les tubes de Romen tirent."),
    EFFET("tirsLoin"),
    N("Une salve, une seule, de plusieurs milliers d'arquebuses à la fois, qui fait un nuage blanc d'un kilomètre de large au-dessus des lignes romaines. À trois cents mètres, presque toutes les balles tombent dans l'herbe. Quelques-unes arrivent. Dans les premiers rangs du centre, des hommes tombent. Pas beaucoup. Assez pour que ceux d'à côté comprennent que Romen a des fusils."),
    N("Puis les coalisés avancent. Quatre-vingt mille hommes. Ils marchent en chantant. On distingue les mots à cinq cents mètres. C'est la chanson. La chienne de Trières. Onze couplets, repris par quatre-vingt mille voix."),
    SI(centre, [
      N("Au premier rang de l'armée du nord, Alexandra lève la main. Elle ne fait pas taire ses hommes. Elle fait l'inverse. À son signal, les trompettes de Vermillon jouent un air de marche de son pays, et ses régiments chantent par-dessus, plus fort, n'importe quoi, un chant de moisson, une chanson à boire, pour couvrir l'autre."),
      SI(e => K(e).renom >= 8, [N("Puis, quelque part dans les rangs caldenais, quelqu'un se met à chanter la chanson de la chienne, à l'envers, avec d'autres paroles. En trois minutes, toute l'aile caldenaise la chante. Les coalisés l'entendent revenir vers eux, avec leurs propres notes, et des mots qu'ils ne connaissaient pas."), EFFETS({ fn: r(1) })])
    ]),
    EFFET("explosion"), EFFET("secousse"),
    N("À sept heures vingt, les obusiers de la Colonie ouvrent le feu sur les coalisés qui avancent. Vingt-quatre pièces. Les obus tombent dans les rangs serrés comme des pierres dans une mare. Les coalisés continuent d'avancer. Ils marchent sur leurs morts. À trois cents mètres, les MG42 commencent."),
    EFFET("rafale"),
    N("À huit heures, au sud, dans les collines, les neuf chars de la Kampfgruppe débouchent sur le flanc des légions de Marcian, qui regardent toujours vers le nord, vers la route, là où la lettre de Gaspard de Moreuil leur a dit que les chars viendraient."),
    SI(aile, [N(e => targOk(e) ? "Derrière les chars, les cavaliers targaiens de l'armée du nord descendent les pentes au galop, avec leurs pots à feu, dans le dos des légions. Pour la première fois, ce sont les Romens qui reçoivent les pots. Derrière eux, l'infanterie de l'armée du nord, avec Alexandra." : "Derrière les chars, les lances d'Ostrelle descendent les pentes au galop, dans le dos des légions. Derrière elles, l'infanterie de l'armée du nord, avec Alexandra."), EFFETS({ fn: r(2) })]),
    SI(lichtLa, [
      N(e => "À huit heures quarante, " + (lichtSud(e) ? "le char de Licht, qui a rejoint la Kampfgruppe pour l'attaque des collines," : "le char de tête du peloton du Leutnant Licht") + " roule sur une mine. Pas une mine allemande. Un tonneau de poudre enterré, avec un pot de braise sous un couvercle de bois, que la chenille écrase. Marcian a fait enterrer des centaines de ces tonneaux sur les routes. Celui-là n'était pas sur la route. Il était dans un champ, là où personne n'aurait dû passer, sauf quelqu'un qui contourne."),
      EFFET("explosion"),
      N("La chenille gauche saute. Le char se couche sur le côté dans le champ, et prend feu par l'arrière. On voit la trappe de la tourelle s'ouvrir. Un homme en sort, puis un deuxième, qui tire le troisième par les bras. Le quatrième sort seul, en feu, et se roule dans le chaume."),
      V("La radio de la Kampfgruppe", e => lichtSud(e) ? "Panzer aus Vermillon getroffen, Besatzung raus… der Kommandant, Stein, ist verwundet, Verbrennungen, lebt." : "Panzer drei-eins getroffen, Besatzung raus… Leutnant Stein, der Zugführer, ist verwundet, Verbrennungen, lebt."),
      P("Il est vivant. Ils l'ont dit. Il est vivant."),
      EFFETS({ fn: e => { K(e).lichtBrule = true; } })
    ]),
    N("À dix heures trente, le centre de Romen commence à céder. Les légions du nord se retournent vers les chars. Elles ne savent pas se retourner vite : des carrés de six mille hommes, avec des pieux plantés devant eux, face au nord. Marcian le sait. Il joue sa carte."),
    EFFET("chevaux"),
    N("À dix heures quarante, les bâches couleur de terre se soulèvent dans le lit de la rivière sèche. Les chevaux se relèvent tous ensemble. Deux mille cinq cents cavaliers, avec des lances au bout desquelles pendent des pots à feu, et des sacoches pleines d'autres pots. La cavalerie lourde de Romen. Les cataphractaires, avec des armures d'écailles de bronze, qui sortent de la terre comme si la plaine elle-même avait décidé d'attaquer."),
    N("Ils se divisent en deux. La moitié fonce vers la colline du poste de commandement de la Direktorin. Mille deux cents cavaliers, droit sur la ferme et ses antennes. L'autre moitié fonce sur le point de jonction entre le centre et la gauche."),
    N(e => centre(e) ? "Le point où est Alexandra." : reserve(e) ? "Le point où la Direktorin vient de faire avancer l'armée du nord, sa réserve, pour colmater. Le point où est Alexandra." : "Le point où l'armée du nord, revenue des collines, s'est reformée pour boucher le trou laissé par les Ostrellois. Le point où est Alexandra."),
    N("Le groupement Sud est entre les deux. Trois camions, deux half-tracks avec des MG42, une compagnie de la colonne. À un kilomètre et demi de la ferme. À un kilomètre et demi d'Alexandra."),
    P("Elle me l'a dit ce matin. Vous décidez où vous allez quand elle sort. Pas avant. Elle savait. Elle savait que ce serait ça."),
    CHOIX([
      { t: "Le poste de commandement. Sans la Direktorin, il n'y a plus de bataille.", tag: "La Direktorin", effets: { fn: et(m(3), e => { K(e).choixBornes = "eva"; }) }, suite: [ALLER("c15r_bornes_eva")] },
      { t: "Alexandra. Sans elle, il n'y a plus d'armée du nord.", tag: "Alexandra", defaut: true, effets: { fn: et(r(3), e => { K(e).choixBornes = "alex"; }), alexandra: 3 }, suite: [ALLER("c15r_bornes_alex")] }
    ], { minuteur: 8 })
  ]);

  LC.scene("c15r_bornes_eva", { acte: 82, lieu: "poste-commandement", nomLieu: "La ferme du poste de commandement, dix heures cinquante", tenue: "colonie", garde: "faible", presents: [], masque: true }, [
    N("Les half-tracks montent la colline à quarante à l'heure, en zigzag, à travers les vignes arrachées. Les cataphractaires montent de l'autre côté. Ils arrivent à la ferme en même temps."),
    EFFET("chevaux"), EFFET("rafale"),
    N("La cour de la ferme est un carré de murs bas, avec un portail. Dans la cour, il y a les camions des transmissions, les antennes, quarante hommes de l'état-major, des Feldgendarmen, des téléphonistes, des secrétaires. Les premiers cavaliers sautent par-dessus le mur. Les pots à feu éclatent contre les camions."),
    EFFET("explosion"),
    N("Adelheid saute du half-track avant qu'il s'arrête. Elle court vers la maison, le pistolet à la main. Dans la grande pièce, sous la bâche, il y a la table, la carte, les téléphones. Et la Direktorin."),
    ENTRE("eva", "neutre"),
    N("Elle est assise. Elle n'a pas bougé de sa chaise. Elle a le téléphone de campagne contre l'oreille, son masque relevé sur le front, et elle dicte des coordonnées d'une voix égale à un officier d'artillerie, à l'autre bout du fil. De sa main libre, elle tient son Walther, posé sur la carte, le canon vers la porte."),
    N("Un cataphractaire entre par la fenêtre. Il a perdu sa lance. Il a un glaive. Il saute sur la table."),
    EFFET("tir"),
    N("La Direktorin tire une seule fois, sans lever les yeux de la carte. Le cavalier tombe de la table, de l'autre côté, sur un téléphoniste qui se met à hurler. Elle n'a pas interrompu sa phrase."),
    D("eva", "neutre", "…quadrillage sept-quatre, quatre cents mètres au nord du lit de la rivière, tir d'arrêt, toutes les pièces, maintenant. Ja. Maintenant."),
    N("Elle raccroche. Elle regarde Adelheid, debout dans l'encadrement de la porte, le pistolet à la main."),
    D("eva", "neutre", "Hauptmann. Vos half-tracks sont dans ma cour, je suppose. Faites-les tirer sur le portail, ils vont revenir par là. Ensuite, revenez ici. J'aurai besoin de quelqu'un pour tenir le deuxième téléphone."),
    EFFET("rafale"),
    N("Les MG42 des half-tracks tiennent le portail pendant douze minutes. Les cataphractaires chargent trois fois. À la troisième, ils sont pris dans le tir d'arrêt que la Direktorin a commandé sur leurs arrières. Ils ne reviennent pas."),
    N("Adelheid tient le deuxième téléphone. Pendant quarante minutes, elle répète des ordres que la Direktorin lui dicte d'une voix toujours égale, avec un cataphractaire mort sous la table et un téléphoniste qui saigne dans le coin, sur qui personne n'a encore eu le temps de se pencher."),
    EFFETS({ fn: et(perte(23), e => { K(e).bornesP = 23; }) }),
    N("Et de l'autre côté de la plaine, le point de jonction."),
    SI(e => e.traits.discipline >= 14 || K(e).renom >= 10, [
      N(e => "Au point de jonction, l'armée du nord tient. Les cataphractaires entrent dans les rangs, et les rangs se referment derrière eux. Alexandra a fait mettre ses piquiers sur quatre rangs, piques en terre, comme on le lui a appris tout l'hiver. Ses hommes meurent sur place. Ils ne reculent pas. Elle est au milieu, à pied, son cheval tué sous elle, " + epeeAlex(e) + " à la main."),
      N("Ils tiennent seuls. Personne n'est venu les aider. Ils le savent. Ils le diront."),
      EFFETS({ fn: et(perteA(2600), r(1), e => { K(e).bornesPA = 2600; }) })
    ], [
      N("Au point de jonction, l'armée du nord cède. Les cataphractaires passent à travers trois lignes. Les régiments de l'est se débandent. Pendant vingt minutes, la gauche de la Colonie est ouverte, et le trou ne se referme que lorsque les obusiers, sur l'ordre de la Direktorin, tirent dans le trou lui-même, sur les cataphractaires et sur ce qui reste des régiments de l'est."),
      N("Alexandra est retrouvée au pied d'une borne de pierre, à moitié inconsciente, avec une épaule démise et une entaille au cuir chevelu, au milieu de ses gardes. Huit sont morts autour d'elle. Ils ont fait un cercle. Elle ne se souvient de rien après le premier choc."),
      EFFETS({ fn: et(perteA(4800), r(-1), e => { K(e).alexBlessee = true; K(e).bornesPA = 4800; }), alexandra: -3 })
    ]),
    SORT("eva"),
    ALLER("c15r_bornes_fin")
  ]);

  LC.scene("c15r_bornes_alex", { acte: 82, lieu: "plaine-bataille", nomLieu: "Le point de jonction, dix heures cinquante", tenue: "colonie", garde: "faible", presents: [], masque: true }, [
    N("Les half-tracks traversent la plaine à soixante à l'heure, à travers les chaumes, les cadavres, la fumée. Ils arrivent sur le flanc des cataphractaires au moment où les cataphractaires arrivent sur l'armée du nord."),
    EFFET("rafale"), EFFET("chevaux"),
    N("Les deux MG42 ouvrent le feu à cent mètres, dans le flanc de la colonne de cavalerie. Les chevaux tombent par rangs entiers. Ceux qui suivent sautent par-dessus, ou tombent dessus. Mais la tête de la colonne est déjà dans les rangs de l'armée du nord."),
    ENTRE("alexandra", "neutre"),
    N("Adelheid la voit. Au milieu, à pied, son cheval tué sous elle, au pied d'une borne de pierre. Autour d'elle, ses gardes forment un cercle. Un cataphractaire passe à travers le cercle. Il a une lance avec un pot à feu au bout, mèche allumée. Il la baisse vers Alexandra."),
    CHOIX([
      { t: "Tirer sur le cavalier depuis le half-track.", tag: "Tirer", effets: { fn: e => { K(e).bornesTir = true; } }, suite: [
        N("Adelheid tire depuis le half-track qui roule, appuyée contre la tôle. Trois balles. La troisième touche le cheval à la tête. Le cheval s'effondre, et le cavalier part en avant. Le pot à feu tombe, roule, éclate contre la borne de pierre, de l'autre côté. La borne prend tout."),
        EFFET("tir"), EFFET("explosion")
      ] },
      { t: "Sauter du half-track et courir vers elle.", tag: "Courir", effets: { fn: e => { K(e).bornesTir = false; } }, suite: [
        N("Adelheid saute. Elle court. Le cavalier est à dix mètres d'Alexandra. Adelheid est à vingt. Le cavalier baisse sa lance."),
        N("Alexandra ne recule pas. Elle s'avance. Elle passe sous la lance, au moment où elle descend, et elle plante son épée dans le poitrail du cheval, de bas en haut, jusqu'à la garde. Le cheval se cabre. Le pot à feu, au bout de la lance, se balance au-dessus de leurs têtes."),
        N("Adelheid arrive. Elle tire le cavalier par le pied, le jette à terre, et arrache la lance de ses mains. Elle la jette le plus loin qu'elle peut."),
        EFFET("explosion"),
        N("Le pot explose à quinze mètres, dans le vide. Alexandra est à genoux, à côté du cheval qui meurt, les mains rouges jusqu'aux coudes. Elle regarde Adelheid. Elle ne dit rien. Elle se relève, ramasse un bouclier romain, et reprend sa place dans le cercle."),
        EFFETS({ alexandra: 2, fn: r(1) })
      ] }
    ], { minuteur: 6 }),
    N("Les MG42 tiennent le flanc. L'armée du nord tient le front. Les cataphractaires sont pris entre les deux. En vingt minutes, il n'en reste plus un seul à cheval."),
    EFFETS({ fn: et(perteA(1700), perte(8), e => { K(e).bornesPA = 1700; }) }),
    N("De l'autre côté de la plaine, la colline du poste de commandement."),
    N("La Direktorin a tenu. Avec quarante hommes d'état-major, des Feldgendarmen, des téléphonistes, et deux canons antichars qu'elle avait fait mettre en batterie dans la cour de la ferme à six heures du matin, sans le dire à personne. Elle n'a jamais lâché le téléphone. Elle a été blessée au bras gauche, superficiellement, par un éclat de pot à feu. Elle ne l'a mentionné dans aucun rapport."),
    N("Dix-neuf d'entre eux sont morts dans la cour."),
    EFFETS({ fn: et(perte(19), e => { K(e).evaBlessee = true; K(e).bornesP = 27; }) }),
    SORT("alexandra"),
    ALLER("c15r_bornes_fin")
  ]);

  LC.scene("c15r_bornes_fin", { acte: 82, lieu: "plaine-bataille", nomLieu: "La plaine des Bornes, l'après-midi du 2 octobre", tenue: "colonie", garde: "faible", presents: [], masque: true }, [
    N(e => "À midi, les légions du nord sont prises entre les chars et la Kampfgruppe. Elles se rendent par carrés entiers, en plantant leurs enseignes en terre. Les coalisés du centre fuient vers la ville blanche. Ils sont rattrapés par " + (targOk(e) ? "les cavaliers targaiens" : "les lances d'Ostrelle") + ", et par le 109, qui revient au-dessus d'eux trois fois dans l'après-midi."),
    EFFET("avion:pique"),
    SI(e => K(e).aumontVient, [
      N(e => "À une heure, à l'aile droite des coalisés, quatre mille hommes se retournent. Ils plantent leurs lances en terre, la pointe en bas, et ils ôtent leurs casques. Leurs bannières portent trois tours d'argent sur fond bleu. Aumont. Le duc d'Aumont s'avance seul vers les lignes de l'armée du nord, à cheval, sans armes. Il demande " + reine(e) + " de " + pays(e) + "."),
      N("Les coalisés qui étaient à côté d'Aumont voient ça. Ils voient tout leur flanc droit changer de camp au milieu de la bataille. Ils cessent de se battre. Ils ne se rendent pas, ils ne fuient pas : ils cessent, simplement, et ils regardent autour d'eux comme des hommes qui se réveillent."),
      ENTRE("ducAumont", "neutre"),
      D("ducAumont", "neutre", e => c14(e).aumont === "promesse" ? "Votre parole, madame. On me l'a portée à l'auberge de la borne, en février. Je viens la chercher." : "La Direktorin m'a donné sa parole pour mes terres, madame. Je viens la chercher par vous. Mes hommes vous ont vue tenir. Ils ne l'ont pas vue, elle."),
      ENTRE("alexandra", "neutre"),
      D("alexandra", "neutre", e => c14(e).aumont === "promesse" ? "Vous l'avez. Elle était propre. Je l'ai gardée propre pour vous." : "Elle la tiendra. Moi aussi."),
      SORT("ducAumont"), SORT("alexandra"),
      EFFETS({ fn: et(col(4000), r(2)) })
    ]),
    N("Le soir, on compte. Trente-huit mille morts chez Romen et les coalisés. Soixante-deux mille prisonniers. Les autres ont fui vers la ville blanche ou vers leurs pays. Marcian s'est échappé, avec deux légions intactes. Il est dans la ville blanche."),
    N(e => "Chez la Colonie, quatre cent douze morts. Dans l'armée du nord, " + (cede(e) ? "neuf mille six cents." : "six mille huit cents.") + " Les Caldenais et les Ostrellois du centre, deux mille."),
    // les sous-scènes ont déjà compté leur part (bornesP, bornesPA) : on complète jusqu'aux totaux annoncés
    EFFETS({ fn: e => { perte(412 - (K(e).bornesP || 0))(e); perteA((cede(e) ? 9600 : 6800) + 2000 - (K(e).bornesPA || 0))(e); } }),
    N(e => rd(e, "Dans les jours qui suivent, onze mille prisonniers des contingents coalisés de la côte demandent à servir dans l'armée du nord. Ils ne demandent pas à servir la Colonie. Ils demandent à servir la reine " + (cede(e) ? "qu'on a retrouvée au pied d'une borne, au milieu de ses gardes morts, quand tout le monde fuyait" : "qui a tenu à la jonction") + ". Le nom circule dans le camp des prisonniers, le soir même. Pas la chienne de Trières. Un autre nom. La borne.")),
    EFFETS({ fn: col(11000) }),
    SI(lichtLa, [
      ENTRE("licht", "neutre"),
      N("Licht est à l'hôpital de campagne, sous une tente, avec des brûlures au deuxième degré sur les deux mains et le cou. Brenner l'a fait mettre dans le coin des officiers. Il a les mains emballées dans de la gaze graissée, comme deux gros paquets blancs. Il essaie de se gratter le nez avec un paquet. Il n'y arrive pas."),
      D("licht", "neutre", e => lichtSud(e) ? "J'ai perdu le compte. Le char a brûlé avec la craie. Cinq cent quarante et un jours, et je n'ai plus la preuve. Tu me croiras sur parole, Hauptmann ?" : "J'ai perdu mon char. Le premier qui était à moi. Six mois. Je l'aimais bien, ce char. Tu me croiras sur parole, Hauptmann ?"),
      A("neutre", "Je te crois sur parole."),
      D("licht", "neutre", e => rd(e, "Alexandra est passée. Elle m'a gratté le nez. C'est la reine de ") + pays(e) + " et elle m'a gratté le nez avec deux doigts. Personne ne me croira, ça non plus."),
      SORT("licht")
    ]),
    EFFET("radio"),
    V("La Direktorin Achenhaus, à la radio de la Kampfgruppe", e => "À toutes les unités. Ici la Direction. La bataille de la plaine des Bornes est terminée. L'armée de Romen n'existe plus en rase campagne. Il reste la ville. Rendez-vous devant ses murs le 5. " + (K(e).choixBornes === "eva" ? "Hauptmann Stein, merci pour le téléphone." : "Hauptmann Stein, votre choix est noté. Il était défendable. Fin.")),
    P(e => "Quatre cent quarante-cinq mille, en avril. Ce soir, ce qui reste contre nous tient dans une ville. Il y a " + nb(K(e).collabos) + " hommes dans l'armée du nord. Trente mille en avril. Il reste les murs de la ville blanche. Un seul jour, peut-être deux."),
    ALLER("c15r_ville_blanche")
  ]);
})();
