/* Chapitre I — scènes 19 à 21 : la tournée des terres, le bourg, la halle aux registres. */
(function () {
  const LC = window.LA_COLONIE;

  LC.scene('c1_tournee', { acte: 5, titre: 'Des leçons et des comptes', lieu: 'grande-salle', nomLieu: 'Grande salle, au départ', garde: 'forte', presents: ['duchesse', 'alexandra', 'duc'] }, [
    N('Le Duc a accepté le cursus. Mais il a posé sa condition : avant les livres, la terre.'),
    D('duc', 'neutre', 'Une duchesse doit savoir ce qu\'elle gouverne. Nous faisons la tournée des villages. Vous venez, mademoiselle Stein. Vous lui expliquerez ce qu\'elle voit.'),
    P('Les villages, les routes, les moulins, les greniers. Ce que le QG me réclame depuis deux mois. Offert par le Duc lui-même.'),
    N('Dans la grande salle, les serviteurs bouclent les dernières sacoches. La Duchesse, pâle sous son voile, pose une main sur l\'épaule de sa fille.'),
    D('duchesse', 'inquiet', 'Souviens-toi, Alexandra. Si tu ne comprends pas quelque chose, viens me…'),
    P('Me demander. Et chaque question qu\'elle posera à sa mère sera une réponse qui ne viendra pas de moi.'),
    CHOIX([
      { t: 'Couper : « Non, Altesse. C\'est à moi qu\'elle doit poser ses questions. »', effets: { rel: { duchesse: -2, duc: 0 }, traits: { discipline: 1 }, colonie: 1, drapeaux: { coupeDuchesse: true } }, suite: [
        A('neutre', 'Non, Altesse. Si la jeune duchesse a une question, c\'est à moi qu\'elle doit la poser. J\'ai charge de sa formation.'),
        N('Un silence. Le visage de la Duchesse se durcit sous son voile.'),
        D('duchesse', 'colere', 'Vous oubliez à qui vous parlez.'),
        D('duc', 'neutre', 'Nous partons.'),
        N('La tension reste suspendue dans la grande salle. Invisible pour Alexandra, qui trottine déjà vers les chevaux.'),
        P('La Duchesse ne me le pardonnera pas. Mais l\'enfant a entendu qui avait le dernier mot.')
      ] },
      { t: 'Se taire. Laisser la mère finir sa phrase.', effets: { rel: { duchesse: 1 }, soupcons: -2 }, suite: [
        D('duchesse', 'neutre', '…viens me voir. Toujours. Tu m\'entends ?'),
        D('alexandra', 'neutre', 'Oui, Maman.'),
        N('La Duchesse jette un regard à la préceptrice. Elle attendait une objection. Elle n\'en reçoit pas.'),
        D('duchesse', 'mefiance', '…Bon voyage, mademoiselle Stein.'),
        P('Elle me cherchait. Je ne lui ai rien donné.')
      ] },
      { t: 'Compléter avec douceur : « …ou à moi. Nous serons deux à lui répondre. »', tag: 'Lucidité', effets: { rel: { duchesse: 1 }, alexandra: 1, drapeaux: { allieeDuchesse: true } }, suite: [
        A('neutre', '…ou à moi, petite duchesse. Vous aurez deux personnes pour vous répondre. C\'est une chance que peu d\'enfants ont.'),
        D('duchesse', 'surprise', '…'),
        N('La Duchesse la regarde, désarmée. Elle cherchait une rivale. On lui a tendu la main.'),
        D('duchesse', 'neutre', '…Oui. Deux. C\'est bien.'),
        P('Une mère qui se sent respectée surveille moins. Et elle a cru que je cédais.')
      ] }
    ]),
    ALLER('c1_hameaux')
  ]);

  LC.scene('c1_hameaux', { acte: 5, lieu: 'village', nomLieu: 'Les hameaux de la vallée', garde: 'forte', presents: ['alexandra', 'duc'] }, [
    N('Le cortège descend la route en lacets. Le Duc à cheval, l\'enfant sur un poney gris, la préceptrice sur une jument docile. Le sénéchal et une dizaine d\'hommes ferment la marche.'),
    P('Route en terre battue, deux charrettes de large. Ponts de bois. Un moulin tous les deux villages.'),
    N('Au premier hameau, des enfants jouent pieds nus dans la boue. Ils s\'arrêtent pour regarder passer le cortège, la bouche ouverte.'),
    D('alexandra', 'neutre', 'Pourquoi ils n\'ont pas de chaussures ?'),
    CHOIX([
      { t: '« Parce que leur production ne justifie pas la dépense. »', effets: { traits: { lucidite: 1, empathie: -1 } }, suite: [
        A('neutre', 'Parce que leur production ne justifie pas une telle dépense. Leurs parents ont dû privilégier un autre besoin.'),
        A('neutre', 'Retenez ceci : quand les moyens sont faibles, les biens doivent correspondre à l\'utilité. Pas au désir.'),
        N('Le Duc acquiesce légèrement. Alexandra hoche la tête, à moitié convaincue.'),
        P('À Hambourg, on avait des chaussures. Le Parti les donnait. Il n\'y avait juste rien à manger dedans.')
      ] },
      { t: '« Demandez-le-leur. »', effets: { traits: { empathie: 1, lucidite: 1 }, alexandra: 2, drapeaux: { parleAuxEnfants: true } }, suite: [
        A('neutre', 'Demandez-le-leur.'),
        D('alexandra', 'surprise', '…À eux ?'),
        A('neutre', 'Ils savent mieux que moi.'),
        N('L\'enfant hésite. Puis, du haut de son poney, elle interpelle une petite fille de son âge, couverte de boue jusqu\'aux genoux.'),
        D('alexandra', 'neutre', 'Pourquoi tu n\'as pas de souliers ?'),
        V('La petite fille', 'Parce que l\'hiver, c\'est mon frère qui les met. Il va au bois.'),
        D('alexandra', 'neutre', '…Et toi, l\'hiver ?'),
        V('La petite fille', 'Moi je reste à la maison.'),
        N('Alexandra se retourne vers sa préceptrice. Elle ne pose plus de question. Elle a compris quelque chose qu\'aucune leçon ne lui aurait appris.'),
        D('duc', 'neutre', '…')
      ] },
      { t: 'Laisser le Duc répondre.', effets: { rel: { duc: 1 } }, suite: [
        N('Adelheid se tourne vers le Duc. Il comprend.'),
        D('duc', 'neutre', 'Parce que les souliers coûtent cher, mon étoile. Et que l\'été, la terre est douce. L\'hiver, ils en ont. Pas tous.'),
        P('Pas tous. Il sait. Il ne fait rien. Ou il ne peut rien.')
      ] }
    ]),
    N('Plus loin, un vieillard courbé sous une hotte de fagots s\'incline si bas devant le cortège qu\'il vacille et manque de tomber.'),
    ENTRE('vieillard', 'neutre'),
    D('alexandra', 'neutre', 'Papa, pourquoi il fait ça ?'),
    CHOIX([
      { t: '« Pour éviter la sanction. La soumission coûte moins que la révolte. »', effets: { traits: { lucidite: 1 }, rel: { duc: -1 } }, suite: [
        A('neutre', 'Pour éviter la sanction. La soumission est parfois moins coûteuse que la rébellion. Retenez cela.'),
        D('duc', 'neutre', 'On peut aussi y voir du respect. Les anciens témoignent leur loyauté avec ce qu\'ils ont : un geste, un salut.'),
        N('Alexandra fronce les sourcils. Elle regarde son père, puis sa préceptrice. Elle ne sait pas qui croire.'),
        P('Qu\'elle hésite. L\'hésitation, c\'est le premier pas hors de la maison de son père.')
      ] },
      { t: 'Descendre de cheval et aider le vieil homme à se relever.', effets: { soupcons: -3, rel: { duc: 2 }, alexandra: 2, traits: { empathie: 1 } }, suite: [
        N('Adelheid descend de sa jument. Elle rattrape la hotte avant qu\'elle bascule et remet le vieillard sur ses pieds d\'une poigne ferme.'),
        V('Le vieillard', 'M-merci, ma dame… Merci…'),
        N('Il la regarde avec effroi, comme si elle allait le punir de l\'avoir obligée à descendre.'),
        D('duc', 'surprise', '…'),
        D('alexandra', 'neutre', 'Pourquoi vous l\'avez aidé, mademoiselle ?'),
        A('neutre', 'Parce qu\'un homme qui tombe ne porte plus de bois. Et qu\'un village sans bois l\'hiver ne paie pas l\'impôt.'),
        P('Ce n\'est pas la raison. Il ressemblait à Père, avec sa jambe qui ne pliait pas.', 'triste')
      ] },
      { t: 'Ne rien dire. Laisser la question à l\'enfant.', effets: { traits: { lucidite: 1 } }, suite: [
        N('Personne ne répond. Le vieillard se relève seul et reste courbé jusqu\'à ce que le dernier cheval soit passé.'),
        D('alexandra', 'neutre', '…Il avait peur de nous.'),
        A('neutre', 'Oui.'),
        D('alexandra', 'triste', 'Je veux pas qu\'on ait peur de moi.'),
        A('neutre', 'Alors il faudra le mériter.')
      ] }
    ]),
    SORT('vieillard'),
    N('Au deuxième village, une famille colmate son toit avec de la paille humide. L\'odeur de moisissure les suit sur cent pas.'),
    D('alexandra', 'neutre', 'Pourquoi leur maison tombe ?'),
    A('neutre', 'Parce qu\'ils n\'ont pas anticipé les pluies. L\'imprévoyance ruine plus sûrement qu\'une guerre.'),
    D('duc', 'neutre', 'Même de bons paysans peuvent plier sous une saison dure. Il ne faut pas tout réduire à des fautes.'),
    P('Il la protège de moi. À chaque phrase. Comme un père qui met la main devant les yeux de sa fille.'),
    P('Mais il me laisse parler. Il veut qu\'elle entende les deux.'),
    ALLER('c1_bourg')
  ]);

  LC.scene('c1_bourg', { acte: 5, lieu: 'village', nomLieu: 'Le bourg de Herrel', garde: 'forte', presents: ['alexandra', 'duc'] }, [
    N('À l\'entrée du bourg, un attroupement. Des villageois figés, en cercle. Au centre, un homme à genoux dans la boue.'),
    ENTRE('paysan', 'peur'),
    ENTRE('sergent', 'neutre'),
    N('Deux sergents le frappent. Pas avec le plat de l\'épée : avec des bâtons. Méthodiquement, sur le dos, sur les bras qu\'il lève pour se protéger.'),
    N('Alexandra écarquille les yeux. Ses mains se crispent sur les rênes de son poney.'),
    D('alexandra', 'peur', 'Pourquoi ils le frappent ?'),
    SI(e => e.drapeaux.ecouteCuisine, [P('Herrel. Le moulin de Herrel. La taille doublée par le sénéchal. Je sais exactement pourquoi.')]),
    CHOIX([
      { t: '« Retard d\'impôt. Quand la chaîne de paiement se brise, on punit le maillon. »', effets: { traits: { lucidite: 1, empathie: -1 }, alexandra: -1 }, suite: [
        A('neutre', 'Retard d\'impôt. Quand la chaîne de paiement se brise, il faut punir le maillon.'),
        A('neutre', 'L\'impôt des paysans est la source de revenus directe de votre maison.'),
        D('duc', 'neutre', 'Nous sanctionnons pour maintenir l\'ordre. Mais derrière l\'impôt, il y a un homme. Il ne recommencera pas.'),
        A('neutre', 'Exact, noble Duc. Pour l\'ordre.')
      ] },
      { t: 'Arrêter les sergents. « Assez. Il ne paiera pas mieux mort. »', effets: { soupcons: 2, rel: { duc: 1, senechal: -2 }, alexandra: 4, traits: { empathie: 1 }, drapeaux: { arretCoups: true } }, suite: [
        A('neutre', 'Assez.'),
        N('Elle n\'a pas crié. Mais les bâtons s\'arrêtent en l\'air. Les sergents se retournent vers le cortège, vers le Duc.'),
        A('neutre', 'Un homme aux bras brisés ne fauche pas. Il ne paiera pas mieux mort, ni infirme.'),
        D('duc', 'neutre', '…Elle a raison. Laissez-le.'),
        N('Les sergents baissent leurs bâtons. L\'homme reste à genoux, tremblant, du sang plein la bouche.'),
        D('alexandra', 'surprise', '…'),
        P('Pas de la pitié. Du calcul. Il fallait que l\'enfant voie qu\'on peut arrêter un bâton avec un mot.'),
        P('Et que le sénéchal voie que je peux arrêter ses bâtons.')
      ] },
      { t: 'Demander au paysan combien il doit. Et combien il a payé.', tag: 'Lucidité', effets: { colonie: 3, rel: { senechal: -1 }, traits: { lucidite: 1 }, drapeaux: { chiffresHerrel: true } }, suite: [
        N('Elle pousse sa jument jusqu\'au cercle. Elle ne regarde pas les sergents. Elle regarde l\'homme à genoux.'),
        A('neutre', 'Combien devez-vous ?'),
        D('paysan', 'peur', 'S-six setiers de seigle, ma dame… Mais l\'an passé c\'était trois, je vous jure, on avait toujours payé trois…'),
        A('neutre', 'Et cette année ?'),
        D('paysan', 'peur', 'J\'ai donné quatre. J\'ai plus rien. Mes enfants…'),
        P('Le double. Comme disait le valet. Et la différence n\'arrive pas dans les coffres du Duc.'),
        D('duc', 'surprise', 'Six ? Qui a fixé six setiers à Herrel ?')
      ] }
    ]),
    ENTRE('senechal', 'neutre'),
    N('Le sénéchal surgit du cortège, sa cape rouge battant sur la croupe de son cheval.'),
    D('senechal', 'mepris', 'Un homme qui ne paie pas n\'est plus qu\'un avertissement pour les autres.'),
    SI(e => e.drapeaux.chiffresHerrel, [
      D('senechal', 'neutre', 'La taille a été relevée pour l\'entretien du moulin, Monseigneur. Je vous en ai parlé au printemps.'),
      D('duc', 'neutre', '…Je ne m\'en souviens pas.'),
      D('senechal', 'sourireCruel', 'Vous aviez beaucoup de soucis, ce printemps-là.')
    ]),
    N('Adelheid soutient son regard. D\'une fixité glaciale.'),
    A('neutre', 'Retenez cela, jeune duchesse : gouverner, c\'est équilibrer. La répression pure comme l\'indulgence systématique ne mènent qu\'au désastre.'),
    D('senechal', 'sourireCruel', 'Vous parlez comme si un duché se gérait comme un livre de comptes. Ici, demoiselle, c\'est la peur qui tient les toits.'),
    CHOIX([
      { t: '« Une peur mal maîtrisée nourrit la révolte. Les calculs garantissent la viabilité. »', effets: { rel: { senechal: -1, duc: 1 } }, suite: [
        A('neutre', 'Une peur mal maîtrisée nourrit la révolte. Les calculs, eux, garantissent la viabilité.'),
        D('senechal', 'mepris', 'Les calculs. Bien sûr.')
      ] },
      { t: 'L\'ignorer. Ne pas lui offrir de débat devant l\'enfant.', effets: { soupcons: -1, traits: { discipline: 1 } }, suite: [
        N('Elle ne lui répond pas. Elle se tourne vers Alexandra, comme s\'il n\'avait pas parlé.'),
        A('neutre', 'Petite duchesse. Notez le nom de ce bourg. Herrel. Nous en reparlerons.'),
        D('senechal', 'colere', '…'),
        P('Rien n\'humilie plus un homme qui aime la peur que de ne pas lui en montrer.')
      ] },
      { t: '« La peur, messire ? Ou les livres de comptes, justement ? »', effets: { rel: { senechal: -3 }, soupcons: 4, drapeaux: { senechalAverti: true } }, suite: [
        A('neutre', 'La peur, messire ? Ou les livres de comptes ? Ce sont eux qui tiennent les toits. Quand ils sont justes.'),
        N('Le sourire du sénéchal disparaît. Juste une seconde. Puis il revient, plus mince.'),
        D('senechal', 'colere', 'Que voulez-vous dire, demoiselle ?'),
        A('neutre', 'Rien. Je parlais en général.'),
        P('Il a compris. Il sait que je sais. C\'était peut-être une erreur.', 'neutre')
      ] }
    ]),
    D('duc', 'neutre', 'Assez. Ce débat n\'est pas pour aujourd\'hui.'),
    N('Mais dans les yeux du Duc, Adelheid lit autre chose : il veut préserver l\'innocence de sa fille. Malgré la justesse de la leçon.'),
    N('Alexandra n\'a pas dit un mot. Elle regarde l\'homme dans la boue jusqu\'à ce que le cortège ait passé le dernier toit.'),
    SORT('paysan'), SORT('sergent'),
    ALLER('c1_halle')
  ]);

  LC.scene('c1_halle', { acte: 5, lieu: 'halle', nomLieu: 'La halle aux registres', garde: 'forte', presents: ['senechal', 'alexandra', 'duc'] }, [
    N('Dans la halle de Herrel, la longue table ploie sous des registres ouverts. Le sénéchal lit d\'un ton sec, tourne les pages avec brusquerie.'),
    N('Derrière lui, trois clercs baissent les yeux, comme s\'ils osaient à peine respirer.'),
    P('Ratures épaisses. Sommes qui dévient d\'une page à l\'autre. Encre plus fraîche sur certaines lignes.'),
    P('Sans boulier, la fraude transpire des pages.'),
    N('Alexandra se penche, curieuse. Adelheid pose un registre devant elle, en efface la poussière d\'un revers de main.'),
    A('neutre', 'Comptez donc, jeune duchesse. Additionnez ces trois colonnes.'),
    N('Les doigts agiles de l\'enfant courent sur le parchemin. Ses lèvres bougent à peine.'),
    D('duc', 'surprise', 'Elle calcule… sans boulier ?'),
    A('neutre', 'Depuis plusieurs semaines, Monseigneur. Son esprit va plus vite que des billes de bois.'),
    P('Et maintenant, ce que je suis venue chercher.'),
    A('neutre', 'Pour mieux comprendre ces chiffres, petite duchesse, il faudrait savoir combien d\'heures travaillent les paysans. Et selon quelle répartition des saisons.'),
    A('neutre', 'Pourriez-vous nous éclairer, messire ? Ce serait une leçon précieuse pour la jeune élève.'),
    D('senechal', 'neutre', '…À l\'aube aux champs, jusqu\'au crépuscule. Les pauses sont rares. Les corvées suivent le calendrier du château : la vigne en automne, les routes au printemps, le bois l\'hiver.'),
    D('alexandra', 'neutre', 'L\'aube… jusqu\'au crépuscule…'),
    P('Horaires, saisons, corvées. Tout ce qu\'il faut pour savoir quand un village est vide et quand il est plein.'),
    EFFETS({ colonie: 4, drapeaux: { horaires: true } }),
    N('Alexandra lève soudain les yeux. Elle a l\'air perdue.'),
    D('alexandra', 'inquiet', 'Mademoiselle Stein… J\'ai fait une erreur. Le total que je trouve ne correspond pas à celui écrit.'),
    D('senechal', 'colere', 'Évidemment que l\'enfant se trompe. Ces registres sont vérifiés.'),
    N('Adelheid prend le volume. Elle pose son doigt sur le chiffre contesté.'),
    A('neutre', 'Répétez votre somme, petite duchesse.'),
    N('L\'enfant recompte, plus lentement. Même résultat.'),
    P('Elle a raison. Et c\'est maintenant que tout se décide.'),
    P('Ce chiffre faux vaut de l\'or. Le dire tout haut, c\'est gagner le Duc. Le garder, c\'est tenir le sénéchal par la gorge.'),
    CHOIX([
      { t: 'Le dire, devant tous. « Sa somme est juste. Le registre est faux. »', effets: { rel: { duc: 2, senechal: -3 }, alexandra: 4, traits: { lucidite: 1 }, colonie: 2, soupcons: 2, drapeaux: { fraudeExposee: true } }, suite: [
        N('Elle referme presque le registre et le pousse vers le Duc.'),
        A('neutre', 'Sa somme est juste. Ce chiffre, en revanche, est faux. L\'erreur vient du registre, pas de son apprentissage.'),
        N('Le Duc se penche. Il vérifie avec un boulier, puis sur sa tablette de cire. Son visage se durcit.'),
        D('duc', 'colere', 'Exact. Les chiffres ne trompent pas.'),
        N('Un silence pesant. Le sénéchal serre les mâchoires.'),
        D('senechal', 'peur', 'Les clercs… ont pu commettre des fautes de copie. Je les corrigerai.'),
        A('neutre', 'Ainsi, la jeune duchesse, à neuf ans, corrige les comptes de votre chancellerie. Voilà ce que vaut une éducation véritable, Hochfürst.'),
        D('duc', 'neutre', 'Qu\'on refasse tous ces comptes. Ligne par ligne.'),
        N('Le sénéchal s\'incline, raide. Quand il se redresse, il regarde la préceptrice. Il ne regarde qu\'elle.'),
        D('alexandra', 'joie', 'J\'avais raison ! J\'avais raison, Papa !'),
        P('Elle rayonne. Elle croit avoir trouvé une erreur de calcul.'),
        P('Elle vient de se faire un ennemi qui la suivra toute sa vie. Elle ne le sait pas encore.')
      ] },
      { t: 'Feindre l\'erreur de l\'enfant. En parler au Duc plus tard, seul à seul.', effets: { rel: { duc: 1, senechal: 1 }, alexandra: -3, soupcons: -2, drapeaux: { fraudePrivee: true } }, suite: [
        N('Elle fait semblant de vérifier. Longuement.'),
        A('neutre', 'Vous avez oublié une retenue, petite duchesse. Ici. Recommencez à la maison.'),
        D('alexandra', 'triste', '…Mais j\'ai recompté deux fois.'),
        A('neutre', 'Recommencez quand même.'),
        D('senechal', 'neutre', 'Vous voyez. Les registres sont vérifiés.'),
        N('Ce soir-là, au château, elle demande à voir le Duc. Elle lui montre la ligne. Il vérifie, longtemps, à la lueur d\'une seule chandelle.'),
        D('duc', 'colere', '…Pourquoi ne pas l\'avoir dit là-bas ?'),
        A('neutre', 'Parce qu\'un homme qui vole et qu\'on humilie en public devient un homme dangereux. Un homme qui ne sait pas qu\'on sait, on peut le surveiller.'),
        D('duc', 'neutre', '…Vous pensez comme un capitaine, mademoiselle.'),
        P('Et l\'enfant croit qu\'elle s\'est trompée. Elle me boudera trois jours. C\'est le prix.')
      ] },
      { t: 'Ne rien dire à personne. Garder le chiffre pour soi.', effets: { colonie: 5, alexandra: -4, traits: { lucidite: -1 }, drapeaux: { levierSenechal: true } }, suite: [
        A('neutre', 'Une retenue oubliée, petite duchesse. Ici.'),
        D('alexandra', 'triste', 'Mais…'),
        A('neutre', 'Recommencez à la maison.'),
        N('Pendant que l\'enfant baisse la tête, Adelheid mémorise la page. Le numéro du folio. Le chiffre gratté, et celui d\'en dessous.'),
        P('Un sénéchal qui vole son maître est un sénéchal qu\'on peut faire chanter. Le jour où la Colonie aura besoin de lui, il obéira.'),
        P('L\'enfant avait raison. Je lui ai appris à douter d\'elle-même. Pour un folio.', 'neutre'),
        P('Le Gouverneur appellera ça une bonne journée.')
      ] }
    ]),
    ALLER('c1_fouille')
  ]);
})();
