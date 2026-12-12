/* Chapitre III — scènes 5 à 8 : les visites d'Alexandra, le déjeuner, le jeu, le film. */
(function () {
  const LC = window.LA_COLONIE;
  const { blessee } = LC.c3;
  const chocolat = e => e.drapeaux.gramophone || e.drapeaux.agentRole === 'allie';

  LC.scene('c3_visites', { acte: 11, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Privée de ses cours officiels, elle a droit à autre chose : la présence quotidienne d\'Alexandra.'),
    N('La petite duchesse frappe à sa porte chaque jour après le déjeuner. Puis elle cesse de frapper. Elle s\'assoit au bord du lit, ou sur la seule chaise, et elle parle.'),
    ENTRE('alexandra', 'joie'),
    D('alexandra', 'joie', 'Et la cuisinière a brûlé tout le ragoût, mademoiselle, tout ! Et un valet s\'est coincé la main dans la porte du cellier, il a crié comme un cochon !'),
    D('alexandra', 'rire', 'Et le faucon de Papa s\'est échappé. Il est sur la tour nord depuis deux jours. Il ne veut pas redescendre.'),
    D('alexandra', 'neutre', 'Vous voyez, mademoiselle Stein. Même nos oiseaux sont plus libres que vous.'),
    P('Elle me taquine. Elle n\'aurait jamais osé il y a trois mois.'),
    A('neutre', 'La discipline est la clé de toute liberté réelle, jeune duchesse.'),
    D('alexandra', 'rire', 'C\'est exactement ce que vous écrivez dans vos cahiers ! Mais Papa a dit que vous étiez en congé forcé. Alors je vous interdis de me donner des leçons.'),
    P('Quelle insolence. C\'est un signe : elle s\'habitue à ma présence.'),
    P('Essayons le manuel.'),
    CHOIX([
      { t: 'Chapitre II : la gestion du silence. Se taire dix minutes en l\'observant.', tag: 'Manuel', effets: { traits: { discipline: 0 } }, suite: [
        N('Adelheid ne dit plus rien. Elle la regarde. Une minute. Cinq. Dix.'),
        N('Alexandra finit par lever les yeux au ciel.'),
        D('alexandra', 'moue', 'Vous êtes en train de m\'ignorer ?'),
        A('neutre', 'C\'est une nouvelle technique éducative.'),
        D('alexandra', 'neutre', 'Vous le faisiez déjà. Ça n\'a rien de nouveau, mademoiselle Stein.'),
        P('Imperturbable. Mon silence fait partie de sa routine. Le chapitre II ne marche pas sur une enfant qui a été élevée par mon silence.')
      ] },
      { t: 'Chapitre III : la récompense différée. Un carré de chocolat contre une heure de calme.', tag: 'Manuel', si: chocolat, effets: { alexandra: 2 }, suite: [
        N('Elle pose un carré de chocolat sur la table.'),
        A('neutre', 'Si vous restez silencieuse pendant une heure, il est à vous.'),
        N('Alexandra éclate de rire. Elle prend le chocolat, le met dans sa bouche, et retourne s\'asseoir sans un mot.'),
        N('Ses yeux disent clairement : voilà, problème réglé.'),
        P('Le chapitre III ne prévoit pas qu\'on mange la récompense avant l\'épreuve.')
      ] },
      { t: 'Chapitre V : la menace subtile. Désobéir trois fois à sa tutrice porte malheur.', tag: 'Manuel', effets: { alexandra: 1 }, suite: [
        A('neutre', 'Savez-vous que dans mon pays, désobéir trois fois à sa tutrice porte malheur ?'),
        N('L\'enfant la fixe longuement. Puis elle chuchote, faussement terrifiée :'),
        D('alexandra', 'peur', 'Oh non, mademoiselle Stein… je crois que c\'est déjà la quatrième fois.'),
        SI(blessee, [N('Sa main bandée pulse légèrement. Adelheid la regarde. Épuisée.')]),
        P('À quoi bon.')
      ] }
    ]),
    N('Les jours passent ainsi. L\'enfant vient, parle, repart. La chambre nue se remplit de ses histoires.'),
    D('alexandra', 'neutre', 'Mademoiselle… Maman et Papa se disputent, le soir. À cause de vous.'),
    P('Le chapitre I : l\'oreille attentive. Le seul que je n\'ai pas encore essayé.'),
    CHOIX([
      { t: 'Écouter. Ne rien dire, la laisser parler.', tag: 'Écoute', effets: { alexandra: 4, colonie: 2, drapeaux: { ecouteAlexandra: true } }, suite: [
        N('Adelheid ne dit rien. Elle pose sa plume. Elle la regarde, et attend.'),
        D('alexandra', 'triste', 'Maman dit que vous me prenez. Qu\'avant j\'étais sa fille et que maintenant je suis votre élève.'),
        D('alexandra', 'triste', 'Papa dit qu\'elle exagère. Que je grandis. Après il dort dans son cabinet.'),
        D('alexandra', 'neutre', 'Et Maman a écrit à son cousin Ernald. Elle croit que je l\'ai pas vu. Elle lui demande s\'il connaît des gens à Reyon qui savent des choses sur les montagnes.'),
        P('La Duchesse enquête. Par Reyon.'),
        P('Le chapitre I marche. Il marche très bien. C\'est ça qui me dérange.')
      ] },
      { t: '« Ce ne sont pas vos affaires, ni les miennes. »', tag: 'Froideur', effets: { alexandra: -2, traits: { discipline: 1 } }, suite: [
        A('neutre', 'Les disputes de vos parents ne sont ni vos affaires ni les miennes, petite duchesse.'),
        D('alexandra', 'triste', '…Si. C\'est à cause de moi.'),
        A('neutre', 'Non. C\'est à cause de moi. Et je n\'en suis pas désolée.'),
        P('Elle me regarde comme si j\'avais dit une chose terrible. Puis comme si j\'avais dit une chose vraie.')
      ] },
      { t: '« Votre mère a raison d\'avoir peur. Elle vous aime. »', tag: 'Douceur', effets: { alexandra: 2, rel: { duchesse: 1 }, traits: { empathie: 1 } }, suite: [
        A('neutre', 'Votre mère a raison d\'avoir peur, petite duchesse. Une mère qui n\'a pas peur pour sa fille n\'est pas une mère.'),
        D('alexandra', 'surprise', 'Vous la défendez ?'),
        A('neutre', 'Je dis ce qui est.'),
        P('Que l\'enfant aime sa mère et moi en même temps. Deux attaches tiennent mieux qu\'une, et elle n\'aura pas à choisir. Pas encore.')
      ] }
    ]),
    SORT('alexandra'),
    ALLER('c3_faucon')
  ]);

  LC.scene('c3_dejeuner', { acte: 11, lieu: 'salle-a-manger', nomLieu: 'Salle à manger familiale', adel: false, garde: 'forte', presents: ['alexandra:neutre', 'clovis:moue', 'duchesse:mefiance', 'duc:neutre'] }, [
    N('Le repas de midi n\'a rien de spécial. Une soupe épaisse, un rôti, du pain chaud.'),
    D('clovis', 'moue', 'Beurk. Les navets.'),
    D('duchesse', 'neutre', 'Clovis, mange tes légumes.'),
    D('clovis', 'moue', 'Pourquoi Alexandra elle mange pas son gâteau ?'),
    D('duchesse', 'mefiance', 'Parce qu\'elle a toujours la tête ailleurs.'),
    N('Alexandra mange vite, sans lever les yeux. Elle sait déjà où elle va courir après.'),
    D('clovis', 'moue', 'Tu joues plus jamais avec moi. Avant on faisait des châteaux avec les coussins. Maintenant tu cours tout le temps voir la dame aux yeux violets.'),
    D('alexandra', 'colere', 'Tu es méchant, Clovis !'),
    D('clovis', 'moue', 'Mais c\'est vrai ! Ses yeux sont bizarres !'),
    D('duchesse', 'mefiance', 'Clovis a raison, pour une fois. Tu passes plus de temps avec ta préceptrice qu\'avec ta propre mère.'),
    D('duchesse', 'colere', 'Tu parles différemment. Tu te tiens plus droite. Tu réponds à tes parents avec des formules qui ne sont pas de ton âge.'),
    D('duc', 'neutre', 'Elle grandit. Qu\'est-ce qui te dérange ?'),
    D('duchesse', 'colere', 'Elle a neuf ans, Claude ! Hier soir, je l\'ai entendue parler dans son sommeil. « Taxonomie des peuples ». C\'est normal, ça ?'),
    SI(e => e.drapeaux.motHambourg, [
      D('duchesse', 'inquiet', 'Et sa préceptrice, sous le pavot, parlait d\'un « Hamb… ». J\'ai demandé aux marchands. Personne ne connaît ce mot.'),
      D('duc', 'mefiance', '…'),
      EFFETS({ soupcons: 2 })
    ]),
    D('duc', 'neutre', 'Donc tu veux reprendre les cours officiels, Sophie ?'),
    D('alexandra', 'peur', 'Non !'),
    D('duc', 'neutre', 'Alors pourquoi y vas-tu ?'),
    N('Alexandra ne sait pas quoi répondre. Parce qu\'avec elle, elle se sent importante. Parce qu\'elle l\'écoute vraiment. Parce que personne d\'autre ne la regarde comme si elle était capable de grandes choses.'),
    SI(e => e.jauges.alexandra >= 34,
      [D('alexandra', 'neutre', 'Parce que… elle a besoin de moi.')],
      [D('alexandra', 'neutre', 'Parce que… je sais pas. Parce que c\'est intéressant.')]),
    D('duchesse', 'triste', 'Ma chérie. C\'est à nous de prendre soin d\'elle, pas à toi. Tu n\'es qu\'une enfant.'),
    D('alexandra', 'colere', 'Je ne suis pas qu\'une enfant ! Je sais compter sans boulier, je connais tous les royaumes d\'Argoos, je…'),
    D('duchesse', 'colere', 'Tu entends, Claude ? Tu entends comme elle parle ?'),
    N('Alexandra pousse sa chaise et se lève.'),
    D('duchesse', 'colere', 'Où vas-tu ?'),
    D('alexandra', 'neutre', 'Voir mademoiselle Stein.'),
    ALLER('c3_jeu')
  ]);

  LC.scene('c3_jeu', { acte: 12, titre: 'Projection d\'une enfance corrompue', lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Alexandra entre sans frapper, comme si c\'était déjà sa chambre. Elle a le visage rouge.'),
    ENTRE('alexandra', 'colere'),
    P('Elle s\'est disputée avec sa mère. Elle a couru jusqu\'ici. Elle me choisit encore.'),
    P('Le projecteur est monté depuis hier, sous un drap. Le moment est mal choisi. Ou il est parfait.'),
    CHOIX([
      { t: '« Petite duchesse, voulez-vous jouer à un jeu ? »', tag: 'Phase deux', effets: { colonie: 2 }, suite: [
        A('neutre', 'Petite duchesse. Voulez-vous jouer à un jeu ?'),
        N('Alexandra cligne des yeux. Un jeu. Pas une leçon cachée. Un vrai jeu.'),
        D('alexandra', 'joie', 'Oui !')
      ] },
      { t: 'D\'abord la calmer. Lui demander ce qui s\'est passé.', tag: 'Écoute', effets: { alexandra: 2, rel: { duchesse: 0 } }, suite: [
        A('neutre', 'Asseyez-vous. Respirez. Que s\'est-il passé ?'),
        D('alexandra', 'colere', 'Maman dit que vous m\'influencez. Que je parle comme vous. Clovis dit que vos yeux sont bizarres.'),
        A('neutre', 'Vos parents ont peur de ce qu\'ils ne connaissent pas. C\'est normal.'),
        D('alexandra', 'triste', 'Moi je n\'ai pas peur de vous.'),
        A('neutre', 'Je sais. Voulez-vous jouer à un jeu ?'),
        D('alexandra', 'joie', '…Oui !')
      ] }
    ]),
    A('neutre', 'C\'est un divertissement de ma patrie. Les jeunes adultes l\'adorent.'),
    P('L\'appât du statut adulte. Il fonctionne toujours.'),
    CHOIX([
      { t: '« Mais cela doit rester un secret entre nous, jusqu\'à la fin de la partie. »', tag: 'Secret', effets: { alexandra: 3, colonie: 2, drapeaux: { secretFilm: true } }, suite: [
        A('neutre', 'Mais cela doit rester un secret entre nous. Nous ne pourrons le dire aux autres que quand la partie sera finie. Vous ne voulez pas arrêter le jeu en plein milieu, n\'est-ce pas ?'),
        D('alexandra', 'joie', 'Un secret… rien qu\'à nous ? Oh oui, mademoiselle Stein ! Je promets de ne rien dire !'),
        P('Le chantage affectif fonctionne. Elle s\'isole d\'elle-même de sa famille.')
      ] },
      { t: '« Vous pourrez le raconter à votre père, si vous voulez. »', tag: 'Transparence', effets: { soupcons: -3, colonie: -3, drapeaux: { filmPublic: true } }, suite: [
        A('neutre', 'Et vous pourrez le raconter à votre père, si vous voulez. Ce n\'est pas un secret.'),
        D('alexandra', 'surprise', 'Pour de vrai ?'),
        P('Un secret, c\'est une corde entre nous deux. C\'est aussi une corde que sa mère pourra tirer un jour.'),
        P('Le verrier ne va pas aimer. Il dira que je gâche la phase deux. Peut-être.')
      ] }
    ]),
    N('Elle va à la porte et tourne la clé dans la serrure. Le déclic résonne clairement.'),
    P('Un signal d\'isolement. L\'enfant l\'enregistrera sans y penser.'),
    N('Elle tire les rideaux, puis des draps par-dessus. La pièce plonge dans le noir complet.'),
    V('Alexandra', 'Mademoiselle Stein ? J\'ai un peu peur du noir… Mais c\'est pour le jeu, n\'est-ce pas ?'),
    N('Une petite main s\'accroche à sa robe.'),
    SORT('alexandra'),
    ALLER('c3_film')
  ]);

  LC.scene('c3_film', { acte: 12, lieu: 'film-noir', nomLieu: 'Chambre de la préceptrice, dans le noir', garde: 'faible', nuit: true, presents: [] }, [
    P('Quelle bobine ?'),
    P('Le verrier en a apporté trois. Deux sont étiquetées : « Le fondateur » et « La plaine ». La troisième n\'a pas d\'étiquette.'),
    CHOIX([
      { t: '« Le fondateur. » Ce que le Parti veut qu\'elle voie.', tag: 'Doctrine', effets: { colonie: 4, drapeaux: { film: 'fondateur' } }, suite: [] },
      { t: '« La plaine. » Des chevaux, de l\'herbe. Commencer doucement.', tag: 'Prudence', effets: { colonie: -2, alexandra: 2, drapeaux: { film: 'plaine' } }, suite: [] },
      { t: 'La bobine sans étiquette.', tag: 'Curiosité', effets: { drapeaux: { film: 'inconnue' } }, suite: [] }
    ]),
    A('neutre', 'Un, deux, trois… surprise.'),
    N('Elle tourne la manivelle.'),
    LIEU('film-plaine'),
    V('Alexandra', 'Oh ! Oh ! C\'est… c\'est de la vraie magie ! Comment la plaine est entrée dans le mur ?'),
    V('Alexandra', 'Mademoiselle Stein, vous êtes une sorcière !'),
    P('Sorcière. Le mot médiéval pour une technique qu\'on ne comprend pas. Il faut recadrer.'),
    A('neutre', 'Non, petite duchesse. Ce n\'est pas de la magie. C\'est de la haute science. Ma patrie maîtrise des arts que vous ne pourrez découvrir qu\'avec notre éducation.'),
    SI(e => e.drapeaux.film === 'plaine', [
      N('Des chevaux sauvages traversent la plaine, au galop. Un orage passe. Un poulain se relève dans l\'herbe, sur des pattes trop longues.'),
      V('Alexandra', 'Il tombe ! Il va tomber… non ! Il tient debout !'),
      N('Vingt minutes de chevaux, de vent, de ciel. Rien d\'autre.'),
      P('Pas un mot de doctrine. Seulement le monde, montré par nous. C\'est déjà beaucoup. C\'est peut-être le plus important.'),
      P('Le verrier dira que j\'ai perdu une séance. Il ne comprend pas qu\'on ne met pas le poison dans la première cuillère.'),
      LIEU('film-lune')
    ]),
    SI(e => e.drapeaux.film === 'fondateur', [
      N('La plaine nocturne s\'étend, balayée par le vent. Un enfant aux cheveux blancs apparaît, seul, nu, recroquevillé. Il pleure dans le froid.'),
      P('Premier message : la vulnérabilité de l\'individu face à l\'immensité du monde.'),
      V('Alexandra', 'Pauvre petit… il a perdu sa maman ?'),
      P('Oui. C\'est exactement ainsi que nous l\'avons tous vu, enfants du Reich. Le premier contact avec lui. Le père fondateur.', 'triste'),
      LIEU('film-noir'),
      N('L\'enfant se lève, titube dans l\'herbe, se met à courir. La lune s\'éclipse. L\'écran devient noir.'),
      P('Deuxième message : l\'obscurité comme le chaos. L\'absence d\'ordre.'),
      V('Alexandra', 'J\'aime pas… il fait noir, il est tout seul…'),
      LIEU('film-foret'),
      N('Quand l\'image revient, le garçon se tient devant une forêt immense. Des silhouettes d\'hommes surgissent. Ils l\'entourent.'),
      V('Alexandra', 'Ils vont… ils vont lui faire du mal, je le sais !'),
      LIEU('film-prison'),
      N('Les hommes l\'emmènent dans une prison de pierre. Au fond d\'une cellule humide, une fille. La même chevelure pâle. Le même regard perdu.'),
      P('Troisième message : la communauté de destin. On se reconnaît à ce qu\'on a en commun.'),
      V('Alexandra', 'Oh ! Il a trouvé une amie ! Tu vois, il sourit un peu…'),
      LIEU('film-fuite'),
      N('Les deux enfants unissent leurs mains. Ensemble, ils escaladent les murs, échappent aux gardes, courent jusqu\'à la plaine.'),
      LIEU('film-lune'),
      N('Ils s\'endorment sous la lune, paisible et protectrice.'),
      P('Quatrième message : la liberté par l\'union. La paix par l\'appartenance.')
    ]),
    SI(e => e.drapeaux.film === 'inconnue', [
      N('Une ville. Des rues pleines de monde, des tramways, des enseignes lumineuses. Puis le ciel devient blanc.'),
      EFFET('flash'),
      LIEU('film-noir'),
      N('Quand l\'image revient, il n\'y a plus de ville. Des carcasses de façades. Une flèche d\'église seule debout. Une file de gens gris devant un camion.'),
      P('Hambourg.', 'surprise'),
      P('Pourquoi ce film est-il dans la caisse ? Pour moi ? Pour me rappeler d\'où je viens ? Ou est-ce une erreur d\'un archiviste de Trières ?'),
      V('Alexandra', 'C\'est quoi, cette ville ? Pourquoi elle est cassée ?'),
      CHOIX([
        { t: '« C\'est la ville où je suis née. »', tag: 'Vérité', effets: { alexandra: 5, soupcons: 4, traits: { empathie: 2 }, drapeaux: { hambourgMontre: true } }, suite: [
          A('triste', 'C\'est la ville où je suis née.'),
          V('Alexandra', '…Qui l\'a cassée ?'),
          A('neutre', 'Des gens qui avaient peur de nous.'),
          N('Un long silence dans le noir. Puis une petite main qui cherche la sienne, la main abîmée, et qui la tient sans la serrer.'),
          V('Alexandra', 'Moi j\'ai pas peur de vous.')
        ] },
        { t: '« Une ville d\'un conte. Personne n\'y vit plus. »', tag: 'Mensonge', effets: { alexandra: 1 }, suite: [
          A('neutre', 'Une ville d\'un très vieux conte. Personne n\'y vit plus.'),
          V('Alexandra', 'C\'est triste, comme conte.'),
          A('neutre', 'Les meilleurs le sont.')
        ] },
        { t: 'Arrêter la manivelle. Rallumer.', tag: 'Fuite', effets: { alexandra: -1 }, suite: [
          N('Elle lâche la manivelle. L\'image se fige, tremble, s\'éteint.'),
          A('neutre', 'Mauvaise bobine. Une erreur.'),
          P('Une erreur. Je n\'arrive pas à décider de qui.')
        ] }
      ]),
      LIEU('film-lune')
    ]),
    N('La lumière s\'éteint. Le silence pèse dans la chambre close.'),
    LIEU('chambre'),
    N('Elle retire les draps. Le jour gris revient.'),
    ENTRE('alexandra', 'larmes'),
    SI(e => e.drapeaux.film === 'fondateur', [
      D('alexandra', 'larmes', 'C\'était… c\'était si triste au début. J\'avais peur qu\'il meure tout seul…'),
      A('neutre', 'Avez-vous compris ce que montre ce conte ?'),
      SI(e => e.traits.empathie >= 12.5, [
        D('alexandra', 'larmes', 'Oui ! Qu\'on ne doit jamais laisser les enfants seuls dans le noir… Et que si on trouve quelqu\'un comme nous, alors on peut être fort ensemble.'),
        D('alexandra', 'determination', 'Si j\'avais été là, je l\'aurais pris par la main, moi aussi. Je l\'aurais protégé.'),
        P('Neuf ans. Fragile. Déjà pleine d\'une compassion qu\'on ne lui a pas apprise.'),
        P('C\'est pour ça que je dois l\'endurcir. Les doux meurent les premiers.')
      ]),
      SI(e => e.traits.empathie < 12.5 && e.traits.lucidite >= 5.5, [
        D('alexandra', 'neutre', 'Oui. Mais… pourquoi les hommes de la forêt l\'ont mis en prison ? Il n\'avait rien fait.'),
        D('alexandra', 'neutre', 'Et qui a fait le film ? Quelqu\'un était là, avec la boîte, et il a filmé le petit garçon qui pleurait au lieu de l\'aider ?'),
        P('…', 'surprise'),
        P('Personne ne m\'a jamais posé cette question. Je ne me la suis jamais posée.'),
        CHOIX([
          { t: '« C\'est une reconstitution. Des acteurs. »', tag: 'Explication', effets: { traits: { lucidite: 1 } }, suite: [
            A('neutre', 'C\'est une reconstitution. Des acteurs qui rejouent ce qui s\'est passé.'),
            D('alexandra', 'neutre', 'Alors c\'est un mensonge qui dit la vérité ?'),
            A('neutre', 'C\'est exactement ça. Retenez-le.')
          ] },
          { t: '« Bonne question. Gardez-la pour vous. »', tag: 'Avertissement', effets: { traits: { lucidite: 1, discipline: 1 } }, suite: [
            A('neutre', 'Bonne question, petite duchesse. Gardez-la pour vous. Toujours.'),
            D('alexandra', 'neutre', '…Pourquoi ?'),
            A('neutre', 'Parce que certaines personnes n\'aiment pas qu\'on regarde derrière la boîte.')
          ] }
        ])
      ]),
      SI(e => e.traits.empathie < 12.5 && e.traits.lucidite < 5.5, [
        D('alexandra', 'neutre', 'Oui. Qu\'il faut obéir à ses amis, et rester ensemble. Comme les soldats de Papa.'),
        P('Elle a retenu l\'ordre. Pas la tendresse. Le Parti serait content.'),
        P('Moi, je ne sais pas.')
      ]),
      A('neutre', 'C\'est une bonne réponse, petite duchesse. Retenez-la.'),
      EFFETS({ colonie: 3, drapeaux: { filmFondateurVu: true } })
    ], [
      D('alexandra', 'joie', 'Encore ! Encore une histoire !'),
      A('neutre', 'Demain.')
    ]),
    SI(e => e.drapeaux.filmPublic, [
      N('Le soir même, Alexandra raconte tout à son père : la boîte, la lumière, les images qui bougent sur le mur.'),
      N('Le lendemain, le Duc demande à voir la boîte.'),
      EFFETS({ soupcons: 5, rel: { duc: 1 }, drapeaux: { ducAVuProjecteur: true } }),
      P('Il est fasciné et il a peur. Les deux à la fois. Comme sa fille.')
    ]),
    A('neutre', 'À présent, petite duchesse… la deuxième histoire. Demain.'),
    SORT('alexandra'),
    ALLER('c3_cauchemar')
  ]);
})();
