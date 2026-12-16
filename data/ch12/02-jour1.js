/* Chapitre XII — acte 52 : le premier jour. L'attaque du col (ou du gué), la discipline de tir, les prisonniers, la route de l'est. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, ducMort, vivant, chef, A_, B, sc, mu, mo, et, mourir, estOuvert, genie, perte } = LC.c12;
  const nosBlesses = e => B(e).tir === "volonte" ? "onze" : "neuf";

  LC.scene("c12r_jour1", { acte: 52, titre: "Le Premier Jour", lieu: "colline-bataille", nomLieu: "Le 7 avril", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le 7, vers huit heures, les trompettes de Germie sonnent toutes en même temps sur trois kilomètres de crête. Ça dure longtemps. C'est fait pour ça."),
    SI(e => genie(e) === "col", [
      N("Ferrand envoie d'abord la piétaille de Reyon sur le col. Elle descend en colonne serrée, comme on descend vers un pont, parce que c'est le seul chemin praticable. Les pionniers ont barré le chemin à mi-pente avec trois rangées de barbelé et deux casemates."),
      N("La première colonne arrive sur le barbelé sans savoir ce que c'est. Les hommes de devant s'y empêtrent, ceux de derrière poussent. Une mitrailleuse tire depuis la casemate de gauche, à trois cents mètres, de flanc."),
      EFFET("rafale"), EFFET("mort-balle"),
      N("Le chemin fait quatre mètres de large. Ils tombent sur trois rangs de profondeur. Ceux qui reculent remontent sur ceux qui descendent encore."),
      EFFETS({ fn: sc(1) })
    ]),
    SI(e => genie(e) === "gue", [
      N("Sans pont, Ferrand envoie sa piétaille au gué de la Sorne. L'eau est haute, elle leur monte à la ceinture. Les pionniers ont posé les mines sur la rive et le barbelé sous l'eau, là où on ne le voit pas."),
      N("Les premiers rangs entrent dans la rivière en se tenant par la ceinture. Le barbelé les arrête au milieu du courant. Les mitrailleuses de la rive commencent à tirer quand il y en a une centaine dans l'eau."),
      EFFET("rafale"), EFFET("explosion"),
      N("Quand ceux du deuxième rang arrivent sur la rive, ils marchent sur les mines. Le courant emporte les corps vers le moulin. On en retrouvera au bief jusqu'au mois de mai."),
      EFFETS({ fn: sc(1) })
    ]),
    SI(e => genie(e) === "gisement", [
      N("Ferrand descend le col sans résistance, la vallée lui est ouverte jusqu'au gisement. Il prend le temps de déployer ses deux colonnes dans les prés, à huit cents mètres du barbelé, hors de portée de tout ce qu'il connaît."),
      N("Il ne connaît pas les mitrailleuses. Quand ses carrés de piques avancent à six cents mètres, les casemates du gisement ouvrent le feu."),
      EFFET("rafale"), EFFET("mort-balle"),
      N("Les carrés tiennent un moment parce que les sergents frappent ceux qui reculent. Puis ils ne tiennent plus. Les sergents tombent les premiers : ce sont eux qui sont debout.")
    ]),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", e => ({ troupes: "Stein. Mes chefs de pièce demandent des ordres de tir. Ils ont des cibles partout, ils voudraient tout prendre. Je leur dis quoi ?", "etat-major": "Les chefs de pièce demandent ce qu'ils font des munitions. Ils ont deux mille cartouches par pièce, et la journée commence à peine. Ça part vite, à ce rythme.", gisement: "Au gisement, mes chefs de pièce veulent tirer sur tout ce qui bouge. Je les retiens pour l'instant. Votre décision, Stein, c'est votre bataille." }[d(e).karlRole] || "Les chefs de pièce demandent des ordres de tir.")),
    CHOIX([
      { t: "Feu à volonté. Qu'ils comprennent tout de suite ce que ça coûte de descendre.", tag: "À volonté", effets: { colonie: 2, fn: et(sc(2), mu(-1), mo(1), e => { B(e).tir = "volonte"; }) }, suite: [
        A("neutre", "Feu à volonté sur tout ce qui avance. Je veux que le premier jour leur reste dans la tête jusqu'à la fin de la guerre."),
        D("karl", "neutre", "Je transmets."),
        EFFET("rafale"),
        N("Les deux mitrailleuses tirent pendant presque une heure. On change les canons deux fois. Les servants de la pièce de gauche se brûlent les mains en le faisant, et continuent."),
        N("En face, Ferrand fait sonner le repli à dix heures. Les prés sont couverts. Personne ne vient chercher les blessés."),
        P("On a vidé un tiers des caisses en une matinée. Il reste encore deux jours, au moins.")
      ] },
      { t: "Par rafales courtes, sur les officiers et les bannières. On ne dépense pas une cartouche sur un paysan qui recule.", tag: "Rafales courtes", effets: { traits: { discipline: 0.5, lucidite: 0.5 }, fn: et(sc(1), e => { B(e).tir = "court"; }) }, suite: [
        A("neutre", "Rafales de cinq coups. Les chevaux, les bannières, ceux qui crient des ordres. Un paysan qui recule, on le laisse reculer, il en fera reculer d'autres."),
        D("karl", "neutre", "C'est plus long. Les chefs de pièce n'aimeront pas."),
        A("neutre", "Ils n'auront pas à aimer."),
        EFFET("tir"),
        N("Le tir est plus lent, plus sec. Les bannières tombent les unes après les autres, et les colonnes qui les suivaient s'arrêtent et ne savent plus où aller."),
        N("À dix heures, Ferrand fait sonner le repli. Il en est tombé moins, mais ce sont les bons qui sont tombés.")
      ] },
      { t: "Laisser Karl décider pièce par pièce. Il sait mieux que moi ce qu'une mitrailleuse peut tenir.", tag: "Karl", si: e => d(e).karlRole !== "gisement", effets: { rel: { karl: 3 }, fn: et(sc(1), mu(-0.5), e => { B(e).tir = "karl"; }) }, suite: [
        A("neutre", "Vous avez fait la guerre plus longtemps que moi, Karl. Décidez pièce par pièce."),
        D("karl", "neutre", "Bien."),
        N("Karl ne dit rien de plus. Il passe la matinée à marcher d'une casemate à l'autre, courbé. Il fait tirer large quand ils viennent en masse, et court quand ils s'éparpillent. Il ne s'énerve pas une fois."),
        N("À dix heures, le repli sonne en face. Karl revient au poste, se sert un quart de café, et le boit tiède sans se plaindre.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c12r_prisonniers")
  ]);

  LC.scene("c12r_prisonniers", { acte: 52, lieu: "petrole", nomLieu: "Le gisement, le 7 avril, midi", tenue: "colonie", garde: "faible", presents: [] }, [
    N("À midi, un groupe de pionniers ramène quarante-trois prisonniers. Ce sont presque tous des gens de Reyon, des piquiers, quelques archers. Ils se sont couchés dans un fossé pendant le repli et ont attendu qu'on vienne les chercher."),
    N("On les fait asseoir dans la boue derrière le réservoir numéro deux. Ils ont les mains sur la tête depuis une heure, ils n'osent plus les baisser. Un garçon pleure sans faire de bruit, il doit avoir quatorze ans."),
    ENTRE("haas", "neutre"),
    D("haas", "neutre", e => "Mon lieutenant. On a aussi " + nosBlesses(e) + " blessés de chez nous à l'infirmerie, et vingt à trente de chez eux dans le pré, qui crient. Le médecin demande s'il doit aller les chercher."),
    D("haas", "neutre", "Et pour ceux-là, on n'a personne pour les garder. Chaque homme qui les garde, c'est un fusil de moins dans la tranchée."),
    N("Autour, les hommes de la colonne se sont arrêtés pour entendre la réponse. Il y a ceux qui ont tiré toute la matinée, les yeux rouges, et deux pionniers qui ont un camarade à l'infirmerie."),
    CHOIX([
      { t: "« Notre médecin soigne les nôtres. Les leurs, Ferrand n'avait qu'à ne pas les envoyer. Ceux-là, au château, ils porteront des sacs. »", tag: "Les nôtres d'abord", effets: { colonie: 2, traits: { empathie: -0.5 }, fn: et(mo(2), e => { B(e).prisonniers = "sacs"; }) }, suite: [
        A("neutre", "Le médecin s'occupe des nôtres. Pas une bande, pas une goutte de morphine pour ceux du pré tant qu'un seul des nôtres en a besoin."),
        A("mepris", "Ceux-là, au château. Ils porteront les sacs de sable sur les murs. S'ils ne veulent pas porter, ils ne mangent pas. Ils savent porter, ils font ça toute l'année pour leurs seigneurs."),
        D("haas", "neutre", "Jawohl."),
        N("Dans le pré, les cris durent jusqu'au soir, puis il y en a moins. Les hommes de la colonne les entendent en mangeant. Au bout d'un moment, plus personne ne relève la tête.")
      ] },
      { t: e => "« Le médecin va dans le pré quand nos " + nosBlesses(e) + " sont pansés. Les prisonniers, on les rend à Ferrand contre ses morts. »", tag: "Échanger", effets: { traits: { lucidite: 0.5, empathie: 0.5 }, fn: et(sc(1), e => { B(e).prisonniers = "echange"; }) }, suite: [
        A("neutre", e => "Le médecin passe d'abord sur nos " + nosBlesses(e) + ". Après, le pré. Les prisonniers, on les rend à Ferrand ce soir, avec un drapeau blanc. Je veux qu'il ait à les nourrir, lui."),
        D("haas", "neutre", "Et s'il les remet en ligne demain ?"),
        A("neutre", "Il les remettra en ligne. Et ils raconteront ce qu'ils ont vu derrière le barbelé à tous ceux qui seront à côté d'eux."),
        N("Le soir, les quarante-trois remontent le pré vers les lignes de Germie. Le garçon de quatorze ans se retourne trois fois. On voit les sergents de Ferrand les attendre à la lisière, et les séparer tout de suite des autres.")
      ] },
      { t: "« On n'a pas les hommes pour les garder. » Faire un exemple, devant la colonne.", tag: "Un exemple", effets: { colonie: 3, traits: { empathie: -1.5, discipline: 0.5 }, fn: et(mo(1), sc(1), e => { B(e).prisonniers = "fusilles"; }) }, suite: [
        A("neutre", "On n'a pas les hommes pour les garder, et on ne les rendra pas pour qu'ils reviennent demain. Feldwebel."),
        D("haas", "neutre", "Tous, mon lieutenant ?"),
        A("neutre", "Les archers. Les piquiers, au château pour les sacs."),
        N("Il y en a neuf. Haas les fait se mettre contre le talus du réservoir. L'un d'eux enlève son bonnet et le tient devant lui avec les deux mains, comme s'il entrait dans une église. Personne ne lui dit de le lâcher."),
        EFFET("rafale"), EFFET("mort-balle"),
        N("Le garçon de quatorze ans n'était pas archer. Il a tout vu depuis le rang des piquiers. Il ne pleure plus."),
        P("Des archers. On les vise en premier en face aussi. Les gars le savent. Ils ont regardé jusqu'au bout et personne ne s'est détourné.")
      ] }
    ]),
    SORT("haas"),
    SI(estOuvert, [ALLER("c12r_est")], [ALLER("c12r_soir1")])
  ]);

  // la route de l'est ouverte par Sorel : la chevalerie du duché part la fermer
  LC.scene("c12r_est", { acte: 52, titre: "Hautbois", lieu: "route-sud", nomLieu: "La route de Hautbois, le 7 avril après-midi", tenue: "colonie", garde: "forte", presents: [] }, [
    N(e => "À deux heures, un cavalier arrive au château avec son cheval en sang. Les lances " + (A_(e).L === 1 ? "des fils de Sorel" : "de Sorel") + " ont fait passer une colonne de Germie par Hautbois. Elle est à six kilomètres, sur la route de l'est, et personne ne l'attendait de ce côté-là. Mille hommes au moins, dont deux cents à cheval."),
    SI(e => !ducMort(e), [
      ENTRE("duc", "neutre"),
      N("Le Duc est déjà en armure quand Adelheid arrive à la cour. Ses écuyers lui serrent les sangles. Il a soixante-trois ans et l'armure a été faite pour un homme de trente, on a dû la rallonger avec des lanières."),
      D("duc", "neutre", "Sorel. J'ai été à son mariage. J'ai tenu son premier fils sur les fonts baptismaux. Celui-là même qui leur ouvre la route aujourd'hui."),
      D("duc", "neutre", "J'ai trois cent cinquante lances dans la cour. Je les emmène fermer Hautbois. Ma fille garde la porte, c'est elle qui commande maintenant. Moi, je sais encore monter à cheval."),
      ENTRE("alexandra", "froide"),
      D("alexandra", "froide", "Père. Vous n'êtes pas obligé."),
      D("duc", "neutre", "Je sais. C'est pour ça que j'y vais."),
      CHOIX([
        { t: "Le laisser partir avec ses chevaliers. C'est à eux de fermer cette route.", tag: "Le laisser", effets: { alexandra: -1, fn: e => { B(e).est = "duc"; } }, suite: [
          A("neutre", "Allez-y, Monsieur le Duc. Ne poursuivez pas plus loin que le pont de Hautbois. Au-delà, ils auront des archers dans les bois."),
          D("duc", "neutre", "Vous voulez m'apprendre à charger, mademoiselle Stein ?"),
          A("neutre", "Non. À vous arrêter."),
          N("Il rit, le premier rire qu'on entend au château depuis trois jours, et monte en selle avec l'aide de deux écuyers.")
        ] },
        { t: "Lui donner le char. Un char sur la route de Hautbois vaut ses trois cents lances.", tag: "Le char", si: e => d(e).prepChar !== "col", effets: { colonie: 1, fn: et(sc(1), e => { B(e).est = "char"; B(e).charEst = true; }) }, suite: [
          A("neutre", e => "Le char part avec vous. " + (vivant(e) ? "Mon frère le commande." : "Un Unteroffizier silésien le commande, il connaît son métier.") + " Vous chargerez derrière lui, pas devant."),
          D("duc", "neutre", "Derrière une charrette de fer. Mon père se retournerait dans sa tombe. Bien. Il était un imbécile, mon père."),
          N(e => (vivant(e) ? "Licht" : "Le chef de char") + " sort le char de " + ({ chateau: "la cour", reserve: "la forêt", gisement: "son trou au gisement" }[d(e).prepChar] || "sa position") + ". Les chevaux des chevaliers ne veulent pas le suivre, il faut leur mettre des sacs sur la tête pendant le premier kilomètre.")
        ] },
        { t: "Lui interdire d'y aller. Qu'Alexandra envoie le capitaine à sa place.", tag: "L'en empêcher", effets: { alexandra: 2, traits: { empathie: 0.5 }, fn: e => { B(e).est = "capitaine"; } }, suite: [
          A("neutre", "Monsieur le Duc, vous restez ici. Si vous tombez à Hautbois, la moitié de vos chevaliers rentrent chez eux ce soir. Le capitaine ira."),
          D("duc", "colere", "Vous me donnez des ordres dans ma propre cour ?"),
          D("alexandra", "neutre", "Non, père. C'est moi qui vous les donne. Elle a compté les chevaliers, j'ai compté aussi."),
          N("Le Duc regarde sa fille longtemps. Puis il retire ses gantelets, un doigt après l'autre, et les tend à un écuyer. Il ne dit plus rien de la journée.")
        ] }
      ]),
      SORT("alexandra")
    ], [
      N("Il n'y a plus de Duc pour mener la chevalerie. Le capitaine prend les trois cents lances et part sans attendre qu'on lui en donne l'ordre. Alexandra le regarde passer la porte depuis le chemin de ronde."),
      EFFETS({ fn: e => { B(e).est = "capitaine"; } })
    ]),
    // Hautbois
    LIEU("foret"),
    SI(e => B(e).est === "char", [
      N("Le combat de Hautbois dure vingt minutes. La colonne de Germie s'est arrêtée au pont pour faire boire les chevaux. Le char sort du virage à cent mètres et tire dans le tas avec sa mitrailleuse de caisse."),
      EFFET("rafale"), EFFET("moteur"),
      N("Les chevaux de Germie s'emballent avant que les hommes comprennent ce qui arrive. Les chevaliers du duché chargent dans le désordre. Ils n'ont presque pas besoin de se servir de leurs lances, ils frappent des dos."),
      N(e => A_(e).L === 1 ? "Le fils aîné de Sorel est tué sur le pont. Le cadet se rend. Il demande à voir la duchesse, il dit qu'il a quelque chose à lui expliquer." : "Le baron de Sorel s'enfuit par les bois avec une dizaine de cavaliers. On ramène son étendard au château, plié en quatre sous une selle."),
      EFFETS({ fn: sc(2) })
    ]),
    SI(e => B(e).est === "duc", [
      N("Les trois cent cinquante lances du Duc tombent sur la colonne de Germie dans la montée de Hautbois. La première charge passe au travers. Les cavaliers de Germie se reforment derrière le pont et chargent à leur tour."),
      EFFET("chevaux"), EFFET("epee"),
      N("Le Duc ne s'arrête pas au pont. Il voit la bannière de Sorel de l'autre côté de la rivière, dans les arbres, et il fonce dessus."),
      SI(e => A_(e).L >= 1 || A_(e).D === 2, [
        N("Le capitaine l'avait suivi pour ça. Il attrape la bride du Duc au milieu du pont et l'oblige à faire demi-tour. Deux flèches se plantent dans le bouclier qu'un écuyer tenait au-dessus d'eux."),
        N("La colonne de Germie repasse le pont le soir, en emportant ses blessés. Le Duc rentre avec une entaille au bras et pas de bannière de Sorel. Il est furieux. Il est vivant."),
        EFFETS({ fn: sc(1) })
      ], [
        N("Les archers de Sorel l'attendaient dans les arbres. Le cheval du Duc prend trois flèches dans le poitrail et tombe sur le pont. Le Duc se relève. Il a perdu son casque."),
        EFFET("tir"), EFFET("epee"),
        N("Ses chevaliers arrivent trop tard. Quand ils le retrouvent, il est assis contre le parapet, une lance de fantassin dans le ventre, la main encore serrée sur la hampe comme pour la retirer. Il demande à boire. Il meurt avant qu'on revienne avec l'eau."),
        EFFET("mort"),
        N("La colonne de Germie repasse le pont quand même. Les chevaliers du duché sont restés autour du corps et n'ont pas poursuivi."),
        EFFETS({ fn: et(mourir("ducMort12", "le Duc"), e => { d(e).ducMort = true; }, sc(1)) })
      ])
    ]),
    SI(e => B(e).est === "capitaine", [
      ENTRE("capitaine", "fatigue"),
      N("Le capitaine connaît Hautbois. Il ne charge pas. Il met ses lances en travers de la route, dans la montée, et il laisse la colonne de Germie venir à lui en plein soleil."),
      EFFET("chevaux"), EFFET("epee"),
      N("La colonne s'arrête à cent pas, hésite, et renvoie des éclaireurs. Ça dure jusqu'au soir. Il ne se passe presque rien, deux escarmouches au bord du bois, six morts. Au crépuscule, Germie rebrousse chemin vers Hautbois."),
      D("capitaine", "fatigue", "Ils reviendront. Mais pas demain. Il leur faut des ordres de Ferrand, et Ferrand est occupé ailleurs."),
      SORT("capitaine"),
      EFFETS({ fn: sc(1) })
    ]),
    SORT("duc"),
    ALLER("c12r_soir1")
  ]);

  LC.scene("c12r_soir1", { acte: 52, lieu: "baraque-garnison", nomLieu: "Le gisement, le soir du 7", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Le soir, Adelheid fait le tour des positions. Dans les casemates, on mange froid. Personne n'allume de lumière qui se voit de la crête."),
    N(e => "Bilan de la journée, d'après l'adjudant de compagnie : " + (B(e).tir === "volonte" ? "trois tués, onze blessés. Munitions : un tiers dépensé." : "deux tués, neuf blessés. Munitions : un cinquième dépensé.") + " En face, on ne compte pas. Le pré parle pour eux."),
    EFFETS({ fn: e => B(e).tir === "volonte" ? perte(3, 11)(e) : perte(2, 9)(e) }),
    N("Un pionnier de vingt ans, Hauser, a eu la mâchoire emportée par un carreau d'arbalète au début de la matinée. Il est encore vivant à l'infirmerie. Il ne pourra plus jamais parler normalement. Il écrit sur un carnet pour demander si on a gagné."),
    CHOIX([
      { t: "« Dites-leur que le premier jour, c'est nous. »", tag: "Patriote", effets: { colonie: 1, fn: mo(1) }, suite: [
        A("neutre", "Dites-leur à tous : le premier jour est à nous. Quinze mille hommes ont descendu le col ce matin. À midi, ils étaient en train de remonter."),
        N("Le message passe de casemate en casemate. Dans celle du nord, quelqu'un a peint à la chaux sur le béton : « 7.4 — 1:0 ». Personne ne l'efface.")
      ] },
      { t: "« Ils ont appris aujourd'hui ce qu'est une mitrailleuse. Demain, ils vont apprendre à s'en méfier. On double les guetteurs. »", tag: "Lucide", effets: { traits: { lucidite: 0.5 }, fn: sc(1) }, suite: [
        A("neutre", "Doublez les guetteurs. Ferrand a perdu sa matinée, il ne recommencera pas de la même manière. Il va chercher autre chose cette nuit."),
        N("Les hommes ronchonnent en reprenant leur tour de garde. Vers deux heures du matin, un guetteur entend des voix dans le pré, des chariots, et quelque chose qu'on roule sur la pierre. Il le signale. Ça n'a pas l'air dangereux. Il le note quand même.")
      ] },
      { t: "« Des barbares qui marchent dans le barbelé comme des moutons. Il en viendra d'autres, on fera pareil. »", tag: "Mépris", effets: { colonie: 2, traits: { empathie: -0.5 }, fn: mo(2) }, suite: [
        A("mepris", "Vous les avez vus, ce matin. Ils marchent dans le barbelé comme des moutons dans une haie. Il en viendra d'autres demain. On fera pareil."),
        N("Les hommes rient. Ça fait du bien. Un sergent fait des bêlements dans la casemate jusqu'à ce qu'on lui dise de se taire.")
      ] }
    ]),
    ALLER("c12r_tonneaux")
  ]);
})();
