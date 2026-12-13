/* Chapitre VIII — Acte 32 : la tutelle. Le plan de Trières, le recensement, l'école, l'invitation. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht, ducMort, col, chef, Chef } = LC.c8;
  const vassal = e => d(e).vassal === "germie";

  LC.scene("c8_reforme", { acte: 32, titre: "La Tutelle", lieu: "salle-conseil", nomLieu: "La salle du conseil, le plan de Trières", tenue: "colonie", garde: "moyenne", presents: ["karl:neutre", "capitaine:neutre"] }, [
    N("Le plan arrive de Trières dix jours plus tard, dans une serviette de cuir noir portée par un sous-officier qui ne la lâche pas, même pour boire. Quarante pages tapées à la machine, en deux colonnes : l'allemand à gauche, la langue d'Argoos à droite. La traduction est parfaite."),
    P("Parfaite. Ce n'est pas le Gouverneur qui l'a écrite. Le Gouverneur ne traduit pas : il ordonne qu'on traduise. Ce sont les tournures de Vahl. Les subjonctifs. « Il conviendrait que. »"),
    SI(ducMort, [ENTRE("alexandra", "neutre")], [ENTRE("duc", "neutre"), ENTRE("alexandra", "neutre")]),
    D("karl", "neutre", "« Plan de modernisation administrative du duché de Vermillon, en vertu des accords de protection. » Je vous lis les titres. Les détails, vous les lirez vous-mêmes : vous savez lire, maintenant, c'est déjà une modernisation."),
    D("karl", "neutre", "Un : le cadastre. Chaque champ mesuré, chaque propriétaire inscrit. Deux : le recensement. Chaque habitant compté, nommé, avec son âge et son métier. Trois : la route. Pavée, de Trières jusqu'à vos portes, et au-delà jusqu'aux villages de l'ouest."),
    D("karl", "neutre", "Quatre : une station de radio au château. Cinq : un dispensaire, avec un médecin de la Colonie, deux jours par semaine. Six : une école. Pour les enfants des familles qui servent l'administration. Où l'on enseignera, en plus de la langue d'Argoos, l'allemand."),
    D("karl", "rireMoqueur", "Sept : une gendarmerie de campagne sur les routes. La Feldgendarmerie. Pour la sécurité des convois. C'est le seul article qui m'intéresse, je l'avoue."),
    SI(vassal, [
      D("capitaine", "neutre", "Le duché a prêté hommage à Germie. Le roi Ferrand a dit : pas de soldats étrangers armés dans le château."),
      D("karl", "neutre", "Dans le château. Il n'a rien dit des routes, ni des écoles, ni des dispensaires. Germie a le titre, capitaine. La Colonie a les routes. Vous verrez, un jour, que c'est la même chose.")
    ]),
    D("alexandra", "neutre", "Et si nous refusons ?"),
    D("karl", "neutre", e => vassal(e) ? "Alors vous demanderez à votre suzerain de vous construire des routes. Il a des intendants qui savent compter. Ils compteront combien ça coûte." : "Vous êtes sous notre protection, madame. On ne refuse pas les médicaments de son médecin. On les avale, et on guérit."),
    N("Le plan passe de main en main. Le capitaine lit l'article sept deux fois. Alexandra lit l'article six trois fois."),
    SI(ducMort, [D("alexandra", "neutre", e => "Par quoi on commence, " + appel(e) + " ? Ils ne peuvent pas tout faire en même temps. Et moi non plus.")], [D("duc", "neutre", "Mademoiselle Stein. Si nous devons avaler, dans quel ordre ?")]),
    CHOIX([
      { t: "L'école et le dispensaire d'abord. Que le peuple voie ce qu'il gagne avant de voir ce qu'il perd.", tag: "L'école", effets: { alexandra: 2, colonie: 2, traits: { empathie: 1 }, drapeaux: { priorite: "ecole" } }, suite: [
        A("neutre", "L'école et le dispensaire. D'abord. Que les gens voient un médecin avant de voir un gendarme. Un enfant guéri vaut dix routes, pour l'opinion. Les routes viendront ensuite ; personne ne jette de pierres sur une route qui mène au médecin."),
        D("karl", "exaspere", "Vous parlez comme Vahl."),
        A("neutre", "Vahl a écrit le plan. Je lis le plan.")
      ] },
      { t: "La route et la gendarmerie d'abord. L'ordre, puis le reste.", tag: "L'ordre", effets: { colonie: 4, alexandra: -2, rel: { karl: 2 }, traits: { discipline: 1 }, drapeaux: { priorite: "routes" } }, suite: [
        A("neutre", "La route et la gendarmerie. L'ordre d'abord. Un dispensaire sans route, c'est un médecin qui n'arrive pas. Une école sans gendarme, c'est une école qu'on brûle la première nuit."),
        D("karl", "joie", "Voilà qui parle comme le Gouverneur."),
        D("alexandra", "triste", "Tu parles comme Karl, surtout.")
      ] },
      { t: "Le recensement et le cadastre d'abord. Savoir qui ils sont avant de décider ce qu'ils deviendront.", tag: "Compter", effets: { colonie: 3, traits: { lucidite: 2 }, drapeaux: { priorite: "recensement" } }, suite: [
        A("neutre", "Le recensement et le cadastre. On ne gouverne pas ce qu'on ne connaît pas. Dans trois mois, vous saurez combien vous avez de sujets, de bœufs, de puits et de fils en âge de porter une pique. Reyon ne l'a jamais su. C'est pour ça que Reyon prenait au hasard."),
        D("capitaine", "neutre", "…C'est sensé."),
        D("karl", "neutre", "C'est aussi l'article le plus utile au Gouverneur, Stein. Vous le savez.")
      ] }
    ]),
    SORT("karl"), SORT("capitaine"),
    SI(ducMort, [SORT("alexandra")], [SORT("duc"), SORT("alexandra")]),
    ALLER("c8_recensement")
  ]);

  LC.scene("c8_recensement", { acte: 32, lieu: "village", nomLieu: "Un village de l'ouest, le recensement", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le recensement commence en mai, par les villages de l'ouest. Deux greffiers de la Colonie à une table pliante, sous un tilleul. Une machine à écrire portative. Deux soldats derrière, fusil à l'épaule, qui ne disent rien et qui regardent tout."),
    ENTRE("soldat-colonie", "neutre"),
    N("Les villageois font la queue sans comprendre pourquoi on leur demande leur nom, leur âge, le nombre de leurs enfants, le nombre de leurs vaches. Personne ne leur a jamais demandé ça. Quand on venait leur demander quelque chose, c'était pour le prendre."),
    N("Adelheid est venue avec Alexandra. La présence de l'héritière, ou de la duchesse, rassure. Un peu. Les vieilles femmes lui font la révérence et regardent la machine à écrire comme on regarde un chien qui pourrait mordre."),
    ENTRE("alexandra", "neutre"),
    V("Le greffier", "Nom ? Âge ? Enfants ? Fils en âge de servir ?"),
    N("Une femme, au milieu de la queue, a deux enfants avec elle. Une fille, dix ans. Un garçon, seize, peut-être dix-sept, grand, maigre. Quand le greffier dit « fils en âge de servir », elle pose la main sur l'épaule du garçon. Puis elle la retire. Puis elle dit, très vite :"),
    V("La femme", "Un garçon. Quatorze ans."),
    N("Le greffier lève les yeux, regarde le garçon, regarde la femme. Il a des consignes. Il hésite. Il se tourne vers la préceptrice en noir."),
    P("Il a seize ans. Dix-sept peut-être. Il a des épaules de quelqu'un qui porte du bois depuis qu'il a huit ans. Elle ment pour le garder. Reyon lui a peut-être déjà pris le mari."),
    CHOIX([
      { t: "« Quatorze. Écrivez quatorze. »", tag: "Couvrir", effets: { alexandra: 3, colonie: -2, soupcons: 2, traits: { empathie: 1 }, drapeaux: { garconCouvert: true } }, suite: [
        A("neutre", "Quatorze. Écrivez quatorze."),
        N("Le greffier écrit quatorze. La femme ne remercie pas. Elle ne regarde même pas la préceptrice. Elle prend son fils par le bras et s'en va vite, avant que quelqu'un change d'avis."),
        N("Alexandra a vu. Elle ne dit rien. Le soir, dans le cahier, elle écrit le nom du garçon dans une colonne qu'elle n'a jamais montrée à personne.")
      ] },
      { t: "« Écrivez seize. Le recensement doit être juste, ou il ne sert à rien. »", tag: "Juste", effets: { colonie: 3, alexandra: -2, traits: { discipline: 1, lucidite: 1 } }, suite: [
        A("neutre", "Écrivez seize. Un recensement faux ne sert à rien. Et s'il sert à quelque chose, il sert contre ceux qui ont menti."),
        N("Le greffier écrit seize. La femme ferme les yeux. Le garçon, lui, se redresse. Il avait honte qu'on le dise plus jeune. Il a seize ans, il veut qu'on le sache."),
        D("alexandra", "neutre", "Elle va te détester."),
        A("neutre", "Elle me détestait déjà. Maintenant, elle a une raison précise.")
      ] },
      { t: "Laisser Alexandra décider. C'est son peuple.", tag: "Alexandra", effets: { alexandra: 2, traits: { lucidite: 1, empathie: 0.5 }, drapeaux: { alexDecideRecensement: true } }, suite: [
        A("neutre", "Ce n'est pas à moi de décider. Madame ?"),
        N("Alexandra regarde le garçon, la femme, la petite fille. Elle regarde la machine à écrire. Elle regarde les deux soldats."),
        D("alexandra", "determination", "Écrivez seize. Et écrivez, à côté : soutien de famille, père mort au service de Reyon. Exempté de l'ost du duché pour trois ans. Sur mon ordre."),
        N("Le greffier écrit. Il a l'air soulagé. La femme ne comprend pas tout, mais elle comprend « exempté ». Elle se met à pleurer, d'un coup, debout, sans bruit."),
        P("Elle a dit la vérité, et elle l'a protégé quand même. Je ne lui ai pas appris ça. Elle l'a trouvé toute seule, entre la machine à écrire et les fusils.")
      ] }
    ]),
    SORT("soldat-colonie"), SORT("alexandra"),
    ALLER("c8_chantier")
  ]);

  LC.scene("c8_ecole", { acte: 32, lieu: "etude", nomLieu: "L'ancienne salle d'étude, devenue école", tenue: "colonie", garde: "faible", presents: [] }, [
    N("L'école ouvre en juin, dans l'ancienne salle d'étude du château, celle où Alexandra a appris à lire à neuf ans. Douze enfants. Des fils et des filles d'intendants, de gardes, de greffiers. Un tableau noir neuf, apporté de Trières. Une carte de l'Europe, au mur, à côté de celle d'Argoos. Les deux ont la même taille."),
    N("L'institutrice est une Allemande de vingt-cinq ans, Fräulein Haller, qui parle la langue d'Argoos avec un accent si appliqué qu'elle en devient presque compréhensible."),
    SI(e => d(e).clovisParti !== "aubin", [
      ENTRE("clovis", "neutre"),
      N("Clovis est au premier rang. Il a insisté. Sa mère a cédé, parce qu'un duc d'après doit savoir ce que pensent ceux qui l'entourent, et dans quelle langue."),
      D("clovis", "rire", "Guten Morgen ! Ça veut dire bonjour. Et « Katze », ça veut dire chat. Le mien s'appelle Katze, maintenant."),
      SORT("clovis")
    ], [
      N("Clovis est à Saint-Aubin, chez les frères. Il écrit qu'il apprend le latin, et que le chat roux a mangé le perroquet du prieur. Il ne sait pas qu'il y a une école allemande dans la salle où sa sœur a appris à lire.")
    ]),
    ENTRE("alexandra", "neutre"),
    N("Alexandra vient voir la première leçon. Elle reste au fond, debout, les bras croisés, exactement comme sa préceptrice."),
    N("Fräulein Haller écrit au tableau, en lettres gothiques : Verdienst. Familie. Reich. Les enfants répètent. Ils ne savent pas ce que ça veut dire. Ils aiment le bruit que ça fait."),
    D("alexandra", "neutre", e => "Ils vont apprendre ça avant d'apprendre leurs propres prières, " + appel(e) + "."),
    CHOIX([
      { t: "« Ils apprendront les deux. Ils choisiront plus tard. C'est ce que tu as fait. »", tag: "Les deux", effets: { alexandra: 2, traits: { empathie: 1 } }, suite: [
        A("neutre", "Ils apprendront les deux. Ils choisiront plus tard. C'est ce que tu as fait, non ?"),
        D("alexandra", "neutre", "Je n'ai pas encore choisi."),
        A("neutre", "Je sais. C'est pour ça que tu es encore intéressante.")
      ] },
      { t: "« Oui. Et dans vingt ans, ils diront « nous » en pensant à Berlin. C'est le but. »", tag: "Le but", effets: { colonie: 3, alexandra: -2, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Oui. Et dans vingt ans, quand ils diront « nous », ils penseront un peu à Berlin. C'est le but. Je ne vais pas te mentir là-dessus."),
        D("alexandra", "colere", "Alors pourquoi tu me le dis ?"),
        A("neutre", "Parce que tu me l'aurais reproché dans vingt ans.")
      ] },
      { t: "« Ma patrie aime ceux qui la méritent. Ces enfants vont apprendre à la mériter. Ce n'est pas le pire des sorts. »", tag: "Mériter", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [
        A("neutre", "Ma patrie aime ceux qui la méritent. Ces enfants vont apprendre comment. Ce n'est pas le pire des sorts, Sophie. À Reyon, on ne leur aurait rien appris du tout, sauf à baisser la tête."),
        P("Je le pense. Je le pense vraiment. C'est peut-être ça, le plus inquiétant.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c8_dispensaire")
  ]);

  LC.scene("c8_invitation", { acte: 32, lieu: "chambre", nomLieu: "Chambre de la préceptrice, une enveloppe de Trières", tenue: "colonie", garde: "faible", presents: [] }, [
    N("L'enveloppe arrive avec le courrier de la garnison, fin juin. Papier épais, crème. Le sceau du Gouvernement de Trières. À l'intérieur, une carte imprimée, et un mot écrit à la main en dessous."),
    EFFET("lettre"),
    SI(e => col(e) >= LC.SEUILS_C8.vacances, [
      N("Le Gouverneur de Trières a l'honneur d'inviter la Leutnant Adelheid Stein à séjourner dix jours à Trières, en reconnaissance de ses mérites exceptionnels au service de la Colonie. Réceptions, excursion en montagne, défilé de la fête du Mérite."),
      N(e => "Sont également invités : le Fahnenjunker Licht Stein, et Son Altesse " + (ducMort(e) ? "la duchesse de Vermillon" : "Alexandra Sophie von Bergmann, héritière de Vermillon") + ", en qualité d'hôte personnel du Gouverneur."),
      N("En dessous, à la main, en allemand, d'une écriture penchée et rapide :"),
      V("Le Gouverneur", "« Stein. Vous avez mérité des vacances, et je déteste qu'on me doive quelque chose. Venez avec la petite et avec votre frère. On skiera. Vous êtes nulle en ski, je le sais, c'est dans votre dossier. Ça me fera plaisir. — Der Gouverneur. »"),
      EFFET("lettre-fin"),
      EFFETS({ drapeaux: { vacances: true, lichtCalot: true } }),
      P("« Je déteste qu'on me doive quelque chose. » C'est la phrase la plus honnête qu'il ait jamais écrite. Il paie ses dettes pour ne pas avoir de créanciers. C'est aussi ce qu'il fait avec les gens."),
      ENTRE("alexandra", "surprise"),
      D("alexandra", "surprise", "Trières ? Moi ? Dix jours ?"),
      SI(ducMort, [
        D("alexandra", "neutre", "Une duchesse ne quitte pas son duché. Mère dira non."),
        A("neutre", "Ta mère n'est pas duchesse. Toi, si. C'est toi qui dis non, ou oui."),
        D("alexandra", "determination", "…Alors je dis oui. Le capitaine gardera le duché. Il le garde mieux que moi, de toute façon.")
      ], [
        D("alexandra", "neutre", "Père dira non."),
        N("Le Duc ne dit pas non. Il dit : « Le Gouverneur l'invite personnellement. On ne refuse pas. » Il le dit avec la voix de quelqu'un qui a appris, cette année, ce que « on ne refuse pas » veut dire. La Duchesse ne dit rien du tout ; elle fait faire trois robes en une semaine.")
      ]),
      SI(licht, [D("alexandra", "joie", "Et Licht sera là ? Il m'avait promis de m'expliquer pourquoi les chars ne gèlent pas.")], [D("alexandra", "neutre", "Ton frère… je ne l'ai jamais vu. À quoi il ressemble ?"), A("neutre", "À moi. En gentil.")]),
      SORT("alexandra"),
      ALLER("c8_arrivee")
    ], [
      N("Ordre de service. La Leutnant Adelheid Stein se présentera au Gouvernement de Trières le 2 juillet, à 9 heures, pour un rapport de mission. Durée prévue : trois jours. Tenue de service."),
      N("En dessous, rien d'écrit à la main. Pas une ligne."),
      EFFET("lettre-fin"),
      P(e => d(e).vassal === "germie" ? "Pas une ligne. Le Gouverneur écrit toujours une ligne. Il m'en écrivait même quand j'avais neuf ans de mission devant moi et rien à lui rapporter. Le duché est passé à Germie sur mon conseil. Il ne m'écrira plus de lignes." : "Pas une ligne. J'ai fait mon travail, et il n'a rien à me dire. Ou il a trop à me dire pour un bout de papier."),
      ENTRE("alexandra", "inquiet"),
      D("alexandra", "inquiet", e => "Ils te rappellent, " + appel(e) + " ? Pour toujours ?"),
      A("neutre", "Trois jours. Pour un rapport."),
      D("alexandra", "neutre", "Tu reviendras ?"),
      A("neutre", "Si on me le dit."),
      D("alexandra", "colere", "Ce n'est pas une réponse."),
      A("neutre", "C'est la seule que j'aie, Sophie. Je ne te mentirai pas là-dessus."),
      SORT("alexandra"),
      ALLER("c8_rapport")
    ])
  ]);
})();
