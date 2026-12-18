/* Épilogue de la route radicale. Pas un chapitre : des tableaux, presque sans paroles.
   Les noces (si Licht et Alexandra se sont choisis), les terres partagées, les routes et le courant,
   la ville de la Colonie, l'essor de Vermhen, l'arrivée du père, ce que deviennent ceux qui restent,
   et le dernier tableau : Adel et Alexandra sur le chemin de ronde de Vermillon. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, roy, pays, reine, Reine, lichtLa } = LC.c13;
  const { ducLa, capLa, ludoLa, hallerLa } = LC.c14;
  const { rd, K, nb, targOk } = LC.c15;
  const gouv = e => K(e).fin === "gouverneure";
  const mariage = e => lichtLa(e) && ((d(e).romLicht || 0) >= 2.5 || (d(e).fiance === "licht" && (d(e).romLicht || 0) >= 1.5));
  const confiance = e => e.jauges.alexandra >= 65;
  const O = { acte: 85, tenue: "colonie", adel: false, garde: "faible", presents: [] };
  const sc = (id, opts, lignes) => LC.scene(id, Object.assign({}, O, opts), lignes);

  sc("c15e_debut", { titre: "Épilogue", carte: ["Épilogue", "Das Land ist da"], lieu: e => mariage(e) ? "noces-vermillon" : "fermes-colons", nomLieu: e => mariage(e) ? "Vermillon, la place de la cathédrale, le 24 juin" : "La Marche de Romen, district quatorze, en juillet", pointReprise: true }, [
    SI(mariage, [ALLER("c15e_noces")]),
    ALLER("c15e_terres")
  ]);

  /* ---------- les noces ---------- */
  sc("c15e_noces", { lieu: "noces-vermillon", nomLieu: "Vermillon, la place de la cathédrale, le 24 juin" }, [
    N("Le 24 juin, à Vermillon, on ne danse pas la Saint-Jean sur le pré. On la danse sur la place de la cathédrale, parce que le pré ne suffit plus. Il est venu du monde de trois jours de route : des barons de Germie dans leurs voitures à cheval, des officiers de Trières dans les leurs, à moteur, des fermiers de la vallée avec leurs enfants sur les épaules."),
    N(e => "Licht Stein épouse " + rd(e, "la reine de " + pays(e)) + " à onze heures. Il porte l'uniforme gris de sortie de la Colonie, repassé deux fois, et des gants de coton blanc, à cause des brûlures, que personne ne lui a demandé d'enlever. Elle porte la robe de sa mère, reprise à la taille par la nourrice pendant onze soirs, et la couronne. Elle a dix-huit ans depuis janvier."),
    N("À la sortie, sur le parvis, l'orchestre de la garnison et les violons de la vallée jouent en même temps deux airs différents, pendant presque une minute, avant que l'un des deux cède. Personne ne saura jamais lequel."),
    N("Le soir, il la fait danser. La danse de la Saint-Jean, celle qu'il avait apprise dans un livre de Vahl et décrite dans une lettre, en sept étapes numérotées, des années plus tôt. Il se trompe au cinquième. Elle aussi, exprès, pour qu'il ne soit pas le seul."),
    N(e => "Sur le papier, rien ne change. Licht reste un tankiste de la Colonie, et " + reine(e) + " reste " + reine(e) + ". Dans la vallée, on dit « le roi » en parlant de lui, d'abord pour rire, puis sans rire. Les gazettes de Calden écrivent « la maison Stein-Bergmann ». Les tampons de la chancellerie aussi, à partir du mois d'août. Une dynastie coloniale et médiévale, qui a un char Panzer IV dans la cour d'honneur et un registre des morts dans la chapelle."),
    N(e => (gouv(e) ? "La Gouverneure de la Colonie" : "La Hauptmann Stein, commandante du sud,") + " assiste au mariage au premier rang, à gauche. Elle est la sœur du marié, la préceptrice de la mariée, et désormais, par le jeu des lignées dont les hérauts de Vermillon ont fait un tableau de deux mètres, la grande sœur de " + reine(e) + ". Le héraut lui a demandé comment l'inscrire. Elle a dit : comme vous voudrez. Il a mis les trois."),
    ALLER("c15e_terres")
  ]);

  /* ---------- les terres ---------- */
  sc("c15e_terres", { lieu: "fermes-colons", nomLieu: "La Marche de Romen, district quatorze, en juillet" }, [
    N(e => "La guerre a laissé de la place. Elle en a laissé beaucoup : les morts de Romen, ceux de Germie, ceux des plateaux, et tous ceux que la peste a emportés dans la Marche. Les registres de Trières disent un million et quelques. Les cadastres, eux, ne comptent pas les gens. Ils comptent les hectares sans propriétaire. Il y en a deux millions six cent mille."),
    N("On les distribue. Aux vainqueurs d'abord : aux barons qui ont marché avec la Colonie, aux capitaines de l'armée du nord, aux soldats allemands démobilisés, cinquante hectares par homme, quatre-vingts pour un sous-officier. Puis aux familles du portail. Quarante mille au printemps. Cent dix mille à l'automne. Le portail s'ouvre maintenant tous les mardis."),
    N("Les terres sont découpées sur le modèle du pays. De grandes fermes collectives, avec des granges rouges de soixante mètres, trois silos de béton, une étable pour deux cents bêtes, un tracteur pour quatre cents hectares et un mât au milieu de la cour. Autour, des maisons familiales, toutes pareilles : quatre pièces, un toit de tuiles, une cheminée, un jardin de six ares. On les monte en neuf jours avec des panneaux qui arrivent par camion. Il y en a dans la Marche, dans la moitié de Germie, autour de Trières. On en verra bientôt sur tout le continent."),
    N("Au mois de juillet, les enfants des colons courent dans le blé. Ils ont des chemises blanches et des cheveux décolorés par un soleil qu'ils ne connaissaient pas. L'un d'eux a fabriqué un cerf-volant avec un journal de Hambourg."),
    N("Sur le bord du champ, sur le chemin de terre entre la récolte et le fossé, d'autres enfants travaillent. Ceux du pays. Ils ramassent les cailloux que la charrue remonte, ils portent les gerbes jusqu'aux moyettes, ils ont le même âge. Ce sont ceux qui n'ont pas eu de place à l'école. Il y a une école par district, quarante places, un examen d'allemand à l'entrée. Les autres travaillent. Ils sont payés au sac de grain, un sac par semaine pour une famille."),
    N("Les deux groupes d'enfants se regardent quelquefois, de loin, à travers les épis. Personne ne leur a dit de ne pas se parler. Ils ne se parlent pas."),
    N("Sur la route, la patrouille passe deux fois par jour, à huit heures et à seize heures. Trois hommes. Les fermiers lèvent la main, les hommes lèvent la main. Le matin, au bout du chemin, les enfants du bord s'arrêtent de marcher jusqu'à ce qu'elle soit passée."),
    ALLER("c15e_routes")
  ]);

  /* ---------- les routes, l'eau, le courant ---------- */
  sc("c15e_routes", { lieu: "autobahn", nomLieu: "L'autoroute de Trières, au kilomètre 112" }, [
    N("La première autoroute d'Argoos est ouverte en septembre de la deuxième année : de Trières à la ville blanche, quatre cent dix kilomètres, deux chaussées de béton, un terre-plein planté, des ponts de béton armé sur onze rivières. On l'a tracée sur l'ancienne voie de Romen quand elle allait droit, et à côté quand elle n'allait pas droit. Les colonnes de prisonniers qui l'ont construite sont rentrées chez elles au kilomètre 410. Pas toutes."),
    N("Le barrage de la Sorne est fini l'année suivante. Il retient un lac de dix-neuf kilomètres et fait tourner quatre turbines. Une ligne à haute tension part du barrage vers Trières, une autre vers le sud. Les pylônes sont fabriqués à Calden, dans une usine qui faisait des grilles de cathédrale."),
    N("L'eau courante arrive dans les districts colons la deuxième année, dans les villes du pays la troisième, dans les quartiers où habitent des Allemands d'abord. Un château d'eau de quarante mètres cubes par village neuf. L'électricité suit, à peu près dans le même ordre. Les gens d'ici appellent les ampoules « les lampes froides » et touchent le verre du bout du doigt pour vérifier."),
    N("Sur l'autoroute, le dimanche, il passe des camions de grain, des camions de troupes, et des petites voitures rondes arrivées par le portail en pièces détachées, que des familles de Hambourg et de Brême promènent jusqu'au lac pour y pique-niquer. Les paysans du bord s'arrêtent sur le talus, la bêche sur l'épaule, et regardent passer les voitures comme on regardait autrefois passer les cortèges."),
    ALLER("c15e_ville")
  ]);

  /* ---------- la ville ---------- */
  sc("c15e_ville", { lieu: "ville-colonie", nomLieu: "Trières, la rue du Portail, un soir d'octobre" }, [
    N("Trières a doublé en trois ans. Les immeubles neufs montent de quatre étages au-dessus des vieux toits, avec des fenêtres partout et du chauffage central. La rue du Portail a des réverbères électriques, un tramway, trois brasseries, une boulangerie qui fait du pain noir comme à Altona et un cinéma de six cents places. Le soir, les familles allemandes s'y promènent avec leurs enfants. Les mères ont acheté des chapeaux au magasin de la place, qui les fait venir de Berlin par le portail. Pour elles, c'est un havre. Rien de ce qu'elles ont quitté ne les a suivies ici : ni les sirènes, ni les tickets, ni les caves."),
    N("Au bout de la rue, avant le pont, il y a le barrage de contrôle. Une barrière rayée, une guérite, des sacs de sable, un projecteur sur un poteau de neuf mètres. Les gens du pays qui entrent dans la ville neuve après dix-huit heures y montrent leurs papiers. Ils ont tous un papier. Il y a quatre couleurs de papier."),
    N("Des patrouilles de la Colonie passent toutes les quarante minutes, à trois, avec un chien. Les enfants allemands les saluent. Les soldats leur rendent le salut. Les autres se rangent contre les façades sans qu'on le leur demande."),
    SI(gouv, [
      N("Sous la Gouverneure Stein, on ne pend plus à l'aube devant le Gouvernement. La potence a été démontée la première semaine, et le bois a servi à faire les bancs de l'école de la rue des Tanneurs. Les villages ne sont plus rasés pour un baril de poudre ; on arrête les hommes qui l'ont caché, on les juge, on les envoie au chantier de l'autoroute, pour un, deux, cinq ans. Le couvre-feu des gens du pays est passé de dix-sept heures à vingt-deux heures. On a ouvert neuf écoles de plus que prévu."),
      N("Mais la main reste posée, et le bâton n'est pas loin. Les papiers de quatre couleurs restent quatre couleurs. Les terres distribuées ne sont pas rendues. Dans les forêts de Germie, deux bandes de partisans tiennent encore deux hivers ; la Gouverneure les fait encercler, affamer, et prendre vivants quand c'est possible. Quand ce n'est pas possible, elle signe. Elle signe moins souvent que la Direktorin. Elle signe."),
      N("Karl Strategger, son adjoint pour les affaires militaires, trouve qu'elle est molle. Il le dit au mess. Il ne le dit jamais devant elle. Il exécute ses ordres à la lettre, avec un retard de vingt minutes qu'il appelle « la marge de sécurité »."),
    ], [
      N("Sous le Gouverneur Strategger, on pend encore, le premier lundi de chaque mois, devant le Gouvernement, ceux que le tribunal militaire a condamnés le mois d'avant. On les compte, on publie le compte dans la gazette, avec une colonne de comparaison avec le mois précédent. Le couvre-feu des gens du pays est à dix-sept heures. Les écoles du pays sont celles qu'avait prévues la Direktorin, pas une de plus."),
      N("Au sud, la Hauptmann Stein fait ce qu'elle peut avec ce qu'il lui laisse. Elle reçoit les ordres de Trières, les lit, et les applique avec un retard de vingt minutes qu'elle appelle « la vérification ». Ses villages à elle sont les seuls où l'on n'a pas pendu depuis un an. Karl le sait. Il a besoin du sud tranquille. Il laisse faire, et il le note."),
    ]),
    ALLER("c15e_vermhen")
  ]);

  /* ---------- Vermhen ---------- */
  sc("c15e_vermhen", { lieu: "vermhen-essor", nomLieu: e => roy(e) ? "Le royaume de Vermhen, la quatrième année" : "Le duché de Vermillon, la quatrième année" }, [
    N(e => "Il y a une exception sur le continent : " + (roy(e) ? "le royaume de Vermhen" : "le duché de Vermillon") + ". Les colons n'y ont pas de district. Les terres distribuées s'arrêtent à ses bornes, à cause d'un article de quatre lignes que " + reine(e) + " a fait signer à Trières le 12 novembre, le lendemain du partage, en échange d'une chose que personne d'autre ne pouvait donner : l'armée du nord rentrée chez elle sans un coup de feu."),
    N(e => rd(e, "On appelle Alexandra « la reine sage », à Calden, et « l'élève de la Colonie » à Trières, avec la même nuance d'admiration et d'inquiétude. Elle a pris aux Allemands ce qui marchait, et seulement ça. Le cadastre, le registre, l'impôt payé en argent, les vaccins, le béton, l'école obligatoire jusqu'à douze ans. Elle a gardé le reste : les barons, la cour de justice, le serment, la chapelle, la langue.")),
    N("Au château, les fenêtres sont électriques depuis la troisième année. Il y a une antenne de radio sur la tour du nord, dans les créneaux, et une lampe rouge au sommet pour les avions de la ligne postale. En bas, la ville a une école de quatre cents élèves avec une horloge, une usine de briques et de tuiles avec deux cheminées, une imprimerie, un hôpital de quatre-vingts lits que Brenner vient inspecter deux fois l'an. Le viaduc de la Sorne porte le train de Trières, deux fois par jour."),
    N("L'école n'est pas ouverte à tout le monde. On y entre sur examen, à huit ans, quel que soit le nom du père : un fils de meunier, une fille de barbier, le cadet d'un baron. Ceux qui échouent travaillent, comme ailleurs. Ceux qui réussissent ont des pupitres, du chauffage, des cours d'allemand, de calcul et d'histoire de Vermillon. C'est une alternative, pour les gens du pays. Elle n'est pas pour tous. Elle est réelle."),
    N(e => "En quatre ans, " + pays(e) + " a doublé ses récoltes, triplé sa population de la vallée, construit cent dix kilomètres de route empierrée et quarante de route goudronnée. Les marchands de Calden disent que ses foires d'automne sont plus grosses que celles de Romen à l'époque des empereurs. Ils l'ont vérifié : ils y vendent plus."),
    N(e => "Les officiers de la Colonie qui y passent saluent " + reine(e) + " avant de saluer leur propre drapeau. Ce n'est écrit dans aucun règlement. " + (gouv(e) ? "La Gouverneure fait comme eux." : "Karl le leur a reproché, une fois, par note de service. Ils ont continué.")),
    ALLER("c15e_pere")
  ]);

  /* ---------- le père ---------- */
  sc("c15e_pere", { lieu: e => lichtLa(e) ? "retrouvailles" : "retrouvailles-seule", nomLieu: "Le portail, un mardi de mai, la deuxième année" }, [
    N("Le père arrive avec le convoi du mardi 9 mai. Il a attendu que les médecins de Hambourg acceptent de signer le certificat pour sa jambe. Il sort du portail parmi les autres, avec une seule valise et un chapeau trop chaud pour la saison."),
    SI(lichtLa, [
      N("Il les voit avant qu'ils le voient. Il lâche sa canne dans l'herbe. Puis son chapeau. Puis il les prend tous les deux, sa fille à gauche, son fils à droite, et il les embrasse sur le front, l'un après l'autre, et encore, et il ne dit rien du tout."),
      N(e => mariage(e) ? "Il a manqué les noces. Il a la photographie, arrivée à Hambourg par le courrier du portail, pliée en quatre dans la poche de son gilet. Il l'a montrée à tout l'immeuble." : "Licht garde ses gants de coton. Le père ne demande pas pourquoi. Il les touche, seulement, avec le pouce, comme on vérifie un tissu."),
    ], [
      N("Il la voit avant qu'elle le voie. Il lâche sa canne dans l'herbe. Puis son chapeau. Puis il la prend dans ses bras et il l'embrasse sur le front, et encore, et il ne dit rien du tout."),
      N("Dans sa valise, il y a une boîte à cigares avec cent douze lettres. Il ne l'ouvre pas sur l'esplanade. Il l'ouvrira plus tard, à Vermillon, dans la chapelle, devant le nom de Licht dans le registre. Il demandera qu'on la mette à côté.")
    ]),
    N("Il est fier. Il le dira plus tard, de sa main qui tremble, dans les lettres qu'il écrira à l'immeuble de Hambourg. Pour l'instant, il pense seulement qu'ils sont vivants, que c'est à peu près tout ce qu'il avait demandé, et qu'il ne l'avait demandé à personne."),
    ALLER("c15e_destins")
  ]);

  /* ---------- ce que deviennent les autres ---------- */
  sc("c15e_destins", { lieu: "cour", nomLieu: "Ce que deviennent ceux qui restent" }, [
    N(e => "La duchesse mère dort de nouveau toute la nuit. La nourrice dit que c'est l'âge. " + (mariage(e) ? "Elle a taillé une robe de baptême dans le voile de la mariée, pour la petite qui naît au printemps suivant, et qu'on appelle Heide, à cause de sa tante." : "Elle garde au fond d'un coffre la robe de mariée de la duchesse, reprise à la taille, et elle ne dit pas pour qui.")),
    SI(ducLa, [N("Le duc ne sort plus guère. Il a fait graver, sur le mur de la chapelle, sous le registre, les noms de tous les morts de Vermillon dans la guerre du nord. Il les a comptés lui-même. Mille neuf cent quatre. Il vient les relire le dimanche.")]),
    N(e => K(e).clovis === "estafette" ? "Clovis a dix-sept ans, puis dix-huit. Il a gardé la veste de cuir doublée. Il a demandé à passer l'examen de l'école des officiers de Trières. Sa mère n'a pas encore répondu. Sa sœur non plus. Il a déjà acheté le dictionnaire." : "Clovis tient le registre de la chapelle, avec une écriture qui s'est durcie. Il a dix-sept ans. Il voudrait voir l'autre côté du portail, une fois, une seule. Personne ne lui a dit non. Personne ne lui a dit oui."),
    SI(capLa, [N(e => "Le capitaine de la garde a demandé à se retirer, l'hiver qui a suivi la guerre. " + Reine(e) + " a refusé. Il a demandé de nouveau l'année suivante. Elle a refusé encore. Ils ont fini par en rire, tous les deux, et il est toujours là, devant sa porte.")]),
    SI(hallerLa, [N("Fräulein Haller a récupéré son école de Vermillon, quand les blessés sont partis. Elle a gardé les paillasses, qu'elle a fait recouvrir, comme bancs pour les plus petits. Elle a quarante enfants du bourg et onze enfants d'officiers allemands de la garnison dans la même classe. Elle fait la dictée en deux langues. Elle n'a jamais su qui avait retiré son nom d'une liste, un hiver ; ou elle le sait, et elle n'en parle pas.")]),
    SI(e => lichtLa(e) && !mariage(e), [N("Licht commande une compagnie de chars au camp de la Sorne. Il dîne au château le premier dimanche du mois, à la droite de la duchesse mère, et il repart avant la nuit. Il ne s'est pas marié. À la Saint-Jean, il regarde danser les autres.")]),
    N(e => "Le père n'a pas voulu de terre. Il loue deux pièces au-dessus de la pharmacie de Vermillon, avec une fenêtre sur la vallée. Il apprend la langue d'ici avec Clovis, qui le corrige sans pitié" + (ducLa(e) ? ", et il joue aux échecs avec le duc le jeudi. Ils ne parlent pas de leurs enfants. Ils perdent chacun leur tour." : ". Le dimanche, il monte jusqu'à la chapelle, et il redescend lentement, à cause de sa jambe.")),
    LIEU("trieres-ville"),
    N(e => gouv(e) ? "Karl Strategger est Oberst. Il boit moins. Il a épousé une veuve de Brême arrivée par le convoi d'avril, qui tient les comptes du mess et lui interdit le schnaps en semaine. Il dit à qui veut l'entendre qu'il aurait fait un meilleur Gouverneur. Il ne le demande plus à Berlin." : "Karl Strategger gouverne. Il se lève à cinq heures, signe à six, pend le premier lundi du mois. Il a fait installer dans son bureau un portrait du Leader deux fois plus grand que celui de la Direktorin. Il écrit à Berlin toutes les semaines. Berlin répond tous les trois mois."),
    N(e => "De la Direktorin, personne n'a de nouvelles. Son nom n'apparaît plus dans les télégrammes. " + (gouv(e) ? "La Gouverneure remonte sa montre tous les dimanches. Elle avance toujours de quarante secondes par semaine. Elle ne l'a pas fait réparer." : "Le dimanche, Adelheid regarde quelquefois l'heure, et pense à la montre en argent qui avance, quelque part, de quarante secondes par semaine.")),
    SI(e => K(e).bismarck === "adel", [N("Bismarck dort sous le bureau, sur le pied gauche de sa maîtresse, quel que soit le bureau. Il a grossi. Il ne s'approche toujours pas des masques.")]),
    SI(e => K(e).bismarck === "poste", [N("Au poste du col, il y a toujours un chien couché sur la tombe du lieutenant, l'hiver comme l'été. Sur le registre du poste, il est inscrit comme Hund. Entre parenthèses : Bismarck. Les garnisons changent tous les six mois. Lui reste.")]),
    N("Brauer pilote l'avion de la ligne postale, Trières, Vermillon, la ville blanche, trois fois par semaine. Il passe au-dessus du lac de la Sorne en battant des ailes, parce qu'une fois, en bas, un enfant lui a fait signe. Il a demandé un appareil à deux places. On le lui a promis pour l'année prochaine."),
    N("Brenner dirige le service de santé de la Colonie. Il a fait vacciner deux millions de personnes en trois ans, en commençant, par ordre de Trières, par les districts colons. Il a fait un rapport sur l'ordre. Le rapport est classé. Il en a fait un deuxième."),
    SI(ludoLa, [N("Ludovic a quitté le service de Karl à la démobilisation. Sa femme et leurs quatre enfants sont sortis du camp de relogement en décembre, avec un papier de la deuxième couleur. Le plus petit, celui de la photographie, ne connaissait pas son père et pleurait quand il le prenait. Au printemps, il ne pleurait plus. Un homme du pays qui a servi la Colonie depuis le début a droit à des terres : on lui a donné vingt hectares en lisière d'un district de la Marche, la moitié de ce qu'on donne à un soldat allemand, sur une terre dont le propriétaire est mort. Son village de Valdris n'a jamais été reconstruit. Ses voisins le saluent. Ils ne l'invitent pas.")], [SI(e => d(e).ludovicMort15, [N(e => "La veuve de Ludovic est sortie du camp de relogement en décembre, avec ses quatre enfants et la pension d'un auxiliaire mort en service, la moitié de celle d'une veuve allemande. Adelheid lui a rapporté elle-même la photographie retrouvée dans la vareuse" + (d(e).paroleLudovic ? ", comme elle le lui avait promis, des années plus tôt." : ".") + " La femme l'a remerciée, en allemand, parce qu'on le lui avait appris au camp. Puis elle a fermé la porte.")])]),
    LIEU("palais-romen"),
    N("L'empereur Aurèle a quitté Trières en février, par le portail, dans un wagon fermé, avec deux valises. Personne n'a dit pour où. Le général Marcian est resté. Il est prisonnier dans un fort de la Marche, traité selon son grade : une chambre, un poêle, des livres, une promenade par jour. Il écrit l'histoire de la chute de Romen. Il en est au troisième volume. Il demande qu'on lui envoie les chiffres allemands. On ne les lui envoie pas."),
    SI(e => K(e).targ === "copie", [N("L'empereur des Targaiens recopie toujours le registre, une page par jour, dans sa forteresse de Haut-Targ. Il en est à la page mille deux cent. On ne sait pas s'il cherche un nom.")]),
    SI(e => K(e).targ === "cavaliers", [N("L'empereur des Targaiens est rentré sur ses plateaux avec quatre mille cavaliers sur six. Il ne descend plus dans la plaine. Il envoie chaque automne à Vermillon douze chevaux et un tapis de feutre rouge. Il n'envoie rien à Trières.")]),
    SI(e => K(e).targ === "eva", [N("De l'empereur des Targaiens, remis à la Direktorin, il ne reste qu'une ligne dans un registre de Trières, avec une date, et un mot : « transféré ».")]),
    SI(e => K(e).ferrand === "trieres" && !d(e).ferrandMort, [N("Ferrand de Germie est assigné à résidence dans une maison de Trières, avec un jardin et une sentinelle. Il taille ses rosiers. Il ne reçoit personne. Il en a reçu une fois, un baron de son ancienne cour, et la sentinelle a été doublée.")]),
    SI(e => K(e).ferrand === "tutelle", [N(e => "Le petit roi de Germie, le petit-fils de Ferrand, a dix ans, puis onze. Il est élevé à Vermillon, sous la tutelle de " + reine(e) + ", avec les enfants de la cour, et il a passé l'examen de l'école comme les autres. Le premier de sa classe est le fils d'un meunier. Il le déteste, puis il ne le déteste plus.")]),
    SI(e => K(e).porteEau !== "refus", [N("Gaspard de Moreuil fait tourner les moulins de Valcourt et il est devenu très riche. Personne ne l'invite. Il donne des fêtes où viennent des officiers allemands, qui mangent bien et ne reviennent pas.")]),
    SI(e => K(e).aumontVient, [N(e => "Le duc d'Aumont gouverne la côte. Il vient à Vermillon chaque printemps, pour la foire, et pour saluer " + reine(e) + ", toujours un peu plus bas qu'il ne salue les envoyés de Trières. Il dit que c'est une question d'âge.")]),
    SI(e => K(e).margrave === "alexandra", [N("Le régent d'Ostrelle a installé ses deux fils vivants dans deux des trois villages de la Marche. Dans le troisième, il a fait construire une école. Il l'a appelée du nom du mort.")]),
    SI(e => K(e).deserteur === "premierRang" || K(e).deserteur === "grace", [N("Le sergent Mercœur a été démobilisé avec cinquante hectares dans la Marche. Il les a vendus au bout d'un an, et il tient une auberge sur l'autoroute, au kilomètre 207. Les camionneurs s'y arrêtent. Il ne parle jamais de la guerre, sauf quand on lui parle du pont.")]),
    LIEU("fermes-colons"),
    N("Les Hoffmann du troisième ont une maison de quatre pièces dans le district quatorze. Les deux enfants vont à l'école allemande du district, à trois kilomètres, à vélo. L'aîné veut être pilote. Le cadet a fabriqué un cerf-volant avec un journal de Hambourg. La mère a planté des géraniums. Elle ne descend plus à la cave quand il y a de l'orage."),
    ALLER("c15e_final")
  ]);

  /* ---------- le dernier tableau ---------- */
  sc("c15e_final", { lieu: e => gouv(e) ? "final-gouverneure" : "final-commandante", nomLieu: "Vermillon, le chemin de ronde, le 2 décembre de la quatrième année", finTitre: "Fin", bilan: e => {
    const c = K(e), l = [];
    l.push(gouv(e) ? "Adelheid Stein est Gouverneure de la Colonie." : "Karl Strategger est Gouverneur de la Colonie. Adelheid Stein commande le sud.");
    l.push(rd(e, "Alexandra Sophie von Bergmann est reine de " + pays(e) + "."));
    if (mariage(e)) l.push("Licht et Alexandra se sont mariés à la Saint-Jean. Les gazettes disent la maison Stein-Bergmann.");
    else if (lichtLa(e)) l.push("Licht est vivant. Il ne s'est pas marié.");
    l.push(lichtLa(e) ? "Le père est arrivé par le portail le 9 mai. Il a retrouvé ses deux enfants." : "Le père est arrivé par le portail le 9 mai. Il a retrouvé sa fille. La boîte à cigares est dans la chapelle.");
    l.push(gouv(e) ? "La potence du Gouvernement a été démontée. Les papiers de quatre couleurs sont restés." : "On pend encore, à Trières, le premier lundi du mois.");
    l.push(confiance(e) ? "Alexandra te fait confiance." : "Alexandra compte. Comme toi.");
    l.push({ grandes: pays(e) + " gouverne les plateaux et la Haute-Valdris.", moyennes: pays(e) + " gouverne les plateaux targaiens.", petites: "La Marche est passée aux colons. " + pays(e) + " a gardé la Sorne." }[c.terresAlex] || "");
    l.push(`Pertes allemandes dans la guerre du nord : ${nb(c.pertes || 0)}. Pertes des troupes d'Argoos : ${nb(c.pertesA || 0)}.`);
    l.push("Fin de la route radicale.");
    return l.filter(Boolean);
  } }, [
    N("Le 2 décembre de la quatrième année, au coucher du soleil, il fait froid sur le chemin de ronde de Vermillon. La plaine est déjà dans l'ombre. Les lumières s'allument une à une, les villages neufs, les fermes, la gare, et sur l'autoroute, au loin, les phares des camions qui rentrent avant la nuit. La Sorne garde le soleil un peu plus longtemps que le reste."),
    N(e => gouv(e) ? "Adelheid Stein, Gouverneure de la Colonie, est venue de Trières en voiture, sans escorte, ou presque : deux motocyclistes qui attendent en bas, dans la cour. Elle porte le manteau de la fonction, avec le col de fourrure que la nourrice lui a imposé, et les pattes d'épaule dorées qu'elle n'arrive pas à trouver normales." : "Adelheid Stein, Hauptmann, commandante du sud, est venue du quartier général de la Sorne à cheval, parce que la route est gelée. Elle porte la capote de campagne, la sacoche des cartes, les jumelles. Elle a reçu le matin un ordre de Trières qu'elle n'a pas encore ouvert."),
    N(e => rd(e, "À côté d'elle, Alexandra Sophie von Bergmann, reine de " + pays(e) + ", vingt et un ans, la cape sur les épaules, la couronne qu'elle ne met que les jours de fête et le 2 décembre, les cheveux lâchés dans le vent. ") + (mariage(e) ? "Reine, épouse du frère d'Adelheid, mère d'une petite fille qui dort au château. " : "") + "Elle a les mains froides."),
    SI(confiance, [
      N("Elles ne disent rien. Alexandra a pris la main de sa préceptrice, comme dans la voiture de la rue du Portail, il y a quatre ans, et elle ne l'a pas lâchée. Elles regardent le pays qu'elles ont fait, l'une et l'autre, avec ce qu'il a coûté, et ce qu'il a de bon, et ce qu'il garde de terrible, sans faire le compte à voix haute.")
    ], [
      N("Elles ne disent rien. Il y a un pas d'écart entre elles, sur les dalles. Alexandra le garde. Adelheid aussi. Elles regardent le pays qu'elles ont fait, l'une et l'autre, avec ce qu'il a coûté, chacune de son côté, et elles font leurs comptes en silence. Les comptes ne tombent pas juste. Ils ne tomberont jamais juste.")
    ]),
    N("Sur la tour, le drapeau de la Colonie claque dans le vent du nord. En bas, dans la cour, quelqu'un allume les lampes froides."),
    FIN()
  ]);
})();
