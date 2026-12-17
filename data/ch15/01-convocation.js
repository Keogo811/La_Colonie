/* Chapitre XV — Le Nouveau Monde. Route radicale. D'avril à décembre : la guerre ouverte contre la seconde Coalition.
   Acte 73 : la convocation de Trières, les ordres de la Direktorin, le commandement d'Alexandra.

   La Colonie reste figée à 100. Le chapitre se joue sur drapeaux.c15 :
     merite    ce que la Direktorin retient d'Adel : il décide, à la fin, qui gouvernera la Colonie (SEUIL ou plus : Adel)
     renom     ce qu'Alexandra devient aux yeux des collabos : combien la suivent, et pourquoi
     collabos  l'effectif des troupes d'Argoos qui marchent avec la Colonie (30 000 au départ)
     pertes    les morts allemands ; pertesA : les morts des troupes d'Argoos
     morts     les noms des morts qui comptent, pour le bilan et le mémorial
   Le reste (les choix de chaque bataille) est noté dans drapeaux.c15 au fil des scènes. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, et, lichtLa, lie } = LC.c13;
  const { ducLa, capLa, lichtIci, lichtEcole, ludoLa, hallerLa } = LC.c14;
  const K = e => d(e).c15;
  const k = (cle, n) => e => { K(e)[cle] = (K(e)[cle] || 0) + n; };
  const m = n => k("merite", n), r = n => k("renom", n);
  const col = n => e => { K(e).collabos = Math.max(0, K(e).collabos + n); };
  const perte = n => k("pertes", n);
  // les morts des troupes d'Argoos manquent aussi à l'armée du nord
  const perteA = n => e => { k("pertesA", n)(e); col(-n)(e); };
  const nb = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const T = e => e.traits;
  const dis = e => e.traits.discipline, luc = e => e.traits.lucidite, emp = e => e.traits.empathie;
  const mort = (cle, nom) => e => { d(e)[cle] = true; if (!K(e).morts.includes(nom)) K(e).morts.push(nom); };
  const vermhenH = e => roy(e) ? 10000 : 6500;
  const clovisVa = e => K(e).clovis === "estafette";
  const lichtSud = e => lichtLa(e) && !lichtEcole(e);        // Licht et son char sont avec le groupement Sud
  const lichtEva = e => lichtLa(e) && lichtEcole(e);         // Leutnant à la sortie de l'école, avec les chars de la Direktorin
  const SEUIL = 17;
  const chienne = "la chienne de Trières";
  const targOk = e => ["cavaliers", "copie", "pendu"].includes(K(e).targ);   // les cavaliers targaiens marchent avec l'armée du nord
  const tgx = (e, t) => targOk(e) ? t : t.replace(/Targaiens/g, "montagnards").replace(/Targaien/g, "montagnard");
  const rd = (e, t) => roy(e) ? t : t.replace(/\breine\b/g, "duchesse").replace(/\bReine\b/g, "Duchesse");
  LC.c15 = { rd, K, k, m, r, col, perte, perteA, nb, T, dis, luc, emp, mort, vermhenH, clovisVa, lichtSud, lichtEva, SEUIL, chienne, targOk, tgx };

  LC.scene("c15_debut", { debutChapitre: 15, acte: 73, titre: "Le Nouveau Monde", carte: ["Chapitre XV", "Le Nouveau Monde"], lieu: "trieres-ville", nomLieu: "Trières, le 2 avril", tenue: "colonie", garde: "faible", presents: [] }, [
    EFFETS({ fn: e => {
      e.drapeaux.colonieFigee = true; e.jauges.colonie = 100; e.jauges.soupcons = 0;
      const c14 = e.drapeaux.c14 || {};
      e.drapeaux.c15 = {
        merite: ({ solide: 3, tendu: 1, fissure: -1 }[e.drapeaux.fin14] ?? 1) + ((c14.eva || 0) >= 6 ? 1 : 0),
        renom: (c14.pays || 0) >= 3 ? 1 : 0, collabos: 30000, pertes: 0, pertesA: 0, morts: []
      };
    } }),
    ALLER("c15r_convocation")
  ]);

  LC.scene("c15r_convocation", { acte: 73, titre: "La Convocation", lieu: "trieres-ville", nomLieu: "Trières, le 2 avril", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("La voiture entre dans Trières par la porte sud à huit heures et quart. Depuis l'automne, on a refait la chaussée de la rue du Portail. Les nids de mitrailleuse de la poche ont été rasés et remplacés par des jardinières. Il y a des tulipes dedans, rouges, plantées en rangs de six."),
    N("Sur la façade du cinéma, une affiche neuve, trois mètres de haut : une famille allemande devant une ferme, des blés jusqu'à l'horizon, et en dessous, en allemand et dans la langue d'Argoos, « Ein Land für euch ». Une terre pour vous. Personne ne précise à qui elle est maintenant."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", "Ils ont mis la langue d'ici sous l'allemand. Plus petite. C'était plus grand l'été dernier."),
    A("neutre", "Ils ont refait les affiches en mars. Ils refont tout en mars."),
    N(e => "Il y a vingt-trois voitures devant le Gouvernement, rangées en épi. Des fanions sur les ailes, que des chauffeurs allemands ont fixés avec du fil de fer : Calden, Ostrelle, la Haute-Valdris, les seigneuries de l'est, les deux margraviats du nord. " + Reine(e) + " de " + pays(e) + " arrive la dernière, parce que c'est la plus loin."),
    LIEU("gouvernement-hall"),
    N("Le grand hall a été vidé de ses bancs. On a mis une table en fer à cheval, couverte de drap vert, et vingt-trois chaises. Devant chaque chaise, un carton plié, le nom tapé à la machine. Les cartons sont rangés dans un ordre que personne ne comprend d'abord. Puis quelqu'un comprend : c'est l'ordre des effectifs. Le plus grand nombre d'hommes en armes près du centre."),
    N(e => "Le carton d'Alexandra est le troisième à droite du centre. " + (roy(e) ? "Dix mille hommes. Calden en a onze mille, sous son gouverneur allemand. Ostrelle, quatre mille cinq cents." : "Six mille cinq cents hommes. Calden en a onze mille, sous son gouverneur allemand. Ostrelle, quatre mille cinq cents.")),
    N("Les vingt-trois s'asseyent. Personne ne parle. Le régent d'Ostrelle, un homme lourd aux cheveux teints, la regarde une fois, longtemps, puis regarde ses mains. Le margrave de la Haute-Valdris dit quelque chose à son voisin, assez bas pour qu'on n'entende qu'un mot. Le mot est « chienne »."),
    P("Ils ont tous signé avec la Colonie. Chacun d'eux a cédé une chose. Elle, ils pensent qu'elle a tout cédé. C'est plus facile à mépriser."),
    N("À dix heures exactement, les deux battants s'ouvrent. La Direktorin entre seule, sans dossier, sans aide de camp. Elle a sa montre à la main. Elle la referme en arrivant à la table et la glisse dans sa poche. Les vingt-trois se lèvent, avec un temps de retard pour certains."),
    ENTRE("eva", "neutre"),
    D("eva", "neutre", "Asseyez-vous. Je vais être brève, parce que le temps est la seule chose que nous ayons en moins qu'eux."),
    D("eva", "neutre", "Le 1er mai, l'empereur de Romen réunit ses vassaux. D'après nos comptes, il aura deux cent mille hommes à lui, et cent cinquante mille venus des duchés de la côte, des seigneuries libres et de ce qui reste de la Coalition de l'an dernier. Ferrand de Germie lui a promis trente-cinq mille hommes. Les Targaiens, soixante mille, pour l'automne, quand leurs montagnes gèleront."),
    D("eva", "neutre", "Quatre cent quarante-cinq mille. La Colonie a vingt-deux mille soldats en Argoos. Vous avez fait la division. Je vous vois la faire."),
    N("Personne ne la fait à voix haute. Le régent d'Ostrelle a pris un crayon et l'a reposé."),
    D("eva", "neutre", "Nous n'attendrons pas l'automne. Nous n'attendrons pas qu'ils soient ensemble. Nous irons les chercher les uns après les autres, en commençant par ceux qui sont les plus loin de Romen."),
    D("eva", "neutre", "Voici mes ordres. Toutes les troupes de métier de vos pays, sans exception, seront à Trières le 20 avril. Les hommes d'armes, les sergents, les lances, les compagnies soldées, les gardes de vos châteaux. Je ne veux pas vos paysans : ils feront la moisson. Je veux tous ceux dont le métier est de se battre."),
    D("eva", "neutre", "Pendant votre absence, un fonctionnaire de la Colonie s'installera dans chacun de vos pays. Il tiendra vos greniers, vos routes, vos registres. Il tiendra aussi le registre des foyers : les noms de vos hommes, et ceux de leurs familles. Vous comprenez à quoi sert un registre."),
    N("Le silence qui suit dure sept ou huit secondes. On entend un camion passer dans la rue du Portail, puis plus rien."),
    D("eva", "neutre", "Je ne suis pas venue vous menacer. Je suis venue vous expliquer comment le monde sera organisé après. Il y aura des terres à donner. Beaucoup. Elles iront à ceux qui se seront distingués. Je tiendrai la liste moi-même, et je la tiens déjà."),
    D("eva", "neutre", "Plus il en mourra en face, plus il y aura de place. Pour nos colons. Pour vous. Je préfère que ce soit clair dès aujourd'hui : il n'y aura pas de partage pour les neutres."),
    N("Le régent d'Ostrelle se lève. Il est rouge jusqu'au col. Il parle d'abord à la table, puis à elle."),
    ENTRE("margrave", "neutre"),
    D("margrave", "neutre", "Frau Direktorin. J'ai neuf cents lances. Quatre mille cinq cents hommes, avec les valets d'armes et les archers. Si je les envoie tous, les brigands de la forêt de Lys seront dans mes villages avant la Saint-Jean. Et mes trois fils sont chevaliers. Vous me demandez de vider mon pays et de vous donner mes fils."),
    D("eva", "neutre", "Vos fils sont des professionnels ?"),
    D("margrave", "neutre", "Ils sont chevaliers."),
    D("eva", "neutre", "Alors ils viennent."),
    D("margrave", "neutre", "Non. Je ne vous les donnerai pas. Je signerai pour le grain, pour les routes, pour ce que vous voudrez. Pas mes fils."),
    N("La Direktorin ne répond pas. Elle regarde le Feldgendarme près de la porte. Le Feldgendarme fait un pas."),
    P("Elle va le faire ici. Devant les vingt-deux autres. C'est pour ça qu'elle les a mis en fer à cheval : pour qu'ils se voient tous."),
    CHOIX([
      { t: "Ne rien dire. Ce sont ses ordres, et il a refusé devant tout le monde.", tag: "Se taire", effets: { fn: e => { K(e).margrave = "fusille"; } }, suite: [
        N("Adelheid ne bouge pas. Deux Feldgendarmen prennent le régent par les bras. Il ne se débat pas. Il dit seulement, en passant devant Alexandra : « Toi, au moins, tu n'as pas de fils. »"),
        SORT("margrave"),
        N("La porte se referme. La Direktorin reprend la liste des dates de rassemblement, au même ton, à la même vitesse. Au milieu de la deuxième date, il y a un coup de feu dans la cour. Un seul. Elle ne s'arrête pas."),
        N("Le margrave de la Haute-Valdris, celui qui avait dit « chienne », a les mains à plat sur le drap vert, et elles tremblent."),
        EFFETS({ fn: e => { K(e).morts.push("Le régent d'Ostrelle"); } })
      ] },
      { t: "Proposer autre chose : ses neuf cents hommes, ses fils en tête, sous les ordres d'Alexandra. Il marchera derrière elle, et il le saura.", tag: "Une autre solution", effets: { fn: et(m(1), r(1), e => { K(e).margrave = "alexandra"; }) }, suite: [
        A("neutre", "Frau Direktorin. Le régent d'Ostrelle a neuf cents lances qui connaissent leurs chemins. Mort, il n'en aura plus aucune, et ses fils seront à Romen avant la fin du mois. Vivant, il les amène lui-même. Sous les ordres de la reine de Vermhen, ses fils en première ligne."),
        SI(e => !roy(e), [N("Adelheid entend ce qu'elle vient de dire : la reine. Alexandra n'est que duchesse. Personne ne la reprend. La Direktorin non plus.")]),
        D("eva", "neutre", "Et s'il se retourne ?"),
        A("neutre", "Alors c'est moi qui le fusillerai. Pas un Feldgendarme."),
        D("eva", "neutre", "Bien. Régent, vous avez entendu l'Oberleutnant Stein. Asseyez-vous. Vous marcherez derrière cette jeune femme jusqu'à Romen, et vous lui direz merci une fois par semaine."),
        N("Le régent s'assied. Il ne regarde personne."),
        SORT("margrave")
      ] },
      { t: "Regarder Alexandra. C'est à elle de lui parler, de souverain à souverain.", tag: "Alexandra parle", effets: { fn: e => { K(e).margrave = "parle"; } }, suite: [
        N("Adelheid ne dit rien. Elle regarde Alexandra, une seconde de trop. Alexandra comprend. Elle se lève."),
        D("alexandra", "neutre", e => "Régent. Mes " + (roy(e) ? "dix mille" : "six mille cinq cents") + " partent aussi, " + (capLa(e) ? "le capitaine de ma garde avec eux" : "les sergents de ma garde avec eux") + ", et tous les hommes de ma maison qui savent tenir une arme. Vos fils ne seront pas plus seuls que les miens."),
        SI(e => emp(e) >= 12, [
          N("Le régent la regarde. Il voit une fille de dix-sept ans qui lui parle comme à un égal, devant les Allemands, et qui ne lui fait pas la leçon. Ça lui coûte quelque chose de céder devant elle. Ça lui coûte moins que la cour."),
          D("margrave", "neutre", "Vos hommes à vous, ils ont des fils ?"),
          D("alexandra", "neutre", "Beaucoup. J'ai les noms."),
          N("Le régent s'assied. La Direktorin attend deux secondes, puis reprend sa liste au même endroit. Le Feldgendarme recule d'un pas."),
          EFFETS({ fn: et(r(2), e => { K(e).margrave = "alexandra"; }) }),
          SORT("margrave")
        ], [
          N("Le régent la regarde comme on regarde un chien qui aboie au mauvais moment. « Je ne prends pas de leçons d'une fille vendue », dit-il. Les Feldgendarmen le prennent par les bras."),
          SORT("margrave"),
          N("Il y a un coup de feu dans la cour, pendant que la Direktorin lit la deuxième date de rassemblement. Elle ne s'arrête pas. Alexandra est restée debout. Elle se rassied quand la Direktorin a fini la phrase."),
          D("eva", "neutre", "Stein. La prochaine fois, c'est vous qui parlerez, ou personne."),
          EFFETS({ fn: et(m(-1), e => { K(e).morts.push("Le régent d'Ostrelle"); K(e).margrave = "fusille"; }) })
        ])
      ] }
    ]),
    D("eva", "neutre", "Dernier point. Les troupes de la Colonie et les bataillons d'Argoos restent sous mon commandement. Tout le reste, vos lances, vos compagnies, vos gardes, formera une armée à part. Trente mille hommes, environ, qui ne parlent pas la même langue d'une vallée à l'autre et qui se détestent depuis trois siècles."),
    D("eva", "neutre", e => "Il leur faut un chef qu'ils puissent suivre sans avoir à obéir à un Allemand. Ce sera " + reine(e) + " de " + pays(e) + "."),
    N("Vingt-deux têtes tournent en même temps. Alexandra ne baisse pas les yeux. Elle ne les lève pas non plus. Elle regarde un point au milieu de la table, là où le drap vert fait un pli."),
    D("eva", "neutre", "Le Hauptmann Stein commandera le groupement Sud de la Colonie et appuiera cette armée. Les autres instructions vous seront remises par écrit. Merci."),
    P("Hauptmann. Personne ne me l'a dit avant. Elle l'a annoncé ici, devant eux, pour qu'ils l'apprennent en même temps que moi. Et pour que je sache qu'elle a choisi le moment."),
    N("Elle ressort comme elle est entrée, sans regarder personne. Elle a sorti sa montre avant d'atteindre la porte."),
    SORT("eva"),
    ALLER("c15r_bureau")
  ]);

  LC.scene("c15r_bureau", { acte: 73, lieu: "bureau-eva", nomLieu: "Le bureau de la Direktorin, onze heures", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Un planton vient chercher Adelheid dans le couloir. Le bureau de la Direktorin n'a pas changé depuis l'été : la carte d'Argoos au mur, couverte d'épingles, le portrait du Leader, le poêle de faïence éteint. Il y a une deuxième carte, plus grande, posée à plat sur la table, et des cubes de bois dessus, rouges et noirs."),
    ENTRE("eva", "neutre"),
    D("eva", "neutre", "Asseyez-vous, Hauptmann. Vous avez vu les cartons."),
    A("neutre", "L'ordre des effectifs."),
    D("eva", "neutre", "Les gens se placent toujours eux-mêmes, si on leur en laisse l'occasion. Le margrave de la Haute-Valdris a compté ses voisins pendant toute la réunion. Il voulait savoir qui avait plus que lui. Il passera à Romen avant l'été, ou il essaiera."),
    D("eva", "neutre", "Regardez ceci."),
    N("Elle pousse un cube rouge du bout de son crayon. Le sud. Les montagnes des Targaiens. Une seule route praticable, le défilé du Loup, et derrière, sur un rocher, leur capitale : Haut-Targ."),
    D("eva", "neutre", "Les Targaiens migrent l'hiver. L'été, ils sont chez eux, dispersés sur leurs plateaux, avec leurs troupeaux. Ils comptent descendre en octobre avec la neige, quand Romen sera à nos portes. Je ne leur laisserai pas octobre. Nous les prendrons en mai, chez eux, quand ils ne sont pas prêts."),
    D("eva", "neutre", "Ensuite Germie, avant que Ferrand ait fini de compter ses barons. Ensuite Romen, qui aura mis tout l'été à rassembler ses deux cent mille hommes et qui devra les nourrir sur des terres que nous aurons déjà vidées."),
    D("eva", "neutre", "Votre groupement : la colonne de l'an dernier, ce qu'il en reste. Une compagnie de Trières. Deux batteries de 10,5. Le char de Vermillon. Et l'armée de votre reine, que vous empêcherez de se disperser."),
    SI(lichtSud, [D("eva", "neutre", "Votre frère et son char restent avec vous. Vous me l'aviez demandé l'été dernier. Je ne change pas d'avis tous les ans.")]),
    SI(lichtEva, [D("eva", "neutre", "Votre frère sort de l'école lundi. Leutnant, six mois avant les autres : la guerre raccourcit les études. Il prendra un peloton de trois chars dans mon groupement. Il sera près de moi. Vous pouvez en penser ce que vous voulez.")]),
    D("eva", "neutre", "Une chose encore. Chaque Allemand qui meurt ici, Stein, c'est un colon de moins l'année prochaine. Un village de moins. Je ne vous demande pas de gagner. Nous gagnerons. Je vous demande de gagner en dépensant ce qui n'est pas à nous."),
    P("Ce qui n'est pas à nous. Les trente mille. Les hommes d'Alexandra."),
    SI(e => d(e).fin14 === "fissure", [D("eva", "neutre", "Le commissaire que j'envoie à Vermillon cette semaine restera pendant la campagne. Il tiendra le registre des foyers de votre pays. Ne le prenez pas pour une punition. C'en est une, mais elle est utile.")]),
    SI(e => d(e).fin14 === "tendu", [D("eva", "neutre", "Le commissaire que j'envoie à Vermillon tiendra le registre des foyers. Votre corde a tenu tout l'hiver. Les cordes tiennent jusqu'au jour où elles ne tiennent plus. Il sera là pour ce jour-là.")]),
    D("eva", "neutre", "Après la guerre, il faudra quelqu'un ici pour tenir ce que nous aurons pris. Je ne resterai pas. On m'attend ailleurs. Je regarderai, d'ici là, qui sait tenir quoi."),
    N("Elle sort la montre, l'ouvre, la referme. Elle ne regarde pas l'heure. Elle regarde l'intérieur du couvercle, une seconde, puis elle se lève."),
    D("eva", "neutre", "Le 20 avril. Bonne route, Hauptmann."),
    SORT("eva"),
    ALLER("c15r_retour")
  ]);

  LC.scene("c15r_retour", { acte: 73, lieu: "route", nomLieu: "La route de Vermillon, le soir", tenue: "colonie", garde: "faible", presents: [] }, [
    N("La voiture roule vers le sud. Le chauffeur est allemand, il ne comprend pas la langue d'ici, ou il fait comme s'il ne comprenait pas. Alexandra a retiré ses gants et les tient sur ses genoux. Au bout d'une heure, elle parle."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", "Vingt-deux. Il y en a au moins quatre qui passeront à Romen. Haute-Valdris. Le petit comte de Lys, qui a perdu son père dans la poche. Peut-être les margraves du nord. Les autres attendront de voir qui gagne, et ils me suivront parce que je serai devant eux, pas parce que je serai moi."),
    D("alexandra", "neutre", e => "Trente mille hommes, " + appel(e) + ". Je n'en ai jamais commandé plus de " + (roy(e) ? "dix mille" : "six mille") + ", et c'était toujours le capitaine qui les commandait vraiment. Ceux-là vont me détester. Ils me détestent déjà. Comment est-ce qu'on commande des gens qui vous détestent ?"),
    CHOIX([
      { t: "« Fais-toi craindre d'abord. On peut aimer un chef plus tard. Pas lui désobéir. »", tag: "La crainte", effets: { traits: { discipline: 0.5 }, fn: e => { K(e).conseil = "crainte"; } }, suite: [
        A("neutre", "Fais-toi craindre. Le premier qui désobéit, tu le punis devant les autres, et tu le punis vite. Après, ils t'aimeront ou pas. Ça n'a pas d'importance sur une route, dans la boue, quand il faut qu'ils avancent."),
        D("alexandra", "neutre", "Comme elle."),
        A("neutre", "Comme tous ceux qui gagnent des guerres. Elle n'a rien inventé.")
      ] },
      { t: "« Nourris-les. Paie-les. Apprends leurs noms. Un homme ne déserte pas quelqu'un qui sait comment il s'appelle. »", tag: "Les noms", effets: { traits: { empathie: 0.5 }, fn: e => { K(e).conseil = "noms"; } }, suite: [
        A("neutre", "Nourris-les mieux que leurs seigneurs. Paie-les le jour dit. Apprends les noms de leurs sergents, et le nom du village de chacun. Un homme ne déserte pas facilement quelqu'un qui sait d'où il vient."),
        D("alexandra", "neutre", "Trente mille noms."),
        A("neutre", "Trois cents sergents. Ils feront le reste.")
      ] },
      { t: "« Donne-leur une victoire. La première. Après, ils ne te demanderont plus qui tu es. »", tag: "La victoire", effets: { traits: { lucidite: 0.5 }, fn: e => { K(e).conseil = "victoire"; } }, suite: [
        A("neutre", "Gagne la première. N'importe laquelle, même petite. Les soldats suivent ceux qui gagnent, ils ont raison, c'est comme ça qu'ils restent vivants. Après, ils ne te demanderont plus qui tu es ni à qui tu as parlé."),
        D("alexandra", "neutre", "Et si je perds la première ?"),
        A("neutre", "Alors ne la livre pas. Choisis-la.")
      ] }
    ]),
    N("Alexandra remet ses gants. Dehors, il fait nuit. Les phares éclairent la route neuve, les bornes kilométriques blanches, les arbres plantés tous les vingt mètres le long du fossé, encore attachés à leurs tuteurs."),
    D("alexandra", "neutre", "Tu sais ce qui m'a fait le plus peur, aujourd'hui ? Pas le coup de feu. Quand elle a dit qu'elle donnerait des terres. Ils avaient tous la même tête. Ils comptaient déjà."),
    P("Moi aussi, j'ai compté. Combien de place. Combien de villages, pour combien de familles de Hambourg. Je n'ai pas eu besoin de crayon."),
    SORT("alexandra"),
    ALLER("c15r_foyers")
  ]);
})();
