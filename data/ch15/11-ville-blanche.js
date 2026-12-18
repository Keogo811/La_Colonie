/* Chapitre XV — acte 83 : la ville blanche. Les aqueducs, Severan, l'assaut, le palais d'Aurèle. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, pays, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { ducLa, capLa, ludoLa } = LC.c14;
  const { rd, K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;
  const majV = e => roy(e) ? "Votre Majesté" : "Votre Grâce";
  const { targOk } = LC.c15;

  LC.scene("c15r_ville_blanche", { acte: 83, titre: "La Ville blanche", lieu: "ville-blanche", nomLieu: "Devant Romen, le 5 octobre", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N("Romen est blanche parce qu'elle est bâtie en calcaire. Les murs, les tours, les toits plats, les temples. Les remparts font onze kilomètres de tour, avec cent quarante tours carrées, et ils ont mille deux cents ans. Aucune armée ne les a jamais franchis. Les Romens le disent à tous ceux qui viennent les voir. On le dit encore aujourd'hui, en haut des tours, aux soldats qui regardent arriver les chars."),
    N("Dedans, il y a quatre cent mille habitants, cent mille réfugiés de la Marche, deux légions, soixante mille hommes de milice, et l'empereur Aurèle. L'eau arrive par quatre aqueducs, depuis les collines. Brauer en a coupé un au-dessus de la gorge du col. Les trois autres traversent la plaine sur des arches de vingt mètres."),
    N("Brenner monte sur le toit d'une ferme le premier soir, avec ses jumelles et son carnet. Il en redescend au bout d'une heure avec un chiffre : entre huit cents et mille deux cents morts par jour dans la ville depuis la fin septembre. Il compte les charrettes. Elles sortent par la porte d'Ostie à la nuit, par convois de dix ou douze, et vont vider dans les anciennes carrières, au nord-est. À partir du troisième jour, elles ne vont plus jusqu'aux carrières. Elles s'arrêtent à cent mètres de la porte, et elles reviennent vides."),
    N("Le 6 au matin, une poterne s'ouvre au pied de la tour des Muletiers et on fait sortir des gens. Trois ou quatre cents. Ils marchent mal ; quelques-uns sont portés par les autres. La poterne se referme derrière eux. Ils avancent vers les lignes de la Colonie jusqu'à ce qu'on tire des coups de semonce devant leurs pieds, et ils s'arrêtent là, dans les chaumes, à six cents mètres des tranchées. Romen a cessé de les nourrir et de les soigner, et Romen a préféré qu'ils meurent dehors."),
    ENTRE("brenner", "neutre"),
    D("brenner", "neutre", "(étouffé par le masque) Personne ne s'approche. Ni les nôtres, ni les auxiliaires, ni les Targaiens, ni les brancardiers. Et dites aux hommes pourquoi, en détail. Si on leur dit seulement non, il y en a toujours un qui y va avec une gourde."),
    P("Ils sont à six cents mètres. On les voit s'asseoir, un par un, et ne plus se relever. Entre eux et moi, il y a six cents mètres de chaumes et un masque de caoutchouc qui me scie les tempes depuis le 16 juin, qui sent la sueur de quatre mois, et que je ne retirerai pas."),
    SORT("brenner"),
    ENTRE("eva", "neutre"),
    N(e => "La Direktorin fait installer son poste de commandement dans une villa de la plaine, à deux kilomètres des murs, au milieu d'oliviers. " + (K(e).evaBlessee ? "Elle a le bras gauche en écharpe, ou pas, selon les jours. " : "") + "Elle tient sa montre ouverte dans la main droite pendant toute la réunion."),
    D("eva", "neutre", "Je ne donnerai pas l'assaut à onze kilomètres de murs. Je vais en choisir deux cents mètres et les ouvrir avec les obusiers. Ça prendra trois jours. Pendant ces trois jours, je veux qu'ils aient soif."),
    D("eva", "neutre", "Hauptmann. Les aqueducs sont dans votre secteur. Les pionniers de Karl sont prêts. Trois arches, trois charges. Je vous laisse dire quand."),
    P("Cinq cent mille personnes dans une ville sans eau, en octobre. Avec la peste qui est déjà dedans, d'après Brenner : les réfugiés de la Marche l'ont amenée. Elle ne me laisse pas dire si. Elle me laisse dire quand."),
    CHOIX([
      { t: "Maintenant. Les trois.", tag: "Maintenant", effets: { traits: { discipline: 0.5 }, fn: et(m(2), e => { K(e).aqueducs = "coupes"; }) }, suite: [
        A("neutre", "Maintenant. Les trois. Karl."),
        EFFET("explosion"), EFFET("secousse"),
        N("Les trois arches tombent dans l'après-midi, une par heure. L'eau continue de couler pendant un moment par les conduites coupées, et fait des cascades dans la plaine. Puis plus rien. Le deuxième jour, on voit des gens sur les remparts avec des seaux, qui descendent des cordes vers les fossés. Le troisième jour, il n'y a plus de cordes : on tire dessus depuis les lignes.")
      ] },
      { t: "Couper un aqueduc sur trois. Assez pour qu'ils aient peur, pas assez pour qu'ils meurent.", tag: "Un sur trois", effets: { fn: et(m(1), r(1), e => { K(e).aqueducs = "un"; }) }, suite: [
        A("neutre", "Un aqueduc. Le plus gros, celui du nord. Les deux autres restent intacts. Je veux qu'ils sachent que les autres peuvent tomber dans l'heure. Une ville qui a peur de la soif se rend plus vite qu'une ville qui a soif : une ville qui a soif n'a plus rien à perdre."),
        D("eva", "neutre", "C'est une théorie. Nous verrons si elle est juste."),
        EFFET("explosion")
      ] },
      { t: "Ne pas les couper. On aura besoin de cette ville vivante après.", tag: "Les garder", effets: { fn: et(m(-1), r(2), e => { K(e).aqueducs = "gardes"; }) }, suite: [
        A("neutre", "On ne les coupe pas. Dans un mois, cette ville sera à nous, avec cinq cent mille personnes dedans. Il faudra les faire boire. Ces aqueducs, il a fallu cent ans pour les construire. Nous ne saurons pas les refaire en cent ans."),
        D("eva", "neutre", "Vous pensez déjà à après. C'est une qualité. Ce n'est pas encore le moment."),
        N("Elle n'insiste pas. Elle referme sa montre.")
      ] }
    ]),
    SORT("eva"),
    ALLER("c15r_severan")
  ]);

  LC.scene("c15r_severan", { acte: 83, titre: "Le Légat", lieu: "ville-blanche", nomLieu: "Sous les murs de Romen, le 6 octobre, à la tombée du jour", tenue: "colonie", garde: "faible", presents: [], masque: true }, [
    N("Le 6 octobre, une porte s'ouvre dans le mur, une petite porte de service à côté de la grande porte d'Ostie. Un homme sort à pied, avec un drapeau blanc et une canne. Il boite. Il marche lentement, à travers les quatre cents mètres de terrain vide entre les murs et les lignes, sous les regards des deux armées."),
    ENTRE("legat", "neutre"),
    N("C'est Severan. Le Légat. Adelheid le reconnaît à sa façon de marcher, en tenant le genou gauche raide. Il a maigri. Sa toge de légat est propre, mais elle flotte sur lui."),
    D("legat", "neutre", "Hauptmann Stein. On m'a dit que c'était vous qui teniez ce secteur. J'ai demandé à venir. On me l'a accordé parce qu'on pense que vous m'écouterez. Je suis le seul à Romen qui vous connaisse un peu."),
    D("legat", "neutre", e => rd(e, "Message officiel de l'empereur Aurèle. L'empire de Romen accepte de discuter d'une trêve. Il reconnaîtra les annexions de la Colonie jusqu'à la Marche. Il paiera un tribut. En échange, la Colonie lève le siège. Et elle lui remet la reine qui commande l'armée du nord. Pour être jugée. Ce sont les termes. Je les ai lus. Je ne les ai pas écrits.")),
    N("Adelheid ne répond pas. Elle attend. Severan aussi attend. Puis il baisse la voix, et il parle en allemand, un allemand appris dans des livres, lent et correct."),
    D("legat", "neutre", "Maintenant, le message non officiel. Le mien. Marcian veut tenir jusqu'à l'hiver. Il croit que la peste et le froid feront ce que les légions n'ont pas fait. L'empereur le croit aussi. Moi, je ne le crois pas. J'ai vu votre plaine, l'an dernier. J'ai vu votre gisement. Je sais ce que vous êtes."),
    D("legat", "neutre", "La porte d'Ostie est gardée par la troisième cohorte de la milice. Son tribun est mon neveu. Après-demain, à l'aube, elle sera ouverte. Je demande la vie de ma famille : ma femme, mes deux filles, mon neveu. Et je demande que les archives du palais ne soient pas brûlées. Mille deux cents ans. C'est tout ce que je demande. Je ne demande rien pour moi."),
    P("Il ne demande rien pour lui parce qu'il sait qu'il n'y a rien à demander. Un homme qui trahit son empereur et son empire ne gouvernera rien, chez personne."),
    CHOIX([
      { t: "Accepter, et ne rien dire à la Direktorin avant l'aube.", tag: "Accepter", effets: { fn: et(m(-1), r(1), e => { K(e).severan = "accepte"; }) }, suite: [
        A("neutre", "J'accepte. Votre famille, et les archives. Je ne dirai rien avant l'aube. Ce sera ma parole, pas celle de la Colonie."),
        D("legat", "neutre", "Votre parole. C'est plus que ce qu'on m'a jamais proposé chez moi."),
        N("Il repart vers les murs, lentement, avec sa canne et son drapeau. Il ne se retourne pas.")
      ] },
      { t: "Accepter, et tout rapporter à la Direktorin dans l'heure.", tag: "Rapporter", effets: { fn: et(m(2), e => { K(e).severan = "rapporte"; }) }, suite: [
        A("neutre", "J'accepte. Votre famille. Les archives."),
        N("Une heure plus tard, Adelheid fait son rapport à la Direktorin, mot pour mot. La Direktorin écoute sans l'interrompre."),
        ENTRE("eva", "neutre"),
        D("eva", "neutre", "Bien. La porte d'Ostie, après-demain à l'aube. Je ferai l'assaut principal sur la brèche, comme prévu, et je mettrai une colonne devant la porte d'Ostie. Si elle s'ouvre, tant mieux. Si elle ne s'ouvre pas, c'était un piège et je n'aurai rien perdu."),
        D("eva", "neutre", "Et vous avez donné votre parole pour sa famille. Je la tiendrai. Pas pour lui. Pour vous. Je veux que les gens de ce continent apprennent que la parole de mes officiers se tient."),
        SORT("eva")
      ] },
      { t: "Refuser. Un homme qui livre une porte peut en livrer une autre.", tag: "Refuser", effets: { fn: et(m(1), e => { K(e).severan = "refuse"; }) }, suite: [
        A("neutre", "Non. Rentrez, Légat. Nous ouvrirons nos propres portes."),
        D("legat", "neutre", "Vous avez peut-être raison. Moi, j'ai été honnête trop longtemps, et voilà où j'en suis : à proposer la seule chose malhonnête que j'aie jamais faite, et à me la voir refuser."),
        N("Il repart. Le lendemain matin, on voit un homme pendu par les pieds au-dessus de la porte d'Ostie, avec un écriteau. On le reconnaît à sa toge. Quelqu'un, dans la ville, avait suivi la conversation avec une longue-vue, ou l'avait devinée. Ou bien l'empereur avait simplement décidé qu'un homme qui revenait vivant des lignes allemandes était un traître."),
        EFFETS({ fn: mort("severanMort", "Le Légat Severan") })
      ] }
    ]),
    SORT("legat"),
    ALLER("c15r_assaut")
  ]);

  LC.scene("c15r_assaut", { acte: 83, titre: "L'Assaut", lieu: "ville-blanche", nomLieu: "La brèche, le 8 octobre, sept heures", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N("Les obusiers tirent pendant deux jours sur deux cents mètres de rempart, au sud-est, entre la tour des Muletiers et la tour de la Louve. Mille deux cents ans de calcaire résistent quarante heures. À la quarante et unième, un pan de trente mètres s'écroule dans le fossé, avec un bruit qu'on entend jusqu'à la mer, d'après ce qu'on dira plus tard. La poussière blanche monte à cent mètres et retombe sur les deux armées pendant une heure."),
    EFFET("explosion"), EFFET("secousse"),
    SI(e => K(e).severan === "accepte" || K(e).severan === "rapporte", [
      N(e => "À six heures, la porte d'Ostie s'ouvre. Pas complètement. Un battant, sur deux mètres. On voit des hommes se battre dans l'ouverture : la troisième cohorte contre d'autres miliciens. " + (targOk(e) ? "Les cavaliers targaiens" : "Les lances d'Ostrelle") + " de l'armée du nord s'engouffrent dans l'ouverture avant qu'elle ne se referme."),
      EFFETS({ fn: m(1) })
    ]),
    N("À sept heures, l'assaut. Les chars passent les premiers sur les décombres de la brèche, en patinant sur les blocs. Derrière eux, la Kampfgruppe, puis l'armée du nord. Dans les rues derrière la brèche, Marcian a fait construire trois lignes de barricades, avec des arquebuses et des pots à feu à chaque fenêtre."),
    ENTRE("eva", "neutre"),
    N("La Direktorin entre dans Romen à pied, à sept heures vingt, derrière le deuxième char. Elle porte son masque. Elle a son Walther à la main, une carte pliée dans l'autre. Elle marche au milieu de la rue, à son pas, celui qu'elle prend dans les couloirs du Gouvernement. Les balles des arquebuses ricochent sur les pavés autour d'elle. Elle ne se baisse pas. Les officiers de son état-major se baissent, puis se relèvent, honteux, et marchent comme elle."),
    D("eva", "neutre", "(étouffé par le masque, sans s'arrêter) Une arquebuse à cette distance, c'est une loterie. Je n'ai jamais joué à la loterie. Ce n'est pas aujourd'hui que je vais gagner."),
    N("Un soldat de la Kampfgruppe, un garçon de dix-neuf ans couché derrière un tas de gravats, la regarde passer. Il se relève. Il la suit. Derrière lui, d'autres se relèvent."),
    SORT("eva"),
    ENTRE("alexandra", "neutre"),
    N("À neuf heures, Adelheid et Alexandra sont à la troisième barricade, sur la voie Sacrée, à huit cents mètres du palais. La voie Sacrée monte en ligne droite, dallée de blanc, bordée de statues d'empereurs. Au bout, en haut des marches, le palais d'Aurèle, avec ses colonnes et sa coupole de bronze."),
    N("Entre elles et le palais, il y a huit cents mètres de rue vide. Des statues. Des fenêtres. Et, au bout, des légionnaires qui se replient vers les marches en emportant leurs blessés."),
    D("alexandra", "neutre", e => "(étouffé) Il est là-haut. Aurèle. Il a un poteau qui m'attend sur la place, je te l'ai dit ? Ferrand me l'a dit. " + Appel(e) + ", il y a huit cents mètres. Je peux les faire en quatre minutes."),
    CHOIX([
      { t: "La laisser partir devant, seule, vers le palais. C'est son moment.", tag: "Seule", effets: {}, suite: [
        A("neutre", "Vas-y."),
        N("Alexandra part en courant sur la voie Sacrée. Elle a fait deux cents mètres quand les fenêtres de gauche s'ouvrent toutes ensemble. Des arquebuses. Une trentaine. La salve part en même temps."),
        EFFET("rafale"), EFFET("mort"),
        ECHEC("La Voie sacrée", ["Alexandra est tombée sur les dalles blanches de la voie Sacrée, à six cents mètres du palais, au milieu des statues des empereurs.", "Sans elle, l'armée du nord n'existe plus. Le soir même, les Caldenais, les Ostrellois, les Germiens rentrent chez eux. La Colonie prend Romen seule, trois semaines plus tard, à un prix que la Direktorin ne pardonne pas.", "Certaines choses ne se font pas en quatre minutes."])
      ] },
      { t: "Attendre les chars, et monter la voie Sacrée derrière eux.", tag: "Les chars", effets: { fn: m(1) }, suite: [
        A("neutre", "On attend les chars. Quatre minutes, c'est le temps qu'il faut à trente arquebuses pour tirer deux fois. Tu monteras ces marches. Derrière un blindage."),
        N(e => "Les chars arrivent à neuf heures vingt. Ils montent la voie Sacrée en tirant dans chaque fenêtre, à droite, à gauche, au canon et à la mitrailleuse, une par une. Les statues des empereurs explosent sur leurs socles. " + (lichtLa(e) ? "Licht n'est pas dans un char aujourd'hui. Il est à l'hôpital de campagne avec ses mains emballées. Il demandera ensuite, pendant des années, à chaque personne qui y était, comment c'était." : "")),
        EFFET("tir"), EFFET("rafale")
      ] },
      { t: "Prendre la rue parallèle, par les maisons, avec la colonne et ses gardes.", tag: "Par les maisons", effets: { fn: r(1) }, suite: [
        A("neutre", "Pas la voie Sacrée. C'est fait pour qu'on y monte, et ils le savent. Par les maisons de droite. On perce les murs mitoyens. Une maison après l'autre."),
        N("Les pionniers percent les murs à la masse et à l'explosif. Ils passent de maison en maison, de cour en cour, de cuisine en salon, pendant que la voie Sacrée reste vide à côté d'eux. Dans une maison, une famille est à table, devant un repas froid. Le père se lève. Il ne dit rien. Il les regarde traverser sa salle à manger, masqués, couverts de plâtre, l'un après l'autre, et percer le mur suivant."),
        N("Ils débouchent au pied des marches du palais à dix heures. Par le côté. Les arquebusiers des fenêtres de la voie Sacrée regardent toujours dans la mauvaise direction."),
        EFFET("explosion")
      ] }
    ]),
    N("À dix heures et quart, les portes de bronze du palais d'Aurèle sautent."),
    EFFET("explosion"), EFFET("secousse"),
    EFFETS({ fn: et(perte(96), perteA(2100)) }),
    SORT("alexandra"),
    ALLER("c15r_palais")
  ]);

  LC.scene("c15r_palais", { acte: 83, titre: "Le Palais", lieu: "palais-romen", nomLieu: "Le palais d'Aurèle, la salle du trône", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N("La salle du trône est une rotonde de soixante mètres de diamètre, sous la coupole de bronze. Au sol, une mosaïque qui représente la carte du monde connu, avec Romen au centre. Les obus de la nuit ont percé la coupole à deux endroits, et la lumière tombe par les trous, en deux colonnes poussiéreuses, sur la mosaïque."),
    N("Au fond, sur une estrade de sept marches, il y a le trône. Et sur le trône, un homme de soixante-cinq ans en toge pourpre, avec une couronne de laurier en or. Autour de l'estrade, une vingtaine de prétoriens, qui ont posé leurs boucliers par terre."),
    ENTRE("aurele", "neutre"),
    N("Devant l'estrade, un homme en cuirasse cabossée, assis sur la première marche, une jambe tendue devant lui, bandée au-dessus du genou. Il a trente-deux ans. Il a une épée posée en travers des genoux."),
    ENTRE("marcian", "neutre"),
    D("marcian", "neutre", "Ne tirez pas sur les prétoriens. Ils se sont rendus. Moi aussi. Je voulais seulement voir à quoi vous ressembliez. Je vous ai combattus pendant six mois et je n'ai jamais vu un seul de vos visages."),
    N("Il regarde les masques. Il sourit, avec amertume."),
    D("marcian", "neutre", "Je ne les vois toujours pas."),
    ENTRE("eva", "neutre"),
    N("La Direktorin entre dans la salle du trône par la porte de bronze éventrée. Elle marche sur la mosaïque, à travers la carte du monde connu, de la côte jusqu'à Romen. Elle s'arrête au centre, sous une des colonnes de lumière. Elle retire son masque. Elle a de la poussière blanche dans les cheveux."),
    D("eva", "neutre", "Général Marcian. Vous avez été le meilleur adversaire que j'aie eu sur ce continent. Les tonneaux dans les villages, les cabines au-dessus de la gorge, la lettre que vous avez fait semblant de croire et le lit de la rivière que vous n'avez pas fait semblant de cacher. Ce n'était pas assez. Mais c'était bien."),
    D("marcian", "neutre", "Le lit de la rivière était la vraie carte. Le reste, c'était pour que vous la trouviez trop tard."),
    D("eva", "neutre", "Je l'ai trouvée à six heures quatorze."),
    N("Marcian la regarde. Il hoche la tête, lentement. Il pose son épée sur la mosaïque, entre eux, et il la pousse vers elle du bout de sa botte."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra est entrée derrière la Direktorin. Elle retire son masque, elle aussi. Elle a du plâtre dans les cheveux et du sang sec sur les mains, pas le sien. Sur le trône, l'empereur Aurèle se redresse. Il la regarde. Il ne regarde qu'elle."),
    D("aurele", "neutre", e => rd(e, "La voilà. La chienne de Trières. Elle est venue jusqu'à mon trône, en remuant la queue derrière ses maîtres. Regardez-la, général. Une reine de notre sang, de notre continent, avec de la poussière de Romen sur ses chaussures et la main d'une étrangère sur sa nuque.")),
    D("aurele", "neutre", "J'avais fait planter un poteau pour toi sur la place du Forum. Il y est encore. Tu passeras devant en sortant. Regarde-le bien. Dans cent ans, quand ils seront partis, c'est de lui qu'on se souviendra. Pas de toi."),
    N("La salle se tait. Les prétoriens regardent leurs pieds. La Direktorin ne dit rien. Elle regarde Alexandra, puis Adelheid. Elle attend, elle aussi."),
    CHOIX([
      { t: "Laisser Alexandra répondre.", tag: "Sa réponse", effets: { fn: e => { K(e).aurele = "alex"; } }, suite: [
        SI(e => e.traits.empathie >= 14, [
          D("alexandra", "neutre", "Dans cent ans, on se souviendra de ceux qui avaient de l'eau et de ceux qui n'en avaient pas. Des villages qui ont brûlé et de ceux qui n'ont pas brûlé. Pas de vous, ni de moi. Vous avez fait pendre vos propres paysans à leurs portes, dans la Marche, parce qu'ils voulaient nourrir l'ennemi. L'ennemi, c'était moi. Je les aurais nourris, eux aussi."),
          D("alexandra", "neutre", "Vous pouvez m'appeler chienne. On m'a appelée comme ça sur quatre cents kilomètres. Ça m'a coûté moins que ce que la couronne vous a coûté à vous."),
          EFFETS({ fn: r(3), alexandra: 2 })
        ], [
          SI(e => e.traits.lucidite >= 14, [
            D("alexandra", "neutre", "Les chiennes ont une qualité que les empereurs n'ont pas, Majesté. Elles savent toujours exactement qui tient la laisse. Vous, vous l'avez su ce matin, à six heures. Moi, je le sais depuis deux ans. Je m'en suis servie."),
            D("alexandra", "neutre", "Votre poteau, je le ferai couper en bois de chauffage. Il fait froid, à Romen, en octobre. Vos réfugiés en auront besoin."),
            EFFETS({ fn: r(3), alexandra: 1 })
          ], [
            N("Alexandra monte les sept marches de l'estrade, une par une. Les prétoriens ne bougent pas. Arrivée en haut, elle se penche sur l'empereur, très près, et elle lui dit quelque chose à l'oreille. Personne n'entend quoi. L'empereur devient blanc. Elle redescend."),
            N("Elle ne dira jamais à personne ce qu'elle lui a dit. Pas même à Adelheid."),
            EFFETS({ fn: r(2) })
          ])
        ])
      ] },
      { t: "Répondre à sa place : « L'empereur se trompe d'interlocutrice. Il parle à la Colonie. »", tag: "La Colonie", effets: { fn: et(m(2), r(-1), e => { K(e).aurele = "adel"; }), alexandra: -2 }, suite: [
        A("neutre", "L'empereur se trompe d'interlocutrice. C'est la Colonie qui a pris sa ville. C'est à la Colonie qu'il rendra compte. Personne d'autre dans cette salle n'a à lui répondre."),
        D("eva", "neutre", "Exactement. Merci, Hauptmann."),
        N("Alexandra ne dit rien. Elle remet son masque. Elle ne l'enlèvera plus de la journée, même dans le palais, même quand il n'y aura plus personne de malade à moins de cent mètres.")
      ] },
      { t: "Ne rien dire. Laisser le silence durer.", tag: "Le silence", effets: { fn: e => { K(e).aurele = "silence"; } }, suite: [
        N("Personne ne dit rien. Le silence dure. Il dure assez longtemps pour que l'empereur Aurèle lui-même se mette à regarder autour de lui, comme pour chercher quelqu'un qui va répondre. Personne. La Direktorin sort sa montre, la regarde, la referme."),
        D("eva", "neutre", "Bien. Je pense que nous avons tous entendu."),
        N("Alexandra a souri, derrière le silence. Une seconde. Adelheid l'a vu. L'empereur aussi.")
      ] }
    ]),
    D("eva", "neutre", "Majesté. Vous êtes prisonnier de la Colonie. Vous serez conduit à Trières. Votre empire cesse d'exister à midi aujourd'hui. Le général Marcian sera traité selon son grade."),
    N("Elle monte les marches de l'estrade. Elle ne s'assied pas sur le trône. Elle pose sa montre ouverte sur l'accoudoir, à côté de la main de l'empereur, et elle la regarde. Onze heures quarante-deux."),
    D("eva", "neutre", "Dix-huit minutes. Vous pouvez rester assis jusque-là."),
    SI(e => K(e).severan === "accepte" || K(e).severan === "rapporte", [
      N("Severan est retrouvé dans l'après-midi, dans la salle des archives du palais, au sous-sol. Les prétoriens de Marcian l'y ont tué à l'aube, quand ils ont compris que la porte d'Ostie avait été ouverte, et par qui. Il est assis contre un rayonnage, sa canne en travers des jambes. Les archives sont intactes. Il a fermé la porte de l'intérieur avant de mourir, avec la clé qu'il a encore à la main."),
      N(e => "Sa femme, ses deux filles et son neveu sont retrouvés vivants dans une maison de la rue des Tisserands, sous la garde de " + (K(e).severan === "rapporte" ? "deux Feldgendarmen que la Direktorin a fait envoyer au premier coup de canon." : (targOk(e) ? "deux cavaliers targaiens" : "deux gardes de " + pays(e)) + " qu'Adelheid avait fait envoyer, sans le dire à personne, au premier coup de canon.")),
      EFFETS({ fn: mort("severanMort", "Le Légat Severan") })
    ]),
    SORT("aurele"), SORT("marcian"), SORT("eva"), SORT("alexandra"),
    N("À midi, sur la plus haute tour du palais, on descend l'aigle à deux têtes de Romen. On monte le drapeau de la Colonie. Sur la place du Forum, le poteau est toujours là, avec les fagots empilés au pied. Personne n'y a touché."),
    SI(e => K(e).aurele === "alex" && e.traits.lucidite >= 14 && e.traits.empathie < 14, [N("Le lendemain, il n'y est plus. Les réfugiés de la Marche l'ont scié pendant la nuit, et ils l'ont brûlé dans leurs braseros, avec les fagots.")]),
    ALLER("c15r_nouveau_monde")
  ]);
})();
