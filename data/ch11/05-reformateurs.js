/* Chapitre XI — route réformatrice : la reconstruction sous Vahl, puis la seule visite de la Direktorin Achenhaus, au printemps.
   Chaque décision compte dans drapeaux.ref11 (pétrole, ordre, armée, influence). Elle juge sur les résultats :
   mauvais, elle fait fusiller tout le monde (échec) ; bons, elle laisse Vahl en place et promet une cour martiale clémente
   après la conquête d'Argoos. Elle compte d'abord les barils : Vahl le dit au joueur, mais lui-même préfère le dispensaire. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant, chef, Chef } = LC.c11;
  const ajoute = (k, v) => e => { const r = e.drapeaux.ref11 = e.drapeaux.ref11 || { petrole: 0, ordre: 0, armee: 0, influence: 0, embelli: false }; r[k] = (r[k] || 0) + v; };
  const plus = (...l) => e => l.forEach(f => f(e));
  const score = e => { const r = d(e).ref11 || {}; return (r.petrole || 0) * 2 + (r.ordre || 0) + (r.armee || 0) + (r.influence || 0) / 2 - (r.embelli ? 3 : 0); };
  const reussite = e => ((d(e).ref11 || {}).petrole || 0) >= 1 && score(e) >= 5;
  LC.c11.scoreRef = score; LC.c11.reussiteRef = reussite;

  LC.scene("c11f_reconstruire", { acte: 46, titre: "Reconstruire", lieu: "bureau-gouverneur", nomLieu: "Trières, le bureau du Gouverneur Vahl, janvier", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    EFFETS({ fn: e => { e.drapeaux.ref11 = { petrole: 0, ordre: 0, armee: 0, influence: 0, embelli: false }; } }),
    N("Janvier. Le bureau de l'aile ouest sent le papier neuf et le poêle à charbon. Vahl a fait poser des étagères le long des murs. Elles sont déjà pleines."),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "Asseyez-vous, Stein. J'ai trois mois pour prouver à Berlin que la Colonie peut tenir sans fusiller la moitié de sa garnison. Le portail rouvre en avril. La Direktorin Achenhaus passera le premier."),
    D("vahl", "neutre", "Je vais vous dire ce qu'elle regardera, parce que je l'ai demandé à ceux qui l'ont vue travailler. Elle ne lira pas mes rapports. Elle comptera."),
    D("vahl", "neutre", "Les barils de pétrole partis par le portail, d'abord. C'est la seule chose que Berlin attend vraiment de nous. Puis les routes : combien d'incidents, combien de patrouilles attaquées. Puis la garnison : est-ce qu'elle tiendrait si on l'attaquait demain."),
    D("vahl", "neutre", "Les écoles et le dispensaire, elle les gardera si elle nous fusille. Elle ne nous en saura aucun gré."),
    P("Il le sait, et il me le dit. Je le connais assez pour savoir qu'il penchera quand même vers le dispensaire. Il veut que je l'en empêche, ou que je l'y aide. Il ne sait pas lequel."),
    D("vahl", "neutre", "Vous avez les affaires civiles du sud. Vermillon, le gisement, les routes du col. Je vous laisse les décisions. Je les signerai. Commençons par le pétrole."),
    ALLER("c11f_petrole")
  ]);

  LC.scene("c11f_petrole", { acte: 46, lieu: "chantier-petrole", nomLieu: "Le gisement, la pompe arrêtée", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le gisement tourne à un tiers de ses capacités depuis la guerre civile. La moitié des ouvriers allemands sont morts, au bataillon de travail, ou repartis à Trières reconstruire l'usine électrique."),
    N("Il reste six puits, deux réservoirs pleins à moitié, et quarante ouvriers du duché qui savent porter des barils mais pas réparer une pompe."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Mes gens veulent bien travailler ici, " + appel(e) + ". Ils demandent un salaire. Et qu'on ne fouette plus personne. Il y a eu un homme fouetté en novembre. Ils s'en souviennent."),
    CHOIX([
      { t: "Remettre les six puits à plein régime. Des équipes de jour et de nuit, sous contrainte s'il le faut.", tag: "Plein régime", effets: { colonie: 3, alexandra: -3, fn: plus(ajoute("petrole", 2), ajoute("ordre", -1)) }, suite: [
        A("neutre", "Six puits, jour et nuit. Ceux qui refusent iront au bataillon de travail de Trières. La Direktorin comptera les barils, Sophie. Pas les salaires."),
        D("alexandra", "neutre", "Alors ils compteront les coups de fouet. Et un jour ils se mettront à les rendre."),
        P("Elle a raison. Ce n'est pas le problème de ce printemps.")
      ] },
      { t: "Payer les ouvriers du duché, former des contremaîtres. Quatre puits d'abord, bien tenus.", tag: "Salaires", effets: { colonie: 1, alexandra: 2, fn: plus(ajoute("petrole", 1), ajoute("ordre", 1)) }, suite: [
        A("neutre", "Un salaire, en argent de la Colonie, chaque samedi. Quatre puits, pas six. On forme dix contremaîtres d'ici, avec les deux ingénieurs qui restent."),
        D("alexandra", "neutre", "Ce sera moins de barils."),
        A("neutre", "Ce sera des barils tous les jours. Une pompe sabotée, ça coûte plus cher qu'un salaire.")
      ] },
      { t: "Laisser le gisement au ralenti. Les ingénieurs et le ciment vont au dispensaire et à la route du col.", tag: "Le dispensaire", effets: { alexandra: 3, fn: plus(ajoute("influence", 1), ajoute("ordre", 1)) }, suite: [
        A("neutre", "Le gisement attendra. Les deux ingénieurs vont au dispensaire et à la route du col. Une vallée qui guérit et qui circule, c'est une vallée qui ne se révolte pas."),
        D("alexandra", "joie", "Vahl sera content."),
        P("Vahl sera content. Il m'a dit, ce matin même, ce que la Direktorin compterait d'abord. Je le sais. J'ai choisi quand même.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c11f_proces")
  ]);

  LC.scene("c11f_proces", { acte: 47, titre: "Les Fidèles", lieu: "geole", nomLieu: "La geôle de Vermillon, les six de Hüttner", tenue: "colonie", garde: "forte", presents: [] }, [
    N(e => "Les hommes du moulin attendent leur procès dans la geôle du château depuis l'automne. Hüttner, le sergent, et " + (d(e).moulin === "assaut" ? "les trois autres survivants de l'assaut." : "ses cinq hommes.") + " Ils n'ont tué personne à Vermillon : ils n'en ont pas eu le temps."),
    N("Vahl devait les juger à Trières, au printemps. Il a écrit en février : « Jugez-les, Stein. Vous les avez pris, c'est votre district. Votre verdict sera le mien, signé de ma main. »"),
    V("Le sergent Hüttner", "Frau Oberleutnant. Je ne vais pas mendier. Je vous demande seulement une chose : faites-le avant qu'elle arrive. Je préfère être jugé par vous que par elle."),
    P("Lui aussi sait qu'elle vient. Tout le monde le sait. Les murs de la Colonie sont plus minces que les murs du château."),
    CHOIX([
      { t: "La clémence : dégradés, renvoyés à Trières au bataillon de travail. Personne n'est fusillé.", tag: "Clémence", effets: { drapeaux: { huttner: "bataillon" }, alexandra: 1, fn: ajoute("influence", 1) }, suite: [
        A("neutre", "Dégradés. Bataillon de travail. Deux ans. Personne n'est fusillé, sergent. C'est le verdict de Vahl, et c'est le mien."),
        V("Le sergent Hüttner", "…Elle ne l'acceptera pas."),
        A("neutre", "Alors elle vous fusillera en avril. Ce ne sera pas moi.")
      ] },
      { t: "L'exemple : Hüttner fusillé, les autres au bataillon.", tag: "L'exemple", effets: { drapeaux: { huttner: "fusille" }, colonie: 2, alexandra: -1, fn: plus(ajoute("ordre", 1), ajoute("influence", -1)) }, suite: [
        A("neutre", "Vous, sergent, au fossé est, demain matin. Les autres au bataillon de travail. Un pour l'ordre. Les autres pour la clémence."),
        V("Le sergent Hüttner", "C'est un bon dosage. Le Gouverneur aurait fait pareil. L'ancien."),
        EFFET("mort"),
        P("Il n'a pas demandé grâce. Il a apprécié le calcul.")
      ] },
      { t: "Les envoyer à Trières sans jugement. Que la Direktorin décide.", tag: "La laisser décider", effets: { drapeaux: { huttner: "direktorin" }, soupcons: 2 }, suite: [
        A("neutre", "Vous partirez pour Trières en avril, avec le premier convoi. La Direktorin vous jugera. Je ne veux pas rendre un verdict qu'elle défera."),
        V("Le sergent Hüttner", "Vous me rendez à celle que je voulais éviter."),
        A("neutre", "Je vous rends à celle qui décide. Ce n'est pas la même chose, et c'est la même chose.")
      ] }
    ]),
    ALLER("c11f_influence")
  ]);

  LC.scene("c11f_influence", { acte: 48, titre: "Les Voisins", lieu: "salle-conseil", nomLieu: "Le conseil de Vermillon, février", tenue: "colonie", garde: "forte", presents: [] }, [
    N("En février, les duchés de l'est envoient des lettres. Polies, prudentes, toutes les mêmes : ils ont appris la guerre civile. Ils voudraient savoir si la Colonie tient encore ses promesses de l'an dernier."),
    ENTRE("alexandra", "neutre"),
    SI(e => !ducMort(e), [ENTRE("duc", "neutre"), D("duc", "neutre", "Ils veulent savoir s'ils ont parié sur le bon cheval. Ou s'il est temps d'aller voir Ferrand.")]),
    D("alexandra", "neutre", e => "Je peux aller les voir, " + appel(e) + ". Moi, pas la Colonie. Ils me connaissent. Ils ont vu ce que Vermillon est devenu avec vous. Ils voudront l'entendre de quelqu'un d'ici."),
    CHOIX([
      { t: "Envoyer Alexandra en ambassade aux duchés de l'est.", tag: "L'ambassade", effets: { alexandra: 3, fn: ajoute("influence", 2) }, suite: [
        A("neutre", "Vas-y. Trois duchés, trois semaines. Tu leur dis la vérité : la Colonie tient, et elle a changé de méthode. Ne promets rien que Vahl ne signera pas."),
        SI(vivant, [N("Elle part avec six cavaliers et Licht, en uniforme, pour que tout le monde voie qu'elle n'y va pas seule."), EFFETS({ fn: rom("romLicht", 0.5) })], [N("Elle part avec six cavaliers et un sous-officier allemand en uniforme, pour que tout le monde voie qu'elle n'y va pas seule.")]),
        N("Elle revient le 3 mars. Deux duchés sur trois renouvellent leur traité. Le troisième demande à réfléchir jusqu'à l'été.")
      ] },
      { t: "Ouvrir le commerce avec Germie : le pétrole de lampe contre du grain. Calmer la frontière.", tag: "Germie", effets: { colonie: -1, fn: plus(ajoute("influence", 1), ajoute("ordre", 1)) }, suite: [
        A("neutre", "On vend à Ferrand de l'huile de lampe, raffinée à Trières. Il nous vend du grain. Un roi qui achète chez vous ne vous attaque pas cette année."),
        D("alexandra", "neutre", "Les duchés de l'est verront que Germie a choisi. Ils suivront."),
        P("Et Berlin verra que je vends du pétrole à un roi médiéval. Vahl dira que c'est du commerce. La Direktorin dira autre chose.")
      ] },
      { t: "Ouvrir trois écoles allemandes dans les bourgs de l'est. L'influence par les enfants.", tag: "Les écoles", effets: { fn: ajoute("influence", 1) }, suite: [
        A("neutre", "Trois écoles, à l'est. Les institutrices de Trières formeront celles d'ici. Dans dix ans, leurs barons parleront allemand à leurs enfants sans savoir pourquoi."),
        D("alexandra", "neutre", e => "Dans dix ans, " + appel(e) + ". Ils écrivent cette semaine.")
      ] }
    ]),
    SORT("alexandra"), SORT("duc"),
    ALLER("c11f_garnison")
  ]);

  LC.scene("c11f_garnison", { acte: 48, lieu: "baraque-garnison", nomLieu: "La garnison de Vermillon, divisée", tenue: "colonie", garde: "forte", presents: [] }, [
    N("La garnison de Vermillon a perdu la moitié de ses hommes : morts au moulin, fusillés à Trières, ou rappelés. Il en reste quinze, dont la moitié ne parle pas à l'autre."),
    N("Vahl a écrit : « Je ne peux rien vous envoyer avant avril. Faites avec ce que vous avez, ou avec ce que vous trouverez. »"),
    SI(vivant, [ENTRE("licht", "neutre"), D("licht", "neutre", "Le char tient. Il me manque deux hommes d'équipage. J'ai demandé aux gardes du château s'il y en avait qui voulaient apprendre. Il y en a onze.")]),
    CHOIX([
      { t: "Former deux cents auxiliaires du duché, encadrés par la garnison.", tag: "Auxiliaires", effets: { alexandra: 2, colonie: -1, fn: ajoute("armee", 2) }, suite: [
        A("neutre", "Deux cents hommes du duché, à l'exercice tous les matins, avec des fusils qui restent à l'armurerie le soir. Encadrés par les nôtres. Ils défendront la vallée avec nous."),
        P("Karl m'aurait dit qu'un fusil donné ne se reprend jamais tout à fait. Karl est mort dans une baraque du parc des blindés. Il avait souvent raison sur ce genre de choses.")
      ] },
      { t: "Reconstruire la garnison allemande : réconcilier les deux moitiés, réarmer, refaire les postes.", tag: "Les nôtres", effets: { colonie: 2, fn: plus(ajoute("armee", 1), ajoute("ordre", 1)) }, suite: [
        A("neutre", "Les quinze, ensemble. Même chambrée, même gamelle, mêmes tours de garde. Ceux qui refusent, je les renvoie à Trières. On refait les postes du col."),
        N("Deux refusent. Les treize autres mettent un mois à se reparler. Le jour où l'un aide l'autre à porter un sac de sable, Adelheid fait doubler la ration de schnaps.")
      ] },
      { t: "Réduire encore la garnison. L'argent va au dispensaire et aux écoles.", tag: "Réduire", effets: { alexandra: 2, fn: plus(ajoute("armee", -1), ajoute("influence", 1)) }, suite: [
        A("neutre", "Dix hommes suffisent pour tenir le château et le pont. L'argent des cinq autres va au dispensaire."),
        P("Une colonie tenue par la peur, on la tient tant qu'on a des balles. Vahl l'a dit. Une colonie tenue sans balles, on la tient tant que personne n'essaie.")
      ] }
    ]),
    SORT("licht"),
    ALLER("c11f_chiffres")
  ]);

  LC.scene("c11f_chiffres", { acte: 49, lieu: "etude", nomLieu: "L'étude, le rapport pour la Direktorin", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Fin mars. Vahl demande à chaque district un rapport pour la Direktorin. Chiffres, faits, rien d'autre. Il les lui remettra au portail, à sa sortie."),
    N(e => { const r = d(e).ref11 || {}; return "Adelheid aligne les chiffres de Vermillon. Le pétrole : " + ["un tiers de la production d'avant-guerre", "les deux tiers", "la production d'avant-guerre, presque"][Math.max(0, Math.min(2, r.petrole || 0))] + ". Les routes : " + ((r.ordre || 0) >= 2 ? "aucun incident depuis janvier." : (r.ordre || 0) >= 1 ? "deux incidents depuis janvier, sans mort." : "sept incidents, dont une patrouille attaquée au col.") + " »"; }),
    P("Ce n'est pas mauvais. Ce n'est peut-être pas assez. Je pourrais arrondir. Tout le monde arrondit. Vahl ne vérifiera pas."),
    CHOIX([
      { t: "Écrire les chiffres exacts.", tag: "Exacts", effets: { traits: { discipline: 0 } }, suite: [
        P("Les chiffres exacts. Hüttner l'a dit au moulin : elle existe, et elle viendra. Ceux qui l'ont vue travailler disent tous la même chose. Elle vérifie.")
      ] },
      { t: "Arrondir le pétrole et taire les incidents du col. Elle ne pourra pas tout vérifier en un jour.", tag: "Arrondir", effets: { fn: e => { (e.drapeaux.ref11 = e.drapeaux.ref11 || {}).embelli = true; } }, suite: [
        P("Un baril de plus par jour, sur le papier. Les incidents du col, en une ligne : « quelques frictions ». Un jour d'inspection, deux cents pages de rapports. Elle ne peut pas tout lire.")
      ] }
    ]),
    ALLER("c11f_portail")
  ]);

  LC.scene("c11f_portail", { acte: 50, titre: "La Direktorin", lieu: "portail", nomLieu: "Le portail, l'ouverture d'avril", tenue: "colonie", garde: "forte", presents: [], pointReprise: false }, [
    N("Le 9 avril, le miroir s'allume à six heures du matin. La garnison de Trières est alignée dans la plaine, en grande tenue, les brassards blancs retirés depuis l'hiver. Vahl est devant, seul, les mains derrière le dos."),
    N("Elle sort la première. Une colonne d'une centaine d'hommes derrière elle, des commissaires en civil, trois camions. Pas de chars."),
    ENTRE("eva", "neutre"), ENTRE("vahl", "neutre"),
    N("Elle s'arrête devant Vahl. Elle ne le salue pas. Elle le regarde comme on regarde une facture."),
    D("vahl", "neutre", "Frau Direktorin. Bienvenue à Trières. Les rapports de chaque district sont dans le premier camion. Je me tiens à votre disposition."),
    D("eva", "mepris", "Vous vous tenez à la disposition de Berlin, Gouverneur. C'est Berlin qui vous a nommé. Je n'aurais pas signé. Je le dis devant vos hommes pour qu'ils n'aient pas à se le demander."),
    N("Personne ne bouge dans la plaine. Vahl ne bouge pas non plus. Il a dû répéter ce moment cent fois devant un miroir ; il ne s'attendait pas à ce qu'il soit aussi court."),
    D("eva", "neutre", "Vous avez fait tirer sur un Gouverneur du Reich par des soldats du Reich. Que vous ayez eu raison sur la méthode ne change rien à ça. Je jugerai chacun de vous. Vous le premier."),
    D("eva", "neutre", "Mais pas aujourd'hui. Aujourd'hui, je compte."),
    SORT("vahl"),
    N("Elle passe la journée dans le bureau de l'aile ouest, seule avec les rapports et deux commissaires qui vont chercher les registres qu'elle demande. Elle les demande à la page près."),
    N("À six heures du soir, elle fait appeler l'Oberleutnant Stein. Pas Vahl. Stein."),
    ALLER("c11f_jugement")
  ]);

  LC.scene("c11f_jugement", { acte: 50, lieu: "bureau-gouverneur", nomLieu: "Le bureau de l'aile ouest, le soir", tenue: "colonie", garde: "forte", presents: [] }, [
    ENTRE("eva", "neutre"),
    N("Le bureau de Vahl. Ses étagères, ses dossiers, son plan cadastral. Elle est assise à son bureau, la casquette posée devant elle, à côté du rapport de Vermillon."),
    D("eva", "neutre", "Oberleutnant Stein. Vous avez servi le Gouverneur, puis vous avez mis un brassard blanc. Je ne vous demande pas pourquoi. Je vous demande ce que valent vos chiffres."),
    SI(e => (d(e).ref11 || {}).embelli, [
      D("eva", "neutre", "Votre rapport dit trente-huit barils par jour. Le registre de la pompe, que j'ai fait apporter de Vermillon ce matin par motocycliste, en dit trente et un. Votre rapport dit « quelques frictions » au col. Le registre de la Feldgendarmerie dit sept incidents et un caporal blessé."),
      D("eva", "froide", "Vous avez arrondi. Vous avez pensé que je n'aurais pas le temps de vérifier. Tout le monde le pense. Ça me fait gagner beaucoup de temps."),
      P("Vahl m'avait prévenue. Elle compte. Je l'ai écrit moi-même dans la marge de son rapport.")
    ]),
    SI(reussite, [
      D("eva", "neutre", e => "Vos chiffres sont " + ((d(e).ref11 || {}).embelli ? "moins bons que ce que vous avez écrit, mais suffisants" : "exacts, et suffisants") + ". Le pétrole part. Les routes tiennent. La garnison ne s'effondrerait pas dans l'heure. Ce n'est pas ce que j'aurais fait. C'est ce que Berlin demande."),
      D("eva", "neutre", "Je laisse ce gouvernement en place. Vahl gardera Trières. Il conquerra Argoos avec ses méthodes, puisque Berlin les aime. Je retourne au Reich ce soir."),
      D("eva", "froide", "Quand la conquête sera faite, il y aura une cour martiale. Pour chacun de ceux qui ont tiré sur le Gouverneur, ou qui ont laissé tirer. Elle sera sévère. Elle sera clémente si les résultats d'Argoos sont bons. Je les lirai moi-même. Vahl comparaîtra le premier. Dites-le-lui. Je préfère qu'il l'entende de vous."),
      A("neutre", "Et moi, Frau Direktorin ?"),
      D("eva", "neutre", "Vous avez changé de camp une fois, au bon moment. Je ne vous fais pas confiance. Je n'en ai pas besoin. J'ai vos chiffres."),
      N("Elle remet sa casquette. Elle sort sans se retourner. À neuf heures du soir, le miroir s'éteint derrière sa colonne. Il n'y a eu aucune exécution à Trières ce jour-là."),
      SORT("eva"),
      P("Elle est venue, elle a compté, elle est repartie. Elle n'aime pas Vahl, elle ne m'aime pas, et elle nous laisse faire. C'est sa façon d'être juste. Elle est plus effrayante comme ça que l'arme à la main."),
      EFFETS({ drapeaux: { fin11: "reformateurs" } }),
      FIN()
    ], [
      D("eva", "neutre", e => { const r = d(e).ref11 || {}; return (r.petrole || 0) < 1 ? "Le gisement de Vermillon a produit un tiers de ce qu'il produisait avant la guerre. Berlin attendait ce pétrole depuis quatre ans. Vous avez construit un dispensaire." : "Le pétrole, les routes, la garnison. Rien ne s'est effondré. Rien ne tient non plus. Une colonie qui ne s'effondre pas, ce n'est pas une colonie qui avance."; }),
      D("eva", "froide", "Berlin a nommé un Gouverneur qui devait prouver qu'on pouvait faire mieux avec moins de sang. Il a fait moins bien, avec moins de sang. L'expérience est terminée."),
      ECHEC("La plaine de Trières, au matin", ["Vahl est fusillé à l'aube, contre le mur du manège. Il a demandé à ne pas avoir de bandeau. Elle a accepté, et elle a regardé.", "Puis les officiers réformateurs, un par un, toute la matinée. Puis l'Oberleutnant Stein, à midi.", "La Direktorin Achenhaus prend Trières en main avant le soir. Elle garde les écoles. Elle garde le dispensaire. Elle garde tout ce qui sert.", "Les chiffres de Vermillon n'ont pas suffi. Elle avait dit ce qu'elle compterait. Vahl l'avait répété."])
    ])
  ]);
})();
