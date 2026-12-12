/* Chapitre I — scènes 14 à 18 : les premières semaines, la cour d'armes, la question de la mère, le cabinet du Duc. */
(function () {
  const LC = window.LA_COLONIE;

  LC.scene('c1_semaines', { acte: 3, titre: 'Premières graines', lieu: 'etude', nomLieu: 'Salle d\'étude', garde: 'faible', presents: ['alexandra', 'nourrice'] }, [
    P('Quatrième jour.'),
    N('La craie crisse sur le tableau. Les mots sont écrits en lettres anguleuses, étrangères.'),
    A('neutre', 'Répétez. Das Haus.'),
    D('alexandra', 'neutre', 'Daz… Haous.'),
    A('neutre', 'Non. Haus. Regardez ma bouche. Haus.'),
    D('alexandra', 'neutre', '…Haus.'),
    A('neutre', 'Correct. Prochain mot. Der Baum.'),
    D('alexandra', 'joie', 'Der Baum ! Ça veut dire quoi ?'),
    A('neutre', 'L\'arbre.'),
    D('alexandra', 'joie', 'Der Baum. Der Baum. Ça sonne intelligent.'),
    P('C\'est la langue de mon père. Dans sa bouche, elle sonne comme une erreur.'),
    P('Non. Elle sonne comme une enfant qui apprend. C\'est tout.', 'neutre'),
    N('Au fond de la pièce, la nourrice tricote. Elle compte ses mailles à mi-voix, mais ses yeux ne quittent pas la préceptrice.'),

    A('neutre', 'Assez parlé. Les mathématiques.'),
    N('Adelheid prend le boulier de l\'enfant sur la table et le pose sur l\'étagère, hors de portée.'),
    D('alexandra', 'surprise', 'Mais… je m\'en sers !'),
    A('neutre', 'Justement. C\'est un outil. Si on vous l\'enlève, vous serez démunie. Vous ne devez plus en dépendre.'),
    N('Elle trace : 17 + 24.'),
    A('neutre', 'D\'abord les unités. Sept plus quatre.'),
    N('Sous la table, de petits doigts comptent.'),
    D('alexandra', 'neutre', '…Onze.'),
    A('neutre', 'On écrit un. On garde l\'autre. Les dizaines : un plus deux, trois. Plus celui qu\'on garde, quatre. Quarante et un.'),
    D('alexandra', 'surprise', 'Mais… c\'est de la triche !'),
    CHOIX([
      { t: '« Non. C\'est un outil qu\'on ne peut pas vous voler. »', effets: { traits: { discipline: 1 } }, suite: [
        A('neutre', 'Non. C\'est un outil qu\'on ne peut pas vous voler. Et vous irez plus vite.'),
        D('alexandra', 'neutre', '…Encore un.'),
        A('neutre', 'Trente-huit plus quarante-cinq.'),
        N('Les petits doigts recommencent sous la table. Elle se trompe. Recommence. Trouve.'),
        P('Elle a demandé « encore un ». Personne ne lui a appris à demander encore.')
      ] },
      { t: '« La triche, c\'est quand on cache. Ici, tout est au tableau. »', tag: 'Lucidité', effets: { traits: { lucidite: 1 }, alexandra: 1 }, suite: [
        A('neutre', 'La triche, c\'est quand on cache comment on a fait. Ici, tout est au tableau. N\'importe qui peut vérifier.'),
        D('alexandra', 'neutre', 'N\'importe qui ?'),
        A('neutre', 'Votre père. Le sénéchal. Vous. Retenez ça : un compte que tout le monde peut vérifier, personne ne peut le falsifier.'),
        D('alexandra', 'neutre', 'Le sénéchal, il compte avec un boulier.'),
        P('Je sais. Et personne ne vérifie ses billes.')
      ] },
      { t: 'Laisser l\'enfant trouver seule pourquoi ce n\'est pas de la triche.', effets: { traits: { lucidite: 1, discipline: 1 }, alexandra: -1 }, suite: [
        A('neutre', 'Vous pensez que c\'est de la triche. Prouvez-le.'),
        D('alexandra', 'surprise', '…Comment ?'),
        A('neutre', 'Reprenez votre boulier. Faites le même calcul. Si vous trouvez autre chose que quarante et un, j\'ai triché.'),
        N('L\'enfant fait glisser les billes, longtemps, la langue entre les dents. Puis elle repose le boulier sans rien dire.'),
        D('alexandra', 'moue', 'Quarante et un.'),
        A('neutre', 'Alors ?'),
        D('alexandra', 'moue', '…C\'est pas de la triche.'),
        P('Elle est vexée d\'avoir eu tort. C\'est le début de la pensée.')
      ] }
    ]),
    N('Alexandra pose les chiffres en colonnes. Ils s\'alignent comme des servantes en rang. Elle sourit malgré elle.'),

    N('C\'est le moment que choisit la porte pour s\'ouvrir à la volée.'),
    EFFET('chat'),
    N('Un chat roux traverse la salle d\'étude comme une flèche, suivi d\'un garçon blond hurlant, suivi d\'une servante essoufflée.'),
    ENTRE('clovis', 'rire'),
    D('clovis', 'rire', 'Attrape-le ! ATTRAPE-LE ! Il a mangé mon gâteau !'),
    EFFET('encre'),
    N('Le chat saute sur la table. L\'encrier se renverse. La carte d\'Argoos, recopiée trois fois, se noie dans l\'encre noire.'),
    D('alexandra', 'colere', 'CLOVIS ! Ma carte !'),
    D('nourrice', 'inquiet', 'Monseigneur Clovis, enfin !'),
    P('Le fils du Duc. Six ans. Aucune discipline. Aucune limite.', 'colere'),
    CHOIX([
      { t: 'Saisir le chat d\'une main, le garçon de l\'autre. Les mettre dehors.', effets: { traits: { discipline: 1 }, drapeaux: { clovisDehors: true } }, suite: [
        N('Le chat file sous la table. Elle le cueille par la peau du cou d\'un geste sec, sans regarder. De l\'autre main, elle prend Clovis par le col.'),
        N('Deux pas. La porte. Le chat sur le palier. Le garçon à côté.'),
        A('neutre', 'Ici, on frappe avant d\'entrer. Même quand on est fils de Duc.'),
        N('Elle referme la porte. Derrière, un silence stupéfait. Puis des sanglots furieux qui s\'éloignent.'),
        D('alexandra', 'surprise', '…'),
        D('nourrice', 'colere', 'Mademoiselle ! C\'est l\'héritier de Monseigneur !'),
        A('neutre', 'Alors il apprendra à frapper. Ça lui servira plus qu\'à moi.'),
        N('Alexandra regarde sa préceptrice avec une expression qu\'elle n\'a encore jamais eue. Un mélange de terreur et de pure admiration.'),
        EFFETS({ alexandra: 3, rel: { duchesse: -1, nourrice: -1 } })
      ] },
      { t: 'Ne rien faire. Attendre que la nourrice s\'en charge.', effets: { rel: { nourrice: 1 } }, suite: [
        N('Adelheid ne bouge pas. Elle regarde la nourrice courir après le chat, la servante courir après le garçon.'),
        N('Il faut cinq minutes pour que le calme revienne. Le chat est emporté. Clovis aussi, hurlant.'),
        D('nourrice', 'fatigue', 'Pardonnez-le, mademoiselle. Il a six ans.'),
        A('neutre', 'Votre carte, petite duchesse. Il faudra la refaire.'),
        D('alexandra', 'triste', '…Une quatrième fois.')
      ] },
      { t: 'En faire une leçon : « Petite duchesse, qu\'aurait dû faire votre frère ? »', tag: 'Lucidité', effets: { traits: { lucidite: 1, empathie: 1 }, alexandra: 2 }, suite: [
        N('Adelheid ne regarde pas le chat. Ni Clovis. Elle regarde Alexandra.'),
        A('neutre', 'Petite duchesse. Votre frère est entré sans frapper, a renversé l\'encre et détruit votre travail. Que devrait-il faire, maintenant ?'),
        D('alexandra', 'colere', 'Être puni !'),
        A('neutre', 'Et ensuite ?'),
        D('alexandra', 'neutre', '…S\'excuser ?'),
        A('neutre', 'Et ensuite ?'),
        D('alexandra', 'neutre', 'Euh… réparer ?'),
        A('neutre', 'Bien. Clovis, vous avez entendu votre sœur. Vous allez l\'aider à recopier sa carte.'),
        D('clovis', 'moue', 'QUOI ? Mais c\'est le CHAT qui —'),
        A('neutre', 'Le chat ne sait pas écrire.'),
        N('Le garçon passe une demi-heure à barbouiller un Empire Romen tordu à côté de sa sœur, en reniflant. Alexandra rayonne.'),
        P('Elle a jugé, puni et réparé, et elle croit que c\'était son idée.')
      ] }
    ]),
    SORT('clovis'),
    ALLER('c1_cour_armes')
  ]);

  LC.scene('c1_cour_armes', { acte: 3, lieu: 'cour', nomLieu: 'Cour d\'armes', garde: 'forte', presents: ['alexandra'] }, [
    P('Onzième jour.'),
    N('Il fait beau. Pour une fois, Adelheid a accepté de faire la leçon de géographie dehors, sur le chemin de ronde. Alexandra l\'a demandé trois fois.'),
    N('En redescendant, elles passent par la cour d\'armes. Le bruit du fer les arrête.'),
    ENTRE('capitaine', 'neutre'),
    N('Le capitaine entraîne une douzaine de jeunes recrues. Épées de bois, boucliers ronds. Il crie, il frappe, il corrige des coudes et des genoux.'),
    D('capitaine', 'colereCri', 'Plus bas, la garde ! Tu veux qu\'il te l\'ouvre comme une huître ?'),
    D('alexandra', 'joie', 'C\'est le capitaine ! Il est très fort. Il a tué un ours, une fois. Enfin, c\'est Clovis qui le dit.'),
    N('Adelheid regarde. Elle regarde trop longtemps.'),
    P('Le gamin de gauche porte son poids sur le talon. Il tombera au premier choc.'),
    P('Celui du fond tient sa lame comme une faucille. Paysan, recruté à la moisson.'),
    P('Et le capitaine boite de la jambe gauche. Une vieille blessure. Il compense en tournant sur la droite.'),
    N('Le capitaine s\'est arrêté de crier. Il la regarde, elle, qui regarde ses hommes.'),
    D('capitaine', 'neutre', 'Demoiselle Stein. Vous avez l\'œil d\'un maître d\'armes qui fait son marché.'),
    SI(e => e.drapeaux.capitaineSoldat, [
      D('capitaine', 'neutre', 'La fille d\'un sergent, vous m\'aviez dit.')
    ]),
    D('capitaine', 'rire', 'Venez donc. Montrez à ces veaux comment on tient une garde chez vous. Une passe, pour rire.'),
    N('Les recrues rient. Une femme en robe, une épée de bois. Le spectacle promet.'),
    D('alexandra', 'joie', 'Oh oui ! Mademoiselle, s\'il vous plaît !'),
    P('C\'est un piège. Il veut voir comment je bouge.'),
    CHOIX([
      { t: 'Décliner. « Je ne sais tenir qu\'une plume, capitaine. »', effets: { soupcons: -2, alexandra: -1 }, suite: [
        A('facade', 'Je ne sais tenir qu\'une plume, capitaine. Je vous laisse les épées.'),
        D('capitaine', 'neutre', 'Dommage.'),
        D('alexandra', 'moue', 'Ooh…'),
        N('Le capitaine reprend son entraînement. Mais avant de se retourner, il a eu un petit hochement de tête. Comme quelqu\'un qui note qu\'on a refusé.')
      ] },
      { t: 'Accepter, et perdre. Proprement, comme une débutante.', tag: 'Discipline', effets: { soupcons: -4, rel: { capitaine: 1 }, alexandra: 1, drapeaux: { duelPerdu: true } }, suite: [
        N('Elle prend l\'épée de bois qu\'on lui tend. Elle la tient mal. Exprès. Le poignet cassé, la pointe trop haute.'),
        N('Le capitaine avance, sans se presser. Elle recule maladroitement, pare une fois par chance, et se fait désarmer au deuxième coup.'),
        EFFET('secousse'),
        N('L\'épée de bois tombe sur les pavés. Les recrues éclatent de rire. Elle baisse la tête, rougissante.'),
        P('Laisser un homme me désarmer devant douze autres. Le centre d\'entraînement m\'a appris pire.', 'facade'),
        D('capitaine', 'rire', 'Une plume, en effet !'),
        N('Il ramasse l\'épée, la lui rend. Et à voix basse, pour elle seule :'),
        D('capitaine', 'neutre', 'Vous avez paré mon premier coup avec le plat de la lame, en reculant du pied gauche. Ce n\'est pas de la chance.'),
        P('…', 'surprise'),
        N('Il s\'éloigne sans attendre de réponse.'),
        EFFETS({ soupcons: 3 })
      ] },
      { t: 'Accepter, et gagner. Une seule passe.', effets: { soupcons: 12, rel: { capitaine: 2 }, alexandra: 5, traits: { discipline: 1 }, drapeaux: { duelGagne: true } }, suite: [
        N('Elle prend l\'épée de bois. Elle retire ses gants, un doigt après l\'autre, et les tend à Alexandra.'),
        N('Le capitaine avance, sûr de lui. Il frappe haut, un coup de démonstration.'),
        EFFET('coup'),
        N('Elle n\'est plus là. Elle est passée sur sa gauche, du côté de la jambe faible. Le plat de sa lame claque sur ses côtes. Puis sur sa nuque.'),
        N('Deux coups. Une seconde. Le capitaine est à genoux sur les pavés.'),
        N('Silence dans la cour. Même les pigeons se sont tus.'),
        D('alexandra', 'surprise', '…!'),
        D('capitaine', 'surprise', '…Votre père était sergent, hein ?'),
        A('neutre', 'Votre jambe gauche, capitaine. Faites-la soigner. Le prochain ne visera pas les côtes.'),
        N('Il se relève lentement. Il ne rit plus. Mais il la salue, le poing sur le cœur, comme on salue un égal.'),
        P('Stupide. Stupide. Douze témoins. Ce soir, tout le château saura que la préceptrice se bat comme un soldat.', 'colere'),
        P('Et l\'enfant me regarde comme si j\'avais décroché la lune.')
      ] }
    ]),
    SORT('capitaine'),
    N('Sur le chemin du retour, Alexandra trottine à côté d\'elle, silencieuse. Elle a pris sa main sans demander.'),
    P('Sa main est petite et chaude.'),
    P('Comme celle de mon frère, sur la route de Hambourg.', 'triste'),
    CHOIX([
      { t: 'La laisser faire.', effets: { alexandra: 3, traits: { empathie: 1 } }, suite: [
        N('Adelheid ne retire pas sa main. Elles traversent la cour ainsi, sous le regard des gardes.'),
        P('Une stratégie. Rien d\'autre. L\'attachement de l\'enfant est un objectif de mission.'),
        P('Rien d\'autre.')
      ] },
      { t: 'Retirer sa main. Doucement.', effets: { alexandra: -2, traits: { discipline: 1 } }, suite: [
        N('Adelheid retire sa main. Sans brusquerie. Elle la pose sur l\'épaule de l\'enfant, une seconde, puis plus rien.'),
        A('neutre', 'Une duchesse marche seule, petite duchesse.'),
        D('alexandra', 'triste', '…Oui, mademoiselle.'),
        P('C\'est mieux ainsi. Pour elle. Pour moi.')
      ] }
    ]),
    SORT('alexandra'),
    ALLER('c1_etiquette')
  ]);

  LC.scene('c1_etiquette', { acte: 3, lieu: 'etude', nomLieu: 'Salle d\'étude', garde: 'faible', presents: ['alexandra'] }, [
    P('Vingt-troisième jour.'),
    SI(e => e.drapeaux.nourriceLimitee || e.drapeaux.surveillanceOfferte, [
      SI(e => e.drapeaux.nourriceLimitee,
        [N('La nourrice ne vient plus. Les deux semaines sont passées, et le Duc a tenu parole.'), P('Enfin seule avec elle.')],
        [N('Le tabouret de la nourrice est vide. Elle venait chaque jour, puis un jour sur deux. Puis elle s\'est endormie trois fois sur son tricot, et la Duchesse l\'a rappelée.'), P('On se lasse toujours de surveiller ce qu\'on vous offre à surveiller.')])
    ], [
      ENTRE('nourrice', 'fatigue'),
      N('La nourrice est là, sur son tabouret. Elle ne tricote plus. Elle regarde par la fenêtre, et ses paupières tombent.')
    ]),
    A('neutre', 'À présent, un peu d\'étiquette. La noblesse n\'est pas que savoir. C\'est aussi la prestance.'),
    N('Alexandra se lève. Les épaules voûtées, une main crispée sur un pli de sa robe.'),
    P('Un sac de farine tiendrait mieux.'),
    A('neutre', 'Redressez la colonne. Imaginez un fil d\'acier qui vous traverse le dos, de la nuque aux talons.'),
    N('L\'enfant rosit mais obéit. Adelheid lui relève le menton d\'un doigt.'),
    A('neutre', 'Maintenez. Marchez. Cinq pas, demi-tour, salut. Recommencez.'),
    N('Les souliers claquent. Le pas hésite, mais il est déterminé. À la troisième fois, elle se prend le pied dans l\'ourlet de sa robe.'),
    N('Adelheid la rattrape avant qu\'elle touche le sol. Un geste sec, sans hésitation.'),
    D('alexandra', 'surprise', '…Merci, mademoiselle Stein.'),
    P('Au moins, elle connaît la politesse.'),
    N('L\'enfant ne se relève pas tout de suite. Elle reste là, contre le bras de sa préceptrice, et lève les yeux.'),
    D('alexandra', 'neutre', 'Mademoiselle… Vous avez une maman ?'),
    P('…'),
    N('La question tombe dans le silence de la salle nue.'),
    CHOIX([
      { t: '« Elle est morte. Pendant une guerre. »', tag: 'Vérité', effets: { alexandra: 5, traits: { empathie: 1 }, drapeaux: { mereDite: true } }, suite: [
        A('neutre', 'Elle est morte. Pendant une guerre. J\'avais deux ans.'),
        D('alexandra', 'triste', '…Oh.'),
        D('alexandra', 'triste', 'Vous vous souvenez d\'elle ?'),
        A('neutre', 'Non.'),
        P('Mensonge. Je me souviens d\'une odeur de savon. D\'une chanson. Rien d\'autre.', 'triste'),
        N('L\'enfant ne dit plus rien. Elle se redresse, et sans qu\'on le lui demande, elle refait les cinq pas, le demi-tour, le salut. Parfaitement.'),
        P('Elle me fait un cadeau. Elle ne sait pas quoi faire d\'autre.')
      ] },
      { t: '« Ce n\'est pas une question pour la leçon. Recommencez. »', effets: { alexandra: -3, traits: { discipline: 1 } }, suite: [
        A('neutre', 'Ce n\'est pas une question pour la leçon. Recommencez. Cinq pas.'),
        D('alexandra', 'triste', '…'),
        N('Elle se dégage. Elle recommence. Ses yeux brillent un peu trop.'),
        P('Elle a voulu entrer. J\'ai fermé la porte. C\'est mon droit.')
      ] },
      { t: 'Retourner la question : « Et vous, que vous a appris la vôtre ? »', tag: 'Lucidité', effets: { alexandra: 2, traits: { lucidite: 1 }, colonie: 1, drapeaux: { confidenceDuchesse: true } }, suite: [
        A('neutre', 'Et vous, petite duchesse ? Que vous apprend la vôtre ?'),
        D('alexandra', 'neutre', 'Maman ? Elle m\'apprend… à pas avoir peur. Et à faire attention aux gens de Reyon.'),
        A('neutre', 'Aux gens de Reyon ?'),
        D('alexandra', 'neutre', 'Elle dit que le roi veut nous manger. Pas pour de vrai. Comme un ogre, mais avec des papiers.'),
        P('La Duchesse craint Reyon plus qu\'elle ne me craint. Utile.'),
        D('alexandra', 'moue', 'Vous avez pas répondu, pour votre maman.'),
        A('neutre', 'Non. Recommencez. Cinq pas.')
      ] }
    ]),
    ALLER('c1_soir_jours')
  ]);

  LC.scene('c1_soir_jours', { acte: 3, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Les jours se suivent. Ils se ressemblent comme les grains d\'un chapelet.'),
    N('Le matin, la leçon. Les déclinaisons, les colonnes de chiffres, la carte d\'Argoos qu\'Alexandra sait maintenant dessiner les yeux fermés. Le salut, la marche, le maintien.'),
    N('L\'après-midi, la lecture. Puis l\'enfant part rejoindre sa famille, et Adelheid reste seule.'),
    N('Le soir, elle écrit. Elle mémorise. Elle brûle.'),
    P('Quarante et unième jour.'),
    SI(e => !e.drapeaux.infoTransmise, [
      P('Le QG n\'a encore rien reçu de moi. Quarante et un jours. À la Colonie, on compte les jours aussi.'),
      EFFETS({ colonie: -3 })
    ]),
    P('L\'enfant a cessé de compter sur ses doigts. Elle additionne quatre colonnes de tête. Elle se tient droite sans y penser.'),
    SI(e => e.jauges.alexandra >= 33,
      [P('Elle arrive en avance, chaque matin. Elle m\'attend devant la porte.'), P('Hier, elle m\'a apporté une pomme. Je l\'ai mangée devant elle. Elle était contente comme si je lui avais offert un cheval.')],
      [P('Elle travaille. Elle obéit. Elle me regarde encore comme on regarde un orage au loin : avec attention, et de loin.')]),
    P('Mais les bases s\'épuisent. Les leçons « neutres » ne mènent nulle part. On ne façonne pas une duchesse avec des déclinaisons.'),
    P('Il faut aller plus loin. Et pour aller plus loin, il faut le Duc.'),
    N('Elle se lève. Elle vérifie sa coiffure dans le reflet noir de la fenêtre. La tresse couronne, les deux mèches. Le visage d\'une préceptrice.'),
    ALLER('c1_bureau_duc')
  ]);

  LC.scene('c1_bureau_duc', { acte: 4, titre: 'Le cursus', lieu: 'couloir', nomLieu: 'Devant le cabinet du Duc', garde: 'forte', presents: ['garde'] }, [
    N('La torche crépite faiblement. À cette heure, le château semble figé dans un sommeil pesant.'),
    N('Devant la porte du cabinet, un unique soldat monte la garde, le dos droit, immobile comme un tronc d\'arbre.'),
    P('Un seul. Soit cet homme en vaut dix, soit ce duché s\'étiole faute de bras.'),
    SI(e => e.drapeaux.rondes, [P('Six hommes la nuit. La moitié de la garde aux frontières de Reyon. C\'est la deuxième réponse.')]),
    N('Elle ralentit, jauge sa posture. Il ne tourne pas la tête vers elle. Elle sent pourtant ses yeux la transpercer.'),
    N('Elle frappe deux coups nets sur la porte de chêne.'),
    A('neutre', 'Adelheid Stein, à votre seuil. Puis-je troubler vos affaires, Hochfürst ?'),
    V('Le Duc', 'Entrez.'),
    SORT('garde'),
    LIEU('bureau'),
    ENTRE('duc', 'neutre'),
    N('Odeur de cire et de parchemin. Une chandelle isolée sur la grande table. Le Duc, courbé sur ses feuillets, relève la tête.'),
    N('Elle avance de trois pas, s\'incline, le poing fermé derrière le dos selon l\'usage de sa patrie. Puis la révérence locale par-dessus.'),
    A('neutre', 'Que cette nuit vous garde en santé et en puissance, Monseigneur. J\'honore votre toit et votre nom.'),
    D('duc', 'neutre', 'Vous aussi, mademoiselle Stein. Allégez donc vos formules, elles alourdissent la nuit.'),
    D('duc', 'neutre', 'Comment se passent les leçons ? Alexandra n\'est pas une élève trop compliquée ?'),
    P('Un piège. Trop d\'enthousiasme éveillera le doute. Trop peu, il me croira incapable.'),
    A('neutre', 'C\'est justement pour cela que je viens, dans la nuit profonde. Nous approchons de la fin de ce que j\'appelle les leçons neutres. Les bases.'),
    A('neutre', 'Et je crains d\'être vite limitée dans ce cadre.'),
    D('duc', 'neutre', 'Deux mois, et vous voilà déjà à court. Je m\'attendais à plus de constance.'),
    A('neutre', 'Pas à court, Hochfürst. Mais répéter les bases endort l\'esprit. Elle peut plus.'),
    D('duc', 'joie', 'Et vous êtes venue ce soir m\'expliquer que ma fille s\'ennuie ?'),
    A('neutre', 'Je suis venue vous dire qu\'il serait dommage de brider son potentiel.'),
    D('duc', 'neutre', 'Je vous écoute. Qu\'entendez-vous par « plus » ?'),
    P('Le cursus de la patrie. Tout. Ou ce qu\'il peut entendre.'),
    CHOIX([
      { t: 'Tout présenter, sans rien omettre : sciences, rhétorique, stratégie, discipline du corps.', effets: { soupcons: 5, rel: { duc: 1 }, colonie: 3, drapeaux: { cursus: 'complet' } }, suite: [
        A('neutre', 'Les sciences : arithmétique avancée, géométrie, mécanique, chimie, physique. La rhétorique, l\'art de convaincre et de dissuader. La philosophie morale et politique.'),
        A('neutre', 'La stratégie, les jeux de guerre. La musique : violon, clavecin. L\'histoire universelle d\'Argoos. Les arts de cour étrangère.'),
        A('neutre', 'La discipline du corps : posture, maintien, endurance.'),
        N('La chandelle craque plus fort que leurs voix.'),
        D('duc', 'surprise', '…C\'est long. Vous parlez comme si vous vouliez forger un ministre plutôt qu\'élever une enfant.'),
        A('neutre', 'Je veux forger une duchesse, Monseigneur. Avec plusieurs années d\'avance.'),
        D('duc', 'neutre', 'Des jeux de guerre. Pour une fillette de neuf ans.')
      ] },
      { t: 'Omettre la stratégie et la chimie. Présenter un cursus de cour.', effets: { soupcons: -3, colonie: -2, drapeaux: { cursus: 'prudent' } }, suite: [
        A('neutre', 'L\'arithmétique avancée, la géométrie. La rhétorique. L\'histoire d\'Argoos. Les langues. La musique, violon et clavecin. Le maintien.'),
        D('duc', 'neutre', 'C\'est ambitieux. Mais rien d\'extravagant.'),
        P('Le Gouverneur voulait la stratégie dans le cursus. Il l\'aura plus tard, quand le Duc aura vu les résultats.'),
        D('duc', 'neutre', 'Je m\'attendais à pire, à vrai dire. Vous m\'en voyez presque déçu.')
      ] },
      { t: 'Commencer par la musique et les langues. Glisser la stratégie à la fin, comme un jeu.', tag: 'Lucidité', effets: { soupcons: 1, rel: { duc: 2 }, colonie: 2, drapeaux: { cursus: 'habile' } }, suite: [
        A('neutre', 'La musique, d\'abord. Le violon. Les langues étrangères. L\'histoire universelle, qu\'elle sache d\'où viennent ses voisins.'),
        A('neutre', 'L\'arithmétique avancée, la géométrie. La rhétorique, pour qu\'on ne la trompe pas avec de beaux discours.'),
        A('neutre', 'Et quelques jeux. Les échecs, par exemple. Chez nous, on dit qu\'ils apprennent à penser trois coups à l\'avance.'),
        D('duc', 'joie', 'Les échecs ! Mon père y jouait. Il disait que c\'était un jeu de rois.'),
        A('neutre', 'Votre fille sera reine de son duché. Le jeu lui convient.'),
        P('Les échecs sont un jeu de guerre. Il le sait. Il ne veut pas le savoir.')
      ] }
    ]),
    D('duc', 'neutre', 'Vous me livrez là un programme d\'académie, pas l\'éducation d\'une fillette. Supposons qu\'elle apprenne tout cela. Où cela mène-t-il ?'),
    A('neutre', 'À une chose : l\'indépendance. Une enfant ainsi formée n\'est pas un fardeau, mais un pilier. Elle ne subira pas son duché. Elle le portera.'),
    D('duc', 'neutre', 'Indépendance… Un mot qui enivre les seigneurs, et que les rois craignent comme la peste.'),
    D('duc', 'mefiance', 'Et vous, étrangère posée ici depuis deux mois, vous le prononcez comme s\'il n\'était rien. Dois-je croire que vous voulez armer ma fille… ou la séparer de moi ?'),
    CHOIX([
      { t: '« Essayez. Si je me trompe, congédiez-moi. Ou exécutez-moi. »', effets: { rel: { duc: 1 }, soupcons: 3 }, suite: [
        A('neutre', 'Je ne vous demande pas de me croire, Hochfürst. Je vous propose d\'essayer. Les résultats se verront en quelques mois.'),
        A('neutre', 'Si je me trompe, congédiez-moi. Voire exécutez-moi.'),
        D('duc', 'mefiance', 'Nous ne sommes pas des barbares, mademoiselle. Si cette pratique est courante chez vous, je m\'inquiète de l\'éducation de votre patrie.'),
        D('duc', 'neutre', 'Vous êtes bien impliquée, pour une simple préceptrice.'),
        P('L\'insolente crapule…', 'colere')
      ] },
      { t: '« La séparer de Reyon, Monseigneur. Pas de vous. »', tag: 'Lucidité', effets: { rel: { duc: 2 }, colonie: 2, soupcons: 2, drapeaux: { leDucEtReyon: true } }, suite: [
        A('neutre', 'La séparer de Reyon, Monseigneur. Pas de vous.'),
        N('Le Duc se fige.'),
        A('neutre', 'Le jour où on lui proposera d\'épouser un prince cadet pour le bien du royaume, je veux qu\'elle sache compter ce qu\'elle y perd.'),
        D('duc', 'surprise', '…Qui vous a parlé d\'un prince cadet ?'),
        A('neutre', 'Personne. Les savants de Reyon boivent trop aux banquets.'),
        N('Un long silence. Le Duc tapote la couverture d\'un livre. Puis il rit, sans joie.'),
        D('duc', 'neutre', 'Vous êtes dangereuse, mademoiselle Stein. Je ne sais pas encore pour qui.')
      ] },
      { t: '« Je veux qu\'elle vous ressemble. »', effets: { rel: { duc: 1 }, soupcons: -1 }, suite: [
        A('facade', 'Je veux qu\'elle vous ressemble, Monseigneur. Un seigneur qui n\'a besoin de personne pour penser.'),
        D('duc', 'neutre', 'La flatterie ne vous va pas, mademoiselle. Vous la portez comme une robe empruntée.'),
        P('Il a raison. Je la porte mal.')
      ] }
    ]),
    A('neutre', 'Je vous enverrai la liste complète du cursus, si tel est votre désir.'),
    D('duc', 'neutre', 'Faites donc. Je veux voir jusqu\'où va votre ambition.'),
    N('Elle ne répond pas. Toute parole de plus sonnerait comme une justification. Ici, le silence vaut plus qu\'un plaidoyer.'),
    N('Elle s\'incline et sort.'),
    SORT('duc'),
    LIEU('couloir'),
    N('Derrière elle, la porte se rouvre presque aussitôt. Le Duc appelle le garde.'),
    N('Elle n\'a pas besoin d\'entendre. Elle sait.'),
    V('Le Duc', 'Surveillez mademoiselle Stein. De près.'),
    P('Bien sûr.'),
    P('Il me surveille parce qu\'il me prend au sérieux. Il n\'a jamais fait surveiller Aubrac.'),
    P('Et dans une semaine, sa fille apprendra les échecs. Ou la rhétorique. Ou la stratégie. Peu importe. Elle apprendra à penser comme je pense.'),
    ALLER('c1_tournee')
  ]);
})();
