/* Chapitre III — scènes ajoutées : le faucon, la seconde bobine, Clovis, la cour d'armes, le violon, le Duc la nuit. */
(function () {
  const LC = window.LA_COLONIE;
  const { role, blessee } = LC.c3;

  LC.scene('c3_faucon', { acte: 11, lieu: 'cour', nomLieu: 'Pied de la tour nord', garde: 'forte', presents: ['alexandra:joie'] }, [
    D('alexandra', 'joie', 'Mademoiselle ! Le faucon de Papa est toujours en haut de la tour nord ! Trois jours ! Le fauconnier dit qu\'il va mourir de faim, il ne veut pas descendre !'),
    D('alexandra', 'neutre', 'Vous savez tout. Vous savez comment on fait descendre un faucon ?'),
    P('Je sais comment on fait descendre un homme d\'une tour. Un faucon, non.'),
    N('Au sommet de la tour, une tache grise sur un créneau. Le fauconnier, en bas, agite un leurre de plumes et de viande au bout d\'une corde. L\'oiseau ne bouge pas.'),
    CHOIX([
      { t: 'Monter. Avec la viande. Et l\'enfant.', tag: 'Aventure', effets: { alexandra: 4, soupcons: 1, drapeaux: { faucon: 'monte' } }, suite: [
        A('neutre', 'Venez. On monte.'),
        D('alexandra', 'surprise', 'Pour de vrai ?'),
        N('Cent douze marches. La préceptrice compte à voix basse, l\'enfant compte avec elle, de plus en plus essoufflée.'),
        LIEU('jardin'),
        N('En haut, le vent. La vallée entière, rousse d\'automne. Le faucon, à trois créneaux d\'elles, les plumes gonflées, l\'œil fixe.'),
        A('neutre', 'Ne le regardez pas dans les yeux. Il croira que vous êtes un prédateur. Regardez à côté. Et ne bougez plus.'),
        N('Elle pose la viande sur le créneau voisin. Elle recule d\'un pas. Elle attend.'),
        N('Une minute. Cinq. Le vent. L\'enfant qui retient son souffle à côté d\'elle.'),
        N('Puis le faucon saute. Un battement d\'ailes. Il est sur la viande.'),
        SI(blessee, [
          N('Elle tend sa main gauche, gantée du gant du fauconnier. La main abîmée. L\'oiseau y monte sans hésiter, comme si elle ne valait pas moins qu\'une autre.'),
          P('Elle ne sait plus tenir une plume correctement. Elle tient un faucon.')
        ], [
          N('Elle tend la main gantée. L\'oiseau y monte, les serres serrées sur le cuir, l\'œil toujours fixe.')
        ]),
        D('alexandra', 'joie', 'Vous l\'avez eu ! Vous l\'avez eu !'),
        A('neutre', 'C\'est lui qui m\'a eue. Il avait faim. Il fallait seulement que quelqu\'un vienne le chercher sans lui faire peur.'),
        P('Je ne parle pas du faucon. Elle ne le sait pas.'),
        LIEU('cour'),
        N('En bas, le fauconnier pleure presque. Le soir, le Duc apprend l\'histoire. Il rit pendant tout le dîner.'),
        EFFETS({ rel: { duc: 1 } })
      ] },
      { t: '« Laissez-le. Il redescendra quand il aura assez faim. »', tag: 'Patience', effets: { traits: { discipline: 1 } }, suite: [
        A('neutre', 'Laissez-le. Il redescendra quand il aura assez faim.'),
        D('alexandra', 'triste', 'Et s\'il meurt avant ?'),
        A('neutre', 'Alors c\'est qu\'il préférait mourir libre là-haut que vivre attaché en bas.'),
        D('alexandra', 'colere', 'C\'est horrible, ce que vous dites.'),
        N('Le lendemain matin, le faucon est sur le perchoir du fauconnier. Il a eu faim. Alexandra ne dit rien, mais elle regarde sa préceptrice d\'un air étrange toute la journée.'),
        P('Il est redescendu. Ils redescendent toujours. C\'est ça que je voulais lui apprendre, et elle a entendu autre chose.')
      ] },
      { t: 'Montrer au fauconnier comment faire. Le laisser monter, lui.', tag: 'Méthode', effets: { alexandra: 1, colonie: 1, drapeaux: { faucon: 'fauconnier' } }, suite: [
        A('neutre', 'Votre leurre ne sert à rien d\'ici. Montez. Posez la viande sur le créneau voisin, pas sous son nez. Ne le regardez pas. Attendez.'),
        V('Le fauconnier', 'Et vous savez ça d\'où, vous ?'),
        A('neutre', 'D\'un livre.'),
        N('Le fauconnier monte en grognant. Une heure plus tard, il redescend avec l\'oiseau au poing, et une expression qu\'il ne s\'explique pas.'),
        P('Les manuels de dressage. On nous les faisait lire au centre. Les chiens, les chevaux, les faucons. Et un chapitre sur les enfants.')
      ] }
    ]),
    SORT('alexandra'),
    ALLER('c3_dejeuner')
  ]);

  LC.scene('c3_seconde_bobine', { acte: 12, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Le lendemain, le verrier passe mesurer une fenêtre. Il en a déjà mesuré trois fois.'),
    ENTRE('agent', 'neutre'),
    SI(e => e.drapeaux.film === 'fondateur', [D('agent', 'neutre', 'Le fondateur. Bien. Comment a-t-elle réagi ?')], [D('agent', 'mefiance', 'On m\'a dit que vous aviez passé la bobine de la plaine. Ou la mauvaise. Pas celle du fondateur.')]),
    D('agent', 'neutre', 'La deuxième bobine. « Le grenier. » Le Gouverneur tient à ce qu\'elle la voie avant l\'hiver.'),
    N('Il pose l\'étui rond sur la table. Elle le connaît, ce film. Tout le monde le connaît, à la Colonie.'),
    N('Un grenier plein de grain. Des rats qui entrent par une fissure. Puis d\'autres, puis d\'autres encore, jusqu\'à ce qu\'il n\'y ait plus de grain. Les enfants du fermier qui ont faim. Et le chat qui vient, à la fin, et qui nettoie le grenier.'),
    P('On nous le passait à six ans. Je n\'ai compris qui étaient les rats qu\'à douze.'),
    CHOIX([
      { t: 'Le lui montrer. C\'est l\'ordre.', tag: 'Obéissance', effets: { colonie: 5, traits: { empathie: -1 }, drapeaux: { filmGrenier: 'montre' } }, suite: [
        A('neutre', 'Je le lui montrerai demain.'),
        D('agent', 'neutre', 'Bien.'),
        SORT('agent'),
        LIEU('film-prison'),
        N('Le lendemain, dans le noir, la petite duchesse regarde les rats envahir le grenier. Elle regarde le chat.'),
        SI(e => e.traits.empathie >= 13, [
          V('Alexandra', 'Mais… les rats, ils avaient faim aussi, non ? Pourquoi le chat les tue tous ? Même les petits ?'),
          P('Même les petits. On ne m\'avait jamais posé la question. On ne me l\'aurait jamais permis.'),
          CHOIX([
            { t: '« Parce que si on en laisse un seul, ils reviennent tous. »', tag: 'Doctrine', effets: { colonie: 2, traits: { empathie: -1, discipline: 1 } }, suite: [
              A('neutre', 'Parce que si on en laisse un seul, petite duchesse, ils reviennent tous. C\'est la leçon.'),
              V('Alexandra', '…D\'accord.'),
              P('Elle a dit « d\'accord ». Elle n\'est pas d\'accord. Elle le sera peut-être à douze ans.')
            ] },
            { t: '« Bonne question. Gardez-la. »', tag: 'Silence', effets: { traits: { lucidite: 1 } }, suite: [
              A('neutre', 'Bonne question. Gardez-la pour vous.'),
              P('Je lui apprends à garder les questions. C\'est ce que j\'aurais voulu qu\'on m\'apprenne. Ou qu\'on ne m\'apprenne pas.')
            ] }
          ])
        ], [
          V('Alexandra', 'Le chat est fort. Il protège le grenier. Comme les soldats de Papa.'),
          P('Elle a retenu le chat. Le Parti a gagné une soirée.')
        ]),
        LIEU('chambre')
      ] },
      { t: '« Pas maintenant. Elle n\'est pas prête. Elle poserait des questions. »', tag: 'Délai', effets: e => role(e) === 'inquisiteur' ? { colonie: -5, drapeaux: { filmGrenier: 'refuse' } } : { colonie: -1, drapeaux: { filmGrenier: 'reporte' } }, suite: [
        A('neutre', 'Pas maintenant. Elle n\'est pas prête. Elle poserait des questions que vous n\'aimeriez pas entendre.'),
        D('agent', 'mefiance', 'Quelles questions ?'),
        A('neutre', 'Pourquoi le chat tue même les petits.'),
        SI(e => role(e) === 'inquisiteur', [
          D('agent', 'colereFroide', 'Vous protégez l\'enfant contre la doctrine. Je le noterai, Stein.'),
          P('Il le notera. Il note tout.')
        ], [
          D('agent', 'neutre', '…Vous la connaissez mieux que moi. Au printemps, alors.'),
          P('Au printemps. J\'ai gagné un hiver. Pour qui ?')
        ]),
        SORT('agent')
      ] },
      { t: 'Le lui montrer, mais commenter à sa façon : les rats sont Reyon.', tag: 'Détournement', effets: { colonie: 2, traits: { lucidite: 1 }, drapeaux: { filmGrenier: 'reyon' } }, suite: [
        A('neutre', 'Je le lui montrerai. À ma façon.'),
        D('agent', 'mefiance', 'Quelle façon ?'),
        A('neutre', 'Elle a un ennemi bien réel à trois jours de cheval. Les rats auront les bottes de Reyon. Le grain sera Vermillon. Elle comprendra mieux, et plus vite.'),
        D('agent', 'neutre', '…Pas mal. Le Gouverneur appréciera l\'adaptation.'),
        SORT('agent'),
        P('Une même bobine. Un autre ennemi. Ce que le Parti m\'a appris, c\'est qu\'on peut mettre n\'importe qui à la place des rats.'),
        P('C\'est peut-être la chose la plus dangereuse que je sache.')
      ] }
    ]),
    ALLER('c3_lothar')
  ]);

  LC.scene('c3_clovis', { acte: 12, lieu: 'etude', nomLieu: 'Salle d\'étude', garde: 'faible', presents: [] }, [
    N('Les cours ont repris. Un matin, à l\'heure de la leçon, Alexandra est en retard.'),
    N('C\'est Clovis qui se tient sur le seuil. Sept ans, les boucles en bataille, une épée de bois à la ceinture. Il ne dit rien. Il la regarde.'),
    ENTRE('clovis', 'moue'),
    D('clovis', 'moue', 'Alexandra dit que vous savez tout.'),
    A('neutre', 'Alexandra exagère.'),
    D('clovis', 'moue', 'Elle sait compter dans sa tête. Elle sait des mots en langue bizarre. Elle sait jouer à un jeu de rois. Moi je sais rien.'),
    D('clovis', 'triste', 'Papa dit que c\'est elle, l\'héritière, peut-être. Pas moi. Parce qu\'elle est savante.'),
    P('Le fils. L\'héritier naturel d\'un duché, à sept ans, qui sent déjà qu\'on l\'écarte.'),
    P('Un rival pour Alexandra, dans dix ans. Ou un allié. Ça se décide peut-être ce matin.'),
    CHOIX([
      { t: '« Assieds-toi. Une leçon. Une seule. »', tag: 'Générosité', effets: { rel: { duchesse: 2, duc: 1 }, drapeaux: { clovisEleve: true } }, suite: [
        A('neutre', 'Assieds-toi. Une leçon. Une seule.'),
        D('clovis', 'surprise', '…Pour de vrai ?'),
        N('Elle lui apprend à compter jusqu\'à cent en allemand. Il se trompe à « siebzehn », rit, recommence. Quand Alexandra arrive, il récite fièrement jusqu\'à vingt.'),
        D('alexandra', 'moue', 'C\'est MA préceptrice.'),
        A('neutre', 'Je ne suis à personne, petite duchesse. Et votre frère sera duc de quelque chose, un jour. Mieux vaut qu\'il sache compter.'),
        P('Le soir, la Duchesse croise la préceptrice dans un couloir. Elle ne dit rien. Mais pour la première fois, elle incline la tête.')
      ] },
      { t: '« Ta sœur a travaillé. Toi, tu as joué au chat. »', tag: 'Dureté', effets: { traits: { discipline: 1 }, drapeaux: { clovisRancune: true } }, suite: [
        A('neutre', 'Ta sœur a travaillé pendant que tu courais après les chats. Ce n\'est pas une injustice. C\'est une conséquence.'),
        D('clovis', 'larmes', '…T\'es méchante.'),
        N('Il part en courant. Il croise sa sœur dans le couloir et la bouscule sans un mot.'),
        P('Il s\'en souviendra. Les garçons qu\'on humilie à sept ans font de mauvais vassaux à vingt.')
      ] },
      { t: '« Demande au capitaine de t\'apprendre l\'épée. C\'est ce qu\'un duc doit savoir. »', tag: 'Orientation', effets: { rel: { capitaine: 1, duc: 1 }, drapeaux: { clovisEpee: true } }, suite: [
        A('neutre', 'Ta sœur apprend les livres. Toi, apprends l\'épée. Demande au capitaine. Un duc doit savoir les deux, et il faut deux personnes pour tout savoir.'),
        D('clovis', 'joie', 'Le capitaine ? Celui qui a tué l\'ours ?'),
        A('neutre', 'Celui-là.'),
        N('Il part en courant, l\'épée de bois battant contre ses jambes.'),
        P('Une épée pour le frère, les livres pour la sœur. Un duché qui se partage déjà, sans le savoir.')
      ] }
    ]),
    SORT('clovis'),
    ALLER('c3_cour_capitaine')
  ]);

  LC.scene('c3_cour_capitaine', { acte: 12, lieu: 'cour', nomLieu: 'Cour d\'armes', garde: 'forte', presents: ['capitaine:neutre'] }, [
    N('Un après-midi froid. La cour d\'armes est vide, sauf le capitaine qui affûte une lame sur la meule.'),
    N('Les étincelles sautent sur les pavés. Le bruit de la pierre contre l\'acier remplit la cour, régulier, presque apaisant.'),
    P('Le seul homme du château qui me regarde comme on regarde une lame : pour savoir de quel côté elle coupe.'),
    SI(e => e.drapeaux.clovisEpee, [N('Dans un coin, Clovis frappe un mannequin de paille avec son épée de bois, la langue entre les dents. Le capitaine lui jette un coup d\'œil de temps en temps, et grogne une correction.')]),
    SI(e => e.drapeaux.duelGagne, [
      D('capitaine', 'rire', 'Demoiselle. Vous me devez une revanche.'),
      SI(blessee, [
        D('capitaine', 'neutre', '…Mais pas avec cette main, je suppose.'),
        A('neutre', 'Avec l\'autre.'),
        D('capitaine', 'surprise', 'Vous êtes sérieuse ?'),
        CHOIX([
          { t: 'Prendre l\'épée de bois de la main droite. Et perdre, cette fois.', tag: 'Humilité', effets: { rel: { capitaine: 2 }, soupcons: -3 }, suite: [
            N('Elle prend l\'épée de la main droite. Elle tient, deux passes. À la troisième, il la désarme.'),
            D('capitaine', 'neutre', 'Nous sommes quittes.'),
            A('neutre', 'Nous sommes quittes.'),
            P('Il a vu que je ne retenais rien, cette fois. Il le sait. Il est content quand même.')
          ] },
          { t: 'Prendre l\'épée de la main droite. Et gagner quand même.', tag: 'Orgueil', effets: { rel: { capitaine: 1 }, soupcons: 6 }, suite: [
            N('Elle prend l\'épée de la main droite. Elle recule, laisse venir, pivote sur sa jambe faible comme la première fois.'),
            N('Le plat de sa lame sur sa nuque. Une seule fois.'),
            D('capitaine', 'surprise', '…De la main droite.'),
            P('Stupide. Une deuxième fois. Il va écrire ça quelque part, dans sa tête, à côté de la douille et du tonnerre.', 'colere')
          ] }
        ])
      ], [
        CHOIX([
          { t: 'Accepter. Perdre, cette fois. Proprement.', tag: 'Humilité', effets: { rel: { capitaine: 2 }, soupcons: -3 }, suite: [
            N('Elle prend l\'épée. Trois passes. Elle se laisse toucher à l\'épaule.'),
            D('capitaine', 'neutre', 'Vous vous êtes laissée toucher.'),
            A('neutre', 'Nous sommes quittes, capitaine.'),
            D('capitaine', 'rire', '…Nous sommes quittes.')
          ] },
          { t: 'Refuser. « Une fois suffit. »', tag: 'Réserve', effets: { rel: { capitaine: 0 } }, suite: [
            A('neutre', 'Une fois suffit, capitaine. La deuxième, ce serait de l\'orgueil.'),
            D('capitaine', 'neutre', 'Ou de la prudence.')
          ] }
        ])
      ])
    ], [
      D('capitaine', 'neutre', 'Demoiselle. On dit que vous avez tué quatre hommes dans la forêt.'),
      A('neutre', 'On dit beaucoup de choses.'),
      D('capitaine', 'neutre', 'Le jeune Clovis veut apprendre l\'épée. Sa sœur veut apprendre l\'arc. Elle dit que c\'est vous qui le lui avez conseillé.'),
      CHOIX([
        { t: '« Apprenez-lui. Une duchesse doit savoir se défendre. »', tag: 'Conseil', effets: { rel: { capitaine: 1 }, traits: { discipline: 1 }, drapeaux: { alexandraArc: true } }, suite: [
          A('neutre', 'Apprenez-lui, capitaine. Une duchesse qui sait tirer n\'a pas besoin qu\'on la protège en permanence.'),
          D('capitaine', 'neutre', 'La Duchesse ne sera pas d\'accord.'),
          A('neutre', 'La Duchesse a appris à se tenir droite à dix ans. Elle a appris le reste plus tard. Demandez-lui si elle aurait aimé l\'apprendre plus tôt.'),
          D('capitaine', 'rire', 'Vous êtes une diablesse, demoiselle.')
        ] },
        { t: '« Ce n\'est pas moi. Elle a ses propres idées. »', tag: 'Modestie', effets: { soupcons: -1 }, suite: [
          A('neutre', 'Ce n\'est pas moi. Elle a ses propres idées, maintenant.'),
          D('capitaine', 'neutre', 'Hm. C\'est vous qui les lui avez données, ces idées.')
        ] }
      ])
    ]),
    SORT('capitaine'),
    ALLER('c3_violon')
  ]);

  LC.scene('c3_violon', { acte: 12, lieu: 'etude', nomLieu: 'Salle d\'étude, le soir', garde: 'faible', presents: ['alexandra:neutre'] }, [
    N('Le violon est sorti de sa boîte pour la première fois. Bois sombre, cordes neuves, l\'odeur de la colophane.'),
    D('alexandra', 'surprise', 'C\'est quoi ?'),
    A('neutre', 'Un violon. Un instrument de ma patrie.'),
    SI(blessee, [
      N('Elle pose l\'instrument sous son menton, par habitude. La main gauche cherche le manche. Les doigts.'),
      N('Le pouce. L\'index. Le majeur, à moitié. Les deux derniers ne se posent pas sur la corde.'),
      N('La note sort fausse. Aigre. Comme un chat qu\'on écrase.'),
      P('Douze ans de violon. Le centre en faisait jouer à toutes les filles de la promotion. Il me reste trois doigts.', 'triste'),
      D('alexandra', 'triste', 'Votre main… vous pouvez plus jouer ?'),
      CHOIX([
        { t: '« Non. Alors c\'est vous qui jouerez. Pour moi. »', tag: 'Transmission', effets: { alexandra: 5, traits: { empathie: 1, discipline: 1 } }, suite: [
          A('neutre', 'Non. Alors c\'est vous qui jouerez. Pour moi.'),
          N('Elle lui met l\'instrument dans les mains. Elle place les petits doigts sur les cordes, un à un, de sa main valide.'),
          A('neutre', 'Là. Et là. Tirez l\'archet. Doucement.'),
          N('Une note. Fausse. Puis une autre, presque juste.'),
          D('alexandra', 'determination', 'Je vais apprendre. Et je jouerai tout ce que vous ne pouvez plus jouer.'),
          P('Elle le pense. Les enfants pensent tout ce qu\'ils disent. C\'est ce qui les rend si faciles à tenir.'),
          P('Et si difficiles à lâcher.', 'triste')
        ] },
        { t: 'Ranger le violon. « Il servira pour vos leçons. Pas pour moi. »', tag: 'Fierté', effets: { traits: { discipline: 1 } }, suite: [
          N('Elle range le violon dans sa boîte, d\'un geste sec.'),
          A('neutre', 'Il servira pour vos leçons. Pas pour moi.'),
          D('alexandra', 'triste', '…D\'accord.'),
          P('Je ne joue pas devant elle avec trois doigts. Je ne lui montre pas ce qui est cassé.')
        ] }
      ])
    ], [
      N('Elle pose l\'instrument sous son menton. Une gamme, puis un air lent, une valse des montagnes que personne ici n\'a jamais entendue.'),
      D('alexandra', 'surprise', '…'),
      N('L\'enfant ne bouge plus. Elle n\'ose même pas respirer.'),
      D('alexandra', 'joie', 'Apprenez-moi. S\'il vous plaît. Apprenez-moi ça.'),
      A('neutre', 'Ça prendra des années.'),
      D('alexandra', 'determination', 'J\'ai des années.'),
      EFFETS({ alexandra: 3, traits: { discipline: 1 } })
    ]),
    SORT('alexandra'),
    ALLER('c3_duc_nuit')
  ]);

  LC.scene('c3_duc_nuit', { acte: 12, lieu: 'bureau', nomLieu: 'Cabinet du Duc, la nuit', garde: 'forte', nuit: true, presents: ['duc:fatigue'] }, [
    N('Une nuit d\'automne, le Duc la fait appeler. Il n\'a pas de chandelle neuve. Il n\'a pas dormi.'),
    D('duc', 'fatigue', 'Asseyez-vous, mademoiselle Stein. Ce n\'est pas au sujet de ma fille. Pas directement.'),
    N('Sur la table, les registres refaits ligne par ligne depuis la mort du sénéchal. Le nouvel intendant écrit petit et propre. Les colonnes tombent juste.'),
    D('duc', 'neutre', 'Le duché a gagné un tiers de revenus depuis qu\'on compte honnêtement. Un tiers. Pendant des années, j\'ai cru que nous étions pauvres.'),
    P('Il était volé. Ce n\'est pas pareil. Il commence à le comprendre.'),
    SI(e => e.drapeaux.lettreDuc, [
      D('duc', 'colereFroide', 'Je relis cette lettre tous les soirs. Le transfert de mon duché au sénéchal. Par la grâce du roi.'),
      D('duc', 'fatigue', 'Je ne peux pas la montrer. Si je la montre, c\'est la guerre avec mon suzerain, et j\'ai cinq cents hommes.')
    ], [
      D('duc', 'colereFroide', 'Reyon a doublé ses garnisons à la frontière. Il envoie des « observateurs » à chaque fête. Il m\'a fait écarter ma fille d\'un garçon de Germie comme on écarte un chiot.')
    ]),
    D('duc', 'neutre', 'Vous venez d\'un pays qui… qui s\'est installé là où personne ne l\'attendait. Vous avez des voisins aussi. Comment fait-on, chez vous, quand le suzerain est un loup ?'),
    P('Il demande conseil à l\'espionne de ses voisins. Sur ses autres voisins.'),
    CHOIX([
      { t: '« On attend. On compte ses hommes. On se trouve des amis que le loup n\'attend pas. »', tag: 'Conseil', effets: { rel: { duc: 2 }, colonie: 3, drapeaux: { ducConseille: true } }, suite: [
        A('neutre', 'On attend, Monseigneur. On compte ses hommes, ses greniers, ses routes. Et on se trouve des amis que le loup n\'attend pas.'),
        D('duc', 'neutre', '…Des amis comme vous ?'),
        A('neutre', 'Je ne suis qu\'une préceptrice.'),
        D('duc', 'rire', 'Bien sûr.'),
        P('Il vient de penser à la Colonie comme à un allié contre Reyon. Le Gouverneur attendait cette nuit depuis un an.')
      ] },
      { t: '« Chez nous, on mord le loup avant qu\'il morde. »', tag: 'Provocation', effets: { rel: { duc: 1 }, soupcons: 3 }, suite: [
        A('neutre', 'Chez nous, on mord le loup avant qu\'il morde.'),
        D('duc', 'surprise', 'Avec cinq cents hommes ?'),
        A('neutre', 'Avec ce qu\'on a. Un loup qui saigne réfléchit.'),
        D('duc', 'neutre', 'Vous parlez comme mon père. Il est mort à quarante ans.')
      ] },
      { t: '« Je ne peux pas vous conseiller là-dessus, Monseigneur. Ce n\'est pas ma place. »', tag: 'Prudence', effets: { soupcons: -3 }, suite: [
        A('neutre', 'Ce n\'est pas ma place, Monseigneur. Je ne suis qu\'une étrangère dans votre maison.'),
        D('duc', 'fatigue', 'Justement. Vous êtes la seule ici qui ne me doive rien.'),
        P('Il le répète depuis le premier soir. Il a tort depuis le premier soir.')
      ] }
    ]),
    D('duc', 'fatigue', 'Allez dormir. Et… merci. Pour Sophie.'),
    ALLER('c3_neige')
  ]);
})();
