/* Chapitre I — La préceptrice étrangère. Scènes 1 et 2 : la route, les portes. */
(function () {
  const LC = window.LA_COLONIE;
  LC.premiereScene = 'c1_route';
  LC.plafondTraits = 6;   // au chapitre I, aucun trait ne dépasse 6 : la suite doit encore pouvoir les façonner

  LC.scene('c1_route', { debutChapitre: 1, lieu: 'route', nomLieu: 'Route de Vermillon', carte: ['Chapitre I', 'La préceptrice étrangère'], garde: 'aucune', presents: [] }, [
    N('Le chemin monte depuis l\'aube.'),
    N('La voiture tangue à chaque ornière. Dehors, quatre cavaliers de la Colonie encadrent l\'attelage, en manteaux sombres, brassard rouge au bras.'),
    P('Six heures de route. Les fers des chevaux sonnent plus faux à mesure qu\'on monte.'),
    P('La pierre change. Le grès des plaines est devenu un granit gris, plus dur.'),
    N('Sur la banquette d\'en face, un officier feuillette un dossier. Il ne l\'a pas lâché depuis Trières.'),
    ENTRE('lieutenant', 'neutre'),
    D('lieutenant', 'neutre', 'Vous ne dormez pas, Stein.'),
    A('neutre', 'Je n\'en ai pas besoin, lieutenant.'),
    D('lieutenant', 'neutre', 'C\'est ce qu\'on dit toujours en sortant du centre d\'entraînement. Ça passe, vous verrez.'),
    P('Il n\'a jamais vu l\'intérieur du centre. Il porte l\'uniforme de l\'intendance.'),
    D('lieutenant', 'neutre', 'Reprenons. Le Gouverneur veut que je vous l\'entende réciter une dernière fois.'),
    A('neutre', 'Je vous écoute.'),
    D('lieutenant', 'neutre', 'Votre nom.'),
    A('neutre', 'Adelheid Stein. Envoyée du Reichskommissariat Argen. Préceptrice.'),
    D('lieutenant', 'neutre', 'Votre âge.'),
    A('neutre', 'Vingt-deux ans.'),
    P('Dix-sept. Le dossier dit vingt-deux. Le dossier a raison : une enfant de dix-sept ans n\'éduque pas une héritière.'),
    D('lieutenant', 'neutre', 'Votre mission.'),
    A('neutre', 'Obtenir la charge. Gagner la confiance de l\'enfant, puis celle du père. Observer, recenser, rapporter.'),
    D('lieutenant', 'neutre', 'Et ce que vous ne faites pas.'),
    A('neutre', 'Je ne prends aucune initiative militaire. Je ne révèle ni nos effectifs, ni notre armement, ni l\'existence du passage.'),
    D('lieutenant', 'mefiance', 'Le passage, surtout. Le jour où ces gens comprennent qu\'on est trente mille et qu\'il n\'en viendra pas d\'autres avant des années, on est morts.'),
    P('Il a peur. Ça s\'entend à la façon dont il dit « trente mille ».'),

    D('lieutenant', 'neutre', 'Le courrier, maintenant.'),
    D('lieutenant', 'neutre', 'Vous écrirez à votre frère. Il vous répondra. Ses lettres passeront d\'abord par le QG, qui les lira, puis les lui rendra pour qu\'il vous les envoie.'),
    A('neutre', 'Et les miennes suivront le même chemin.'),
    D('lieutenant', 'neutre', 'Le code des marges, vous le connaissez. Fleur, oiseau, cercle, tige. Le reste en kanjis, dessinés comme des ornements.'),
    D('lieutenant', 'neutre', 'Ces gens lisent à peine leur propre langue. Personne ne reconnaîtra du japonais.'),
    P('Mon frère écrit ces lettres. Mais pas seul. Quelqu\'un se tient derrière lui et lui dicte ce que le QG veut savoir.'),
    P('Il a quinze ans. Il croit sans doute que c\'est un honneur.'),
    P('C\'en est un.', 'fatigue'),

    N('La voiture prend un virage serré. Par la fenêtre, la vallée s\'ouvre d\'un coup.'),
    N('Des terrasses de cultures, vertes jusqu\'au ciel. Une roue à eau qui tourne sur un ruisseau. Un aqueduc qui enjambe le ravin sur des arches de pierre blanche.'),
    P('Du vert. Partout.'),
    LIEU('souvenir:village-gris'),
    P('À Hambourg, l\'herbe poussait grise. Il fallait la laver avant de la donner aux bêtes.'),
    P('Les flocons tombaient même l\'été. Pas de la neige. On disait « la poussière », parce que personne ne voulait dire l\'autre mot.'),
    P('Père disait que c\'était déjà mieux qu\'avant. Avant, il n\'y avait pas de bêtes du tout.'),
    P('Et au loin, toujours, les cheminées de la ville. Ce qu\'il en restait.'),
    LIEU('route'),
    D('lieutenant', 'neutre', 'Impressionnant, hein ? On s\'attendait à des huttes.'),
    CHOIX([
      { t: '« Ils gaspillent leurs ressources. Rien de plus. »', effets: { colonie: 2 }, suite: [
        A('mepris', 'Ils gaspillent leurs ressources. Rien de plus.'),
        D('lieutenant', 'rireMoqueur', 'Ha. Gardez ça pour le Gouverneur, il adore.'),
        P('Je le pense. Je crois que je le pense.')
      ] },
      { t: 'Regarder la vallée sans répondre.', suite: [
        N('Elle ne répond pas. Elle regarde l\'aqueduc jusqu\'à ce qu\'il disparaisse derrière la colline.'),
        P('Père aurait aimé voir ça. Ces champs. Ce soleil qui n\'a pas besoin de percer quoi que ce soit.'),
        P('Il les aura. C\'est pour ça que je suis là.', 'triste'),
        D('lieutenant', 'neutre', 'Vous êtes une drôle de fille, Stein.')
      ] },
      { t: '« L\'aqueduc. Combien de temps pour le couper ? »', tag: 'Lucidité', effets: { colonie: 3, drapeaux: { penseeAqueduc: true } }, suite: [
        A('neutre', 'L\'aqueduc. Combien de temps faudrait-il pour le couper ?'),
        D('lieutenant', 'surprise', '…Le couper ?'),
        A('neutre', 'Le château est en hauteur. S\'il n\'a pas de puits profond, l\'eau vient de là. C\'est la première chose qu\'un siège viserait.'),
        D('lieutenant', 'neutre', 'Je noterai que vous y avez pensé avant moi.'),
        P('Je n\'y ai pas pensé. Je l\'ai vu. C\'est ce qu\'on m\'a appris à voir.')
      ] }
    ]),

    D('lieutenant', 'neutre', 'Dernier point. Votre valise.'),
    N('Il tapote du pied la mallette de cuir noir posée entre eux, aux fermoirs de métal luisant.'),
    D('lieutenant', 'neutre', 'Uniforme, dague, pistolet, trois chargeurs. Le double fond tiendra contre une fouille rapide. Pas contre une fouille sérieuse.'),
    D('lieutenant', 'mefiance', 'Le Gouverneur vous laisse le choix. Si vous préférez, je repars avec le pistolet.'),
    P('Un pistolet dans un château où personne ne sait ce que c\'est. Une arme qu\'on ne peut pas expliquer.'),
    P('Et une arme qui tue six hommes avant qu\'ils comprennent ce qui se passe.'),
    CHOIX([
      { t: 'Tout garder. Une agente désarmée est une agente morte.', effets: { drapeaux: { pistolet: true } }, suite: [
        A('neutre', 'Je garde tout.'),
        D('lieutenant', 'neutre', 'Comme vous voudrez. Si on vous le trouve, vous ne nous connaissez pas.'),
        P('Évidemment.')
      ] },
      { t: 'Rendre le pistolet. Garder la dague et l\'uniforme.', effets: { soupcons: -3, drapeaux: { pistolet: false } }, suite: [
        A('neutre', 'Reprenez le pistolet. Une lame s\'explique. Ça, non.'),
        N('Il ouvre la valise, fait jouer le double fond, retire l\'arme et ses chargeurs, les glisse dans sa sacoche.'),
        D('lieutenant', 'neutre', 'Sage. Le Gouverneur dira que vous êtes prudente.'),
        P('Le poids de la valise a changé. Je le sens dans le ventre, pas dans les bras.')
      ] },
      { t: 'Tout rendre, même l\'uniforme. Rien qui la relie à la Colonie.', effets: { soupcons: -6, colonie: -3, drapeaux: { pistolet: false, sansUniforme: true } }, suite: [
        A('neutre', 'Reprenez tout. L\'uniforme aussi.'),
        D('lieutenant', 'surprise', 'L\'uniforme ? On vous l\'a remis à la cérémonie.'),
        A('neutre', 'Je sais ce qu\'il vaut. Il ne vaut rien s\'il me fait pendre. Je garde la dague, c\'est tout.'),
        D('lieutenant', 'mefiance', 'Le Gouverneur n\'aimera pas que vous rendiez vos insignes.'),
        P('Le Gouverneur n\'aura pas à dormir dans ce château.')
      ] }
    ]),

    N('La route se resserre entre deux parois. Puis, au sortir d\'un virage, le château apparaît.'),
    N('Vermillon tient sur un éperon, entre une falaise et une montagne abrupte. Ses murailles suivent la roche comme si elles avaient poussé avec elle.'),
    N('Des bannières pendent aux tours. Bleu, rouge, or. Même d\'ici on entend la musique.'),
    D('lieutenant', 'neutre', 'Le banquet a commencé. On arrive en retard, c\'est voulu : on veut qu\'ils nous regardent entrer.'),
    P('Neuf ans. Ils fêtent les neuf ans d\'une enfant avec des tonneaux de vin et des envoyés de six royaumes.'),
    P('À neuf ans, je portais un masque à gaz pour aller à l\'école.'),
    SORT('lieutenant'),
    ALLER('c1_portes')
  ]);

  LC.scene('c1_portes', { lieu: 'cour', nomLieu: 'Porte de Vermillon', garde: 'forte', presents: [] }, [
    N('La voiture s\'arrête dans une cour pavée. Le bruit du banquet arrive par les fenêtres hautes, sans vitres.'),
    N('Les cavaliers mettent pied à terre. Les gardes du château, eux, ne bougent pas. Ils regardent les brassards.'),
    P('Douze hommes sur les murs. Arbalètes. Quatre à la porte intérieure. Aucun n\'a l\'air de s\'ennuyer.'),
    N('Un homme s\'avance. Grand, la barbe grise taillée court, une cotte de mailles sous un tabard aux couleurs du duché. Une cicatrice lui barre la joue.'),
    ENTRE('capitaine', 'neutre'),
    D('capitaine', 'neutre', 'Vous êtes la délégation des montagnes.'),
    ENTRE('lieutenant', 'neutre'),
    D('lieutenant', 'neutre', 'Du Reichskommissariat Argen. Nous sommes attendus.'),
    D('capitaine', 'neutre', 'Vous êtes annoncés. Ce n\'est pas pareil.'),
    N('Son regard passe sur les cavaliers, s\'arrête sur leurs ceintures, puis sur la valise noire que le cocher descend du toit.'),
    D('capitaine', 'severe', 'Personne n\'entre armé dans la grande salle. Et rien n\'entre dans le château sans que je l\'aie vu.'),
    D('lieutenant', 'mefiance', 'Nous sommes une mission diplomatique, capitaine.'),
    D('capitaine', 'neutre', 'Et moi, je suis le capitaine de ce château. La valise.'),
    P('Il ne bluffe pas. Il a déjà repéré la mallette et pas les autres bagages.'),
    SI(e => e.drapeaux.pistolet,
      [P('Le double fond. Le pistolet. Trois chargeurs. S\'il cherche plus de dix secondes, il trouvera.', 'colere')],
      [P('Le double fond ne contient plus qu\'une dague et du tissu. Rien qu\'une voyageuse prudente ne pourrait expliquer.')]),
    CHOIX([
      { t: 'Ouvrir la valise elle-même, sans un mot.', effets: e => e.drapeaux.pistolet ? { soupcons: 6, rel: { capitaine: 1 } } : { soupcons: -4, rel: { capitaine: 2 } }, suite: [
        N('Elle s\'avance avant que le lieutenant ait pu répondre, pose la valise sur un muret et fait jouer les fermoirs.'),
        N('Des robes sombres, pliées au cordeau. Trois livres. Une trousse de plumes. Un nécessaire de toilette.'),
        D('capitaine', 'neutre', '…'),
        N('Il soulève une robe, puis une autre. Ses doigts tapotent le fond.'),
        SI(e => e.drapeaux.pistolet, [
          P('Ne regarde pas tes mains. Regarde-le, lui.', 'neutre'),
          A('facade', 'Les livres sont en langue commune, capitaine. Si vous voulez vérifier qu\'ils ne sont pas séditieux, je vous les prête.'),
          N('Il relève la tête. Elle soutient son regard. Le fond de la valise reste sous sa paume, une seconde de trop.'),
          D('capitaine', 'mefiance', 'Vous voyagez léger, pour quelqu\'un qui vient s\'installer.'),
          A('neutre', 'Je voyage avec ce dont j\'ai besoin.'),
          N('Il referme la valise. Il ne dit rien. Il le note, quelque part derrière ses yeux.')
        ], [
          N('Le double fond cède sous son pouce. Il en sort une dague dans son fourreau, la soupèse.'),
          D('capitaine', 'neutre', 'Belle lame.'),
          A('neutre', 'Une femme seule sur les routes. Je préfère ne pas compter sur la chance.'),
          D('capitaine', 'rire', 'Ça, je l\'entends.'),
          N('Il remet la dague à sa place et referme. C\'est la première fois qu\'il la regarde comme une personne et non comme un bagage.')
        ])
      ] },
      { t: 'Laisser le lieutenant invoquer le statut diplomatique.', effets: { soupcons: 5, rel: { capitaine: -2 } }, suite: [
        A('neutre', 'Lieutenant.'),
        D('lieutenant', 'neutre', 'Capitaine, les bagages d\'un envoyé sont inviolables. C\'est l\'usage partout, et votre Duc nous a invités.'),
        EFFET('secousse'),
        D('capitaine', 'colereCri', 'L\'usage, ici, c\'est que je réponds de chaque tête de ce château devant le Duc !'),
        N('Les gardes de la porte ont posé la main sur leurs armes. Les cavaliers de la Colonie aussi.'),
        P('Mauvais. Très mauvais. Douze arbalètes et nous sommes cinq.', 'colere'),
        N('Un héraut sort en courant de la porte intérieure, essoufflé.'),
        V('Le héraut', 'Capitaine ! Monseigneur fait demander la délégation. Tout de suite.'),
        D('capitaine', 'neutre', '…Passez. Mais je me souviendrai de cette valise.'),
        P('Lui, je viens de m\'en faire un ennemi pour une boîte de cuir.')
      ] },
      { t: 'Parler au capitaine en soldat : ses hommes, ses murs.', tag: 'Lucidité', effets: { soupcons: 3, rel: { capitaine: 2 }, drapeaux: { capitaineSoldat: true } }, suite: [
        A('neutre', 'Vos arbalétriers du mur nord tiennent leur arme chargée depuis notre arrivée. Ils vont se fatiguer les bras avant qu\'on ait passé la porte.'),
        D('capitaine', 'surprise', '…'),
        A('neutre', 'Vous avez raison de vous méfier. Je préfère un château qui fouille ses invités à un château qui les laisse entrer.'),
        D('capitaine', 'neutre', 'Vous parlez comme un sergent, demoiselle.'),
        A('facade', 'Mon père en était un. On grandit avec ce qu\'on entend à table.'),
        P('Ce n\'est même pas un mensonge.'),
        N('Le capitaine la dévisage longtemps. Puis il fait un geste vers la valise, sans l\'ouvrir.'),
        D('capitaine', 'neutre', 'Elle passera par ma salle de garde. On vous la rendra dans votre chambre. Vous, allez-y.'),
        SI(e => e.drapeaux.pistolet, [P('Dans sa salle de garde. Seule, avec lui, pendant une heure.', 'colere'),
          P('S\'il a la curiosité d\'un bon capitaine, je suis morte avant la fin du banquet.'),
          EFFETS({ soupcons: 4, drapeaux: { valiseFouillee: true } })])
      ] }
    ]),
    SORT('capitaine'),
    D('lieutenant', 'neutre', 'Bien. On y va. Souvenez-vous : on ne vous a encore rien donné. Vous avez tout à gagner.'),
    P('Et tout à perdre. Mais ça, il ne le dit pas.'),
    N('Une porte de chêne s\'ouvre sur un couloir chaud, plein d\'odeurs de viande rôtie et de cire.'),
    N('Au bout, le bruit. Des centaines de voix, des coupes, des luths. Et la lumière de midi qui tombe des fenêtres hautes.'),
    SORT('lieutenant'),
    ALLER('c1_banquet')
  ]);
})();
