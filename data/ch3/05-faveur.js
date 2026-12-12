/* Chapitre III — scènes 15 à 18 : la délégation, le bal des dix ans, la faveur, la nuit. */
(function () {
  const LC = window.LA_COLONIE;
  const { role } = LC.c3;

  LC.scene('c3_anniversaire', { acte: 14, titre: 'Le prix d\'une faveur', lieu: 'couloir', nomLieu: 'Galerie est, le soir des dix ans', garde: 'forte', presents: [] }, [
    P('Trois cent soixante-cinquième jour.'),
    P('Un an. Un an jour pour jour que je suis entrée dans cette grande salle, sous les regards et les chuchotements.'),
    N('Ce soir, Alexandra a dix ans. Le château est plein comme jamais. Chevaliers, dames parfumées, seigneurs graves, enfants des principautés voisines.'),
    N('Et dans la galerie est, à l\'écart, des manteaux sombres et des brassards rouges. La délégation de la Colonie, comme l\'an dernier.'),
    ENTRE('officier', 'neutre'),
    ENTRE('officiere', 'neutre'),
    N('Le lieutenant de la route. Le même. Il a pris du galon : une étoile de plus au col. Et une femme officier qu\'elle ne connaît pas, au visage fermé.'),
    N('Leurs brassards rouges sont roulés sur eux-mêmes, serrés au-dessus du coude. On ne voit que le rouge, et un bord de blanc.'),
    D('officier', 'neutre', 'Stein. Vous avez l\'air… vivante.'),
    SI(e => e.drapeaux.blessure === 'mutilee' || e.drapeaux.blessure === 'grave', [
      D('officier', 'neutre', 'On nous a parlé de votre main. Montrez.'),
      N('Elle tend la main gauche. Les deux derniers doigts ne se déplient plus.'),
      D('officier', 'mefiance', 'Le Gouverneur a pleuré, quand il a lu ça. Je plaisante. Il a demandé si vous pouviez encore écrire.')
    ]),
    D('officiere', 'froide', 'Faisons court. On nous attend à table.'),
    D('officiere', 'froide', 'Nos éclaireurs sont avancés au sud. Reyon a doublé ses garnisons de la frontière depuis l\'été. Il devient agressif.'),
    D('officier', 'neutre', 'Le Gouverneur pense que Reyon prépare quelque chose contre Vermillon. Ou contre nous. Ou les deux. Nous allons nous activer.'),
    SI(e => e.drapeaux.lettreAuQG || e.drapeaux.rapportReyon, [D('officiere', 'neutre', 'Votre rapport sur le sénéchal et Montclair a beaucoup circulé. On vous cite en réunion, Stein.'), EFFETS({ colonie: 2 })]),
    SI(e => role(e) === 'inquisiteur' || e.drapeaux.agentDefie || e.drapeaux.agentMenti, [
      D('officiere', 'severe', 'On nous a aussi transmis des notes du verrier. Mensonges. Initiatives. Refus d\'ordres.'),
      D('officiere', 'severe', 'Vous êtes l\'agente la mieux placée d\'Argoos, Stein. C\'est la seule raison pour laquelle on vous parle encore.')
    ]),
    D('officier', 'neutre', 'Vous avez quelque chose pour nous ?'),
    CHOIX([
      { t: 'La Duchesse écrit à Reyon pour enquêter sur la Colonie.', tag: 'Information', si: e => e.drapeaux.ecouteAlexandra || e.drapeaux.duchesseEnnemie, effets: { colonie: 4, drapeaux: { duchesseDenoncee: true } }, suite: [
        A('neutre', 'La Duchesse écrit à son cousin Ernald. Elle cherche des espions de Reyon qui connaissent nos montagnes.'),
        D('officiere', 'neutre', 'La mère. Évidemment. Il faudra la surveiller.'),
        D('officiere', 'froide', 'Ou la faire taire, le moment venu.'),
        P('La faire taire. J\'ai donné son nom. Je ne pourrai pas le reprendre.', 'neutre')
      ] },
      { t: 'L\'enfant est prête pour la suite. L\'examen l\'a prouvé.', tag: 'Résultats', si: e => e.drapeaux.examenTriomphe || e.drapeaux.examenReussi, effets: { colonie: 3 }, suite: [
        A('neutre', 'L\'enfant est prête. L\'examen l\'a prouvé devant toute la cour. Le Duc me donne plus d\'autorité.'),
        D('officier', 'joie', 'Le Gouverneur va aimer ça.'),
        D('officiere', 'neutre', 'Et elle ? Elle vous aime ?'),
        A('neutre', 'Oui.'),
        P('Je l\'ai dit sans hésiter. C\'est ce qui m\'inquiète.')
      ] },
      { t: 'Demander des nouvelles de son père.', tag: 'Famille', effets: e => role(e) === 'inquisiteur' ? { famille: -2 } : { famille: 2 }, suite: [
        A('neutre', 'Mon père. Comment va-t-il ?'),
        SI(e => role(e) === 'inquisiteur', [
          D('officiere', 'froide', 'Il travaille. Il travaillera tant que vous travaillerez.'),
          P('Une réponse. Une menace. La même phrase.', 'colere')
        ], [
          D('officier', 'neutre', 'Il va bien. Il gère la ferme collective. Il a demandé une photographie de vous. On lui a dit que ce n\'était pas possible.'),
          P('Une photographie. Ici, personne ne sait ce que c\'est.')
        ])
      ] },
      { t: '« Rien que vous ne sachiez déjà. »', tag: 'Réserve', effets: { colonie: -1 }, suite: [
        A('neutre', 'Rien que vous ne sachiez déjà, lieutenant. Le verrier vous a tout dit.'),
        D('officier', 'mefiance', 'Le verrier dit beaucoup de choses. J\'aurais aimé les entendre de vous.')
      ] }
    ]),
    N('Un bruit de petits pas derrière elle. Quelqu\'un qui court, puis qui ralentit.'),
    P('Alexandra.'),
    SORT('officier'), SORT('officiere'),
    ENTRE('alexandra', 'surprise'),
    N('Elle est là, dans sa robe de fête, à dix pas. Elle a entendu. Combien ?'),
    D('alexandra', 'neutre', 'Qui sont ces personnes ? Vos amis ?'),
    CHOIX([
      { t: '« Des camarades de ma patrie. Nous parlions de l\'avenir. Et vous en faites partie. »', tag: 'Inclusion', effets: { alexandra: 5, colonie: 2 }, suite: [
        A('neutre', 'Non. Ce sont des camarades de ma patrie. Nous parlions des projets d\'avenir. Et vous en faites partie.'),
        N('Elle passe la main dans les boucles de l\'enfant. Une caresse brève, mais réelle.'),
        D('alexandra', 'joie', '…Moi ?'),
        P('Elle rayonne. Incluse dans mes projets. Importante pour mes camarades.'),
        P('Elle ne sait pas quels projets. Moi non plus, pas tout à fait.')
      ] },
      { t: '« Des marchands de mon pays. Ils parlent de grain et de prix. »', tag: 'Mensonge', effets: { alexandra: -1, soupcons: -1 }, suite: [
        A('neutre', 'Des marchands de mon pays. Ils parlent de grain et de prix. Rien d\'intéressant.'),
        D('alexandra', 'mefiance', 'Ils parlaient de Reyon. Et de « s\'activer ».'),
        P('Elle a entendu. Elle sait que je mens. Elle me laisse mentir.')
      ] },
      { t: '« Des soldats. Reyon devient dangereux, et ils viennent nous en parler. »', tag: 'Vérité', effets: { alexandra: 3, traits: { lucidite: 1 }, soupcons: 2 }, suite: [
        A('neutre', 'Des soldats de ma patrie. Reyon devient dangereux, pour votre père et pour nous. Ils sont venus me le dire.'),
        D('alexandra', 'inquiet', '…Il va y avoir la guerre ?'),
        A('neutre', 'Peut-être. Pas ce soir. Ce soir, vous avez dix ans.')
      ] }
    ]),
    ALLER('c3_bal')
  ]);

  LC.scene('c3_bal', { acte: 14, lieu: 'fete', nomLieu: 'Grande salle, la fête', garde: 'forte', presents: ['alexandra:joie', 'garcon:rire'] }, [
    N('La grande salle déborde. Des gâteaux, des plats fumants, des fleurs partout. La Duchesse commande les servantes comme un général.'),
    N('Exactement la même salle qu\'il y a un an. Les mêmes bannières. Le même baron rougeaud, un peu plus rouge. La même comtesse en pourpre, qui la salue cette fois d\'un petit signe de tête.'),
    P('Il y a un an, ils riaient de mon accent. Ce soir, ils s\'écartent quand je passe. Ce n\'est pas du respect. C\'est de la prudence. C\'est mieux.'),
    N('Au buffet, les enfants des seigneurs parlent de sucreries, de chiens de chasse, de vêtements. Pas de leçons. Alexandra rit.'),
    N('Un garçon de son âge s\'est approché. Il compare la taille de leurs mains. Il rit facilement.'),
    D('garcon', 'rire', 'Je suis un fils du royaume de Germie. Mon père a trois châteaux et un ours.'),
    D('alexandra', 'rire', 'Le capitaine de Papa a tué un ours. Enfin, c\'est Clovis qui le dit.'),
    ENTRE('duc', 'fatigue'),
    ENTRE('envoyeReyon', 'neutre'),
    N('Le Duc arrive, accompagné d\'un homme raide aux couleurs de Reyon. Il prend sa fille par l\'épaule et l\'écarte doucement du garçon.'),
    N('Il n\'a pas l\'air en colère. Il a l\'air de quelqu\'un à qui on l\'a demandé.'),
    SORT('duc'), SORT('envoyeReyon'), SORT('garcon'),
    N('Alexandra reste plantée là. Puis elle sent quelqu\'un derrière elle.'),
    D('alexandra', 'joie', 'Mademoiselle Stein !'),
    N('Elle se jette contre sa robe. Comme d\'habitude, la préceptrice ne rend pas le câlin. Mais l\'enfant a l\'habitude.'),
    D('alexandra', 'neutre', 'Pourquoi on m\'a éloignée du garçon ?'),
    CHOIX([
      { t: 'La vérité : Reyon craint une alliance avec Germie.', tag: 'Vérité', effets: { alexandra: 4, traits: { lucidite: 1 } }, suite: [
        A('neutre', 'Parce que votre père a subi la pression de l\'envoyé du roi de Reyon. Ils ont peur que vous vous approchiez d\'un enfant de Germie.'),
        A('neutre', 'Ils redoutent que, plus tard, vous l\'aimiez, et qu\'une alliance naisse de ça.'),
        N('Alexandra cligne des yeux.'),
        D('alexandra', 'neutre', '…Voilà pourquoi je vous aime bien. Vous dites la vérité. Les autres inventent toujours des histoires compliquées.'),
        P('La vérité, quand elle sert. Le reste du temps, des histoires compliquées. Elle ne fait pas encore la différence.')
      ] },
      { t: '« Votre père a ses raisons. Ne lui en voulez pas. »', tag: 'Loyauté', effets: { rel: { duc: 1 }, alexandra: 1 }, suite: [
        A('neutre', 'Votre père a ses raisons, petite duchesse. Ce soir, il porte le poids d\'un duché entier. Ne lui en voulez pas.'),
        D('alexandra', 'moue', 'Mais c\'est quoi, ses raisons ?'),
        A('neutre', 'Demandez-les-lui. Demain.')
      ] }
    ]),
    N('Le moment de la danse arrive. Les enfants se cherchent, se choisissent. Alexandra reste assise.'),
    D('alexandra', 'triste', 'Je ne veux pas créer d\'ennuis à Papa.'),
    CHOIX([
      { t: '« Ne prenez pas mes paroles trop au sérieux. Dansez avec qui vous souhaitez. »', tag: 'Liberté', effets: { alexandra: 3, colonie: 1, drapeaux: { danseGermie: true } }, suite: [
        A('neutre', 'Ne prenez pas mes paroles trop au sérieux. Dansez avec qui vous souhaitez.'),
        D('alexandra', 'joie', 'Vous êtes géniale, mademoiselle Stein !'),
        P('Une danse avec Germie, sous les yeux de Reyon. Ça ne coûte rien à la Colonie. Ça coûte un peu à Reyon.')
      ] },
      { t: '« Dansez avec l\'envoyé de Reyon. Montrez-lui que vous n\'avez pas peur. »', tag: 'Provocation', effets: { alexandra: 1, rel: { duc: 1 }, traits: { discipline: 1 } }, suite: [
        A('neutre', 'Allez inviter l\'envoyé de Reyon. Un adulte. Devant tout le monde. Montrez-lui que l\'héritière de Vermillon n\'a peur de personne.'),
        D('alexandra', 'surprise', '…Lui ? Il a une tête de hareng.'),
        A('neutre', 'Raison de plus.'),
        N('L\'homme raide devient cramoisi quand une enfant de dix ans lui tend la main devant la cour entière. Il n\'ose pas refuser. Le Duc cache un sourire derrière sa coupe.')
      ] },
      { t: '« Votre père vous a donné un ordre. Restez assise. »', tag: 'Discipline', effets: { alexandra: -3, traits: { discipline: 1 } }, suite: [
        A('neutre', 'Votre père vous a donné une consigne. Une duchesse la respecte, même quand elle est injuste.'),
        D('alexandra', 'triste', '…Oui, mademoiselle.'),
        N('Elle reste assise toute la danse. Elle regarde les autres. Elle ne pleure pas.')
      ] }
    ]),
    SI(e => e.drapeaux.promesseFaveur && (e.drapeaux.examenTriomphe || e.drapeaux.examenReussi), [
      D('alexandra', 'neutre', 'Mademoiselle Stein… Puis-je demander ma faveur, maintenant ?'),
      A('neutre', 'Oui, jeune duchesse.'),
      D('alexandra', 'neutre', 'Je voudrais vous appeler Adelheid. Et plus seulement mademoiselle Stein.')
    ], [
      SI(e => e.drapeaux.promesseGramophone && (e.drapeaux.examenTriomphe || e.drapeaux.examenReussi), [
        D('alexandra', 'joie', 'La boîte qui chante est dans ma chambre depuis trois jours ! Clovis est jaloux !'),
        D('alexandra', 'neutre', 'Mais… je voudrais autre chose, aussi. Même si c\'est pas une faveur.')
      ]),
      D('alexandra', 'neutre', 'Mademoiselle… J\'ai dix ans, maintenant. Est-ce que je peux vous appeler Adelheid ?')
    ]),
    CHOIX([
      { t: '« Très bien, petite duchesse. »', tag: 'Accord', effets: { alexandra: 5, drapeaux: { appelleAdelheid: true } }, suite: [
        A('neutre', 'Très bien, petite duchesse.'),
        D('alexandra', 'joie', 'Et toi, Adelheid, tu m\'appelles Sophie !'),
        CHOIX([
          { t: '« Non. J\'ai promis une faveur, pas deux. »', tag: 'Distance', effets: { traits: { discipline: 1 } }, suite: [
            A('neutre', 'Non. J\'ai promis une faveur, pas deux.'),
            N('Elle fait la moue. Puis elle rit.'),
            P('Sophie, c\'est le nom de sa famille. Celui de son père, le soir, au coin du feu. Je ne le prendrai pas. Pas encore.')
          ] },
          { t: '« …Sophie. »', tag: 'Abandon', effets: { alexandra: 6, traits: { empathie: 2 }, drapeaux: { appelleSophie: true } }, suite: [
            A('neutre', '…Sophie.'),
            N('L\'enfant se fige. Puis elle se jette contre elle, et cette fois, une main se pose sur son dos. Une seconde.'),
            P('Je n\'aurais pas dû. C\'est le nom que son père lui donne. Maintenant, c\'est aussi le mien.', 'triste'),
            P('Le manuel parle de ça. Page cent douze. « L\'appropriation du nom intime. » Je ne l\'ai pas fait pour la page cent douze.')
          ] }
        ])
      ] },
      { t: '« Quand vous aurez réussi votre premier conseil. Pas avant. »', tag: 'Exigence', effets: { alexandra: -1, traits: { discipline: 2 }, drapeaux: { adelheidPlusTard: true } }, suite: [
        A('neutre', 'Quand vous aurez tenu votre premier conseil devant les vassaux de votre père. Pas avant.'),
        D('alexandra', 'moue', 'Mais ça sera dans des années !'),
        A('neutre', 'Alors vous aurez des années pour le mériter.'),
        N('Elle boude cinq minutes. Puis elle revient s\'asseoir à côté d\'elle, comme si de rien n\'était.')
      ] }
    ]),
    SI(e => e.drapeaux.danseGermie, [
      N('Puis elle prend la main du garçon de Germie, et ils dansent. Il fait des pas maladroits. Elle rit.'),
      N('L\'homme de Reyon fronce les sourcils vers le Duc. Le Duc regarde ailleurs.')
    ]),
    ALLER('c3_fin')
  ]);

  LC.scene('c3_fin', { acte: 14, lieu: 'jardin-nuit', nomLieu: 'Jardin intérieur, la nuit', garde: 'faible', presents: ['alexandra:fatigue'] }, [
    N('La fête se termine tard. Les invités repartent par grappes, les torches s\'éteignent une à une.'),
    N('Alexandra sort de la grande salle en tenant fort la main de sa préceptrice. La main froide. La main abîmée, peut-être.'),
    N('Elle ne la serre pas. Ce n\'est pas grave.'),
    SI(e => e.drapeaux.appelleAdelheid, [
      D('alexandra', 'fatigue', 'Bonne nuit, Adelheid.'),
      P('Adelheid. Personne ne m\'a appelée comme ça depuis Père.')
    ], [
      D('alexandra', 'fatigue', 'Bonne nuit, mademoiselle Stein.')
    ]),
    SORT('alexandra'),
    N('Elle reste seule dans le jardin. Les lanternes. Le puits. Les étoiles au-dessus des arcades.'),
    N('Au-dessus de la porte des appartements, les nouvelles fenêtres de verre reflètent les lanternes. Le château brille, ce soir, comme il n\'a jamais brillé.'),
    P('Du verre de la Colonie à toutes les fenêtres. Un oiseau sur une enseigne au village. Un film dans une boîte. Une enfant qui m\'appelle par mon prénom, ou presque.'),
    P('Un an. On nous avait dit qu\'il en faudrait cinq pour poser les fondations.'),
    SI(e => e.drapeaux.agentNomme, [
      ENTRE('agent', 'neutre'),
      N('Une silhouette sous les arcades. Des lunettes qui accrochent la lumière d\'une lanterne.'),
      SI(e => e.drapeaux.agentRole === 'allie', [D('agent', 'neutre', 'Belle soirée, Stein. Le verre de l\'aile des appartements sera posé avant l\'hiver. Ensuite, je reste au village. On aura besoin de moi.')]),
      SI(e => e.drapeaux.agentRole === 'evaluateur', [D('agent', 'neutre', 'Mon rapport part demain. Il sera… nuancé. Comme vous.')]),
      SI(e => e.drapeaux.agentRole === 'inquisiteur', [D('agent', 'froide', 'Mon rapport part demain. Je reste. On m\'a demandé de rester.')]),
      SORT('agent')
    ]),
    SI(e => e.drapeaux.lotharTue || e.drapeaux.lotharTueAgent, [P('Au pied du chemin de ronde nord, les pierres sont sèches, ce soir.', 'triste')]),
    SI(e => e.drapeaux.lotharEloigne, [P('À Rondepierre, un garçon monte la garde devant un couvent, et sa mère lui apporte de la soupe.')]),
    SI(e => e.drapeaux.lotharProtege || e.drapeaux.lotharRecrute, [P('Lothar est de garde devant la salle d\'étude. Il m\'a saluée, le poing sur le cœur. Il ne sait pas ce que ça m\'a coûté.')]),
    P('Un an. Elle tient debout. Elle compte sans boulier. Elle joue aux échecs, elle a vu le fondateur pleurer dans la plaine, elle danse avec qui elle veut.'),
    P('Le Gouverneur appellera ça une réussite.'),
    P('Moi, je ne sais plus très bien comment appeler ça.'),
    FIN()
  ]);

  LC.bilans[3] = function (e) {
    const l = [], d = e.drapeaux;
    l.push({ allie: 'Konrad Vogel est venu en allié. Le QG te fait confiance.', evaluateur: 'Konrad Vogel est venu t\'évaluer. Son rapport sera nuancé.', inquisiteur: 'Konrad Vogel est venu t\'inspecter. Il reste au château.' }[d.agentRole] || '');
    if (d.lotharTue) l.push('Tu as poussé Lothar du chemin de ronde.');
    else if (d.lotharTueAgent) l.push('Tu as laissé le verrier s\'occuper de Lothar.');
    else if (d.lotharEloigne) l.push('Tu as envoyé Lothar à Rondepierre, près de sa mère.');
    else if (d.lotharRecrute) l.push('Lothar renseigne la Colonie sans le savoir.');
    else if (d.lotharProtege) l.push('Tu as protégé Lothar contre le Parti.');
    l.push(d.film === 'fondateur' ? 'Alexandra a vu le film du fondateur.' : d.film === 'inconnue' ? 'Alexandra a vu Hambourg détruite.' : 'Alexandra a vu des chevaux dans la plaine, et rien d\'autre.');
    l.push(d.examenTriomphe ? 'L\'examen a été un triomphe. Le Duc s\'est incliné devant toi.' : d.examenReussi ? 'L\'examen a été une réussite.' : 'L\'examen a déçu le Duc.');
    if (d.appelleSophie) l.push('Elle t\'appelle Adelheid. Tu l\'appelles Sophie.');
    else if (d.appelleAdelheid) l.push('Elle t\'appelle Adelheid.');
    if (d.duchesseEnnemie || d.duchesseDenoncee) l.push('La Duchesse est devenue une ennemie' + (d.duchesseDenoncee ? ', et la Colonie connaît son nom.' : '.'));
    else if (d.confidenceDuchesse2) l.push('La Duchesse te croit à moitié.');
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}. Le chapitre IV n'est pas encore écrit.`);
    return l.filter(Boolean);
  };
})();
