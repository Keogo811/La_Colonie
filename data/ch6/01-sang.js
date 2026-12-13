/* Chapitre VI — La guerre d'indépendance. Acte 24, autant de morts, plus de sang : le réveil, le conseil, la lettre de Reyon. */
(function () {
  const LC = window.LA_COLONIE;
  const d = e => e.drapeaux;
  const appel = e => d(e).appelleAdel ? "Adel" : d(e).appelleAdelheid ? "Adelheid" : "mademoiselle Stein";
  const Appel = e => { const a = appel(e); return a[0].toUpperCase() + a.slice(1); };
  const blessee = e => d(e).blessure === 'mutilee' || d(e).blessure === 'grave';
  // la lettre du roi de Reyon : Adelheid l'a gardée, l'a envoyée au QG, ou le Duc l'a depuis la clairière
  const lettre = e => d(e).lettreGardee ? "gardee" : d(e).lettreDuc ? "duc" : "qg";
  // romance : de petits poids, qu'Adelheid (et Licht) font bouger un peu
  const rom = (cle, n) => e => { d(e)[cle] = (d(e)[cle] || 0) + n; };
  LC.c6 = { d, appel, Appel, blessee, lettre, rom };

  LC.scene("c6_reveil", { debutChapitre: 6, acte: 24, titre: "Autant de morts, plus de sang", carte: ["Chapitre VI", "La guerre d'indépendance"], lieu: "chambre", nomLieu: "Chambre de la préceptrice, à l'aube", tenue: "colonie", garde: "faible", presents: [] }, [
    EFFETS({ soupcons: -12 }),
    N("Le sommeil d'Adelheid est léger, fragmenté. Même dans l'inconscience, son entraînement la maintient en alerte. À l'aube, ses yeux s'ouvrent d'eux-mêmes, sans effort ni confusion."),
    SI(e => d(e).nuitChambre, [
      N("À côté d'elle, Alexandra dort profondément, recroquevillée contre son flanc. Ses cheveux bruns s'étalent sur l'oreiller, et son visage porte encore les traces séchées de ses larmes nocturnes."),
      N("Dans le sommeil, elle paraît plus jeune que ses quatorze ans. Vulnérable. Innocente."),
      P("Plus pour longtemps.")
    ], [
      N("Elle a dormi seule. Le fauteuil, près de la fenêtre, est vide. La corde est roulée sous le lit."),
      P("Elle dort, de l'autre côté du mur. Ou elle ne dort pas. Moi non plus, à peu près.")
    ]),
    N("Elle enfile son uniforme avec les gestes précis de l'habitude. Dans le miroir, l'image familière de l'agent de la Colonie : droite, maîtrisée, impénétrable. Seuls les yeux trahissent une fatigue, et une détermination nouvelle."),
    P("Désormais, elle sait. Complice ou témoin. Plus jamais innocente."),
    SI(e => !d(e).nuitChambre, [
      N("On gratte à la porte. Pas un coup : un grattement. Alexandra, en chemise de nuit, pieds nus, un châle sur les épaules. Elle n'a pas fermé l'œil. Elle entre sans attendre."),
      ENTRE("alexandra", "fatigue"),
      D("alexandra", "fatigue", "J'ai pas pu rester là-bas. Toute seule avec tout ça dans la tête."),
      N("Elle s'assied sur le lit défait et ne bouge plus.")
    ], [ENTRE("alexandra", "fatigue")]),
    N("Un vacarme soudain. Des voix affolées dans les couloirs, des pas précipités. Puis, distinctement, la voix du Duc."),
    V("Le Duc", "Ma fille ! Où est ma fille ?"),
    N("Adelheid sourit."),
    N("Les coups contre sa porte arrivent quelques minutes plus tard, impérieux et paniqués."),
    V("Un chevalier", "Mademoiselle Stein ! Ouvrez ! Avez-vous vu la jeune duchesse ?"),
    N("Elle ouvre calmement. Trois chevaliers, l'épée au fourreau, la main sur la garde, préparés au pire."),
    ENTRE("chevalier", "inquiet"),
    A("neutre", "Messieurs. Quel est le problème ?"),
    D("chevalier", "peur", "La petite duchesse ! Elle a disparu ! Sa chambre est vide, les gardes n'ont rien vu, nous…"),
    CHOIX([
      { t: "« Elle est ici. Des cauchemars. Elle est venue chercher du réconfort. N'est-ce pas naturel ? »", tag: "Mensonge poli", effets: { soupcons: 1 }, suite: [
        A("neutre", "La jeune duchesse est avec moi. Juste ici."),
        N("Elle s'efface pour leur montrer Alexandra, assise sur le lit, les cheveux ébouriffés."),
        D("chevalier", "mefiance", "Elle… elle dort dans votre chambre, mademoiselle ?"),
        A("neutre", "Elle a eu des cauchemars, et elle est venue me trouver. N'est-il pas naturel qu'une enfant cherche du réconfort auprès de sa personne de confiance ?"),
        N("La voix est si posée, si raisonnable, que les doutes s'étiolent. C'est un mensonge. Mais que peuvent répondre des gardes qui viennent de perdre l'héritière qu'ils gardaient ?"),
        D("chevalier", "neutre", "Nous… nous devons prévenir Son Excellence."),
        A("neutre", "Bien sûr. Dites-lui que sa fille se porte parfaitement et qu'elle le rejoindra pour le petit-déjeuner.")
      ] },
      { t: "Laisser Alexandra répondre elle-même.", tag: "Elle", effets: { alexandra: 2, traits: { discipline: 1 } }, suite: [
        N("Adelheid ne dit rien. Elle s'efface. Les chevaliers voient l'héritière sur le lit."),
        D("alexandra", "froide", "Je suis ici parce que je l'ai décidé, messire. Dites à mon père que je descends. Et dites aux gardes de ma porte qu'ils dormaient."),
        N("Les chevaliers baissent la tête. Personne ne parle plus de cauchemars."),
        P("Elle a menti mieux que moi. Avec la vérité, en plus.")
      ] },
      { t: "« Vous gardez une porte. Pas une enfant. Ce n'est pas la même chose. »", tag: "Mépris", effets: { soupcons: 2, colonie: 1, rel: { capitaine: -1 } }, suite: [
        A("mepris", "Vous gardez une porte, messieurs. Pas une enfant. Ce n'est pas la même chose. Elle est ici, et elle s'y porte mieux que chez elle."),
        N("Le plus âgé des chevaliers rougit jusqu'aux oreilles. Il ne répond pas. Il le racontera au capitaine, mot pour mot.")
      ] }
    ]),
    SORT("chevalier"),
    N("Adelheid referme la porte. Alexandra est assise sur le lit, le regard perdu."),
    D("alexandra", "triste", e => Appel(e) + " ? Ce n'était pas un rêve, n'est-ce pas ? Tout ce que tu m'as dit…"),
    A("neutre", e => d(e).revele === "tout" ? "Non, Sophie. Ce n'était pas un rêve." : "Non. Ce n'était pas un rêve. Et ce n'était que la moitié."),
    D("alexandra", "inquiet", "Que va-t-il se passer, maintenant ?"),
    A("neutre", "Maintenant, nous allons au conseil. Il y a des nouvelles du continent ; Karl va s'en servir pour finir le duché. Nous allons nous en servir avant lui."),
    SI(e => lettre(e) === "gardee", [
      N("Elle soulève une latte du plancher, sous le lit. Une enveloppe jaunie, un sceau rouge brisé. Cinq ans."),
      A("neutre", "La lettre du roi de Reyon. Celle que le sénéchal portait sur lui, dans la clairière. J'ai bien fait de la garder."),
      P("Cinq ans sous une latte. J'aurais pu la donner au QG, au Duc. Je l'ai gardée pour un matin comme celui-là.")
    ]),
    SI(e => lettre(e) === "qg", [
      N("Elle sort de son bureau une enveloppe épaisse, au papier blanc de Trières. Dedans, la lettre du roi de Reyon. L'originale. Et un billet tapé à la machine."),
      SI(e => d(e).lichtVient, [N("C'est Licht qui l'a apportée, avec le convoi de la garnison, sans savoir ce qu'il portait. « Le Gouverneur a dit de te la donner en main propre. Il a dit que tu comprendrais. »")], [N("Elle est arrivée avec le convoi des ingénieurs, dans le courrier de Karl, sous un double cachet.")]),
      V("Le billet", "« Je garde tout, Stein. Vous me l'avez donnée ; je vous la rends. Pour le jour où vous aurez besoin d'une guerre. »"),
      P("Il savait. Il sait toujours avant. C'est peut-être lui qui a choisi ce matin.")
    ]),
    SI(e => lettre(e) === "duc", [
      A("neutre", "Et votre père a une lettre. Dans le coffre de son cabinet. Celle du sénéchal, la lettre du roi. Il l'a depuis cinq ans, depuis la clairière. Il l'a lue chaque nuit, et il n'a rien fait."),
      D("alexandra", "surprise", "…Papa savait ?"),
      A("neutre", "Il savait. Aujourd'hui, il va devoir s'en servir. Et c'est vous qui allez la lui demander, devant tout le conseil."),
      P("Il ne me pardonnera pas de le forcer à avouer qu'il savait. Il pardonnera à sa fille. Il pardonne toujours à sa fille.")
    ]),
    CHOIX([
      { t: "Lui dicter chaque mot. Elle porte tes idées ; c'est dans votre intérêt à toutes les deux.", tag: "Dicter", effets: { colonie: 2, traits: { discipline: 1 }, drapeaux: { scriptAlex: "dicte" } }, suite: [
        A("neutre", "Écoutez-moi. Vous allez dire ceci, exactement ceci, et dans cet ordre."),
        N("Elle lui dicte. Alexandra répète, à mi-voix. Une fois. Deux fois. La troisième fois, sa voix ne tremble plus."),
        D("alexandra", "peur", "C'est… c'est de la félonie. Contre le roi."),
        A("neutre", "C'est de la survie. Suivez mes instructions, et portez mes idées. C'est dans l'intérêt de toutes les deux.")
      ] },
      { t: "Lui donner la situation, et la laisser trouver ses mots.", tag: "Confiance", effets: { alexandra: 3, traits: { lucidite: 2 }, drapeaux: { scriptAlex: "libre" } }, suite: [
        A("neutre", "Voilà où nous en sommes. Reyon veut le duché. La Colonie aussi. Ce matin, Karl va proposer de prendre les rênes. Il ne reste qu'une porte : que Vermillon se dresse contre Reyon avant que Karl ne parle. Vous avez la preuve. Trouvez les mots."),
        N("Alexandra se tait longtemps. Puis elle hoche la tête."),
        D("alexandra", "determination", "Je dirai que le roi nous saigne. Et ensuite je montrerai la lettre. Dans cet ordre. D'abord la colère, ensuite la preuve. Comme tu m'as appris pour les plaidoiries."),
        P("D'abord la colère, ensuite la preuve. Elle a gardé la leçon de rhétorique de l'an dernier. Moi, je l'avais oubliée.")
      ] },
      { t: "Le faire toi-même. Elle a assez porté.", tag: "Épargner", effets: { alexandra: 2, soupcons: 5, colonie: -2, traits: { empathie: 1 }, drapeaux: { scriptAlex: "adel" } }, suite: [
        A("neutre", "Non. Pas vous. C'est moi qui parlerai. Vous resterez à côté de votre père et vous ne direz rien."),
        D("alexandra", "surprise", "Mais… ils vont te détester. Une étrangère qui pousse le duché à la guerre…"),
        A("neutre", "Ils me détestent déjà. Autant que ça serve."),
        P("La Colonie voulait que la guerre vienne d'elle. Je viens de décider qu'elle viendrait de moi. Karl ne va pas aimer. Le Gouverneur va adorer, ou pas du tout.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c6_conseil")
  ]);

  LC.scene("c6_conseil", { acte: 24, lieu: "salle-conseil", nomLieu: "La grande salle du conseil", tenue: "colonie", garde: "forte", presents: ["duc:fatigue", "karl:sourireCruel", "courtier:inquiet"] }, [
    N("La grande salle bourdonne d'une agitation inhabituelle. Conseillers, capitaine, dignitaires se sont rassemblés plus tôt que d'ordinaire, attirés par des nouvelles qui circulent depuis l'aube."),
    N("Le Duc préside. Sa posture est affaissée. L'affaire du gisement, l'arrivée massive des « ingénieurs », pèsent sur ses épaules. À sa droite, Karl arbore un sourire satisfait qui ne présage rien de bon."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra prend sa place habituelle, silencieuse, attentive. Adelheid reste en retrait, dans l'ombre des colonnes. Elle observe chaque visage."),
    SI(e => d(e).listeMalvern, [P("Malvern. Sorel. Le vieux conseiller. Et les trois autres de la galerie. Tous là. Ils sont toujours tous là, quand il y a quelque chose à entendre.")]),
    D("duc", "fatigue", "Messieurs. Nous avons reçu des nouvelles du continent qui méritent notre attention. Courtier, partagez votre rapport."),
    D("courtier", "inquiet", "Votre Excellence, les nouvelles sont… troublantes. La lointaine nation de la Colonie a écrasé plusieurs principautés au centre-est du continent. D'après les témoins, l'offensive a duré moins d'une semaine."),
    D("duc", "surprise", "Une semaine ? Pour plusieurs principautés ?"),
    D("courtier", "peur", "Oui, monseigneur. On parle de « foudres tombant du ciel », de « chariots de fer roulant sans chevaux ». Les murailles les plus solides réduites en poussière en quelques minutes. Les armées vaincues sans avoir pu engager le combat."),
    P("Artillerie lourde. Blindés. Aviation, peut-être. La Colonie déploie enfin ses ailes noires sur le continent."),
    SI(e => d(e).lichtVient || d(e).lichtTire, [P("Des dieux de fer. Des vieux. Ceux qu'on jette, là-bas. Lili pointe l'un d'eux, à une lieue d'ici.")]),
    D("duc", "mefiance", "Les causes ? Ils n'ont pas attaqué sans raison, tout de même ?"),
    D("courtier", "inquiet", "Officiellement, des provocations contre les intérêts coloniaux. Mais les témoins parlent plutôt d'ultimatums impossibles, de tributs astronomiques, de…"),
    D("karl", "neutre", "D'annexions planifiées."),
    N("Il se lève. Il domine l'assemblée."),
    D("karl", "rireMoqueur", "Médiévaux, ma patrie est civilisée, enfin. Ce que décrit votre messager est une simple guerre de légitime défense. Ces principautés étaient l'agresseur. Nous n'avons fait que nous défendre. Légitime, non ?"),
    N("Personne n'est dupe. C'est une démonstration de force. Un message."),
    D("karl", "sourireCruel", "Heureusement, Votre Excellence a fait le bon choix au gisement. Qui sait ce qui serait advenu du duché sans cet accord…"),
    N("Le Duc pâlit. Ses mains tremblent légèrement sur les accoudoirs."),
    D("duc", "peur", "Cette… cette nouvelle puissance va provoquer des réactions. L'Empire Romen, les autres royaumes…"),
    D("karl", "neutre", "Bien sûr. Et votre suzerain, le roi de Reyon, voudra se renforcer. Mobiliser ses vassaux. Exiger des tributs supplémentaires. Mais grâce à notre accord, vous êtes désormais capable de les payer. Je l'espère. Ha."),
    N("Autour de la table, certains conseillers sont terrifiés. Les plus lucides ont compris qu'ils viennent d'assister à la fin officieuse du duché."),
    D("duc", "fatigue", "Messieurs… Ces nouvelles changent la donne. Nous devons nous adapter."),
    D("karl", "neutre", "Sagesse, Votre Excellence. Ceux qui s'adaptent survivent. Ceux qui résistent… nous venons d'apprendre leur sort."),
    P("La colonisation du duché vient de commencer. Exactement comme prévu par le haut commandement. Pas comme je le souhaitais. Pas comme Sophie peut survivre."),
    SI(e => d(e).scriptAlex !== "adel", [
      N("Elle se penche. Elle chuchote à l'oreille d'Alexandra. Les derniers mots."),
      D("alexandra", "peur", e => "Je ne peux pas, " + appel(e) + ", c'est terribl…"),
      A("neutre", "Tu dois. Maintenant."),
      P("Elle va devoir grandir très vite.")
    ]),
    D("karl", "sourireCruel", "Je vois que votre duché est en très, TRÈS grande difficulté. Ma patrie a une proposition généreuse à vous faire : nous pouvons mettre votre population en sécurité, si vous nous donnez les rênes du duch…"),
    SI(e => d(e).scriptAlex === "adel", [
      N("Adelheid sort de l'ombre de sa colonne."),
      A("neutre", "Monseigneur. Avant que l'Oberleutnant ne finisse sa phrase, j'ai quelque chose qui vous appartient."),
      D("karl", "colereFroide", "Stein."),
      A("neutre", "Le roi de Reyon vous saigne depuis cinq ans. Il a pris vos hommes, vos chevaux, votre argenterie. Il n'en avait pas besoin pour sa guerre. Il en avait besoin pour vous affaiblir. Et voici pourquoi."),
      N("Un murmure indigné parcourt l'assemblée. Une étrangère qui parle de trahir le seigneur lige, en plein conseil.")
    ], [
      N("Alexandra s'avance d'un pas ferme vers son père. Sa voix claire résonne dans toute la salle."),
      D("alexandra", "determination", "J'ai une suggestion, père, face à cette situation."),
      N("Karl lève un sourcil, agacé par l'interruption."),
      D("duc", "surprise", "Alexandra ? Que… que fais-tu ? Ce n'est pas le moment…"),
      D("alexandra", "determination", "Si. C'est exactement le moment. Nous devons nous rebeller contre la tyrannie du roi de Reyon. Ne plus payer ses taxes exorbitantes. Il a pris nos fonds, nos armes, nos hommes. Il nous saigne à blanc."),
      SI(e => d(e).scriptAlex === "libre", [D("alexandra", "colere", "Il a pris quarante hommes à la Saint-Michel, il y a quatre ans. Le fils du meunier de Pierremont avait seize ans. Il n'est jamais revenu. Personne ne nous a dit où il était mort.")]),
      N("Un murmure indigné. Les conseillers échangent des regards horrifiés. Un acte de pure trahison envers le seigneur lige."),
      D("duc", "colere", "Alexandra ! Tu ne sais pas ce que tu dis ! C'est de la félonie !"),
      D("alexandra", "froide", "J'ai une preuve majeure de l'implication du roi de Reyon dans le complot visant à renverser le Duc.")
    ]),
    SI(e => lettre(e) === "duc", [
      SI(e => d(e).scriptAlex === "adel", [A("neutre", "Monseigneur. La lettre. Celle de votre coffre.")], [D("alexandra", "determination", "Père. La lettre. Celle de ton coffre. Celle du sénéchal.")]),
      N("Le Duc se fige. Tout le conseil le regarde. Il ne bouge pas pendant un long moment. Puis il sort de son pourpoint une clé, la tend à son valet sans un mot."),
      N("Le valet revient avec une enveloppe jaunie. Le sceau de Reyon, brisé depuis cinq ans."),
      D("duc", "fatigue", "…Lisez-la, Alexandra. Moi, je la connais par cœur."),
      EFFETS({ rel: { duc: -2 }, drapeaux: { ducAvoue: true } })
    ], [
      N("Adelheid s'approche, le cœur battant. Elle tend l'enveloppe au sceau royal."),
      P("Sophie joue le jeu que je lui ai assigné. J'aurais préféré procéder plus finement. La Colonie ne laisse aucun répit.")
    ]),
    V("La lettre", "« Il est stipulé que le duché de Vermillon sera transféré au sénéchal en cas de chute du Duc Claude. »"),
    N("La lettre a cinq ans. Elle parle du précédent sénéchal, mort dans la clairière, celui que Karl remplace. Le casus belli est là, noir sur blanc."),
    N("La réticence se transforme instantanément en indignation. La révolte du duché vient de devenir légitime aux yeux de tous."),
    D("duc", "peur", "Comment… comment as-tu eu cela ?"),
    SI(e => lettre(e) === "duc", [D("alexandra", "triste", "C'est toi qui l'avais, père. Depuis le début.")], [D("alexandra", "froide", "Peu importe, père. La question est : que comptez-vous faire, maintenant que vous savez la vérité ?")]),
    P("Parmi ces gens se trouvent de nombreux espions de Reyon. La nouvelle va se répandre. La guerre civile aussi. Il faut éliminer ces rats promptement. Donner au duché le temps de se préparer."),
    P("Une purge."),
    N("Karl s'approche d'Adelheid, l'expression entre respect et méfiance."),
    D("karl", "mefiance", "Je vois que vous aviez vos cartes, camarade Stein. Partagez-moi vos autres atouts, pour une meilleure coordination. Les plans du haut commandement sont à refaire. Grâce à vous."),
    CHOIX([
      { t: "« Pour le meilleur, Oberleutnant. Je vous l'assure. »", tag: "Assurance", effets: { colonie: 1 }, suite: [
        A("neutre", "Pour le meilleur, Oberleutnant. Je vous l'assure."),
        D("karl", "froide", "Vous avez intérêt, camarade.")
      ] },
      { t: "Lui donner une carte. La liste de la galerie.", tag: "Partager", si: e => !!d(e).listeMalvern, effets: { colonie: 3, rel: { karl: 2 }, drapeaux: { listeKarl: true } }, suite: [
        A("neutre", "Malvern. Sorel. Le vieux conseiller. Et trois autres. Ils parlaient de nous dans la galerie le jour du défilé. Ils parlaient trop bien de Reyon."),
        D("karl", "joie", "Ha ! Vous les avez écoutés. Avec les petits micros. Camarade Stein, vous êtes une femme de ressources."),
        P("Je viens de lui donner six noms. Il en fera six morts. Peut-être cinq coupables.")
      ] },
      { t: "« Vous les aurez quand ils serviront. Pas avant. »", tag: "Garder", effets: { rel: { karl: -1 }, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Vous les aurez quand ils serviront, Oberleutnant. Pas avant."),
        D("karl", "colereFroide", "Le Gouverneur vous laisse beaucoup de corde, Stein. Faites attention à ce que vous en faites.")
      ] }
    ]),
    N("Le Duc est sur la voie de la guerre d'indépendance. Tout a basculé, orchestré par sa propre fille, ou plutôt par la conseillère. Il ne le sait pas encore."),
    A("neutre", "Vous avez bien agi, jeune duchesse. C'est la seule voie où vous survivez."),
    D("alexandra", "larmes", e => "Et il y aura le moins de morts possible, " + appel(e) + " ?"),
    CHOIX([
      { t: "« Moins de morts. Mais plus de sang. »", tag: "Vérité", effets: { traits: { lucidite: 1 } }, suite: [
        N("Adelheid la regarde avec une tendresse teintée d'indifférence."),
        A("neutre", "Moins de morts. Mais plus de sang.")
      ] },
      { t: "« Je ne sais pas. Je te le promets quand même. »", tag: "Promesse", effets: { alexandra: 2, traits: { empathie: 1 }, drapeaux: { promesseMorts: true } }, suite: [
        A("neutre", "Je ne sais pas. Je te le promets quand même."),
        P("Une promesse que je ne pourrai pas tenir dans une heure. Je la fais quand même. Elle en a besoin pour les cinquante prochaines minutes.")
      ] },
      { t: "« Autant qu'il faudra. »", tag: "Dureté", effets: { colonie: 2, alexandra: -2, traits: { discipline: 1 } }, suite: [
        A("neutre", "Autant qu'il faudra, jeune duchesse. Pas un de plus. Pas un de moins.")
      ] }
    ]),
    ALLER("c6_massacre")
  ]);
})();
