/* Chapitre VIII — Le Seigneur lige. Acte 31 : Germie au pied du château, le roi Ferrand, la vassalité. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht, ducMort } = LC.c7;
  const col = e => e.jauges.colonie;
  const roiEnCave = e => !!d(e).roiSort && d(e).roiSort !== "germie";
  const chef = e => ducMort(e) ? "la duchesse" : "le Duc";
  const Chef = e => ducMort(e) ? "La duchesse" : "Le Duc";
  LC.c8 = { d, appel, Appel, rom, licht, ducMort, col, roiEnCave, chef, Chef };
  LC.SEUILS_C8 = { accepter: 70, vacances: 80 };

  LC.scene("c8_printemps", { debutChapitre: 8, acte: 31, titre: "Le Seigneur lige", carte: ["Chapitre VIII", "La Tutelle"], lieu: "camp-germie", nomLieu: "Les remparts nord, un matin d'avril", tenue: "colonie", garde: "moyenne", presents: ["capitaine:inquiet"] }, [
    EFFETS({ soupcons: -8 }),
    N("L'hiver part comme il est venu : d'un coup. Une semaine de pluie tiède, et la neige n'est plus qu'une boue grise au pied des murailles. Les routes redeviennent des routes. Les messagers recommencent à passer."),
    N("Le roi de Germie, lui, ne passe pas. Il vient."),
    N("On le voit d'abord comme une ligne verte à l'horizon, un matin d'avril. Puis comme une forêt de lances. Puis comme une ville de toile qui se monte en une après-midi, à une demi-lieue des remparts, avec ses rues, ses forges, ses cuisines, ses latrines creusées au cordeau."),
    D("capitaine", "inquiet", "Quatre mille. Peut-être cinq. Et ce ne sont pas des fuyards, cette fois. Regardez les tentes : alignées. Regardez les feux : un pour vingt hommes, pas un de plus."),
    N("Des bannières vertes, frappées d'un cerf d'or, claquent au vent de printemps. Au centre du camp, une grande tente blanche et verte, surmontée d'une couronne dorée qui accroche le soleil."),
    ENTRE("alexandra", "neutre"),
    SI(ducMort, [N("Alexandra porte encore le noir. Cinq mois de deuil, la moitié de ce que la coutume exige. Elle a décidé que le duché n'avait pas le temps pour l'autre moitié.")]),
    D("alexandra", "neutre", e => "Ils ne nous assiègent pas, " + appel(e) + ". Ils n'ont pas creusé de tranchées. Ils n'ont pas approché les machines."),
    A("neutre", "Non. Ils se montrent. C'est plus cher qu'un siège, et ça rapporte davantage."),
    D("alexandra", "neutre", "Rapporte quoi ?"),
    A("neutre", "Toi. Ton duché. Sans abîmer les murs."),
    ENTRE("karl", "neutre"),
    N("Karl monte les marches du chemin de ronde deux à deux, une paire de jumelles à la main. Il regarde le camp longtemps. Il ne sourit pas."),
    D("karl", "neutre", "Propre. Très propre. Ils ont un intendant qui sait compter, et un roi qui sait qu'il faut un intendant. C'est rare, chez les médiévaux."),
    D("karl", "rireMoqueur", "Le Gouverneur sera ravi. Il adore les adversaires qui savent compter : ils finissent toujours par compter nos chars."),
    SORT("karl"),
    N("Vers midi, un héraut en tabard vert vient jusqu'à la porte, seul, sans arme, sous une bannière blanche à liseré d'or. Il annonce que Sa Majesté Ferrand, deuxième du nom, roi de Germie et de Reyon, souhaite rendre visite à son voisin de Vermillon. Demain. Avec une escorte de douze hommes. Pas un de plus."),
    D("capitaine", "neutre", "Douze hommes. Il nous fait confiance."),
    A("neutre", "Il vous montre qu'il n'a pas besoin de vous faire confiance."),
    SORT("capitaine"), SORT("alexandra"),
    ALLER("c8_veille_audience")
  ]);

  LC.scene("c8_ferrand", { acte: 31, lieu: "grande-salle", nomLieu: "La grande salle, l'audience", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le roi de Germie entre dans la grande salle comme on entre chez un ami : en regardant les tapisseries."),
    ENTRE("roi-germie", "joie"),
    N("La cinquantaine solide, large d'épaules. Une barbe auburn taillée court, des cheveux mi-longs qui ondulent sur une cape d'hermine. Une couronne d'or à fleurons, des pierres vertes. Des yeux verts qui sourient avant la bouche."),
    N("Ses douze hommes restent à la porte. Il a laissé son épée à l'entrée de la cour, de lui-même, sans qu'on la lui demande."),
    SI(ducMort, [
      ENTRE("alexandra", "determination"),
      N("Alexandra l'attend sur le siège de son père, trop grand pour elle. La Duchesse est debout à sa droite, le capitaine à sa gauche. Karl, dans son coin."),
      D("roi-germie", "joie", "Madame la duchesse. Toutes mes condoléances. Votre père était un homme que j'aurais aimé avoir contre moi plus longtemps : on apprend toujours quelque chose d'un adversaire honnête.")
    ], [
      ENTRE("duc", "neutre"),
      N("Le Duc l'attend debout, au pied de son siège, pas dessus. Une courtoisie, ou une prudence. Alexandra à sa droite, le capitaine à sa gauche. Karl, dans son coin."),
      D("roi-germie", "joie", "Duc de Vermillon ! Enfin. On m'a dit de vous que vous étiez têtu, loyal, et courageux. On m'a dit vrai, je le vois à la façon dont vous vous tenez debout dans votre propre salle.")
    ]),
    D("roi-germie", "joie", "Je viens d'abord féliciter. Sincèrement. Vous avez fait en un an ce que trois de mes ducs n'ont pas su faire en dix : vous avez dit non à Reyon, et vous avez survécu pour le raconter. Un bourg pris. Une armée royale repoussée devant vos murs. Le roi lui-même dans votre cave."),
    SI(roiEnCave, [N("Il dit « dans votre cave » avec une gourmandise qui n'échappe à personne.")], [N("Il ajoute, avec un sourire : « Et le roi offert à mes juges, comme un cadeau de bon voisinage. Je n'ai pas oublié. Je n'oublie jamais un cadeau. »")]),
    D("roi-germie", "neutre", "Mais vous me permettrez de rappeler une chose. Une seule. Ce n'est pas pour me vanter, c'est pour que nous parlions en adultes."),
    D("roi-germie", "neutre", "Pendant que vous preniez un bourg de cent hommes, j'en battais trente mille à Varenne. Pendant que vous fermiez vos portes à un roi en fuite, je lui prenais ses villes, l'une après l'autre. Il a fui jusqu'à vous parce que je le chassais. Votre indépendance, mes amis, elle a été payée à Varenne. Par mes hommes."),
    N("Un silence. Personne ne le contredit. C'est vrai."),
    D("roi-germie", "neutre", "Reyon n'existe plus. Ses terres sont miennes, ses droits aussi. Et parmi ses droits, il y a celui-ci : Vermillon était un fief de la couronne de Reyon. Je suis la couronne, maintenant."),
    D("roi-germie", "joie", "Alors je vous propose ce que Reyon ne vous a jamais proposé. Pas une soumission : un contrat. Vous me prêtez hommage. Vous gardez votre titre, votre château, vos lois, vos coutumes. Vous me devez l'ost, quarante jours par an, et une part raisonnable de l'impôt. Raisonnable. J'ai des intendants qui savent ce que ce mot veut dire."),
    D("roi-germie", "neutre", "En échange, je vous dois ce qu'un seigneur lige doit : protection, justice, et soutien. Demandez à mes ducs de l'ouest. Ils me servent depuis vingt ans. Aucun n'a vu un collecteur prendre son fils. Je ne suis pas Reyon. Je n'ai pas besoin de l'être : je gagne."),
    P("Il est bon. Il est très bon. Il dit la vérité, et c'est sa meilleure arme. Le Gouverneur ment pour séduire. Celui-là séduit en disant vrai, et ça coûte plus cher à refuser."),
    SI(e => d(e).cadetVenu || (d(e).romGermie || 0) >= 1.5, [
      N("Derrière lui, parmi les douze, un jeune homme aux couleurs d'Aubrecourt. Il ne regarde pas les tapisseries. Il regarde Alexandra."),
      SI(e => d(e).cadetVenu, [P("Le cadet d'Aubrecourt, encore. L'ambassade d'hiver ne lui a pas suffi.")], [P("Le cadet d'Aubrecourt. Celui des lettres à la cire verte. Je ne l'avais jamais vu. Il est exactement comme ses lettres : sincère, et trop jeune pour savoir que ça se voit.")])
    ]),
    D("roi-germie", "joie", e => "Je ne demande pas de réponse aujourd'hui. Je suis venu en voisin, je repartirai en voisin. Trois jours. Ensuite, " + (ducMort(e) ? "madame" : "Duc") + ", nous saurons si nous sommes des voisins, ou autre chose."),
    N("Il salue. Il ressort comme il est entré, en regardant les tapisseries. Dans la cour, il reprend son épée lui-même, et il tapote l'encolure du cheval d'un garde de Vermillon en passant."),
    SORT("roi-germie"),
    D("karl", "neutre", "Trois jours. Il est généreux. Le Gouverneur ne nous en aurait donné qu'un."),
    SORT("karl"),
    SI(e => !ducMort(e), [SORT("duc")]), SORT("alexandra"),
    ALLER("c8_radio_nuit")
  ]);

  LC.scene("c8_conseil", { acte: 31, lieu: "salle-conseil", nomLieu: "La salle du conseil, la nuit", tenue: "colonie", nuit: true, garde: "moyenne", presents: ["capitaine:neutre"] }, [
    N("Le conseil siège jusque tard. Les bougies fondent sur la carte, sur la tache sombre du bois que personne n'a réussi à effacer."),
    SI(ducMort, [ENTRE("alexandra", "neutre"), ENTRE("duchesse", "neutre")], [ENTRE("duc", "fatigue"), ENTRE("alexandra", "neutre")]),
    D("capitaine", "neutre", "Militairement, il n'y a pas de discussion. S'il veut le château, il le prend. Pas en un jour. En un mois. Nous avons tenu contre une armée en déroute ; celle-là n'est pas en déroute."),
    SI(ducMort, [
      D("duchesse", "neutre", "Il nous laisse le titre, les lois, le château. Mon mari est mort pour moins que ça. Ma fille peut le garder vivante pour beaucoup plus."),
      D("alexandra", "neutre", "Père est mort pour qu'on ne plie plus le genou, Mère.")
    ], [
      D("duc", "fatigue", "Il nous laisse le titre, les lois, le château. Reyon ne nous laissait que le titre. Je ne vais pas mentir : c'est une bonne offre."),
      D("alexandra", "neutre", "C'est une offre de vainqueur, Père. On ne refuse pas une offre de vainqueur. On la négocie, ou on la subit.")
    ]),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", e => "Permettez. La Colonie a une opinion. " + (ducMort(e) ? "Madame" : "Monseigneur") + " l'a refusée une fois, avant Reyon, et je ne suis pas rancunier : je la redonne."),
    D("karl", "neutre", "Le duché de Vermillon a des accords avec la Colonie. Le pétrole, les routes, la garnison. Le Gouverneur ne verra pas d'un bon œil un seigneur lige qui pourrait, un jour, demander à son vassal de fermer ses routes à nos camions. Il le verra même d'un très mauvais œil. Et le Gouverneur a quarante chars de l'autre côté de la colline."),
    D("capitaine", "colere", "C'est une menace ?"),
    D("karl", "rireMoqueur", "C'est de la géographie, capitaine."),
    N("Tous les regards se tournent vers le bout de la table. Vers la préceptrice en noir, qui n'a rien dit depuis le début."),
    SI(ducMort, [D("alexandra", "neutre", e => "Et toi, " + appel(e) + " ? Ne me dis pas ce que veut la Colonie. Je le sais. Dis-moi ce que je dois répondre.")], [D("duc", "neutre", "Mademoiselle Stein. Ma fille dit que vous voyez plus loin que nous tous. Voyez, alors.")]),
    P(e => col(e) >= LC.SEUILS_C8.accepter ? "Accepter, c'est perdre le duché. Pour la Colonie, pour le Gouverneur, pour moi. Je suis allée trop loin avec eux pour pouvoir le dire à voix haute. Il faut un prétexte. Un bon." : "Je pourrais dire oui. Ce serait raisonnable pour eux. Ce serait une trahison pour nous. Les deux ne sont pas incompatibles : c'est même souvent comme ça que ça se passe."),
    CHOIX([
      { t: "« Acceptez. Un seigneur lige qui gagne vaut mieux qu'une indépendance qui saigne. »", tag: "Accepter", si: e => col(e) < LC.SEUILS_C8.accepter, raison: "Vous êtes trop liée à la Colonie : le Gouverneur ne vous laisserait jamais le dire, et Karl l'entendrait.", effets: { colonie: -12, alexandra: 2, famille: -3, soupcons: 6, drapeaux: { vassal: "germie" }, fn: rom("romGermie", 1) }, suite: [
        A("neutre", "Acceptez. Un seigneur lige qui gagne vaut mieux qu'une indépendance qui saigne. Il vous laisse vos lois. Reyon ne vous laissait que vos larmes."),
        N("Karl tourne la tête vers elle. Lentement. Comme on tourne la tête vers un bruit qu'on n'attendait pas dans une maison qu'on croyait vide."),
        D("karl", "colereFroide", "Fräulein Stein. Je n'ai pas bien entendu."),
        A("neutre", "Vous avez très bien entendu, Oberleutnant. Le duché a besoin d'un suzerain qui ait une armée de ce côté-ci du passage. Le Gouverneur peut négocier avec Germie. Il ne peut pas négocier avec un duché rasé."),
        D("karl", "neutre", "…Je transmettrai. Mot pour mot."),
        P("Mot pour mot. Le Gouverneur lira « Stein » et « Germie » dans la même phrase. Il sourira. Il sourit toujours avant.")
      ] },
      { t: "« Refusez. Vous êtes sous la protection de la Colonie. Qu'il vienne le vérifier. »", tag: "La Colonie", effets: { colonie: 5, alexandra: -1, rel: { karl: 2 }, drapeaux: { refus: "colonie" } }, suite: [
        A("neutre", "Refusez. Dites-lui que le duché est sous la protection de la Colonie, par traité. Qu'il peut venir le vérifier. L'Oberleutnant se fera un plaisir de lui montrer la colline."),
        D("karl", "joie", "Avec un plaisir immense, Stein. J'ai justement quatre Panzer qui s'ennuient à Trières."),
        D("alexandra", "neutre", "Et quand Germie aura compris que nous sommes à vous, et pas à lui ?"),
        A("neutre", "Il comprendra aussi que vous n'êtes pas à lui. C'est tout ce qui compte cette semaine.")
      ] },
      { t: "« Refusez, mais offrez-lui le roi de Reyon. Un cadeau qu'il ne peut pas refuser, et qui l'oblige. »", tag: "Le roi", si: roiEnCave, raison: "Le roi de Reyon n'est plus dans votre cave.", effets: { colonie: 3, traits: { lucidite: 1 }, drapeaux: { refus: "roi" } }, suite: [
        A("neutre", "Refusez l'hommage. Mais offrez-lui le roi de Reyon. Vivant, propre, et rasé. Il le veut pour le juger chez lui : un roi détrôné qui court encore, c'est une couronne qui tremble. Un cadeau pareil, on ne le refuse pas. Et on ne fait pas la guerre à celui qui vous l'a fait. Pas tout de suite."),
        D("capitaine", "surprise", "Le donner… après la rue ? Après ce qu'il a dit aux gens ?"),
        A("neutre", "Les gens l'ont déjà eu, capitaine. Ils l'ont eu une heure, avec des pierres. Maintenant, c'est au tour des rois."),
        D("karl", "neutre", "Hm. Ce n'est pas notre méthode. Mais ça coûte zéro balle. Le Gouverneur aime les choses qui coûtent zéro balle.")
      ] },
      { t: "« Refusez : Alexandra est promise. Une duchesse fiancée ne peut pas prêter hommage sans son futur époux. »", tag: "Le mariage", effets: e => ({ colonie: 3, alexandra: -2, traits: { lucidite: 1 }, drapeaux: { refus: "mariage", fiance: (d(e).romLicht || 0) >= 1 && licht(e) ? "licht" : "officier" } }), suite: [
        A("neutre", "Refusez, et donnez-lui une raison qu'il respecte. Alexandra est promise. Une héritière fiancée ne peut pas engager le fief sans l'accord de la maison de son futur époux. C'est votre coutume, pas la mienne. Il la connaît mieux que vous."),
        D("alexandra", "surprise", "Je suis… promise ? À qui ?"),
        SI(e => d(e).fiance === "licht", [
          A("neutre", "À un officier de la Colonie. Licht Stein. Mon frère."),
          N("Alexandra devient d'abord très blanche. Puis très rouge. Puis elle regarde la carte comme si elle pouvait y lire la suite."),
          D("alexandra", "colere", "Tu aurais pu me demander."),
          A("neutre", "C'est un prétexte, Sophie. Les prétextes, on ne les demande pas. On les trouve."),
          D("alexandra", "neutre", "…Et lui, il le sait ?"),
          A("neutre", "Il le saura demain. Il sera content. Il est toujours content."),
          EFFETS({ fn: rom("romLicht", 1) })
        ], [
          A("neutre", "À un officier de la Colonie. Le Gouverneur en trouvera un. Il a toute une armée de jeunes gens bien coiffés."),
          D("alexandra", "colere", "Je ne suis pas une jument qu'on promet sur un champ de foire."),
          A("neutre", "Non. Une jument, on la vend. Toi, on te prête un nom pour gagner un an. Dans un an, les fiançailles se rompent. Ça arrive tout le temps."),
          D("karl", "rireMoqueur", "Le Gouverneur va adorer. Il adore les mariages. Il n'en a jamais fait aucun.")
        ])
      ] },
      { t: "« Refusez, et rappelez-lui votre traité d'hiver. Il a promis d'en parler entre amis. Les amis ne se prêtent pas hommage. »", tag: "Le traité", si: e => !!d(e).traiteGermie, raison: "Il n'y a pas eu de traité d'hiver.", effets: { colonie: 2, traits: { lucidite: 2 }, drapeaux: { refus: "traite" } }, suite: [
        A("neutre", "Refusez. Rappelez-lui sa propre lettre : « entre amis ». Un roi qui écrit « ami » et revient avec cinq mille hommes se fait une réputation. Il tient à la sienne. Proposez-lui une alliance. Pas un hommage. Il acceptera de parler. Il n'acceptera pas tout de suite."),
        D("alexandra", "determination", "Une alliance. Entre égaux."),
        A("neutre", "Entre inégaux qui font semblant. C'est ce que tout le monde appelle une alliance.")
      ] }
    ]),
    SORT("karl"), SORT("capitaine"),
    SI(ducMort, [SORT("duchesse"), SORT("alexandra")], [SORT("duc"), SORT("alexandra")]),
    SI(e => d(e).vassal === "germie", [ALLER("c8_hommage")], [ALLER("c8_refus")])
  ]);

  LC.scene("c8_refus", { acte: 31, lieu: "camp-germie", nomLieu: "Le camp de Germie, la tente royale", tenue: "colonie", garde: "moyenne", presents: [] }, [
    N(e => (ducMort(e) ? "La duchesse" : "Le Duc") + " porte la réponse en personne, le troisième jour, à cheval, avec le capitaine, Karl, et la préceptrice en noir. Pas d'escorte. Une réponse ne se porte pas avec une armée."),
    ENTRE("roi-germie", "joie"),
    N("La tente royale sent le cuir neuf et le vin chaud. Des cartes partout. Une carte de Vermillon, très bonne, plus précise que celle du conseil. Quelqu'un l'a faite pour lui. Quelqu'un qui était venu au château."),
    SI(e => d(e).refus === "colonie", [
      D("roi-germie", "neutre", "Sous la protection de la Colonie. Je vois. Je m'en doutais : votre sénéchal a l'air de quelqu'un qui protège."),
      D("karl", "neutre", "Je ne suis pas sénéchal, Majesté. Mais je serai ravi de vous montrer pourquoi on le croit."),
      N("Il fait un signe. Sur la route de Trières, derrière la colline, un grondement monte. Pas un orage : un moteur. Puis deux. Puis quatre. Quatre Panzer IV sortent de la brume, en colonne, et s'arrêtent sur la crête, face au camp, tourelles tournées vers la tente royale. Personne ne tire. Personne n'a besoin de tirer."),
      EFFET("secousse"),
      N("Dans le camp de Germie, des chevaux se cabrent. Des hommes se signent. Le roi Ferrand ne se signe pas. Il regarde les chars longtemps, avec l'attention d'un marchand devant une marchandise qu'il ne peut pas encore acheter."),
      D("roi-germie", "sourireCruel", "Des forteresses qui marchent. On m'en avait parlé. Je croyais qu'on exagérait. On exagérait dans l'autre sens."),
      D("roi-germie", "neutre", "Très bien. Vermillon est sous la protection de la Colonie. Je prends note. Je prends toujours note."),
      EFFETS({ colonie: 3, drapeaux: { pantersCrete: true } })
    ]),
    SI(e => d(e).refus === "roi", [
      N("On amène le roi de Reyon derrière eux, à cheval, les mains liées devant lui, en manteau propre. Rasé. Coiffé. Il n'a pas vu le ciel depuis l'hiver ; il cligne des yeux au soleil."),
      ENTRE("roi", "mepris"),
      D("roi", "colere", "Ferrand. Usurpateur. Voleur de couronne."),
      D("roi-germie", "rire", "Cousin ! Tu as maigri. La cave de Vermillon te va bien, je trouve."),
      N("Le roi de Germie fait le tour du prisonnier, lentement. Puis il se tourne vers le Duc, ou la duchesse, et il incline la tête. Un vrai salut. Pas celui d'un suzerain."),
      D("roi-germie", "joie", "Voilà un cadeau qui oblige. Vous savez que j'en avais besoin : un roi en fuite, c'est une rébellion qui attend un drapeau. Vous me donnez le drapeau. Je ne peux pas vous faire la guerre la semaine où vous me faites un cadeau pareil. Ce serait inélégant. On le raconterait."),
      D("roi-germie", "neutre", "Alors gardez votre indépendance. Pour l'instant. Nous en reparlerons quand on aura oublié le cadeau. Ça prend deux ou trois ans, en général."),
      SORT("roi"),
      EFFETS({ drapeaux: { roiDonne: true } })
    ]),
    SI(e => d(e).refus === "mariage", [
      D("roi-germie", "rire", e => d(e).fiance === "licht" ? "Fiancée ! À un Allemand ! Un Stein, en plus. Mademoiselle, votre préceptrice vous marie à son propre frère ? C'est d'une audace…" : "Fiancée ! À un officier de la Colonie ! Et lequel, je vous prie ?"),
      SI(e => d(e).fiance !== "licht", [D("karl", "neutre", "Le Gouverneur choisira, Majesté. Il a beaucoup de goût.")]),
      D("roi-germie", "joie", "C'est un prétexte. Nous le savons tous les deux, tous les dix, même. Mais c'est un bon prétexte, et la coutume est la coutume. Je ne prendrai pas une fiancée de force à ses fiançailles : mes propres ducs me le reprocheraient pendant vingt ans."),
      D("roi-germie", "neutre", "Un an. Les fiançailles durent un an, chez nous. Dans un an, je reviendrai assister au mariage. Ou à la rupture. Dans les deux cas, j'apporterai un cadeau."),
      SI(e => (d(e).romGermie || 0) >= 1.5, [N("Derrière lui, le cadet d'Aubrecourt baisse les yeux. Il ne sait pas que c'est un prétexte. Personne ne le lui dira."), EFFETS({ fn: rom("romGermie", -0.5) })])
    ]),
    SI(e => d(e).refus === "traite", [
      D("roi-germie", "neutre", "« Entre amis ». Oui. J'ai écrit ça. Je l'ai même pensé."),
      D("roi-germie", "rire", "On me retourne ma propre lettre ! Mes ducs ne font jamais ça. Ils ont trop peur de moi. Vous, vous n'avez pas assez peur. C'est rafraîchissant."),
      D("roi-germie", "neutre", "Une alliance, donc. Entre inégaux qui font semblant. Je peux faire semblant. Je fais semblant depuis trente ans avec ma femme. Envoyez-moi quelqu'un à Varenne, cet été. Pas votre préceptrice : je n'aime pas qu'on me regarde comme elle me regarde."),
      EFFETS({ drapeaux: { allianceGermie: true } })
    ]),
    N("Le roi de Germie lève le camp le lendemain. Aussi proprement qu'il l'a monté. Il ne reste dans la plaine que des carrés d'herbe jaunie, alignés au cordeau, et des latrines rebouchées."),
    SORT("roi-germie"),
    SI(e => d(e).cadetVenu || (d(e).romGermie || 0) >= 1, [ALLER("c8_cadet")], [ALLER("c8_karl_31")])
  ]);

  LC.scene("c8_hommage", { acte: 31, lieu: "grande-salle", nomLieu: "La grande salle, l'hommage", tenue: "colonie", garde: "forte", presents: [] }, [
    N("L'hommage a lieu le troisième jour, dans la grande salle, devant toute la noblesse qui reste au duché et quarante chevaliers de Germie en vert et or."),
    ENTRE("roi-germie", "joie"),
    SI(ducMort, [
      ENTRE("alexandra", "determination"),
      N("Alexandra s'agenouille. Elle met ses mains jointes entre les mains du roi. Elles disparaissent entièrement dans les siennes, comme celles d'un enfant. C'est une enfant."),
      D("alexandra", "determination", "Moi, Alexandra Sophie von Bergmann, duchesse de Vermillon, je deviens votre femme lige, de bouche et de mains, et je vous jure foi et loyauté, contre tous, sauf contre Dieu et contre mon peuple."),
      D("roi-germie", "neutre", "« Sauf contre mon peuple. » Ce n'est pas dans la formule."),
      D("alexandra", "determination", "Maintenant, si.")
    ], [
      ENTRE("duc", "neutre"),
      N("Le Duc s'agenouille. Lentement : le genou de la bataille ne plie plus bien. Il met ses mains jointes entre celles du roi."),
      D("duc", "neutre", "Moi, Claude von Bergmann, duc de Vermillon, je deviens votre homme lige, de bouche et de mains, et je vous jure foi et loyauté, contre tous, sauf contre Dieu."),
      N("Le roi le relève, et l'embrasse sur la bouche, comme le veut la coutume. Le Duc ne s'essuie pas. Ça aussi, c'est une coutume.")
    ]),
    D("roi-germie", "joie", "Voilà. Vous avez un suzerain. J'ai un vassal. Et la paix a un château de plus."),
    D("roi-germie", "neutre", "Mon premier acte de suzerain : la garnison de la Colonie reste. Elle protège vos routes, ça me convient. Mais elle reste dehors. Ce château est un fief de Germie, maintenant : un soldat étranger qui y entre armé entre dans ma maison."),
    N("Il le dit en regardant Karl. Karl soutient son regard. Puis il incline la tête, un millimètre."),
    ENTRE("karl", "colereFroide"),
    D("karl", "neutre", "La Colonie prend note, Majesté."),
    D("roi-germie", "rire", "Tout le monde prend note, aujourd'hui. C'est une belle journée pour les scribes."),
    SORT("karl"),
    P("Karl ne m'a pas regardée. Pas une seule fois. C'est la première fois depuis que je le connais. Il fait déjà ce que le Gouverneur va faire : il me range."),
    EFFETS({ colonie: -3, famille: -2 }),
    SORT("roi-germie"),
    SI(e => !ducMort(e), [SORT("duc")]), SI(ducMort, [SORT("alexandra")]),
    ALLER("c8_karl_31")
  ]);

  LC.scene("c8_cadet", { acte: 31, lieu: "jardin", nomLieu: "Le jardin, sous les premiers tilleuls", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le cadet d'Aubrecourt n'est pas reparti avec le camp. Pas tout de suite. Il a demandé au roi une heure, et le roi la lui a accordée en riant."),
    N("Il attend Alexandra dans le jardin, près de la fontaine. Dix-sept ans, une cotte verte trop neuve, une épée qui n'a servi qu'une fois, à Varenne, et qu'il ne regarde pas."),
    ENTRE("alexandra", "neutre"),
    N("Adelheid est à vingt pas. Assez loin pour ne pas entendre. Assez près pour qu'on sache qu'elle pourrait."),
    V("Le cadet", "Madame. Je voulais vous dire… mes lettres. Je ne sais pas si elles étaient convenables. Mon père dit que non."),
    D("alexandra", "neutre", "Elles étaient mal orthographiées."),
    V("Le cadet", "…Oui."),
    D("alexandra", "joie", "Mais elles étaient vraies. Personne ici n'écrit des lettres vraies. Ils écrivent des lettres utiles."),
    N("Il rit, soulagé, trop fort. Elle aussi. Puis elle se retourne, une seconde, vers sa préceptrice, comme pour vérifier qu'elle a le droit d'avoir ri."),
    CHOIX([
      { t: "Hocher la tête. Elle a le droit.", tag: "Permettre", effets: { alexandra: 2, colonie: -2, fn: rom("romGermie", 1) }, suite: [
        N("Adelheid hoche la tête. Alexandra se retourne vers le garçon, et ils parlent encore une demi-heure. De Varenne, de chevaux, d'un poème qu'il a essayé d'écrire et qu'il ne lui récitera pas."),
        P("Une demi-heure de vrai. Ça ne coûte rien à la mission. Ça coûtera peut-être beaucoup plus tard. Tout ce qui est vrai coûte plus tard.")
      ] },
      { t: "Approcher. L'heure est finie.", tag: "Interrompre", effets: { colonie: 2, alexandra: -1, fn: rom("romGermie", -1) }, suite: [
        A("neutre", "Madame. Le conseil vous attend."),
        N("Le cadet s'incline, rouge, et s'en va. Alexandra le regarde partir, puis elle regarde sa préceptrice. Il n'y avait pas de conseil. Elle le sait."),
        D("alexandra", "neutre", e => "Tu es jalouse, " + appel(e) + " ?"),
        A("neutre", "Je suis prudente. C'est un garçon de Germie. Tout ce que tu lui dis, son roi le lira.")
      ] },
      { t: "Rester à vingt pas. Ne rien faire. Observer qui il observe.", tag: "Observer", effets: { traits: { lucidite: 1 } }, suite: [
        N("Elle ne bouge pas. Le garçon regarde Alexandra, la fontaine, ses mains, Alexandra. Jamais les murs, jamais les gardes, jamais la préceptrice. Il n'est pas un espion. C'est presque décevant."),
        P("Un garçon qui ne regarde que ce qu'il aime. Le roi de Germie a bien choisi son messager, ou il ne l'a pas choisi du tout.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c8_karl_31")
  ]);

  LC.scene("c8_karl_31", { acte: 31, lieu: "baraque-garnison", nomLieu: "La baraque de la garnison, la radio", tenue: "colonie", nuit: true, garde: "faible", presents: ["karl:neutre"] }, [
    N("Le soir, Karl la fait venir à la baraque de la garnison. La radio grésille sur la table. Il ne l'allume pas tout de suite."),
    SI(e => d(e).vassal === "germie", [
      D("karl", "colereFroide", "Je vais vous dire ce que je vais dire au Gouverneur, Stein. Pour que vous n'ayez pas de surprise. Je vais dire : « Stein a conseillé l'hommage. Le duché est passé à Germie. La garnison reste dehors. »"),
      D("karl", "neutre", "Et le Gouverneur va me répondre : « Intéressant. » Et ensuite, il va réfléchir. Et quand il réfléchit, Stein, des gens partent en vacances."),
      A("neutre", "Je n'ai jamais pris de vacances."),
      D("karl", "rireMoqueur", "C'est bien ce que je dis."),
      P("Il n'est pas en colère. Il est déçu. C'est pire, chez un homme qui n'a pas de cœur : la déception, c'est un calcul qui ne tombe pas juste.")
    ], [
      D("karl", "neutre", "Bien joué, Stein. Je le dis rarement. Je le dis maintenant pour que vous l'ayez entendu une fois."),
      SI(e => d(e).refus === "colonie", [D("karl", "joie", "Les Panzer sur la crête. Le roi qui ne se signe pas. Le Gouverneur va encadrer mon rapport.")]),
      SI(e => d(e).refus === "roi", [D("karl", "neutre", "Le roi en cadeau. Zéro balle. Le Gouverneur aime ça. Vahl aussi, d'ailleurs. C'est la première fois qu'ils aiment la même chose, ça mérite d'être noté.")]),
      SI(e => d(e).refus === "mariage", [D("karl", "rireMoqueur", e => d(e).fiance === "licht" ? "Fiancée à votre propre frère. Stein, vous êtes un monstre. Le Gouverneur va pleurer de rire." : "Fiancée à un officier imaginaire. Le Gouverneur va en choisir un vrai, vous savez. Il ne laisse jamais une bonne idée rester imaginaire.")]),
      SI(e => d(e).refus === "traite", [D("karl", "neutre", "Une alliance avec Germie. Le Gouverneur va moins aimer. Vahl va adorer. Ça vous range, Stein. Faites attention à qui vous range.")]),
      D("karl", "neutre", "Maintenant, il va falloir tenir ce qu'on a promis. Le duché sous la protection de la Colonie. Une protection, ça se voit. Il va falloir qu'on la voie.")
    ]),
    N("Il allume la radio. Il parle en allemand, vite, avec les abréviations des transmissions. Elle reconnaît son nom deux fois, et le mot « Verwaltung », administration, quatre fois."),
    SORT("karl"),
    ALLER("c8_cartographe")
  ]);
})();
