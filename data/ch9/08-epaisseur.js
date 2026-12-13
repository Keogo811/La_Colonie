/* Chapitre IX — scènes de la route Colonie, suite : la lettre de Père, Karl contre Fiedler, le conseil d'Alexandra,
   le portail vu de près, le mess coupé en deux, la garde de la première nuit ; et, pour chaque camp, le ravitaillement,
   le conseil de guerre ou le pont, les lettres de la troisième nuit, l'aube du dernier jour. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort } = LC.c9;
  const vivant = e => !d(e).lichtMort;
  const rad = e => d(e).camp === "radicaux";

  /* ---------- tronc commun ---------- */
  LC.scene("c9_lettre_pere", { acte: 36, lieu: "chambre", nomLieu: "Chambre de la préceptrice, une lettre de Hambourg", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Août. Une lettre de Hambourg, arrivée avec le dernier courrier de la dernière ouverture, et restée trois mois dans un sac postal à Trières avant qu'on pense à la distribuer. L'écriture de Père, grande, appuyée."),
    EFFET("lettre"),
    N("Ma fille,"),
    N("Ici, ils parlent de la Colonie dans les journaux, maintenant. Pas beaucoup. Une colonne, le dimanche. « Nos pionniers de l'autre rive. »"), N("Il y a des photos de champs de blé, de tracteurs, de jeunes femmes en uniforme qui sourient. Je cherche ton visage. Tu n'es jamais dessus. Tu ne souris pas assez pour les photographes, je suppose."),
    N("On dit au bureau du parti que la Colonie va bientôt s'agrandir. Que des familles pourront partir. On nous a fait remplir des formulaires."), N("Les Hoffmann du troisième ont rempli le leur le premier jour : ils vivent dans la cave de l'immeuble depuis les bombardements, avec deux enfants. Ils veulent des champs. Ils veulent du ciel."),
    N("Moi, j'ai rempli le mien aussi. Je ne sais pas pourquoi. Je ne partirai pas : la jambe, et l'usine, et la rue où vous avez grandi."), N("Mais je l'ai rempli. Pour voir mon nom à côté du mot « Argoos » sur un papier officiel."),
    N("Licht m'écrit que la petite duchesse a grandi d'un coup. Il écrit son nom trois fois par lettre."), N("Je ne lui fais pas remarquer. Il y a des choses qu'un père voit et qu'il ne dit pas. Tu me reconnais là, j'espère."),
    N("Ton père."),
    EFFET("lettre-fin"),
    EFFETS({ famille: 3 }),
    P("« La rue où vous avez grandi. » Il ne l'a jamais écrite comme ça. Il vieillit. Il devient sentimental. Ou il l'a toujours été, et il ne l'écrivait pas."),
    P("Les Hoffmann du troisième. Une cave. Deux enfants. Ils veulent du ciel."), P("Le Gouverneur a raison sur ce point, au moins : il y a des gens, à Hambourg, qui attendent ces terres dans une cave. Et des gens, ici, qui vivent dessus."),
    CHOIX([
      { t: "Lui répondre la vérité : « Ne pars pas, Père. Ce n'est pas le ciel. Pas encore. »", tag: "Vérité", effets: { famille: 2, traits: { lucidite: 1 } }, suite: [
        N("Elle écrit : « Ne pars pas, Père. Ce n'est pas le ciel. Pas encore. Il y a des gens ici. Ils ne sont pas sur les photos. Ils ne sourient pas non plus. »"), N("Elle hésite. Elle ne barre rien. Elle envoie la lettre avec le courrier de la prochaine ouverture, en décembre.")
      ] },
      { t: "Lui répondre ce qu'il espère : « Il y aura de la place, Père. Pour les Hoffmann aussi. »", tag: "Espoir", effets: { famille: 3, colonie: 1 }, suite: [
        N("Elle écrit : « Il y aura de la place, Père. Pour les Hoffmann aussi. Le blé pousse bien ici. Le ciel est très grand. » Tout est vrai. Rien n'est la vérité. Elle envoie la lettre.")
      ] }
    ]),
    ALLER("c9_fiedler")
  ]);

  LC.scene("c9_querelle", { acte: 36, lieu: "cour", nomLieu: "La cour du château, un soir d'août", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Un soir d'août, dans la cour, devant les écuries, Karl et Fiedler se font face. Deux sections, derrière eux."), N("Pas en rang : en groupe, les mains près des fusils. Les palefreniers du duché ont reculé dans les box, avec les chevaux."),
    ENTRE("karl", "colereFroide"), ENTRE("fiedler", "colere"),
    N("Le motif est ridicule. Un soldat de Karl a arraché l'affiche de l'école de Fräulein Haller, à la porte de l'ancienne salle d'étude."), N("Un soldat de Fiedler l'a vu, et l'a frappé. Le soldat de Karl a un œil fermé. Celui de Fiedler a une lèvre fendue. Ce n'est plus une histoire d'affiche depuis longtemps."),
    D("karl", "colereFroide", "Vos hommes frappent les miens, Hauptmann. Pour une affiche. En allemand, avec des fautes, en plus. Je ne savais pas que l'Administration civile enseignait la boxe."),
    D("fiedler", "colere", "Vos hommes arrachent ce que l'Administration civile construit, Oberleutnant. Ils l'ont fait trois fois cette semaine."), D("fiedler", "colere", "La prochaine fois, ce ne sera pas une affiche. Ce sera une fenêtre de l'école. Avec des enfants derrière."),
    D("karl", "rireMoqueur", "Des enfants d'Argoos qui apprennent les verbes forts. Quelle perte pour le Reich."),
    N("Un soldat de Karl met la main sur la crosse de son pistolet. Un soldat de Fiedler fait pareil. Dans les box, un cheval hennit. Tout le monde sursaute."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra est sur les marches du château. Elle regarde. Elle ne dit rien. Les palefreniers la regardent, elle. Ils attendent de voir ce que la Colonie va faire, chez eux, devant leur duchesse."),
    P("Deux sections allemandes prêtes à s'entre-tuer dans la cour d'un château d'Argoos, pour une affiche, devant toute la domesticité."), P("Le Gouverneur appellerait ça une démonstration. Vahl, une catastrophe. Les deux auraient raison."),
    CHOIX([
      { t: "S'interposer. « Garde-à-vous ! Tous les deux ! Devant la duchesse ! »", tag: "L'ordre", effets: { colonie: 1, alexandra: 2, traits: { discipline: 1 } }, suite: [
        A("colere", "Garde-à-vous ! Tous ! Vous êtes dans la cour d'un duché protégé, devant sa souveraine, et vous vous conduisez comme des débardeurs du port de Hambourg !"),
        N("Le silence. Les soldats, d'instinct, se raidissent. Ils ont entendu cette voix-là à l'école des cadets, sur des sergents qui ne plaisantaient pas."), N("Karl et Fiedler, eux, ne se mettent pas au garde-à-vous. Mais ils se taisent."),
        D("karl", "neutre", "…Leutnant Stein a raison. Pas sur le fond. Sur la forme. Rompez."),
        D("fiedler", "neutre", "Rompez."),
        N("Les deux groupes se séparent. Alexandra descend les marches et ramasse l'affiche déchirée dans la boue."), N("Elle la défroisse sur son genou, et la rapporte elle-même à la porte de l'école. Elle la remet en place, avec quatre clous qu'elle demande à un palefrenier."),
        P("Elle a cloué l'affiche allemande elle-même. Devant les deux camps. Karl l'a vu. Fiedler aussi. Ni l'un ni l'autre ne sait ce que ça veut dire. Moi non plus.")
      ] },
      { t: "Laisser faire. Que les deux camps se mesurent. C'est instructif.", tag: "Observer", effets: { traits: { lucidite: 1 }, alexandra: -1 }, suite: [
        N("Elle ne bouge pas. Personne ne tire. Les deux officiers se regardent encore une minute, puis Karl tourne les talons. Ses hommes le suivent."), N("Fiedler reste seul dans la cour, la main sur sa propre lèvre, qui saigne aussi : quelqu'un l'a touché dans la bousculade."),
        D("fiedler", "triste", "Vous n'avez rien fait, Leutnant."),
        A("neutre", "J'ai regardé qui retirait sa main de son pistolet en premier, Herr Hauptmann. C'était un de vos hommes. Ça m'intéressait."),
        P("Les hommes de Fiedler retirent la main les premiers. Ceux de Karl ne la retirent jamais. Le jour où ce ne sera plus une affiche, je saurai qui tirera le premier.")
      ] }
    ]),
    SORT("karl"), SORT("fiedler"), SORT("alexandra"),
    ALLER("c9_automne")
  ]);

  LC.scene("c9_conseil_alex", { acte: 36, lieu: "salle-conseil", nomLieu: "La salle du conseil, le litige des moulins", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Octobre. Deux villages du duché se disputent un moulin. Saint-Ours et Malvau, de part et d'autre de la rivière. Le moulin est au milieu, sur un îlot."), N("Depuis deux cents ans, il appartient à celui des deux qui a la meilleure armée ce jour-là. Cette année, aucun des deux n'a d'armée. Ils sont venus au château."),
    N(e => ducMort(e) ? "C'est la duchesse qui juge. Seule, sur le siège de son père, devant les deux délégations de paysans en sabots et en habits du dimanche." : "Le Duc a laissé sa fille présider. Il est assis à côté d'elle, un peu en retrait. Il ne dit rien. Il la regarde faire, avec l'air d'un homme qui découvre un pays."),
    ENTRE("alexandra", "determination"),
    N("Alexandra écoute pendant une heure. Les deux maires parlent. Les deux curés parlent."), N("Un vieux meunier sourd parle très fort, de travers, d'une histoire de 1640 que personne d'autre ne connaît. Elle prend des notes dans son cahier. Elle ne coupe personne."),
    N("Puis elle pose une seule question. Au meunier sourd, en criant un peu pour qu'il entende."),
    D("alexandra", "neutre", "Maître Antoine. Combien de sacs le moulin peut-il moudre par jour, au plus ?"),
    V("Le meunier", "Quarante ! Quarante quand la rivière est haute, vingt en août !"),
    D("alexandra", "neutre", "Et combien de sacs Saint-Ours apporte par an ? Et Malvau ?"),
    N("Les deux maires se regardent. Ils ne savent pas. Mais le recensement de la Colonie le sait, et Alexandra a le registre sous la main, ouvert, à la bonne page."),
    D("alexandra", "determination", "Saint-Ours, deux mille trois cents sacs. Malvau, mille huit cents. Le moulin en moud huit mille par an."), D("alexandra", "determination", "Il y a de la place pour les deux, et pour trois villages de plus. Vous ne vous disputez pas un moulin. Vous vous disputez le droit de passer en premier."),
    D("alexandra", "determination", "Saint-Ours les jours pairs. Malvau les jours impairs. Le dimanche, le meunier se repose. Le droit de mouture est le même pour les deux. Celui qui triche paiera double au duché. C'est jugé."),
    N("Les deux maires ouvrent la bouche. Puis ils la referment. C'est jugé. Ils n'ont rien à répondre."), N("Le vieux meunier, qui n'a pas tout entendu, demande ce qui a été dit ; on le lui crie ; il éclate de rire et dit que c'est ce qu'il proposait en 1640."),
    CHOIX([
      { t: "La féliciter, devant tout le monde.", tag: "Féliciter", effets: { alexandra: 3, traits: { empathie: 0.5 } }, suite: [
        A("neutre", "Bien jugé, madame."),
        N("Alexandra rougit. Pour la première fois depuis des mois. Les paysans regardent la préceptrice étrangère qui félicite leur duchesse. Ils ne savent pas si c'est bon signe."),
        P("Elle a utilisé le recensement de la Colonie pour rendre une justice d'Argoos. C'est la meilleure chose que j'aie jamais vue faire avec un registre allemand.")
      ] },
      { t: "Ne rien dire. Elle n'a plus besoin qu'on la félicite.", tag: "Se taire", effets: { traits: { discipline: 1 } }, suite: [
        N("Adelheid ne dit rien. Alexandra ne la regarde pas, à la fin du jugement, pour savoir si elle a bien fait. C'est la première fois."),
        P("La première fois qu'elle ne me regarde pas après. Je l'attendais depuis quatre ans. Ça me fait un effet que je n'avais pas prévu.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c9_karl_plan")
  ]);

  LC.scene("c9_visite_portail", { acte: 37, lieu: "portail", nomLieu: "Le portail, l'après-midi de l'arrivée", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("L'après-midi de l'arrivée, le Gouverneur emmène Alexandra voir le portail. Lui-même, en voiture découverte, avec Adelheid à l'arrière."), N("Il veut lui montrer. Il dit que personne d'Argoos ne l'a jamais vu de près, à part ceux qui sont morts en le voyant, le premier jour."),
    ENTRE("gouverneur", "joie"),
    N("La plaine. Les installations de béton, les projecteurs, les barbelés, la tour de contrôle. Et le miroir, debout dans l'herbe rase, éteint, haut comme une maison de trois étages."), N("Ses arêtes sont irrégulières, comme un verre cassé. Sa surface reflète un ciel légèrement trop bleu, un ciel qui n'est pas tout à fait celui-ci."),
    ENTRE("alexandra", "surprise"),
    N("Alexandra s'approche. Les sentinelles la laissent faire, sur un signe du Gouverneur. Elle s'arrête à trois mètres. Elle regarde son reflet."), N("Elle penche la tête. Son reflet ne la suit pas tout à fait : il a un temps de retard, une demi-seconde, comme un écho."),
    D("alexandra", "surprise", "Il… il me regarde en retard."),
    D("gouverneur", "joie", "Il regarde toujours en retard. Les ingénieurs disent que c'est la distance. Moi, je crois qu'il réfléchit. Il se demande s'il va vous laisser passer."),
    D("gouverneur", "neutre", "Dans un mois, il s'ouvrira. Six heures. Je passerai de l'autre côté, avec mon plan. J'irai voir le Leader."), D("gouverneur", "neutre", "Peut-être Eva, aussi. Elle garde le portail, de l'autre côté. Elle garde tout ce qui compte pour lui."),
    D("gouverneur", "sourireCruel", "Vous savez, madame, de l'autre côté de ce miroir, il y a quatre-vingts millions de gens qui ont faim de terres."), D("gouverneur", "sourireCruel", "Vous êtes leur voisine. La plus jolie voisine qu'ils auront jamais. Ça vaut la peine de leur faire bonne impression."),
    CHOIX([
      { t: "« Elle leur fera bonne impression, Excellence. Elle fait toujours bonne impression. »", tag: "Rassurer", effets: { colonie: 2, rel: { gouverneur: 1 } }, suite: [
        A("neutre", "Elle leur fera bonne impression, Excellence. Elle fait toujours bonne impression. C'est ce que vous lui avez appris, avec un parapluie en papier."),
        D("gouverneur", "rire", "Le parapluie ! Elle l'a encore ? Dites-moi qu'elle l'a encore !"),
        D("alexandra", "neutre", "Je l'ai encore, Excellence. Il est dans mon cahier, entre deux pages."),
        D("gouverneur", "joie", "Entre deux pages. C'est la plus belle chose qu'on m'ait dite cette année.")
      ] },
      { t: "Prendre Alexandra par le bras. La ramener à la voiture.", tag: "L'éloigner", effets: { alexandra: 2, colonie: -1, traits: { empathie: 0.5 } }, suite: [
        N("Adelheid s'approche et prend Alexandra par le bras. Doucement. Fermement. Elle la ramène vers la voiture, loin du miroir qui regarde en retard."),
        D("gouverneur", "rireMoqueur", "Stein la mère poule, encore. Vous avez peur qu'il la prenne ? Il ne prend personne, Stein. On le traverse, c'est tout. Dans un sens ou dans l'autre."),
        P("On le traverse. Dans un sens. Il y a quatre ans, je l'ai traversé dans le seul sens qui comptait. Je ne veux pas qu'elle apprenne qu'il y en a un autre.")
      ] }
    ]),
    SORT("gouverneur"), SORT("alexandra"),
    ALLER("c9_mess")
  ]);

  LC.scene("c9_mess_officiers", { acte: 37, lieu: "salle-a-manger", nomLieu: "Le mess des officiers, le soir de la conférence", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Le soir de la conférence, le mess des officiers est coupé en deux. Pas par un mur : par une rangée de tables vides, au milieu de la salle, que personne n'a décidé de laisser vides et où personne ne s'assoit."), N("Les officiers de l'état-major à droite, ceux de l'Administration civile à gauche."),
    N("On mange le même ragoût, on boit la même bière, on fume les mêmes cigarettes. On ne se regarde pas. Quand quelqu'un à droite rit trop fort, quelqu'un à gauche pose sa fourchette."),
    SI(vivant, [ENTRE("licht", "inquiet"), N("Les cadets mangent à une table à part, au fond. Licht est assis au bout. Il ne mange pas."), N("Il regarde les deux moitiés de la salle, l'une après l'autre, comme un enfant qui regarde ses parents se disputer en silence.")]),
    N("Vers dix heures, un capitaine de l'état-major se lève, son verre à la main. Il a bu. Il monte sur sa chaise."),
    V("Le capitaine", "Messieurs ! Un toast ! Au Gouverneur ! À la guerre ! Et aux tièdes, qui la regarderont depuis l'arrière, avec leur thé !"),
    N("La moitié droite de la salle se lève et boit. La moitié gauche reste assise. Un jeune lieutenant de l'Administration se lève à son tour, très pâle, son verre d'eau à la main."),
    V("Le lieutenant", "Aux morts de la guerre, alors. Ceux qu'on enterrera. Pour qu'on se souvienne de leurs noms."),
    N("Le capitaine descend de sa chaise. Il traverse la rangée de tables vides. Il s'arrête devant le lieutenant. Tout le mess retient son souffle."),
    CHOIX([
      { t: "Se lever. Lever son verre. « Au Reich. » Un toast que les deux moitiés peuvent boire.", tag: "Au Reich", effets: { colonie: 2, traits: { lucidite: 1 } }, suite: [
        N("Adelheid se lève, à sa table, au milieu de la salle. Elle lève son verre."),
        A("neutre", "Au Reich, messieurs."),
        N("Une seconde de silence. Puis tout le mess se lève. Les deux moitiés. On boit au Reich."), N("Le capitaine retourne à sa table sans avoir frappé personne. Le lieutenant se rassoit, le verre d'eau tremblant à la main."),
        P("Au Reich. Le seul mot que tout le monde peut encore boire ensemble dans cette salle. Demain, même celui-là ne suffira plus.")
      ] },
      { t: "Ne pas bouger. Regarder qui frappe le premier.", tag: "Regarder", effets: { traits: { discipline: 1 } }, suite: [
        N("Elle ne bouge pas. Le capitaine lève la main. Puis il la baisse. Il crache dans le verre d'eau du lieutenant, et il retourne s'asseoir."), N("Le lieutenant regarde son verre. Il ne boit pas. Il ne s'essuie pas. Il s'en va."),
        N("Dans l'escalier, Adelheid le croise. Il a un brassard blanc qui dépasse de sa poche. Il ne le cache pas. Il ne la regarde pas."),
        P("Cracher dans un verre. Demain, ce sera dans une rue. Le capitaine ne le sait pas. Le lieutenant, si.")
      ] }
    ]),
    SI(vivant, [SORT("licht")]),
    ALLER("c9_kessler")
  ]);

  LC.scene("c9_garde", { acte: 38, lieu: "cave-abri", nomLieu: "La cave, la garde de minuit", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Minuit. Elle prend la garde au pied de l'escalier de la cave. La bougie est éteinte, pour ne pas se faire voir par le soupirail. On ne voit rien. On entend tout."),
    N("Les chars, au loin. Les rafales, de temps en temps, courtes, comme des points de suture. Une femme qui pleure quelque part, dans une maison voisine, sans s'arrêter."), N("Un chien. Puis, juste au-dessus, dans la rue, des bottes. Une patrouille. Ils s'arrêtent devant la maison."),
    ENTRE("soldat-colonie", "neutre"),
    V("Une voix, dans la rue", "« Celle-là, on l'a faite ? »"),
    V("Une autre voix", "« Je sais pas. La porte est défoncée. On l'a faite, je crois. Ou c'est les autres. »"),
    N("Elle ne sait pas de quel camp ils sont. Les voix ne portent pas de brassard."), N("Elle pose la main sur la bouche d'Alexandra, qui dort, pour qu'elle ne parle pas en se réveillant. Alexandra se réveille, la regarde, comprend. Elle ne bouge pas."),
    SI(vivant, [N("Licht, à côté, a son pistolet à la main, armé. Il ne respire plus.")]),
    CHOIX([
      { t: "Ne pas bouger. Attendre.", tag: "Attendre", effets: { traits: { discipline: 1 } }, suite: [
        N("Elle attend. Une minute. Deux. Un des soldats allume une cigarette ; on entend l'allumette. Il fume."), N("Il jette le mégot par le soupirail, dans la cave, sans regarder. Le mégot tombe dans le charbon, à un mètre de la main d'Alexandra, et s'éteint."),
        V("La première voix", "« Allez, on l'a faite. On passe. »"),
        N("Les bottes s'éloignent. Elle retire sa main de la bouche d'Alexandra. Elles respirent toutes les deux, très lentement, très longtemps.")
      ] },
      { t: "Monter, pistolet au poing, se placer derrière la porte. Si ils entrent, les prendre de dos.", tag: "La porte", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [
        N("Elle monte l'escalier sans un bruit, pieds nus, le Luger à la main. Elle se place derrière la porte défoncée, dans l'ombre."), N("Elle voit leurs dos, dans la rue, à deux mètres. Deux soldats. Des brassards. Elle ne voit pas la couleur dans le noir."),
        N("Ils hésitent. Puis ils passent. Elle reste derrière la porte jusqu'à ce que leurs pas disparaissent au coin de la rue. Elle redescend. Ses mains ne tremblent pas. Ses genoux, un peu."),
        P("Deux soldats. Peut-être de mon camp. Je les aurais tués de dos s'ils étaient entrés, sans savoir. Dans cette guerre-là, on ne sait jamais, de dos.")
      ] }
    ]),
    SORT("soldat-colonie"),
    SI(vivant, [
      D("licht", "neutre", "Adelheid. Tu crois que Père a entendu le message ? À Hambourg ? Ils l'ont peut-être capté, de l'autre côté. On dit que parfois, quand le miroir est presque ouvert, les radios passent."),
      A("neutre", "Le miroir n'est pas ouvert, Lili. Père dort. Il ne sait rien. C'est mieux."),
      D("licht", "triste", "S'il savait, il dirait quoi ?"),
      A("neutre", "Il dirait de rester ensemble. Il le dit dans toutes ses lettres.")
    ]),
    SI(e => d(e).camp === "radicaux", [ALLER("c9r_jour2")], [ALLER("c9f_jour2")])
  ]);
})();
