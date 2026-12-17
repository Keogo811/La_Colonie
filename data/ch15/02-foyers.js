/* Chapitre XV — acte 74 : les foyers. Le registre de la Colonie à Vermillon, le conseil, Clovis, le déserteur du pont,
   puis le rassemblement de l'armée des pays protégés à Trières, le 20 avril. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, et, lichtLa, lie } = LC.c13;
  const { ducLa, capLa, lichtIci, lichtEcole, ludoLa, hallerLa } = LC.c14;
  const { rd, K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, vermhenH, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;

  LC.scene("c15r_foyers", { acte: 74, titre: "Les Foyers", lieu: "salle-conseil", nomLieu: "Vermillon, le 8 avril", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le fonctionnaire de la Colonie arrive à Vermillon le 8 avril, dans une voiture noire suivie d'un camion. Il s'appelle Dorsch. Il a quarante ans, des lunettes rondes, une serviette de cuir et trois commis. Le camion contient six armoires métalliques, une machine à écrire, des tampons, et douze mille fiches cartonnées, vierges, de couleur saumon."),
    N("Il demande une pièce au rez-de-chaussée, avec une porte qui ferme à clé. On lui donne l'ancienne salle des gardes. À midi, les armoires sont en place. À deux heures, les commis commencent à recopier le recensement de l'an dernier sur les fiches : un homme par fiche, et au dos, les noms de sa femme, de ses enfants, de ses parents, et l'adresse."),
    N("Le conseil se réunit à quatre heures, dans la salle du conseil, sans lui. Il n'a pas demandé à y assister. Il a demandé le procès-verbal."),
    ENTRE("alexandra", "neutre"),
    ENTRE("tresorier", "neutre"),
    D("tresorier", "neutre", e => "Les troupes de métier de " + pays(e) + " : " + nb(vermhenH(e)) + " hommes, en comptant les gardes des châteaux, les sergents des baillis et les compagnies soldées. Il faudra les nourrir jusqu'à Trières, et la Colonie les nourrira ensuite. Ce qui m'inquiète, ce sont les chevaux. Mille six cents. Il n'en restera pas assez pour les labours d'automne."),
    D("tresorier", "neutre", "Et la moisson se fera sans les hommes. Les femmes l'ont déjà fait. L'an dernier, pendant la guerre contre Germie, elles ont rentré quatre-vingt-dix pour cent du blé. Elles le referont. Mais on ne fera pas les deux années de suite sans le payer quelque part."),
    SI(capLa, [
      ENTRE("capitaine", "neutre"),
      D("capitaine", "neutre", "Les ordres disent tous les hommes de métier. Je suis un homme de métier depuis quarante-quatre ans. Je viens."),
      D("alexandra", "neutre", "Capitaine, vous avez soixante et un ans."),
      D("capitaine", "neutre", e => "Votre grand-père en avait soixante-quatre quand il a poursuivi les Targaiens jusque dans leurs montagnes. Il y a laissé deux fils. J'y étais, j'avais dix-neuf ans, j'y ai perdu un doigt et deux amis. Je connais leurs pistes, " + maj(e) + ". Vous n'aurez personne d'autre qui les connaisse.")
    ]),
    SI(ducLa, [
      ENTRE("duc", "fatigue"),
      D("duc", "fatigue", "Mon père est allé chez les Targaiens avec tout ce qu'il avait. Il est revenu avec la moitié, et sans mes deux frères aînés. C'est comme ça que je suis devenu duc. Je ne l'ai jamais oublié, et lui non plus : il ne m'a plus jamais regardé tout à fait en face."),
      D("duc", "fatigue", "Je ne te dis pas de ne pas y aller. Tu n'as pas le choix, et moi non plus. Je te dis de compter tes morts toi-même. Ne laisse pas les Allemands les compter pour toi."),
      SORT("duc")
    ]),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Le groupement Sud. Quatre-vingt-onze hommes de la colonne de l'an dernier, une compagnie de Trières, cent quarante hommes, deux batteries, huit pièces. Le char. Deux camions-citernes et dix-neuf camions. C'est ce qu'on avait pour défendre un gisement. On va s'en servir pour envahir un empire."),
    D("karl", "neutre", "Les Targaiens n'ont pas d'artillerie, pas de fusils, et ils sont meilleurs cavaliers que n'importe qui sur ce continent. Ils ne tiennent jamais une position. Ils frappent, ils partent, ils reviennent. Contre ça, il faut des yeux, pas du courage."),
    SI(ludoLa, [ENTRE("ludovic", "neutre"), D("ludovic", "neutre", "Mon lieutenant, les hommes demandent s'il y aura du courrier dans le sud. Ma femme a eu un garçon en mars. Je ne l'ai pas vu."), D("karl", "neutre", "Il y aura du courrier. Il arrivera en retard, comme toujours. Tu le verras à Noël."), SORT("ludovic")]),
    N("Le conseil dure deux heures et demie. On parle de chevaux, de fourrage, de semences, de chaussures. À la fin, le trésorier lit le procès-verbal à voix haute pour le fonctionnaire. Adelheid voit Alexandra écrire quelque chose sur une feuille à part, en tout petit, et la plier en quatre."),
    SORT("tresorier"), SI(capLa, [SORT("capitaine")]), SORT("karl"),
    ALLER("c15r_clovis")
  ]);

  LC.scene("c15r_clovis", { acte: 74, lieu: "cuisine", nomLieu: "La cuisine, le soir du 8 avril", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le soir, dans la cuisine, la nourrice a mis des pommes de terre à cuire sous la cendre pour ceux qui reviennent tard. Clovis est assis sur le coffre à bois, les coudes sur les genoux. Il aura seize ans cet été. Il a grandi de dix centimètres en un an et ses manches s'arrêtent au-dessus des poignets."),
    ENTRE("clovis", "neutre"),
    ENTRE("nourrice", "severe"),
    D("clovis", "neutre", e => "Je ne suis pas un homme de métier. Je sais. Ils ne me prendront pas. Mais elle aura besoin d'estafettes, " + appel(e) + ". Quelqu'un qui monte bien, qui connaît le pays, qui parle l'allemand et la langue d'ici. Il n'y en a pas cinquante. Il y a moi."),
    D("nourrice", "severe", "Il y a toi, et il y a ta mère, qui en mourra si tu pars. Elle a déjà perdu un mari à moitié et une fille tout à fait, à ce qu'elle dit."),
    D("clovis", "neutre", "Ma sœur n'est pas perdue. Elle est reine. Ou duchesse. Elle est quelque chose, en tout cas, et moi je suis son frère qui reste à la cuisine."),
    SI(e => (d(e).c14 || {}).clovis === "avec", [D("clovis", "neutre", "Au col, l'hiver dernier, j'étais utile. Tu l'as dit toi-même. Tu l'as écrit dans ton rapport, j'ai vu le brouillon.")]),
    P("Une estafette à cheval, entre deux colonnes, dans un pays où les cavaliers targaiens coupent les routes. Un garçon de quinze ans qui monte mieux que la moitié des chevaliers d'Alexandra. Il a raison sur tout, et c'est bien le problème."),
    CHOIX([
      { t: "Le prendre comme estafette auprès d'Alexandra. Il restera dans son état-major, pas en première ligne.", tag: "Estafette", effets: { alexandra: 1, fn: e => { K(e).clovis = "estafette"; } }, suite: [
        A("neutre", "Tu seras l'estafette de ta sœur. Tu restes avec son état-major, tu portes ce qu'on te donne, et tu reviens. Tu ne te bats pas. Si je te vois avec une épée à la main, je te renvoie à Vermillon dans un camion, attaché."),
        D("clovis", "neutre", "Oui."),
        D("nourrice", "severe", "C'est vous qui irez le dire à sa mère."),
        A("neutre", "Oui."),
        N("La duchesse mère ne crie pas. Elle écoute Adelheid jusqu'au bout, debout, dans le couloir de ses appartements, puis elle lui ferme la porte au nez, doucement, sans la claquer. Le lendemain, elle fait faire à Clovis une veste de cuir doublée, à ses frais, par le sellier du bourg.")
      ] },
      { t: "Le garder à Vermillon. Il aidera le fonctionnaire au registre : il parle les deux langues, et quelqu'un d'ici doit voir ce qu'on y écrit.", tag: "Le registre", effets: { fn: e => { K(e).clovis = "registre"; } }, suite: [
        A("neutre", "Tu restes. Pas à la cuisine : dans la salle des gardes, avec Dorsch. Il ne parle pas la langue d'ici. Ses commis non plus. Quelqu'un doit lire ce qu'ils écrivent sur ces fiches, et quelqu'un doit savoir qui est sur quelle fiche. Ta sœur aura besoin de le savoir."),
        D("clovis", "neutre", "Tu veux que j'espionne un Allemand."),
        A("neutre", "Je veux que tu saches compter les foyers de ton pays. L'espionnage, c'est autre chose."),
        N("Clovis ne répond pas. Il prend une pomme de terre dans la cendre, la fait sauter d'une main dans l'autre, et la mange sans la peler. La nourrice le regarde faire avec l'air de quelqu'un qui a gagné quelque chose et qui n'est pas sûre de quoi.")
      ] }
    ]),
    SORT("clovis"), SORT("nourrice"),
    ALLER("c15r_pont")
  ]);

  LC.scene("c15r_pont", { acte: 74, lieu: "riviere-nuit", nomLieu: "Le pont du moulin, la nuit du 14 avril", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Le 14 avril, à deux heures du matin, une patrouille de Feldgendarmerie arrête une charrette sur le pont du moulin. Dans la charrette, sous des sacs de son : une femme, deux enfants de six et neuf ans, une vieille femme, un coffre. Devant, sur le banc, un homme en civil qui a gardé ses bottes de sergent."),
    N("Il s'appelle Gautier Mercœur. Sergent de la garde de Malbec, douze ans de service. Il allait vers le nord, vers la frontière de Romen, par le chemin des bûcherons. Il a une lettre de recommandation pour un capitaine de Romen, écrite par un cousin, et vingt sous d'or cousus dans sa ceinture."),
    N("On réveille Adelheid à deux heures et demie. On réveille Alexandra à trois heures. Les ordres de la Direktorin sont imprimés, affichés à la porte de chaque mairie depuis le 10 : un homme de métier qui refuse de rejoindre son unité est un homme qui n'est pas sûr. Un homme qui n'est pas sûr est fusillé, ou envoyé au bataillon de travail, au choix du souverain. La famille reste au registre."),
    ENTRE("deserteur", "neutre"),
    ENTRE("alexandra", "neutre"),
    D("deserteur", "neutre", e => maj(e) + ", j'ai fait la guerre contre Germie. J'étais au pré. J'ai vu ce que les chars font aux chevaux, et j'ai vu ce que les Allemands font des prisonniers. Ce n'est pas la mort qui me fait peur. Je ne veux pas mourir pour qu'un Allemand prenne mon champ."),
    D("deserteur", "neutre", "Le fonctionnaire a mon nom, ma femme, mes enfants, ma mère, sur une fiche rose. Si je pars avec eux, il n'a plus personne à tenir. C'est tout ce que j'ai pensé."),
    N("Le Feldgendarme qui commande la patrouille a rédigé son rapport sur le capot du camion, à la lampe. Il attend, le rapport à la main. Il a le temps. Dorsch aussi est là, en manteau sur son pyjama. Il a apporté la fiche de Mercœur."),
    D("alexandra", "neutre", e => appel(e) + "."),
    P("Elle ne me demande pas quoi faire. Elle veut que je le dise à voix haute, devant le Feldgendarme, pour qu'il y ait deux noms dans le rapport."),
    CHOIX([
      { t: "« La règle. Les autres la liront demain matin sur la porte de la mairie. »", tag: "La règle", effets: { traits: { discipline: 0.5 }, fn: et(m(1), r(-1), e => { K(e).deserteur = "fusille"; }) }, suite: [
        A("neutre", "La règle. Les ordres sont affichés depuis quatre jours. Si on le relâche, il y en aura cinquante sur ce pont la semaine prochaine, et ceux-là, on ne les rattrapera pas tous."),
        N("Alexandra hoche la tête. Elle signe le rapport du Feldgendarme sur le capot du camion, en appuyant fort parce que le métal est froid et que l'encre accroche mal. Mercœur ne dit rien. Sa femme dit quelque chose, très vite, que personne ne comprend, et la vieille femme la fait taire en lui prenant le bras."),
        N("Il est fusillé à six heures, contre le mur du moulin, par quatre Feldgendarmen. Alexandra est présente. Adelheid aussi. La famille est ramenée chez elle, à Malbec, en charrette, par le même chemin. Le lendemain, Dorsch ajoute une mention au crayon sur la fiche rose : un mot allemand, et la date."),
        EFFET("tir"),
        EFFETS({ fn: e => { K(e).morts.push("Gautier Mercœur, sergent de Malbec"); } }),
        N("Le 20 avril, la garde de Malbec rejoint Trières au complet. Cent douze hommes. Personne ne manque.")
      ] },
      { t: "« Le premier rang. Il marchera en tête de l'avant-garde, et sa famille reste au registre. Il aura la guerre qu'il voulait éviter. »", tag: "Le premier rang", effets: { fn: et(r(1), e => { K(e).deserteur = "premierRang"; }) }, suite: [
        A("neutre", "Il est sergent. Il a fait le pré, il sait se battre. Mettez-le en tête de l'avant-garde, à pied, devant les autres. Sa famille reste au registre. S'il recommence, il n'y aura plus de discussion, et il le sait."),
        N("Le Feldgendarme regarde Dorsch. Dorsch regarde la fiche, puis le règlement, qu'il connaît par cœur. Le choix du souverain, dit le règlement. Il n'y a pas de catégorie « premier rang ». Il n'y en a pas non plus qui l'interdise. Il écrit quelque chose au crayon, en allemand, en petits caractères."),
        D("alexandra", "neutre", "Sergent Mercœur. Vous marcherez devant moi jusqu'à ce que je vous dise d'arrêter. Pas une fois je ne me retournerai pour voir si vous êtes là."),
        D("deserteur", "neutre", e => "Oui, " + maj(e) + "."),
        N("Il remonte sur le banc de la charrette pour ramener sa famille à Malbec. Il n'a pas de quoi pleurer et il ne pleure pas. Le Feldgendarme lui rend ses vingt sous d'or. Il ne sait pas quoi en faire d'autre.")
      ] },
      { t: "Laisser Alexandra le gracier. Le règlement dit « au choix du souverain » : c'est son choix, pas le tien.", tag: "La grâce", effets: { alexandra: 2, fn: et(r(2), m(-1), e => { K(e).deserteur = "grace"; }) }, suite: [
        A("neutre", e => "Le règlement dit : au choix du souverain. Ce n'est pas mon choix, " + maj(e) + "."),
        N("Alexandra la regarde comme si elle venait de lui tendre une arme chargée par le mauvais bout. Puis elle se tourne vers Mercœur."),
        D("alexandra", "neutre", "Vous rejoindrez Trières le 20 avec la garde de Malbec, sergent. Vous n'avez rien fait cette nuit. Il n'y a pas eu de charrette. Je n'ai rien signé."),
        N("Le Feldgendarme range son rapport dans sa poche de poitrine sans le déchirer. Dorsch remonte se coucher. Le lendemain matin, il y a un télégramme pour Trières, de trois lignes. Personne au château ne le lit, sauf Clovis, qui ne le dit à personne."),
        SI(clovisVa, [N("Clovis est parti avec l'état-major d'Alexandra trois jours plus tard. Le télégramme, il l'a lu avant. Il le dira à Adelheid en mai, au bord d'une route, dans les montagnes.")]),
        N("La garde de Malbec arrive à Trières le 20 avril avec cent douze hommes. Dans les jours qui suivent, quatre autres sergents de pays différents disparaissent de leur compagnie. On n'en rattrape qu'un.")
      ] }
    ]),
    SORT("deserteur"), SORT("alexandra"),
    ALLER("c15r_armee")
  ]);

  LC.scene("c15r_armee", { acte: 74, lieu: "cour-defile", nomLieu: "Le champ de manœuvre de Trières, le 20 avril", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Ils arrivent pendant trois jours. Le 18, les Caldenais, onze mille, en bon ordre, sous leurs officiers allemands, avec des fusils, parce que le gouverneur de Calden les a déjà fait passer aux bataillons d'Argoos pour moitié. Le 19, les seigneuries de l'est, en désordre, avec leurs bannières, leurs pages, leurs cuisiniers et une truie que personne n'avoue avoir amenée."),
    N("Le 20, les Ostrellois. Neuf cents lances, quatre mille cinq cents hommes avec les valets d'armes et les archers, et deux cents de plus, parce que les cousins du régent ont envoyé les leurs."),
    SI(e => K(e).margrave === "alexandra", [N("Le régent est à leur tête, avec ses trois fils. Il descend de cheval devant Alexandra, met un genou dans la boue, et se relève avant qu'elle ait pu lui dire de se relever. « Une fois par semaine », dit-il. C'est tout.")]),
    SI(e => K(e).margrave === "fusille", [N("Ils sont commandés par le fils aîné du régent, qui a vingt-deux ans et qui ne regarde pas Alexandra. Ses deux frères marchent derrière lui. Ils portent tous les trois un brassard noir.")]),
    N(e => "Le soir du 20, on compte. Trente mille quatre cents hommes. Ceux de " + pays(e) + ", " + nb(vermhenH(e)) + ", attendent déjà sur la route du sud. Onze langues, si on compte les patois des montagnes comme des langues. Quatre mille chevaux. Trois cents bannières. Pas une carte d'état-major qui soit la même que celle du voisin."),
    ENTRE("alexandra", "neutre"),
    N(e => "Le lendemain, Alexandra passe l'armée en revue, à cheval, avec Adelheid derrière elle et son état-major : " + (capLa(e) ? "le capitaine" : "le sergent") + " de sa garde, deux secrétaires, quatre officiers de liaison allemands prêtés par la Colonie, et ses estafettes."),
    SI(clovisVa, [ENTRE("clovis", "neutre"), N("Clovis monte une jument grise, avec la veste de cuir de sa mère. Il a l'air d'avoir quatorze ans. Il le sait, et il se tient très droit pour compenser.")]),
    N("Les Caldenais présentent les armes à l'allemande. Les seigneuries de l'est lèvent leurs bannières. Les Ostrellois ne font rien du tout. Devant la troisième compagnie de la Haute-Valdris, un chevalier sort du rang, retire son gantelet et crache dans la boue, entre les sabots du cheval d'Alexandra."),
    D("chevalier", "neutre", e => "On ne salue pas " + chienne + "."),
    N("Il le dit assez fort pour que deux compagnies l'entendent. Les Allemands de liaison regardent Adelheid. Les deux compagnies regardent Alexandra."),
    CHOIX([
      { t: "Le faire arrêter et fouetter devant sa compagnie, sur-le-champ.", tag: "Le fouet", effets: { traits: { discipline: 0.5 }, fn: et(r(1), e => { K(e).crachat = "fouet"; }) }, suite: [
        D("alexandra", "neutre", "Vingt coups. Ici. Par ses propres sergents. Ensuite il reprendra sa place dans le rang, et il saluera."),
        N("Les sergents hésitent. L'officier de liaison allemand pose la main sur son étui. Ils n'hésitent plus. Le chevalier ne crie pas jusqu'au quatorzième coup. Après le vingtième, on le remet debout et on le pousse vers le rang. Il salue, en tremblant de la main."),
        SI(e => e.traits.discipline >= 13, [N("La troisième compagnie salue avec lui. Puis la quatrième. Le reste de la revue se passe sans un bruit, sauf celui des chevaux.")], [N("La troisième compagnie salue, en retard. Ce soir-là, dans le camp de la Haute-Valdris, on chante une chanson qui ne s'adresse à personne en particulier, avec un refrain qui aboie.")])
      ] },
      { t: "Lui répondre, assez fort pour les deux compagnies.", tag: "Répondre", effets: { fn: e => { K(e).crachat = "reponse"; } }, suite: [
        SI(e => e.traits.empathie >= 12 || e.traits.lucidite >= 14, [
          D("alexandra", "neutre", "Les chiennes mordent, chevalier. Et elles reconnaissent ceux qui les nourrissent. Ce soir, ta compagnie mangera de la viande, comme toutes les autres, à mes frais. Toi aussi. Tu saliveras comme tout le monde."),
          N("Quelqu'un rit dans la deuxième compagnie. Puis plusieurs. Le chevalier remet son gantelet. Il ne salue pas, mais il rentre dans le rang sans qu'on l'y pousse, et le rire le suit jusqu'au bout de la ligne."),
          EFFETS({ fn: r(2) })
        ], [
          D("alexandra", "neutre", "Tu salueras quand tu auras compris pour qui tu te bats, chevalier."),
          N("Le chevalier sourit. Il ne salue pas. Personne ne l'y oblige. Le lendemain, dans le camp de la Haute-Valdris, on a peint à la chaux une tête de chien sur une tente.")
        ])
      ] },
      { t: "Ne pas s'arrêter. Continuer la revue sans le regarder.", tag: "L'ignorer", effets: { fn: e => { K(e).crachat = "ignore"; } }, suite: [
        N("Alexandra ne tourne pas la tête. Elle continue au pas, et son cheval passe sur le crachat. Adelheid, derrière elle, regarde le chevalier jusqu'à ce qu'il baisse les yeux."),
        SI(e => e.traits.lucidite >= 13, [N("Plus tard, dans la tente, Alexandra demande son nom à l'officier de liaison. Elle le note dans un carnet noir, sous une colonne de noms qu'elle a commencée à Trières le 2 avril. « Pas maintenant », dit-elle. « Quand il aura besoin de moi. »"), EFFETS({ fn: r(1) })], [N("Le soir, l'histoire a fait le tour du camp. Dans la version qu'on raconte chez les Ostrellois, Alexandra n'a pas entendu. Dans celle des Caldenais, elle a eu peur.")])
      ] }
    ]),
    SI(lichtEva, [
      ENTRE("licht", "joie"),
      N("Le soir, Licht vient au camp. Il porte ses galons de Leutnant depuis deux semaines et il les touche encore du bout des doigts quand il croit qu'on ne le voit pas. Il a maigri. Il a une cicatrice neuve au menton, un éclat de chenille pendant un exercice."),
      D("licht", "joie", "J'ai trois chars. Trois ! Les deux autres chefs de char ont trente ans. Ils m'appellent Herr Leutnant et ils rigolent quand je pars. Je les ai entendus."),
      D("licht", "neutre", "Elle m'a fait appeler, la Direktorin. Elle m'a demandé si je savais pourquoi j'étais dans son groupement et pas dans le tien. J'ai dit : pour que tu sois sage. Elle a dit : c'est une raison. Il y en a d'autres. Elle ne m'a pas dit lesquelles."),
      SORT("licht")
    ]),
    SI(lichtSud, [
      ENTRE("licht", "neutre"),
      N("Licht a repeint le char pendant l'hiver, en gris foncé, à la brosse, parce qu'il n'y avait pas de pistolet à peinture à Vermillon. Sur la tourelle, à la craie, les gars de l'équipage ont écrit le nombre de jours depuis le pré : 376. Ils le corrigent tous les matins."),
      D("licht", "neutre", "Les Targaiens n'ont jamais vu de char. Je me demande ce que les chevaux vont faire. La dernière fois, au pré, ils sont devenus fous. Je préférais quand ils devenaient fous."),
      SORT("licht")
    ]),
    N(e => "Le 24 avril, à six heures, l'armée des pays protégés quitte Trières vers le sud. Trente mille quatre cents hommes, et " + nb(vermhenH(e)) + " de " + pays(e) + " qui la rejoindront en route. Il leur faudra onze jours pour atteindre les premières pentes des Targaiens. La colonne de la Colonie, partie le 26, mettra quatre jours."),
    SORT("alexandra"), SI(clovisVa, [SORT("clovis")]),
    ALLER("c15r_plateau")
  ]);
})();
