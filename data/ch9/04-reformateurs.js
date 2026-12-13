/* Chapitre IX — Actes 39 et 40, camp des réformateurs : les égouts, les toits, le duel de chars, la dernière nuit,
   l'assaut du parc des blindés, la mort de Karl, Vahl Gouverneur, l'approbation de Berlin. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom } = LC.c9;
  const vivant = e => !d(e).lichtMort;
  const fumi = e => d(e).fumi || 0, gren = e => d(e).gren || 0;
  const use = (k, n) => ({ fn: e => { e.drapeaux[k] = Math.max(0, (e.drapeaux[k] || 0) - (n || 1)); } });

  LC.scene("c9f_jour2", { acte: 39, titre: "Les Rues", lieu: "trieres-guerre", nomLieu: "La rue des Tanneurs, le deuxième jour", tenue: "colonie", garde: "aucune", presents: [], pointReprise: true }, [
    N("L'aube du deuxième jour. Les lignes réformatrices sont au sud, derrière l'usine électrique : deux kilomètres de ville à traverser."), N("Entre les deux, les patrouilles radicales qui ratissent les rues depuis la nuit, maison par maison, à la recherche des brassards blancs."),
    N("Par le soupirail, ils voient passer la première. Un Panzer IV, lentement, au milieu de la rue, la tourelle qui tourne d'une façade à l'autre."), N("Derrière, une dizaine de soldats aux brassards rouges. L'un d'eux porte un lance-flammes."),
    ENTRE("lf-rad", "neutre"), ENTRE("soldat-rad", "neutre"),
    N("Ils s'arrêtent devant la maison d'en face. Ils enfoncent la porte. Ils crient « Raus ! ». Personne ne sort. Le sapeur ouvre la lance par la fenêtre du rez-de-chaussée."), N("La maison prend feu en une minute. Quelqu'un crie à l'intérieur. Ils attendent que ça s'arrête, et ils passent à la maison suivante."),
    EFFET("eclair"),
    ENTRE("alexandra", "peur"), SI(vivant, [ENTRE("licht", "peur")]),
    D("alexandra", "peur", e => "Ils vont venir ici, " + appel(e) + ". Ils font toutes les maisons. Dans l'ordre."),
    P("Dans l'ordre. Trois maisons avant la nôtre. Six minutes, peut-être sept."),
    CHOIX([
      { t: "Les égouts. La plaque est dans la cour. Descendre avant qu'ils arrivent.", tag: "Les égouts", effets: { traits: { lucidite: 1 } }, suite: [
        N("La plaque d'égout de la cour, en fonte, lourde comme un homme. Licht et elle la soulèvent ensemble."), N("Une échelle rouillée, le noir, l'odeur. Alexandra descend la première, sans un mot, en robe bleu nuit."),
        N("Au-dessus, ils entendent les bottes entrer dans la maison. « Raus ! »"), N("Le rugissement du lance-flammes dans la cave qu'ils viennent de quitter. La plaque, refermée de l'intérieur, chauffe sous leurs mains."),
        ALLER("c9f_egouts")
      ] },
      { t: "Une embuscade. Une grenade sur le sapeur au lance-flammes quand il passera sous le soupirail.", tag: "Embuscade", si: e => gren(e) >= 1, raison: "Il ne te reste aucune grenade.", effets: Object.assign({ colonie: -2, traits: { discipline: 1 } }, use("gren")), suite: [
        N("Elle attend, sous le soupirail, la grenade dégoupillée dans la main, la cuillère serrée. Les bottes approchent. Le sapeur passe, à un mètre, la lance à la main, la veilleuse allumée."),
        N("Elle lâche la cuillère, compte un, et laisse tomber la grenade entre ses pieds, par le soupirail."),
        EFFET("secousse"), EFFET("eclair"),
        N("Le réservoir du sapeur explose avec la grenade. Une boule de feu dans la rue, qui avale le sapeur, deux soldats, et lèche la tourelle du Panzer."), N("Le char recule, en aveugle, et percute la façade d'en face."),
        EFFET("mort:lf-rad"),
        N("Ils sortent par l'arrière, dans la fumée et la confusion, par les jardins. Personne ne les poursuit. Pas encore."),
        ALLER("c9f_usine")
      ] },
      { t: "Se cacher dans la cave à charbon, sous le charbon. Attendre qu'ils passent.", tag: "Se cacher", effets: {}, suite: [
        N("Ils s'enfouissent sous le charbon, au fond de la cave, en se couvrant le visage avec leurs manches."), N("Les bottes entrent dans la maison. Descendent l'escalier de la cave. Une lampe torche balaie les tonneaux."),
        N("Puis une voix : « Rien. On brûle quand même. »"),
        EFFET("eclair"),
        ECHEC("La cave", ["Le lance-flammes ne cherche pas. Il nettoie.", "Ils ont brûlé chaque cave de la rue depuis l'aube. Tu les as vus faire, par le soupirail, trois maisons avant la tienne.", "Le charbon prend feu en dernier. Ça ne change rien pour ceux qui sont dessous."])
      ] }
    ])
  ]);

  LC.scene("c9f_egouts", { acte: 39, lieu: "egouts", nomLieu: "Les égouts de Trières", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Les égouts de Trières ont quatre ans. Le génie les a construits en même temps que les rues : de la brique, des voûtes en berceau, un caniveau central où coule une eau noire."), N("Une galerie principale qui suit la rue principale. Des galeries secondaires, toutes les cent mètres, avec des numéros peints en blanc."),
    ENTRE("alexandra", "neutre"), SI(vivant, [ENTRE("licht", "inquiet")]),
    N("Ils marchent une heure, courbés, à la lumière d'une lampe à pétrole trouvée au pied de l'échelle. Puis un embranchement. Trois galeries. Les numéros : 7, 8, 9. Aucune flèche. Aucune indication."),
    P("L'usine électrique est au sud. Le portail au sud-est. L'arsenal à l'ouest, chez les radicaux. La 7 part à droite, la 8 tout droit, la 9 à gauche."), P("Le génie numérote dans le sens des aiguilles d'une montre. Ou dans l'autre. Je n'ai pas lu le plan."),
    CHOIX([
      { t: "La galerie 7, à droite.", tag: "Galerie 7", effets: {}, suite: [
        N("La 7. Elle monte légèrement. Au bout de dix minutes, une lumière. Une échelle, une plaque entrouverte."), N("Des voix, au-dessus. En allemand. Des rires. Un bruit de métal : quelqu'un qui charge une bande de MG42."),
        V("Une voix, au-dessus", "« …les tièdes de la rue des Tanneurs, on les a eus. Le Panzer de Brandt a tout rasé. »"),
        P("Brandt. Le major radical de l'arsenal. La 7 mène à l'arsenal. À l'ouest. Le génie numérote dans l'autre sens."),
        N("Ils font demi-tour sans bruit. Vingt minutes de perdues. Ils prennent la 9."),
        ALLER("c9f_flamme")
      ] },
      { t: "La galerie 8, tout droit.", tag: "Galerie 8", effets: {}, suite: [
        N("La 8 descend. L'eau monte. Aux genoux, puis aux cuisses. Alexandra porte sa robe roulée à la ceinture et ne se plaint pas. Au bout, une grille. Fermée. Un cadenas neuf, de la Colonie."),
        N("Ils reviennent sur leurs pas. Trente minutes de perdues. Ils prennent la 9."),
        ALLER("c9f_flamme")
      ] },
      { t: "La galerie 9, à gauche.", tag: "Galerie 9", effets: { traits: { lucidite: 1 } }, suite: [
        P("Le génie numérote dans le sens inverse des aiguilles d'une montre, comme les cadrans de Romen : Vahl l'avait dit un jour en riant, au dîner, en parlant de l'ingénieur en chef qui avait servi là-bas. Je l'ai entendu. La 9 part au sud."),
        ALLER("c9f_flamme")
      ] }
    ])
  ]);

  LC.scene("c9f_flamme", { acte: 39, lieu: "egouts", nomLieu: "La galerie 9", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("La galerie 9. Droite, longue, sèche. Au bout, à deux cents mètres, une lumière grise : une bouche d'égout ouverte, près de l'usine électrique. Ils pressent le pas."),
    N("Derrière eux, à l'embranchement, une lumière jaune. Des voix. Le bruit d'une veilleuse qu'on allume. Les radicaux nettoient les égouts aussi."),
    ENTRE("lf-rad", "neutre"),
    N("Un sapeur, une lance à la main, à l'embranchement. Il ne les voit pas encore : ils sont dans le noir, lui dans sa propre lumière. Il cherche. Il va regarder dans la 9."),
    ENTRE("alexandra", "peur"), SI(vivant, [ENTRE("licht", "determination")]),
    SI(vivant, [D("licht", "determination", "Adelheid. Partez. Je le retiens. La galerie est étroite, il ne peut pas passer si je bloque l'embranchement. Je tire, il recule, vous courez.")]),
    CHOIX([
      { t: "Un fumigène dans la galerie, derrière vous. Courir.", tag: "Fumée", si: e => fumi(e) >= 1, raison: "Il ne te reste aucun fumigène.", effets: Object.assign({ traits: { discipline: 1 } }, use("fumi")), suite: [
        N("Le fumigène roule derrière eux. La fumée blanche remplit la galerie comme un bouchon. Ils courent. Derrière, le sapeur ouvre la lance au hasard, dans la fumée."), N("Une langue de feu passe à vingt mètres d'eux, s'arrête, recule. Il ne voit rien. Il n'ose pas avancer dans ce qu'il ne voit pas."),
        EFFET("eclair"),
        N("La bouche d'égout. L'échelle. La lumière du jour. Des brassards blancs autour de la plaque, des fusils braqués, puis baissés.")
      ] },
      { t: "Laisser Licht bloquer l'embranchement.", tag: "Licht", si: vivant, raison: "Licht n'est plus là.", effets: { famille: -6, alexandra: -2, drapeaux: { lichtMort: true, lichtMortOu: "egouts" } }, suite: [
        A("neutre", "…Retiens-le, Lili. Deux minutes. Puis tu cours aussi. Promis ?"),
        D("licht", "joie", "Promis."),
        N("Il se met en travers de la galerie, à genoux, le pistolet à deux mains. Il tire vers la lumière jaune. Le sapeur recule, surpris."), N("Elles courent. Derrière elles, d'autres coups de feu. Puis le rugissement du lance-flammes, qui remplit toute la galerie, d'un mur à l'autre."),
        EFFET("eclair"),
        EFFET("mort:licht"),
        SORT("licht"),
        N("Elles atteignent l'échelle. Alexandra se retourne vers la galerie. Il n'y a plus que de la lumière orange, au fond, et une odeur qu'elle n'oubliera jamais."),
        D("alexandra", "larmes", "Il a promis… il a promis de courir…"),
        P("Il a promis. Il a toujours tenu ses promesses. Celle-là, on ne pouvait pas la tenir. Je le savais en la lui demandant.")
      ] },
      { t: "Tirer sur la veilleuse du sapeur, dans le noir, avant qu'il ne vous voie.", tag: "Tirer", effets: { traits: { lucidite: 1 } }, suite: [
        N("Elle s'allonge dans l'eau du caniveau. Le Luger. Deux cents mètres de galerie derrière, cinquante devant le sapeur. La veilleuse de la lance : un point orange, gros comme une noisette."),
        EFFET("tir"),
        SI(e => (e.traits.lucidite || 0) >= 12 || (e.traits.discipline || 0) >= 14, [
          N("La balle touche le bec de la lance. La veilleuse s'éteint. Le sapeur jure, appuie sur la détente : rien ne sort qu'un jet de pétrole froid, qui ne s'enflamme pas. Le temps qu'il rallume, ils sont à l'échelle."),
          P("Je n'aurais pas fait ce tir il y a quatre ans. Je l'ai fait. Quelque chose m'a appris la patience, entre-temps. Une petite fille qui comptait les sacs de grain.")
        ], [
          N("La balle frappe le mur, à côté. Le sapeur se retourne vers le bruit. Il voit le reflet de la lampe à pétrole. Il ouvre la lance."),
          EFFET("eclair"),
          ECHEC("La galerie 9", ["Le feu remplit la galerie d'un mur à l'autre, sur cinquante mètres. Il n'y a pas d'eau assez profonde, dans un caniveau, pour s'y cacher.", "Un tir à cinquante mètres sur une veilleuse, dans le noir, au pistolet, ça demande une patience que tu n'as pas encore apprise.", "Ou que tu n'as pas encore laissé quelqu'un t'apprendre."])
        ])
      ] }
    ]),
    SORT("lf-rad"),
    ALLER("c9f_usine")
  ]);

  LC.scene("c9f_toits", { acte: 39, lieu: "toits", nomLieu: "Les toits de la rue de l'Usine, le troisième jour", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Le troisième jour. Les lignes réformatrices. L'usine électrique, les bureaux de l'Administration civile, une vingtaine de rues autour."), N("Vahl a installé son quartier général dans sa bibliothèque, entre les chroniques d'Argoos et les cartes de Trières."),
    ENTRE("vahl", "triste"),
    D("vahl", "triste", "Stein. Vous êtes vivante. Et la duchesse. J'ai fait prier pour vous, si vous voulez savoir. Par un aumônier luthérien qui ne croit plus à grand-chose depuis lundi."),
    SI(e => d(e).lichtMort, [D("vahl", "triste", "Le Fähnrich… Je suis désolé. Je n'ai rien d'autre à dire, et ce que j'ai à dire ne sert à rien.")]),
    D("vahl", "neutre", "Strategger tient le parc des blindés avec huit Panzer et le major Brandt. Il contre-attaque vers la place d'armes cet après-midi."), D("vahl", "neutre", "S'il la prend, il coupe la ville en deux, et il atteint le portail avant nous. J'ai trois Panzer, pris à l'aube avec leurs équipages. Et des toits."),
    D("vahl", "neutre", "Vous êtes la meilleure tireuse de cette colonie. Il me faut des yeux sur les toits de la rue de l'Usine."), D("vahl", "neutre", "Et il me faut un chargeur dans un de mes chars : celui du numéro trois s'est fait tuer ce matin."),
    SI(vivant, [
      ENTRE("licht", "determination"),
      D("licht", "determination", "Je suis chargeur. Le meilleur de l'école. Onze obus en trois minutes, c'est mon record. Personne ne l'a battu."),
      EFFETS({ drapeaux: { lichtCasque: true, lichtCalot: false } }),
      CHOIX([
        { t: "Le laisser monter dans le char numéro trois.", tag: "Monter", effets: { colonie: -1, drapeaux: { lichtChar: true } }, suite: [A("neutre", "Monte. Garde la trappe fermée. Ne sors jamais la tête."), D("licht", "joie", "Jamais. Promis. Je l'ai déjà promis une fois. Je tiens toujours.")] },
        { t: "« Non. Il vient sur les toits avec moi. »", tag: "Les toits", effets: { famille: 2 }, suite: [A("neutre", "Non. Il vient sur les toits avec moi. Il portera les munitions."), D("vahl", "neutre", "Bien. Le numéro trois tirera moins vite. On fera avec. On fait toujours avec, depuis lundi.")] }
      ])
    ]),
    SORT("vahl"),
    N("Les toits de la rue de l'Usine, à quinze heures. Les tuiles chaudes, les cheminées, la ville qui brûle en contrebas. Elle a récupéré un fusil à lunette sur un tireur mort, avec trois chargeurs."), N("Alexandra est à côté d'elle, allongée sur les tuiles, avec les jumelles. Elle annonce les cibles. Comme Karl, à la lisière de Reyon."),
    ENTRE("alexandra", "determination"),
    N("La contre-attaque radicale débouche sur la place d'armes. Quatre Panzer en tête, de l'infanterie derrière, et deux équipes de MG42 qui s'installent dans les ruines de la poste pour couvrir l'avance."),
    EFFET("secousse"),
    D("alexandra", "determination", e => "Les mitrailleuses, " + appel(e) + ". Dans la poste. Elles vont tuer tous les nôtres qui sortiront pour attaquer les chars."),
    CHOIX([
      { t: "Abattre les servants des MG42, un par un.", tag: "Les MG42", effets: { colonie: -2, traits: { discipline: 1 }, drapeaux: { mgPoste: true } }, suite: [
        EFFET("tir"),
        N("Un servant. Le suivant qui prend sa place. Le troisième, qui hésite à le faire. Les deux MG42 se taisent."), N("Dans la rue, les fantassins réformateurs sortent des maisons avec leurs grenades antichars et leurs Panzerfaust de l'arsenal pris la nuit."),
        N("Le premier Panzer radical s'arrête, chenille arrachée. Le deuxième prend feu."),
        EFFET("mort")
      ] },
      { t: "Viser les chefs de char, quand ils sortent la tête de la tourelle pour voir.", tag: "Les chefs", effets: { colonie: -2, traits: { lucidite: 2 }, drapeaux: { chefsChar: true } }, suite: [
        N("Les chefs de char radicaux sortent la tête par la trappe pour voir la rue, parce que dans les rues, on ne voit rien par les épiscopes."), N("Elle le sait. Lili le lui a expliqué, une nuit, avec une lampe de poche."),
        EFFET("tir"),
        N("Un chef de char. Puis un autre. Les deux Panzer s'arrêtent, aveugles, au milieu de la place. Les autres referment leurs trappes et avancent sans voir, et s'empêtrent dans les ruines."),
        P("Des garçons comme Lili. Qui sortent la tête par la trappe. C'est lui qui m'a appris où viser.")
      ] }
    ]),
    SI(e => vivant(e) && d(e).lichtChar, [
      N("Dans la rue de l'Usine, le char numéro trois des réformateurs sort de sa cachette et engage le dernier Panzer radical, à quatre-vingts mètres. Deux coups. Trois. Le char radical brûle."),
      SI(e => d(e).mgPoste, [
        N("Le numéro trois revient, intact. La trappe s'ouvre. Licht sort, le visage noir de suie, les écouteurs autour du cou."), N("Il cherche les toits des yeux. Il fait un grand signe. Il oublie complètement de baisser la main."),
        ENTRE("licht", "rire"), D("licht", "rire", "Douze ! Douze obus en trois minutes ! Record battu !"), SORT("licht")
      ], [
        N("Mais les MG42 de la poste n'ont pas été réduites au silence."), N("Quand le numéro trois s'arrête pour tirer, un soldat radical sort des ruines de la poste, couvert par ses mitrailleuses, et pose une mine magnétique contre le flanc de la tourelle."),
        EFFET("secousse"), EFFET("eclair"),
        N("Le numéro trois brûle. La trappe s'ouvre à moitié. Personne n'en sort."),
        EFFETS({ famille: -6, drapeaux: { lichtMort: true, lichtMortOu: "char" } }),
        D("alexandra", "larmes", "Non… non, non, non…"),
        P("Les mitrailleuses. Elle me l'avait dit. Je ne les ai pas visées. Personne n'a protégé le char. Lili a gardé la trappe fermée, comme promis.")
      ])
    ]),
    SORT("alexandra"),
    ALLER("c9f_prisonniers")
  ]);

  LC.scene("c9f_nuit3", { acte: 39, lieu: "etude", nomLieu: "La bibliothèque de Vahl, la troisième nuit", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("La troisième nuit. La place d'armes a tenu. Strategger a reculé jusqu'au parc des blindés avec ce qui lui reste : quatre chars, deux cents hommes, et le major Brandt, blessé."), N("Demain, les réformateurs attaqueront le parc. C'est le dernier bastion radical de Trières."),
    ENTRE("vahl", "neutre"),
    N("Vahl a fait du thé. Le dernier, dit-il. Il le sert dans des tasses dépareillées, entre deux piles de chroniques, à la lumière d'une lampe à pétrole : l'usine électrique tourne, mais il a fait couper le courant des bureaux pour la donner à l'hôpital."),
    D("vahl", "neutre", "Strategger ne se rendra pas. Je lui ai fait porter une lettre, ce soir, par un prisonnier. Il l'a lue. Il a renvoyé le prisonnier avec une réponse d'un seul mot. Vous voulez savoir lequel ?"),
    A("neutre", "« Intéressant. »"),
    D("vahl", "triste", "…Vous le connaissez mieux que moi. C'était exactement ça."),
    D("vahl", "neutre", "Le portail s'ouvre dans dix-huit jours. Je passerai de l'autre côté avec un dossier. Tout est dedans : le plan de guerre du Gouverneur, les signatures, la mort de Fiedler et des autres, le message à la radio."), D("vahl", "neutre", "Berlin décidera. Le Leader décidera. On dit qu'il pleure ses pupilles. On ne dit pas ce qu'il fait de ceux qui les ont tuées."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra est assise dans le fauteuil de cuir où elle lisait la chronique de Saint-Ours, l'été dernier."), N("Elle a une couverture sur les épaules, une tasse de thé froid dans les mains. Elle n'a pas parlé depuis la fin de l'après-midi."),
    D("alexandra", "neutre", "Herr Oberst. Si vous gagnez demain. Vous serez Gouverneur. Qu'est-ce que vous ferez de Vermillon ?"),
    D("vahl", "neutre", "Je vous laisserai votre duché, madame. Je vous demanderai un port, du pétrole et des écoles. Je l'ai déjà dit à votre préceptrice, il y a un an, dans une cour enneigée."),
    D("alexandra", "neutre", "Et si je dis non aux écoles ?"),
    D("vahl", "joie", "Alors on en discutera. Longtemps. C'est ça, la différence entre lui et moi, madame. Avec moi, on discute longtemps."),
    CHOIX([
      { t: "« Et avec Berlin, Herr Oberst, on discutera aussi longtemps ? »", tag: "Berlin", effets: { traits: { lucidite: 1 } }, suite: [A("neutre", "Et avec Berlin, Herr Oberst ? On discutera aussi longtemps ?"), D("vahl", "neutre", "Non. Avec Berlin, on obéit, ou on disparaît. C'est pour ça qu'il faut que Berlin dise oui. Je n'ai pas de plan pour le cas contraire, Stein. Je n'ai que du thé.")] },
      { t: "Ne rien dire. Laisser Alexandra mener la conversation.", tag: "Écouter", effets: { alexandra: 2, traits: { empathie: 0.5 } }, suite: [N("Adelheid ne dit rien. Alexandra pose encore trois questions. Sur les impôts. Sur la langue des tribunaux."), N("Sur ce qui arrivera aux soldats aux brassards rouges qui se rendront. Vahl répond à chacune, longuement, avec des chiffres."), P("Elle négocie. À quinze ans, en couverture, avec une tasse de thé froid, la veille d'un assaut. Elle négocie le sort de son peuple avec le prochain maître de la Colonie, et elle le fait bien.")] }
    ]),
    SORT("vahl"), SORT("alexandra"),
    ALLER("c9f_aube4")
  ]);

  LC.scene("c9f_jour4", { acte: 40, titre: "Le Parc des blindés", lieu: "parc-blindes", nomLieu: "Le parc des blindés, le quatrième jour", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("L'assaut commence à l'aube du quatrième jour. Deux cents réformateurs, trois Panzer, deux canons antichars, et tous les lance-flammes de l'arsenal."), N("Contre les fossés, les sacs de sable, et les quatre chars de Strategger enterrés jusqu'à la tourelle."),
    ENTRE("lf-ref", "neutre"), ENTRE("mg-rad", "neutre"),
    N("La première vague tombe dans les fossés. Une MG42 radicale, sous le hangar principal, fauche tout ce qui se lève. Les lance-flammes ne peuvent pas approcher à moins de cinquante mètres."),
    EFFET("secousse"),
    ENTRE("kessler", "determination"),
    D("kessler", "determination", "Stein ! La MG42 du hangar ! Tant qu'elle tire, personne ne passe !"),
    CHOIX([
      { t: "Un fumigène devant le hangar, et guider les lance-flammes dans la fumée.", tag: "Fumée et feu", si: e => fumi(e) >= 1, raison: "Il ne te reste aucun fumigène.", effets: Object.assign({ colonie: -2, traits: { discipline: 1 } }, use("fumi")), suite: [
        N("Le fumigène, le nuage blanc devant le hangar. Elle court devant les deux sapeurs, en les tirant par la sangle, jusqu'au mur du hangar, à l'aveugle. Le mur. La fenêtre de la MG42, au-dessus d'eux."),
        N("Les deux lances s'ouvrent en même temps, par la fenêtre."),
        EFFET("eclair"),
        N("La MG42 se tait au milieu d'une rafale. Le hangar brûle de l'intérieur. Les munitions entreposées commencent à exploser, une à une, puis toutes ensemble."),
        EFFET("mort:mg-rad")
      ] },
      { t: "Ramper jusqu'au hangar et lancer une grenade par la fenêtre.", tag: "Grenade", si: e => gren(e) >= 1, raison: "Il ne te reste aucune grenade.", effets: Object.assign({ colonie: -2, traits: { discipline: 1 } }, use("gren")), suite: [
        N("Le fossé, le talus, le mur du hangar, sous la fenêtre. Elle compte deux et lance. Une main sort par la fenêtre pour la renvoyer. Trop tard."),
        EFFET("secousse"),
        EFFET("mort:mg-rad")
      ] },
      { t: "Courir droit sur le hangar avec Kessler. Elle a une MP40, toi un Luger.", tag: "Courir", effets: {}, suite: [
        N("Kessler se lève. Elle se lève avec elle."),
        EFFET("tir"),
        ECHEC("Le fossé", ["Kessler tombe au deuxième pas. Toi au quatrième. Alexandra, derrière, au cinquième, parce qu'elle t'a suivie, comme toujours.", "Une MG42 sous un hangar, ça ne se charge pas. Ça se contourne, ça s'enfume, ou ça se brûle.", "Tu le savais. Tu l'avais dit toi-même, dans le hall, le premier jour."])
      ] }
    ]),
    SORT("mg-rad"), SORT("lf-ref"), SORT("kessler"),
    N("Le parc tombe à midi. Les chars radicaux, un par un, sous les canons antichars et les mines magnétiques. Le major Brandt se rend avec quarante hommes, les mains sur la tête. Strategger ne se rend pas."),
    ALLER("c9f_reddition")
  ]);

  LC.scene("c9f_karl", { acte: 40, lieu: "parc-blindes", nomLieu: "Le hangar du chef de parc", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Elle le trouve dans la baraque du chef de parc, celle où il buvait du schnaps, un an plus tôt, à Vermillon, dans une autre baraque qui lui ressemblait."), N("Il est assis sur une caisse de munitions, une MP40 sur les genoux, le bras en écharpe. Une plaie au ventre, qui saigne sous sa main gauche."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Stein. Avec un brassard blanc. Je l'ai toujours su. Je l'ai écrit, je l'ai souligné. Je suis content d'avoir eu raison. C'est la seule chose qui me reste."),
    D("karl", "neutre", "Le Gouverneur m'a dit, un jour : « Strategger, vous serez le dernier à comprendre que c'est fini, et le premier à le dire. » Il avait raison sur la première moitié."),
    N("Il ne lève pas la MP40. Il ne la pose pas non plus. Il la garde sur ses genoux, le doigt loin de la détente."),
    D("karl", "colereFroide", "Je ne me rendrai pas. Pas à Vahl. Pas à une Leutnant. Pas à une duchesse d'Argoos en robe bleue. Je ne suis pas un homme qui se rend."), D("karl", "colereFroide", "Je suis un homme qui comprend la logique. La logique dit que je suis mort. Je suis d'accord avec elle."),
    ENTRE("alexandra", "neutre"),
    SI(e => !!d(e).alexTire, [N("Alexandra est entrée derrière sa préceptrice, le petit Luger à la main. Elle le tient comme on le lui a appris, dans la cour du gisement : l'index le long du pontet, le canon vers le sol.")]),
    D("karl", "rireMoqueur", "La fillette a un pistolet. Encore. Ça devient une habitude."),
    CHOIX([
      { t: "Lui laisser le temps. Sortir. Attendre le coup de feu.", tag: "Sortir", effets: { traits: { empathie: 1 }, rel: { karl: 2 }, drapeaux: { karlFin: "seul" } }, suite: [
        A("neutre", "Adieu, Oberleutnant."),
        D("karl", "neutre", "Adieu, Stein. Vous auriez fait une bonne radicale. Il vous manquait juste de ne pas avoir de cœur. Je l'ai déjà dit. Je me répète. C'est la fin, on se répète."),
        N("Elle sort avec Alexandra. Elle ferme la porte. Elles font trois pas dans la cour. Un coup de feu, un seul, dans la baraque."),
        EFFET("mort:karl"),
        P("Il a choisi l'heure. Il a toujours aimé choisir l'heure. Le Gouverneur choisissait les mots, Karl l'heure. C'est pour ça qu'ils allaient si bien ensemble.")
      ] },
      { t: "Le tirer, avant qu'il ne change d'avis sur la MP40.", tag: "Tirer", effets: { colonie: -2, traits: { discipline: 1 }, drapeaux: { karlFin: "adel" } }, suite: [
        EFFET("tir"),
        EFFET("mort-balle:karl"),
        N("Elle tire une fois. Au cœur. Il ne lève pas la main. Il la regarde tirer avec une sorte de satisfaction professionnelle."),
        D("karl", "neutre", "…Bien tiré, Stein. Comme à l'école."),
        N("Il meurt assis, sur sa caisse de munitions, la MP40 sur les genoux, le doigt loin de la détente. Il ne l'a jamais approché.")
      ] },
      { t: "Laisser Alexandra décider.", tag: "Alexandra", effets: { alexandra: 2, drapeaux: { karlFin: "alexandra" } }, suite: [
        A("neutre", "Sophie. C'est lui qui a voulu te prendre en otage de luxe, au conseil. C'est lui qui a dit « petite démone ». Décide."),
        N("Alexandra regarde Karl longtemps. Il soutient son regard, son œil unique, sans sourire."),
        D("alexandra", "determination", "Vous allez mourir de cette blessure, Oberleutnant. Dans une heure, peut-être deux. Je ne vous tirerai pas dessus."), D("alexandra", "determination", "Je vais vous laisser mourir seul, à votre heure, avec votre logique. C'est ce que vous voulez. Je vous le donne. C'est mon cadeau d'adieu."),
        D("karl", "rireMoqueur", "…La petite démone a grandi. Le Gouverneur aurait adoré."),
        N("Elles sortent. Elles n'entendent pas de coup de feu. Une heure plus tard, quand un infirmier réformateur entre dans la baraque, Karl Strategger est mort, assis, les yeux ouverts, la MP40 posée à côté de lui, vide. Il a retiré le chargeur pour ne pas être tenté."),
        EFFET("mort:karl")
      ] }
    ]),
    SORT("karl"), SORT("alexandra"),
    ALLER("c9f_vahl")
  ]);

  LC.scene("c9f_vahl", { acte: 40, lieu: "portail", nomLieu: "Le portail, dix-huit jours plus tard", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Trières se tait. Le quatrième jour au soir, il n'y a plus un brassard rouge debout dans la ville. Les prisonniers sont enfermés dans l'arsenal."), N("Les morts sont enterrés dans la plaine, en deux carrés séparés, puis, sur ordre de Vahl, en un seul. « Ils étaient tous allemands, dit-il. Ça au moins, on ne le leur enlèvera pas. »"),
    ENTRE("vahl", "neutre"),
    N("Pendant dix-huit jours, Vahl gouverne la Colonie sans titre. Il signe « l'Administrateur ». Il fait réparer les rues, rouvrir le dispensaire de Vermillon, libérer les otages du moulin s'il en reste."), N("Il fait enlever les affiches « Le temps de l'attente est fini ». Il ne les remplace par rien."),
    N("Puis, le dix-huitième jour, à l'heure calculée par les ingénieurs, le miroir s'allume."),
    EFFET("eclair"),
    N("Vahl le passe seul, avec son dossier sous le bras et ses lunettes rondes, à pied, dans la lumière laiteuse. Il ne se retourne pas."), N("Adelheid et Alexandra le regardent disparaître dans la surface du miroir, comme on regarde quelqu'un entrer dans l'eau."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Et s'il ne revient pas, " + appel(e) + " ?"),
    A("neutre", "Alors quelqu'un d'autre reviendra à sa place. Quelqu'un qui ne boit pas de thé."),
    N("Il revient six heures plus tard, juste avant que le miroir ne s'éteigne. Seul, à pied, son dossier sous le bras. Il a l'air d'un homme qui n'a pas dormi depuis six semaines. Il sourit."),
    D("vahl", "joie", "Berlin a dit oui."),
    D("vahl", "neutre", "Le Leader a lu le dossier en entier. Le plan de guerre, les signatures, le message à la radio. Il a demandé si le Gouverneur était mort courageusement."), D("vahl", "neutre", "J'ai dit oui. C'est vrai. Il a pleuré. Puis il a signé ma nomination, à l'encre verte, et il a dit une seule phrase : « Méritez-la. »"),
    D("vahl", "neutre", "Je suis Gouverneur de Trières. Je n'ai jamais voulu l'être. C'est peut-être pour ça qu'on me l'a donné."),
    N("Il tend à Adelheid une enveloppe scellée. Le cachet d'Io. Pas pour Vahl : pour elle."),
    P("Une enveloppe du Leader. Pour une Leutnant d'une colonie au bout d'un miroir. Je ne l'ouvre pas. Pas ici. Pas devant elle."),
    SI(e => d(e).lichtMort, [P("Licht est enterré dans le carré unique, dans la plaine. Une croix de bois avec son nom, son grade, et la date."), P("Alexandra y a posé un petit parapluie en papier, rose, froissé. Je ne lui ai pas demandé pourquoi.")], [
      ENTRE("licht", "joie"),
      N("Licht les attend au bout de la plaine, appuyé contre le Kübelwagen, le calot de travers, un bandage autour de la main gauche. Il fait un grand signe. Il oublie de baisser la main."),
      SORT("licht")
    ]),
    D("alexandra", "neutre", e => "On rentre à la maison, " + appel(e) + " ?"),
    A("neutre", "On rentre à la maison, Sophie."),
    P("À la maison. Je l'ai dit. Je n'ai pas réfléchi. Je ne sais plus très bien laquelle des deux maisons j'ai voulu dire."),
    EFFETS({ drapeaux: { fin9: "vahl" } }),
    FIN()
  ]);
})();
