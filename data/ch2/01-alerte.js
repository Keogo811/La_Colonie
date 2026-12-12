/* Chapitre II — Feu sur Vermillon. Scènes 1 à 4 : l'alerte, le jardin, la veille, les parents. */
(function () {
  const LC = window.LA_COLONIE;

  LC.scene('c2_alerte', { debutChapitre: 2, acte: 7, titre: 'Feu sur Vermillon', carte: ['Chapitre II', 'Feu sur Vermillon'], lieu: 'etude', nomLieu: 'Salle d\'étude', garde: 'forte', presents: ['alexandra'] }, [
    EFFETS({ soupcons: -4 }),
    P('Soixante-troisième jour.'),
    N('La craie trace ses derniers signes sur l\'ardoise. Une déclinaison. Der Hund, des Hundes, dem Hund.'),
    D('alexandra', 'neutre', 'Dem Hund… Mademoiselle, pourquoi le chien change de nom quand on lui donne quelque chose ?'),
    A('neutre', 'Il ne change pas de nom. Il change de place dans la phrase.'),
    D('alexandra', 'neutre', 'Comme les gens, alors. Clovis dit que quand Papa entre dans une salle, tout le monde change de place.'),
    P('Elle fait des liens. Elle n\'en fait pas encore assez pour se taire quand il le faut.'),
    D('alexandra', 'joie', 'Et la boîte qui chante ? Elle arrive quand ?'),
    SI(e => e.drapeaux.rapport === 'vide',
      [P('La boîte qui chante. Le QG n\'a rien reçu d\'utile. Il n\'enverra rien d\'utile non plus.')],
      [P('Si le QG est content, avec la prochaine lettre. S\'il ne l\'est pas, jamais.')]),
    A('neutre', 'Quand elle arrivera. Concentrez-vous. Dem Hund.'),
    N('Alexandra soupire et se penche sur sa tablette.'),
    N('C\'est alors que les cris éclatent dans les couloirs.'),
    EFFET('secousse'),
    N('Un fracas de bottes contre les dalles. Des voix pressées. Une porte qui claque, puis une autre.'),
    D('alexandra', 'peur', 'Que se passe-t-il, mademoiselle Stein ?'),
    P('Pas un incendie : on crierait « au feu ». Pas une attaque du château : on entendrait la cloche.'),
    P('Des ordres. Des hommes qui courent vers la cour. Une nouvelle venue de dehors.'),
    CHOIX([
      { t: '« Rangez vos affaires. On ne court pas. Venez. »', tag: 'Calme', effets: { traits: { discipline: 1 } }, suite: [
        A('neutre', 'Rangez votre plume. Fermez l\'encrier. Ensuite, nous irons voir.'),
        D('alexandra', 'surprise', 'Maintenant ? Mais tout le monde court !'),
        A('neutre', 'C\'est pour ça qu\'une duchesse ne court pas. Les gens regardent ce que vous faites quand ils ont peur.'),
        N('L\'enfant ferme l\'encrier d\'une main qui tremble. Puis elle se redresse, la nuque droite.')
      ] },
      { t: 'Lui prendre la main et sortir tout de suite.', tag: 'Instinct', effets: { alexandra: 2 }, suite: [
        N('Adelheid prend la main de l\'enfant sans un mot et l\'entraîne dans le couloir.'),
        P('Ma main a bougé avant ma tête. Une enfant, un bruit de bottes : on la met derrière soi. C\'est ce qu\'on nous a appris pour les civils.'),
        P('Elle n\'est pas une civile. Elle est la mission.')
      ] },
      { t: '« Restez ici. Fermez la porte. Je reviens. »', tag: 'Prudence', effets: { alexandra: -2, soupcons: -1 }, suite: [
        A('neutre', 'Restez ici. Fermez la porte derrière moi.'),
        D('alexandra', 'peur', 'Non ! Je viens avec vous !'),
        N('Elle est déjà dans le couloir, accrochée à la jupe de sa préceptrice.'),
        P('Elle désobéit. Pour la première fois. Parce qu\'elle a peur, et que c\'est moi qu\'elle choisit pour avoir peur à côté.'),
        EFFETS({ alexandra: 3 })
      ] }
    ]),
    LIEU('couloir'),
    N('Dans les couloirs, servantes et valets courent dans tous les sens, portant des seaux, des linges, criant des ordres contradictoires.'),
    N('Un garde passe en trombe, la cuirasse mal ajustée, l\'épée battant contre sa cuisse.'),
    A('neutre', 'Où se trouve le Duc ? J\'ai sa fille avec moi.'),
    V('Une servante', 'Au jardin intérieur, mademoiselle ! Avec le capitaine !'),
    ALLER('c2_jardin')
  ]);

  LC.scene('c2_jardin', { acte: 7, lieu: 'jardin', nomLieu: 'Jardin intérieur', garde: 'forte', presents: ['alexandra', 'duc:inquiet', 'capitaine:fatigue'] }, [
    N('Sous les arcades qui cernent la cour pavée, une petite assemblée s\'est formée. Des chevaliers, des clercs, des servantes qui n\'osent pas partir.'),
    N('Le Duc est debout près du puits. Le capitaine lui parle, couvert de poussière, la cotte de mailles grise de cendre.'),
    D('capitaine', 'fatigue', '… trois villages, Monseigneur. Rondepierre, Malvau, et le hameau de la Cenema. Tous touchés cette nuit.'),
    D('capitaine', 'fatigue', 'Les fermes qui bordent la route de l\'est sont en cendres. Les granges, pillées jusqu\'à la dernière botte de paille.'),
    D('capitaine', 'colere', 'Ceux qui ont résisté ont été tués. Avec les gardes. Les autres ont fui vers les bois.'),
    N('Alexandra serre la main d\'Adelheid. Ou sa manche. Quelque chose.'),
    D('duc', 'inquiet', 'Combien d\'hommes ?'),
    D('capitaine', 'neutre', 'Quatre-vingts, une centaine peut-être. Armés, organisés. Pas des va-nu-pieds affamés. Des déserteurs de l\'ouest, sans doute. Ils savaient quoi prendre, où frapper.'),
    P('Une centaine d\'hommes armés qui traversent une frontière sans être vus. Ce ne sont pas des déserteurs. Les déserteurs se font prendre.'),
    D('duc', 'neutre', 'Et nos gardes aux frontières ?'),
    N('Le capitaine crache sur les pavés.'),
    D('capitaine', 'colere', 'Rien vu, Monseigneur. Pas une trace d\'intrusion. Comme si ces diables étaient sortis de terre.'),
    N('Le Duc balaie l\'assemblée du regard.'),
    D('duc', 'neutre', 'Où est le sénéchal ?'),
    V('Un clerc', 'Parti hier matin, Monseigneur. Il devait inspecter les défenses du côté de Malvau.'),
    V('Une voix', 'Justement le village attaqué…'),
    N('Le murmure passe sous les arcades comme un courant d\'air.'),
    SI(e => e.drapeaux.fraudeExposee || e.drapeaux.fraudePrivee, [
      P('Le sénéchal. Celui dont j\'ai fait refaire les comptes. Parti la veille. Justement là.'),
      P('Les hommes qu\'on humilie ne disparaissent pas. Ils préparent quelque chose.')
    ], [
      P('Le sénéchal. Parti la veille. Justement là. Les coïncidences, ça n\'existe que dans les rapports mal écrits.')
    ]),
    D('capitaine', 'mefiance', 'Peut-être qu\'il défend encore ce qui reste. Peut-être…'),
    N('Il n\'achève pas.'),
    N('Un cavalier entre au galop dans la cour, saute de sa monture, s\'agenouille devant le Duc.'),
    ENTRE('messager', 'neutre'),
    D('messager', 'neutre', 'Monseigneur ! Une ambassade de Reyon approche du château !'),
    D('duc', 'surprise', 'Une ambassade ? À cette heure ?'),
    D('messager', 'neutre', 'Ils disent venir en aide. Le roi de Reyon, votre seigneur lige, a déjà mobilisé une armée. Elle marche vers nos terres. Pour… pour secourir nos paysans.'),
    N('Le Duc échange un regard avec le capitaine. Le capitaine hoche la tête, lentement.'),
    D('duc', 'colereFroide', 'Comme c\'est aimable. Une armée déjà en marche… avant même qu\'on lui demande quoi que ce soit.'),
    P('Une armée ne se lève pas en une nuit. Celle-là était prête avant que les villages brûlent.'),
    SI(e => e.drapeaux.secretReyon || e.drapeaux.offreReyon || e.drapeaux.leDucEtReyon, [
      P('Le prince cadet. Le mariage. Les vallées de l\'Est. Aubrac avait tout dit au banquet, il suffisait d\'écouter.'),
      P('Reyon ne veut pas secourir Vermillon. Reyon veut y entrer.'),
      EFFETS({ drapeaux: { compriseReyon: true } })
    ]),
    D('duc', 'neutre', 'Dites à ces ambassadeurs que j\'apprécie l\'attention de Sa Majesté. Mais que le duché de Vermillon défend ses propres terres.'),
    SORT('messager'),
    D('capitaine', 'sourireCruel', 'Vos ordres, Monseigneur ?'),
    D('duc', 'colere', 'Rassemble tous les hommes d\'armes. Écuyers, chevaliers. On part demain à l\'aube. Ces brigands apprendront ce qu\'il en coûte de toucher à mon duché.'),
    P('Une expédition. Les troupes du duché en mouvement, leur équipement, leur doctrine, leurs chefs.'),
    P('Le QG ne m\'a jamais demandé ça. Le QG n\'aurait jamais osé espérer ça.'),
    P('Il faut que j\'y sois.'),
    CHOIX([
      { t: '« Votre fille me demandera ce qu\'a fait son père. Je veux pouvoir lui répondre avec ce que j\'ai vu. »', tag: 'Manipulation douce', effets: { rel: { duc: 1 }, soupcons: 1, drapeaux: { demande: 'fille' } }, suite: [
        A('neutre', 'Monseigneur. Permettez-moi de vous accompagner. En observatrice.'),
        N('Tous les regards se tournent vers elle. Le Duc écarquille les yeux.'),
        D('duc', 'surprise', 'Vous voulez amener ma fille au combat, maintenant ?'),
        A('neutre', 'Non. Elle restera ici. Mais elle me demandera ce que son père a fait pour ses paysans. Je veux pouvoir lui répondre avec ce que j\'ai vu, pas avec ce qu\'on m\'a raconté.'),
        N('Le Duc regarde sa fille, accrochée à la manche de sa préceptrice.'),
        D('duc', 'neutre', '…Soit.'),
        P('Il a regardé sa fille, pas moi. C\'est elle qui a dit oui.')
      ] },
      { t: '« Les jeux de guerre sont dans le cursus. Je veux apprendre vos méthodes. »', tag: 'Lucidité', effets: e => e.drapeaux.duelGagne ? { soupcons: 5, rel: { capitaine: -1 }, drapeaux: { demande: 'cursus' } } : { soupcons: 2, drapeaux: { demande: 'cursus' } }, suite: [
        A('neutre', 'Monseigneur. Puis-je vous accompagner ? En observatrice.'),
        D('duc', 'surprise', 'Vous souhaitez maintenant amener ma fille au combat ?'),
        A('neutre', 'Non, Monseigneur. Juste observer. Ma culture militaire diffère de la vôtre. Apprendre vos méthodes m\'aidera à mieux enseigner à votre fille.'),
        A('neutre', 'Les jeux de guerre font partie du cursus que je vous ai présenté.'),
        SI(e => e.drapeaux.duelGagne, [
          D('capitaine', 'mefiance', 'Des méthodes, elle en a déjà, Monseigneur. Je les ai sur les côtes.'),
          N('Quelques rires nerveux sous les arcades. Le Duc ne rit pas.'),
          P('Il n\'a pas oublié le duel. Évidemment.', 'colere')
        ]),
        N('Le Duc la dévisage longuement. La méfiance lutte contre la logique dans ses yeux.'),
        D('duc', 'neutre', 'Soit. Mais vous restez près de moi. Sous ma surveillance.')
      ] },
      { t: '« Vous craignez que je voie vos chevaliers perdre, Monseigneur ? »', tag: 'Provocation', effets: e => e.rel.duc >= 3 ? { rel: { duc: 2 }, alexandra: 1, drapeaux: { demande: 'provocation' } } : { rel: { duc: -2 }, soupcons: 6, drapeaux: { demande: 'refus' } }, suite: [
        A('neutre', 'Emmenez-moi, Monseigneur. À moins que vous ne craigniez que je voie vos chevaliers perdre.'),
        N('Un silence de mort sous les arcades. Un chevalier pose la main sur son épée.'),
        SI(e => e.rel.duc >= 5, [
          N('Puis le Duc éclate de rire. Un vrai rire, qui fait sursauter les servantes.'),
          D('duc', 'joie', 'Vous l\'entendez, capitaine ? Elle nous défie ! Soit, mademoiselle. Venez voir mes chevaliers. Et vous me direz ensuite s\'ils perdent.'),
          P('Il aime qu\'on lui tienne tête. Je le savais. Je l\'avais noté au banquet.')
        ], [
          D('duc', 'colere', 'Vous oubliez où vous êtes, mademoiselle Stein. Et devant qui.'),
          D('duc', 'colere', 'Non. Vous resterez au château.'),
          P('Mauvais calcul. Il aime qu\'on lui tienne tête en privé. Pas devant ses chevaliers, un jour de deuil.', 'colere'),
          P('Je ne le connaissais pas assez pour ça.')
        ])
      ] },
      { t: 'Ne rien demander. Attendre qu\'il la remarque.', tag: 'Patience', effets: { soupcons: -2, drapeaux: { demande: 'attente' } }, suite: [
        N('Elle ne dit rien. Elle reste là, sous les arcades, l\'enfant contre elle.'),
        N('C\'est le Duc qui se tourne vers elle, à la fin.'),
        D('duc', 'neutre', 'Mademoiselle Stein. Vous viendrez avec nous.'),
        A('surprise', '…Monseigneur ?'),
        D('duc', 'neutre', 'Je ne laisse pas une étrangère seule avec mes enfants quand je ne suis pas là. Vous serez mieux sous mes yeux que dans mon dos.'),
        P('Il m\'emmène pour me surveiller. Le résultat est le même.')
      ] }
    ]),
    D('duc', 'neutre', 'Alexandra. Va retrouver ta mère et ton frère. Reste avec eux jusqu\'à mon retour.'),
    D('alexandra', 'peur', '…Oui, Papa.'),
    N('L\'enfant lâche la manche d\'Adelheid. Elle se retourne deux fois en traversant la cour.'),
    SORT('alexandra'),
    D('duc', 'neutre', 'Capitaine. Double la garde du château. Personne n\'entre, personne ne sort sans mon accord.'),
    SORT('capitaine'),
    SI(e => e.drapeaux.demande !== 'refus', [
      N('L\'assemblée se disperse. Le Duc regarde sa fille disparaître vers les appartements, puis ses yeux reviennent sur la préceptrice.'),
      D('duc', 'rireMoqueur', 'J\'espère que vos leçons en valent le coup, mademoiselle Stein.')
    ], [
      N('L\'assemblée se disperse. Le Duc ne la regarde plus.')
    ]),
    ALLER('c2_veille')
  ]);

  LC.scene('c2_veille', { acte: 7, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('La nuit tombe sur un château qui ne dort pas. Dans la cour, des forges improvisées. Des chevaux qu\'on ferre. Des voix d\'hommes jusqu\'à minuit.'),
    SI(e => e.drapeaux.demande === 'refus', [
      P('Il ne m\'emmène pas. Cinq cents hommes vont sortir d\'ici à l\'aube, et je les regarderai partir d\'une fenêtre.'),
      N('On frappe. Un page, essoufflé.'),
      V('Le page', 'Mademoiselle Stein. Monseigneur a changé d\'avis. Vous partez avec la troupe à l\'aube. Il a dit… il a dit qu\'il préfère vous savoir sous ses yeux que seule près de ses enfants.'),
      P('Même résultat. Moins de confiance. Plus de gardes autour de moi.'),
      EFFETS({ soupcons: 2, drapeaux: { escorteRenforcee: true } })
    ]),
    N('Elle ouvre sa cachette.'),
    SI(e => e.drapeaux.pistolet, [
      N('La dague dans son fourreau. Et le pistolet, lisse et noir. Trois chargeurs de huit.'),
      P('Neuf millimètres. Contre une cotte de mailles, ça passe. Contre une plaque de bonne facture, je ne sais pas. Personne ne sait. Personne n\'a jamais essayé.'),
      P('Les armures que j\'ai vues dans la cour sont de bonne facture.'),
      CHOIX([
        { t: 'Prendre le pistolet, sous la cape, avec un chargeur.', tag: 'Prudence', effets: { drapeaux: { pistoletPris: true } }, suite: [
          N('Elle glisse le pistolet dans un étui de cuir qu\'elle a cousu elle-même, sous une cape à capuche empruntée aux réserves du château.'),
          P('Une arme de dernier recours. Si je dois m\'en servir, tout le monde l\'entendra.')
        ] },
        { t: 'Le laisser. Un coup de feu, c\'est une signature.', tag: 'Discrétion', effets: { soupcons: -2, drapeaux: { pistoletPris: false } }, suite: [
          N('Elle remet le pistolet dans sa cachette.'),
          P('Un « tonnerre » au milieu d\'une forêt, et cinq cents hommes qui l\'entendent. Je n\'aurais plus rien à expliquer : il n\'y aurait plus d\'explication possible.'),
          P('La dague suffira. Elle a toujours suffi.')
        ] }
      ])
    ], [
      N('La dague, seule, dans son fourreau de cuir.'),
      P('J\'ai rendu le pistolet au lieutenant. J\'avais raison : ici, une lame s\'explique.'),
      P('J\'espère que j\'avais raison.'),
      EFFETS({ drapeaux: { pistoletPris: false } })
    ]),
    N('Elle ajuste la ceinture de cuir sous sa robe. La dague au pommeau gravé d\'un aigle aux ailes déployées. L\'emblème de sa patrie, assez petit pour passer pour un ornement.'),
    N('On frappe. Deux petits coups.'),
    V('Alexandra', 'Mademoiselle Stein ? C\'est moi.'),
    N('Elle cache la ceinture sous l\'oreiller et ouvre. Alexandra est en chemise de nuit, pieds nus, sans la nourrice. Elle a les yeux rouges.'),
    ENTRE('alexandra', 'triste'),
    D('alexandra', 'triste', 'Berthe dort. J\'ai… je voulais vous demander quelque chose.'),
    D('alexandra', 'triste', 'Papa va se battre, demain ?'),
    P('Que répondre à une enfant qui a peur pour son père, quand on part avec lui pour compter ses soldats.'),
    CHOIX([
      { t: '« Je vous le ramènerai. »', tag: 'Promesse', effets: { alexandra: 4, traits: { empathie: 1 }, drapeaux: { promesseDuc: true } }, suite: [
        A('neutre', 'Je vous le ramènerai.'),
        D('alexandra', 'surprise', 'Vous promettez ?'),
        A('neutre', 'Je promets.'),
        P('Une promesse à une enfant. On nous a appris à ne jamais en faire. On ne nous a pas dit pourquoi.'),
        P('Maintenant je sais : parce qu\'après, il faut la tenir.')
      ] },
      { t: '« Je ne promets jamais ce que je ne contrôle pas. »', tag: 'Vérité', effets: { traits: { lucidite: 2 }, alexandra: 1 }, suite: [
        A('neutre', 'Je ne promets jamais ce que je ne contrôle pas, petite duchesse. Mais votre père a cinq cents hommes, et il n\'est pas un imbécile.'),
        D('alexandra', 'neutre', '…C\'est pas une promesse.'),
        A('neutre', 'Non. C\'est mieux. C\'est vrai.'),
        N('L\'enfant réfléchit, longtemps. Puis elle hoche la tête, comme quelqu\'un qui range une chose importante.')
      ] },
      { t: '« Votre père a cinq cents chevaliers et moi. Ce sont les brigands qu\'il faut plaindre. »', tag: 'Humour', effets: { alexandra: 3, traits: { empathie: 1 } }, suite: [
        A('neutre', 'Votre père part avec cinq cents chevaliers. Et avec moi.'),
        A('neutre', 'Si j\'étais vous, je m\'inquiéterais pour les brigands.'),
        D('alexandra', 'surprise', '…'),
        N('Il faut une seconde à l\'enfant pour comprendre que c\'est une plaisanterie. Puis elle rit, un petit rire mouillé de larmes.'),
        D('alexandra', 'rire', 'Vous savez faire des blagues ?'),
        A('neutre', 'Une par an. Vous venez d\'avoir celle de cette année.')
      ] },
      { t: '« Retournez dans votre lit. Ce n\'est pas votre affaire. »', tag: 'Froideur', effets: { alexandra: -4, traits: { discipline: 1 }, drapeaux: { alexRenvoyee: true } }, suite: [
        A('neutre', 'Retournez dans votre lit, petite duchesse. La guerre n\'est pas votre affaire. Pas encore.'),
        D('alexandra', 'triste', '…'),
        N('Les lèvres de l\'enfant tremblent. Elle tourne les talons sans un mot.'),
        P('Elle reviendra me voir. Ou elle ne reviendra plus. Les deux me conviennent.'),
        P('Non. Pas les deux.', 'triste')
      ] }
    ]),
    SI(e => e.jauges.alexandra >= 26 && !e.drapeaux.alexRenvoyee, [
      N('L\'enfant hésite sur le seuil. Puis elle défait le ruban rose de ses cheveux et le lui tend, maladroitement.'),
      D('alexandra', 'neutre', 'Pour que vous ayez quelque chose de moi. Les chevaliers font ça, dans les livres. Les dames leur donnent un ruban.'),
      P('Un ruban. Je ne suis pas un chevalier, et elle n\'est pas ma dame.'),
      CHOIX([
        { t: 'Le prendre. Le nouer à son poignet.', effets: { alexandra: 2, drapeaux: { ruban: true } }, suite: [
          N('Adelheid prend le ruban et le noue autour de son poignet gauche, serré, d\'un nœud de marin.'),
          D('alexandra', 'joie', '…Merci.')
        ] },
        { t: 'Le refuser. « Gardez-le pour un vrai chevalier. »', effets: { alexandra: -2 }, suite: [
          A('neutre', 'Gardez-le pour un vrai chevalier, petite duchesse. Il y en aura.'),
          D('alexandra', 'triste', '…D\'accord.')
        ] }
      ])
    ]),
    SORT('alexandra'),
    N('Les petits pas repartent dans le couloir. Adelheid reste longtemps assise sur le lit.'),
    P('Demain, je compte. Les hommes, les chevaux, les armes, les ordres. Tout.'),
    P('Et je reviens. Pour le rapport.'),
    ALLER('c2_parents')
  ]);

  LC.scene('c2_parents', { acte: 7, lieu: 'appartements', nomLieu: 'Appartements ducaux', adel: false, garde: 'forte', presents: ['duchesse:colere', 'duc:fatigue'] }, [
    D('duchesse', 'colere', 'Tu l\'emmènes.'),
    D('duc', 'fatigue', 'Je l\'emmène.'),
    D('duchesse', 'colere', 'Une étrangère, au milieu de nos chevaliers. Elle va compter nos hommes comme on compte des moutons, Claude.'),
    D('duc', 'neutre', 'Qu\'elle les compte. Ils sont nombreux, ce sera bon pour ceux qui l\'ont envoyée de le savoir.'),
    D('duc', 'neutre', 'Et je ne la laisse pas ici, seule avec nos enfants, pendant que la moitié de la garde est sur les routes.'),
    D('duchesse', 'inquiet', '…'),
    D('duchesse', 'inquiet', 'Et le sénéchal ?'),
    D('duc', 'colereFroide', 'Le sénéchal était à Malvau la veille de l\'attaque. Et Reyon a une armée en marche avant même que la fumée soit retombée.'),
    D('duchesse', 'peur', 'Alors pourquoi partir ? Pourquoi aller exactement là où ils t\'attendent ?'),
    D('duc', 'neutre', 'Parce que si je ne pars pas, demain, chaque village du duché saura que le Duc de Vermillon laisse brûler ses paysans. Et après-demain, Reyon viendra les « secourir ».'),
    N('Un long silence. La Duchesse pose la main sur la joue de son mari.'),
    D('duchesse', 'triste', 'Reviens.'),
    D('duc', 'fatigue', 'Je reviens toujours.'),
    ALLER('c2_armee')
  ]);
})();
