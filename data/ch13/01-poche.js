/* Chapitre XIII — Le Triomphe. Route radicale seulement.
   Première partie (actes 58 à 61) : la fin de la poche de Trières, la route d'Ostrelle, les fêtes de la victoire, le défilé,
   l'examen d'Alexandra par la Direktorin (échec possible), le camp de Hohlstein, l'usine de munitions, le ballon, les ordres.
   Seconde partie (actes 62 à 65) : Vermhen (ou le duché) pendant l'été, jusqu'à la foire de la Saint-Michel.

   La Colonie reste figée à 100 (drapeaux.colonieFigee, comme au chapitre XII). Le chapitre se joue sur drapeaux.c13 :
     prep     ce qu'Adel a dit à Alexandra avant Trières : 'verite', 'chiffres' (piège) ou 'rien'
     note     la note de l'examen : préparation + trois réponses d'Alexandra (ses traits) ; moins de 2 : échec
     eva      ce que la Direktorin pense d'Adel, au fil de ce qu'elle voit
     attrait  ce que Vermhen montre à ses voisins : la collaboration doit rapporter plus que Romen
     ordre    la tenue du pays (seigneurs, routes, espions)
     prod     ce que le pays produit pour la Colonie (route, toluène, salpêtre)
     fuite    ce que Romen apprend                                                                    */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, ducMort, vivant, A_, B, issue } = LC.c12;
  const C = e => d(e).c13;
  const roy = e => !!d(e).vermhen;
  const reyon = e => !!B(e) && B(e).paix === "reyon";
  const etat = e => roy(e) ? "le royaume" : "le duché";
  const Etat = e => roy(e) ? "Le royaume" : "Le duché";
  const pays = e => roy(e) ? "Vermhen" : "Vermillon";
  const reine = e => roy(e) ? "la reine" : "la duchesse";
  const Reine = e => roy(e) ? "La reine" : "La duchesse";
  const maj = e => roy(e) ? "Majesté" : "Votre Grâce";
  const pal = v => v >= 15 ? 2 : v >= 10 ? 1 : v >= 6 ? 0 : -1;
  const ev = n => e => { C(e).eva += n; };
  const va = (k, n) => e => { C(e)[k] = (C(e)[k] || 0) + n; };
  const et = (...f) => e => f.forEach(x => x(e));
  const lichtLa = e => vivant(e) && !d(e).lichtMort12;
  // Saint-Lié est un village de Germie : il n'est resté au duché que si la paix l'a laissé (Reyon, Varenne gardée, vallée haute)
  const lieANous = e => !!B(e) && !!B(e).envahir && ["reyon", "varenne", "vallee", "rachat"].includes(B(e).paix);
  const lie = e => lieANous(e) ? "Saint-Lié" : "Malbec";
  const varenne = e => !!B(e) && B(e).paix === "varenne";   // Varenne gardée en protectorat
  const cour = e => roy(e) ? "la couronne" : "le château";
  LC.c13 = { d, appel, Appel, ducMort, vivant, A_, B, issue, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, pal, ev, va, et, lichtLa, lieANous, lie, varenne, cour };

  LC.scene("c13_debut", { debutChapitre: 13, acte: 58, titre: "Le Triomphe", carte: ["Chapitre XIII", "Le Triomphe"], lieu: "station-radio", nomLieu: "La tour est", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    EFFETS({ fn: e => {
      e.drapeaux.colonieFigee = true; e.jauges.colonie = 100; e.jauges.soupcons = 0;
      e.drapeaux.c13 = { prep: null, note: 0, eva: 0, attrait: 0, ordre: 0, prod: 0, fuite: 0, prisonniers: 0 };
    } }),
    ALLER("c13r_poche")
  ]);

  LC.scene("c13r_poche", { acte: 58, titre: "La Poche", lieu: "station-radio", nomLieu: "La tour est, le 14 juin", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Le 14 juin, à neuf heures du soir, Radio Trières coupe une valse au milieu. Trente secondes de souffle, puis le speaker, qui parle plus lentement que d'habitude, comme s'il lisait pour quelqu'un qui écrit."),
    EFFET("radio"),
    V("Radio Trières", "Ici Trières. Communiqué de la Direction de la Colonie. Ce matin à six heures, les dernières troupes ennemies enfermées dans la ville basse ont cessé toute résistance. La poche n'existe plus."),
    V("Radio Trières", "Des quatre-vingt-dix mille hommes que la Coalition a lancés contre la plaine, moins de dix mille ont repassé les montagnes. Huit mille sept cents sont entre nos mains. Les autres sont restés devant la ligne des puits, ou dans la ville basse."),
    V("Radio Trières", "Le Conseil de la Coalition a cessé d'exister. Ceux de ses membres qui sont encore en vie sont nos prisonniers. Le 21 juin, jour du solstice, Trières fêtera sa victoire."),
    N("Après le communiqué, l'émetteur passe l'hymne, puis « Heimat hinter dem Tor ». Dans l'escalier, quelqu'un crie, puis tout le monde. Un pionnier de Brême tape sur la rampe avec son quart jusqu'à ce que l'émail saute."),
    P("Moins de dix mille repassés, huit mille sept cents pris. Il en manque soixante-dix mille, à peu près. En deux mois et demi, sur une plaine de quarante kilomètres."),
    ENTRE("karl", "neutre"),
    N("Karl est monté avec une bouteille de schnaps qu'il n'ouvre pas. Il la pose sur la table de l'opérateur, à côté du cahier."),
    D("karl", "neutre", e => "Soixante-dix mille. Vous avez fait le calcul aussi, Stein. Je l'ai vu à votre figure. " + { ecrase: "Nous, on était fiers de nos trois mille prisonniers.", deroute: "Nous, on était fiers d'avoir fait courir Ferrand.", tenu: "Nous, on était fiers d'avoir tenu un pré." }[issue(e)]),
    N("À onze heures moins dix, l'indicatif change. L'opérateur baisse le haut-parleur et tend le casque."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", "Stein. Vous avez entendu le communiqué. Je n'ai rien à y ajouter, il est exact. Je l'ai relu moi-même."),
    V("La Direktorin Achenhaus", e => "Vous viendrez à Trières pour le 21. Avec " + reine(e) + ". Je veux la voir."),
    V("La Direktorin Achenhaus", "Prenez la route de l'est. On vous escortera à partir de la borne d'Ostrelle : le pays n'est pas encore très calme. Fin."),
    N("Elle a coupé avant la fin de sa phrase, comme toujours. L'opérateur repose le casque sur son crochet."),
    D("karl", "rireMoqueur", "« Je veux la voir. » Elle n'a pas dit « la féliciter ». Quand elle veut voir quelqu'un, d'habitude, elle a déjà son dossier sur le bureau."),
    SI(e => d(e).karlRole === "troupes", [D("karl", "neutre", "Je viens avec vous. La colonne défile, elle l'a fait savoir à midi par le télégraphe. Les pionniers ont déjà commencé à cirer leurs bottes.")],
      [D("karl", "neutre", "La colonne défile, elle l'a fait savoir à midi. Je la mène. Vous, vous serez sur la tribune, avec votre élève.")]),
    SORT("karl"),
    LIEU("etude"),
    N(e => "Le lendemain matin, Adelheid monte au bureau qu'Alexandra a gardé : l'ancienne salle d'étude, avec la même table, le même tableau noir, et maintenant des piles de registres de " + (reyon(e) ? "Reyon" : "Vermillon") + " jusque sur le rebord de la fenêtre."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Je sais. L'opérateur l'a dit " + (d(e).capitaineMort ? "au sergent de garde" : "au capitaine") + ", qui l'a dit à la nourrice. Tout le château le sait. Elle m'invite, ou elle me convoque, " + appel(e) + " ?"),
    A("neutre", e => "Elle te convoque. Elle appelle ça une invitation parce que tu " + (roy(e) ? "portes une couronne." : "es duchesse.")),
    D("alexandra", "neutre", "Qu'est-ce que je dois savoir ?"),
    P("Ce que je lui dis maintenant, elle l'aura dans la tête jusqu'à Trières. Elle a seize ans, elle a gagné une guerre, et elle n'a jamais vu la Direktorin d'aussi près que moi."),
    CHOIX([
      { t: "Lui dire ce qui l'attend : la Direktorin va la juger, et me juger à travers elle.", tag: "La vérité", effets: { alexandra: 1, fn: e => { C(e).prep = "verite"; } }, suite: [
        A("neutre", "Elle ne vient pas te féliciter. Elle va te regarder, t'écouter, te poser des questions. Ce qu'elle verra, c'est ce que je t'ai appris en sept ans. Si ça ne lui plaît pas, c'est à moi qu'elle le reprochera. À toi d'abord."),
        SI(e => e.traits.lucidite >= 10, [
          N("Alexandra ne répond pas tout de suite. Elle referme le registre qu'elle tenait, en laissant un doigt entre deux pages."),
          D("alexandra", "neutre", "Alors il ne faut pas lui répondre ce qu'elle veut entendre. Elle s'en apercevrait. Il faut lui répondre ce que je ferais vraiment."),
          A("neutre", "Oui."),
          D("alexandra", "neutre", "Et si ce que je ferais vraiment ne lui plaît pas ?"),
          A("neutre", "Alors au moins elle saura à qui elle parle.")
        ], [
          D("alexandra", "peur", "Qu'est-ce qu'elle va me demander ?"),
          A("neutre", "Je ne sais pas. Personne ne sait jamais."),
          N("Alexandra passe la nuit sur les registres du conseil. Le lendemain matin, elle a les yeux rouges et elle connaît le prix du sel à Varenne. Ce n'est pas ce qu'Adelheid voulait.")
        ])
      ] },
      { t: "Lui faire apprendre par cœur les chiffres du pays : le grain, la levée, les impôts, la garnison.", tag: "Les chiffres", effets: { traits: { discipline: 0.5 }, fn: e => { C(e).prep = "chiffres"; } }, suite: [
        A("neutre", "Elle va te poser des questions. Elle pose toujours une question avec un chiffre dedans. Je vais te faire trois pages, tu les sauras avant de partir."),
        N(e => "Alexandra apprend les trois pages en deux soirées. Au petit déjeuner du 17, elle récite sans se tromper : le grain en setiers, les hommes de la levée par baronnie, " + (varenne(e) ? "les taxes de la foire de Varenne" : "les péages du pont") + ", les rations de la garnison."),
        P("Si elle demande un chiffre, elle l'aura. Il n'y a qu'à Trières qu'on prend ça pour de l'intelligence. Ici aussi, depuis que j'y suis.")
      ] },
      { t: "Ne rien lui dire de plus. La Direktorin veut voir ce qu'elle est, pas ce qu'on lui aura fait répéter.", tag: "Rien", effets: { fn: e => { C(e).prep = "rien"; } }, suite: [
        A("neutre", "Elle veut te voir. Tu viendras comme tu es tous les matins au conseil."),
        N("Alexandra la regarde longtemps. Sept ans, ça suffit pour savoir lire une figure, dans les deux sens."),
        D("alexandra", "neutre", e => "Tu as peur pour moi, " + appel(e) + "."),
        N(e => "Adelheid prend le registre du dessus de la pile, l'ouvre à la page des moulins et lui demande combien " + lie(e) + " a moulu en mai. Alexandra répond. Elles ne reparlent pas de Trières.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c13r_route")
  ]);

  LC.scene("c13r_route", { acte: 58, titre: "La Route d'Ostrelle", lieu: "village-brule", nomLieu: "Le comté d'Ostrelle, le 19 juin", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Ils partent le 18 avec deux camions, le demi-chenillé et la voiture du château, que le cocher refuse de laisser conduire à quelqu'un d'autre. Le 19 au matin, ils passent la borne d'Ostrelle."),
    N("L'escorte attend à la borne : six soldats à bicyclette et un sergent sur une moto à side-car, avec un brassard rouge et un fusil-mitrailleur posé dans le panier comme un paquet de linge."),
    ENTRE("soldat-rad", "neutre"),
    D("soldat-rad", "neutre", e => "Mon lieutenant ! Vous venez du sud ? Il paraît que vous avez fait ça aussi, chez vous. " + (issue(e) === "ecrase" ? "Germie, c'était combien ? Trois mille prisonniers ? On en a eu trois mille rien qu'au camp de la Plaine-Haute, dans leurs lits." : "Germie, vous les avez renvoyés chez eux, c'est ça ? Nous, on en a eu trois mille rien qu'au camp de la Plaine-Haute, dans leurs lits.")),
    D("soldat-rad", "neutre", "Ici, on a fait le ménage. Plus un village debout sur quarante kilomètres, jusqu'à la rivière. La terre est propre, maintenant. Mon frère arrive à la prochaine ouverture du portail, avec sa femme. On lui a promis une ferme sur le plateau. Une vraie, pas un lopin de Poméranie."),
    SORT("soldat-rad"),
    N("Le premier village s'appelait Marcy, d'après une pierre gravée au bord de la route. Il en reste les murs de l'église, sans toit, et le puits. Le deuxième, on ne sait pas : le panneau a brûlé avec le reste."),
    N("Les chars sont passés au début de mai. Six semaines plus tard, ça sent encore. Dans le fossé, il y a des chevaux gonflés que personne n'a enterrés et, plus loin, ce que les chiens ont laissé d'un homme : les bottes, surtout."),
    N("Le blé, lui, est resté debout. Il est beau, presque mûr, et personne n'est là pour le couper. Le sergent dit qu'on enverra des équipes du camp en juillet."),
    N("Vers midi, la route est bloquée par une colonne qui va dans le même sens qu'eux. Quatre cents personnes, à peu près, à pied, avec des baluchons. Des femmes, des vieux, des enfants. Presque pas d'hommes en âge de porter une pique. Douze soldats les encadrent."),
    ENTRE("alexandra", "neutre"),
    N("Le camion de tête ralentit au pas. Une femme, dans la colonne, regarde à l'intérieur, voit Alexandra et s'arrête net. Quelqu'un la bouscule. Elle crie quelque chose. Ce n'est pas de l'allemand."),
    V("La femme de la colonne", "Madame ! Vous êtes la fille du duc de Vermillon ! Ma sœur est mariée à Reyon ! Dites-leur ! Dites-leur qu'on n'a rien fait !"),
    N("Un soldat la pousse du plat de son fusil pour qu'elle avance. Elle avance. Elle continue de regarder le camion par-dessus son épaule. Alexandra a posé la main sur la poignée de la portière."),
    CHOIX([
      { t: "Faire avancer le camion. Ce n'est ni le moment ni l'endroit, et l'escorte regarde.", tag: "Avancer", effets: { alexandra: -1, traits: { discipline: 0.5 }, fn: e => { C(e).marcy = "avance"; } }, suite: [
        A("neutre", "Lâche la poignée. Chauffeur, doublez-les par le bas-côté."),
        N("Alexandra lâche la poignée. Le camion descend dans le bas-côté, remonte, passe la colonne. La femme a cessé de crier. Alexandra ne se retourne pas, et Adelheid ne sait pas si c'est un effort ou non."),
        D("alexandra", "neutre", e => reyon(e) ? "Elle a dit Reyon. Sa sœur est peut-être chez moi." : "Elle a dit Reyon. C'est chez Ferrand."),
        A("neutre", "Peut-être."),
        D("alexandra", "neutre", e => reyon(e) ? "Je ferai chercher." : "Je ferai demander par les marchands de sel.")
      ] },
      { t: "La laisser descendre et parler à cette femme.", tag: "Descendre", effets: { alexandra: 2, traits: { empathie: 0.5 }, fn: e => { C(e).marcy = "arret"; } }, suite: [
        N("Alexandra descend. Le sergent arrête la colonne d'un coup de sifflet : il ne sait pas quoi faire d'autre devant une jeune fille en écharpe vermillon, accompagnée par des officiers."),
        N("Elle parle avec la femme pendant un long moment. Elle lui demande son nom, celui de sa sœur, celui du mari de sa sœur, le village. Elle les écrit sur une page de son carnet, qu'elle arrache et qu'elle plie en quatre."),
        SI(e => e.traits.empathie >= 12, [
          N("Elle demande aussi le nom des deux enfants accrochés à la jupe de la femme, et elle le leur répète en se penchant. Le plus petit lui dit qu'il a faim. Elle donne ce qu'elle a dans sa poche : un morceau de pain d'épices de la cuisine du château. C'est peu de chose, et toute la colonne l'a vu.")
        ], [
          N("Elle ne sait pas quoi dire de plus. Elle reste là, avec son papier plié, pendant que la femme pleure. Le sergent tousse.")
        ]),
        N("Le sergent écrit lui aussi, sur son carnet de route : l'heure, l'endroit, le nombre de minutes. Quarante. Adelheid le voit faire, et le sergent voit qu'elle le voit."),
        D("alexandra", "neutre", e => "Elle s'appelle Jeanne Aubry. Sa sœur habite Reyon. " + (reyon(e) ? "Je la ferai chercher." : "C'est chez Ferrand. Je ferai passer son nom par les marchands de sel."))
      ] },
      { t: "Demander au sergent combien ils sont, d'où ils viennent et où ils vont, et le noter.", tag: "Compter", effets: { traits: { lucidite: 0.5 }, fn: e => { C(e).marcy = "compte"; } }, suite: [
        A("neutre", "Sergent ! Combien, d'où, pour où ?"),
        V("Le sergent de l'escorte", "Quatre cent douze au départ, mon lieutenant. Quatre cent neuf maintenant. Trois villages de la rivière. On les mène à Hohlstein, la carrière. Les hommes y sont déjà depuis mai, ceux qui restent."),
        A("neutre", "Les trois ?"),
        V("Le sergent de l'escorte", "Deux vieux et une gamine. Le cœur, je pense. On les a laissés au bord de la route, ceux de derrière s'en occupent."),
        N("Adelheid écrit : 412, 409, Hohlstein, 19 juin. Alexandra la regarde écrire. Elle a lâché la poignée."),
        D("alexandra", "neutre", "C'est pour quoi faire, ces chiffres ?"),
        A("neutre", "Pour savoir combien il en arrive. Et pour savoir si quelqu'un, à Trières, les compte aussi.")
      ] }
    ]),
    SI(e => d(e).karlRole === "troupes", [
      ENTRE("karl", "neutre"),
      D("karl", "rireMoqueur", "Vous auriez dû voir Valdris, il y a trois ans. C'était moins bien organisé. On n'avait pas de bicyclettes."),
      SORT("karl")
    ]),
    N("Le soir, ils dorment dans une grange qui a gardé son toit, à côté de ce qui a été un moulin. L'escorte monte la garde à tour de rôle et joue aux cartes à la lampe de poche. On les entend rire jusqu'à minuit."),
    SORT("alexandra"),
    ALLER("c13r_ville")
  ]);
})();
