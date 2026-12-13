/* Chapitre V — Acte 21, huile rouge et noir : le rapport d'Alexandra, les ingénieurs, la négociation du gisement. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, blessee, sabote } = LC.c5;

  LC.scene("c5_rapport", { acte: 21, titre: "Huile rouge et noir", lieu: "salle-conseil", nomLieu: "La salle du conseil", tenue: "colonie", garde: "forte", presents: ["duc:neutre", "karl:neutre", "capitaine:joie", "alexandra:neutre"] }, [
    N("Dans la salle du conseil, Alexandra fait le rapport de ce qu'elle a appris, devant son père, sa préceptrice, Karl et le capitaine."),
    D("alexandra", "neutre", "Les déserteurs étaient bien retranchés. Mais ils n'avaient pas prévu l'attaque sur deux flancs. Le capitaine a montré une grande intelligence tactique."),
    N("Le capitaine incline la tête, visiblement flatté."),
    SI(e => d(e).adelTire, [
      D("alexandra", "neutre", "Il s'est passé une chose bizarre, aussi. Les arbalétriers de la grange sont tombés pendant la première charge. Tous les quatre, presque en même temps. Personne n'était assez près pour les toucher."),
      D("capitaine", "mefiance", "…Un coup de chance. Dieu était avec nous."),
      N("Alexandra ne regarde pas sa préceptrice. Elle évite de la regarder avec beaucoup de soin."),
      P("Elle a compris. Elle ne dira rien. Elle vient d'apprendre à se taire pour moi.")
    ]),
    SI(e => d(e).adelVue, [N("Le capitaine ne regarde pas la conseillère spéciale. Depuis la bataille, il ne la regarde plus du tout.")]),
    SI(e => d(e).alexVuMort, [N("Elle parle d'une voix posée. Elle a pourtant une petite tache brune sous l'ongle du pouce, qu'elle gratte sans s'en rendre compte. Elle n'a pas réussi à l'enlever.")]),
    D("alexandra", "determination", "Cependant, j'ai une suggestion pour réduire les pertes, à l'avenir. Pourquoi ne pas utiliser des archers montés pour harceler l'ennemi avant la charge ? Ça affaiblirait leurs défenses sans exposer nos chevaliers."),
    D("capitaine", "neutre", "L'idée est séduisante, jeune duchesse. Mais nos chevaux ne sont pas dressés pour le tir monté. Nos archers sont efficaces à pied, sur terrain stable. Les faire monter diminuerait leur précision et gaspillerait nos montures, sans compter le temps et l'argent de l'entraînement."),
    N("Alexandra fronce les sourcils. Elle cherche une réponse. Le capitaine a raison. Karl ricane doucement."),
    D("karl", "rireMoqueur", "Une leçon importante, petite : la théorie et la pratique sont deux choses différentes."),
    CHOIX([
      { t: "Ne rien dire. Elle a d'autres maîtres que toi, et c'est bien.", tag: "Silence", effets: { traits: { discipline: 1 }, rel: { capitaine: 1 } }, suite: [
        P("Elle apprend. Et ses tuteurs de la Colonie ne sont pas ses seules sources. Le capitaine aussi lui apprend des choses. Ça devrait m'inquiéter. Ça ne m'inquiète pas autant que ça devrait.")
      ] },
      { t: "« Les Targaiens tirent à cheval depuis l'enfance, capitaine. Louez-en vingt. »", tag: "Solution", effets: { alexandra: 3, traits: { lucidite: 1 }, rel: { capitaine: -1 }, drapeaux: { archersTargaiens: true } }, suite: [
        A("neutre", "Capitaine. Vos chevaux ne savent pas. Ceux des Targaiens, si. Ils tirent à cheval depuis l'enfance, et ils partent vers le sud au printemps. Louez-en vingt pour la saison prochaine."),
        D("capitaine", "colere", "Des barbares dans ma cavalerie ?"),
        D("alexandra", "joie", "Pas dans ta cavalerie. À côté. Avec un drapeau à eux."),
        N("Le Duc réfléchit. Karl lève un sourcil, presque admiratif."),
        D("duc", "neutre", "Nous en reparlerons au printemps."),
        P("Elle avait la bonne idée. Je lui ai seulement donné le bon cheval.")
      ] },
      { t: "« Le capitaine a raison. Une bonne idée qu'on ne peut pas payer est une mauvaise idée. »", tag: "Réalisme", effets: { rel: { capitaine: 2 }, alexandra: -1, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Le capitaine a raison, jeune duchesse. Une bonne idée qu'on ne peut pas payer est une mauvaise idée."),
        D("capitaine", "surprise", "…Merci, mademoiselle Stein."),
        N("Alexandra hoche la tête. Elle note quelque chose dans son carnet. Elle ne dit pas quoi.")
      ] }
    ]),
    ALLER("c5_gisement")
  ]);

  LC.scene("c5_gisement", { acte: 21, lieu: "chantier-petrole", nomLieu: "Les terres de l'ouest, le gisement", tenue: "colonie", garde: "forte", presents: ["duc:inquiet", "karl:neutre", "alexandra:surprise"] }, [
    N("La stabilité du duché à peu près rétablie, l'affaire du pétrole revient au premier plan."),
    N("Un peu plus d'une semaine après la lettre de Karl, un contingent armé arrive pour inspecter les gisements. La rapidité stupéfie le Duc : il s'attendait à des mois, vu la distance."),
    N("Une centaine d'hommes, peut-être plus, dans des chariots d'acier qui roulent sans attelage. De toutes les tailles, de toutes les formes. Et chaque homme a sur le dos un instrument d'acier dont on devine le rôle sans comprendre le fonctionnement. Tuer."),
    N("Là où le trajet ordinaire jusqu'aux monts Himeron demande deux semaines, un mois parfois, ils ont mis quelques jours. Sans attendre de présentation ni d'escorte, ils ne s'arrêtent pas au château. Ils vont droit aux gisements."),
    SI(e => d(e).promesseGenie, [P("La section du génie. Le Gouverneur tient ses promesses quand elles l'amusent.")]),
    N("Sur le site, tout le conseil ducal s'est déplacé pour regarder les nouveaux étrangers. Vêtus de noir ou de gris terne, ils dirigent les travaux avec une efficacité militaire. Des ouvriers du pays, « recrutés » sur place, obéissent avec la soumission que donne la peur."),
    SI(e => d(e).canal, [N("Parmi eux, des déportés du sud qu'on a pris au chantier du canal. Ils creusaient pour leur duché. Ils creusent maintenant pour la Colonie, à côté.")]),
    ENTRE("ludovic", "neutre"),
    N("Ludovic guide les travailleurs, en deux langues. Des machines de fer fracassent le sol avec un vacarme assourdissant, font le travail de dix hommes. On plante dans la terre des instruments inconnus, on attend les résultats avec une patience professionnelle."),
    SORT("ludovic"),
    D("duc", "inquiet", "Karl, expliquez-moi. Cette substance est vraiment si précieuse ? Vos hommes sont venus si vite, avec tant de moyens…"),
    D("karl", "neutre", "Le pétrole est l'or noir de notre monde, Duc. Sans lui, nos machines s'arrêtent, nos transports cessent, notre industrie ralentit."),
    D("duc", "mefiance", "Mais pourquoi le nôtre ? Il doit y en avoir ailleurs ?"),
    D("karl", "sourireCruel", "Oui. Mais pas aussi près de nos frontières. Plus accessible, plus facile à défendre. Providentiel, n'est-ce pas, Duc ?"),
    N("Le Duc n'ose pas imaginer ce que la Colonie pourrait projeter sur le continent d'Argoos, si pour elle la distance jusqu'ici est courte."),
    D("alexandra", "surprise", e => Appel(e) + ", ces machines… elles marchent vraiment sans chevaux ? Comment ?"),
    A("neutre", "Grâce à des moteurs qui brûlent des dérivés du pétrole, petite duchesse. C'est ce qui rend cette ressource si précieuse."),
    D("alexandra", "neutre", "Et votre Colonie en a besoin. Mais si c'est si important, pourquoi ne pas simplement nous l'acheter très cher ? Pourquoi proposer une alliance ?"),
    P("Combien révéler sans éveiller les soupçons ?"),
    CHOIX([
      { t: "« Les vraies richesses sont les alliances. Et votre duché en aura bientôt besoin. »", tag: "Avertissement", effets: { colonie: 2, alexandra: -1 }, suite: [
        A("neutre", "Parce que les vraies richesses, petite duchesse, ce ne sont pas les pièces d'or. Ce sont les relations durables, les alliances stratégiques. Et dans le cas de Vermillon…"),
        A("neutre", "Il en aura très bientôt besoin."),
        N("Alexandra la regarde. La phrase sonne plus comme une menace que comme une leçon. Elle ne dit rien.")
      ] },
      { t: "« Parce qu'on n'achète pas ce qu'on peut garder. »", tag: "Vérité", effets: { alexandra: 2, soupcons: 3, traits: { lucidite: 1 }, colonie: -1 }, suite: [
        A("neutre", "Parce qu'on n'achète pas ce qu'on peut garder, jeune duchesse."),
        N("Alexandra s'arrête de marcher. Elle regarde les hommes en gris, les instruments d'acier sur leurs dos, les machines."),
        D("alexandra", "inquiet", "…Garder."),
        P("Je viens de lui dire la vérité en cinq mots. Elle n'a pas besoin des autres.")
      ] },
      { t: "« Notre société a des besoins que vous ne pouvez pas encore comprendre. »", tag: "Esquive", effets: { soupcons: -1, alexandra: -1 }, suite: [
        A("neutre", "Notre société est… plus avancée que la vôtre. Nous avons des besoins que vous ne pouvez pas encore comprendre."),
        D("alexandra", "moue", "« Pas encore. » Tu dis toujours « pas encore ».")
      ] }
    ]),
    N("Les résultats tombent en fin de journée. Le Duc insiste pour les entendre en même temps que Karl : il a appris à se méfier d'être tenu à l'écart."),
    ENTRE("ingenieur", "fatigue"),
    D("ingenieur", "fatigue", "D'après nos premiers tests, la poche sous nos pieds contient approximativement cinquante mille barils de brut de qualité suffisante. Extraction continue pendant trois à cinq ans, minimum."),
    D("duc", "inquiet", "C'est… beaucoup ?"),
    D("karl", "neutre", "Suffisant pour nos opérations."),
    N("Le Duc fronce les sourcils à cette phrase."),
    D("ingenieur", "neutre", "Nous recommandons une installation permanente pour l'extraction. Une garnison pour la sécurité, des techniciens spécialisés, de l'équipement lourd."),
    D("duc", "surprise", "Une garnison ?"),
    D("karl", "neutre", "Pour protéger l'investissement, bien sûr. Ces installations valent une fortune. Vous avez vu comment notre civilisation utilise l'acier, à côté de… vous."),
    SORT("ingenieur"),
    D("alexandra", "inquiet", e => Appel(e) + ", pourquoi père semble-t-il inquiet ? C'est une bonne nouvelle, non ?"),
    A("neutre", "Oui, jeune duchesse. Une excellente nouvelle."),
    N("Le conseil improvisé bat son plein au milieu des machines. Le Duc pèse chaque mot. Cette affaire lui échappe par endroits ; il le sent."),
    D("duc", "colere", "La garnison est de trop, Karl. Nous pouvons protéger l'installation. Nous y mettrons nos meilleurs hommes, comme s'il s'agissait de mon propre château."),
    D("karl", "sourireCruel", "Avec quels hommes, Duc ?"),
    N("Il laisse traîner un silence méprisant."),
    D("karl", "mepris", e => "Vous faites peine à voir. En plus de vos effectifs réduits, les Targaiens vont partir, comme convenu. Et votre dernière… bataille vous a coûté " + (d(e).pertesBataille || 25) + " hommes. Non, non, Duc. La Colonie serait heureuse d'alléger vos responsabilités."),
    D("karl", "rireMoqueur", "Et soyons honnêtes : je doute fort que le niveau intellectuel de vos hommes leur permette de comprendre nos infrastructures."),
    N("Le capitaine, resté au château, n'est pas là pour rougir. Le Duc rougit à sa place. Il se force à réfléchir."),
    D("duc", "neutre", "Ce n'est pas le seul problème, Karl. L'aide financière de la Colonie est appréciée, certes. Mais elle est clairement insuffisante. Nous savons tous les deux que nous pouvons mieux équilibrer cet échange."),
    SI(e => d(e).contratJuste, [P("Il bluffe moins qu'il ne croit : je lui ai dit, au conseil, que ça valait plus que l'or. Il s'en sert. Bien.")], [P("Il bluffe. Il ne connaît pas la valeur exacte. Il sait seulement qu'il ne doit pas céder trop vite.")]),
    D("karl", "joie", "Justement, Duc. Ces frais couvrent l'entretien de notre garnison. Et nous assurerons aussi la sécurité de la route jusqu'à la Colonie. N'est-ce pas magnifique ? La générosité de ma patrie. Nous pacifierons même le nord de votre duché."),
    N("Ça sonne comme une conquête déguisée. Avant que le Duc ne trouve une réplique, une voix claire s'élève."),
    D("alexandra", "determination", "Et si cette générosité coûtait plus cher que ce qu'elle rapporte ?"),
    D("duc", "surprise", "Que veux-tu dire, ma fille ?"),
    D("alexandra", "inquiet", "Je veux dire… si la garnison est là pour protéger leurs installations, est-ce qu'elle nous protégera aussi ?"),
    N("Un silence. Adelheid l'observe, froide, prête à l'interrompre."),
    D("karl", "grimace", "Qui voudrait du mal à votre famille ? Nous ? Non… Enfin, quelle idée, petite."),
    D("karl", "fatigue", "Très bien. Pas de transaction, Duc. Si ces termes ne vous conviennent pas, tant pis. Nous comblerons nos besoins ailleurs. Ou… autrement."),
    N("Le silence s'épaissit. Le Duc, raide, ne trouve rien à répondre. Adelheid s'approche de lui. Elle se penche vers son oreille."),
    A("neutre", "Si je puis me permettre, noble Duc… après vos dépenses pour le défilé, vos coffres sont à nouveau vides. Sans ce contrat, vous ne pourrez ni payer la taxe de Reyon, ni acheter le grain de vos paysans."),
    A("neutre", "Soyons clairs : sans la Colonie, vous risquez à la fois la révolte, la famine, et la colère de votre suzerain."),
    N("Le Duc serre les dents. Il maudit son engouement des jours derniers. Ses choix, hier applaudis, se retournent contre lui."),
    N("Alexandra s'avance vers sa préceptrice. Pas avec défi. Avec une détresse sincère, les yeux au bord des larmes."),
    D("alexandra", "larmes", e => Appel(e) + "… je comprends ce que tu dis. Mais… il doit bien y avoir quelque chose de plus à gagner pour notre duché ?"),
    N("Adelheid, d'ordinaire si maîtresse d'elle-même, marque un arrêt. Ses traits se figent. Elle transpire en un instant."),
    P("Non. Ce n'est pas mon problème. Ce n'est pas ma famille. Ce n'est pas…"),
    CHOIX([
      { t: "Aller vers Karl. « Une garantie de protection. Pas pour le Duc. Pour la fille. »", tag: "La fille", effets: { colonie: -3, famille: -4, alexandra: 6, traits: { empathie: 2 }, drapeaux: { garantie: "alexandra" } }, suite: [
        N("Elle marche vers Karl, crispée. Elle se penche et chuchote. Alexandra remarque que sa voix manque de sa fermeté habituelle."),
        A("neutre", "Oberleutnant… et si nous leur offrions une garantie de protection ? Pas au Duc. À la fille."),
        D("karl", "mefiance", "Camarade Stein… vous ne vous seriez pas attachée à cette… médiévale ?"),
        A("neutre", "Non, Oberleutnant. Je pense au long terme. Une figure loyale à notre cause vaut mieux qu'une soumission forcée. C'est ainsi que nous gagnerons. Tout pour la patrie."),
        D("karl", "froide", "Hmm. Ça change les plans de la Colonie pour la région. J'ai lu votre dossier, Stein, et celui de vos proches. Je ne doute pas de vos compétences. Vous avez intérêt à assurer son influence dans son intégralité. Sinon, vous et votre famille porterez le châtiment."),
        N("Adelheid claque des bottes."),
        A("neutre", "Jawohl."),
        D("karl", "exaspere", "Très bien, Duc. Sur la recommandation de ma camarade Stein, la Colonie concède une faveur supplémentaire. Elle vous en parlera en privé. Acceptez maintenant, ou rien.")
      ] },
      { t: "Ne pas bouger. Ce n'est pas une négociation : c'est une reddition.", tag: "Marbre", effets: { colonie: 4, alexandra: -6, famille: -1, traits: { discipline: 2, empathie: -1 }, drapeaux: { garantie: "aucune" } }, suite: [
        N("Elle ne bouge pas. Elle soutient le regard d'Alexandra, sans rien y mettre. Une seconde. Deux. C'est Alexandra qui baisse les yeux."),
        D("karl", "neutre", "Alors, Duc ? Maintenant, ou rien."),
        N("Le Duc n'a aucune carte en main."),
        P("Elle m'a demandé quelque chose devant tout le monde. C'est la première fois. Je n'ai rien donné."),
        N("Plus tard, en remontant dans le véhicule, Karl lui parle sans la regarder."),
        D("karl", "froide", "Elle vous a suppliée, Stein. Devant le Duc. Une héritière qui supplie la conseillère, c'est une héritière qui doute. J'ai lu votre dossier, et celui de vos proches. Si elle devient un problème, c'est vous et votre famille qui le paierez. Arrangez ça.")
      ] },
      { t: "Plaider pour le duché. « Une garnison limitée au gisement. Rien au nord. »", tag: "Le duché", verrou: e => e.traits.lucidite >= 8 || d(e).contratJuste, raison: "Tu n'as rien pour appuyer une telle demande.", effets: { colonie: -6, famille: -4, alexandra: 3, rel: { duc: 3, karl: -2 }, drapeaux: { garantie: "duche", garnisonLimitee: true } }, suite: [
        N("Elle va vers Karl. Elle parle en allemand, assez fort pour que le ton s'entende, pas les mots."),
        A("neutre", "Oberleutnant. La garnison au gisement, et rien au nord. Pas de pacification. Sinon il refusera, et nous devrons prendre le pétrole par la force, et Reyon le saura dans le mois."),
        D("karl", "colereFroide", "Vous défendez le Duc, maintenant, Stein ?"),
        A("neutre", "Je défends le calendrier du Gouverneur. Il veut un duché qui appelle. Pas un duché qui saigne avant l'heure."),
        D("karl", "froide", "…Le Gouverneur lira ça. Et il lira aussi que vous avez transpiré en le disant. J'ai lu votre dossier, et celui de vos proches. Si ce duché devient un problème, Stein, c'est vous et votre famille qui le paierez."),
        D("karl", "exaspere", "Duc : la garnison reste au gisement. Le nord, on verra plus tard. Acceptez maintenant, ou rien.")
      ] }
    ]),
    D("duc", "fatigue", "Soit. J'accepte."),
    N("Adelheid se tourne vers Alexandra. Elle pose les mains sur ses épaules. Son regard est planté dans le sien, beaucoup plus dur qu'à l'accoutumée."),
    A("neutre", "Alexandra. À partir de maintenant, tu devras obéir à mes instructions sans faute. Ce n'est pas une demande. C'est un ordre. Pire encore : une nécessité."),
    N("C'est la première fois que sa tutrice l'appelle par son prénom. En d'autres temps, Alexandra en aurait été comblée. Cette fois, la gravité l'écrase."),
    D("alexandra", "triste", "Oui, mademoiselle Stein."),
    ALLER("c5_piliers")
  ]);
})();
