/* Chapitre XIV — acte 67 : la tournée de décembre. Ce que le pays est devenu, vu de près : la route, un tribunal de bailli,
   l'école, une auberge ; ce que les gens en disent. Le budget de l'hiver. Puis le dîner au château et la cuisine de la nourrice. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, et, lichtLa, lieANous, lie, varenne, cour } = LC.c13;
  const { K, k, ducLa, capLa, lichtIci, lichtEcole, hallerLa, clerc, Clerc, levee } = LC.c14;
  const pont = e => C(e).prod >= 4;

  LC.scene("c14r_tournee", { acte: 67, titre: "La Tournée", lieu: "chantier-route", nomLieu: "La route neuve, le 2 décembre", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N(e => "Le 2 décembre, Alexandra part faire le tour " + (roy(e) ? "du royaume" : "du duché") + ". Neuf jours, quatre bailliages, la voiture du château, deux gardes à cheval et Adelheid. C'est la première fois qu'elle le fait l'hiver. Son père ne le faisait jamais l'hiver : il disait que les gens n'aiment pas qu'on les voie quand ils ont froid."),
    ENTRE("alexandra", "neutre"),
    N(e => pont(e)
      ? "La route neuve tient. Elle est gelée en surface, mais elle tient : cinq mètres d'empierrement, un fossé de chaque côté, des bornes tous les kilomètres avec un chiffre peint en blanc. Au pont du moulin, la voiture passe sans ralentir. Le cocher se retourne pour le dire, comme si on ne l'avait pas senti."
      : C(e).prod >= 2
        ? "La route neuve tient jusqu'à " + lie(e) + ". Après, il y a le pont du moulin, qui n'a que ses piles, et un bac à corde que deux hommes de la garnison font passer à la main. On attend une heure. Des charrettes attendent depuis le matin."
        : "La route neuve s'arrête au sixième kilomètre, dans les piquets rouges. Après, c'est l'ancien chemin, avec ses ornières gelées. La voiture casse une roue avant midi."),
    ENTRE("cocher", "neutre"),
    D("cocher", "neutre", e => pont(e)
      ? "Avant, pour aller vendre à " + (reyon(e) ? "Reyon" : "Varenne") + ", il fallait trois jours avec une charrette. Maintenant, un jour et demi. Le sel est moins cher de deux sous la livre au marché de Vermillon, depuis septembre. Ma femme dit que c'est la Colonie. Moi je dis que c'est la route. Elle dit que c'est pareil."
      : "Ils disent qu'elle sera finie au printemps. Ils disaient pour la Saint-Michel. Les piquets rouges, les gamins de " + lie(e) + " en ont fait des épées."),
    SORT("cocher"),
    SI(e => C(e).main === "prisonniers", [
      N(e => "Au bord de la route, près du moulin, il y a un champ clos par une palissade neuve, avec des croix de bois alignées. " + (C(e).mortsTyphus || 0) + " croix. On les a numérotées, pas nommées. Alexandra fait arrêter la voiture, puis elle dit au cocher de repartir avant que quelqu'un descende.")
    ]),
    SI(e => C(e).ostrelle === "installes", [
      N("Sur les terres de Sorel, les gens d'Ostrelle ont refait les toits avant l'hiver, avec de la paille qu'ils ont achetée en septembre et pas payée encore. Leur doyen vient à la voiture. Il parle de semences, de la dîme, d'un puits à creuser. Il ne parle pas de la guerre. Ils ont un an d'avance sur tout le monde là-dessus.")
    ]),
    SI(e => C(e).ostrelle === "route", [
      N("Les gens d'Ostrelle sont toujours sur le chantier, l'hiver aussi : ils cassent de la pierre sous un auvent de planches. Ils comptent les mois qui restent avant leur terre. L'un d'eux a fait un calendrier sur une latte, avec des encoches. Il en reste dix-neuf.")
    ]),
    SI(e => C(e).ostrelle === "livres", [
      N("À un carrefour, un homme attend la voiture depuis le matin, avec un papier. Sa sœur était mariée à Ostrelle. Il voudrait savoir si elle est à Hohlstein, et si on peut lui écrire. Adelheid prend le papier. Elle sait qu'on ne peut pas. Elle le prend quand même.")
    ]),
    ALLER("c14r_bailli")
  ]);

  LC.scene("c14r_bailli", { acte: 67, lieu: "salle-conseil", nomLieu: e => C(e).fideles === "baillis" ? "Le bailliage de Malbec, le 4 décembre" : "La salle basse du château de Fresnes, le 4 décembre", tenue: "colonie", garde: "faible", presents: [] }, [
    SI(e => C(e).fideles === "baillis", [
      N("Le bailliage de Malbec se tient dans l'ancienne grange aux dîmes. On y a mis une table, deux chaises, un banc pour les plaideurs, et un poêle de fonte venu de Trières, le seul du canton. Les gens viennent aussi pour le poêle."),
      ENTRE("bailli", "neutre"),
      ENTRE("greffier", "neutre"),
      N("Le bailli est un ancien écuyer du vieux Duc, cinquante ans, qui juge en se grattant la barbe. Le greffier de la Colonie a vingt-trois ans, il vient de Kassel, et il tient deux registres, un dans chaque langue, d'une écriture minuscule."),
      D("bailli", "neutre", e => "Il écrit tout, " + (roy(e) ? "Majesté" : "Votre Grâce") + ". Même ce que je dis quand je me trompe. Au début, ça me gênait. Maintenant, quand un plaideur me dit que j'ai jugé autre chose l'an dernier, je lui montre la page. Ça va plus vite."),
      D("greffier", "neutre", "Le Herr Bailli juge bien. Il juge à l'ancienne, mais il juge pareil pour tout le monde. Chez moi, à Kassel, mon père n'aurait pas pu en dire autant du tribunal de district.")
    ], [
      N(e => "À Fresnes, c'est le seigneur qui juge encore, comme avant, dans la salle basse de son château. " + (C(e).fideles === "terres" ? "Il a reçu trois villages de plus en juillet, et il juge maintenant pour quatre." : "Il n'a rien reçu en juillet, et il juge comme quelqu'un qui n'a rien reçu.")),
      ENTRE("baron", "neutre"),
      D("baron", "neutre", e => (roy(e) ? "Sa Majesté" : "Sa Grâce") + " fait la tournée. Son père ne la faisait pas l'hiver. Il avait raison : on voit tout de travers, l'hiver. Les gens ont faim, ils se plaignent plus.")
    ]),
    N("La première affaire de la journée est celle d'une veuve du pré, Marthe Viel. Son mari est mort au deuxième jour, au gué. Le seigneur dont elle tient sa terre réclame le droit de meilleur catel : la meilleure bête de la maison, à la mort du chef de feu. C'est la coutume. Elle n'a qu'une vache."),
    ENTRE("paysanne", "neutre"),
    D("paysanne", "neutre", "Il est mort pour la duchesse, pas pour le seigneur. Le seigneur n'a pas envoyé ses fils au gué. Il a envoyé mon homme. Et maintenant il veut la vache."),
    SI(e => C(e).fideles === "baillis", [
      D("bailli", "neutre", e => "La coutume est pour le seigneur, " + (roy(e) ? "Majesté" : "Votre Grâce") + ". Je l'ai vérifiée dans trois coutumiers. Elle est pour lui."),
      D("greffier", "neutre", "Le droit allemand n'a rien à dire là-dessus. Il n'y a pas de vaches dans le code civil allemand.")
    ]),
    N("Tout le monde regarde Alexandra. Elle regarde Adelheid, une demi-seconde, puis la veuve."),
    CHOIX([
      { t: "Laisser Alexandra juger seule, et ne rien dire.", tag: "Elle juge", effets: { traits: { discipline: 0.5 }, fn: e => { K(e).veuve = "alexandra"; } }, suite: [
        SI(e => e.traits.lucidite >= 12, [
          D("alexandra", "neutre", "La coutume est pour le seigneur. Il aura la vache. Et le trésor rachète la vache au seigneur au prix du marché de Vermillon, et la rend à la veuve. Le trésor rachètera de la même façon toutes les bêtes dues pour les morts du pré et de la vallée. La coutume reste. Elle coûtera au trésor, cet hiver, et pas aux veuves."),
          N("Le greffier écrit en allemand. Le bailli, ou le seigneur, se gratte la tête. On compte le soir même : quarante-trois veuves, quarante et une bêtes, trois cent dix écus. Le trésorier en fera une maladie, mais il paiera."),
          EFFETS({ alexandra: 1, fn: et(k("pays", 2), e => { K(e).veuveRachat = true; }) })
        ], [
          SI(e => e.traits.empathie >= 12, [
            D("alexandra", "neutre", "La vache reste à la veuve. Le seigneur n'a pas envoyé ses fils, il ne prendra pas de bête. C'est ma décision."),
            N("La veuve repart avec sa vache. Le seigneur s'incline très bas. Le soir, deux autres seigneurs du bailliage font dire qu'ils voudraient savoir si la coutume est abolie, ou seulement pour cette vache-là. Personne n'a de réponse."),
            EFFETS({ alexandra: 1, fn: et(k("pays", 1), e => { K(e).veuveRachat = false; }) })
          ], [
            D("alexandra", "neutre", "La coutume est la coutume. Le seigneur aura la vache."),
            N("La veuve ne dit rien. Elle sort. Dans la cour, quelqu'un lui donne une poule, puis quelqu'un d'autre une deuxième. Ça se raconte jusqu'à Vermillon, la poule, plus que le jugement."),
            EFFETS({ fn: k("pays", -1) })
          ])
        ])
      ] },
      { t: "Lui souffler la solution : le trésor rachète la bête au seigneur et la rend à la veuve. La coutume reste, et elle ne coûte rien aux veuves.", tag: "Souffler", effets: { fn: et(k("pays", 2), e => { K(e).veuve = "adel"; K(e).veuveRachat = true; }) }, suite: [
        N("Adelheid se penche et parle à l'oreille d'Alexandra, trois phrases. Alexandra se redresse et prononce le jugement. Le rachat par le trésor, au prix du marché, pour cette vache et pour toutes les bêtes dues pour les morts de la guerre."),
        N("Tout le monde a vu Adelheid se pencher. Le soir, à l'auberge, on dit que c'est la préceptrice qui juge. On le dit sans méchanceté. On le dit."),
        D("alexandra", "neutre", e => "C'était la bonne réponse, " + appel(e) + ". J'aurais aimé la trouver. Je l'aurais trouvée, je crois. Il me fallait une minute de plus.")
      ] }
    ]),
    SORT("paysanne"),
    N("Après la veuve, il y a un bornage contesté, un vol de ruche, deux frères qui se battent pour un pressoir, et une fille de quatorze ans que son père veut marier à un homme de soixante. Le juge écoute tout. La journée finit à la chandelle."),
    ALLER("c14r_ecole")
  ]);

  LC.scene("c14r_ecole", { acte: 67, lieu: "etude", nomLieu: "L'école du château, le 7 décembre", tenue: "colonie", garde: "faible", presents: [] }, [
    N(e => ({ pages: "De retour à Vermillon le 7, Adelheid reprend sa classe de pages pour une matinée. Quatorze garçons. Ils se lèvent quand elle entre, au même moment, sans qu'elle le leur ait appris : ils l'ont appris entre eux, en imitant les soldats de la garnison.",
      concours: "De retour à Vermillon le 7, Adelheid passe une matinée à l'école du concours. Quarante élèves, garçons et filles, dans l'ancienne salle des gardes, sur des bancs prêtés par la chapelle. Le fils du tanneur est toujours premier. La fille du meunier est passée deuxième en novembre.",
      trieres: "De retour à Vermillon le 7, Adelheid trouve sur son bureau les bulletins de l'école de Trières : onze garçons, onze bulletins tapés à la machine, en allemand. Conduite : bonne. Allemand : progrès. Religion : sans objet." })[C(e).ecole] || "De retour à Vermillon le 7, Adelheid passe une matinée dans la salle d'étude, avec les registres."),
    SI(hallerLa, [
      ENTRE("haller", "neutre"),
      N("Fräulein Haller fait la classe d'allemand l'après-midi, aux enfants du bourg, comme depuis deux ans. Elle a maintenant soixante élèves et un poêle. Elle demande à Adelheid de rester à la fin."),
      D("haller", "neutre", "Ils parlent allemand entre eux, dans la cour. Pas pour moi : pour que leurs parents ne comprennent pas. Hier, une mère est venue me demander ce que son fils lui avait dit. Il lui avait dit qu'elle sentait l'étable. Je ne lui ai pas traduit."),
      D("haller", "neutre", "Je leur apprends Goethe et la règle de trois. Ils apprennent aussi que leurs pères ne savent rien. Ça, je ne l'enseigne pas. Ils l'apprennent quand même, à côté."),
      SI(e => d(e).hallerSort === "omise", [
        D("haller", "neutre", "Vous avez retiré mon nom de la liste, l'hiver dernier, Fräulein Stein. Je le sais. Je ne vous remercierai pas : elle l'avait déjà. Mais je le sais.")
      ]),
      SORT("haller")
    ]),
    SI(e => C(e).ecole === "concours", [
      N("Dans la salle des gardes, la fille du meunier fait une division au tableau devant quarante élèves et trois pères, venus voir. Elle se trompe à la dernière ligne, se reprend, finit. Un des pères applaudit. Les deux autres le regardent."),
      SI(e => lieANous(e), [
        ENTRE("meunier", "neutre"),
        D("meunier", "neutre", e => "C'est la mienne. Thibaut Gros, de Saint-Lié, " + (roy(e) ? "Majesté" : "Votre Grâce") + ". L'an dernier, j'étais en Germie. Ma fille fait des divisions. Ferrand n'a jamais fait d'école pour les filles des meuniers. Il n'a jamais fait d'école tout court. Il faisait des chevaliers."),
        SORT("meunier")
      ])
    ]),
    SI(e => C(e).ecole === "pages" && (C(e).brecySort || C(e).brecyFui), [
      N(e => "Le fils aîné de Brécy est au deuxième rang. " + ({ juge: "Il a vu la tête de son père tomber sur l'estrade de la foire. Il a eu la meilleure note de la classe en novembre.", trieres: "Son père est à Trières. Il demande chaque semaine s'il y a une lettre. Il n'y en a pas.", retourne: "Son père est rentré chez lui, et il écrit des lettres dont son fils ne sait rien.", fui: "Son père est à Romen. Il ne parle jamais de lui." }[C(e).brecySort || "fui"]))
    ]),
    ALLER("c14r_auberge")
  ]);

  LC.scene("c14r_auberge", { acte: 67, lieu: "auberge", nomLieu: e => (varenne(e) ? "Varenne" : lie(e)) + ", l'auberge du pont, le 9 décembre", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N(e => "Le dernier soir de la tournée, la voiture s'arrête à l'auberge du pont, " + (varenne(e) ? "à Varenne" : "à " + lie(e)) + ". Alexandra dîne dans la chambre du haut, avec les gardes à la porte. Adelheid descend dans la salle commune, en manteau, sans brassard. On la reconnaît quand même. On parle moins fort pendant une minute, puis on reparle normalement."),
    ENTRE("marchand", "neutre"),
    D("marchand", "neutre", "Le sel de Romen a pris quatre sous depuis la Saint-Michel. Les mulets passent toujours le col, mais l'empereur a mis une taxe de guerre sur tout ce qui descend. Il ne dit pas contre qui. Il n'a pas besoin."),
    ENTRE("vieillard", "neutre"),
    D("vieillard", "neutre", e => "À Calden, ils ont un gouverneur allemand, à ce qu'on dit, et des écoles, et des camps. Mon neveu y vend du cuir. Il dit que les routes sont meilleures qu'ici, que les gens ne parlent plus, et qu'on ne sait pas où sont les hommes. Il y retourne quand même, ils paient comptant."),
    D("marchand", "neutre", e => "Ici, au moins, c'est " + reine(e) + " qui commande. Avec les Allemands derrière, d'accord. Mais c'est une fille d'ici. Ça fait une différence, pour les gens. Pas pour les Allemands, peut-être."),
    SI(e => K(e).leveeMode === "suspects", [
      D("vieillard", "neutre", "Les Fosses, ils sont partis avec la levée. Tous ceux qui avaient ouvert la bouche. On a compris le message. Je ne dis pas que c'est mal. Je dis qu'on a compris.")
    ]),
    SI(e => d(e).fin13 === "fragile", [
      D("marchand", "neutre", "À Germie, ils disent que c'est l'antichambre de Hohlstein, ici. Moi je dis qu'il n'y a pas d'antichambre. On entre directement.")
    ]),
    SI(e => d(e).fin13 === "vitrine", [
      D("marchand", "neutre", "À Germie, des gens demandent combien il faut payer pour s'installer par ici. Les baillis, les écoles, la route. Ils demandent si c'est vrai. Je leur dis que c'est vrai, et que c'est cher. Ils demandent quand même.")
    ]),
    SORT("marchand"), SORT("vieillard"),
    N("Le lendemain matin, avant le départ, Alexandra déplie sur la table de l'auberge la liste du trésorier : les bons de la Colonie, quatre mille par mois, et ce qui reste au trésor. Il y a de quoi faire une chose bien, cet hiver. Pas trois."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Tu as vu ce que j'ai vu, " + appel(e) + ". Qu'est-ce qu'on fait en premier ?"),
    CHOIX([
      { t: "Le grain : des greniers de réserve dans chaque bailliage, et la semence de printemps achetée d'avance. Un pays qui mange ne s'ouvre pas à Romen.", tag: "Le grain", effets: { fn: et(k("pays", 2), e => { K(e).budget = "grain"; }) }, suite: [
        A("neutre", "Des greniers. Un par bailliage, plein en février. La semence achetée avant le printemps, quand elle est encore à son prix. Si Romen vient, la première chose qu'il promettra, c'est du pain. Il faut qu'on en ait déjà."),
        D("alexandra", "neutre", "Mon arrière-grand-père a fait la même chose, pendant la famine de la grêle. On a encore ses greniers. Ils sont pleins de rats. On les videra d'abord.")
      ] },
      { t: "Un dispensaire à Vermillon, ouvert tous les jours, avec le médecin de Trières deux fois par semaine et des infirmières d'ici formées par lui.", tag: "Le dispensaire", effets: { alexandra: 1, fn: et(k("pays", 1), k("eva", -1), e => { K(e).budget = "dispensaire"; }) }, suite: [
        A("neutre", "Un dispensaire, dans l'ancienne maison du sénéchal. Le Stabsarzt Brenner y viendra le mardi et le vendredi. Six filles d'ici apprendront avec lui. Dans un an, elles feront ce qu'il fait le reste de la semaine."),
        D("alexandra", "neutre", "La Direktorin dira que c'est de la charité."),
        A("neutre", "Elle dira que c'est de la charité, et elle comptera les soldats qu'il soignera. Les deux seront vrais.")
      ] },
      { t: e => pont(e) ? "Prolonger la route jusqu'à la route de Trières : deux jours de moins pour le toluène, et pour les camions de la Colonie." : "Finir le pont et la route avant le printemps, coûte que coûte.", tag: "La route", effets: { fn: et(k("eva", 2), e => { K(e).budget = "route"; }) }, suite: [
        A("neutre", "La route. Elle est ce que la Direktorin regarde en premier. Elle sera ce que l'armée regardera au printemps. Ça ne nourrit personne, mais ça fait arriver ce qui nourrit."),
        D("alexandra", "neutre", "Et ça fait arriver aussi ce qui ne nourrit pas."),
        A("neutre", "Oui. C'est une route.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c14r_diner")
  ]);

  LC.scene("c14r_diner", { acte: 67, lieu: "salle-a-manger", nomLieu: "Vermillon, la salle à manger, le 14 décembre", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Le 14, la duchesse mère donne à dîner, comme tous les mois depuis qu'elle n'est plus la duchesse. Elle invite la famille, le chapelain, et Adelheid, qu'elle ne peut pas ne pas inviter. On sert un chapon, du chou, et un vin de Varenne qu'elle trouve trop jeune."),
    ENTRE("duchesse", "neutre"),
    ENTRE("alexandra", "neutre"),
    SI(ducLa, [ENTRE("duc", "neutre")]),
    D("duchesse", "neutre", e => "Ma fille aura dix-sept ans en janvier, mademoiselle Stein. À dix-sept ans, j'étais mariée depuis un an. Je ne dis pas que c'était bien. Je dis qu'on en parlait, à ma table. À la sienne, on parle de toluène."),
    SI(e => d(e).fiance === "licht", [
      D("duchesse", "mepris", "Je sais, il y a votre frère. Une fiançaille pour gagner un an, m'a-t-on expliqué. L'année est passée. Je n'ai rien contre votre frère. Il a de bonnes manières pour un Allemand. Mais il n'a pas de terres, et il n'en aura pas.")
    ]),
    D("duchesse", "neutre", "Ferrand a un neveu de vingt-six ans, veuf, qui boit. Le roi de Calden avait un fils, qui est à Romen maintenant. Et l'empereur a un petit-fils, qui a dix-neuf ans. On dit qu'il lit, qu'il monte bien et qu'il bégaie. Je ne dis pas lequel. Je dis que les autres en parlent, eux."),
    SI(ducLa, [
      D("duc", "neutre", "Laisse-la. Elle se mariera quand elle aura gagné quelque chose à se marier. Moi, j'ai épousé ta dot et ton cousin de Reyon. Regarde où ça nous a menés."),
      N("La duchesse mère pose sa fourchette. Le vieux Duc sourit à son chapon. Clovis, au bout de la table, se cache derrière son verre.")
    ]),
    D("duchesse", "neutre", "Et chez vous, mademoiselle Stein ? À qui marie-t-on les reines, chez vous ?"),
    CHOIX([
      { t: "« Chez nous, il n'y a plus de reines, Madame. Il y a la Direktorin. Elle ne s'est pas mariée. »", tag: "Franchise", effets: { fn: e => { K(e).diner = "franchise"; } }, suite: [
        A("neutre", "Chez nous, il n'y a plus de reines depuis longtemps, Madame. Il y a la Direktorin Achenhaus. Elle ne s'est pas mariée. Personne n'a osé le lui proposer."),
        D("duchesse", "neutre", "Je comprends ceux qui n'ont pas osé."),
        N("C'est la première fois en sept ans que la duchesse mère dit quelque chose qui ressemble à une plaisanterie à la table d'Adelheid. Personne ne rit. Alexandra regarde son assiette avec beaucoup d'attention.")
      ] },
      { t: "« À qui leur sert, Madame. Comme ici. La question est de savoir à qui elle doit servir. »", tag: "Politique", effets: { traits: { lucidite: 0.5 }, fn: e => { K(e).diner = "politique"; } }, suite: [
        A("neutre", "À qui leur sert, Madame. Comme ici. La seule question est de savoir à qui elle doit servir, et ça, ce n'est pas un fiancé qui le dira."),
        D("duchesse", "neutre", "C'est exactement ce que je dis depuis le début du dîner. Merci de l'avoir dit en allemand."),
        D("alexandra", "neutre", "Je suis là, mère. Vous pouvez me le demander à moi.")
      ] },
      { t: "Laisser Alexandra répondre.", tag: "Se taire", effets: { alexandra: 1, fn: e => { K(e).diner = "alexandra"; } }, suite: [
        N("Adelheid ne répond pas. Elle se sert du chou."),
        D("alexandra", "neutre", e => e.traits.discipline >= 12 ? "Quand il y aura un traité qui en vaudra la peine, mère. Pas avant. Et je le lirai moi-même." : "Je n'ai pas le temps d'y penser, mère. On reparlera de ça quand il n'y aura plus de guerre."),
        D("duchesse", "neutre", "Il y aura toujours une guerre. C'est pour ça qu'on se marie.")
      ] }
    ]),
    SORT("duchesse"), SORT("duc"),
    LIEU("cuisine"),
    ENTRE("nourrice", "neutre"),
    N("Après le dîner, Adelheid descend à la cuisine chercher du thé. La nourrice est là, comme tous les soirs, à trier les haricots pour le lendemain à la lumière du feu."),
    D("nourrice", "neutre", "Elle ne mange plus le soir. Elle monte un bout de pain dans l'étude et elle signe des papiers jusqu'à minuit. Le matin, je retrouve le pain. Je le donne aux poules. Les poules, au moins, elles mangent."),
    D("nourrice", "neutre", "Je ne me plains pas, mademoiselle. On mange mieux qu'avant, au bourg. Il y a du sel. Il y a un médecin le mardi. On enterre plus, aussi. Les deux. Je ne sais pas faire le compte. Vous, vous savez."),
    D("nourrice", "triste", e => "Elle m'a demandé, la semaine dernière, si j'avais gardé son cahier de géographie, celui de quand elle avait neuf ans. Celui où elle dessinait des chevaux dans les marges au lieu des fleuves. Je l'ai gardé. Je ne lui ai pas encore rendu. Je ne sais pas pourquoi elle le veut maintenant."),
    SORT("nourrice"),
    ALLER("c14r_col")
  ]);
})();
