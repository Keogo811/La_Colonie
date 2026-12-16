/* Chapitre XI — route radicale, actes 47 et 48 : ce que la Colonie prépare. Le génie, le char, les hommes, le lance-flammes ;
   « tenez ou conquérez » ; les villages du col ; les fusils de réserve. Chaque choix est gardé dans drapeaux.prep* pour la bataille. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant, chef, Chef } = LC.c11;

  LC.scene("c11r_genie", { acte: 47, titre: "Le Béton", lieu: "petrole", nomLieu: "Le gisement, la carte sur le capot", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Ils étalent la carte sur le capot de la voiture, au bord du gisement. Le lieutenant tient les coins avec des cailloux à cause du vent."),
    N("Six puits, deux réservoirs, la pompe, la baraque des ouvriers. Une route de terre monte au château, une autre part vers le col de la Sarre et Varenne. Entre les deux, la Sorne : un gué, et le pont de pierre du moulin."),
    ENTRE("karl", "neutre"), ENTRE("officier", "neutre"),
    D("officier", "neutre", "Première possibilité : je bétonne ici. Quatre casemates autour des réservoirs, avec des créneaux pour les MG. Des chevaliers ne les prendront pas. Par contre, rien ne les empêche de passer à côté et de monter au château."),
    D("karl", "neutre", "Le château a des murs. Il a tenu contre Reyon sans nous. Le gisement, personne ne l'a jamais défendu, il n'y a pas un mur."),
    D("officier", "neutre", "Deuxième possibilité : je mine le gué et je fais sauter le pont du moulin. Ferrand n'a plus que le col, une seule colonne, sur une route qu'on voit depuis la tour est. Mais le commerce avec Varenne est coupé pour un an au moins. La duchesse ne va pas aimer."),
    D("officier", "neutre", "Troisième : je creuse au col, là où la route se resserre. Fossé, barbelé, emplacements de MG. On l'arrête avant qu'il descende dans la vallée. L'ennui, ce sont les sentiers des bergers. Si on nous contourne, la ligne ne sert plus à rien."),
    D("karl", "neutre", "Il n'y a pas de bonne réponse, Stein. Il y a celle que vous pourrez justifier dans le rapport."),
    CHOIX([
      { t: "Bétonner le gisement. Les puits d'abord : c'est l'ordre.", tag: "Les puits", effets: { colonie: 3, drapeaux: { prepGenie: "gisement" } }, suite: [
        A("neutre", "Le gisement. Quatre casemates, les réservoirs à moitié enterrés, du barbelé tout autour. C'est ce qu'on m'a demandé de défendre."),
        D("karl", "neutre", "Et c'est ce qu'elle regardera en premier. Je ne dis pas que c'est un mauvais choix."),
        D("officier", "neutre", "Trois semaines de séchage. Je commande le sable aujourd'hui.")
      ] },
      { t: "Miner le gué, faire sauter le pont : obliger Ferrand à passer par le col.", tag: "Le gué et le pont", effets: { traits: { lucidite: 0.5 }, drapeaux: { prepGenie: "gue" } }, suite: [
        A("neutre", "Le gué et le pont. Je préfère qu'il n'ait qu'une seule route, et qu'on la voie depuis la tour."),
        D("officier", "neutre", "Soixante mines dans un gué, Frau Oberleutnant. Après la guerre, quelqu'un marchera dessus, un pêcheur ou un enfant. On n'arrive jamais à toutes les retrouver."),
        A("neutre", "Vous relevez l'emplacement de chacune, au mètre près. Je garde le plan."),
        D("karl", "neutre", "Et vous prévenez la duchesse quand ?"),
        A("neutre", "Ce soir. Avant que le pont saute, pas avant que ce soit décidé.")
      ] },
      { t: "Creuser au col. L'arrêter avant qu'il voie la vallée.", tag: "Le col", effets: { traits: { discipline: 0.5 }, rel: { karl: 1 }, drapeaux: { prepGenie: "col" } }, suite: [
        A("neutre", "Le col. Là où la route fait cinq mètres de large. Barbelé, fossé, les deux MG."),
        D("karl", "neutre", "C'est ce que j'aurais fait. Ferrand aussi l'a sûrement envisagé. Les sentiers des bergers passent au-dessus de la route, côté est. Il y en a au moins trois."),
        CHOIX([
          { t: "« Alors on mine les sentiers aussi. Une vingtaine de mines. »", tag: "Miner les sentiers", effets: { drapeaux: { prepSentiers: true } }, suite: [
            A("neutre", "Une vingtaine de mines sur les sentiers, aux passages les plus étroits. Le reste au col."),
            D("officier", "neutre", "Les bergers remontent par là en avril, avec les moutons."),
            A("neutre", "On prévient les villages. Le capitaine passera dans chacun.")
          ] },
          { t: "« On ne peut pas tout fermer. On regardera les sentiers. »", tag: "Les surveiller", effets: { traits: { lucidite: 0.5 } }, suite: [
            A("neutre", "On ne va pas miner toute la montagne. Deux hommes au-dessus des sentiers, avec une fusée éclairante, relevés tous les deux jours."),
            D("karl", "neutre", "S'il passe par là, ces deux-là ne redescendront pas. Mais on sera prévenus.")
          ] }
        ])
      ] }
    ]),
    SORT("officier"),
    ALLER("c11r_char")
  ]);

  LC.scene("c11r_char", { acte: 47, lieu: "cour-hiver", nomLieu: "La cour des écuries, devant le char", tenue: "colonie", garde: "forte", presents: [] }, [
    SI(vivant, [
      ENTRE("licht", "neutre"),
      N("Licht fait tourner le moteur depuis une demi-heure, pour qu'il ne casse pas au froid. Le char vibre contre le mur des écuries ; derrière, les chevaux tapent du sabot dans leurs stalles."),
      D("licht", "neutre", "Tu vas me demander où le mettre. Je ne sais pas où il servira le plus, Adel. Je peux te dire où il risque le moins."),
      A("neutre", "Dis toujours."),
      D("licht", "determination", "À couvert. À découvert, contre des chevaliers, on tient une heure. Ensuite ils visent les chenilles, ou quelqu'un monte sur le capot avec une hache pendant qu'on recharge. Ils ont eu trois ans pour regarder comment on fait."),
      N("Il le dit en s'essuyant les mains sur un chiffon, sans lever les yeux.")
    ], [
      ENTRE("char-ref", "neutre"),
      N("Le chef de char est un Unteroffizier silésien d'une trentaine d'années, qui tient sa pipe tête en bas à cause du vent. Il ne connaît pas la vallée et ne fait pas semblant."),
      D("char-ref", "neutre", "Où vous voulez, Frau Oberleutnant. De préférence à couvert. Seul en terrain ouvert, contre des cavaliers, il finit par y avoir un malin pour viser les chenilles."),
      P("C'était le char de Licht. Je ne m'attendais pas à ce que ça me fasse quelque chose de voir un autre homme sur la tourelle.")
    ]),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", e => "Quatre-vingts obus. C'est toute notre artillerie. " + ({ gisement: "Si vous le mettez avec les casemates, le gisement devient très difficile à prendre.", gue: "Avec le gué miné, Ferrand doit sortir du col. Un char au débouché, il faut d'abord passer sur lui.", col: "Derrière la ligne du col, il couvre tout le resserrement." }[d(e).prepGenie] || "")),
    CHOIX([
      { t: "Au gisement, enterré jusqu'à la tourelle, au milieu des casemates.", tag: "Au gisement", effets: { colonie: 2, drapeaux: { prepChar: "gisement" } }, suite: [
        A("neutre", "Au gisement. On creuse et on l'enterre jusqu'à la tourelle. Il ne roulera plus, il tirera."),
        SI(vivant, [D("licht", "neutre", "Ça économise l'essence. Et on aura moins froid qu'à découvert.")])
      ] },
      { t: "Au château, derrière la porte principale, pour la défendre.", tag: "Au château", effets: { alexandra: 2, drapeaux: { prepChar: "chateau" } }, suite: [
        A("neutre", "Au château, derrière la porte principale, le canon dans l'axe de la voûte."),
        D("karl", "mepris", "Notre seul canon pour garder la famille ducale."),
        A("neutre", "Pour garder la porte que Ferrand doit prendre. S'il a le château, il a le duché, les ouvriers et les routes. Le gisement ne tiendra pas longtemps tout seul au milieu d'un pays ennemi."),
        SI(vivant, [D("licht", "joie", "Je serai au château, alors. Avec le char. Enfin, à côté de… Oui. D'accord."), EFFETS({ fn: rom("romLicht", 0.3) })])
      ] },
      { t: "Caché dans la forêt de Malvau, en réserve. Il sort au moment choisi.", tag: "En réserve", effets: { traits: { lucidite: 1 }, drapeaux: { prepChar: "reserve" } }, suite: [
        A("neutre", "Dans la forêt de Malvau, sous les branches, à mi-chemin entre le col et le château. Ferrand ne saura pas où il est. On le sort une fois, quand on saura où ça se joue."),
        D("karl", "neutre", "C'est le meilleur emploi d'un char, à condition de choisir le bon moment. Si vous le sortez trop tôt, il est seul. Trop tard, il ne sert à rien."),
        A("neutre", "Je sais.")
      ] },
      { t: "Au col, derrière la ligne du génie, à tirer sur la colonne dès qu'elle paraît.", tag: "Au col", si: e => d(e).prepGenie !== "gisement", effets: { rel: { karl: 1 }, drapeaux: { prepChar: "col" } }, suite: [
        A("neutre", "Au col, derrière le barbelé. Il ouvre le feu sur la tête de colonne dès qu'elle sort du virage."),
        D("karl", "neutre", "Bien. Prévoyez-lui un chemin pour reculer, et faites-le débroussailler maintenant. Le jour même, personne n'aura le temps.")
      ] }
    ]),
    SORT("karl"), SORT("licht"), SORT("char-ref"),
    ALLER("c11r_hommes")
  ]);

  LC.scene("c11r_hommes", { acte: 47, lieu: "baraque-garnison", nomLieu: "La baraque de la garnison, le soir", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le soir, dans la baraque, les trente-deux hommes attendent debout entre les lits. L'opérateur a parlé ; ils connaissent déjà le chiffre de quatre-vingt-dix mille, et la moitié en a rajouté."),
    N("Les douze de la colonne se tiennent près de la porte. Ils sont arrivés de Trières en décembre et n'ont pas défait leurs paquetages. Ceux de l'ancienne garnison ont une femme au bourg pour certains, des dettes au cabaret pour d'autres."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Trente-deux hommes et deux mitrailleuses. Soit on tient un point solidement, soit on tient plusieurs points mal."),
    CHOIX([
      { t: "Tous au gisement, avec les deux MG. Un seul point, tenu.", tag: "Tous au gisement", effets: { colonie: 2, drapeaux: { prepSoldats: "gisement" } }, suite: [
        A("neutre", "Tout le monde au gisement. Les deux MG aux réservoirs. Le château a sa garde."),
        D("karl", "neutre", "La duchesse va le prendre mal.")
      ] },
      { t: "La moitié au gisement, la moitié au château. Une MG de chaque côté.", tag: "Partager", effets: { alexandra: 1, drapeaux: { prepSoldats: "partage" } }, suite: [
        A("neutre", "Seize et seize. Une MG au gisement, l'autre sur la tour de la porte. Les douze de la colonne vont au gisement, avec quatre des nôtres qui connaissent le terrain."),
        D("karl", "neutre", "Vous ne voulez pas les hommes de la Direktorin au château."),
        A("neutre", "Ils ont fusillé quatre-vingt-trois hommes en décembre. Je ne veux pas d'un incident avec la garde ducale pendant le siège.")
      ] },
      { t: "Une section mobile de douze hommes, à cheval et en camion. Le reste au gisement.", tag: "Section mobile", effets: { traits: { lucidite: 0.5 }, rel: { karl: 1 }, drapeaux: { prepSoldats: "mobile" } }, suite: [
        A("neutre", "Vingt au gisement, avec une MG. Douze en section mobile, l'autre MG sur le camion. Ils vont là où ça craque."),
        D("karl", "neutre", "Je prends la section mobile."),
        SI(e => d(e).karlRole === "gisement", [A("neutre", "Vous avez le gisement. La section mobile ira au Feldwebel de la colonne."), D("karl", "exaspere", "Oui. Bien sûr.")])
      ] }
    ]),
    N("Reste le lance-flammes. Le sapeur qui le porte s'est assis sur son lit, le réservoir posé à côté de lui."),
    ENTRE("lf-rad", "neutre"),
    D("lf-rad", "neutre", "Trois charges, Frau Oberleutnant. Ça fait une minute de feu, un peu moins avec le vent. Après, je n'ai plus que mon pistolet."),
    CHOIX([
      { t: "À la porte du château. Le feu dans la voûte, si elle cède.", tag: "La porte", effets: { drapeaux: { prepLF: "porte" } }, suite: [
        A("neutre", "Sous la voûte de la porte du château. Si elle cède, ils entreront à quatre de front dans un passage de pierre de quinze mètres. Une minute, ça suffit.")
      ] },
      { t: "Au gisement. Personne ne met le feu aux réservoirs à part nous.", tag: "Le gisement", effets: { colonie: 1, drapeaux: { prepLF: "gisement" } }, suite: [
        A("neutre", "Au gisement, en dernière ligne, devant les réservoirs."),
        D("karl", "neutre", "Et si les réservoirs sont perdus ?"),
        A("neutre", "Alors il sait ce qu'il a à faire. Ferrand n'aura pas le pétrole."),
        N("Le sapeur regarde le réservoir à côté de lui, puis Adelheid. Il ne pose pas de question.")
      ] },
      { t: "Avec la section mobile, ou avec ceux qui sortiront.", tag: "Mobile", effets: { traits: { lucidite: 0.5 }, drapeaux: { prepLF: "mobile" } }, suite: [
        A("neutre", "Avec ceux qui bougent. Pour défendre une porte, les fusils suffisent. Le feu, je le garde pour un endroit où on ne nous attend pas."),
        D("karl", "neutre", "Vous pensez à Varenne.")
      ] }
    ]),
    SORT("lf-rad"), SORT("karl"),
    ALLER("c11r_conquerir")
  ]);

  LC.scene("c11r_conquerir", { acte: 48, titre: "Tenez ou conquérez", lieu: "etude", nomLieu: "L'étude, la nuit, la caisse de Vogel ouverte", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Minuit, dans l'étude. Adelheid a noté l'ordre de la radio mot pour mot dans son carnet : « Tenez ou conquérez. » La caisse de Vogel est ouverte sur la table. Personne n'est venu la chercher de Trières."),
    P("Elle n'a pas parlé de Varenne. Elle a dit que la méthode lui était indifférente. Avec trente-deux hommes, je ne prendrai pas une ville. Mais je peux lui faire perdre du temps."),
    N("Dans la caisse, il y a le dossier d'Anselme : cartographe de Ferrand, marchand à Vermillon, informateur de Vogel. Il vend des renseignements des deux côtés. En ce moment, il est à Varenne."),
    N("Les greniers de l'armée de Ferrand sont à Varenne, au bord de la rivière : le fourrage de cinq mille chevaux, rassemblé depuis l'automne. Trois jours de marche par le col, une nuit en camion par la route du moulin tant que le pont tient."),
    SI(e => d(e).roiSort === "germie", [P("Il y a aussi la lettre de Ferrand, l'hiver du siège, après qu'on lui a livré le roi de Reyon. Deux pages de remerciements. Il ne m'a jamais rien demandé en échange, ce qui veut dire qu'il compte s'en servir un jour.")]),
    CHOIX([
      { t: "Un raid sur les greniers de Varenne, de nuit. Brûler le fourrage avant qu'il se mette en marche.", tag: "Le raid", si: e => d(e).prepGenie !== "gue", verrou: e => d(e).prepSoldats === "mobile" || d(e).prepLF === "mobile", raison: "Il faudrait des hommes qui bougent et du feu qui les suit : la section mobile, ou le lance-flammes laissé libre.", effets: { colonie: 3, soupcons: 2, drapeaux: { prepAction: "raid" } }, suite: [
        A("neutre", "On va brûler les greniers de Varenne. Pas la ville. Sans fourrage, ses chevaliers ne partiront pas avant que l'herbe repousse."),
        ALLER("c11r_raid")
      ] },
      { t: "Faire croire à Ferrand, par Anselme, que des renforts sont arrivés par le portail.", tag: "Anselme", effets: { traits: { lucidite: 1 }, drapeaux: { prepAction: "anselme" } }, suite: [
        A("neutre", "Anselme vend tout ce qu'il entend. On va lui faire entendre quelque chose."),
        ALLER("c11r_anselme")
      ] },
      { t: "Écrire à Ferrand. Lui rappeler l'hiver du roi de Reyon.", tag: "Écrire au roi", si: e => d(e).roiSort === "germie", effets: { alexandra: 1, drapeaux: { prepAction: "lettre" } }, suite: [
        A("neutre", "J'écris au roi. Il me doit quelque chose, il le sait. Je veux qu'il pèse ce que ça lui coûterait de venir."),
        ALLER("c11r_lettre")
      ] },
      { t: "Rien. Garder chaque homme et chaque litre pour la défense.", tag: "Tenir", effets: { traits: { discipline: 1 }, drapeaux: { prepAction: "rien" } }, suite: [
        A("neutre", "On ne bouge pas. Chaque homme envoyé vers Varenne manquera au gisement le jour où il arrivera."),
        P("Dans le rapport, il faudra expliquer pourquoi je n'ai rien tenté. Trente-deux hommes, un camion, l'essence comptée : ça devrait suffire comme explication."),
        ALLER("c11r_civils")
      ] }
    ])
  ]);

  LC.scene("c11r_raid", { acte: 48, lieu: "greniers-varenne", nomLieu: "Varenne, les greniers au bord de la rivière, deux heures du matin", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true }, [
    N("Le camion descend la route du moulin tous feux éteints, puis le chemin de halage. Douze hommes, une MG, le lance-flammes. Le chauffeur se guide sur la lune et sur la ligne plus claire de l'eau."),
    SI(e => d(e).karlRole === "troupes", [ENTRE("karl", "neutre"), N("Karl est assis à côté du chauffeur. Il a demandé à venir, en rappelant que la manière, c'était lui.")]),
    N("Les greniers sont quatre longs bâtiments de bois, en rang au bord de la rivière. Une sentinelle à chaque bout. De la lumière au corps de garde, et des voix : on y joue aux dés."),
    N("Les sentinelles se sont collées contre le mur, du côté abrité du vent. Personne à Varenne ne croit qu'on puisse venir de Vermillon en une nuit. Avant les camions, personne ne le pouvait."),
    CHOIX([
      { t: "Égorger les deux sentinelles du côté de la rivière. En silence.", tag: "Silence", effets: { traits: { discipline: 0.5 } }, suite: [
        N("Adelheid prend la première. La main gauche sur la bouche, la lame sous l'oreille, vers le haut. L'homme sent la laine mouillée et l'oignon. Il se débat un peu, puis plus du tout."),
        EFFET("decoupe"),
        N("Un soldat de la colonne s'est occupé de l'autre. Il essuie sa baïonnette sur la manche du mort."),
        EFFETS({ drapeaux: { raidDiscret: true } })
      ] },
      { t: "Ne tuer personne si possible. Passer par le toit du grenier du bout.", tag: "Le toit", effets: { traits: { empathie: 0.5 }, soupcons: 1 }, suite: [
        N("Ils montent par le toit du dernier grenier, depuis une charrette. Les bardeaux sont couverts de givre. Un homme glisse et passe à travers, il tombe dans le foin. Il se met à rire tout bas, de nerfs, et quelqu'un lui écrase la main sur la bouche."),
        EFFETS({ drapeaux: { raidDiscret: true, raidSansMort: true } })
      ] },
      { t: "Ouvrir le feu tout de suite. La MG sur le corps de garde, le lance-flammes sur les greniers.", tag: "Le feu", effets: { colonie: 1, traits: { discipline: 0.5, empathie: -0.5 } }, suite: [
        N("La MG tire sur la porte et les fenêtres du corps de garde. Dans la vallée silencieuse, le bruit est énorme. Personne ne sort du bâtiment."),
        EFFET("tir"), EFFET("mort")
      ] }
    ]),
    N("Le sapeur avance jusqu'au premier grenier. Le lance-flammes crache, et le jet passe à travers les planches. Le foin prend d'un coup, avec un grondement."),
    EFFET("flash"),
    N("Deuxième grenier. Troisième. Devant le quatrième, l'appareil hoquette et s'arrête : le réservoir est vide. Le feu du troisième va peut-être gagner le dernier ; avec ce vent, ce n'est pas sûr."),
    N("La cloche de Varenne se met à sonner. Des chevaliers sortent du bourg à moitié habillés, à cru, des lanternes à la main. Le camion attend à trois cents mètres."),
    CHOIX([
      { t: "Repartir tout de suite. Le travail est fait aux trois quarts.", tag: "Repartir", effets: { traits: { discipline: 0.5 }, drapeaux: { raidResultat: "trois-quarts" } }, suite: [
        N("Ils courent jusqu'au camion. Le chauffeur démarre trop tôt ; on hisse le dernier homme par le col de sa capote. Derrière eux, le ciel au-dessus de Varenne est rouge."),
        P("Trois greniers sur quatre. Il lui faudra du fourrage d'ailleurs, et ça prendra du temps.")
      ] },
      { t: "Rester une minute de plus. Des grenades dans le quatrième grenier.", tag: "Finir", effets: { colonie: 2, famille: -2, drapeaux: { raidResultat: "complet", raidPerte: true } }, suite: [
        N("Deux hommes repartent vers le quatrième grenier avec des grenades. L'une entre par la lucarne, le foin s'embrase. Le premier homme revient en courant. Le second, Brückner, est rattrapé par deux cavaliers à dix mètres du camion."),
        EFFET("decoupe"),
        N("Adelheid le voit tomber. Il n'y a plus rien à faire pour lui. Elle frappe deux fois sur la tôle de la cabine, et le camion démarre."),
        P("Quatre greniers, un homme. Brückner. Il avait gagné vingt marks au skat la veille au soir, et il ne les a pas dépensés.")
      ] }
    ]),
    SI(e => d(e).karlRole === "troupes", [D("karl", "neutre", "Bon travail. Maintenant Ferrand sait par où on passe. Il faudra miner le chemin de halage en rentrant."), SORT("karl")]),
    ALLER("c11r_civils")
  ]);

  LC.scene("c11r_anselme", { acte: 48, lieu: "auberge", nomLieu: "L'auberge du bourg, au pont du moulin", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Anselme passe le pont du moulin tous les dix jours, avec sa mule et son étui à cartes. Le 4 mars, il arrive de Varenne. La Feldgendarmerie le laisse passer sans fouille, sur ordre."),
    N("Le soir, il dîne seul à l'auberge du bourg. À la table voisine, deux sous-officiers de la Colonie boivent et parlent un peu trop fort. Ils ont répété la scène l'après-midi, dans la baraque, trois fois."),
    ENTRE("marchandGermie", "neutre"),
    V("Un sous-officier", "…six heures d'ouverture, d'après le radio. Deux compagnies sont passées, et des chars démontés, en pièces, dans les wagons…"),
    V("L'autre", "Baisse la voix. Et parle pas du pont, il est miné depuis hier."),
    N("Anselme continue sa soupe. Quand il a fini, il commande un deuxième verre de vin, et n'y touche pas."),
    CHOIX([
      { t: "En rester là. Un mensonge trop détaillé se voit.", tag: "En rester là", effets: { traits: { lucidite: 1 }, drapeaux: { anselmeDose: "juste" } }, suite: [
        P("Il a entendu deux soûlards parler trop. S'il trouve des preuves trop facilement, il se méfiera. On en reste là.")
      ] },
      { t: "Lui faire « voler » une fausse carte des renforts dans la sacoche d'un des deux.", tag: "La carte", effets: { drapeaux: { anselmeDose: "carte" } }, suite: [
        N("En partant, l'un des sous-officiers laisse sa sacoche sur le banc. Anselme la ramasse et le rattrape dans le couloir pour la lui rendre. Il a eu le temps de l'ouvrir."),
        P("La carte a été dessinée par le lieutenant des pionniers. Elle est bien faite. Si les officiers de Ferrand la vérifient sur le terrain, elle ne tiendra pas une semaine.")
      ] }
    ]),
    SORT("marchandGermie"),
    N("Le lendemain, Anselme repasse le pont dans l'autre sens, vers Varenne, deux jours plus tôt que d'habitude. La sentinelle note l'heure dans le registre."),
    ALLER("c11r_civils")
  ]);

  LC.scene("c11r_lettre", { acte: 48, lieu: "etude", nomLieu: "L'étude, une lettre à un roi", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Elle écrit trois brouillons et brûle les deux premiers. Le troisième fait onze lignes."),
    N("« À Sa Majesté Ferrand, roi de Germie. L'hiver du siège, Vermillon a remis à Votre Majesté le roi de Reyon vivant. Votre Majesté a eu la bonté de m'en remercier par une lettre que j'ai conservée. »"),
    N("« On me dit que des troupes se rassemblent à Varenne. Je suppose qu'elles regardent vers la plaine de Trières, comme tout le monde en ce moment. S'il en était autrement, je me permets de rappeler que la route du sud ne mène qu'à des gens qui ont tenu parole avec vous. »"),
    N("« Elle mène aussi à six puits et à une pompe que personne d'autre que nous ne sait faire marcher. La Colonie revient toujours chercher ce qu'on lui a pris. — A. Stein, Oberleutnant. »"),
    CHOIX([
      { t: "La faire signer aussi par " + "la famille ducale. Deux sceaux valent mieux qu'un.", tag: "Deux sceaux", effets: { alexandra: 2, drapeaux: { lettreSceau: true } }, suite: [
        ENTRE("alexandra", "neutre"),
        N("Alexandra la lit deux fois. Elle barre « Votre Majesté a eu la bonté », écrit « Votre Majesté a bien voulu », puis ajoute une ligne et le sceau de Vermillon sous la signature."),
        D("alexandra", "neutre", e => "Avec ton nom seul, il croira que c'est la Colonie qui a peur, " + appel(e) + ". Avec le mien en plus, il saura que le duché n'a pas l'intention de lui ouvrir les portes."),
        SORT("alexandra")
      ] },
      { t: "La signer seule. C'est une affaire de la Colonie.", tag: "Seule", effets: { colonie: 1, drapeaux: { lettreSceau: false } }, suite: [
        P("Si Berlin trouve à redire à cette lettre, il vaut mieux qu'il n'y ait que mon nom dessus.")
      ] }
    ]),
    N("Un cavalier du duché la porte à Varenne. Il revient au bout de six jours sans réponse écrite, mais avec une bourse de vingt pièces d'argent, que le roi lui a fait donner « pour le chemin »."),
    P("Il a lu, et il veut que je le sache. Pour le reste, il ne s'engage à rien."),
    ALLER("c11r_civils")
  ]);

  LC.scene("c11r_civils", { acte: 48, lieu: "village", nomLieu: "Les villages du col, sur la route de Varenne", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Entre le château et le col, il y a quatre villages : deux cent quarante feux, des bergers, des charbonniers, des femmes qui filent la laine pour les marchands de Varenne."),
    N("Si Ferrand descend par le col, c'est par chez eux qu'il passera en premier. Depuis une semaine, ils regardent passer les camions de la Colonie depuis le pas de leur porte."),
    ENTRE("paysan", "neutre"),
    D("paysan", "neutre", "On a entendu dire qu'il y aurait la guerre au printemps. Ce qu'on voudrait savoir, c'est si on part, si on reste, ou si on cache les bêtes dans la montagne. Avant les agneaux, si possible."),
    CHOIX([
      { t: "Les faire descendre au château avec le grain et les bêtes. Ferrand trouvera des villages vides.", tag: "Évacuer", effets: { alexandra: 2, traits: { empathie: 1 }, drapeaux: { prepCivils: "evacues" } }, suite: [
        A("neutre", "Vous descendez au château avec le grain, les bêtes et les outils. Ce que vous laisserez, ses soldats le mangeront."),
        D("paysan", "neutre", "Et les maisons ?"),
        A("neutre", "Elles resteront. Peut-être qu'il les brûlera, peut-être pas. Vous serez vivants pour les reconstruire."),
        P(e => "Deux cent quarante familles dans les granges du château. " + Chef(e) + " va devoir les nourrir pendant tout le siège.")
      ] },
      { t: "Réquisitionner le grain et les chevaux pour la Colonie. Les gens restent.", tag: "Réquisitionner", effets: { colonie: 3, alexandra: -3, traits: { empathie: -0.5 }, drapeaux: { prepCivils: "requisition" } }, suite: [
        A("neutre", "Le grain et les chevaux partent au gisement, contre des bons de la Colonie, remboursables après la guerre. Vous gardez de quoi tenir trois semaines. Vous restez chez vous."),
        D("paysan", "neutre", "Et quand ceux de Germie arriveront, ils trouveront des greniers vides et ils croiront qu'on cache."),
        A("neutre", "Montrez-leur les bons. Ils comprendront qui a tout pris."),
        N("Il plie le bon en quatre et le met dans sa ceinture, sans le lire.")
      ] },
      { t: "Leur laisser le choix. Ceux qui veulent descendre, descendent.", tag: "Le choix", effets: { traits: { lucidite: 0.5 }, drapeaux: { prepCivils: "libres" } }, suite: [
        A("neutre", "Ceux qui veulent descendre au château avec leurs bêtes peuvent le faire. Personne n'y sera obligé."),
        N("Environ un tiers descend. Les autres restent : les vieux, ceux qui ont vu passer Reyon sans perdre plus que des poules, et ceux qui pensent qu'un roi qui veut le duché n'a pas intérêt à brûler ses futurs sujets.")
      ] }
    ]),
    SORT("paysan"),
    ALLER("c11r_armes")
  ]);

  LC.scene("c11r_armes", { acte: 48, lieu: "armurerie", nomLieu: "L'armurerie de la tour est", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Il y a quarante-quatre fusils de trop dans l'armurerie de la tour est. Ceux des fusillés de Trières, renvoyés avec la colonne ; ceux des réformateurs de Vermillon ; ceux des morts de l'hiver."),
    N("Avec, trente cartouches par arme, et six de plus pour l'entraînement. Les caisses sont empilées sous la fenêtre, marquées à la peinture blanche."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Je sais à quoi vous pensez en regardant ces caisses. Ne le faites pas. On ne récupère jamais tous les fusils qu'on distribue. Un homme qui a appris à tirer sur un chevalier de Germie saura tirer sur nous dans cinq ans."),
    D("karl", "neutre", "Si on tient ce pays avec si peu d'hommes depuis quatre ans, c'est parce qu'eux n'ont pas de fusils. Une bataille ne vaut pas de perdre ça."),
    P("Dans cinq ans, peut-être. Dans six semaines, Ferrand sera devant le château. Les deux sont vrais en même temps."),
    CHOIX([
      { t: "Garder les fusils sous clé. Karl a raison.", tag: "Sous clé", effets: { colonie: 2, rel: { karl: 1 }, drapeaux: { prepArmes: "aucune" } }, suite: [
        A("neutre", "Ils restent sous clé. Les gens du duché se battront avec ce qu'ils ont."),
        D("karl", "neutre", "Bien. Je ne le mentionnerai pas dans mon rapport.")
      ] },
      { t: "Armer quarante hommes du duché, choisis par le capitaine. Et les former.", tag: "Armer quarante", effets: { colonie: -3, alexandra: 3, soupcons: 2, rel: { karl: -2 }, drapeaux: { prepArmes: "quarante" } }, suite: [
        A("neutre", "Quarante. Le capitaine les choisit, Licht et le Feldwebel les forment, six cartouches chacun pour apprendre. On récupère les fusils après la guerre."),
        D("karl", "colereFroide", "Vous n'en récupérerez pas la moitié."),
        A("neutre", "J'aurai la liste. Quarante noms, avec le numéro de chaque arme. Elle partira avec le rapport."),
        D("karl", "neutre", "Une liste de gens à fusiller plus tard, en somme."),
        A("neutre", "Si c'est nécessaire, oui.")
      ] },
      { t: "Armer seulement la garde personnelle de la duchesse. Douze hommes.", tag: "La garde", effets: { alexandra: 2, rel: { karl: -1 }, drapeaux: { prepArmes: "garde" } }, suite: [
        A("neutre", "Douze. La garde de la duchesse. Ils restent au château, dans la tour du logis, et pendant la guerre ils sont sous mes ordres."),
        D("karl", "neutre", "Une garde personnelle avec des fusils de la Colonie. Douze, ça se surveille. Quarante paysans dans les champs, non."),
        A("neutre", "Si elle meurt, on n'a plus personne pour tenir le duché. Ni pour nous, ni contre nous.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c11r_soiree")
  ]);
})();
