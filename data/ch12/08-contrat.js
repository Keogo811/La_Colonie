/* Chapitre XII — route réformatrice : « Le Contrat ». Avril à août. Berlin exige que la région du sud soit tenue au 1er septembre ; Vahl le fait par traités.
   Le commissaire de la Direktorin reste à Trières. C'est un radical : il méprise les médiévaux et la méthode de Vahl, mais il n'intervient jamais.
   Il suit ses ordres : il note chaque action, puis son résultat (CARNET), et il lit tout à Adel à la fin.
   Rien n'est figé ici : les soupçons sont ceux de la Direction, et ils montent vite. Pour réussir, il faut faire des choses que Berlin
   n'a pas autorisées : on ne peut pas gagner ce chapitre sous 70 de soupçons. À 100, le commissaire fait arrêter Adel (échec).
   État : drapeaux.ref12 = { ligue, force, petrole, prix, sang }
     ligue    ce que valent les promesses de la Colonie pour les voisins (la Ligue de l'Est)
     force    ce qui se bat vraiment pour elle (garnison, auxiliaires, char)
     petrole  ce qui part par le portail
     prix     ce que Berlin reprochera (concessions, armes données, accords non autorisés)
     sang     les morts que la méthode de Vahl devait éviter
   Les réponses qui ont l'air habiles ne marchent pas toujours : elles dépendent de ce qui a été fait avant (ch. XI, ce chapitre) et des traits. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant } = LC.c11;
  const R = e => d(e).ref12;
  const aj = (k, v) => e => { R(e)[k] = (R(e)[k] || 0) + v; };
  const et = (...f) => e => f.forEach(x => x(e));
  const pal = v => v >= 15 ? 2 : v >= 10 ? 1 : 0;
  const L_ = e => pal(e.traits.lucidite), E_ = e => pal(e.traits.empathie), D_ = e => pal(e.traits.discipline);
  const ECH = {
    demasquee_forte: { titre: "Le commissaire", texte: ["Ils viennent à cinq heures du matin, deux Feldgendarmes et le commissaire, qui a mis son manteau sur son pyjama et ne s'en excuse pas.", "Il pose sur la table la copie de tout ce qu'elle a fait sans l'écrire, classée par dates. Il n'en manque pas une page.", "On l'emmène à Trières par le premier camion. La Direktorin a fait savoir qu'elle la jugerait elle-même, à la cour martiale, juste après Vahl."] },
    demasquee_faible: { titre: "Le commissaire", texte: ["Le commissaire n'a pas besoin de gendarmes. Il lui envoie une lettre de quatre lignes : se présenter à Trières, seule, avant midi.", "Elle y va. Il n'y a nulle part ailleurs où aller.", "On ne la revoit pas à Vermillon."] },
    demasquee_aucune: { titre: "Le commissaire", texte: ["Le commissaire n'a pas besoin de gendarmes. Il lui envoie une lettre de quatre lignes : se présenter à Trières, seule, avant midi.", "Elle y va. Il n'y a nulle part ailleurs où aller.", "On ne la revoit pas à Vermillon."] }
  };
  const S = (id, o, l) => LC.scene(id, Object.assign({ echecs: ECH, tenue: "colonie" }, o), l);
  // le commissaire : une réaction de radical, puis une ligne dans son carnet (l'action, ou son résultat). Il ne fait rien d'autre.
  const val = (x, e) => typeof x === "function" ? x(e) : x;
  const CARNET = (intro, reaction, note) => [
    ...(intro ? [N(intro)] : []),
    ENTRE("commissaire", "mepris"),
    D("commissaire", "mepris", reaction),
    N("Il ne dit rien d'autre. Il ouvre son carnet sur son genou et écrit."),
    V("Le carnet du commissaire", note),
    EFFETS({ fn: e => { (R(e).carnet = R(e).carnet || []).push(val(note, e)); } }),
    SORT("commissaire")
  ];
  LC.c12f = { R, aj, et, L_, E_, D_, S, CARNET };

  S("c12f_debut", { debutChapitre: 12, acte: 51, titre: "Le Contrat", carte: ["Chapitre XII", "Le Contrat"], lieu: "bureau-gouverneur", nomLieu: "Trières, avril", garde: "forte", presents: [] }, [
    EFFETS({ fn: e => {
      const r = d(e).ref11 || {};
      e.drapeaux.ref12 = { ligue: (r.influence || 0) + Math.max(0, r.ordre || 0), force: Math.max(0, r.armee || 0), petrole: Math.max(0, r.petrole || 0), prix: 0, sang: 0 };
      // la Direktorin est passée : le dossier d'Adel est ouvert, quoi qu'il y ait eu avant
      e.jauges.soupcons = Math.min(55, Math.max(40, e.jauges.soupcons));
    } }),
    ALLER("c12f_directive")
  ]);

  S("c12f_directive", { acte: 51, lieu: "bureau-gouverneur", nomLieu: "Trières, l'aile ouest, le 12 avril", garde: "forte", presents: [], pointReprise: true }, [
    N("Trois jours après le départ de la Direktorin, la directive de Berlin arrive par le courrier du portail. Douze pages. Vahl la lit debout près de la fenêtre, puis la relit assis."),
    ENTRE("vahl", "neutre"),
    D("vahl", "neutre", "« Pacification et mise en valeur de la région du sud. » Au premier septembre : le gisement de Vermillon à un volume fixé par le ministère, les duchés de l'est liés au Reich par traité, la route du col sûre de jour comme de nuit. La conquête d'Argoos, ils en parlent à la dernière page, en une phrase. C'est pour plus tard. Ce qu'ils jugeront en septembre, c'est le sud."),
    D("vahl", "neutre", "Ils ne disent pas comment. Ils m'ont nommé pour faire ça sans armée, ils ne vont pas m'en donner une."),
    N("Il y a un troisième homme dans le bureau, assis près de la porte, un carnet sur les genoux. C'est l'un des quatre commissaires de la Direktorin. Elle l'a laissé à Trières en repartant. Il a un bureau à côté de celui de Vahl, sans nom sur la porte, et il assiste à toutes les réunions."),
    ENTRE("commissaire", "neutre"),
    D("commissaire", "neutre", "Ne vous occupez pas de moi, Herr Gouverneur. Je note."),
    D("vahl", "neutre", "Le sud, c'est vous, Stein. Vermillon, et ce qu'on peut accrocher autour sans tirer un coup de fusil : les duchés de l'est, Varenne si Ferrand la lâche, Reyon si elle se laisse faire. J'appelle ça la Ligue. Le mot leur plaira, à eux. À Berlin, il faudra un autre mot."),
    D("vahl", "neutre", "Comment je présente la Ligue à Berlin, c'est la première chose à décider. Ce que j'écris maintenant, ils nous le ressortiront en septembre."),
    CHOIX([
      { t: "« Écrivez “protectorats”. C'est ce que Berlin veut lire, et c'est ce que ce sera. »", tag: "Protectorats", effets: { soupcons: -3, fn: et(aj("prix", -1), e => { R(e).mot = "protectorat"; }) }, suite: [
        A("neutre", "Protectorats. Sous autorité du Reich. Berlin comprendra tout de suite, et le commissaire n'aura rien à corriger."),
        D("vahl", "triste", "Berlin comprendra. Les duchés aussi, quand on leur traduira le mot. Un protectorat, chez eux, c'est un seigneur qui loge chez vous et qui mange votre grain."),
        D("commissaire", "mepris", "Protectorat. Le mot est trop poli pour ce qu'ils sont. Il ira."),
        V("Le carnet du commissaire", "12 avril. Sud : la « Ligue » présentée à Berlin comme protectorat. Proposition : Oberleutnant Stein. Résultat : à suivre."),
        EFFETS({ fn: e => { (R(e).carnet = R(e).carnet || []).push("12 avril. La Ligue présentée comme protectorat, sur proposition de Stein."); } }),
        N("Vahl signe la lettre le soir même."),
        P("Ce sera dans le traité. Quelqu'un, à l'est, finira bien par le lire.")
      ] },
      { t: "« Écrivez “traités de commerce et d'amitié”. Le reste viendra quand ils auront besoin de nous. »", tag: "Commerce", effets: { soupcons: 5, fn: et(aj("ligue", 1), aj("prix", 1), e => { R(e).mot = "commerce"; }) }, suite: [
        A("neutre", "Traités de commerce et d'amitié. Le pétrole de lampe, le sel, le marché de Trières. Quand ils ne pourront plus s'en passer, on changera le mot."),
        D("vahl", "neutre", "Berlin va me demander où est l'autorité du Reich dans un traité de commerce."),
        A("neutre", "Dans l'huile qu'ils brûlent tous les soirs, Herr Gouverneur."),
        D("commissaire", "mepris", "Du commerce. Avec des gens qui vident leurs pots de chambre dans la rue et qui prient devant des cailloux. Le Reich ne commerce pas avec ça, Oberleutnant. Il s'en sert."),
        N("Personne ne lui répond. Il n'attendait pas de réponse. Il écrit plus longtemps que la première fois."),
        V("Le carnet du commissaire", "12 avril. Stein propose de présenter la Ligue comme « traité de commerce et d'amitié ». L'autorité du Reich n'y est pas mentionnée. Le Gouverneur accepte. Résultat : à suivre."),
        EFFETS({ fn: e => { (R(e).carnet = R(e).carnet || []).push("12 avril. La Ligue présentée comme traité de commerce, sans l'autorité du Reich, sur proposition de Stein."); } })
      ] },
      { t: "« C'est votre méthode, Herr Gouverneur. Écrivez-le comme vous le pensez. »", tag: "Laisser Vahl", effets: { soupcons: 2, fn: et(aj("prix", 2), e => { R(e).mot = "vahl"; }) }, suite: [
        A("neutre", "C'est votre politique. Écrivez-la comme vous la voyez. Je l'appliquerai au sud."),
        N("Vahl écrit quatre pages. Il y parle d'écoles, de confiance, de « l'adhésion progressive des élites locales ». Il cite une chronique d'Argoos, en traduction. C'est une très bonne lettre."),
        D("commissaire", "mepris", "Quatre pages pour expliquer qu'on demandera la permission aux indigènes. Je la recopierai en entier, Herr Gouverneur. Elle le mérite."),
        V("Le carnet du commissaire", "12 avril. Lettre du Gouverneur à Berlin sur le sud, quatre pages. Copie jointe. Stein n'a rien objecté."),
        EFFETS({ fn: e => { (R(e).carnet = R(e).carnet || []).push("12 avril. Lettre du Gouverneur sur « l'adhésion des élites locales ». Stein n'a rien objecté."); } }),
        P("C'est exactement le genre de lettre qu'on garde dans un dossier pour la relire à une cour martiale.")
      ] }
    ]),
    SORT("commissaire"),
    D("vahl", "neutre", "Autre chose. Le ministère veut savoir pourquoi le gisement de Vermillon ne produit pas plus. Il me faut un chiffre pour juillet. Un chiffre que vous pouvez tenir, pas un chiffre qui fait plaisir."),
    SI(e => R(e).petrole >= 2, [
      A("neutre", "Les six puits tournent. Je peux tenir quarante barils par jour jusqu'en juillet si personne ne sabote rien."),
      D("vahl", "neutre", "Si personne ne sabote rien. Je l'écris sans la condition.")
    ], [
      CHOIX([
        { t: "Promettre quarante barils par jour. Pour y arriver, remettre les équipes de nuit, et serrer.", tag: "Quarante", effets: { alexandra: -2, fn: et(aj("petrole", 1), aj("ligue", -1), aj("sang", 1)) }, suite: [
          A("neutre", "Quarante. Les équipes de nuit reprennent lundi. Les ouvriers du duché feront six jours sur sept jusqu'en juillet."),
          N("En mai, un ouvrier de Sainte-Aube a la main écrasée sous un tubage, à trois heures du matin, parce que le contremaître de nuit dormait. On lui coupe la main au dispensaire. Il est payé jusqu'à la fin du mois.")
        ] },
        { t: "Promettre trente, et les tenir. Former d'abord deux équipes de plus.", tag: "Trente", effets: { soupcons: 3, fn: et(aj("petrole", 1)) }, suite: [
          A("neutre", "Trente, Herr Gouverneur. Fin juillet, trente-cinq. Je préfère que Berlin soit déçu en avril qu'en septembre."),
          D("vahl", "neutre", "Le commissaire va noter que le sud ne fait pas d'effort."),
          A("neutre", "Il notera aussi, en septembre, que le sud a tenu ce qu'il avait promis.")
        ] }
      ])
    ]),
    SORT("vahl"),
    ALLER("c12f_reyon")
  ]);

  S("c12f_reyon", { acte: 52, titre: "Reyon", lieu: "salle-conseil", nomLieu: "Vermillon, le conseil, fin avril", garde: "forte", presents: [] }, [
    N("Ferrand a passé l'hiver à faire ses comptes. Il a vu la Colonie se battre contre elle-même, et il a compris qu'elle ne s'en relèverait pas tout de suite. Il a levé une taxe de guerre sur toutes ses terres, pour l'armée qu'il prépare, dit-il, « contre les gens du portail ». À Reyon, la taxe est double. Reyon est à lui depuis deux ans, et on la lui fait payer."),
    N("Le 20 avril, les bourgeois de Reyon chassent le bailli de Ferrand et ferment les portes. Les seigneurs du comté se rallient en une semaine. Il leur faut maintenant quelqu'un d'assez gros pour que Ferrand hésite."),
    ENTRE("alexandra", "neutre"),
    ENTRE("envoyeReyon", "neutre"),
    D("envoyeReyon", "neutre", "Madame la duchesse, Mademoiselle l'officière. Reyon ne demande pas d'armée. Reyon a des hommes. Il lui manque de quoi tenir un mur face à des chevaliers. Les vôtres ont des fusils que vos soldats n'utilisent plus depuis votre guerre. On parle de cinq cents dans votre arsenal de Trières."),
    D("envoyeReyon", "neutre", "Ferrand rassemble à Varenne. Il sera devant nos murs à la fin juin. Si Reyon tombe, il ne s'arrêtera pas à Reyon. Vous le savez."),
    N("Alexandra ne dit rien pendant que l'envoyé parle. Quand il a fini, elle regarde Adelheid, pas lui."),
    SI(e => d(e).ref11 && d(e).ref11.influence >= 2, [
      D("alexandra", "neutre", "Les ducs de l'est regardent ce que nous allons faire. Je les ai vus en février. Ils ont tous la même question : la Colonie défend-elle ceux qui lui font confiance, ou seulement son pétrole ?")
    ]),
    P("Vahl a écrit « sans un coup de fusil ». Il n'a pas parlé de fusils donnés."),
    CHOIX([
      { t: "Donner deux cents fusils, en secret. Avec des instructeurs à nous, et chaque fusil numéroté et compté chaque soir.", tag: "Fusils comptés", effets: { soupcons: 10, alexandra: 2, fn: et(aj("ligue", 2), aj("force", 1), aj("prix", 2), e => { R(e).reyon = "fusils"; R(e).controle = true; }) }, suite: [
        A("neutre", "Deux cents. Pas cinq cents. Six instructeurs de la garnison partent avec. Chaque fusil a un numéro, chaque numéro est appelé le soir. Un fusil manque, je reprends les cent quatre-vingt-dix-neuf autres."),
        D("envoyeReyon", "neutre", "C'est moins que ce que j'étais venu chercher."),
        A("neutre", "C'est ce que vous pouvez apprendre à tenir avant juin."),
        N("Les caisses partent de nuit par la route du col, sous des bâches de foin. Il faut faire sortir deux cents fusils de l'arsenal de Trières sans signature du Gouverneur. Le sergent d'armement accepte de rayer une ligne de son registre contre une permission de dix jours."),
        P("Une ligne rayée dans un registre. La Direktorin a passé une journée entière à ouvrir des registres.")
      ] },
      { t: "Donner les cinq cents fusils qu'il demande. Plus il y en a, plus Ferrand hésitera.", tag: "Cinq cents", effets: { soupcons: 12, alexandra: 2, fn: et(aj("ligue", 1), aj("prix", 3), e => { R(e).reyon = "fusils"; R(e).controle = false; }) }, suite: [
        A("neutre", "Cinq cents. Dites à vos seigneurs que la Colonie ne fait pas les choses à moitié."),
        N("L'envoyé s'incline très bas. Les caisses partent en trois convois de nuit. Personne ne compte ce qui arrive à Reyon. Personne ne compte non plus ce qui en repart."),
        P("Cinq cents fusils et pas un seul instructeur. Ils sauront charger. Pour le reste, on verra.")
      ] },
      { t: "Refuser les fusils. Proposer qu'Alexandra aille trouver Ferrand pour négocier la charte de Reyon.", tag: "Négocier", effets: { soupcons: 4, fn: e => { R(e).reyon = "mediation"; } }, suite: [
        A("neutre", "Pas de fusils. Une guerre à Reyon avec nos armes, c'est la nôtre, et Berlin n'en veut pas. La duchesse ira voir Ferrand. Une charte pour Reyon, la taxe ramenée au simple, et Reyon rouvre ses portes."),
        D("alexandra", "neutre", e => "Moi. Chez Ferrand. " + Appel(e) + ", il a demandé ma main pour son neveu l'année dernière, et " + (ducMort(e) ? "je lui ai répondu par une insulte. C'est ma mère qui l'avait écrite." : "mon père lui a répondu par une insulte.")),
        A("neutre", "Justement. Il te recevra."),
        N("Alexandra part le 2 mai pour Varenne, avec douze cavaliers. L'envoyé de Reyon repart le même jour vers le nord sans avoir rien obtenu, mais sans protester.")
      ] },
      { t: "Refuser tout. Reyon n'est pas notre affaire, et Ferrand nous achète de l'huile.", tag: "Refuser", effets: { soupcons: -4, alexandra: -3, fn: et(aj("ligue", -2), e => { R(e).reyon = "rien"; }) }, suite: [
        A("neutre", "La Colonie n'a pas d'avis sur les affaires de Germie. Reyon et Ferrand régleront ça entre eux."),
        D("envoyeReyon", "neutre", "Je le dirai à Reyon. Je le dirai aussi aux ducs de l'est en rentrant, puisque je passe chez eux."),
        N("Il sort. Alexandra se lève et le raccompagne elle-même jusqu'à la porte de la cour. Elle reste longtemps à lui parler à voix basse, près de son cheval.")
      ] }
    ]),
    SORT("envoyeReyon"),
    SI(e => R(e).reyon === "fusils", CARNET(
      "Le commissaire arrive à Vermillon trois jours plus tard, sans s'être annoncé, avec la page de l'arsenal de Trières recopiée à la main. Il a vérifié les registres de toutes les armureries le lendemain du départ des convois. Ce sont ses ordres.",
      e => "Des armes. À ces sous-hommes barbares ? " + (R(e).controle ? "Deux cents fusils du Reich dans des mains qui ne savaient pas tenir une fourchette il y a cinq ans." : "Cinq cents ! Et personne ne les compte ! On leur donne nos fusils comme on jette du grain aux poules.") + " Ils les retourneront contre nous. Ils le font toujours. Ce n'est pas une opinion, Oberleutnant, c'est leur nature.",
      e => "24 avril. " + (R(e).controle ? "200" : "500") + " fusils de l'arsenal de Trières remis aux rebelles de Reyon, sans ordre écrit. " + (R(e).controle ? "Six instructeurs allemands détachés." : "Aucun contrôle.") + " Décision : Oberleutnant Stein. Le Gouverneur n'a pas signé. Résultat : à suivre.")),
    SI(e => R(e).reyon === "mediation", CARNET(
      "Le commissaire apprend le départ d'Alexandra le soir même. Il vient à Vermillon le lendemain.",
      "Une duchesse indigène de seize ans va négocier chez un roitelet, au nom de la Colonie. Vous auriez pu envoyer votre cuisinière, Oberleutnant, elle a au moins un passeport allemand.",
      "2 mai. Stein envoie la duchesse de Vermillon négocier avec Ferrand de Germie pour Reyon. Aucun mandat du Gouverneur. Résultat : à suivre.")),
    SI(e => R(e).reyon === "rien", CARNET(
      "Le commissaire a assisté à la fin de l'entretien, debout près de la porte.",
      "Enfin une décision allemande. Qu'ils s'égorgent entre eux, ça fera autant de travail en moins pour nous.",
      "28 avril. Stein refuse toute aide aux rebelles de Reyon. Décision conforme. Résultat : à suivre.")),
    SI(e => R(e).reyon === "mediation", [ALLER("c12f_varenne")], [SORT("alexandra"), ALLER("c12f_legat")])
  ]);

  // la médiation d'Alexandra chez Ferrand : une bonne idée seulement si Ferrand a quelque chose à perdre
  S("c12f_varenne", { acte: 52, lieu: "tente-duc", nomLieu: "Varenne, le camp de Ferrand, mai", garde: "forte", presents: [] }, [
    N("Adelheid l'accompagne. Ferrand les reçoit à Varenne, dans une tente plantée devant la halle. Autour, son armée se rassemble : des chariots, des forges, des chevaux qu'on ferre. Il est en train de manger quand on les fait entrer, et il continue."),
    ENTRE("roi-germie", "neutre"),
    ENTRE("alexandra", "neutre"),
    D("roi-germie", "neutre", "La duchesse de Vermillon vient me parler de mes sujets de Reyon. Avec une Allemande. Mon neveu va être déçu, il espérait que vous viendriez seule."),
    D("alexandra", "neutre", "Reyon rouvrira ses portes si la taxe est ramenée au simple et qu'on lui rend sa charte de foire. Vous gardez Reyon, sans siège, et sans qu'on vous voie au printemps devant ses murs."),
    SI(e => e.traits.lucidite >= 12, [
      D("roi-germie", "mefiance", "Et si je refuse ?"),
      D("alexandra", "neutre", e => "Alors la Colonie arrête de vous vendre de l'huile de lampe, et les ducs de l'est suivront. Vous avez trois mille lampes dans votre armée. Nous le savons, parce que c'est nous qui les remplissons."),
      SI(e => d(e).voisins11 === "germie", [
        N("Ferrand arrête de manger. Il ne s'attendait pas à ça d'elle. Il pose son couteau, regarde Adelheid, qui n'a rien dit, puis de nouveau Alexandra."),
        D("roi-germie", "neutre", "La charte, oui. La taxe au simple, non. Au double, réduite d'un tiers. Et votre Allemande n'arme pas Reyon. Si je trouve un seul fusil derrière leurs murs, je reprends tout."),
        N("On signe à Varenne, le 6 mai. Reyon rouvre ses portes le 15. Les bourgeois de Reyon ne sont pas contents, ils voulaient la liberté. Ils ont une charte de foire et une taxe un peu moins lourde."),
        EFFETS({ alexandra: 4, soupcons: 6, fn: et(aj("ligue", 3), aj("prix", 1), e => { R(e).reyon = "charte"; }) }),
        P("Elle a menacé un roi avec des lampes."),
        ...CARNET("Le commissaire a le traité de Varenne le lendemain.", "Une fille de seize ans menace un roi en notre nom, avec notre huile. Et il cède. Ce qui prouve seulement que leurs rois ne valent pas mieux que leurs paysans.", "6 mai. Résultat de la négociation de Varenne : charte pour Reyon, taxe réduite d'un tiers. Menace d'embargo sur l'huile de la Colonie faite sans autorisation par la duchesse de Vermillon, en présence de Stein.")
      ], [
        N("Ferrand sourit. Il ne prend pas la peine de répondre tout de suite. Il fait signe à un valet, qui apporte une lampe allumée et la pose sur la table. Elle brûle de l'huile de baleine. Il en a acheté à Romen tout l'hiver."),
        D("roi-germie", "sourireCruel", "Je n'ai plus besoin de votre huile, duchesse. Rentrez chez vous. Dites à Reyon que j'arrive."),
        EFFETS({ alexandra: -2, soupcons: 4, fn: et(aj("ligue", -1), e => { R(e).reyon = "echecMediation"; }) })
      ])
    ], [
      D("roi-germie", "rire", "Une charte. Une taxe au simple. Et en échange, je vous donne quoi, exactement ? Rien. Vous n'avez rien à m'offrir, alors vous me demandez des choses."),
      D("roi-germie", "neutre", "Je vais vous dire ce qui va se passer. Je prends Reyon en juin. Ensuite, j'écris aux ducs de l'est qu'une duchesse de seize ans est venue me demander la paix sous ma tente, et qu'elle est repartie sans rien. Ils comprendront tout seuls."),
      N("Alexandra se lève. Elle salue, correctement, et sort la première. Dehors, elle attend Adelheid près des chevaux sans parler. Sur la route du retour, elle ne dit pas un mot jusqu'à la borne."),
      EFFETS({ alexandra: -3, soupcons: 3, fn: et(aj("ligue", -2), e => { R(e).reyon = "echecMediation"; }) }),
      P("On n'avait rien à mettre sur la table. J'aurais dû le voir avant de l'y envoyer."),
      ...CARNET("Le commissaire est à Vermillon quand elles rentrent. Quelqu'un l'a prévenu.", "Renvoyées comme des colporteuses. Voilà ce qu'on récolte quand on envoie une indigène parler pour le Reich.", "6 mai. Résultat de la négociation de Varenne : la duchesse renvoyée sans rien. Ferrand annonce publiquement qu'il prendra Reyon en juin. La Colonie est humiliée à Varenne.")
    ]),
    SORT("roi-germie"), SORT("alexandra"),
    ALLER("c12f_legat")
  ]);
})();
