/* Chapitre IX — Acte 38 : l'insurrection. L'aube, le choix d'un camp (obligatoire), la dernière défense du Gouverneur,
   son message à la radio, la première nuit. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort } = LC.c9;
  const rad = e => d(e).camp === "radicaux";
  const vivant = e => !d(e).lichtMort;

  LC.scene("c9_aube", { acte: 38, titre: "L'Insurrection", lieu: "trieres-ville", nomLieu: "Trières, cinq heures du matin", tenue: "colonie", garde: "aucune", presents: [], pointReprise: true }, [
    N("Quatre heures et demie. Adelheid est réveillée depuis une heure, sans raison."), N("Elle est habillée, assise au bord du lit de la chambre d'hôtes du Gouvernement, les bottes lacées, le Luger sur la table de nuit."),
    N("Dans le lit d'à côté, Alexandra dort sur le dos, un bras au-dessus de la tête. Ses cheveux défont la tresse qu'elle s'est faite hier soir."), N("Sa robe bleu nuit pend sur le dossier de la chaise, la jupe rallongée deux fois depuis le printemps, l'ourlet encore visible."),
    P("Je ne sais pas pourquoi je suis réveillée. Si, je le sais. Kessler. Le brassard."), P("Le regard de Vahl, hier, au dîner, quand le Gouverneur a levé son verre « à la guerre prochaine ». Il n'a pas levé le sien. Il a regardé sa montre."),
    N("La ville est silencieuse. Trop. Pas un camion, pas une relève de garde. Les chiens des casernes ne jappent pas."), N("Même l'usine électrique, qui ronronne toute la nuit, s'est tue. Puis les lampadaires s'éteignent, tous ensemble, d'un coup."),
    SI(vivant, [N("On frappe à la porte, trois coups légers. Licht, en tenue, le casque d'écoute autour du cou, le visage blanc."), N("« Adelheid. Les chars du parc ont démarré leurs moteurs. Tous. Sans ordre. Je l'entends d'ici. »")]),
    N("Cinq heures. Le premier coup de feu claque du côté du Gouvernement, sec, isolé. Puis un deuxième."), N("Puis une rafale longue, régulière, le bruit de déchirure d'une MG42 qui ne s'arrête pas avant d'avoir vidé sa bande."),
    EFFET("secousse"),
    N("Dans la rue, des camions sans phares. Des soldats en descendent, au pas de course, des brassards blancs sur les manches."), N("D'autres soldats sortent de la caserne d'en face, en tenue de nuit, le fusil à la main, sans brassard. Ils se regardent. Ils ne savent pas encore s'ils doivent tirer."),
    ENTRE("soldat-ref", "neutre"),
    N("Puis l'un d'eux tire. Personne ne saura jamais lequel."),
    EFFET("tir"),
    SORT("soldat-ref"),
    ENTRE("licht", "inquiet"), ENTRE("alexandra", "neutre"),
    D("licht", "peur", "Ce sont des nôtres ! Adelheid, ce sont des nôtres qui tirent sur des nôtres !"),
    D("alexandra", "neutre", e => Appel(e) + ". On ne peut pas rester ici. L'hôtel est à cent mètres du Gouvernement. Quel que soit celui qui gagne, il viendra fouiller les chambres."),
    P("Il n'y a pas de neutralité dans une guerre de frères. Celui qui ne choisit pas, les deux camps le tuent : l'un parce qu'il n'est pas avec lui, l'autre parce qu'il n'est pas avec lui non plus."), P("Il faut choisir, maintenant, avant d'avoir traversé la rue."),
    SI(e => d(e).secretVahl === "brassard", [P("J'ai un brassard blanc dans ma poche. Je l'ai pris cette nuit. Je ne sais toujours pas pourquoi.")]),
    SI(e => d(e).secretVahl === "trahi", [P("J'ai couru prévenir le Gouverneur à quatre heures. Les sentinelles ne m'ont pas laissée passer : elles avaient déjà des brassards blancs."), P("Vahl l'avait prévu. Il prévoit tout, sauf ce qu'il ne veut pas voir.")]),
    CHOIX([
      { t: "Les réformateurs. Mettre le brassard blanc. Rejoindre Vahl au Gouvernement.", tag: "Réformateurs", effets: { colonie: -5, alexandra: 3, drapeaux: { camp: "reformateurs" } }, suite: [
        N(e => d(e).secretVahl === "brassard" ? "Elle sort le brassard blanc de sa poche, et l'enfile sur sa manche gauche. Il est un peu grand. Elle serre le nœud avec les dents." : "Elle arrache un brassard blanc sur le cadavre d'un soldat, devant l'hôtel. Il est taché. Elle l'enfile quand même."),
        A("neutre", "Vahl. On va au Gouvernement, mais par l'arrière, par les cuisines. Lili, tu restes derrière Alexandra. Sophie, tu restes derrière moi. Personne ne passe devant moi. Personne."),
        D("licht", "inquiet", "Mon équipage… mon chef de char est avec l'état-major."),
        A("neutre", "Ton chef de char tirera sur toi s'il te voit avec ce brassard. Mets-le quand même. Ou retourne à ton char. Choisis, toi aussi."),
        N("Licht regarde le brassard. Il regarde sa sœur. Il regarde Alexandra. Il l'enfile."),
        D("licht", "neutre", "Avec toi. Toujours avec toi. Je l'ai dit à Père.")
      ] },
      { t: "Les radicaux. Courir au Gouvernement défendre le Gouverneur.", tag: "Radicaux", effets: { colonie: 6, alexandra: -2, drapeaux: { camp: "radicaux" } }, suite: [
        A("neutre", "Le Gouverneur. On va au Gouvernement par la rue de l'arsenal, avant que les tièdes ne ferment le cordon. Lili, ton pistolet. Sophie, derrière moi, toujours."),
        D("alexandra", "neutre", "Le Gouverneur veut la guerre. Tu as dit toi-même que ce serait un incendie."),
        A("neutre", "Le Gouverneur est le Gouverneur, Sophie. Le Reich l'a nommé."), A("neutre", "Ce que font ces hommes s'appelle une mutinerie, et dans ma patrie, on ne survit pas à une mutinerie ratée. Ni ceux qui la font, ni ceux qui ont regardé."),
        D("licht", "determination", "Mon chef de char est avec l'état-major. On sera du même côté. C'est plus simple."),
        P("Plus simple. Rien ne sera simple. Mais c'est l'ordre établi, et l'ordre établi a les chars.")
      ] }
    ]),
    SORT("licht"), SORT("alexandra"),
    SI(rad, [ALLER("c9_rad_hall")], [ALLER("c9_ref_hall")])
  ]);

  /* ----- les radicaux : défendre le Gouvernement ----- */
  LC.scene("c9_rad_hall", { acte: 38, lieu: "gouvernement-hall", nomLieu: "Le grand hall du Gouvernement, six heures", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Ils passent le cordon par la rue de l'arsenal, une minute avant qu'il se referme."), N("Une sentinelle sans brassard les fait entrer par la porte des archives, et tombe derrière eux, une balle dans le dos, au moment où elle referme."),
    N("Le grand hall. Le marbre, les colonnes, l'escalier à double révolution. Des tables renversées en barricade au pied de l'escalier."), N("Une vingtaine de soldats sans brassard, quelques officiers, deux MG42 en batterie sur le palier."),
    ENTRE("gouverneur", "joie"),
    N("Et le Gouverneur, en bras de chemise, les manches retroussées, une MP40 à l'épaule, un cigare éteint aux dents. Il descend l'escalier en les voyant entrer. Il rit."),
    D("gouverneur", "rire", "Stein ! Et la duchesse ! Et le petit Fähnrich ! Vous êtes venus voir la fin du monde ? Vous avez bien fait, c'est un spectacle qu'on ne voit qu'une fois."),
    D("gouverneur", "neutre", "Ma nourrice m'a pris la radio, l'usine électrique et la moitié de mon état-major, pendant que je dormais. C'est la seule fois de sa vie qu'il aura été rapide. Je suis presque fier de lui."),
    ENTRE("karl", "colereFroide"),
    N("Karl est là aussi, une plaie à la tempe, une bande de cartouches de MG42 en travers de la poitrine. Il ne dit rien. Il hoche la tête vers Adelheid, une fois. C'est tout. C'est beaucoup."),
    N("Dehors, un haut-parleur grésille. La voix de Vahl. Calme, triste, très claire."),
    V("Vahl, au haut-parleur", "« Excellence. Le Gouvernement est encerclé. La radio et le portail sont entre nos mains. Personne ne veut votre mort. Rendez-vous, et vous passerez le portail en décembre, libre, pour plaider votre cause devant Berlin. Vous avez ma parole. »"),
    D("gouverneur", "sourireCruel", "Sa parole. Il me donne sa parole. C'est la seule chose qu'il possède, il me la donne. Quel homme généreux."),
    D("gouverneur", "neutre", "Stein. Vous savez ce qui se passe si je me rends ? Je passe le portail. Berlin me demande pourquoi j'ai perdu ma colonie au profit d'un professeur de grammaire."), D("gouverneur", "neutre", "Je n'ai pas de réponse. On me fusille dans une cour, un matin, sans musique. Je préfère la musique."),
    ENTRE("soldat-rad", "determination"),
    N("La première vague vient à six heures vingt. Par les grandes portes, après une grenade qui les arrache de leurs gonds."), N("Des soldats aux brassards blancs entrent en courant, dans la fumée, en criant le nom de Vahl."),
    EFFET("secousse"),
    N("Les MG42 du palier les fauchent. Le marbre se couvre de rouge, d'éclats, de papiers qui volent. Les colonnes crachent de la poussière blanche à chaque impact."),
    EFFET("mort"),
    CHOIX([
      { t: "Prendre la place du servant d'une MG42, sur le palier, à côté du Gouverneur.", tag: "La MG42", effets: { colonie: 4, traits: { discipline: 1 }, drapeaux: { radMG: true } }, suite: [
        N("Le servant de la MG42 de gauche s'effondre, la gorge ouverte par un éclat. Adelheid le pousse sur le côté et prend sa place."), N("La crosse contre l'épaule, la poignée, la détente. L'arme tire vingt balles par seconde. On ne vise pas avec une MG42 : on balaie."),
        EFFET("tir"),
        N("Elle balaie. La deuxième vague tombe sur la première, au pied de l'escalier. Elle voit des visages, sous les casques."), N("Elle reconnaît un sergent du mess de l'été, qui lui avait servi un café. Elle balaie quand même."),
        D("gouverneur", "rire", "Ha ! Stein à la MG42 ! Je veux que ce soit peint ! À côté du trou dans le soleil de Romen !"),
        P("Vingt balles par seconde. Je ne compte pas. Pour la première fois de ma vie, je ne compte pas.")
      ] },
      { t: "Garder Alexandra et Licht derrière une colonne. Tirer au Luger, seulement sur ceux qui s'approchent.", tag: "Protéger", effets: { alexandra: 3, traits: { empathie: 1 }, drapeaux: { radProtege: true } }, suite: [
        N("Elle pousse Alexandra et Licht derrière la grosse colonne de gauche, celle qui porte le lustre. Elle se met devant."), N("Elle tire au Luger, une balle à la fois, seulement sur ceux qui contournent la barricade et arrivent à vingt pas."),
        EFFET("tir"),
        N("Trois hommes. Un caporal, une jeune femme aux cheveux tirés, un garçon de l'âge de Licht. Tous avec le brassard blanc."),
        D("licht", "peur", "Il a mon âge, Adelheid. Il a mon âge."),
        A("neutre", "Il avait ton âge. Reste derrière la colonne.")
      ] },
      { t: "Faire monter Alexandra et Licht au palier, à côté du Gouverneur. C'est l'endroit le mieux défendu.", tag: "Le palier", effets: {}, suite: [
        N("Elle les fait monter au palier. C'est là qu'il y a les MG42, les sacs de sable, le Gouverneur. C'est l'endroit le mieux défendu du hall."),
        N("C'est aussi l'endroit que visent toutes les armes qui entrent."),
        EFFET("tir"),
        ECHEC("Le palier", ["Une grenade à manche roule sur les marches, rebondit sur un sac de sable, et s'arrête aux pieds d'Alexandra.", "Elle la regarde. Elle a le temps de comprendre ce que c'est. Elle n'a pas le temps de faire autre chose.", "L'endroit le mieux défendu est aussi le plus visé. Tu le savais. Tu l'avais appris à l'école des cadettes, au premier cours."])
      ] }
    ]),
    SORT("soldat-rad"),
    ALLER("c9_rad_radio")
  ]);

  LC.scene("c9_rad_radio", { acte: 38, lieu: "station-radio", nomLieu: "La station radio du Gouvernement, sept heures", tenue: "colonie", garde: "forte", presents: [] }, [
    N("À sept heures, le Gouverneur décide de reprendre la radio. Elle est au deuxième étage, de l'autre côté de la cour intérieure."), N("Les réformateurs l'ont prise à cinq heures avec huit hommes. Il en emmène douze, et Adelheid."),
    ENTRE("gouverneur", "determination"),
    D("gouverneur", "determination", "Stein, avec moi. Strategger, vous tenez le hall. Le Fähnrich et la duchesse restent avec Strategger. Si je ne reviens pas, Strategger, vous savez quoi faire de la duchesse."),
    D("karl", "neutre", "Je sais, Excellence."),
    P("« Vous savez quoi faire de la duchesse. » Je ne sais pas ce qu'il sait. Je ne veux pas le savoir. Je n'ai pas le temps de le savoir."),
    N("La cour intérieure, en courant. Un réformateur sur le toit d'en face ; le Gouverneur l'abat d'une rafale, sans s'arrêter de courir."), N("L'escalier. Le couloir du deuxième. La porte de la station, fermée, avec des sacs de sable derrière, on l'entend aux impacts."),
    EFFET("tir"),
    N("Ils entrent à la grenade. La fumée. Les cris. Le Gouverneur entre le premier. Il tire, il tire, il recharge, il tire. Deux opérateurs en brassard blanc tombent sur leurs pupitres."), N("Un lieutenant réformateur se jette sur lui avec une baïonnette ; il le prend par le col et lui écrase la tête contre la table du speaker, trois fois."),
    EFFET("mort"),
    N("Un dernier homme se relève derrière le pupitre, le pistolet à la main, et tire. Le Gouverneur le tue."), N("Mais il a pris la balle, sous les côtes, à droite. Il s'assoit lentement sur la chaise du speaker, comme un homme qui arrive au bureau."),
    D("gouverneur", "neutre", "Hm. Ça, c'est ennuyeux."),
    N("Il allume le micro lui-même. La lampe rouge « EN ONDES » s'allume. Il a du sang sur les mains, sur le micro, sur la chemise blanche."),
    CHOIX([
      { t: "Lui faire un garrot pendant qu'il parle.", tag: "Le garrot", effets: { rel: { gouverneur: 2 }, traits: { empathie: 1 } }, suite: [
        N("Adelheid lui serre sa propre ceinture autour du torse, sous la plaie. Il la laisse faire. Il ne la regarde pas. Il regarde le micro."),
        D("gouverneur", "joie", "Inutile, Stein. Mais gentil. Je ne savais pas que vous l'étiez.")
      ] },
      { t: "Tenir la porte. Personne n'entre pendant qu'il parle.", tag: "La porte", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [
        N("Adelheid se met à la porte, le Luger à la main. Dans le couloir, des pas, des ordres. Elle tire deux fois. Les pas s'arrêtent. Derrière elle, le Gouverneur commence à parler.")
      ] }
    ]),
    ALLER("c9_message")
  ]);

  /* ----- les réformateurs : prendre le Gouvernement ----- */
  LC.scene("c9_ref_hall", { acte: 38, lieu: "gouvernement-hall", nomLieu: "Le grand hall du Gouvernement, six heures", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Ils entrent par les cuisines du Gouvernement, derrière une section de Kessler. Les marmites renversées, le pain du matin qui brûle dans les fours."), N("Un cuisinier tué sur sa table de travail, un couteau à la main ; il a voulu défendre ses fours."),
    ENTRE("kessler", "determination"),
    D("kessler", "determination", "Stein ! Le Gouverneur tient le hall avec vingt hommes et deux MG42 sur le palier. Strategger est avec lui."), D("kessler", "determination", "Nos premières vagues sont passées par les grandes portes. Elles sont mortes au pied de l'escalier."),
    ENTRE("soldat-ref", "neutre"), ENTRE("lf-ref", "neutre"),
    N("Une dizaine de soldats en brassard blanc attendent dans le couloir des cuisines."), N("Parmi eux, un sapeur avec un lance-flammes sur le dos, la lance à la main, la veilleuse allumée. Il ne regarde personne."),
    D("kessler", "neutre", "L'Oberst a lancé l'appel au haut-parleur. Le Gouverneur a répondu avec la MG42. Il faut prendre le palier. Par où, Stein ? Vous connaissez le bâtiment mieux que nous : vous y avez dansé."),
    P("Par où. Le palier tient l'escalier. L'escalier tient le hall. Mais un palier a des côtés, et un bâtiment a des escaliers de service."),
    CHOIX([
      { t: "L'escalier de service, jusqu'au balcon au-dessus du palier. Le lance-flammes en premier.", tag: "Le balcon", effets: { colonie: -2, traits: { lucidite: 2 }, drapeaux: { refFlamme: true } }, suite: [
        N("L'escalier de service, étroit, en colimaçon. Ils débouchent sur le balcon des musiciens, juste au-dessus du palier, derrière les servants des MG42."), N("Personne n'a pensé au balcon. On n'y a pas joué de musique depuis l'été."),
        N("Le sapeur enjambe la balustrade. Il ouvre la lance."),
        EFFET("eclair"),
        N("Le jet de flamme descend sur le palier comme une cascade. Les sacs de sable, les servants, les bandes de cartouches. Les cartouches explosent dans le feu, en crépitant comme du bois vert."), N("Des hommes courent en flammes dans l'escalier. L'un d'eux saute du palier, tout entier en feu, et s'écrase sur le marbre du hall."),
        EFFET("mort"),
        D("licht", "peur", "Adelheid…"),
        N("Alexandra ne dit rien. Elle regarde. Elle avait promis, au bourg de Reyon, qu'elle ne détournerait pas les yeux. Elle tient sa promesse. Son visage est blanc comme le marbre."),
        P("Je l'ai choisi. C'était le plus rapide. Le plus rapide, c'est presque toujours le plus horrible. On ne l'apprend pas à l'école : on l'apprend la première fois.")
      ] },
      { t: "Un écran de fumigènes dans le hall, puis l'assaut de face, à la grenade.", tag: "La fumée", effets: { colonie: -1, traits: { discipline: 1 }, drapeaux: { refFumee: true } }, suite: [
        N("Trois fumigènes roulent sur le marbre du hall. La fumée blanche monte, épaisse, jusqu'au palier, jusqu'au lustre. Les MG42 tirent dans le blanc, au hasard, à hauteur d'homme."),
        N("Ils montent l'escalier à quatre pattes, sous les balles, contre la rampe."), N("Au troisième palier, Kessler lance deux grenades par-dessus les sacs de sable. Les explosions. Le silence d'une MG42. Puis de la seconde."),
        EFFET("secousse"),
        N("Quand la fumée se dissipe, le palier est vide de vivants. Le Gouverneur n'y est plus. Strategger non plus."),
        D("kessler", "neutre", "La radio. Il est allé à la radio. Il veut parler. Il a toujours voulu avoir le dernier mot.")
      ] },
      { t: "Laisser Kessler mener l'assaut. Rester en arrière avec Alexandra et Licht, dans les cuisines.", tag: "En retrait", effets: { alexandra: 2, colonie: -1, drapeaux: { refRetrait: true } }, suite: [
        A("neutre", "C'est votre assaut, Leutnant. Ma mission est derrière moi, avec une robe bleu nuit. Je la garde."),
        D("kessler", "colereFroide", "Ce n'est pas le moment de…"),
        A("neutre", "C'est exactement le moment. Allez-y. Par le balcon des musiciens, si vous voulez un conseil."),
        N("Kessler part. Ils attendent dans les cuisines, entre les fours."), N("Ils entendent l'assaut sans le voir : les rafales, les cris, puis un rugissement, un souffle, une odeur de pétrole et de viande grillée qui vient jusqu'aux fours et se mêle à celle du pain qui brûle."),
        N("Alexandra se met à vomir dans un évier. Licht lui tient les cheveux. Il a l'air de savoir faire ça. Il ne l'a jamais fait.")
      ] }
    ]),
    SORT("soldat-ref"), SORT("lf-ref"), SORT("kessler"),
    ALLER("c9_ref_radio")
  ]);

  LC.scene("c9_ref_radio", { acte: 38, lieu: "station-radio", nomLieu: "La station radio, sept heures", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le Gouverneur a repris la station radio. Seul avec Strategger et quatre hommes, en traversant la cour intérieure sous le feu, en tuant tout ce qui portait un brassard blanc sur son passage."), N("Huit des nôtres, dira-t-on plus tard. Peut-être dix. Fiedler parmi eux."),
    P("Fiedler. La photo de sa femme et de ses enfants, sur la caisse, dans la remise chaulée. Ils devaient passer le portail en décembre."),
    N("Quand ils arrivent au couloir du deuxième étage, Karl tient la porte de la station avec une MG42 posée sur une table renversée. Il tire. Il ne parle pas. Il ne parle jamais quand il travaille."),
    EFFET("tir"),
    ENTRE("karl", "colereFroide"),
    D("karl", "colereFroide", "Stein ! Avec un brassard ! Je l'ai toujours su ! Je l'ai écrit, je l'ai souligné, personne ne m'a cru !"),
    CHOIX([
      { t: "Lancer une grenade derrière la table.", tag: "La grenade", effets: { colonie: -2, traits: { discipline: 1 }, drapeaux: { karlBlesse: true } }, suite: [
        N("La grenade roule. Karl la voit. Il plonge sur le côté, dans le bureau d'à côté, au dernier moment. L'explosion renverse la table, la MG42, et le servant qui l'aidait."),
        EFFET("secousse"),
        N("Quand la fumée retombe, Karl n'est plus là. Une trace de sang sur le parquet du bureau voisin, vers l'escalier de service. Il a survécu. Il survit toujours.")
      ] },
      { t: "Lui crier de se rendre. « C'est fini, Karl. La logique a changé. »", tag: "Parler", effets: { traits: { lucidite: 1 }, drapeaux: { karlParle: true } }, suite: [
        A("neutre", "Karl ! C'est fini ! La radio, l'usine, le portail sont à Vahl ! La logique a changé ! Vous l'avez dit vous-même, avec votre schnaps !"),
        D("karl", "neutre", "La logique change, Stein. Moi pas. C'est la différence entre la logique et un homme. Le Gouverneur a encore quelque chose à dire. Je le laisse le dire. Ensuite, on verra."),
        N("Il tire une dernière rafale au plafond, pour qu'on se baisse. Quand ils relèvent la tête, il a disparu par l'escalier de service. Il a laissé la porte de la station ouverte. Exprès.")
      ] }
    ]),
    SORT("karl"),
    N("Dans la station, il n'y a plus que le Gouverneur. Assis sur la chaise du speaker, le micro devant lui, une plaie sous les côtes qui saigne sur le parquet."), N("Quatre cadavres autour de lui, dont deux en brassard blanc qu'il a tués à mains nues. La lampe rouge « EN ONDES » est allumée."),
    ENTRE("gouverneur", "sourireCruel"),
    D("gouverneur", "sourireCruel", "Stein. Avec un brassard blanc. Strategger avait raison. Il a toujours raison, c'est épuisant. Approchez. Je vais parler. Vous allez écouter. Vous me devez au moins ça, pour le cognac."),
    CHOIX([
      { t: "Le laisser parler.", tag: "Laisser parler", effets: { traits: { empathie: 0.5 }, drapeaux: { messageLaisse: true } }, suite: [
        N("Elle baisse le Luger. Derrière elle, Kessler et deux soldats arrivent dans le couloir. Elle lève la main : attendez. Ils attendent."),
        P("Je le laisse parler. Ses mots vont faire tuer des gens. Mes balles aussi, si je l'en empêche. Il va mourir de toute façon. Qu'il meure en parlant : c'est la seule chose qu'il ait jamais aimé faire.")
      ] },
      { t: "Lui tirer dessus avant qu'il parle.", tag: "Tirer", effets: { colonie: -2, traits: { discipline: 1, lucidite: 1 }, drapeaux: { messageCoupe: true } }, suite: [
        EFFET("tir"),
        N("Elle tire. Il a déjà la main sur le micro. La balle l'atteint à l'épaule et le rejette contre le dossier de la chaise."), N("Il rit. Il se penche quand même vers le micro. Il a encore une voix. Il en a toujours eu une de trop."),
        P("Trop tard d'une seconde. Toujours une seconde. Le Duc, à Vermillon. Le Gouverneur, ici.")
      ] }
    ]),
    ALLER("c9_message")
  ]);

  LC.scene("c9_message", { acte: 38, lieu: "station-radio", nomLieu: "La station radio, en ondes", tenue: "colonie", garde: "forte", presents: ["gouverneur:determination"] }, [
    N("Il parle en allemand. Lentement. Sa voix est toujours la même, légère, sûre d'elle, avec un sourire dedans."), N("Partout dans Trières, dans les casernes, dans les chars, dans les camions, dans les postes de la frontière de Romen et du duché de Vermillon, les radios de la Colonie la transmettent."),
    D("gouverneur", "determination", "« Hier encore, le Leader nous a confié cette terre. Ce matin, des hommes qui portent son uniforme ont tiré sur son Gouverneur. »"),
    D("gouverneur", "determination", "« L'ennemi de l'intérieur est de retour. Celui qui nous a poignardés en dix-huit. Celui que nous avions cru vaincre. Il porte un brassard blanc, il boit du thé, il parle d'écoles. Il nous a suivis à travers le miroir. »"),
    D("gouverneur", "sourireCruel", "« Fiers soldats du Reich. Ne faites pas honte à la patrie. Corrigez cet affront. Éliminez cette souillure. »"),
    N("Il s'arrête. Il tousse. Du sang sur le micro. Il essuie le micro avec sa manche, soigneusement, comme on essuie un verre."),
    D("gouverneur", "joie", "« Heil Io. »"),
    N("Il éteint lui-même la lampe rouge. Il se laisse aller contre le dossier de la chaise. Il regarde Adelheid. Il a les yeux très clairs, très vivants, encore."),
    SI(e => d(e).camp === "radicaux", [
      D("gouverneur", "neutre", "Stein. Vous êtes restée. Je ne l'aurais pas parié. Gardez la petite en vie. Elle me cite contre moi-même. C'est la seule chose de ce continent que je regretterai."),
      CHOIX([
        { t: "« Je vous le promets, Excellence. »", tag: "Promettre", effets: { colonie: 3, alexandra: 1 }, suite: [A("neutre", "Je vous le promets, Excellence."), D("gouverneur", "joie", "Une promesse de Stein. Une chaîne. Elle me l'a dit un jour, la petite. Vous voilà enchaînée à un mort. C'est très romantique.")] },
        { t: "Ne rien dire. Lui tenir la main.", tag: "La main", effets: { traits: { empathie: 1 } }, suite: [N("Elle ne dit rien. Elle lui prend la main, la droite, celle qui tenait le micro. Elle est chaude, collante. Il serre, une fois, fort."), D("gouverneur", "neutre", "Hm. Ça aussi, c'est nouveau.")] }
      ])
    ], [
      D("gouverneur", "neutre", "Stein. Vous avez choisi. C'est déjà ça. La plupart des gens, ce matin, choisissent de ne pas choisir, et ils meurent en pyjama. Vous mourrez en uniforme, au moins."),
      D("gouverneur", "sourireCruel", "Dites à ma nourrice qu'il a gagné la radio. Dites-lui que la radio ne suffit pas. Il faut aussi les chars. Strategger a les chars."),
      N("Kessler entre dans la station, le pistolet levé. Elle n'a pas besoin de tirer.")
    ]),
    N("Le Gouverneur de Trières meurt sur la chaise du speaker, à sept heures quatorze, le matin du premier jour. Il sourit."), N("Pas un sourire triste. Le sourire d'un homme qui vient de faire rire une salle entière, et qui attend que les applaudissements se taisent."),
    EFFET("mort:gouverneur"),
    SORT("gouverneur"),
    P("Il est mort. Et ses mots, eux, viennent juste de commencer. Dans toutes les casernes de Trières, des hommes qui hésitaient depuis l'aube viennent d'arrêter d'hésiter."),
    ALLER("c9_apresmidi")
  ]);

  LC.scene("c9_nuit1", { acte: 38, lieu: "cave-abri", nomLieu: "Une cave sous la rue des Tanneurs, la première nuit", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("La journée passe sans qu'elle s'en rende compte. Le message du Gouverneur a fait basculer la moitié des casernes."), N("Les chars de l'état-major sont sortis du parc des blindés à midi. Le Gouvernement a changé de mains deux fois dans l'après-midi."),
    N(e => d(e).camp === "radicaux" ? "Les radicaux tiennent le parc des blindés, l'arsenal et le nord de la ville. Les réformateurs tiennent la radio, l'usine électrique, le portail et le sud. Entre les deux, la rue principale, la place d'armes, et eux trois, coupés de leurs lignes depuis la contre-attaque de quinze heures." : "Les réformateurs tiennent la radio, l'usine électrique, le portail et le sud. Les radicaux tiennent le parc des blindés, l'arsenal et le nord. Entre les deux, la rue principale, la place d'armes, et eux trois, coupés de leurs lignes depuis que les chars de Karl ont repris la place à quinze heures."),
    N("À la nuit tombée, ils se réfugient dans une cave, plus bas dans la même rue. Une maison d'officier abandonnée, la porte enfoncée, un piano dans le salon, une cave à vin et à charbon."), N("Une bougie. Des tonneaux. Le grondement des chars, au-dessus, toute la nuit."),
    ENTRE("alexandra", "fatigue"), ENTRE("licht", "fatigue"),
    D("licht", "fatigue", "Mon chef de char. Sergent Hartmann. Je l'ai vu passer dans la rue, cet après-midi, dans la tourelle."), D("licht", "fatigue", "Il ne m'a pas vu. Je ne sais pas de quel côté il est. Je ne sais pas de quel côté je serais, si j'étais dans le char."),
    D("alexandra", "neutre", e => "Combien de temps, " + appel(e) + " ? Combien de temps avant que ça s'arrête ?"),
    A("neutre", e => d(e).camp === "radicaux" ? "Jusqu'à ce qu'un camp tienne tout Trières. Ou jusqu'à ce que le portail s'ouvre, et que Berlin voie ce qu'on a fait de sa colonie." : "Jusqu'à ce que les chars de Karl soient pris ou détruits. Vahl a la radio, il n'a pas les chars. Les chars, c'est tout ce qui compte dans une rue."),
    N("Dans la cave, en fouillant, ils trouvent la cantine de l'officier qui habitait là. Un uniforme de rechange, des cigarettes, une bouteille de cognac."), N("Et une caisse de bois, sous l'escalier, marquée en allemand. Il n'y a de place que pour ce qu'on peut porter en courant."),
    CHOIX([
      { t: "Prendre les quatre fumigènes.", tag: "Fumigènes", effets: { drapeaux: { fumi: 4, gren: 1 } }, suite: [N("Quatre fumigènes à manche, avec leurs bagues blanches. Et une grenade, une seule, qui traînait au fond. La fumée, ça ne tue personne. Ça permet de ne pas être tué. C'est un autre métier."), P("Courir. Se cacher. Passer. Dans une ville en guerre, c'est la seule victoire qui compte pour trois personnes.")] },
      { t: "Prendre les quatre grenades.", tag: "Grenades", effets: { drapeaux: { fumi: 1, gren: 4 } }, suite: [N("Quatre grenades à manche, avec leurs bouchons bleus. Et un fumigène, un seul. Elle les accroche à sa ceinture, deux de chaque côté, comme à l'école."), P("Si on ne peut pas passer, on ouvre. Une grenade, c'est une porte.")] },
      { t: "Moitié-moitié. Deux et deux.", tag: "Moitié", effets: { drapeaux: { fumi: 2, gren: 2 } }, suite: [N("Deux fumigènes, deux grenades. Un compromis. Les compromis, dans une rue, ça tue autant que le reste. Mais ça tue moins bêtement.")] }
    ]),
    N("Alexandra s'endort contre un tonneau, la tête sur l'épaule de sa préceptrice. Licht veille au pied de l'escalier, le pistolet sur les genoux."), N("Il fredonne, très bas, la danse de la Saint-Jean, celle qu'il a apprise dans un livre de Vahl."),
    SI(e => (d(e).romLicht || 0) >= 2.5, [
      N("Vers deux heures, Alexandra se réveille. Elle va s'asseoir à côté de Licht, au pied de l'escalier, sans rien dire. Il arrête de fredonner. Elle lui dit de continuer. Il continue."),
      P("Je fais semblant de dormir. C'est la seule chose que je puisse leur donner cette nuit : faire semblant de ne pas voir."),
      EFFETS({ fn: rom("romLicht", 0.5) })
    ]),
    N("Vers quatre heures, c'est le tour de garde d'Adelheid. Elle monte dans le salon de la maison d'officier, au-dessus de la cave."), N("Le piano est là, couvert de plâtre tombé du plafond. Une photo sur le piano : un capitaine, sa femme, deux enfants blonds, devant la cathédrale de Cologne."),
    N("Par la fenêtre aux volets fendus, elle regarde Trières qui brûle. Trois incendies, au nord. Un au sud, plus petit, qui s'éteint."), N("Les traçantes, de temps en temps, qui traversent le ciel d'un toit à l'autre, comme des lucioles pressées."),
    P("Il y a un an, je regardais Vermillon par une fenêtre, la nuit, et je me disais : c'est une ville qu'on peut tenir."), P("Une rue, une place, un domaine. Ici, je ne tiens rien. Je tiens une fenêtre, jusqu'à six heures."),
    N("Des pas, dans l'escalier de la cave. Alexandra monte, pieds nus dans ses bandes de drap, une couverture sur les épaules."), N("Elle s'assoit sur le tabouret du piano. Elle soulève le couvercle, effleure une touche sans l'enfoncer."),
    D("alexandra", "neutre", e => "Tu m'avais promis de m'apprendre le piano, " + appel(e) + ". L'hiver dernier. Tu disais que c'était plus difficile que le Luger."),
    A("neutre", "C'est plus difficile que le Luger. Le Luger, on apprend en un après-midi. Le piano, il faut des années. Et une maison qui ne brûle pas."),
    D("alexandra", "neutre", "Alors on attendra une maison qui ne brûle pas. Il en reste, à Vermillon."),
    N("Elle referme le couvercle, doucement, pour ne pas faire de bruit. Elle reste assise là, à côté de sa préceptrice, jusqu'à six heures. Elles ne disent plus rien. Elles regardent la ville."),
    SORT("alexandra"), SORT("licht"),
    ALLER("c9_garde")
  ]);
})();
