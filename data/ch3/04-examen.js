/* Chapitre III — scènes 12 à 14 : la préparation, l'examen, après l'examen. */
(function () {
  const LC = window.LA_COLONIE;
  const { role } = LC.c3;
  const reussi = (e, cle) => { e.drapeaux.examen = e.drapeaux.examen || {}; e.drapeaux.examen[cle] = true; };
  const score = e => Object.keys(e.drapeaux.examen || {}).length;
  const focus = (e, f) => e.drapeaux.focus === f;

  LC.scene('c3_preparation', { acte: 13, titre: 'L\'examen', lieu: 'bureau', nomLieu: 'Cabinet du Duc', garde: 'forte', presents: ['duc:neutre'] }, [
    P('Trois cent dixième jour.'),
    N('Les arbres de la vallée sont en fleurs. Dans moins de deux mois, l\'héritière aura dix ans.'),
    N('Elle se tient devant le Duc, dans le cabinet, comme le premier soir.'),
    A('neutre', 'Monseigneur. Je vous demande un examen. Public. Que vous puissiez juger les progrès de votre fille par vous-même, et non par mes rapports.'),
    D('duc', 'surprise', 'Un examen ? Devant la cour ?'),
    CHOIX([
      { t: '« Devant des lettrés que vous choisirez. Si elle échoue, je pars. »', tag: 'Enjeu', effets: { rel: { duc: 2 }, soupcons: -2, drapeaux: { enjeuDepart: true } }, suite: [
        A('neutre', 'Devant des lettrés que vous choisirez vous-même. Pas moi. Et si elle échoue, je pars.'),
        D('duc', 'neutre', '…Vous êtes sûre de vous.'),
        A('neutre', 'Je suis sûre d\'elle.'),
        D('duc', 'joie', 'Soit. J\'écris à maître Hartwig et à l\'abbé de Senne. Ils ont jugé les fils de la moitié des princes du sud.')
      ] },
      { t: '« Votre femme doute. Qu\'elle voie de ses propres yeux. »', tag: 'Calcul', effets: { rel: { duc: 1, duchesse: -1 } }, suite: [
        A('neutre', 'Votre épouse doute de mon enseignement, Monseigneur. Qu\'elle voie de ses propres yeux. Les preuves valent mieux que les disputes.'),
        D('duc', 'fatigue', 'Les disputes… vous les entendez aussi, hein.'),
        D('duc', 'neutre', 'Soit. Deux lettrés. Que personne ne puisse dire que c\'était arrangé.')
      ] },
      { t: '« Les princes voisins doivent savoir ce que vaut l\'héritière de Vermillon. »', tag: 'Ambition', effets: { rel: { duc: 1 }, colonie: 2, soupcons: 2 }, suite: [
        A('neutre', 'Les cours voisines parlent de votre fille comme d\'une enfant à marier. Qu\'elles apprennent ce qu\'elle vaut. Reyon aussi.'),
        D('duc', 'colereFroide', '…Reyon aussi.'),
        D('duc', 'neutre', 'Soit. Mais ce sera un examen honnête. Deux lettrés que je choisirai.')
      ] }
    ]),
    SORT('duc'),
    LIEU('etude'),
    N('Alexandra apprend la nouvelle deux jours avant. Elle pâlit. Elle ne mange plus.'),
    ENTRE('alexandra', 'peur'),
    D('alexandra', 'peur', 'Et si je me trompe ? Devant Papa ? Devant tout le monde ?'),
    SI(e => !e.drapeaux.gramophone, [N('Le violon et l\'échiquier sont arrivés avec les caisses du verrier. Elle a appris les deux en cachette, le soir, en même temps que les films.')]),
    CHOIX([
      { t: '« Réussissez, et je vous accorderai une faveur. N\'importe laquelle, sans condition. »', tag: 'Faveur', effets: { alexandra: 4, drapeaux: { promesseFaveur: true } }, suite: [
        A('neutre', 'Réussissez, et je vous accorderai ce que vous voudrez. N\'importe quelle faveur, sans condition.'),
        D('alexandra', 'surprise', 'N\'importe laquelle ?'),
        A('neutre', 'N\'importe laquelle.'),
        N('L\'angoisse se change en autre chose dans les yeux verts. Un petit feu. La détermination.')
      ] },
      { t: '« Si vous réussissez, vous aurez le gramophone pour vous seule une semaine. »', tag: 'Récompense', effets: { alexandra: 2, drapeaux: { promesseGramophone: true } }, suite: [
        A('neutre', 'Si vous réussissez, la boîte qui chante sera à vous seule pendant une semaine. Dans votre chambre.'),
        D('alexandra', 'joie', 'Une semaine entière ?!'),
        P('Une récompense précise. On ne promet pas l\'infini à une enfant. Le manuel le dit, page quarante.')
      ] },
      { t: '« Vous n\'avez pas besoin de récompense. Vous êtes prête. »', tag: 'Confiance', effets: { traits: { discipline: 1 }, alexandra: 1 }, suite: [
        A('neutre', 'Vous n\'avez pas besoin de récompense. Vous êtes prête. C\'est tout ce qui compte.'),
        D('alexandra', 'neutre', '…Vous le croyez vraiment ?'),
        A('neutre', 'Je ne dis jamais ce que je ne crois pas. Devant vous.')
      ] }
    ]),
    P('Deux jours. Je ne peux pas tout revoir. Il faut choisir.'),
    CHOIX([
      { t: 'Les échecs. Une partie préparée, coup par coup.', tag: 'Stratégie', effets: { drapeaux: { focus: 'echecs' }, traits: { lucidite: 1 } }, suite: [
        N('Deux jours penchées sur l\'échiquier. Une ouverture, un sacrifice de tour, un mat en six coups. Encore. Encore.'),
        D('alexandra', 'neutre', 'Je sacrifie la tour… et il prend… et je… échec et mat.')
      ] },
      { t: 'Le violon. Un morceau simple, joué juste.', tag: 'Discipline', effets: { drapeaux: { focus: 'violon' }, traits: { discipline: 1 } }, suite: [
        N('Deux jours de gammes. Les doigts de l\'enfant saignent un peu au bout. Elle ne se plaint pas.'),
        D('alexandra', 'neutre', 'Si je tire trop, elle casse. Si je tire pas assez, elle sonne pas.'),
        A('neutre', 'Retenez cette phrase. Vous en aurez besoin.')
      ] },
      { t: 'La parole. Apprendre à parler devant une salle.', tag: 'Rhétorique', effets: { drapeaux: { focus: 'discours' }, traits: { empathie: 1 } }, suite: [
        N('Deux jours à parler debout, face au mur, puis face à la nourrice, puis face à Clovis, qui s\'ennuie et fait des grimaces.'),
        D('alexandra', 'neutre', 'Et si je ne sais plus quoi dire ?'),
        A('neutre', 'Alors dites ce que vous pensez vraiment. C\'est ce qui se retient le mieux.')
      ] },
      { t: 'Les pièges. Les questions retorses des lettrés.', tag: 'Lucidité', effets: { drapeaux: { focus: 'pieges' }, traits: { lucidite: 1 } }, suite: [
        N('Deux jours de questions absurdes. Si tout le monde ment, qui dit vrai ? Peut-on obéir à un ordre de désobéir ?'),
        D('alexandra', 'rire', 'C\'est des questions de fou, mademoiselle !'),
        A('neutre', 'Ce sont des questions de lettré. C\'est pareil.')
      ] }
    ]),
    SORT('alexandra'),
    ALLER('c3_examen')
  ]);

  LC.scene('c3_examen', { acte: 13, lieu: 'examen', nomLieu: 'Grande salle d\'apparat', garde: 'forte', presents: ['duc:neutre', 'duchesse:mefiance', 'lettre1:neutre', 'alexandra:peur'] }, [
    N('La grande salle a été préparée comme pour une audience de justice. Les tentures tirées. Les sièges alignés. La table des juges au pied du dais.'),
    N('Deux lettrés : maître Hartwig, maigre et voûté, et l\'abbé de Senne, qui a l\'air de s\'ennuyer déjà.'),
    SI(e => e.drapeaux.agentNomme, [N('Sur la galerie, un verrier mesure une fenêtre. Très lentement.')]),
    N('Alexandra, en robe claire, triture le ruban de sa manche. Une perle de sueur descend le long de sa tempe.'),
    P('Ne me regarde pas. Regarde-les. C\'est eux qu\'il faut convaincre.'),
    EFFETS({ fn: e => { e.drapeaux.examen = {}; } }),

    D('lettre1', 'neutre', 'Répétez après moi, jeune duchesse. Sept, cheval, quarante-deux, Germie, onze, saule, trois.'),
    SI(e => e.traits.discipline >= 5 || e.traits.lucidite >= 6, [
      D('alexandra', 'neutre', 'Sept, cheval, quarante-deux, Germie, onze, saule, trois.'),
      D('lettre1', 'surprise', 'À rebours.'),
      D('alexandra', 'neutre', 'Trois, saule, onze, Germie, quarante-deux, cheval, sept.'),
      D('lettre1', 'neutre', 'Par ordre alphabétique, les mots seulement.'),
      D('alexandra', 'neutre', 'Cheval, Germie, saule.'),
      N('Le lettré hausse les sourcils. Il note quelque chose.'),
      EFFETS({ fn: e => reussi(e, 'memoire') })
    ], [
      D('alexandra', 'peur', 'Sept, cheval, quarante… quarante-deux, Germie… onze… et… et…'),
      N('Un silence. Le lettré attend. La Duchesse décroise les jambes.'),
      D('alexandra', 'peur', '…trois.'),
      D('lettre1', 'neutre', 'Il manquait le saule. Passons.')
    ]),

    D('lettre1', 'neutre', 'Que voyez-vous ?'),
    N('Il lui montre trois dessins à la plume. Une étoile. Une roue dentée. Un levier.'),
    SI(e => e.traits.lucidite >= 4.5, [
      D('alexandra', 'neutre', 'Cette étoile est fixe : on peut s\'y guider la nuit. Cette roue en fait tourner une autre, plus vite ou plus lentement selon leur taille.'),
      D('alexandra', 'neutre', 'Et si on place une pierre sous un bâton, on soulève plus lourd que soi. Mon… ma préceptrice dit qu\'avec un levier assez long, on soulèverait le château.'),
      N('L\'abbé de Senne ne s\'ennuie plus.'),
      EFFETS({ fn: e => reussi(e, 'mecanique') })
    ], [
      D('alexandra', 'neutre', 'Une étoile. Une roue. Un… un bâton ?'),
      D('lettre1', 'neutre', 'À quoi sert-il ?'),
      D('alexandra', 'neutre', 'À… marcher ?'),
      N('Quelques rires étouffés au fond de la salle.'),
      P('Je ne lui ai jamais parlé des leviers. J\'ai cru avoir le temps.')
    ]),

    D('duc', 'neutre', 'Un discours, Sophie. Sur l\'honneur. Ce que tu veux.'),
    N('Alexandra se lève. Elle se tient droite. Elle cherche les yeux de sa préceptrice, les trouve, et se lance.'),
    SI(e => e.traits.empathie >= 13 || focus(e, 'discours'), [
      D('alexandra', 'neutre', 'L\'honneur, c\'est tenir sa parole même quand c\'est difficile. C\'est une règle, pas un droit.'),
      D('alexandra', 'determination', 'Un seigneur sans honneur n\'a que des murs. Il n\'a pas de gens. Et quand il y a le feu, les murs, ça ne sert à rien. Il faut des gens.'),
      SI(e => e.drapeaux.parleAuxEnfants || e.drapeaux.arretCoups, [D('alexandra', 'neutre', 'Comme l\'homme de Herrel, ou la petite fille sans souliers. Si on ne tient pas parole avec eux, ils n\'ont plus de raison de tenir la leur.')]),
      D('duc', 'surprise', '…À neuf ans. Et déjà capable de définir ce que tant d\'hommes oublient.'),
      EFFETS({ fn: e => reussi(e, 'discours') })
    ], [
      D('alexandra', 'neutre', 'L\'honneur est une valeur. Il consiste à tenir sa parole. Un seigneur sans honneur n\'a pas de légitimité.'),
      N('Juste. Sec. Récité.'),
      D('duchesse', 'mepris', 'Des définitions. Tout cela manque de poésie. On l\'éduque comme un moulin qui tourne.')
    ]),

    N('On apporte un échiquier miniature. Le jury n\'y voit qu\'un jeu étranger. L\'abbé de Senne, qui en a vu un à Reyon, accepte de jouer.'),
    ENTRE('lettre2', 'neutre'),
    SI(e => focus(e, 'echecs') || e.traits.lucidite >= 7, [
      N('En moins de cinq minutes, l\'enfant place ses pièces, sacrifie une tour, force la victoire.'),
      EFFET('secousse'),
      D('alexandra', 'determination', 'Échec et mat.'),
      N('Sa petite main a claqué sur la table. Le Duc éclate d\'un rire franc.'),
      D('duc', 'rire', 'Voilà ma fille ! Une stratège en germe !'),
      D('duchesse', 'colere', 'Ce sont des jeux de guerre, Claude. Pas pour une enfant. Vous la formez comme un garçon.'),
      D('duc', 'neutre', 'Laisse-moi être fier de ma fille. Elle sera peut-être mon héritière.'),
      N('La Duchesse lui écrase le pied de son talon. Il ne bronche pas.'),
      EFFETS({ fn: e => reussi(e, 'echecs') })
    ], [
      N('La partie dure longtemps. Alexandra perd une tour sans le vouloir, puis la dame. Elle se mord la lèvre.'),
      D('lettre2', 'neutre', 'Échec et mat, jeune duchesse. Mais vous avez tenu vingt coups. Je connais des comtes qui n\'en tiennent pas dix.'),
      D('alexandra', 'triste', '…Merci, mon père.')
    ]),
    SORT('lettre2'),

    D('lettre1', 'neutre', 'Dernière question. Tu dois me dire la vérité, mais à chaque fois que tu réponds, tu dois mentir. Alors, petite, que choisis-tu ?'),
    N('Un rire bas parcourt la salle. Le piège est trop gros pour une enfant.'),
    N('Alexandra fronce les sourcils. Elle réfléchit. Longtemps.'),
    SI(e => e.traits.lucidite >= 6.5 || focus(e, 'pieges'), [
      D('alexandra', 'neutre', 'Je choisis de ne rien dire. Comme ça, je n\'ai ni à mentir ni à dire la vérité. Le silence, c\'est ma réponse.'),
      N('Le lettré reste figé. Le Duc applaudit, seul, et le claquement de ses paumes résonne comme un coup de canon dans la salle figée.'),
      EFFETS({ fn: e => reussi(e, 'paradoxe') })
    ], [
      N('Elle ouvre la bouche. La referme. Elle regarde sa préceptrice, perdue.'),
      P('Elle ne trouve pas. Elle va pleurer, devant tout le monde.'),
      CHOIX([
        { t: 'Porter un doigt à ses lèvres. Discrètement.', tag: 'Signe', effets: e => e.rel.duchesse <= -2 ? { soupcons: 4, rel: { duchesse: -1 } } : { soupcons: 1 }, suite: [
          N('Adelheid se gratte la lèvre, du bout de l\'index. Un geste de rien.'),
          SI(e => e.traits.lucidite >= 4.5, [
            D('alexandra', 'surprise', '…'),
            D('alexandra', 'neutre', 'Je… je choisis de ne rien dire. Le silence. Comme ça je ne mens pas, et je ne dis pas la vérité.'),
            N('Le lettré hoche la tête. Le Duc sourit.'),
            EFFETS({ fn: e => reussi(e, 'paradoxe') }),
            SI(e => e.rel.duchesse <= -2, [N('La Duchesse, elle, regarde la préceptrice. Elle a vu le doigt sur les lèvres.')])
          ], [
            D('alexandra', 'peur', 'Vous… vous avez mal aux dents, mademoiselle ?'),
            N('Cette fois, toute la salle rit. Alexandra devient écarlate.'),
            EFFETS({ alexandra: -2 })
          ])
        ] },
        { t: 'Ne rien faire. Elle doit trouver seule.', tag: 'Exigence', effets: { traits: { discipline: 1 } }, suite: [
          D('alexandra', 'peur', 'Je… je ne sais pas.'),
          D('lettre1', 'neutre', 'C\'est une réponse honnête. C\'est déjà quelque chose.'),
          N('L\'enfant baisse la tête. Ses oreilles sont rouges.')
        ] }
      ])
    ]),

    SI(e => score(e) >= 2 || focus(e, 'violon'), [
      D('alexandra', 'neutre', 'Père… Mère… Puis-je montrer quelque chose ?'),
      N('On lui apporte le violon. Lisse, sombre, inconnu de tous ici.'),
      SI(e => focus(e, 'violon') || e.traits.discipline >= 6.5, [
        N('Quelques notes hésitantes. Puis une petite mélodie claire. Le son, nouveau et étrange, emplit la salle. Les juges se regardent, ébahis.'),
        D('alexandra', 'neutre', 'J\'ai appris que cet instrument ne chante que s\'il est bien réglé. Si on tire trop fort la corde, elle casse. Si on la laisse trop lâche, elle ne sonne pas.'),
        D('alexandra', 'determination', 'La discipline, c\'est pareil. Trop dure, elle brise. Trop molle, elle ne fait rien. Mais juste, elle donne de la musique.'),
        N('Adelheid se permet un sourire de fierté, sans filtre. L\'élève le voit. Elle se redresse encore.'),
        EXPR('adel', 'joie'),
        EFFETS({ fn: e => reussi(e, 'violon') })
      ], [
        N('Le violon grince. Un chat qu\'on écrase, dira Clovis plus tard. Mais elle va jusqu\'au bout du petit air, rouge, obstinée.'),
        N('Le Duc rit, attendri. Même la Duchesse a un pli au coin de la bouche.')
      ])
    ]),
    ALLER('c3_examen_apres')
  ]);

  LC.scene('c3_examen_apres', { acte: 13, lieu: 'examen', nomLieu: 'Grande salle d\'apparat', garde: 'forte', presents: ['duc:neutre', 'duchesse:mefiance', 'alexandra:neutre'] }, [
    SI(e => score(e) >= 5, [
      N('Un silence pesant. Puis le Duc se lève, lentement.'),
      D('duc', 'joie', 'En avance de plusieurs années… Vous ne m\'aviez pas menti, mademoiselle Stein.'),
      D('duc', 'joie', 'Je le dis sans détour : voir ma fille dépasser l\'esprit de princes plus âgés qu\'elle me rend plus heureux que je ne saurais le dire.'),
      N('Il s\'incline légèrement vers la préceptrice. Devant toute la cour.'),
      EFFETS({ rel: { duc: 2 }, alexandra: 5, colonie: 5, soupcons: -3, drapeaux: { examenTriomphe: true } })
    ]),
    SI(e => score(e) >= 3 && score(e) < 5, [
      D('duc', 'neutre', 'C\'est… remarquable. Pas parfait. Remarquable.'),
      D('duc', 'joie', 'Sophie, viens ici. Je suis fier de toi.'),
      EFFETS({ rel: { duc: 1 }, alexandra: 3, colonie: 3, drapeaux: { examenReussi: true } })
    ]),
    SI(e => score(e) < 3, [
      D('duc', 'neutre', 'Bien. C\'était… courageux, Sophie.'),
      N('Il dit « courageux ». Il ne dit pas « remarquable ».'),
      D('duchesse', 'neutre', 'Elle a neuf ans, Claude. Elle a fait ce qu\'une enfant de neuf ans peut faire. Peut-être qu\'on peut la laisser en être une, maintenant.'),
      SI(e => e.drapeaux.enjeuDepart, [
        D('duc', 'neutre', 'Vous aviez dit que vous partiriez, si elle échouait.'),
        A('neutre', 'Je l\'ai dit.'),
        D('duc', 'fatigue', 'Elle n\'a pas échoué. Elle n\'a pas réussi non plus. Restez. Et faites mieux.'),
        EFFETS({ soupcons: 4 })
      ]),
      EFFETS({ alexandra: -2, colonie: -3, drapeaux: { examenRate: true } })
    ]),
    SI(e => score(e) >= 3, [
      D('duc', 'neutre', 'Mademoiselle Stein, je vous confirme dans votre charge. Plus d\'autorité, plus de liberté. Et une récompense, bien sûr. Cent marcs d\'or.'),
      CHOIX([
        { t: 'Refuser. « Ma prime initiale suffit. »', tag: 'Désintéressement', effets: { rel: { duc: 1 }, soupcons: -2 }, suite: [
          A('neutre', 'Ma prime initiale suffit, Monseigneur.'),
          D('duc', 'surprise', 'Personne ne refuse cent marcs.'),
          A('neutre', 'Je ne suis pas venue pour l\'or. Je vous l\'ai dit le premier jour, à un homme de Reyon.'),
          P('Une préceptrice qui refuse l\'or n\'a rien à se faire pardonner. C\'est ce qu\'il pensera.')
        ] },
        { t: 'Accepter. Le verrier saura quoi en faire.', tag: 'Pragmatisme', effets: { colonie: 3, soupcons: 1, drapeaux: { orExamen: true } }, suite: [
          A('neutre', 'Merci, Monseigneur.'),
          P('Cent marcs. De quoi payer des langues dans les tavernes de Reyon, des chevaux, des silences.'),
          P('Le Duc finance l\'espionnage de son propre duché. Il ne le saura jamais.')
        ] }
      ])
    ]),
    D('duchesse', 'colereFroide', 'Cette éducation la rend… inhumaine.'),
    D('duc', 'colere', 'Pourquoi te plains-tu autant ? Ne vois-tu pas que notre fille est une prodige ? Tu devrais la féliciter, pas la critiquer.'),
    D('duc', 'colere', 'Mets-toi à sa place. Que va-t-elle comprendre ? « Je me fais gronder dès que je progresse, autant rester ignorante » ?'),
    D('duchesse', 'triste', 'Elle n\'a plus d\'enfance, Claude. Elle vit comme une élève parfaite, et plus comme ma fille.'),
    N('Alexandra, le cœur gonflé, cherche les regards de ses parents qui se disputent. Puis celui de sa préceptrice.'),
    CHOIX([
      { t: 'Lui sourire. Lui pincer la joue. « Félicitations, petite duchesse. »', tag: 'Fierté', effets: { alexandra: 4, traits: { empathie: 1 } }, suite: [
        A('joie', 'Félicitations, petite duchesse. Très beau travail.'),
        N('Elle lui pince la joue. Un geste qu\'elle n\'a jamais fait. L\'enfant devient écarlate de bonheur.'),
        P('C\'est là, seulement, qu\'elle a trouvé le sourire qu\'elle attendait.')
      ] },
      { t: 'Un hochement de tête. Rien de plus, devant la cour.', tag: 'Retenue', effets: { traits: { discipline: 1 } }, suite: [
        N('Adelheid incline la tête. Une fois. Devant la cour, rien de plus.'),
        N('Alexandra lui rend le hochement, très sérieuse. Elle a compris que c\'était beaucoup.')
      ] },
      { t: 'La renvoyer vers sa mère d\'un regard.', tag: 'Générosité', effets: { rel: { duchesse: 2 }, alexandra: 1 }, suite: [
        N('Adelheid ne sourit pas. Elle tourne les yeux vers la Duchesse, puis revient vers l\'enfant. Un signe.'),
        N('Alexandra hésite. Puis elle va vers sa mère, et lui prend la main.'),
        D('duchesse', 'surprise', '…'),
        P('Une mère qu\'on laisse gagner une fois tolère qu\'on gagne les autres.')
      ] }
    ]),
    SI(e => e.drapeaux.agentNomme, [
      N('Sur la galerie, le verrier range son mètre. Il ne regarde pas en bas.'),
      SI(e => e.drapeaux.examenTriomphe, [P('Ce soir, il écrira que la phase deux avance plus vite que prévu.')], [P('Ce soir, il écrira. Je ne sais pas quoi.')])
    ]),
    ALLER('c3_anniversaire')
  ]);
})();
