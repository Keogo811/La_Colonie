/* Chapitre II — scènes 10 à 16 : le guet-apens, le combat, la pluie, la découverte. */
(function () {
  const LC = window.LA_COLONIE;
  const tirer = (n = 1) => e => ({ drapeaux: { tirs: (e.drapeaux.tirs || 0) + n } });
  const ECHEC_MORTE = ['Morte dans la forêt', [
    'Le fer entre sous les côtes. Elle ne sent pas la douleur, seulement le froid qui monte.',
    'Elle tombe sur le dos. Au-dessus d\'elle, les branches noires, et la pluie qui commence.',
    'Au château, une enfant attend devant une porte. Personne ne viendra lui dire pourquoi.',
    'Le lendemain, Reyon trouvera une préceptrice étrangère parmi les morts, et une histoire toute prête pour l\'expliquer.']];

  LC.scene('c2_clairiere_seule', { acte: 8, lieu: 'camp-nuit', garde: 'faible', presents: [] }, [
    EFFETS({ drapeaux: { seule: true } }),
    ALLER('c2_clairiere')
  ]);

  LC.scene('c2_clairiere', { nuit: true, acte: 9, titre: 'Sang et opportunités', lieu: 'clairiere-nuit', nomLieu: 'La forêt, la nuit', garde: 'faible', presents: [] }, [
    SI(e => !e.drapeaux.seule, [
      N('Le sénéchal réfléchit un instant, pèse ses options.'),
      V('Le sénéchal', 'Soit. Suivez-moi.'),
      N('Ils s\'enfoncent dans la forêt, sans torche. Le sénéchal devant. Elle au milieu. Les deux gardes derrière, Lothar et le vieux sergent.')
    ], [
      N('Ils s\'enfoncent dans la forêt, sans torche. Le sénéchal devant, elle derrière. Personne d\'autre.')
    ]),
    N('Plusieurs minutes dans l\'obscurité. Les bruits du camp s\'éteignent derrière eux. Les branches griffent les manches.'),
    P('Il marche vite, sans hésiter. Il connaît ce chemin. Il l\'a fait cet après-midi, ou hier.'),
    P('Quelque chose va arriver. Respire. Compte tes pas. Garde la main droite libre.'),
    N('Ils s\'arrêtent dans une petite clairière.'),
    SI(e => !e.drapeaux.seule, [
      N('D\'un coup, ils surgissent.'),
      EFFET('decoupe'),
      N('Une hache s\'abat sur le crâne du vieux sergent avec une violence inouïe. Le choc résonne comme un marteau sur une enclume. Il s\'effondre sans un cri.'),
      N('Lothar est maîtrisé avant d\'avoir pu dégainer. Des mains plaquent un linge sur sa bouche, d\'autres lui tordent les bras.'),
      ENTRE('lothar', 'peur')
    ], [
      N('D\'un coup, ils surgissent des arbres. Trois hommes. Une hache, une épée, une arbalète déchargée qu\'on tient comme une massue.')
    ]),
    ENTRE('hache', 'neutre'), ENTRE('brigand', 'neutre'), ENTRE('brigand2', 'neutre'),
    ENTRE('senechal', 'sourireCruel'),
    N('Le sénéchal s\'approche, indemne. Toujours impassible.'),
    P('Je m\'y attendais. Mais avec plus de finesse.'),
    P('Le sénéchal et trois brigands. Quatre menaces. Pas d\'autres : trop risqué, si près des chevaliers. Ce n\'est pas un assaut, c\'est une infiltration.'),
    SI(e => e.drapeaux.fraudeExposee, [P('Je suis la cible. Toujours rancunier depuis l\'inspection des comptes, monsieur le sénéchal ?')]),
    SI(e => e.drapeaux.senechalProvoque, [
      D('senechal', 'colere', 'Mes bottes, demoiselle. Tu te souviens ? Devant le Duc, devant mes hommes.'),
      D('senechal', 'colere', 'J\'avais un marché à te proposer. Je n\'en ai plus envie.'),
      D('senechal', 'sourireCruel', 'Tuez-la.'),
      P('Je l\'ai acculé à Malvau. Un homme acculé ne négocie plus. Je le savais.', 'colere'),
      EFFETS({ drapeaux: { sansParole: true } }),
      ALLER('c2_combat_surprise')
    ]),
    D('senechal', 'mepris', 'Étrangère, si tu veux vivre, tu vas m\'obéir.'),
    SI(e => !e.drapeaux.seule, [D('senechal', 'sourireCruel', 'Tu ne veux pas finir comme ton garde ?')]),
    P('Je ne vais donc pas mourir dans ces bois. Bien. Écoutons.'),
    A('neutre', 'J\'écoute, sénéchal.'),
    N('Sa voix est stoïque. Le sénéchal serre les mâchoires : il attendait de la peur.'),
    D('senechal', 'mepris', 'J\'ai une cible. Et ce n\'est pas toi. Toi, tu n\'es rien. Ma cible, c\'est le Duc.'),
    D('senechal', 'colere', 'J\'étais censé l\'accompagner dans la forêt et le poignarder par derrière. Mes camarades « brigands » auraient surgi des arbres au même moment. Mais il se méfie de moi.'),
    SI(e => e.drapeaux.murmureBottes || e.drapeaux.senechalVuMurmure, [D('senechal', 'colere', 'Grâce à toi, je crois. Je t\'ai vue lui parler à l\'oreille, à Malvau.')]),
    D('senechal', 'sourireCruel', 'Toi, en revanche, stupide préceptrice, tu es toujours derrière son dos. Tu es parfaite.'),
    P('Un assassinat ciblé. Et je suis l\'arme jetable.'),
    A('neutre', 'Quand bien même je réussirais, je mourrais juste après, sous les épées de ses chevaliers.'),
    D('senechal', 'neutre', 'Ne t\'inquiète pas. Plusieurs de ses chevaliers sont avec nous. Dans la mêlée, tu ne survivras que si tu obéis.'),
    SI(e => e.drapeaux.observeSenechal, [P('Les trois chevaliers qui détournaient les yeux, à Malvau.')]),
    CHOIX([
      { t: '« Je serai la tueuse du Duc. Poursuivie dans toutes les principautés. Qu\'avez-vous d\'autre ? »', tag: 'Faire parler', effets: { colonie: 4, drapeaux: { complotConfirme: true, nomGeneral: true } }, suite: [
        A('neutre', 'Entre mourir maintenant et mourir demain, ça ne change rien. Je serai la tueuse du Duc, poursuivie dans toutes les principautés.'),
        P('Qu\'il jette ses cartes, le pourceau. Il en cache d\'autres.'),
        D('senechal', 'colere', 'Que tu es pénible, femme ! Le… le roi de Reyon sera là demain midi. Son général, Montclair, a une armée à deux heures d\'ici. Il te couvrira. Rassurée, maintenant ?!'),
        P('Enfin. Un complot confirmé. Reyon. Montclair. Demain midi.'),
        P('Et croit-il vraiment que je suis assez stupide pour croire à sa promesse ?')
      ] },
      { t: 'Faire semblant de céder tout de suite.', tag: 'Soumission feinte', effets: {}, suite: [] },
      { t: '« Le folio trente-sept de Herrel, messire. Vos amis savent-ils que vous volez même vos complices ? »', tag: 'Chantage', si: e => e.drapeaux.levierSenechal || e.drapeaux.fraudeExposee, effets: { drapeaux: { discorde: true } }, suite: [
        A('neutre', 'Avant de vous obéir, messire, une question pour vos amis.'),
        A('neutre', 'Combien vous a-t-il promis ? Parce qu\'à Herrel, il prenait six setiers aux paysans et en déclarait trois. Le folio trente-sept. Vos parts seront comptées de la même façon.'),
        N('Le brigand en cuirasse tourne la tête vers le sénéchal.'),
        D('brigand2', 'mefiance', '…C\'est vrai, ça ?'),
        D('senechal', 'colere', 'Elle ment ! Tais-toi, chienne !'),
        N('Mais l\'homme en cuirasse a reculé d\'un pas. Il regarde le chemin du retour, et plus le sénéchal.'),
        P('Un homme payé ne meurt pas pour celui qui le paie mal. Il en reste deux.'),
        SORT('brigand2')
      ] },
      { t: 'Accepter. Vraiment. Il a raison : elle n\'a pas le choix.', tag: 'Abandon', effets: {}, aller: 'c2_trahison' }
    ]),
    A('facade', 'Oh. Je vois. Je comprends, sénéchal. Je n\'ai pas vraiment le choix… Je vous suis soumise. J\'obéis.'),
    N('Elle s\'incline. Profondément. La tête basse, les mains cachées sous la cape.'),
    D('senechal', 'rireMoqueur', 'Ah !'),
    N('Satisfait, moqueur, il s\'approche pour admirer de près l\'humiliation de l\'étrangère.'),
    N('Un pas. Deux pas. Assez près pour sentir son haleine de vin.'),
    EFFET('decoupe:senechal'),
    N('D\'un geste bref, sans spectacle, sous la cape, la dague lui tranche la gorge.'),
    N('Il met plusieurs secondes à comprendre. Puis il tombe.'),
    SORT('senechal'),
    N('Les brigands, qui ne voyaient que son dos, ne comprennent qu\'à la chute du traître.'),
    EFFETS({ drapeaux: { senechalMort: true } }),
    SI(e => e.drapeaux.pistoletPris, [ALLER('c2_combat_pistolet')], [ALLER('c2_combat_dague')])
  ]);

  /* ----- le sénéchal provoqué n'a rien proposé : l'attaque vient tout de suite ----- */
  LC.scene('c2_combat_surprise', { nuit: true, acte: 9, lieu: 'clairiere-nuit', nomLieu: 'La forêt, la nuit', garde: 'faible', presents: ['senechal:colere', 'hache', 'brigand', 'brigand2'] }, [
    N('L\'homme à la hache lève son arme. Il est à trois pas.'),
    CHOIX([
      { t: 'Tirer sur le sénéchal. Le chef d\'abord.', tag: 'Tir', si: e => e.drapeaux.pistoletPris, effets: e => ({ drapeaux: { tirs: (e.drapeaux.tirs || 0) + 1, senechalMort: true, blessure: 'grave' } }), suite: [
        EFFET('mort-balle'),
        N('La détonation déchire la forêt. Le sénéchal tombe à la renverse, un trou noir au milieu du front.'),
        SORT('senechal'),
        EFFET('coup'),
        N('Mais la hache est déjà là. Elle lève le bras gauche par réflexe. Le fer glisse le long de son avant-bras et lui ouvre la main.'),
        P('Pas de douleur. Pas encore. Juste le chaud qui coule.'),
        ALLER('c2_combat_pistolet')
      ] },
      { t: 'Esquiver la hache et égorger le sénéchal au passage.', tag: 'Dague', effets: { drapeaux: { senechalMort: true } }, suite: [
        N('Elle plonge sous la hache. Le fer siffle au-dessus de sa tête et mord le tronc derrière elle.'),
        EFFET('decoupe:senechal'),
        N('Deux pas. Le sénéchal recule, trop tard. La dague trouve sa gorge.'),
        SORT('senechal'),
        SI(e => e.drapeaux.pistoletPris, [ALLER('c2_combat_pistolet')], [ALLER('c2_combat_dague')])
      ] },
      { t: 'Fuir dans le noir. Quatre contre une.', tag: 'Fuite', effets: { soupcons: 6, drapeaux: { fuite: true, senechalVivant: true } }, aller: 'c2_fuite' }
    ], { minuteur: 7 })
  ]);

  /* ----- combat avec le pistolet ----- */
  LC.scene('c2_combat_pistolet', { nuit: true, acte: 9, lieu: 'clairiere-nuit', nomLieu: 'La forêt, la nuit', garde: 'faible', presents: [] }, [
    SI(e => !e.drapeaux.seule && !e.drapeaux.lotharMort, [ENTRE('lothar', 'peur')]),
    ENTRE('hache', 'colere'), ENTRE('brigand', 'colere'),
    SI(e => !e.drapeaux.discorde, [ENTRE('brigand2', 'colere')]),
    N('Elle sort le pistolet de sous la cape.'),
    SI(e => e.drapeaux.discorde,
      [P('Deux. La hache, à gauche, visage découvert. Celui de droite tient Lothar, ou une arbalète. Le troisième est parti.')],
      [P('Trois. La hache, à gauche, visage découvert. La cuirasse, au centre. Celui qui tient Lothar, à droite.')]),
    CHOIX([
      { t: 'La hache, au visage.', tag: 'Tir', effets: tirer(1), suite: [
        EFFET('mort-balle'),
        N('Le coup part. Pleine tête. L\'homme à la hache s\'écroule sans un bruit, comme un sac qu\'on lâche.'),
        SORT('hache'),
        EFFETS({ drapeaux: { hacheMorte: true } })
      ] },
      { t: 'La cuirasse, en pleine poitrine. La cible la plus large.', tag: 'Tir', si: e => !e.drapeaux.discorde, effets: tirer(2), suite: [
        EFFET('tir'),
        N('Le coup part. La balle frappe la plaque bombée… et ricoche dans les fougères avec un sifflement de guêpe.'),
        P('La plaque. Je le savais. Je l\'avais vu ce matin.', 'surprise'),
        EFFET('tir'),
        N('Elle tire encore. Trop tard. L\'homme est sur elle, et la hache arrive de l\'autre côté.'),
        EFFET('decoupe'),
        ECHEC(ECHEC_MORTE[0], ECHEC_MORTE[1])
      ] },
      { t: '« Lothar, à terre ! » Tirer sur celui qui le tient.', tag: 'Tir', si: e => !e.drapeaux.seule, effets: e => ({ drapeaux: { tirs: (e.drapeaux.tirs || 0) + 1, lotharLibre: true } }), suite: [
        A('colere', 'À TERRE !'),
        N('Le garçon se laisse tomber de tout son poids. Le brigand qui le tenait reste debout, une seconde, à découvert.'),
        EFFET('mort-balle'),
        N('Une seconde suffit.'),
        SORT('brigand'),
        EFFETS({ drapeaux: { brigandMort: true } })
      ] }
    ], { minuteur: 8 }),
    SI(e => !e.drapeaux.hacheMorte, [
      N('L\'homme à la hache charge, en hurlant.'),
      CHOIX([
        { t: 'Parer avec le bras gauche. Planter la dague de la main droite.', tag: 'Corps à corps', effets: { drapeaux: { blessure: 'mutilee', hacheMorte: true } }, suite: [
          N('Elle est percutée de plein fouet par sa masse. Elle dévie le fer sur le côté, mais il lui tranche sévèrement la main gauche.'),
          EFFET('decoupe:hache'),
          N('Tous deux à terre. Toujours plus rapide, elle plante la dague dans sa carotide, de la main droite.'),
          SORT('hache')
        ] },
        { t: 'Reculer. Tirer encore, au visage.', tag: 'Tir', effets: e => ({ drapeaux: { tirs: (e.drapeaux.tirs || 0) + 2, hacheMorte: true } }), suite: [
          N('Elle recule de deux pas, trébuche sur une racine, se rattrape. Le bras tendu.'),
          EFFET('mort-balle'),
          N('Le premier coup rate. Le deuxième, non.'),
          SORT('hache'),
          P('Cinq coups de tonnerre dans une forêt silencieuse. Tout le camp est réveillé.')
        ] }
      ], { minuteur: 6 })
    ]),
    SI(e => !e.drapeaux.discorde && !e.drapeaux.cuirasseMorte, [
      N('Reste l\'homme en cuirasse. Il a hésité en voyant tomber les autres. Il n\'hésite plus.'),
      CHOIX([
        { t: 'Viser la gorge, au-dessus du gorgerin. Deux fois.', tag: 'Tir', effets: e => ({ drapeaux: { tirs: (e.drapeaux.tirs || 0) + 2, cuirasseMorte: true, blessure: e.drapeaux.blessure || 'legere' } }), suite: [
          EFFET('tir'),
          N('La première balle ricoche sur la cuirasse. La deuxième entre sous le menton, sans assez de force pour le tuer net.'),
          N('Il s\'écroule de douleur, la main sur la gorge.'),
          N('Elle marche vers lui. Elle l\'achève. Sans scrupule.'), EFFET('mort'),
          SORT('brigand2'),
          P('Mon neuf millimètres traverse une fois sur deux, selon l\'angle. Trop hasardeux. Il faudra un calibre supérieur pour la Colonie.'),
          EFFETS({ drapeaux: { calibreNote: true } })
        ] },
        { t: 'Le laisser venir. Les aisselles, à la dague.', tag: 'Dague', effets: e => ({ drapeaux: { cuirasseMorte: true, blessure: e.drapeaux.blessure === 'mutilee' ? 'mutilee' : 'grave' } }), suite: [
          N('Elle le laisse venir. Il frappe de haut, comme tous les hommes en armure. Le bras se lève, l\'aisselle s\'ouvre.'),
          EFFET('coup'),
          N('La dague entre sous le bras, jusqu\'à la garde. Mais l\'épée a eu le temps de descendre. Elle mord l\'épaule, la main.'),
          SORT('brigand2')
        ] }
      ], { minuteur: 7 })
    ]),
    SI(e => !e.drapeaux.brigandMort, [
      N(e => e.drapeaux.seule ? 'Le dernier, celui à l\'arbalète, a vu tomber les autres. Il court vers les arbres.' : 'Celui qui tenait Lothar a lâché le garçon. Il court vers les arbres.'),
      CHOIX([
        { t: 'Le laisser fuir.', tag: 'Économie', effets: { drapeaux: { brigandEnfui: true } }, suite: [N('Il disparaît dans le noir. Quelqu\'un, quelque part, saura qu\'une étrangère a tué le sénéchal avec le tonnerre.'), EFFETS({ soupcons: 6 })] },
        { t: 'Tirer dans le dos.', tag: 'Tir', effets: tirer(1), suite: [EFFET('mort-balle'), N('Il tombe face contre terre, à la lisière.'), SORT('brigand')] }
      ], { minuteur: 5 })
    ]),
    ALLER('c2_pluie')
  ]);

  /* ----- combat à la dague seule ----- */
  LC.scene('c2_combat_dague', { nuit: true, acte: 9, lieu: 'clairiere-nuit', nomLieu: 'La forêt, la nuit', garde: 'faible', presents: [] }, [
    SI(e => !e.drapeaux.seule, [ENTRE('lothar', 'peur')]),
    ENTRE('hache', 'colere'), ENTRE('brigand', 'colere'),
    SI(e => !e.drapeaux.discorde, [ENTRE('brigand2', 'colere')]),
    P('Une dague. Et eux, une hache et des épées.'),
    P('Le noir est de mon côté. Eux ne voient que des ombres. Moi, je les ai comptés.'),
    CHOIX([
      { t: 'Libérer Lothar : trancher la main qui le tient.', tag: 'Alliance', si: e => !e.drapeaux.seule, effets: { drapeaux: { lotharLibre: true, brigandMort: true } }, suite: [
        N('Elle bondit sur l\'homme qui tient le garçon. La lame passe sur son poignet, puis sous son menton.'),
        EFFET('decoupe:brigand'),
        SORT('brigand'),
        A('colere', 'Ton épée, Lothar !'),
        N('Le garçon arrache l\'épée du mort. Il tremble de la tête aux pieds. Il se met en garde quand même.'),
        ENTRE('lothar', 'colere'),
        CHOIX([
          { t: 'À deux contre la hache.', tag: 'Ensemble', effets: { drapeaux: { blessure: 'grave', hacheMorte: true, lotharBlesse: true } }, suite: [
            N('La hache s\'abat sur Lothar. Il pare, mal, et le fer lui fend l\'épaule. Mais l\'homme est découvert, une seconde.'),
            EFFET('coup'),
            N('Une seconde suffit. La dague entre sous l\'oreille.'),
            SORT('hache'),
            SI(e => !e.drapeaux.discorde, [
              N('L\'homme en cuirasse frappe de côté. Elle lève la main gauche par réflexe. Le tranchant l\'ouvre de la paume au poignet.'),
              EFFET('sang'),
              N('Lothar, à genoux, lui plante son épée dans la cuisse. L\'homme tombe. Elle l\'achève à la jointure du casque.'), EFFET('mort'),
              SORT('brigand2')
            ])
          ] },
          { t: '« Cours au camp ! Ramène les chevaliers ! » La fuite ensemble.', tag: 'Repli', effets: { soupcons: 2, drapeaux: { fuite: true, blessure: 'legere' } }, suite: [
            A('colere', 'Au camp ! Cours !'),
            N('Ils fuient tous les deux dans le noir. Les branches leur fouettent le visage. Derrière eux, des jurons, puis plus rien : les brigands ne les suivent pas.'),
            P('Ils fuient aussi. Sans le sénéchal, ils n\'ont plus personne pour les payer.'),
            SORT('lothar'),
            ALLER('c2_fuite')
          ] }
        ], { minuteur: 7 })
      ] },
      { t: 'L\'homme en cuirasse d\'abord. Sous le bras, là où l\'armure s\'ouvre.', tag: 'Lucidité', si: e => !e.drapeaux.discorde, effets: { drapeaux: { blessure: 'mutilee' } }, suite: [
        N('Elle va droit sur le plus dangereux. Il lève son épée, haut, comme tous les hommes en armure.'),
        EFFET('coup'),
        N('La dague entre sous l\'aisselle. Il s\'effondre.'),
        SORT('brigand2'),
        N('Mais la hache. La hache arrive de côté. Elle la dévie avec le bras gauche et le fer lui tranche la main.'),
        EFFET('sang'),
        N('Elle roule, se relève, plante la dague dans la gorge de l\'homme à la hache.'), EFFET('mort'),
        SORT('hache'),
        SI(e => !e.drapeaux.seule, [
          N('Le dernier, celui qui tenait Lothar, n\'a pas lâché le garçon. Il lui tranche la gorge et s\'enfuit dans le noir.'),
          SORT('lothar'),
          EFFETS({ drapeaux: { lotharMort: true, brigandEnfui: true } }),
          P('Lothar.', 'triste'),
          P('Il avait une mère à Rondepierre.')
        ], [
          N('Le dernier s\'enfuit dans le noir.'),
          EFFETS({ drapeaux: { brigandEnfui: true } })
        ])
      ] },
      { t: 'Les affronter tous ensemble. Elle est plus rapide qu\'eux.', tag: 'Orgueil', effets: {}, suite: [
        N('Elle attaque. Elle est plus rapide qu\'eux, c\'est vrai. Elle en blesse un, en fait reculer un autre.'),
        N('Mais ils sont trois, et ils ont de l\'acier sur le corps. Elle, une robe.'),
        EFFET('decoupe'),
        ECHEC(ECHEC_MORTE[0], ECHEC_MORTE[1])
      ] },
      { t: 'Fuir dans le noir. Seule.', tag: 'Fuite', effets: { soupcons: 3, drapeaux: { fuite: true, blessure: 'legere' } }, suite: [
        SI(e => !e.drapeaux.seule, [
          N('Elle disparaît entre les arbres. Derrière elle, un cri étouffé. Celui de Lothar.'),
          EFFETS({ drapeaux: { lotharMort: true } }),
          P('Il avait une mère à Rondepierre. Je le savais.', 'triste')
        ], [
          N('Elle disparaît entre les arbres. Les branches lui ouvrent la joue et les mains.')
        ]),
        ALLER('c2_fuite')
      ] }
    ], { minuteur: 9 }),
    ALLER('c2_pluie')
  ]);

  /* ----- la vraie trahison : elle obéit ----- */
  LC.scene('c2_trahison', { nuit: true, acte: 9, lieu: 'clairiere-nuit', nomLieu: 'La forêt, la nuit', garde: 'faible', presents: ['senechal:sourireCruel'] }, [
    A('neutre', 'J\'accepte.'),
    D('senechal', 'rireMoqueur', 'Voilà une femme raisonnable.'),
    SI(e => !e.drapeaux.seule, [
      D('senechal', 'neutre', 'Le garde a tout entendu.'),
      N('Un geste. Le brigand qui tient Lothar lui tranche la gorge. Le garçon s\'affaisse dans les fougères, les yeux ouverts.'),
      EFFET('decoupe:lothar'),
      EFFETS({ drapeaux: { lotharMort: true } }),
      P('Il avait une mère à Rondepierre.', 'triste')
    ]),
    D('senechal', 'neutre', 'Demain, à l\'aube, tu restes derrière lui. Quand je lèverai la main, tu frappes.'),
    N('Ils la ramènent au camp par un autre chemin. Elle se recouche. Elle ne dort pas.'),
    P('Le roi de Reyon expiera mon crime, a-t-il dit. Pourquoi un roi protégerait-il l\'étrangère qui a tué son vassal ?'),
    P('Il ne me protégera pas. Il me pendra sur la place de Vermillon pour montrer qu\'il venge le Duc. Et il héritera du duché proprement.'),
    P('Il reste quelques heures avant l\'aube.'),
    CHOIX([
      { t: 'Aller réveiller le Duc. Tout lui dire.', tag: 'Revirement', effets: { rel: { duc: 2 }, soupcons: 6, drapeaux: { revirement: true } }, aller: 'c2_revirement' },
      { t: 'Obéir. Frapper le Duc à l\'aube, comme convenu.', tag: 'Obéissance', effets: {}, suite: [
        N('À l\'aube, le Duc enfourche son cheval. Elle est derrière lui, comme chaque jour.'),
        N('Le sénéchal lève la main.'),
        N('La dague entre entre deux plaques, sous l\'omoplate. Le Duc ne crie pas. Il se retourne à moitié, et il la regarde.'),
        ECHEC('Le couteau dans le dos', [
          '« La sorcière a tué Monseigneur ! » crie le sénéchal avant même que le corps ait touché le sol.',
          'Les chevaliers qui étaient du complot sont les premiers à tirer l\'épée. Contre elle. Il ne faut pas de témoin.',
          'À midi, le général de Reyon entre dans Malvau en libérateur. On lui présente la tête de l\'étrangère.',
          'Au château, une enfant de neuf ans apprend en même temps la mort de son père et le nom de celle qui l\'a tué.'
        ])
      ] }
    ])
  ]);

  LC.scene('c2_revirement', { acte: 9, lieu: 'tente-duc', nomLieu: 'La tente du Duc, avant l\'aube', garde: 'forte', presents: ['duc_armure:surprise'] }, [
    N('Le garde devant la tente du Duc la laisse passer quand elle prononce le mot « sénéchal ».'),
    A('neutre', 'Le sénéchal m\'a demandé de vous tuer à l\'aube, Monseigneur. J\'ai accepté, pour rester en vie.'),
    D('duc_armure', 'surprise', '…'),
    A('neutre', 'Trois de vos chevaliers sont avec lui. Et Reyon sera ici à midi.'),
    D('duc_armure', 'colereFroide', 'Pourquoi me le dire ?'),
    A('neutre', 'Parce que je préfère vous devoir ma vie que la devoir au roi de Reyon.'),
    N('Le Duc la regarde longtemps. Puis il appelle le capitaine.'),
    N('À l\'aube, quand le sénéchal lève la main, ce sont les hommes du capitaine qui l\'entourent. Il tire son épée. Il n\'a pas le temps de s\'en servir.'),
    EFFET('coup'),
    EFFETS({ drapeaux: { senechalMort: true, lettreDuc: true, blessure: 'aucune' }, soupcons: -4 }),
    N('Sur son corps, le capitaine trouve une lettre au sceau du roi de Reyon. Il la remet au Duc sans l\'avoir lue.'),
    SI(e => e.drapeaux.lotharMort, [
      D('duc_armure', 'triste', 'Le garçon. Lothar. Vous auriez pu le sauver ?'),
      A('neutre', 'Non, Monseigneur.'),
      P('Si. En frappant tout de suite, dans la clairière.')
    ]),
    ALLER('c2_tente')
  ]);

  /* ----- la fuite vers le camp ----- */
  LC.scene('c2_fuite', { nuit: true, acte: 9, lieu: 'camp-nuit', nomLieu: 'Le camp', garde: 'forte', presents: [] }, [
    N('Elle débouche dans le camp en courant, les mains en sang, la robe déchirée.'),
    A('colere', 'Aux armes ! Dans la forêt ! Le sénéchal !'),
    EFFET('alarme'),
    N('En quelques instants, des torches partout. Le capitaine, l\'épée nue. Le Duc, sans armure, une lame à la main.'),
    ENTRE('capitaine', 'colere'), ENTRE('duc_armure', 'colere'),
    N(e => e.drapeaux.seule ? 'Les chevaliers fouillent la clairière. Ils y trouvent le sénéchal.' : 'Les chevaliers fouillent la clairière. Ils trouvent les corps. Le vieux sergent, la tête fendue. Le sénéchal.'),
    SI(e => e.drapeaux.senechalVivant, [
      N('Le sénéchal, vivant, qui crie aux chevaliers qu\'on l\'a attaqué, que l\'étrangère a attiré les gardes dans un piège.'),
      D('capitaine', 'mefiance', 'Et pourquoi êtes-vous ici, messire, à une demi-lieue du camp, en pleine nuit ?'),
      N('Il n\'a pas de réponse. Le capitaine le fait fouiller.'),
      EFFETS({ drapeaux: { senechalPrisonnier: true } })
    ]),
    N('Sur le sénéchal, le capitaine trouve une lettre au sceau du roi de Reyon. Il la porte au Duc sans l\'ouvrir.'),
    EFFETS({ drapeaux: { lettreDuc: true } }),
    D('duc_armure', 'colereFroide', '…Le transfert du duché de Vermillon au sénéchal. Par la grâce du roi.'),
    N('Le Duc replie la lettre. Il la glisse dans son pourpoint. Il ne la montre à personne.'),
    D('duc_armure', 'neutre', 'Personne ne parle de cette lettre. Personne.'),
    P('Le levier est dans sa poche, pas dans la mienne. Le QG ne me le pardonnera pas.'),
    EFFETS({ colonie: -5, rel: { duc: 1 } }),
    SI(e => e.drapeaux.lotharMort && !e.drapeaux.seule, [N('Ils trouvent aussi Lothar, dans les fougères.')]),
    SI(e => e.drapeaux.senechalPrisonnier, [
      N('Avant l\'aube, le sénéchal « tente de s\'enfuir ». Les chevaliers qui le gardaient ne l\'ont pas raté.'),
      P('Les trois chevaliers. Ils l\'ont tué pour qu\'il ne parle pas d\'eux.'),
      EFFETS({ drapeaux: { senechalMort: true } })
    ]),
    SORT('capitaine'), SORT('duc_armure'),
    ALLER('c2_tente')
  ]);

  /* ----- elle a refusé de suivre le sénéchal ----- */
  LC.scene('c2_camp_attaque', { nuit: true, acte: 9, titre: 'Sang et opportunités', lieu: 'camp-nuit', nomLieu: 'Le camp, la nuit', garde: 'forte', presents: [] }, [
    A('neutre', 'Il fait nuit, messire. Ce qui doit se dire se dira devant le Duc, demain.'),
    V('Le sénéchal', '…Comme vous voudrez, demoiselle.'),
    N('Les pas s\'éloignent. Elle ne se recouche pas. Elle attend, la dague à la main, assise dans le noir.'),
    P('Il ne laissera pas passer la nuit. Je l\'ai éconduit devant deux témoins.'),
    N('Une heure. Deux. Puis la toile de la tente se fend d\'un coup de lame, derrière elle.'),
    EFFET('coup'),
    N('Un homme entre par la fente. Elle est déjà debout.'),
    ENTRE('brigand', 'colere'),
    CHOIX([
      { t: 'Frapper avant qu\'il se relève.', tag: 'Dague', effets: { drapeaux: { blessure: 'legere' } }, suite: [
        EFFET('sang'),
        N('La dague entre sous la clavicule. Il tombe sur elle de tout son poids. Elle se dégage, le bras entaillé.'),
        SORT('brigand')
      ] },
      { t: 'Crier. Les gardes sont à trois pas.', tag: 'Alerte', effets: { soupcons: -3, drapeaux: { blessure: 'aucune' } }, suite: [
        A('colere', 'GARDES !'),
        N('Le vieux sergent entre en même temps que la lame. Il prend le coup qui lui était destiné. Lothar abat le brigand.'),
        EFFET('decoupe'),
        SORT('brigand'),
        EFFETS({ drapeaux: { sergentMort: true } })
      ] }
    ], { minuteur: 6 }),
    EFFET('alarme'),
    N('Le camp s\'embrase de torches. Dans la forêt, des cris, des cliquetis. Les chevaliers du capitaine rattrapent deux hommes qui fuyaient.'),
    N('Le troisième fuyard porte une cape rouge. Quand le capitaine l\'arrête, il tire l\'épée.'),
    N('Il n\'a pas le temps de s\'en servir.'),
    EFFETS({ drapeaux: { senechalMort: true, lettreDuc: true, refusSenechal: true }, rel: { duc: 2, capitaine: 1 }, soupcons: -3, colonie: -4 }),
    N('Sur son corps, une lettre au sceau du roi de Reyon. Le capitaine la remet au Duc. Le Duc la lit, et la range dans son pourpoint.'),
    P('Le levier est dans sa poche, pas dans la mienne. Mais je suis vivante, et aucun tonnerre n\'a résonné cette nuit.'),
    ALLER('c2_tente')
  ]);

  /* ----- après le combat : la pluie ----- */
  LC.scene('c2_pluie', { nuit: true, acte: 9, lieu: 'clairiere-pluie', nomLieu: 'La clairière, sous la pluie', garde: 'faible', presents: [] }, [
    N('Les menaces sont éliminées.'),
    N('La pluie commence à tomber. Elle lave une partie du sang sur son visage.'),
    EFFET('eclair'),
    SI(e => e.drapeaux.blessure === 'mutilee', [
      N('Elle se relève sur une main. L\'autre se divise presque en deux morceaux. Les os, les tendons, visibles.'),
      SI(e => e.drapeaux.ruban, [
        N('Le ruban rose est toujours noué à son poignet. Elle le serre avec les dents, plus fort. Un garrot.'),
        P('Une enfant m\'a donné un ruban pour que j\'aie quelque chose d\'elle. Il me garde ma main.'),
        EFFETS({ drapeaux: { blessure: 'grave', rubanGarrot: true } })
      ], [
        P('Il faut serrer. Avec quoi ? La manche. Les dents.'),
        N('Elle arrache une bande de sa manche et serre, avec les dents, jusqu\'à ce que le sang ne coule plus qu\'au rythme du cœur.')
      ])
    ], [
      SI(e => e.drapeaux.blessure === 'grave', [N('Sa main gauche saigne abondamment. Profonde, mais entière.')], [N('Des entailles, partout. Rien de grave. Elle a eu de la chance, ou elle a été bonne.')])
    ]),
    SI(e => !e.drapeaux.seule && !e.drapeaux.lotharMort, [
      N('Lothar est à genoux dans les fougères, libre. Il la regarde.'),
      ENTRE('lothar', 'peur'),
      SI(e => (e.drapeaux.tirs || 0) > 0, [
        D('lothar', 'peur', 'Mademoiselle Stein… le… le tonnerre. Dans votre main. C\'était…'),
        D('lothar', 'peur', 'Merci. Merci ! Il faut prévenir le Du…'),
        P('Il a vu. Il a vu le feu sortir de ma main. Il a trop vu pour vivre.'),
        SI(e => e.drapeaux.lotharDette, [P('Il me doit sa mère. Il me doit sa vie, maintenant.')]),
        CHOIX([
          { t: 'Lui trancher la gorge. Un coup aussi bref qu\'une respiration.', tag: 'Nécessité', effets: e => ({ soupcons: -3, traits: {}, drapeaux: { lotharMort: true, lotharTue: true } }), suite: [
            EFFET('decoupe:lothar'),
            N('Elle ne dit rien. La dague passe sous son menton avant qu\'il ait fini sa phrase.'),
            N('Il meurt les yeux pleins de larmes.'),
            SORT('lothar'),
            SI(e => e.drapeaux.parleLothar, [
              P('Lothar de Malvau. Dix-sept ans. Une mère chez les sœurs de Rondepierre.', 'triste'),
              P('Je n\'aurais pas dû demander son nom.')
            ], [P('Il a trop vu.')])
          ] },
          { t: 'Lui faire jurer le silence. Sur sa vie, sur celle de sa mère.', tag: 'Serment', effets: e => e.drapeaux.lotharDette ? { soupcons: 1, drapeaux: { lotharAllie: true } } : { soupcons: 4, drapeaux: { lotharAllie: true, lotharFragile: true } }, suite: [
            N('Elle s\'accroupit devant lui. Elle prend son menton dans sa main valide, le force à la regarder.'),
            A('neutre', 'Tu n\'as rien vu. Il y a eu des éclairs. Les brigands se sont battus entre eux. Le sénéchal est mort dans la mêlée.'),
            A('neutre', 'Si tu dis autre chose, à qui que ce soit, je le saurai. Et je saurai où trouver ta mère.'),
            D('lothar', 'peur', '…Je… je jure.'),
            SI(e => e.drapeaux.lotharDette, [
              D('lothar', 'determination', 'Je jure, mademoiselle. Vous m\'avez rendu ma mère. Je ne dirai rien. Jamais.'),
              P('Il le pense. Ceux qui doivent quelque chose tiennent mieux leur parole que ceux qui ont peur.')
            ], [
              P('Il tremble. Il jure parce qu\'il a peur. La peur, ça s\'use.')
            ])
          ] },
          { t: '« C\'était la foudre, Lothar. Regarde le ciel. »', tag: 'Mensonge', effets: { soupcons: 8, drapeaux: { lotharVivant: true, lotharFoudre: true } }, suite: [
            EFFET('eclair'),
            A('neutre', 'C\'était la foudre, Lothar. Regarde le ciel. L\'orage était sur nous.'),
            N('Un éclair, justement, illumine la clairière. Le garçon regarde le ciel. Puis la main de la préceptrice.'),
            D('lothar', 'mefiance', '…Oui, mademoiselle. La foudre.'),
            P('Il ne me croit pas. Il le répétera au chapelain, en confession, ou à sa mère. Les secrets d\'un garçon de dix-sept ans durent une saison.'),
            P('Le prochain qui l\'entendra ne sera peut-être pas un prêtre.')
          ] },
          { t: 'Ne rien dire. L\'aider à se relever.', tag: 'Abandon', effets: { soupcons: 14, drapeaux: { lotharVivant: true, lotharParle: true } }, suite: [
            N('Elle lui tend sa main valide. Il la prend. Il la regarde comme on regarde un miracle, ou un démon.'),
            P('Il racontera. Bien sûr qu\'il racontera. Je n\'ai plus la force de faire autre chose.', 'fatigue')
          ] }
        ], { minuteur: 12 })
      ], [
        D('lothar', 'larmes', 'Mademoiselle Stein… vous… vous les avez tous…'),
        D('lothar', 'peur', 'Merci. Merci. Je dirai au Duc que vous m\'avez sauvé.'),
        P('Une dague. Rien qu\'une dague, dans le noir. Ce qu\'il a vu s\'explique.'),
        CHOIX([
          { t: 'Le laisser vivre. Il lui doit la vie.', tag: 'Clémence', effets: { traits: {}, soupcons: -2, drapeaux: { lotharAllie: true } }, suite: [
            A('neutre', 'Dis-lui ce que tu as vu. Rien de plus.'),
            P('Un garde qui me doit la vie, au château. Un témoin qui dira partout que la préceptrice s\'est battue pour un de ses hommes.')
          ] },
          { t: 'Le tuer quand même. Un témoin reste un témoin.', tag: 'Froideur', effets: { soupcons: 2, drapeaux: { lotharMort: true, lotharTue: true } }, suite: [
            EFFET('decoupe:lothar'),
            N('Elle lui tranche la gorge. Il meurt sans comprendre.'),
            SORT('lothar'),
            P('Il aurait raconté comment je me bats. Le capitaine aurait écouté.'),
            P('C\'est une raison. Ce n\'est pas la vraie. La vraie, c\'est qu\'on m\'a appris à ne pas laisser de témoins, et que je ne sais plus faire autrement.', 'triste')
          ] }
        ])
      ]),
      SORT('lothar')
    ]),
    SI(e => (e.drapeaux.tirs || 0) > 0, [
      P('Les chevaliers vont arriver. Les détonations les ont forcément alertés.'),
      P('Des trous ronds dans les corps. Des douilles de laiton dans la boue. Il faut effacer le tonnerre.'),
      CHOIX([
        { t: 'Mutiler les corps : une épée, une hache, pour couvrir les trous de balles.', tag: 'Méthode', effets: { soupcons: -4, drapeaux: { corpsMutiles: true } }, suite: [
          N('Elle prend l\'épée d\'un cadavre. Puis une hache. Puis une autre arme.'),
          N('Elle frappe les corps, encore et encore, là où les balles sont entrées.'),
          P('Si je couvre assez les corps de balafres, l\'impact des balles deviendra marginal au constat des blessures.'),
          P('Une boucherie. Exactement ce que des brigands laisseraient derrière eux.')
        ] },
        { t: 'Chercher les douilles dans la boue, à tâtons.', tag: 'Minutie', effets: e => (e.drapeaux.tirs || 0) <= 3 ? { soupcons: -3, drapeaux: { douilles: 'toutes' } } : { soupcons: 2, drapeaux: { douilles: 'perdue' } }, suite: [
          N('À genoux dans la boue, sous la pluie, elle cherche à tâtons. Le laiton est froid, glissant.'),
          SI(e => e.drapeaux.douilles === 'toutes', [
            P('Toutes. Je les ai comptées en tirant. Je les ai toutes.')
          ], [
            P('Il en manque une. J\'ai tiré trop de fois, je ne sais plus où elles sont tombées.', 'colere'),
            P('Quelqu\'un la trouvera. Un enfant du village, un chevalier qui fouille. Un objet que personne ici ne sait fabriquer.')
          ])
        ] },
        { t: 'Rien. Le temps manque.', tag: 'Fatalisme', effets: { soupcons: 7, drapeaux: { tracesTir: true } }, suite: [
          P('Pas le temps. Advienne que pourra.')
        ] }
      ], { minuteur: 10 })
    ]),
    SI(e => e.drapeaux.senechalMort && !e.drapeaux.lettreDuc, [
      N('Elle fouille le cadavre du sénéchal. La bourse. Le poignard. Et, contre sa poitrine, une lettre pliée en quatre.'),
      N('Le sceau du roi de Reyon.'),
      N('Elle la lit à la lueur d\'un éclair. Le transfert du duché de Vermillon au sénéchal, par la grâce du roi.'),
      P('Je vois. Tout est clair, maintenant.'),
      EFFETS({ drapeaux: { lettreLue: true, nomGeneral: true } }),
      CHOIX([
        { t: 'La cacher sur elle.', tag: 'Levier', effets: { colonie: 6, drapeaux: { lettreGardee: true } }, suite: [
          N('Elle la glisse dans sa lingerie.'),
          P('Un levier. Pour moi. Et surtout pour la Colonie.')
        ] },
        { t: 'La laisser sur le corps. Que le Duc la trouve.', tag: 'Calcul', effets: { rel: { duc: 1 }, colonie: -2, drapeaux: { lettreDuc: true } }, suite: [
          N('Elle replie la lettre et la remet exactement où elle l\'a trouvée.'),
          P('S\'il la trouve lui-même, il la croira. Si c\'est moi qui la lui donne, il se demandera pourquoi.')
        ] }
      ])
    ]),
    N('Les premières torches. Des pas lourds. Les chevaliers sont là, et le Duc avec eux.'),
    ALLER('c2_decouverte')
  ]);

  LC.scene('c2_decouverte', { nuit: true, acte: 9, lieu: 'clairiere-pluie', nomLieu: 'La clairière, sous la pluie', garde: 'forte', presents: ['duc_armure:colere', 'chevalier'] }, [
    N('Ils la découvrent seule, debout au milieu des cadavres ensanglantés.'),
    D('chevalier', 'surprise', 'Monseigneur ! C\'est le corps du sénéchal !'),
    N('Un chevalier pointe sa hallebarde vers elle.'),
    D('duc_armure', 'colereFroide', 'Je le vois. Ainsi que les gardes que j\'ai assignés à la préceptrice.'),
    SI(e => (e.drapeaux.tirs || 0) > 0, [D('duc_armure', 'colere', 'Mademoiselle Stein, que s\'est-il passé ici ? Nous avons entendu des coups de tonnerre. Et nous tombons sur ce spectacle ?!')],
      [D('duc_armure', 'colere', 'Mademoiselle Stein, que s\'est-il passé ici ?')]),
    CHOIX([
      { t: '« Le sénéchal a voulu me parler. Ils ont surgi. Mes gardes m\'ont défendue. Le sénéchal est mort dans la mêlée. »', tag: 'Mensonge', effets: e => ({ soupcons: (e.drapeaux.lotharVivant && !e.drapeaux.lotharAllie) ? 10 : (e.drapeaux.tracesTir ? 6 : 0) }), suite: [
        A('neutre', 'Le sénéchal a demandé à me voir. Les gardes ont refusé de me laisser seule, alors ils ont suivi. Et ils ont surgi.'),
        A('neutre', 'Mes gardes ont tenté de me défendre. Le sénéchal a péri dans la mêlée.'),
        SI(e => e.drapeaux.lotharVivant && !e.drapeaux.lotharAllie, [
          D('lothar', 'peur', 'C\'est… c\'est pas tout à fait…'),
          N('Le garçon se tait sous son regard. Mais le Duc l\'a entendu.'),
          D('duc_armure', 'mefiance', 'Pas tout à fait ?'),
          D('lothar', 'peur', '…Rien, Monseigneur. J\'ai pris un coup sur la tête.')
        ]),
        D('duc_armure', 'mefiance', 'Vous allez me faire croire que vous êtes aussi calme après…'),
        N('Il s\'arrête. Il réfléchit.'),
        D('duc_armure', 'neutre', '…Non. Rien. Pardonnez-moi.')
      ] },
      { t: '« Il voulait que je vous tue, Monseigneur. J\'ai refusé. »', tag: 'Demi-vérité', effets: { rel: { duc: 2 }, soupcons: 4, drapeaux: { veriteDuc: true } }, suite: [
        A('neutre', 'Le sénéchal voulait que je vous tue, Monseigneur. À l\'aube, par derrière. Il disait que plusieurs de vos chevaliers étaient avec lui.'),
        N('Le chevalier à la hallebarde baisse son arme d\'un pouce. Les autres se regardent.'),
        D('duc_armure', 'surprise', '…Et vous avez refusé.'),
        A('neutre', 'J\'ai fait semblant d\'accepter. Il s\'est approché. Je l\'ai tué.'),
        D('duc_armure', 'mefiance', 'Vous. Une préceptrice. Contre quatre hommes.'),
        SI(e => e.drapeaux.lotharAllie, [
          D('lothar', 'determination', 'Elle s\'est battue comme… comme un chevalier, Monseigneur. Elle m\'a sauvé.'),
          N('Le Duc regarde le garçon, puis elle. Il ne pose plus de question.')
        ], [
          A('neutre', 'Mon père était sergent. Je vous l\'ai dit. On grandit avec ce qu\'on entend à table.'),
          P('Il ne me croit qu\'à moitié. Mais la moitié qu\'il croit lui sauve la vie.')
        ])
      ] },
      { t: 'Lui tendre la lettre de Reyon, sans un mot.', tag: 'Révélation', si: e => e.drapeaux.lettreGardee, effets: { rel: { duc: 3 }, colonie: -6, soupcons: -2, drapeaux: { lettreGardee: false, lettreDuc: true, lettreDonnee: true } }, suite: [
        N('Elle sort la lettre de sa robe et la lui tend, sous la pluie.'),
        N('Le Duc la lit à la lueur d\'une torche. Une fois. Deux fois.'),
        D('duc_armure', 'colereFroide', '…Le transfert du duché de Vermillon au sénéchal. Par la grâce du roi.'),
        N('Il plie la lettre. Il la glisse contre sa poitrine.'),
        D('duc_armure', 'neutre', 'Personne n\'a vu ça. Personne n\'en parle. Pas un mot, à quiconque, tant que je ne l\'ai pas décidé.'),
        P('Il est prudent. Il ne déclarera pas la guerre à son roi sur une lettre. Pas encore.'),
        P('Et j\'ai donné le meilleur levier de la Colonie à un duc médiéval. Le QG ne comprendra pas.')
      ] }
    ]),
    D('duc_armure', 'neutre', 'Êtes-vous blessée ?'),
    SI(e => e.drapeaux.blessure === 'mutilee' || e.drapeaux.blessure === 'grave', [
      A('neutre', 'Oui.'),
      N('Elle lève sa main gauche, ouverte presque en deux.'),
      D('duc_armure', 'inquiet', '…Mon Dieu.'),
      N('Le Duc, surpris par la blessure, ne peut qu\'y croire. Il ordonne qu\'on la bande, vite. Sa voix tremble un peu.'),
      P('Avec un peu de chance, beaucoup de chance, ça se soignera.')
    ], [
      A('neutre', 'Quelques coupures, Monseigneur. Rien.'),
      D('duc_armure', 'mefiance', 'Rien. Contre quatre hommes.'),
      EFFETS({ soupcons: 4 }),
      P('Il aurait mieux valu une vraie blessure. Une femme indemne au milieu de quatre cadavres, ça ne s\'explique pas.')
    ]),
    SI(e => e.drapeaux.douilles === 'perdue', [
      N('Derrière le Duc, un chevalier se penche dans la boue. Il ramasse quelque chose de petit, de brillant. Il le retourne entre ses doigts, puis le glisse dans sa bourse.'),
      P('La douille.', 'colere')
    ]),
    P('Je ne révélerai rien. Ni la traîtrise du sénéchal, ni le roi, ni que ses sujets sont gangrenés de comploteurs.'),
    SI(e => e.drapeaux.lettreDonnee || e.drapeaux.veriteDuc, [P('Sauf ce que j\'ai déjà dit. C\'est fait. On ne reprend pas un mot.')]),
    P('Ce sont des leviers. Pour moi. Et surtout pour la Colonie.'),
    ALLER('c2_tente')
  ]);
})();
