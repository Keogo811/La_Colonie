/* Chapitre III — scènes 9 à 11 : Lothar et l'agent, la douille, la Duchesse. */
(function () {
  const LC = window.LA_COLONIE;
  const { role } = LC.c3;
  const temoin = e => !!(e.drapeaux.lotharFoudre || e.drapeaux.lotharParle || (e.drapeaux.lotharAllie && (e.drapeaux.tirs || 0) > 0));
  const vivant = e => !!(e.drapeaux.lotharAllie || e.drapeaux.lotharVivant) && !e.drapeaux.lotharMort;

  LC.scene('c3_lothar', { acte: 12, lieu: 'couloir', nomLieu: 'Couloir de l\'aile des études, la nuit', garde: 'faible', nuit: true, presents: [] }, [
    SI(vivant, [
      N('La nuit. Dans le couloir, une torche sur trois. Un garde devant la porte de la salle d\'étude.'),
      ENTRE('lothar', 'neutre'),
      N('Lothar. Il a pris le poste de nuit de l\'aile des études. Il l\'a demandé, dit-on.'),
      D('lothar', 'neutre', 'Mademoiselle Stein.'),
      SI(e => e.drapeaux.lotharAllie, [
        D('lothar', 'inquiet', 'J\'ai vu de la lumière sous votre porte, cet après-midi. Une lumière qui bougeait. Comme un feu sans fumée.'),
        D('lothar', 'determination', 'Je n\'ai rien dit. Je ne dirai rien.'),
        D('lothar', 'inquiet', 'Mais le verrier… il m\'a payé à boire, deux soirs de suite. Il pose des questions. Sur vous. Sur la forêt.')
      ], [
        D('lothar', 'peur', 'Le verrier m\'a parlé, mademoiselle. Il m\'a demandé de lui raconter la forêt. Le tonnerre.'),
        D('lothar', 'peur', 'Je lui ai dit. Je croyais… il est de chez vous, non ? Il parle comme vous.'),
        P('Il a tout dit à un agent du Parti. Il croyait bien faire.', 'triste')
      ]),
      SORT('lothar'),
      ALLER('c3_lothar_agent')
    ]),
    SI(e => !vivant(e) && e.drapeaux.douilles === 'perdue' && !e.drapeaux.pacteCapitaine, [ALLER('c3_douille')]),
    SI(e => !vivant(e), [ALLER('c3_duchesse')])
  ]);

  LC.scene('c3_lothar_agent', { acte: 12, lieu: 'chambre', nomLieu: 'Chambre de la préceptrice, la nuit', garde: 'faible', nuit: true, presents: ['agent:froide'] }, [
    N('Le rideau est à moitié tiré. Le verrier n\'a pas eu besoin qu\'elle le fasse : il est déjà là, assis sur la chaise, quand elle rentre.'),
    D('agent', 'froide', 'Le garçon. Lothar.'),
    SI(temoin, [
      D('agent', 'froide', 'Il a vu le pistolet. Il l\'a raconté à un prêtre, à sa mère, et à moi, contre deux pichets de vin.'),
      SI(e => role(e) === 'allie', [D('agent', 'neutre', 'Je peux m\'en occuper. Une chute du chemin de ronde, un soir de pluie. Vous n\'aurez rien à faire, ni rien à savoir.')]),
      SI(e => role(e) === 'evaluateur', [D('agent', 'froide', 'Le règlement est clair, Stein. Un témoin d\'une arme de la Colonie est éliminé. Par vous, de préférence. Je noterai qui l\'a fait.')]),
      SI(e => role(e) === 'inquisiteur', [D('agent', 'severe', 'Vous avez laissé vivre un témoin. Vous l\'avez caché au Parti. Vous allez le régler cette semaine, ou je règle le garçon, et ensuite je règle votre cas.')]),
      P('Lothar. Dix-sept ans. Une mère à Rondepierre qui m\'a bénie.'),
      CHOIX([
        { t: 'Laisser le verrier s\'en occuper.', tag: 'Abandon', effets: { colonie: 4, traits: { empathie: -1 }, drapeaux: { lotharMort: true, lotharTueAgent: true } }, suite: [
          A('neutre', 'Faites.'),
          N('Le verrier hoche la tête. Il se lève. Il remet ses lunettes.'),
          N('Trois jours plus tard, on retrouve Lothar au pied du chemin de ronde nord, après une nuit de pluie. Le chapelain dit que les pierres étaient glissantes.'),
          P('Les pierres étaient glissantes.', 'triste'),
          SI(e => e.drapeaux.lotharHonore || e.drapeaux.lotharDette, [P('Sa mère m\'a bénie. Je n\'irai pas à l\'enterrement.')])
        ] },
        { t: 'S\'en charger elle-même.', tag: 'Devoir', effets: { colonie: 6, soupcons: 2, traits: { discipline: 1, empathie: -2 }, drapeaux: { lotharMort: true, lotharTue: true } }, suite: [
          A('neutre', 'Non. C\'est mon témoin. C\'est à moi de le régler.'),
          D('agent', 'neutre', 'Je noterai que vous l\'avez fait.'),
          N('La nuit suivante, elle monte au chemin de ronde. Lothar est de garde. Il la salue, le poing sur le cœur. Il sourit.'),
          ENTRE('lothar', 'joie'),
          D('lothar', 'joie', 'Mademoiselle. Vous ne dormez pas non plus ?'),
          N('Elle s\'approche. Elle regarde la vallée avec lui, un moment. Les lueurs des fermes. La lune.'),
          P('Il ne se doute de rien. Il me fait confiance. C\'est ce qui rend la chose possible.'),
          EFFET('coup'),
          N('Il ne crie pas. Il tombe dans le noir, de l\'autre côté du parapet.'),
          SORT('lothar'),
          P('Les pierres étaient glissantes. C\'est ce que dira le chapelain.', 'triste'),
          P('On m\'a appris à le faire. On ne m\'a pas appris à redescendre l\'escalier après.')
        ] },
        { t: 'L\'éloigner : obtenir du Duc qu\'il le mute à Rondepierre, près de sa mère.', tag: 'Ruse', verrou: e => e.rel.duc >= 3, raison: 'Il faudrait que le Duc vous fasse assez confiance pour vous accorder une faveur.', effets: e => role(e) === 'inquisiteur' ? { colonie: -6, rel: { duc: 1 }, drapeaux: { lotharEloigne: true, agentDefie: true } } : { colonie: -2, rel: { duc: 1 }, drapeaux: { lotharEloigne: true } }, suite: [
          A('neutre', 'Il ne parlera plus. Il ne sera plus là pour parler. Je m\'en occupe à ma façon.'),
          N('Le lendemain, elle demande audience au Duc. Le garçon a été blessé dans la forêt en la défendant, dit-elle. Sa mère est seule au couvent. Ce serait juste.'),
          N('Le Duc signe la mutation sans même relever la tête. Lothar part pour la garnison de Rondepierre le surlendemain.'),
          D('agent', 'mefiance', 'Rondepierre est à une demi-journée de cheval. Un garçon qui parle trop parle aussi à Rondepierre.'),
          A('neutre', 'À Rondepierre, il n\'y a que des sœurs et des paysans. Qu\'ils parlent de tonnerre. Ils parlent déjà de miracles.'),
          SI(e => role(e) === 'inquisiteur', [D('agent', 'severe', 'Je le noterai, Stein. Ce n\'était pas une suggestion.'), P('Il le notera. Et la note ira jusqu\'à mon père.', 'colere')])
        ] },
        { t: '« Il est à moi. Un garde qui me doit la vie vaut plus mort que vivant ? Faites le calcul. »', tag: 'Défi', effets: e => role(e) === 'allie' ? { colonie: 1, drapeaux: { lotharProtege: true } } : role(e) === 'evaluateur' ? { colonie: -4, drapeaux: { lotharProtege: true, agentDefie: true } } : { colonie: -10, famille: -6, drapeaux: { lotharProtege: true, agentDefie: true } }, suite: [
          A('neutre', 'Ce garçon me doit la vie. Il dort devant ma porte. Il ira au feu pour moi, et il croit que c\'est pour son Duc.'),
          A('neutre', 'Un témoin mort, c\'est une enquête. Un témoin qui m\'aime, c\'est un garde de plus. Faites le calcul.'),
          SI(e => role(e) === 'allie', [
            D('agent', 'neutre', '…Le calcul est juste. Il reste sous votre responsabilité.'),
            P('Il a cédé. Parce que le Gouverneur m\'aime bien, cette saison. Pas parce que j\'ai raison.')
          ]),
          SI(e => role(e) === 'evaluateur', [
            D('agent', 'froide', 'Le calcul est juste. Le règlement l\'est aussi. Je noterai que vous avez préféré votre calcul.'),
            P('Une ligne dans un rapport. Je peux vivre avec une ligne.')
          ]),
          SI(e => role(e) === 'inquisiteur', [
            D('agent', 'colereFroide', 'Vous n\'êtes pas en position de faire des calculs, Stein.'),
            D('agent', 'severe', 'Je vais écrire ce soir. La station de lavage a besoin de bras.'),
            P('Père.', 'colere'),
            P('J\'ai choisi le garçon contre mon père. Je ne savais pas que c\'était le choix. Si, je le savais.', 'triste')
          ])
        ] }
      ])
    ], [
      D('agent', 'neutre', 'Il vous doit la vie. Il dort devant votre porte. Il ne sait rien d\'important.'),
      D('agent', 'neutre', 'C\'est une ressource. Je veux qu\'il me rapporte ce qui se dit dans la salle des gardes. Le capitaine, les rondes, les chevaliers du sénéchal qui sont encore là.'),
      P('Lothar, informateur du Parti. Sans le savoir.'),
      CHOIX([
        { t: 'Accepter. Le recruter elle-même, en douceur.', tag: 'Manipulation', effets: { colonie: 5, drapeaux: { lotharRecrute: true } }, suite: [
          A('neutre', 'Je m\'en charge. Il me parle déjà. Il me parlera davantage.'),
          N('Le lendemain soir, elle s\'arrête devant lui dans le couloir. Elle lui demande des nouvelles de sa mère. Puis des nouvelles de la salle des gardes. Puis du capitaine.'),
          P('Il répond à tout. Il est heureux que je lui parle.'),
          P('Le manuel a un chapitre là-dessus. Je ne l\'ai pas relu. Je n\'en ai pas besoin.')
        ] },
        { t: 'Refuser. « Pas lui. »', tag: 'Protection', effets: e => role(e) === 'inquisiteur' ? { colonie: -6, drapeaux: { lotharProtege: true, agentDefie: true } } : { colonie: -2, drapeaux: { lotharProtege: true } }, suite: [
          A('neutre', 'Pas lui. Il est trop simple. Il se trahira au premier verre.'),
          D('agent', 'mefiance', 'Il ne s\'est pas trahi avec moi. Il ne savait rien.'),
          A('neutre', 'Justement. Laissez-le ne rien savoir.'),
          P('Je l\'ai sauvé une fois dans la forêt. Je le sauve une deuxième fois dans ma chambre. Je ne sais pas pourquoi je compte.')
        ] }
      ])
    ]),
    SORT('agent'),
    SI(e => e.drapeaux.douilles === 'perdue' && !e.drapeaux.pacteCapitaine, [ALLER('c3_douille')]),
    ALLER('c3_duchesse')
  ]);

  LC.scene('c3_douille', { acte: 12, lieu: 'couloir', nomLieu: 'Salle des gardes, la nuit', garde: 'forte', nuit: true, presents: [] }, [
    N('Le verrier lui a donné un ordre de plus, en partant : la douille. Celle que garde le capitaine.'),
    P('Un tube de laiton dans la bourse d\'un capitaine méfiant. Le seul objet de ce monde qui prouve que le mien existe.'),
    N('La salle des gardes, au pied de la tour nord. La porte est entrouverte. Le capitaine dort sur un banc, sa ceinture et sa bourse posées sur la table à côté de lui. Deux gardes jouent aux dés dans la pièce voisine.'),
    ENTRE('capitaine', 'fatigue'),
    CHOIX([
      { t: 'Entrer. Prendre la douille dans la bourse, la remplacer par un dé de laiton du verrier.', tag: 'Discrétion', effets: { soupcons: 1, drapeaux: { douilles: 'recuperee', douilleEchangee: true } }, suite: [
        N('Elle entre pieds nus. Trois pas. Le banc grince quand le capitaine se retourne dans son sommeil. Elle s\'immobilise.'),
        N('Il ne se réveille pas. Elle ouvre la bourse. Le tube de laiton. Elle le remplace par le petit dé de laiton que le verrier lui a donné, du même poids.'),
        P('Le capitaine croira qu\'il a mal regardé. Qu\'un bijou de Reyon ressemble à un dé à coudre.'),
        SORT('capitaine')
      ] },
      { t: 'Le réveiller. Lui parler franchement.', tag: 'Franchise', effets: e => e.rel.capitaine >= 3 ? { rel: { capitaine: 1 }, soupcons: -2, drapeaux: { pacteCapitaine: true } } : { soupcons: 8, rel: { capitaine: -1 }, drapeaux: { capitaineDoute: true } }, suite: [
        A('neutre', 'Capitaine.'),
        N('Il ouvre un œil. Il ne bouge pas. Sa main est déjà sur la poignée de sa dague.'),
        D('capitaine', 'mefiance', 'Demoiselle. Vous venez chercher votre dé à coudre ?'),
        SI(e => e.rel.capitaine >= 4, [
          A('neutre', 'Je viens vous demander de le jeter dans le puits. Il y a un homme, au château, qui tuera pour le récupérer. Pas moi.'),
          D('capitaine', 'surprise', '…Le verrier.'),
          A('neutre', 'Je n\'ai rien dit.'),
          N('Le capitaine se lève, prend la douille, sort dans la cour. Elle entend un petit bruit, très loin, au fond du puits.'),
          D('capitaine', 'neutre', 'Je n\'aime pas votre verrier, demoiselle. Je vous aime à peine plus. Mais vous êtes venue me le dire en face.')
        ], [
          A('neutre', 'Je viens vous demander de me le rendre.'),
          D('capitaine', 'colereFroide', 'Non.'),
          P('Il ne me doit rien. Il fallait qu\'il me doive quelque chose avant.', 'colere')
        ]),
        SORT('capitaine')
      ] },
      { t: 'Renoncer. Le verrier se débrouillera.', tag: 'Refus', effets: e => role(e) === 'inquisiteur' ? { colonie: -4 } : { colonie: -1 }, suite: [
        N('Elle recule dans l\'ombre du couloir. Elle remonte.'),
        P('Un tube de laiton. Le verrier exagère. Le capitaine ne sait pas ce que c\'est. Il ne saura jamais ce que c\'est.'),
        P('J\'espère.'),
        SORT('capitaine')
      ] }
    ], { minuteur: 12 }),
    ALLER('c3_duchesse')
  ]);

  LC.scene('c3_duchesse', { acte: 12, lieu: 'appartements', nomLieu: 'Chapelle du château', garde: 'forte', presents: ['duchesse:neutre'] }, [
    N('Un matin, la Duchesse la fait appeler. Pas dans ses appartements : dans la petite chapelle, où personne ne vient en semaine.'),
    N('Elle est seule. Elle n\'a pas de voile, pour une fois. Elle a l\'air plus jeune, et plus fatiguée.'),
    D('duchesse', 'neutre', 'Asseyez-vous, mademoiselle Stein. Je ne vais pas vous faire de procès. Je n\'ai pas de preuves, et mon mari vous aime bien.'),
    D('duchesse', 'mefiance', 'Je veux seulement comprendre.'),
    SI(e => e.drapeaux.motHambourg || e.drapeaux.hambourgMontre, [
      D('duchesse', 'mefiance', SI_TEXTE),
    ]),
    SI(e => !(e.drapeaux.motHambourg || e.drapeaux.hambourgMontre), [
      D('duchesse', 'mefiance', 'Ma fille parle dans son sommeil. Des listes. Des peuples, des chiffres. Elle a neuf ans, et elle rêve de taxonomie.')
    ]),
    D('duchesse', 'triste', 'Qui êtes-vous ?'),
    CHOIX([
      { t: '« Une enfant d\'une ville détruite, qui ne veut pas que ça arrive à la vôtre. »', tag: 'Demi-vérité', effets: { rel: { duchesse: 3 }, soupcons: -2, drapeaux: { confidenceDuchesse2: true } }, suite: [
        A('triste', 'Une enfant d\'une ville détruite, Altesse. Hambourg. Elle n\'existe plus.'),
        A('neutre', 'Je ne veux pas que ça arrive à la vôtre. Votre fille sera assez forte pour l\'empêcher. C\'est tout ce que je lui apprends.'),
        N('La Duchesse la regarde longtemps.'),
        D('duchesse', 'triste', 'Détruite. Par qui ?'),
        A('neutre', 'Par des gens qui avaient peur de nous.'),
        D('duchesse', 'inquiet', '…Et maintenant, c\'est vous qui faites peur.'),
        P('Elle a mis le doigt dessus. En une phrase. Elle est plus dangereuse que son mari.'),
        D('duchesse', 'neutre', 'Je vous crois. À moitié. C\'est déjà plus que ce que je pensais vous accorder ce matin.')
      ] },
      { t: '« Celle que votre mari a choisie. Le reste ne vous regarde pas. »', tag: 'Orgueil', effets: { rel: { duchesse: -3 }, soupcons: 4, drapeaux: { duchesseEnnemie: true } }, suite: [
        A('neutre', 'Celle que votre mari a choisie, Altesse. Le reste ne vous regarde pas.'),
        D('duchesse', 'colereFroide', 'Ma fille me regarde. Tout ce qui la touche me regarde.'),
        D('duchesse', 'colereFroide', 'J\'ai écrit à mon cousin. Il a des amis à Reyon, et Reyon a des espions dans vos montagnes. Je finirai par savoir.'),
        P('Reyon. Elle a appelé Reyon contre moi. Contre son propre mari, sans le savoir.'),
        P('Une ennemie. Et une ennemie qui écrit des lettres.')
      ] },
      { t: 'Ne rien dire. S\'agenouiller pour prier, à côté d\'elle.', tag: 'Silence', effets: { rel: { duchesse: 1 }, soupcons: 1 }, suite: [
        N('Adelheid ne répond pas. Elle s\'agenouille sur le prie-Dieu voisin, joint les mains, baisse la tête.'),
        N('La Duchesse la regarde faire, stupéfaite. Puis elle s\'agenouille aussi.'),
        P('Je ne prie pas. Je compte. Eins, zwei, drei.'),
        P('Mais elle, elle prie. Pour sa fille. Peut-être pour moi.'),
        D('duchesse', 'triste', '…Vous ne répondrez pas, n\'est-ce pas.'),
        A('neutre', 'Pas aujourd\'hui, Altesse.')
      ] }
    ]),
    SI(e => e.drapeaux.allieeDuchesse || e.drapeaux.confidenceDuchesse2, [
      D('duchesse', 'neutre', 'Une dernière chose. Mon mari veut faire passer un examen à Alexandra. Devant des lettrés. C\'est votre idée ?'),
      A('neutre', 'Oui.'),
      D('duchesse', 'inquiet', 'Si elle échoue devant toute la cour, elle ne vous le pardonnera jamais. Et moi non plus.')
    ]),
    ALLER('c3_reprise')
  ]);

  // texte de la Duchesse sur le mot entendu, selon ce qu'elle sait
  function SI_TEXTE(e) {
    return e.drapeaux.hambourgMontre
      ? 'Ma fille m\'a parlé d\'une ville cassée, sur votre mur. La ville où vous êtes née. Et le chirurgien vous a entendue dire « Hamb… » sous le pavot.'
      : 'Sous le pavot, le chirurgien vous a entendue dire « Hamb… ». J\'ai demandé aux marchands, aux prêtres, à mon cousin. Personne ne connaît ce mot.';
  }
})();
