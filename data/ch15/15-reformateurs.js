/* Chapitre XV — route réformatrice : « Les Murs de Trières ». De juin à juillet.
   Adel monte au nord avec ce qu'elle peut prendre, pour casser le siège de Trières avant que Romen n'arrive à la tour du portail.
   Une seule bataille, de nuit, le 16 juin. Puis l'attente du portail, et deux fins :
     partiel  la Colonie tient, mal, et paie ; le portail s'ouvre sur une commission de Berlin ; les réformateurs gardent Trières et font leurs réformes
     echec    la ville basse tombe ; les survivants tiennent la tour ; le portail s'ouvre, et c'est elle qui sort.
   Le compte (drapeaux.rf.score) : def + moral + ligue/2 − ennemi, plus ce que la marche et la nuit ont donné. */
(function () {
  const LC = window.LA_COLONIE;
  const { F, f, et, R12, lichtLa, capLa, pal, ligueNom, brauerLa, vol, mort, nb, d, appel, Appel, ducMort } = LC.cR;
  const S = (id, o, l) => LC.scene(id, Object.assign({ tenue: "colonie" }, o), l);
  const alexVient = e => F(e).alexVient === true;
  const avion = e => F(e).avion !== "perdu" && F(e).brauer !== "prisonnier" && F(e).vols > 0;
  const lichtTr = e => lichtLa(e) && F(e).lichtOu === "trieres";
  const lichtCol = e => lichtLa(e) && F(e).lichtOu !== "trieres";
  const SEUIL = 7;
  const score = e => { const r = F(e); return r.def + r.moral + Math.floor(r.ligue / 2) - r.ennemi + (r.bonus || 0); };
  LC.cR.score = score; LC.cR.SEUIL = SEUIL;

  S("c15f_debut", { debutChapitre: 15, acte: 73, titre: "Les Murs de Trières", carte: ["Chapitre XV", "Les Murs de Trières"], lieu: "cour-defile", nomLieu: "Vermillon, la cour du château, le 1er juin", garde: "faible", presents: [] }, [
    EFFETS({ fn: e => { e.drapeaux.colonieFigee = true; e.drapeaux.colonieCachee = true; e.jauges.soupcons = 0; F(e).bonus = 0; F(e).ennemi += 5; } }), // les légions de Marcian devant Trières
    N("Le 1er juin, la colonne se rassemble dans la cour du château. Ce n'est pas une grande colonne. Il y a les Allemands qui restent de la garnison, avec leurs deux mitrailleuses lourdes, trois camions dont un qui roule au carburant de l'alambic, et ce que la Ligue a pu donner."),
    N(e => F(e).ligue >= 5 ? "La Ligue a donné beaucoup : mille quatre cents hommes, dont trois cents qui savent tirer, et deux cents chevaux. Le doyen des ducs est venu lui-même, à soixante-sept ans, sur une mule." : F(e).ligue >= 2 ? "La Ligue a donné ce qu'elle pouvait : six cents hommes de la levée, des piques, quatre-vingts fusils, et des chevaux de labour." : "La Ligue n'a presque rien donné. Le doyen a signé avec Ferrand. Il reste cent cinquante garçons de la levée de Vermillon, qui sont venus d'eux-mêmes."),
    SI(e => lichtCol(e), [N("Le Panzer est au milieu de la cour. Licht a peint sur la tourelle, à la chaux, le blason de Vermillon à côté de la croix. Personne ne lui a demandé de l'effacer.")]),
    ENTRE("alexandra", "determination"),
    D("alexandra", "determination", e => "Je viens, " + appel(e) + ". La levée me suit, pas toi. Si je reste ici, la moitié rentrera chez elle avant la Sorne."),
    SI(e => F(e).gisement === "perdu", [D("alexandra", "neutre", "Ferrand a laissé quatre mille hommes au gisement. Ils ne viendront pas au château : ils ont ce qu'ils voulaient. Ma mère tiendra les murs avec les vieux et les cuisiniers.")]),
    CHOIX([
      { t: "Elle vient. Elle commande la levée, à côté de la colonne.", tag: "Elle vient", effets: { alexandra: 4, fn: et(f("ligue", 1), e => { F(e).alexVient = true; }) }, suite: [
        A("neutre", "Tu viens. Tu commandes la levée. Moi, la colonne. On se parle tous les soirs, et le matin avant de partir. Si je dis de reculer, tu recules."),
        D("alexandra", "neutre", "Si tu dis de reculer pour une bonne raison."),
        A("neutre", "Il n'y en a pas d'autre.")
      ] },
      { t: "Elle reste. Vermillon a besoin de sa duchesse plus que Trières.", tag: "Elle reste", verrou: e => e.jauges.alexandra >= 30, raison: "Elle ne t'écoutera pas.", effets: { alexandra: -3, fn: et(f("def", 1), e => { F(e).alexVient = false; }) }, suite: [
        A("neutre", e => "Tu restes. Si tu viens, et qu'il t'arrive quelque chose, la Ligue n'existe plus le lendemain." + (F(e).gisement === "perdu" ? " Et Ferrand a quatre mille hommes à trois kilomètres d'ici." : "") + " Je prends la levée. Tu me donnes ton meilleur capitaine."),
        D("alexandra", "froide", "Je te donne mon meilleur capitaine. Tu me le ramènes."),
        N("Elle reste sur les marches pendant que la colonne sort. Elle ne lève pas la main. La levée, en passant sous la porte, se retourne vers elle, rang par rang.")
      ] }
    ]),
    SORT("alexandra"),
    ENTRE("clovis", "neutre"),
    D("clovis", "neutre", "Je sais monter mieux que tous vos estafettes. J'aurai seize ans cet été. Ma sœur avait quatorze ans au conseil, le jour où on a fermé les portes. Elle était dans la salle."),
    CHOIX([
      { t: "« Non. Tu gardes la porte avec ta mère. »", tag: "Non", effets: { fn: e => { F(e).clovis = "reste"; } }, suite: [
        A("neutre", "Non. Si on revient, il faut que quelqu'un nous ouvre. Tu gardes la porte avec ta mère."),
        D("clovis", "moue", "Garder la porte."),
        N("Il garde la porte. Il monte sur le chemin de ronde pour regarder la colonne jusqu'à ce qu'elle passe la crête.")
      ] },
      { t: "« Estafette. Tu portes les messages entre la levée et la colonne, et tu ne t'approches pas des murs. »", tag: "Estafette", effets: { fn: et(f("ligue", 1), e => { F(e).clovis = "estafette"; }) }, suite: [
        A("neutre", "Estafette. Entre la levée et la colonne. Tu ne t'approches pas à moins de deux kilomètres des murs. Si tu me désobéis une fois, je te renvoie avec une escorte et tout le monde saura pourquoi."),
        D("clovis", "neutre", "Oui, Oberleutnant."),
        N("Il le dit en allemand. Il l'a appris à l'école, l'hiver dernier, avec un Gefreiter de Brême.")
      ] }
    ]),
    SORT("clovis"),
    ALLER("c15f_marche")
  ]);

  S("c15f_marche", { acte: 74, titre: "La Route du nord", lieu: "village-brule", nomLieu: "La route de Trières, du 3 au 12 juin", garde: "faible", presents: [], pointReprise: true }, [
    N("Romen a brûlé la campagne autour de Trières sur trente kilomètres, pour que la ville ne reçoive rien. Les villages sont vides. Dans les puits, des chevaux morts. Les gens sont partis dans les bois, ou vers le sud, sur les routes, avec des charrettes à bras."),
    N(e => F(e).hiver === "exercice" ? "Dans les villages qui restent, on regarde passer la colonne sans rien dire. On ne vend rien. On ne donne pas de guide. À Malbec, quelqu'un a écrit à la chaux sur le mur de l'église : « LES ALLEMANDS REPARTIRONT »." : "Dans les villages qui restent, on vend du pain à la colonne, et on donne des guides. À Malbec, le maître d'école sort sur la place avec ses élèves, qui récitent une phrase en allemand, chacun la sienne. Le Feldwebel Haas en reconnaît deux."),
    SI(e => F(e).hiver !== "exercice", [EFFETS({ fn: f("bonus", 1) })]),
    N("Il y a trois routes pour monter à Trières. Le canal, en quatre jours, à découvert, avec l'écluse de Saint-Gall, que Romen garde. Les collines, en sept jours, par des chemins où les camions ne passent qu'en poussant. Et, d'après le fils du meunier de Hautbois, un chemin de bergers par la forêt, en cinq jours, que personne ne garde parce que personne ne le connaît."),
    CHOIX([
      { t: "Le canal. Quatre jours. On force l'écluse.", tag: "Le canal", effets: { fn: et(f("pertes", 14), f("pertesL", 60), f("bonus", 1), e => { F(e).route = "canal"; }) }, suite: [
        A("neutre", "Le canal. Chaque jour compte. On force l'écluse de nuit."),
        N("On force l'écluse de nuit. Il y a quatre-vingts hommes de Romen dedans, qui se battent jusqu'au dernier, dans l'eau, au milieu des portes. On perd quatorze Allemands et soixante hommes de la levée. On arrive en vue de Trières le 8 juin, quatre jours avant ce que Kessler attendait.")
      ] },
      { t: "Les collines. Sept jours, mais on arrive entiers.", tag: "Les collines", effets: { fn: et(f("bonus", -1), e => { F(e).route = "collines"; }) }, suite: [
        A("neutre", "Les collines. On arrive tard, mais on arrive tous."),
        N("On arrive tous, le 12 juin, couverts de poussière, avec un camion de moins, laissé dans un ravin. Kessler, à la radio, dit qu'ils ont entendu la mine creuser sous le rempart est pendant la nuit. On l'entend en posant l'oreille sur les pavés de la tour.")
      ] },
      { t: "Le chemin des bergers, avec le fils du meunier.", tag: "Les bergers", verrou: e => F(e).ligue >= 3, raison: "Personne de la Ligue n'est là pour vous guider.", effets: { fn: et(f("bonus", 2), e => { F(e).route = "bergers"; }) }, suite: [
        A("neutre", "Le chemin des bergers. On laisse les camions avec vingt hommes au gué, ils prendront la route du canal quand on aura attiré Romen ailleurs."),
        N("Cinq jours de forêt, sous les hêtres, sans voir le ciel. Le fils du meunier marche devant avec un bâton. Il connaît chaque source. Le 10 juin, la colonne sort du bois sur les collines au sud de Trières, à quatre kilomètres des lignes de Romen, sans qu'un seul de leurs éclaireurs l'ait vue.")
      ] }
    ]),
    SI(e => avion(e), [
      N("Brauer les rejoint en l'air le dernier jour, avec le carburant de l'alambic. Il tourne au-dessus de la colonne en battant des ailes, puis il pique vers Trières pour regarder, et revient. Il largue un sac lesté au milieu de la colonne. Dedans, un plan des lignes de Romen, au crayon, sur une page de son carnet de vol."),
      EFFETS({ fn: et(vol(1), f("bonus", 1)) })
    ]),
    ALLER("c15f_collines")
  ]);

  S("c15f_collines", { acte: 75, titre: "Trières assiégée", lieu: "trieres-siege", nomLieu: "Les collines au sud de Trières, le 14 juin", garde: "faible", presents: [] }, [
    N("D'ici, on voit tout. La ville, avec ses remparts neufs de la Colonie et ses vieux remparts d'Argoos, la cheminée de l'usine, la tour du portail au nord-est, plus haute que tout. Autour, à deux kilomètres, les lignes de Romen : des fossés, des palissades, des camps carrés, des tours de bois roulantes, et des tentes jusqu'à l'horizon."),
    N("Au nord, les bannières vertes de Ferrand, et ses tubes de bronze en batterie, qui tirent sur la ville toutes les dix minutes. À l'est, devant la tour du portail, un monticule de terre fraîche, gardé par une légion entière. C'est la tête de la mine."),
    N("La radio de la colonne réussit à joindre Trières à la troisième tentative. C'est Kessler. Vahl a reçu un éclat de bombarde à la hanche le 2 juin. Il commande depuis un lit, dans son bureau."),
    ENTRE("kessler", "fatigue"),
    D("kessler", "fatigue", e => "Deux mille six cents hommes debout. " + (F(e).mun >= 4 ? "Deux semaines de cartouches." : "Six jours de cartouches, si on ne tire que quand on voit.") + " La mine sera sous la tour vers le 20. Rehberg dit que le portail, ce sera après le 15 juillet. On ne tiendra pas jusque-là si la tour saute."),
    D("kessler", "fatigue", "Je peux faire une sortie dans la nuit du 16 avec huit cents hommes et les chars qui roulent, par la porte sud, vers vous. Ça ne marche que si vous frappez en même temps. Où vous frappez, c'est à vous de décider. Vous voyez mieux que moi."),
    SI(e => lichtTr(e), [D("kessler", "neutre", "Votre frère commande les chars de la sortie. Il en reste quatre. Il a demandé que je vous dise qu'il va bien. Je vous le dis.")]),
    SI(e => F(e).brauer === "prisonnier", [D("kessler", "neutre", "Et votre pilote est vivant. Ferrand l'expose dans une cage de fer devant sa tente, au nord, pour que nos guetteurs le voient. Il y est depuis trois semaines.")]),
    SORT("kessler"),
    N("Il y a trois endroits où frapper. Adelheid les regarde l'un après l'autre à la jumelle, pendant une heure, sans rien dire."),
    CHOIX([
      { t: "La tête de la mine, à l'est. Si la tour saute, il n'y a plus de portail, plus de Colonie.", tag: "La mine", effets: { fn: et(f("bonus", 1), e => { F(e).cible = "mine"; }) }, suite: [
        A("neutre", "La mine. Le reste peut attendre. Si la tour tient jusqu'au portail, on a gagné, même si on perd tout le reste."),
        N("C'est l'endroit le mieux gardé. Une légion entière, six mille hommes, qui dorment à côté de leur trou.")
      ] },
      { t: "Le camp de Marcian, au centre. Le petit-fils de l'empereur commande le siège. Sans lui, Romen hésite.", tag: "Marcian", effets: { fn: e => { F(e).cible = "marcian"; } }, suite: [
        A("neutre", "Le camp du commandement. Marcian. Romen est une armée qui obéit à un seul homme. Si on le prend, ou si on le tue, personne n'osera décider à sa place avant que la nouvelle aille à l'empereur et revienne."),
        N("C'est un pari. Adelheid le sait. Elle le dit à Kessler par radio, avec ces mots-là.")
      ] },
      { t: "Le camp de Ferrand, au nord. Ses tubes, sa poudre. Et la cage.", tag: "Ferrand", effets: { fn: e => { F(e).cible = "ferrand"; } }, suite: [
        A("neutre", "Ferrand. Ses tubes tirent sur la ville tous les jours. Ses hommes sont les moins bons, et ils le savent depuis le gisement. Si on les casse, Romen a un trou au nord, et la ville respire."),
        SI(e => F(e).brauer === "prisonnier", [P("Et Brauer est dans une cage devant sa tente. Je ne le dis pas à Kessler. Elle le sait.")])
      ] }
    ]),
    SI(e => avion(e), [
      N("Brauer s'est posé dans un pré derrière les collines. Il reste au moteur de quoi faire un vol, d'après le mécanicien. Un seul."),
      ENTRE("pilote", "neutre"),
      D("pilote", "neutre", "Oberleutnant. Je peux passer au-dessus de la ville au moment de la sortie, pour leur faire lever la tête. Ou je peux porter les deux bombes de l'armurier sur ce que vous visez. Je ne remonterai pas beaucoup après. Ce moteur ne tient plus que par habitude."),
      CHOIX([
        { t: "Les bombes, sur la cible. Et tu te poses où tu peux.", tag: "Les bombes", effets: { fn: et(vol(1), f("bonus", 2), e => { F(e).dernierVol = "bombes"; }) }, suite: [
          A("neutre", "Les bombes. Sur la cible. Ensuite, tu te poses où tu peux, et tu restes vivant."),
          D("pilote", "neutre", "C'est un ordre ?"),
          A("neutre", "C'est un ordre."),
          D("pilote", "neutre", "Bien.")
        ] },
        { t: "Au-dessus de la ville, pour que Trières le voie. Ils tiennent depuis deux mois.", tag: "Sur la ville", effets: { fn: et(vol(1), f("moral", 2), e => { F(e).dernierVol = "ville"; }) }, suite: [
          A("neutre", "Au-dessus de la ville. Bas. Qu'ils voient la croix sous les ailes. Ils n'ont rien vu venir de chez nous depuis le 20 avril."),
          D("pilote", "neutre", "Je passerai sur la place de l'arsenal. Et sur l'hôpital, pour les blessés."),
          N("Il dit « les blessés » comme s'il en connaissait certains. Il en connaît : il en a ramené trois de Vermillon, au printemps, couchés dans le fuselage, à la place de la radio.")
        ] }
      ]),
      SORT("pilote")
    ]),
    ALLER("c15f_nuit")
  ]);

  S("c15f_nuit", { acte: 76, titre: "La Nuit du 16 juin", lieu: "trieres-siege", nomLieu: "Trières, la nuit du 16 au 17 juin", nuit: true, garde: "faible", presents: [], pointReprise: true }, [
    N("À une heure du matin, la colonne descend des collines sans lumière. Les hommes de la levée ont enveloppé les sabots des chevaux dans des chiffons. Les Allemands ont noirci leurs casques à la suie."),
    N("À deux heures dix, la porte sud de Trières s'ouvre. Kessler sort avec huit cents hommes et les chars, phares éteints, et la ville entière se met à tirer sur les lignes de Romen, de tous les créneaux, pour couvrir le bruit des moteurs."),
    SI(e => F(e).dernierVol === "ville", [N("À deux heures vingt, le moteur. Brauer passe au-dessus de la ville, très bas, dans la lueur des incendies, avec ses feux de position allumés, pour que tout le monde le voie. Sur les remparts, on crie. On l'entend des collines.")]),
    SI(e => F(e).dernierVol === "bombes", [N("À deux heures vingt, le moteur. Brauer pique sur la cible dans le noir, guidé par les incendies. Les deux bombes tombent à trente mètres l'une de l'autre. Puis le bruit du moteur s'éloigne vers le sud, irrégulier, et on ne l'entend plus.")]),
    SI(e => F(e).cible === "mine", [
      N("La colonne arrive sur la tête de la mine par le sud-est, en contournant le camp de la légion. Les sentinelles de Romen crient. Les deux mitrailleuses lourdes s'ouvrent à cent mètres sur les tentes. La légion se lève en désordre, sans armures, et vient quand même."),
      N("Il faut tenir le monticule le temps que les pionniers descendent dans la galerie avec les charges. Les légionnaires arrivent par vagues, en carré, avec leurs boucliers.")
    ]),
    SI(e => F(e).cible === "marcian", [
      N("La colonne arrive sur le camp du commandement par le sud, à travers les lignes de bagages, là où il n'y a que des valets. Les tentes de l'état-major sont éclairées. On voit des hommes en manteau rouge sortir, regarder, rentrer chercher leurs armes."),
      N("La grande tente de Marcian est au centre, entourée de sa garde, deux cents hommes à pied, en cuirasse dorée. Ils ne se replient pas.")
    ]),
    SI(e => F(e).cible === "ferrand", [
      N("La colonne arrive sur le camp de Ferrand par l'ouest, le long du ruisseau. Les hommes de Germie dorment à côté de leurs tubes. Les mitrailleuses s'ouvrent sur les batteries, la levée entre dans le camp avec les piques."),
      N("Ferrand se lève en chemise. Il crie des ordres que personne n'entend. Ses tubes ne tirent pas : la poudre est dans les chariots, à cent mètres, et les chariots brûlent.")
    ]),
    N("À trois heures, un messager de la levée arrive, en sang, à pied. Le flanc gauche cède. Une cohorte de Romen, venue du camp voisin, prend la levée à revers. Il faut décider vite."),
    CHOIX([
      { t: "Envoyer la réserve, les vingt derniers Allemands, sur le flanc gauche.", tag: "La réserve", effets: { fn: et(f("bonus", 1), f("pertes", 9), e => { F(e).flanc = "reserve"; }) }, suite: [
        A("neutre", "La réserve. Sur le flanc gauche. Maintenant."),
        N("Les vingt derniers Allemands de la colonne courent vers le flanc gauche avec une mitrailleuse et des grenades. Neuf ne reviendront pas. Le flanc tient.")
      ] },
      { t: "Tout pousser sur la cible. Le flanc tiendra ou ne tiendra pas.", tag: "La cible", effets: { fn: et(f("bonus", 2), f("pertesL", 300), e => { F(e).flanc = "cible"; }) }, suite: [
        A("neutre", "Non. Tout sur la cible. Le flanc tient ou ne tient pas. Si on finit ici, ça ne comptera plus."),
        N("La levée tient le flanc trois quarts d'heure, seule, puis elle cède. Trois cents hommes restent sur le terrain. Mais pendant ces trois quarts d'heure, la colonne a fini ce qu'elle était venue faire.")
      ] },
      { t: "Faire reculer tout le monde vers la porte sud, avec Kessler.", tag: "Le repli", effets: { fn: et(f("bonus", -2), f("pertes", 4), e => { F(e).flanc = "repli"; }) }, suite: [
        A("neutre", "Repli général vers la porte sud. On rejoint Kessler. On entre dans la ville."),
        N("La colonne recule en ordre, la levée derrière elle, en tirant. Elle entre dans Trières à quatre heures, par la porte sud. Elle n'a pas fini ce qu'elle était venue faire. Elle est entière, ou presque.")
      ] }
    ], { minuteur: 9 }),
    SI(e => alexVient(e), [
      N("Alexandra est au flanc gauche avec la levée. Elle a perdu son cheval. On la voit, dans la lueur des tentes qui brûlent, debout sur un chariot renversé, avec un fusil, à crier des noms."),
      SI(e => F(e).flanc === "cible", [N("Elle prend une flèche dans le bras gauche, au-dessus du coude. Elle casse la hampe elle-même, et continue de crier des noms."), EFFETS({ fn: e => { F(e).alexBlessee = true; } })])
    ]),
    EFFETS({ fn: e => { const r = F(e); r.score = score(e) + (r.cible === "mine" ? 1 : r.cible === "marcian" ? (e.traits.lucidite >= 12 ? 3 : -1) : 1) + (r.mun >= 3 ? 1 : 0); } }),
    SI(e => F(e).cible === "mine", [
      SI(e => F(e).score >= SEUIL, [N("À quatre heures dix, les pionniers remontent de la galerie en courant. Le monticule se soulève. La mine de Romen s'effondre sur trois cents mètres, avec les mineurs dedans. La tour du portail est sauve.")],
        [N("Les pionniers ne remontent pas. À cinq heures, la légion reprend le monticule. La mine est abîmée, pas détruite. Les mineurs de Romen y redescendent à midi.")])
    ]),
    SI(e => F(e).cible === "marcian", [
      SI(e => F(e).score >= SEUIL, [N("À quatre heures, la garde de Marcian cède. Marcian lui-même est blessé, une balle dans l'épaule, et emmené par ses hommes vers le nord, sur un brancard de lances. Le camp de commandement brûle. Pendant deux jours, personne, dans l'armée de Romen, ne donne d'ordre.")],
        [N("La garde de Marcian ne cède pas. À cinq heures, il faut reculer, en laissant devant sa tente quarante Allemands et deux cents hommes de la levée. Marcian n'est pas sorti de sa tente. Il n'en a pas eu besoin."), EFFETS({ fn: et(f("pertes", 40), f("pertesL", 200)) })])
    ]),
    SI(e => F(e).cible === "ferrand", [
      N("Le camp de Germie brûle jusqu'au matin. Les tubes sont encloués, la poudre a sauté. Ferrand s'est enfui à cheval vers le nord, en chemise, avec sa garde."),
      SI(e => F(e).brauer === "prisonnier", [
        N("La cage est devant la tente royale. Adelheid l'ouvre avec la clé qu'elle prend sur le garde mort. Brauer est assis dedans, maigre, avec une barbe de trois semaines. Il se lève sans aide."),
        ENTRE("pilote", "fatigue"),
        D("pilote", "fatigue", "Oberleutnant. Ils m'ont fait regarder la ville tous les jours. Je peux vous dire où sont toutes leurs batteries."),
        SORT("pilote"),
        EFFETS({ fn: et(f("moral", 1), e => { F(e).brauer = "libere"; }) })
      ])
    ]),
    SI(e => lichtTr(e) || lichtCol(e), [
      SI(e => F(e).score < SEUIL - 3, [
        N(e => lichtTr(e) ? "Les chars de la sortie de Kessler arrivent sur le fossé de Romen à trois heures et quart. Le premier s'enlise. Le deuxième, celui de Licht, passe. Il tire jusqu'à ce qu'une charge de poudre lancée d'un fossé explose sous la tourelle." : "Le Panzer de Licht arrive sur le fossé de Romen à trois heures et quart. Il passe, tire, avance. Une charge de poudre lancée d'un fossé explose sous la tourelle."),
        N("On le retrouve le lendemain, dans le char, avec son équipage. Il a la main sur le laryngophone, comme s'il allait dire quelque chose."),
        EFFET("mort:licht"),
        EFFETS({ fn: et(mort("lichtMort15", "Licht Stein"), e => { d(e).lichtMort = true; }) })
      ], [
        N("Le char de Licht rentre à l'aube par la porte sud, couvert de boue jusqu'à la tourelle, avec un blessé de la levée couché sur le capot moteur. Licht descend, regarde autour de lui, cherche quelqu'un des yeux, et trouve sa sœur.")
      ])
    ]),
    SI(e => F(e).dernierVol === "bombes", [
      SI(e => F(e).score >= SEUIL - 1, [N("Brauer s'est posé sur le ventre dans un champ de seigle, à six kilomètres au sud. On le retrouve le soir, assis sur l'aile, avec une jambe cassée, en train d'écrire son carnet de vol."), EFFETS({ fn: e => { F(e).brauer = "blesse"; F(e).avion = "perdu"; } })],
        [N("Brauer ne rentre pas. On retrouve l'avion trois jours plus tard, dans un bois au sud de la ville, à l'envers, les ailes arrachées par les arbres. Il est dans le cockpit. Son carnet de vol est dans sa poche de poitrine, à jour. La dernière ligne est : « Vol n° 21. Départ 2 h 05. »"), EFFETS({ fn: et(mort("brauerMort", "Leutnant Brauer"), e => { F(e).brauer = "mort"; F(e).avion = "perdu"; }) })])
    ]),
    ALLER("c15f_juillet")
  ]);

  S("c15f_juillet", { acte: 77, titre: "Juillet", lieu: e => F(e).score >= SEUIL ? "toits" : "trieres-guerre", nomLieu: "Trières, du 17 juin au 18 juillet", garde: "faible", presents: [] }, [
    SI(e => F(e).score >= SEUIL, [
      EFFETS({ fn: e => { e.drapeaux.fin15f = "partiel"; } }),
      SI(e => F(e).cible === "ferrand", [N("La mine de Romen saute le 23 juin à l'aube. Elle s'arrête à quarante mètres de la tour : les mineurs ont manqué de temps, ou de bois. Elle ouvre une brèche dans le rempart est, pas sous le portail. La légion monte à l'assaut de la brèche deux fois dans la journée. Kessler l'a fait garnir de sacs de sable et de deux mitrailleuses pendant la nuit. La légion redescend.")]),
      SI(e => F(e).cible === "marcian", [N("Pendant ces deux jours, les mineurs de Romen arrêtent de creuser. Personne ne leur a dit de continuer. Quand on leur en donne l'ordre, c'est pour reboucher la galerie.")]),
      N(e => F(e).cible === "marcian" ? "Romen ne donne pas d'assaut, ni le 18, ni le 19. Le 21, un héraut demande une trêve pour ramasser les morts. Le 24, l'armée de Romen commence à remonter vers le col, en ordre, avec ses bagages, sa légion de la mine et le brancard de Marcian." : "Romen donne encore deux assauts, le 19 et le 25 juin, sur le rempart est. Ils échouent. Le 30, un héraut demande une trêve pour ramasser les morts. Le 3 juillet, l'armée de Romen commence à remonter vers le col, en ordre, avec ses bagages."),
      N("Le Légat Severan reste. Il entre dans Trières le 4 juillet, à cheval, sous un drapeau blanc, avec son secrétaire. Il demande à voir le Gouverneur. On le conduit au lit de Vahl."),
      ENTRE("vahl", "fatigue"),
      ENTRE("legat", "neutre"),
      D("legat", "neutre", "Herr Gouverneur. L'empereur a compris qu'il ne prendrait pas votre tour cet été. Il a aussi compris qu'il la prendrait l'été prochain, si les choses restent ce qu'elles sont. Je viens vous demander ce que vous êtes prêt à laisser pour qu'elles changent."),
      D("vahl", "fatigue", "Je n'ai pas grand-chose. On vient de vous le montrer. Stein ?"),
      CHOIX([
        { t: "Le col et la Haute-Marche à Romen, et une frontière tracée par des arpenteurs des deux côtés.", tag: "Le col", effets: { fn: e => { F(e).paix = "col"; } }, suite: [
          A("neutre", e => (F(e).ultimatum === "ceder" ? "Le col, vous l'avez déjà. Nous le reconnaissons par traité." : "Le col et la Haute-Marche sont à Romen.") + " Une frontière tracée par des arpenteurs des deux côtés, avec des bornes de pierre. Pas de soldats de la Colonie au nord de la Sarre."),
          D("legat", "neutre", "C'est une frontière. L'empereur aime les frontières quand elles sont de son côté.")
        ] },
        { t: "La Ligue de l'Est libre et neutre, sous la garantie des deux.", tag: "La Ligue", verrou: e => F(e).ligue >= 3, raison: "Il n'y a plus assez de Ligue pour en faire quelque chose.", effets: { alexandra: 3, fn: et(f("ligue", 1), e => { F(e).paix = "ligue"; }) }, suite: [
          A("neutre", "La Ligue de l'Est neutre. Ni à vous, ni à nous. Garantie par les deux. Ses ducs commercent avec qui ils veulent, y compris Romen. La duchesse de Vermillon la préside, sans couronne."),
          D("legat", "neutre", "Sans couronne. On m'a dit qu'elle tenait à ce détail. Je le transmettrai."),
          N("Il sourit, très légèrement. C'est la première fois qu'Adelheid le voit sourire.")
        ] },
        { t: "Le pétrole : un dixième de ce que pompe le gisement, chaque année, livré à Romen.", tag: "L'huile", verrou: e => F(e).gisement !== "perdu", raison: "Le gisement est à Ferrand.", effets: { fn: e => { F(e).paix = "huile"; } }, suite: [
          A("neutre", "Un dixième du gisement, chaque année, livré à la frontière. Vous en avez besoin. Vos lampes marchent à l'huile de baleine. Berlin hurlera. Berlin hurle déjà."),
          D("legat", "neutre", "Un dixième. Vous êtes la première personne de chez vous qui me propose de l'argent au lieu de la peur. C'est nouveau. On verra si c'est mieux.")
        ] }
      ]),
      SI(e => F(e).brauer === "prisonnier", [N("Le traité rend les prisonniers des deux côtés. Ferrand rend le Leutnant Brauer le 10 juillet, à la porte nord, dans sa cage, qu'il a fait porter par quatre hommes. Brauer en sort seul. Il demande du café."), EFFETS({ fn: e => { F(e).brauer = "libere"; } })]),
      N("Le traité est signé le 9 juillet, dans le bureau de Vahl, sur une planche posée en travers de son lit. Le commissaire signe comme témoin. Il ne fait pas de commentaire. Il écrit dans son carnet après."),
      SORT("legat"), SORT("vahl")
    ], [
      EFFETS({ fn: e => { e.drapeaux.fin15f = "echec"; } }),
      N("La mine de Romen saute le 23 juin à l'aube, sous le rempart est. Une brèche de quarante mètres. La légion entre dans la ville basse par la brèche, et Ferrand par la porte nord, qu'il a fait sauter le même matin avec sa dernière poudre."),
      N("On se bat dans les rues pendant six jours. Kessler fait reculer tout le monde vers la citadelle et la tour du portail, rue par rue, en faisant sauter les maisons derrière eux. Le 29 juin, la Colonie tient la citadelle, la tour, la plaine du portail entre les deux, l'usine, et rien d'autre."),
      N("Romen ne donne plus d'assaut. Il n'en a pas besoin. Il tire sur la plaine avec les bombardes de Ferrand, et il attend que les cartouches finissent. Les cartouches finissent le 11 juillet. Après, on tire au coup par coup, avec les fusils des morts, et on met des baïonnettes au bout des manches de pioche."),
      SI(e => F(e).radicaux === "prison" || F(e).radicaux === "vahl", [N(e => "Le 12 juillet, Kessler fait sortir de prison les " + (F(e).radicaux === "vahl" ? "deux cent soixante-douze radicaux qui y restaient" : "trois cent douze radicaux") + ", et leur donne ce qui reste d'armes. Ils prennent les postes les plus exposés sans discuter. Ils savent ce qu'ils attendent, et ce qu'elle trouvera en arrivant.")]),
      N("Vahl ne quitte plus son lit. Le 14 juillet, il fait appeler l'Oberleutnant Stein, et il lui donne une enveloppe."),
      ENTRE("vahl", "fatigue"),
      D("vahl", "fatigue", "C'est mon rapport. Tout ce que j'ai fait depuis l'insurrection, avec les dates. Le commissaire a le sien. Je voudrais qu'il y en ait au moins un des deux qui soit lu par quelqu'un d'autre qu'elle."),
      D("vahl", "fatigue", "J'avais raison sur presque tout, Stein. Sur les écoles, sur la Ligue, sur les gens d'ici. J'avais tort sur une chose : je croyais qu'on pouvait faire tout ça et tenir en même temps, sans quelqu'un comme elle au-dessus. On ne peut pas. Pas encore. Peut-être jamais."),
      D("vahl", "fatigue", "Ne lui donnez pas l'enveloppe. Gardez-la."),
      SORT("vahl")
    ]),
    ALLER("c15f_portail")
  ]);

  S("c15f_portail", { acte: 78, titre: "Le Portail", lieu: e => d(e).fin15f === "echec" ? "portail-purge" : "portail", nomLieu: "Trières, la plaine du portail, le 19 juillet", garde: "faible", presents: [],
    finSuite: "Épilogue" }, [
    SI(e => d(e).fin15f !== "echec", [
      N("Le portail s'ouvre le 19 juillet, à cinq heures vingt, cent un jours après la date du printemps. Rehberg avait dit entre six et quatorze semaines. C'est quatorze semaines et demie. Il le note dans son registre, avec la mention : deuxième point de mesure."),
      N("Il sort neuf cents hommes, des camions, des munitions, des médecins, des sacs de courrier de neuf mois, et une voiture noire avec trois civils et un général de la Wehrmacht. La Direktorin ne sort pas. Elle a écrit."),
      ENTRE("commissaire", "neutre"),
      D("commissaire", "neutre", "Berlin envoie une commission. Berlin n'a rien reçu de nous depuis le convoi d'octobre. Ils auront tous mes rapports ce soir. Elle a écrit au Gouverneur, et à vous. C'est la même lettre."),
      EFFET("lettre"),
      V("La lettre de la Direktorin", "Vahl. Stein. Berlin m'a gardée parce que la Chancellerie voulait voir ce que deviendrait la Colonie sans moi. Je n'ai aucune nouvelle de vous depuis octobre. Si vous êtes en vie pour lire ceci, vous avez tenu sans moi. Je n'y comptais pas. La cour martiale est suspendue jusqu'à mon arrivée, à l'automne. Je lirai tout. Achenhaus."),
      D("commissaire", "neutre", "« Si vous êtes en vie. » Moi, j'avais parié que non. Je le note."),
      SORT("commissaire"),
      ALLER("c15f_reformes")
    ]),
    SI(e => d(e).fin15f === "echec", [
      N("Le 19 juillet, à cinq heures vingt, il reste sur la plaine du portail quatre cent dix hommes debout, dont cent soixante blessés qui tiennent un fusil. Romen tire depuis les toits de la ville basse. Personne ne regarde le miroir. Personne ne croit plus qu'il va s'ouvrir."),
      N("Il s'ouvre. Le verre devient blanc d'un coup, et la lumière éclaire toute la plaine, les morts, la tour, les sacs de sable, les visages, et les toits de la ville basse, où les arbalétriers de Romen baissent leurs armes pour regarder."),
      N("Il sort des chars. Ce n'est pas un convoi. Ce sont des chars, l'un derrière l'autre, qui sortent de la lumière en roulant déjà, et qui tournent tout de suite vers la ville basse, sans attendre d'ordre. Puis des camions bâchés, d'où sautent des hommes en noir. Puis des canons tractés. Puis une voiture."),
      N("La voiture s'arrête au milieu de la plaine, au milieu des morts. Une portière s'ouvre. On voit d'abord une botte, puis la visière d'une casquette, et l'ombre qu'elle fait sur un visage qu'on ne voit pas."),
      N("Kessler se met au garde-à-vous. Les radicaux sortis de prison se mettent au garde-à-vous, plus vite que les autres. Le commissaire traverse la plaine, son carnet à la main, et le tend sans un mot."),
      V("Une voix qu'Adelheid connaît", "Qui commande ici ?"),
      N("Personne ne répond tout de suite. Puis, de l'infirmerie, on entend Vahl demander qu'on l'aide à se lever."),
      P("Elle a dit qu'elle viendrait au printemps. Elle vient en été. Elle a ses chars, ses hommes en noir, et le carnet du commissaire. Elle va réparer. Elle répare toujours. Il y a un prix, et elle a la liste."),
      FIN("c15fe_purge")
    ])
  ]);

  // les réformes : le conseil de Vahl, devant la commission. Deux réformes sur cinq, choisies par Adel.
  const REFORMES = {
    auxiliaires: { t: "Les auxiliaires : ceux de la Ligue qui ont combattu ont la solde allemande, une pension, et le droit de porter une arme.", tag: "Les auxiliaires", ligne: "Les hommes de la Ligue qui ont combattu pour la Colonie reçoivent la solde allemande et une pension. Leurs veuves aussi." },
    ecoles: { t: "Les écoles : une école par district, en deux langues, gratuite, pour les garçons et pour les filles.", tag: "Les écoles", ligne: "Une école par district, en deux langues, gratuite, pour les garçons et les filles. Fräulein Haller en dirige l'inspection." },
    terres: { t: "Les terres : pas de colons sur une terre cultivée. Ce qu'on prend, on l'achète, au prix du marché.", tag: "Les terres", ligne: "Aucun colon ne s'installe sur une terre cultivée. Ce que la Colonie prend, elle l'achète, au prix du marché de Trières." },
    conseil: { t: "Le conseil d'Argoos : les ducs de la Ligue et les chefs de district, à Trières, deux fois par an, avec une voix.", tag: "Le conseil", ligne: "Un conseil d'Argoos siège à Trières deux fois par an : les ducs de la Ligue, les chefs de district, le Gouverneur. Chacun a une voix. Le Gouverneur en a deux." },
    amnistie: { t: "L'amnistie : les radicaux détenus repassent le miroir, sans procès, avec leur solde. On ne fusille personne.", tag: "L'amnistie", ligne: "Les radicaux détenus repassent le miroir sans procès, avec leur solde. Personne n'est fusillé pour l'insurrection." }
  };
  const optReforme = (k, n) => ({ t: REFORMES[k].t, tag: REFORMES[k].tag, si: e => !(F(e).reformes || []).includes(k), effets: { fn: e => { (F(e).reformes = F(e).reformes || []).push(k); } } });

  S("c15f_reformes", { acte: 79, titre: "Les Réformes", lieu: "bureau-gouverneur", nomLieu: "Trières, le bureau du Gouverneur, le 27 juillet", garde: "forte", presents: [], finSuite: "Épilogue" }, [
    N(e => "La commission de Berlin reste huit jours. Elle visite la ville basse, " + (F(e).cible === "ferrand" ? "la brèche du rempart est" : "le rempart est, entamé par les bombardes") + ", l'hôpital, l'école, les dépôts vides. Elle interroge quarante personnes. Le général pose des questions militaires. Les trois civils posent des questions sur l'argent."),
    N("Le dernier jour, Vahl présente ses réformes au conseil, en présence de la commission. Il a fait installer son lit dans la salle. Il a dit à l'Oberleutnant Stein, la veille, qu'il n'en ferait passer que deux. Les commissions n'en acceptent jamais plus que deux, et il veut qu'elle choisisse lesquelles."),
    ENTRE("vahl", "fatigue"),
    D("vahl", "fatigue", "Vous avez fait la guerre avec ces gens, Stein. Moi, je l'ai faite depuis un lit. Choisissez."),
    CHOIX(Object.keys(REFORMES).map(k => optReforme(k))),
    D("vahl", "neutre", "Et la deuxième ?"),
    CHOIX(Object.keys(REFORMES).map(k => optReforme(k))),
    N(e => "Le général de la commission demande pourquoi celles-là. Adelheid explique. Ça prend vingt minutes. Il écrit. Les trois civils font un calcul sur un carnet. À la fin, le plus âgé dit : « " + ((F(e).reformes || []).includes("terres") || (F(e).reformes || []).includes("auxiliaires") ? "C'est cher." : "Ce n'est pas cher.") + " » Puis il signe."),
    D("vahl", "neutre", "Il reste vous, Stein. Je ne vous fais pas Gouverneur. Berlin ne le voudrait pas, la Direktorin encore moins, et vous non plus, je crois. Mais je peux vous donner ce que vous voulez dans le sud. Dites-moi quoi."),
    CHOIX([
      { t: "Rester au sud. Commander la garnison de Vermillon, à côté d'Alexandra.", tag: "Le sud", effets: { fn: e => { F(e).avenir = "sud"; } }, suite: [
        A("neutre", "Le sud. La garnison de Vermillon, et la frontière de Germie. Je connais les gens. Ils me connaissent. Ce n'est pas la même chose, mais ça aide."),
        D("vahl", "neutre", "Hauptmann Stein, commandant du sud. Je signe ce soir.")
      ] },
      { t: "Quitter l'uniforme. L'inspection des écoles du sud. Préceptrice, encore.", tag: "Les écoles", effets: { fn: e => { F(e).avenir = "ecoles"; } }, suite: [
        A("neutre", "Je voudrais rendre l'uniforme. L'inspection des écoles du sud. Je suis venue ici comme préceptrice, il y a huit ans. C'est la seule chose que j'ai faite ici que je referais sans réfléchir."),
        D("vahl", "surprise", "Préceptrice. Vous savez ce qu'on dira à Berlin ?"),
        A("neutre", "Rien. Personne à Berlin ne lit les nominations aux écoles."),
        D("vahl", "neutre", "C'est vrai. Je signe.")
      ] },
      { t: "Une permission. Repasser le miroir, voir mon père à Hambourg. Revenir à l'automne.", tag: "Hambourg", effets: { fn: e => { F(e).avenir = "hambourg"; } }, suite: [
        A("neutre", "Une permission. Six semaines. Mon père est à Hambourg. Il a une mauvaise jambe et il écrit de travers. Je ne l'ai pas vu depuis huit ans. Je reviendrai à l'automne, avec elle, si elle vient."),
        D("vahl", "neutre", "Six semaines. Vous partez avec le convoi de retour, le 30. Rapportez-moi des cigares. Je n'ai pas le droit d'en fumer. Je voudrais les sentir.")
      ] }
    ]),
    SORT("vahl"),
    FIN("c15fe_debut")
  ]);
})();
