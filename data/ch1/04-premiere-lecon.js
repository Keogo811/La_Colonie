/* Chapitre I — scènes 8 à 13 : le jour d'avant, la salle d'étude, les cuisines, la première leçon, le dîner, la nuit. */
(function () {
  const LC = window.LA_COLONIE;

  LC.scene('c1_jour_libre', { acte: 1, lieu: 'cour', nomLieu: 'Cour basse, à l\'aube', garde: 'forte', presents: ['lieutenant'] }, [
    N('À l\'aube, la cour sent le crottin et le vin renversé. Des valets ramassent des coupes oubliées sur les marches.'),
    N('Les cavaliers de la Colonie sellent leurs chevaux. Le lieutenant enfile ses gants.'),
    D('lieutenant', 'neutre', 'Le Gouverneur sera content. Je lui dirai que vous avez été… convaincante.'),
    D('lieutenant', 'mefiance', 'Je lui dirai aussi le reste. Tout. C\'est mon travail.'),
    SI(e => e.drapeaux.ageRevele, [
      D('lieutenant', 'colereFroide', 'Dix-sept ans, devant toute la cour. Vous avez de la chance que ça ait plu au Duc. Le QG, lui, n\'aimera pas.'),
      EFFETS({ colonie: -6 }),
      P('Je sais.')
    ]),
    D('lieutenant', 'neutre', 'Un dernier mot pour le Gouverneur ?'),
    CHOIX([
      { t: 'Lui confier ce qu\'elle a appris au banquet.', si: e => e.drapeaux.secretReyon || e.drapeaux.offreReyon, effets: { colonie: 6, drapeaux: { infoTransmise: true } }, suite: [
        A('neutre', 'Dites-lui que Reyon veut marier l\'héritière à son prince cadet. Qu\'il est prêt à nous céder les vallées de l\'Est pour qu\'on le laisse faire.'),
        D('lieutenant', 'surprise', '…En une seule journée ?'),
        A('neutre', 'Les savants boivent. Les savants parlent.'),
        D('lieutenant', 'rireMoqueur', 'Ha ! Le Gouverneur va vous adorer, Stein.'),
        P('Le Gouverneur n\'adore personne. Mais il notera mon nom en haut d\'une liste au lieu d\'en bas.')
      ] },
      { t: '« L\'aqueduc. Qu\'on étudie l\'aqueduc. »', si: e => e.drapeaux.penseeAqueduc, effets: { colonie: 3 }, suite: [
        A('neutre', 'Dites-lui de faire relever le tracé de l\'aqueduc. Et de chercher s\'ils ont un puits dans la cour haute.'),
        D('lieutenant', 'neutre', 'Je transmettrai.')
      ] },
      { t: '« Rien. Il aura mon rapport. »', effets: {}, suite: [
        A('neutre', 'Rien. Il aura mon premier rapport en temps voulu.'),
        D('lieutenant', 'neutre', 'Comme vous voudrez.')
      ] }
    ]),
    D('lieutenant', 'neutre', 'Bonne chance, Stein. Vraiment.'),
    N('Il monte en selle. Les quatre cavaliers le suivent sous la herse. Le bruit des sabots descend la route, de plus en plus faible.'),
    SORT('lieutenant'),
    N('Puis il n\'y a plus rien. Le vent. Un coq. Un valet qui siffle.'),
    P('Voilà. Je suis seule.'),
    P('La Colonie la plus proche est à quatre jours de cheval. Si quelque chose tourne mal, personne ne viendra.'),
    P('Ou peut-être que si. Si le Gouverneur juge que ça en vaut la peine.', 'neutre'),

    LIEU('etude'),
    N('On lui a montré la salle d\'étude au milieu de la matinée.'),
    N('C\'était une jolie pièce. Des tentures brodées de licornes, des coussins, un pupitre doré, des jouets sur une étagère. Une tapisserie de chasse sur tout un mur.'),
    P('Une chambre de poupée.', 'mepris'),
    N('À midi, deux valets éberlués ont tout emporté. Il ne reste que quatre murs gris, la haute fenêtre, un tableau noir, une table. Une seule chaise.'),
    N('Une femme ronde aux cheveux gris, serrés en chignon, se tient sur le seuil depuis cinq minutes sans oser entrer.'),
    ENTRE('nourrice', 'inquiet'),
    D('nourrice', 'inquiet', 'Mademoiselle… Vous avez fait enlever les licornes.'),
    A('neutre', 'Oui.'),
    D('nourrice', 'inquiet', 'C\'est la petite qui les avait choisies. Pour ses sept ans.'),
    P('La nourrice. Celle qui assistera aux leçons. Celle qui rapportera chacun de mes mots à la Duchesse.'),
    D('nourrice', 'neutre', 'Je suis Berthe. Je m\'occupe d\'Alexandra depuis sa naissance. Et de Clovis aussi, le pauvre ange.'),
    D('nourrice', 'severe', 'Je vous préviens, mademoiselle : je ne laisserai personne faire de mal à cette enfant. Personne.'),
    CHOIX([
      { t: '« Moi non plus. Nous voulons la même chose, Berthe. »', effets: { rel: { nourrice: 2 }, soupcons: -2 }, suite: [
        A('neutre', 'Moi non plus. Nous voulons la même chose, Berthe : qu\'elle grandisse forte.'),
        D('nourrice', 'neutre', '…Forte. Elle a neuf ans, mademoiselle. Elle a besoin d\'être aimée, pas d\'être forte.'),
        A('neutre', 'Elle a vous pour être aimée. Elle m\'a moi pour le reste.'),
        D('nourrice', 'inquiet', 'Hm.'),
        P('Elle ne m\'aime pas. Mais elle ne me déteste plus tout à fait.')
      ] },
      { t: '« Alors vous ne serez pas déçue. Je ne la toucherai pas. »', effets: { rel: { nourrice: 0 } }, suite: [
        A('neutre', 'Alors nous nous entendrons. Je ne la toucherai pas, je ne crierai pas. Je lui apprendrai.'),
        D('nourrice', 'neutre', 'On verra bien.')
      ] },
      { t: '« Votre rôle est de regarder. Pas d\'intervenir. »', effets: { rel: { nourrice: -2 }, traits: { discipline: 1 }, drapeaux: { nourriceHostile: true } }, suite: [
        A('neutre', 'Votre rôle sera d\'assister, Berthe. Pas d\'intervenir. Si vous la consolez à chaque erreur, elle ne fera plus que des erreurs.'),
        D('nourrice', 'colere', 'Je… Eh bien ! On verra ce qu\'en dira Madame.'),
        N('Elle tourne les talons. Ses souliers claquent sur les dalles du couloir jusqu\'au bout.'),
        P('Elle ira tout raconter. Qu\'elle le fasse. Il faut que l\'enfant comprenne dès demain qui commande dans cette pièce.')
      ] }
    ]),
    SORT('nourrice'),
    ALLER('c1_cuisines')
  ]);

  LC.scene('c1_cuisines', { acte: 1, lieu: 'couloir', nomLieu: 'Escalier des cuisines', garde: 'faible', presents: [] }, [
    N('Le soir, elle a demandé qu\'on lui monte son repas. Personne n\'est venu.'),
    N('Alors elle descend elle-même. L\'escalier de service plonge vers une chaleur grasse, des odeurs d\'oignon et de graisse brûlée.'),
    N('Sur la dernière marche, elle s\'arrête. Derrière la porte entrouverte, des voix.'),
    V('Une servante', '… et elle a fait jeter les licornes de la petite. Toutes. Berthe en a pleuré dans la buanderie.'),
    V('La cuisinière', 'Une sorcière, je te dis. T\'as vu ses yeux ? Personne a des yeux de cette couleur.'),
    V('Un valet', 'Moi je dis qu\'elle est pas pire que le sénéchal.'),
    V('La cuisinière', 'Chut ! Pas si fort.'),
    P('Le sénéchal. L\'homme en noir qui comptait les invités.'),
    CHOIX([
      { t: 'Rester. Écouter jusqu\'au bout.', effets: { drapeaux: { ecouteCuisine: true } }, suite: [
        N('Elle ne bouge plus. Elle respire par la bouche, lentement.'),
        V('Le valet', 'Quoi, « chut » ? Tout le monde le sait. Il a encore fait doubler la taille au moulin de Herrel. Et l\'argent, il est pas dans les coffres de Monseigneur.'),
        V('Une servante', 'Mon oncle dit qu\'il a fait battre un homme jusqu\'au sang pour trois sacs de seigle.'),
        V('La cuisinière', 'Et Monseigneur, il voit rien ?'),
        V('Le valet', 'Monseigneur, il lit pas les registres. Il fait confiance. C\'est ça le problème avec lui, il fait confiance.'),
        P('Un intendant qui vole son maître. Un maître qui ne vérifie pas. Une fissure.'),
        EFFETS({ colonie: 3, drapeaux: { fraudeSoupconnee: true } }),
        V('Une servante', 'Et les gardes ? Ils sont combien cette nuit, sur les remparts ?'),
        V('Le valet', 'Six, comme toujours depuis l\'hiver. Le capitaine a plus les hommes. La moitié est partie aux frontières de Reyon.'),
        P('Six hommes pour tout un château. La nuit.'),
        EFFETS({ colonie: 3, drapeaux: { rondes: true } }),
        N('Une chaise racle le sol, de l\'autre côté. Des pas viennent vers la porte.'),
        CHOIX([
          { t: 'Remonter trois marches sans bruit, puis redescendre en faisant sonner ses talons.', tag: 'Discipline', effets: { soupcons: -1 }, suite: [
            N('Elle recule dans l\'ombre de l\'escalier. Trois marches. Puis elle redescend, d\'un pas net, sonore, comme si elle arrivait à l\'instant.'),
            N('La porte s\'ouvre sur un valet avec un seau. Il manque de le lâcher.'),
            V('Le valet', 'M-mademoiselle ! On… on vous avait pas vue.'),
            A('neutre', 'On ne m\'a pas monté mon repas. Je viens le chercher.'),
            P('Il se demande depuis combien de temps je suis là. Il ne le saura jamais.')
          ] },
          { t: 'Ne pas bouger. Les regarder en face quand la porte s\'ouvre.', effets: { soupcons: 6, rel: { senechal: -1 } }, suite: [
            N('La porte s\'ouvre. Un valet avec un seau. Derrière lui, la cuisine entière se fige.'),
            N('Elle est debout sur la dernière marche, immobile. Depuis combien de temps ? Leurs visages le demandent tous.'),
            A('neutre', 'On ne m\'a pas monté mon repas.'),
            V('La cuisinière', '…J-je vous prépare un plateau, mademoiselle.'),
            P('Demain, tout le château saura que l\'étrangère écoute aux portes. Et le sénéchal le saura avant les autres.', 'colere')
          ] }
        ])
      ] },
      { t: 'Entrer maintenant, avant qu\'ils en disent plus.', effets: { soupcons: -2, rel: { senechal: 0 } }, suite: [
        N('Elle pousse la porte. Les voix se taisent net.'),
        N('Une cuisine voûtée, une cheminée où rôtit un mouton entier, cinq visages qui pâlissent.'),
        A('neutre', 'On ne m\'a pas monté mon repas. Je viens le chercher.'),
        V('La cuisinière', 'Tout… tout de suite, mademoiselle.'),
        P('Je n\'ai rien appris. Mais ils ne me craignent pas encore. Ça viendra.')
      ] }
    ]),
    LIEU('cuisine'),
    N('On lui tend un plateau. Du pain, du fromage, une soupe épaisse aux herbes. Une pomme.'),
    N('Dans un coin, près de l\'âtre, un garçon de six ou sept ans aux boucles blondes en bataille est assis sur un tonneau et vole des châtaignes dans un panier.'),
    ENTRE('clovis', 'neutre'),
    D('clovis', 'neutre', 'C\'est toi la sorcière ?'),
    V('La cuisinière', 'Monseigneur Clovis !'),
    P('Le fils du Duc. Dans la cuisine, à cette heure, une châtaigne dans chaque poing.'),
    CHOIX([
      { t: '« Oui. Et je mange les petits garçons qui volent. »', effets: { drapeaux: { clovisPeur: true } }, suite: [
        A('neutre', 'Oui. Et je mange les petits garçons qui volent des châtaignes.'),
        D('clovis', 'peur', '…'),
        N('Il lâche les châtaignes et file entre les jambes de la cuisinière. On l\'entend crier « Berthe ! » jusqu\'au bout du couloir.'),
        P('Il a l\'air d\'un imbécile. Mon frère était plus vif, à son âge.'),
        P('Heureusement que c\'est l\'autre dont j\'ai la charge.')
      ] },
      { t: '« Non. Je suis la préceptrice de ta sœur. »', effets: {}, suite: [
        A('neutre', 'Non. Je suis la préceptrice de ta sœur.'),
        D('clovis', 'moue', 'Beurk. Moi je veux pas de leçons. Je veux un cheval.'),
        A('neutre', 'Un cheval ne se monte pas sans leçons.'),
        D('clovis', 'moue', '…C\'est pas vrai.'),
        A('neutre', 'Demande au capitaine.'),
        N('Il réfléchit, la bouche pleine. Puis il saute du tonneau et part en courant, sans doute pour aller demander au capitaine.'),
        P('Mon frère était plus vif à son âge. Mais celui-là n\'est pas tout à fait idiot.')
      ] },
      { t: 'L\'ignorer et remonter.', effets: {}, suite: [
        N('Elle prend son plateau et remonte sans lui accorder un regard.'),
        D('clovis', 'moue', 'Elle répond même pas ! Malpolie !'),
        P('Un enfant gâté. Il n\'aura jamais froid de sa vie.')
      ] }
    ]),
    SORT('clovis'),
    ALLER('c1_lecon1')
  ]);

  LC.scene('c1_lecon1', { acte: 2, titre: 'Première leçon', lieu: 'etude', nomLieu: 'Salle d\'étude', garde: 'faible', presents: [] }, [
    N('Le matin est clair, encore humide de rosée. La lumière crue tombe de la haute fenêtre sur la table nue.'),
    N('Adelheid est debout près du tableau depuis une heure. Une liasse de feuillets sous le bras. Rien ne bouge en elle.'),
    P('Le premier jour décide de tous les autres. Ce qu\'elle verra ce matin, elle le reverra chaque matin pendant des années.'),
    P('Donc : rien. Pas de chaleur. Pas de dureté. Une règle.'),
    N('Des pas dans le couloir. De petits pas pressés, et d\'autres, plus lourds, qui traînent.'),
    N('La porte de bois sombre s\'ouvre en grinçant.'),
    ENTRE('alexandra', 'neutre'),
    ENTRE('nourrice', 'neutre'),
    N('Alexandra porte une robe de laine claire, sans broderie. On lui a peigné les boucles en hâte et un ruban est déjà de travers.'),
    N('Elle s\'arrête net sur le seuil. Elle regarde les murs nus. L\'étagère vide. La seule chaise.'),
    D('alexandra', 'surprise', 'Où… où sont mes licornes ?'),
    D('nourrice', 'triste', 'Allons, mon petit cœur…'),
    CHOIX([
      { t: '« Elles distrayaient. Ici, on apprend. »', effets: { alexandra: -3, traits: { discipline: 1 } }, suite: [
        A('neutre', 'Elles distrayaient. Ici, on apprend. Vous les retrouverez dans votre chambre.'),
        D('alexandra', 'triste', '…'),
        N('Les lèvres de l\'enfant tremblent. Elle ne pleure pas. Elle regarde la nourrice, qui serre les poings.'),
        P('Elle ne pleure pas. Bien.')
      ] },
      { t: '« Je les ai fait porter dans votre chambre. Elles vous attendront ce soir. »', effets: { alexandra: 2 }, suite: [
        A('neutre', 'Je les ai fait porter dans votre chambre. Elles vous attendront ce soir, après la leçon.'),
        D('alexandra', 'neutre', '…Toutes ?'),
        A('neutre', 'Toutes. Ici, il n\'y a que vous et ce que vous apprenez. C\'est mieux ainsi.'),
        P('Ce n\'est pas vrai. Elles sont dans un grenier. Mais je ferai en sorte que ça le devienne avant ce soir.'),
        EFFETS({ drapeaux: { promesseLicornes: true } })
      ] },
      { t: 'Ne pas répondre. La saluer.', effets: {}, suite: [
        N('Adelheid ne répond pas à la question. Elle incline la tête, un salut parfait, conforme à l\'étiquette du pays, étudié avec une exactitude déroutante.')
      ] }
    ]),
    A('neutre', 'Bonjour, petite duchesse.'),
    N('Alexandra tente d\'imiter le salut. Ses mains se placent mal. Ses yeux tombent trop tôt.'),
    CHOIX([
      { t: '« Redressez la nuque. Les yeux restent levés jusqu\'à la fin. »', effets: { traits: { discipline: 1 }, alexandra: -1 }, suite: [
        A('neutre', 'Redressez la nuque. Les yeux doivent rester levés jusqu\'à la fin.'),
        N('Pas de colère. Pas de tendresse. Une rectification nette.'),
        N('Alexandra obéit, les joues rouges.'),
        P('Elle a obéi tout de suite. Elle a l\'habitude qu\'on la corrige. Moins qu\'on la corrige sans hausser la voix.')
      ] },
      { t: 'Refaire le salut devant elle, lentement, pour qu\'elle voie.', effets: { traits: { discipline: 1 }, alexandra: 3 }, suite: [
        A('neutre', 'Regardez-moi.'),
        N('Adelheid refait le salut. Lentement, décomposé. La main. Le pied. La nuque. Les yeux, qui ne quittent jamais ceux de l\'enfant.'),
        A('neutre', 'À vous.'),
        N('Alexandra recommence. Mieux. Pas bien, mais mieux.'),
        A('neutre', 'Encore.'),
        N('La troisième fois, les yeux restent levés jusqu\'à la fin.'),
        D('alexandra', 'joie', '…Comme ça ?'),
        A('neutre', 'Comme ça.')
      ] },
      { t: 'Laisser passer. Ce n\'est que le premier jour.', effets: { traits: { empathie: 1, discipline: -1 }, alexandra: 1 }, suite: [
        N('Adelheid laisse passer. La nourrice, au fond, hausse un sourcil surpris.'),
        P('Une concession. Une seule. Elle ne s\'en souviendra pas, la nourrice si.')
      ] }
    ]),
    N('L\'enfant se laisse conduire jusqu\'à la chaise, petite et sévère, comme taillée pour rappeler son rang d\'élève plus que celui d\'héritière.'),
    N('Adelheid reste debout. La nourrice s\'assoit sur un tabouret qu\'elle a apporté elle-même, près de la porte.'),
    N('La craie crisse sur l\'ardoise.'),
    P('Je déteste ce bruit.', 'mepris'),
    A('neutre', 'Ceci est l\'océan Occidental.'),
    A('neutre', 'À son extrémité orientale s\'étend le continent d\'Argoos. Ici, votre monde.'),
    N('Alexandra fixe plus les mains de sa préceptrice que le tableau. Des doigts pâles, effilés, qui tiennent la craie comme on tiendrait une poignée d\'épée.'),
    A('neutre', 'Au nord, l\'Empire Romen. Héritier des anciens conquérants. Ses frontières vont des collines du nord jusqu\'à l\'Himeron.'),
    A('neutre', 'Au sud, l\'Empire de Targaien. Rude. Plus proche de la tribu que de l\'empire. On dit qu\'ils ont dompté l\'hiver.'),
    D('alexandra', 'neutre', 'Mademoiselle Stein ?'),
    D('alexandra', 'neutre', 'Pourquoi vous dites « votre » monde ? Et pas « notre » monde ?'),
    P('…', 'surprise'),
    P('Neuf ans. Elle écoute les pronoms.'),
    CHOIX([
      { t: '« Parce que je viens d\'ailleurs. Ce monde est le vôtre avant d\'être le mien. »', effets: { alexandra: 2, traits: { lucidite: 1 }, soupcons: 1 }, suite: [
        A('neutre', 'Parce que je viens d\'ailleurs, petite duchesse. Ce monde est le vôtre avant d\'être le mien.'),
        D('alexandra', 'neutre', '…D\'ailleurs comment ?'),
        A('neutre', 'Nous y viendrons.')
      ] },
      { t: '« Une erreur de langue. Je parle encore mal votre langue. »', effets: { soupcons: -1, traits: { lucidite: -1 } }, suite: [
        A('facade', 'Une erreur de langue. Votre langue est difficile pour moi.'),
        D('alexandra', 'moue', 'Vous la parlez mieux que Clovis.'),
        P('Elle ne me croit pas. Mais elle laisse passer. Elle apprendra que les adultes mentent. Autant que ce soit moi qui le lui apprenne.')
      ] },
      { t: '« Bonne question. Retenez-la : écoutez toujours les petits mots. »', effets: { alexandra: 3, traits: { lucidite: 2 }, soupcons: 2 }, suite: [
        A('neutre', 'Bonne question.'),
        N('La nourrice relève la tête. Alexandra aussi. Personne ne s\'attendait à un compliment.'),
        A('neutre', 'Retenez ceci : les gens se trahissent dans les petits mots. « Votre », « notre ». « Peut-être », « certainement ». Écoutez-les toujours.'),
        D('alexandra', 'joie', 'Même vous ?'),
        A('neutre', 'Surtout moi.'),
        P('Pourquoi je lui apprends ça ? C\'est contre moi qu\'elle s\'en servira un jour.'),
        P('Parce qu\'une enfant lucide est plus utile qu\'une enfant aveugle. C\'est tout.')
      ] }
    ]),
    A('neutre', 'Ici, au centre, les royaumes de Germie et de Reyon, entourés de principautés et de duchés.'),
    A('neutre', 'C\'est là que se trouve votre maison. Le duché de Vermillon, vassal du royaume de Reyon.'),
    N('Alexandra reconnaît enfin quelque chose. Elle lève timidement la main.'),
    D('alexandra', 'joie', 'Là… Là, c\'est Vermillon ?'),
    A('neutre', 'C\'est exact, petite duchesse.'),
    N('Ni félicitation, ni reproche. L\'enfant baisse les yeux sur sa carte inachevée, les joues rouges, sans savoir si elle a bien fait.'),
    EFFET('encre'),
    N('Puis, en recopiant, sa plume dérape. Une grosse tache d\'encre s\'étale au milieu de l\'Empire Romen.'),
    D('alexandra', 'peur', 'Oh non…'),
    N('Elle lève vers sa préceptrice un visage terrifié. La nourrice se penche, prête à bondir.'),
    CHOIX([
      { t: '« Recommencez. Sur une feuille neuve. »', effets: { traits: { discipline: 1 } }, suite: [
        A('neutre', 'Recommencez. Sur une feuille neuve.'),
        N('Elle pose une feuille vierge devant l\'enfant. Rien d\'autre.'),
        D('alexandra', 'neutre', '…Vous êtes pas fâchée ?'),
        A('neutre', 'Une tache ne mérite pas qu\'on se fâche. Une tache recommencée deux fois, si.')
      ] },
      { t: 'Prendre la feuille. Transformer la tache en montagne.', effets: { alexandra: 4, traits: { empathie: 1 }, drapeaux: { tacheMontagne: true } }, suite: [
        N('Adelheid prend la feuille. Elle trempe la plume, et en quatre traits, la tache devient un massif montagneux, hérissé de pics.'),
        A('neutre', 'L\'Himeron. Vous l\'aviez oublié.'),
        D('alexandra', 'joie', '…!'),
        N('L\'enfant regarde la feuille comme on regarde un tour de magie. La nourrice se rassoit lentement.'),
        P('Une ruse de rien. Elle s\'en souviendra plus que de toute la carte.')
      ] },
      { t: '« Vous tremblez. Pourquoi tremblez-vous ? »', tag: 'Lucidité', effets: { traits: { lucidite: 1 }, alexandra: 1 }, suite: [
        A('neutre', 'Vous tremblez. Pourquoi ?'),
        D('alexandra', 'peur', 'Parce que… parce que j\'ai fait une faute.'),
        A('neutre', 'Et que croyez-vous que je vais faire ?'),
        D('alexandra', 'peur', '…Je sais pas. C\'est ça qui fait peur.'),
        P('Elle ne sait pas lire mon visage. Alors elle imagine le pire.'),
        A('neutre', 'Je vais vous donner une feuille neuve. C\'est tout. Quand vous ne savez pas, demandez-moi au lieu d\'imaginer.')
      ] }
    ]),
    N('La craie reprend. L\'Himeron, les cols, les rivières.'),
    N('Mais l\'enfant n\'écoute plus vraiment. Elle a levé les yeux vers le visage de sa préceptrice, et elle ne les baisse plus.'),
    A('neutre', 'Redirigez vos yeux sur le tableau, petite duchesse. Vous retiendrez mieux.'),
    D('alexandra', 'surprise', 'Ma… mademoiselle Stein… et vous… où venez-vous ?'),
    A('neutre', 'La question se formule ainsi : « D\'où venez-vous, mademoiselle Stein ? »'),
    A('neutre', 'Je viens d\'A—'),
    P('Allemagne.', 'surprise'),
    P('J\'ai failli dire Allemagne. Devant la nourrice.'),
    CHOIX([
      { t: '« …du Reichskommissariat Argen. Une jeune nation, contre l\'Himeron. »', effets: { soupcons: 2 }, suite: [
        A('neutre', '…du Reichskommissariat Argen. Une jeune nation, établie contre le centre de la chaîne de l\'Himeron.'),
        D('alexandra', 'surprise', 'Reeech… moi… sa… riat… Arr… goo…'),
        N('Un pli imperceptible passe sur la bouche d\'Adelheid. Ce n\'est pas un sourire.'),
        A('neutre', 'Vous pouvez l\'appeler simplement la Colonie. Ce n\'est pas important pour la leçon d\'aujourd\'hui.')
      ] },
      { t: '« …d\'Au-delà. D\'au-delà des montagnes. Un pays qui n\'est sur aucune carte. »', effets: { alexandra: 3, soupcons: 4, drapeaux: { auDela: true } }, suite: [
        A('neutre', '…d\'au-delà. Au-delà des montagnes. D\'un pays qui n\'est sur aucune de vos cartes.'),
        D('alexandra', 'joie', 'Comme dans les contes ?'),
        A('neutre', 'Non. Les contes finissent bien.'),
        N('Au fond de la pièce, la nourrice a cessé de tricoter.'),
        P('Elle le répétera mot pour mot à la Duchesse. « Un pays qui n\'est sur aucune carte. » Imbécile.', 'colere')
      ] },
      { t: 'Couper : « Ce n\'est pas le sujet. Le tableau. »', effets: { alexandra: -3, soupcons: -1 }, suite: [
        A('neutre', 'Ce n\'est pas le sujet de la leçon. Le tableau.'),
        D('alexandra', 'triste', '…Oui, mademoiselle.'),
        P('Elle est vexée. Mais la nourrice n\'a rien entendu d\'intéressant.')
      ] }
    ]),
    N('La leçon dure encore deux heures. L\'enfant recopie, se trompe, recommence.'),
    N('Quand les cloches sonnent midi, elle se lève, salue. La nuque droite, cette fois. Les yeux levés jusqu\'à la fin.'),
    D('alexandra', 'neutre', 'À demain, mademoiselle Stein.'),
    A('neutre', 'À demain, petite duchesse.'),
    SORT('alexandra'), SORT('nourrice'),
    N('La porte se referme. Adelheid reste seule devant le tableau couvert de royaumes.'),
    P('Elle a écouté. Un minimum.'),
    P('Elle m\'a regardée plus que la carte. Ce n\'est pas de l\'admiration. C\'est de la curiosité. La curiosité, ça se travaille.'),
    SI(e => e.drapeaux.promesseLicornes, [
      P('Les licornes. Le grenier. Avant ce soir.'),
      N('Elle passe l\'après-midi à les retrouver sous la poussière du grenier de l\'aile ouest, et à les faire porter, une à une, dans la chambre de l\'enfant.'),
      EFFETS({ alexandra: 3, drapeaux: { licornesRendues: true } })
    ]),
    ALLER('c1_diner')
  ]);

  LC.scene('c1_diner', { acte: 2, lieu: 'salle-a-manger', nomLieu: 'Salle à manger familiale', adel: false, garde: 'forte', presents: ['duc:joie', 'alexandra:joie', 'duchesse:neutre', 'clovis:moue'] }, [
    N('La salle à manger familiale est ronde, intime, ouverte sur un balcon où les étoiles sont déjà visibles.'),
    N('Un faisan rôti, des châtaignes, une soupe aux herbes. Au centre, une tarte aux mûres.'),
    D('alexandra', 'joie', 'Papa, papa ! Maman ! J\'ai appris plein de choses aujourd\'hui !'),
    D('duc', 'joie', 'Vraiment, ma petite étoile ? Raconte donc à ton vieux père.'),
    D('alexandra', 'joie', 'Elle a dessiné l\'océan Ochidental ! Et Argooch, et l\'Empire Romen, et Tagaien, et notre maison, le douché de Vermillon !'),
    SI(e => e.drapeaux.tacheMontagne, [
      D('alexandra', 'joie', 'Et j\'ai fait une tache, et elle l\'a changée en montagne ! L\'Himeron ! Comme ça, pfff, avec la plume !'),
      D('duc', 'surprise', 'Une montagne ? Ta préceptrice de glace ?')
    ]),
    SI(e => e.drapeaux.licornesRendues, [
      D('alexandra', 'joie', 'Et elle a remis mes licornes dans ma chambre. Toutes. Même celle avec la corne cassée.'),
      D('duchesse', 'surprise', '…Elle-même ?')
    ]),
    D('duchesse', 'inquiet', 'Comment est-elle avec toi, ma chérie ? Si elle est méchante, on peut changer de précepteur, tu sais.'),
    SI(e => e.jauges.alexandra < 15, [
      D('alexandra', 'triste', '…Elle me fait un peu peur.'),
      D('duchesse', 'colere', 'Claude !'),
      D('duc', 'neutre', 'Laisse-lui une semaine. Une seule.')
    ], [
      D('alexandra', 'neutre', 'Non, non, elle est pas méchante ! Elle parle jamais fort, et elle est pas en colère… ni gentille.'),
      D('alexandra', 'neutre', 'Elle sourit juste jamais.'),
      D('duc', 'joie', 'C\'est une bonne chose. Il faut de la discipline pour enseigner. Ta nourrice te gâte trop.')
    ]),
    SI(e => e.drapeaux.auDela, [
      D('duchesse', 'inquiet', 'Berthe m\'a dit qu\'elle venait d\'un pays « qui n\'est sur aucune carte ». Tu entends ça, Claude ?'),
      D('duc', 'neutre', '…J\'entends.'),
      EFFETS({ soupcons: 3 })
    ]),
    D('duc', 'joie', 'Dis-moi, Sophie, ta préceptrice ne t\'a rien appris de bizarre, j\'espère ?'),
    D('alexandra', 'neutre', 'Non, rien de bizarre, Papa.'),
    N('Mademoiselle Stein n\'a rien dit de bizarre. Mais ses yeux, sa voix, son sourire qui ne vient jamais… Tout est bizarre.'),
    N('Alexandra veut savoir. Elle veut savoir plus.'),
    D('clovis', 'moue', 'Moi je veux pas de leçons ! Je veux un cheval !'),
    N('La Duchesse rit doucement. Le Duc secoue la tête. Leurs regards se croisent au-dessus des chandelles, un échange muet que l\'enfant ne sait pas encore lire.'),
    ALLER('c1_porte_nuit')
  ]);

  LC.scene('c1_porte_nuit', { acte: 2, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Le repas d\'Adelheid refroidit sur un coin de table. Elle a mangé la moitié du pain, sans le goûter.'),
    N('Elle écrit. Le plan du deuxième étage. Les noms entendus. Les heures des cloches.'),
    N('Dans le couloir, des pas. Lents, puis de plus en plus lents. Ils s\'arrêtent devant sa porte.'),
    V('Une petite voix', 'Est-ce que mademoiselle Stein a mangé ?'),
    N('Un chuchotement, comme si l\'enfant craignait d\'être entendue à travers le bois.'),
    V('Le garde', 'Mademoiselle Stein a demandé son repas dans sa chambre, petite duchesse. Elle prépare vos leçons de demain.'),
    V('La nourrice', 'Viens, mon cœur. Il est tard.'),
    P('Elle s\'est arrêtée. Elle a demandé si j\'avais mangé.'),
    P('Personne ne m\'a posé cette question depuis Hambourg.', 'triste'),
    CHOIX([
      { t: 'Ouvrir la porte.', effets: { alexandra: 4, rel: { nourrice: -1 } }, suite: [
        N('Elle se lève et ouvre. Dans le couloir, la nourrice, un garde, et une enfant en chemise de nuit qui sursaute comme une voleuse.'),
        A('neutre', 'J\'ai mangé, petite duchesse.'),
        D('alexandra', 'surprise', 'Vous… vous avez entendu ?'),
        A('neutre', 'Les portes de ce château sont minces. Souvenez-vous-en.'),
        N('L\'enfant hoche la tête, très sérieuse. Puis, au moment où la nourrice la tire par la main, elle se retourne.'),
        D('alexandra', 'joie', 'Bonne nuit, mademoiselle Stein.'),
        A('neutre', '…Bonne nuit.'),
        N('Elle referme. Elle reste un moment la main sur le loquet.')
      ] },
      { t: 'Ne pas bouger. Laisser le silence répondre.', effets: { traits: { discipline: 0 } }, suite: [
        N('Elle ne bouge pas. La plume reste suspendue au-dessus de la feuille.'),
        N('Derrière la porte, les petits pas repartent. Plus vite qu\'ils ne sont venus.'),
        P('Une lueur de bougie passe sous ma porte. Elle a dû la voir. Elle sait que je suis là.'),
        P('Qu\'elle se pose des questions. C\'est comme ça que commence l\'attachement : par des questions sans réponse.')
      ] }
    ]),
    N('Plus tard, le château s\'endort. Les torches baissent. Quelque part, une porte claque, puis plus rien.'),
    P('Minuit passé. Le garde de l\'aile des études fait sa ronde toutes les… je ne sais pas encore.'),
    SI(e => e.drapeaux.rondes, [P('Six hommes sur les murs, la nuit. Un château entier, et six hommes.')]),
    P('Une nuit pour apprendre ce château. Ou une nuit de sommeil, pour tenir debout demain devant l\'enfant.'),
    CHOIX([
      { t: 'Sortir. Relever les couloirs, les escaliers, les portes.', effets: { colonie: 2 }, aller: 'c1_ronde' },
      { t: 'Rester. Mettre au propre ce qu\'elle sait déjà.', effets: { colonie: 1, soupcons: -1 }, suite: [
        N('Elle reste. Elle recopie ses notes au propre, puis les brûle à la flamme de la bougie, une à une, après les avoir apprises par cœur.'),
        P('Rien d\'écrit. Rien à trouver. Tout dans la tête.'),
        P('La patience est une arme. Le château sera encore là demain.')
      ], aller: 'c1_semaines' },
      { t: 'Dormir. Elle n\'a pas fermé l\'œil depuis Trières.', effets: { soupcons: -2, alexandra: 1, drapeaux: { reposee: true } }, suite: [
        N('Elle souffle la bougie. Elle s\'allonge tout habillée, la dague sous l\'oreiller.'),
        P('Trois heures. Quatre peut-être. Un luxe.'),
        N('Elle dort sans rêve, d\'un sommeil de pierre. Le lendemain, pour la première fois, l\'enfant la trouve un peu moins pâle.')
      ], aller: 'c1_semaines' }
    ])
  ]);

  LC.scene('c1_ronde', { nuit: true, acte: 2, lieu: 'couloir', nomLieu: 'Couloirs, la nuit', garde: 'faible', presents: [] }, [
    N('Elle sort pieds nus, ses souliers à la main. La pierre est glacée.'),
    N('L\'aile des études. Un escalier. Un palier avec deux portes : une lingerie, une chapelle. Un autre escalier, plus large, qui descend vers la cour haute.'),
    P('Vingt-deux marches. Une meurtrière tous les huit pas. Une torche sur trois éteinte, par économie.'),
    N('Au bout d\'une galerie, une fenêtre sans vitre donne sur la cour haute. Au milieu, un puits, couvert d\'un toit d\'ardoise.'),
    SI(e => e.drapeaux.penseeAqueduc,
      [P('Un puits. Le château n\'est pas à la merci de l\'aqueduc. À retenir.'), EFFETS({ colonie: 2, drapeaux: { puits: true } })],
      [P('Un puits. Un château qui peut tenir un siège.'), EFFETS({ drapeaux: { puits: true } })]),
    N('Elle continue. Une porte basse, renforcée de fer, au pied de la tour nord. Fermée. Une odeur de paille et d\'urine. Les geôles, sans doute.'),
    N('Puis, en tournant un angle, une lumière.'),
    ENTRE('garde', 'neutre'),
    N('Un garde, une torche à la main, à dix pas. Jeune. Il bâille. Il ne l\'a pas encore vue.'),
    P('Six hommes pour tout un château. Celui-ci est seul. Personne d\'autre à portée de cri.'),
    CHOIX([
      { t: 'Se plaquer dans l\'embrasure d\'une porte. Attendre qu\'il passe.', tag: 'Discipline', effets: { soupcons: -1 }, suite: [
        N('Elle recule d\'un pas dans l\'ombre d\'une embrasure. Elle cesse de respirer.'),
        N('Le garde passe à un bras d\'elle. La lueur de sa torche lèche ses pieds nus sans qu\'il baisse les yeux.'),
        N('Ses pas s\'éloignent. Elle compte jusqu\'à cent avant de bouger.'),
        SORT('garde'),
        P('Une ronde toutes les… je le saurai la prochaine fois.'),
        EFFETS({ colonie: 2, drapeaux: { rondeConnue: true } })
      ] },
      { t: 'Avancer vers lui. Jouer l\'insomniaque perdue.', effets: { soupcons: 4 }, suite: [
        N('Elle remet ses souliers et avance dans la lumière, sans se presser.'),
        D('garde', 'surprise', 'Qui va là ? …Mademoiselle Stein ?'),
        A('facade', 'Pardonnez-moi. Je ne trouve pas le sommeil, et ce château est un labyrinthe. Je cherchais la chapelle.'),
        D('garde', 'neutre', 'La chapelle ? C\'est à l\'étage au-dessus, mademoiselle. Juste à côté de chez vous.'),
        A('facade', 'Ah. Je suis vraiment perdue, alors.'),
        D('garde', 'neutre', 'Je vous raccompagne.'),
        N('Il la raccompagne jusqu\'à sa porte. Le lendemain matin, son nom sera dans le rapport du capitaine.'),
        P('Une étrangère qui cherche la chapelle à deux heures du matin. Ils vont en parler.', 'colere'),
        SORT('garde')
      ] },
      { t: 'L\'assommer avant qu\'il la voie. Puis fouiller la salle de garde.', effets: { soupcons: 30 }, suite: [
        N('Elle pose ses souliers. Trois pas, sans bruit. Le garde se retourne au dernier moment, trop tard.'),
        EFFET('coup'),
        N('Le tranchant de la main sous l\'oreille. Il s\'effondre sans un cri. La torche roule sur les dalles.'),
        P('Personne ne sait que c\'est moi. Personne ne m\'a vue.'),
        P('Il se réveillera avec une bosse et une histoire de fantôme.'),
        N('Mais quand elle se penche pour ramasser la torche, une voix tombe de l\'escalier.'),
        V('Une voix', 'Henrik ? C\'était quoi, ce bruit ?'),
        P('Un deuxième. Il descend.', 'colere'),
        CHOIX([
          { t: 'Fuir dans le noir avant qu\'il arrive.', effets: { soupcons: 10 }, suite: [
            N('Elle remonte la galerie en courant, pieds nus, ses souliers à la main.'),
            EFFET('alarme'),
            N('Derrière elle, un cri : « Alerte ! Henrik est à terre ! » Puis le son d\'une cloche.'),
            N('Elle referme sa porte au moment où les premiers pas lourds résonnent dans l\'escalier.'),
            P('Ils vont fouiller. Ils vont fouiller toutes les chambres.'),
            SI(e => e.jauges.soupcons < 100, [
              N('On frappe chez elle à l\'aube. Le capitaine en personne. Elle ouvre en chemise de nuit, les yeux gonflés de sommeil feint.'),
              D('capitaine', 'mefiance', 'Un de mes hommes a été attaqué cette nuit. Vous n\'avez rien entendu ?'),
              A('neutre', 'J\'ai entendu la cloche, capitaine. J\'ai cru à un incendie.'),
              N('Il la regarde longtemps. Il regarde ses pieds, propres. Elle les a lavés à l\'eau de la cuvette.'),
              D('capitaine', 'neutre', '…Fermez votre porte à clé, les nuits prochaines.'),
              P('Il ne me croit pas. Mais il n\'a rien. Il n\'a pas encore rien.')
            ])
          ] },
          { t: 'L\'attendre au pied des marches et l\'abattre aussi.', effets: { soupcons: 40 }, suite: [
            N('Elle se plaque contre le mur, au pied de l\'escalier.'),
            N('Le second garde descend, l\'épée à moitié tirée. Elle le saisit au poignet et le jette contre la pierre.'),
            EFFET('coup'),
            N('Il est plus fort que le premier. Il crie. Une fois. Assez fort.'),
            ECHEC('Démasquée', [
              'Le cri a porté jusqu\'à la cour haute. En quelques instants, des torches partout, des voix, la cloche.',
              'Il n\'y a que six hommes de garde cette nuit, et deux sont à terre. Elle aurait pu fuir. Elle aurait dû.',
              'Elle traverse la cour haute sous les arbalètes, enjambe le parapet, et se laisse glisser dans le ravin. Les ronces, la roche, le noir.',
              'À l\'aube, elle marche vers l\'est, seule. Vermillon sait. La Colonie saura bientôt qu\'elle a tout perdu en une nuit.'
            ])
          ] }
        ])
      ] }
    ]),
    N('Elle regagne sa chambre avant les premières lueurs. Elle a les pieds glacés, et le plan de deux étages dans la tête.'),
    ALLER('c1_semaines')
  ]);
})();
