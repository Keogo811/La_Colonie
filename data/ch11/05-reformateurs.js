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
    N("Janvier. Vahl s'est installé dans l'aile ouest, pas dans l'ancien bureau du Gouverneur. Il a fait monter des étagères le long des murs ; elles sont déjà remplies de registres."),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "Asseyez-vous, Stein. Le portail rouvre en avril. La Direktorin Achenhaus sera la première à le passer, Berlin me l'a confirmé la semaine dernière."),
    D("vahl", "neutre", "J'ai interrogé des gens qui ont travaillé avec elle. Ils disent tous la même chose : elle ne lit pas les rapports, elle va chercher les registres. Le pétrole envoyé par le portail, d'abord. Ensuite les incidents sur les routes. Ensuite l'état de la garnison."),
    D("vahl", "neutre", "Les écoles et le dispensaire, elle les garderait même si elle nous faisait fusiller. Mais ça ne comptera pas en notre faveur."),
    D("vahl", "triste", "Je vous dis tout ça, et je sais que j'aurai envie de mettre l'argent dans le dispensaire quand même. Si je vous semble aller dans ce sens, dites-le-moi."),
    D("vahl", "neutre", "Vous avez les affaires civiles du sud : Vermillon, le gisement, la route du col. Vous décidez, je signe. On commence par le pétrole."),
    ALLER("c11f_petrole")
  ]);

  LC.scene("c11f_petrole", { acte: 46, lieu: "chantier-petrole", nomLieu: "Le gisement, la pompe arrêtée", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Depuis la guerre civile, le gisement tourne au tiers. La moitié des ouvriers allemands sont morts, au bataillon de travail, ou repartis à Trières pour rebâtir la centrale électrique."),
    N("Il reste six puits, deux réservoirs à moitié pleins, deux ingénieurs, et quarante ouvriers du duché qui savent porter des barils mais pas démonter une pompe."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Mes gens veulent bien travailler ici, " + appel(e) + ". Ils veulent être payés, et que personne ne soit plus fouetté. En novembre, un contremaître a fait fouetter un garçon de Sainte-Aube. Ils n'ont pas oublié."),
    CHOIX([
      { t: "Remettre les six puits à plein régime. Des équipes de jour et de nuit, sous contrainte s'il le faut.", tag: "Plein régime", effets: { colonie: 3, alexandra: -3, fn: plus(ajoute("petrole", 2), ajoute("ordre", -1)) }, suite: [
        A("neutre", "Les six puits, jour et nuit. Ceux qui refusent partent au bataillon de travail de Trières. En avril, elle comptera les barils, Sophie."),
        D("alexandra", "neutre", "Les ouvriers, eux, compteront les coups de fouet. Pas en avril. Plus tard."),
        N("Elle repart vers le château sans attendre de réponse.")
      ] },
      { t: "Payer les ouvriers du duché, former des contremaîtres. Quatre puits d'abord, bien tenus.", tag: "Salaires", effets: { colonie: 1, alexandra: 2, fn: plus(ajoute("petrole", 1), ajoute("ordre", 1)) }, suite: [
        A("neutre", "Un salaire, chaque samedi, en monnaie de la Colonie. On remet quatre puits en marche, pas six. Les deux ingénieurs forment dix contremaîtres d'ici."),
        D("alexandra", "neutre", "Ça fera moins de barils."),
        A("neutre", "Moins, mais tous les jours. Une seule pompe sabotée coûterait plus cher qu'un an de salaires.")
      ] },
      { t: "Laisser le gisement au ralenti. Les ingénieurs et le ciment vont au dispensaire et à la route du col.", tag: "Le dispensaire", effets: { alexandra: 3, fn: plus(ajoute("influence", 1), ajoute("ordre", 1)) }, suite: [
        A("neutre", "Le gisement attendra. Les ingénieurs et le ciment vont au dispensaire et à la route du col. Si la vallée est soignée et que les charrettes passent, il y aura moins de troubles."),
        D("alexandra", "joie", "Vahl va être content."),
        P("Il m'a demandé de l'arrêter s'il allait dans ce sens. C'est moi qui y vais.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c11f_proces")
  ]);

  LC.scene("c11f_proces", { acte: 47, titre: "Les Fidèles", lieu: "geole", nomLieu: "La geôle de Vermillon, les hommes du moulin", tenue: "colonie", garde: "forte", presents: [] }, [
    N(e => "Les hommes du moulin sont dans la geôle du château depuis l'automne. Le sergent Hüttner et " + (d(e).moulin === "assaut" ? "les trois autres survivants de l'assaut." : "ses cinq hommes.") + " Ils n'ont tué personne à Vermillon. Ils n'ont pas eu le temps."),
    N("Vahl devait les juger à Trières au printemps. En février, il écrit : « Vous les avez pris, c'est votre district. Jugez-les. Je signerai votre verdict. »"),
    V("Le sergent Hüttner", "Frau Oberleutnant. Je ne viens pas demander grâce. Une seule chose : décidez avant avril. Avant qu'elle arrive."),
    CHOIX([
      { t: "La clémence : dégradés, renvoyés à Trières au bataillon de travail. Personne n'est fusillé.", tag: "Clémence", effets: { drapeaux: { huttner: "bataillon" }, alexandra: 1, fn: ajoute("influence", 1) }, suite: [
        A("neutre", "Dégradés, deux ans de bataillon de travail. Personne n'est fusillé. Le Gouverneur signera."),
        V("Le sergent Hüttner", "Elle ne sera pas d'accord."),
        A("neutre", "Elle pourra casser le jugement. Ce sera sa décision, pas la mienne.")
      ] },
      { t: "L'exemple : Hüttner fusillé, les autres au bataillon.", tag: "L'exemple", effets: { drapeaux: { huttner: "fusille" }, colonie: 2, alexandra: -1, fn: plus(ajoute("ordre", 1), ajoute("influence", -1)) }, suite: [
        A("neutre", "Sergent Hüttner, vous serez fusillé demain matin, au fossé est. Vos hommes partent au bataillon de travail."),
        V("Le sergent Hüttner", "C'est juste, je suppose. C'est moi qui les ai emmenés au moulin."),
        N("Le lendemain, à six heures, il refuse le bandeau et demande une cigarette. Il n'a pas le temps de la finir."),
        EFFET("tir"), EFFET("mort")
      ] },
      { t: "Les envoyer à Trières sans jugement. Que la Direktorin décide.", tag: "La laisser décider", effets: { drapeaux: { huttner: "direktorin" }, soupcons: 2 }, suite: [
        A("neutre", "Vous partirez pour Trières en avril, avec le premier convoi. La Direktorin vous jugera elle-même."),
        V("Le sergent Hüttner", "C'est exactement ce que je vous demandais d'éviter."),
        A("neutre", "Je sais. Si je vous juge, elle refera le procès de toute façon, et le mien avec.")
      ] }
    ]),
    ALLER("c11f_influence")
  ]);

  LC.scene("c11f_influence", { acte: 48, titre: "Les Voisins", lieu: "salle-conseil", nomLieu: "Le conseil de Vermillon, février", tenue: "colonie", garde: "forte", presents: [] }, [
    N("En février, les duchés de l'est écrivent. Les lettres sont polies, prudentes, et posent toutes la même question : la guerre civile est-elle finie, et la Colonie tient-elle encore ses engagements de l'an dernier ?"),
    ENTRE("alexandra", "neutre"),
    SI(e => !ducMort(e), [ENTRE("duc", "neutre"), D("duc", "neutre", "En clair, ils veulent savoir s'ils doivent aller voir Ferrand pendant qu'il est encore temps.")]),
    D("alexandra", "neutre", e => "Je pourrais aller les voir, " + appel(e) + ". Moi, pas un officier de la Colonie. Ils me connaissent, ils savent ce qu'était Vermillon avant vous. Ils me croiront plus volontiers."),
    CHOIX([
      { t: "Envoyer Alexandra en ambassade aux duchés de l'est.", tag: "L'ambassade", effets: { drapeaux: { voisins11: "ambassade" }, alexandra: 3, fn: ajoute("influence", 2) }, suite: [
        A("neutre", "Vas-y. Trois duchés, trois semaines. Dis-leur que la Colonie tient et qu'elle a changé de méthode. Ne promets rien que Vahl ne pourra pas signer."),
        SI(vivant, [N("Elle part avec six cavaliers et Licht en uniforme, pour qu'on voie qu'elle ne vient pas seule."), EFFETS({ fn: rom("romLicht", 0.5) })], [N("Elle part avec six cavaliers et un sous-officier allemand en uniforme, pour qu'on voie qu'elle ne vient pas seule.")]),
        N("Elle revient le 3 mars. Deux duchés sur trois ont renouvelé leur traité. Le troisième demande à attendre l'été.")
      ] },
      { t: "Ouvrir le commerce avec Germie : le pétrole de lampe contre du grain. Calmer la frontière.", tag: "Germie", effets: { drapeaux: { voisins11: "germie" }, colonie: -1, fn: plus(ajoute("influence", 1), ajoute("ordre", 1)) }, suite: [
        A("neutre", "On vend à Ferrand de l'huile de lampe, raffinée à Trières, contre du grain. Tant qu'il nous achète de l'huile, il a intérêt à ce que le gisement tourne."),
        D("alexandra", "neutre", "Les duchés de l'est vont voir que Germie a choisi de commercer avec nous. Ils suivront."),
        P("Et quelqu'un, à Berlin, va lire que la Colonie vend du pétrole à un roi médiéval. Vahl appellera ça du commerce.")
      ] },
      { t: "Ouvrir trois écoles allemandes dans les bourgs de l'est. L'influence par les enfants.", tag: "Les écoles", effets: { drapeaux: { voisins11: "ecoles" }, fn: ajoute("influence", 1) }, suite: [
        A("neutre", "Trois écoles dans les bourgs de l'est. Les institutrices de Trières formeront des maîtresses d'ici. Dans dix ans, leurs enfants parleront allemand."),
        D("alexandra", "neutre", e => "Dans dix ans. Eux, ils attendent une réponse ce mois-ci, " + appel(e) + ".")
      ] }
    ]),
    SORT("alexandra"), SORT("duc"),
    ALLER("c11f_garnison")
  ]);

  LC.scene("c11f_garnison", { acte: 48, lieu: "baraque-garnison", nomLieu: "La garnison de Vermillon, divisée", tenue: "colonie", garde: "forte", presents: [] }, [
    N("La garnison de Vermillon a perdu la moitié de son effectif : les morts du moulin, les fusillés de Trières, les rappelés. Il reste quinze hommes, en deux groupes qui ne se parlent pas."),
    N("Vahl a écrit : « Je ne peux rien vous envoyer avant avril. Faites avec ce que vous avez sur place. »"),
    SI(vivant, [ENTRE("licht", "neutre"), D("licht", "neutre", "Il me manque deux hommes d'équipage pour le char. J'ai demandé aux gardes du château qui voulait apprendre. Onze se sont présentés.")]),
    CHOIX([
      { t: "Former deux cents auxiliaires du duché, encadrés par la garnison.", tag: "Auxiliaires", effets: { alexandra: 2, colonie: -1, fn: ajoute("armee", 2) }, suite: [
        A("neutre", "Deux cents hommes du duché, exercice tous les matins. Les fusils retournent à l'armurerie chaque soir. Nos hommes les encadrent."),
        P("Karl aurait dit qu'on ne récupère jamais tous les fusils qu'on prête. Il n'est plus là pour le dire.")
      ] },
      { t: "Reconstruire la garnison allemande : réconcilier les deux moitiés, réarmer, refaire les postes.", tag: "Les nôtres", effets: { colonie: 2, fn: plus(ajoute("armee", 1), ajoute("ordre", 1)) }, suite: [
        A("neutre", "Les quinze ensemble. Même chambrée, même gamelle, gardes en binômes mélangés. Ceux qui refusent retournent à Trières. On reconstruit les postes du col."),
        N("Deux refusent et repartent. Les treize autres mettent presque un mois à se reparler normalement. Adelheid fait doubler la ration de schnaps le jour où elle en voit deux de camps opposés porter ensemble un sac de sable.")
      ] },
      { t: "Réduire encore la garnison. L'argent va au dispensaire et aux écoles.", tag: "Réduire", effets: { alexandra: 2, fn: plus(ajoute("armee", -1), ajoute("influence", 1)) }, suite: [
        A("neutre", "Dix hommes suffisent pour le château et le pont. La solde des cinq autres va au dispensaire."),
        P("Tant que personne n'attaque, dix hommes suffisent.")
      ] }
    ]),
    SORT("licht"),
    ALLER("c11f_chiffres")
  ]);

  LC.scene("c11f_chiffres", { acte: 49, lieu: "etude", nomLieu: "L'étude, le rapport pour la Direktorin", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Fin mars, Vahl demande à chaque district un rapport pour la Direktorin, avec les chiffres et les faits, sans commentaire. Il les lui remettra au portail."),
    N(e => { const r = d(e).ref11 || {}; return "Adelheid recopie les chiffres de Vermillon. Pétrole : " + ["environ un tiers de la production d'avant-guerre", "les deux tiers", "presque la production d'avant-guerre"][Math.max(0, Math.min(2, r.petrole || 0))] + ". Routes : " + ((r.ordre || 0) >= 2 ? "aucun incident depuis janvier." : (r.ordre || 0) >= 1 ? "deux incidents depuis janvier, sans mort." : "sept incidents, dont une patrouille attaquée au col, un caporal blessé."); }),
    P("Je pourrais arrondir le pétrole et résumer les incidents en une ligne. Les autres districts le feront sûrement. Vahl ne vérifiera pas."),
    CHOIX([
      { t: "Écrire les chiffres exacts.", tag: "Exacts", effets: { traits: { discipline: 0 } }, suite: [
        N("Elle recopie les chiffres tels qu'ils sont dans les registres, avec la date de chaque incident.")
      ] },
      { t: "Arrondir le pétrole et taire les incidents du col. Elle ne pourra pas tout vérifier en un jour.", tag: "Arrondir", effets: { fn: e => { (e.drapeaux.ref11 = e.drapeaux.ref11 || {}).embelli = true; } }, suite: [
        N("Elle ajoute sept barils par jour à la production et regroupe les incidents du col sous « quelques frictions avec la population »."),
        P("Une journée d'inspection, deux cents pages de rapports. Elle ne peut pas tout ouvrir.")
      ] }
    ]),
    ALLER("c11f_portail")
  ]);

  LC.scene("c11f_portail", { acte: 50, titre: "La Direktorin", lieu: "portail", nomLieu: "Le portail, l'ouverture d'avril", tenue: "colonie", garde: "forte", presents: [], pointReprise: false }, [
    N("Le 9 avril, à six heures du matin, le miroir s'allume. La garnison de Trières est alignée dans la plaine en grande tenue. Les brassards blancs ont été retirés pendant l'hiver. Vahl se tient seul devant, les mains derrière le dos."),
    N("Elle sort la première. Derrière elle, une centaine d'hommes, quatre commissaires en civil, trois camions. Pas de char."),
    ENTRE("eva", "neutre"), ENTRE("vahl", "neutre"),
    N("Elle s'arrête devant Vahl. Elle ne répond pas à son salut."),
    D("vahl", "neutre", "Frau Direktorin. Les rapports de chaque district sont dans le premier camion. Je suis à votre disposition."),
    D("eva", "mepris", "On vous a nommé parce que je l'ai laissé faire, Gouverneur. Pour voir. Je ne vous aurais pas choisi. Je le dis devant vos hommes, comme ça ils n'auront pas à se poser la question."),
    D("eva", "neutre", "Vous avez fait tirer des soldats du Reich sur un Gouverneur du Reich. Que vos méthodes donnent des résultats n'y change rien. Quand la mission sera accomplie, il y aura une cour martiale. Vous comparaîtrez en premier."),
    D("eva", "neutre", "Aujourd'hui, je regarde les registres."),
    N("Vahl ne répond pas. Dans les rangs, personne n'a bougé."),
    SORT("vahl"),
    N("Elle passe la journée enfermée dans le bureau de l'aile ouest avec deux commissaires, qui vont chercher les registres qu'elle demande, page par page."),
    N("À six heures du soir, elle fait appeler l'Oberleutnant Stein. Pas le Gouverneur."),
    ALLER("c11f_jugement")
  ]);

  LC.scene("c11f_jugement", { acte: 50, lieu: "bureau-gouverneur", nomLieu: "Le bureau de l'aile ouest, le soir", tenue: "colonie", garde: "forte", presents: [] }, [
    ENTRE("eva", "neutre"),
    N("Elle est assise au bureau de Vahl, la casquette posée à côté du rapport de Vermillon. Un registre de la pompe est ouvert devant elle, avec des bandes de papier glissées entre les pages."),
    D("eva", "neutre", "Oberleutnant Stein. Vous avez servi le Gouverneur, puis vous avez mis un brassard blanc. Pourquoi, ça ne m'intéresse pas. Vos chiffres, si."),
    SI(e => (d(e).ref11 || {}).embelli, [
      D("eva", "neutre", "Votre rapport dit trente-huit barils par jour. Le registre de la pompe, qu'un motocycliste m'a rapporté de Vermillon ce matin, en dit trente et un. Votre rapport parle de « frictions » au col. La Feldgendarmerie a noté sept incidents et un caporal blessé."),
      D("eva", "froide", "Vous avez supposé que je n'aurais pas le temps de vérifier. Dans chaque district, quelqu'un a supposé la même chose. C'est par là que je commence."),
      N("Adelheid ne répond rien. Il n'y a rien à répondre.")
    ]),
    SI(e => d(e).huttner === "direktorin", [
      D("eva", "neutre", "Et vous m'avez envoyé les hommes du moulin sans les juger. Ils seront jugés à la cour martiale, avec les autres. Ne refaites pas ça. Quand on vous confie un district, on vous confie aussi ce genre de décision.")
    ]),
    SI(reussite, [
      D("eva", "neutre", e => "Vos chiffres sont " + ((d(e).ref11 || {}).embelli ? "moins bons que ce que vous avez écrit, mais ils suffisent" : "exacts, et ils suffisent") + ". Le pétrole part par le portail, les routes sont sûres, la garnison tiendrait si on l'attaquait. Je n'aurais pas procédé comme vous. Mais c'est ce que je voulais voir."),
      D("eva", "neutre", "Le gouvernement reste en place. Vahl garde Trières, et c'est lui qui conduira la conquête d'Argoos, avec ses méthodes. Je veux savoir si elles tiennent aussi sur une conquête. Je repars ce soir."),
      D("eva", "froide", "Une fois Argoos prise, il y aura la cour martiale. Pour ceux qui ont tiré sur le Gouverneur et pour ceux qui ont laissé faire. Elle sera sévère. Si les résultats d'Argoos sont bons, elle sera clémente. Je lirai les rapports moi-même. Vahl passera le premier. Dites-le-lui de ma part."),
      A("neutre", "Et moi, Frau Direktorin ?"),
      D("eva", "neutre", "Vous, je ne vous fais pas confiance. Vous avez changé de camp une fois. Pour l'instant, je n'ai pas besoin de vous faire confiance : j'ai vos registres."),
      N("Elle remet sa casquette, ramasse le registre de la pompe et sort. À neuf heures du soir, le miroir s'éteint derrière sa colonne. Ce jour-là, il n'y a eu aucune exécution à Trières."),
      SORT("eva"),
      P("Elle aurait pu nous faire fusiller tous les deux ce soir, et Berlin n'aurait pas protesté. Elle nous laisse jusqu'à Argoos. Après, elle relira tout."),
      EFFETS({ drapeaux: { fin11: "reformateurs" } }),
      FIN("c12f_debut")
    ], [
      D("eva", "neutre", e => { const r = d(e).ref11 || {}; return (r.petrole || 0) < 1 ? "Le gisement de Vermillon produit un tiers de ce qu'il produisait avant la guerre. J'attends ce pétrole depuis quatre ans. Vous, vous avez construit un dispensaire." : "Le pétrole, les routes, la garnison. Rien ne s'est effondré, mais rien n'avance non plus. Ce n'est pas suffisant."; }),
      D("eva", "froide", "J'ai laissé nommer Vahl pour vérifier qu'on pouvait faire aussi bien avec moins de sang. Vous avez fait moins bien. L'expérience s'arrête ce soir."),
      ECHEC("La plaine de Trières, au matin", ["Vahl est fusillé à l'aube, contre le mur du manège. Il a demandé à ne pas avoir de bandeau. Elle a accepté, et elle a regardé.", "Ensuite les officiers réformateurs, un par un, toute la matinée. L'Oberleutnant Stein à midi.", "Le soir même, la Direktorin Achenhaus a pris Trières en main. Elle a gardé les écoles et le dispensaire. Elle garde tout ce qui sert.", "Les chiffres de Vermillon n'ont pas suffi. Vahl avait prévenu de ce qu'elle regarderait."])
    ])
  ]);
})();
