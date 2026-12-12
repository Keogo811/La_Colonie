/* Chapitre II — scènes ajoutées : la halte au gué, Rondepierre, le chirurgien, la visite du capitaine. */
(function () {
  const LC = window.LA_COLONIE;
  const blessee = e => e.drapeaux.blessure === 'mutilee' || e.drapeaux.blessure === 'grave';

  LC.scene('c2_halte', { acte: 8, lieu: 'village', nomLieu: 'Le gué de la Sorne', garde: 'forte', presents: [] }, [
    N('À midi, la colonne fait halte au gué de la Sorne. Les chevaux boivent. Les hommes défont leurs gorgerins, s\'assoient dans l\'herbe, sortent le pain et le lard.'),
    N('Personne ne propose rien à la préceptrice. Elle s\'assoit à l\'écart, sur une pierre, ses gardes debout à deux pas.'),
    P('Le moment où une troupe se relâche, c\'est le moment où elle parle. Écoute.'),
    V('Un soldat', '… et le Duc qui dit « non » au général de Reyon devant tout le monde, t\'aurais vu la tête du messager !'),
    V('Un autre', 'Le roi va pas aimer.'),
    V('Le premier', 'Le roi, il aime rien. Il aime nos impôts.'),
    N('Des rires. Puis quelqu\'un, plus loin, commence à chanter. Une chanson de marche, lente, que les autres reprennent à mi-voix.'),
    V('Les soldats', '« Rouge est la pierre de Vermillon, rouge le vin, rouge le sang… »'),
    V('Les soldats', '« Qui monte au château n\'en redescend que les pieds devant ou le front haut… »'),
    P('Une chanson. Ils ont une chanson pour leur château.'),
    P('Nous aussi, nous avions des chansons. On nous les a remplacées par des hymnes.'),
    ENTRE('chevalier', 'neutre'),
    N('Un chevalier aux cheveux gris s\'approche, une miche de pain à la main. Il la lui tend sans un mot.'),
    D('chevalier', 'neutre', 'Mangez, demoiselle. La route est longue et le Duc ne s\'arrête qu\'une fois.'),
    D('chevalier', 'neutre', 'On dit que chez vous, il fait toujours gris. C\'est vrai ?'),
    CHOIX([
      { t: '« Oui. Si gris qu\'on lave l\'herbe avant de la donner aux bêtes. »', tag: 'Vérité', effets: { soupcons: 2, rel: { duc: 0 }, drapeaux: { chevalierAmi: true } }, suite: [
        A('neutre', 'Oui. Si gris qu\'on lave l\'herbe avant de la donner aux bêtes.'),
        D('chevalier', 'surprise', 'On lave l\'herbe ? Pourquoi ?'),
        A('neutre', 'Parce qu\'il tombe quelque chose du ciel, chez nous. Pas de la pluie.'),
        N('Le chevalier se signe sans y penser.'),
        D('chevalier', 'triste', 'Alors je comprends que vous soyez venus ici.'),
        P('Il comprend mieux que le Duc, et mieux que la cour. Il comprend même trop bien.')
      ] },
      { t: '« Non. Chez nous, il fait beau. C\'est pour ça qu\'on est partis : on s\'ennuyait. »', tag: 'Humour', effets: { soupcons: -1, drapeaux: { chevalierAmi: true } }, suite: [
        A('neutre', 'Non. Chez nous il fait toujours beau. C\'est pour ça qu\'on est partis : on s\'ennuyait.'),
        D('chevalier', 'rire', 'Ha ! Elle a de l\'esprit, la préceptrice !'),
        V('Un soldat', 'Elle a surtout des yeux de chat sauvage, oui.'),
        N('Les rires repartent. Pour la première fois, ils rient avec elle, et non d\'elle.')
      ] },
      { t: 'Prendre le pain. Ne rien répondre.', tag: 'Réserve', effets: {}, suite: [
        N('Elle prend le pain, incline la tête. Rien de plus.'),
        D('chevalier', 'neutre', 'Comme vous voudrez.'),
        N('Il retourne s\'asseoir avec les siens. Il ne revient pas.')
      ] }
    ]),
    SORT('chevalier'),
    N('Le cor sonne. Les hommes se relèvent, renouent leurs gorgerins, remontent en selle sans un mot de plus.'),
    P('Vingt minutes de halte. Pas une de plus. Ils ont été entraînés par quelqu\'un qui savait ce qu\'il faisait.'),
    ALLER('c2_malvau')
  ]);

  LC.scene('c2_rondepierre', { acte: 10, lieu: 'village', nomLieu: 'Rondepierre, le couvent', garde: 'forte', presents: [] }, [
    N('Sur le chemin du retour, la colonne passe par Rondepierre. Le Duc veut voir les réfugiés.'),
    N('Dans la cour du petit couvent, des familles entières dorment sur la paille. Des sœurs en gris passent avec des bassines d\'eau chaude. Un enfant pleure, quelque part, sans s\'arrêter.'),
    P('Ça, je connais. La paille, les bassines, l\'enfant qui pleure. Seules les sœurs ont changé de couleur.'),
    SI(e => e.drapeaux.lotharAllie || e.drapeaux.lotharVivant, [
      N('Lothar saute de cheval avant même l\'ordre. Une femme se lève au milieu de la paille, les mains sur la bouche.'),
      N('Ils ne disent rien. Il la serre contre lui si fort qu\'elle disparaît dans son manteau.'),
      ENTRE('lothar', 'larmes'),
      N('Puis il se retourne, et il la désigne, elle, la préceptrice.'),
      D('lothar', 'larmes', 'Mère. C\'est elle. C\'est elle qui m\'a sauvé.'),
      V('La mère de Lothar', 'Que Dieu vous garde, ma dame. Que Dieu vous garde toute votre vie.'),
      CHOIX([
        { t: 'Accepter la bénédiction. Incliner la tête.', tag: 'Grâce', effets: { soupcons: -2, traits: {}, rel: { duc: 1 } }, suite: [
          N('Elle incline la tête. La femme lui prend la main valide et l\'embrasse.'),
          P('Que Dieu me garde. Mon Dieu à moi s\'appelle le Leader, et il ne garde personne.')
        ] },
        { t: '« Remerciez votre fils. C\'est lui qui s\'est battu. »', tag: 'Modestie', effets: { drapeaux: { lotharHonore: true }, rel: { duc: 1 } }, suite: [
          A('neutre', 'Remerciez votre fils, madame. C\'est lui qui s\'est battu.'),
          N('Lothar la regarde, stupéfait. Il sait que c\'est faux. Il comprend pourquoi elle le dit. Il ne la contredit pas.'),
          P('Un garçon qu\'on fait passer pour un héros devant sa mère et devant son Duc. Il ne l\'oubliera jamais.')
        ] }
      ]),
      SORT('lothar')
    ]),
    SI(e => e.drapeaux.lotharMort && e.drapeaux.parleLothar, [
      N('Une femme se lève au milieu de la paille. Elle cherche dans les rangs de la colonne. Elle cherche un visage.'),
      P('Margot. La mère de Lothar. Elle s\'est sauvée par le ruisseau.'),
      P('Elle ne sait pas.'),
      N('Le vieux chapelain de la troupe s\'approche d\'elle. Il lui prend les mains.'),
      CHOIX([
        { t: 'Laisser le chapelain lui annoncer. Détourner les yeux.', tag: 'Distance', effets: {}, suite: [
          N('Elle détourne les yeux. Le cri arrive quand même. On l\'entend jusqu\'à la route.'),
          SI(e => e.drapeaux.lotharTue, [P('C\'est moi. Le chapelain dira « les brigands ». C\'est moi.', 'triste')], [P('Il est mort parce que j\'ai choisi le mauvais homme en premier.', 'triste')])
        ] },
        { t: 'Aller vers elle. Le lui dire elle-même.', tag: 'Courage', effets: { rel: { duc: 1 } }, suite: [
          N('Elle descend de cheval. Elle traverse la cour. Elle prend la place du chapelain.'),
          A('triste', 'Madame. Votre fils est mort cette nuit. Il me gardait.'),
          SI(e => e.drapeaux.lotharTue, [
            P('Il me gardait, et je l\'ai tué. Je pourrais aussi dire ça. Je ne le dirai jamais.'),
            A('triste', 'Il s\'est battu jusqu\'au bout.')
          ], [
            A('triste', 'Il s\'est battu. Il n\'a pas eu peur.')
          ]),
          N('La femme ne crie pas. Elle la regarde longtemps, et elle lui touche la joue, comme on touche un enfant.'),
          V('La mère de Lothar', 'Vous êtes toute jeune, vous aussi.'),
          P('…', 'triste')
        ] }
      ])
    ]),
    SI(e => !(e.drapeaux.lotharAllie || e.drapeaux.lotharVivant) && !(e.drapeaux.lotharMort && e.drapeaux.parleLothar), [
      N('Le Duc passe entre les rangs de paille. Il s\'agenouille, parle à chacun, promet du grain pour l\'hiver et des charpentiers pour le printemps.'),
      P('Il promet ce qu\'il n\'a pas. Le sénéchal a vidé les greniers pendant des années.'),
      P('Mais ils le croient. Ils le regardent comme on regarde un père.')
    ]),
    N('Une petite fille tire sur la robe de la préceptrice. Elle a peut-être six ans. Elle montre la main bandée du doigt.'),
    V('La petite fille', 'Toi aussi, les méchants t\'ont fait mal ?'),
    CHOIX([
      { t: '« Oui. Mais les méchants ont eu plus mal que moi. »', tag: 'Fierté', effets: {}, suite: [
        A('neutre', 'Oui. Mais ils ont eu plus mal que moi.'),
        N('La petite fille réfléchit, puis hoche la tête, très satisfaite, et s\'en va.')
      ] },
      { t: 'S\'accroupir. Lui donner le morceau de pain du chevalier.', tag: 'Tendresse', effets: { traits: { empathie: 0 } }, suite: [
        N('Elle s\'accroupit et lui tend le reste du pain, enveloppé dans un linge.'),
        N('L\'enfant le prend à deux mains et s\'enfuit avec, comme une voleuse.'),
        P('À Hambourg, une femme m\'avait donné du pain dans une file. Je ne me souviens pas de son visage. Je me souviens du pain.')
      ] }
    ]),
    ALLER('c2_retour')
  ]);

  LC.scene('c2_chirurgien', { acte: 10, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    SI(blessee, [
      N('Le chirurgien du château arrive le lendemain, avec une sacoche de cuir et un garçon qui porte une bassine.'),
      N('La Duchesse entre derrière lui. Personne ne lui a demandé de venir.'),
      ENTRE('duchesse', 'neutre'),
      V('Le chirurgien', 'Il faut rouvrir, mademoiselle. Nettoyer, recoudre les tendons qui peuvent l\'être. Le pansement de campagne a gardé la saleté dedans.'),
      V('Le chirurgien', 'Buvez ça d\'abord. De l\'eau-de-vie, avec un peu de pavot.'),
      CHOIX([
        { t: 'Refuser. Elle veut garder l\'esprit clair.', tag: 'Discipline', effets: { rel: { duchesse: 1 }, soupcons: 3, drapeaux: { sansPavot: true } }, suite: [
          A('neutre', 'Non. Faites sans.'),
          V('Le chirurgien', 'Mademoiselle, ce n\'est pas une coquetterie. Les hommes d\'armes hurlent, et ils boivent.'),
          A('neutre', 'Faites sans.'),
          N('Il hausse les épaules. Il lui donne une lanière de cuir à mordre.'),
          N('La lame rouvre la plaie. Elle ne crie pas. Ses yeux restent ouverts, fixés sur un point du mur, et ses lèvres bougent, sans un son.'),
          P('Eins. Zwei. Drei. Vier. On nous faisait compter pendant les exercices de douleur. Je compte. Je compte jusqu\'à mille.'),
          N('La Duchesse, debout près de la porte, a blêmi.'),
          D('duchesse', 'peur', '…Qui vous a appris à faire ça ?'),
          A('neutre', 'La vie, Altesse.'),
          D('duchesse', 'mefiance', 'Non. La vie apprend à hurler. Ça, quelqu\'un vous l\'a appris.'),
          P('Elle a raison. Et elle s\'en souviendra.', 'fatigue')
        ] },
        { t: 'Boire. Le pavot, l\'eau-de-vie. Tout.', tag: 'Relâchement', effets: { soupcons: -1, drapeaux: { pavot: true } }, suite: [
          N('Elle boit. L\'alcool brûle, puis le pavot arrive comme une marée tiède.'),
          N('Le monde devient lent. La lame, le fil, la voix du chirurgien, très loin.'),
          A('fatigue', 'Papa… la jambe… elle grince…'),
          N('La Duchesse se penche, l\'oreille tendue.'),
          D('duchesse', 'surprise', 'Que dit-elle ?'),
          V('Le chirurgien', 'Le pavot fait parler, Altesse. Des rêves.'),
          A('fatigue', '…Hamb…'),
          N('Elle s\'endort avant la fin du mot.'),
          D('duchesse', 'mefiance', '…'),
          EFFETS({ soupcons: 4, drapeaux: { motHambourg: true } }),
          P('Au réveil, je ne saurai pas ce que j\'ai dit. Elle, si.')
        ] }
      ]),
      N('Quand c\'est fini, le chirurgien range ses fers. La main est cousue de partout, comme un vieux gant.'),
      V('Le chirurgien', 'Vous garderez la main. Deux doigts, peut-être trois, reviendront. Pour le reste, priez.'),
      SORT('duchesse')
    ], [
      N('Le chirurgien du château passe, regarde ses coupures, hoche la tête et repart avec un pot d\'onguent qu\'il oublie de lui laisser.'),
      P('Des égratignures. Contre quatre hommes. Tout le monde, ici, a fait le calcul.')
    ]),
    ALLER('c2_rapport')
  ]);

  LC.scene('c2_visite_capitaine', { acte: 10, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice', garde: 'faible', presents: [] }, [
    N('Deux jours plus tard, on frappe. Trois coups lourds. Elle connaît ces coups.'),
    ENTRE('capitaine', 'neutre'),
    D('capitaine', 'neutre', 'Demoiselle. Je viens voir comment va la main de celle qui a tué quatre hommes avec une dague.'),
    SI(e => e.drapeaux.douilles === 'perdue', [
      N('Il ne s\'assoit pas. Il pose quelque chose sur la table. Un petit tube de laiton, cabossé, avec un fond plat et un rebord.'),
      D('capitaine', 'mefiance', 'Un de mes chevaliers a trouvé ça dans la clairière. Dans la boue, à côté du sénéchal.'),
      D('capitaine', 'mefiance', 'Aucun forgeron du duché ne sait faire un tube aussi régulier. Ni à Reyon. J\'ai demandé.'),
      P('La douille.', 'colere'),
      CHOIX([
        { t: '« Un dé à coudre de chez moi. Il a dû tomber de ma poche. »', tag: 'Mensonge', effets: e => e.rel.capitaine >= 2 ? { soupcons: 2 } : { soupcons: 9, drapeaux: { capitaineDoute: true } }, suite: [
          A('facade', 'Un dé à coudre. De chez moi. Il a dû tomber de ma poche pendant le combat.'),
          SI(e => e.rel.capitaine >= 2, [
            D('capitaine', 'neutre', '…Un dé à coudre.'),
            N('Il le fait rouler sous son pouce. Puis il le pousse vers elle.'),
            D('capitaine', 'neutre', 'Alors gardez-le. Une femme qui se bat comme vous doit bien raccommoder ses robes.'),
            P('Il ne me croit pas. Mais il me le rend. C\'est un choix. Le sien.')
          ], [
            D('capitaine', 'mefiance', 'Un dé à coudre, troué au fond, et qui sent la poudre de forge.'),
            N('Il le remet dans sa bourse.'),
            D('capitaine', 'mefiance', 'Je le garde. Si un jour je trouve la couture qui va avec, je vous le rendrai.'),
            P('Il ne me croit pas. Et il garde la preuve.')
          ])
        ] },
        { t: '« Je ne sais pas ce que c\'est. Les brigands avaient des choses étranges. »', tag: 'Ignorance feinte', effets: { soupcons: 5, drapeaux: { capitaineDoute: true } }, suite: [
          A('neutre', 'Je ne sais pas ce que c\'est, capitaine. Les brigands portaient des choses étranges.'),
          D('capitaine', 'mefiance', 'Les brigands, oui. Ceux qui avaient tous les mêmes bottes, et des trous ronds dans le front.'),
          N('Il le remet dans sa bourse sans la quitter des yeux.')
        ] },
        { t: 'Le prendre, le regarder, le reposer. « Vous savez ce que c\'est. Vous voulez savoir si je vais mentir. »', tag: 'Franchise calculée', effets: e => e.rel.capitaine >= 2 ? { soupcons: -2, rel: { capitaine: 2 }, drapeaux: { pacteCapitaine: true } } : { soupcons: 8, rel: { capitaine: -1 } }, suite: [
          N('Elle prend le tube de laiton. Le fait tourner entre ses doigts. Le repose.'),
          A('neutre', 'Vous ne savez pas ce que c\'est. Mais vous savez que c\'est à moi. Vous êtes venu voir si j\'allais vous mentir.'),
          SI(e => e.rel.capitaine >= 4, [
            D('capitaine', 'neutre', '…Oui.'),
            A('neutre', 'J\'ai tué le sénéchal parce qu\'il voulait tuer votre Duc. Avec ce que j\'avais. Le reste, je ne peux pas vous le dire. Pas encore.'),
            N('Le capitaine la regarde un long moment. Puis il reprend la douille et la glisse dans sa bourse.'),
            D('capitaine', 'neutre', 'Personne d\'autre ne l\'a vue. Le chevalier qui l\'a trouvée croit que c\'est un bijou de Reyon. Je le laisserai croire.'),
            D('capitaine', 'mefiance', 'Mais le jour où ce que vous ne pouvez pas me dire menace cette maison, demoiselle, je ne vous protégerai plus.'),
            P('Un pacte. Pas une amitié. Un pacte entre deux soldats qui savent compter.')
          ], [
            D('capitaine', 'colereFroide', 'Je suis venu voir si vous alliez mentir. Vous venez de me dire que vous avez quelque chose à cacher. C\'est pire.'),
            N('Il remet la douille dans sa bourse et sort sans saluer.'),
            P('Il ne me connaît pas assez. Il fallait qu\'il me doive quelque chose avant.', 'colere')
          ])
        ] }
      ])
    ], [
      SI(e => e.drapeaux.lotharFoudre || e.drapeaux.lotharParle, [
        D('capitaine', 'mefiance', 'Le petit Lothar raconte des histoires. Du tonnerre dans votre main. De la foudre sans orage.'),
        D('capitaine', 'mefiance', 'Le chapelain dit que c\'est le choc. Moi, je dis que les garçons de dix-sept ans ne mentent pas aussi bien.'),
        CHOIX([
          { t: '« Il a pris un coup sur la tête. Il a vu des éclairs. Il pleuvait. »', tag: 'Mensonge', effets: { soupcons: 3 }, suite: [
            A('neutre', 'Il a pris un coup sur la tête, capitaine. Il pleuvait, il y avait de l\'orage. Il a vu des éclairs.'),
            D('capitaine', 'neutre', 'Des éclairs. Bien sûr.'),
            P('Il note. Il note tout. Un jour, il fera l\'addition.')
          ] },
          { t: '« Demandez-lui combien d\'hommes il a vus tomber avant que le tonnerre arrive. »', tag: 'Retournement', effets: { soupcons: -2, rel: { capitaine: 1 } }, suite: [
            A('neutre', 'Demandez-lui combien d\'hommes sont tombés avant ce tonnerre, capitaine. Et qui les a fait tomber.'),
            D('capitaine', 'neutre', '…Le sénéchal. À la dague. Il l\'a dit aussi.'),
            A('neutre', 'Alors vous savez déjà ce qui compte.'),
            D('capitaine', 'neutre', 'Hm. Ce qui compte pour vous, demoiselle. Pas forcément pour moi.')
          ] }
        ])
      ], [
        D('capitaine', 'neutre', 'Je ne suis pas là pour vous interroger. Le Duc m\'a dit ce que vous avez fait. Je voulais… je voulais vous remercier. En soldat.'),
        N('Il pose son poing sur son cœur, et incline la tête.'),
        SI(e => e.drapeaux.duelGagne, [D('capitaine', 'rire', 'Et vous rappeler que vous me devez une revanche. Quand votre main ira mieux.')]),
        EFFETS({ rel: { capitaine: 1 } })
      ])
    ]),
    SORT('capitaine'),
    ALLER('c2_reponse')
  ]);
})();
