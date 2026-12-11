/* La Colonie — Chapitre 1 : La Préceptrice (actes 1 à 6). */
(function () {
  const LC = window.LA_COLONIE;
  const D = e => e.drapeaux;

  LC.declarerChapitre({ numero: 1, titre: 'La Préceptrice', garde: 'forte' });
  LC.premiereScene = 'c1_ouverture';

  LC.declarerScenes([
    /* ===================== ACTE 1 ===================== */
    {
      id: 'c1_ouverture', debutChapitre: 1, acte: 1, lieu: 'grande-salle', portrait: 'aucun',
      texte: [
        'Duché de Vermillon. La grande salle déborde de bannières, de gibier rôti et de sourires qui calculent.',
        'On fête les neuf ans d\'Alexandra Sophie von Bergmann, unique fille du Duc. Personne n\'est venu pour l\'enfant.',
        'On est venu pour le choix de son précepteur. Celui qui formera l\'esprit de l\'héritière formera, un peu, l\'avenir du duché.',
        'Près de la grande porte, un groupe détonne. Manteaux sombres, boutons de métal, brassard rouge frappé d\'une croix. Au centre, une jeune femme sans brassard, les cheveux noirs relevés en couronne.',
        '*Des barbares qui se croient civilisés,* pense-t-elle. *Souris.*'
      ],
      suite: 'c1_presentation'
    },
    {
      id: 'c1_presentation', acte: 1, lieu: 'grande-salle', portrait: 'adelheid', nom: 'Adelheid Stein',
      texte: [
        'Les candidats défilent devant le Duc. Un neveu de baron, un érudit de Reyon, un savant payé par une guilde. Chacun a un maître derrière lui, et le Duc le sait.',
        'Vient ton tour. Tu t\'inclines selon l\'usage local, étudié la veille jusqu\'au moindre angle du poignet.',
        '« Je me présente, Adelheid Stein. L\'envoyée d\'une fière patrie lointaine. »',
        'Le Duc attend la suite. Derrière lui, la Duchesse te détaille comme on détaille une tache sur une nappe.'
      ],
      choix: [
        {
          texte: 'Insister sur la neutralité : ta patrie n\'a aucun intérêt dans les querelles d\'ici.',
          effets: { soupcons: -5, rel: { duc: 2 }, drapeaux: { presentation: 'neutre' } },
          apres: '« Aucun intérêt ? » Le Duc sourit à peine. « Voilà qui serait nouveau. » Mais il retient ton nom, et c\'est la seule chose qui compte.',
          suite: 'c1_choix_duc'
        },
        {
          texte: 'Montrer que tu as observé la salle : « Votre fille est entourée de vautours, Monseigneur. Je n\'en suis pas un. »',
          effets: { soupcons: 8, rel: { duc: 3, duchesse: -1 }, drapeaux: { presentation: 'observatrice' } },
          apres: 'Un silence. Puis le rire bref du Duc, sans joie. « Vous voyez bien, pour une étrangère. » Il ne te quitte plus des yeux. Ce n\'est pas forcément une bonne chose.',
          suite: 'c1_choix_duc'
        },
        {
          texte: 'Réciter sans faute la lignée von Bergmann jusqu\'au premier duc.',
          effets: { soupcons: 3, rel: { duc: 1, duchesse: -2 }, drapeaux: { presentation: 'savante' } },
          apres: 'Les invités murmurent. La Duchesse pince les lèvres : une étrangère qui connaît la maison mieux que certains cousins. Le Duc, lui, a l\'air amusé.',
          suite: 'c1_choix_duc'
        },
        {
          texte: 'T\'adresser à l\'enfant plutôt qu\'au Duc : un salut, un seul mot, pour elle.',
          effets: { alexandra: 6, soupcons: 2, rel: { duc: -1, duchesse: 1 }, drapeaux: { presentation: 'enfant' } },
          apres: 'Alexandra rougit jusqu\'aux oreilles et cherche sa mère du regard. La Duchesse, pour la première fois, te regarde sans mépris. Le Duc fronce les sourcils : il n\'aime pas qu\'on passe par-dessus lui.',
          suite: 'c1_choix_duc'
        }
      ]
    },
    {
      id: 'c1_choix_duc', acte: 1, lieu: 'grande-salle', portrait: 'duc', nom: 'Le Duc',
      texte: e => [
        'Le soir même, la décision tombe. Le Duc écarte le neveu du baron, l\'érudit de Reyon, le savant des guildes.',
        '« Ils veulent tous remplir la tête de ma fille de leurs ambitions. Celle-là, au moins, ne sert personne ici. »',
        ...(D(e).presentation === 'observatrice' ? ['Il ajoute, plus bas, pour son capitaine : « Et elle a de bons yeux. Qu\'on la surveille. »'] : []),
        ...(D(e).presentation === 'enfant' ? ['« Et la petite l\'a regardée, » souffle la Duchesse. C\'est le seul argument qu\'elle accepte.'] : []),
        'Tu es choisie. *C\'était trop facile,* penses-tu. *Il faut comprendre pourquoi.*'
      ],
      suite: 'c1_premiere_lecon'
    },
    {
      id: 'c1_premiere_lecon', acte: 1, lieu: 'etude', portrait: 'adelheid', nom: 'Adelheid Stein',
      texte: [
        'Au matin, on t\'amène l\'héritière. Robe de laine claire, rubans noués à la hâte, des yeux vert pâle trop grands pour son visage.',
        'La salle d\'étude est comme tu l\'as voulue : quatre murs, une chaise, un tableau. Pas de tentures. Une seule chaise, et tu ne comptes pas t\'asseoir.',
        'Tu la salues selon l\'étiquette locale. Elle tente de t\'imiter : les mains mal placées, les yeux baissés trop tôt.'
      ],
      choix: [
        {
          texte: '« Redressez la nuque. Les yeux restent levés jusqu\'à la fin. »',
          effets: { alexandra: -2, traits: { discipline: 1 }, drapeaux: { salut: 'sec' } },
          apres: 'Elle obéit, rouge jusqu\'au cou. Pas de colère dans ta voix, pas de douceur non plus. Elle ne saura pas si elle a mal fait. C\'est précisément le but.',
          suite: 'c1_carte'
        },
        {
          texte: 'Refaire le geste lentement devant elle, sans un mot.',
          effets: { alexandra: 2, traits: { discipline: 1 }, drapeaux: { salut: 'geste' } },
          apres: 'Elle te regarde, puis recommence. Mieux. Elle ne sourit pas : elle a déjà compris qu\'ici, on ne sourit pas. Elle apprend vite à imiter. C\'est une qualité utile.',
          suite: 'c1_carte'
        },
        {
          texte: 'Attendre, immobile, qu\'elle trouve seule son erreur.',
          effets: { alexandra: -1, traits: { lucidite: 1 }, drapeaux: { salut: 'attente' } },
          apres: 'Le silence dure. Elle se tortille, cherche, recommence trois fois. La quatrième est presque juste. Elle a trouvé seule. Elle s\'en souviendra, et elle se souviendra aussi du silence.',
          suite: 'c1_carte'
        }
      ]
    },

    /* ===================== ACTE 2 ===================== */
    {
      id: 'c1_carte', acte: 2, lieu: 'etude', portrait: 'adelheid', nom: 'Adelheid Stein',
      texte: [
        'La craie crisse. L\'océan Occidental, le continent d\'Argoos. L\'Empire Romen au nord, Targaien au sud, Germie et Reyon au centre. Et Vermillon, minuscule, vassal de Reyon.',
        '« Ici, votre monde. »',
        'Elle fixe tes mains plus que le tableau. Puis, maladroite : « Ma... ma demoiselle Stein... et vous, où venez-vous ? »',
        '« Je viens d\'A— »',
        'La syllabe t\'a échappé. Elle n\'a pas pu comprendre. Mais elle a entendu.'
      ],
      choix: [
        {
          texte: '« Du Reichkommissariat Argen, au cœur de l\'Himeron. Appelez-la simplement la Colonie. »',
          effets: { alexandra: 4, soupcons: 3, traits: { lucidite: 1 }, drapeaux: { origine: 'colonie' } },
          apres: '« La Colonie. » Elle répète le mot comme un secret. Ce soir, elle le dira à table. Tu le sais, et tu le lui donnes quand même : la curiosité attache mieux qu\'une corde.',
          suite: 'c1_diner'
        },
        {
          texte: '« D\'au-delà des montagnes. Ce n\'est pas le sujet de la leçon. »',
          effets: { alexandra: -2, soupcons: 1, drapeaux: { origine: 'vague' } },
          apres: 'Elle baisse les yeux. Tu as fermé une porte. Elle ne cessera pas de tourner autour.',
          suite: 'c1_diner'
        },
        {
          texte: 'Mentir : « D\'une petite principauté de l\'est. Rien d\'intéressant. »',
          effets: { soupcons: -3, drapeaux: { origine: 'mensonge' } },
          apres: 'Elle hoche la tête. Mais ta délégation est arrivée par la route de Trières, sous les yeux de toute la cour. Un mensonge n\'est solide que si personne ne le vérifie.',
          suite: 'c1_diner'
        }
      ]
    },
    {
      id: 'c1_diner', acte: 2, lieu: 'salle-a-manger', portrait: 'alexandra', nom: 'Alexandra', pov: 'alexandra',
      entree: e => {
        const fx = {};
        if (D(e).origine === 'mensonge') { fx.soupcons = 12; fx.rel = { duc: -1 }; }
        if (e.jauges.alexandra < 15) fx.soupcons = (fx.soupcons || 0) + 4;
        return fx;
      },
      texte: e => {
        const t = ['Le soir, au dîner, je n\'arrive pas à me taire. Papa rit, maman pose sa main sur mon bras, Clovis écrase une châtaigne.',
          '« Mademoiselle Stein m\'a montré une carte ! L\'océan *Ochidental*, et *Argooch*, et notre *douché* Vermillon ! »'];
        if (D(e).origine === 'colonie') t.push('« Et elle vient de la Colonie ! C\'est derrière les montagnes ! » Papa et maman se regardent. Ils ne disent rien, mais ils se regardent longtemps.');
        if (D(e).origine === 'mensonge') t.push('« Elle vient d\'une principauté de l\'est. » Papa repose sa coupe. « De l\'est ? Sa délégation est arrivée par Trières, pourtant. » Je ne sais pas pourquoi, mais j\'ai l\'impression d\'avoir dit une bêtise.');
        if (D(e).origine === 'vague') t.push('« Elle n\'a pas voulu me dire d\'où elle vient. » Maman fronce les sourcils.');
        if (D(e).salut === 'sec') t.push('Maman demande si elle est méchante. « Non... Elle me corrige dès que je fais une faute. Elle ne crie jamais. Elle ne sourit jamais. »');
        if (D(e).salut === 'geste') t.push('Maman demande si elle est gentille. « Elle ne parle presque pas. Mais quand je ne sais pas, elle me montre. »');
        if (D(e).salut === 'attente') t.push('Maman demande comment elle enseigne. « Elle attend. Longtemps. Jusqu\'à ce que je trouve toute seule. »');
        if (D(e).presentation === 'enfant') t.push('« Et au banquet, elle m\'a saluée, moi. Pas papa. » Maman sourit un peu.');
        if (e.jauges.alexandra < 15) t.push('Maman se tourne vers papa : « Si elle lui fait peur, on en change, Claude. » Papa répond que la discipline n\'a jamais tué personne. Il n\'a pas l\'air sûr.');
        t.push('En remontant, je passe devant sa porte. Il y a de la lumière dessous. *Je veux savoir plus d\'elle.*');
        return t;
      },
      suite: 'c1_nuit'
    },

    /* ===================== ACTE 3 ===================== */
    {
      id: 'c1_nuit', acte: 3, lieu: 'chambre', portrait: 'adelheid', nom: 'Adelheid Stein',
      texte: [
        'Ta chambre est telle que tu l\'as exigée : un lit étroit, un bureau, une étagère. Et la valise de cuir noir, incongrue entre ces murs de pierre.',
        'Dedans, plié avec soin : l\'uniforme, la dague à l\'aigle, le pistolet et ses chargeurs. Tu le regardes longtemps.',
        '*Un village gris près de Hambourg. La main de mon petit frère dans la mienne. Père et sa prothèse qui grince. « Sans notre Leader, nous n\'aurions rien. »*',
        'Le château dort. La nuit t\'appartient, mais pas assez longtemps pour tout faire.'
      ],
      choix: [
        {
          texte: 'Préparer avec soin les leçons de demain.',
          effets: { alexandra: 2, drapeaux: { lecPreparee: true, nuit1: 'lecons' } },
          apres: 'À la bougie, tu prépares la leçon de calcul comme un plan de bataille. Demain, l\'enfant aura l\'impression que tout lui vient naturellement.',
          suite: 'c1_calcul'
        },
        {
          texte: 'Sortir. Repérer les couloirs, les portes, les gardes.',
          effets: { colonie: 6, soupcons: 5, drapeaux: { plansChateau: true, nuit1: 'exploration' } },
          apres: ['Couloirs ouverts sur les jardins. Un seul garde devant le bureau du Duc. Une porte de service jamais fermée, près des cuisines. Tu retiens tout.',
            'Au retour, une servante te croise dans l\'escalier. Elle ne dit rien. Elle ne t\'a pas oubliée pour autant.'],
          suite: 'c1_calcul'
        },
        {
          texte: 'Écrire tes premières observations pour le rapport.',
          effets: { colonie: 3, drapeaux: { notes: true, nuit1: 'rapport' } },
          apres: 'Le Duc, lucide. La Duchesse, hostile. Le fils, un imbécile : *mon frère était plus vif à son âge.* Les candidats écartés et leurs maîtres. Tout est noté. Rien n\'est encore envoyé.',
          suite: 'c1_calcul'
        },
        {
          texte: 'Dormir. D\'habitude trois heures suffisent ; cette nuit, tu en prends six.',
          effets: { soupcons: -3, drapeaux: { nuit1: 'repos' } },
          apres: 'Au matin, ton visage est reposé. La Duchesse, qui cherchait sur toi la fatigue des intrigantes, ne trouve rien.',
          suite: 'c1_calcul'
        }
      ]
    },

    /* ===================== ACTE 4 ===================== */
    {
      id: 'c1_calcul', acte: 4, lieu: 'etude', portrait: 'adelheid', nom: 'Adelheid Stein',
      texte: e => [
        '« Das Haus. » « Daz... Haous. » « Non. Haus. Regardez ma bouche. » Elle recommence jusqu\'à ce que ce soit juste.',
        'Puis les chiffres. Sur la table, son boulier, qu\'elle tient comme un jouet aimé.',
        ...(D(e).lecPreparee ? ['Ta leçon est prête, découpée, sans un geste inutile.'] : []),
        'Au tableau : 17 + 24.'
      ],
      choix: [
        {
          texte: 'Lui retirer le boulier. « Si on vous l\'enlève, vous serez démunie. »',
          effets: { alexandra: -1, traits: { discipline: 1, lucidite: 1 }, drapeaux: { calcul: 'sans_boulier' } },
          apres: '« Mais je m\'en sers ! » Tu poses le boulier hors de sa portée. Les unités, la retenue, les dizaines. Elle compte sur ses doigts sous la table, croit que tu ne vois pas. Elle trouve quarante et un, et sourit malgré elle.',
          suite: 'c1_bureau_duc'
        },
        {
          texte: 'Garder le boulier, mais lui faire comprendre la retenue avec.',
          effets: { alexandra: 2, traits: { lucidite: 1 }, drapeaux: { calcul: 'retenue' } },
          apres: 'Les billes glissent, tu nommes chaque geste : « On garde une dizaine. » Elle comprend le pourquoi avant le comment. Elle aura encore besoin de l\'objet un moment.',
          suite: 'c1_bureau_duc'
        },
        {
          texte: 'La laisser compter à sa façon, et la féliciter, même quand elle se trompe.',
          effets: { alexandra: 5, traits: { empathie: 1, discipline: -1 }, drapeaux: { calcul: 'compliment' } },
          apres: '« Très bien, petite duchesse. » Elle se trompe de deux. Tu ne dis rien. Elle rayonne. On tient un enfant par les sentiments mieux que par la logique ; tu le sais, et tu t\'en sers.',
          suite: 'c1_bureau_duc'
        },
        {
          texte: 'Faire de la leçon un jeu : des sacs de grain à compter pour le duché.',
          si: e => D(e).lecPreparee,
          effets: { alexandra: 3, traits: { lucidite: 1, discipline: 1 }, drapeaux: { calcul: 'sans_boulier' } },
          apres: 'Des sacs de grain, des villages, des impôts. Elle compte sans boulier depuis dix minutes et ne s\'en aperçoit pas. Elle s\'aperçoit encore moins de ce qu\'elle apprend vraiment : comment se compte un duché.',
          suite: 'c1_bureau_duc'
        }
      ]
    },
    {
      id: 'c1_bureau_duc', acte: 4, lieu: 'bureau', portrait: 'duc', nom: 'Le Duc',
      texte: [
        'Deux mois ont passé. Une nuit, tu frappes deux coups nets au bureau du Duc. Un seul garde devant la porte. *Soit cet homme vaut dix, soit ce duché manque de bras.*',
        '« Entrez. » Odeur de cire et de parchemin. Le Duc lève les yeux de ses registres.',
        '« Les leçons neutres touchent à leur fin, Hochfürst. Je crains d\'être vite limitée. »',
        '« Deux mois, et vous voilà déjà à court ? » Il te jauge comme une balance. « Qu\'entendez-vous par "plus" ? »'
      ],
      choix: [
        {
          texte: 'Tout le cursus de ta patrie : sciences, rhétorique, stratégie, philosophie politique. « Je veux forger une duchesse indépendante. »',
          effets: { soupcons: 7, colonie: 5, rel: { duc: -1 }, drapeaux: { cursus: 'complet' } },
          apres: ['« Indépendance... Un mot qui enivre les seigneurs et que les rois craignent. Dois-je croire que vous voulez armer ma fille, ou la séparer de moi ? »',
            '« Si je me trompe, vous pourrez me congédier. Voire m\'exécuter. »',
            'Il accepte. Puis, la porte refermée, tu l\'entends dire au garde : « Surveillez-la de près. » Tu as obtenu ce que tu voulais. Lui aussi.'],
          suite: 'c1_tournee'
        },
        {
          texte: 'Parler de protection : « Les vautours autour d\'elle sont plus dangereux que les livres. »',
          effets: { colonie: 2, rel: { duc: 2 }, drapeaux: { cursus: 'partiel' } },
          apres: '« Là-dessus, au moins, nous sommes d\'accord. » Il accorde l\'histoire, la rhétorique, les jeux de stratégie. Pas la philosophie politique : « Pas encore. » C\'est moins que prévu. C\'est sans risque.',
          suite: 'c1_tournee'
        },
        {
          texte: 'Flatter : « Une duchesse forte fait un duc plus fort encore. »',
          effets: { soupcons: 3, colonie: 3, rel: { duc: 1 }, drapeaux: { cursus: 'complet' } },
          apres: 'Il sourit, sans être dupe. « Vous savez parler aux hommes, mademoiselle Stein. C\'est justement ce qui m\'inquiète. » Il accepte quand même.',
          suite: 'c1_tournee'
        },
        {
          texte: 'Ne rien demander ce soir. Revenir plus tard, avec des résultats.',
          effets: { colonie: -6, soupcons: -4, drapeaux: { cursus: 'aucun' } },
          apres: 'Tu inventes une question sur les horaires des cours et tu repars. La mission prend du retard. Le QG le verra dans ton prochain rapport.',
          suite: 'c1_tournee'
        }
      ]
    },

    /* ===================== ACTE 5 ===================== */
    {
      id: 'c1_tournee', acte: 5, lieu: 'exterieur', portrait: 'adelheid', nom: 'Adelheid Stein', garde: 'forte',
      texte: [
        'Le Duc emmène sa fille visiter ses terres. Tu chevauches à côté d\'elle. La Duchesse a voulu lui dire de venir la voir si elle ne comprenait pas ; tu as répondu à sa place : « C\'est à moi qu\'elle doit poser ses questions. »',
        'Premier hameau. Des enfants pieds nus dans la boue.',
        '« Pourquoi ils n\'ont pas de chaussures ? »'
      ],
      choix: [
        {
          texte: '« Leur production ne justifie pas la dépense. Les biens suivent l\'utilité, pas le désir. »',
          effets: { traits: { discipline: 1, empathie: -1 }, rel: { duc: 1 }, drapeaux: { tournee1: 'priorites' } },
          apres: 'Le Duc acquiesce. Alexandra hoche la tête, à moitié convaincue.',
          suite: 'c1_tournee2'
        },
        {
          texte: '« Parce que le duché est mal géré. Regardez, et retenez. »',
          effets: { soupcons: 2, traits: { lucidite: 1 }, rel: { duc: -1 }, drapeaux: { tournee1: 'critique' } },
          apres: 'Le Duc se raidit sur sa selle. Il ne dit rien, mais il a entendu. Alexandra regarde son père, puis les enfants, puis son père encore.',
          suite: 'c1_tournee2'
        },
        {
          texte: 'Ne rien répondre. La laisser regarder.',
          effets: { alexandra: 1, traits: { empathie: 1 }, drapeaux: { tournee1: 'silence' } },
          apres: 'Elle regarde longtemps un petit garçon qui lui rend son regard. Elle ne pose plus de questions jusqu\'au village suivant.',
          suite: 'c1_tournee2'
        }
      ]
    },
    {
      id: 'c1_tournee2', acte: 5, lieu: 'exterieur', portrait: 'adelheid', nom: 'Adelheid Stein',
      texte: [
        'À l\'entrée d\'un bourg, un paysan agenouillé reçoit les coups de deux sergents. Les villageois regardent sans bouger.',
        'Alexandra écarquille les yeux. « Pourquoi ils le frappent ? »'
      ],
      choix: [
        {
          texte: '« Retard d\'impôt. Quand la chaîne de paiement se brise, on punit le maillon. »',
          effets: { colonie: 2, traits: { discipline: 1, empathie: -1 }, rel: { duc: -1 }, drapeaux: { tournee2: 'maillon' } },
          apres: ['Le Duc corrige, plus doux : « Derrière l\'impôt, il y a un homme. » Le sénéchal, surgi du cortège, sourit : « Un homme qui ne paie pas n\'est plus qu\'un avertissement. »',
            'Alexandra regarde l\'homme se relever. Elle ne pleure pas. Tu notes qu\'elle ne pleure pas.'],
          suite: 'c1_registres'
        },
        {
          texte: 'Laisser le Duc répondre le premier.',
          effets: { traits: { empathie: 1 }, rel: { duc: 2 }, drapeaux: { tournee2: 'duc' } },
          apres: '« Nous sanctionnons pour maintenir l\'ordre. Mais derrière l\'impôt, il y a un homme. » Il te jette un regard, surpris que tu te taises. Ta retenue lui plaît plus que n\'importe quel savoir.',
          suite: 'c1_registres'
        },
        {
          texte: '« Gouverner, c\'est équilibrer. La peur pure mène à la révolte, l\'indulgence pure à la ruine. »',
          effets: { traits: { lucidite: 1 }, rel: { duc: 1, senechal: -1 }, drapeaux: { tournee2: 'equilibre' } },
          apres: ['Le sénéchal ricane : « Vous parlez comme si un duché se gérait comme un livre de comptes. Ici, c\'est la peur qui tient les toits. »',
            '« Une peur mal maîtrisée nourrit la révolte. Les calculs, eux, garantissent la viabilité. » Le Duc coupe court. Mais le sénéchal te regarde désormais autrement.'],
          suite: 'c1_registres'
        }
      ]
    },
    {
      id: 'c1_registres', acte: 5, lieu: 'bureau', portrait: 'adelheid', nom: 'Adelheid Stein',
      texte: [
        'Dans la halle, les registres du duché s\'empilent. Le sénéchal lit d\'un ton sec, les clercs baissent les yeux.',
        'Ratures épaisses, totaux qui dévient. Sans boulier, la fraude te saute aux yeux. Elle profite à quelqu\'un, et tu devines à qui.',
        'Alexandra se penche, curieuse.'
      ],
      choix: [
        {
          texte: 'Poser un registre devant elle : « Additionnez ces trois colonnes, petite duchesse. »',
          effets: { drapeaux: { registre: 'alexandra' } },
          suite: e => ((D(e).calcul === 'sans_boulier' && e.traits.lucidite >= 3) || e.traits.discipline >= 4 || e.traits.lucidite >= 4)
            ? 'c1_registre_reussite' : 'c1_registre_rate'
        },
        {
          texte: 'Te taire, et le dire au Duc plus tard, en privé.',
          effets: { soupcons: 3, rel: { duc: 2 }, drapeaux: { registre: 'duc', fraudeSenechal: true } },
          apres: 'Le soir, tu poses le registre sur la table du Duc. Il vérifie, longtemps. « Qu\'on refasse tous ces comptes. » Il ne dit pas d\'où vient l\'information. Le sénéchal ne sait pas qui l\'a trahi. Pour l\'instant.',
          suite: 'c1_horaires'
        },
        {
          texte: 'Te taire tout court. Une fraude connue d\'une seule personne est un levier.',
          effets: { colonie: 4, drapeaux: { registre: 'levier', fraudeSenechal: true, levierSenechal: true } },
          apres: 'Cette nuit, tu recopieras les chiffres de mémoire. Le sénéchal vole son duc. Un jour, il fera ce que tu lui diras.',
          suite: 'c1_horaires'
        }
      ]
    },
    {
      id: 'c1_registre_reussite', acte: 5, lieu: 'bureau', portrait: 'alexandra', nom: 'Alexandra',
      entree: { alexandra: 5, soupcons: -6, rel: { duc: 3, senechal: -3 }, drapeaux: { senechalHostile: true, fraudeSenechal: true, registreTrouve: true } },
      texte: [
        'Ses doigts courent sur le parchemin. Ses lèvres bougent à peine. Puis elle s\'arrête, confuse.',
        '« Mademoiselle Stein, j\'ai fait une erreur. Mon total ne correspond pas à celui qui est écrit. »',
        '« Évidemment, l\'enfant se trompe, » coupe le sénéchal. « Ces registres sont vérifiés. »',
        '« Recomptez, petite duchesse. » Elle recompte, plus lentement. Même résultat.',
        'Le Duc vérifie au boulier, puis à la tablette de cire. Son visage se durcit. « Exact. Qu\'on refasse tous ces comptes. Ligne par ligne. »',
        'À neuf ans, elle vient de corriger la chancellerie de son père. Et le sénéchal vient d\'apprendre ton nom.'
      ],
      suite: 'c1_horaires'
    },
    {
      id: 'c1_registre_rate', acte: 5, lieu: 'bureau', portrait: 'alexandra', nom: 'Alexandra',
      entree: { alexandra: -3, soupcons: 4, rel: { duc: -1 } },
      texte: [
        'Elle compte, recompte, se perd dans les retenues. Ses doigts cherchent un boulier qui n\'est pas là.',
        '« Quarante... non... » Le total qu\'elle annonce est faux, mais faux autrement que celui du registre.',
        'Le sénéchal sourit. « Votre méthode étrangère a ses limites, mademoiselle. »',
        'Le Duc referme le registre. La fraude reste dedans, et l\'enfant rougit de honte à côté de toi.',
        '— Il aurait fallu qu\'elle sache compter sans boulier, et voir ce qui cloche.'
      ],
      suite: 'c1_horaires'
    },
    {
      id: 'c1_horaires', acte: 5, lieu: 'bureau', portrait: 'adelheid', nom: 'Adelheid Stein',
      texte: [
        'Avant de quitter la halle, une occasion. Le sénéchal connaît les rythmes du duché mieux que personne : les heures de travail des paysans, les corvées, les saisons.',
        'Ce sont exactement les informations qu\'attend le QG.'
      ],
      choix: [
        {
          texte: 'L\'interroger « pour la leçon de la petite duchesse ».',
          verrou: e => !D(e).senechalHostile,
          raison: 'Le sénéchal ne te dira plus rien : il sait qui l\'a exposé.',
          effets: { colonie: 5, drapeaux: { horaires: true } },
          apres: 'Pris de court, il détaille : l\'aube, les champs jusqu\'au crépuscule, les corvées du calendrier du château. Alexandra répète tout à voix basse. Toi, tu retiens chaque mot.',
          suite: 'c1_lettre'
        },
        {
          texte: 'Demander aux clercs, plus discrètement.',
          effets: { colonie: 3, soupcons: 3, drapeaux: { horaires: true } },
          apres: 'Les clercs parlent, contents qu\'on les écoute pour une fois. L\'un d\'eux racontera plus tard au sénéchal que l\'étrangère posait beaucoup de questions.',
          suite: 'c1_lettre'
        },
        {
          texte: 'Ne rien demander. Pas aujourd\'hui.',
          apres: 'Tu sors sans rien demander. Il y aura d\'autres occasions. Peut-être.',
          suite: 'c1_lettre'
        }
      ]
    },

    /* ===================== ACTE 6 ===================== */
    {
      id: 'c1_lettre', acte: 6, lieu: 'chambre', portrait: 'adelheid', nom: 'Adelheid Stein',
      texte: [
        'Un soir, on frappe. Alexandra, une enveloppe dans les mains, deux gardes derrière elle. « Père m\'a demandé de vous donner ceci. Une lettre de votre famille. »',
        'Le cachet a été ouvert puis refermé avec soin. Le Duc l\'a lue. Avant lui, le QG l\'a lue : rien ne quitte la Colonie sans inspection, pas même les mots d\'un petit frère.',
        '*Mon incroyable sœur... Nous voyons de plus en plus le soleil... Je compte rejoindre la Colonie après mes études.*',
        'Dans les marges, des croquis maladroits : fleur, oiseau, cercle, tiges allongées. Pour toi, une seule question. *Rapport ?*',
        'Alexandra s\'est assise sur ton lit sans y être invitée. « Qui t\'a écrit ? Et toi, tu as quel âge ? »'
      ],
      choix: [
        {
          texte: '« Mon petit frère. Il a quinze ans. » Puis la vérité : « J\'en ai dix-sept. »',
          effets: { alexandra: 6, soupcons: 5, rel: { duchesse: -2 }, drapeaux: { age: 17 } },
          apres: '« Mais tu... tu sembles tellement plus grande ! » « La discipline fait grandir plus vite que les années. » Elle te tutoie sans s\'en rendre compte. Tu ne la corriges pas.',
          suite: 'c1_rapport'
        },
        {
          texte: 'Garder ton âge d\'agente : « Vingt-deux ans. »',
          effets: { soupcons: -2, drapeaux: { age: 22 } },
          apres: 'Elle hoche la tête, déçue de ne pas avoir découvert de secret. Le mensonge est propre. Il ne coûte rien, aujourd\'hui.',
          suite: 'c1_rapport'
        },
        {
          texte: '« Cela ne vous regarde pas, petite duchesse. »',
          effets: { alexandra: -4, drapeaux: { age: 'cache' } },
          apres: 'Elle se lève, vexée, et sort. Les gardes la suivent. Tu restes seule avec la lettre, ce qui est, au fond, plus pratique.',
          suite: 'c1_rapport'
        }
      ]
    },
    {
      id: 'c1_rapport', acte: 6, lieu: 'chambre', portrait: 'adelheid', nom: 'Rapport codé',
      texte: e => {
        const t = ['Tu prends une feuille neuve. Le texte sera banal : santé, encouragements, une liste de souhaits. *Un violon, un jeu d\'échecs, un gramophone et ses disques, mon paquet spécial, et du chocolat, je te prie.*',
          'Le vrai rapport se cache dans les marges, en kanjis déguisés en décorations. Tu as de quoi écrire :',
          '— La situation du Duc, de sa famille et de sa cour.'];
        if (D(e).plansChateau) t.push('— Les points d\'entrée du château.');
        if (D(e).horaires) t.push('— Les horaires des paysans et des domestiques.');
        if (D(e).fraudeSenechal) t.push('— La fraude du sénéchal, la corruption du duché.');
        if (D(e).notes) t.push('— Tes notes sur chaque membre de la famille.');
        t.push('Une servante entre sans frapper, un plateau à la main. Son regard glisse sur ta feuille. Elle recopiera le texte pour le Duc. Pas les marges.');
        return t;
      },
      choix: [
        {
          texte: 'Tout envoyer.',
          effets: e => {
            const n = ['plansChateau', 'horaires', 'fraudeSenechal', 'notes'].filter(k => D(e)[k]).length;
            return { colonie: 3 + n * 3, famille: 2 + n * 2, drapeaux: { rapport1: 'complet' } };
          },
          apres: 'Les marges se remplissent. Le QG sera satisfait de ce qu\'il lira. Il saura aussi exactement ce que tu sais, et donc ce que tu ignores.',
          suite: 'c1_copie'
        },
        {
          texte: 'Tout envoyer, sauf ce que tu gardes pour toi.',
          si: e => D(e).fraudeSenechal || D(e).plansChateau,
          effets: e => {
            const n = ['plansChateau', 'horaires', 'fraudeSenechal', 'notes'].filter(k => D(e)[k]).length;
            return { colonie: 1 + n * 2, famille: 1 + n, drapeaux: { rapport1: 'partiel', secretGarde: true } };
          },
          apres: 'Tu gardes une carte pour toi. Peut-être la plus utile. Un agent qui ne garde rien n\'a rien pour se protéger, ni pour protéger les siens.',
          suite: 'c1_copie'
        },
        {
          texte: 'Envoyer le minimum : tout va bien, la mission suit son cours.',
          effets: { colonie: -8, famille: -6, drapeaux: { rapport1: 'minimal' } },
          apres: 'Trois kanjis. Le QG lira ce vide comme une faute, ou comme une trahison. Ton petit frère, lui, recevra une lettre polie.',
          suite: 'c1_copie'
        }
      ]
    },
    {
      id: 'c1_copie', acte: 6, lieu: 'bureau', portrait: 'duchesse', nom: 'La Duchesse',
      texte: e => {
        const t = ['Dans leurs appartements, le Duc et la Duchesse lisent la copie de la servante.',
          '« Rien d\'inconvenant, » dit la servante. « Une écriture sobre, des formules polies. Des dessins dans les marges : une coutume de son pays, d\'après la petite. »'];
        if (D(e).age === 17) t.push('« Mais elle a confié son âge à la jeune duchesse. Dix-sept ans. » La Duchesse se lève : « Dix-sept ans, et logée si près de notre enfant ! Il faut s\'en défaire ! » Le Duc fait rouler le parchemin entre ses doigts. « Suspect, oui. Pas un crime. »');
        if (D(e).registreTrouve) t.push('« Elle a appris à notre fille à lire les comptes de ma chancellerie, » dit le Duc. « Le sénéchal me volait. Elle est utile. »');
        if (D(e).registre === 'duc') t.push('« C\'est elle qui m\'a montré la fraude du sénéchal, » dit le Duc. « En privé. Sans s\'en vanter. »');
        if (D(e).origine === 'mensonge') t.push('« Elle a menti sur son pays, » rappelle la Duchesse. Le Duc ne répond pas tout de suite.');
        if (e.jauges.soupcons >= 70) t.push('« Qu\'on renforce la surveillance, » dit le Duc. « Chaque mot vérifié, chaque geste rapporté. Au moindre faux pas, elle part. »');
        else t.push('« Qu\'on la surveille, » dit le Duc. « Mais son enseignement est réel. Tant qu\'il élève notre fille, elle reste. »');
        t.push('« Utile, » répète la Duchesse. « Mais étrangère. » « Justement. C\'est pour ça que je l\'ai choisie. »');
        return t;
      },
      suite: 'c1_bilan'
    },
    {
      id: 'c1_bilan', acte: 6, lieu: 'etude', portrait: 'alexandra', nom: 'Fin du chapitre 1', fin: true,
      texte: e => {
        const tr = e.traits, d = D(e), r = e.rel;
        const t = ['Deux mois à Vermillon.'];
        t.push(`Alexandra · Discipline ${tr.discipline}, Lucidité ${tr.lucidite}, Empathie ${tr.empathie}.`);
        const fort = Object.entries(tr).sort((a, b) => b[1] - a[1])[0][0];
        t.push({ discipline: 'Elle se tient droite, elle obéit vite. Elle commence à te ressembler.', lucidite: 'Elle regarde les adultes autrement. Elle cherche ce qu\'ils cachent, toi comprise.', empathie: 'Elle voit encore les enfants pieds nus. Elle n\'a pas appris à détourner les yeux.' }[fort]);
        t.push(r.duc >= 3 ? 'Le Duc te fait confiance, autant qu\'un duc peut faire confiance.' : r.duc <= -1 ? 'Le Duc se méfie de toi. Il ne le cache pas.' : 'Le Duc te tolère. Il te surveille.');
        if (d.senechalHostile) t.push('Le sénéchal te hait. Il a perdu la face devant une enfant, par ta faute.');
        else if (d.levierSenechal) t.push('Le sénéchal ignore que tu connais sa fraude. C\'est une arme, si tu sais quand t\'en servir.');
        t.push({ complet: 'Le QG a reçu un rapport complet.', partiel: 'Le QG a reçu un rapport. Pas tout.', minimal: 'Le QG a reçu un rapport vide. Il s\'en souviendra.' }[d.rapport1] || '');
        t.push('Ce que tu as fait reviendra.');
        t.push('— Le chapitre 2, Feu sur Vermillon, arrive bientôt. Ta partie est sauvegardée.');
        return t.filter(Boolean);
      }
    }
  ]);
})();
