/* Chapitre VI — Acte 25, le massacre du conseil, les appartements, la conscription. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, blessee, rom } = LC.c6;

  LC.scene("c6_massacre", { acte: 25, titre: "Le massacre du conseil", lieu: "salle-conseil", nomLieu: "La grande salle du conseil", tenue: "colonie", garde: "forte", presents: ["duc:peur", "karl:sourireCruel", "capitaine:colere", "alexandra:peur"],
    echecs: {} }, [
    N("Les convives du conseil s'agitent. Certains regards fuyants trahissent déjà l'intention de fuir."),
    A("neutre", "Sophie. Dis à ton père de fermer le château. Que personne ne sorte."),
    D("duc", "surprise", "Pourquoi donc ?"),
    A("neutre", "Votre duché est gangrené par les espions de Reyon, monseigneur. Votre fille vous l'a dit. Ils sont ici. Dans cette salle."),
    N("Le Duc, perdu dans l'accumulation des révélations, crie d'une voix tremblante :"),
    D("duc", "colereCri", "Fermez les portes du château ! Que personne ne sorte ! Vous pouvez user de la force, chevaliers !"),
    N("L'ordre prend tout le monde de court. Un silence de mort."),
    N("Puis des hommes se regardent dans les yeux. Un signal imperceptible passe entre eux."),
    N("Les dagues jaillissent."),
    ENTRE("traitre", "colereCri"),
    EFFET("decoupe:traitre"),
    N("Les lames égorgent les voisins les plus proches. Le vieux conseiller tombe le premier, la gorge ouverte, sans avoir compris. Une dague fuse vers le Duc."),
    D("capitaine", "colereCri", "Protégez le Duc et sa famille !"),
    N("Le capitaine dévie le coup de justesse et transperce l'assaillant d'un revers brutal."),
    EFFET("mort:traitre"),
    SORT("traitre"),
    N("Dans le désordre de la mêlée, impossible de reconnaître les fidèles du Duc de ceux de Reyon. Seuls les infiltrés se reconnaissent entre eux."),
    D("duc", "peur", "Sophie !"),
    N("Plusieurs assaillants convergent vers Alexandra. Les conspirateurs ne vont pas l'épargner. Elle est la cause de tout."),
    P("Le Luger. Huit cartouches. Un chargeur de rechange dans la poche de poitrine."),
    CHOIX([
      { t: "Se placer devant Alexandra. Abattre tout ce qui s'approche d'elle.", tag: "Bouclier", effets: { alexandra: 3, soupcons: 4, traits: { discipline: 1 }, drapeaux: { massacre: "bouclier", mortsConseil: 40 } }, suite: [
        ENTRE("traitre2", "colereCri"),
        EFFET("tir"),
        EFFET("mort-balle:traitre2"),
        N("BANG. BANG. Des détonations assourdissantes couvrent les cris. Adelheid tient une courte arme d'acier noir. De la fumée s'échappe du canon."),
        N("Elle abat les hommes trop proches d'Alexandra sans la moindre hésitation, et se place devant sa protégée avec une confiance glaciale. Puis elle tire encore. Sans expression."),
        SORT("traitre2"),
        N("Le chargeur se vide. Un assaillant en profite et la frappe d'une épée dissimulée. Elle esquive, l'assomme d'un coup de crosse, recharge d'un geste fluide, et le finit d'une balle dans la tête."),
        ENTRE("traitre", "peur"),
        EFFET("mort-balle:traitre"),
        SORT("traitre"),
        SI(blessee, [P("La main gauche n'a pas tenu le chargeur. Je l'ai coincé contre ma cuisse. Personne n'a vu. Personne ne regardait mes mains.")])
      ] },
      { t: "Tirer d'abord sur les noms de ta liste. Malvern, Sorel, les autres de la galerie.", tag: "La liste", si: e => !!d(e).listeMalvern, effets: { colonie: 3, soupcons: 5, traits: { lucidite: 2 }, drapeaux: { massacre: "liste", mortsConseil: 28, malvernMort: true } }, suite: [
        N("Elle ne regarde pas les dagues. Elle regarde les visages qu'elle a entendus dans la galerie."),
        ENTRE("malvern", "colereCri"),
        EFFET("tir"),
        EFFET("mort-balle:malvern"),
        N("Le comte de Malvern a déjà une lame à la main, à trois pas de l'héritière. La balle le prend sous l'œil. Il tombe en travers de la table, sur la carte du duché."),
        SORT("malvern"),
        N("Sorel s'est jeté sous la table ; quand elle le cherche des yeux, il n'y est plus. Deux autres. Un troisième qui levait sa dague vers le capitaine. Elle tire, elle tire, elle change de cible avant que le corps ne touche le sol."),
        ENTRE("traitre2", "peur"),
        EFFET("mort-balle:traitre2"),
        SORT("traitre2"),
        N("Les infiltrés comprennent qu'on les connaît. Ils perdent une seconde. Les chevaliers fidèles la leur font payer."),
        P("La liste. Six noms dans la galerie, un jour de défilé. J'en ai eu cinq. Le sixième était innocent ; il est mort quand même, égorgé par son voisin.")
      ] },
      { t: "Couvrir le Duc d'abord. Sans lui, il n'y a pas de guerre d'indépendance.", tag: "Le Duc", effets: { rel: { duc: 3 }, alexandra: -3, colonie: 2, drapeaux: { massacre: "duc", mortsConseil: 40, alexBlessee: true } }, suite: [
        N("Elle tire sur les deux hommes qui encadrent le Duc. Le premier tombe, le second lâche sa dague en hurlant."),
        EFFET("tir"),
        ENTRE("traitre2", "colereCri"),
        EFFET("mort-balle:traitre2"),
        SORT("traitre2"),
        N("Quand elle se retourne vers Alexandra, un homme lui a déjà saisi les cheveux. Une lame s'abat. Alexandra se jette de côté ; le fil de la dague lui ouvre l'avant-bras du coude au poignet."),
        EFFET("sang"),
        D("alexandra", "colereCri", e => appel(e).toUpperCase() + " !"),
        N("Adelheid tire. L'homme tombe sur l'héritière. Elle le repousse du pied, le visage couvert de son sang à lui, le bras couvert du sien."),
        ENTRE("traitre", "peur"),
        EFFET("mort-balle:traitre"),
        SORT("traitre"),
        P("J'ai choisi le Duc. Elle saigne. Une seconde de plus, et je n'aurais plus eu de raison de choisir quoi que ce soit.")
      ] }
    ]),
    N("Karl, de son côté, sourit. Il tire à l'aveuglette dans la foule, sans considération, en épargnant seulement sa camarade et le Duc. On devine son plaisir."),
    EFFET("mort"),
    ENTRE("ludovic", "peur"),
    N("Ludovic s'est jeté au sol derrière lui, les mains sur la tête. Sa meilleure chance de survivre : se cacher derrière son geôlier."),
    SORT("ludovic"),
    N("Après un nettoyage zélé et sans discrimination, la pièce est couverte de sang."),
    N(e => "De la cinquantaine de personnes présentes au début du conseil, " + (d(e).massacre === "liste" ? "une vingtaine" : "une dizaine") + " tient encore debout. Les corps gisent dans des postures grotesques, membres tordus, visages figés."),
    N("Alexandra sanglote, les mains sur les yeux."),
    SI(e => d(e).alexBlessee, [N("Le sang de son bras coule entre ses doigts, sur son visage. Elle ne s'en rend pas compte.")]),
    D("alexandra", "larmes", e => "Combien d'innocents sont morts, " + appel(e) + " ?"),
    CHOIX([
      { t: "Ne pas répondre. Nettoyer l'arme.", tag: "Silence", effets: { colonie: 1, alexandra: -2, traits: { discipline: 1 } }, suite: [
        N("Adelheid ne répond pas. Elle se fiche des corps qui jonchent le sol. Elle nettoie méthodiquement son arme.")
      ] },
      { t: "« Je ne sais pas. Je les compterai avec toi, ce soir. »", tag: "Compter", effets: { alexandra: 3, traits: { empathie: 1 }, drapeaux: { compterMorts: true } }, suite: [
        A("neutre", "Je ne sais pas. Ce soir, je les compterai avec toi. Un par un. Leurs noms."),
        N("Alexandra hoche la tête derrière ses mains. Elle ne les enlève pas.")
      ] },
      { t: "Aller vers elle. Bander son bras, ou ses mains. Ne rien dire.", tag: "Soin", effets: { alexandra: 3, soupcons: 2, traits: { empathie: 1 } }, suite: [
        N("Elle range l'arme dans l'étui. Elle s'agenouille dans le sang, défait sa cravate, et la serre autour de l'avant-bras, ou autour des mains tremblantes d'Alexandra. Elle ne dit rien."),
        N("Le capitaine la regarde faire. Un soldat étranger qui vient de tuer six hommes et qui bande une enfant avec sa cravate. Il ne sait plus quoi penser d'elle.")
      ] }
    ]),
    D("karl", "joie", "Belle performance, petite ! Finalement, camarade Stein, votre stratégie est la plus amusante. Je suis convaincu."),
    D("karl", "rireMoqueur", "À ta question, petite démone : je ne sais pas combien d'innocents. Mais plus de traîtres que d'alliés, c'est certain. Des chevaliers étaient dans le coup. Clairement."),
    D("capitaine", "triste", "Comment… comment avons-nous pu en arriver là ? Comment n'avons-nous rien vu ?"),
    D("duc", "peur", "Alexandra… qu'est-ce que nous avons fait ?"),
    N("Adelheid range son arme et s'approche. Ses bottes crissent sur le sang qui sèche."),
    A("neutre", "Nous avons survécu, Votre Excellence. Et nous venons de nettoyer votre entourage de plusieurs éléments déloyaux. Maintenant, nous pouvons vraiment préparer la défense de votre duché. Avec moins de traîtres pour saboter nos efforts."),
    D("karl", "neutre", "La première purge était nécessaire. Regrettable, mais nécessaire. Maintenant, nous savons à qui faire confiance."),
    D("duc", "surprise", "La première ?"),
    D("karl", "rireMoqueur", "Évidemment. Vous ne pensiez pas que vos ennemis n'étaient que dans cette pièce."),
    A("neutre", "Il nous reste beaucoup de travail. Nous sommes loin du compte."),
    N("Le duché de Vermillon vient de franchir un point de non-retour sanglant. La guerre d'indépendance peut commencer. Elle a déjà coûté l'âme de ses dirigeants."),
    ALLER("c6_appartements")
  ]);

  LC.scene("c6_appartements", { acte: 25, lieu: "appartements", nomLieu: "Les appartements ducaux", tenue: "colonie", garde: "forte", presents: ["duchesse:peur", "clovis:larmes"] }, [
    N("Adelheid accompagne Alexandra jusqu'aux appartements familiaux. Elle s'arrête au seuil. Alexandra entre seule."),
    ENTRE("alexandra", "triste"),
    N("La Duchesse serre Clovis contre elle. Le garçon a les yeux rougis : il a entendu les détonations, les cris."),
    D("clovis", "larmes", "Maman, c'était quoi ces bruits ?"),
    D("duchesse", "colere", "Alexandra, que s'est-il passé ? Ton père refuse de me parler, il y a du sang dans les couloirs, et les gardes…"),
    SI(e => d(e).duchesseEnnemie || d(e).duchesseDenoncee, [N("Elle voit l'uniforme noir sur le seuil. Son visage se ferme comme une porte.")]),
    D("alexandra", "neutre", "Il y a eu des traîtres au conseil, mère. Ils ont essayé de tuer père."),
    D("duchesse", "peur", "Des traîtres ? Mais qui ? Comment…"),
    N("Clovis se dégage des bras de sa mère et court vers sa sœur."),
    D("clovis", "peur", "Alex ! Tu vas bien ? J'ai eu peur !"),
    N("Alexandra le prend dans ses bras. L'étreinte manque de sa chaleur habituelle."),
    D("alexandra", "neutre", "Tout va bien, Clovis."),
    D("clovis", "inquiet", "Pourquoi tu pleures, alors ?"),
    D("alexandra", "froide", "Je ne pleure pas."),
    D("clovis", "inquiet", "Si, tu pleures. Et tes mains tremblent."),
    SI(e => d(e).alexBlessee, [D("clovis", "peur", "Et tu saignes ! Ton bras ! Il y a une cravate dessus !")]),
    D("duchesse", "neutre", "Alexandra, dis-moi la vérité. Qu'est-ce qui s'est réellement passé ?"),
    D("alexandra", "triste", "Nous avons découvert que le roi de Reyon voulait renverser père. Nous avons la preuve. Alors père a fait fermer le château, et… les espions ont attaqué."),
    D("duchesse", "peur", "Combien sont morts ?"),
    D("alexandra", "triste", "Je… je ne sais pas. Beaucoup."),
    N("Clovis fronce les sourcils, avec la perspicacité cruelle des enfants."),
    D("clovis", "colere", "Tu mens, Alex. Tu sais toujours tout. Et tu dis toujours la vérité. Sauf maintenant."),
    N("Alexandra se tourne vers le seuil. Vers sa préceptrice."),
    CHOIX([
      { t: "Rester sur le seuil. Ne rien dire. C'est à elle.", tag: "Seuil", effets: { alexandra: 1, traits: { discipline: 1 } }, suite: [
        N("Adelheid ne bouge pas. Alexandra comprend. Elle se retourne vers son frère."),
        D("alexandra", "neutre", "Oui, je mens, Clovis. Parce qu'il y a des choses que tu n'as pas besoin de porter. Pas encore."),
        D("clovis", "moue", "Plus tard, encore. Toujours plus tard."),
        P("« Plus tard. » Le mot que je lui ai appris. Elle s'en sert pour protéger son frère. C'est la première fois que ce mot sert à quelque chose de bien.")
      ] },
      { t: "Entrer, et répondre à la Duchesse : « Une trentaine. Votre fille vous a sauvé le mari. »", tag: "Répondre", effets: { soupcons: 3, rel: { duchesse: -2 }, alexandra: -1 }, suite: [
        N("Adelheid entre. Ses bottes laissent des traces brunes sur le tapis."),
        A("neutre", "Une trentaine, madame. Des espions de Reyon pour la plupart. Votre fille a sauvé votre mari ce matin. Et votre duché."),
        D("duchesse", "colere", "Ma fille ? Ou vous ?"),
        N("Elle regarde les traces sur le tapis. Elle regarde l'étui à la ceinture de la préceptrice."),
        D("duchesse", "froide", "Sortez de chez moi, mademoiselle Stein. Vous avez du sang jusqu'aux chevilles."),
        P("Elle a raison. Je sors.")
      ] },
      { t: "S'agenouiller devant Clovis. « Ta sœur a été très courageuse. Tu dois l'être aussi. »", tag: "Clovis", effets: e => d(e).clovisRancune ? { rel: { duchesse: -1 }, soupcons: 1 } : { rel: { duchesse: 1 }, traits: { empathie: 1 }, drapeaux: { clovisConsole: true } }, suite: [
        N("Elle entre, s'agenouille devant le garçon, à sa hauteur."),
        A("neutre", "Clovis. Ta sœur a été très courageuse, ce matin. Elle a protégé ton père. Maintenant, c'est à toi d'être courageux. Pour ta mère."),
        SI(e => d(e).clovisRancune, [
          D("clovis", "colere", "C'est vous. Tout ça, c'est vous. Avant vous, Alex jouait avec moi."),
          N("Il retourne contre sa mère. Il ne la regarde plus.")
        ], [
          D("clovis", "neutre", "…Comment on fait, courageux ?"),
          A("neutre", "On a peur, et on fait quand même."),
          N("Clovis hoche la tête, très sérieusement. Il va prendre la main de sa mère, et il la serre fort, en la regardant d'en bas, comme pour vérifier qu'il le fait bien.")
        ])
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c6_conscription")
  ]);

  LC.scene("c6_conscription", { acte: 25, lieu: "cour-recrues", nomLieu: "La cour d'honneur, la conscription", tenue: "colonie", garde: "forte", presents: ["capitaine:fatigue", "karl:neutre"] }, [
    N("Dans la cour, les réfugiés du sud sont rassemblés en urgence, sans explication. Le capitaine, encore marqué par le massacre, lit les ordres du Duc d'une voix rauque."),
    D("capitaine", "fatigue", "Par ordre de Son Excellence le Duc de Vermillon, tout homme valide de seize à quarante ans est requis pour la défense du duché. La conscription est immédiate."),
    V("Un homme", "Nous avons déjà tout perdu ! Nos terres, nos maisons ! Et maintenant vous voulez nos vies ?"),
    V("Un autre", "Nous ne savons même pas nous battre ! Nous sommes fermiers, pas soldats !"),
    D("karl", "neutre", "La formation sera rapide. Et efficace. Ceux qui refusent seront considérés comme déloyaux au duché."),
    N("Après la nouvelle du massacre, qui s'est répandue aux environs, le sous-entendu est clair."),
    ENTRE("vieillard", "peur"),
    D("vieillard", "peur", "Mon fils a quinze ans ! Il est trop jeune !"),
    D("karl", "froide", "Seize. Il sera conscrit dans quelques mois de toute façon. Autant commencer sa formation maintenant."),
    SORT("vieillard"),
    SI(e => d(e).lichtVient, [
      ENTRE("licht", "neutre"),
      N("Des soldats de la garnison sont venus encadrer l'instruction. Parmi eux, un cadet au calot de travers. Il passe dans les rangs, corrige une prise sur une pique, redresse un dos."),
      N("Devant le garçon de quinze ans, il s'arrête. Il lui prend les mains, les place sur la hampe, une par une, lentement. Il lui dit quelque chose. Le garçon arrête de pleurer."),
      SORT("licht")
    ]),
    SORT("capitaine"), SORT("karl"),
    LIEU("couloir"),
    N("Adelheid regarde depuis une fenêtre du premier étage. Alexandra est à côté d'elle. Elle a changé de robe ; il y a encore du sang sous ses ongles."),
    ENTRE("alexandra", "inquiet"),
    D("alexandra", "inquiet", "Ils ont peur."),
    A("neutre", "C'est normal. La peur les fera obéir."),
    D("alexandra", "neutre", "Et s'ils se révoltent ?"),
    A("neutre", "Ils ont vu ce qui arrive aux traîtres. J'ose leur prêter un minimum d'intelligence."),
    SI(e => d(e).lichtVient, [
      D("alexandra", "neutre", "Licht. Le garçon de quinze ans. Il lui a parlé. Qu'est-ce qu'il lui a dit, à ton avis ?"),
      CHOIX([
        { t: "« Va lui demander. »", tag: "Rapprocher", effets: { alexandra: 1, fn: rom("romLicht", 1), traits: { empathie: 1 } }, suite: [
          A("neutre", "Va lui demander."),
          N("Alexandra hésite. Puis elle descend. Par la fenêtre, Adelheid la voit traverser la cour, s'arrêter devant Licht. Il rougit, il salue, il fait tomber son calot. Elle le ramasse et le lui rend. Il parle. Elle écoute."),
          N("Quand elle remonte, elle a l'air moins grise."),
          D("alexandra", "neutre", "Il lui a dit : « Tiens-la comme si c'était la main de ta mère. Fort, mais sans lui faire mal. » C'est bête. Ça a marché."),
          P("C'est Lili. Il a toujours dit des choses bêtes qui marchent.")
        ] },
        { t: "« Quelque chose de gentil. Il ne sait dire que ça. »", tag: "Grande sœur", effets: { fn: rom("romLicht", 0.5) }, suite: [
          A("neutre", "Quelque chose de gentil. Il ne sait dire que ça. C'était déjà vrai quand il avait six ans."),
          D("alexandra", "surprise", "Tu parles de lui comme… comme papa parle de Clovis."),
          A("neutre", "C'est mon petit frère.")
        ] },
        { t: "« Peu importe. Regarde plutôt les pères. »", tag: "Détourner", effets: { traits: { lucidite: 1 }, fn: rom("romLicht", -0.5) }, suite: [
          A("neutre", "Peu importe ce qu'il a dit. Regarde plutôt les pères, au fond de la cour. Ce sont eux qui se révolteront, s'il y a révolte. Pas les fils."),
          N("Alexandra regarde les pères. Elle n'oublie pas de regarder Licht une dernière fois, quand même.")
        ] }
      ])
    ], [
      CHOIX([
        { t: "« Fais exempter le garçon de quinze ans. Tu es l'héritière. »", tag: "Grâce", effets: { alexandra: 3, rel: { karl: -1 }, traits: { empathie: 1 }, drapeaux: { exemption: true } }, suite: [
          A("neutre", "Le garçon de quinze ans. Fais-le exempter. Tu es l'héritière. Un mot au capitaine suffit."),
          N("Alexandra descend. Elle parle au capitaine. Le garçon est renvoyé auprès de son père. Karl hausse les épaules : un de plus, un de moins."),
          D("alexandra", "neutre", "Pourquoi tu m'as dit de le faire ?"),
          A("neutre", "Pour qu'ils sachent qu'il y a une main au-dessus de celle de Karl. La tienne. Ça vaudra plus que cent piques, le jour où ils devront choisir.")
        ] },
        { t: "Se taire. La peur fera le reste.", tag: "Peur", effets: { colonie: 1 }, suite: [
          P("Un garçon de quinze ans avec une pique. Le fils du meunier en avait seize. On verra bien lequel des deux revient.")
        ] }
      ])
    ]),
    SORT("alexandra"),
    ALLER("c6_radio")
  ]);
})();
