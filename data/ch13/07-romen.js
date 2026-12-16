/* Chapitre XIII — actes 63 et 64 : le gisement (l'atelier de toluène, ou le salpêtre pour Trières), l'école, la visite du Légat de Romen. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, ev, va, et, lichtLa, lie } = LC.c13;
  const atelier = e => C(e).usine === "vermhen" || C(e).usine === "partage";
  const bras = e => C(e).prisonniers > 0 || C(e).ostrelle === "installes" || C(e).ostrelle === "route";

  LC.scene("c13v_usine", { acte: 63, titre: "Le Gisement", lieu: "chantier-petrole", nomLieu: "Le gisement, août", tenue: "colonie", garde: "faible", presents: [] }, [
    SI(atelier, [
      N("Les quarante ouvriers de Trières arrivent le 11 août avec six camions de matériel : des cuves, des serpentins de cuivre, une colonne de distillation en pièces numérotées, et un contremaître de la Ruhr qui ne parle à personne avant d'avoir vu le terrain."),
      ENTRE("contremaitre", "neutre"),
      D("contremaitre", "neutre", "Quarante, c'est pour faire marcher. Pour monter l'atelier avant l'hiver, il me faut cent vingt bras de plus. Des bras qui comprennent ce qu'on leur dit, de préférence. Le toluène, ça ne pardonne pas."),
      CHOIX([
        { t: "« Des Allemands seulement. Les gens d'ici apprendront le métier quand ils sauront l'allemand. »", tag: "Les nôtres", effets: { colonie: 2, fn: et(va("prod", 1), ev(1), e => { C(e).atelier = "allemands"; }) }, suite: [
          A("neutre", "On demandera d'autres ouvriers à Trières. En attendant, vous ferez avec quarante."),
          D("contremaitre", "neutre", "Alors le premier fût sortira à la fin de septembre. Pas avant."),
          N("Le premier fût sort le 26 septembre. Il est bon. Les gens du bourg ne savent toujours pas ce qu'on fabrique derrière la nouvelle clôture, et c'est très bien comme ça.")
        ] },
        { t: "« Des apprentis d'ici, payés, sous vos contremaîtres. Ils apprendront l'allemand en même temps. »", tag: "Les apprentis", effets: { alexandra: 1, fn: et(va("prod", 2), va("attrait", 1), va("fuite", 1), e => { C(e).atelier = "apprentis"; }) }, suite: [
          A("neutre", "Cent vingt garçons d'ici, de quinze à vingt ans. Payés trois sous, logés. Vous choisissez les plus vifs. Ils apprendront l'allemand à l'atelier, ça ira plus vite qu'à l'école."),
          D("contremaitre", "neutre", "Des gamins de paysans dans une distillerie de toluène. Comme vous voudrez, Oberleutnant. Je le noterai, que vous avez voulu."),
          N("Il en choisit cent vingt sur trois cents. Au bout de trois semaines, les meilleurs lisent les cadrans mieux que les ouvriers de Trières. Le premier fût sort le 9 septembre."),
          N(e => "Le 15, un apprenti " + (reyon(e) ? "de Reyon" : "du bourg") + " est pris avec un croquis de la colonne de distillation sur une planche à pain. Il dit que c'était pour son père, qui est charpentier. Personne ne sait si c'est vrai. On le renvoie chez lui. On ne sait pas non plus ce qu'il a déjà montré.")
        ] },
        { t: e => C(e).prisonniers > 0 ? "« Les prisonniers de Hohlstein, sous garde. Ils n'ont rien d'autre à faire. »" : "« Les gens d'Ostrelle, sous garde. Ils nous doivent bien ça. »", tag: "Sous garde", si: bras, effets: { fn: et(va("prod", 1), e => { C(e).atelier = "garde"; }) }, suite: [
          A("neutre", "Sous garde, à l'atelier. Ils porteront, ils nettoieront, ils feront ce qu'on leur montre. Les vôtres feront le reste."),
          D("contremaitre", "neutre", "Des gens qui nous détestent, à côté de cuves de toluène. Bon."),
          N("L'atelier monte vite. Le 3 septembre, à quatre heures de l'après-midi, la cuve numéro deux prend feu. On ne saura jamais si c'est un chiffon laissé là ou un chiffon posé là. L'explosion s'entend à Vermillon. Elle tue neuf personnes : sept des leurs et deux ouvriers de Trières."),
          N("Le contremaître écrit son rapport le soir même. Il l'envoie directement à Trières, par le camion du courrier, sans passer par Adelheid."),
          EFFETS({ colonie: -3, fn: et(ev(-2), va("prod", -1)) })
        ] }
      ]),
      SORT("contremaitre")
    ], [
      N("Trières a fixé le quota le 10 août : huit tonnes de salpêtre brut avant la Saint-Michel, et tout le toluène que le gisement pourra distiller. Le toluène, ce n'est pas un problème. Le salpêtre, c'est autre chose."),
      N("On le trouve sur les murs des écuries, des caves, des bergeries, des églises : une croûte blanche qu'on gratte, qu'on fait bouillir avec de la cendre, qu'on filtre. Ça se fait depuis des siècles. Ça n'a jamais été fait pour huit tonnes en sept semaines."),
      CHOIX([
        { t: e => "Des salpêtriers " + (roy(e) ? "de la couronne" : "du château") + ", payés à la livre, qui grattent avec l'accord des propriétaires.", tag: "Payés", effets: { alexandra: 1, fn: et(va("prod", 1), va("attrait", 1), e => { C(e).salpetre = "payes"; }) }, suite: [
          N("On paie un sou la livre de croûte. En deux semaines, tout le pays gratte ses murs lui-même et l'apporte au château dans des sacs. Il y a des disputes entre voisins sur qui a le droit de gratter quelle étable. Le quota est atteint le 25 septembre, juste.")
        ] },
        { t: "Réquisition : des équipes de la garnison passent dans chaque écurie, chaque cave, chaque église.", tag: "Réquisition", effets: { colonie: 2, fn: et(va("prod", 2), va("attrait", -1), va("ordre", -1), e => { C(e).salpetre = "requisition"; }) }, suite: [
          N(e => "Les équipes passent partout, avec des pioches et des sacs. Elles grattent aussi les murs de la crypte de " + lie(e) + ". Le curé proteste en chaire, puis au conseil, puis il ne proteste plus. Le quota est atteint le 12 septembre, avec trois cents kilos d'avance.")
        ] },
        { t: "L'acheter en Germie, par les marchands de Varenne.", tag: "Acheter", effets: { fn: et(va("prod", 1), va("fuite", 1), e => { C(e).salpetre = "germie"; }) }, suite: [
          N("Les marchands de Varenne en trouvent quatre tonnes en trois semaines, au double du prix. Ferrand ne leur interdit rien. Il se fait seulement apporter, chaque semaine, la liste de ce qu'ils vendent, et à qui."),
          P("Ferrand sait maintenant qu'on fait de la poudre. Il le savait peut-être déjà. Maintenant, il sait combien.")
        ] }
      ])
    ]),
    ALLER("c13v_ecole")
  ]);

  LC.scene("c13v_ecole", { acte: 64, titre: "L'École", lieu: "etude", nomLieu: "La salle d'étude, fin août", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le dernier point de la liste de la Direktorin, ce sont les écoles. Elle l'a écrit en dernier, mais elle l'a souligné."),
    N("Adelheid relit la lettre de Trières dans la salle d'étude, celle où elle a fait la classe à une petite fille de neuf ans qui ne voulait pas apprendre la géographie. Le tableau noir est toujours là. Il y a encore, dans le coin en bas, un calcul de tir à moitié effacé."),
    ENTRE("alexandra", "neutre"),
    V("La lettre de Trières", "« L'école de la Colonie, à Trières, recevra à la rentrée d'octobre les fils des familles nobles des pays protégés, de dix à quinze ans. Internat, uniforme, allemand, mathématiques, histoire. Les familles seront informées de leurs progrès chaque trimestre. »"),
    D("alexandra", "neutre", e => "Des otages, " + appel(e) + ". Avec un uniforme."),
    A("neutre", "Des élèves. Avec un uniforme. C'est les deux à la fois. On fait ça depuis l'Antiquité."),
    D("alexandra", "neutre", "Toi, on t'a envoyée chez moi. C'était dans l'autre sens."),
    CHOIX([
      { t: "« Les fils des seigneurs viendront ici, comme pages. Allemand, calcul, histoire, tir. Je les prends moi-même. »", tag: "Les pages", effets: { alexandra: 1, traits: { discipline: 0.5 }, fn: et(va("ordre", 2), va("attrait", 1), e => { C(e).ecole = "pages"; }) }, suite: [
        A("neutre", "Ils viendront ici. Quatorze garçons, les fils aînés des seigneurs qui comptent. Ils logeront au château, avec ta garde. Je leur ferai la classe le matin. Ils seront à toi dans dix ans, ou ils ne seront à personne."),
        D("alexandra", "neutre", "La Direktorin voulait qu'ils soient à Trières."),
        A("neutre", "Elle voulait qu'ils soient à la Colonie. Ici, ils le seront aussi. Et leurs pères pourront venir les voir le dimanche, et ils verront que leurs fils sont bien traités, et ils le diront aux autres."),
        N(e => "Le 1er septembre, quatorze garçons de dix à quinze ans s'assoient en rang dans la salle d'étude. " + (C(e).brecy ? "Le fils du sire de Brécy est au premier rang. Il a les yeux de son père. " : "") + "Adelheid écrit son nom au tableau, en allemand, et le leur fait répéter. Le plus jeune pleure. Elle fait semblant de ne pas le voir, comme on avait fait semblant pour une autre, sept ans plus tôt.")
      ] },
      { t: "« Ils iront à Trières, comme le veut la Direktorin. »", tag: "Trières", effets: { colonie: 3, alexandra: -1, fn: et(ev(2), va("ordre", 1), va("attrait", -1), e => { C(e).ecole = "trieres"; }) }, suite: [
        A("neutre", "Ils iront à Trières. Elle le demande, et à Trières, on ne pourra pas les reprendre une nuit par la fenêtre."),
        D("alexandra", "neutre", "Leurs mères ne le pardonneront pas."),
        A("neutre", "Leurs mères ne seront pas au conseil."),
        N("Le 28 septembre, deux camions emmènent onze garçons vers Trières. Trois familles ont trouvé des raisons de ne pas envoyer le leur : une fièvre, une chute de cheval, un fils qui serait trop bête. On ne les croit pas. On note leurs noms.")
      ] },
      { t: "« Une école ici, ouverte sur concours. Fils de meuniers, de forgerons, de seigneurs, tous au même examen. Et les filles. »", tag: "Le concours", effets: { alexandra: 2, traits: { lucidite: 0.5 }, fn: et(va("attrait", 3), va("ordre", -1), va("prod", 1), e => { C(e).ecole = "concours"; }) }, suite: [
        A("neutre", "Une école ici. Ouverte sur concours, à tous : fils de meuniers, de forgerons, de baillis, de seigneurs. Les seigneurs qui veulent que leur fils passe devant le fils du forgeron n'auront qu'à le faire travailler."),
        D("alexandra", "neutre", "Et les filles ?"),
        A("neutre", "Et les filles. Tu en es une."),
        N(e => "Le concours a lieu le 15 septembre, dans la grande salle. Il se présente deux cent soixante enfants. On en prend quarante. Le premier est le fils d'un tanneur " + (reyon(e) ? "de Reyon" : "du bourg") + ", la troisième une fille de meunier de " + lie(e) + ". Le fils du sire de Brécy est trente-huitième."),
        N("Trois seigneurs écrivent au conseil pour protester. Deux autres font donner des leçons particulières à leurs fils, par le curé, pour l'année prochaine.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c13v_romen")
  ]);

  LC.scene("c13v_romen", { acte: 64, titre: "Le Légat", lieu: "grande-salle", nomLieu: "La grande salle, le 4 septembre", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le 2 septembre, une ambassade de Romen passe la frontière du nord. Douze cavaliers en armure laquée rouge sombre, des mulets, des domestiques, et le Légat Severan, en manteau blanc. Adelheid l'a vu une fois, il y a deux ans, au col de la frontière, devant la porte de bronze, pendant que le Gouverneur lui parlait de chars. Il avait la barbe moins grise. Il voyage en litière, maintenant. Il arrive à Vermillon le 4."),
    ENTRE("legat", "neutre"),
    N("Le Légat Severan salue la souveraine dans sa langue à elle, avec un accent qui arrondit tout. Il apporte des cadeaux : une épée d'acier de Romen, un miroir de verre clair, et une boîte de clous de girofle, ce qui vaut plus cher que l'épée."),
    D("legat", "neutre", e => "L'empereur salue " + (roy(e) ? "la nouvelle reine de Vermhen" : "la duchesse de Vermillon") + ". Il a appris avec intérêt ce qui s'est passé dans la vallée de la Sorne au printemps, et avec un intérêt plus grand ce qui s'est passé dans la plaine de Trières."),
    D("legat", "neutre", "Je viens acheter de l'huile de pierre, si vous en vendez. Et voir. L'empereur aime qu'on lui raconte les pays qu'il ne connaît pas."),
    SI(e => C(e).glacis, [
      D("alexandra", "neutre", "Je suis montée en ballon, en juin, au-dessus de la Plaine-Haute, Légat. J'ai vu vos montagnes. De ce côté-ci, il n'y a plus un grenier sur cent kilomètres. Ce sera pareil l'année prochaine. Et la suivante. Vous pourrez le raconter à l'empereur."),
      N("Le Légat sourit, poliment. Il met un temps de trop à le faire. Pour un homme comme lui, c'est beaucoup."),
      EFFETS({ fn: va("fuite", -1) })
    ]),
    P("Il est venu compter. Tout le monde compte, cette année. La question, c'est ce que je le laisse compter."),
    CHOIX([
      { t: "Tout lui montrer : la route, le gisement, l'atelier. Qu'il rapporte à Romen ce qui l'attend.", tag: "Tout montrer", effets: { colonie: -2, fn: et(va("fuite", 2), ev(-2), va("attrait", 1), e => { C(e).legat = "montrer"; }) }, suite: [
        N("Adelheid lui fait visiter la route, le pont du moulin, le gisement. Il monte sur la passerelle du derrick, malgré son genou. Il pose beaucoup de questions, toutes aimables, toutes précises : combien de fûts par semaine, combien d'hommes pour les garder, combien de jours jusqu'à Trières par la route neuve."),
        D("legat", "neutre", "L'empereur sera impressionné. Je le serai à sa place, en attendant."),
        P("Il a l'air impressionné. Il a surtout l'air de quelqu'un qui retient des chiffres. J'aurais fait la même tête à sa place."),
        N("Le soir, un de ses domestiques est vu en train de mesurer à grands pas la longueur du pont. Il dit qu'il fait un pari.")
      ] },
      { t: "Le laisser recevoir les seigneurs qui le demandent, et faire surveiller qui il voit.", tag: "Surveiller", effets: { fn: e => { C(e).legat = "surveiller"; } }, suite: [
        N("Le Légat reçoit dans sa chambre, trois jours de suite, ceux qui viennent le saluer. Ils sont neuf. Les domestiques du château écoutent aux portes, et la nourrice, qui n'a pas besoin qu'on le lui demande, compte les plats montés et les plats redescendus."),
        SI(e => C(e).brecy, [
          N("Le sire de Brécy vient le troisième soir, seul, avec un sac de sel en cadeau. Adelheid sait ce qu'il y a dans la doublure. Elle laisse le sac entrer, et le fait reprendre le lendemain matin, sur un mulet de l'ambassade, avant la frontière."),
          N("Dans la doublure, il y a le plan de la garnison de Vermillon, la liste des barons mécontents, et une lettre où Brécy propose de livrer le pont du moulin. Brécy est arrêté le 8. Il avoue avant le soir. Le Légat repart le 9, sans son sac de sel, et sans avoir l'air de s'en apercevoir."),
          EFFETS({ colonie: 3, fn: et(va("ordre", 2), va("fuite", -1), ev(1), e => { C(e).brecyPris = true; }) })
        ], [
          SI(e => e.traits.lucidite >= 15, [
            N("C'est Alexandra qui remarque le sac de sel que le sire de Brécy apporte le troisième soir. « On n'offre pas de sel à un Légat de Romen. Ils en ont des montagnes. » On fait reprendre le sac sur un mulet de l'ambassade, avant la frontière."),
            N("Dans la doublure, il y a le plan de la garnison et une lettre où Brécy propose de livrer le pont du moulin. Brécy est arrêté le 8. Le Légat repart le 9, sans son sac de sel."),
            EFFETS({ alexandra: 1, colonie: 2, fn: et(va("ordre", 1), va("fuite", -1), e => { C(e).brecyPris = true; }) })
          ], [
            N("Les domestiques rapportent neuf visites, des conversations sur la chasse, la récolte, le prix du vin. Rien. Le Légat repart le 7, avec des cadeaux pour tout le monde."),
            P("Neuf visites et rien. Il y avait forcément quelque chose. Je ne l'ai pas trouvé, c'est tout."),
            EFFETS({ fn: et(va("ordre", -2), va("fuite", 2)) })
          ])
        ])
      ] },
      { t: "Le renvoyer à la frontière le jour même, avec ses cadeaux, poliment.", tag: "Renvoyer", effets: { colonie: 1, fn: et(ev(1), va("attrait", -1), e => { C(e).legat = "renvoyer"; }) }, suite: [
        D("alexandra", "neutre", e => "L'huile de pierre est vendue à Trières, Légat. Toute. Vous trouverez la Direction de la Colonie là-bas. " + Reine(e) + " vous remercie pour les clous de girofle."),
        D("legat", "neutre", "Je l'avais craint. Je le dirai à l'empereur. Il sera déçu, et il n'aime pas l'être."),
        N("Il repart le lendemain. On dit, à la foire de Varenne, qu'on l'a chassé de Vermillon comme un colporteur. Ceux qui le disent ne savent pas si c'est un compliment.")
      ] },
      { t: "Lui vendre de l'huile, très cher, et rien d'autre.", tag: "Vendre", effets: { colonie: -1, fn: et(va("prod", 1), va("attrait", 1), va("fuite", 1), ev(-1), e => { C(e).legat = "vendre"; }) }, suite: [
        A("neutre", "Vingt fûts, Légat. Au prix de la girofle. Pas un de plus cette année."),
        D("legat", "neutre", "C'est cher."),
        A("neutre", "C'est la seule huile de pierre du monde. L'empereur peut s'éclairer à l'huile de baleine, s'il préfère."),
        N("Il paie en or, sans discuter davantage. Il repart avec vingt fûts sur des mulets. Ses domestiques ont regardé les fûts de près, et le chiffre peint dessus, et la route par laquelle ils sont venus du gisement.")
      ] }
    ]),
    SORT("legat"),
    ALLER("c13v_foire")
  ]);
})();
