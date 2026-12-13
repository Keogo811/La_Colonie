/* Chapitre IX — Actes 39 et 40, camp des radicaux : traverser vers le nord, l'entrepôt, les chars, la dernière nuit,
   le portail qui s'ouvre de lui-même, et Eva Achenhaus. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom } = LC.c9;
  const vivant = e => !d(e).lichtMort;
  const fumi = e => d(e).fumi || 0, gren = e => d(e).gren || 0;
  const use = (k, n) => ({ fn: e => { e.drapeaux[k] = Math.max(0, (e.drapeaux[k] || 0) - (n || 1)); } });

  LC.scene("c9r_jour2", { acte: 39, titre: "Les Rues", lieu: "trieres-guerre", nomLieu: "La rue principale, le deuxième jour", tenue: "colonie", garde: "aucune", presents: [], pointReprise: true }, [
    N("L'aube du deuxième jour. Ils sortent de la cave par le soupirail, dans la cour de derrière. La rue principale est à vingt mètres."), N("Les lignes radicales commencent de l'autre côté, après la place d'armes : on voit les brassards rouges, derrière une barricade de sacs de sable, à trois cents mètres."),
    N("Entre les deux, la rue. Les vitrines brisées. Une voiture retournée qui fume encore. Des corps, des deux camps, qu'on n'a pas ramassés."), N("Et, au premier étage de l'ancienne poste, une MG42 des réformateurs, qui tire sur tout ce qui bouge dans la rue depuis l'aube."),
    ENTRE("mg-ref", "neutre"),
    N("On la voit par la fenêtre : un servant au brassard blanc, un aide qui tient la bande. Une rafale toutes les deux minutes. Un chien qui traverse la rue n'arrive pas de l'autre côté."),
    ENTRE("alexandra", "neutre"), SI(vivant, [ENTRE("licht", "inquiet")]),
    D("alexandra", "neutre", e => "On ne passera pas en courant, " + appel(e) + ". Le chien n'est pas passé."),
    CHOIX([
      { t: "Un fumigène au milieu de la rue. Traverser dans la fumée, tous les trois en même temps.", tag: "Fumée", si: e => fumi(e) >= 1, raison: "Il ne te reste aucun fumigène.", effets: Object.assign({ traits: { discipline: 1 } }, use("fumi")), suite: [
        N("Elle dégoupille le fumigène et le lance au milieu de la rue. Il roule, s'arrête contre le cadavre d'un cheval, et crache sa fumée blanche."), N("Dix secondes. Quinze. Le nuage remplit la rue d'un trottoir à l'autre."),
        A("neutre", "Maintenant. Courez. Ne vous arrêtez pas, même si vous tombez."),
        N("Ils courent. La MG42 tire dans la fumée, au hasard, en balayant à hauteur de hanche."), N("Les balles claquent sur les pavés, devant, derrière. Alexandra trébuche sur un fusil. Licht la relève sans s'arrêter."),
        EFFET("tir"),
        N("Ils arrivent de l'autre côté, dans l'entrée d'un immeuble, sans une égratignure. Alexandra a perdu une chaussure. Elle rit, nerveusement, une seconde, puis elle s'arrête."),
        ALLER("c9r_entrepot")
      ] },
      { t: "Contourner par les immeubles, et faire taire la MG42 à la grenade, par la cage d'escalier.", tag: "Grenade", si: e => gren(e) >= 1, raison: "Il ne te reste aucune grenade.", effets: Object.assign({ colonie: 2, traits: { discipline: 1 } }, use("gren")), suite: [
        N("Ils passent par les arrière-cours, les jardins, une buanderie, jusqu'à l'immeuble d'à côté de la poste. Le mur mitoyen."), N("Une porte de grenier qui donne sur le grenier de la poste. Le plancher, sous lequel on entend la MG42 tirer."),
        N("Elle descend seule l'escalier intérieur. Au premier étage, la porte du bureau est ouverte. Le servant lui tourne le dos."), N("Il a dix-neuf ans peut-être. Elle dégoupille, compte deux, et fait rouler la grenade sur le parquet."),
        EFFET("secousse"),
        EFFET("mort:mg-ref"),
        N("Quand elle remonte, Alexandra est en haut de l'escalier. Elle a tout entendu. Elle ne pose pas de question. Elle tend la main vers la MG42, qui fume, intacte, sur son bipied."),
        D("alexandra", "determination", "On la prend ?"),
        A("neutre", "On la prend."),
        EFFETS({ drapeaux: { mg42: true } }),
        ALLER("c9r_entrepot")
      ] },
      { t: "Courir. Tout de suite, entre deux rafales. Deux minutes, c'est long.", tag: "Courir", effets: {}, suite: [
        N("Elle compte les rafales. Deux minutes entre chaque. Ils attendent la fin d'une rafale, et ils courent."),
        N("Le servant n'attend pas deux minutes, cette fois. Il les attendait."),
        EFFET("tir"),
        ECHEC("La rue", ["La rafale prend Alexandra au milieu de la rue, dans le dos, à hauteur des omoplates. Elle tombe en avant, sur les pavés, les bras devant elle, comme on tombe dans la neige.", "Le chien n'était pas passé. Tu l'avais vu. Elle te l'avait dit.", "Un servant de MG42 qui tire toutes les deux minutes ne tire pas toutes les deux minutes. Il attend que tu croies qu'il le fait."])
      ] },
      { t: "Rentrer dans les maisons, et traverser par l'intérieur, couloir après couloir.", tag: "Les maisons", effets: { traits: { lucidite: 1 } }, suite: [
        N("Ils rentrent. Les maisons de la rue des Tanneurs communiquent par les caves, par les cours, par les greniers. C'est long."), N("C'est sombre. Ça mène à l'entrepôt de l'intendance, sous la place d'armes, de l'autre côté de la rue, par en dessous."),
        ALLER("c9r_entrepot")
      ] }
    ])
  ]);

  LC.scene("c9r_entrepot", { acte: 39, lieu: "entrepot", nomLieu: "L'entrepôt de l'intendance, sous la place d'armes", tenue: "colonie", garde: "aucune", presents: [] }, [
    N("L'entrepôt de l'intendance. Un hangar immense, une charpente métallique, des caisses de conserves, des fûts d'essence alignés."), N("La porte à glissière, au fond, est ouverte sur la place d'armes. Les lignes radicales sont de l'autre côté de la place. Cent cinquante mètres."),
    ENTRE("alexandra", "neutre"), SI(vivant, [ENTRE("licht", "inquiet")]),
    N("Ils ne sont pas seuls. Au fond, entre les caisses, une section de réformateurs s'installe : six hommes, une radio, et un sapeur avec un lance-flammes, qui vérifie la pression de son réservoir. Ils ne les ont pas vus. Pas encore."),
    ENTRE("lf-ref", "neutre"),
    P("Des fûts d'essence. Un lance-flammes. Six hommes. Et nous, entre les caisses, à trente mètres."),
    SI(vivant, [D("licht", "neutre", "Adelheid. Je peux les attirer. Je cours vers la porte de droite, je tire, ils me suivent. Vous passez par la gauche, avec Alexandra. Je cours vite. Père le disait.")]),
    CHOIX([
      { t: "Tirer sur le réservoir du lance-flammes. Les fûts sont à côté.", tag: "Le réservoir", effets: { colonie: 2, traits: { lucidite: 1 } }, suite: [
        N("Elle s'allonge derrière une caisse de conserves. Le Luger à deux mains. Trente mètres."), N("Le réservoir du sapeur, sur son dos : deux cylindres d'acier, gros comme des bouteilles de gaz. Elle vise la jointure entre les deux."),
        EFFET("tir"),
        EFFET("eclair"),
        N("Le réservoir éclate. Le sapeur disparaît dans une boule de feu orange. Le feu touche les fûts d'essence."), N("Les fûts explosent l'un après l'autre, comme des coups de canon, et l'entrepôt se remplit de flammes jusqu'à la charpente."),
        EFFET("mort:lf-ref"),
        N("Des hommes courent en feu entre les caisses. Elle ne les compte pas. Elle prend Alexandra par le bras et court vers la porte à glissière, dans la chaleur, sans regarder derrière."),
        SI(vivant, [N("Licht court derrière elles. Il a les sourcils brûlés et il rit, comme un idiot, comme un enfant, parce qu'il est vivant.")])
      ] },
      { t: "Laisser Licht courir pour les attirer.", tag: "Licht", si: vivant, raison: "Licht n'est plus là.", effets: { famille: -6, alexandra: -2, drapeaux: { lichtMort: true, lichtMortOu: "entrepot" } }, suite: [
        A("neutre", "…Vas-y, Lili. Cours vite."),
        N("Il lui sourit. Il part en courant vers la porte de droite, en tirant au pistolet par-dessus son épaule, en criant en allemand des mots qui ne veulent rien dire."), N("Les six hommes se retournent. Ils le suivent. Le sapeur ouvre la lance."),
        EFFET("eclair"),
        N("Elles passent par la gauche, Alexandra et elle, en courant, pliées en deux, entre les caisses. Derrière elles, le rugissement du lance-flammes. Un cri. Un seul. Il ne crie pas longtemps."),
        EFFET("mort:licht"),
        SORT("licht"),
        D("alexandra", "larmes", "Licht ! LICHT !"),
        N("Elle veut faire demi-tour. Adelheid la tire par le bras, si fort qu'elle lui démet presque l'épaule, et la traîne dehors, sur la place, jusqu'aux sacs de sable des lignes radicales."),
        P("Je lui ai dit de courir vite. Père le disait. Il courait vite. Pas assez. Personne ne court assez vite devant un lance-flammes. Je le savais. Je l'ai laissé courir quand même. Il m'a souri.")
      ] },
      { t: "Une grenade dans les fûts d'essence, puis courir.", tag: "Les fûts", si: e => gren(e) >= 1, raison: "Il ne te reste aucune grenade.", effets: Object.assign({ colonie: 2, traits: { discipline: 1 } }, use("gren")), suite: [
        N("Elle dégoupille et lance la grenade par-dessus les caisses, vers les fûts. Puis elle pousse Alexandra vers la porte à glissière, sans attendre."),
        EFFET("secousse"), EFFET("eclair"),
        N("L'explosion. Puis les fûts, un par un. L'entrepôt devient un four. La section de réformateurs n'en sort pas. Le sapeur au lance-flammes non plus : son propre réservoir finit le travail."),
        EFFET("mort:lf-ref")
      ] },
      { t: "Reculer sans bruit. Repartir par les caves, et contourner la place.", tag: "Reculer", effets: { traits: { discipline: 1 }, drapeaux: { detour: true } }, suite: [
        N("Elle fait signe : on recule. Ils reculent, sans un bruit, caisse après caisse, jusqu'à l'escalier des caves. Personne ne les a vus. Personne ne les verra."),
        N("Le détour prend la matinée. Quand ils arrivent enfin aux lignes radicales, par le nord, il est midi. Et la place d'armes, entre-temps, a été prise par les chars des réformateurs."),
        P("Le détour nous a sauvé la vie. Il a coûté la place. Dans une guerre de rues, on paie toujours quelque chose, même quand on ne fait rien.")
      ] }
    ]),
    SORT("lf-ref"), SORT("alexandra"), SI(vivant, [SORT("licht")]),
    ALLER("c9r_hopital")
  ]);

  LC.scene("c9r_jour3", { acte: 39, lieu: "parc-blindes", nomLieu: "Le parc des blindés, le troisième jour", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Le parc des blindés. Le dernier bastion des radicaux. Douze Panzer, dont quatre en état de rouler."), N("Des sacs de sable, des fossés antichars creusés pendant la nuit, des soldats aux brassards rouges qui dorment debout contre les chenilles."),
    ENTRE("karl", "neutre"),
    N("Karl commande. Le bras en écharpe, une plaie mal recousue à la tempe. Il a l'air de quelqu'un qui n'a pas dormi depuis trois jours, et qui n'en a pas besoin."),
    D("karl", "neutre", "Stein. Vous êtes arrivée. Avec la duchesse. Je l'avais dit au Gouverneur : Stein arrive toujours. En retard, mais toujours."),
    SI(e => d(e).lichtMort, [D("karl", "neutre", "Le Fähnrich ?"), A("neutre", "L'entrepôt."), D("karl", "neutre", "…Je suis désolé, Stein. Je le dis rarement. Je le pense moins rarement que je le dis.")]),
    D("karl", "neutre", "Les tièdes ont pris trois de nos chars à l'aube, dans le garage nord, avec les équipages qui ont changé de brassard."), D("karl", "neutre", "Ils vont attaquer à midi avec. Trois Panzer IV contre nos quatre. Plus leurs canons antichars sur les toits de la rue de l'arsenal."),
    SI(vivant, [
      D("karl", "neutre", "Fähnrich Stein. Il me manque un chargeur dans le char numéro deux. Le vôtre est mort cette nuit. Vous montez."),
      ENTRE("licht", "determination"),
      D("licht", "determination", "Jawohl, Herr Oberleutnant."),
      EFFETS({ drapeaux: { lichtCasque: true, lichtCalot: false } }),
      N("Il met son casque d'écoute, son laryngophone autour du cou. Il regarde sa sœur. Il regarde Alexandra."), N("Il n'a pas l'air d'avoir peur. Il a l'air d'un garçon qui va enfin faire ce pour quoi on l'a formé."),
      CHOIX([
        { t: "Le laisser monter.", tag: "Monter", effets: { colonie: 2, drapeaux: { lichtChar: true } }, suite: [A("neutre", "Monte, Lili. Et reste dans la tourelle. Ne sors jamais la tête."), D("licht", "joie", "Jamais. Promis.")] },
        { t: "« Non. Il reste avec moi. Prenez un autre chargeur, Oberleutnant. »", tag: "Le garder", effets: { colonie: -3, famille: 3, rel: { karl: -2 } }, suite: [A("neutre", "Non. Il reste avec moi, Oberleutnant. Prenez un autre chargeur."), D("karl", "colereFroide", "Il n'y a pas d'autre chargeur, Stein. Il y a votre frère, ou il y a un char qui tire deux fois moins vite."), A("neutre", "Alors votre char tirera deux fois moins vite."), N("Karl la regarde. Puis il désigne un soldat de vingt ans, le bras bandé, assis contre une chenille. Le soldat monte à la place de Licht. Licht ne dit rien. Il a l'air soulagé et honteux en même temps.")] }
      ])
    ]),
    N("À midi, ils attaquent. Trois Panzer IV aux brassards blancs peints à la chaux sur les tourelles, par la rue de l'arsenal."), N("Derrière, de l'infanterie, des mitrailleurs, deux canons antichars tirés à bras sur les toits."),
    ENTRE("char-ref", "neutre"),
    EFFET("secousse"),
    N("Le premier obus réformateur arrache la porte du hangar. Le deuxième frappe le char numéro quatre au flanc ; il prend feu, l'équipage sort en flammes par la trappe."), N("Les chars radicaux répondent. Le vacarme est tel qu'on ne s'entend plus penser."),
    CHOIX([
      { t: "Monter sur le toit du hangar avec la MG42, et balayer les servants des canons antichars.", tag: "La MG42", si: e => !!d(e).mg42, raison: "Tu n'as pas de MG42.", effets: { colonie: 4, traits: { discipline: 1 }, drapeaux: { pakDetruits: true } }, suite: [
        N("Le toit du hangar, en tôle ondulée, brûlant de soleil. Elle pose le bipied, Alexandra tient la bande comme on le lui a montré une fois, en dix secondes, dans un escalier."),
        EFFET("tir"),
        N("Sur les toits de la rue de l'arsenal, les servants des canons antichars tombent les uns après les autres."), N("Les canons se taisent. Les chars radicaux, qui n'ont plus rien à craindre des toits, avancent dans la rue."),
        D("alexandra", "determination", "La bande ! Elle est finie !"),
        A("neutre", "Il y en a une autre. Dans la caisse. Vite.")
      ] },
      { t: "Ramper jusqu'au premier char réformateur avec une charge groupée : toutes les grenades liées ensemble.", tag: "La charge", si: e => gren(e) >= 2, raison: "Il faut au moins deux grenades pour une charge groupée.", effets: Object.assign({ colonie: 5, traits: { discipline: 2 }, drapeaux: { charDetruit: true } }, { fn: e => { e.drapeaux.gren = 0; } }), suite: [
        N("Elle lie les grenades ensemble avec un lacet de botte, les manches autour d'une seule, celle du milieu."), N("Une charge groupée. On apprend à en faire à l'école, une seule fois, et on espère ne jamais s'en servir."),
        N("Elle rampe dans le fossé antichar, dans la boue, sous les balles traçantes. Le premier Panzer réformateur s'arrête à dix mètres, pour tirer."), N("Elle se lève, court, et glisse la charge entre la chenille et la caisse, sous la tourelle."),
        EFFET("secousse"), EFFET("eclair"),
        N("Le char se soulève, retombe. La tourelle se détache d'un demi-mètre, de travers. De la fumée noire sort par tous les interstices. Personne ne sort par la trappe."),
        EFFET("mort:char-ref"),
        P("Cinq hommes dans un Panzer IV. Je connais l'intérieur : Lili me l'a montré, avec une lampe de poche, en m'expliquant le laryngophone.")
      ] },
      { t: "Rester à l'abri avec Alexandra, derrière le fossé, et attendre la fin.", tag: "Attendre", effets: { alexandra: 2, colonie: -2 }, suite: [
        N("Elle reste dans le fossé, Alexandra contre elle, les mains sur ses oreilles. Le combat dure quarante minutes. Elles n'en voient rien. Elles en entendent tout."),
        N("Quand le silence revient, deux chars réformateurs brûlent dans la rue de l'arsenal. Le troisième s'est retiré. Les radicaux ont perdu trois chars sur quatre.")
      ] }
    ]),
    SORT("char-ref"),
    SI(e => vivant(e) && d(e).lichtChar, [
      SI(e => d(e).pakDetruits || d(e).charDetruit, [
        N("Le char numéro deux revient au hangar, cabossé, un trou dans le garde-boue, la peinture noircie. La trappe s'ouvre."), N("Licht sort, le casque de travers, le laryngophone pendu au cou, le visage noir de suie. Il rit. Il cherche sa sœur des yeux."),
        ENTRE("licht", "rire"),
        D("licht", "rire", "On en a eu un ! Le chef a tiré, j'ai chargé, on en a eu un ! Adelheid, j'ai chargé onze obus en trois minutes ! Le record de l'école, c'est neuf !"),
        SORT("licht")
      ], [
        N("Le char numéro deux ne revient pas. Un canon antichar, sur un toit de la rue de l'arsenal, l'a pris au flanc, au moment où il tournait."), N("On le voit brûler au bout de la rue, la tourelle ouverte. Personne n'est sorti."),
        EFFET("mort"),
        EFFETS({ famille: -6, drapeaux: { lichtMort: true, lichtMortOu: "char" } }),
        D("alexandra", "larmes", e => Appel(e) + "… c'était le numéro deux… c'était le char de Licht…"),
        P("Le canon sur le toit. Je l'avais vu. J'aurais pu le faire taire. J'ai choisi autre chose. Lili a fermé la trappe comme je le lui avais dit. Il a obéi. Il a toujours obéi.")
      ])
    ]),
    SORT("karl"),
    ALLER("c9r_duel")
  ]);

  LC.scene("c9r_nuit3", { acte: 39, lieu: "baraque-garnison", nomLieu: "Le parc des blindés, la troisième nuit", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("La troisième nuit. Le parc des blindés tient. Mais il ne tient plus que lui."), N("Les réformateurs ont l'usine électrique, la radio, le portail, l'arsenal maintenant, et quatre-vingts pour cent de la ville. Ils ont aussi les camions de ravitaillement."),
    ENTRE("karl", "neutre"),
    N("Karl s'assoit à côté d'elle, sur une caisse de munitions vide, dans la baraque du chef de parc. Il sort une bouteille. La dernière, sans doute. Il ne la propose pas. Il la pose entre eux."),
    D("karl", "neutre", "Demain, ils attaquent avec tout. Nous avons deux chars, cent hommes, et des munitions pour une heure de combat sérieux. Je vous le dis parce que vous savez compter."),
    D("karl", "neutre", "Le portail est prévu pour dans dix-neuf jours. Vahl le tient."), D("karl", "neutre", "Il passera de l'autre côté le premier, avec ses papiers bien rangés et ses arguments bien rangés, et Berlin le croira, parce que les vivants ont toujours raison devant Berlin."),
    D("karl", "colereFroide", "Je ne me rendrai pas. Je suis fidèle à la logique, Stein, je vous l'ai dit. Mais je suis aussi fidèle au Gouverneur."), D("karl", "colereFroide", "Je ne savais pas que c'était possible d'être fidèle à deux choses. Je l'apprends à trente-neuf ans, la veille de ma mort. C'est tard."),
    CHOIX([
      { t: "Boire avec lui.", tag: "Boire", effets: { rel: { karl: 2 }, colonie: 1 }, suite: [N("Elle prend la bouteille. Elle boit. Elle la lui rend. Il boit. Ils ne disent plus rien pendant un long moment. Dehors, un char réformateur passe dans la rue, lentement, et s'éloigne."), D("karl", "neutre", "Vous auriez fait une bonne radicale, Stein. Vous avez la tête. Il vous manquait juste de ne pas avoir de cœur.")] },
      { t: "« Il y a un moyen de sauver la duchesse, Oberleutnant ? »", tag: "Alexandra", effets: { alexandra: 2, traits: { lucidite: 1 } }, suite: [A("neutre", "Il y a un moyen de la sauver, elle ? Une sortie, un passage, un camion ?"), D("karl", "neutre", "Les égouts, par le sud. Ils débouchent près de la rivière, hors de la ville. Mais les tièdes les gardent depuis hier."), D("karl", "neutre", "Le Gouverneur m'a dit quoi faire de la duchesse, Stein, s'il ne revenait pas. Il m'a dit : « Gardez-la vivante. Elle me cite. »"), P("« Vous savez quoi faire de la duchesse. » C'était ça. Je l'avais pensé plus mal.")] }
    ]),
    SORT("karl"),
    ENTRE("alexandra", "fatigue"),
    N("Plus tard, Alexandra vient s'asseoir là où Karl était assis. Elle a les mains noires de poudre, une coupure à la joue, les cheveux défaits."), N("Elle a quinze ans. Elle en paraît vingt. Ce n'est plus seulement la robe et les épaules."),
    SI(e => d(e).lichtMort, [
      D("alexandra", "larmes", "Il avait appris la danse de la Saint-Jean. Dans un livre. En sept étapes. Il devait me la montrer en juin."),
      A("triste", "Je sais."),
      D("alexandra", "triste", "Je ne te le pardonnerai pas. Pas maintenant. Peut-être jamais. Mais je reste à côté de toi. Parce qu'il me l'aurait demandé."),
      EFFETS({ alexandra: -3 })
    ], [
      D("alexandra", "neutre", e => "Demain, " + appel(e) + ", si on perd. Qu'est-ce qu'ils feront de nous ?"),
      A("neutre", "De toi, rien. Tu es une duchesse. Vahl a besoin de duchesses. De moi et de Lili… on verra.")
    ]),
    SORT("alexandra"),
    ALLER("c9r_conseil")
  ]);

  LC.scene("c9r_jour4", { acte: 40, titre: "Le Miroir", lieu: "portail", nomLieu: "Le portail, le quatrième jour", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Au matin du quatrième jour, Karl décide de ne pas attendre l'attaque. Il prend ce qui reste : deux Panzer, quatre-vingts hommes, un camion de munitions, et il fonce vers le seul endroit qui compte."), N("Le portail. Si les radicaux le tiennent quand il s'ouvrira, ce sont eux que Berlin verra en premier."),
    N("La plaine du portail, à la sortie de Trières. Des installations de béton, des projecteurs, des barbelés, une tour de contrôle. Et au milieu, debout dans l'herbe rase, le miroir brisé."), N("Immense, haut comme une maison de trois étages, aux arêtes irrégulières, éteint. Il reflète un ciel qui n'est pas tout à fait celui d'Argoos."),
    ENTRE("mg-ref", "neutre"),
    N("Les réformateurs le tiennent avec deux compagnies. Ils attendaient. Les deux chars radicaux sont touchés dans les cinq premières minutes."), N("L'infanterie se jette dans les fossés, à cinquante mètres des bunkers."),
    EFFET("secousse"),
    ENTRE("alexandra", "determination"), SI(vivant, [ENTRE("licht", "peur")]),
    N("Adelheid est dans un trou d'obus avec Alexandra. Une MG42 réformatrice tire depuis le bunker de gauche, à ras de terre. On ne peut pas lever la tête."),
    CHOIX([
      { t: "Un fumigène devant le bunker. Ramper jusqu'au fossé suivant, avec Alexandra.", tag: "Fumée", si: e => fumi(e) >= 1, raison: "Il ne te reste aucun fumigène.", effets: Object.assign({ traits: { discipline: 1 } }, use("fumi")), suite: [
        N("Le fumigène, le nuage, les coudes dans la boue, Alexandra devant elle, qu'elle pousse par les chevilles. Le fossé suivant. La MG42 tire dans le blanc, trop haut."),
        EFFET("tir")
      ] },
      { t: "Faire signe aux réformateurs. Se rendre, avec Alexandra. C'est fini.", tag: "Se rendre", effets: { colonie: -6, alexandra: 4, drapeaux: { renduePortail: true } }, suite: [
        N("Elle ôte son casque, elle le pose au bout du fusil, elle le lève. Une minute. La MG42 s'arrête. Une voix crie en allemand, de l'autre côté : « Avancez lentement ! Les mains vides ! »"),
        P("Le Gouverneur me l'avait dit : les gens qui ne choisissent pas meurent en pyjama. J'ai choisi, il y a quatre jours. Je peux choisir encore. Pour elle.")
      ] },
      { t: "Se lever et charger le bunker avec le Luger. Karl charge déjà.", tag: "Charger", effets: {}, suite: [
        N("Karl se lève, à vingt mètres, et charge, en hurlant un nom que personne n'entend. Elle se lève aussi."),
        EFFET("tir"),
        ECHEC("Le bunker", ["La MG42 du bunker de gauche tire vingt balles par seconde. Tu le sais : tu en as tenu une, le premier jour, dans le hall.", "Tu fais trois pas. Alexandra, derrière toi, se lève pour te suivre, parce qu'elle te suit toujours.", "On ne charge pas une MG42 avec un pistolet. On l'apprend à l'école des cadettes, le deuxième jour. Le premier, on apprend à ne pas se lever."])
      ] }
    ]),
    N("Et c'est là, au milieu du combat, dans la boue, que le miroir s'allume."),
    ALLER("c9r_eva")
  ]);

  LC.scene("c9r_eva", { acte: 40, lieu: "portail", nomLieu: "Le portail, qui s'ouvre de lui-même", tenue: "colonie", garde: "forte", presents: [] }, [
    N("D'abord une lueur. Pâle, laiteuse, sur toute la surface du miroir brisé, comme une buée sur une vitre."), N("Puis un son : un bourdonnement grave, qu'on sent dans les dents plus qu'on ne l'entend. Les combats s'arrêtent d'eux-mêmes. Personne n'a donné d'ordre. Tout le monde regarde."),
    N("Le portail ne devait pas s'ouvrir avant dix-neuf jours. Les ingénieurs de Vahl l'avaient calculé à l'heure près. Il s'ouvre maintenant. De lui-même."),
    EFFET("eclair"),
    N("La surface du miroir se trouble. Une ombre la traverse. Puis une autre. Puis une colonne entière."),
    ENTRE("soldat-colonie", "neutre"),
    N("Des soldats. Des centaines. En gris neuf, les casques luisants, les fusils en travers de la poitrine, en ordre de marche parfait, au pas, comme sur la place d'armes un jour de fête du Mérite."), N("Des motocyclettes. Des demi-chenillés. Deux chars d'un modèle que personne ici n'a jamais vu, plus longs, plus bas, avec un canon interminable."),
    N("Ils se déploient sans un ordre audible, à gauche et à droite du miroir, face aux bunkers des réformateurs."), N("Les mitrailleuses des bunkers se taisent une à une. Personne n'a envie d'être le premier à tirer sur ça."),
    SORT("soldat-colonie"),
    N("Et puis elle sort."),
    ENTRE("eva", "neutre"),
    N("Une jeune femme. Seule, à pied, devant la colonne, les mains derrière le dos. Elle a l'air d'avoir vingt ans."), N("Des cheveux gris clair, longs, lâchés sur les épaules, une tresse qui lui tombe du côté gauche jusqu'à la poitrine, nouée d'un ruban noir. La casquette du plus haut rang, l'anneau d'argent et les feuilles de chêne."),
    N("Son visage est d'une beauté qui fait mal à regarder, et parfaitement immobile. Des cernes, sous les yeux, comme de quelqu'un qui ne dort pas depuis des années."), N("Et ses yeux : blanc-gris, sans pupille, sans reflet. Vides. Elle regarde le champ de bataille comme on regarde un tableau dont on connaît déjà le prix."),
    P("Eva Achenhaus. Directrice générale de la Gestapo. La pupille du Leader. Vingt ans depuis vingt ans. Le Gouverneur avait peur d'elle. Il est mort il y a trois jours en le sachant."),
    N("Elle s'arrête au milieu de la plaine, entre les bunkers des réformateurs et les fossés des radicaux. Elle ne lève pas la voix. Elle n'en a pas besoin : le silence est total. Même le vent s'est arrêté."),
    D("eva", "neutre", "Je suis venue chercher les traîtres."),
    D("eva", "neutre", "Le Leader a été informé. Il est triste. Il n'aime pas être triste. Moi non plus, je n'aime pas qu'il le soit."),
    D("eva", "froide", "Les soldats qui portent un brassard blanc vont le retirer, poser leurs armes, et s'allonger face contre terre."), D("eva", "froide", "Ceux qui ne le feront pas dans la minute seront considérés comme ayant fait un autre choix. Je respecte tous les choix. Je les note."),
    N("Elle tourne la tête. Lentement. Ses yeux vides passent sur les fossés, sur les corps, sur la boue. Ils s'arrêtent sur le trou d'obus."), N("Sur la Leutnant en uniforme noir. Sur la jeune femme en robe bleu nuit, couverte de boue, à côté d'elle."),
    SI(vivant, [N("Sur le Fähnrich au casque d'écoute de travers, derrière elles, qui a cessé de respirer depuis qu'elle est sortie du miroir.")]),
    D("eva", "neutre", "Leutnant Stein. Le Gouverneur parlait de vous dans ses rapports. Beaucoup."), D("eva", "neutre", "Il disait que vous étiez la seule personne de cette colonie qui le faisait rire. Il ne me faisait pas rire. Je suis curieuse de voir si vous y arriverez."),
    D("eva", "neutre", "Et vous devez être la petite duchesse qui le citait contre lui-même. Vous avez grandi. Il ne l'aurait pas cru."),
    N("Elle sourit. Ce n'est pas un sourire. C'est un mouvement de lèvres, exact, parfait, qu'elle a appris quelque part, et qui ne monte jamais jusqu'aux yeux."),
    EFFETS({ drapeaux: { fin9: "eva" } }),
    FIN()
  ]);
})();
