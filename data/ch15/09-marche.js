/* Chapitre XV — acte 81 : la Marche de Romen. Le conseil de guerre de la Direktorin à la frontière,
   le raid des téléphériques hydrauliques sur le poste du col, la terre brûlée et les villages piégés. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, pays, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { ducLa, capLa, ludoLa } = LC.c14;
  const { rd, K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;
  const majV = e => roy(e) ? "Votre Majesté" : "Votre Grâce";
  const { targOk, tgx } = LC.c15;

  LC.scene("c15r_conseil_romen", { acte: 81, titre: "La Marche", lieu: "frontiere-romen", nomLieu: "La frontière de Romen, le 14 septembre", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N(e => "Le 14 septembre, toutes les forces de la Colonie et de ses alliés sont réunies pour la première fois depuis avril, sur la frontière de Romen, dans une plaine de chaumes coupés à mi-hauteur. La Kampfgruppe, avec ses neuf chars et ses vingt-quatre obusiers, et le convoi du portail arrivé le 3 : mille huit cents hommes de plus, des pièces, des obus, de l'essence. Le groupement Sud. Et l'armée du nord. " + nb(K(e).collabos) + " hommes. Trente mille en avril."),
    N("Le soir, la Direktorin réunit son conseil dans une grange. Une table de ferme, des bancs, une lampe à acétylène. Autour : ses chefs de bataillon, Karl, Brauer, Adelheid. Et, pour la première fois à un conseil de la Colonie, assise à la table et non dans un coin, Alexandra."),
    ENTRE("eva", "neutre"),
    ENTRE("alexandra", "neutre"),
    D("eva", "neutre", "Voici ce que Brauer a vu. Deux cent mille hommes de Romen, sur le papier. En réalité, cent vingt mille légionnaires, et le reste en milices de villes et en paysans armés. Cent cinquante mille coalisés promis. Quatre-vingt-dix mille arrivés. Les autres attendent de voir."),
    D("eva", "neutre", "Le commandant n'est pas l'empereur. C'est un certain Marcian, général des légions du sud. Trente-deux ans. Il a lu tout ce qu'on peut lire sur nous, il a interrogé tous les prisonniers de l'an dernier, et il fait les choses qu'il faut faire. Il brûle sa propre Marche devant nous. Il fait piéger les villages. Il fabrique des fusils. Il apprend."),
    D("eva", "neutre", "S'il a encore un an, il sera dangereux. Il n'aura pas un an."),
    ENTRE("brenner", "neutre"),
    D("eva", "neutre", "Stabsarzt. Dites-leur ce que vous m'avez dit ce matin."),
    D("brenner", "neutre", "(étouffé par le masque) La peste de Haut-Targ n'est pas finie. Elle est descendue des montagnes en juillet avec les réfugiés, elle a suivi les routes de la côte, et elle est entrée dans la Marche de Romen quinze jours avant nous. Les villages que nous allons traverser l'ont déjà eue, ou l'ont encore. Nous n'avançons pas devant elle. Nous avançons dedans."),
    D("brenner", "neutre", "Forme pulmonaire, la même qu'en juin. Deux à trois mètres, par la toux. Un homme qui dort une nuit dans une maison où quelqu'un est mort l'avant-veille a une chance sur deux. Pour cette forme-là, il me reste du sulfonamide pour cent soixante hommes, et il faut le donner le premier jour, avant de savoir qu'on est malade."),
    D("brenner", "neutre", "Je n'ai rien d'autre à vous donner que le masque. C'est du papier et du charbon dans une boîte de tôle. Ça n'arrête ni une balle, ni l'eau d'un puits, ni les puces. Ça arrête les gouttelettes, et seulement tant que le filtre est bon."),
    V("L'intendant", "Il reste quatre cent dix masques en réserve, Frau Direktorin. Les filtres que les hommes portent ont quatre mois. Ils sont donnés pour cent heures de port continu. Nous en sommes très au-delà."),
    D("eva", "neutre", "Les filtres neufs aux pionniers, aux fossoyeurs et au service du Stabsarzt. Les autres garderont les leurs. L'ordre du 16 juin tient jusqu'à Romen : masque hors des cantonnements allemands, masque dans les villages, masque sur la route."),
    D("brenner", "neutre", "Il faudrait aussi qu'ils cessent de le relever pour fumer. J'ai noté quatorze hommes cette semaine. Je les note, je ne les dénonce pas. Dites-leur que c'est pour ça qu'ils sont encore vivants, pas parce que la mort n'est pas passée à côté d'eux."),
    SORT("brenner"),
    N("Elle pose un crayon sur la carte. Une plaine, entre deux collines, à trente kilomètres de la capitale de Romen. Des bornes de pierre plantées en ligne, qui marquent l'ancienne frontière des légions."),
    D("eva", "neutre", "La plaine des Bornes. Marcian veut nous y attendre, parce que c'est la dernière plaine avant la ville blanche et la seule où il peut déployer toutes ses légions. Je veux qu'il nous y attende. Il faut seulement qu'il nous attende au mauvais endroit."),
    D("eva", "neutre", "Gaspard de Moreuil écrit à Romen depuis Valcourt. Nous le savons. Je lui ai laissé lire, la semaine dernière, une lettre de moi au Gouverneur de Calden où je me plains de manquer d'essence, et où je dis que j'attaquerai par le nord de la plaine, sur la route, avec les chars, avant que les réservoirs ne soient vides."),
    D("karl", "neutre", "(étouffé par le masque) Et c'est faux."),
    D("eva", "neutre", "C'est à moitié vrai. C'est pour ça qu'il le croira. Marcian mettra ses meilleures légions et ses pièges au nord, sur la route. J'attaquerai par le sud, par les collines, là où ses éclaireurs ne nous ont jamais vus : depuis un mois, Brauer survole les collines chaque matin, et ils se cachent dès qu'ils l'entendent."),
    N("Brauer sourit sous son masque. On le voit aux yeux, derrière les verres."),
    D("eva", "neutre", e => "Reste une question. Il faut que quelque chose tienne le centre pendant que mes chars font le tour par le sud. Quelque chose que Marcian prendra pour le gros de notre armée. " + majV(e) + ", votre armée est la plus grande que nous ayons."),
    P("Elle va lui demander de servir d'appât. Devant tous les officiers de la Kampfgruppe. Elle va le lui demander pour qu'elle puisse dire oui."),
    D("alexandra", "neutre", e => "Je sais ce que vous me demandez, Frau Direktorin. " + Appel(e) + " ?"),
    CHOIX([
      { t: "« L'armée du nord au centre. C'est elle qui doit tenir, et elle tiendra. »", tag: "Au centre", effets: { fn: et(m(2), e => { K(e).bornes = "centre"; }) }, suite: [
        A("neutre", "L'armée du nord au centre. Elle tiendra. Elle a tenu au Loup, à Haut-Targ, à Valcourt. Il lui faudra des mitrailleuses de la Kampfgruppe, des obusiers en appui direct, et Brauer au-dessus d'elle dès l'aube."),
        D("eva", "neutre", "Vous aurez douze MG42 et six obusiers. Et Brauer."),
        D("alexandra", "neutre", "Et moi au premier rang. Sinon, ils ne tiendront pas.")
      ] },
      { t: e => "« L'armée du nord à gauche, " + (targOk(e) ? "avec les cavaliers targaiens" : "avec les montagnards de la Haute-Valdris") + ". C'est elle qui fera le tour par les collines, avec vos chars. »", tag: "Avec les chars", si: e => e.traits.lucidite >= 13 || ["cavaliers", "copie", "pendu"].includes(K(e).targ), effets: { fn: et(m(1), r(2), e => { K(e).bornes = "aile"; }), alexandra: 1 }, suite: [
        A("neutre", e => "Non. L'armée du nord avec vos chars, dans les collines. " + (targOk(e) ? "Les cavaliers targaiens devant" : "Les montagnards de la Haute-Valdris devant") + ", en éclaireurs : ils connaissent les pentes, et les Romens ne les attendent pas de ce côté. Au centre, mettez les Hilfswillige de Calden et d'Ostrelle, sous des officiers allemands. Moins nombreux, mais Marcian ne fera pas la différence avec des jumelles."),
        D("eva", "neutre", e => rd(e, "Les Caldenais et les Ostrellois au centre. Sans leur reine.")),
        A("neutre", "Ils ont tenu les rues de Valcourt pour elle. Ils tiendront une plaine pour une terre."),
        N("La Direktorin la regarde longtemps. Puis elle prend le crayon et déplace deux cubes sur la carte."),
        D("eva", "neutre", "Bien. C'est mieux. C'est moins propre et c'est mieux.")
      ] },
      { t: "« En réserve, derrière la Kampfgruppe. On ne met pas la seule armée d'Argoos en première ligne. »", tag: "En réserve", effets: { fn: et(m(-1), r(-2), e => { K(e).bornes = "reserve"; }), alexandra: -2 }, suite: [
        A("neutre", "En réserve. Si elle se brise au centre, toutes les armées d'Argoos rentreront chez elles. On ne peut pas se le permettre."),
        D("alexandra", "neutre", "En réserve. Pendant que les autres meurent pour des terres que je distribuerai ensuite."),
        D("eva", "neutre", "Le Hauptmann a raison sur le risque. Elle a tort sur le prix. Bien. Les Caldenais au centre. L'armée du nord en réserve."),
        N("Après le conseil, Alexandra sort sans attendre Adelheid.")
      ] }
    ]),
    D("eva", "neutre", "Une dernière chose. Dans chaque village que nous prendrons d'ici aux Bornes, je veux un obusier sur la place. Chargé, pointé sur les rues. Marcian aime les embuscades dans les villages. Je veux qu'il sache qu'une embuscade dans un village coûte le village."),
    D("eva", "neutre", "Le 2 octobre. Vous avez dix-huit jours."),
    SORT("eva"), SORT("alexandra"),
    ALLER("c15r_telepherique")
  ]);

  LC.scene("c15r_telepherique", { acte: 81, titre: "Les Cabines", lieu: "telepherique", nomLieu: "Le col de la frontière, l'aube du 19 septembre", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N("Le poste du col ne répond plus à la radio le 19 septembre, à quatre heures du matin. Adelheid y arrive à sept heures avec deux camions de la colonne. Il fait jour. Il n'y a pas de fumée. La porte de la maison de douane est ouverte."),
    N("Les quatorze hommes du poste sont morts. Douze dans la maison, la plupart dans leur lit. Deux dehors, près du mât. On les a tués à l'arme blanche, très vite. Le lieutenant est devant le poêle, à genoux, la tête sur la table, le pistolet encore dans la main. Il a tiré deux fois."),
    N("À côté de lui, couché, il y a un chien du pays, gris, avec une oreille déchirée. Il ne bouge pas quand Adelheid entre. Il la regarde. Il grogne, très bas, sans montrer les dents. Il ne laisse personne toucher le lieutenant."),
    P("Bismarck. Hund, sur le registre."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "(étouffé par le masque) Venez voir. Là-bas, sur la falaise de l'autre côté de la gorge. Avec les jumelles."),
    N("De l'autre côté de la gorge, à cinq cents mètres, au sommet de la falaise, il y a une construction de pierre et de bronze, adossée à l'aqueduc de Romen. Un câble part de là. Deux câbles. Ils traversent la gorge au-dessus du vide, et ils arrivent de ce côté-ci, à un pylône de bois planté dans les rochers, à deux cents mètres derrière le poste. Sur les câbles, deux cabines de bronze, grandes comme des chariots."),
    D("karl", "neutre", "Ils prennent l'eau de l'aqueduc, la font tomber dans une roue, et la roue tire le câble. Un téléphérique hydraulique. Ils ont fait passer soixante hommes cette nuit, par la gorge, en dix voyages, sans un bruit, au-dessus de nos têtes. Personne ne regardait en l'air. Pourquoi est-ce qu'on aurait regardé en l'air ?"),
    D("karl", "neutre", "C'est l'ingénierie de Romen. Les aqueducs, les ponts, les machines. Ils ont deux cents ans de retard sur nous et mille ans d'avance sur tout le reste du continent. Je l'admire. Je vais le faire sauter."),
    N("Au moment où il le dit, la roue, de l'autre côté, se met à tourner. Les deux cabines bougent sur les câbles. Elles arrivent vers eux."),
    EFFET("alarme"),
    N("Il y a des hommes dedans. Vingt par cabine, peut-être plus, serrés, avec des boucliers rectangulaires et des casques à crête. Elles traversent la gorge à la vitesse d'un cheval au trot. Dans trois minutes, elles seront au pylône."),
    CHOIX([
      { t: "Tirer sur les cabines avec la MG du camion, au-dessus de la gorge.", tag: "Les cabines", effets: { fn: et(m(1), e => { K(e).cabines = "tir"; }) }, suite: [
        A("neutre", "MG! Auf die Kabinen!"),
        EFFET("rafale"),
        N("Le mitrailleur du premier camion tire sur la première cabine à quatre cents mètres. Les balles passent à travers le bronze mince comme à travers du carton. La cabine continue d'avancer, sur le câble, avec dedans quelque chose qui ne bouge plus. Elle arrive au pylône pleine de morts."),
        N("La deuxième cabine s'arrête au milieu de la gorge. De l'autre côté, on a bloqué la roue. Elle reste suspendue au-dessus de trois cents mètres de vide, avec vingt hommes dedans. Ils ne peuvent ni avancer, ni reculer. Le mitrailleur regarde Adelheid."),
        CHOIX([
          { t: "« Weiter. »", tag: "Continuer", effets: { fn: m(1) }, suite: [
            EFFET("rafale"),
            N("La cabine se balance sur son câble, longtemps, après que le tir s'est arrêté.")
          ] },
          { t: "« Halt. Ils ne peuvent plus rien. »", tag: "Arrêter", effets: { fn: r(1) }, suite: [
            N("Le mitrailleur arrête. La cabine reste suspendue toute la journée. Le soir, de l'autre côté, on fait tourner la roue à l'envers. Elle repart vers Romen, lentement. On ne saura jamais combien de ceux qui étaient dedans ont tenu jusqu'au bout.")
          ] }
        ])
      ] },
      { t: "Faire sauter le pylône de ce côté-ci, tout de suite, avec les charges de Karl.", tag: "Le pylône", effets: { fn: et(m(1), e => { K(e).cabines = "pylone"; }) }, suite: [
        A("neutre", "Karl. Le pylône. Tout de suite."),
        N("Karl court avec deux pionniers. Ils arrivent au pied du pylône quand les cabines sont à cent mètres. On les voit fixer les charges, dérouler un cordon. Ils redescendent en courant. La première cabine arrive au-dessus d'eux."),
        EFFET("explosion"), EFFET("secousse"),
        N("Le pylône se couche dans les rochers, lentement, avec ses câbles. Les deux cabines tombent avec lui dans la gorge. On n'entend pas le bruit qu'elles font en bas. La gorge est trop profonde."),
        EFFET("chute"),
        D("karl", "neutre", "(étouffé, haletant) Je l'admirais vraiment."),
        EFFETS({ fn: perte(1) })
      ] },
      { t: "Laisser arriver les cabines, et les attendre au pylône avec la colonne.", tag: "Les attendre", effets: { fn: e => { K(e).cabines = "attendre"; } }, suite: [
        A("neutre", "On les laisse arriver. Au pylône. La colonne en demi-cercle, à vingt mètres. Ils sortiront par une seule porte. Feu à mon ordre."),
        N("Les cabines arrivent au pylône. Elles s'arrêtent avec un choc sourd. La porte de la première s'ouvre. Les légionnaires sortent un par un, en baissant la tête sous le linteau, le bouclier devant. Ils voient la colonne. Ils ne s'arrêtent pas. Ils chargent."),
        EFFET("rafale"), EFFET("cri"),
        N("La deuxième cabine s'ouvre en même temps. Les légionnaires de la deuxième sautent du côté opposé, sur les rochers, et prennent la colonne de flanc. Ils sont à quinze mètres. Un légionnaire arrive sur Adelheid, le glaive en avant. Elle tire. Il tombe sur elle. Elle se retrouve à terre, sous lui, avec son glaive à dix centimètres de sa gorge, et le bouclier de bronze sur la poitrine."),
        EFFET("epee"),
        N("Un des pionniers de Karl le tire par la crête du casque et l'achève. Adelheid se relève. Elle a le sang du légionnaire sur les verres de son masque. Elle ne voit plus rien. Elle l'enlève. Elle respire l'air de la montagne, avec le masque à la main, pendant trois secondes. Puis elle le remet."),
        EFFETS({ fn: et(perte(5), m(-1), e => { K(e).glaive = true; }) })
      ] }
    ], { minuteur: 10 }),
    N("Le soir, Brauer passe au-dessus de la station de l'autre côté de la gorge et y lâche sa bombe de deux cent cinquante kilos. La roue, la station et quarante mètres d'aqueduc partent dans la gorge. En aval, à Romen, l'eau d'un quartier de la ville blanche s'arrête."),
    EFFET("avion:bombe"),
    EFFETS({ fn: perte(14) }),
    EFFETS({ fn: mort("lieutenantCol", "Le lieutenant du poste du col") }),
    N("On enterre les quatorze hommes du poste derrière la maison de douane, dans la terre gelée du matin. Le chien suit le corps du lieutenant jusqu'à la fosse. Quand on la referme, il se couche dessus."),
    CHOIX([
      { t: "Prendre le chien.", tag: "Le chien", effets: { fn: e => { K(e).bismarck = "adel"; } }, suite: [
        N("Adelheid s'accroupit à côté de la fosse. Elle ne le touche pas. Elle attend. Au bout de vingt minutes, le chien se lève, la renifle, renifle son masque, et la suit jusqu'au camion. Il monte à l'arrière, entre deux caisses de munitions, et il se couche. Il ne regarde pas en arrière."),
        D("karl", "neutre", "(étouffé) Il s'appelle comment, sur votre registre à vous ?"),
        A("neutre", "Sur le mien, il n'y a pas de registre.")
      ] },
      { t: "Le laisser au poste, avec la nouvelle garnison.", tag: "Le laisser", effets: { fn: e => { K(e).bismarck = "poste"; } }, suite: [
        N("La nouvelle garnison arrive le soir. Vingt hommes, avec un adjudant. Le chien ne quitte pas la tombe. L'adjudant dit qu'il le nourrira. Sur le registre du poste, il l'inscrit sous le nom de Hund. Il demande aux hommes comment ils l'appellent. Ils disent Bismarck. Il l'écrit en dessous, entre parenthèses.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c15r_marche_brulee")
  ]);

  LC.scene("c15r_marche_brulee", { acte: 81, titre: "La Terre brûlée", lieu: "marche-brulee", nomLieu: "La Marche de Romen, le 26 septembre", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N("La Marche de Romen est un pays de blé et de vignes, irrigué par des canaux de pierre qui partent des aqueducs. C'était. Marcian a tout brûlé sur soixante kilomètres de profondeur. Les blés sur pied, les granges, les pressoirs. Il a fait ouvrir les canaux dans les champs, pour noyer ce qui ne brûlait pas, puis il a fait casser les aqueducs, pour qu'on ne puisse pas les refermer."),
    N("Les paysans de la Marche sont partis vers la ville blanche avec leurs bêtes. Ceux qui ne voulaient pas partir ont été pendus à leurs portes par les légions, pour l'exemple. On en voit dans presque tous les villages. Ils portent un écriteau : « Il voulait nourrir l'ennemi »."),
    N("L'armée avance dans la cendre. Les camions soulèvent une poussière grise qui colle aux verres des masques et qu'il faut essuyer toutes les dix minutes, avec un chiffon qu'on finit par ne plus laver. Les chevaux toussent. Les hommes parlent peu : parler dans un masque fatigue, et au bout de trois semaines on n'a plus rien à dire qui vaille l'effort."),
    N("Les réfugiés de la Marche ne sont pas tous arrivés à la ville blanche. Il y en a le long de la route, dans les fossés, par familles, depuis deux ou trois semaines. On ne les enterre pas : il y en a trop, et Brenner interdit qu'on les touche. La colonne passe à côté au pas des camions. Les chiens, eux, ne passent pas à côté, et le quatrième jour la Direktorin fait tirer sur les chiens."),
    N("Tous les puits ont été comblés avec des carcasses. Le 23, une section de la 2e compagnie boit à un ruisseau en aval d'un village, malgré la consigne. Quatre jours plus tard, il en reste onze sur vingt-deux, et Brenner met les onze dans une tente à part, à deux cents mètres du camp, avec un fanion jaune sur un piquet. Le soir, on boit de l'eau de pluie recueillie dans des bâches et bouillie vingt minutes. Elle a le goût de la bâche."),
    N("Et les villages ne sont pas vides."),
    EFFET("explosion"),
    N(e => tgx(e, "Le 24, à Castel-Aure, un détachement d'Ostrellois entre dans l'église du village pour y passer la nuit. Sous le dallage du chœur, il y avait douze barils de poudre et une mèche lente reliée à la porte. Quarante et un morts. Le 25, à Vigne-Haute, c'est un puits. Le 26 au matin, une grange, avec des Targaiens dedans.")),
    EFFET("radio"),
    V("La Direktorin Achenhaus", "Stein. Marcian piège les villages parce qu'il sait que nous dormons dedans. J'ai donné un ordre. Je ne le répéterai pas. Chaque village est soit fouillé, soit rasé, avant que quiconque y entre. Vous choisissez comment pour votre secteur. Je veux zéro mort de ce type à partir de demain."),
    N("Le village suivant, sur la route du groupement Sud, s'appelle Saint-Rémi-des-Bornes. Quarante maisons, une église romane, une place avec une fontaine sèche. Vide. Trop propre. Les portes sont fermées. Une seule, celle de la boulangerie, est ouverte. Il y a du pain sur le comptoir."),
    CHOIX([
      { t: "Le raser à l'obusier avant d'entrer. Toutes les maisons, une par une.", tag: "Raser", effets: { traits: { discipline: 0.5 }, fn: et(m(2), e => { K(e).village = "rase"; }) }, suite: [
        A("neutre", "Obusiers. Toutes les maisons. L'église en dernier."),
        EFFET("explosion"), EFFET("secousse"),
        N("Il faut quatre-vingt-deux obus. Trois des maisons explosent beaucoup plus fort que les autres, et l'église aussi, avec une gerbe de flammes qui monte à trente mètres. Dans les ruines de la boulangerie, on trouve une famille : un homme, une femme, une fille de douze ans, cachés dans le fournil. Ils étaient restés. Ils n'avaient rien à voir avec la poudre."),
        N("Le soir, Adelheid se fait apporter le pain qui était sur le comptoir. Il est intact. Elle le regarde un long moment. Elle ne le mange pas.")
      ] },
      { t: "Le faire fouiller par la colonne. Maison par maison, sous les dallages, dans les caves.", tag: "La colonne", effets: { fn: et(r(1), e => { K(e).village = "colonne"; }) }, suite: [
        A("neutre", "La colonne fouille. Maison par maison, par équipes de quatre. Sous les dallages, dans les caves, dans les puits, dans les fours. Personne n'allume rien, personne ne touche aux portes avec les mains : on les ouvre à la corde, de loin."),
        N("Il faut sept heures. On trouve des barils dans quatre maisons et sous l'autel. Les pionniers les désamorcent un par un. Dans la boulangerie, il y a une famille cachée dans le fournil : un homme, une femme, une fille de douze ans. Ils étaient restés. Ils sont vivants."),
        SI(ludoLa, [
          N("À la sixième heure, dans la cave de la dernière maison, Ludovic soulève une trappe de bois. Sous la trappe, il y a un fil. Il le voit au moment où il lève la trappe. Il a le temps de crier « Raus! » à ses trois camarades, qui sont dans l'escalier. Il n'a pas le temps de sortir."),
          EFFET("explosion"), EFFET("mort"),
          N("Les trois autres sont projetés dans l'escalier, brûlés, sonnés, vivants. Ludovic n'est pas retrouvé entier. Dans la poche de sa vareuse, qu'on retrouve dans les décombres, il y a une lettre de sa femme, arrivée avec le convoi du 3 septembre, et une photographie. Un bébé de six mois, dans une robe de baptême trop grande, sur les genoux d'une jeune femme qui ne sourit pas à l'objectif. Il ne l'a jamais vu."),
          EFFETS({ fn: et(perte(1), mort("ludovicMort15", "Ludovic")) }),
          ENTRE("karl", "neutre"),
          N("Karl prend la photographie et la regarde longtemps, sans retirer son masque. Puis il la met dans sa propre poche."),
          D("karl", "neutre", "(très bas) J'écrirai à sa femme. Moi. Je lui dirai qu'il a sauvé trois hommes. C'est vrai. C'est le genre de chose qui est vrai et qui ne sert à rien."),
          SORT("karl")
        ], [
          N("À la sixième heure, dans la cave de la dernière maison, un caporal de la colonne soulève une trappe. Il voit le fil. Il crie. Il est tué, et deux autres sont blessés."),
          EFFETS({ fn: et(perte(1), e => { K(e).morts.push("Un caporal de la colonne, à Saint-Rémi"); }) })
        ])
      ] },
      { t: "Le faire fouiller par un régiment d'auxiliaires.", tag: "Les auxiliaires", effets: { fn: et(m(1), r(-2), perteA(34), e => { K(e).village = "auxiliaires"; }), alexandra: -1 }, suite: [
        A("neutre", "Un régiment d'Ostrellois fouille. Ils sont payés pour ça. Les pionniers les encadrent, de loin."),
        N("Les Ostrellois entrent dans Saint-Rémi à midi, sans enthousiasme. Ils fouillent. Ils trouvent les barils de trois maisons. Ils ne trouvent pas ceux de l'église. Trente-quatre morts."),
        N("Le soir, un officier ostrellois vient voir Adelheid. Il ne dit rien. Il pose sur sa table le casque cabossé d'un de ses hommes. Puis il sort. Le lendemain, la Direktorin dit : « Trente-quatre auxiliaires. C'est dans l'ordre. » Alexandra ne dit rien du tout.")
      ] }
    ]),
    N("Le 30 septembre, l'armée arrive au bord de la plaine des Bornes. Il ne pleut pas. Il n'a pas plu depuis quatre jours. La plaine est jaune, plate, avec des bornes de pierre plantées tous les mille pas, et au fond, à l'horizon, sur une colline, une ligne blanche. La ville blanche. Romen."),
    N("Entre l'armée et la ville, sur la plaine, il y a des tentes. Des dizaines de milliers de tentes. Des fumées de cuisine qui montent droit dans l'air sans vent. Des enseignes qui brillent au soleil. Le bruit d'une armée de trois cent mille hommes arrive jusqu'au camp de la Colonie, à cinq kilomètres. C'est un bruit de ville, un bruit de mer."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "(étouffé par le masque) " + Appel(e) + ". Combien de temps, d'ici, jusqu'à ce qu'on soit à la ville blanche ?"),
    A("neutre", "Si tout se passe comme elle l'a prévu, trois jours."),
    D("alexandra", "neutre", "Et si ça ne se passe pas comme elle l'a prévu ?"),
    A("neutre", "Ça s'est toujours passé comme elle l'a prévu."),
    P("Six mois. Le Loup, Haut-Targ, Valcourt. Les Targaiens, Germie. Il reste cette plaine, et la ville au bout. Après, il n'y aura plus rien en face. Plus de Coalition. Plus de guerre. Ce qui viendra après, je n'arrive pas à me le représenter."),
    SORT("alexandra"),
    ALLER("c15r_veille_bornes")
  ]);
})();
