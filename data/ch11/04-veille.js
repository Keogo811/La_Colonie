/* Chapitre XI — route radicale, acte 50 : la veille. Les nouvelles de Varenne selon ce qu'Adel a tenté,
   Karl, le rapport préparé pour la Direktorin, la dernière nuit. Le chapitre s'arrête avant le premier coup de feu. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant, chef, Chef, prepAlex } = LC.c11;
  const A_ = e => d(e).prepAlex || prepAlex(e);

  LC.scene("c11r_veille", { acte: 50, titre: "La Veille", lieu: "station-radio", nomLieu: "La tour est, début avril", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Le 2 avril, le béton a pris. Les pionniers ont nettoyé leurs bétonnières et dorment douze heures d'affilée, pour la première fois en cinq semaines."),
    N("La radio de Trières ne passe plus que des indicatifs. Une seule fois, le 30 mars, à trois heures du matin, une phrase en clair, d'une voix d'homme enrouée : « Plaine nord tenue. Plaine nord tenue. » Ensuite, deux jours de silence."),
    P("Tenue au 30 mars. On est le 2. Personne ne nous dira rien de plus avant que ce soit fini, d'une façon ou d'une autre."),
    SI(e => d(e).prepAction === "raid", [
      N(e => "Les éclaireurs du capitaine reviennent de Varenne. Ferrand fait venir du fourrage du nord de Germie par convois de chariots. " + (d(e).raidResultat === "complet" ? "Les quatre greniers brûlés lui ont coûté au moins trois semaines. Son armée n'a pas bougé." : "Les trois greniers brûlés lui ont coûté environ deux semaines. Son armée n'a pas bougé.")),
      N("Il a fait pendre devant le bourg les deux sentinelles qui étaient de garde cette nuit-là, et poser des chevaux de frise sur la route du moulin."),
      P("Du temps de gagné. Et un roi qui pend ses sentinelles devant tout le monde est un roi en colère. Il viendra moins prudent, ou plus nombreux.")
    ]),
    SI(e => d(e).prepAction === "anselme", [
      SI(e => d(e).anselmeDose === "carte", [
        N("D'après les éclaireurs, Ferrand a envoyé une compagnie de cavaliers vers le nord, vers la plaine de Trières. Le reste n'a pas bougé."),
        N("Une semaine plus tard, Anselme repasse le pont du moulin. Il s'arrête au poste de la Feldgendarmerie, enlève son chapeau, et demande poliment à voir l'Oberleutnant Stein."),
        ENTRE("marchandGermie", "neutre"),
        D("marchandGermie", "neutre", "Le roi vous remercie pour la carte, Frau Oberleutnant. Il la trouve très bien dessinée, il l'a gardée. Ses officiers ont seulement remarqué qu'il n'y a pas de voie ferrée qui mène au portail de ce côté."),
        D("marchandGermie", "neutre", "Il m'a demandé de vous dire qu'il n'en voulait à personne. Et qu'à l'avenir, je ne lui rapporterai plus de cartes de Vermillon. Ce qui m'ennuie un peu, c'était une partie de mon commerce."),
        SORT("marchandGermie"),
        P("La carte était de trop. Une semaine de gagnée, pas plus, et maintenant il sait que je cherche à gagner du temps.")
      ], [
        N("D'après les éclaireurs, Ferrand a envoyé trois compagnies de cavaliers vers la plaine de Trières, et garde le reste de son armée à Varenne. Il attend leur retour pour savoir combien de chars il y a vraiment."),
        P("Deux semaines aller, deux semaines retour. Un mois de gagné pour une conversation d'ivrognes dans une auberge.")
      ])
    ]),
    SI(e => d(e).prepAction === "lettre", [
      N(e => "Le 3 avril, un héraut de Germie se présente " + (d(e).prepGenie === "gue" ? "de l'autre côté de la Sorne, devant les piles du pont sauté, " : "au pont du moulin, ") + "escorté de six lances, avec un drapeau blanc. Il apporte une lettre au sceau vert, adressée à l'Oberleutnant Stein et à la duchesse ensemble."),
      N(e => "« Je n'ai oublié ni l'hiver ni le roi de Reyon. " + (d(e).lettreSceau ? "Ni la jeune fille qui l'a regardé partir sans baisser les yeux. " : "") + "Je viendrai pourtant, parce que les choses changent dans la plaine et que je ne veux pas rester à l'écart. Je n'ai pas l'intention de brûler Vermillon. C'est un duché que je veux, pas des ruines. — F. »"),
      P("Il prévient de sa venue. Et il veut que tout le duché sache qu'il épargnera ceux qui ne se battent pas. Cette lettre-là va circuler chez les barons avant la fin de la semaine.")
    ]),
    SI(e => d(e).prepAction === "rien", [
      N("D'après les éclaireurs, Ferrand a fini de rassembler son armée. Douze mille hommes, peut-être treize. Des chariots d'échelles et deux béliers. Il attend que les routes soient sèches, et elles sèchent."),
      P("Il viendra au moment qu'il aura choisi, avec tout ce qu'il a. Moi aussi, j'ai encore tout ce que j'avais.")
    ]),
    ENTRE("karl", "neutre"),
    N("Karl monte à la salle radio avec son propre rapport, plié en trois. Il le pose sur la table, à côté de celui d'Adelheid, sans le lui montrer."),
    D("karl", "neutre", e => "J'ai fait le tour du gisement ce matin. " + ({ gisement: "Les casemates sont bonnes, aucun cavalier n'y entrera. Mais s'il vient avec des sapeurs et de la poudre, ce sont les réservoirs qu'il faudra tenir, pas les casemates.", gue: "Il n'y a pas de défense au gisement, mais on ne peut plus y arriver que par une route, et elle est sous nos fusils. Pour cette année, votre gué miné est ce qu'on a fait de plus utile. Dans dix ans, on en reparlera.", col: "Il n'y a personne au gisement, tout est au col. Si la ligne tient, il ne verra jamais les puits. Si elle cède, il y sera en une demi-journée." }[d(e).prepGenie] || "")),
    D("karl", "neutre", e => ({ troupes: "Vous m'avez laissé les troupes. Vous m'avez contredit deux fois. Une fois, vous aviez raison. C'est dans mon rapport.", "etat-major": "Vous avez lu toutes mes notes, et vous en avez suivi à peu près la moitié. C'est dans mon rapport.", gisement: "J'ai passé cinq semaines aux puits. J'y ai vu passer beaucoup de choses. C'est dans mon rapport." }[d(e).karlRole] || "")),
    D("karl", "neutre", "Une chose qui n'y est pas : la duchesse a fait du bon travail. Je ne le commande pas, je ne l'ai pas compté. Mais je suis allé voir le pré."),
    CHOIX([
      { t: "« C'est elle qui l'a fait. Pas moi. »", tag: "Elle", effets: { rel: { karl: 1 } }, suite: [
        A("neutre", "Je ne m'en suis pas mêlée. Tout ce que vous avez vu, c'est elle."),
        D("karl", "rireMoqueur", "Vous ne vous en êtes pas mêlée cette année. Les sept années d'avant, si. La Direktorin voudra savoir d'où ça vient, croyez-moi.")
      ] },
      { t: "« Notez-le. La Direktorin voudra le savoir. »", tag: "Le noter", effets: { colonie: 1 }, suite: [
        A("neutre", "Ajoutez-le. Elle voudra savoir ce que vaut l'armée du duché, pas seulement la nôtre."),
        D("karl", "neutre", "Elle a sûrement déjà ses informations. Mais d'accord, je l'ajoute.")
      ] },
      { t: "« Vous craignez qu'elle soit trop bonne. »", tag: "Le piquer", effets: { traits: { lucidite: 0.5 }, rel: { karl: -1 } }, suite: [
        A("neutre", "Ça vous inquiète. Une duchesse capable de lever une armée pourra en lever une contre nous."),
        D("karl", "neutre", "Oui. Pas cette année. Le jour où ça arrivera, j'espère que je serai à la retraite, et que ce sera vous qui devrez vous en occuper.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c11r_rapport")
  ]);

  LC.scene("c11r_rapport", { acte: 50, lieu: "etude", nomLieu: "L'étude, le rapport préparé", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("La nuit du 4, elle écrit son rapport à l'avance. Il partira quand la Direktorin le demandera. Elle le rédige comme s'il devait être lu le soir même."),
    N(e => "« Moyens de la Colonie au sud : trente-deux hommes, soixante-huit pionniers, un Panzer IV, deux MG42, un lance-flammes. " + ({ gisement: "Le gisement est bétonné : quatre casemates, réservoirs enterrés.", gue: "Le gué de la Sorne est miné, le pont du moulin détruit ; l'ennemi ne peut passer que par le col.", col: "Le col de la Sarre est fermé par une ligne de fossés et de barbelés." }[d(e).prepGenie] || "") + " »"),
    N(e => "« Le char est " + ({ gisement: "enterré au gisement", chateau: "derrière la porte du château", reserve: "caché en réserve dans la forêt de Malvau", col: "au col, derrière la ligne" }[d(e).prepChar] || "en place") + ". Infanterie : " + ({ gisement: "tous les hommes au gisement", partage: "moitié au gisement, moitié au château", mobile: "vingt hommes au gisement, douze en section mobile" }[d(e).prepSoldats] || "") + ". »"),
    N(e => "« Action préalable : " + ({ raid: "raid sur les greniers de Varenne. Retard estimé de l'ennemi : " + (d(e).raidResultat === "complet" ? "trois semaines. Un tué (Gefreiter Brückner)." : "deux semaines. Aucune perte."), anselme: "désinformation par l'intermédiaire du cartographe Anselme. " + (d(e).anselmeDose === "carte" ? "Découverte par l'ennemi. Retard obtenu : une semaine environ." : "Retard estimé : un mois."), lettre: "lettre au roi Ferrand. Réponse : il viendra, et dit vouloir épargner la vallée.", rien: "aucune. Toutes les forces sont conservées pour la défense." }[d(e).prepAction] || "") + " »"),
    N(e => { const a = A_(e); return "« Forces du duché, levées par la duchesse sans intervention de ma part : " + a.tenus + " fantassins, environ " + a.chevaliers + " chevaliers. Entraînement : " + a.entrainement + ". Moral : " + a.moral + ". Défenses : " + a.defenses + ". »"; }),
    N(e => { const a = A_(e); return a.baronPris ? "« Le baron de Sorel, en correspondance avec Germie, a été découvert par la duchesse et arrêté avant d'avoir agi. »" : a.L === 1 ? "« Le baron de Sorel est retenu au château. Ses fils sont passés à Germie avec quarante lances. »" : "« Le baron de Sorel est passé à Germie avec cent vingt lances. La route de l'est est ouverte. »"; }),
    SI(e => d(e).prepArmes === "quarante", [N("« Quarante hommes du duché ont reçu des fusils de la Colonie, sous les ordres du capitaine. Liste nominative et numéros des armes en annexe. »")]),
    SI(e => d(e).prepArmes === "garde", [N("« La garde de la duchesse, douze hommes, a reçu des fusils de la Colonie. Liste nominative en annexe. »")]),
    N("Elle arrive au bas de la page. Il reste ce que la Direktorin appelle « l'insignifiant », et qu'elle exige quand même."),
    CHOIX([
      { t: "Écrire aussi la nuit sur le chemin de ronde. Ce qu'Alexandra a dit. Ce qu'elle-même a fait.", tag: "Tout", effets: { colonie: 2, alexandra: -1, drapeaux: { rapport11: "tout" } }, suite: [
        N("Elle ajoute un paragraphe : la conversation sur le chemin de ronde, ce que la duchesse a dit, ce qu'elle-même a répondu. Elle le réécrit deux fois pour enlever les adjectifs."),
        P("Si je ne l'écris pas et qu'elle l'apprend autrement, elle se demandera pourquoi je l'ai omis. Je préfère qu'elle n'ait pas à se le demander.")
      ] },
      { t: "S'arrêter là. Le reste ne regarde personne.", tag: "S'arrêter", effets: { alexandra: 1, soupcons: 2, drapeaux: { rapport11: "mission" } }, suite: [
        N("Elle signe au bas de la page, plie la feuille et la range dans le tiroir."),
        P("Elle me reprochera ce qui manque. Une conversation sur un rempart, ce n'est pas un renseignement militaire.")
      ] }
    ]),
    ALLER("c11r_aube")
  ]);

  LC.scene("c11r_aube", { acte: 50, lieu: "remparts-hiver", nomLieu: "Le chemin de ronde, l'aube du 5 avril", tenue: "colonie", garde: "forte", presents: [] }, [
    N("L'aube du 5 avril. Les routes ont fini de sécher la veille. Sur les trois crêtes, les bûchers sont prêts ; ceux qui les gardent n'ont pas dormi."),
    N(e => "Au gisement, " + ({ gisement: "il sort un peu de fumée des casemates : les hommes se font du café sur des réchauds.", gue: "les pompes tournent toujours. Ordre de ne pas les arrêter tant que l'ennemi n'est pas en vue.", col: "il ne reste presque personne. Tout le monde est au col." }[d(e).prepGenie] || "") + " Les réservoirs sont pleins."),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      EFFETS({ drapeaux: { lichtCasque: true, lichtCalot: false } }),
      N(e => "Licht monte sur le chemin de ronde avant de rejoindre " + ({ gisement: "son char, enterré au gisement", chateau: "son char, derrière la porte", reserve: "son char, dans la forêt", col: "son char, au col" }[d(e).prepChar] || "son char") + ". Il a déjà le casque d'écoute autour du cou. Il dit bonjour à sa sœur, puis jette un coup d'œil vers l'aile du logis."),
      D("licht", "neutre", "Tu lui diras que je suis passé ? Elle dort sûrement."),
      A("neutre", "Elle ne dort pas. Il y a de la lumière à sa fenêtre depuis quatre heures."),
      N("Licht se retourne et lève la main vers la fenêtre. Avec le reflet sur la vitre, il ne voit pas si quelqu'un répond. Il attend un peu, puis redescend."),
      EFFETS({ fn: rom("romLicht", 0.3) }),
      SORT("licht")
    ]),
    P(e => "Le béton, les mines, les hommes, le grain, " + A_(e).tenus + " piques dans le pré. Il n'y a plus rien à préparer. Si quelque chose manque, c'est trop tard pour le faire."),
    N("Sur la crête de l'est, quelqu'un allume une pipe. De loin, la petite lueur ressemble à un début de feu. Sur les remparts, tout le monde s'est tourné vers elle, puis la lueur s'éteint et chacun reprend ce qu'il faisait."),
    N("Les bûchers ne sont pas encore allumés."),
    EFFETS({ drapeaux: { fin11: "radical" } }),
    FIN("c12_debut")
  ]);
})();
