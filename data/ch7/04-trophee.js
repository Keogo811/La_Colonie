/* Chapitre VII — Acte 30, le trophée : le mur ouest, la diversion, le roi capturé, le cortège, la geôle, Germie, la lettre de la Colonie. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht, ducMort, titreAlex } = LC.c7;

  LC.scene("c7_nuit", { acte: 30, titre: "Le Trophée", lieu: "remparts-hiver", nomLieu: "Les remparts, la nuit", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("Le mur ouest tient."),
    N("Pas parce que les ingénieurs de Reyon ont échoué. Ils ont creusé, sapé, fragilisé les fondations sur plusieurs mètres avant que le pétrole déversé depuis les remparts n'atteigne leurs cabanes mobiles. Le feu les chasse avant qu'ils finissent. La section se fissure, craque, mais ne tombe pas."),
    SI(e => d(e).murOuestVu, [P("Une demi-heure plus tôt, la section tombait. Je le sais. Personne d'autre ne le sait. C'est très bien comme ça.")]),
    N("Sans le mur effondré, sans les manivelles, l'armée de Reyon n'a plus que ses flèches et ses explosifs contre des murailles qui tiennent. Elle continue jusqu'à l'obscurité complète, par inertie plus que par stratégie. Puis les tirs s'espacent. Les feux de camp s'allument dans les champs, à une demi-lieue."),
    V("Le capitaine", "Doublez les rondes ! Personne ne dort avant l'aube !"),
    N("C'est le chaos qui livre le roi."),
    N("Deux heures avant le lever du soleil, une tentative mal coordonnée, désespérée : enfoncer la porte principale avec un bélier de fortune. Tout le château est en alerte. L'assaut est repoussé en moins d'un quart d'heure."),
    N("C'était une diversion. Dans la confusion, dans l'obscurité et la fumée, une quarantaine d'hommes contournent par le flanc sud. Ils cherchent une brèche dans la muraille basse, celle qui donne sur le ravin."),
    N("Il n'y en a pas. Adelheid l'avait signalé à Alexandra, qui l'avait signalé au capitaine, deux mois plus tôt. L'information des espions était périmée depuis longtemps."),
    SI(e => d(e).carnetLu, [P("Les trois feuillets du carnet. « La muraille du ravin est fragile. » Il y a deux mois, c'était vrai. Les espions ne relisent jamais leurs vieux rapports.")]),
    N("Les hommes se retrouvent coincés entre la muraille et le vide, avec les éclaireurs de Vermillon sur les hauteurs. Pris en tenaille dans leur propre manœuvre, ils se rendent sans combattre."),
    N("Parmi eux, reconnaissable à sa chaîne et à ses insignes même sous un manteau de voyage ordinaire : le roi de Reyon."),
    ALLER("c7_capture")
  ]);

  LC.scene("c7_capture", { acte: 30, lieu: "cour-hiver", nomLieu: "La cour, à l'aube", tenue: "colonie", garde: "forte", presents: [] }, [
    ENTRE("roi", "neutre"),
    N("Il ne se débat pas quand on le saisit. Il dit seulement, à l'homme qui lui met la main dessus :"),
    D("roi", "neutre", "Je suis le roi. Traitez-moi en conséquence."),
    N("L'homme le regarde. Il lui crache dessus, comme pour le provoquer. Puis il le livre au capitaine."),
    SI(ducMort, [
      N("Et le capitaine le livre à la duchesse. Une fille de quatorze ans, en noir de deuil sous un manteau d'homme, avec du sang séché sous les ongles qu'on n'a pas réussi à enlever."),
      ENTRE("alexandra", "determination"),
      D("roi", "mepris", "C'est une plaisanterie. Où est le Duc ?"),
      D("alexandra", "determination", "Sur la table de son conseil. Vos hommes l'y ont mis."),
      N("Le roi la regarde un moment. Il ne dit rien. Pour la première fois, il a l'air de réfléchir.")
    ], [
      N("Et le capitaine le livre au Duc."),
      ENTRE("duc", "neutre"),
      D("duc", "neutre", "Votre Majesté."),
      D("roi", "neutre", "Duc. Une chambre, j'imagine. Et quelque chose de chaud."),
      N("Le Duc hésite, puis hoche la tête. C'est l'usage. Un roi captif reste un roi, avec ce que ça implique : diplomatie future, négociations, ménagements."),
      SORT("duc")
    ]),
    SORT("roi"),
    ALLER("c7_realpolitik")
  ]);

  LC.scene("c7_realpolitik", { acte: 30, lieu: "couloir", nomLieu: "Le couloir de la grande salle", tenue: "colonie", garde: "moyenne", presents: ["alexandra:neutre"] }, [
    N(e => ducMort(e) ? "Dans le couloir, pendant que le capitaine attend les ordres de la duchesse, Alexandra s'est arrêtée devant sa préceptrice. Elle n'a rien demandé. Elle attend." : "Adelheid n'objecte pas à voix haute. Elle ne contredit pas le Duc devant ses hommes. Elle dit non à Alexandra, dans le couloir, à voix basse, pendant que le capitaine attend les ordres. Que l'information circule discrètement. Que l'initiative semble venir de la jeune duchesse."),
    SI(e => !ducMort(e), [
      A("neutre", "Votre père pense encore à un avenir radieux, plein de règles et de diplomatie chevaleresque. Il a tort."),
      D("alexandra", "neutre", e => "Pourquoi donc, " + appel(e) + " ?")
    ], [
      D("alexandra", "neutre", "Qu'est-ce que je fais de lui ?")
    ]),
    A("neutre", "Vos paysans ont vu leurs fils partir sous les bannières de cet homme. Leurs greniers vidés, leurs terres taxées jusqu'à l'os. Et maintenant il est là, dans votre château, et il va dormir dans un lit propre."),
    A("neutre", "La colère de votre peuple va se retourner contre vous. Alors qu'il s'agit d'une opportunité. Une occasion de populisme. C'est de la Realpolitik."),
    N("Alexandra ne comprend pas tous ces termes. Elle comprend le reste."),
    D("alexandra", "neutre", "Quel autre traitement, alors ?"),
    CHOIX([
      { t: "« Montrez-le. Le peuple le verra passer, les mains liées, dans la rue. »", tag: "Le cortège", effets: { colonie: 3, traits: { lucidite: 1 }, drapeaux: { roiSort: "cortege" } }, suite: [
        A("neutre", "Montrez-le. Une heure, dans la rue principale, sur une carriole, les mains liées. Le peuple fera le reste. Vous n'aurez rien à faire : il suffira de ne pas les retenir trop vite."),
        D("alexandra", "neutre", "Et s'ils le tuent ?"),
        A("neutre", "Ils ne le tueront pas. Ils voudront le garder pour le haïr plus longtemps. C'est comme ça qu'on aime un roi, quand on le hait.")
      ] },
      { t: "« Ou bien Germie. Offrez-le à Germie. Un cadeau qui vaut un traité. »", tag: "Germie", effets: { colonie: -2, traits: { lucidite: 2 }, drapeaux: { roiSort: "germie" } }, suite: [
        A("neutre", "Ou bien Germie. Le nouveau maître de tout ce qui était Reyon va vous écrire, bientôt. Vous aurez quelque chose qu'il veut plus que tout : le dernier roi de Reyon, vivant, pour le juger chez lui. Un cadeau qui vaut un traité."),
        D("alexandra", "surprise", "…C'est une idée saugrenue."),
        A("neutre", "C'est une idée qui ne plaira pas à Karl. C'est souvent bon signe, pour vous."),
        P("Le Gouverneur veut que Vermillon dépende de la Colonie. Un traité avec Germie, c'est Vermillon qui dépend d'un autre. Je viens de trahir la mission, à voix basse, dans un couloir. Ça m'a pris une phrase.")
      ] },
      { t: "Ne rien dire. Laisser le roi dormir dans son lit propre.", tag: "Rien", effets: { colonie: -1, rel: { duc: 1 }, drapeaux: { roiSort: "chambre" } }, suite: [
        N("Adelheid se tait. Le roi aura sa chambre. Il dormira dans un lit propre, avec de l'eau chaude, sous la garde de deux chevaliers qui le salueront le matin."),
        P("Si c'est une erreur, elle sera au Duc. Pour une fois.")
      ] }
    ]),
    SI(e => d(e).roiSort === "cortege" && !ducMort(e), [ALLER("c7_pere")]),
    SI(e => d(e).roiSort === "cortege" && ducMort(e), [
      D("alexandra", "determination", "Capitaine. Une carriole. Une corde de chanvre. Pas de chaînes. Il traverse le bourg à l'heure du marché."),
      ALLER("c7_cortege")
    ]),
    SI(e => d(e).roiSort === "germie", [ALLER("c7_geole")]),
    ALLER("c7_chambre_roi")
  ]);

  LC.scene("c7_pere", { acte: 30, lieu: "grande-salle", nomLieu: "La grande salle, devant la fenêtre", tenue: "colonie", garde: "moyenne", presents: ["duc:fatigue"] }, [
    N("Alexandra trouve son père dans la grande salle, debout devant une fenêtre, les mains dans le dos. Adelheid reste à la porte."),
    ENTRE("alexandra", "determination"),
    D("alexandra", "neutre", "Père."),
    D("duc", "fatigue", "Je sais ce que tu vas dire. Je l'ai entendu et compris de loin. Tu passes beaucoup de temps avec ces « coloniaux ». Trop. Ta mère avait raison, mais il ne sert à rien de regretter."),
    D("alexandra", "determination", "Alors tu sais que c'est la bonne solution. Prenons plus de leurs idées, et sortons de cette crise renforcés."),
    N("Il se retourne. Il a ce visage qu'elle connaît : pas de la colère, pas du refus. De la fatigue, devant quelque chose qu'il aurait préféré ne pas avoir à décider."),
    D("duc", "neutre", "Ce que tu proposes n'est pas digne. Non, oublie la dignité. Je parle d'être nous. « Nous », pas « eux ». Des fils et des filles d'Argoos, avec nos traditions, nos coutumes, notre héritage."),
    D("duc", "triste", "Tout ce que la Colonie nous pousse à faire nous détruit à petit feu, de l'intérieur. Je ne parle pas que du corps. Je parle de notre âme. Maltraiter le roi de Reyon est plus que contraire à nos principes : c'est couvrir de honte toute notre dynastie."),
    D("alexandra", "neutre", "Ce qu'il a fait pendant vingt ans n'était pas honteux non plus ?"),
    N("Silence."),
    D("alexandra", "determination", "Les gens que le duché doit protéger se retourneront contre cette décision. Nous faisons honte à notre promesse envers nos paysans si nous laissons le roi de Reyon vivre confortablement. Dans tous les cas, il semble que nous trahissions quelque chose. Autant que ce soit notre ennemi plutôt que notre propre peuple. Pas pour la cruauté. Pour montrer que Reyon et sa tyrannie sont finis."),
    P("Elle a pris mes mots. Elle les a retournés. Elle en a fait les siens. « Pas pour la cruauté. » Je n'avais pas dit ça. C'est elle qui l'a ajouté."),
    N("Le Duc la regarde longtemps."),
    D("duc", "neutre", "Une heure. Pas plus. Et personne ne le touche. Appelle le capitaine."),
    SORT("duc"), SORT("alexandra"),
    ALLER("c7_cortege")
  ]);

  LC.scene("c7_chambre_roi", { acte: 30, lieu: "village", nomLieu: "Le bourg, trois jours plus tard", tenue: "colonie", garde: "moyenne", presents: [] }, [
    N("Le roi de Reyon a une chambre dans la tour est. Un lit, de l'eau chaude, une chandelle, de l'encre. Il écrit des lettres que personne n'envoie."),
    N(e => ducMort(e) ? "La duchesse a laissé faire. Le capitaine aussi : un roi captif reste un roi." : "Le Duc l'a voulu ainsi."),
    N("Le troisième jour, la nouvelle a fait le tour du bourg. L'homme qui a pris leurs fils dort dans des draps de lin, à cent pas de leurs maisons gelées."),
    N("Le quatrième jour, une pierre traverse un vitrail de la chapelle du château. Le cinquième, on retrouve le collecteur de l'ancienne taxe royale, un homme du duché, battu à mort dans un fossé. On a cloué sa main droite sur un poteau, avec un écriteau : « Pour le roi. »"),
    EFFETS({ alexandra: -2, colonie: 1, drapeaux: { colerePeuple: true } }),
    ENTRE("alexandra", "triste"),
    D("alexandra", "triste", e => "Tu savais, " + appel(e) + ". Tu savais que ça arriverait."),
    CHOIX([
      { t: "« Oui. »", tag: "Oui", effets: { alexandra: -1, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Oui."),
        D("alexandra", "colere", "Et tu n'as rien dit."),
        A("neutre", e => ducMort(e) ? "Tu n'aurais pas écouté. Pas cette semaine-là. Il fallait que tu le voies. Maintenant tu l'as vu." : "Ton père n'aurait pas écouté une étrangère. Il fallait qu'il le voie. Maintenant il l'a vu. La prochaine fois, il écoutera sa fille.")
      ] },
      { t: "« Je pensais que ton père avait peut-être raison. Je voulais qu'il ait raison. »", tag: "Espérer", effets: { alexandra: 2, colonie: -1, traits: { empathie: 1 } }, suite: [
        A("neutre", "Je pensais que ton père avait peut-être raison. Je voulais qu'il ait raison, pour une fois. Qu'on puisse rester « nous » et survivre quand même."),
        D("alexandra", "triste", "Et on ne peut pas ?"),
        A("neutre", "Pas cette semaine.")
      ] }
    ]),
    N(e => "Le roi est descendu aux geôles le soir même, sur ordre " + (ducMort(e) ? "de la duchesse" : "du Duc") + ", sans chandelle. Personne ne le dit dans le bourg. Tout le monde le sait le lendemain."),
    SORT("alexandra"),
    ALLER("c7_geole")
  ]);

  LC.scene("c7_cortege", { acte: 30, lieu: "rue-hiver", nomLieu: "La rue principale du bourg, en plein matin", tenue: "colonie", garde: "moyenne", presents: ["roi:neutre"] }, [
    N("On le fait passer par la rue principale du bourg, en plein matin. Pas enchaîné : ça aussi, on l'a refusé. Sur une carriole, encadré de gardes, les mains liées dans le dos par une simple corde de chanvre. Ses insignes royaux retirés, sauf la chaîne, qu'on a laissée précisément parce qu'elle le désigne."),
    N(e => "Alexandra chevauche en tête de la colonne, le blason du duché déployé derrière elle. " + (ducMort(e) ? "Elle porte le deuil. Personne n'a osé lui dire de ne pas venir." : "Adelheid a réclamé, au nom de la Colonie, qu'elle soit mise en avant.")),
    N("Les gens sont là. Personne ne les a convoqués : la nouvelle a couru depuis l'aube et ils sont venus d'eux-mêmes. Bourgeois, artisans, réfugiés du sud qui n'ont plus rien depuis les déportations. Massés des deux côtés de la rue, dans le froid. Des centaines et des centaines. Peut-être plus d'un millier."),
    N("Au début, le silence. Le bruit des pas sur le sol gelé, le grincement des roues."),
    N("Puis une femme, au premier rang, crache par terre, juste devant la carriole."),
    V("Une femme", "Vous êtes un voleur d'enfants ! Vous m'avez pris mon fils !"),
    N("Sa voix porte dans le silence. Le roi la regarde, puis détourne les yeux."),
    N("Un jeune homme se fraie un chemin, un seau à la main. Il le vide sur la carriole. Du fumier, de la paille souillée, du liquide brun. Ça atteint le roi à la poitrine, au visage, ça coule sur sa chaîne. Il ferme les yeux. Il les rouvre, pleins de dégoût."),
    V("Le jeune homme", "C'est pour mon père. Il est mort pour vous."),
    D("roi", "mepris", "Ton père est mort pour son roi. Un grand honneur. Le seul de sa misérable vie."),
    N("Un homme plus âgé, en manteau de berger, se faufile entre les gardes avec une branche, un gourdin grossier. On le maîtrise de force au dernier instant, avant qu'il n'atteigne le nez du roi. La foule crie contre les chevaliers qui l'ont arrêté."),
    V("Un marchand", "Pourquoi il n'est pas enchaîné ?! Mon frère a disparu, enrôlé de force, alors qu'il était marchand !"),
    V("Une femme", "Tu n'as plus rien à dire ? Tu veux nos impôts, notre pain ? En voilà !"),
    N("Une pierre passe à côté de sa tête et frappe la roue. Une autre, plus précise, le touche à l'épaule. Il grimace, mais ne dit rien. Puis une salve : des mottes de terre gelée, une pomme pourrie, une poignée de gravier."),
    N("Les gardes s'interposent avec leurs boucliers, et salissent les couleurs de la maison de Vermillon. Encore une fois, pour Reyon. Le roi lève ses mains liées, comme pour complimenter l'effort de chevaliers qui ont mis trop de temps à intervenir."),
    V("Une femme", "Vous avez tué mon mari !"),
    D("roi", "mepris", "Je ne tue personne, paysanne. C'est Germie qui l'a fait, sotte arriérée."),
    V("La femme", "Une guerre que vous avez provoquée !"),
    V("Un homme, sur un mur", "À quoi ça sert qu'il soit vivant ?! À quoi ça sert ?!"),
    N("La foule hésite. Puis les injures redoublent. Traître. Criminel. Catin de roi."),
    D("roi", "colere", "Je suis votre roi ! La terre que vous habitez est mienne, depuis toujours ! Ce n'est que grâce à moi que vous existez sur cette terre ! Cette ingratitude sera punie par le ciel !"),
    V("Un homme, le visage déformé", "Ma grand-mère disait la même chose de ses vaches !"),
    N("Une pierre plus grosse l'atteint au front."),
    EFFET("sang"),
    N("Le sang coule sur son visage, sur sa chaîne, sur sa tunique déjà souillée. Il porte la main à sa tête ; ses doigts deviennent rouges. Il regarde le sang une seconde. Puis ses yeux remontent sur la foule."),
    D("roi", "colere", "Vous êtes des traîtres. Tous autant que vous êtes. Vous serez torturés et exécutés pour les crimes les plus odieux. Quand Germie viendra, il vous traitera comme la souillure que vous êtes."),
    N("Le cri de rage qui monte fait reculer les gardes d'un pas."),
    N("Il ne dit plus rien. Le sang sèche sur son front. Sa chaîne, tachée de boue et de fumier, pend sur sa poitrine. Il a été un roi. Maintenant, c'est un trophée. Et la foule le sait."),
    ENTRE("alexandra", "neutre"),
    N("Adelheid regarde tout ça depuis le bord de la rue, les bras croisés. Son expression est professionnelle. Elle observe la foule, pas le roi déchu. Elle ne sourit pas. Elle ne fronce pas les sourcils."),
    N("Alexandra, à côté d'elle, regarde le roi passer. Le comportement de la foule la dérange. Déchaînée, en colère, sans manières. Barbare. Animale."),
    D("alexandra", "neutre", e => "Ils sont comme ça, mes gens, " + appel(e) + " ?"),
    CHOIX([
      { t: "« Ils sont comme tout le monde. On les a affamés vingt ans. Aujourd'hui ils ont mangé. »", tag: "Comprendre", effets: { alexandra: 2, traits: { empathie: 1 } }, suite: [
        A("neutre", "Ils sont comme tout le monde. On les a affamés pendant vingt ans. Aujourd'hui, ils ont mangé. Ça ne se fait jamais proprement."),
        D("alexandra", "triste", "Je ne veux pas qu'ils m'aiment comme ça."),
        A("neutre", "Alors ne les affame jamais.")
      ] },
      { t: "« Ils sont comme ça. C'est pour ça qu'il faut une main au-dessus d'eux. La tienne. »", tag: "La main", effets: { colonie: 2, traits: { discipline: 1, lucidite: 1 } }, suite: [
        A("neutre", "Ils sont comme ça. Tous les peuples sont comme ça, quand on retire la main qui les tient. C'est pour ça qu'il en faut une. La tienne, de préférence. Pas celle de Germie."),
        P("Chez moi, la main est douce. Elle aime son peuple, s'il la mérite. Ici, il n'y a personne pour mériter. Il faudra qu'elle apprenne à être les deux, la main et le peuple.")
      ] },
      { t: "« Ce n'est pas eux, le spectacle. C'est toi. Regarde qui ils regardent, quand la pierre est partie. »", tag: "Regarde", effets: { colonie: 1, alexandra: 1, traits: { lucidite: 2 } }, suite: [
        A("neutre", "Ce n'est pas eux, le spectacle, Sophie. Regarde qui ils regardent juste après chaque pierre."),
        N("Alexandra regarde. Après chaque pierre, après chaque cri, des dizaines de visages se tournent vers elle. Pour voir si elle approuve. Pour voir si elle arrête. Elle ne fait ni l'un ni l'autre, et ils continuent."),
        D("alexandra", "surprise", "…Ils me demandent la permission."),
        A("neutre", "Et tu la leur donnes, en ne disant rien. C'est ça, la Realpolitik.")
      ] }
    ]),
    SORT("alexandra"), SORT("roi"),
    ALLER("c7_geole")
  ]);

  LC.scene("c7_geole", { acte: 30, lieu: "geole", nomLieu: "Les geôles du château", tenue: "colonie", garde: "moyenne", presents: ["roi:neutre"] }, [
    N("Les geôles du château sentent l'humidité et la pierre froide."),
    N(e => d(e).roiSort === "germie" ? "Le roi n'a pas traversé le bourg. On l'a descendu directement, de nuit. Une paillasse, une couverture mince, de l'eau, du pain. On le garde en bon état : c'est un cadeau, et les cadeaux abîmés ne valent rien." : "On lui donne une paillasse, une couverture mince, de l'eau, et du pain volontairement rassis. Pas de chandelle après la tombée de la nuit. Le garde devant sa porte a pour instruction de ne pas lui répondre."),
    N("Le premier soir, le roi appelle plusieurs fois. Il ordonne de parler au Duc ; il réclame le traitement d'un roi. Puis ses réclamations deviennent des demandes : une chandelle, de l'encre, du parchemin pour faire valoir ses droits. Personne ne répond."),
    ENTRE("capitaine", "neutre"),
    ENTRE("alexandra", "determination"),
    N("Le troisième jour, c'est le capitaine qui descend le premier, une torche à la main. Alexandra le suit. La lumière danse sur les murs. Le roi lève la tête ; son œil porte encore la marque du coup."),
    D("roi", "mepris", "Vous êtes le soldat."),
    D("capitaine", "colere", "Capitaine. J'aurais pu vous tuer cette nuit-là. Ne me faites pas changer d'avis."),
    D("roi", "mepris", "Et vous ne l'avez pas fait. C'est bien ça. Juste un soldat."),
    D("roi", "mepris", "Que fait une pucelle ici ? Je n'ai pas besoin de compagnie. Et je les préfère plus mûres."),
    N("Le capitaine ouvre la bouche. Alexandra le coupe, d'un geste. Elle veut lui prouver qu'elle peut se défendre seule."),
    D("alexandra", "determination", e => ducMort(e) ? "Je suis la duchesse de Vermillon. Vous avez tué mon père. C'est donc cela, l'étiquette royale de Reyon ? La tache de fumier sur vous représente bien votre langage." : "Je suis l'héritière. La future duchesse de Vermillon. C'est donc cela, l'étiquette royale de Reyon ? La tache de fumier sur vous représente bien votre langage."),
    D("roi", "rireMoqueur", "La gamine de « Vermiceau » a appris quelques mots élégants. Que je suis fier de vous… Ça mérite une exécution pour lèse-majesté, voleuse de duché."),
    N("Elle ne répond pas. Le capitaine pose la torche dans un support et s'accroupit devant la cellule."),
    D("capitaine", "neutre", "Je vous imaginais plus de prestance. Je suis déconcerté que notre duché ait servi un homme pareil tant d'années. Mais reprenons. Germie approche. Que savez-vous d'eux ?"),
    D("roi", "neutre", "Vous avez peur de mon rival. Vous pensez que je vais vous aider à négocier. Après le traitement ingrat que j'ai subi, ce ne sont pas des excuses que j'exigerai."),
    D("capitaine", "neutre", "Je ne suis pas là pour négocier. Je veux savoir ce que vous savez de ceux qui vous ont délogé."),
    D("roi", "neutre", "J'ai perdu mon domaine. Je n'ai plus d'information qui vaille. Mais je peux vous dire une chose : ils ne vous traiteront pas mieux parce que vous m'avez combattu. Vous êtes un vassal rebelle d'un royaume conquis. Pour eux, vous êtes un sujet à soumettre."),
    N("Le capitaine ne répond pas. Il se relève. Il comprend mieux, à présent, ce que viendront dire les délégations de Germie."),
    N("La porte grince à nouveau."),
    SI(ducMort, [
      ENTRE("karl", "neutre"),
      N("Karl entre, seul. Il a les mains dans le dos.")
    ], [
      ENTRE("duc", "neutre"),
      ENTRE("karl", "neutre"),
      N("Le Duc entre, Karl et Adelheid sur ses talons. Le roi se redresse imperceptiblement."),
      D("roi", "neutre", "Duc."),
      D("duc", "neutre", "Votre Majesté."),
      N("Une voix qui ne contient ni respect ni mépris."),
      D("roi", "neutre", "Enfin quelqu'un qui s'adresse correctement à ma personne. Je n'oublie pas que vous êtes un traître, Duc.")
    ]),
    D("karl", "rireMoqueur", "Il a la langue bien pendue, pour un prisonnier."),
    N("Le roi le regarde longuement. Un sourire amer lui vient."),
    D("roi", "mepris", "Et vous, l'étranger. Je ne vous connais pas. Mais votre uniforme, oui. Vous êtes un de ces sales rats qui s'infiltrent dans les cours de toutes les principautés d'Argoos. Des cafards. J'aurais dû vous faire exécuter la première fois que vous avez posé le pied sur ma terre."),
    N("Karl ne répond pas. Il s'approche, pose sa botte humide et sale contre le visage du roi, avec la plus grande indifférence, et appuie."),
    SI(e => !ducMort(e), [N("Il ne se retire que lorsque le Duc le prend par l'épaule, avec une force retenue.")], [
      N("Personne ne le retient. Alexandra regarde. Le capitaine regarde ailleurs."),
      CHOIX([
        { t: "« Assez, Oberleutnant. »", tag: "Assez", effets: { rel: { karl: -1 }, alexandra: 1, colonie: -1 }, suite: [A("neutre", "Assez, Oberleutnant. Il vaut plus avec un visage."), N("Karl retire sa botte. Il l'essuie sur la paillasse du roi.")] },
        { t: "Laisser Karl finir.", tag: "Laisser", effets: { colonie: 1, alexandra: -1 }, suite: [N("Karl appuie jusqu'à ce que le roi cesse de bouger la tête. Puis il retire sa botte, et l'essuie sur la paillasse.")] }
      ])
    ]),
    N("Adelheid, elle, ne regarde pas le roi. Elle regarde Alexandra. Elle cherche où part son regard."),
    SI(e => !ducMort(e), [
      D("roi", "colere", "Argh… Que voulez-vous de moi ?"),
      D("duc", "neutre", "Rien. Je viens prendre des nouvelles de votre état, personnellement."),
      D("roi", "colere", "Un état lamentable ! Un roi enfermé dans les geôles du bas peuple !"),
      D("duc", "neutre", "Mes invités, apparemment."),
      D("roi", "mepris", "Une véritable vermine fourbe et perfide. Vous êtes un Duc. Que faites-vous à écouter les méthodes barbares de ces étrangers ?"),
      N("Le Duc souffle. Il se tourne vers le capitaine."),
      D("duc", "neutre", "Une cellule plus sèche. Un lit décent. De l'eau propre. Seulement parce que je l'ai décidé."),
      D("roi", "neutre", "Et la chandelle ? Et les servantes ?"),
      D("capitaine", "exaspere", "Ce roi de pacotille est insupportable."),
      N("Le roi se laisse retomber sur la paillasse, déçu."),
      SORT("duc")
    ]),
    SORT("karl"), SORT("capitaine"),
    N("Ils sortent l'un après l'autre. Alexandra reste un instant debout devant les barreaux. Le roi et elle échangent un regard. Puis elle se retourne, et elle sort."),
    SORT("alexandra"), SORT("roi"),
    ALLER("c7_germie")
  ]);

  LC.scene("c7_germie", { acte: 30, lieu: "salle-conseil", nomLieu: "La salle du conseil, la fin de la guerre", tenue: "colonie", garde: "moyenne", presents: ["capitaine:neutre"] }, [
    N("La nouvelle de la fin de la guerre arrive par un marchand d'abord. Puis par un messager officiel de Germie, portant un sceau que personne au conseil ne reconnaît tout de suite."),
    N("Le royaume de Reyon n'existe plus. Germie l'a absorbé entièrement : les villes, les maisons nobles, les institutions. Ce qui était un royaume est devenu une province de plus, sous un nouveau suzerain."),
    ENTRE("emissaireGermie", "neutre"),
    N("Le messager est courtois, précis. Dans ses bagages, une lettre adressée au Duc de Vermillon. En termes diplomatiques impeccables, elle expose que le duché se trouve désormais sur la frontière des nouveaux territoires de Germie, et que la question de son statut mérite d'être discutée."),
    SI(e => (d(e).romGermie || 0) >= 1.5, [
      N("Le messager n'est pas venu seul. Derrière lui, en manteau de voyage aux couleurs de Germie, un jeune homme de dix-sept ans, qui cherche quelqu'un des yeux dans la salle, et qui la trouve."),
      P("Le cadet d'Aubrecourt. Celui des lettres à la cire verte. Il a demandé à faire partie de l'ambassade. Il a dû insister beaucoup."),
      N("Alexandra le regarde. Elle ne rougit pas, cette fois. Elle le regarde comme on regarde une carte : pour savoir où il mène."),
      EFFETS({ fn: rom("romGermie", 0.5), drapeaux: { cadetVenu: true } })
    ]),
    SI(e => d(e).roiSort === "germie", [
      N("Et le messager repart avec plus qu'une réponse. Deux jours plus tard, une escorte de Germie emmène le dernier roi de Reyon vers l'ouest, dans une voiture fermée, propre, avec une chandelle. Il ne sait toujours pas que son royaume n'existe plus. Personne n'est descendu le lui dire."),
      N("Le messager, en retour, laisse une seconde lettre. Plus courte. Germie remercie le duché pour son « geste de bon voisinage », et propose que la question du statut soit discutée « entre amis », au printemps."),
      EFFETS({ drapeaux: { traiteGermie: true } })
    ]),
    SORT("emissaireGermie"),
    SI(ducMort, [
      ENTRE("alexandra", "determination"),
      N("C'est Alexandra qui lit la lettre. Elle a quatorze ans. Elle la lit deux fois. Elle la pose sur la table, à côté de la tache plus sombre que personne n'a réussi à effacer du bois."),
      D("capitaine", "neutre", "Que dit la lettre, madame ? Devons-nous préparer une nouvelle fois nos défenses ?"),
      D("alexandra", "neutre", e => d(e).traiteGermie ? "Elle dit que Germie se considère héritier des droits de Reyon sur le duché. Mais qu'il veut en parler entre amis. On a quelques mois. Le temps de grandir un peu." : "La même chose que Reyon avant eux. Notre vassalisation. Ils se considèrent héritiers des droits de Reyon sur le duché. Donc des impôts en hommes, en blé et en argent, et une soumission politique."),
      SORT("alexandra")
    ], [
      ENTRE("duc", "neutre"),
      N("Le Duc lit la lettre. Il la pose sur la table."),
      D("capitaine", "neutre", "Que dit la lettre, monseigneur ? Devons-nous préparer une nouvelle fois nos défenses ?"),
      D("duc", "neutre", e => d(e).traiteGermie ? "Que Germie se considère héritier des droits de Reyon sur le duché. Mais qu'il veut en parler entre amis, au printemps. Grâce à un cadeau que ma fille a eu l'idée de faire." : "La même chose que Reyon avant eux. Notre vassalisation. Ils se considèrent héritiers des droits de Reyon sur le duché. Donc des impôts en hommes, en blé et en argent, et une soumission politique."),
      SORT("duc")
    ]),
    N("Personne ne parle pendant un moment."),
    N("Dans sa geôle, deux étages plus bas, le roi de Reyon ne sait pas encore que son royaume a disparu pendant sa captivité. Personne n'est descendu le lui dire."),
    SORT("capitaine"),
    ALLER("c7_vahl")
  ]);

  LC.scene("c7_vahl", { acte: 30, lieu: "cour-hiver", nomLieu: "La cour, une voiture de la Colonie", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Au même moment, une missive de la Colonie arrive pour Karl. Elle n'arrive pas par un coursier. Elle arrive dans une voiture noire, un Kübelwagen poudré de neige, qui s'arrête dans la cour et dont personne ne descend pendant une longue minute."),
    SI(licht, [
      ENTRE("licht", "joie"),
      N("C'est Licht qui conduit. Il saute du siège, claque des talons devant sa sœur, puis l'embrasse très vite, avant que quelqu'un voie. Tout le monde voit."),
      D("licht", "joie", "On m'a donné une voiture ! Pour une fois, c'est moi qui conduis un officier. Un vrai Oberst. Il est gentil. Il m'a demandé comment je m'appelais. Personne ne demande jamais."),
      SI(e => (d(e).romLicht || 0) >= 2 && !d(e).cadetVenu, [
        N("Il cherche quelqu'un des yeux, par-dessus l'épaule d'Adelheid. Alexandra est sur les marches. Elle lui fait un petit signe de la main, très bref. Il devient rouge jusqu'au casque."),
        EFFETS({ fn: rom("romLicht", 0.5) })
      ]),
      SORT("licht")
    ]),
    ENTRE("vahl", "neutre"),
    N("L'officier qui descend de la voiture a la quarantaine, des lunettes rondes à monture d'acier, des cheveux bruns qui grisonnent aux tempes. Il porte la casquette sans le passepoil rouge. Il salue la cour entière d'un signe de tête, gardes compris."),
    D("vahl", "neutre", "Oberst Matthias Vahl. Administration civile, Trières. Vous êtes Stein. Je vous ai lue."),
    A("neutre", "Lue, Herr Oberst ?"),
    D("vahl", "joie", "Vos rapports. Tous. Ils sont remarquables. Le Gouverneur les lit pour savoir ce que vous avez fait. Moi, je les lis pour savoir ce que vous n'avez pas écrit."),
    N("Il parle la langue d'Argoos sans accent. Il demande au garde de la porte des nouvelles de sa jambe, et le garde, stupéfait, lui répond."),
    D("vahl", "neutre", "J'apporte une lettre à l'Oberleutnant Strategger. Je pouvais l'envoyer. Je voulais voir le duché. Je voulais voir la jeune fille qui a fait déclarer une guerre, et qui l'a gagnée. On ne voit pas ça dans un rapport."),
    SI(ducMort, [D("vahl", "triste", "Et je voulais présenter mes condoléances à la duchesse. Personnellement. Le Gouverneur n'en enverra pas, il trouvera que ça ne sert à rien. Il a tort : ça sert toujours.")]),
    D("vahl", "neutre", "Vous savez ce qu'on dit de moi, à Trières. Le Gouverneur m'appelle « sa nourrice ». L'Oberleutnant m'appelle « le tiède ». Je préfère « l'administrateur ». Une colonie qu'on tient par la peur, Stein, on la tient tant qu'on a des balles. Une colonie qu'on administre, on la tient quand on n'a plus de balles."),
    D("vahl", "neutre", "Un jour, le passage se refermera. Ce jour-là, il n'y aura plus de Berlin pour envoyer des balles. Il faudra que les gens d'ici aient une raison de vouloir de nous. C'est tout."),
    P("Il dit ça dans la cour, à voix normale, devant un garde de Vermillon. Soit c'est un imbécile, soit il est très sûr de lui. Il n'a pas l'air d'un imbécile."),
    CHOIX([
      { t: "« Je sers le Gouverneur, Herr Oberst. »", tag: "Fidèle", effets: { colonie: 2, drapeaux: { penchantVahl: "gouverneur" } }, suite: [
        A("neutre", "Je sers le Gouverneur, Herr Oberst."),
        D("vahl", "joie", "Bien sûr. Moi aussi. Nous servons tous le Gouverneur. Jusqu'au jour où le Reich nous demandera de servir autre chose. Ce jour-là, je vous enverrai une voiture."),
        N("Il ne le dit pas comme une menace. Il le dit comme une invitation à dîner.")
      ] },
      { t: "« Et qu'est-ce que vous feriez de la duchesse, vous ? »", tag: "Écouter", effets: { traits: { lucidite: 1 }, drapeaux: { penchantVahl: "ecoute", vahlConnu: true } }, suite: [
        A("neutre", e => "Et qu'est-ce que vous feriez " + (ducMort(e) ? "de la duchesse" : "de la jeune duchesse") + ", vous ?"),
        D("vahl", "neutre", "Je lui laisserais son duché. Je lui demanderais un port, du pétrole, et des écoles. Nos écoles. Dans vingt ans, ses fils parleraient allemand sans que personne les y ait forcés. Le Gouverneur, lui, veut une marionnette. Une marionnette, ça se casse."),
        D("vahl", "neutre", "Vous avez fait d'elle autre chose qu'une marionnette, Stein. C'est dans vos rapports, entre les lignes. Vous avez désobéi sans désobéir. C'est un talent. Il sera très recherché, bientôt."),
        P("Bientôt. Karl a dit « si un jour le passage se ferme ». Vahl dit « bientôt ».")
      ] },
      { t: "« Vous parlez beaucoup, pour un administrateur. Je rapporterai cette conversation à l'Oberleutnant. »", tag: "Menacer", effets: { colonie: 1, rel: { karl: 1 }, drapeaux: { penchantVahl: "denonce" } }, suite: [
        A("neutre", "Vous parlez beaucoup, pour un administrateur, Herr Oberst. Je rapporterai cette conversation à l'Oberleutnant."),
        D("vahl", "joie", "Faites. Il la connaît déjà. Il ne dira rien : il n'est pas sûr, lui non plus, de quel côté il se réveillera. Les hommes sans cœur comprennent la logique, Stein. Ils comprennent aussi quand elle change.")
      ] }
    ]),
    SORT("vahl"),
    ALLER("c7_fin")
  ]);

  LC.scene("c7_fin", { acte: 30, lieu: "salle-conseil", nomLieu: "La salle du conseil, le soir", tenue: "colonie", nuit: true, garde: "faible", presents: ["karl:neutre"] }, [
    N("Le soir, Karl lit sa lettre dans son coin habituel de la salle du conseil, à la lueur d'une bougie. Adelheid est à la fenêtre. Il ne lui propose pas de la lire. Il ne la cache pas non plus."),
    N("Il la lit deux fois. Il la plie soigneusement, et la range dans sa veste."),
    D("karl", "neutre", "Intéressant."),
    P("Intéressant. Il n'a jamais dit « intéressant » de sa vie. Il dit « excellent », « décevant », « touchant ». Jamais « intéressant »."),
    SI(ducMort, [P("Une duchesse de quatorze ans. Un roi dans la cave. Germie à la frontière. Un Oberst à lunettes qui parle d'écoles. Le Gouverneur a eu tout ce qu'il voulait, et un peu plus. C'est le « un peu plus » qui inquiète Karl.")], [P("Un Duc vivant. Un roi dans la cave. Germie à la frontière. Un Oberst à lunettes qui parle d'écoles. Rien ne s'est passé comme prévu, et tout a réussi. C'est ça qui inquiète Karl.")]),
    P("Verdienst, Familie, Reich. Ma patrie aime son peuple, s'il la mérite. Ce soir, je ne sais plus très bien qui doit mériter qui."),
    N("Dehors, il neige sur Vermillon. La première neige de l'indépendance."),
    FIN()
  ]);

  Object.keys(LC.scenes).filter(id => id.startsWith('c7_')).forEach(id => { LC.scenes[id].age = 14; });

  LC.bilans[7] = function (e) {
    const l = [], d = e.drapeaux;
    if (d.promesseRompue) l.push("Tu avais dit à Alexandra que tu resterais. Karl t'a fait venir. Elle l'a vu.");
    l.push({ 6: "Au bourg, tu as tiré six fois, sur les ordres de Karl.", 3: "Au bourg, tu as choisi tes cibles : les officiers. Quatre morts seulement chez le Duc.", 2: "Au bourg, tu as tiré lentement. La victoire est restée au Duc." }[d.tirsLunette] || "");
    if (d.officiersVivants) l.push("Deux officiers de Reyon ont été pris vivants, sur ton conseil.");
    if (d.carnetPartage) l.push("Tu as lu le carnet de l'officier avec le capitaine.");
    else if (d.carnetLu) l.push("Tu as volé le carnet de l'officier. Un serveur écrivait à Reyon.");
    if (d.promesseVerite) l.push("Tu as promis à Alexandra de lui dire quand elle a tort.");
    else if (d.pasDePromesse) l.push("Tu n'as rien promis à Alexandra. Les promesses sont des chaînes.");
    if (d.vahlNom) l.push("Karl t'a parlé des réformateurs de Trières.");
    if (d.alexSauveDuc) l.push(d.alexLuger ? "Tu n'as pas bougé. Alexandra a tiré, et sauvé son père." : "Tu n'as pas bougé. Alexandra a sauvé son père avec ton couteau.");
    if (d.adelSauveDuc) l.push("Tu as tiré à travers la mêlée. Le Duc te doit la vie.");
    if (d.adelLaisse) l.push("Tu as laissé mourir le Duc. Alexandra est duchesse de Vermillon, à quatorze ans.");
    l.push({ cortege: "Le roi de Reyon a traversé le bourg, sous les pierres.", germie: "Tu as fait offrir le roi de Reyon à Germie. Un cadeau qui vaut un traité.", chambre: "Le roi a eu sa chambre. Le peuple a eu sa colère." }[d.roiSort] || "");
    if (d.cadetVenu) l.push("Le cadet d'Aubrecourt est venu avec l'ambassade de Germie.");
    const rl = d.romLicht || 0, rg = d.romGermie || 0;
    if (rl >= 2.5) l.push("Alexandra écrit à Licht. Il garde toutes ses réponses.");
    else if (rl >= 1) l.push("Alexandra a remarqué Licht.");
    if (rg >= 2) l.push("Le cadet de Germie compte pour Alexandra.");
    l.push({ gouverneur: "À l'Oberst Vahl : tu sers le Gouverneur.", ecoute: "Tu as écouté l'Oberst Vahl. Il t'enverra une voiture.", denonce: "Tu as menacé l'Oberst Vahl de le dénoncer à Karl." }[d.penchantVahl] || "");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("À suivre.");
    return l.filter(Boolean);
  };
})();
