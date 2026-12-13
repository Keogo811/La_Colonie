/* Chapitre IX — route médiévale (actes 36 à 40) : le duché sous Germie (vassal) ou seul, Germie pour voisin.
   Alexandra grandit ; la Colonie se tait ; au loin, une guerre dont on ne sait rien. Plus court que la route Colonie. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort } = LC.c9;
  const vassal = e => d(e).vassal === "germie";
  const licht = e => !!d(e).lichtVient;

  LC.scene("c9m_ete", { acte: 36, titre: "L'Été de Vermillon", lieu: "jardin", nomLieu: "Le jardin du château, juillet", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Juillet. Les tilleuls du jardin sont en fleur. Le duché a eu une moisson. Une vraie, la première depuis des années sans collecteurs de Reyon."),
    N(e => vassal(e) ? "Les collecteurs de Germie, eux, sont passés en juin. Polis, précis, avec des registres tenus à l'encre verte. Ils ont pris ce que le traité d'hommage prévoyait, pas un sac de plus. Les paysans n'en reviennent pas. Ils se méfient quand même." : "Germie n'a pas reparu depuis le printemps. Ses marchands passent, ses cartographes aussi, sans doute. Le duché est seul, indépendant, coincé entre un royaume qui grossit à l'ouest et une Colonie qui a de moins en moins de choses à lui dire."),
    ENTRE("duchesse", "surprise"), ENTRE("alexandra", "neutre"),
    D("duchesse", "surprise", "La robe de la Saint-Jean. Elle t'arrivait aux chevilles en juin. Elle t'arrive au mollet."),
    D("alexandra", "neutre", "C'est la robe qui a rétréci, Mère."),
    D("duchesse", "joie", "Les robes ne rétrécissent pas. Les filles grandissent."),
    N("La couturière annonce trois robes neuves avant l'hiver, peut-être quatre, et que les épaules ne sont plus celles d'une enfant."), N("Alexandra l'écoute avec l'air de quelqu'un à qui on annonce le temps qu'il fera."),
    SORT("duchesse"),
    N("Dans l'allée des tilleuls, le haut de sa tête arrive à l'épaule de sa préceptrice. L'an dernier, il arrivait au coude."),
    D("alexandra", "neutre", e => "La garnison de la Colonie a diminué, " + appel(e) + ". La moitié des hommes de Karl sont repartis à Trières. On ne les a pas remplacés."),
    P("On ne les a pas remplacés. Et Karl ne m'a pas dit pourquoi. Il ne me dit plus grand-chose, depuis le printemps."),
    CHOIX([
      { t: "« Trières a besoin de ses hommes ailleurs. Ça ne nous regarde pas. »", tag: "Écarter", effets: { traits: { discipline: 1 } }, suite: [A("neutre", "Trières a besoin de ses hommes ailleurs. Ça ne nous regarde pas, Sophie."), D("alexandra", "neutre", "« Nous ». Tu dis « nous » pour le duché, maintenant ?"), P("Je l'ai dit. Je n'y ai pas pensé.")] },
      { t: "« Quelque chose se prépare là-bas. Je ne sais pas quoi. »", tag: "Avouer", effets: { alexandra: 2, traits: { lucidite: 1 } }, suite: [A("neutre", "Quelque chose se prépare à Trières. Je ne sais pas quoi. On ne me dit plus tout."), D("alexandra", "neutre", "On ne te dit plus tout parce que tu es devenue un peu d'ici."), A("neutre", "Ou parce que je suis devenue moins utile là-bas.")] }
    ]),
    SORT("alexandra"),
    ALLER("c9m_varenne")
  ]);

  LC.scene("c9m_varenne", { acte: 37, titre: "Varenne", lieu: "grande-salle", nomLieu: e => vassal(e) ? "Varenne, la cour du roi Ferrand" : "La grande salle, l'ambassade de Germie", tenue: "colonie", garde: "moyenne", presents: [] }, [
    SI(vassal, [
      N("En septembre, le suzerain convoque ses vassaux à Varenne pour la Saint-Michel. Tous les ducs, tous les comtes, toutes les maisons. Vermillon doit y être. C'est la coutume, et le traité l'écrit."),
      N(e => (ducMort(e) ? "La duchesse" : "Le Duc et l'héritière") + " partent avec une escorte de vingt chevaliers et la préceptrice. Karl ne vient pas. Il dit qu'un Allemand à la cour de Germie, c'est un loup dans une bergerie. Il dit aussi qu'il a des affaires à Trières.")
    ], [
      N("En septembre, une ambassade de Germie se présente aux portes. Pas d'armée, cette fois."), N("Six cavaliers et un vieil homme courtois, qui apporte une proposition : un traité d'amitié et de commerce, des marchés ouverts, une alliance contre « tout ennemi commun »."),
      N("Il ne dit pas lequel. Il regarde la garnison de la Colonie, à moitié vide, en disant « commun »."),
      ENTRE("emissaireGermie", "neutre"),
      D("emissaireGermie", "neutre", "Le roi Ferrand ne demande plus l'hommage. Il propose l'amitié. Il dit qu'un voisin qui se défend seul est plus utile qu'un vassal qui se défend mal."), D("emissaireGermie", "neutre", "Il dit aussi que les Allemands semblent avoir d'autres soucis, ces temps-ci."),
      SORT("emissaireGermie")
    ]),
    ENTRE("roi-germie", "joie"),
    SI(vassal, [
      N("Varenne. Une ville neuve sur une ville ancienne, des échafaudages partout, des maçons qui chantent. Le palais de Ferrand est un ancien palais de Reyon dont il a fait abattre une aile pour l'agrandir."),
      D("roi-germie", "joie", e => ducMort(e) ? "Madame la duchesse ! Vous avez grandi. Mes ducs vont tomber amoureux, je vais devoir les marier de force à des comtesses." : "Duc ! Et votre fille, qui a grandi d'une tête depuis le printemps. Mes ducs vont tomber amoureux. Je vais devoir les marier de force."),
      D("roi-germie", "neutre", "Vos Allemands sont nerveux, préceptrice. Mes marchands le disent. Des camions qui vont et viennent la nuit sur la route de Trières."), D("roi-germie", "neutre", "Des officiers qui ne mangent plus ensemble. Quand les loups se disputent, les bergers dorment mieux. Je dors très bien, ces temps-ci.")
    ], [
      N("Le roi lui-même vient, une semaine plus tard. Sans armée, avec une escorte de chasse, pour « visiter un voisin et ami »."), N("Il n'a pas l'air de quelqu'un qu'on peut refuser poliment, même quand on dit non."),
      D("roi-germie", "joie", "Je ne demande plus rien, cette fois. J'offre. C'est plus agréable pour tout le monde. Et vos Allemands, préceptrice ? On me dit qu'ils ont des soucis à Trières. Des disputes de famille.")
    ]),
    CHOIX([
      { t: "« La Colonie se porte bien, Majesté. »", tag: "Défendre", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [A("neutre", "La Colonie se porte bien, Majesté. Ses disputes sont des disputes d'officiers. Il y en a dans toutes les armées."), D("roi-germie", "sourireCruel", "Dans la mienne, elles se règlent au cachot. Dans la vôtre, on m'a dit qu'elles se règlent avec des chars. Nous verrons.")] },
      { t: "« Je ne sais pas, Majesté. Et vous en savez peut-être plus que moi. »", tag: "Franchise", effets: { traits: { lucidite: 1 }, alexandra: 1 }, suite: [A("neutre", "Je ne sais pas, Majesté. Vos cartographes en savent peut-être plus que moi. Anselme, par exemple."), D("roi-germie", "rire", "Ha ! Anselme ! Vous l'avez reconnu ! Il me l'avait dit. Il est vexé. Il croyait avoir un visage oubliable.")] }
    ]),
    SI(e => (d(e).romGermie || 0) >= 1.5, [
      N("Le cadet d'Aubrecourt est là, dans la suite du roi. Il a dix-huit ans, une barbe naissante qu'il ne réussit pas à faire pousser, et une cicatrice neuve au menton, de Varenne ou d'ailleurs."), N("Il regarde Alexandra entrer. Il oublie de saluer le roi."),
      ENTRE("alexandra", "neutre"),
      D("alexandra", "joie", "Vos lettres sont toujours mal orthographiées."),
      V("Le cadet", "Les vôtres sont toujours trop courtes."),
      CHOIX([
        { t: "Les laisser se parler. Aller regarder les tapisseries.", tag: "Laisser", effets: { fn: rom("romGermie", 1), alexandra: 1 }, suite: [N("Adelheid va regarder les tapisseries, à l'autre bout de la salle. Elles représentent la bataille de Varenne. Ferrand y a fait ajouter, sur la dernière, un petit château rouge à l'horizon. Vermillon."), P("Il nous a déjà brodés sur sa tapisserie. Il est patient. Il a le temps. Il a toujours eu le temps.")] },
        { t: "Rester à côté d'Alexandra.", tag: "Rester", effets: { fn: rom("romGermie", -0.5), colonie: 1 }, suite: [N("Elle reste. Le cadet parle de chevaux, de Varenne, du roi. Alexandra répond poliment. Ils se regardent beaucoup, et disent peu.")] }
      ]),
      SORT("alexandra")
    ]),
    SORT("roi-germie"),
    ALLER("c9m_automne")
  ]);

  LC.scene("c9m_automne", { acte: 37, lieu: "salle-conseil", nomLieu: "La salle du conseil, octobre", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Octobre. Les premières gelées. Le conseil du duché se réunit chaque mardi dans la petite salle au-dessus de la porte, autour d'une table trop longue pour les six personnes qui y siègent."),
    N(e => ducMort(e) ? "Depuis la mort du Duc, c'est la Duchesse qui préside. Depuis septembre, Alexandra s'assoit à sa droite. Personne ne l'a décidé. Elle s'est assise là, un mardi, et personne n'a osé lui dire de se lever." : "Le Duc préside, quand il vient. Depuis septembre, Alexandra s'assoit à sa droite. Personne ne l'a décidé. Elle s'est assise là, un mardi, et personne n'a osé lui dire de se lever."),
    ENTRE("alexandra", "neutre"),
    N("Ce mardi, il est question du moulin de la Varenne, que la crue de septembre a emporté. Le meunier demande qu'on le reconstruise aux frais du duché."), N("Le trésorier dit qu'il n'y a pas d'argent. Le chapelain dit qu'il faut prier. Le meunier dit que la prière ne moud pas le grain."),
    N("Alexandra écoute tout le monde. Elle a un carnet, un carnet allemand à couverture noire, que sa préceptrice lui a donné à Pâques. Elle note. Elle ne dit rien pendant une heure."),
    N("Puis elle pose son crayon."),
    D("alexandra", "neutre", "Le moulin rapporte au duché un sac sur dix. Il en rapportait trois cents par an avant la crue. Le reconstruire coûte six cents sacs, d'après le charpentier."), D("alexandra", "neutre", "En deux ans, il est payé. Le trésorier peut emprunter à l'abbaye, qui a du grain et pas de moulin."),
    N("Le silence. Le trésorier ouvre la bouche, la referme. Le chapelain regarde ses mains."), N("Le meunier regarde la jeune fille, puis la préceptrice allemande, au bout de la table, comme pour savoir qui a fait le calcul."),
    P("Je n'ai rien fait. Elle a appris la règle de trois avec moi, l'hiver dernier, sur des sacs de farine. Elle l'a appliquée toute seule. C'est la première fois que je la vois gouverner."),
    CHOIX([
      { t: "Approuver d'un signe de tête, devant le conseil.", tag: "Approuver", effets: { alexandra: 1, traits: { discipline: 0.5 } }, suite: [
        N("Adelheid hoche la tête. Le meunier le voit. Le trésorier aussi. L'affaire est votée en deux minutes."),
        P("Ils ont attendu mon signe. Elle ne l'a pas vu, heureusement. Il faudra qu'un jour ils n'attendent plus rien de moi.")
      ] },
      { t: "Ne rien montrer. Regarder par la fenêtre.", tag: "Rien", effets: { alexandra: 3, traits: { empathie: 1 } }, suite: [
        N("Adelheid regarde par la fenêtre, la cour, les gelées sur les pavés."), N("Le meunier cherche son regard, ne le trouve pas, se tourne vers Alexandra. L'affaire est votée en cinq minutes. C'est plus long. C'est mieux."),
        P("Ils ne m'ont pas trouvée. Ils l'ont trouvée, elle. Il faut qu'ils prennent l'habitude.")
      ] }
    ]),
    N("Après le conseil, dans l'escalier, Alexandra rattrape sa préceptrice. Elle descend les marches deux par deux, comme une enfant."), N("Puis elle se rappelle qu'elle porte une robe longue, et ralentit, comme une dame."),
    D("alexandra", "joie", e => "Six cents sacs, " + appel(e) + ". J'ai fait le calcul dans ma tête, pendant que le chapelain parlait. Il parle très longtemps. C'est pratique pour calculer."),
    A("neutre", "Tu aurais pu le faire sur ton carnet."),
    D("alexandra", "joie", "Non. Il fallait qu'ils voient que je l'avais dans la tête. Sur un carnet, c'est un calcul. Dans la tête, c'est une décision. C'est toi qui me l'as appris."),
    P("Je ne lui ai jamais appris ça. Je crois que c'est le Gouverneur, à Trières, l'an dernier. Ou son père. Ou personne. Elle invente, maintenant."),
    SI(licht, [
      ENTRE("licht", "neutre"),
      N("En bas, dans la cour, Licht fait faire l'exercice aux six hommes qui restent de la garnison. Il a été nommé caporal en septembre, faute d'autres caporaux."), N("Il crie les ordres d'une voix qui ne mue plus, une voix d'homme, qu'elle ne lui connaissait pas."),
      D("licht", "joie", "Adelheid ! Le sergent dit que je crie mieux que lui ! Il dit que j'ai une voix de place d'armes !"),
      D("alexandra", "joie", "Il crie aussi la nuit. En dormant. Les gardes l'entendent depuis le rempart. Des ordres de char."),
      N("Licht rougit jusqu'aux oreilles. Alexandra rit. Pas le rire d'une petite fille : un rire plus bas, plus bref, qui finit avant qu'on ait eu le temps de le partager."),
      SORT("licht")
    ]),
    SORT("alexandra"),
    ALLER("c9m_miroir")
  ]);

  LC.scene("c9m_miroir", { acte: 38, titre: "Le Silence", lieu: "appartements", nomLieu: "Les appartements de la Duchesse, le grand miroir", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Novembre. La Duchesse fait venir sa fille devant le grand miroir de Venise, pour essayer la robe d'hiver. Bleu nuit, col haut, manches longues. Une robe de femme."),
    ENTRE("duchesse", "neutre"),
    N("Alexandra se regarde. Elle a quinze ans. Elle a grandi de près d'une main depuis juillet."), N("Les cheveux relevés, la ligne des épaules, la taille marquée. Son visage a perdu ses joues d'enfant ; il a gardé ses yeux, qui rient avant le reste."),
    D("duchesse", "triste", "Tu as les épaules de ta grand-mère."),
    N("Alexandra se retourne vers la porte, où attend sa préceptrice. Leurs yeux sont à la même hauteur. Exactement la même. Ça s'est fait pendant l'automne, un centimètre après l'autre."),
    EFFETS({ drapeaux: { alexAdulte: true } }),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Alors, " + appel(e) + " ? Tu me reconnais ?"),
    CHOIX([
      { t: "« Non. Et c'est très bien. »", tag: "Non", effets: { alexandra: 3, traits: { empathie: 1 } }, suite: [A("neutre", "Non. Et c'est très bien. On ne doit jamais reconnaître tout à fait quelqu'un qu'on a éduqué.")] },
      { t: "« Oui. Tu te tiens comme moi. »", tag: "Oui", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [A("neutre", "Oui. Tu te tiens comme moi. Le menton, les épaules, les mains derrière le dos."), D("duchesse", "neutre", "C'est bien ce qui m'inquiète, mademoiselle Stein.")] }
    ]),
    SORT("duchesse"), SORT("alexandra"),
    N("Le même soir, la radio de la garnison se tait."),
    ENTRE("soldat-colonie", "neutre"),
    N("Pas une panne. Un silence. Les opérateurs de la Colonie restent toute la nuit devant le poste, les écouteurs sur les oreilles. Rien."), N("Puis, vers cinq heures du matin, une voix. Une seule. En allemand. Celle du Gouverneur, légère, avec un sourire dedans, qu'on entend jusque dans la cour."),
    V("La radio", "« …L'ennemi de l'intérieur est de retour… Fiers soldats du Reich… ne faites pas honte à la patrie… corrigez cet affront… éliminez cette souillure… Heil Io. »"),
    N("Puis plus rien. Plus jamais rien, ni le lendemain, ni le jour d'après."),
    SORT("soldat-colonie"),
    P("« L'ennemi de l'intérieur. » Les tièdes. Vahl. Karl le disait : un jour, il faudra choisir. Ce jour-là est venu, à Trières, et je suis à Vermillon, devant un miroir de Venise."),
    ALLER("c9m_garnison")
  ]);

  LC.scene("c9m_garnison", { acte: 39, titre: "Les Canons", lieu: "remparts-hiver", nomLieu: "Les remparts, décembre", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Trois jours après le message, la garnison de la Colonie part. Toute. À l'aube, en camion, avec les radios, les mitrailleuses, les caisses."), N("Personne n'a reçu d'ordre : la radio est muette. C'est le sergent le plus ancien qui a décidé. Il dit qu'on ne laisse pas ses camarades se battre sans soi."),
    ENTRE("karl", "neutre"),
    N("Karl part avec eux. Il vient la voir avant, sur le rempart, dans le froid. Il a son manteau, son pistolet, et un sac. Il ne s'assoit pas."),
    D("karl", "neutre", "Stein. Je vais à Trières. Le Gouverneur a appelé. Je ne sais pas s'il est encore vivant. Je sais de quel côté je suis."),
    D("karl", "neutre", "Vous venez ?"),
    CHOIX([
      { t: "« Non. Ma mission est ici. »", tag: "Rester", effets: { alexandra: 3, colonie: -4, drapeaux: { resteDuche: true } }, suite: [
        A("neutre", "Non, Oberleutnant. Ma mission est ici."),
        D("karl", "neutre", "Votre mission était d'éduquer une duchesse pour la Colonie. La Colonie est en train de mourir à Trières. Votre mission est finie, Stein. Ce qui vous retient ici, ce n'est plus une mission."),
        A("neutre", "Je sais."),
        D("karl", "rireMoqueur", "…Au moins, vous le savez. C'est déjà ça. Adieu, Stein. Vous auriez fait une bonne radicale. Il vous manquait juste de ne pas avoir de cœur."),
        P("Il part. Il ne se retourne pas. Je ne le reverrai pas. Je le sais comme on sait le temps qu'il fera.")
      ] },
      { t: "« Je reste. Mais si le Gouverneur vit, dites-lui que je suis à mon poste. »", tag: "À mon poste", effets: { colonie: 1, alexandra: 1 }, suite: [
        A("neutre", "Je reste, Oberleutnant. Si le Gouverneur vit, dites-lui que je suis à mon poste. Avec la duchesse."),
        D("karl", "neutre", "Je lui dirai. Il rira. Il rit de tout, même des choses qui sont vraies."),
        N("Il part avec le dernier camion. Le camion disparaît sur la route de Trières, sous la neige qui commence.")
      ] }
    ]),
    SORT("karl"),
    SI(licht, [
      ENTRE("licht", "neutre"),
      N("Licht part aussi. Il est de la garnison ; il ne peut pas rester. Il monte dans le dernier camion, son casque d'écoute autour du cou, son paquetage sur l'épaule. Il se retourne, sur le marchepied."),
      D("licht", "neutre", "Je reviendrai, Adelheid. Quand ce sera fini. Dis à la duchesse que je reviendrai. Dis-le aussi à Père, si tu lui écris avant moi."),
      A("neutre", "Choisis bien ton char, Lili. Pas ton camp. Ton char. Celui qui a le meilleur chef."),
      D("licht", "joie", "C'est ce que je fais toujours."),
      N("Le camion démarre. Il agite la main par la bâche. Puis la neige le cache."),
      SORT("licht")
    ]),
    N("Les jours suivants, on entend les canons. Très loin, à l'est, du côté de Trières, par temps clair."), N("Un grondement sourd, des coups espacés, comme un orage qui ne se décide pas. Le quatrième jour, ils se taisent."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra monte sur le rempart avec sa préceptrice, chaque soir, pour écouter. Elle ne dit rien. Le quatrième soir, quand les canons se taisent, elle parle."),
    D("alexandra", "neutre", e => "C'est fini, " + appel(e) + " ? Qui a gagné ?"),
    A("neutre", "Je ne sais pas, Sophie. On le saura quand quelqu'un viendra. Ou quand personne ne viendra."),
    D("alexandra", "neutre", e => licht(e) ? "Et Licht ? Il est parti avec eux, ton frère." : "Et Licht ? Il est à Trières, ton frère."),
    P("Lili. Il est dans un char, à Trières, dans un camp ou dans l'autre. Je ne sais pas lequel."), P("Je ne sais pas s'il est vivant. Je ne le saurai peut-être jamais. C'est le prix de rester. Je l'ai payé sans le compter."),
    EFFETS({ famille: -4 }),
    SORT("alexandra"),
    ALLER("c9m_fin")
  ]);

  LC.scene("c9m_fin", { acte: 40, titre: "La Duchesse", lieu: "grande-salle", nomLieu: "La grande salle, le premier jour de l'année", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le premier jour de l'année, personne n'est venu de Trières. La route est vide, sous la neige."), N("Les barrières de la Feldgendarmerie ont été abandonnées ; les paysans ont fait du petit bois avec la rouge et blanche du pont du moulin."),
    N(e => vassal(e) ? "Un messager de Germie est venu, lui. Ferrand présente ses vœux à son vassal, et l'assure de sa protection « contre tout désordre venu de l'est ». Il propose une garnison. Une petite. Verte." : "Un messager de Germie est venu, lui. Ferrand présente ses vœux à son voisin et ami, et propose de l'aider « contre tout désordre venu de l'est ». Il propose une garnison. Une petite. Verte."),
    ENTRE("alexandra", "determination"),
    SI(ducMort, [N("Alexandra préside la grande salle, sur le siège de son père. Il ne paraît plus trop grand pour elle.")], [ENTRE("duc", "neutre"), N("Le Duc préside la grande salle. Alexandra est debout à sa droite. Elle parle plus que lui, maintenant, au conseil. Il la laisse faire. Il a l'air soulagé.")]),
    D("alexandra", "determination", e => "La Colonie est partie, " + appel(e) + ". Germie offre de la remplacer. Mon peuple n'a jamais été aussi libre, et jamais aussi seul. Qu'est-ce que je réponds au messager ?"),
    CHOIX([
      { t: "« Accepte. Une petite garnison verte vaut mieux qu'un grand vide. »", tag: "Germie", effets: { alexandra: 1, colonie: -3, fn: rom("romGermie", 0.5), drapeaux: { fin9m: "germie" } }, suite: [A("neutre", "Accepte. Une petite garnison verte vaut mieux qu'un grand vide, cet hiver. Si la Colonie revient, tu choisiras. Si elle ne revient pas, tu auras choisi le bon voisin."), D("alexandra", "neutre", "Tu me conseilles Germie ? Toi ?"), A("neutre", "Je te conseille de survivre. C'est le seul conseil que je t'aie jamais donné.")] },
      { t: "« Refuse. Attends de savoir qui a gagné à Trières. »", tag: "Attendre", effets: { colonie: 3, traits: { lucidite: 1 }, drapeaux: { fin9m: "attendre" } }, suite: [A("neutre", "Refuse. Poliment. Attends de savoir qui a gagné à Trières. Quel que soit le vainqueur, il reviendra un jour. Il ne faudra pas qu'il trouve des soldats verts dans ta cour."), D("alexandra", "neutre", "Et si personne ne revient ?"), A("neutre", "Alors tu auras attendu pour rien. Ça arrive. C'est moins grave que d'avoir choisi trop tôt.")] },
      { t: "« Ce n'est pas à moi de répondre. C'est ton peuple. »", tag: "Elle", effets: { alexandra: 3, traits: { empathie: 1 }, drapeaux: { fin9m: "alexandra" } }, suite: [A("neutre", "Ce n'est pas à moi de répondre, Sophie. C'est ton peuple. C'est ta salle. Tu n'as plus besoin de moi pour ça."), N("Alexandra la regarde longtemps. Puis elle se tourne vers le messager de Germie."), D("alexandra", "determination", "Dites au roi Ferrand que Vermillon le remercie de ses vœux, et qu'il les lui rend. Pour la garnison, nous y penserons au printemps. Quand nous saurons qui, à l'est, est encore debout.")] }
    ]),
    N("Le soir, Adelheid monte seule sur le rempart. La route de Trières, sous la neige, vide jusqu'à l'horizon. Pas une lumière. Pas un projecteur. Personne, à Trières, pour appuyer sur un bouton."),
    P("Je suis une officière de la Colonie, sans Colonie. Une préceptrice dont l'élève n'a plus besoin."), P("Une sœur sans nouvelles de son frère. Il ne me reste qu'une chose : elle. C'est peut-être assez. Je ne sais pas encore."),
    SORT("alexandra"), SI(e => !ducMort(e), [SORT("duc")]),
    EFFETS({ drapeaux: { fin9: "medieval" } }),
    FIN()
  ]);

  Object.keys(LC.scenes).filter(id => id.startsWith('c9m_')).forEach(id => { LC.scenes[id].age = 15; });
})();
