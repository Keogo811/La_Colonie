/* Chapitre II — scènes 17 à 23 : la tente, le général de Reyon, le retour, Alexandra, le rapport, la réponse. */
(function () {
  const LC = window.LA_COLONIE;
  const blessee = e => e.drapeaux.blessure === 'mutilee' || e.drapeaux.blessure === 'grave';
  const aMenti = e => !(e.drapeaux.veriteDuc || e.drapeaux.lettreDonnee || e.drapeaux.revirement || e.drapeaux.refusSenechal || e.drapeaux.fuite);

  LC.scene('c2_tente', { acte: 10, titre: 'L\'épreuve du souverain', lieu: 'tente-duc', nomLieu: 'La tente du Duc, au matin', garde: 'forte', presents: ['duc_armure:fatigue'] }, [
    N('Le lendemain matin, elle se réveille dans la tente du Duc.'),
    P('Victime d\'une attaque sous sa protection. J\'ai droit à cette marque de sollicitude. Ou de surveillance renforcée.'),
    SI(blessee, [
      N('Sa main gauche, emmitouflée de bandages grossiers, élance à chaque battement de cœur.'),
      P('La douleur est forte. On nous a appris à la subir. À s\'en servir, même : l\'adrénaline garde l\'esprit clair.'),
      SI(e => e.drapeaux.rubanGarrot, [P('Le ruban rose est toujours là, sous les bandages. Plus rose du tout.')])
    ], [
      N('Son bras entaillé la lance un peu. Rien de plus.')
    ]),
    SI(aMenti, [
      D('duc_armure', 'neutre', 'Savez-vous ce que le sénéchal voulait vous dire ?'),
      CHOIX([
        { t: '« Non, Monseigneur. Nous n\'avons pas eu le temps de parler. »', tag: 'Mensonge', effets: e => e.drapeaux.lotharFoudre || e.drapeaux.lotharParle ? { soupcons: 4 } : {}, suite: [
          A('neutre', 'Non, Monseigneur. Ils ont surgi avant qu\'il ait pu dire un mot.'),
          N('Il hoche la tête. Ses yeux restent scrutateurs.'),
          P('Le mensonge coule de mes lèvres. Comme de l\'eau.')
        ] },
        { t: '« Il voulait que je vous tue. Je n\'ai pas osé vous le dire devant vos chevaliers. »', tag: 'Vérité tardive', effets: { rel: { duc: 2 }, soupcons: 3, drapeaux: { veriteDuc: true } }, suite: [
          A('neutre', 'Il voulait que je vous tue, Monseigneur. Je ne pouvais pas le dire hier, devant vos chevaliers. Il disait que certains étaient avec lui.'),
          N('Le Duc s\'immobilise, une sangle à moitié serrée.'),
          D('duc_armure', 'colereFroide', '…Lesquels ?'),
          SI(e => e.drapeaux.observeSenechal,
            [A('neutre', 'Trois. Ceux qui détournaient les yeux à Malvau quand il les regardait. Je peux vous les montrer.'), EFFETS({ rel: { duc: 1 }, drapeaux: { traitresDesignes: true } })],
            [A('neutre', 'Je ne sais pas. Il ne les a pas nommés.')]),
          D('duc_armure', 'neutre', 'Vous auriez dû me le dire hier.'),
          A('neutre', 'Hier, j\'aurais été morte avant la fin de ma phrase.')
        ] }
      ])
    ]),
    N('Le Duc s\'est penché au-dessus d\'elle pour inspecter son bras. C\'est le moment que choisit la tenture pour s\'écarter.'),
    ENTRE('capitaine', 'surprise'),
    N('Le capitaine entre sans prévenir. Ses yeux balaient la scène : la préceptrice assise sur la paillasse, les bandages défaits, le Duc courbé au-dessus d\'elle.'),
    D('capitaine', 'surprise', '… Oh.'),
    D('duc_armure', 'surprise', 'Ce n\'est pas ce que vous…'),
    D('capitaine', 'rire', 'Pardon, Monseigneur ! Je… je repasserai plus tard !'),
    SORT('capitaine'),
    N('Il disparaît aussi vite qu\'il est venu, la tenture claquant derrière lui.'),
    N('Un silence gêné. Le Duc se pince l\'arête du nez.'),
    D('duc_armure', 'exaspere', '… Voilà qui ne s\'arrangera pas avec des explications.'),
    CHOIX([
      { t: '« Dans ce genre de malentendu, mieux vaut ne rien dire. »', tag: 'Humour sec', effets: { rel: { duc: 1 } }, suite: [
        A('neutre', 'Dans ce genre de malentendu, mieux vaut ne rien dire.'),
        N('Il lève les yeux au ciel. Mais un souffle amusé lui échappe malgré lui.')
      ] },
      { t: '« Votre capitaine aura enfin une histoire plus intéressante que son ours. »', tag: 'Moquerie', effets: { rel: { duc: 2, capitaine: -1 } }, suite: [
        A('neutre', 'Votre capitaine aura enfin une histoire plus intéressante que son ours, Monseigneur.'),
        D('duc_armure', 'surprise', '…Vous connaissez l\'histoire de l\'ours ?'),
        A('neutre', 'Votre fils la raconte à tout le monde.'),
        N('Le Duc éclate de rire. Un vrai rire, le premier depuis Malvau. Il doit s\'asseoir.'),
        D('duc_armure', 'rire', 'Mon Dieu. Ma femme va me tuer.')
      ] },
      { t: '« Je préfère qu\'on me croie votre maîtresse que votre espionne, Monseigneur. »', tag: 'Provocation', effets: e => e.rel.duc >= 4 ? { rel: { duc: 1 }, soupcons: -2 } : { rel: { duc: -1 }, soupcons: 3 }, suite: [
        A('neutre', 'Je préfère qu\'on me croie votre maîtresse que votre espionne, Monseigneur. C\'est moins dangereux pour moi.'),
        SI(e => e.rel.duc >= 5, [
          D('duc_armure', 'rire', '…Vous êtes impossible.'),
          D('duc_armure', 'neutre', 'Mais vous avez raison. C\'est moins dangereux. Pour vous.')
        ], [
          D('duc_armure', 'colere', 'Ne plaisantez pas avec ça, mademoiselle. Pas avec ma femme qui m\'attend.'),
          P('Trop tôt. Il ne me connaît pas assez pour en rire.', 'colere')
        ])
      ] }
    ]),
    N('Dehors, des cors. Des sabots. Beaucoup de sabots.'),
    ALLER('c2_general')
  ]);

  LC.scene('c2_general', { acte: 10, lieu: 'village-brule', nomLieu: 'Malvau, avant midi', garde: 'forte', presents: ['duc_armure:mefiance'] }, [
    N('Le contingent du Duc s\'apprête à lever le camp quand la colonne apparaît entre les arbres.'),
    N('Bannières rouge et or. Armures luisantes. Chevaux caparaçonnés. L\'armée du roi de Reyon entre dans Malvau.'),
    P('Comme l\'avait prévu le sénéchal. Midi.'),
    ENTRE('general', 'neutre'),
    ENTRE('lieutReyon', 'neutre'),
    N('À la tête de la troupe, un homme dans la quarantaine, le torse bombé dans une armure ornée d\'or. Une barbe rousse soigneusement taillée. Des yeux d\'un bleu perçant, qui balaient la scène avec l\'assurance de celui qui s\'attend à trouver ce qu\'il cherche.'),
    N('Il s\'arrête devant le Duc. Il incline la tête : juste assez pour l\'étiquette, pas assez pour le respect.'),
    D('general', 'neutre', 'Noble Duc de Vermillon. Le roi de Reyon, votre suzerain, m\'envoie porter secours à ses fidèles vassaux. Je suis le général Aldric de Montclair.'),
    EFFETS({ drapeaux: { nomGeneral: true } }),
    SI(e => e.drapeaux.complotConfirme, [P('Montclair. Le nom que le sénéchal a craché dans la clairière.')]),
    D('duc_armure', 'mefiance', 'Général. Nous apprécions la sollicitude de Sa Majesté. Mais la situation est résolue.'),
    D('general', 'mefiance', 'Résolue ? Nos éclaireurs parlent de troubles persistants. Des villages brûlés, des paysans massacrés…'),
    D('duc_armure', 'colereFroide', 'Les coupables ont été châtiés.'),
    P('Un mensonge éhonté. Et à double sens, pour l\'homme du roi.'),
    D('general', 'sourireCruel', 'Ah ? Et où se trouve votre sénéchal ? Sa Majesté souhaitait s\'entretenir avec lui des mesures à prendre.'),
    N('Le Duc marque une pause. Presque imperceptible.'),
    D('duc_armure', 'neutre', 'Décédé. Tué par les brigands.'),
    D('general', 'surprise', '…'),
    N('La surprise traverse les yeux du général. Une seconde. Il se tourne vers son lieutenant. Une conversation muette, lourde de sens.'),
    CHOIX([
      { t: 'Regarder le lieutenant de Reyon, pas le général.', tag: 'Observation', effets: { colonie: 3, drapeaux: { lieutenantVu: true } }, suite: [
        N('Le lieutenant a pâli. Sa main gauche s\'est refermée sur les rênes. Il regarde vers la forêt de l\'est, là où les brigands ne sont jamais passés.'),
        P('Il savait où les attendre. Il attendait le signal du sénéchal. Le signal n\'est jamais venu.'),
        P('Et le général vient de comprendre que le Duc ne sait rien. Ou qu\'il fait semblant. Il ne sait pas lequel. C\'est ça qui lui fait peur.')
      ] },
      { t: '« Les brigands avaient de belles bottes, général. Les mêmes que vos hommes. »', tag: 'Provocation', si: e => e.drapeaux.indiceReyon, effets: { soupcons: 6, rel: { duc: -2 }, colonie: 2, drapeaux: { generalMefiant: true } }, suite: [
        A('neutre', 'Les brigands avaient de très belles bottes, général. D\'ordonnance. Comme celles de vos hommes.'),
        N('Un silence de glace. Les chevaliers des deux camps ont posé la main sur leurs armes.'),
        D('general', 'colereFroide', 'Et qui est cette… personne, noble Duc ?'),
        D('duc_armure', 'colere', 'La préceptrice de ma fille. Une étrangère. Elle parle trop.'),
        D('general', 'sourireCruel', 'Une étrangère. Je m\'en souviendrai.'),
        P('Le Duc voulait être prudent. Je viens de lui faire perdre le choix.', 'colere'),
        P('Et le général de Reyon connaît mon visage.')
      ] },
      { t: 'Rester derrière le Duc. Les yeux baissés. Invisible.', tag: 'Effacement', effets: { soupcons: -2 }, suite: [
        N('Elle se tient un pas derrière le Duc, la main bandée contre la poitrine, les yeux baissés.'),
        P('Une préceptrice blessée. Rien qui mérite le regard d\'un général.')
      ] }
    ]),
    D('general', 'neutre', 'Je vois. Dans ce cas, permettez-nous de vous escorter jusqu\'à votre château. Ces routes demeurent dangereuses.'),
    D('duc_armure', 'colereFroide', 'Non.'),
    N('La réponse claque comme un coup de fouet.'),
    SI(e => e.drapeaux.lettreDuc, [
      N('Le Duc pose la main sur sa poitrine, là où se trouve la lettre. Il ouvre la bouche.'),
      P('Il va le dire. Il va lui jeter la lettre au visage.'),
      CHOIX([
        { t: 'Poser la main sur son bras. « Pas maintenant, Monseigneur. »', tag: 'Retenue', effets: { rel: { duc: 2 }, soupcons: 1, drapeaux: { retenuDuc: true } }, suite: [
          N('Elle pose sa main valide sur son avant-bras. À peine. Assez.'),
          A('neutre', 'Pas maintenant, Monseigneur. Il a trois mille hommes. Vous en avez cinq cents.'),
          N('Le Duc se fige. Puis il referme la bouche.'),
          D('duc_armure', 'neutre', 'Mes hommes suffisent à notre protection. Retournez auprès de votre roi, et assurez-le de notre gratitude.')
        ] },
        { t: 'Le laisser parler.', tag: 'Laisser faire', effets: { rel: { duc: 0 } }, suite: [
          D('duc_armure', 'colereFroide', 'Dites à votre roi…'),
          N('Il s\'arrête. Il regarde les bannières rouge et or, les arbalètes, les trois mille hommes derrière le général.'),
          D('duc_armure', 'colereFroide', '…que Vermillon se souvient de ses amis.'),
          N('Le général sourit. Il a entendu la menace. Il ne sait pas ce qu\'elle contient.'),
          P('Il est prudent. Même en colère, il est prudent. Je l\'avais sous-estimé.')
        ] }
      ])
    ], [
      D('duc_armure', 'neutre', 'Mes hommes suffisent à notre protection. Retournez auprès de votre roi, et assurez-le de notre gratitude pour sa sollicitude.')
    ]),
    N('Le général reste immobile sur sa selle. Un duel de volontés, silencieux.'),
    D('general', 'neutre', 'Comme vous voudrez, noble Duc. Mais Sa Majesté reste inquiète pour ses vassaux. Nous ne serons jamais loin, si vous aviez besoin… d\'assistance.'),
    D('duc_armure', 'neutre', 'J\'en prends note.'),
    SORT('general'), SORT('lieutReyon'),
    N('La troupe de Reyon fait volte-face et disparaît entre les arbres aussi vite qu\'elle était venue. Le Duc observe la forêt jusqu\'à ce que le dernier écho des sabots s\'éteigne.'),
    D('duc_armure', 'fatigue', 'Préparons le départ. Nous rentrons.'),
    P('Ce n\'est qu\'un répit. Le général a compris que son plan avait échoué. Il reviendra.'),
    SI(e => e.drapeaux.senechalMort && !e.drapeaux.refusSenechal && !e.drapeaux.revirement, [P('En tuant le sénéchal, j\'ai sauvé le Duc d\'un assassinat. Tout en préservant mes propres intérêts. L\'ironie ne m\'échappe pas.')]),
    P('Les événements à venir promettent d\'être intéressants.'),
    SORT('duc_armure'),
    ALLER('c2_rondepierre')
  ]);

  LC.scene('c2_retour', { acte: 10, lieu: 'grande-salle', nomLieu: 'Grande salle', garde: 'forte', presents: ['duc_armure:fatigue', 'duchesse:inquiet', 'alexandra:peur'] }, [
    N('Au retour, la famille attend le Duc dans la grande salle. Clovis s\'est endormi sur un banc, une épée de bois dans les bras.'),
    D('duc_armure', 'fatigue', 'Nous n\'avons pas retrouvé les pillards.'),
    D('duc_armure', 'colereFroide', 'Quant au sénéchal, il est mort. Cela ne me chagrine pas. Il préparait sans doute un coup contre moi. Et je ne doute pas que le roi y soit mêlé.'),
    N('La Duchesse incline la tête, froide. Mais ses yeux lancent des éclairs.'),
    N('Alexandra s\'élance vers son père. Puis son regard glisse vers sa préceptrice.'),
    SI(e => e.drapeaux.promesseDuc, [
      D('alexandra', 'larmes', 'Vous l\'avez ramené. Vous l\'aviez promis et vous l\'avez ramené.'),
      P('Je l\'ai ramené. Il ne saura jamais à quel point.')
    ]),
    SI(blessee, [
      D('alexandra', 'peur', 'Mademoiselle Stein, votre main !'),
      CHOIX([
        { t: '« Une simple blessure, jeune duchesse. Nos cours reprendront. »', tag: 'Froideur', effets: { traits: { discipline: 1 } }, suite: [
          A('neutre', 'Une simple blessure lors d\'une attaque, jeune duchesse. Soyez rassurée : nos cours peuvent reprendre, même avec une main hors d\'usage.'),
          D('alexandra', 'larmes', 'Ce n\'est pas ce que je voulais dire…'),
          N('Une larme roule sur la joue de l\'enfant.')
        ] },
        { t: 'S\'agenouiller. La laisser toucher le bandage.', tag: 'Douceur', effets: { alexandra: 5, traits: { empathie: 2 }, rel: { duchesse: 1 } }, suite: [
          N('Adelheid met un genou à terre, au milieu de la grande salle. Elle tend sa main bandée.'),
          N('Alexandra la prend dans les siennes, avec une précaution infinie, comme un oiseau tombé du nid.'),
          D('alexandra', 'larmes', 'Ça fait mal ?'),
          A('neutre', 'Oui.'),
          D('alexandra', 'larmes', '…Personne dit jamais oui, quand on demande ça.'),
          SI(e => e.drapeaux.rubanGarrot, [
            N('Sous le bandage, un bout de ruban rose dépasse, raidi de sang séché. L\'enfant le reconnaît.'),
            D('alexandra', 'surprise', 'Mon ruban…'),
            A('neutre', 'Il m\'a gardé ma main. Comme une dame le fait pour son chevalier, dans les livres.'),
            EFFETS({ alexandra: 4 })
          ]),
          N('La Duchesse regarde la scène. Quelque chose a changé dans son visage, à peine.')
        ] },
        { t: '« J\'ai encore l\'autre main pour corriger vos copies. »', tag: 'Humour', effets: { alexandra: 3, traits: { empathie: 1 } }, suite: [
          A('neutre', 'Rassurez-vous, petite duchesse. J\'ai encore l\'autre main pour corriger vos copies.'),
          D('alexandra', 'larmes', '…C\'est pas drôle.'),
          N('Elle rit quand même, à travers ses larmes. Puis elle se jette contre la robe de sa préceptrice et ne la lâche plus.')
        ] }
      ])
    ], [
      D('alexandra', 'peur', 'Mademoiselle Stein, vous êtes blessée ? On a dit qu\'on vous avait attaquée !'),
      A('neutre', 'Quelques coupures. Rien qui m\'empêche d\'enseigner.'),
      D('alexandra', 'neutre', '…Vous mentez jamais, vous, hein ?'),
      P('Tout le temps, petite duchesse. Tout le temps.')
    ]),
    D('duc_armure', 'neutre', 'Mademoiselle Stein. Prenez congé. Vous reprendrez quand vous serez remise.'),
    A('neutre', 'Je vous assure, Monseigneur, je peux continuer malgré…'),
    D('duc_armure', 'severe', 'C\'est un ordre.'),
    N('Un silence. Puis elle incline la tête.'),
    A('neutre', 'Bien, Hochfürst.'),
    P('Je perds du temps. Inutilement.'),
    P('La petite doit apprendre plus vite. Beaucoup plus vite. Pour la Colonie.'),
    ALLER('c2_intermede')
  ]);

  LC.scene('c2_intermede', { acte: 10, lieu: 'appartements', nomLieu: 'Chambre d\'Alexandra', adel: false, garde: 'forte', presents: ['alexandra:triste', 'duchesse:neutre'] }, [
    N('Ce soir-là, Alexandra ne dort pas.'),
    D('alexandra', 'triste', 'Maman. Est-ce que mademoiselle Stein va perdre sa main ?'),
    D('duchesse', 'neutre', 'Le médecin dit qu\'elle la gardera. Mais elle ne s\'en servira peut-être plus comme avant.'),
    SI(e => e.jauges.soupcons >= 65 || e.drapeaux.lotharParle || e.drapeaux.lotharFoudre, [
      D('duchesse', 'mefiance', 'Les chevaliers racontent des choses, Alexandra. Qu\'elle a tué quatre hommes. Qu\'il y a eu du tonnerre, sans orage.'),
      D('alexandra', 'colere', 'C\'est des menteurs ! Elle s\'est défendue !'),
      D('duchesse', 'inquiet', '…Peut-être. Dors, maintenant.')
    ], [
      D('duchesse', 'neutre', 'Ton père dit qu\'elle s\'est battue comme un homme d\'armes. Je ne sais pas si ça doit me rassurer.')
    ]),
    SORT('duchesse'),
    N('Quand sa mère est partie, Alexandra rallume la chandelle. Elle prend une feuille et sa plus belle plume.'),
    N('Elle dessine. Une fleur. Un oiseau. Un cercle. Des tiges allongées, comme des herbes.'),
    D('alexandra', 'neutre', 'Comme sur sa lettre. Elle aime les dessins dans les marges. Ça va lui faire plaisir.'),
    N('Au milieu, en lettres appliquées, elle écrit : « Guérissez vite. »'),
    N('Puis elle se glisse dans le couloir, pieds nus, et pousse la feuille sous la porte de sa préceptrice.'),
    ALLER('c2_chirurgien')
  ]);

  LC.scene('c2_rapport', { acte: 10, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Le matin, il y a une feuille sous sa porte.'),
    N('Une fleur. Un oiseau. Un cercle. Des tiges allongées. Et au milieu : « Guérissez vite. »'),
    P('…', 'surprise'),
    P('Fleur, oiseau, cercle, tiges. Dans cet ordre.'),
    P('« Rapport ? »'),
    P('Elle a recopié les marges de mon frère. Elle a écrit le code du QG sans le savoir. Pour me souhaiter de guérir.'),
    CHOIX([
      { t: 'Garder la feuille. Dans la cachette, avec la dague.', tag: 'Attachement', effets: { traits: { empathie: 1 }, drapeaux: { dessinGarde: true } }, suite: [
        N('Elle plie la feuille en quatre et la range avec la dague.'),
        P('Un dessin d\'enfant. Rien de dangereux. Personne ici ne sait lire ces marges.'),
        P('Personne ici.')
      ] },
      { t: 'La brûler. Si quelqu\'un un jour comprend ces marges…', tag: 'Prudence', effets: { soupcons: -2 }, suite: [
        N('Elle approche la feuille de la bougie. Le coin noircit, se tord. « Guérissez » brûle en dernier.'),
        P('C\'est ce qu\'il fallait faire.'),
        P('C\'est ce qu\'il fallait faire.', 'triste')
      ] }
    ]),
    N('Elle s\'assoit à la table. Elle écrit de la main droite, la gauche posée sur ses genoux, inerte.'),
    N('Cher petit frère. Le temps est doux ici. Je me suis blessée en tombant de cheval, rien de grave.'),
    P('Et dans les marges, tout le reste.'),
    SI(e => e.drapeaux.tactiques || e.drapeaux.armuresVues, [P('Les armures. Les petites unités. Les signaux. Les arbalètes à poulies. Ça, le QG l\'aura de toute façon.'), EFFETS({ colonie: 3 })]),
    CHOIX([
      { t: 'Le complot de Reyon, en entier : le sénéchal, Montclair, l\'armée prête avant les incendies.', tag: 'Loyauté', si: e => e.drapeaux.complotConfirme || e.drapeaux.lettreLue || e.drapeaux.lettreDuc, effets: e => ({ colonie: e.drapeaux.lettreGardee ? 10 : 6, famille: 3, soupcons: 2, drapeaux: { rapportReyon: true } }), suite: [
        SI(e => e.drapeaux.lettreGardee, [
          N('Elle recopie la lettre du roi, mot pour mot, en caractères minuscules cachés dans les feuilles d\'une vigne.'),
          P('Une preuve écrite qu\'un roi a vendu le duché de son vassal. Le Gouverneur en fera quelque chose. Je ne veux pas savoir quoi.')
        ], [
          N('Elle décrit le complot. Sans preuve, mais avec des noms.')
        ])
      ] },
      { t: 'Garder le complot pour elle. Un levier, c\'est mieux dans sa propre main.', tag: 'Ambition', effets: { colonie: -4, drapeaux: { secretGarde: true } }, suite: [
        P('Si le QG sait tout, le QG décide tout. Si je garde une carte, on aura encore besoin de moi.'),
        P('Ce n\'est pas de la trahison. C\'est de la prudence.'),
        P('C\'est ce qu\'on dit toujours, au début.')
      ] },
      { t: 'Taire qu\'elle a tué le sénéchal. Le QG n\'aime pas les initiatives.', tag: 'Falsification', si: e => e.drapeaux.senechalMort && !e.drapeaux.refusSenechal && !e.drapeaux.revirement, effets: { colonie: 2, soupcons: 0, drapeaux: { rapportFalsifie: true } }, suite: [
        P('« Aucune initiative militaire. » C\'était la règle. J\'ai tué un sénéchal, trois soldats, peut-être un garde.'),
        P('Dans le rapport, ce seront des brigands. Le sénéchal est mort dans la mêlée. Comme je l\'ai dit au Duc.'),
        P('Deux versions du même mensonge. Au moins, elles se ressemblent.')
      ] }
    ]),
    SI(e => e.drapeaux.pistoletPris, [
      CHOIX([
        { t: 'Demander un calibre supérieur. Le neuf millimètres ne traverse pas leurs plaques.', tag: 'Rigueur', effets: { colonie: 2, drapeaux: { demandeCalibre: true } }, suite: [
          P('Neuf millimètres : une fois sur deux, selon l\'angle. Si la Colonie entre un jour en guerre ici, il faut qu\'elle le sache avant.')
        ] },
        { t: 'Ne rien dire de l\'arme. Elle a tiré. Le QG ne doit pas le savoir.', tag: 'Dissimulation', effets: { drapeaux: { tirsCaches: true } }, suite: [
          P('Des coups de feu dans un duché qui ne connaît pas la poudre. Le Gouverneur me relèverait pour moins que ça.')
        ] }
      ])
    ]),
    SI(blessee, [
      CHOIX([
        { t: 'Demander des médicaments. La main s\'infecte.', tag: 'Pragmatisme', effets: { drapeaux: { demandeSoins: true } }, suite: [
          P('Des sulfamides. Si le QG veut que je reste utile, il faudra qu\'il me garde deux mains.')
        ] },
        { t: 'Ne rien demander. On ne se plaint pas au QG.', tag: 'Orgueil', effets: { colonie: 1 }, suite: [
          P('Une agente qui demande des soins est une agente qui coûte. Je ne coûterai rien.')
        ] }
      ])
    ]),
    N('Elle sèche l\'encre, plie la lettre. Un garde la portera au cabinet du Duc, qui la fera lire, qui la fera copier, qui la fera partir.'),
    ALLER('c2_visite_capitaine')
  ]);

  LC.scene('c2_reponse', { acte: 10, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Les jours de convalescence sont longs.'),
    P('Soixante-dixième jour. La main ne saigne plus. Elle sent mauvais, un peu, sous le bandage.'),
    P('Soixante-dix-huitième jour. Je peux plier deux doigts. Pas les trois autres.'),
    SI(e => e.drapeaux.lotharAllie, [N('Lothar monte la garde devant sa porte trois nuits sur sept. Il ne dit jamais rien. Il la salue chaque fois, le poing sur le cœur.')]),
    N('Puis un matin, un page apporte une enveloppe. Le cachet a été brisé et refait. Deux fois, au moins.'),
    P('La réponse. Le QG a lu mon rapport.'),
    N('L\'écriture de son frère. Plus droite que d\'habitude.'),
    SI(e => ['objets', 'renfort-petit', 'renfort-leger', 'renfort-massif', 'fin-speciale'].includes(LC.palierColonie(e.jauges.colonie)), [
      N('Ma très chère sœur, ta dernière lettre a fait grande impression ici. Père m\'a dit de te dire qu\'on parle de toi jusqu\'au bureau du Gouverneur.'),
      N('Je t\'envoie avec ce courrier tout ce que tu avais demandé, et un peu plus. Le gramophone pèse plus lourd que moi.'),
      P('Dans les marges : une fleur pleine, un oiseau qui vole. Satisfaction. Continuez.'),
      N('Le même jour, deux mulets montent au château. Des caisses. Un violon. Un échiquier. Un gramophone et ses disques. Du chocolat.'),
      SI(e => e.drapeaux.pistolet || e.drapeaux.pistoletPris, [P('Et dans le double fond de la caisse du gramophone, deux boîtes de cartouches. « Le paquet spécial. »'), EFFETS({ drapeaux: { munitions: true } })]),
      SI(e => e.drapeaux.demandeSoins, [P('Et un flacon de poudre blanche, sans étiquette. Des sulfamides. Ils ont lu jusqu\'au bout.'), EFFETS({ drapeaux: { sulfamides: true, blessure: 'grave' } })]),
      EFFETS({ famille: 4, drapeaux: { gramophone: true } }),
      SI(e => LC.palierColonie(e.jauges.colonie).startsWith('renfort'), [
        P('Et dans la dernière marge, un signe que je n\'ai vu qu\'une fois, au centre : une tige brisée en deux.'),
        P('« Un contact viendra. » Un agent de liaison, quelque part dans le duché, avant l\'hiver.'),
        EFFETS({ drapeaux: { contactColonie: true } })
      ])
    ]),
    SI(e => LC.palierColonie(e.jauges.colonie) === 'infos', [
      N('Ma chère sœur, ta lettre est bien arrivée. Père va bien. Les récoltes aussi.'),
      N('J\'ai demandé pour le gramophone. On m\'a dit « plus tard ». Je crois qu\'on attend quelque chose de toi.'),
      P('Dans les marges : une fleur à moitié dessinée. Satisfaction partielle. Et un cercle avec un trait : « Reyon : trois mille hommes à Montclair. »'),
      P('Une information. Pas de cadeau. Le QG paie à la pièce.'),
      EFFETS({ drapeaux: { infoMontclair: true } })
    ]),
    SI(e => LC.palierColonie(e.jauges.colonie) === 'neutre', [
      N('Ma sœur, ta lettre est arrivée. Il pleut beaucoup ici. Père travaille.'),
      P('Pas de fleur dans les marges. Pas d\'oiseau. Rien. Juste une tige droite : « Continuez. »'),
      P('Ni reproche ni récompense. On me regarde. On attend.')
    ]),
    SI(e => LC.palierColonie(e.jauges.colonie) === 'malus', [
      N('Ma sœur. Ta lettre est arrivée en retard. Le bureau du Gouverneur a demandé pourquoi.'),
      N('Père a été changé de poste. Il travaille maintenant à la station de lavage. Il dit que ce n\'est pas grave.'),
      P('La station de lavage. Là où on lave la cendre du fourrage. Avec sa jambe de fer, debout dans l\'eau froide, douze heures.', 'triste'),
      P('Dans la marge : un cercle barré. Faute constatée.'),
      EFFETS({ famille: -6 })
    ]),
    SI(e => LC.palierColonie(e.jauges.colonie) === 'abandon', [
      N('Adelheid. Ta lettre est arrivée. Nous allons bien. Je ne pourrai plus t\'écrire aussi souvent.'),
      P('« Adelheid. » Pas « ma sœur ». Il n\'a pas choisi ce mot.'),
      P('Pas de marges. Rien. On ne me parle plus en code. On ne me parle plus.'),
      EFFETS({ famille: -10 })
    ]),
    N('Elle replie la lettre.'),
    P('Le QG compte. Il compte tout. Les fleurs, les oiseaux, les cercles. Et les pères.'),
    ALLER('c2_fin')
  ]);

  LC.scene('c2_fin', { acte: 10, lieu: 'etude', nomLieu: 'Salle d\'étude', garde: 'faible', presents: [] }, [
    SI(e => e.drapeaux.gramophone, [
      N('Le soir, elle descend dans la salle d\'étude. Seule. Elle pose le gramophone sur la table nue.'),
      N('D\'une main, elle tourne la manivelle. Elle pose l\'aiguille.'),
      N('Une valse. Grésillante, lointaine. Les violons d\'un autre monde dans une salle de pierre.'),
      N('La porte s\'entrouvre. Alexandra, en chemise de nuit, les yeux immenses.'),
      ENTRE('alexandra', 'surprise'),
      D('alexandra', 'surprise', 'La boîte… La boîte qui chante…'),
      CHOIX([
        { t: 'Lui tendre la main valide. « Une duchesse sait danser. »', tag: 'Relâchement', effets: { alexandra: 5, traits: { discipline: 1, empathie: 1 } }, suite: [
          A('neutre', 'Venez. Une duchesse doit savoir danser. Un, deux, trois.'),
          N('Elles dansent, maladroitement, une main dans une main, l\'autre bandée contre la poitrine. Alexandra rit. Elle se trompe de pied à chaque mesure.'),
          P('Un, deux, trois. Ma mère chantait une valse. C\'est la seule chose dont je me souviens d\'elle.'),
          P('C\'était peut-être celle-là.', 'triste')
        ] },
        { t: 'La laisser écouter. En silence.', tag: 'Silence', effets: { alexandra: 2 }, suite: [
          N('Adelheid ne dit rien. L\'enfant s\'assoit sur la seule chaise, et elles écoutent jusqu\'à ce que le disque grésille dans le vide.'),
          D('alexandra', 'neutre', '…Encore ?'),
          A('neutre', 'Demain. Si vous travaillez bien.')
        ] }
      ]),
      SORT('alexandra')
    ], [
      N('Le soir, elle descend dans la salle d\'étude. Seule. La table nue. Le tableau couvert de déclinaisons inachevées.'),
      N('Elle prend la craie de la main droite et termine ce qu\'elle avait commencé le matin de l\'alerte. Der Hund, des Hundes, dem Hund, den Hund.'),
      P('Le chien change de place dans la phrase. Pas de nom.')
    ]),
    P('Quatre-vingt-cinquième jour.'),
    SI(e => e.rel.duc >= 4, [P('Le Duc me salue dans les couloirs. Il me demande des nouvelles de ma main. Il me fait confiance, un peu. C\'est plus dangereux que sa méfiance.')]),
    SI(e => e.drapeaux.generalMefiant, [P('Quelque part à Reyon, un général roux se souvient d\'une étrangère qui parlait de bottes.')]),
    SI(e => e.drapeaux.douilles === 'perdue', [P('Quelque part dans ce château, un chevalier garde dans sa bourse un petit tube de laiton qu\'aucun forgeron d\'Argoos ne sait faire.')]),
    SI(e => e.drapeaux.lotharTue && e.drapeaux.parleLothar, [P('À Rondepierre, chez les sœurs, une femme attend un fils qui ne reviendra pas. On lui a dit : les brigands.', 'triste')]),
    P('La petite doit apprendre plus vite.'),
    P('Et moi, il faut que j\'apprenne à écrire de la main droite aussi vite que je tuais de la gauche.'),
    FIN()
  ]);

  LC.bilans[2] = function (e) {
    const l = [], d = e.drapeaux;
    if (d.revirement) l.push('Tu as accepté le marché du sénéchal, puis tu as tout avoué au Duc avant l\'aube. Il te doit la vie, et il le sait.');
    else if (d.refusSenechal) l.push('Tu as refusé de suivre le sénéchal. Il est mort de la main du capitaine, et aucun tonnerre n\'a résonné cette nuit.');
    else if (d.fuite) l.push('Tu as fui la clairière. Le complot a été découvert sans toi.');
    else l.push('Tu as tué le sénéchal de tes mains, dans la forêt de l\'est.');
    if (d.lotharAllie) l.push('Lothar est vivant. Il te doit la vie, et il se tait.');
    else if (d.lotharFoudre || d.lotharParle) l.push('Lothar est vivant, et il a vu le tonnerre dans ta main. Il en parlera.');
    else if (d.lotharTue) l.push('Tu as tué Lothar de Malvau parce qu\'il avait trop vu.');
    else if (d.lotharMort) l.push('Lothar de Malvau est mort dans la forêt.');
    l.push(d.lettreGardee ? 'Tu gardes la lettre du roi de Reyon. Un levier, pour toi ou pour la Colonie.' : d.lettreDuc ? 'Le Duc a la lettre de Reyon. Il sait, et il se tait.' : 'La lettre de Reyon n\'existe plus que dans ta mémoire.');
    l.push(blessee(e) ? (d.sulfamides ? 'Ta main gauche guérit lentement. Les médicaments de la Colonie l\'ont sauvée.' : 'Ta main gauche ne sera plus jamais tout à fait à toi.') : 'Tu t\'en sors presque indemne. Certains trouvent ça étrange.');
    const p = LC.palierColonie(e.jauges.colonie);
    l.push({ objets: 'Le QG t\'a envoyé ce que tu demandais.', 'renfort-petit': 'Le QG t\'envoie un contact.', 'renfort-leger': 'Le QG t\'envoie un contact.', infos: 'Le QG te paie en informations, pas en cadeaux.', neutre: 'Le QG t\'observe sans rien dire.', malus: 'Le QG a puni ta famille pour ta lenteur.', abandon: 'Le QG ne te parle plus.' }[p] || 'Le QG t\'observe.');
    l.push(`Tentatives : ${e.tentatives || 1}. La suite (chapitre III) n'est pas encore écrite.`);
    return l;
  };
})();
