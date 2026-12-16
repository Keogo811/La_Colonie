/* Chapitre XI — route radicale, actes 47 et 48 : ce que la Colonie prépare. Le génie, le char, les hommes, le lance-flammes ;
   « tenez ou conquérez » ; les villages du col ; les fusils de réserve. Chaque choix est gardé dans drapeaux.prep* pour la bataille. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant, chef, Chef } = LC.c11;

  LC.scene("c11r_genie", { acte: 47, titre: "Le Béton", lieu: "petrole", nomLieu: "Le gisement, la carte sur le capot", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Ils déplient la carte sur le capot de la voiture, au bord du gisement, parce que c'est là que la Direktorin a dit que tout se jouait."),
    N("Six puits, deux réservoirs, la pompe, la baraque des ouvriers. Une route de terre jusqu'au château, une autre vers le col de Sarre et Varenne. Entre les deux, la Sorne, un gué, et le pont de pierre du moulin."),
    ENTRE("karl", "neutre"), ENTRE("officier", "neutre"),
    D("officier", "neutre", "Si je bétonne ici, je vous fais quatre casemates autour des réservoirs, avec des créneaux pour les MG. Des chevaliers ne les prendront pas. Mais ils pourront passer à côté, et aller au château."),
    D("karl", "neutre", "Le château est en pierre depuis trois siècles. Il a tenu contre Reyon sans nous. Le gisement n'a jamais été défendu par personne."),
    D("officier", "neutre", "Si je mine le gué et que je fais sauter le pont du moulin, Ferrand doit passer par le col, en une seule colonne, sur une route que vous voyez depuis la tour est. Mais je vous coupe aussi le commerce avec Varenne pendant un an, et la duchesse ne sera pas contente."),
    D("officier", "neutre", "Ou bien je creuse au col. Une ligne de fossés et de barbelés, en travers de la route, là où elle se resserre. On l'arrête avant qu'il voie la vallée. Mais si on la tourne, elle ne sert plus à rien, et il y a des sentiers."),
    P("Trois réponses honnêtes. Aucune ne couvre tout. La Direktorin a dit : le pétrole et les intérêts de la Colonie. Elle n'a pas dit lequel des deux d'abord. Elle me laisse le choix pour voir ce que je choisis."),
    CHOIX([
      { t: "Bétonner le gisement. Les puits d'abord : c'est l'ordre.", tag: "Les puits", effets: { colonie: 3, drapeaux: { prepGenie: "gisement" } }, suite: [
        A("neutre", "Le gisement. Quatre casemates, les réservoirs enterrés à moitié, le barbelé tout autour. C'est ce qu'elle a nommé."),
        D("karl", "neutre", "C'est ce qu'elle a nommé. C'est aussi ce qu'elle vérifiera en premier. Vous ne vous trompez jamais de lecteur, Stein."),
        D("officier", "neutre", "Trois semaines de béton. Je commence demain.")
      ] },
      { t: "Miner le gué, faire sauter le pont : obliger Ferrand à passer par le col.", tag: "Le gué et le pont", effets: { traits: { lucidite: 0.5 }, drapeaux: { prepGenie: "gue" } }, suite: [
        A("neutre", "Le gué, et le pont du moulin. On ne garde pas une vallée, on garde une porte. Je veux qu'il n'y en ait plus qu'une."),
        D("officier", "neutre", "Soixante mines dans le gué, ça fait un gué où personne ne passera plus jamais, même après la guerre. Il faudra des années pour les retrouver toutes."),
        A("neutre", "Notez l'emplacement de chacune. Les années, on les aura peut-être."),
        D("karl", "neutre", "Et la duchesse ?"),
        A("neutre", "Je la préviendrai avant qu'elle entende l'explosion. Pas avant qu'on l'ait décidé.")
      ] },
      { t: "Creuser au col. L'arrêter avant qu'il voie la vallée.", tag: "Le col", effets: { traits: { discipline: 0.5 }, rel: { karl: 1 }, drapeaux: { prepGenie: "col" } }, suite: [
        A("neutre", "Le col. On le reçoit là où la route se serre, avec le barbelé et les MG. Si ses hommes ne voient jamais la vallée, ils ne voient jamais le pétrole."),
        D("karl", "neutre", "C'est ce que j'aurais fait. Ce qui veut dire que Ferrand l'a prévu aussi. Je vous préviens : les sentiers des bergers passent au-dessus de la route, à l'est."),
        CHOIX([
          { t: "« Alors on mine les sentiers aussi. Une vingtaine de mines. »", tag: "Miner les sentiers", effets: { drapeaux: { prepSentiers: true } }, suite: [
            A("neutre", "Vingt mines sur les sentiers, les plus étroits. Le reste au col."),
            D("officier", "neutre", "Des bergers sauteront dessus avant les soldats de Germie, Frau Oberleutnant. Ils passent par là au printemps."),
            A("neutre", "Faites prévenir les villages. S'ils passent quand même, ils auront été prévenus.")
          ] },
          { t: "« On ne peut pas tout fermer. On regardera les sentiers. »", tag: "Les surveiller", effets: { traits: { lucidite: 0.5 } }, suite: [
            A("neutre", "On ne ferme pas une montagne. On postera deux hommes au-dessus des sentiers avec une fusée éclairante."),
            D("karl", "neutre", "Deux hommes qu'on ne reverra pas, s'il passe par là. Mais vous saurez qu'il est passé.")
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
      N("Licht a fait chauffer le moteur pendant une demi-heure pour ne pas l'abîmer au froid. Le char tremble doucement contre le mur des écuries. Les chevaux, de l'autre côté, ne s'y habituent toujours pas."),
      D("licht", "neutre", "Tu veux savoir où le mettre, Adel. Moi, je te dirais où il sert le plus. Mais je ne sais pas où il sert le plus. Je sais seulement où il tient le mieux."),
      A("neutre", "Dis-moi où il tient le mieux."),
      D("licht", "determination", "Derrière quelque chose. Un char à découvert contre des chevaliers, ça va une heure. Après, ils comprennent qu'il faut viser les chenilles, ou monter dessus avec une hache. Ils ne sont pas idiots. Ils ont vu le premier."),
      P("Il a dix-neuf ans. Il parle de la mort de son équipage comme d'un problème de mécanique. C'est peut-être la seule façon d'en parler.")
    ], [
      ENTRE("char-ref", "neutre"),
      N("Le chef de char est un Unteroffizier de Silésie, la trentaine, qui fume la pipe à l'envers pour que le vent ne l'éteigne pas. Il ne connaît pas la vallée. Il veut qu'on lui dise où, et il ira."),
      D("char-ref", "neutre", "Où vous voulez, Frau Oberleutnant. Mais à couvert. Un char tout seul dans un champ, les chevaliers finissent par comprendre qu'il faut viser les chenilles."),
      P("Le char de Licht. Un autre que lui à l'intérieur. Je ne dois pas y penser, et je pense à ça.")
    ]),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", e => "Quatre-vingts obus, Stein. C'est notre seule artillerie. " + ({ gisement: "Avec vos casemates, un char au gisement, c'est un fort.", gue: "Si vous fermez le gué, le seul passage est le col. Un char au débouché du col, c'est une porte fermée.", col: "Avec vos fossés au col, le char derrière la ligne, c'est un clou dans une planche." }[d(e).prepGenie] || "")),
    CHOIX([
      { t: "Au gisement, enterré jusqu'à la tourelle, au milieu des casemates.", tag: "Au gisement", effets: { colonie: 2, drapeaux: { prepChar: "gisement" } }, suite: [
        A("neutre", "Au gisement. On l'enterre jusqu'au bas de la tourelle. Il ne bouge plus. Il tire."),
        SI(vivant, [D("licht", "neutre", "Un blockhaus, alors. Ça me va. On sera au chaud, au moins.")])
      ] },
      { t: "Au château, derrière la porte principale, pour la défendre.", tag: "Au château", effets: { alexandra: 2, drapeaux: { prepChar: "chateau" } }, suite: [
        A("neutre", "Au château. Derrière la porte principale. Si Ferrand arrive à la porte, il trouvera le canon en face."),
        D("karl", "mepris", "Vous mettez le seul canon du sud à défendre une famille."),
        A("neutre", "Je mets le seul canon du sud là où Ferrand voudra entrer. S'il prend le château, il prend le duché, et le gisement avec. Les puits ne se gouvernent pas tout seuls."),
        SI(vivant, [D("licht", "joie", "Et je serai à côté de la duchesse. Enfin, du char. Je veux dire, le char sera… Oui. Bien."), EFFETS({ fn: rom("romLicht", 0.3) })])
      ] },
      { t: "Caché dans la forêt de Malvau, en réserve. Il sort au moment choisi.", tag: "En réserve", effets: { traits: { lucidite: 1 }, drapeaux: { prepChar: "reserve" } }, suite: [
        A("neutre", "Ni l'un ni l'autre. Dans la forêt, sous les branches, à mi-chemin du col et du château. Ferrand ne saura pas où il est. Il sortira une seule fois, là où ça comptera."),
        D("karl", "neutre", "C'est la meilleure utilisation d'un char. C'est aussi celle où l'on se trompe de moment."),
        A("neutre", "Alors je ne me tromperai pas de moment.")
      ] },
      { t: "Au col, derrière la ligne du génie, à tirer sur la colonne dès qu'elle paraît.", tag: "Au col", si: e => d(e).prepGenie !== "gisement", effets: { rel: { karl: 1 }, drapeaux: { prepChar: "col" } }, suite: [
        A("neutre", "Au col. Derrière le barbelé. Il tire dès que la tête de colonne paraît, et il ne s'arrête pas."),
        D("karl", "neutre", "Bien. Vous lui gagnez les premières heures. Après, il faudra qu'il recule sans chemin derrière lui. Préparez-lui un chemin.")
      ] }
    ]),
    SORT("karl"), SORT("licht"), SORT("char-ref"),
    ALLER("c11r_hommes")
  ]);

  LC.scene("c11r_hommes", { acte: 47, lieu: "baraque-garnison", nomLieu: "La baraque de la garnison, le soir", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le soir, dans la baraque. Les trente-deux hommes sont au garde-à-vous entre les lits. Ils savent ce que la radio a dit : l'opérateur a parlé, comme les opérateurs parlent toujours."),
    N("Les douze de la colonne se tiennent à part, près de la porte. Ils ne sont pas d'ici. Ils ne le cachent pas. Les vingt de l'ancienne garnison ont des femmes au bourg, pour certains, et des dettes au cabaret."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Trente-deux hommes et deux mitrailleuses. Vous pouvez les mettre ensemble, et tenir un point. Ou les répartir, et tenir un peu chaque point."),
    CHOIX([
      { t: "Tous au gisement, avec les deux MG. Un seul point, tenu.", tag: "Tous au gisement", effets: { colonie: 2, drapeaux: { prepSoldats: "gisement" } }, suite: [
        A("neutre", "Tous au gisement. Les deux MG aux réservoirs. Le château se défendra avec ses propres hommes."),
        D("karl", "neutre", "La Direktorin aimera ce rapport. La duchesse, moins.")
      ] },
      { t: "La moitié au gisement, la moitié au château. Une MG de chaque côté.", tag: "Partager", effets: { alexandra: 1, drapeaux: { prepSoldats: "partage" } }, suite: [
        A("neutre", "Seize et seize. Une MG au gisement, une sur la tour de la porte. Les douze de la colonne au gisement, avec quatre des nôtres pour leur montrer le terrain."),
        D("karl", "neutre", "Vous gardez les hommes de la Direktorin loin de la duchesse. C'est délicat de votre part."),
        A("neutre", "C'est prudent. Ils ont fusillé quatre-vingt-trois hommes contre un bunker. Je ne veux pas les voir s'énerver dans la cour d'une adolescente.")
      ] },
      { t: "Une section mobile de douze hommes, à cheval et en camion. Le reste au gisement.", tag: "Section mobile", effets: { traits: { lucidite: 0.5 }, rel: { karl: 1 }, drapeaux: { prepSoldats: "mobile" } }, suite: [
        A("neutre", "Vingt au gisement, avec une MG. Douze en section mobile, avec l'autre MG sur le camion. Ils vont là où ça casse."),
        D("karl", "neutre", "Je la prends. C'est le seul poste où l'on fait autre chose qu'attendre."),
        SI(e => d(e).karlRole === "gisement", [A("neutre", "Non. Vous avez le gisement. La section mobile, c'est le Feldwebel de la colonne."), D("karl", "exaspere", "…Évidemment.")])
      ] }
    ]),
    N("Reste le lance-flammes. Le sapeur qui le porte s'est assis sur son lit, le réservoir à côté de lui, comme un sac de voyage."),
    ENTRE("lf-rad", "neutre"),
    D("lf-rad", "neutre", "Trois charges, Frau Oberleutnant. Une minute de feu en tout. Après, c'est un tuyau."),
    CHOIX([
      { t: "À la porte du château. Le feu dans la voûte, si elle cède.", tag: "La porte", effets: { drapeaux: { prepLF: "porte" } }, suite: [
        A("neutre", "Sous la voûte de la porte. Si elle cède, ils entrent à quatre de front, dans un couloir de pierre. Une minute suffit.")
      ] },
      { t: "Au gisement. Personne ne met le feu aux réservoirs à part nous.", tag: "Le gisement", effets: { colonie: 1, drapeaux: { prepLF: "gisement" } }, suite: [
        A("neutre", "Au gisement. À la dernière ligne, devant les réservoirs. Si quelqu'un doit mettre le feu au pétrole, ce sera nous, et au moment où on l'aura décidé."),
        P("Je n'ai pas dit à voix haute ce que je viens de décider. Karl l'a entendu quand même.")
      ] },
      { t: "Avec la section mobile, ou avec ceux qui sortiront.", tag: "Mobile", effets: { traits: { lucidite: 0.5 }, drapeaux: { prepLF: "mobile" } }, suite: [
        A("neutre", "Avec ceux qui bougent. Le feu sert à surprendre. Une porte, on la défend avec des fusils."),
        D("karl", "neutre", "Vous avez une idée derrière la tête, Stein. Elle s'appelle Varenne, je suppose.")
      ] }
    ]),
    SORT("lf-rad"), SORT("karl"),
    ALLER("c11r_conquerir")
  ]);

  LC.scene("c11r_conquerir", { acte: 48, titre: "Tenez ou conquérez", lieu: "etude", nomLieu: "L'étude, la nuit, la caisse de Vogel ouverte", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Tenez, ou conquérez. Adelheid relit la phrase dans son carnet, à minuit, dans l'étude. La caisse de Vogel est ouverte à côté d'elle. Elle ne l'a pas renvoyée à Trières : la Direktorin n'a pas eu le temps de la réclamer."),
    P("Tenir, je sais ce que c'est. Conquérir, avec trente-deux hommes et un char. Elle ne m'a pas demandé de prendre Varenne. Elle m'a dit que je pouvais."),
    N("Dans la caisse, le dossier d'Anselme, le cartographe de Ferrand, qui a été son marchand à Vermillon, puis l'informateur de Vogel. Il vend dans les deux sens. Il est à Varenne en ce moment."),
    N("Sur la carte, Varenne : les greniers de l'armée de Ferrand, au bord de la rivière. Le fourrage de cinq mille chevaux, rassemblé depuis l'automne. Trois jours de marche par le col, une nuit en camion par la route du moulin, tant que le pont existe."),
    SI(e => d(e).roiSort === "germie", [P("Et la lettre « entre amis », de l'hiver du siège. Ferrand m'a remerciée pour le roi de Reyon. Il me doit quelque chose, à sa façon. Les rois ne paient pas toujours leurs dettes, mais ils s'en souviennent.")]),
    CHOIX([
      { t: "Un raid sur les greniers de Varenne, de nuit. Brûler le fourrage avant qu'il se mette en marche.", tag: "Le raid", si: e => d(e).prepGenie !== "gue", verrou: e => d(e).prepSoldats === "mobile" || d(e).prepLF === "mobile", raison: "Il faudrait des hommes qui bougent et du feu qui les suit : la section mobile, ou le lance-flammes laissé libre.", effets: { colonie: 3, soupcons: 2, drapeaux: { prepAction: "raid" } }, suite: [
        A("neutre", "On brûle Varenne. Pas la ville. Les greniers. Une armée de chevaliers sans fourrage, c'est une armée à pied dans quinze jours."),
        ALLER("c11r_raid")
      ] },
      { t: "Faire croire à Ferrand, par Anselme, que des renforts sont arrivés par le portail.", tag: "Anselme", effets: { traits: { lucidite: 1 }, drapeaux: { prepAction: "anselme" } }, suite: [
        A("neutre", "Anselme vend tout ce qu'on lui donne. On va lui donner quelque chose."),
        ALLER("c11r_anselme")
      ] },
      { t: "Écrire à Ferrand. Lui rappeler l'hiver du roi de Reyon.", tag: "Écrire au roi", si: e => d(e).roiSort === "germie", effets: { alexandra: 1, drapeaux: { prepAction: "lettre" } }, suite: [
        A("neutre", "J'écris au roi. Pas pour le supplier. Pour lui rappeler ce qu'il me doit, et ce que ça lui coûterait de l'oublier."),
        ALLER("c11r_lettre")
      ] },
      { t: "Rien. Garder chaque homme et chaque litre pour la défense.", tag: "Tenir", effets: { traits: { discipline: 1 }, drapeaux: { prepAction: "rien" } }, suite: [
        A("neutre", "On tient. Chaque homme qui part vers Varenne est un homme qui ne sera pas au gisement quand il faudra."),
        P("Elle a écrit « ou conquérez ». Elle saura que j'ai choisi de ne pas le faire. Elle saura aussi pourquoi, si je l'écris bien."),
        ALLER("c11r_civils")
      ] }
    ])
  ]);

  LC.scene("c11r_raid", { acte: 48, lieu: "camp-germie", nomLieu: "Varenne, les greniers au bord de la rivière, deux heures du matin", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true }, [
    N("Le camion roule tous feux éteints sur la route du moulin, puis sur le chemin de halage. Douze hommes, une MG, le lance-flammes. Le chauffeur conduit à la lune."),
    SI(e => d(e).karlRole === "troupes", [ENTRE("karl", "neutre"), N("Karl est assis à côté du chauffeur. Il a insisté. « Vous décidez où, je décide comment. Ce soir, c'est comment. »")]),
    N("Les greniers de Varenne sont quatre longs bâtiments de bois au bord de la rivière, avec des sentinelles aux deux bouts. Les bannières de Ferrand pendent au-dessus de la porte principale. Il y a de la lumière dans le corps de garde."),
    N("Il fait froid. Les sentinelles se tiennent contre le mur du côté du vent. Personne n'imagine qu'on puisse venir de Vermillon en une nuit. Il y a quatre ans, personne n'aurait pu."),
    CHOIX([
      { t: "Égorger les deux sentinelles du côté de la rivière. En silence.", tag: "Silence", effets: { traits: { discipline: 0.5 } }, suite: [
        N("Adelheid prend la première elle-même. Une main sur la bouche, la dague sous l'oreille. L'homme a une odeur de laine mouillée et d'oignon. Il ne fait presque pas de bruit."),
        EFFET("decoupe"),
        N("Le soldat de la colonne a pris la deuxième. Le chemin est ouvert."),
        EFFETS({ drapeaux: { raidDiscret: true } })
      ] },
      { t: "Ne tuer personne si possible. Passer par le toit du grenier du bout.", tag: "Le toit", effets: { traits: { empathie: 0.5 }, soupcons: 1 }, suite: [
        N("Ils passent par le toit du dernier grenier, en se faisant la courte échelle sur une charrette. Les bardeaux sont gelés, ils glissent. Un homme tombe à l'intérieur, sur le foin, sans se faire mal. Il rit nerveusement. Personne ne l'entend."),
        EFFETS({ drapeaux: { raidDiscret: true, raidSansMort: true } })
      ] },
      { t: "Ouvrir le feu tout de suite. La MG sur le corps de garde, le lance-flammes sur les greniers.", tag: "Le feu", effets: { colonie: 1, traits: { discipline: 0.5, empathie: -0.5 } }, suite: [
        N("La MG ouvre le feu sur la porte du corps de garde. Le bruit est énorme dans la nuit de la vallée. Les vitres éclatent. Personne ne sort."),
        EFFET("tir"), EFFET("mort")
      ] }
    ]),
    N("Le sapeur avance jusqu'au premier grenier. Le jet de feu traverse les planches comme si elles étaient en papier. Le foin prend avec un bruit de vent qui se lève."),
    EFFET("flash"),
    N("Le deuxième grenier. Le troisième. Au quatrième, le réservoir crache, tousse, s'arrête. Il reste deux greniers debout ; le feu du troisième les atteindra peut-être, peut-être pas."),
    N("La cloche de Varenne se met à sonner. Des chevaliers sortent du bourg à moitié habillés, sans selle, avec des lanternes. Le camion est à trois cents mètres."),
    CHOIX([
      { t: "Repartir tout de suite. Le travail est fait aux trois quarts.", tag: "Repartir", effets: { traits: { discipline: 0.5 }, drapeaux: { raidResultat: "trois-quarts" } }, suite: [
        N("Ils courent jusqu'au camion. Le chauffeur démarre avant que le dernier soit monté ; on le hisse par le col de sa capote. Derrière eux, Varenne est rouge jusqu'aux nuages."),
        P("Trois greniers sur quatre. Ferrand mangera moins, et plus tard. C'est déjà quelque chose.")
      ] },
      { t: "Rester une minute de plus. Des grenades dans le quatrième grenier.", tag: "Finir", effets: { colonie: 2, famille: -2, drapeaux: { raidResultat: "complet", raidPerte: true } }, suite: [
        N("Deux hommes courent au quatrième grenier, grenades dégoupillées. L'une passe par la lucarne. Le foin prend. Le premier homme revient. Le second est pris par les chevaliers à dix mètres du camion."),
        EFFET("decoupe"),
        N("Adelheid voit l'épée tomber. Elle voit aussi qu'il n'y a rien à faire. Elle tape sur la tôle de la cabine. Le camion part."),
        P("Un homme pour quatre greniers. C'est un bon compte, sur un rapport. Il s'appelait Brückner. Il avait gagné vingt marks au skat la veille.")
      ] }
    ]),
    SI(e => d(e).karlRole === "troupes", [D("karl", "neutre", "C'était propre. Ferrand saura demain matin que la vallée n'est pas sans défense. Il saura aussi exactement par où nous sommes passés. Faites-y miner quelque chose."), SORT("karl")]),
    ALLER("c11r_civils")
  ]);

  LC.scene("c11r_anselme", { acte: 48, lieu: "route-controle", nomLieu: "Le poste de la Feldgendarmerie, au pont du moulin", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Anselme passe le pont du moulin tous les dix jours, avec sa mule et ses cartes. Le 4 mars, il le passe à l'aller. La Feldgendarmerie le laisse passer, comme d'habitude. Elle a reçu des ordres."),
    N("À l'auberge du bourg, il dîne seul. À la table d'à côté, deux sous-officiers de la Colonie boivent trop et parlent trop fort. C'est un rôle qu'ils ont répété trois fois l'après-midi, dans la baraque, devant Adelheid."),
    ENTRE("marchandGermie", "neutre"),
    V("Un sous-officier", "…six heures d'ouverture, qu'il a dit, le radio. Six heures. Et ils ont fait passer deux compagnies, et les pièces de quatre chars, démontés, dans les wagons…"),
    V("L'autre", "Tais-toi, imbécile. Le pont, au sud, il est miné maintenant. Si ça se sait…"),
    N("Anselme ne lève pas les yeux de sa soupe. Il la finit. Il commande un deuxième verre. Il ne le boit pas."),
    CHOIX([
      { t: "En rester là. Un mensonge trop détaillé se voit.", tag: "En rester là", effets: { traits: { lucidite: 1 }, drapeaux: { anselmeDose: "juste" } }, suite: [
        P("Une phrase entendue dans une auberge vaut plus qu'un document volé. Il croira l'avoir trouvée lui-même.")
      ] },
      { t: "Lui faire « voler » une fausse carte des renforts dans la sacoche d'un des deux.", tag: "La carte", effets: { drapeaux: { anselmeDose: "carte" } }, suite: [
        N("En partant, l'un des deux sous-officiers oublie sa sacoche sur le banc. Anselme se lève pour la lui rapporter. Il la rapporte. Il a eu le temps de l'ouvrir dans le couloir."),
        P("La carte est bonne. Trop bonne, peut-être. Ferrand a des officiers qui savent qu'on ne laisse pas traîner ce genre de carte. Ou peut-être pas.")
      ] }
    ]),
    SORT("marchandGermie"),
    N("Le lendemain, Anselme repasse le pont dans l'autre sens, vers Varenne, avec deux jours d'avance sur son habitude. La sentinelle note l'heure. Adelheid aussi."),
    ALLER("c11r_civils")
  ]);

  LC.scene("c11r_lettre", { acte: 48, lieu: "etude", nomLieu: "L'étude, une lettre à un roi", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Elle écrit trois brouillons. Elle brûle les deux premiers. Le troisième fait onze lignes."),
    N("« À Sa Majesté Ferrand, roi de Germie. L'hiver du siège, Vermillon vous a remis le roi de Reyon, vivant, en échange d'une amitié. Votre Majesté a répondu par une lettre que je garde. »"),
    N("« J'apprends que des troupes se rassemblent à Varenne. Je ne doute pas qu'elles regardent vers le nord, où les affaires de la plaine de Trières intéressent tout le monde. Je me permets de rappeler que la route du sud mène à un pays qui a tenu sa parole. »"),
    N("« Elle mène aussi à six puits, deux réservoirs, et une pompe qui ne fonctionne qu'entre nos mains. Ce qu'on prend par la force à la Colonie, on ne le garde que le temps qu'elle revienne. — A. Stein, Oberleutnant. »"),
    CHOIX([
      { t: "La faire signer aussi par " + "la famille ducale. Deux sceaux valent mieux qu'un.", tag: "Deux sceaux", effets: { alexandra: 2, drapeaux: { lettreSceau: true } }, suite: [
        ENTRE("alexandra", "neutre"),
        N("Alexandra lit la lettre deux fois. Elle prend la plume, ajoute une ligne sous la signature : « Vermillon se souvient aussi. — A. S. v. B. »"),
        D("alexandra", "neutre", e => "Il nous respecte un peu, " + appel(e) + ". Moi, parce que je lui ai donné un roi. Toi, parce qu'il a peur de toi. Il faut les deux noms."),
        SORT("alexandra")
      ] },
      { t: "La signer seule. C'est une affaire de la Colonie.", tag: "Seule", effets: { colonie: 1, drapeaux: { lettreSceau: false } }, suite: [
        P("Si Ferrand répond, il répondra à la Colonie. Si quelqu'un doit être pendu pour cette lettre, ce sera moi.")
      ] }
    ]),
    N("Un cavalier du duché la porte à Varenne le lendemain. Il revient six jours plus tard, sans réponse, mais vivant, avec une bourse que le roi lui a fait remettre pour sa peine."),
    P("Pas de réponse. Une bourse au messager. Ferrand a lu, et il veut que je le sache. Il ne veut pas encore que je sache ce qu'il en pense."),
    ALLER("c11r_civils")
  ]);

  LC.scene("c11r_civils", { acte: 48, lieu: "village", nomLieu: "Les villages du col, sur la route de Varenne", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Il y a quatre villages entre le château et le col. Deux cent quarante feux. Des bergers, des charbonniers, des femmes qui filent la laine pour les marchands de Varenne."),
    N("Quand Ferrand descendra, il passera chez eux d'abord. Il prendra leur grain, leurs bêtes, leurs fils pour porter les échelles. Ils le savent. Ils regardent passer les camions de la Colonie sans rien dire depuis une semaine."),
    ENTRE("paysan", "neutre"),
    D("paysan", "neutre", "On nous a dit qu'il y aurait la guerre au printemps. On voudrait savoir ce que la Colonie veut qu'on fasse. Partir, rester, ou cacher les bêtes."),
    CHOIX([
      { t: "Les faire descendre au château avec le grain et les bêtes. Ferrand trouvera des villages vides.", tag: "Évacuer", effets: { alexandra: 2, traits: { empathie: 1 }, drapeaux: { prepCivils: "evacues" } }, suite: [
        A("neutre", "Vous descendez au château, avec le grain, les bêtes et les outils. Tout ce qui se mange. Ce que vous laissez, Ferrand le mangera."),
        D("paysan", "neutre", "Et les maisons ?"),
        A("neutre", "Les maisons restent. On ne mange pas les maisons."),
        P(e => "Deux cent quarante feux au château. " + Chef(e) + " devra nourrir tout le monde. Mais les soldats de Ferrand arriveront affamés devant les murs, pas rassasiés.")
      ] },
      { t: "Réquisitionner le grain et les chevaux pour la Colonie. Les gens restent.", tag: "Réquisitionner", effets: { colonie: 3, alexandra: -3, traits: { empathie: -0.5 }, drapeaux: { prepCivils: "requisition" } }, suite: [
        A("neutre", "Le grain et les chevaux partent au gisement, contre des bons de la Colonie. Vous restez. Vous gardez de quoi tenir trois semaines."),
        D("paysan", "neutre", "Et quand Ferrand arrivera, on lui dira que la Colonie a tout pris."),
        A("neutre", "Dites-le-lui. Il vous croira. Il ne vous prendra que ce qui reste."),
        P("C'est la méthode de Karl. Elle marche. Je viens de la choisir.")
      ] },
      { t: "Leur laisser le choix. Ceux qui veulent descendre, descendent.", tag: "Le choix", effets: { traits: { lucidite: 0.5 }, drapeaux: { prepCivils: "libres" } }, suite: [
        A("neutre", "Ceux qui veulent descendre au château, descendent, avec leurs bêtes. Les autres restent. Je ne force personne."),
        N("Un tiers descend. Les autres restent pour la plupart : les vieux, ceux qui ont déjà vu passer Reyon, ceux qui pensent qu'un roi qui veut un duché ne brûle pas ses futurs sujets."),
        P("Ils ont peut-être raison. Je n'en sais rien. Je leur ai laissé le droit de se tromper.")
      ] }
    ]),
    SORT("paysan"),
    ALLER("c11r_armes")
  ]);

  LC.scene("c11r_armes", { acte: 48, lieu: "armurerie", nomLieu: "L'armurerie de la tour est", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Dans l'armurerie de la tour est, il y a quarante-quatre fusils de plus que d'hommes pour les porter. Ceux des fusillés de Trières, renvoyés avec la colonne. Ceux des réformateurs de Vermillon. Ceux des morts de l'hiver."),
    N("Avec six cartouches chacun pour s'entraîner, et trente pour la guerre. Les caisses sont là, sous la fenêtre, marquées à la peinture blanche."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Je sais ce que vous pensez. Ne le faites pas. Un fusil, ça ne se reprend pas. Un médiéval qui a tiré une fois sur un chevalier de Germie tirera un jour sur un soldat de la Colonie, et il saura viser."),
    D("karl", "neutre", "Nous sommes ici depuis quatre ans parce qu'ils n'en ont pas. C'est la seule différence, au fond, entre eux et nous. Ne la donnez pas pour une bataille."),
    P("Il a raison. Il a toujours raison sur ce qui viendra dans dix ans. Il ne s'intéresse pas à ce qui vient dans six semaines."),
    CHOIX([
      { t: "Garder les fusils sous clé. Karl a raison.", tag: "Sous clé", effets: { colonie: 2, rel: { karl: 1 }, drapeaux: { prepArmes: "aucune" } }, suite: [
        A("neutre", "Ils restent sous clé. Les médiévaux se battront avec ce qu'ils ont."),
        D("karl", "neutre", "Merci. Je ne l'écrirai pas comme un désaccord.")
      ] },
      { t: "Armer quarante hommes du duché, choisis par le capitaine. Et les former.", tag: "Armer quarante", effets: { colonie: -3, alexandra: 3, soupcons: 2, rel: { karl: -2 }, drapeaux: { prepArmes: "quarante" } }, suite: [
        A("neutre", "Quarante. Le capitaine les choisit, Licht et le Feldwebel les forment. Six cartouches pour apprendre. Je les reprends après la guerre."),
        D("karl", "colereFroide", "Vous ne les reprendrez pas."),
        A("neutre", "Alors je saurai exactement qui les a. Quarante noms. Je les écrirai à la Direktorin, avec le reste."),
        D("karl", "neutre", "Elle vous dira que ce n'est pas une garantie. C'est une liste de gens à fusiller plus tard."),
        P("Oui. C'est aussi ça. Il le sait, je le sais, et c'est peut-être pour ça qu'elle me laissera faire.")
      ] },
      { t: "Armer seulement la garde personnelle de la duchesse. Douze hommes.", tag: "La garde", effets: { alexandra: 2, rel: { karl: -1 }, drapeaux: { prepArmes: "garde" } }, suite: [
        A("neutre", "Douze. La garde de la duchesse. Ils sont au château, ils ne quittent pas la tour du logis, et ils sont sous mes ordres pendant la guerre."),
        D("karl", "neutre", "Vous armez une garde prétorienne. Pour une adolescente qui vous écoute. C'est moins dangereux que quarante paysans, et plus intéressant."),
        A("neutre", "C'est la seule personne du duché qu'on ne peut pas remplacer. Pour nous non plus.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c11r_soiree")
  ]);
})();
