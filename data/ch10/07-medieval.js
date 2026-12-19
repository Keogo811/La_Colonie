/* Chapitre X — route médiévale (v15.14) : Les Lignes. Actes 41 à 45, de novembre à février.
   La guerre n'a pas commencé. Adelheid construit la défense avancée du secteur Sud-3 : les tranchées en couches,
   les mines S, le béton des tirs croisés, les trous dans les barbelés, le quadrillage de l'artillerie.
   Le Gouverneur, Vahl, Karl, Licht, Brauer, Brenner, Ludovic au travail forcé.
   Puis le commando de Rössler derrière la Brise : observer, voir Alexandra de loin, enlever le sire de Moreuil.
   L'interrogatoire : la Coalition de Varenne, et Alexandra.
   Drapeaux : e.drapeaux.md10 = { pioche, plan, vahl, noms, licht, ludovic, ostermann, nommee, chemin, sentinelle, page, glace, methode, pertes } */
(function () {
  const LC = window.LA_COLONIE;
  const d = e => e.drapeaux;
  const M = e => (e.drapeaux.md10 = e.drapeaux.md10 || {});
  const m9 = e => e.drapeaux.md9 || {};
  const capitaine = e => !d(e).capitaineMort;
  const ostermann = e => !!m9(e).blesses;
  const et = (...fs) => e => fs.forEach(f => f(e));
  const duc = e => !!d(e).ducMort;   // le Duc mort (ch. VII), Alexandra est duchesse
  const perte = n => e => { M(e).pertes = (M(e).pertes || 0) + n; };

  /* ================= acte 41 : le chantier ================= */
  LC.scene("c10md_debut", { debutChapitre: 10, acte: 41, titre: "Les Lignes", carte: ["Chapitre X", "Les Lignes"], lieu: "chantier-lignes", nomLieu: "Le secteur Sud-3, le 16 novembre", tenue: "colonie", garde: "aucune", presents: [] }, [
    EFFETS({ fn: e => { M(e).pertes = 0; } }),
    N("Le groupe d'escarmouche ne part pas le 17."),
    ENTRE("rossler", "neutre"),
    N("Le Hauptmann Rössler, qui commandait le gisement en août, la trouve à la cantine, le 16 au soir, et le lui dit debout, sa gamelle à la main. Quarante et un ans, un menton carré, une voix qui n'est montée qu'une fois, au gisement, quand il a lu l'ordre d'abandon."),
    D("rossler", "neutre", "Ordre du Gouverneur. Ceux qui iront derrière leurs lignes construiront d'abord les nôtres. Il dit qu'un homme qui a posé une mine sait où la chercher chez les autres. Il dit aussi que nous n'avons rien d'autre à faire avant la neige."),
    D("rossler", "neutre", "Secteur Sud-3. De la route de la Brise au bois de Hohlweg, trois kilomètres deux cents. Vous êtes à la 2e compagnie de pionniers jusqu'en janvier. Au rang, Stein. Au rang, et avec une pelle."),
    SORT("rossler"),
    N("Le lendemain, à six heures, il gèle. Le secteur Sud-3 est un champ de betteraves arrachées, une crête basse, trois fermes, un ruisseau, et une carte au 1/10 000 couverte de traits rouges que personne n'a encore creusés."),
    N("Quatre cents hommes y travaillent : deux compagnies de pionniers, des fantassins de la garnison, et, derrière une corde tendue entre deux piquets, cent vingt indigènes des camps, avec des pelles et sans armes."),
    ALLER("c10md_tranchees")
  ]);

  LC.scene("c10md_tranchees", { acte: 41, lieu: "chantier-lignes", nomLieu: "Le secteur Sud-3, les tranchées, fin novembre", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Il y aura trois lignes, et entre elles des boyaux pour passer de l'une à l'autre sans jamais montrer la tête."),
    N("En avant, à douze cents mètres de la crête, les avant-postes : des trous pour deux hommes, reliés par un fil de téléphone. Au milieu, sur la crête, la ligne principale. Huit cents mètres derrière, la ligne d'arrêt, plus haute que les deux autres, d'où l'on voit tout ce qui se passe dans la ligne principale."),
    ENTRE("karl", "neutre"),
    N("Karl commande le sous-secteur de la route. Il marche le long de la tranchée qu'on creuse avec une canne de marche, et il frappe le parapet tous les huit mètres. Là, une traverse. Là, une autre. Une tranchée droite, c'est une rafale qui la parcourt d'un bout à l'autre."),
    D("karl", "neutre", "Vous savez ce que le Gouverneur m'a dit, Stein ? « Strategger, on ne meurt pas pour une tranchée. On la loue. Cher. » Il veut qu'on la donne à l'ennemi au moment où il croit l'avoir gagnée, et qu'on la reprenne quand il est trop fatigué pour la garder."),
    D("karl", "rireMoqueur", "C'est pour ça que la ligne d'arrêt est plus haute. Quand ils seront dans notre tranchée, ils seront dans notre champ de tir. Nous avons creusé leur tombe, et nous avons même mis des traverses pour qu'ils ne s'y sentent pas seuls."),
    N("Une équipe de six creuse un boyau dans la glaise gelée. Le Gefreiter qui la commande a mis les deux plus jeunes à la pioche et les quatre autres à la pelle. Les deux jeunes sont morts de fatigue au bout d'une heure ; le trou n'a pas avancé."),
    CHOIX([
      { t: "Prendre une pioche, et faire tourner l'équipe toutes les vingt minutes.", tag: "La pioche", effets: { colonie: 2, fn: e => { M(e).pioche = "tourner"; } }, suite: [
        N("Elle prend la pioche. Vingt minutes, puis la pelle, puis le panier. Les six suivent, sans qu'elle ait rien ordonné. Le soir, le boyau a avancé de quatorze mètres. Les équipes voisines, de huit."),
        D("karl", "neutre", "Vous n'êtes pas là pour piocher. Faites-le encore demain. Le Gefreiter apprendra plus vite en vous regardant qu'en m'écoutant.")
      ] },
      { t: "Dire au Gefreiter de faire tourner ses hommes, et passer.", tag: "Le dire", effets: { colonie: 1, fn: e => { M(e).pioche = "dire"; } }, suite: [
        A("neutre", "Faites tourner. Vingt minutes à la pioche, puis la pelle. Sinon vous aurez deux hommes à l'infirmerie demain et un trou de deux mètres."),
        N("Le Gefreiter regarde ses pattes d'épaule de Leutnant, puis la boue sur ses bottes, et fait tourner. Il ne la salue pas."),
      ] }
    ]),
    N("Les traits rouges de la carte deviennent des fossés. Les fossés deviennent des tranchées, avec des caillebotis au fond, des niches pour les munitions, des abris creusés à quatre mètres sous terre et étayés de rondins."),
    SORT("karl"),
    ALLER("c10md_mines")
  ]);

  LC.scene("c10md_mines", { acte: 41, lieu: "chantier-lignes", nomLieu: "Le secteur Sud-3, entre les barbelés, début décembre", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Les mines arrivent de Trières en caisses de bois peintes en gris, trois par caisse. Des mines S. Un pot d'acier de la taille d'une boîte de conserve, trois petites antennes de fer qui dépassent de la terre."),
    V("L'Unteroffizier des pionniers", "On marche dessus, elle saute. Pas haut : un mètre. À hauteur de ventre, de bras. Et là, elle éclate. Trois cent soixante billes d'acier, tout autour. Un homme devant, deux à côté. On ne les tue pas tous. On les ramène, ça occupe les autres."),
    N("On ne les pose pas partout. On les pose là où l'homme qui avance cherchera à se mettre à l'abri : au fond des creux, au pied des talus, derrière les souches de pommiers, dans les fossés qui bordent la route. Là où le corps va de lui-même."),
    N("Et les barbelés ne sont pas fermés. Ils sont posés en quatre rangs, avec des trous. Des trous larges, faciles, presque invitants, qui ne mènent pas tout droit. Celui qui passe par le trou croit choisir son chemin. Il entre dans un entonnoir, et au bout de l'entonnoir il y a une casemate qui le prend de flanc."),
    P("On leur trace la route sans qu'ils la voient. Comme le cadastre. Comme la route pavée."),
    N("Il y a un registre. Chaque mine a son numéro, sa distance en pas depuis un piquet repère, son angle à la boussole. Les pionniers le tiennent mal : ils ont froid, ils comptent vite, et un piquet repère a été arraché par une charrette le deuxième jour."),
    CHOIX([
      { t: "Reprendre le registre, mine par mine, à genoux dans le champ, et refaire les piquets en fer.", tag: "Le registre", effets: { colonie: 3, fn: e => { M(e).plan = "refait"; } }, suite: [
        N("Elle y passe six jours. À genoux, avec une baguette, un carnet, une boussole, et un pionnier qui tient le ruban. Elle retrouve quarante et une mines qui n'étaient pas au bon endroit sur le papier, et trois qui n'étaient sur aucun papier."),
        P("Au printemps, on reprendra nos tranchées en courant. Il faudra savoir où on court.")
      ] },
      { t: "Signaler le problème à Rössler et retourner au béton.", tag: "Signaler", effets: { colonie: 1, fn: e => { M(e).plan = "signale"; } }, suite: [
        N("Rössler note. Il envoie un sous-officier refaire le registre. Le sous-officier le refait en deux jours. C'est mieux qu'avant. C'est moins bien que ce qu'il faudrait, et tout le monde le sait."),
      ] }
    ]),
    EFFET("secousse"),
    N("Le 9 décembre, un pionnier de dix-neuf ans pose le pied à côté d'un piquet arraché. Un bruit sourd, un pot qui jaillit de la terre, un deuxième bruit, plus sec. Il est à quatre mètres d'elle."),
    ENTRE("brenner", "neutre"),
    N("Le Stabsarzt Brenner l'opère dans l'abri du poste de secours, sur une table de cuisine, à la lampe. Il garde la jambe gauche. Il ne garde pas la droite. Adelheid tient la lampe pendant quarante minutes."),
    D("brenner", "neutre", "Trente-deux billes. J'en ai sorti vingt-six. Les six autres, il les gardera. Écrivez-le dans votre registre, Leutnant : la mine fonctionne."),
    SORT("brenner"),
    ALLER("c10md_beton")
  ]);

  LC.scene("c10md_beton", { acte: 42, titre: "Le Béton", lieu: "chantier-lignes", nomLieu: "La casemate 7, la nuit du 14 décembre", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Il y aura quatorze casemates dans le secteur. Aucune ne tire droit devant elle. Chacune a deux embrasures, en biais, et chacune couvre le flanc de sa voisine. Celui qui attaque une casemate de face est pris de côté par les deux autres."),
    N("Onze tonnes de ciment par casemate, de l'usine de Trières, et la moitié de la ferraille de la Colonie. Le béton se coule de nuit, parce que le jour les bétonnières servent ailleurs. Il gèle à moins six. On chauffe l'eau dans des chaudrons, on couvre les coffrages de paille et de bâches, on garde des braseros allumés autour pendant trois jours pour que le béton prenne au lieu de geler."),
    ENTRE("vahl", "neutre"),
    N("Vers minuit, une voiture arrive, phares masqués. L'Oberst Vahl en descend, dans un manteau de civil trop léger, avec un registre sous le bras. Le ciment, les camions, les rations des travailleurs, les cent vingt indigènes derrière leur corde : tout cela passe par l'Administration civile."),
    ENTRE("gouverneur", "joie"),
    N("Le Gouverneur descend derrière lui, emmitouflé jusqu'aux yeux, une flasque à la main. Il fait le tour du coffrage, tape dessus avec ses gants, regarde par l'embrasure qui n'existe pas encore."),
    D("vahl", "neutre", "Je dois vous avouer une chose, Excellence. Quand vous êtes revenu de Berlin avec trois divisions dans la bouche, j'ai cru que nous allions charger. Des chars, des colonnes, des drapeaux. Je m'attendais à compter des morts allemands par centaines avant Noël."),
    D("vahl", "neutre", "Et vous me faites couler du béton. Vous comptez les vies allemandes plus soigneusement que moi je comptais les écoles."),
    D("gouverneur", "rire", "Je suis un militaire, Vahl. Le sang, c'est mon métier. Le leur, de préférence. Vous, vous êtes l'administrateur civil."),
    D("gouverneur", "joie", "Alors construisez bien. Si une seule de ces casemates se fend au premier boulet, je vous y enferme pendant le deuxième."),
    N("Vahl rit, un peu. Il note quelque chose dans son registre. Le Gouverneur passe à la casemate suivante, en sifflant, et sa flasque passe de main en main dans l'équipe de bétonnage."),
    SORT("gouverneur"),
    D("vahl", "neutre", "Leutnant Stein. Vous étiez à Vermillon. Vous avez cru, un temps, que cette méthode-là marcherait. Les écoles, la route, la patience. Qu'en pensez-vous, maintenant ?"),
    CHOIX([
      { t: "« Je pense qu'elle a marché, Herr Oberst. Ils ont appris. Ils apprennent contre nous. »", tag: "Elle a marché", effets: { colonie: 1, fn: e => { M(e).vahl = "appris"; } }, suite: [
        A("neutre", "Je pense qu'elle a marché, Herr Oberst. Ils ont appris à lire nos cartes, à copier nos fusils et à se servir de notre route. Simplement, ce n'était pas pour nous."),
        D("vahl", "triste", "C'est la seule réponse que je ne m'étais pas faite. Merci. Je crois.")
      ] },
      { t: "« Je pense que le béton est plus honnête. »", tag: "Le béton", effets: { colonie: 2, fn: e => { M(e).vahl = "beton"; } }, suite: [
        A("neutre", "Je pense que le béton est plus honnête, Herr Oberst. Il ne promet rien à personne."),
        D("vahl", "neutre", "Le béton aussi, il faudra le payer. Et le ciment ne fait pas d'enfants qui se souviennent.")
      ] },
      { t: "« Je pense à une fille de presque quinze ans. Pas à la méthode. »", tag: "Alexandra", effets: { fn: e => { M(e).vahl = "alexandra"; } }, suite: [
        A("neutre", "Je ne pense pas à la méthode, Herr Oberst. Je pense à une fille qui aura quinze ans en janvier, et qui m'a demandé pardon."),
        N("Vahl la regarde longtemps, à la lueur du brasero. Puis il hoche la tête, comme quelqu'un qui reconnaît une dette, et remonte en voiture sans rien ajouter.")
      ] }
    ]),
    SORT("vahl"),
    ALLER("c10md_travail")
  ]);

  LC.scene("c10md_travail", { acte: 42, lieu: "chantier-lignes", nomLieu: "Derrière la corde, le 18 décembre", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Les cent vingt indigènes viennent des camps. Le matin, un camion les amène ; le soir, il les ramène. Ils creusent les fossés antichars, ils portent les rondins, ils remplissent les sacs. On ne leur donne ni pioche à manche long, ni hache. Des pelles, et des paniers."),
    N("Un Feldgendarm les compte quatre fois par jour, en allemand. Ils ont appris à répondre au numéro."),
    ENTRE("ludovic", "triste"),
    N("Le numéro quatre-vingt-sept est Ludovic. Il a maigri. Il porte encore sa capote de la Colonie, sans les boutons, qu'on lui a coupés."),
    D("ludovic", "neutre", e => m9(e).ludovic === "famille" ? "Mademoiselle. On est bien, à Hohlweg. Ma femme coud des sacs pour vos tranchées. Mon fils voudrait creuser avec moi, mais ils le trouvent trop petit. Il a seize ans. Ils ne savent pas compter les âges, ici." : "Mademoiselle. Ils m'ont mis au camp du nord, avec ceux de Valdris. On me fait creuser ici trois jours par semaine. Je n'ai pas vu ma femme depuis août. On m'a dit qu'elle était à Hohlweg. C'est à deux kilomètres."),
    D("ludovic", "neutre", "Ce fossé que je creuse. Il est fait pour arrêter les gens de chez nous, c'est ça ?"),
    CHOIX([
      { t: "Lui dire la vérité, et lui donner ton pain de midi.", tag: "Le pain", effets: { colonie: -1, fn: e => { M(e).ludovic = "pain"; } }, suite: [
        A("neutre", "C'est fait pour arrêter des hommes de Germie et de Vermillon. Valdris n'a plus d'armée, Ludovic. Les tiens ne viendront pas."),
        N("Elle lui tend son pain par-dessus la corde. Le Feldgendarm regarde, ne dit rien, et le note. Le lendemain, Rössler lui fait remarquer, sans hausser la voix, qu'on ne nourrit pas les travailleurs par-dessus la corde. Il y a une ration pour ça."),
        D("ludovic", "neutre", "Le prince en a gardé une, mademoiselle, de l'autre côté des montagnes. Des exilés. Tout le monde viendra. Ils disent tous que vous êtes faibles depuis le gisement.")
      ] },
      { t: "« Je ne sais pas, Ludovic. Creuse. »", tag: "Creuse", effets: { colonie: 1, fn: e => { M(e).ludovic = "creuse"; } }, suite: [
        A("neutre", "Je ne sais pas qui viendra, Ludovic. Creuse. Ici, on ne demande pas pour qui."),
        N("Il creuse. Il a toujours su obéir. C'est même pour ça qu'il est derrière la corde."),
      ] },
      { t: "Demander à Rössler qu'il soit employé au camp de Hohlweg, près de sa femme.", tag: "Hohlweg", si: e => m9(e).ludovic !== "famille", effets: { fn: e => { M(e).ludovic = "hohlweg"; } }, suite: [
        N("Rössler écoute. Le camp de Hohlweg a besoin de bras pour les coffrages, et c'est à deux kilomètres du secteur. Il signe un papier, l'envoie à l'Administration civile. Vahl le contresigne dans la journée, ce qui ne lui ressemble pas."),
        D("ludovic", "triste", "Deux kilomètres. Je pourrai lui faire signe par-dessus la clôture.")
      ] }
    ]),
    SORT("ludovic"),
    ALLER("c10md_quadrillage")
  ]);

  LC.scene("c10md_quadrillage", { acte: 43, titre: "Le Quadrillage", lieu: "piste-avion", nomLieu: "La piste de Trières, le 23 décembre", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le 109 de Brauer vole une fois par semaine, pas plus. Quatre cents litres par sortie, et Brauer a une ration comme tout le monde."),
    ENTRE("pilote", "neutre"),
    N("Il étale ses photographies sur une caisse, dans le hangar, sous une lampe tempête. Quarante-deux tirages, collés bord à bord. Le secteur Sud-3 et tout ce qu'il y a devant, jusqu'à la Brise, vu de deux mille mètres."),
    D("pilote", "neutre", "L'artillerie a quadrillé tout ça. Des carrés de deux cents mètres, numérotés. Le Q-47, c'est le gué. Le Q-44, le confluent du ru, deux kilomètres en aval. Le Q-52, la ferme Ravel. Pour chaque carré, les vingt obusiers ont déjà leurs données de tir dans un cahier : la hausse, la charge, la dérive. On ne calculera rien le jour venu. On appellera un numéro."),
    D("pilote", "neutre", "Le problème, c'est que mes photos n'ont pas de noms. Les cartes de l'artillerie disent « Gehöft 14 » et « Bach 3 ». Les prisonniers diront « la ferme Ravel » et « le ru du Moine ». Vous connaissez le pays, Leutnant."),
    CHOIX([
      { t: "Passer la nuit à écrire les noms d'ici sur ses photos, carré par carré.", tag: "Les noms", effets: { colonie: 2, fn: e => { M(e).noms = true; } }, suite: [
        N("Elle y passe la nuit, avec un crayon gras. Le ru du Moine. La ferme Ravel. Le Chêne-Pendu. Le gué de la Brise. Le moulin de Roncel. Brauer lui apporte du café à deux heures et regarde les noms se poser sur ses photos."),
        D("pilote", "neutre", "C'est joli. On dirait que les carrés ont des gens dedans, maintenant."),
        P("Ils en ont. C'est pour ça qu'on les numérote.")
      ] },
      { t: "Lui donner les vingt noms principaux. Le reste attendra les prisonniers.", tag: "L'essentiel", effets: { colonie: 1 }, suite: [
        N("Elle lui donne vingt noms, ceux qui comptent : les gués, les fermes, les bois, les ponts. Brauer les recopie de sa petite écriture serrée, sans faute, au premier essai."),
      ] }
    ]),
    SORT("pilote"),
    SI(e => !d(e).lichtMort, [
      N("Le soir de Noël, il y a une messe dans une grange, derrière la crête, à cent mètres des alvéoles des chars. L'aumônier a posé l'autel sur deux caisses d'obus. On chante bas, pour que la chanson ne passe pas la crête."),
      ENTRE("licht", "neutre"),
      N("Licht l'attend après, assis sur la tourelle de son char, enterré jusqu'à la caisse dans son alvéole. Cent vingt-deux traits à la craie, un par jour sans essence ; il a dû commencer une deuxième rangée. Il a trouvé du chocolat, une demi-tablette, Dieu sait où."),
      D("licht", "neutre", "On dit que tu vas partir de l'autre côté de la Brise. Rössler choisit ses hommes. Il paraît que tu es déjà dedans."),
      D("licht", "inquiet", "Je ne peux pas venir. Un char, ça s'entend à trois kilomètres. Alors je vais rester ici, à compter mes traits."),
      CHOIX([
        { t: "Lui dire la vérité sur ce que fait un commando derrière les lignes.", tag: "La vérité", effets: { fn: e => { M(e).licht = "verite"; } }, suite: [
          A("neutre", "On marche la nuit, on dort le jour dans la neige, on regarde. Et si on se fait prendre, on ne revient pas. Personne n'échange un commando, Lili."),
          D("licht", "triste", "Tu aurais pu mentir. Un peu. C'est Noël."),
          A("neutre", "Tu m'aurais crue ?"),
          D("licht", "neutre", "Non.")
        ] },
        { t: "Lui raconter une histoire de Hambourg, comme quand il était petit.", tag: "Hambourg", effets: { fn: e => { M(e).licht = "hambourg"; } }, suite: [
          N("Elle lui raconte le Noël où leur père avait rapporté un sapin trop grand pour l'appartement, et l'avait scié par le haut, si bien que l'étoile tenait sur un moignon. Licht rit comme il riait à huit ans, la tête en arrière."),
          D("licht", "joie", "Il avait dit : « L'étoile, c'est l'esprit qui compte, pas la hauteur. » Mutti l'avait mis dehors avec le bout scié."),
        ] }
      ]),
      D("licht", "neutre", "Prends mes gants. Ceux de tankiste, fourrés. Moi, je n'irai nulle part cet hiver."),
      SORT("licht")
    ]),
    ALLER("c10md_exercice")
  ]);

  LC.scene("c10md_exercice", { acte: 43, lieu: "chantier-lignes", nomLieu: "Le secteur Sud-3, l'exercice du 4 janvier", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le 4 janvier, on répète la guerre."),
    N("La 3e compagnie tient la ligne principale. Une compagnie de la garnison joue l'ennemi : elle avance en ligne, à découvert, en criant, comme on imagine que les autres le feront. À trois cents mètres, une fusée verte. La ligne principale se vide par les boyaux, en quatre minutes, sans courir."),
    N("L'« ennemi » saute dans la tranchée vide. Les sifflets de la ligne d'arrêt lui apprennent qu'il est mort, deux fois. Puis une fusée rouge, et la contre-attaque sort des boyaux, par les côtés, là où la tranchée fait des coudes."),
    N("Des grenades à manche, en bois, qu'on lance par-dessus les traverses. Un lance-flammes, éteint, porté par un pionnier qui souffle comme un bœuf. Derrière lui, des hommes avec des pelles affûtées et des baïonnettes. Ils connaissent chaque coude de la tranchée : ils l'ont creusée."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Quatre minutes pour se replier, onze pour reprendre. Le jour venu, ils seront plus nombreux, et il fera nuit, et ils ne joueront pas. Mais la tranchée sera la même. C'est tout l'avantage que nous avons, Stein : nous savons où sont les marches."),
    SI(ostermann, [
      ENTRE("ostermann", "neutre"),
      N("Ostermann est là, à la casemate 7, servant de MG. Il boite encore, la cuisse gauche raide sous le pantalon. Il s'approche quand Karl s'en va."),
      D("ostermann", "neutre", "Leutnant. Rössler choisit vingt hommes pour la Brise. Je voudrais en être. Je vous dois une portière de camion."),
      CHOIX([
        { t: "Le recommander à Rössler. Il tire bien, et il a du cran.", tag: "Recommander", effets: { fn: e => { M(e).ostermann = true; } }, suite: [
          A("neutre", "Je dirai à Rössler que vous tirez bien. Le reste, c'est à lui."),
          N("Rössler le prend, le lendemain. Il fait marcher Ostermann vingt kilomètres avec un sac de trente kilos pour voir. Ostermann les marche. Il ne dit à personne que la cuisse lui fait mal à partir du quinzième.")
        ] },
        { t: "« Votre jambe n'ira pas jusqu'à la Brise. Restez à la casemate. »", tag: "Refuser", effets: { fn: e => { M(e).ostermann = false; } }, suite: [
          A("neutre", "Votre jambe n'ira pas jusqu'à la Brise, Ostermann. Et vous ne me devez rien. Restez à la casemate. Elle aura besoin de vous en avril."),
          D("ostermann", "neutre", "À vos ordres, Leutnant."),
          N("Il retourne à sa MG. Il ne lui en veut pas. Il lui en voudra un peu, plus tard, quand il saura ce qu'ils ont fait sans lui.")
        ] }
      ]),
      SORT("ostermann")
    ]),
    SORT("karl"),
    ALLER("c10md_brise")
  ]);

  /* ================= acte 44 : la Brise ================= */
  LC.scene("c10md_brise", { acte: 44, titre: "La Brise", lieu: "brise-hiver", nomLieu: "La rive nord de la Brise, du 14 au 17 janvier", tenue: "colonie", garde: "aucune", presents: [], pointReprise: true }, [
    N("Ils partent le 14 janvier à la nuit. Vingt hommes et Adelheid. Des blouses blanches taillées dans des draps de l'hôpital, des MP 40 et des Mauser à lunette, des couteaux, de la corde, six jours de vivres froids. Pas de feu. Pas de cigarettes."),
    ENTRE("rossler", "neutre"), ENTRE("haas", "neutre"),
    N("Rössler commande. Le Feldwebel Haas, un Bavarois carré qui parle peu, tient l'arrière. Adelheid marche en tête avec l'éclaireur, parce qu'elle sait où sont les chemins creux et où les chiens aboient."),
    N(e => "Ils passent leurs propres mines par le passage numéro trois" + (M(e).plan === "refait" ? ", balisé de piquets de fer qu'elle a plantés elle-même, à quatre pas les uns des autres." : ", en comptant les pas, l'un derrière l'autre, chacun mettant les pieds dans les traces de celui de devant.")),
    N("Le 15 à l'aube, ils sont dans les saules de la rive nord, au-dessus du gué. Trois trous dans la neige, recouverts de toile blanche. Ils y resteront quatre jours. On urine dans une boîte. On ne parle pas."),
    N("En face, Germie a bâti. Un fort de rondins sur la butte du vieux bac, une palissade, deux tours de guet. Un pont de bois de quarante mètres, presque fini, à côté du gué. Une forge qui fume jour et nuit. Et, devant le fort, une tranchée en zigzag, maladroite, trop large, sans traverses."),
    D("haas", "neutre", "(à voix basse) Ils nous copient, Herr Hauptmann. Ils ont vu nos lignes, ils creusent pareil."),
    D("rossler", "neutre", "(à voix basse) Mal. Pour l'instant. Comptez-les, Haas."),
    N("Ils comptent. Trois cents hommes au fort. Une relève tous les quatre jours, par la route de Roncel. Des chariots de fer de Varenne, couverts, que personne ne décharge devant les soldats. Une bannière verte, une rouge, et une troisième qu'Adelheid ne connaît pas : un cerf blanc sur fond bleu."),
    P("Calden. Le cerf blanc, c'est Calden. Ils sont venus jusqu'ici."),
    ALLER("c10md_alexandra")
  ]);

  LC.scene("c10md_alexandra", { acte: 44, lieu: "brise-hiver", nomLieu: "La rive nord de la Brise, le 17 janvier à midi", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("Le 17 à midi, des cavaliers arrivent par la route de Roncel. Douze. La garnison du fort sort et se range en hâte, de travers, dans la neige."),
    N(e => "Au milieu des douze, sur une jument baie qu'Adelheid connaît, une silhouette en manteau d'homme doublé de fourrure, sans chapeau, les cheveux relevés. " + (capitaine(e) ? "À côté d'elle, le capitaine, plus voûté qu'en août." : "À côté d'elle, un homme de Germie, en vert.")),
    N("Adelheid prend les jumelles de Rössler. Six cents mètres. Le visage d'Alexandra entre dans le cercle de verre, très net, avec le froid qui rougit le nez et les joues. Elle écoute le commandant du fort. Elle pose une question. Elle montre la tranchée maladroite, et fait un geste de la main : un zigzag plus serré."),
    P("Les traverses. Tous les huit mètres. Elle a compris en regardant de loin ce que Karl explique avec une canne."),
    N("Elle descend de cheval, va jusqu'au bord de l'eau, et regarde vers la rive nord. Vers les saules. Longtemps. Il n'y a rien à voir dans les saules ; Adelheid le sait, elle les a choisis pour ça. Elle regarde quand même."),
    D("haas", "neutre", "(très bas) Wer ist das ? La gamine en manteau. Tout le monde la salue comme un général. Elle est à six cents mètres. Le Mauser à lunette la prend à six cents."),
    D("rossler", "neutre", "(très bas) Personne ne tire. Nous sommes là pour regarder. Stein, qui est-ce ?"),
    CHOIX([
      { t: e => "« Alexandra von Bergmann. " + (duc(e) ? "La duchesse" : "L'héritière") + " de Vermillon. »", tag: "La nommer", effets: { colonie: 2, fn: e => { M(e).nommee = true; } }, suite: [
        A("neutre", e => "(très bas) Alexandra von Bergmann. " + (duc(e) ? "La duchesse" : "L'héritière") + " de Vermillon. C'est elle qui a fait l'entrevue de Roncel."),
        N("Rössler écrit le nom dans son carnet, avec l'heure, et le mot « commande ». Haas la regarde encore un moment dans la lunette, puis l'abaisse."),
        D("haas", "neutre", "(très bas) Das Mädchen ? Mein Gott.")
      ] },
      { t: "« Une dame de la cour. Personne d'important. »", tag: "Mentir", effets: { colonie: -2, fn: e => { M(e).nommee = false; } }, suite: [
        A("neutre", "(très bas) Une dame de la cour de Vermillon. Une cousine. Personne d'important."),
        N("Rössler note : « une dame, inspection ». Il la regarde, elle, plus longtemps qu'il ne regarde la rive d'en face. Il ne dit rien. Il le notera plus tard, ailleurs, dans un autre carnet."),
      ] }
    ]),
    N("Alexandra remonte à cheval. Les douze repartent vers Roncel au trot. Elle ne se retourne pas."),
    P("Quinze ans le 23. Je lui avais promis un livre. Celui sur les cartes marines, avec les gravures."),
    SORT("haas"), SORT("rossler"),
    ALLER("c10md_roncel")
  ]);

  LC.scene("c10md_roncel", { acte: 44, titre: "Roncel", lieu: "roncel-nuit", nomLieu: "Roncel, la nuit du 19 au 20 janvier", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("La deuxième mission vient par la radio, la nuit du 17, en trois groupes de cinq chiffres : ramener un officier supérieur ennemi. Vivant. Capable de parler."),
    ENTRE("rossler", "neutre"),
    D("rossler", "neutre", "(à voix basse) Celui qui commande le secteur de la Brise loge à Roncel. Les cavaliers de midi y sont repartis. Stein, vous connaissez Roncel."),
    A("neutre", "(à voix basse) Le moulin, la maison du meunier, l'église, et le pavillon de chasse dans les bois. Il loge chez le meunier. C'est la seule maison avec un étage et une cheminée qui tire."),
    N("Ils passent la Brise sur la glace, à deux kilomètres en aval du gué, la nuit du 19. La glace tient. Elle craque sous le poids de Haas, puis tient. Roncel est à six kilomètres."),
    N("À deux heures, ils sont à la lisière. Le village dort sous la neige. Deux sentinelles devant la maison du meunier, un brasero entre elles. Une lumière à l'étage."),
    CHOIX([
      { t: "Entrer par le bief gelé du moulin : il passe sous la maison.", tag: "Le bief", effets: { fn: e => { M(e).chemin = "bief"; } }, suite: [
        N("Le bief est gelé sur un mètre d'épaisseur. Ils rampent dessus, sous l'arche de pierre, jusqu'à la roue du moulin, prise dans la glace comme une mouche dans l'ambre. De là, une trappe mène au fournil. Elle le sait parce qu'Alexandra lui avait montré, à dix ans, en lui faisant promettre de ne pas le dire."),
        P("J'ai tenu ma promesse quatre ans et demi.")
      ] },
      { t: "Passer par le cimetière, derrière l'église, et prendre les sentinelles à revers.", tag: "Le cimetière", effets: { fn: e => { M(e).chemin = "cimetiere"; } }, suite: [
        N("Le cimetière, les tombes sous la neige, le mur bas. Ils passent un par un, courbés, entre les croix de bois. À vingt mètres des sentinelles, ils attendent que le brasero baisse."),
      ] }
    ]),
    N("Il faut faire taire les sentinelles. Haas et Adelheid sont les plus près."),
    CHOIX([
      { t: "Au couteau, avec Haas. Les deux en même temps.", tag: "Le couteau", defaut: true, effets: { colonie: 1, fn: e => { M(e).sentinelle = "couteau"; } }, suite: [
        EFFET("coup"), EFFET("sang"),
        N("La main sur la bouche, la lame sous l'oreille, comme on le lui a appris à l'école des cadettes et comme elle ne l'avait jamais fait. Il est plus grand qu'elle. Il se débat moins longtemps qu'elle ne le croyait. À côté, Haas a déjà fini et retient l'autre corps pour qu'il ne tombe pas sur le brasero."),
        P("Il sentait l'ail et la fumée. Il avait une médaille de saint Christophe. Je l'ai sentie sous ma main.")
      ] },
      { t: "Assommer, bâillonner, ligoter. Ça prend plus longtemps.", tag: "Assommer", effets: { fn: e => { M(e).sentinelle = "assommer"; } }, suite: [
        EFFET("coup"),
        N("Le premier tombe au coup de crosse. Le second se retourne, ouvre la bouche, et Haas lui enfonce son bonnet dedans avant qu'un son en sorte. Ils les ligotent dans la neige avec des bandes de toile."),
        N("Ça prend trois minutes au lieu de vingt secondes. Le chien du meunier aboie deux fois, dans l'étable, puis se tait."),
      ] }
    ], { minuteur: 8 }),
    ALLER("c10md_moreuil")
  ]);

  LC.scene("c10md_moreuil", { acte: 44, lieu: "roncel-nuit", nomLieu: "La maison du meunier, l'étage", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("L'escalier de bois. Haas devant, Adelheid derrière, Rössler en bas avec la porte. La lumière filtre sous la porte de la chambre."),
    ENTRE("baronGermie", "neutre"),
    N("Gaspard de Moreuil écrit une lettre, en chemise, une couverture sur les épaules, à la lueur de trois bougies. Un homme de cinquante ans, les cheveux gris coupés court, une bague à chaque main. Il lève les yeux vers la porte quand elle s'ouvre. Il ne crie pas. Il pose sa plume."),
    D("baronGermie", "neutre", "Ah. Les Allemands. On m'avait dit que vous ne sortiez plus de vos trous."),
    N("Dans un coin de la chambre, sur une paillasse, un garçon de douze ans se redresse, les yeux grands ouverts. Le page. Il a vu les blouses blanches et les armes. Il ouvre la bouche."),
    CHOIX([
      { t: "Se jeter sur le garçon, lui couvrir la bouche, le bâillonner et l'attacher à la paillasse.", tag: "Le bâillonner", defaut: true, effets: { fn: e => { M(e).page = "attache"; } }, suite: [
        N("Elle est sur lui avant le son. Il mord. Elle ne lâche pas. Un bâillon, une corde, la couverture sur lui. Il pleure sans bruit, les yeux sur son maître."),
        D("baronGermie", "neutre", "Ne lui faites pas de mal. Il s'appelle Mathieu. Je suis son parrain."),
        A("neutre", "Alors venez sans faire de bruit, et on le trouvera demain matin attaché, mais en vie.")
      ] },
      { t: "L'emmener aussi. Un enfant seul donnera l'alerte dans dix minutes.", tag: "L'emmener", effets: { colonie: 1, fn: e => { M(e).page = "emmene"; } }, suite: [
        N("Haas le prend sous le bras comme un sac. Le garçon se débat, puis cesse, parce que Moreuil lui dit de cesser."),
        D("baronGermie", "colereFroide", "Vous enlevez les enfants, maintenant ?"),
        A("neutre", "On vous le rendra à l'échange. Il ne lui arrivera rien. Il marchera à côté de vous.")
      ] }
    ], { minuteur: 6 }),
    N("Moreuil s'habille lui-même, lentement, sans qu'on le lui demande. Bottes, pourpoint, manteau. Il ne prend pas son épée ; il la regarde, puis la laisse sur la chaise."),
    D("baronGermie", "neutre", "Je vous suivrai. Je n'ai pas envie de mourir dans une chemise de nuit, chez un meunier."),
    SORT("baronGermie"),
    ALLER("c10md_glace")
  ]);

  LC.scene("c10md_glace", { acte: 44, lieu: "brise-hiver", nomLieu: "La Brise gelée, l'aube du 20 janvier", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N(e => M(e).page === "attache" ? "Le garçon se libère une heure plus tard. À quatre heures, la cloche de l'église de Roncel sonne. À quatre heures et demie, il y a des torches sur toute la route du gué." : "À quatre heures, une sentinelle de la relève trouve les deux hommes devant la maison. La cloche de l'église de Roncel sonne. À quatre heures et demie, il y a des torches sur toute la route du gué."),
    N("Ils ont deux kilomètres d'avance, six kilomètres à faire, et un prisonnier de cinquante ans qui marche à son pas et pas plus vite."),
    EFFET("alarme"),
    N("À l'aube, la Brise, au confluent du ru du Moine, là où ils l'ont passée à l'aller. La glace grise, deux cents mètres de large à cet endroit. Derrière eux, des chevaux, des chiens, des cris. Sur l'autre rive, les saules, et derrière les saules leurs propres lignes, à trois kilomètres."),
    SI(e => M(e).ostermann, [
      N("Au milieu de la rivière, la cuisse d'Ostermann lâche. Il tombe à genoux sur la glace, se relève, retombe. Il ne dit rien. Il essaie de ramper."),
    ]),
    N("Les cavaliers sortent du bois, sur la rive sud. Une vingtaine, et des archers à pied derrière eux. Les premières flèches tombent sur la glace, longues, noires, et rebondissent."),
    CHOIX([
      { t: "Rester en arrière avec Haas et deux MP pour tenir la rive le temps que les autres passent.", tag: "Couvrir", defaut: true, effets: { colonie: 2, fn: et(perte(1), e => { M(e).glace = "couvrir"; }) }, suite: [
        EFFET("tir"),
        N("Ils se couchent sur la glace, derrière le seul abri qu'il y ait : le corps d'un saule tombé dans la rivière, pris dans les glaces. Deux MP 40, une rafale courte chacun, puis une autre. Les chevaux ne veulent pas aller sur la glace. Les cavaliers mettent pied à terre."),
        N(e => M(e).ostermann ? "Derrière elle, Rössler et un autre portent Ostermann par les épaules. Moreuil marche seul, sans qu'on le tienne, vers les saules allemands, comme un homme qui va à la messe." : "Derrière elle, Rössler fait passer Moreuil, qui marche seul, sans qu'on le tienne, vers les saules allemands, comme un homme qui va à la messe."),
        EFFET("sang"),
        N("Une flèche prend le Gefreiter Pohl dans le cou, à trois mètres d'elle. Il s'assied sur la glace et ne se relève plus. Ils le laissent. Il n'y a pas de manière de le prendre."),
      ] },
      { t: "Courir, tous, et appeler l'artillerie sur la rive sud : carré Q-44.", tag: "Le Q-44", effets: { colonie: 1, fn: e => { M(e).glace = "artillerie"; } }, suite: [
        A("neutre", "Funker ! Q-44, Sperrfeuer, sofort !"),
        N("Le radio crie le numéro dans son micro en courant. Il n'y a rien à calculer. Quarante secondes plus tard, le ciel siffle."),
        EFFET("secousse"),
        N("Les obus de 10,5 tombent sur la rive sud, au bord du bois, exactement dans le carré. Exactement. La neige devient noire. Les chevaux hurlent. Les flèches cessent."),
        N(e => (M(e).noms ? "Q-44. Le confluent du ru du Moine. Elle a écrit le nom sur la photo de Brauer la nuit du 23 décembre. " : "") + "Ils passent tous, " + (M(e).ostermann ? "Ostermann porté par Haas, " : "") + "Moreuil au milieu, qui se retourne une fois vers le bois qui brûle et fait le signe de croix."),
        P(e => M(e).page === "emmene" ? "Sur la rive sud, il y avait les cavaliers, et les archers à pied. Des hommes de Roncel, sans doute. Le meunier, peut-être. Je ne le saurai jamais." : "Sur la rive sud, il y avait les cavaliers. Et les archers à pied. Et peut-être le garçon de Roncel, parti avec eux pour retrouver son parrain. Je ne le saurai jamais.")
      ] }
    ], { minuteur: 8 }),
    N("Ils repassent leurs mines par le passage numéro trois à huit heures du matin. Les sentinelles de la casemate 7 les comptent."),
    N(e => "Vingt et un partis, " + (21 - (M(e).pertes || 0)) + " revenus, un prisonnier" + (M(e).page === "emmene" ? ", et un garçon de douze ans qui n'a pas pleuré une seule fois." : ".")),
    ALLER("c10md_interrogatoire")
  ]);

  /* ================= acte 45 : les nouvelles ================= */
  LC.scene("c10md_interrogatoire", { acte: 45, titre: "La Coalition", lieu: "geole", nomLieu: "La cave du Gouvernement, le 21 janvier", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("La cave du Gouvernement. Une table, deux chaises, une lampe, et un poêle qu'on a allumé pour que le prisonnier ne meure pas de froid avant d'avoir parlé."),
    ENTRE("baronGermie", "neutre"), ENTRE("karl", "neutre"),
    N("Karl interroge en allemand, et Adelheid traduit. Karl parle la langue du pays ; il ne la parle pas à un prisonnier. Il veut que chaque question arrive deux fois, et que l'homme ait le temps d'avoir peur entre les deux. Mais c'est elle que Moreuil regarde."),
    D("baronGermie", "neutre", "Je connais votre nom, mademoiselle. Stein. La préceptrice. On parle beaucoup de vous, à Varenne. Pas en bien. Pas tout à fait en mal non plus."),
    D("karl", "neutre", "Dites-lui que je veux savoir combien ils sont, où ils sont, et quand ils viennent. Et dites-lui qu'il n'y aura pas d'échange s'il ne me le dit pas."),
    CHOIX([
      { t: "Lui servir du vin, lui parler de Varenne, le laisser se vanter.", tag: "Le vin", effets: { colonie: 2, fn: e => { M(e).methode = "vin"; } }, suite: [
        N("Elle fait monter une bouteille de vin de Trières et deux verres. Karl lève les yeux au ciel et s'adosse au mur. Elle parle à Moreuil de Varenne, de la cathédrale, de ses moulins. Il répond. Au deuxième verre, il répond aux questions qu'elle ne pose pas."),
        D("karl", "rireMoqueur", "Bon. La fable du corbeau et du renard, en version cave. Continuez.")
      ] },
      { t: "Traduire Karl mot pour mot, sans adoucir.", tag: "Mot pour mot", effets: { colonie: 1, fn: e => { M(e).methode = "karl"; } }, suite: [
        A("neutre", "L'Oberleutnant veut savoir combien vous êtes, où, et quand. Pas de réponse, pas d'échange. Vous resterez dans cette cave jusqu'à la fin de la guerre."),
        D("baronGermie", "neutre", "La fin de la guerre. Votre Oberleutnant est optimiste. Bien. Je vais vous dire ce que tout le monde sait déjà à Varenne. Ça ne vous servira pas."),
      ] }
    ]),
    D("baronGermie", "neutre", "Le roi a réuni une diète à Varenne, à la Saint-Martin. Tous ceux qui ont peur de vous. Calden, qui a envoyé quatre mille hommes et en promet huit. Ostrelle, mille lances. Le duc d'Aumont, ses archers. Le prince de Valdris est venu sans principauté, avec ses exilés, et promet des hommes que vous tenez dans vos camps. Romen n'a envoyé personne. Romen ne vient jamais aux fêtes des autres."),
    D("baronGermie", "neutre", e => "Au printemps, nous serons soixante-dix mille. " + (M(e).methode === "vin" ? "Peut-être quatre-vingt. Les forges de Varenne font maintenant quarante fusils par semaine, à votre façon, et on a fait venir des forgerons jusque d'Ostrelle. Il y en a même un qui a appris à rayer un canon. " : "Les forges font des fusils à votre façon. ") + "On appelle ça la Coalition. Le mot vient d'elle."),
    N("Karl a compris le mot. Il n'a pas besoin de traduction pour « elle »."),
    D("baronGermie", "neutre", e => (duc(e) ? "La petite duchesse." : "La petite héritière.") + " Elle a parlé devant la diète, la deuxième journée. Debout, sur la marche du trône, parce qu'elle n'avait pas de siège. Elle a dit : « Ils ne partiront pas parce qu'on le leur demande. Ils partiront quand ils auront compté leurs morts et qu'ils trouveront que c'est trop. » Le roi de Calden a pleuré. Il pleure facilement, mais tout de même."),
    D("baronGermie", "neutre", e => (duc(e) ? "Elle commande elle-même les troupes de Vermillon" : "Son père lui a laissé le commandement des troupes de Vermillon") + ", et Ferrand lui a donné deux bannières de Germie. À quinze ans. Mes chevaliers ont protesté. Ils ont cessé quand ils l'ont vue faire creuser à la Brise."),
    D("baronGermie", "neutre", "Le 23, pour ses quinze ans, le roi donne un bal à Varenne. Elle n'y dansera pas. Elle ne danse jamais, m'a-t-on dit. On dit qu'on lui a appris autre chose à la place."),
    N("Il se tourne vers Adelheid. Il a fini son vin, ou il n'en a pas eu."),
    D("baronGermie", "neutre", "Elle m'a parlé de vous, le 17, à la Brise. Elle m'a demandé si on vous avait vue, sur leurs lignes. J'ai dit que non. Elle a dit : « Elle y est. Elle construit. C'est elle qui leur a dit où étaient les chemins creux. »"),
    D("baronGermie", "neutre", "Elle avait raison, n'est-ce pas ?"),
    CHOIX([
      { t: "Ne pas répondre. Traduire la suite pour Karl.", tag: "Se taire", effets: { colonie: 1 }, suite: [
        N("Elle ne répond pas. Elle traduit pour Karl les effectifs de Calden, les lances d'Ostrelle, les forges. Pas la dernière phrase. Karl ne demande pas."),
      ] },
      { t: "« Oui. C'est moi qui lui ai appris à regarder les gens. »", tag: "Oui", effets: {}, suite: [
        A("neutre", "Oui. Elle a souvent raison sur moi. C'est moi qui lui ai appris à regarder les gens."),
        D("baronGermie", "neutre", "Alors vous êtes deux à vous connaître trop bien. Ça finit mal, d'habitude. Dans les chansons, au moins."),
      ] }
    ]),
    SORT("karl"), SORT("baronGermie"),
    ALLER("c10md_fin")
  ]);

  LC.scene("c10md_fin", { acte: 45, lieu: "trieres-ligne", nomLieu: "La casemate 7, la nuit du 23 janvier", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Le Gouverneur lit le rapport de Rössler et la transcription de l'interrogatoire dans la nuit du 22. Le matin, il fait planter de nouvelles épingles sur la carte de la salle des cartes. Vertes, bleues, une blanche pour Calden. Il en faut une boîte entière."),
    N("Le 23, en fin de journée, il fait le tour des casemates du secteur Sud-3, sa flasque à la main. À la 7, il s'arrête."),
    ENTRE("gouverneur", "joie"),
    D("gouverneur", "joie", "Soixante-dix mille, Stein. Peut-être quatre-vingt. Ils viendront au printemps, quand les routes sècheront. Tant mieux. J'ai construit pour eux. Ce serait vexant qu'ils ne viennent pas."),
    D("gouverneur", "neutre", e => M(e).nommee ? "Rössler me dit que vous avez nommé la petite à la Brise, sans qu'on vous le demande deux fois. Bien. Je mets son nom sur la carte. Une épingle noire. La seule." : "Rössler me dit qu'il y avait « une dame » à la Brise. Moreuil, lui, dit que c'était " + (duc(e) ? "la duchesse" : "l'héritière") + " de Vermillon en personne. Je fais confiance à Rössler pour compter les hommes, et à Moreuil pour reconnaître les dames. Ne me mentez plus, Stein. Pas sur elle."),
    D("gouverneur", "neutre", "Repos. Vous repartez en février. Il y a d'autres messieurs dans d'autres moulins."),
    SORT("gouverneur"),
    N("La nuit, elle est de garde à la casemate 7. Le béton a pris. Il est gris, lisse, froid comme l'eau. Par l'embrasure de gauche, on voit le passage numéro trois, et au-delà, dans la nuit, la neige qui descend vers la Brise."),
    SI(e => M(e).ostermann === false, [N(e => "Ostermann est à la MG, à côté d'elle. Il ne pose pas de questions sur la Brise. " + (M(e).glace === "couvrir" ? "Il a entendu, pour Pohl. " : "Il a entendu, pour le Q-44. ") + "Il nettoie le mécanisme de la MG deux fois, alors qu'il était propre.")]),
    P("À Varenne, ce soir, il y a un bal. Des musiciens, des bougies par centaines, des ducs qui comptent leurs lances en buvant. Une fille de quinze ans qui ne danse pas, debout près d'une fenêtre, dans une robe qu'on a refaite trois fois depuis l'été."),
    P("Je lui avais promis un livre. Celui sur les cartes marines."),
    N("Elle écrit à son père, sur ses genoux, à la lueur de la lampe de la casemate. La lettre partira au printemps, à la prochaine ouverture du portail, avec quatre mois de retard. Elle écrit quand même, parce que c'est ce qu'on fait."),
    V("La lettre au père", "« Papa. Il fait froid, mais nous avons des poêles. Lili va bien, il a trouvé du chocolat à Noël. Je construis des choses solides, en béton. Tu dirais que c'est bien fait. Je pense souvent à la maison. Ne t'inquiète pas. Adel. »"),
    P("Rien de faux. Rien de vrai non plus. Il a l'habitude."),
    EFFETS({ drapeaux: { fin10: "lignes" } }),
    FIN()
  ]);
})();
