/* Chapitre VII — Le Trophée. Acte 27, l'assaut : la cour avant l'aube, la route, le bourg de Reyon, la lunette. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, blessee, rom } = LC.c6;
  const licht = e => !!d(e).lichtVient;
  // si le Duc est mort à l'acte 29, Alexandra devient duchesse : ces petites fonctions adaptent les textes
  const ducMort = e => !!d(e).ducMort;
  const titreAlex = e => ducMort(e) ? "la duchesse" : "la jeune duchesse";
  const mutilee = e => d(e).blessure === 'mutilee';
  LC.c7 = { d, appel, Appel, blessee, rom, licht, ducMort, titreAlex, mutilee };

  LC.scene("c7_aube", { debutChapitre: 7, acte: 27, titre: "L'Assaut", carte: ["Chapitre VII", "Le Trophée"], lieu: "cour-recrues", nomLieu: "La cour, avant l'aube", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Trois jours, c'est court pour préparer une armée. C'est long pour vivre avec la décision."),
    N("Le château ne dort plus. Les forges tournent la nuit, les écuries sentent le cuir et la sueur, les couloirs résonnent de pas pressés à des heures indues depuis l'ordre du Duc."),
    SI(e => d(e).assautAdel === "reste", [
      N("Adelheid a dit à Alexandra qu'elle resterait au château. Elle a dormi quatre heures. À la cinquième, on frappe : Ludovic, en capote, une sacoche de cuir allongée sur l'épaule."),
      ENTRE("ludovic", "neutre"),
      D("ludovic", "neutre", "L'Oberleutnant vous fait dire que la Colonie ne bouge pas. Mais que le Gouverneur veut des yeux. Les vôtres. Vous venez, à côté de lui, pas à côté de la petite."),
      N("Il pose la sacoche sur le lit. Dedans, démonté dans la mousse, un fusil à lunette. Un Mauser au canon long, la crosse usée par d'autres joues que la sienne."),
      P("« Elle restera au château. » Je l'ai dit à Alexandra il y a trois jours. Elle m'a répondu « c'est logique ». Elle va me voir à cheval à côté de Karl, avec un fusil. Elle aussi, elle sait compter."),
      SORT("ludovic"),
      EFFETS({ drapeaux: { assautAdel: "karl", promesseRompue: true }, alexandra: -2, colonie: 2 })
    ], [
      N("Dans la nuit, Ludovic a déposé une sacoche de cuir allongée devant sa porte, sans frapper. Dedans, démonté dans la mousse, un fusil à lunette. Un Mauser au canon long. Un billet, de l'écriture de Karl : « Puisque vous y allez. Autant que ça serve. K. »")
    ]),
    N("Alexandra s'est levée avant l'aube. Adelheid la trouve dans la cour, enveloppée dans un manteau trop grand, au bord des rangs."),
    N("La cour est méconnaissable. Les réfugiés du sud enrôlés de force se tiennent en rangs approximatifs, encadrés par les quelques chevaliers restants. Cottes de mailles trop grandes ou trop courtes, casques qui tombent sur les yeux, habits de paysans sous un plastron rouillé."),
    ENTRE("alexandra", "neutre"),
    SI(e => d(e).alexBlessee, [N("Elle porte encore le bras en écharpe, sous le manteau. La plaie du conseil s'est refermée. Elle tient les rênes de la main droite, et elle a appris à le faire sans grimacer.")]),
    D("alexandra", "neutre", e => "Combien en reviendront, tu crois, " + appel(e) + " ?"),
    CHOIX([
      { t: "« Mauvaise question. Ce qui compte, ce sont les chances de succès et le moral. Pas l'économie de ces ressources humaines de basse qualité. »", tag: "Le livre", effets: { colonie: 2, alexandra: -1, traits: { discipline: 1 } }, suite: [
        A("neutre", "C'est une mauvaise question. L'important, ce sont les chances de succès de l'opération et le moral des troupes. Pas l'économie de ces ressources humaines de basse qualité."),
        N("Ce n'est pas la réponse qu'elle attendait. Alexandra le sait. Elle ne pose pas d'autre question."),
        P("Ressources humaines de basse qualité. C'est le vocabulaire du manuel de Trières. Je l'ai dit avec la voix du manuel. Elle l'a entendu, la voix.")
      ] },
      { t: "« Ceux qui obéiront. Les autres, non. Ce sera à ton père de leur apprendre à obéir, ce matin. »", tag: "Obéir", effets: { traits: { lucidite: 1 }, alexandra: 1 }, suite: [
        A("neutre", "Ceux qui obéiront. Les autres, non. Ils ne savent pas se battre ; ils peuvent apprendre à faire ce qu'on leur dit. C'est à ton père de le leur apprendre, ce matin, en un discours."),
        D("alexandra", "determination", "Alors je vais écouter le discours."),
        A("neutre", "Écoute surtout ce qu'il ne dit pas.")
      ] },
      { t: "« Je ne sais pas. Et toi non plus. Ce soir, tu les compteras. »", tag: "Compter", effets: { alexandra: 2, traits: { empathie: 1 }, colonie: -1 }, suite: [
        A("neutre", "Je ne sais pas. Personne ne sait. Ce soir, tu les compteras. Avec leurs noms, s'ils en ont."),
        D("alexandra", "triste", "Le même cahier que les Targaiens et le conseil ?"),
        A("neutre", "Le même cahier. Il va falloir en racheter un."),
        P("Un enfant qui tient le registre des morts de ses propres décisions. Le Gouverneur appellerait ça une bonne éducation. Il aurait raison. C'est ça qui me gêne.")
      ] }
    ]),
    N("Le Duc apparaît en armure. Pas l'armure de parade, dorures et gravures de lignée : celle-là, plus simple, plus sombre, avec des traces d'usage sur les jambières. De quoi se mêler aux autres, et augmenter ses chances de survie."),
    ENTRE("duc_armure", "neutre"),
    D("duc_armure", "neutre", "Vous n'êtes pas des soldats. Certains d'entre vous n'ont jamais tenu une arme avant la semaine dernière. Je le sais."),
    N("Silence dans la cour."),
    D("duc_armure", "neutre", "Mais vous êtes ici. Dans mon château, sous ma protection, parce que vous avez tout perdu ailleurs. Et aujourd'hui, je vous demande quelque chose de dur en échange de cette protection."),
    N("Un homme, au fond des rangs, toussote. Personne ne bouge."),
    D("duc_armure", "determination", "Cependant, ce que nous allons faire aujourd'hui est gagné d'avance ! L'ennemi est occupé à l'ouest, et faible. Ne craignez pas leurs belles armures : elles ne font que cacher des visages apeurés. Nous allons gagner, et nous allons le faire ensemble !"),
    D("duc_armure", "neutre", "Il n'y a qu'une condition. Si vous faites ce qu'on vous dit de faire, et rien de plus, vous rentrerez. En vie. Gloire et butin à la main."),
    ENTRE("karl", "neutre"),
    N("Karl se tient légèrement à l'écart, les bras croisés. Il observe la scène avec l'expression de quelqu'un qui assiste à une pièce de théâtre dont il connaît déjà la fin."),
    D("karl", "rireMoqueur", "Touchant."),
    N("Il l'a murmuré. Pas vraiment pour lui-même. Deux recrues du premier rang l'ont entendu ; elles regardent leurs piques."),
    CHOIX([
      { t: "Lui lancer un regard. Ne sabotez pas ses efforts.", tag: "Regard", effets: { traits: { discipline: 1 } }, suite: [
        N("Adelheid lui jette un regard. L'intention est claire : ne sabotez pas ses efforts. Il ne le voit pas. Ou il fait semblant.")
      ] },
      { t: "S'approcher : « Le moral de ces hommes, c'est le nôtre aussi, aujourd'hui. Taisez-vous. »", tag: "Le reprendre", effets: { rel: { karl: -1, duc: 1 }, colonie: -1, soupcons: -1 }, suite: [
        A("neutre", "Le moral de ces hommes, c'est le nôtre aussi, aujourd'hui, Oberleutnant. S'ils fuient, c'est notre guerre qui fuit. Taisez-vous."),
        D("karl", "exaspere", "Une lieutenant qui me donne des ordres en public. Nous en parlerons au Gouverneur, Stein. Il adorera."),
        N("Mais il se tait. Pour le reste du discours, il ne dit plus rien.")
      ] },
      { t: "Sourire, très légèrement. Il n'a pas tort.", tag: "Complice", effets: { rel: { karl: 1 }, colonie: 1, soupcons: 2 }, suite: [
        N("Le coin de la bouche d'Adelheid se relève, d'un millimètre. Karl le voit. Il hoche la tête, satisfait, comme entre gens de goût."),
        N("Alexandra, elle aussi, l'a vu."),
        EFFETS({ alexandra: -2 })
      ] }
    ]),
    SORT("karl"), SORT("duc_armure"),
    ALLER("c7_route")
  ]);

  LC.scene("c7_route", { acte: 27, lieu: "route", nomLieu: "La route de l'ouest, au petit matin", tenue: "colonie", garde: "aucune", presents: ["alexandra:neutre"] }, [
    N("Ils partent quand la lumière est encore grise. Deux cents hommes environ, chevaliers et recrues mêlés. Le capitaine en tête avec une dizaine de cavaliers ; le Duc au centre."),
    SI(e => d(e).assautAdel === "karl", [
      N("Adelheid chevauche à côté de Karl, le fusil en travers de la selle. Alexandra suit avec une escorte de quatre gardes. Elle a vu le fusil. Elle a vu à côté de qui. Elle n'a rien dit, et c'est pire."),
      D("alexandra", "triste", "Tu devais rester au château."),
      A("neutre", "On m'a donné un ordre."),
      D("alexandra", "neutre", "…Alors c'est que tu ne m'as pas menti. Juste qu'on t'a fait changer. C'est différent. Je crois.")
    ]),
    SI(e => d(e).assautAdel === "avec", [N("Adelheid chevauche à côté d'Alexandra, à distance raisonnable du centre, avec l'escorte de quatre gardes. Une concession arrachée au Duc après une discussion brève et tendue, la veille.")]),
    SI(e => d(e).assautAdel === "ombre", [N("Adelheid part une heure après la colonne, seule, par les bois. Elle la rattrape avant la frontière, sans que personne la voie. Sauf Karl, qui lève deux doigts à sa casquette quand elle passe derrière lui.")]),
    N("La veille, le Duc a tenté une dernière fois. Adelheid était dans le couloir ; elle a tout entendu."),
    V("Le Duc", "Tu n'as pas à venir. Ce sont des risques qui peuvent t'être épargnés."),
    V("Alexandra", "C'est mon idée. Ce sont des responsabilités que je me dois de prendre."),
    N("Il n'a pas insisté. Sa présence renforce sa position, et son autorité, pour le jour où elle héritera du duché. Tard, espère-t-il. Mais mettre sa fille en danger n'était pas sa volonté."),
    ENTRE("karl", "neutre"),
    N("En milieu de route, Karl remonte la colonne jusqu'à Alexandra."),
    D("karl", "neutre", "Vous avez eu tort, vous et votre père, de refuser notre aide. Pas par principe : par arithmétique. Deux cents hommes contre une garnison de Reyon, même réduite, c'est serré."),
    D("alexandra", "neutre", "Vous nous l'avez déjà dit."),
    D("karl", "neutre", "Je vous le redis, jeune duchesse."),
    D("alexandra", "determination", "Et ma réponse, comme celle de mon père, reste la même. Il est trop tard pour regretter."),
    D("karl", "neutre", "Votre père est courageux. C'est une qualité dans certaines circonstances. Pas dans toutes. Espérons qu'elle en soit une, cette fois aussi."),
    N("Il ralentit et les laisse passer devant."),
    SORT("karl"),
    SI(e => d(e).assautAdel !== "ombre", [
      D("alexandra", "neutre", e => "Il a raison, " + appel(e) + " ? L'arithmétique ?"),
      CHOIX([
        { t: "« Oui. Deux cents fermiers contre cent soldats derrière une palissade, c'est serré. Mais ils ne vous attendent pas. »", tag: "Chiffres", effets: { traits: { lucidite: 1 }, alexandra: 1 }, suite: [
          A("neutre", "Oui. Deux cents fermiers contre cent soldats derrière une palissade, c'est serré. Mais ils ne vous attendent pas. La surprise vaut cinquante hommes, pendant dix minutes. Après, elle ne vaut plus rien."),
          D("alexandra", "determination", "Alors il faut que ce soit fini en dix minutes.")
        ] },
        { t: "« Il a raison. Et il espère avoir raison. Ce n'est pas la même chose. »", tag: "Karl", effets: { traits: { lucidite: 1 }, colonie: -1 }, suite: [
          A("neutre", "Il a raison. Et il espère avoir raison. Ce n'est pas la même chose. S'il y a beaucoup de morts, ton père reviendra le voir, le contrat à la main. Karl ne perd jamais, il n'y a que vous qui pouvez perdre."),
          D("alexandra", "colere", "Alors on ne perdra pas.")
        ] }
      ])
    ]),
    ALLER("c7_lisiere")
  ]);

  LC.scene("c7_lisiere", { acte: 27, lieu: "bourg-reyon", nomLieu: "La lisière, face au bourg de Reyon", tenue: "colonie", garde: "aucune", presents: ["alexandra:neutre", "capitaine:neutre"] }, [
    N("La garnison de Reyon tient un bourg fortifié, à deux lieues de la frontière. Un poste avancé : une vingtaine de bâtiments dans une palissade de bois, une tour de guet en pierre, cent hommes au plus d'après les renseignements du capitaine."),
    N("Ils s'arrêtent en lisière de forêt. La fumée des feux matinaux monte droit dans l'air froid."),
    D("capitaine", "neutre", "Ils n'ont pas encore bougé. Pas d'alarme visible."),
    V("Le Duc", "Ils ne nous attendaient pas. Nous avons l'effet de surprise."),
    D("capitaine", "neutre", "L'idée de cet assaut sera peut-être finalement excellente. Mais ça ne durera pas. Faisons vite."),
    N("Alexandra regarde le bourg à travers les jumelles militaires d'Adelheid. Les outils de la Colonie sont bien plus précis que ceux du continent ; elle le pense à chaque fois qu'elle les porte à ses yeux."),
    N("De loin, le lieu ressemble à n'importe quel village. Des toits, des murs, de la fumée. Elle essaie d'imaginer les hommes dedans. Elle arrête d'essayer."),
    D("capitaine", "neutre", "Le plan est simple. Les cavaliers enfoncent la porte nord avec le bélier : six chevaux de front, la force de la charge, et la porte cède. L'infanterie contourne par l'est pour couper la retraite. On ne cherche pas à les détruire : on les bouscule, on prend leurs provisions et leurs chevaux, et on repart avant qu'ils se regroupent."),
    D("alexandra", "neutre", "Et les prisonniers ?"),
    D("capitaine", "neutre", "On en prend si on peut. Sinon, on n'encombre pas la retraite."),
    N("Ce que ça veut dire, Alexandra le comprend. Elle se tourne vers sa préceptrice."),
    CHOIX([
      { t: "Ne rien dire. Elle a compris toute seule.", tag: "Silence", effets: { traits: { lucidite: 1 } }, suite: [
        N("Adelheid ne dit rien. Alexandra baisse les jumelles. Elle a compris toute seule. C'est la leçon.")
      ] },
      { t: "Proposer au capitaine de garder les officiers vivants. Ils parlent.", tag: "Prisonniers", effets: { colonie: 2, rel: { capitaine: 1 }, drapeaux: { officiersVivants: true } }, suite: [
        A("neutre", "Capitaine. Les officiers, gardez-les vivants. Deux suffiront. Les soldats ne savent rien, les officiers savent tout et parlent vite."),
        D("capitaine", "neutre", "…C'est raisonnable. Je le dirai aux cavaliers."),
        D("alexandra", "neutre", "Et les autres ?"),
        A("neutre", "Les autres n'encombrent pas la retraite.")
      ] },
      { t: "Lui dire, tout bas : « Ça veut dire qu'on les tue. Ne détourne pas les yeux. »", tag: "Le nommer", effets: { alexandra: 1, traits: { empathie: 1 } }, suite: [
        A("neutre", "Ça veut dire qu'on les tue, Sophie. Ceux qui se rendent trop tard, ou trop lentement. Ne détourne pas les yeux quand ça arrivera. Si tu as dit oui à la guerre, tu as dit oui à ça."),
        D("alexandra", "triste", "…Je ne détournerai pas les yeux.")
      ] }
    ]),
    SORT("capitaine"),
    SI(e => d(e).assautAdel === "avec", [
      A("neutre", "Restez derrière moi quand ça commence. Pas d'héroïsme mal placé."),
      D("alexandra", "neutre", "Je ne suis pas héroïque."),
      A("neutre", "Vous regardez ce bourg depuis dix minutes comme si vous alliez y entrer."),
      D("alexandra", "neutre", "Je regardais, c'est tout."),
      A("neutre", "Probablement.")
    ]),
    ALLER("c7_lunette")
  ]);

  LC.scene("c7_lunette", { acte: 27, lieu: "bourg-reyon", nomLieu: "La lisière, la lunette", tenue: "colonie", garde: "aucune", presents: ["karl:neutre"] }, [
    N("L'assaut commence au son d'une trompette."),
    EFFET("secousse"),
    N("Les cavaliers enfoncent la porte dans un fracas de débris : un choc de bois et de lanières de fer, puis les premiers cris, les premiers coups qui découpent les gardes sur les flancs des cavaliers. Ils gardent leur élan à l'intérieur."),
    N("L'infanterie contourne moins proprement. Deux groupes se perdent de vue dans les champs avant de retrouver leur chemin."),
    N("Adelheid s'assoit en tailleur, sur un repli de terrain. Elle monte le Mauser sans regarder ses mains. La lunette, le verrou, cinq cartouches. Karl est à cheval, à côté, une main sur les rênes, l'autre tenant des jumelles parfaitement immobiles."),
    D("karl", "neutre", "Je guide, vous tirez. Comme à l'école. Vous vous souvenez de l'école, Stein ?"),
    P("Je me souviens de l'école. Les cibles avaient des visages peints. On nous apprenait à viser le triangle entre les yeux et le menton. On nous disait : c'est plus propre pour tout le monde."),
    D("karl", "neutre", "Le sergent, à la porte de la tour. Celui qui crie. Il rallie les autres."),
    EFFET("tir"),
    N("Une détonation sèche. À trois cents mètres, l'homme qui criait s'arrête de crier. Un petit nuage rouge, sur le mur de la tour, derrière lui. Le bruit arrive aux soldats du bourg avant qu'ils comprennent d'où."),
    D("karl", "rireMoqueur", "Excellent tir, Fräulein Stein ! Maintenant celui avec un arc, qui se cache derrière le pilier."),
    CHOIX([
      { t: "Suivre ses ordres. Un par un. L'archer, puis le suivant.", tag: "Obéir", effets: { colonie: 3, traits: { discipline: 1 }, drapeaux: { tirsLunette: 6 } }, suite: [
        EFFET("tir"),
        N("L'archer derrière le pilier. Puis un homme qui court vers l'écurie. Puis un autre qui tente de refermer la porte de la tour. Karl annonce, elle tire. Six fois. Chaque détonation fait sursauter les recrues les plus proches de la lisière."),
        P("Je ne compte pas. Karl compte, à voix haute. Il dit « six » avec une petite satisfaction de comptable.")
      ] },
      { t: "Choisir ses cibles elle-même : les officiers, les hommes qui donnent des ordres.", tag: "Les têtes", effets: { colonie: 1, traits: { lucidite: 1 }, rel: { karl: -1 }, drapeaux: { tirsLunette: 3, pertesReduites: true } }, suite: [
        A("neutre", "L'archer ne compte pas. Celui qui le commande, si."),
        EFFET("tir"),
        N("Elle cherche les épaulettes, les gestes amples, les bouches ouvertes. Trois tirs. Trois hommes qui donnaient des ordres. Sans eux, la garnison se défait en petits groupes qui ne savent plus où courir."),
        D("karl", "exaspere", "Vous improvisez, Stein. Le Gouverneur n'aime pas qu'on improvise."),
        A("neutre", "Le Gouverneur aime qu'on gagne."),
        D("karl", "neutre", "…Ça, c'est vrai.")
      ] },
      { t: "Tirer, mais lentement. Pas trop bien. Que la victoire reste au Duc.", tag: "Retenir", effets: { colonie: -2, rel: { duc: 1 }, traits: { empathie: 1 }, drapeaux: { tirsLunette: 2 } }, suite: [
        N("Elle tire deux fois. Elle prend son temps. Entre les deux, elle laisse passer trois occasions que Karl lui désigne, la voix de plus en plus sèche."),
        D("karl", "colereFroide", "Votre lunette est sale, Stein ?"),
        A("neutre", "Le vent."),
        D("karl", "mepris", "Il n'y a pas de vent."),
        P("Il n'y a pas de vent. Si les hommes du Duc gagnent seuls, le Duc pourra dire qu'il a gagné seul. Si c'est moi qui gagne, ce sera la Colonie. Je ne sais pas encore laquelle des deux victoires je veux.")
      ] }
    ]),
    SI(e => d(e).assautAdel === "avec", [
      ENTRE("alexandra", "neutre"),
      N("Alexandra s'est approchée, malgré les quatre gardes. Elle regarde le bourg aux jumelles. Elle regarde aussi le fusil, et la joue de sa préceptrice sur la crosse."),
      D("alexandra", "neutre", "Pourquoi vous êtes venu, si vous ne combattez pas ?"),
      D("karl", "colere", "Je suis sénéchal de votre duché, pas un vulgaire médiéval équipé d'un gourdin ! Pour qui me prenez-vous ? J'observe la situation et je guide votre chère « Adel »."),
      D("alexandra", "neutre", "Pour observer quoi ?"),
      D("karl", "neutre", "Si votre père va regretter d'avoir refusé notre aide."),
      D("karl", "neutre", "Votre capitaine est compétent, jeune duchesse. Pas beaucoup de pertes. C'est décevant. Pour l'instant.")
    ], [
      D("karl", "neutre", "Votre capitaine est compétent. Pas beaucoup de pertes. C'est décevant. Pour l'instant.")
    ]),
    N("Le bruit dans le bourg change. Moins d'acier, plus de voix. Le capitaine réapparaît à la porte nord, à cheval, et fait un signal."),
    V("Le capitaine", "C'est fini ! Rassemblement, soldats de Vermillon !"),
    ALLER("c7_bourg")
  ]);

  LC.scene("c7_bourg", { acte: 27, lieu: "village-brule", nomLieu: "Le bourg de Reyon, après", tenue: "colonie", garde: "aucune", presents: ["alexandra:neutre"] }, [
    ENTRE("duc_armure", "neutre"),
    N("Le Duc arrive derrière le capitaine, l'épée encore nue. Il la regarde un moment, elle, puis la lame, puis il la rengaine. Les hommes lancent des cris de victoire."),
    N("Il a une entaille sur la joue. Pas profonde. Du sang séché sur la mâchoire."),
    ENTRE("capitaine", "fatigue"),
    D("duc_armure", "neutre", "Combien ?"),
    D("capitaine", "neutre", e => d(e).pertesReduites ? "Quatre morts chez nous. Une quinzaine de blessés, dont deux qui ne marcheront pas seuls. Chez eux, une vingtaine de morts, le reste a fui ou s'est rendu sans chef pour le leur interdire." : "Sept morts chez nous. Une vingtaine de blessés, dont trois qui ne marcheront pas seuls. Chez eux, une vingtaine de morts ; le reste a fui ou s'est rendu."),
    D("capitaine", "neutre", "On a leurs provisions, leurs chevaux, leurs armures, leurs armes, et leurs munitions. Nous n'avons même pas eu à faire de retraite stratégique."),
    SI(e => d(e).officiersVivants, [D("capitaine", "neutre", "Et deux officiers vivants, comme demandé. L'un pleure, l'autre insulte. Celui qui pleure parlera.")]),
    N("Le Duc hoche la tête, lentement."),
    N(e => "Alexandra compte en silence. " + (d(e).pertesReduites ? "Quatre." : "Sept.") + " Est-ce beaucoup ? Est-ce peu ? Les nombres ont commencé à perdre leur valeur depuis l'influence d'Adelheid. Cela lui déplaît."),
    D("alexandra", "neutre", "Et le bourg ?"),
    D("capitaine", "neutre", "On y met le feu en partant. On ne laisse pas un relais de ravitaillement pour nous envahir."),
    N("Elle acquiesce. Brûler un village vidé de ses habitants, pour qu'il ne serve plus à l'ennemi : la logique lui convient."),
    EFFET("eclair"),
    ENTRE("karl", "neutre"),
    N("Karl les regarde tous. Son expression n'est pas le sourire habituel. Quelque chose de plus forcé. De plus attentif."),
    D("duc_armure", "neutre", "Alors ?"),
    N("Le Duc s'est tourné vers lui, d'une voix qui n'attend pas vraiment de réponse. Karl considère le bourg, la fumée qui monte des premières maisons, les hommes qui ressortent avec des sacs et les rênes des chevaux de Reyon."),
    D("karl", "neutre", e => (d(e).pertesReduites ? "Quatre hommes" : "Sept hommes") + ". Pour un poste avancé, un pillage, et un signal envoyé à Reyon : vous existez. C'est un succès, je l'admets."),
    SORT("karl"),
    D("alexandra", "neutre", e => "Tu as tiré combien de fois, " + appel(e) + " ?"),
    CHOIX([
      { t: "Lui dire le chiffre exact.", tag: "Vérité", effets: { alexandra: 2, soupcons: 1 }, suite: [
        A("neutre", e => "" + (d(e).tirsLunette || 0) + " fois. " + ((d(e).tirsLunette || 0) >= 5 ? "Tu peux les ajouter au cahier. Pas dans la colonne de ton père. Dans la mienne." : "Pas beaucoup. Je n'avais pas envie que ce soit ma victoire.")),
        D("alexandra", "neutre", "Tu as une colonne, dans mon cahier ?"),
        A("neutre", "Depuis le conseil.")
      ] },
      { t: "« Assez. »", tag: "Assez", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Assez."),
        D("alexandra", "neutre", "…C'est une réponse de Karl."),
        A("neutre", "C'est une réponse de soldat. Karl est un soldat, malheureusement pour tout le monde.")
      ] }
    ]),
    N("Ils repartent dans le crépitement des toits qui s'effondrent. Derrière eux, sur la route de Reyon, la colonne de fumée se voit à dix lieues. C'est voulu."),
    SORT("capitaine"), SORT("duc_armure"),
    ALLER("c7_retour")
  ]);
})();
