/* Chapitre XV — acte 79 : Germie. La forêt, la guérilla, les faux uniformes de la Colonie,
   et le Zahlmeister Heyn, payé en sous d'or de Romen. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, pays, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { ducLa, capLa, ludoLa } = LC.c14;
  const { K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;

  LC.scene("c15r_germie", { acte: 79, titre: "Germie", lieu: "foret-germie", nomLieu: "La forêt de Germie, le 3 août", tenue: "colonie", garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N("La route de Valcourt traverse quarante kilomètres de forêt. Des chênes, des hêtres, des sapins sur les crêtes, si serrés qu'en plein midi on roule avec les phares. La route est un chemin de terre, creusé par les chariots, avec de l'eau dans les ornières même en août."),
    N("Le premier jour, l'armée trouve neuf arbres abattus en travers de la route. Le deuxième, vingt-six. Chaque fois, il faut une heure aux pionniers de Karl pour dégager, et pendant cette heure, des flèches arrivent de la forêt. Pas beaucoup. Une toutes les deux minutes. D'un endroit différent à chaque fois."),
    N("Le troisième jour, les fosses. Des trous d'un mètre cinquante, creusés en travers de la route et recouverts de branchages et de terre. Au fond, des pieux taillés en pointe, enduits d'excréments. Le premier camion de la colonne passe à côté. Le deuxième, non. Un cheval de l'escorte non plus."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "(étouffé par le masque) Ils ne cherchent pas à nous arrêter. Ils cherchent à nous ralentir et à nous énerver. Ça marche pour les deux. Les Caldenais ont pendu trois charbonniers hier soir, sans jugement, parce qu'ils avaient des haches. Peut-être que c'étaient des charbonniers."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", e => "Mes hommes veulent brûler la forêt. Toute. Ils disent que la Colonie l'aurait déjà fait. " + Appel(e) + ", la Colonie l'aurait fait ?"),
    CHOIX([
      { t: "Brûler les lisières, sur cent mètres de chaque côté de la route. Les villages de charbonniers avec.", tag: "Brûler", effets: { traits: { discipline: 0.5 }, fn: et(m(1), r(-1), e => { K(e).foret = "brule"; }) }, suite: [
        A("neutre", "On brûle les lisières. Cent mètres de chaque côté de la route. Les villages de charbonniers qui sont dans la bande, avec. On fait sortir les gens d'abord. Ceux qui ne sortent pas, tant pis."),
        EFFET("feuPrise"),
        N("En août, la forêt de Germie brûle bien. Trop bien. Le feu passe la bande des cent mètres le premier soir et file vers le nord-est avec le vent. Il brûle pendant six jours. On voit la fumée depuis Valcourt. Les flèches s'arrêtent. Il n'y a plus d'endroit d'où les tirer."),
        D("alexandra", "neutre", "Ferrand la voit, la fumée. Il sait qu'on arrive. Il sait aussi comment.")
      ] },
      { t: "Faire suivre la colonne par les cavaliers targaiens, dans la forêt, de chaque côté.", tag: "Les flancs", si: e => ["cavaliers", "copie", "pendu"].includes(K(e).targ), effets: { fn: et(r(2), e => { K(e).foret = "targaiens"; }) }, suite: [
        A("neutre", "Les cavaliers targaiens, dans la forêt, à deux cents mètres de la route, de chaque côté. Ils ont chassé dans des montagnes pires que ça. Tout ce qu'ils trouvent, ils le ramènent. Vivant, si possible."),
        N("Les Targaiens ramènent dix-neuf archers germiens en trois jours, la plupart vivants, attachés par le cou à la queue de leurs chevaux. Deux d'entre eux parlent, après une nuit avec les Targaiens. Ils donnent les noms des villages qui les cachent."),
        N("Les Caldenais regardent passer les Targaiens qu'ils combattaient il y a deux mois, et qui leur ramènent des Germiens. Personne ne dit rien. Personne ne sait plus très bien qui est l'ennemi de qui.")
      ] },
      { t: "Avancer en ordre serré, sans représailles. Ce sont des flèches, pas des obus.", tag: "Serrer les rangs", effets: { fn: et(r(1), m(-1), e => { K(e).foret = "serre"; }) }, suite: [
        A("neutre", "On ne brûle rien. On avance en colonne serrée, avec les boucliers sur les flancs, et on dégage les arbres plus vite. Des flèches, ça tue un homme toutes les deux heures. Une forêt en feu, ça brûle trois villages qui nous auraient vendu du grain dans un mois."),
        N("L'armée met six jours à traverser la forêt au lieu de quatre. Elle perd quatre-vingt-dix hommes, un par un, à la flèche, au pieu, à la fosse. Le sixième jour, à la sortie de la forêt, un vieux charbonnier attend au bord de la route avec un panier de pommes. Il le tend à Alexandra. Il ne dit rien."),
        EFFETS({ fn: perteA(90) })
      ] }
    ]),
    SORT("karl"),
    N("Le soir du 7 août, à la lisière, un message arrive du camp des Ostrellois, à trois kilomètres en arrière. Puis, une heure plus tard, plus rien. Le message disait : « Une patrouille de la Colonie est arrivée. Elle nous demande de déplacer le camp vers la clairière de l'étang, pour faire place à l'artillerie. »"),
    N("Il n'y avait pas de patrouille de la Colonie à l'arrière. Il n'y avait pas d'artillerie à déplacer."),
    ALLER("c15r_etang")
  ]);

  LC.scene("c15r_etang", { acte: 79, titre: "Les Faux Gris", lieu: "foret-germie", nomLieu: "La clairière de l'étang, l'aube du 8 août", tenue: "colonie", garde: "faible", presents: [], masque: true }, [
    N("Adelheid arrive à la clairière de l'étang à cinq heures du matin, avec le char de tête, une section de la colonne et Alexandra. Il y a du brouillard sur l'eau. Il y a des tentes, renversées. Il y a des corps."),
    N("Trois cent quarante Ostrellois. Ils ont déplacé le camp comme on le leur demandait, au crépuscule, en colonne, sans armes, parce que la patrouille de la Colonie leur avait dit de laisser les armes sur les chariots, pour aller plus vite. On les a attaqués dans la clairière, pendant qu'ils montaient les tentes. Des Germiens, des centaines, sortis de la forêt de trois côtés."),
    N("Il y a des survivants. Une trentaine. Un sergent ostrellois, le bras cassé, assis contre une roue de chariot, explique à Alexandra ce qu'il a vu. Il parle lentement, comme quelqu'un qui a déjà raconté la même chose plusieurs fois dans sa tête."),
    ENTRE("alexandra", "neutre"),
    V("Le sergent ostrellois", "Ils étaient gris. Des tuniques grises, des casques ronds, gris, avec le rebord. Des fusils à l'épaule. Douze. Ils parlaient votre langue, la langue allemande, ou quelque chose qui y ressemblait. Leur chef avait une carte. Il nous a montré la clairière sur la carte. Il avait une montre."),
    N("Karl ramasse quelque chose dans l'herbe. Un casque. Il le tourne dans ses mains. Il le tend à Adelheid."),
    N("C'est du cuivre battu, peint en gris, avec de la peinture qui s'écaille déjà. La forme est presque juste. Le rebord est trop large. À l'intérieur, pas de coiffe en cuir : une calotte de feutre cousue. Et, collée sur le côté, l'aigle de la Colonie. Une vraie. En métal. Découpée sur un vrai casque."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "(étouffé par le masque) Le casque est faux. L'aigle est vraie. Les décalcomanies ne s'achètent pas, Hauptmann. On les colle à l'intendance. Et les vrais casques qui nous manquent, ce sont ceux des morts du Loup et de Haut-Targ, qui devaient être rendus au magasin."),
    D("karl", "neutre", "Quelqu'un leur a vendu nos morts."),
    N("Il y a un silence. Alexandra regarde le casque. Puis le sergent ostrellois. Puis Adelheid, à travers les verres de son masque."),
    D("alexandra", "neutre", "(étouffé par le masque) Ils ne pouvaient pas tromper vos hommes. Vos hommes se connaissent tous. Ils ont trompé les miens, qui ne vous connaissent pas, qui ne vous regardent jamais en face, qui ont peur de vous. Ils se sont servis de leur peur."),
    D("alexandra", "neutre", "Ça marchera encore. Ce soir, ou demain. Ils ont d'autres casques."),
    SORT("karl"), SORT("alexandra"),
    ALLER("c15r_faux_gris")
  ]);

  LC.scene("c15r_faux_gris", { acte: 79, lieu: "camp-nuit", nomLieu: "Le camp de l'état-major, la nuit du 10 août", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true, masque: true }, [
    N(e => "La nuit du 10 août, à une heure, la sentinelle du camp d'Alexandra, un garde de " + pays(e) + " de dix-huit ans, voit arriver une patrouille de la Colonie par le chemin de la forêt. Quatorze hommes. Gris. Casqués. Fusils à l'épaule. En colonne par deux, au pas. Le chef de patrouille porte une lampe électrique, qu'il allume et éteint en approchant, deux fois, comme on le fait pour se faire reconnaître."),
    N("La sentinelle appelle le chef de poste. Le chef de poste réveille l'officier de liaison allemand qui dort dans la tente à côté. L'officier de liaison réveille Adelheid, parce qu'elle a donné l'ordre de la réveiller pour toute patrouille qu'on n'attendait pas."),
    N("Adelheid sort de sa tente, le pistolet à la main, en bras de chemise. Elle a mis son masque en sortant, sans y penser, comme tout le monde depuis Haut-Targ. À cinquante mètres, sur le chemin, la patrouille s'est arrêtée. Le chef de patrouille attend, la lampe éteinte. Derrière lui, dans le noir, la forêt."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra est sortie aussi. Elle se tient à trois pas derrière Adelheid, enveloppée dans son manteau, le masque sur le visage."),
    V("Le chef de patrouille", "Feldgendarmerie! Streife aus Trières! Wir haben Befehl für den Hauptmann Stein! Darf ich näherkommen?"),
    P("Feldgendarmerie, patrouille de Trières, ordre pour le Hauptmann Stein. L'accent est faux, mais pas de beaucoup. Il connaît mon nom. Il connaît mon grade, celui d'avril. Il fait trop noir pour voir les visages."),
    CHOIX([
      { t: "« Masques ! » Crier l'ordre de mettre les masques, et regarder.", tag: "Les masques", effets: { fn: e => { K(e).fauxGris = "masques"; } }, suite: [
        A("neutre", "Gasmasken auf! Alle! Sofort!"),
        N("Dans le camp, les Allemands de la colonne qui dormaient le masque à côté du paquetage le mettent en cinq secondes, par réflexe, comme ils le font depuis deux mois chaque fois qu'ils approchent des auxiliaires. On entend le bruit des boîtes cylindriques qu'on ouvre."),
        N("Sur le chemin, rien. Pas un bruit de boîte. Pas un geste vers la ceinture. Le chef de patrouille rallume sa lampe, la tourne vers lui pour se faire reconnaître, et fait un pas en avant : « Darf ich näherkommen? » Dans la lumière, son visage est nu. Ceux de derrière aussi."),
        A("neutre", "Feuer!"),
        EFFET("rafale"),
        EFFETS({ fn: m(2) })
      ] },
      { t: "Demander le mot de passe de la nuit.", tag: "Le mot de passe", effets: { fn: e => { K(e).fauxGris = "mot"; } }, suite: [
        A("neutre", "Parole!"),
        V("Le chef de patrouille", "Eisenwald!"),
        N("C'est le bon. Le mot de passe de la nuit du 10 août, distribué à seize heures à tous les officiers allemands de l'armée du nord. Le chef de patrouille fait un pas. Puis un autre. Derrière lui, la colonne se remet en marche, au pas."),
        N("Ils sont à trente mètres quand l'officier de liaison, à côté d'Adelheid, dit à voix basse : « Hauptmann. Ses bottes. » Les bottes du chef de patrouille sont lacées sur le côté. Aucune botte allemande n'est lacée sur le côté."),
        A("neutre", "Feuer!"),
        EFFET("rafale"),
        N("Ils ont eu dix secondes de trop. Deux des faux Gris ont eu le temps de lancer des pots à feu. L'un éclate devant la tente de l'état-major. L'autre roule jusqu'aux pieds d'Alexandra."),
        EFFET("explosion"),
        SI(e => e.traits.discipline >= 12, [
          N("Alexandra le repousse d'un coup de botte, sans réfléchir, comme on repousse une bûche qui roule hors du feu. Il éclate à six mètres. Elle a les mains qui tremblent après, pendant une heure. Elle ne les cache pas.")
        ], [
          N("Adelheid la jette à terre. Le pot éclate à trois mètres. Un clou traverse la manche du manteau d'Alexandra, sans la toucher. Un autre entre dans le mollet gauche d'Adelheid. Elle ne le sent qu'en se relevant."),
          EFFETS({ fn: e => { K(e).mollet = true; } })
        ]),
        EFFETS({ fn: et(perte(2), perteA(9)) })
      ] },
      { t: "Laisser Alexandra parler. Elle les regarde depuis tout à l'heure.", tag: "Alexandra", si: e => e.traits.lucidite >= 13, effets: { fn: e => { K(e).fauxGris = "alex"; } }, suite: [
        D("alexandra", "neutre", e => "(à voix très basse) " + Appel(e) + ". Il a allumé sa lampe deux fois. Vos patrouilles ne l'allument qu'une fois. Et il s'est arrêté à cinquante mètres. Vos hommes ne s'arrêtent jamais à cinquante mètres : ils viennent jusqu'à la sentinelle, ils sont chez eux partout. Ce sont des hommes qui ont peur d'entrer."),
        N("Adelheid ne répond pas. Elle lève la main. Les MG34 de la colonne, qui sont en batterie à l'entrée du camp depuis la clairière de l'étang, pivotent en silence."),
        A("neutre", "Feuer!"),
        EFFET("rafale"),
        EFFETS({ fn: et(m(1), r(2)), alexandra: 1 })
      ] }
    ], { minuteur: 10 }),
    N("Quand le jour se lève, il y a onze faux Gris morts sur le chemin, et trois blessés. Dans la forêt, derrière eux, des traces : des centaines d'hommes qui attendaient, et qui sont repartis en courant au premier coup de feu."),
    N("Les trois blessés parlent. L'un d'eux parle beaucoup. Il est de Valcourt. Il a été choisi parce qu'il avait servi six mois comme palefrenier chez un officier allemand, à Trières, et qu'il connaissait quelques mots. Il dit que les casques viennent d'un marchand de ferraille de la frontière. Il dit que le mot de passe vient d'un officier allemand. Il ne sait pas lequel. Il sait qu'il est payé en or de Romen, et que c'est un homme qui compte."),
    SI(e => K(e).fauxGris !== "mot", [N("Il donne aussi le mot de passe de la nuit. C'est le bon. Il l'avait appris par cœur pour le cas où on le lui demanderait.")]),
    SORT("alexandra"),
    ALLER("c15r_heyn")
  ]);

  LC.scene("c15r_heyn", { acte: 79, titre: "Le Zahlmeister", lieu: "camp-nuit", nomLieu: "La tente de l'intendance, le 11 août", tenue: "colonie", garde: "faible", presents: [], masque: true }, [
    N("Un homme qui compte. Dans l'armée du nord, il y a quatre officiers allemands qui reçoivent le mot de passe et qui ont accès au magasin où l'on range les casques des morts. Karl en élimine deux en une heure. Le troisième était à l'hôpital de Vermillon la semaine du 1er août, avec une jambe cassée."),
    N("Le quatrième est le Zahlmeister Heyn. Le payeur de la Kampfgruppe, détaché auprès de l'armée du nord pour la solde des officiers de liaison. Quarante-quatre ans, de Stettin. Une femme et trois enfants. Adelheid l'a croisé dix fois. Elle ne se souvient pas de son visage."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "(étouffé par le masque) On a fouillé ses caisses. Dans la caisse de la solde, il y a la solde. Dans le double fond de sa cantine, il y a ça."),
    N("Il ouvre un sac de cuir. Des pièces d'or. Petites, épaisses, avec un aigle à deux têtes : des sous d'or de Romen. Trois cent douze. Et un carnet, avec les mots de passe de juillet et d'août, recopiés à la main, et en face de chaque date, une petite croix."),
    ENTRE("zahlmeister", "neutre"),
    N("On le fait entrer, entre deux Feldgendarmen. Il a le visage gris, les yeux rouges. Il a enlevé son masque. On ne lui a pas dit de le remettre."),
    D("zahlmeister", "neutre", "Je voulais acheter une terre. C'est tout. Elle a dit qu'on distribuerait des terres à ceux qui se distingueraient. Je suis payeur, Hauptmann. Un payeur ne se distingue jamais. Il compte l'argent des autres. Personne ne m'aurait jamais donné une terre."),
    D("zahlmeister", "neutre", "Avec l'or de Romen, j'aurais acheté une terre à un noble ruiné, après la guerre, comme n'importe qui. Les Ostrellois… Je ne savais pas, pour les Ostrellois. On m'avait dit que c'était pour voler des chevaux."),
    P("Trois cent quarante Ostrellois dans une clairière. Pour voler des chevaux."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", e => "Stein. Karl m'a fait le rapport. Un Allemand qui vend ses camarades morts à l'ennemi, contre de l'or, pour s'acheter une terre qu'on lui aurait peut-être donnée. Vous avez la compétence d'un conseil de guerre de campagne. Je vous la confirme. Décidez. Je veux savoir comment, pas seulement quoi."),
    CHOIX([
      { t: "Le faire fusiller à midi, devant les régiments ostrellois, au bord de la clairière de l'étang.", tag: "Devant eux", effets: { fn: et(m(2), r(2), mort("heynMort", "Le Zahlmeister Heyn"), e => { K(e).heyn = "ostrellois"; }) }, suite: [
        A("neutre", "À midi, au bord de la clairière de l'étang. Devant les Ostrellois. Peloton de la colonne. Je lirai la sentence moi-même, en allemand et dans la langue d'ici."),
        N("À midi, deux mille Ostrellois sont rangés autour de la clairière. On attache Heyn à un hêtre. Adelheid lit la sentence. Elle la lit deux fois, une fois dans chaque langue. Au moment où elle dit « trahison envers ses camarades », un murmure passe dans les rangs ostrellois."),
        EFFET("rafale"), EFFET("mort"),
        N("Les Ostrellois ne crient pas. Ils regardent. Le soir, le sergent au bras cassé vient voir Adelheid. Il ne dit rien. Il lui serre la main, avec sa main valide, la gauche, maladroitement."),
        V("La Direktorin Achenhaus", "Devant les auxiliaires. Bien. Ils savent maintenant que la Colonie fusille aussi les siens. C'est la seule leçon qui les rassure.")
      ] },
      { t: "Le faire fusiller à l'aube, entre Allemands, sans témoins.", tag: "Entre Allemands", effets: { fn: et(m(1), mort("heynMort", "Le Zahlmeister Heyn"), e => { K(e).heyn = "allemands"; }) }, suite: [
        A("neutre", "À l'aube, derrière le parc des camions. Peloton de la colonne. Aucun auxiliaire. On écrira à sa femme qu'il est tombé dans la forêt de Germie."),
        EFFET("rafale"),
        V("La Direktorin Achenhaus", "Vous protégez sa femme. Je le note. Les Ostrellois sauront quand même, ils savent tout. Ils sauront aussi que vous l'avez caché.")
      ] },
      { t: "Le renvoyer à Trières, devant la Direktorin.", tag: "À Trières", effets: { fn: et(m(-1), e => { K(e).heyn = "trieres"; }) }, suite: [
        A("neutre", "Il sera conduit à Trières sous escorte, avec le sac et le carnet. Ce n'est pas à moi de fusiller un officier allemand."),
        V("La Direktorin Achenhaus", "C'était à vous. Je vous l'ai confirmé. Bien. Envoyez-le."),
        N("Heyn est fusillé à Trières le 19 août, dans la cour du Gouvernement. Les Ostrellois ne le savent qu'en septembre."),
        EFFETS({ fn: mort("heynMort", "Le Zahlmeister Heyn") })
      ] }
    ]),
    SORT("zahlmeister"), SORT("karl"),
    N("Le carnet de Heyn a une dernière page. Il n'y a pas de mot de passe dessus. Seulement un nom, écrit en petit, sans date, et souligné deux fois : « Gaspard de Moreuil, Valcourt. »"),
    P("Un nom à Valcourt. Quelqu'un, de l'autre côté, qui parle à Romen et à un payeur allemand. Quelqu'un qui joue avec les deux."),
    ALLER("c15r_valcourt")
  ]);
})();
