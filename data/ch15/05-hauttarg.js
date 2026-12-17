/* Chapitre XV — acte 77 : Haut-Targ. Le siège, l'artillerie dans la ville, la peste jetée dans les camps,
   les masques, la reddition de l'empereur des Targaiens et le registre lu à voix haute. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, roy, pays, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { capLa, ludoLa } = LC.c14;
  const { rd, K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;
  const majV = e => roy(e) ? "Votre Majesté" : "Votre Grâce";

  LC.scene("c15r_hauttarg", { acte: 77, titre: "Haut-Targ", lieu: "haut-targ", nomLieu: "Devant Haut-Targ, le 7 juin", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Haut-Targ est bâtie sur un rocher qui sort du plateau comme une dent. Trois cents mètres de falaise sur trois côtés. Sur le quatrième, une rampe en lacets, fermée par quatre portes l'une au-dessus de l'autre. En haut, des maisons de pierre grise collées les unes aux autres jusqu'au bord du vide, et au sommet, une forteresse ronde avec un toit de cuivre vert."),
    N("D'après les déserteurs, il y a vingt-cinq mille personnes là-dedans. Huit mille combattants. Le reste, ce sont les familles des tribus du sud, qui sont venues s'y enfermer avec leurs bêtes en apprenant que le Loup était tombé. Les citernes sont creusées dans le rocher. Elles sont pleines : c'est la fonte des neiges."),
    N("Le premier jour, la Direktorin fait le tour du rocher en voiture, avec ses jumelles et un topographe. Le soir même, elle fait monter les douze obusiers sur une butte au nord-est, à trois kilomètres, et deux canons de 88 qui sont arrivés de Trières par camion, sur une autre butte, au nord."),
    ENTRE("eva", "neutre"),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "On peut miner la rampe. Mes pionniers ont regardé : la roche est tendre en bas. Trois semaines de travail, et on fait sauter la première porte avec deux tonnes d'explosif."),
    D("eva", "neutre", "Trois semaines, c'est le 1er juillet. Le 1er juillet, Ferrand de Germie aura fini sa moisson et ses trente-cinq mille hommes seront libres de marcher. Je ne lui donne pas le 1er juillet."),
    D("eva", "neutre", "Nous ne prendrons pas Haut-Targ, Karl. Nous allons la rendre inhabitable. Ensuite, ce sont eux qui sortiront."),
    D("karl", "neutre", "Avec vingt-cinq mille personnes dedans."),
    D("eva", "neutre", "Avec vingt-cinq mille personnes dedans, oui. Pas dans les rues : il n'y a pas de rues, il y a des escaliers. Les obusiers tireront sur les toits, quartier par quartier, du bas vers le haut. Les 88 sur la forteresse. On ne prend pas une rue dans une ville pareille. On la rase, et on attend qu'ils montent plus haut. Il n'y a qu'un nombre limité de plus haut."),
    N("Le lendemain, à six heures, les obusiers commencent."),
    EFFET("explosion"), EFFET("secousse"),
    N("Le premier jour, ils tirent sur le quartier bas, celui qui est le plus près de la rampe. Les toits sont en pierres plates posées sur des poutres. Un obus de 105 traverse le toit, la poutre, le plancher, et éclate au rez-de-chaussée. À midi, il y a de la fumée sur tout le bas du rocher. Le soir, on entend des cris jusqu'au camp, quand le vent tourne."),
    N("Le deuxième jour, le quartier du milieu. Le troisième jour, les 88 tirent sur la forteresse. Le toit de cuivre se déchire comme une feuille de papier. Le quatrième jour, il pleut, et les obusiers continuent."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Mes hommes demandent si on va donner l'assaut. Ils veulent les tentes, les chevaux, les femmes. C'est ce qu'ils appellent une ville prise, " + appel(e) + ". Ils attendent ça depuis trois cents ans. Je leur ai dit d'attendre encore."),
    SI(e => e.traits.empathie >= 13, [
      D("alexandra", "neutre", "Dans le registre, il y a quarante pages. J'ai calculé hier soir : il y a plus de morts dans ce que j'ai noté que dans ce qu'il y a dans ce rocher. Et pourtant je n'arrive pas à regarder la fumée. C'est bête.")
    ], [
      D("alexandra", "neutre", "Dans le registre, il y a quarante pages. Je pensais que je serais contente. Je ne suis rien. Je compte les obus. Cent quarante-quatre par jour.")
    ]),
    SORT("eva"), SORT("karl"), SORT("alexandra"),
    ALLER("c15r_peste")
  ]);

  LC.scene("c15r_peste", { acte: 77, titre: "La Peste", lieu: "camp-peste", nomLieu: "Le camp des Ostrellois, le 16 juin", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le 13 juin, au matin, une machine de jet que les obusiers n'avaient pas trouvée tire depuis la forteresse. Pas une pierre. Un paquet enveloppé de toile, qui tombe dans le camp des Ostrellois, au milieu des tentes, et éclate en tombant. C'est un homme. Mort depuis plusieurs jours. Noir aux aisselles et à l'aine."),
    N("Il en tombe onze autres pendant la journée. Les Ostrellois les ramassent avec des fourches et les jettent dans un ravin. Le soir, la machine est détruite par les 88."),
    N("Le 15 juin, dans le camp des Ostrellois, trente-deux hommes ont de la fièvre. Le 16, cent dix. Ils toussent. Ils crachent du sang. Les premiers meurent en deux jours."),
    ENTRE("brenner", "neutre"),
    N("Le Stabsarzt Brenner est arrivé de Vermillon dans la nuit, dans un camion sanitaire, avec deux infirmiers et quatre caisses. Il a cinquante ans, des lunettes rondes, et il ne dort plus depuis qu'il a vu le premier malade. Il parle très vite, en allemand, et traduit lui-même quand il pense à le faire."),
    D("brenner", "neutre", "Pestis. Pest. La peste, la forme des poumons, la pire. Celle des aisselles, on peut en réchapper. Celle-là, non, presque jamais, sans traitement. Elle passe par la toux. D'homme à homme, à deux, trois mètres. Dans une tente de vingt hommes, en trois jours, ils l'ont tous."),
    D("brenner", "neutre", "Et ils la ramènent chez eux. Si un seul Ostrellois rentre en Ostrelle avec ça, en août, il y a une épidémie à Trières. Et si elle est à Trières, elle est chez nous."),
    ENTRE("eva", "neutre"),
    D("eva", "neutre", "Que proposez-vous, Stabsarzt ?"),
    D("brenner", "neutre", "Isoler le camp des Ostrellois. Personne n'entre, personne ne sort. Brûler les tentes des morts, les vêtements, la paille. Tuer les rats et les puces : poudre insecticide, j'en ai six caisses. Sulfonamide pour les malades des premiers jours : ça marche un peu, sur cette peste-là. Pas beaucoup."),
    D("brenner", "neutre", "Et les masques. Le filtre du masque à gaz arrête les gouttelettes. Tous les Allemands en ont un. Je veux que tous les Allemands le portent dès qu'ils approchent à moins de cinquante mètres d'un camp d'auxiliaires."),
    D("eva", "neutre", "Accordé. À compter de maintenant, masque obligatoire hors des cantonnements allemands. Ceux qui l'enlèvent passent devant le conseil de guerre."),
    N("Elle se tourne vers l'intendant de la Kampfgruppe."),
    D("eva", "neutre", "Combien avons-nous de masques en réserve ?"),
    V("L'intendant", "Mille deux cents, Frau Direktorin. Pour remplacer les masques perdus ou abîmés jusqu'à la fin de la campagne. Il n'y en aura pas d'autres avant le prochain convoi du portail, en septembre."),
    D("eva", "neutre", "Et le sulfonamide ?"),
    D("brenner", "neutre", "De quoi traiter quatre cents hommes. Peut-être cinq cents, à petites doses."),
    D("eva", "neutre", "Hauptmann. Les Hilfswillige sont votre secteur. Je vous écoute."),
    P("Mille deux cents masques et quatre cents traitements. Trente mille hommes. Elle veut savoir ce que je fais quand il n'y en a pas assez."),
    CHOIX([
      { t: "Les masques de réserve et le sulfonamide aux auxiliaires : la garde d'Alexandra, les médecins, les fossoyeurs, et les malades des premiers jours.", tag: "Aux auxiliaires", effets: { fn: et(r(2), m(-1), e => { K(e).masques = "auxiliaires"; }), alexandra: 2 }, suite: [
        A("neutre", "Les mille deux cents masques aux auxiliaires. D'abord à ceux qui touchent les malades : les barbiers, les aumôniers, les fossoyeurs. Puis à la garde d'Alexandra et à son état-major. Le sulfonamide, aux malades des deux premiers jours, quels qu'ils soient."),
        D("eva", "neutre", "Si un Allemand perd son masque en septembre, il n'en aura pas. Vous en êtes consciente."),
        A("neutre", "Oui. Et si les fossoyeurs meurent, il n'y a plus personne pour enterrer les morts, et les rats mangent les morts. Le docteur vous l'expliquera mieux que moi."),
        D("brenner", "neutre", "Elle a raison. Sur ce point-là, elle a raison."),
        D("eva", "neutre", "Bien. C'est votre décision. Je l'inscris comme telle.")
      ] },
      { t: "Garder la réserve pour les Allemands. Isoler les camps auxiliaires et laisser faire Brenner avec la poudre et le feu.", tag: "La réserve", effets: { fn: et(m(1), r(-1), e => { K(e).masques = "reserve"; }) }, suite: [
        A("neutre", "On garde la réserve. On a quatre mois de guerre devant nous, et le portail n'ouvrira pas avant septembre. Les camps auxiliaires sont isolés, on brûle, on poudre, on enterre. Le sulfonamide reste pour nos hommes, s'il y a des cas."),
        D("eva", "neutre", "Bien."),
        N("Elle ne dit rien d'autre. C'est la décision qu'elle aurait prise. Adelheid le sait parce qu'elle ne la commente pas.")
      ] },
      { t: "Un masque pour Alexandra et son état-major. Le reste en réserve. Le sulfonamide partagé, moitié-moitié.", tag: "Le partage", effets: { fn: et(m(1), r(1), e => { K(e).masques = "partage"; }) }, suite: [
        A("neutre", e => "Cinquante masques pour " + reine(e) + " et son état-major. S'ils tombent malades, l'armée n'a plus de tête. Le reste en réserve. Le sulfonamide, moitié pour nous, moitié pour les malades des premiers jours chez eux."),
        D("eva", "neutre", "Raisonnable. Je n'aime pas le mot, mais c'est raisonnable.")
      ] }
    ]),
    N("Le soir même, on distribue les masques. Les Allemands les sortent de leur boîte cylindrique, les ajustent, les sangles derrière la tête. En dix minutes, le camp change de visage. On ne voit plus que des yeux de verre ronds et des groins de caoutchouc gris, des hommes qui respirent comme des soufflets."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra reçoit le sien des mains d'Adelheid. Elle le tourne entre ses doigts, le renifle : il sent le caoutchouc neuf et le talc. Elle le met. Adelheid serre les sangles. Elle regarde Adelheid à travers les verres, longtemps."),
    D("alexandra", "neutre", "(la voix étouffée, déformée) On dirait des insectes. Vous tous. Je comprends pourquoi mes hommes ont peur de vous."),
    D("alexandra", "neutre", "Maintenant, ils vont avoir peur de moi aussi."),
    SORT("alexandra"), SORT("brenner"), SORT("eva"),
    ALLER("c15r_peste2")
  ]);

  LC.scene("c15r_peste2", { acte: 77, lieu: "camp-peste", nomLieu: "Le camp, du 17 au 26 juin", tenue: "colonie", garde: "faible", presents: [], masque: true }, [
    N(e => "La peste dure douze jours dans les camps. Brenner fait brûler le camp des Ostrellois, puis celui des seigneuries de l'est, puis une partie de celui des Caldenais. On creuse des fosses à la pelle mécanique de Karl, la seule pelle mécanique du continent. On y verse de la chaux vive. " + (K(e).masques === "auxiliaires" ? "Les fossoyeurs masqués travaillent jour et nuit. Il n'en meurt que quatre." : "Les fossoyeurs meurent les uns après les autres. On en prend d'autres parmi les prisonniers targaiens. Ceux-là meurent aussi.")),
    N(e => "Le 26 juin, on compte. " + (K(e).masques === "auxiliaires" ? "Mille neuf cents morts dans les troupes d'Argoos." : K(e).masques === "partage" ? "Deux mille six cents morts dans les troupes d'Argoos." : "Trois mille quatre cents morts dans les troupes d'Argoos.") + " Sept Allemands, dont deux infirmiers de Brenner, qui avaient retiré leur masque pour manger dans la tente des malades."),
    EFFETS({ fn: e => { const n = { auxiliaires: 1900, partage: 2600, reserve: 3400 }[K(e).masques]; perteA(n)(e); perte(7)(e); } }),
    SI(e => K(e).margrave === "alexandra", [
      N("Parmi les morts, il y a le fils aîné du régent d'Ostrelle, le chevalier de vingt-deux ans qu'il n'avait pas voulu donner. Le régent l'enterre lui-même, masqué, dans la fosse commune, parce que Brenner refuse qu'on fasse une tombe à part. Après, il vient voir Alexandra, et il s'assied devant elle sans un mot pendant une heure. Puis il repart."),
      EFFETS({ fn: e => { K(e).morts.push("Le fils aîné du régent d'Ostrelle"); } })
    ]),
    SI(ludoLa, [
      ENTRE("ludovic", "neutre"),
      N("Ludovic monte la garde à l'entrée du camp des Ostrellois, masqué, avec trois hommes de la colonne. Personne ne sort. C'est la consigne. Le troisième soir, un garçon de quinze ans, un page ostrellois, essaie de passer en courant. Ludovic le rattrape par le col, le ramène à l'intérieur, et revient s'asseoir à son poste. Il a les mains qui tremblent dans ses gants."),
      D("ludovic", "neutre", "(étouffé par le masque) Il voulait aller chercher de l'eau à la source. Pas déserter. De l'eau. Il dit que dans sa tente, ils ont plus d'eau depuis hier."),
      CHOIX([
        { t: "Faire porter de l'eau au camp par les camions, avec des hommes masqués.", tag: "L'eau", effets: { fn: r(1) }, suite: [
          A("neutre", "On leur porte de l'eau. Deux camions-citernes à l'entrée du camp, chaque matin. Les hommes masqués remplissent les tonneaux et repartent."),
          D("ludovic", "neutre", "Merci, mon capitaine."),
          N("Il dit « mon capitaine ». C'est la première fois. Il le dit sans y penser.")
        ] },
        { t: "La consigne reste la consigne.", tag: "La consigne", effets: { fn: m(1) }, suite: [
          A("neutre", "La consigne reste la consigne. Ils ont un puits dans le camp. Qu'ils le creusent plus profond."),
          D("ludovic", "neutre", "Jawohl."),
          N("Le lendemain, le puits du camp des Ostrellois est à sec. Le surlendemain, on leur apporte quand même de l'eau, parce que Brenner l'exige : les déshydratés meurent plus vite et contaminent plus.")
        ] }
      ]),
      SORT("ludovic")
    ]),
    SI(lichtSud, [
      ENTRE("licht", "neutre"),
      N("Licht a peint une tête de mort sur la tourelle de son char avec de la peinture blanche, puis il l'a effacée, parce qu'un sergent lui a dit que ça portait malheur. Il reste une tache grise mal recouverte. Il porte son masque relevé sur le front, comme une paire de lunettes, ce qui est interdit."),
      D("licht", "neutre", "Je sais, je sais. Dans le char, il n'y a que nous quatre. Et le moteur. Si la peste passe à travers un moteur Maybach, Hauptmann, alors elle mérite de me tuer."),
      A("neutre", "Remets-le, Licht."),
      N("Il le remet. Il fait une grimace derrière les verres. Personne ne la voit."),
      SORT("licht")
    ]),
    ALLER("c15r_reddition")
  ]);

  LC.scene("c15r_reddition", { acte: 77, titre: "Le Registre", lieu: "haut-targ", nomLieu: "Au pied de la rampe de Haut-Targ, le 27 juin", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N(e => rd(e, "Le 27 juin, au matin, après dix-neuf jours d'obus, la quatrième porte de la rampe s'ouvre. Un homme descend, seul, à pied, avec une branche de genévrier à la main. C'est un vieux. Il parle la langue d'Argoos avec un accent dur, et il dit que l'empereur des Targaiens veut parler à la reine qui commande l'armée du nord. Pas à l'Allemande. À la reine.")),
    ENTRE("eva", "neutre"),
    D("eva", "neutre", e => "Il veut parler à " + reine(e) + ". Il pense qu'il obtiendra plus d'une femme de son continent que d'une femme d'un autre monde. Il se trompe peut-être. Allez-y, toutes les deux. Je regarderai."),
    SORT("eva"),
    N("La rencontre a lieu au pied de la rampe, sur une aire de battage. Une table, trois tabourets. Alexandra, Adelheid, et derrière elles, à cinquante mètres, une section de la colonne, masquée. Derrière la section, à trois kilomètres, les obusiers, qui ne tirent plus."),
    ENTRE("alexandra", "neutre"),
    ENTRE("empTarg", "neutre"),
    N("L'empereur des Targaiens a quarante ans, une barbe teinte au henné, un manteau de feutre rouge brodé, et un bras en écharpe. Il s'assied sans qu'on l'en prie. Il regarde les masques. Il regarde longtemps celui d'Alexandra, puis il rit, un rire court et sans joie."),
    D("empTarg", "neutre", "On m'avait dit que la fille de Vermillon s'était donnée aux étrangers. On ne m'avait pas dit qu'ils lui avaient pris son visage."),
    N("Alexandra retire son masque. Elle n'a pas demandé à Adelheid. Elle le pose sur la table, entre eux, comme une chose qu'on dépose avant de parler sérieusement."),
    SI(e => K(e).blessure === "joue", [N("L'empereur voit la cicatrice rouge sur sa joue gauche, de la pommette à l'oreille. Il regarde le bras qu'il a en écharpe. Il ne dit rien.")]),
    D("empTarg", "neutre", "Voici ce que je propose. Mes guerriers sortent avec leurs armes et leurs chevaux. Six mille. Les familles sortent derrière eux. Nous rentrons sur nos plateaux et nous ne descendons plus vers le nord. Pas cet hiver, pas les suivants. Tu as ma parole."),
    D("alexandra", "neutre", "Ta parole."),
    N("Elle sort le registre de sa sacoche. Le cahier de toile, gonflé, avec ses quarante pages. Elle l'ouvre à la première."),
    D("alexandra", "neutre", "Fougerolles. L'année de mes treize ans. Le hameau pillé « par erreur », c'est ce que vos gens ont dit. Quatorze morts, dont le meunier et ses deux fils. Trois granges. Soixante moutons. Les femmes emmenées : cinq."),
    D("alexandra", "neutre", "Saint-Aubin. Le même mois. Deux paysans pendus « en représailles ». Contre quoi, personne ne l'a jamais su. Varlon, l'hiver suivant. Vingt-deux morts. L'église brûlée avec les gens dedans, parce qu'ils s'y étaient réfugiés. Je n'ai pas pu compter les femmes : il n'y avait plus personne pour me les dire."),
    P("Fougerolles. Saint-Aubin. C'était l'hiver où la Colonie les a installés dans le duché, sur leurs terres d'hiver, pour chasser les bandits. Karl avait fait les comptes. Personne n'avait demandé leur avis aux gens de Fougerolles."),
    N("Elle tourne la page. Elle continue. L'empereur l'écoute sans bouger. Au bout de la sixième page, il l'interrompt."),
    D("empTarg", "neutre", "Et combien de tes villages avons-nous laissés debout, parce que ton grand-père nous payait pour passer à côté ? Tu as un registre pour ça ?"),
    D("alexandra", "neutre", "Non."),
    D("empTarg", "neutre", "Alors ton registre est faux. Il ne compte que d'un côté. Comme tous les registres."),
    N("Alexandra referme le cahier. Elle regarde Adelheid. Ce n'est pas une question : c'est une façon de lui passer la main, comme on se passe une lanterne dans un escalier."),
    P("La Direktorin regarde. Elle a dit qu'elle regarderait."),
    CHOIX([
      { t: "« Les six mille cavaliers marchent avec l'armée du nord, sous Alexandra, jusqu'à Romen. Ses fils viennent à Trières. Le reste du peuple rentre. »", tag: "Les cavaliers", effets: { fn: et(m(1), r(2), col(6000), e => { K(e).targ = "cavaliers"; }) }, suite: [
        A("neutre", e => rd(e, "Voici les conditions de la Colonie. Les six mille cavaliers ne rentrent pas chez eux. Ils marchent avec l'armée du nord jusqu'à Romen, sous le commandement de sa reine. Vos fils partent pour Trières, comme otages. Les familles rentrent sur les plateaux. Si un seul cavalier déserte, un de vos fils meurt.")),
        D("empTarg", "neutre", "Sous elle ? Sous la chienne de Trières ?"),
        D("alexandra", "neutre", "Sous la chienne de Trières. Tu vas apprendre ce que ça fait, d'obéir à une chienne. Moi, je l'apprends depuis deux ans."),
        N("L'empereur reste silencieux longtemps. Puis il tend la main par-dessus la table, paume ouverte, à la manière de son peuple. Alexandra la regarde. Elle ne la prend pas. Elle pose seulement deux doigts dessus, et les retire."),
        D("empTarg", "neutre", "Six mille. Dans cinq jours."),
        SI(e => e.traits.lucidite >= 13, [
          N("En revenant, Alexandra dit à Adelheid : « Les six mille vont me détester jusqu'à ce qu'on soit devant Romen. Devant Romen, ils détesteront Romen plus que moi. Romen leur a promis l'or de Germie depuis vingt ans, et ne l'a jamais payé. Je vais m'en servir. »"),
          EFFETS({ fn: r(1) })
        ])
      ] },
      { t: "« Il est à vous, Alexandra. Vous avez le registre. »", tag: "À elle", effets: { fn: e => { K(e).targ = "alexandra"; } }, suite: [
        A("neutre", e => "La Colonie vous le confie, " + majV(e) + ". Vous avez le registre."),
        SI(e => e.traits.empathie >= 14, [
          N("Alexandra reste un long moment silencieuse. Puis elle reprend le registre et le pose devant l'empereur, ouvert à la première page."),
          D("alexandra", "neutre", "Tu vas le recopier. À la main, pendant que tes cavaliers marchent avec moi. Chaque page. Tu ajouteras ce que tu sais : les noms des tiens qui sont morts chez nous. Quand ce sera fini, il sera juste. Et alors tu rentreras chez toi."),
          D("empTarg", "neutre", "Et mes six mille ?"),
          D("alexandra", "neutre", "Ils marchent avec moi. Jusqu'à Romen."),
          EFFETS({ fn: et(r(3), col(6000), m(-1), e => { K(e).targ = "copie"; }), alexandra: 2 }),
          N("Le soir, la Direktorin dit seulement : « Une copie d'un registre. C'est un châtiment de bibliothécaire. » Elle ne dit pas si elle approuve.")
        ], [
          N("Alexandra reprend le registre. Elle le serre contre elle."),
          D("alexandra", "neutre", "Il sera pendu demain, au sommet de la rampe, là où son peuple pourra le voir. Ses six mille marcheront avec moi. Ceux qui refusent rentreront chez eux à pied, sans chevaux."),
          D("empTarg", "neutre", "Tu fais ce que ton grand-père a fait aux miens. Tu le sais ?"),
          D("alexandra", "neutre", "Oui. Mais moi, je l'écris."),
          EFFETS({ fn: et(r(2), col(4500), mort("targPendu", "L'empereur des Targaiens"), e => { K(e).targ = "pendu"; }) })
        ])
      ] },
      { t: "« Il sera remis à la Direktorin. »", tag: "À la Direktorin", effets: { fn: et(m(2), r(-1), e => { K(e).targ = "eva"; }), alexandra: -2 }, suite: [
        A("neutre", "La Colonie ne négocie pas. Vous serez remis à la Direktorin Achenhaus, qui décidera."),
        N("L'empereur se lève. Il regarde Alexandra, et c'est à elle qu'il parle."),
        D("empTarg", "neutre", "Tu vois ? Même ici, devant moi, elles ne te laissent pas décider. Tu tiens le registre. Elles tiennent la plume."),
        ENTRE("eva", "neutre"),
        N("La Direktorin décide en dix minutes. Les cavaliers sont désarmés et marchent sous escorte vers Trières, comme travailleurs. Six mille hommes valides, pour les mines et les routes. Les familles restent sur le plateau, sans les chevaux, qui sont donnés aux Caldenais. L'empereur est envoyé à Trières pour être jugé."),
        D("eva", "neutre", "Plus de travailleurs, moins de guerriers dans le sud. Et dans dix ans, un plateau vide. Ça prendra une génération. Mais on aura le temps."),
        SORT("eva")
      ] }
    ]),
    SORT("empTarg"),
    N("Le soir, à Haut-Targ, pour la première fois depuis dix-neuf jours, personne ne tire. On entend les chiens. Il y a des chiens partout dans la ville haute, qui hurlent, parce qu'il n'y a plus personne pour les nourrir."),
    D("alexandra", "neutre", e => "Mon grand-père y a perdu deux fils. Moi, j'ai un registre" + (K(e).blessure === "joue" ? ", et onze points sur la joue" : "") + ". On a gagné. Je pensais que ce serait différent."),
    SORT("alexandra"),
    ALLER("c15r_carte_targ")
  ]);

  LC.scene("c15r_carte_targ", { acte: 77, lieu: "poste-commandement", nomLieu: "Le poste de commandement, le 28 juin", tenue: "colonie", garde: "faible", presents: [] }, [
    ENTRE("eva", "neutre"),
    N("Sur la grande carte de la Direktorin, il y avait un cube rouge pour les Targaiens. Soixante mille. Elle le prend entre deux doigts, le retourne, et le pose dans la boîte, avec les autres cubes qui ne servent plus."),
    N("Il en reste trois sur la carte. Un petit, gris, pour Germie. Un grand, jaune, pour Romen. Et un plus grand encore, à côté, de toutes les couleurs, pour les coalisés. Au milieu, une épingle noire, toute seule : la Colonie."),
    D("eva", "neutre", e => "Soixante mille de moins. Ils ne les auraient pas tous eus en octobre. Peut-être quarante mille. Mais quarante mille cavaliers dans notre dos, pendant qu'on aurait été devant Romen, je n'en voulais pas. " + (K(e).targ === "cavaliers" || K(e).targ === "copie" || K(e).targ === "pendu" ? "Et maintenant, une partie de ces cavaliers est de notre côté. Les Romens vont les voir arriver sous la bannière de Vermillon. Ils vont réfléchir." : "Et six mille travailleurs de plus pour Trières.")),
    D("eva", "neutre", "Germie ensuite. Ferrand a fini sa moisson. Il a rassemblé ses trente-cinq mille à Valcourt. Les coalisés de Romen sont à la frontière, ils attendent les blés. Si on frappe Germie maintenant, Romen ne l'aidera pas. Il ne sait pas aider."),
    D("eva", "neutre", "Vous rentrez à Vermillon trois semaines, Hauptmann. Vos hommes ont besoin de dormir, vos chars de pièces, et l'armée d'Argoos a besoin de se recompter. Je vous veux à Valcourt le 1er août."),
    P(e => "Soixante mille rayés. Il reste trois cent quatre-vingt-cinq mille hommes contre nous. De notre côté, il y a " + nb(K(e).collabos) + " hommes dans l'armée du nord. Le chiffre ne baisse pas encore assez vite. Mais il baisse."),
    SORT("eva"),
    ALLER("c15r_ete")
  ]);
})();
