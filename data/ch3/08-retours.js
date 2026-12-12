/* Chapitre III — la reprise des leçons, la maison du verrier au village. */
(function () {
  const LC = window.LA_COLONIE;
  const { role, blessee } = LC.c3;

  LC.scene('c3_reprise', { acte: 12, lieu: 'etude', nomLieu: 'Salle d\'étude', garde: 'faible', presents: [] }, [
    P('Cent quarante et unième jour. Le Duc lève le congé forcé.'),
    N('La salle d\'étude n\'a pas changé. Quatre murs gris, la haute fenêtre, le tableau, une table, une chaise.'),
    N('Si. Une chose a changé. Sur l\'étagère vide, quelqu\'un a posé une licorne de bois, celle à la corne cassée.'),
    P('Elle l\'a remise là. Pendant mon absence. Pour que je la trouve.'),
    CHOIX([
      { t: 'La laisser à sa place.', tag: 'Concession', effets: { alexandra: 3, traits: { empathie: 1 } }, suite: [
        N('Elle ne la touche pas. Elle la regarde, une seconde, et se tourne vers le tableau.'),
        P('Une licorne sur une étagère. Une seule. Ça ne distraira personne. Sauf moi.')
      ] },
      { t: 'La ranger dans un tiroir de la table.', tag: 'Règle', effets: { traits: { discipline: 1 } }, suite: [
        N('Elle prend la licorne et la range dans le tiroir de la table. Pas à la poubelle. Dans le tiroir.'),
        P('Elle la cherchera. Elle saura où elle est. Elle saura que je l\'ai gardée.')
      ] }
    ]),
    N('La porte s\'ouvre. Alexandra entre, et s\'arrête.'),
    ENTRE('alexandra', 'neutre'),
    N('Elle a grandi. Pas beaucoup : deux doigts, peut-être. Mais elle se tient autrement. Elle ne cherche plus ses mains. Elle salue avant qu\'on le lui demande, la nuque droite, les yeux levés jusqu\'à la fin.'),
    D('alexandra', 'neutre', 'Bonjour, mademoiselle Stein. Je suis prête.'),
    SI(blessee, [
      N('La craie dans la main droite. Adelheid écrit plus lentement qu\'avant. Les lettres sont moins droites.'),
      D('alexandra', 'neutre', 'Je peux écrire au tableau, si vous voulez. Vous dictez, j\'écris.'),
      CHOIX([
        { t: 'Lui donner la craie.', tag: 'Confiance', effets: { alexandra: 3, traits: { discipline: 1 } }, suite: [
          N('Elle lui tend la craie. L\'enfant monte sur la chaise pour atteindre le haut du tableau.'),
          A('neutre', 'Der Krieg. Die Grenze. Das Bündnis.'),
          D('alexandra', 'neutre', 'Ça veut dire quoi ?'),
          A('neutre', 'La guerre. La frontière. L\'alliance. Écrivez sans demander. Vous demanderez après.'),
          N('Elle écrit. Ses lettres sont plus droites que celles de sa préceptrice.')
        ] },
        { t: '« Non. C\'est à vous d\'apprendre, pas d\'enseigner. »', tag: 'Fierté', effets: { traits: { discipline: 1 }, alexandra: -1 }, suite: [
          A('neutre', 'Non. Vous êtes ici pour apprendre, pas pour enseigner. Asseyez-vous.'),
          N('Elle écrit. Lentement. L\'enfant regarde chaque lettre se former, de travers, et ne dit rien.')
        ] }
      ])
    ], [
      N('La craie crisse sur l\'ardoise. Der Krieg. Die Grenze. Das Bündnis.'),
      D('alexandra', 'neutre', 'La guerre. La frontière. L\'alliance.'),
      A('surprise', '…Qui vous a appris ça ?'),
      D('alexandra', 'joie', 'Personne. J\'ai trouvé vos cahiers dans votre chambre, quand vous dormiez. Je les ai lus.'),
      P('Elle lit mes cahiers. Mes cahiers de cours, pas les autres. J\'espère.')
    ]),
    A('neutre', 'Aujourd\'hui, la rhétorique. L\'art de faire changer d\'avis quelqu\'un qui ne veut pas.'),
    D('alexandra', 'joie', 'Comme Maman ?'),
    A('neutre', 'Comme votre mère. Ou comme un roi.'),
    SORT('alexandra'),
    ALLER('c3_rhetorique')
  ]);

  LC.scene('c3_village', { acte: 12, lieu: 'village', nomLieu: 'Le bourg, sous le château', garde: 'faible', presents: [] }, [
    N('Un jour de marché, la préceptrice descend au bourg. Une étrangère qui achète du fil et de l\'encre, rien de plus.'),
    N('Au bout de la rue des tanneurs, une maison neuve. Une enseigne de bois peinte : un carreau de verre et un oiseau.'),
    P('Il n\'a même pas pris la peine de changer d\'oiseau.'),
    ENTRE('agent', 'neutre'),
    N('À l\'intérieur, l\'odeur du sable chaud et du plomb. Un four. Un apprenti du village qui souffle une bulle de verre au bout d\'une canne, les joues gonflées.'),
    D('agent', 'neutre', 'Mademoiselle Stein. Vous venez pour une commande ?'),
    N('Il renvoie l\'apprenti chercher du bois. La porte se referme.'),
    SI(e => role(e) === 'allie', [
      D('agent', 'neutre', 'Trois hommes à moi, maintenant. Le charretier qui monte au château chaque mardi. Le sacristain. Et une des lavandières de la Duchesse.'),
      D('agent', 'neutre', 'Tout ce qui sort du château en tissu ou en papier passe sous les yeux de quelqu\'un qui me doit de l\'argent.'),
      P('Un réseau. En six mois. Avec du verre et de l\'or.')
    ]),
    SI(e => role(e) === 'evaluateur', [
      D('agent', 'neutre', 'J\'ai deux hommes au bourg. Le charretier, le sacristain. Ce n\'est pas grand-chose. Mais votre lavandière de la Duchesse me serait utile, si vous en connaissez une.'),
      P('Il veut mes gens. Pour ses notes.')
    ]),
    SI(e => role(e) === 'inquisiteur', [
      D('agent', 'froide', 'Le charretier qui monte chaque mardi me rapporte aussi ce que vous faites. Ne le prenez pas mal.'),
      P('Je le prends exactement comme il faut le prendre.', 'colere')
    ]),
    D('agent', 'neutre', 'Le Gouverneur veut savoir une chose. Si la Colonie demandait au Duc le passage par le col de Trières, pour des marchands, que répondrait-il ?'),
    P('Le col. Le passage. Ce qu\'on m\'avait interdit de révéler. Ils veulent maintenant l\'ouvrir. Officiellement.'),
    CHOIX([
      { t: '« Oui, s\'il croit que ça l\'aide contre Reyon. Pas avant. »', tag: 'Analyse', effets: { colonie: 4, drapeaux: { avisCol: 'reyon' } }, suite: [
        A('neutre', 'Oui, s\'il croit que ça l\'aide contre Reyon. Pas avant. Il faut que Reyon lui fasse peur d\'abord.'),
        D('agent', 'neutre', 'Reyon lui fait déjà peur.'),
        A('neutre', 'Pas encore assez.'),
        D('agent', 'sourireCruel', 'Ça peut s\'arranger.'),
        P('Ça peut s\'arranger. Il parle de brûler un village, ou de le laisser brûler. Comme Reyon à Malvau.'),
        P('J\'ai dit « pas encore assez ». C\'est moi qui ai ouvert la porte.', 'neutre')
      ] },
      { t: '« Non. Il ne fait confiance à personne. Laissez-moi le temps. »', tag: 'Temps', effets: { colonie: -1, drapeaux: { avisCol: 'attendre' } }, suite: [
        A('neutre', 'Non. Pas maintenant. Il ne fait confiance à personne, et surtout pas aux marchands des montagnes. Laissez-moi le temps de passer par sa fille.'),
        D('agent', 'mefiance', 'Combien de temps ?'),
        A('neutre', 'Des années.'),
        D('agent', 'neutre', 'Le Gouverneur n\'aime pas les années.'),
        A('neutre', 'Le Gouverneur a choisi une préceptrice. Pas un général.')
      ] },
      { t: '« Demandez-le-lui vous-même. Vous lui vendez bien ses fenêtres. »', tag: 'Ironie', effets: { colonie: 0, soupcons: -1 }, suite: [
        A('neutre', 'Demandez-le-lui vous-même. Vous lui vendez bien ses fenêtres.'),
        D('agent', 'rire', '…Vous êtes insupportable, Stein.'),
        D('agent', 'neutre', 'C\'est probablement pour ça que vous tenez encore.')
      ] }
    ]),
    N('L\'apprenti revient avec le bois. Le verrier remet ses lunettes, redevient voûté, doux.'),
    D('agent', 'neutre', 'Votre carreau sera prêt mardi, mademoiselle.'),
    SORT('agent'),
    N('Dehors, le marché. Des paysans, des poules, un montreur d\'ours. Et sur la place, deux hommes d\'armes aux couleurs de Reyon qui boivent sans payer.'),
    P('Ils sont partout, maintenant. Reyon aussi tisse son réseau.'),
    ALLER('c3_clovis')
  ]);
})();
