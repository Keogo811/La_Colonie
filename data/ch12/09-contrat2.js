/* Chapitre XII — route réformatrice, suite : le légat de Romen, la Diète de Vermillon et le complot de Sorel, juin à Reyon, le rapport, septembre. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant } = LC.c11;
  const { R, aj, et, L_, E_, D_, S, CARNET } = LC.c12f;

  S("c12f_legat", { acte: 53, titre: "Le Légat", lieu: "grande-salle", nomLieu: "Vermillon, mi-mai", garde: "forte", presents: [], pointReprise: true }, [
    N("À la mi-mai, un convoi de Romen remonte la route du nord : trente cavaliers en manteaux gris, deux chariots couverts, et le Légat Severan, qui dit être venu « voir le printemps dans le sud » et demande l'hospitalité du château pour trois nuits."),
    N(e => "Romen ne fait rien sans raison, et ne dit jamais la raison le premier jour. " + "Adelheid l'a déjà vu une fois, il y a presque deux ans, au col de la frontière, devant la porte de bronze. Il ne fait pas semblant de l'avoir oubliée. " + "Le premier soir, Severan parle de chevaux avec " + (ducMort(e) ? "le maître d'écurie" : "le Duc") + ". Le deuxième, de la récolte. Le troisième, il demande à voir l'officière allemande, seule, après le souper."),
    ENTRE("legat", "neutre"),
    D("legat", "neutre", "Je vais être bref, mademoiselle, parce que vous n'êtes pas autorisée à m'écouter et que je ne suis pas autorisé à vous parler. Romen regarde votre Colonie depuis quatre ans. Elle a failli mourir cet hiver. Elle ne mourra pas, je pense. Elle va grandir. La question pour Romen est : dans quelle direction ?"),
    D("legat", "neutre", "Ferrand nous achète de l'huile de baleine, des arbalètes, du fer. Nous pouvons continuer, ou arrêter. Romen n'a pas d'avis sur Reyon. Romen a un avis sur la Sarre : c'est notre frontière, et votre Colonie ne la passera pas, ni avec des soldats, ni avec des traités."),
    D("legat", "neutre", "Si vous me le promettez, Ferrand n'aura plus un clou de chez nous cet été. Ce n'est pas un traité. Il n'y aura rien d'écrit. Je vous demande votre parole, à vous, parce que votre Gouverneur l'écrirait, et que tout ce qui s'écrit à Trières finit chez votre Direktorin."),
    P("Il sait qu'il y a un commissaire. Il sait aussi que Vahl écrit tout."),
    CHOIX([
      { t: "Donner ma parole. La Sarre contre les clous de Ferrand. Rien d'écrit.", tag: "Ma parole", effets: { soupcons: 12, fn: et(aj("ligue", 1), aj("force", 1), aj("prix", 3), e => { R(e).romen = "parole"; }) }, suite: [
        A("neutre", "Vous avez ma parole. La Colonie ne passera pas la Sarre cet été, ni l'été prochain. Ferrand n'a plus rien de Romen."),
        D("legat", "neutre", "Cet été et le suivant. Vous avez mis une date. C'est honnête. Je dirai à Romen que vous êtes honnête, ça les inquiétera."),
        N("Le lendemain, il repart vers le nord avec ses trente cavaliers. Le 1er juin, les marchands de Germie qui reviennent de Romen trouvent les entrepôts de la frontière fermés « pour inventaire »."),
        P("J'ai engagé la Colonie pour deux ans sur une frontière. Je n'ai même pas le grade pour engager une compagnie."),
        ...CARNET("Le 3 juin, le commissaire vient à Vermillon. Il a les dates du séjour du Légat, et celle de la fermeture des entrepôts.", "Trois nuits sous le même toit qu'un envoyé de Romen, et un entretien sans témoin. Vous pensiez que les servantes de ce château ne parlent pas ? Elles parlent à qui les paie. Nous payons mieux que vous.", "Mai. Le Légat de Romen trois nuits à Vermillon, entretien seul avec Stein. 1er juin : Romen cesse de livrer Germie. Accord probable, verbal, non autorisé. Résultat : Ferrand privé de fer et d'arbalètes.")
      ] },
      { t: "Lui dire de passer par Trières, par le Gouverneur et par le commissaire. Officiellement.", tag: "Par Trières", effets: { soupcons: -6, fn: et(aj("prix", -1), e => { R(e).romen = "officiel"; }) }, suite: [
        A("neutre", "Je n'ai pas qualité pour vous donner quoi que ce soit, Légat. Le Gouverneur vous recevra à Trières. Le commissaire de la Direktorin assistera à l'entretien."),
        D("legat", "neutre", "Alors je n'irai pas à Trières. Je comprends votre position, mademoiselle. Je l'aurais prise aussi, à votre place, et à votre grade."),
        N("Il repart le lendemain. Adelheid fait un rapport complet au commissaire, le soir même, avec l'heure, les mots, le nombre de cavaliers. Le commissaire la remercie d'une ligne écrite à la main. C'est la première fois."),
        N("En juin, les chariots de Romen continuent à passer la frontière de Germie. Ils sont plus nombreux qu'au printemps."),
        ...CARNET(null, "Bien. On ne cause pas avec Romen. On la mesure, et on la bat le moment venu.", "Mai. Le Légat de Romen renvoyé vers Trières par Stein, rapport complet le soir même. Conforme. Résultat : Romen continue de livrer Germie.")
      ] },
      { t: "Lui faire peur. Dire que la Colonie aura dix mille hommes à l'automne, et que Romen ferait mieux de choisir tout de suite.", tag: "Le bluff", effets: { soupcons: 6, fn: e => { R(e).romen = "bluff"; } }, suite: [
        A("neutre", "Romen devrait choisir vite, Légat. À l'automne, le portail amènera dix mille hommes. Ceux qui auront attendu pour choisir n'auront plus le choix."),
        N("Severan la regarde avec intérêt, comme on regarde un cheval qui vient de faire quelque chose d'inattendu."),
        D("legat", "neutre", "Votre Direktorin est arrivée avec cent hommes et trois camions, en avril. Mes gens étaient sur la crête, ils ont compté. Le portail ne laisse passer que peu de choses à la fois, sinon il se ferme plus longtemps. Vous le savez mieux que moi."),
        D("legat", "neutre", "Je vous remercie pour la soirée."),
        N("Il repart le lendemain. En juin, Romen vend à Ferrand deux cents arbalètes de siège et ce qu'il faut pour les monter. Le commissaire apprend par un marchand que l'officière Stein a parlé de dix mille hommes à un émissaire étranger. Il veut savoir d'où elle tient ce chiffre."),
        EFFETS({ fn: et(aj("ligue", -1), aj("force", -1)) }),
        ...CARNET(null, "Dix mille hommes. Vous promettez à l'étranger des troupes que le Reich n'a pas, pour impressionner des gens qui comptent sur leurs doigts. Ils ont compté mieux que vous.", "Mai. Stein annonce au Légat de Romen dix mille hommes pour l'automne. Chiffre faux, non autorisé. Résultat : Romen vend 200 arbalètes de siège à Germie en juin.")
      ] }
    ]),
    SORT("legat"),
    ALLER("c12f_diete")
  ]);

  S("c12f_diete", { acte: 54, titre: "La Diète", lieu: "grande-salle", nomLieu: "Vermillon, la Diète, fin mai", garde: e => d(e).sorelGarde === "reduite" ? "faible" : "forte", presents: [] }, [
    N(e => "Alexandra convoque une Diète à Vermillon pour le 28 mai. Les ducs de l'est, les envoyés des bourgs, " + (R(e).ligue >= 4 ? "et même le bourgmestre de Varenne, qui vient sans l'autorisation de Ferrand parce que ses drapiers veulent le marché de Trières et ne veulent plus de la taxe de guerre." : "les seigneurs qui ont bien voulu venir. Il en manque. Varenne n'a pas répondu.")),
    ENTRE("alexandra", "neutre"),
    ENTRE("conseiller2", "neutre"),
    N("Une semaine avant, le baron de Sorel vient voir Adelheid. Il est aimable, comme toujours. Il a l'habitude de donner des conseils qu'on ne lui a pas demandés."),
    D("conseiller2", "neutre", "Les ducs ont peur de vos soldats, mademoiselle. Ils ont entendu ce qui s'est passé à Trières cet hiver. Si vous voulez qu'ils signent, ne mettez pas d'Allemands en armes dans la salle. Laissez la garde du château à nos hommes. Ce sera notre Diète, pas la vôtre."),
    SI(e => e.traits.lucidite >= 15, [
      P("Sorel. Il a fait la même demande au capitaine pour les portes. Et il a fait venir quarante hommes de son fief « pour l'honneur de la Diète ». Ça fait beaucoup d'honneur.")
    ]),
    CHOIX([
      { t: "Accepter. Pas un Allemand en armes à la Diète. C'est la Ligue d'Alexandra, pas la nôtre.", tag: "Retirer la garde", effets: { alexandra: 2, fn: e => { d(e).sorelGarde = "reduite"; aj("ligue", 1)(e); } } },
      { t: "Refuser poliment. La garnison reste aux portes et dans la cour, sans entrer dans la salle.", tag: "La garde aux portes", effets: { fn: e => { d(e).sorelGarde = "portes"; } } },
      { t: "Accepter devant lui. En secret, mettre six hommes de la garnison dans la chapelle, à côté de la salle.", tag: "Le piège", si: e => e.traits.lucidite >= 12, effets: { soupcons: 2, fn: e => { d(e).sorelGarde = "piege"; } } }
    ]),
    N(e => "Le 28, la grande salle est pleine. Il y a des bannières que Vermillon n'avait pas vues depuis la mort de la vieille duchesse. Alexandra est assise au bout de la table, en tenue de duchesse, sans couronne." + (ducMort(e) ? "" : " Le Duc est sur le côté, comme en février.")),
    D("alexandra", "neutre", "Vous êtes venus savoir ce que la Colonie promet. Mademoiselle Stein va vous le dire, et vous déciderez. Moi, je signerai la première ou je ne signerai pas."),
    P("Ce que je promets ici, il faudra le tenir en juin, devant Ferrand. Et en septembre, devant Berlin."),
    CHOIX([
      { t: "Le marché de Trières, l'huile au prix du duché, le sel. Pas de garnison chez eux. Ils restent maîtres chez eux.", tag: "Le marché", effets: { soupcons: 3, fn: e => { R(e).promesse = "marche"; R(e).ligue += R(e).petrole >= 2 ? 3 : 1; if (R(e).petrole < 2) R(e).promesseVide = true; } }, suite: [
        A("neutre", "Le marché de Trières ouvert à vos draps et à votre grain. L'huile de lampe au prix de Vermillon. Pas un soldat allemand chez vous. Vous restez maîtres chez vous, et vous commercez avec nous."),
        SI(e => R(e).petrole >= 2, [
          N("Les ducs se regardent. L'huile, ils l'ont déjà, elle arrive à Vermillon tous les jours, en charrettes. Ils savent que ce n'est pas une promesse en l'air. Le doyen des ducs de l'est signe le premier, après Alexandra.")
        ], [
          N("Les ducs se regardent. Le doyen des ducs de l'est demande combien de barils le gisement envoie à l'est chaque semaine. Adelheid donne le chiffre. Il hoche la tête. Il signe quand même, mais il signe le dernier."),
          P("Je leur ai promis une huile que je n'ai pas. Si Berlin réclame ses barils en juillet, c'est eux qui n'en auront plus.")
        ])
      ] },
      { t: "La protection de la Colonie. Celui qui touche à un membre de la Ligue aura affaire à nous.", tag: "La protection", effets: { soupcons: -3, fn: e => { R(e).promesse = "protection"; R(e).ligue += 3; R(e).promesseVide = R(e).force < 3; } }, suite: [
        A("neutre", "La protection de la Colonie. Celui qui attaque un membre de la Ligue attaque Trières. Nous enverrons des hommes."),
        N("C'est ce qu'ils voulaient entendre. Ils signent tous, vite, presque sans discuter. Le bourgmestre de Varenne, s'il est là, signe avec un sourire de marchand qui vient de faire une bonne affaire."),
        P(e => R(e).force < 3 ? "Combien d'hommes ? J'en ai quinze. Ils ont signé sans me demander le chiffre." : "Des hommes. J'en ai, maintenant. Pas beaucoup, mais j'en ai.")
      ] },
      { t: "Que la Ligue soit à eux, présidée par Alexandra, avec sa propre levée. La Colonie la garantit, de l'extérieur.", tag: "La Ligue d'Alexandra", effets: { soupcons: 8, alexandra: 4, fn: et(aj("ligue", 2), aj("force", 1), aj("prix", 2), e => { R(e).promesse = "alexandra"; }) }, suite: [
        A("neutre", "La Ligue est à vous, pas à nous. La duchesse de Vermillon la préside. Chaque membre lève cent hommes, entraînés à Vermillon. La Colonie garantit vos traités et vend des armes à la Ligue, pas à chacun de vous."),
        N("Le silence dure assez longtemps pour qu'on entende la pluie sur les vitraux. Puis le doyen des ducs de l'est se tourne vers Alexandra, pas vers Adelheid."),
        ENTRE("doyen", "neutre"),
        D("doyen", "neutre", "Et si la Colonie change d'avis, la Ligue a quand même sa levée."),
        D("alexandra", "neutre", "Oui. C'est pour ça qu'elle est utile."),
        N("Ils signent. Le commissaire aura le texte le lendemain. Une armée médiévale, avec des fusils de la Colonie, sous les ordres d'une fille de seize ans qui a choisi son propre camp une fois déjà.")
      ] }
    ]),
    // le coup de Sorel
    N("Le troisième soir de la Diète, pendant le banquet, les hommes de Sorel ferment les portes de la grande salle de l'extérieur."),
    EFFET("alarme"),
    SI(e => d(e).sorelGarde === "piege", [
      N("Six hommes de la garnison sortent de la chapelle par la petite porte, au moment où les premiers hommes de Sorel entrent par le fond de la salle, l'épée à la main. Le sergent tire une fois au plafond. Dans une salle en pierre, le bruit fait reculer tout le monde."),
      EFFET("tir"),
      N("Sorel est pris dans le couloir, avec la lettre de Ferrand dans son pourpoint : la main d'Alexandra pour son neveu, le duché pour Sorel en régence. Les ducs l'ont tous vu passer, encadré par deux Allemands, les mains attachées."),
      EFFETS({ fn: et(aj("ligue", 2), e => { R(e).sorel = "pris"; }) })
    ]),
    SI(e => d(e).sorelGarde === "portes", [
      N("La garnison est aux portes. Elle entend le bruit, enfonce la porte de la cour en quatre minutes. Il y a eu le temps pour un seul coup d'épée : un garde du château, au cou, qui meurt sur les dalles."),
      EFFET("epee"), EFFET("mort"),
      N("Sorel s'enfuit par les cuisines avec dix hommes et passe en Germie dans la nuit. Les ducs ont eu peur. Ils sont restés. Ils ont vu la Colonie entrer, et ce n'était pas pour eux."),
      EFFETS({ fn: et(aj("sang", 1), e => { R(e).sorel = "fui"; }) })
    ]),
    SI(e => d(e).sorelGarde === "reduite", [
      N(e => "Il n'y a pas d'Allemands dans la cour. Les quarante hommes de Sorel tiennent les portes. Ils prennent Alexandra à la table, par les bras." + (ducMort(e) ? " Clovis se lève, un couteau de table à la main ; on le jette par terre." : " Le Duc se lève, un couteau de table à la main ; on le jette par terre.")),
      EFFET("epee"), EFFET("cri"),
      SI(e => !ducMort(e), [
        N("C'est le capitaine qui les arrête, avec ce qu'il reste de la garde ducale, dans l'escalier de la tour. Il faut une demi-heure. Il meurt sur le palier, un poignard sous l'aisselle, à deux marches d'Alexandra."),
        EFFET("mort")
      ], [
        N("C'est le capitaine qui les arrête dans l'escalier de la tour, avec ce qu'il reste de la garde. Il meurt sur le palier, à deux marches d'Alexandra."),
        EFFET("mort")
      ]),
      N("Sorel s'enfuit en Germie. La garnison arrive au château une heure trop tard. Le lendemain, trois ducs repartent sans signer. Ils ont vu une duchesse qu'on prenait par les bras à sa propre table, et aucune Colonie pour l'en empêcher."),
      EFFETS({ alexandra: -3, fn: et(aj("ligue", -3), aj("sang", 2), e => { R(e).sorel = "coup"; d(e).capitaineMort12 = true; }) })
    ]),
    SORT("conseiller2"), SORT("doyen"), SORT("alexandra"),
    ...CARNET("Le commissaire arrive de Trières le lendemain du banquet. Il fait le tour de la grande salle, regarde les dalles qu'on a lavées, et demande le texte du traité.",
      e => ({ marche: "Notre huile au prix des indigènes, et notre marché ouvert à leurs draps pleins de puces. ", protection: "Des soldats allemands qui iront mourir pour des ducs qui se lavent une fois l'an. ", alexandra: "Vous leur avez fait une armée, avec nos fusils, et vous en avez donné le commandement à une enfant qui a déjà changé de camp une fois. " }[R(e).promesse] || "") + ({ pris: "Et le traître, au moins, est sous clé. Chez eux, la trahison est une politesse.", fui: "Et leur traître court en Germie. Ils trahissent comme ils respirent.", coup: "Et vous avez laissé la garde à leurs hommes. Voilà le résultat : un capitaine mort dans un escalier, et la moitié de vos ducs rentrés chez eux." }[R(e).sorel] || ""),
      e => "28-31 mai. Diète de Vermillon. Promesse faite par Stein au nom de la Colonie : " + ({ marche: "le marché de Trières et l'huile", protection: "la protection militaire de la Colonie", alexandra: "une Ligue présidée par la duchesse, avec sa propre levée armée par nous" }[R(e).promesse] || "?") + ". Garde : " + ({ reduite: "retirée à la demande du baron de Sorel", portes: "aux portes", piege: "cachée dans la chapelle" }[d(e).sorelGarde] || "?") + ". Résultat : " + ({ pris: "Sorel arrêté, traité signé", fui: "Sorel en fuite, un mort, traité signé", coup: "tentative d'enlèvement de la duchesse, capitaine tué, trois ducs repartis sans signer" }[R(e).sorel] || "?") + "."),
    ALLER("c12f_juin")
  ]);

  // hausse imposée par les événements après le point de reprise de juin : elle ne démasque pas Adelheid à elle seule (sinon la reprise boucle sans issue) ; ce sont ses choix qui le font
  const monte = (n, fn) => e => { const s0 = e.jauges.soupcons; return { soupcons: n, fn: e2 => { if (e2.jauges.soupcons > 97) e2.jauges.soupcons = Math.max(s0, 97); fn(e2); } }; };

  S("c12f_juin", { acte: 55, titre: "Juin", lieu: "bourg-reyon", nomLieu: "Devant Reyon, juin", garde: "forte", presents: [], pointReprise: true }, [
    SI(e => R(e).reyon === "charte", [
      N("En juin, Ferrand ne va pas à Reyon. Il a signé, il a une charte à respecter et des lampes à remplir. Son armée reste à Varenne jusqu'à la Saint-Jean, puis il en renvoie la moitié chez elle, pour les foins."),
      N(e => R(e).sorel === "pris" || R(e).sorel === "fui" ? "Sorel, à sa cour, lui demande une armée pour reprendre Vermillon. Ferrand ne lui donne rien. Il n'a pas envie de se battre pour une régence qu'il a promise à quelqu'un qui a déjà échoué." : "Sorel, à sa cour, lui demande une armée. Ferrand l'écoute, et lui donne trois cents hommes pour « garder la frontière »."),
      EFFETS({ fn: aj("ligue", 1) }),
      ALLER("c12f_rapport")
    ]),
    N("Le 18 juin, Ferrand met le siège devant Reyon avec huit mille hommes. La ville a des murs de la fin du siècle dernier, et un fossé sec."),
    SI(e => R(e).reyon === "fusils" && !R(e).controle, [
      N("Le 22, le héraut de Ferrand plante une pique devant la porte de Reyon. Il y a un fusil de la Colonie attaché dessus. Un des cinq cents. Il en a fait attacher un autre devant chaque porte."),
      N("Ils viennent des trois convois. Sur les cinq cents, Ferrand en a racheté plus de cent aux bourgeois de Reyon eux-mêmes, en mai, au prix de dix écus pièce, à des marchands qui pensaient que la guerre ne viendrait pas."),
      N("Le 25, Ferrand en envoie un à Trières, au Gouverneur, emballé dans du drap rouge, avec son numéro de série et un mot : « Rendu à son propriétaire. »"),
      EFFETS(monte(12, et(aj("ligue", -2), aj("force", -1)))),
      P("Le numéro de série. Le commissaire n'a même pas besoin de chercher le registre, Ferrand le lui a apporté."),
      ...CARNET("Le commissaire pose le fusil sur la table de Vahl, dans son drap rouge, sans le déballer.", "Je vous l'avais dit. Ils les vendent. Ils vendraient leur mère pour dix écus, et vous leur avez donné cinq cents fusils.", "25 juin. Résultat des fusils de Reyon : plus de cent revendus à Germie par les Reyonnais en mai. Un fusil renvoyé au Gouverneur par Ferrand, numéro de série lisible.")
    ]),
    SI(e => R(e).reyon === "fusils" && R(e).controle, [
      N("Les deux cents fusils de Reyon sont sur les murs, avec les six instructeurs. Les Reyonnais ont appris à tirer à cent pas en restant à couvert, et à recharger sans se lever. Le premier assaut de Ferrand, le 20, laisse trois cents morts dans le fossé sec."),
      EFFET("rafale"), EFFET("mort-balle"),
      EFFETS({ fn: aj("force", 1) })
    ]),
    ENTRE("vahl", "severe"),
    D("vahl", "severe", e => "Stein. Le commissaire m'a demandé ce matin si la Colonie allait intervenir à Reyon. Je lui ai dit non. " + (R(e).promesse === "protection" ? "Puis il m'a montré votre promesse de la Diète. « La protection de la Colonie. » Il voulait savoir si j'avais signé ça. Je ne l'ai pas signé." : "Je ne vous demande pas ce que vous comptez faire. Je vous dis ce que j'ai répondu.")),
    D("vahl", "neutre", "Berlin n'a pas autorisé de guerre. Si j'en demande une maintenant, la réponse arrivera en août, et Reyon sera tombée en juillet."),
    SORT("vahl"),
    CHOIX([
      { t: "Envoyer les auxiliaires et le char, sous la bannière de la Ligue. Pas un drapeau allemand.", tag: "Sous la Ligue", effets: { soupcons: 9, fn: e => { R(e).intervention = "ligue"; } }, suite: [
        A("neutre", "Les auxiliaires partent ce soir. Le char aussi. Pas de croix noire, pas de drapeau : la bannière de la Ligue, le lion de Vermillon, et ceux qui veulent mettre un brassard blanc le mettent."),
        SI(vivant, [
          ENTRE("licht", "neutre"),
          D("licht", "neutre", "Le char sans croix. Les Reyonnais vont croire que c'est la Ligue qui a des chars."),
          A("neutre", "C'est l'idée."),
          SORT("licht")
        ])
      ] },
      { t: "Ne pas intervenir. Reyon a ce qu'on lui a donné. On ne fait pas une guerre que Berlin n'a pas voulue.", tag: "Ne pas bouger", effets: { soupcons: -4, fn: e => { R(e).intervention = "non"; } } },
      { t: "Demander l'autorisation à Berlin par le commissaire. Officiellement. Et attendre.", tag: "Demander", effets: { soupcons: -6, fn: e => { R(e).intervention = "berlin"; } } }
    ]),
    // ce qui arrive à Reyon
    SI(e => R(e).intervention === "ligue", [
      LIEU("colline-bataille"),
      N("La colonne de la Ligue arrive devant Reyon le 27 juin au matin, par la route de l'est, dans le dos de l'armée de Ferrand. Deux cents auxiliaires de Vermillon, cent hommes de la levée des ducs, le char devant."),
      SI(e => R(e).force >= 3, [
        N("Les auxiliaires tiennent leur ligne. Ils ont fait l'exercice tous les matins depuis février, ils savent tirer par sections et ne pas courir. Le char passe dans le camp de Ferrand par le côté des chariots, la mitrailleuse de caisse ouverte."),
        EFFET("moteur"), EFFET("rafale"), EFFET("explosion"),
        N("Les Reyonnais voient la bannière de Vermillon dans le dos de Ferrand et font une sortie par les trois portes en même temps. À midi, Ferrand lève le siège. Il laisse dans le fossé et dans le camp deux mille morts, et ses tours de siège, qui brûlent."),
        N("Dans le camp abandonné, on trouve les arbalètes de siège de Romen, encore emballées. Ferrand ne s'en est pas servi."),
        EFFETS({ fn: et(aj("ligue", 3), aj("sang", 1), e => { R(e).reyonSauvee = true; }) })
      ], [
        N("Les auxiliaires ne tiennent pas leur ligne. Il y a trop peu de vétérans de la garnison pour les encadrer, et quand la chevalerie de Ferrand se retourne contre eux, ils tirent tous en même temps, trop tôt, puis ils n'ont plus rien dans le canon quand elle arrive."),
        EFFET("chevaux"), EFFET("epee"), EFFET("cri"),
        N("Le char reste seul au milieu du pré. Il tire jusqu'à la dernière bande, puis les hommes de Ferrand l'entourent avec des tonneaux de poix et des fagots."),
        SI(vivant, [
          EFFET("feuPrise"), EFFET("mort"),
          N("Licht sort par la trappe quand le feu prend. Il a son pistolet à la main. Il tire quatre fois. On ne retrouve son corps que le lendemain, quand Ferrand le fait rendre sous un drapeau blanc, avec ses plaques et sa montre, et sans son casque d'écoute, que quelqu'un a gardé."),
          EFFETS({ fn: e => { d(e).lichtMort = true; d(e).lichtMort12 = true; } })
        ], [
          EFFET("feuPrise"),
          N("L'équipage sort par la trappe et se rend. Ferrand garde le char, brûlé, devant sa tente, comme un trophée.")
        ]),
        N("Reyon tient encore trois semaines. Elle ouvre ses portes le 19 juillet. Ferrand fait pendre les douze bourgeois qui avaient chassé son bailli, aux créneaux, face à la route de l'est."),
        EFFETS(monte(6, et(aj("ligue", -2), aj("force", -2), aj("sang", 3), e => { R(e).reyonSauvee = false; })))
      ])
    ]),
    SI(e => R(e).intervention !== "ligue", [
      SI(e => R(e).reyon === "fusils" && R(e).controle, [
        N("Reyon tient tout le mois de juillet avec ses deux cents fusils. Ferrand y perd trois mille hommes, dont la moitié de dysenterie dans son camp. Le 4 août, il accepte une charte et lève le siège. Reyon reste à lui, mais elle lui coûte plus cher qu'elle ne lui rapporte."),
        EFFETS({ fn: et(aj("ligue", 1), e => { R(e).reyonSauvee = "seule"; }) })
      ], [
        N(e => "Reyon ouvre ses portes le " + (R(e).intervention === "berlin" ? "12 juillet. La réponse de Berlin arrive le 2 août : une intervention limitée est autorisée, « sans engagement de troupes allemandes »." : "12 juillet.") + " Ferrand fait pendre les douze bourgeois qui avaient chassé son bailli, aux créneaux, face à la route de l'est."),
        N(e => R(e).promesse === "protection" ? "Les ducs de la Ligue ont tous lu la promesse de la Diète. « La protection de la Colonie. » Le doyen des ducs renvoie son exemplaire du traité à Vermillon, sans lettre." : "Les ducs de la Ligue ont vu les douze pendus de Reyon. Ils ont aussi vu que personne n'était venu."),
        EFFETS({ alexandra: -2, fn: et(aj("ligue", -2), e => { if (R(e).promesse === "protection") R(e).ligue -= 2; R(e).reyonSauvee = false; }) })
      ])
    ]),
    SI(e => R(e).intervention === "ligue" && R(e).reyonSauvee === true, CARNET(null,
      "Un char du Reich derrière un chiffon de duché, et des auxiliaires indigènes qui ont tenu. Je note que ça a marché, Oberleutnant. Je note aussi qu'on le saura jusqu'à Romen.",
      "27 juin. Intervention à Reyon sans ordre, sous bannière de la Ligue : 200 auxiliaires, le Panzer de la garnison. Résultat : siège levé, Germie perd environ 2000 hommes. Engagement de matériel allemand non autorisé.")),
    SI(e => R(e).intervention === "ligue" && R(e).reyonSauvee === false, CARNET(null,
      e => "Un char du Reich brûlé par des paysans avec de la poix et des fagots. " + (d(e).lichtMort12 ? "Votre frère, je crois. J'écris le nom en entier." : "L'équipage s'est rendu à des barbares. J'écris les noms."),
      e => "27 juin. Intervention à Reyon sans ordre, sous bannière de la Ligue. Résultat : auxiliaires en déroute, Panzer perdu" + (d(e).lichtMort12 ? ", Licht Stein tué" : ", équipage prisonnier") + ". Reyon tombée le 19 juillet.")),
    SI(e => R(e).intervention !== "ligue" && R(e).reyon !== "charte", CARNET(null,
      e => R(e).reyonSauvee === "seule" ? "Ils ont tenu seuls avec vos fusils. Ça ne prouve rien, sinon que Ferrand est encore plus bête qu'eux." : "Douze pendus aux créneaux. Ferrand a au moins compris comment on tient ces gens-là.",
      e => (R(e).intervention === "berlin" ? "20 juin. Demande d'intervention transmise à Berlin par mes soins. Réponse le 2 août. " : "Juin. Pas d'intervention à Reyon, conforme. ") + "Résultat : " + (R(e).reyonSauvee === "seule" ? "Reyon tient seule, charte obtenue le 4 août." : "Reyon tombée le 12 juillet." + (R(e).promesse === "protection" ? " La promesse de protection de la Diète n'a pas été tenue." : "")))),
    SI(e => R(e).promesseVide && R(e).promesse === "marche", [
      N("En juillet, Berlin réclame ses barils. Le gisement envoie tout à Trières. L'est ne reçoit plus d'huile pendant six semaines. Dans les bourgs de la Ligue, on rallume les chandelles de suif."),
      EFFETS({ fn: aj("ligue", -2) })
    ]),
    ALLER("c12f_rapport")
  ]);

  S("c12f_rapport", { acte: 56, titre: "Le Rapport", lieu: "bureau-gouverneur", nomLieu: "Trières, le bureau sans nom, fin août", garde: "forte", presents: [] }, [
    N("À la fin du mois d'août, le commissaire fait appeler l'Oberleutnant Stein dans son bureau. Le bureau n'a toujours pas de nom sur la porte. À l'intérieur, il y a une table, deux chaises, et son carnet, posé au milieu de la table, fermé."),
    ENTRE("commissaire", "neutre"),
    D("commissaire", "neutre", "Je pars pour Berlin le 3 septembre, avec le rapport du Gouverneur et le mien. Mes ordres sont de noter ce que vous avez fait au sud, et ce que ça a donné. Je n'ai pas d'ordre pour vous juger. Ce n'est pas moi qui jugerai."),
    D("commissaire", "neutre", "Je vous lis ce que j'ai. Vous m'arrêtez si une date est fausse."),
    N("Il ouvre le carnet et lit, d'une voix égale, sans lever les yeux. Il ne saute rien. Il lit les résultats avec le même ton que les décisions."),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => SI(e => (R(e).carnet || []).length > i, [V("Le carnet du commissaire", e => R(e).carnet[i])])),
    N("Il referme le carnet. Personne ne l'a arrêté. Toutes les dates étaient justes."),
    D("commissaire", "mepris", "Mon avis personnel, puisque vous ne me le demandez pas : vous traitez ces gens comme s'ils pouvaient devenir quelque chose. Ils ne deviendront rien. Ce n'est pas dans le rapport. Le rapport, c'est les dates."),
    D("commissaire", "neutre", "Vous avez le droit de joindre une observation. Elle partira avec mes notes, telle quelle. Je ne la commente pas."),
    CHOIX([
      { t: "Pas d'observation. Les dates sont justes.", tag: "Rien", effets: { fn: e => { R(e).rapport = "rien"; } }, suite: [
        A("neutre", "Pas d'observation."),
        N("Il écrit « Pas d'observation » sous la dernière ligne, date, signe, et lui tend le stylo pour qu'elle signe à côté. Elle signe.")
      ] },
      { t: "Joindre les résultats, en chiffres : barils, traités, morts évités. Que Berlin juge sur ça.", tag: "Les résultats", effets: { fn: e => { R(e).rapport = "resultats"; const bon = R(e).ligue >= 7 && R(e).petrole >= 2; e.jauges.soupcons = Math.max(0, Math.min(100, e.jauges.soupcons + (bon ? -5 : 8))); R(e).rapportBon = bon; } }, suite: [
        A("neutre", "Je joins les résultats. Barils par jour, traités signés, villages sans incident, les hommes qu'on n'a pas perdus. Chaque chiffre avec son registre."),
        SI(e => R(e).rapportBon, [
          N("Il prend les deux feuilles, les lit en entier, ce qu'il ne fait pas d'habitude. Il vérifie un chiffre dans son propre carnet. Il est juste."),
          D("commissaire", "mepris", "Les chiffres sont bons. C'est ce qui m'inquiète. Ils vont plaire."),
          N("Il les agrafe à son rapport, devant les siens.")
        ], [
          N("Il prend les deux feuilles et les lit en entier. Il met une petite croix au crayon à côté de trois chiffres. Puis il ouvre son carnet à la page de Reyon et la pose à côté, pour qu'elle voie les deux en même temps."),
          D("commissaire", "neutre", "Vous auriez dû ne rien joindre. Maintenant, la Direktorin va comparer.")
        ])
      ] },
      { t: "Contester. Les fusils ont été volés à l'arsenal ; le Légat parlait de chevaux. Je n'ai rien décidé de ce qui est écrit là.", tag: "Contester", effets: { soupcons: 12, fn: e => { R(e).rapport = "mensonge"; } }, suite: [
        A("neutre", "Je conteste. Les fusils ont été volés à l'arsenal, une enquête le montrera. Le Légat de Romen a parlé de chevaux et de récoltes. Rien de ce qui est dans ce carnet n'a été décidé par moi."),
        N("Il écrit, mot pour mot, ce qu'elle vient de dire, entre guillemets. Puis il tourne la page et recopie dessous, sans commentaire, les numéros de bordereaux de convoi du 24 avril, avec leurs signatures."),
        D("commissaire", "neutre", "C'est noté, Oberleutnant. Les deux sont notés.")
      ] },
      { t: "Joindre la lettre d'avril du Gouverneur. J'ai appliqué sa politique, et c'est lui qui l'a signée.", tag: "Donner Vahl", effets: { soupcons: 4, fn: e => { R(e).rapport = "vahl"; R(e).ligue -= 1; } }, suite: [
        A("neutre", "Joignez la lettre du Gouverneur du 12 avril. « L'adhésion progressive des élites locales. » J'ai appliqué sa politique. Tout ce qui est dans ce carnet en découle."),
        D("commissaire", "mepris", "Vous avez servi le Gouverneur radical, puis vous avez mis le brassard blanc, et maintenant vous donnez l'Oberst Vahl. Chez eux, on appellerait ça de la politique. Chez nous, il y a un autre mot."),
        N("Il ne dit pas le mot. Il l'écrit. Il couvre la ligne de la main pendant qu'il l'écrit."),
        N("Le soir, Vahl la croise dans le couloir. Il ne dit rien. Le lendemain, il signe ses arrêtés du sud sans les relire, ce qu'il n'avait jamais fait.")
      ] }
    ]),
    SORT("commissaire"),
    ALLER("c12f_septembre")
  ]);

  // le verdict : il faut des résultats pour la Direction, et ces résultats ne s'obtiennent qu'en faisant ce qu'elle n'autorise pas
  const victoire = e => { const r = R(e); return r.ligue >= 7 && r.force >= 2 && r.petrole >= 2 && r.sorel !== "coup"; };
  const partiel = e => R(e).ligue >= 2 && R(e).petrole >= 1;
  LC.c12f.victoire = victoire;

  S("c12f_septembre", { acte: 57, titre: "Septembre", lieu: "station-radio", nomLieu: "Vermillon, le 1er septembre", garde: "faible", presents: [] }, [
    N("Le 1er septembre, le jour fixé par Berlin, Vahl fait le compte au téléphone de campagne, district par district. Adelheid l'écoute depuis la tour est de Vermillon. La ligne grésille. On entend, derrière lui, des machines à écrire."),
    ENTRE("vahl", "neutre"),
    SI(victoire, [
      D("vahl", "neutre", e => "Le sud : " + (R(e).petrole >= 3 ? "quarante barils par jour, en moyenne, sur l'été." : "trente-quatre barils par jour, en moyenne.") + " Une Ligue de " + (R(e).promesse === "alexandra" ? "six duchés, avec sa propre levée" : "six duchés") + ". " + (R(e).reyonSauvee === true ? "Reyon libre, alliée de la Ligue, et Ferrand qui a perdu deux mille hommes devant ses murs sans que le Reich ait déclaré la moindre guerre." : "Reyon qui a tenu seule, et Ferrand qui y a laissé un tiers de son armée.")),
      D("vahl", "neutre", "Berlin voulait le sud tenu au premier septembre. Il l'est, et plus loin que ce qu'ils avaient écrit. Les autres districts n'ont pas fait la moitié de ça."),
      D("vahl", "triste", "Le commissaire est parti hier avec son rapport. Il a pris le vôtre à part, dans une chemise rouge. Il n'y en a pas d'autre de cette couleur."),
      EFFETS({ fn: e => { e.jauges.soupcons = Math.min(99, Math.max(72, e.jauges.soupcons + 10)); e.drapeaux.fin12f = "victoire"; } }),
      N("Le 9 septembre, un télégramme arrive de Berlin, par le portail, signé de la Direktorin Achenhaus. Le commissaire le lit à voix haute à Trières, devant Vahl et devant les quatre chefs de district."),
      V("Le télégramme", "Résultats acceptés. La région du sud reste sous l'administration du Gouverneur, selon sa méthode. La cour martiale est ajournée. Oberleutnant Stein : se présenter au portail à l'ouverture d'octobre. Seule."),
      P("Elle n'a pas besoin de me fusiller. Elle a une chemise rouge et une date. J'irai. Il n'y a pas d'autre portail."),
      N("En octobre, il y aura une nouvelle ouverture du portail. Le gisement tourne. À Reyon, on a rebâti la porte nord avec les pierres des tours de siège de Ferrand.")
    ]),
    SI(e => !victoire(e) && partiel(e), [
      D("vahl", "neutre", e => "Le sud : " + (R(e).petrole >= 2 ? "trente barils par jour" : "vingt-deux barils par jour") + ". Une Ligue de " + (R(e).ligue >= 5 ? "quatre duchés" : "deux duchés et demi, le doyen hésite") + ". Reyon " + (R(e).reyonSauvee ? "tient" : "est retombée à Ferrand") + "."),
      D("vahl", "triste", "Berlin voulait six duchés liés au Reich et la route du col sûre. Je leur donne la moitié. Le commissaire est parti hier. Il m'a dit au revoir très poliment."),
      EFFETS({ fn: e => { e.drapeaux.fin12f = "partiel"; } }),
      N("Le 9 septembre, le télégramme de la Direktorin arrive par le portail. Il fait trois lignes."),
      V("Le télégramme", "Résultats insuffisants. Les objectifs du sud sont reportés au printemps. La cour martiale se réunira à l'ouverture d'avril. L'Oberst Vahl comparaîtra le premier."),
      P("Le printemps. Ça laisse un hiver. Avec quinze hommes, deux duchés et demi, et une duchesse qui a vu ce que valaient nos promesses."),
      SI(e => e.jauges.soupcons < 70, [
        P("Le commissaire ne m'a pas mise dans une chemise rouge. Je n'ai rien fait qui le méritait. C'est peut-être pour ça que je n'ai rien gagné.")
      ])
    ]),
    SI(e => !victoire(e) && !partiel(e), [
      D("vahl", "neutre", "Le sud : la Ligue n'existe plus. Le doyen des ducs de l'est a signé avec Ferrand en août. Sorel est revenu à Hautbois, avec trois cents hommes de Germie. Le gisement tourne au tiers."),
      D("vahl", "triste", "Je viens de recevoir l'ordre de rester à Trières et d'attendre. Il n'y a pas d'autre phrase dans le télégramme. Elle arrive par l'ouverture de septembre, Stein. Elle n'a pas attendu octobre."),
      SORT("vahl"),
      ECHEC("La Ligue s'est effondrée", ["Elle arrive le 14 septembre, avec quatre cents hommes cette fois, et deux chars.", "Vahl est fusillé le lendemain, contre le mur du manège. L'Oberleutnant Stein, le même jour, à midi. Le commissaire a lu leurs deux dossiers avant, à voix haute.", "La Direktorin Achenhaus prend Trières en main. Elle passe la Sarre au printemps suivant. Personne ne lui a demandé sa parole."])
    ]),
    SORT("vahl"),
    FIN("c13f_debut")
  ]);
})();
