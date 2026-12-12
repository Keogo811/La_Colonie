/* Chapitre I — scènes 3 et 4 : le banquet des neuf ans, le couloir. */
(function () {
  const LC = window.LA_COLONIE;

  LC.scene('c1_banquet', { acte: 1, titre: 'La préceptrice étrangère', lieu: 'grande-salle', nomLieu: 'Grande salle', garde: 'forte', presents: [] }, [
    N('La grande salle de Vermillon est pleine à craquer.'),
    N('De longues tables croulent sous le gibier rôti, les pains au levain, les sauces grasses. Des tonneaux de vin déjà entamés. Les bannières des maisons pendent du plafond comme des drapeaux de bataille.'),
    N('Quand la délégation franchit le seuil, la musique ne s\'arrête pas. Mais les conversations, si.'),
    P('Ils nous regardent. Bien.'),
    P('Les manteaux sombres, les boutons de métal, les brassards rouges. Ici, tout le monde porte des couleurs. Nous portons une forme.'),
    V('Une voix', 'Qui sont donc ces gens à la mine grave ?'),
    V('Une autre', 'Des montagnes, dit-on. Ils se sont installés sur les plaines de Trières. Il paraît qu\'ils ont rasé une forêt en une semaine.'),
    V('Une troisième', 'Écoutez leur accent… On dirait qu\'ils mâchent des cailloux.'),
    P('Ils chuchotent comme des enfants. Ils ne savent pas que je les entends tous.'),
    N('Près de l\'estrade, un chevalier pose la main sur la garde de son épée. Un diplomate en robe verte cesse de mâcher et sort une tablette de cire.'),
    P('Celui-là note. Celui-là compte nos boutons.', 'neutre'),

    N('Sur l\'estrade, au centre, trois sièges.'),
    N('Un homme large d\'épaules, en tenue de cour, une chaîne d\'or sur la poitrine. Le Duc. Il rit à ce que lui dit un voisin, mais ses yeux ne rient pas : ils suivent la délégation depuis la porte.'),
    N('À sa droite, une femme voilée de crème, la tresse ramenée sur l\'épaule. La Duchesse. Elle, ne fait même pas semblant de sourire.'),
    N('Et entre eux, perchée sur un siège trop grand rehaussé de coussins, une enfant.'),
    ENTRE('alexandra', 'neutre'),
    N('Des boucles brun clair. Une robe rose pâle au col brodé de blanc. Des yeux d\'un vert singulier, comme de l\'absinthe diluée.'),
    N('Elle se tient droite, très droite, avec l\'application de quelqu\'un à qui on a répété de se tenir droite toute la matinée.'),
    P('C\'est donc elle. Alexandra Sophie von Bergmann. La raison de tout ça.'),
    P('Neuf ans. Frêle. Elle ne sait pas que la moitié de cette salle a fait le voyage pour la vendre, l\'épouser ou l\'empoisonner.'),
    N('Les yeux verts glissent sur la foule, et tombent sur elle.'),
    N('L\'enfant ne détourne pas le regard. Elle fixe les yeux d\'Adelheid avec la franchise effarée des enfants qui voient une couleur pour la première fois.'),
    CHOIX([
      { t: 'Soutenir son regard. Froidement, jusqu\'à ce qu\'elle cède.', effets: { traits: { discipline: 1 }, alexandra: -2 }, suite: [
        N('Adelheid ne cille pas. Les secondes passent.'),
        N('L\'enfant finit par baisser les yeux sur ses mains, les joues rouges.'),
        P('Première leçon, petite duchesse : on ne dévisage pas les inconnus.'),
        SORT('alexandra')
      ] },
      { t: 'Incliner la tête vers elle, à peine. Un salut pour elle seule.', effets: { alexandra: 4, drapeaux: { saluBanquet: true } }, suite: [
        N('Adelheid incline la tête. Un degré, pas plus. Un salut qu\'aucun adulte de la salle ne remarque.'),
        N('L\'enfant, si. Ses yeux s\'agrandissent. Elle jette un regard à sa mère, puis, très vite, rend le salut : un petit hochement maladroit.'),
        P('Elle a vu. Elle a répondu. Elle s\'en souviendra.'),
        P('Les enfants se souviennent toujours de ceux qui les ont traités en adultes.'),
        SORT('alexandra')
      ] },
      { t: 'Détourner les yeux. Pas encore. Observer le reste de la salle.', effets: { traits: { lucidite: 1 }, drapeaux: { observeSalle: true } }, suite: [
        N('Adelheid laisse son regard glisser plus loin, comme si l\'enfant n\'était qu\'un meuble de l\'estrade.'),
        P('Un garde derrière chaque siège. Deux portes de service, derrière les tentures. Le capitaine est entré par la gauche et s\'est placé près du Duc.'),
        P('Le sénéchal, probablement l\'homme en noir au bout de la table d\'honneur. Il ne mange pas. Il compte les invités.'),
        P('Et l\'homme en robe bleue, là, avec la plume d\'argent au chaperon. Celui-là me regarde depuis que je suis entrée.'),
        SORT('alexandra')
      ] }
    ]),

    N('On les place à une table secondaire, entre une délégation de marchands et deux familles de petite noblesse.'),
    N('Le lieutenant s\'assoit. Adelheid aussi, le dos droit, sans toucher à son assiette.'),
    ENTRE('baron', 'neutre'),
    ENTRE('comtesse', 'neutre'),
    N('En face, un homme rougeaud aux couleurs bordeaux et une dame en pourpre l\'observent par-dessus leurs coupes.'),
    D('baron', 'neutre', 'Vous ne mangez pas, demoiselle ? Chez vous, on se nourrit de quoi ? De cailloux ?'),
    D('comtesse', 'neutre', 'Allons, baron. Ils ont peut-être des coutumes. On dit que là-haut, les femmes ne parlent qu\'avec la permission de leur mari.'),
    D('baron', 'neutre', 'Alors elle est muette, celle-là. Elle n\'a pas de mari.'),
    N('Rire de la tablée.'),
    P('Un porc qui a hérité d\'un titre. Une femme qui a hérité d\'un porc.', 'mepris'),
    P('Dans un an, si le Gouverneur le décide, leur château sera une caserne.'),
    CHOIX([
      { t: 'Le silence. Les laisser rire dans le vide.', effets: { soupcons: -2, traits: { discipline: 0 } }, suite: [
        N('Elle ne répond pas. Elle les regarde, l\'un puis l\'autre, avec une attention patiente, comme on regarde un insecte sur une vitre.'),
        N('Le rire du baron s\'essouffle tout seul.'),
        D('baron', 'neutre', 'Hm. Elle ne comprend peut-être pas notre langue.'),
        D('comtesse', 'neutre', 'Elle la comprend très bien, baron. C\'est bien ce qui me gêne.'),
        P('Celle-là est moins bête qu\'elle n\'en a l\'air.')
      ] },
      { t: 'Une réponse polie, tranchante comme une lame.', tag: 'Lucidité', effets: { soupcons: 3, drapeaux: { baronHumilie: true } }, suite: [
        A('facade', 'Chez nous, baron, on mange quand on a faim. Et on boit quand on a soif.'),
        A('facade', 'J\'admire que vous ayez les deux à la fois, depuis midi.'),
        N('Un silence. Puis la comtesse s\'étouffe dans sa coupe. Les marchands de la table voisine baissent la tête pour cacher leur rire.'),
        D('baron', 'colere', 'Vous… petite insolente !'),
        A('neutre', 'Je ne faisais que répondre à votre question.'),
        P('Inutile. Satisfaisant, mais inutile. Je viens d\'apprendre à toute une tablée que j\'ai des dents.')
      ] },
      { t: 'Sourire, s\'excuser de son accent, jouer l\'étrangère docile.', effets: { soupcons: -4, colonie: -1 }, suite: [
        A('facade', 'Pardonnez-moi. Votre langue est belle, mais je la parle encore mal. J\'ai peur de vous offenser.'),
        D('comtesse', 'neutre', 'Oh. Mais elle parle très bien, au contraire.'),
        D('baron', 'joie', 'Ha ! Vous voyez, elle est charmante quand elle veut.'),
        P('Le sourire tire sur mes joues comme une couture trop serrée.', 'facade'),
        P('Le lieutenant me regarde de côté. Il n\'aime pas qu\'un agent du Reich s\'excuse devant des barbares.')
      ] }
    ]),
    SORT('baron'), SORT('comtesse'),

    N('Un homme se lève d\'une table voisine et vient s\'asseoir sans y être invité sur le banc libre à côté d\'elle.'),
    ENTRE('erudit', 'neutre'),
    N('Robe bleue, chaperon à plume d\'argent, mains fines tachées d\'encre. L\'homme qui la regardait depuis son entrée.'),
    D('erudit', 'neutre', 'Vous permettez ? On m\'a dit que vous étiez candidate, vous aussi. Je voulais voir à quoi ressemble ma concurrence.'),
    A('neutre', 'Et à quoi ressemble-t-elle ?'),
    D('erudit', 'neutre', 'À une très jeune femme qui n\'a pas touché à son vin. C\'est rare, à cette fête.'),
    D('erudit', 'neutre', 'Je suis envoyé par l\'Académie royale de Reyon. Grammaire, rhétorique, droit des couronnes. Trente ans d\'enseignement.'),
    P('Reyon. Le royaume suzerain. Celui qui a le plus intérêt à mettre la main sur l\'héritière.'),
    P('Il n\'est pas venu pour l\'enfant. Il est venu pour la couronne de Reyon.'),
    D('erudit', 'neutre', 'Et vous, mademoiselle ? Qu\'avez-vous à offrir à une enfant de neuf ans, que l\'Académie n\'a pas ?'),
    CHOIX([
      { t: 'Le flatter, le laisser parler. Les vieux savants aiment s\'écouter.', tag: 'Lucidité', effets: { colonie: 4, drapeaux: { secretReyon: true, nomErudit: true } }, suite: [
        A('facade', 'Rien, sans doute. Trente ans… Je n\'ai pas votre expérience, maître. Que lui enseigneriez-vous en premier ?'),
        D('erudit', 'joie', 'Ah ! Le droit des couronnes, évidemment. Une héritière doit savoir ce qu\'elle doit à son suzerain.'),
        D('erudit', 'joie', 'Sa Majesté de Reyon a deux fils, voyez-vous. Le cadet a onze ans. Une enfant bien instruite comprendra vite où se trouve son intérêt…'),
        N('Il s\'arrête. Il a bu un peu trop.'),
        D('erudit', 'neutre', 'Aubrac. Maître Aubrac. On ne s\'est pas présentés.'),
        P('Le cadet de Reyon. Un mariage. Le duché absorbé par la couronne, sans une goutte de sang.'),
        P('Merci, maître Aubrac. Tu viens de m\'offrir mon premier rapport.')
      ] },
      { t: '« Ce que je lui apprendrai, c\'est à reconnaître les gens comme vous. »', effets: { soupcons: 2, rel: { duc: 0 }, drapeaux: { eruditEnnemi: true } }, suite: [
        A('neutre', 'Je lui apprendrai à reconnaître les gens comme vous, maître. Ceux qui sourient à une enfant en pensant à son suzerain.'),
        D('erudit', 'colere', '…'),
        D('erudit', 'mefiance', 'Vous êtes bien sûre de vous, pour quelqu\'un qui ne connaît rien de nos royaumes.'),
        A('neutre', 'Je connais ce qu\'il faut.'),
        N('Il se lève sans un mot de plus. À sa table, il se penche vers un homme en livrée de Reyon et lui murmure quelque chose.'),
        P('Un ennemi de plus. Mais un ennemi qui sait maintenant qu\'on ne m\'achète pas.')
      ] },
      { t: 'Ne rien dire de soi. Retourner la question.', effets: { soupcons: -1 }, suite: [
        A('neutre', 'Ce que j\'ai à offrir, je le dirai au Duc. Et vous, maître, que vous a-t-on demandé de lui offrir ?'),
        D('erudit', 'neutre', '…On ne m\'a rien demandé. Je viens de mon propre chef.'),
        A('neutre', 'Bien sûr.'),
        D('erudit', 'neutre', 'Vous êtes une personne désagréable, mademoiselle.'),
        A('neutre', 'On me le dit souvent.'),
        P('Il ment mal. Les savants mentent toujours mal : ils ont l\'habitude qu\'on les croie.')
      ] }
    ]),
    SORT('erudit'),

    N('Les trompettes sonnent. Un héraut frappe trois coups de bâton sur les dalles.'),
    V('Le héraut', 'Que les candidats à la charge de précepteur s\'approchent de Monseigneur !'),
    N('Ils sont onze. Des savants de trois royaumes, deux prêtres, un cousin de la Duchesse, un homme de guilde en fourrure, Aubrac en robe bleue.'),
    N('Adelheid est la dernière de la file. La seule femme.'),
    P('On m\'a mise à la fin. Pour qu\'ils soient fatigués. Ou pour que je paraisse plus étrange encore après dix hommes en robe.'),
    N('Les candidats défilent. Le Duc écoute, pose une question ou deux, remercie. Chacun repart avec le même sourire poli.'),
    N('Aubrac parle longtemps. Du suzerain, des devoirs d\'une vassale, de la grandeur de Reyon. Le sourire du Duc se fige un peu plus à chaque phrase.'),
    P('Il le déteste. Il n\'ose pas le dire, parce que Reyon est son roi. Intéressant.'),
    N('Puis c\'est son tour.'),
    ALLER('c1_presentation')
  ]);

  LC.scene('c1_presentation', { acte: 1, lieu: 'grande-salle', nomLieu: 'Grande salle', garde: 'forte', presents: ['duc', 'alexandra', 'duchesse'] }, [
    N('Elle s\'avance jusqu\'au pied de l\'estrade. La salle s\'est tue.'),
    N('Elle s\'incline selon les coutumes du pays, une révérence profonde, étudiée dans un manuel pendant trois semaines.'),
    P('Souris. Ils aiment qu\'on sourie.', 'facade'),
    A('facade', 'Je suis honorée de vous rencontrer, noble Duc. Je me présente : Adelheid Stein.'),
    A('facade', 'Envoyée d\'une fière patrie lointaine. Nous serions honorés de servir votre maison, et l\'éducation de votre fille.'),
    P('Faux civilisé. Je te souris en face.'),
    D('duc', 'neutre', 'Mademoiselle Stein. On m\'a beaucoup parlé de votre pays. Personne ne s\'accorde sur ce qu\'on m\'a dit.'),
    D('duc', 'neutre', 'Certains disent que vous êtes des bannis. D\'autres, que vous êtes l\'avant-garde d\'un empire. Lequel est vrai ?'),
    P('Première question, premier piège.'),
    CHOIX([
      { t: '« Ni l\'un ni l\'autre. Une jeune nation qui cherche des amis. »', effets: { soupcons: -2, rel: { duc: 1 } }, suite: [
        A('neutre', 'Ni l\'un ni l\'autre, Monseigneur. Une jeune nation, installée contre l\'Himeron, qui préfère des voisins à des ennemis.'),
        D('duc', 'neutre', 'Une réponse de diplomate.'),
        A('neutre', 'Vous m\'avez posé une question de diplomate.'),
        D('duc', 'joie', '…Ha. C\'est juste.')
      ] },
      { t: '« Des deux, peut-être. Cela dépendra de nos voisins. »', tag: 'Lucidité', effets: { soupcons: 5, rel: { duc: 2 }, colonie: 1 }, suite: [
        A('neutre', 'Des deux, peut-être. Nous ne sommes pas partis de chez nous par plaisir. Ce que nous deviendrons dépendra de l\'accueil qu\'on nous fera.'),
        N('Un murmure parcourt la salle. La Duchesse se tourne vers son mari.'),
        D('duc', 'surprise', 'Vous menacez, mademoiselle ?'),
        A('neutre', 'Je réponds honnêtement, Monseigneur. Tous les autres candidats vous ont dit ce que vous vouliez entendre.'),
        N('Le Duc la regarde longtemps. Puis, pour la première fois de l\'après-midi, il sourit vraiment.'),
        P('Il aime qu\'on lui tienne tête. Noté.')
      ] },
      { t: '« Je ne suis qu\'une préceptrice. La politique ne me regarde pas. »', effets: { soupcons: 1, rel: { duc: -1 } }, suite: [
        A('facade', 'Je ne suis qu\'une préceptrice, Monseigneur. Les affaires de mon pays ne me regardent pas.'),
        D('duc', 'neutre', 'Hm. Une préceptrice qui arrive escortée de quatre cavaliers et d\'un officier.'),
        P('Mauvaise réponse. Il n\'est pas idiot. Il voulait voir si je le prenais pour un idiot.')
      ] }
    ]),

    D('duchesse', 'mepris', 'Quel âge avez-vous, mademoiselle ?'),
    N('La question tombe comme une pierre. La Duchesse n\'a pas élevé la voix, mais la salle entière l\'a entendue.'),
    P('Elle a vu mon visage. Elle sait que le dossier ment, même si elle ne sait pas de combien.'),
    CHOIX([
      { t: '« Vingt-deux ans, Altesse. »', effets: { soupcons: 2, drapeaux: { ageDit: 22 } }, suite: [
        A('neutre', 'Vingt-deux ans, Altesse.'),
        D('duchesse', 'mepris', 'Vingt-deux. Vous en paraissez à peine dix-huit.'),
        A('facade', 'Chez nous, on dit que le froid conserve.'),
        P('Elle ne me croit pas. Elle n\'a pas de preuve. C\'est la même chose, pour l\'instant.')
      ] },
      { t: '« Assez pour avoir été formée. Pas assez pour être lasse. »', effets: { soupcons: 4, rel: { duchesse: -1 }, drapeaux: { ageEsquive: true } }, suite: [
        A('neutre', 'Assez pour avoir été formée, Altesse. Pas assez pour être lasse.'),
        D('duchesse', 'colere', 'Ce n\'est pas une réponse.'),
        D('duc', 'neutre', 'C\'en est une, ma mie. Une habile.'),
        P('Il me protège. Pourquoi ?')
      ] },
      { t: '« Dix-sept ans. »', tag: 'Vérité', effets: { soupcons: 12, rel: { duc: 1, duchesse: -2 }, drapeaux: { ageDit: 17, ageRevele: true } }, suite: [
        A('neutre', 'Dix-sept ans, Altesse.'),
        N('Le mot fait le tour de la salle en une seconde. Le lieutenant, à sa table, a cessé de respirer.'),
        D('duchesse', 'colere', 'Dix-sept ! Une enfant, presque. Pour élever la mienne !'),
        A('neutre', 'On ne m\'a pas choisie pour mon âge, Altesse. On m\'a choisie parce que j\'étais la meilleure.'),
        D('duc', 'surprise', '…Au moins, elle ne ment pas.'),
        P('Le QG ne va pas aimer. Mais tous les autres ici mentent, et le Duc le sait.')
      ] }
    ]),

    D('duc', 'neutre', 'Dernière question, mademoiselle Stein. La même que j\'ai posée aux dix autres.'),
    D('duc', 'neutre', 'Que lui apprendrez-vous en premier ?'),
    P('Les dix autres ont répondu « la foi », « la grammaire », « ses devoirs envers Reyon ».'),
    CHOIX([
      { t: '« À se tenir droite. Le reste suit. »', effets: { traits: { discipline: 1 }, rel: { duc: 1 }, drapeaux: { promesse: 'discipline' } }, suite: [
        A('neutre', 'À se tenir droite, Monseigneur.'),
        D('duc', 'surprise', 'C\'est tout ?'),
        A('neutre', 'Une enfant qui se tient droite devant une salle comme celle-ci n\'a besoin de personne pour parler à sa place. Le reste s\'apprend ensuite.')
      ] },
      { t: '« À voir ce qu\'on lui cache. »', effets: { traits: { lucidite: 1 }, rel: { duc: 2 }, soupcons: 2, drapeaux: { promesse: 'lucidite' } }, suite: [
        A('neutre', 'À voir ce qu\'on lui cache, Monseigneur.'),
        N('Elle ne regarde pas Aubrac. Elle n\'en a pas besoin. Le Duc, lui, le regarde.'),
        D('duc', 'neutre', '…Dans cette salle, ce serait déjà beaucoup.')
      ] },
      { t: '« À compter et à lire. Ce qui ne peut pas lui être volé. »', effets: { rel: { duc: 1 }, soupcons: -2, drapeaux: { promesse: 'savoirs' } }, suite: [
        A('neutre', 'À compter et à lire seule, Monseigneur. Ce qui est dans sa tête, personne ne pourra le lui prendre.'),
        D('duc', 'neutre', 'Une réponse simple. On n\'en entend plus guère.')
      ] }
    ]),

    N('Alors, contre toute étiquette, l\'enfant parle.'),
    D('alexandra', 'neutre', 'Mademoiselle… vous souriez jamais pour de vrai ?'),
    N('La Duchesse pose une main sur le bras de sa fille. Trop tard. Quelques rires étouffés dans la salle.'),
    P('Elle a vu. Elle a vu que le sourire était faux. À neuf ans, au milieu de trois cents personnes.', 'surprise'),
    P('Personne d\'autre n\'a vu.'),
    CHOIX([
      { t: '« Seulement quand c\'est mérité, petite duchesse. »', effets: { alexandra: 5, traits: { discipline: 1 } }, suite: [
        A('neutre', 'Seulement quand c\'est mérité, petite duchesse.'),
        D('alexandra', 'surprise', '…Et qu\'est-ce qu\'il faut faire pour le mériter ?'),
        A('neutre', 'Ça, vous le découvrirez si votre père me garde.'),
        N('L\'enfant se tourne vers le Duc, les yeux brillants. Il éclate de rire.'),
        D('duc', 'joie', 'Eh bien ! Voilà qu\'elle a recruté ma fille avant moi.')
      ] },
      { t: 'Lui offrir un vrai sourire. Le premier depuis des mois.', effets: { alexandra: 7, traits: { empathie: 1 }, soupcons: -2 }, suite: [
        N('Adelheid regarde l\'enfant. Elle pense à un garçon de quinze ans qui dessine des oiseaux dans les marges.'),
        N('Et quelque chose bouge au coin de sa bouche. Pas grand-chose. Assez.'),
        D('alexandra', 'joie', 'Oh !'),
        P('Qu\'est-ce que je fais ?', 'surprise'),
        P('Ça a marché. C\'est tout ce qui compte. Ça a marché.', 'neutre'),
        D('duchesse', 'inquiet', '…')
      ] },
      { t: 'Ne rien répondre. Regarder le Duc.', effets: { alexandra: -3, rel: { duc: 1 } }, suite: [
        N('Adelheid ne répond pas à l\'enfant. Elle garde les yeux sur le père.'),
        A('neutre', 'Votre fille est observatrice, Monseigneur. C\'est une qualité rare.'),
        D('alexandra', 'triste', '…'),
        N('La petite duchesse baisse la tête, vexée qu\'on parle d\'elle comme d\'un cheval qu\'on achète.'),
        P('Elle boude. Ça passera. Le père, lui, a apprécié.')
      ] }
    ]),

    D('duc', 'neutre', 'Je vous remercie, mademoiselle Stein. Je vous remercie tous.'),
    D('duc', 'neutre', 'Ma décision sera prise ce soir. Que la fête continue !'),
    N('Les luths reprennent. Le vin coule à nouveau. Adelheid recule de trois pas, s\'incline, se retourne.'),
    N('Dans son dos, elle sent deux regards. Celui de l\'enfant. Et celui de la Duchesse.'),
    ALLER('c1_couloir_erudit')
  ]);

  LC.scene('c1_couloir_erudit', { acte: 1, lieu: 'couloir', nomLieu: 'Galerie est', garde: 'forte', presents: [] }, [
    N('Le soleil a tourné. Dans la galerie qui longe la grande salle, l\'ombre est fraîche et le bruit de la fête arrive étouffé.'),
    N('Adelheid s\'y est retirée pour respirer. Le lieutenant est resté boire avec les marchands. Il appelle ça « nouer des liens ».'),
    P('Trois cents personnes. Onze candidats. Et un homme qui décidera ce soir de toute la mission en buvant son vin.'),
    P('Si c\'est non, je rentre à la Colonie. Le Gouverneur dira que je n\'étais pas prête. Il aura raison ou non, ça ne changera rien.'),
    N('Des pas derrière elle. Lents. Des chaussures de cuir fin.'),
    SI(e => e.drapeaux.eruditEnnemi, [
      ENTRE('erudit', 'colere'),
      D('erudit', 'colere', 'Mademoiselle Stein. Un mot.'),
      D('erudit', 'mefiance', 'Vous m\'avez humilié devant la moitié de la salle. Sa Majesté de Reyon apprendra ce que la Colonie pense de ses envoyés.'),
      P('Il menace avec le nom de son roi, comme un enfant derrière son père.')
    ], [
      ENTRE('erudit', 'neutre'),
      D('erudit', 'neutre', 'Mademoiselle Stein. Vous permettez que je marche un peu avec vous ?'),
      D('erudit', 'neutre', 'Vous avez fait forte impression. Trop forte, peut-être. Le Duc vous a souri : il ne sourit à personne.')
    ]),
    D('erudit', 'neutre', 'Soyons francs. Vous n\'avez aucune chance de tenir ici. La cour vous dévorera en un an.'),
    D('erudit', 'neutre', 'Retirez votre candidature ce soir, et Reyon saura s\'en souvenir. Une lettre de recommandation, de l\'or. Des terres, peut-être, pour votre petite nation.'),
    P('Il a peur de moi. Il ne viendrait pas s\'il pensait que j\'allais perdre.'),
    CHOIX([
      { t: 'Feindre d\'hésiter. Lui faire dire ce que Reyon offre vraiment.', tag: 'Lucidité', effets: { colonie: 5, drapeaux: { offreReyon: true } }, suite: [
        A('neutre', 'Des terres. Lesquelles ?'),
        D('erudit', 'joie', 'Ah ! Vous êtes raisonnable. Les vallées de l\'Est, au pied de l\'Himeron. Sa Majesté n\'en fait rien. Les vôtres s\'y installeraient sans qu\'on les inquiète.'),
        D('erudit', 'neutre', 'Et le jour où la petite duchesse épousera le prince cadet, Reyon aura besoin d\'amis aux frontières.'),
        A('neutre', 'Je vais y réfléchir.'),
        N('Il s\'éloigne, content de lui.'),
        P('Le roi de Reyon offre des terres qu\'il ne contrôle pas pour un mariage qu\'il n\'a pas encore. Le Gouverneur va adorer.'),
        P('Et je ne retirerai rien du tout.')
      ] },
      { t: 'Lui rappeler, très bas, où il se trouve.', effets: { soupcons: 3, drapeaux: { eruditMenace: true } }, suite: [
        N('Elle s\'arrête. Se tourne vers lui. Elle est plus petite que lui d\'une tête, et pourtant c\'est lui qui recule d\'un pas.'),
        A('neutre', 'Vous êtes dans une galerie vide, maître Aubrac. À une chute de quarante mètres de la falaise.'),
        A('neutre', 'Les savants âgés trébuchent souvent, après le vin.'),
        D('erudit', 'peur', 'Vous… vous n\'oseriez pas.'),
        A('neutre', 'Non. Bien sûr. Je parlais du vin.'),
        N('Il repart presque en courant. Ses pas résonnent longtemps sous les voûtes.'),
        P('Stupide. Il va le répéter. Mais il ne reviendra plus me proposer d\'or.', 'colere')
      ] },
      { t: 'Refuser poliment et le laisser partir.', effets: { soupcons: -1 }, suite: [
        A('neutre', 'Je vous remercie, maître. Mais je ne suis pas venue pour de l\'or.'),
        D('erudit', 'mefiance', 'Alors pour quoi êtes-vous venue ?'),
        A('neutre', 'Pour éduquer une enfant.'),
        D('erudit', 'neutre', 'Personne ne fait trois cents lieues pour éduquer une enfant.'),
        N('Il s\'en va. Il a raison, et ils le savent tous les deux.')
      ] }
    ]),
    SORT('erudit'),
    N('La galerie est de nouveau vide.'),
    N('Au fond, une silhouette massive se détache de l\'ombre d\'un pilier. Le capitaine. Depuis combien de temps est-il là ?'),
    ENTRE('capitaine', 'neutre'),
    D('capitaine', 'neutre', 'Monseigneur vous fait demander. Ce soir, dans son cabinet, après le dernier service.'),
    SI(e => e.drapeaux.eruditMenace, [
      D('capitaine', 'mefiance', 'Et demoiselle… les galeries portent loin, sous ces voûtes.'),
      EFFETS({ soupcons: 4, rel: { capitaine: -1 } }),
      P('Il a entendu. Bien sûr qu\'il a entendu.', 'colere')
    ], [
      P('Il a tout entendu. Il ne dira rien. Pas encore.')
    ]),
    SORT('capitaine'),
    ALLER('c1_verdict')
  ]);
})();
