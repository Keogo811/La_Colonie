/* Chapitre IX — le soir du premier jour, coincés du mauvais côté : la boutique du tailleur, la radio des deux camps. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel } = LC.c9;
  const vivant = e => !d(e).lichtMort;
  const rad = e => d(e).camp === "radicaux";

  LC.scene("c9_cave_tailleur", { acte: 38, lieu: "cave-abri", nomLieu: "L'arrière-boutique d'un tailleur, rue des Tanneurs, au crépuscule", tenue: "colonie", nuit: true, garde: "aucune", presents: [] }, [
    N("Au crépuscule, ils s'arrêtent dans l'arrière-boutique d'un tailleur allemand, rue des Tanneurs, pour reprendre leur souffle. La boutique au-dessus est vide, la vitrine brisée."), N("Des mannequins de bois, en uniformes à moitié cousus, montent la garde derrière les éclats de verre."),
    N("L'arrière-boutique sent le drap, la naphtaline et la terre humide. Des rouleaux de tissu gris-vert jusqu'au plafond."), N("Une table de coupe, des ciseaux de tailleur longs comme un avant-bras. Et, sur une étagère, un poste de radio Volksempfänger, branché sur une batterie de voiture."),
    ENTRE("alexandra", "fatigue"), SI(vivant, [ENTRE("licht", "fatigue")]),
    N("Alexandra s'assoit sur un rouleau de drap. Elle retire ses bottes."), N("Ses pieds saignent : des bottes neuves, achetées à Trières la semaine dernière, pour la conférence. Elle les regarde sans rien dire, comme on regarde des traîtres."),
    D("alexandra", "fatigue", e => "Elles étaient trop petites, " + appel(e) + ". Je les ai achetées à ma taille de l'été. Mes pieds ont encore grandi depuis."),
    P("Ses pieds ont grandi. Ses mains aussi. Ses épaules. Il y a six mois, elle me prenait la main pour traverser une rue. Ce soir, elle a porté un blessé avec moi, sur cent mètres, sans le lâcher."),
    N("Adelheid lui bande les pieds avec une bande de drap gris-vert, coupée aux ciseaux de tailleur. Du drap d'uniforme de la Wehrmacht. Du bon drap. Il ne servira plus à personne."),
    SI(vivant, [
      N("Licht allume le poste de radio. Il le fait par réflexe, comme dans un char : on allume la radio en premier, avant même de vérifier les munitions. La lampe chauffe. Un grésillement. Puis des voix."),
    ], [
      N("Elle allume le poste de radio. La lampe chauffe. Un grésillement. Puis des voix."),
    ]),
    N("Il y a deux émetteurs, maintenant. Celui du Gouvernement, qui passe en boucle le message du Gouverneur, cette voix légère, ce sourire. « Éliminez cette souillure. Heil Io. »"),
    N("Et un autre, sur une fréquence voisine, plus faible, qui grésille : l'émetteur de l'usine électrique. La voix de Vahl. Fatiguée, posée, sans musique, sans slogan."),
    V("La voix de Vahl", "Ici le Kommissar Vahl, à l'usine électrique. Je m'adresse à tous les soldats de la Colonie, quel que soit leur brassard."),
    V("La voix de Vahl", "Le Gouverneur est mort. Je ne l'ai pas voulu. Il a refusé de se rendre. Il a tué cinq hommes avant de tomber. Je respecte son courage. Je ne respecte pas son dernier ordre."),
    V("La voix de Vahl", "Aucun soldat qui posera son arme ne sera poursuivi. Je le répéterai toutes les heures. Je le tiendrai. Rentrez chez vous. Il y a eu assez de morts pour une seule journée."),
    N("Puis l'émetteur du Gouvernement monte en puissance, et couvre la voix de Vahl. Quelqu'un, en face, tourne un bouton. Le sourire du Gouverneur revient, plus fort. « Ne faites pas honte à la patrie. »"),
    D("alexandra", "neutre", "Ils se disputent avec des boutons, maintenant. Le mort et le vivant. Et c'est le mort qui parle le plus fort."),
    SI(vivant, [
      D("licht", "neutre", "Le Gouverneur a enregistré son message avant de mourir. Il savait. Il a préparé sa voix comme on prépare un obus. Il tire encore, après."),
      A("neutre", "C'est ce qu'il aimait. Avoir le dernier mot. Il l'a, pour quelques jours."),
    ]),
    CHOIX([
      { t: e => rad(e) ? "Couper la radio. On a choisi un camp. Le reste est du bruit." : "Couper la radio. On a choisi un camp. Le reste est du bruit.", tag: "Couper", effets: { traits: { discipline: 1 } }, suite: [
        N("Elle tourne le bouton. Le silence de l'arrière-boutique, d'un coup. On entend les tirs, dehors, loin, à l'est."), N("Une mitrailleuse, puis une autre qui lui répond. Comme deux chiens qui aboient dans la nuit."),
        P("Je n'ai pas besoin qu'on me dise ce que j'ai choisi. Je l'ai choisi ce matin, dans un couloir. On ne rechoisit pas à chaque émission.")
      ] },
      { t: "Laisser la radio. Écouter les deux.", tag: "Écouter", effets: { traits: { lucidite: 1 } }, suite: [
        N("Elle laisse la radio. Les deux voix se battent toute la soirée, dans le grésillement, à coups de boutons. Le mort, le vivant. Le slogan, la promesse. Elle écoute les deux jusqu'à minuit."),
        P(e => rad(e) ? "Vahl parle bien. Il parle comme un homme qui a déjà gagné. C'est pour ça que je le crois, et c'est pour ça que je ne l'aime pas." : "Le Gouverneur parle encore mieux mort que vivant. Ses soldats vont mourir pour un enregistrement. Il aurait trouvé ça drôle.")
      ] }
    ]),
    N("Alexandra s'endort, dix minutes, la tête sur un rouleau de drap, les pieds bandés de gris-vert. Elle dort en chien de fusil, comme une enfant."), N("Mais quand Adelheid la recouvre d'une capote trouvée sur un mannequin, la capote est trop courte. Elle ne couvre plus ses pieds."),
    P("Un an. Un peu plus. Elle est arrivée chez moi en robe de petite fille, avec un parapluie en papier."), P("Ce soir, elle dort dans une boutique éventrée, au milieu d'une guerre, avec des pieds qui saignent. Et elle ne s'est pas plainte une seule fois de la journée."),
    N("Des bottes, dans la rue. Une patrouille, au pas, qui passe devant la vitrine brisée. Une lampe torche balaie les mannequins, s'attarde sur un uniforme à moitié cousu, repart. Personne ne respire."),
    SI(vivant, [D("licht", "neutre", "On ne peut pas rester ici. La vitrine est ouverte. La prochaine patrouille entrera. Il y a une maison d'officier, plus bas dans la rue, avec une porte de cave en fer. Je l'ai vue en passant.")]),
    N("Adelheid réveille Alexandra en lui touchant l'épaule. Alexandra ouvre les yeux d'un coup, sans un bruit, la main déjà sur ses bottes. Elle a appris ça aussi, aujourd'hui."),
    SI(vivant, [SORT("licht")]),
    SORT("alexandra"),
    ALLER("c9_nuit1")
  ]);
})();
