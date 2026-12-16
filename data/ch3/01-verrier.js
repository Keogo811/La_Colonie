/* Chapitre III — Les fruits de l'éducation. Scènes 1 à 4 : la convalescence, le verrier, l'agent, le manuel. */
(function () {
  const LC = window.LA_COLONIE;
  const role = e => e.drapeaux.agentRole;
  const blessee = e => e.drapeaux.blessure === 'mutilee' || e.drapeaux.blessure === 'grave';
  const aTire = e => (e.drapeaux.tirs || 0) > 0;
  LC.c3 = { role, blessee, aTire };

  LC.scene('c3_convalescence', { debutChapitre: 3, acte: 11, titre: 'Les fruits de l\'éducation', carte: ['Chapitre III', 'Les fruits de l\'éducation'], lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    // trois mois ont passé : les rumeurs de la forêt s'usent
    EFFETS({ soupcons: -12 }),
    EFFETS({ fn: e => { const p = LC.palierColonie(e.jauges.colonie); e.drapeaux.agentRole = ['renfort-petit', 'renfort-leger', 'renfort-massif', 'fin-speciale'].includes(p) ? 'allie' : e.jauges.colonie >= 40 ? 'evaluateur' : 'inquisiteur'; } }),
    P('Quatre-vingt-dix-neuvième jour.'),
    SI(blessee, [
      N('Le bandage est plus fin, maintenant. On voit la main dessous : une chose violacée, cousue de partout, qui ne lui appartient pas tout à fait.'),
      P('Pouce, index : ils obéissent. Le majeur, à moitié. Les deux derniers ne m\'écoutent plus.'),
      SI(e => e.drapeaux.sulfamides, [P('Sans la poudre blanche du QG, le chirurgien aurait coupé. Il me l\'a dit le troisième jour, en regardant ailleurs.')])
    ], [
      N('Les coupures ont cicatrisé. Des traits roses sur les avant-bras, qui pâliront avec l\'hiver.'),
      P('Le Duc m\'a quand même imposé le repos. Il dit que je l\'ai mérité. Il veut surtout savoir ce que je fais quand je ne travaille pas.')
    ]),
    N('Le matin, elle fait les exercices que le chirurgien lui a montrés. Fermer la main sur une balle de laine. L\'ouvrir. Cent fois.'),
    P('Quatre-vingt-dix-sept. Quatre-vingt-dix-huit. Le centre nous faisait faire des pompes jusqu\'à ce que les bras lâchent. Une balle de laine, c\'est plus humiliant.'),
    N('Sur la table, la feuille d\'Alexandra, si elle l\'a gardée. La plume. L\'encre. Une pile de copies corrigées de la main droite, en lettres maladroites.'),
    N('Par la fenêtre, la cour s\'agite. Un chariot bâché, deux mulets, des caisses qu\'on décharge avec des précautions de nourrice.'),
    N('Une servante entre avec le plateau du matin. Elle a les joues roses d\'avoir couru.'),
    ENTRE('servante', 'neutre'),
    D('servante', 'joie', 'Mademoiselle, vous avez vu ? Un verrier ! Un vrai, des montagnes ! Monseigneur veut du verre à toutes les fenêtres de l\'aile des appartements, comme chez vous.'),
    P('Comme chez moi. Ma fenêtre. La seule vitrée de l\'aile des études.'),
    D('servante', 'neutre', 'Il dit qu\'il vient de Trières. Qu\'il a appris son métier chez vos gens. Monseigneur a écrit au printemps, et il a répondu tout de suite.'),
    P('Le Duc a écrit au printemps. Ses lettres passent par les mêmes routes que les miennes. Le QG les a lues avant lui.'),
    P('Et le QG a répondu.'),
    SORT('servante'),
    N('Elle repose la tasse. Elle regarde le chariot, l\'homme maigre en manteau brun qui donne des ordres aux valets d\'une voix douce.'),
    P('Un verrier. Un homme qui a le droit d\'entrer dans chaque pièce du château, de mesurer chaque fenêtre, de rester des semaines.'),
    P('Le Gouverneur a de l\'humour. Ou il n\'en a pas du tout, et c\'est pire.'),
    ALLER('c3_cour_verrier')
  ]);

  LC.scene('c3_cour_verrier', { acte: 11, lieu: 'cour', nomLieu: 'Cour basse', garde: 'forte', presents: ['agent:neutre'] }, [
    N('Elle descend. Une préceptrice en convalescence qui prend l\'air, rien de plus.'),
    N('Le verrier soulève lui-même une plaque de verre emballée de paille. Il a des mains fines, des lunettes rondes cerclées de fer, et sur le col de son manteau, une petite épingle d\'émail bleu.'),
    P('Un oiseau.'),
    P('Fleur : horaires. Oiseau : lieux de passage. Celui-ci est un passage à lui tout seul.'),
    D('agent', 'neutre', 'Mademoiselle. Vous devez être la préceptrice étrangère. On m\'a dit que c\'est votre fenêtre qui a donné l\'idée à Monseigneur.'),
    A('neutre', 'On vous a bien renseigné.'),
    D('agent', 'neutre', 'Le verre de Trières ne craint pas le gel, vous savez. Seulement la main qui le taille.'),
    P('La phrase. Mot pour mot. Celle qu\'on m\'a fait apprendre avant de partir, et que je n\'avais jamais entendue dans la bouche d\'un autre.'),
    CHOIX([
      { t: 'Répondre la phrase convenue. « Une main qui tremble n\'a rien à faire près du verre. »', tag: 'Protocole', effets: { colonie: 1 }, suite: [
        A('neutre', 'Une main qui tremble n\'a rien à faire près du verre.'),
        D('agent', 'neutre', 'C\'est ce que disait mon maître.'),
        N('Il remet ses lunettes droites d\'un doigt, sourit, et se retourne vers ses caisses.')
      ] },
      { t: 'Ne rien répondre. Le faire attendre. Voir comment il réagit.', tag: 'Prudence', effets: { soupcons: -1, drapeaux: { agentTeste: true } }, suite: [
        N('Elle ne répond pas. Elle le regarde, simplement, avec l\'air poli de quelqu\'un qui n\'a pas compris.'),
        N('Il ne bronche pas. Il attend. Trois secondes. Cinq.'),
        D('agent', 'neutre', '…Pardonnez-moi. Je parle de mon métier à tout le monde. Une manie.'),
        N('Puis, plus bas, sans changer de visage :'),
        D('agent', 'froide', 'Bien. On vous a bien formée. Ce soir, je mesure votre fenêtre.')
      ] },
      { t: '« Votre épingle est jolie. On en voit peu, des oiseaux bleus, par ici. »', tag: 'Ironie', effets: { soupcons: 1 }, suite: [
        A('neutre', 'Votre épingle est jolie. On voit peu d\'oiseaux bleus, par ici.'),
        D('agent', 'mefiance', '…Un cadeau de ma mère.'),
        D('agent', 'froide', 'Ne refaites jamais ça en public, mademoiselle.'),
        P('Il a peur qu\'on le remarque. Il a raison. Mais il est venu avec un oiseau au col dans un château plein de gens qui regardent.')
      ] }
    ]),
    N('Derrière eux, le capitaine traverse la cour. Il ralentit en les voyant. Il ne s\'arrête pas.'),
    SI(e => e.drapeaux.douilles === 'perdue' || e.drapeaux.capitaineDoute, [P('Le capitaine. Une préceptrice étrangère et un verrier étranger qui se parlent à voix basse. Il fera l\'addition.')]),
    ALLER('c3_agent')
  ]);

  LC.scene('c3_agent', { acte: 11, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice, le soir', garde: 'faible', presents: [] }, [
    N('Le soir, on frappe. Le verrier entre avec un mètre de bois, une lanterne, et une caisse sous le bras.'),
    ENTRE('agent', 'neutre'),
    N('Il mesure la fenêtre pour de bon. Il passe le doigt sur le verre, sur le joint de plomb, comme un homme qui connaît son métier.'),
    D('agent', 'neutre', 'Bon verre. Trières, deuxième année. Il y a une bulle, là, dans le coin. Mon maître aurait renvoyé l\'apprenti.'),
    P('Il est vraiment verrier. Le Parti ne fabrique pas de couverture : il prend des hommes qui ont un métier, et il leur donne une deuxième vie par-dessus.'),
    N('Il note des chiffres. Puis il pose la caisse sur la table, s\'assoit sur la seule chaise, et ôte ses lunettes.'),
    D('agent', 'neutre', 'Vogel. Konrad Vogel. Section de liaison, Trières.'),
    EFFETS({ drapeaux: { agentNomme: true } }),
    SI(e => role(e) === 'allie', [
      D('agent', 'neutre', 'Le Gouverneur vous transmet ses félicitations. Ce sont ses mots, pas les miens. Il ne félicite pas souvent.'),
      D('agent', 'neutre', 'Je suis là pour vous servir de bras, mademoiselle Stein. Le vôtre, à ce qu\'on m\'a dit, est abîmé.'),
      P('Un renfort. Un vrai. Le QG a lu mes marges, et il a payé.')
    ]),
    SI(e => role(e) === 'evaluateur', [
      D('agent', 'neutre', 'Le Gouverneur est… satisfait. Moyennement. Il m\'a demandé de voir par moi-même.'),
      D('agent', 'froide', 'Je resterai le temps de poser le verre. Trois semaines, peut-être quatre. Ensuite, j\'écrirai mon propre rapport.'),
      P('Un évaluateur. Il est venu me noter.')
    ]),
    SI(e => role(e) === 'inquisiteur', [
      D('agent', 'froide', 'Je ne vais pas vous mentir, Stein. On m\'a envoyé parce qu\'on doute.'),
      D('agent', 'froide', 'Vos rapports sont minces. Vos initiatives, nombreuses. Le Gouverneur se demande si l\'air de ce pays ne vous a pas trop plu.'),
      D('agent', 'severe', 'Votre père a demandé de vos nouvelles, la semaine dernière. On lui a dit que vous alliez bien. J\'aimerais que ce soit vrai.'),
      P('Un inquisiteur. Et il a commencé par mon père.', 'colere')
    ]),
    N('Il ouvre la caisse. Un livre à la couverture austère, scellé. Et un objet enveloppé de toile cirée : une boîte de métal noir, un objectif, une manivelle. Des bobines dans des étuis ronds.'),
    D('agent', 'neutre', 'Un projecteur. Et ses bobines. Phase deux, mademoiselle. Le Gouverneur veut que l\'enfant commence à voir le monde comme nous le voyons.'),
    D('agent', 'neutre', 'Et ça. De la part de quelqu\'un de plus haut que lui.'),
    N('Le livre. Elle brise le cachet.'),
    N('« Méthodes de discipline et pédagogie enfantine. » la Direktorin Achenhaus.'),
    P('Achenhaus. La directrice générale de la Gestapo. Une des orphelins que le Leader a élevés lui-même.'),
    P('Elle m\'envoie un manuel. À moi. Comme on envoie un mode d\'emploi avec une machine.'),
    D('agent', 'neutre', 'Maintenant, parlons de la forêt de l\'est.'),
    P('Nous y voilà.'),
    D('agent', 'mefiance', 'Dans les tavernes de Malvau, on raconte que la préceptrice étrangère a tué quatre hommes et le sénéchal. Certains parlent de tonnerre.'),
    SI(e => e.drapeaux.tirsCaches || e.drapeaux.rapportFalsifie, [
      D('agent', 'froide', 'Votre rapport parlait de brigands. De mêlée. Rien d\'une arme.'),
      P('J\'ai menti au QG. Il le sait, ou il s\'en doute. Une agente qui ment au QG, ça porte un nom.')
    ]),
    D('agent', 'neutre', 'Racontez-moi. Tout.'),
    CHOIX([
      { t: 'Tout lui dire : le sénéchal, les coups de feu, le garde, les traces.', tag: 'Vérité', effets: e => ({ colonie: e.drapeaux.tirsCaches || e.drapeaux.rapportFalsifie ? -4 : 3, soupcons: 0, drapeaux: { agentSaitTout: true } }), suite: [
        A('neutre', 'Le sénéchal voulait que je tue le Duc. Je l\'ai égorgé. Il y avait trois hommes avec lui.'),
        SI(aTire, [A('neutre', 'J\'ai tiré. ' + 'Plusieurs fois. Le neuf millimètres traverse leurs plaques une fois sur deux.')]),
        SI(e => e.drapeaux.lotharAllie || e.drapeaux.lotharVivant, [A('neutre', 'Un garde a survécu. Lothar. Il a vu.')]),
        SI(e => e.drapeaux.lotharTue, [A('neutre', 'Le garde qui avait vu, je l\'ai tué.')]),
        SI(e => e.drapeaux.douilles === 'perdue', [A('neutre', 'Il manque une douille. Le capitaine l\'a.')]),
        SI(e => e.drapeaux.tirsCaches || e.drapeaux.rapportFalsifie, [
          D('agent', 'froide', 'Et vous ne l\'avez pas écrit.'),
          A('neutre', 'Non. On m\'avait interdit toute initiative. J\'ai eu peur qu\'on me relève.'),
          D('agent', 'neutre', '…Au moins, vous ne mentez pas deux fois. Je le noterai aussi.')
        ], [
          D('agent', 'neutre', 'Bien. C\'est ce qui était dans votre rapport. Je voulais l\'entendre de votre bouche.')
        ])
      ] },
      { t: 'Lui donner la version du rapport. Rien de plus.', tag: 'Cohérence', effets: e => (e.drapeaux.tirsCaches || e.drapeaux.rapportFalsifie) && (e.drapeaux.lotharFoudre || e.drapeaux.lotharParle || e.drapeaux.douilles === 'perdue') ? { colonie: -8, drapeaux: { agentMenti: true } } : { colonie: 1 }, suite: [
        A('neutre', 'Tout est dans mon rapport.'),
        SI(e => e.drapeaux.agentMenti, [
          D('agent', 'colereFroide', 'Votre rapport parle de brigands. Les tavernes parlent de tonnerre. Et un garçon de dix-sept ans le répète à qui veut l\'entendre.'),
          D('agent', 'froide', 'Vous me mentez, Stein. À moi. Au Parti.'),
          P('Il savait avant d\'entrer. Il voulait voir si je mentirais.', 'colere'),
          D('agent', 'severe', 'Je le noterai.')
        ], [
          D('agent', 'neutre', 'Bien. C\'est cohérent. Les tavernes exagèrent toujours.')
        ])
      ] },
      { t: '« Qui vous a parlé de tonnerre ? Donnez-moi des noms. »', tag: 'Retournement', effets: { colonie: 2, drapeaux: { agentNoms: true } }, suite: [
        A('neutre', 'Qui vous a parlé de tonnerre ? Je veux des noms. Si une rumeur court, je dois savoir d\'où elle part.'),
        D('agent', 'surprise', '…'),
        SI(e => e.drapeaux.lotharFoudre || e.drapeaux.lotharParle, [
          D('agent', 'neutre', 'Un garde. Jeune. Lothar, de Malvau. Il l\'a raconté au chapelain, puis à sa mère, puis à moitié à la taverne.'),
          P('Lothar.', 'triste')
        ], [
          D('agent', 'neutre', 'Des paysans. Des colporteurs. Personne. Une rumeur sans source, comme toutes les bonnes rumeurs.')
        ]),
        D('agent', 'neutre', 'Vous retournez les questions. On vous a bien formée. Mais je n\'ai pas oublié la mienne.')
      ] }
    ]),
    SI(e => e.drapeaux.lettreGardee && !e.drapeaux.rapportReyon, [
      D('agent', 'mefiance', 'Une dernière chose. Le sénéchal portait une lettre du roi de Reyon. Les chevaliers du Duc ne l\'ont pas trouvée.'),
      D('agent', 'mefiance', 'Votre rapport n\'en parle pas.'),
      P('La lettre. Dans ma cachette, sous la dalle. Il le sait. Ou il le devine.'),
      CHOIX([
        { t: 'La lui donner.', tag: 'Loyauté', effets: { colonie: 8, drapeaux: { lettreGardee: false, lettreAuQG: true } }, suite: [
          N('Elle se lève, soulève la dalle derrière le lit, sort la lettre pliée en quatre.'),
          D('agent', 'neutre', 'Le sceau de Reyon. Le Gouverneur va dormir mieux. Ou beaucoup moins bien.'),
          P('Mon levier est parti. Je n\'ai plus rien qui m\'appartienne.')
        ] },
        { t: 'Nier. « Je n\'ai pas de lettre. »', tag: 'Mensonge', effets: e => role(e) === 'inquisiteur' ? { colonie: -6, drapeaux: { agentFouille: true } } : { colonie: -2 }, suite: [
          A('neutre', 'Je n\'ai pas de lettre. Les brigands l\'ont peut-être emportée.'),
          D('agent', 'froide', 'Peut-être.'),
          SI(e => role(e) === 'inquisiteur', [P('Il fouillera ma chambre dès que j\'aurai le dos tourné. Il faudra déplacer la lettre. Et le reste.')])
        ] }
      ])
    ]),
    D('agent', 'neutre', 'Je passe chaque soir mesurer une fenêtre. Si vous avez besoin de moi, laissez votre rideau à moitié tiré.'),
    N('Il remet ses lunettes. Il redevient un verrier en une seconde : le dos un peu voûté, la voix douce.'),
    SORT('agent'),
    ALLER('c3_manuel')
  ]);

  LC.scene('c3_manuel', { acte: 11, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice, la nuit', garde: 'faible', presents: [] }, [
    N('La bougie brûle tard. Le manuel est ouvert sur ses genoux.'),
    N('Sérieux. Rigoureux. Rédigé avec une froideur de laboratoire. « La gestion des caprices. » « L\'art de briser la volonté par le silence. » « L\'encadrement des jeux. »'),
    P('Chaque page transpire l\'obsession du contrôle. Ça, je connais. Je l\'ai mangée matin et soir pendant six ans.'),
    N('Et puis, entre deux paragraphes secs, des phrases qui ne ressemblent pas aux autres.'),
    N('« L\'enfant cherche une main ferme, mais aussi une oreille attentive. »'),
    N('« Une récompense inattendue vaut parfois plus qu\'un sermon. »'),
    N('« L\'amour, s\'il est bien utilisé, est la meilleure des disciplines. »'),
    P('Bien utilisé.'),
    P('La grande Achenhaus. Élevée par le Leader en personne, avec les autres orphelins. Elle a écrit ce qu\'on lui a fait. Et elle le savait en l\'écrivant.'),
    CHOIX([
      { t: 'Annoter le manuel. Le prendre au sérieux.', tag: 'Rigueur', effets: { colonie: 1, drapeaux: { manuelAnnote: true } }, suite: [
        N('Elle prend la plume. Elle souligne, elle numérote, elle croise les chapitres avec ses propres notes sur l\'enfant.'),
        P('Une méthode. Enfin quelqu\'un qui l\'a écrite. Je n\'aurai plus à tout inventer.')
      ] },
      { t: 'S\'arrêter sur la dernière phrase. Longtemps.', tag: 'Doute', effets: { traits: {}, drapeaux: { manuelDoute: true } }, suite: [
        N('Elle relit la phrase. Puis encore. « Bien utilisé. »'),
        P('Est-ce que quelqu\'un a « bien utilisé » l\'amour sur moi ? Père ? Le centre ? Le Leader, sur Achenhaus ?'),
        P('Et l\'enfant. Est-ce qu\'elle s\'en rendra compte, un jour ? Est-ce qu\'elle m\'en voudra, ou est-ce qu\'elle écrira un manuel ?', 'triste'),
        N('Elle referme le livre sans l\'avoir fini.')
      ] },
      { t: 'Rire. Un rire bref, sans joie.', tag: 'Ironie', effets: {}, suite: [
        N('Un rire lui échappe. Bref, sec, seul dans la chambre.'),
        P('La directrice de la Gestapo m\'explique comment faire aimer une petite fille. Il n\'y a que nous pour produire ce genre de livre.'),
        P('Et que moi pour le lire en entier.')
      ] }
    ]),
    ALLER('c3_visites')
  ]);
})();
