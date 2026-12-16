/* Chapitre XIII — acte 61 : l'usine de munitions (l'indépendance de la Colonie vis-à-vis de Berlin), le ballon d'observation,
   les ordres de la Direktorin pour Vermhen : rendre la collaboration plus attirante que la coalition que Romen prépare. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, reyon, etat, pays, reine, Reine, maj, ev, va, et, lichtLa } = LC.c13;

  LC.scene("c13r_usine", { acte: 61, titre: "L'Usine", lieu: "bureau-eva", nomLieu: "Le bureau de la Direktorin, le 23 juin au matin", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le 23, à sept heures, la Direktorin les reçoit de nouveau dans son bureau. Il y a cette fois un homme de plus, debout devant un plan punaisé sur les portraits du Leader : l'ingénieur en chef, un des hommes de Vahl qu'elle a gardés en novembre. Il a l'air de ne pas avoir dormi depuis."),
    ENTRE("eva", "neutre"), ENTRE("ingenieur", "neutre"), ENTRE("alexandra", "neutre"),
    D("eva", "neutre", "Onze millions de cartouches en quatre-vingt-dix jours, Stein. Quarante mille obus. Le portail en a fait passer deux millions et demi depuis Noël. Le reste, c'était le stock de quatre ans. Il n'y a plus de stock."),
    D("eva", "neutre", "Je n'enverrai pas plus d'hommes ici. J'en ai besoin à l'est, et je ne les prendrai pas là-bas pour une vallée. Et le jour où le portail se fermera six mois, ça arrive, demandez à l'ingénieur, je ne veux pas défendre la plaine à la baïonnette."),
    SI(e => d(e).b12 && d(e).b12.baionnette, [
      D("eva", "neutre", "Vous savez de quoi je parle. Vous l'avez fait, au troisième jour.")
    ]),
    D("ingenieur", "neutre", "Une cartoucherie, Oberleutnant. Le laiton, on l'aura avec le cuivre de Calden : les mines sont à nous depuis le 2 juin. Le plomb vient d'Ostrelle. Pour les amorces, il y a du cinabre à Valdris, donc du mercure. C'est la poudre qui pose problème."),
    D("ingenieur", "neutre", "Pour la poudre sans fumée, il faut de l'acide nitrique, donc du salpêtre, donc des écuries et des caves : on gratte les murs, comme au Moyen Âge, il n'y a pas d'autre moyen ici. Et pour les obus, il faut du TNT. Le TNT, c'est du toluène. Le toluène, c'est la fraction légère de votre pétrole, à Vermillon."),
    D("ingenieur", "neutre", "Cinquante mille cartouches par jour dans un an, si on commence en août. Les obus, dans deux ans."),
    D("eva", "neutre", "Une colonie qui ne fabrique pas ses cartouches n'est pas une colonie. C'est un poste avancé, qui attend le courrier."),
    D("eva", "neutre", "Où, Stein ? L'ingénieur a son avis. Je voudrais le vôtre avant."),
    CHOIX([
      { t: "« À Trières, près du portail et des ingénieurs. On ne met pas sa poudrière chez les autres. »", tag: "Trières", effets: { colonie: 2, fn: et(ev(1), e => { C(e).usine = "trieres"; }) }, suite: [
        A("neutre", e => "À Trières, Frau Direktorin. Près du portail, des ingénieurs, de la garnison. " + Reine(e) + " me pardonnera : on ne met pas sa poudrière chez les autres, même chez ses amis."),
        D("eva", "neutre", e => "Raisonnable. " + (roy(e) ? "Vermhen" : "Votre duché") + " fournira le toluène et le salpêtre. Vous aurez un quota. Il sera élevé."),
        D("ingenieur", "neutre", "C'était ma proposition, Frau Direktorin.")
      ] },
      { t: "« À Vermillon, près du gisement. Le toluène est là, et c'est l'endroit le plus loin de Romen. »", tag: "Vermillon", effets: { alexandra: 1, fn: e => { C(e).usine = "demande"; } }, suite: [
        A("neutre", "À Vermillon, Frau Direktorin, à côté du gisement. Le toluène est sur place. Et si Romen vient un jour, il viendra par le nord : Vermillon est ce que vous avez de plus loin de lui."),
        D("eva", "neutre", "Vous voulez l'usine chez vous. Pour la protéger, Stein, ou pour qu'elle vous protège ?"),
        SI(e => C(e).note >= 4 || C(e).eva >= 2, [
          N("Elle ne laisse pas à Adelheid le temps de répondre. Elle regarde Alexandra un moment, puis le plan."),
          D("eva", "neutre", "Je vous la donne. L'atelier de toluène et l'atelier de TNT au gisement, avec quarante de nos ouvriers. Les cartouches restent ici. Si un seul kilo de poudre sort de votre gisement sans mon tampon, je reprends l'usine, et le reste avec."),
          EFFETS({ colonie: 2, fn: et(va("prod", 1), e => { C(e).usine = "vermhen"; }) })
        ], [
          D("eva", "neutre", "Non. Pas encore. Je vous ai vue travailler, et j'ai vu votre élève. L'usine sera à Trières. Votre gisement fera le toluène, et il le fera vite."),
          N("L'ingénieur range son crayon dans sa poche de poitrine avec beaucoup de soin, pour ne pas avoir l'air d'avoir gagné."),
          EFFETS({ colonie: -2, fn: et(ev(-1), e => { C(e).usine = "trieres"; }) })
        ])
      ] },
      { t: "« Couper en deux : les cartouches à Trières, le toluène et le TNT au gisement. »", tag: "Partager", effets: { colonie: 2, traits: { lucidite: 0.5 }, fn: et(ev(1), va("prod", 1), e => { C(e).usine = "partage"; }) }, suite: [
        A("neutre", "Les deux, Frau Direktorin. Les cartouches ici, près du portail. Le toluène et le TNT au gisement : on ne transporte pas du toluène sur trois cents kilomètres de mauvaises routes si on peut transporter des caisses d'explosif fini."),
        D("eva", "neutre", "C'est ce que proposait l'ingénieur. Vous avez lu son rapport ?"),
        A("neutre", "Non."),
        D("eva", "neutre", "Alors c'est bien. Quand deux personnes qui ne se sont pas parlé arrivent au même endroit, c'est souvent que c'est le bon endroit. Ou qu'elles sont aussi bêtes l'une que l'autre. Je vais supposer la première chose.")
      ] }
    ]),
    SI(e => C(e).usine === "vermhen" || C(e).usine === "partage", [
      D("alexandra", "neutre", "Qui travaillera à l'atelier, au gisement ? Les vôtres, ou les miens ?"),
      D("eva", "neutre", e => "Ça, " + maj(e) + ", c'est à vous de me le proposer. Avant la Saint-Michel.")
    ]),
    SORT("ingenieur"),
    ALLER("c13r_ballon")
  ]);

  LC.scene("c13r_ballon", { acte: 61, titre: "Le Ballon", lieu: "ballon", nomLieu: "La Plaine-Haute, le 23 juin", tenue: "colonie", garde: "faible", presents: [] }, [
    N("L'après-midi, la Direktorin les emmène sur le plateau, à l'endroit où était le camp de la Plaine-Haute. Il en reste des cercles d'herbe jaune là où étaient les tentes, et une odeur de cheval qui ne partira qu'avec la pluie."),
    N("Au milieu du plateau, il y a un ballon. Un boudin gris argent de vingt-cinq mètres, avec trois lobes à l'arrière, qui tire doucement sur son câble comme un chien trop bien dressé. Il est arrivé en pièces par le portail en mai. L'hydrogène vient de la raffinerie."),
    ENTRE("eva", "neutre"), ENTRE("alexandra", "neutre"),
    ENTRE("observatrice", "neutre"),
    D("observatrice", "neutre", "Mille mètres de câble, Frau Direktorin. Par temps clair, on voit à quarante kilomètres. Aujourd'hui, on montera à six cents, à cause du vent d'ouest. La nacelle prend trois personnes, moi comprise."),
    D("eva", "neutre", e => "C'est le premier ballon de ce monde, " + maj(e) + ". Je voudrais qu'une souveraine d'ici y monte la première. Radio Trières en parlera ce soir. Les photographes sont là, vous les avez vus."),
    N("Il y a deux photographes, en effet, et un homme avec une caméra sur un trépied. Il filme déjà."),
    SI(e => e.traits.discipline >= 10, [
      D("alexandra", "neutre", "J'y vais.")
    ], [
      D("alexandra", "neutre", "Il… Ça tient comment ?"),
      D("observatrice", "neutre", "Très bien, Madame. Sauf la foudre. Il n'y a pas d'orage aujourd'hui."),
      D("alexandra", "neutre", "J'y vais.")
    ]),
    N("Il reste une place dans la nacelle. La Direktorin ne la demande pas. Elle s'est adossée à sa voiture et elle a sorti ses gants."),
    CHOIX([
      { t: "Monter avec Alexandra.", tag: "Monter", effets: { alexandra: 2, fn: e => { C(e).ballon = "alex"; C(e).glacis = e.traits.lucidite >= 12; } }, suite: [
        N("Le treuil se met à tourner avec un bruit de machine à coudre. Le sol s'en va d'un coup, sans secousse. À cent mètres, on entend encore les photographes. À trois cents, plus que le vent dans les cordages."),
        SI(e => e.traits.empathie >= 10 || e.traits.discipline < 10, [
          N("Alexandra s'accroche au bord de la nacelle à deux mains, livide. Puis, vers quatre cents mètres, elle se met à rire. Un rire de petite fille, aigu, qu'Adelheid ne lui avait plus entendu depuis des années.")
        ], [
          N("Alexandra a posé les mains sur le bord de la nacelle, à plat, et elle regarde en bas sans rien dire. Elle respire par le nez, lentement, comme Adelheid le lui a appris pour le tir.")
        ]),
        N("À six cents mètres, on voit tout. Trières, ses cheminées, le château d'eau. La ligne des puits, une rangée de petits derricks qui s'en va vers l'est. La ville basse, en noir, comme une tache d'encre au bord d'un buvard."),
        N("Au sud-ouest, la falaise blanche de Hohlstein. On distingue la place d'appel, les baraques, et une ligne mince qui part de la carrière vers le nord : la route en construction, avec des points qui bougent dessus."),
        N("Et partout ailleurs, des carrés noirs. Vingt, trente, plus. Des villages. Entre eux, le blé qui n'a pas été coupé, jaune, et des chemins que plus personne ne prend."),
        D("observatrice", "neutre", "Au nord, Madame, la ligne bleue, ce sont les montagnes. Derrière, c'est Romen. On ne voit pas Romen. On voit seulement les montagnes."),
        SI(e => e.traits.lucidite >= 12, [
          N("Alexandra regarde longtemps vers le nord. Puis elle se retourne vers les carrés noirs, et de nouveau vers le nord."),
          D("alexandra", "neutre", e => "Ce n'était pas seulement pour la Coalition, " + appel(e) + ". Si Romen descend un jour par ces montagnes, il n'aura rien à manger sur cent kilomètres. Pas un grenier. Pas un village où loger. Elle a fait un désert devant sa porte."),
          P("Je ne l'avais pas vu. Il fallait monter à six cents mètres, et avoir seize ans.")
        ], [
          D("alexandra", "neutre", "Ça fait combien de villages, tout ce noir ?"),
          D("observatrice", "neutre", "Sur le plateau, quarante-sept, Madame. C'est moi qui fais les relevés.")
        ]),
        N("Le vent pousse la nacelle. Le câble grince. Alexandra parle sans tourner la tête, assez bas pour que l'observatrice, à l'autre bout de la nacelle, fasse semblant de ne pas entendre."),
        D("alexandra", "neutre", "Hier soir. Si j'avais mal répondu. Elle aurait tiré ?"),
        CHOIX([
          { t: "« Oui. »", tag: "Oui", effets: { alexandra: 2, traits: { lucidite: 0.5 } }, suite: [
            A("neutre", "Oui."),
            D("alexandra", "neutre", "Je sais. Je voulais l'entendre de toi. Merci de ne pas avoir menti à six cents mètres de haut."),
            N("Elle se tait un moment.")
          ] },
          { t: "« Non. Elle voulait te faire peur. »", tag: "Rassurer", effets: { fn: e => { C(e).menti = true; } }, suite: [
            A("neutre", "Non. Elle voulait te faire peur, c'est tout. Elle fait ça avec tout le monde."),
            SI(e => e.traits.lucidite >= 12, [
              D("alexandra", "neutre", e => "Tu mens mal quand tu as le vertige, " + appel(e) + "."),
              EFFETS({ alexandra: -2 })
            ], [
              D("alexandra", "neutre", "Bon. Tant mieux."),
              N("Elle a l'air soulagée. Adelheid regarde les carrés noirs, en bas, pour ne pas la regarder, elle."),
              EFFETS({ alexandra: 1 })
            ])
          ] },
          { t: "« Je ne sais pas. »", tag: "Je ne sais pas", effets: { traits: { empathie: 0.5 } }, suite: [
            A("neutre", "Je ne sais pas."),
            D("alexandra", "neutre", "Si, tu sais. Mais tu ne veux pas le dire en premier. D'accord. Je le dis : elle aurait tiré."),
            A("neutre", "Oui.")
          ] }
        ]),
        N("En bas, le treuil se remet à tourner dans l'autre sens. On descend plus vite qu'on n'est monté. Les photographes attendent au pied du câble."),
        N("Quand Alexandra pose le pied dans l'herbe, la Direktorin vient jusqu'à la nacelle. Elle regarde Alexandra, puis le nord, puis de nouveau Alexandra, comme si elle venait de voir où elle avait regardé."),
        D("eva", "neutre", e => "Alors, " + maj(e) + " ?"),
        D("alexandra", "neutre", e => C(e).glacis ? "On voit très loin, Frau Direktorin. Jusqu'aux montagnes. Vous avez bien fait les choses." : "On voit très loin, Frau Direktorin.")
      ] },
      { t: "Rester en bas, avec la Direktorin.", tag: "Rester", effets: { colonie: 1, fn: et(ev(1), e => { C(e).ballon = "eva"; }) }, suite: [
        N("Le treuil se met à tourner. Le ballon monte d'un seul mouvement, sans secousse, avec Alexandra et l'observatrice dans la nacelle. Les photographes reculent pour le garder dans le cadre."),
        N("Adelheid va s'adosser à la voiture, à deux mètres de la Direktorin. Elles regardent monter le ballon, toutes les deux, la tête en arrière."),
        D("eva", "neutre", e => C(e).note >= 5 ? "La lettre pour votre père est partie ce matin, Stein. Il l'aura dans un mois, avec l'ouverture de juillet." : "Votre père m'a écrit, Stein. En avril. Il demandait si vous mangiez. Je lui ai répondu que vous mangiez. Il écrit bien, pour un fermier."),
        EFFETS({ famille: 3 }),
        SI(lichtLa, [
          D("eva", "neutre", "Et votre frère. Il a conduit un char contre des chevaliers, il a tenu le pré, et il ne s'est pas fait tuer. Je peux le prendre à l'école des officiers, ici, à l'automne. Il en sortirait Leutnant dans un an."),
          CHOIX([
            { t: "« Laissez-le au sud. On a besoin de lui là-bas. »", tag: "Le garder", effets: { fn: e => { C(e).lichtEcole = false; } }, suite: [
              A("neutre", "Laissez-le au sud, Frau Direktorin. Le char de Vermillon n'a qu'un équipage, et c'est le sien."),
              D("eva", "neutre", e => "Et " + reine(e) + " a seize ans, et lui pas beaucoup plus. Je ne suis pas aveugle, Stein. Je vous le laisse.")
            ] },
            { t: "« Prenez-le. Il sera mieux à l'école qu'au sud. »", tag: "L'école", effets: { famille: 2, fn: et(ev(1), e => { C(e).lichtEcole = true; }) }, suite: [
              A("neutre", "Prenez-le. Il sera mieux à l'école qu'au sud."),
              D("eva", "neutre", "Mieux pour lui, ou pour votre reine ? Ne répondez pas. Il partira en septembre."),
              P("Il me demandera pourquoi. Je lui dirai que c'est un ordre. Ce sera presque vrai.")
            ] }
          ])
        ]),
        D("eva", "neutre", e => "Un de vos seigneurs écrit à Romen, Stein. Le sire de Brécy. Ses lettres passent par un marchand de sel de Varenne, cousues dans la doublure des sacs. Je les lis depuis le mois de mai."),
        D("eva", "neutre", "Je ne l'ai pas fait arrêter. Je voulais voir ce que vous en feriez, et je voulais voir si vous le trouveriez seule. Vous ne l'avez pas trouvé. Maintenant, vous savez."),
        EFFETS({ fn: e => { C(e).brecy = true; } }),
        N("Elle sort une montre de la poche de sa veste, une montre d'homme, en argent, et l'ouvre. À l'intérieur du couvercle, il y a une photographie toute petite, découpée aux ciseaux pour entrer dans le rond. Adelheid ne voit que des cheveux blancs, mi-longs, et le bas d'un visage."),
        N("La Direktorin regarde l'heure, ou la photographie, assez longtemps pour que ce ne soit pas seulement l'heure. Puis elle referme le couvercle avec le pouce."),
        P("Sur tous les murs de son bureau, et dans sa poche. Elle le transporte avec elle jusque sous un ballon.")
      ] }
    ]),
    SORT("observatrice"),
    N("La Direktorin déplie une carte sur le capot de la voiture et la tient avec ses deux gants posés à plat aux coins."),
    D("eva", "neutre", "Écoutez-moi bien, toutes les deux. La Coalition n'existe plus. Il en viendra une autre."),
    D("eva", "neutre", "Romen n'a pas bougé cette année. Il a regardé. Il a compté nos chars, nos morts, et les leurs. Il a reçu les survivants de Valdris et le fils du roi de Calden. Dans un an, ou dans deux, il prendra la tête de tout ce qui nous déteste sur ce continent, et ça fait beaucoup de monde."),
    D("eva", "neutre", "Je prépare la prochaine guerre. Il faut être bête pour croire que celle-ci est finie. Lisez un livre d'histoire, Stein. N'importe lequel, ils racontent tous la même chose."),
    D("eva", "neutre", e => "Ce jour-là, chaque seigneur, chaque ville, chaque village d'ici devra choisir entre Romen et nous. Je veux que le choix soit facile. Calden, c'est ce qui arrive à ceux qui choisissent mal. " + pays(e) + ", ce sera ce qui arrive à ceux qui choisissent bien."),
    D("eva", "neutre", e => "Je veux qu'on envie " + reine(e) + " jusqu'à Romen. Des routes, du grain, de l'ordre, des écoles, de l'argent qui circule. Que la collaboration rapporte plus que la Coalition ne pourra jamais promettre. Vous ferez de votre pays une vitrine. Je viendrai voir à la Saint-Michel, ou j'enverrai quelqu'un."),
    D("eva", "neutre", "Et faites vite. J'aimerais en finir vite avec ce continent. J'ai des affaires plus importantes au Reich."),
    N("Elle replie la carte en quatre, dans les plis, sans se tromper de sens."),
    SI(e => C(e).ballon === "eva", [
      P("Plus importantes que soixante-dix mille morts et onze rois. Il n'y a qu'une chose au Reich qui pèse plus lourd que ça pour elle, et je viens de la voir dans le couvercle de sa montre.")
    ], [
      P("Plus importantes que soixante-dix mille morts et onze rois. Il n'y a qu'une chose au Reich qui pèse plus lourd que ça pour elle. Elle est sur trois murs de son bureau, du plancher au plafond.")
    ]),
    SORT("eva"),
    N(e => "Ils repartent le 24 au matin. Sur la route d'Ostrelle, les équipes de Hohlstein ont commencé à couper le blé. " + (C(e).prisonniers ? "Derrière les camions, à pied, encadrés par vingt soldats, marchent six cents prisonniers et leurs familles. Ils arriveront dix jours après eux." : "Ils ne s'arrêtent nulle part.")),
    SORT("alexandra"),
    ALLER("c13v_conseil")
  ]);
})();
