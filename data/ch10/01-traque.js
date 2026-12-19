/* Chapitre X — Les Comptes. Aiguillage des trois routes, puis la route radicale, acte 41 : la traque au portail,
   les prisonniers, le dossier de Vahl. Eva Achenhaus ne peut pas être tuée : la viser est un échec. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort } = LC.c9;
  const vivant = e => !d(e).lichtMort;
  const rendue = e => !!d(e).renduePortail;
  LC.c10 = { d, appel, Appel, rom, ducMort, vivant, rendue };

  LC.scene("c10_debut", { debutChapitre: 10, acte: 41, titre: "Les Comptes", carte: ["Chapitre X", "Les Comptes"], lieu: "portail", nomLieu: "Le portail", tenue: "colonie", garde: "forte", presents: [] }, [
    SI(e => d(e).fin9 === "vahl", [ALLER("c10f_proces")]),
    SI(e => d(e).route9 === "independance" || d(e).fin9 === "independance" || d(e).fin9 === "medieval", [ALLER("c10m_hiver")]),
    ALLER("c10r_portail")
  ]);

  LC.scene("c10r_portail", { acte: 41, titre: "La Traque", lieu: "portail", nomLieu: "La plaine du portail, la première heure", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("La plupart des réformateurs obéissent. Ils sortent des bunkers un par un, retirent leur brassard, posent leur fusil dans l'herbe et s'allongent. Personne ne court. Il n'y a nulle part où courir."),
    N("La tour de contrôle, elle, ne bouge pas. Trois étages de béton, une mitrailleuse au deuxième, des sacs de sable aux fenêtres. Un capitaine réformateur et une vingtaine d'hommes s'y sont enfermés."),
    ENTRE("eva", "neutre"),
    N("La Direktorin Achenhaus regarde la tour une dizaine de secondes. Elle ne demande pas combien ils sont. Un officier de sa colonne le lui dit quand même ; elle ne lui répond pas."),
    D("eva", "neutre", "Leutnant Stein. Vous avez passé quatre jours dans cette ville. Vous connaissez la tour ?"),
    A("neutre", "J'y suis entrée une fois, Frau Direktorin. L'escalier est au centre. Un seul. Les étages se commandent depuis le palier."),
    D("eva", "neutre", "Alors vous venez avec moi. Les autres restent ici."),
    SI(rendue, [
      N("Elle s'arrête une seconde de plus devant Adelheid."),
      D("eva", "neutre", "Vous aviez posé votre casque au bout de votre fusil, il y a dix minutes. Je l'ai vu depuis le miroir. Vous m'expliquerez pourquoi. Plus tard."),
      EFFETS({ soupcons: 8 })
    ]),
    SI(vivant, [
      ENTRE("licht", "inquiet"),
      N("Licht a déjà pris place à côté d'Alexandra, un genou dans la boue, entre elle et la tour. Il ne demande pas d'ordre. Adelheid ne lui en donne pas."),
      SORT("licht")
    ]),
    N("La Direktorin marche vers la tour sans se baisser. Elle a un Walther à la main droite, rien dans la gauche."), N("La mitrailleuse du deuxième étage tire une rafale ; la terre saute à trois mètres d'elle, sur sa gauche. Elle ne change pas d'allure."),
    P("Le mitrailleur a vu sa casquette. Il a tiré à côté. Il ne savait pas, il y a une heure, qu'il hésiterait devant une femme seule."),
    N("La porte du rez-de-chaussée est barricadée. La Direktorin fait signe à deux soldats de la colonne. Une charge, une détonation sourde, des gravats. Elle entre la première."),
    ALLER("c10r_tour")
  ]);

  LC.scene("c10r_tour", { acte: 41, lieu: "gouvernement-hall", nomLieu: "La tour de contrôle du portail", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le rez-de-chaussée est vide. Des cartes au mur, un poste de radio en morceaux, une tasse renversée. L'escalier de béton monte au centre, en colimaçon."),
    ENTRE("eva", "neutre"),
    N("Au premier palier, un homme attend derrière la porte entrouverte, le fusil levé. Adelheid le voit dans le reflet de la vitre de la porte d'en face. La Direktorin aussi, sans doute. Elle ne s'arrête pas."),
    CHOIX([
      { t: "Tirer sur l'homme derrière la porte.", tag: "Tirer", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [
        N("Elle tire à travers le bois de la porte, deux fois, à hauteur de poitrine. L'homme tombe contre le battant, qui s'ouvre sous son poids."),
        D("eva", "neutre", "Je l'avais vu. Mais c'est bien."),
        EFFET("mort")
      ] },
      { t: "Prévenir la Direktorin, à voix basse.", tag: "Prévenir", effets: { traits: { lucidite: 1 } }, suite: [
        A("neutre", "Derrière la porte. À droite."),
        N("La Direktorin ne répond pas. Elle pousse la porte avec le pied et tire en même temps, une seule fois, sans viser, dans l'espace entre le battant et le mur. Le fusil tombe avant l'homme."),
        EFFET("mort"),
        D("eva", "neutre", "Merci. Vous le saviez depuis la vitre, comme moi. Vous avez attendu d'être sûre. Je retiens ça aussi.")
      ] },
      { t: "Ne rien faire. Voir ce qu'elle fait.", tag: "Observer", effets: { traits: { lucidite: 1 }, soupcons: 3 }, suite: [
        N("Adelheid ne dit rien. La Direktorin passe devant la porte comme si elle n'avait rien vu. Le fusil sort de l'ombre."), N("Elle saisit le canon de la main gauche, le détourne vers le plafond, et tire à bout portant avec la droite."),
        EFFET("mort"),
        N("Elle lâche le canon. Elle n'a pas regardé l'homme une seule fois."),
        D("eva", "neutre", "Vous vouliez voir si je l'avais vu. Maintenant vous savez. Ne le refaites pas."),
        P("Elle a compris que je testais. Elle ne m'en veut pas. Elle le note.")
      ] }
    ]),
    N("Au deuxième, la mitrailleuse. Quatre hommes et le capitaine. Ils ont entendu les coups de feu ; ils ont retourné la MG42 vers la porte de l'escalier."),
    N("La Direktorin s'arrête sur la dernière marche, hors de l'angle de la porte. Elle parle sans élever la voix."),
    D("eva", "neutre", "Capitaine Rehberg. Votre femme s'appelle Ilse. Elle habite Lübeck, rue de la Holsten, au troisième. Elle a reçu votre dernière lettre le 2 septembre."),
    D("eva", "neutre", "Vous pouvez mourir en tirant, ou sortir. Dans le premier cas, elle recevra une lettre de moi. Dans le second, une lettre de vous. Vous avez dix secondes pour choisir qui lui écrit."),
    N("Le silence derrière la porte. Puis la voix d'un homme, qui n'est pas celle du capitaine, et qui dit qu'il sort. Puis une deuxième. La mitrailleuse se tait avant d'avoir tiré."),
    P("Elle connaissait l'adresse. Le numéro de l'étage. La date d'une lettre. Elle n'est arrivée que depuis une heure."),
    N("Le capitaine sort le dernier. Il a gardé son pistolet à la main, le canon vers le sol. Il regarde la Direktorin, puis Adelheid, longtemps."),
    V("Le capitaine Rehberg", "Comment vous connaissez l'adresse de ma femme ?"),
    D("eva", "neutre", "Votre courrier passe par le portail, capitaine. Et le portail passe par moi. Lâchez votre arme."),
    N("Il ne la lâche pas. Son bras remonte, lentement. Pas vers la Direktorin. Vers Adelheid."),
    CHOIX([
      { t: "Tirer la première.", tag: "Tirer", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [
        N("Elle tire. Il tombe sur le palier, le pistolet sous lui."),
        EFFET("mort"),
        D("eva", "neutre", "Il visait la seule personne qui hésiterait à le tuer. C'était intelligent. Pas assez.")
      ] },
      { t: "Viser la Direktorin Achenhaus. Maintenant, pendant qu'elle regarde le capitaine.", tag: "La Direktorin", effets: {}, suite: [
        N("Le Luger quitte le capitaine et monte vers la nuque de la Direktorin. Elle ne se retourne pas."),
        EFFET("tir"),
        ECHEC("Le palier de la tour", ["Elle avait vu ton bras bouger dans la vitre, comme elle avait vu l'homme derrière la porte.", "Elle a tiré par-dessous son propre bras, sans se retourner. Le capitaine est mort une seconde après toi.", "Personne n'a jamais tué la Direktorin Achenhaus. Beaucoup ont essayé ; elle les a notés, puis elle les a enterrés."])
      ] },
      { t: "Ne pas bouger. Le laisser à la Direktorin.", tag: "La Direktorin tire", effets: { traits: { lucidite: 0.5 } }, suite: [
        N("Adelheid ne bouge pas. La Direktorin tire avant que le bras soit à mi-hauteur. Une balle, dans l'épaule. Le pistolet tombe. Le capitaine s'assoit contre le mur."),
        D("eva", "neutre", "Celui-là, je le garde vivant. Il connaît tous les noms de sa compagnie. Il me les dira avant ce soir."),
        P("Elle ne l'a pas tué. Elle a calculé qu'il lui serait plus utile blessé. Ce n'est pas de la clémence.")
      ] }
    ]),
    SORT("eva"),
    ALLER("c10r_prisonniers")
  ]);

  LC.scene("c10r_prisonniers", { acte: 41, lieu: "portail", nomLieu: "La plaine du portail, midi", tenue: "colonie", garde: "forte", presents: [] }, [
    N("À midi, trois cent quarante prisonniers sont à genoux dans l'herbe, en rangs de vingt, mains sur la nuque."), N("Les soldats de la colonne marchent entre les rangs. Ils ont retiré à chacun son brassard blanc et le lui ont noué autour du cou."),
    N("Un camion arrive de la ville, escorté par deux motos. On en descend une caisse de dossiers. Des chemises cartonnées, classées par lettre, avec des onglets de couleur."),
    ENTRE("eva", "neutre"), ENTRE("commissaire", "neutre"),
    D("commissaire", "neutre", "Les archives de l'Administration civile, Frau Direktorin. Trouvées intactes à l'usine électrique."), D("commissaire", "neutre", "L'Oberst Vahl avait fait enregistrer chaque ralliement, avec l'heure et l'unité. Pour son dossier à Berlin."),
    D("eva", "neutre", "Évidemment. Un homme d'ordre. Il voulait prouver à Berlin combien de soldats l'avaient suivi. Il a fait ma liste à ma place."),
    P("Vahl a tout consigné pour être cru. Chaque signature qui devait le sauver désigne maintenant un homme."),
    N("La Direktorin monte sur le marchepied du camion. Elle n'a pas de mégaphone. On l'entend jusqu'au dernier rang, parce que personne ne fait de bruit."),
    D("eva", "neutre", "Soldats. Je ne vous reproche pas d'avoir pensé que le Gouverneur se trompait. Il se trompait peut-être. Le Reich a toujours eu des officiers qui pensaient différemment, et le Reich s'en est servi."),
    D("eva", "neutre", "On discute une stratégie dans un bureau. On la conteste dans un rapport. On démissionne si l'on ne peut pas l'accepter. Je connais tous ces gestes-là. Je les respecte."),
    D("eva", "froide", "Vous avez tiré sur des hommes qui portaient le même uniforme que vous. Sur des camarades avec qui vous partagiez la soupe. Sur votre Gouverneur, pendant qu'il dormait."),
    D("eva", "froide", "En dix-huit, des Allemands ont fait la même chose à l'arrière, pendant que l'armée tenait encore. Vous l'avez appris à l'école."), D("eva", "froide", "Vous l'avez refait quand même, de l'autre côté d'un miroir. Ce n'est pas une opinion. C'est une maladie, et je n'ai pas le temps de la soigner."),
    N("Elle descend du marchepied. Le commissaire chargé des archives ouvre la première chemise. Il y en a trois autres comme lui dans la colonne, chacun avec son dossier ; aucun ne commande aux autres. Ils rendent compte à elle seule."),
    D("eva", "neutre", "Les officiers. Les sous-officiers qui ont rallié avant cinq heures. Ceux qui ont tiré dans le hall du Gouvernement. À part."),
    D("eva", "neutre", "Les autres ont suivi leur sergent, à midi, quand ils ont compris d'où venait le vent. Ils reconstruiront ce qu'ils ont détruit. Trières a besoin de bras. Je ne gaspille pas les bras."),
    N("Le tri dure deux heures. Le commissaire lit des noms, des heures, des numéros d'unité. Les hommes appelés se lèvent."), N("On les fait marcher jusqu'au mur de béton du bunker de gauche, en file. Il y en a quatre-vingt-trois."),
    ENTRE("kessler", "neutre"),
    N("Parmi eux, la Leutnant Kessler. Elle a un bras en écharpe et le brassard blanc noué au cou, comme les autres. En passant devant Adelheid, elle s'arrête. Un soldat la pousse ; elle ne bouge pas."),
    D("kessler", "neutre", "Vous étiez au Gouvernement, ce matin-là, Stein. Avec le Gouverneur. Vous aviez choisi avant tout le monde. Je vous ai crue avec nous, à cause du brassard."),
    CHOIX([
      { t: "Lui donner une cigarette. Ne rien dire.", tag: "Cigarette", effets: { traits: { empathie: 1 } }, suite: [
        N("Adelheid lui met une cigarette entre les lèvres et l'allume. Kessler tire dessus deux fois, la garde, et reprend sa place dans la file sans un mot."),
        D("eva", "neutre", "Vous fumez, Leutnant ?"),
        A("neutre", "Non, Frau Direktorin. Je les garde pour les autres."),
        D("eva", "neutre", "C'est noté.")
      ] },
      { t: "Plaider pour elle auprès de la Direktorin : Kessler n'a pas tiré sur le Gouverneur.", tag: "Plaider", effets: { soupcons: 6, alexandra: 2, traits: { empathie: 1 } }, suite: [
        A("neutre", "Frau Direktorin. La Leutnant Kessler était à l'usine, pas au Gouvernement. Elle n'a tiré sur personne de l'état-major. Elle a empêché ses hommes de fusiller des prisonniers radicaux, le deuxième soir."),
        D("eva", "neutre", "Vous plaidez. Bien. Continuez, c'est intéressant."),
        A("neutre", "Elle est plus utile vivante. Elle connaît l'Administration civile, les registres, les équipes de l'usine. Vous en aurez besoin pour reconstruire."),
        N("La Direktorin regarde Kessler. Puis Adelheid. Elle met longtemps à répondre."),
        D("eva", "neutre", "C'est le bon argument. Le seul que j'écoute. Mais elle portait le brassard à quatre heures du matin, Leutnant. Elle savait, avant. Le savoir-faire ne rachète pas le choix."),
        D("eva", "neutre", "Je vous remercie pour la plaidoirie. Elle m'a appris ce que vous pensiez de l'usine, des registres, et d'elle."),
        P("J'ai perdu. Et je lui ai donné quelque chose sur moi, en perdant.")
      ] },
      { t: "Lui répondre froidement : elle s'est trompée de camp.", tag: "Froide", effets: { colonie: 2, traits: { discipline: 1 }, alexandra: -1 }, suite: [
        A("neutre", "Vous vous êtes trompée sur le brassard, Leutnant. Et sur le camp."),
        D("kessler", "neutre", "Je sais. Je me trompe rarement deux fois."),
        N("Elle reprend sa place dans la file.")
      ] }
    ]),
    SORT("kessler"),
    ENTRE("alexandra", "neutre"),
    N("Alexandra est restée près du camion, avec Licht et les blessés. Elle regarde la file qui longe le mur. Elle ne détourne pas les yeux."),
    D("alexandra", "neutre", e => "Elle les fait tous tuer, " + appel(e) + " ?"),
    A("neutre", "Ceux du mur, oui. Les autres travailleront."),
    D("alexandra", "neutre", "Elle a choisi avec les papiers de Vahl. C'est lui qui a écrit leurs noms."),
    A("neutre", "Il les a écrits pour les protéger. Ça n'a pas d'importance, pour elle. Elle prend ce qui existe."),
    N("L'exécution commence à quatorze heures. Elle se fait par groupes de dix, à la mitrailleuse, contre le béton du bunker."), N("Ça dure quarante minutes. La Direktorin reste debout près du camion tout le temps, et ne regarde pas sa montre."),
    EFFET("mort"),
    SI(vivant, [
      ENTRE("licht", "triste"),
      N("À la troisième salve, Alexandra se met à trembler. Pas les mains : les épaules. Licht se place devant elle, entre elle et le mur. Il ne la touche pas. Il reste là, de dos, jusqu'à la fin."),
      EFFETS({ fn: rom("romLicht", 0.5) }),
      SORT("licht")
    ]),
    SORT("alexandra"), SORT("eva"), SORT("commissaire"),
    ALLER("c10r_vahl_pris")
  ]);

  LC.scene("c10r_vahl_pris", { acte: 41, lieu: "station-radio", nomLieu: "L'usine électrique, le soir", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Vahl est arrêté le soir même, à l'usine électrique. Il ne s'est pas caché. Il attendait dans le bureau de l'ingénieur en chef, assis, son manteau sur les genoux."), N("Quand les soldats sont entrés, il s'est levé et a demandé à qui il devait remettre son arme."),
    N("Il n'en avait pas. Il avait une serviette en cuir, pleine de papiers, et une liste dactylographiée : les noms de ses ingénieurs qui n'avaient pas pris les armes, avec, pour chacun, la tâche qu'il connaissait le mieux."),
    ENTRE("vahl", "neutre"), ENTRE("eva", "neutre"),
    D("vahl", "neutre", "Frau Direktorin. Ces gens n'ont pas combattu. Les turbines, le réseau, l'hôpital ne marchent pas sans eux. Je vous les remets. Faites-en ce que vous voudrez de moi, mais pas d'eux."),
    D("eva", "neutre", "Vous me faites une proposition, Oberst ?"),
    D("vahl", "neutre", "Je vous donne une information. Vous allez reconstruire. Vous aurez besoin de savoir qui sait faire quoi. Je vous fais gagner trois semaines."),
    D("eva", "neutre", "Vous me faites encore gagner du temps. Ce matin, votre registre m'a fait gagner trois jours d'interrogatoires. Je vous remercie pour les deux."),
    N("Vahl ne répond pas. Il range ses lunettes dans la poche de sa veste, avec soin, comme quelqu'un qui n'en aura plus l'usage."),
    D("eva", "neutre", "Vos ingénieurs resteront à leur poste. Ils sont utiles et ils n'ont pas tiré. Vous, vous serez fusillé après-demain, après les funérailles du Gouverneur. Je voudrais que vous y assistiez."),
    D("vahl", "neutre", "Par cruauté, ou pour l'exemple ?"),
    D("eva", "neutre", "Je ne vois pas la différence, Oberst. Vous si ?"),
    SORT("eva"),
    N("Les soldats l'emmènent. En passant devant Adelheid, il s'arrête, comme Kessler à midi."),
    D("vahl", "neutre", "Stein. La duchesse est en vie ?"),
    A("neutre", "Oui, Herr Oberst."),
    D("vahl", "neutre", "Alors au moins une chose a été faite correctement, cette semaine."),
    SORT("vahl"),
    ALLER("c10r_deuil")
  ]);
})();
