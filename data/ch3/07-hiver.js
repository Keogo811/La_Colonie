/* Chapitre III — l'hiver et le printemps : la neige, la lettre du frère, la leçon sur Reyon, la lettre de la Duchesse. */
(function () {
  const LC = window.LA_COLONIE;
  const { role, blessee } = LC.c3;

  LC.scene('c3_neige', { acte: 12, lieu: 'jardin', nomLieu: 'Jardin intérieur, première neige', garde: 'forte', presents: ['alexandra:joie', 'clovis:rire'] }, [
    P('Deux cent douzième jour. La neige.'),
    N('Elle est tombée dans la nuit, épaisse, silencieuse. Le jardin intérieur est blanc jusqu\'aux genoux. Le puits porte un chapeau de neige.'),
    N('Alexandra et Clovis sont dehors avant le petit déjeuner, en manteaux trop grands, les joues rouges.'),
    P('De la neige blanche.'),
    P('À Hambourg, la neige était grise avant de toucher le sol. On n\'avait pas le droit de la manger. On n\'avait pas le droit de jouer dedans plus d\'une heure.'),
    LIEU('souvenir:village-gris'),
    P('Mon frère avait fait un bonhomme, une fois. Il avait les mains noires le soir. Père l\'avait frotté à la brosse jusqu\'au sang, en pleurant, sans rien dire.'),
    LIEU('jardin'),
    EFFET('secousse'),
    N('Une boule de neige lui éclate sur l\'épaule.'),
    D('clovis', 'rire', 'TOUCHÉE ! La sorcière est touchée !'),
    D('alexandra', 'peur', 'CLOVIS ! Mademoiselle, pardon, il est idiot, il…'),
    CHOIX([
      { t: 'Ramasser de la neige. Viser. Ne pas rater.', tag: 'Jeu', effets: { alexandra: 5, rel: { duchesse: 1 }, traits: { empathie: 1 }, drapeaux: { neigeJeu: true } }, suite: [
        N('Elle se penche. Elle ramasse une poignée de neige de la main droite, la tasse en trois gestes.'),
        N('Clovis comprend une seconde trop tard. La boule le cueille en pleine poitrine. Il tombe à la renverse dans la neige, de stupéfaction plus que de force.'),
        D('clovis', 'rire', '…ELLE A TIRÉ !'),
        D('alexandra', 'rire', 'Mademoiselle Stein sait jouer !'),
        N('Dix minutes. Peut-être quinze. Elle ne rate pas une seule fois. Les enfants hurlent de rire. Sur la galerie, la Duchesse s\'est arrêtée pour regarder.'),
        P('Je ne rate pas une seule fois. On m\'a appris à lancer des grenades.'),
        P('Ce n\'est pas pour ça que je souris.', 'joie')
      ] },
      { t: 'Épousseter son épaule. « Clovis. Ta sœur et toi, à l\'intérieur. »', tag: 'Autorité', effets: { traits: { discipline: 1 }, alexandra: -1 }, suite: [
        A('neutre', 'Clovis. Ta sœur et toi, à l\'intérieur. Vous allez prendre froid.'),
        D('clovis', 'moue', 'Mais on vient de sortir !'),
        A('neutre', 'Et vous rentrez.'),
        N('Ils rentrent. Clovis traîne les pieds. Alexandra se retourne sur le seuil, regarde le jardin blanc, intact.'),
        P('La neige n\'est pas faite pour jouer. On me l\'a appris. Je le leur apprends.')
      ] },
      { t: 'Ne rien faire. Regarder tomber la neige.', tag: 'Contemplation', effets: { traits: { empathie: 1 } }, suite: [
        N('Elle ne répond pas. Elle lève les yeux. Les flocons lui tombent sur le visage, blancs, propres.'),
        N('Elle en attrape un sur le dos de la main. Il fond.'),
        D('alexandra', 'neutre', 'Mademoiselle ? Vous… vous pleurez ?'),
        A('neutre', 'C\'est la neige.'),
        P('C\'est la neige.')
      ] }
    ]),
    SORT('alexandra'), SORT('clovis'),
    ALLER('c3_lettre_frere')
  ]);

  LC.scene('c3_lettre_frere', { acte: 12, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Une lettre de son frère, au cœur de l\'hiver. Le cachet a été brisé et refait trois fois. Le Duc, le verrier, et quelqu\'un d\'autre, peut-être.'),
    EFFET('lettre'),
    N('Ma chère sœur,'),
    N('J\'ai été admis à l\'école des cadres de Trières. Je pars au printemps. Je verrai les montagnes, et peut-être, un jour, ta vallée.'),
    SI(e => role(e) === 'inquisiteur', [
      N('Père travaille toujours à la station de lavage. Il tousse un peu. Il dit que ce n\'est rien.'),
      P('Il tousse. La station de lavage, l\'eau froide, la cendre dans les poumons. Ce n\'est jamais rien.', 'triste')
    ], [
      N('Père va bien. La ferme a donné plus que prévu. On lui a donné une médaille du travail. Il l\'a mise dans un tiroir.'),
      P('Il l\'a mise dans un tiroir. C\'est tout lui.')
    ]),
    N('Ton frère qui t\'adore.'),
    EFFET('lettre-fin'),
    P('Les marges. Une fleur. Un oiseau. Et une tige brisée en deux : « contact présent ». Ils savent déjà que Vogel est là. Ils me le confirment.'),
    P('Et mon frère à Trières. Dans un an, dans deux, il sera ici. Dans la Colonie. Peut-être sous les ordres de quelqu\'un comme Vogel.'),
    CHOIX([
      { t: 'Lui répondre : « Ne viens pas. » Dans le texte, pas dans les marges.', tag: 'Protection', effets: { colonie: -3, famille: 2, soupcons: 1, drapeaux: { frereDissuade: true } }, suite: [
        N('Elle écrit, au milieu des formules polies : « Ne te presse pas de venir. La vallée n\'est pas ce que tu crois. Termine tes études. »'),
        P('Le QG lira. Le QG comprendra que je dissuade un futur cadre. Le QG le notera.'),
        P('Mon frère lira aussi. Il ne comprendra pas. Il viendra quand même. Mais j\'aurai essayé.')
      ] },
      { t: 'L\'encourager. « Je t\'attendrai. »', tag: 'Loyauté', effets: { colonie: 2, famille: 1 }, suite: [
        N('Elle écrit : « Je suis fière de toi. Je t\'attendrai. Apprends bien, la vallée aura besoin d\'hommes comme toi. »'),
        P('Le QG sera content. Mon frère sera heureux. Père mettra la lettre dans le tiroir, avec la médaille.')
      ] },
      { t: 'Demander dans les marges qu\'on soigne son père.', tag: 'Demande', si: e => role(e) === 'inquisiteur', effets: { colonie: -2, famille: 3, drapeaux: { demandePere: true } }, suite: [
        N('Dans les marges, une fleur, un cercle, et un signe qu\'elle n\'a jamais utilisé : une croix dans un carré. « Demande personnelle. »'),
        P('On ne fait pas de demande personnelle au QG. On le sait tous. Je viens de la faire.'),
        P('Vogel la verra passer. Il saura ce qui me tient.')
      ] }
    ]),
    ALLER('c3_lecon_reyon')
  ]);

  LC.scene('c3_lecon_reyon', { acte: 12, lieu: 'etude', nomLieu: 'Salle d\'étude, un matin de printemps', garde: 'faible', presents: ['alexandra:neutre'] }, [
    P('Deux cent soixante-dixième jour. Le printemps. Les fenêtres de l\'aile des appartements ont du verre, maintenant. Elles brillent quand on traverse la cour.'),
    N('Sur le tableau, la carte d\'Argoos. Mais aujourd\'hui, la craie trace autre chose : des noms, des dates, des flèches.'),
    A('neutre', 'Le royaume de Reyon. Votre suzerain. Racontez-moi ce que vous savez de lui.'),
    D('alexandra', 'neutre', 'Le roi s\'appelle Baudouin. Il a deux fils. Papa lui paie l\'impôt et lui envoie des chevaliers quand il fait la guerre.'),
    D('alexandra', 'neutre', 'Et il veut nous manger. Pas pour de vrai. Comme un ogre avec des papiers.'),
    P('Les mots de sa mère, il y a des mois. Elle les a gardés.'),
    CHOIX([
      { t: 'Lui apprendre l\'histoire de l\'incendie de Malvau. Ce qu\'elle en sait, vraiment.', tag: 'Vérité dangereuse', effets: { traits: { lucidite: 2 }, alexandra: 3, soupcons: 3, drapeaux: { alexandraSaitMalvau: true } }, suite: [
        A('neutre', 'L\'été dernier, des hommes ont brûlé Malvau. On a dit des brigands. Ils avaient tous les mêmes bottes. Le lendemain, une armée de Reyon était là pour « secourir » vos paysans.'),
        A('neutre', 'Qu\'en concluez-vous ?'),
        D('alexandra', 'neutre', '…Que c\'était pas des brigands.'),
        D('alexandra', 'colere', 'Que le roi a brûlé nos paysans pour pouvoir venir chez nous ! Et que Papa le sait, et qu\'il dit rien !'),
        A('neutre', 'Votre père ne dit rien parce qu\'il a cinq cents hommes, et le roi en a trente mille. Se taire, parfois, c\'est se battre.'),
        D('alexandra', 'determination', '…Quand je serai duchesse, je ne me tairai pas.'),
        P('Elle a dix ans dans quelques semaines. Elle vient de déclarer la guerre à un roi.'),
        P('Le Gouverneur serait ravi. Le Duc serait terrifié. Moi… je l\'ai fait exprès. Je crois.')
      ] },
      { t: 'Lui apprendre la carte, les routes, les vassaux. Pas les crimes.', tag: 'Méthode', effets: { traits: { lucidite: 1, discipline: 1 } }, suite: [
        A('neutre', 'Reyon tient trois cols, deux fleuves et sept duchés vassaux. Vermillon est le plus petit et le plus haut. Pourquoi le roi tient-il à un si petit duché ?'),
        D('alexandra', 'neutre', '…Parce qu\'il est en haut ? On voit loin, d\'en haut.'),
        A('neutre', 'Et ?'),
        D('alexandra', 'neutre', 'Et… les montagnes. Votre pays est derrière. Celui qui tient Vermillon tient la porte des montagnes.'),
        A('neutre', 'Correct.'),
        P('Elle a compris que son duché est une porte. Elle comprendra un jour de quel côté je me tiens.')
      ] },
      { t: 'Lui demander ce qu\'elle ferait, elle, à la place de son père.', tag: 'Maïeutique', effets: { traits: { lucidite: 1, empathie: 1 }, alexandra: 2 }, suite: [
        A('neutre', 'Imaginez que vous êtes duchesse. Demain. Le roi exige votre main pour son fils cadet. Que faites-vous ?'),
        D('alexandra', 'neutre', '…Je dis non ?'),
        A('neutre', 'Il envoie trente mille hommes.'),
        D('alexandra', 'neutre', 'Alors… je dis oui. Et après je fais ce que je veux dans mon duché, parce que le fils cadet il est bête, Papa l\'a dit.'),
        N('Adelheid ne répond pas tout de suite.'),
        P('Elle vient d\'inventer seule ce que les chancelleries mettent des années à concevoir. Accepter, puis gouverner par-dessous.'),
        A('neutre', 'C\'est une réponse de reine, petite duchesse. Ne la répétez à personne.')
      ] }
    ]),
    SORT('alexandra'),
    ALLER('c3_herrel')
  ]);

  LC.scene('c3_interception', { acte: 12, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice, la nuit', garde: 'faible', nuit: true, presents: [] }, [
    SI(e => e.drapeaux.duchesseEnnemie || e.drapeaux.ecouteAlexandra || e.drapeaux.duchesseDenoncee, [
      N('Une nuit, le rideau est à moitié tiré, et ce n\'est pas elle qui l\'a fait.'),
      ENTRE('agent', 'neutre'),
      N('Le verrier pose une lettre sur la table. Le sceau est intact : un trèfle, les armes du cousin Ernald.'),
      D('agent', 'neutre', 'Votre Duchesse écrit à Reyon. Mon homme au relais de Trières a pris celle-ci dans la sacoche du messager.'),
      D('agent', 'neutre', 'Elle demande qu\'on lui trouve « quelqu\'un qui connaît les montagnes et ce qu\'il y a derrière ». Elle offre de l\'or. Beaucoup.'),
      P('Elle cherche un espion pour espionner l\'espionne. La Duchesse a appris vite.'),
      D('agent', 'froide', 'Je peux la brûler. Je peux la laisser partir. Ou je peux la réécrire, et c\'est notre homme qu\'on lui enverra.'),
      CHOIX([
        { t: 'La réécrire. Lui envoyer un agent de la Colonie déguisé en espion de Reyon.', tag: 'Manipulation', effets: { colonie: 6, soupcons: -4, drapeaux: { duchesseTrompee: true } }, suite: [
          A('neutre', 'Réécrivez-la. Qu\'elle obtienne ce qu\'elle demande. Un homme qui connaît les montagnes. Le nôtre.'),
          D('agent', 'sourireCruel', 'Il lui racontera que vous êtes une simple réfugiée. Que votre pays est une colonie de paysans. Elle dormira mieux.'),
          P('Elle dormira mieux. Elle paiera de l\'or pour qu\'on lui mente. Et elle croira l\'avoir obtenu contre moi.'),
          P('C\'est la chose la plus cruelle que j\'aie faite depuis la clairière. Et personne ne saignera.')
        ] },
        { t: 'La laisser partir. Qu\'elle cherche. Elle ne trouvera rien.', tag: 'Confiance', effets: { soupcons: 3, colonie: -2 }, suite: [
          A('neutre', 'Laissez-la partir. Reyon n\'a personne dans nos montagnes. Elle paiera pour rien.'),
          D('agent', 'mefiance', 'Vous êtes sûre ?'),
          A('neutre', 'Non.'),
          P('Je la laisse se battre avec ses armes. C\'est peut-être du respect. C\'est peut-être une erreur.')
        ] },
        { t: 'La brûler. Simplement.', tag: 'Silence', effets: { colonie: 2 }, suite: [
          N('Elle prend la lettre et la tend à la flamme. Le trèfle de cire coule sur la table.'),
          D('agent', 'neutre', 'Elle en écrira une autre.'),
          A('neutre', 'Et vous la brûlerez aussi.'),
          P('Une mère qui écrit dans le vide. Chaque lettre qui ne reçoit pas de réponse la rendra plus seule. Plus folle, aux yeux de son mari.')
        ] }
      ]),
      SORT('agent')
    ], [
      N('Le printemps passe. Le verrier pose son dernier carreau dans l\'aile des appartements. Il annonce qu\'il restera au village, « pour les commandes des seigneurs voisins ».'),
      P('Il reste. Bien sûr qu\'il reste.'),
      N('La Duchesse, elle, ne lui adresse plus la parole. Elle observe. Elle attend.')
    ]),
    ALLER('c3_preparation')
  ]);
})();
