/* Chapitre VI — Les jours entre le massacre et le départ : compter les morts, le capitaine, la leçon de tir, la Duchesse, le Duc. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, blessee, rom } = LC.c6;
  const licht = e => !!d(e).lichtVient;

  LC.scene("c6_compte", { acte: 25, lieu: "etude", nomLieu: "La salle d'étude, la nuit du massacre", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    SI(e => d(e).compterMorts, [
      N("Elle a promis. Elle tient. Vers minuit, Alexandra est dans l'étude, le registre des Targaiens ouvert devant elle, à la première page blanche après les quarante pages de villages pillés."),
      ENTRE("alexandra", "fatigue"),
      D("alexandra", "neutre", "Par qui on commence ?"),
      A("neutre", "Par le premier tombé. Le vieux conseiller. Gaspard de Lorme. Égorgé par son voisin de gauche."),
      N("Alexandra écrit. Elle forme chaque lettre comme à huit ans, lentement, en appuyant trop."),
      N("Le valet qui servait l'eau. Deux chevaliers fidèles, Aymeric et un autre dont personne ne sait plus le prénom. Le greffier. Le courtier, qui avait apporté la nouvelle, et qui n'avait rien à voir avec rien."),
      D("alexandra", "triste", "Le courtier aussi ?"),
      A("neutre", "Karl. Il tirait dans la foule."),
      N("Puis les traîtres. Alexandra s'arrête, la plume levée."),
      D("alexandra", "neutre", "Eux aussi, je les écris ?"),
      CHOIX([
        { t: "« Eux aussi. Dans une autre colonne. Mais tu les écris. »", tag: "Tous", effets: { alexandra: 2, traits: { empathie: 1, lucidite: 1 } }, suite: [
          A("neutre", "Eux aussi. Dans une autre colonne. Mais tu les écris. Ils avaient des noms. Certains avaient des enfants."),
          N("Alexandra trace une ligne au milieu de la page. Deux colonnes. Elle les remplit toutes les deux."),
          D("alexandra", "neutre", "Trente-sept. Vingt et un à droite. Seize à gauche."),
          P("Seize innocents. Ou fidèles. Ce n'est pas tout à fait la même chose, mais ce soir ça l'est.")
        ] },
        { t: "« Non. Seulement les nôtres. Les autres n'ont pas mérité qu'on se souvienne. »", tag: "Les nôtres", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [
          A("neutre", "Non. Seulement les nôtres. Les autres ont choisi. On ne se souvient pas de ceux qui ont choisi de nous tuer."),
          N("Alexandra hoche la tête. Elle écrit seize noms. Elle referme le registre. Puis elle le rouvre, et en bas de la page, très petit, elle écrit : « et vingt et un autres »."),
          P("Elle a obéi. Puis elle a corrigé. Elle fait toujours ça, maintenant.")
        ] }
      ]),
      N("Quand elles ont fini, Alexandra pose la plume. Elle regarde ses mains."),
      D("alexandra", "triste", "Je les ai tous tués, d'une certaine façon. Avec la lettre."),
      A("neutre", "C'est moi qui t'ai donné la lettre."),
      D("alexandra", "neutre", "Alors on les a tués à deux."),
      P("À deux. Elle l'a dit comme on dit : on a fini l'exercice à deux. Et c'est vrai."),
      SORT("alexandra")
    ], [
      N("Elle n'a rien promis. Elle compte quand même, seule, à la lueur d'une chandelle, sur une feuille de papier blanc de Trières."),
      N("Le vieux conseiller. Le valet de l'eau. Deux chevaliers. Le greffier. Le courtier, que Karl a abattu sans le regarder. Puis les autres, ceux qui avaient des dagues."),
      P("Trente-sept. J'en ai tué six. Peut-être sept."),
      P("Je plie la feuille. Je la brûle. Le QG n'a pas besoin des noms. Il a besoin du chiffre. Le chiffre, je le connais par cœur."),
      N("De l'autre côté du mur, dans la chambre de l'héritière, on entend quelqu'un marcher de long en large. Toute la nuit.")
    ]),
    ALLER("c6_capitaine")
  ]);

  LC.scene("c6_capitaine", { acte: 25, lieu: "cour", nomLieu: "La cour d'armes, le lendemain", tenue: "colonie", garde: "forte", presents: ["capitaine:colereFroide"] }, [
    N("Le lendemain, le capitaine l'attend au pied de l'escalier de la cour d'armes. Il n'a pas dormi. Il a encore du sang sur une manche, qu'il n'a pas vu ou qu'il garde exprès."),
    D("capitaine", "colereFroide", "Mademoiselle Stein. Deux mots."),
    SI(e => d(e).pacteCapitaine, [D("capitaine", "neutre", "Il y a quatre ans, je vous ai rendu une douille. Je n'ai jamais demandé ce qu'elle faisait dans la clairière. Hier, j'ai vu ce qui la tire. Je voudrais savoir ce que j'ai protégé.")]),
    SI(e => d(e).adelVue, [D("capitaine", "neutre", "Vous étiez sur mon champ de bataille, avec un fusil. Hier, vous étiez dans mon conseil, avec un pistolet. Où serez-vous demain ?")]),
    D("capitaine", "colere", "Aymeric est mort hier. Je l'ai fait chevalier il y a six ans. Il est mort égorgé par un homme avec qui il buvait le dimanche. Je ne savais pas. Vous, vous saviez."),
    A("neutre", "Je savais qu'ils étaient dans la salle. Pas qui."),
    D("capitaine", "froide", "Vous saviez assez pour faire fermer les portes avant de le dire."),
    CHOIX([
      { t: "« Oui. Si je l'avais dit avant, ils seraient sortis, et ils auraient ouvert les portes à Reyon dans un mois. »", tag: "Logique", effets: { rel: { capitaine: 1 }, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Oui. Si je l'avais dit avant de fermer, ils seraient sortis. Et dans un mois, l'un d'eux aurait ouvert une poterne à Reyon, une nuit. Et ce n'est pas un chevalier qui serait mort, c'est le château."),
        N("Le capitaine se tait longtemps."),
        D("capitaine", "fatigue", "…C'est ce que je me suis dit aussi. Cette nuit. Vers trois heures. Je vous déteste de l'avoir pensé avant moi."),
        P("Il me déteste et il est d'accord. C'est déjà beaucoup, pour un capitaine.")
      ] },
      { t: "« Votre chevalier est mort pour le Duc. C'est son métier. Le mien, c'est que le Duc vive. »", tag: "Dureté", effets: { rel: { capitaine: -2 }, colonie: 1, traits: { discipline: 1 } }, suite: [
        A("neutre", "Votre chevalier est mort pour le Duc, capitaine. C'est son métier. Le mien, c'est que le Duc vive. Il vit."),
        D("capitaine", "colereFroide", "Votre métier. Oui. Je commence à voir lequel."),
        N("Il s'en va. Il ne se retourne pas.")
      ] },
      { t: "« Je suis désolée pour Aymeric. »", tag: "Regret", effets: { rel: { capitaine: 2 }, soupcons: -2, traits: { empathie: 1 } }, suite: [
        A("neutre", "Je suis désolée pour Aymeric, capitaine."),
        N("Il la regarde. Il cherche le mensonge. Il ne le trouve pas, ou il ne le cherche pas assez longtemps."),
        D("capitaine", "triste", "…Il faisait des grimaces à la petite, dans la cour, quand elle avait sept ans. Vous saviez ça ?"),
        A("neutre", "Elle me l'a dit. Après la bataille. Ce n'était pas lui, à la bataille. Mais elle a cru que c'était lui."),
        D("capitaine", "fatigue", "Maintenant, c'est lui."),
        P("Je lui ai dit que j'étais désolée. C'était vrai à moitié. Il en avait besoin en entier.")
      ] }
    ]),
    SI(e => d(e).ludovicOuvert || d(e).ludovicLiaison || d(e).ludovicConfie, [
      N("En repartant, elle croise Ludovic, assis sur une marche, la tête entre les mains. Il se lève en la voyant. Il a encore les genoux poussiéreux d'avoir rampé sous la table."),
      ENTRE("ludovic", "peur"),
      D("ludovic", "peur", "Mademoiselle Stein. Hier… L'Oberleutnant tirait dans la foule. Il a tiré à côté de moi. À un pied. Il a ri."),
      D("ludovic", "triste", "Si je meurs ici, qui écrira à ma femme ? Le camp de relogement ne donne pas de nouvelles des maris morts. Ils disent seulement que la ration diminue."),
      CHOIX([
        { t: "« Moi. Je vous en donne ma parole. »", tag: "Parole", effets: { soupcons: 2, traits: { empathie: 1 }, drapeaux: { paroleLudovic: true } }, suite: [
          A("neutre", "Moi. Je vous en donne ma parole. Donnez-moi son nom et le numéro du camp."),
          N("Il les écrit sur un bout de papier, d'une main qui tremble. Bois-Vert. Le nom de sa femme. Trois prénoms d'enfants. Un numéro."),
          P("Un homme qui nous déteste, et qui me confie sa famille. Parce qu'il n'a personne d'autre. C'est comme ça que je tiens Alexandra, moi aussi.")
        ] },
        { t: "« Alors ne mourez pas. Restez derrière lui. C'est l'endroit le plus sûr. »", tag: "Conseil", effets: { traits: { lucidite: 1 } }, suite: [
          A("neutre", "Alors ne mourez pas. Restez derrière lui, comme hier. C'est l'endroit le plus sûr du duché : personne ne tire vers Karl."),
          D("ludovic", "neutre", "…Derrière mon geôlier. Oui. C'est ce que j'ai compris aussi.")
        ] }
      ]),
      SORT("ludovic")
    ]),
    SORT("capitaine"),
    ALLER("c6_diner")
  ]);

  LC.scene("c6_tir", { acte: 25, lieu: "foret", nomLieu: "La lisière, derrière le verger", tenue: "colonie", tenueAlex: e => d(e).alexTrieres && d(e).alexTrieres !== "robe" ? "colonie" : "robe", garde: "aucune", presents: ["alexandra:determination"] }, [
    N("Le surlendemain du massacre, Alexandra vient la trouver à l'aube. Elle a les yeux secs, et une demande préparée."),
    D("alexandra", "determination", e => "Apprends-moi à tirer, " + appel(e) + ". Avec ton arme. Pas avec un arc."),
    D("alexandra", "froide", "Au conseil, ils venaient vers moi. Trois. J'avais rien. Juste mes mains devant mes yeux. Je veux plus jamais avoir que mes mains."),
    SI(e => d(e).alexBlessee, [N("Elle tient son bras bandé contre elle. C'est le bras droit. Elle a calculé qu'elle tirerait du gauche.")]),
    P("Une héritière de Vermillon avec un Luger. Karl applaudirait. Le Gouverneur ferait encadrer la photographie."),
    CHOIX([
      { t: "Lui apprendre. Le Luger, la prise, la respiration. Huit balles sur un tronc.", tag: "Le Luger", effets: { colonie: 3, soupcons: 3, alexandra: 3, traits: { discipline: 2 }, drapeaux: { alexTire: true } }, suite: [
        N("Elles vont à la lisière, derrière le verger, là où personne ne vient. Adelheid lui montre. Les deux mains. Le pouce. Les yeux ouverts, tous les deux."),
        A("neutre", "Tu ne vises pas un homme. Tu vises le milieu de ce qui bouge. Tu respires. Tu expires à moitié. Et tu ne tires pas : tu laisses le coup partir."),
        EFFET("tir"),
        N("La première balle part dans la terre. La deuxième dans les branches. La troisième écorce le tronc. À la huitième, il y a cinq trous dans l'écorce, à la hauteur d'un cœur d'homme."),
        D("alexandra", "neutre", "C'est facile."),
        A("neutre", "C'est facile sur un arbre."),
        D("alexandra", "froide", "Je sais. J'ai vu la différence, au conseil."),
        P("Elle a dit « je sais » sans trembler. Je lui ai appris à lire, à compter, à mentir, à se taire. Maintenant, elle sait tuer. Il ne manque plus rien au programme.")
      ] },
      { t: "Refuser. « Une arme qu'on sait tenir, on finit par s'en servir. »", tag: "Refus", effets: { alexandra: -2, traits: { empathie: 1 } }, suite: [
        A("neutre", "Non. Une arme qu'on sait tenir, on finit par s'en servir. Je ne veux pas que tu t'en serves."),
        D("alexandra", "colere", "Toi, tu t'en sers !"),
        A("neutre", "Justement."),
        N("Alexandra repart à grands pas vers le château. Le soir, Adelheid apprend qu'elle est allée demander au capitaine de lui apprendre l'arbalète. Il a accepté."),
        P("Elle trouve toujours un autre chemin. C'est moi qui lui ai appris ça aussi.")
      ] },
      { t: "Lui apprendre à désarmer, pas à tirer. Les mains, les poignets, les genoux.", tag: "Les mains", effets: { alexandra: 2, traits: { discipline: 1, lucidite: 1 }, drapeaux: { alexDesarme: true } }, suite: [
        A("neutre", "Pas l'arme. Tes mains. Ce que j'ai fait au village du sud, sur l'homme à la pierre. Le poignet, le pivot, le genou. Tu n'auras pas toujours une arme. Tu auras toujours tes mains."),
        N("Une heure. Deux. Alexandra se retrouve trente fois dans l'herbe. À la trente et unième, c'est Adelheid qui y est, une seconde, par surprise."),
        D("alexandra", "joie", "Je t'ai eue !"),
        A("neutre", "Je t'ai laissée faire."),
        D("alexandra", "moue", "Tu fais la bouche."),
        P("…Je fais la bouche.")
      ] }
    ]),
    SI(licht, [
      N("En rentrant, elles croisent Licht sur la route, qui revient du bourg avec un sac de pain. Il voit la poudre sur les doigts d'Alexandra, ou l'herbe sur sa robe. Il comprend. Il ne dit rien de ce qu'il a compris."),
      ENTRE("licht", "joie"),
      D("licht", "joie", "Mademoiselle la duchesse ! Vous voulez du pain ? Il est chaud. Il est un peu brûlé dessous, mais c'est le meilleur endroit."),
      D("alexandra", "neutre", "…Merci, Licht."),
      N("Elle prend un morceau. Elle mange en marchant. Elle sourit, une seconde, la bouche pleine."),
      EFFETS({ fn: rom("romLicht", 0.5), traits: { empathie: 0.5 } }),
      SORT("licht")
    ]),
    SORT("alexandra"),
    ALLER("c6_duchesse")
  ]);

  LC.scene("c6_duchesse", { acte: 25, lieu: "chambre", nomLieu: "Chambre de la préceptrice, tard le soir", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Tard le soir, on frappe. Pas un grattement : trois coups, nets, polis. Ceux d'une femme qui n'a jamais frappé à une porte de domestique de sa vie, et qui le fait quand même."),
    ENTRE("duchesse", "fatigue"),
    N("La Duchesse. Seule. Sans dame de compagnie, un châle sur une chemise de nuit, les cheveux défaits. Elle entre sans attendre qu'on l'invite et reste debout."),
    SI(e => d(e).duchesseEnnemie || d(e).duchesseDenoncee, [D("duchesse", "froide", "Je ne vous aime pas, mademoiselle Stein. Je ne vous ai jamais aimée. Ce n'est pas pour ça que je viens.")], [D("duchesse", "fatigue", "Pardonnez l'heure, mademoiselle Stein. Mon mari dort enfin. C'est la première fois depuis le conseil.")]),
    D("duchesse", "neutre", "Je ne vous demande rien pour Alexandra. Elle est à vous, maintenant. Je l'ai vu au conseil. Je l'ai vu dans ses yeux quand elle est revenue, et dans la cravate noire sur son bras."),
    D("duchesse", "triste", "Je viens pour Clovis."),
    D("duchesse", "neutre", "Il a huit ans. Il n'est pas fait pour ça. Il n'est fait pour rien de ce qui arrive. Je veux qu'il parte. Loin. Chez ma sœur, au couvent de Saint-Aubin, ou plus loin. Avant que Reyon vienne. Avant que votre Karl le regarde comme il regarde sa sœur."),
    D("duchesse", "neutre", "Vous savez tout, dans ce château. Le courrier passe par vous, les routes aussi. Aidez-moi à le faire partir. Mon mari ne voudra pas : un duc ne fait pas fuir son héritier. Vous, vous ne demandez pas la permission."),
    P("Clovis. Le second héritier. Si Alexandra tombe, c'est lui. Le Gouverneur aime les héritiers de rechange. Karl aussi."),
    CHOIX([
      { t: "« Je le ferai sortir. Discrètement. Saint-Aubin, avec deux hommes sûrs. »", tag: "L'aider", effets: { rel: { duchesse: 4 }, colonie: -4, soupcons: 2, traits: { empathie: 1 }, drapeaux: { clovisParti: "aubin" } }, suite: [
        A("neutre", "Je le ferai sortir, madame. Dans trois nuits, avec le convoi de grain vers le nord. Deux hommes sûrs. Saint-Aubin. Personne ne le saura avant qu'il y soit."),
        D("duchesse", "surprise", "…Vous feriez ça. Contre votre Karl."),
        A("neutre", "Je le fais pour Alexandra. Elle aime son frère. Elle n'a plus le temps de le lui montrer."),
        N("La Duchesse la regarde longtemps. Puis elle fait quelque chose qu'elle n'a jamais fait : elle prend la main de la préceptrice, l'étrangère, et la serre une seconde."),
        D("duchesse", "triste", "Je me suis trompée sur vous. Pas sur tout. Sur ça."),
        P("Un héritier de rechange hors de portée du Gouverneur. Je viens de lui voler quelque chose. Il ne s'en apercevra pas tout de suite. Il s'en apercevra.")
      ] },
      { t: "« Il est plus en sécurité ici que sur une route de guerre. »", tag: "Refuser", effets: { rel: { duchesse: -2 }, colonie: 2, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Madame. Les routes du nord sont pleines de déserteurs et d'espions de Reyon. Un enfant de huit ans avec deux gardes, c'est une rançon qui marche. Il est plus en sécurité ici, derrière des murs, que n'importe où dehors."),
        D("duchesse", "froide", "Derrière des murs. Avec vous dedans."),
        A("neutre", "Avec moi dedans. Oui."),
        N("La Duchesse resserre son châle et sort. Elle ne referme pas la porte."),
        P("J'ai raison sur les routes. Ce n'est pas pour ça que j'ai dit non.")
      ] },
      { t: "« Je vous promets autre chose : tant que je vis, personne ne le touche. »", tag: "Promesse", effets: { rel: { duchesse: 2 }, traits: { empathie: 1 }, drapeaux: { promesseClovis: true } }, suite: [
        A("neutre", "Je ne peux pas le faire partir sans que Karl l'apprenne, madame. Mais je vous promets autre chose. Tant que je vis, personne ne le touche. Ni Reyon, ni Karl."),
        D("duchesse", "mefiance", "Et qui vous croira ?"),
        A("neutre", "Personne. Vous, peut-être. Vous n'avez plus que moi à croire."),
        D("duchesse", "fatigue", "…C'est vrai. C'est ça le plus terrible."),
        P("Une promesse de plus. Je les collectionne. Un jour, elles se contrediront toutes, le même soir.")
      ] }
    ]),
    SORT("duchesse"),
    ALLER("c6_otage")
  ]);

  LC.scene("c6_duc_nuit", { acte: 26, lieu: "bureau", nomLieu: "Le cabinet du Duc, la veille du départ", tenue: "colonie", nuit: true, garde: "faible", presents: ["duc:fatigue"] }, [
    N("La veille du départ, le Duc la fait appeler. Pas au conseil : dans son cabinet, à minuit. Il n'y a qu'une chandelle. Il a une cruche de vin et deux gobelets, et il en a déjà vidé un."),
    D("duc", "fatigue", "Asseyez-vous, mademoiselle Stein. Buvez. C'est le dernier tonneau de la cave de mon père. Je ne vois pas pour quelle occasion le garder."),
    SI(e => d(e).ducAvoue, [D("duc", "triste", "Cinq ans. J'ai gardé cette lettre cinq ans dans mon coffre. Ma fille l'a sortie devant tout le conseil. Vous saviez que je l'avais. Comment ?"), A("neutre", "Vous la relisiez la nuit, monseigneur. Les servantes voient la chandelle sous la porte.")]),
    D("duc", "neutre", "Je ne suis pas un imbécile. Je sais qui a écrit le discours de ma fille. Je sais qui a fait fermer les portes. Je sais qui tient le pistolet."),
    D("duc", "neutre", "Je sais aussi que sans vous, je serais mort au conseil. Ou dans un mois, dans mon lit, par la main d'un de ceux-là. Ou dans un an, sur l'échafaud de Reyon."),
    D("duc", "triste", "Alors je ne vous demande pas qui vous êtes. Je vous demande une seule chose. Qu'est-ce que vous voulez faire de ma fille ?"),
    CHOIX([
      { t: "« Qu'elle règne. Sur un duché qui existe encore. »", tag: "Régner", effets: { rel: { duc: 2 }, colonie: 1 }, suite: [
        A("neutre", "Qu'elle règne, monseigneur. Sur un duché qui existe encore quand elle aura l'âge. C'est tout."),
        D("duc", "neutre", "Sous qui ?"),
        A("neutre", "Sous le plus fort. Comme vous sous Reyon. La seule question est de savoir si le plus fort sera content d'elle."),
        D("duc", "fatigue", "…Vous ne mentez même plus. C'est presque reposant.")
      ] },
      { t: "« Qu'elle survive. Le reste viendra ou ne viendra pas. »", tag: "Survivre", effets: { rel: { duc: 1 }, traits: { empathie: 1 } }, suite: [
        A("neutre", "Qu'elle survive, monseigneur. À Reyon, à la Colonie, à ce qui vient. Le reste viendra, ou ne viendra pas."),
        D("duc", "triste", "Survivre. C'est tout ce qu'on peut espérer pour ses enfants, maintenant ?"),
        A("neutre", "C'est tout ce qu'on a jamais pu espérer. Avant, on ne le disait pas.")
      ] },
      { t: "« Qu'elle soit ce que vous n'avez pas pu être. »", tag: "Blesser", effets: { rel: { duc: -2 }, alexandra: 1, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Qu'elle soit ce que vous n'avez pas pu être, monseigneur. Quelqu'un qui ouvre le coffre le premier jour, pas le cinq-centième."),
        N("Le Duc encaisse. Il boit. Il repose le gobelet très doucement, comme s'il avait peur de le casser."),
        D("duc", "fatigue", "…C'est juste. C'est méchant, et c'est juste. Elle sera ça. Je l'ai vu au conseil.")
      ] }
    ]),
    D("duc", "neutre", "Demain, je pars avec mes hommes. Si je ne reviens pas…"),
    A("neutre", "Vous reviendrez."),
    D("duc", "rire", "Vous ne savez pas mentir à un homme ivre, mademoiselle Stein. C'est une lacune de votre formation. Si je ne reviens pas, gardez-la vivante. C'est un ordre de votre duc. Le seul que je vous aurai jamais donné."),
    P("Le premier ordre qu'il me donne. Celui que j'aurais exécuté sans qu'on me le demande. Il le sait. C'est pour ça qu'il le donne."),
    SORT("duc"),
    ALLER("c6_veille")
  ]);

  Object.keys(LC.scenes).filter(id => id.startsWith('c6_')).forEach(id => { LC.scenes[id].age = 14; });
})();
