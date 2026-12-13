/* Chapitre VI — Les trois jours avant le départ : la reconnaissance avec Karl, Clovis, Lili. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, blessee, rom } = LC.c6;
  const licht = e => !!d(e).lichtVient;

  LC.scene("c6_karl_reco", { acte: 26, lieu: "route", nomLieu: "La route de l'ouest, en reconnaissance", tenue: "colonie", garde: "aucune", presents: ["karl:neutre"] }, [
    N("Le lendemain du conseil de guerre, Karl la fait monter dans le demi-chenillé de la garnison, sans explication. Ils roulent vers l'ouest, vers la frontière de Reyon. Ludovic conduit. Personne ne parle pendant une heure."),
    D("karl", "neutre", "Le Duc a refusé mon offre. La Colonie ne bougera pas. Officiellement."),
    D("karl", "rireMoqueur", "Officieusement, le Gouverneur veut savoir ce que valent les fortins de Reyon. Alors nous regardons. Regarder n'engage à rien. Ça ne coûte même pas d'essence, ou presque."),
    N("Ils s'arrêtent sur une colline. En contrebas, un fortin de pierre au bord d'une rivière, des bannières rouge et or, des feux. Karl lui tend des jumelles."),
    D("karl", "neutre", "Quarante hommes. Deux tours, une porte, un pont. Les murs datent de leur grand-père. Une seule de nos pièces de campagne en ferait du gravier avant le déjeuner. Le Duc va attaquer ça avec des fermiers et des piques."),
    A("neutre", "Il va perdre."),
    D("karl", "neutre", "Il va perdre beaucoup. Il va gagner un peu. C'est exactement ce dont nous avons besoin. Un Duc qui saigne et qui ne meurt pas. Qui revient nous voir, la prochaine fois, avec le contrat déjà signé à la main."),
    N("Il baisse les jumelles. Il la regarde, avec son œil unique."),
    D("karl", "neutre", "Vous me prenez pour une brute, Stein. Je le vois bien. Vous avez raison. Mais je ne suis pas un imbécile. Je comprends la logique. Je l'aime, même. La logique, c'est la seule chose qui ne trahit jamais."),
    D("karl", "froide", "Je n'ai pas de cœur pour ces gens. Je n'en ai pas besoin. J'ai la patrie. Elle pense pour moi, et elle pense juste. C'est reposant, vous devriez essayer."),
    SI(e => d(e).doutePatrie, [P("« Elle pense pour moi. » Il le dit sans ironie. J'ai pensé exactement ça, pendant vingt ans. Je crois.")]),
    D("karl", "neutre", "Et je vais vous dire une chose que je ne dirais pas au Duc. Chez nous, à Trières, dans nos propres bureaux, il y a des gens qui trouvent que le Gouverneur va trop vite. Des réformateurs, comme ils s'appellent. Plus doux avec les indigènes. Pas gentils, non. Plus doux. Ils parlent de « partenaires » et de « provinces associées ». Ils attendent que le passage se referme un jour, que Berlin ne puisse plus rien dire. Ce jour-là, ils feront le ménage."),
    D("karl", "mepris", "Le Gouverneur les appelle les tièdes. Moi aussi. Un jour, il faudra choisir entre les tièdes et lui. Ce jour-là, Stein, je saurai où je suis. Vous ?"),
    CHOIX([
      { t: "« Là où est la patrie, Oberleutnant. »", tag: "Patrie", effets: { colonie: 2, rel: { karl: 1 } }, suite: [
        A("neutre", "Là où est la patrie, Oberleutnant."),
        D("karl", "rireMoqueur", "Belle réponse. Elle ne veut rien dire, et elle a l'air de tout dire. Vous ferez carrière.")
      ] },
      { t: "« Avec le Gouverneur. Il m'a choisie. »", tag: "Gouverneur", effets: { colonie: 3, drapeaux: { penchant: "radicaux" } }, suite: [
        A("neutre", "Avec le Gouverneur. C'est lui qui m'a choisie. On ne mord pas la main qui vous a choisie."),
        D("karl", "joie", "Voilà. Voilà une fidélité que je comprends. Sans cœur, mais solide.")
      ] },
      { t: "« Là où elle survivra. »", tag: "Elle", effets: { colonie: -2, rel: { karl: -1 }, traits: { empathie: 1 }, drapeaux: { penchant: "elle" } }, suite: [
        A("neutre", "Là où elle survivra."),
        N("Karl ne demande pas qui est « elle ». Il remet les jumelles dans leur étui, lentement."),
        D("karl", "froide", "Je vais faire comme si je n'avais pas entendu, Stein. Une fois. Les tièdes, eux, auraient applaudi. Faites attention à qui vous applaudit.")
      ] }
    ]),
    N("Sur le chemin du retour, Ludovic conduit sans un mot. Dans le rétroviseur, ses yeux croisent ceux d'Adelheid, une fois. Il a tout entendu. Il entend toujours tout."),
    SORT("karl"),
    ALLER("c6_clovis_adel")
  ]);

  LC.scene("c6_clovis_adel", { acte: 26, lieu: e => d(e).clovisParti === "aubin" ? "chambre" : "couloir", nomLieu: e => d(e).clovisParti === "aubin" ? "Chambre de la préceptrice, un billet" : "Le couloir des cuisines", tenue: "colonie", garde: "faible", presents: [] }, [
    SI(e => d(e).clovisParti === "aubin", [
      N("Le convoi de grain est parti vers le nord avant l'aube. Dans un des chariots, sous une bâche, entre deux sacs, un garçon de huit ans et un chat roux qu'on n'a pas réussi à lui faire lâcher."),
      N("Sur l'oreiller d'Adelheid, un billet. Une écriture d'enfant, de travers, avec des fautes."),
      V("Clovis", "« Maman dit que c'est vous. Merci. Dites à Alex que je fais le courageux. Comme vous m'avez dit. J'ai peur, et je fais quand même. Le chat aussi. »"),
      P("Le chat aussi. Je plie le billet en quatre. Je le range dans la poche de poitrine, à côté du chargeur de rechange."),
      ENTRE("alexandra", "triste"),
      N("Alexandra apprend le départ de son frère au petit-déjeuner, par sa mère. Elle vient dans l'étude après. Elle ne dit rien. Elle regarde la préceptrice longtemps."),
      D("alexandra", "triste", "Il n'a pas eu le temps de me dire au revoir."),
      A("neutre", "Il t'a laissé un message. Il fait le courageux."),
      D("alexandra", "larmes", "…Je lui ai dit « plus tard » cent fois. Maintenant c'est vraiment plus tard."),
      SORT("alexandra")
    ], [
      N("Clovis l'attend dans le couloir des cuisines, assis sur la marche, le chat roux sur les genoux. Il se lève quand elle passe. Il a préparé une phrase. Ça se voit."),
      ENTRE("clovis", "determination"),
      D("clovis", "determination", "Mademoiselle Stein. Alex part à la guerre avec papa. Moi je reste. Apprenez-moi quelque chose. Comme à elle. N'importe quoi."),
      SI(e => d(e).clovisRancune, [D("clovis", "moue", "Je vous aime pas. Mais vous êtes la seule qui sait des choses, ici.")]),
      SI(e => d(e).clovisConsole, [D("clovis", "neutre", "Vous m'avez dit : on a peur et on fait quand même. Ça a marché. Je veux autre chose qui marche.")]),
      P("Le duc d'après. Huit ans. Et un chat."),
      CHOIX([
        { t: "Lui apprendre à compter les sacs de la halle, comme sa sœur à dix ans.", tag: "Compter", effets: { rel: { duc: 1, duchesse: 1 }, traits: { empathie: 1 }, drapeaux: { clovisLecon: "compter" } }, suite: [
          A("neutre", "Venez. La halle aux grains. Vous allez compter les sacs. Tous. Et me dire combien de jours le château peut tenir si Reyon vient."),
          N("Ils passent une heure dans la halle. Clovis compte à voix haute, se trompe, recommence. Il trouve un chiffre faux, mais il trouve un chiffre."),
          D("clovis", "joie", "Quarante-deux jours ! Et avec le chat qui mange les souris, quarante-trois !"),
          P("Quarante-trois. Il a compté le chat. Sa sœur n'aurait jamais compté le chat. C'est peut-être ce qui lui manque.")
        ] },
        { t: "Lui apprendre à se taire. Un jeu : une heure sans parler, à tout regarder.", tag: "Se taire", effets: { traits: { lucidite: 1 }, drapeaux: { clovisLecon: "taire" } }, suite: [
          A("neutre", "Un jeu. Une heure sans parler. Vous suivez les adultes dans le château et vous regardez tout. Ensuite, vous me racontez."),
          N("Clovis tient quarante minutes. Puis il vient lui raconter, en chuchotant, que le palefrenier vole de l'avoine, que l'intendant pleure dans la réserve, et que deux gardes parlent de Reyon au pied de la tour nord."),
          P("Deux gardes qui parlent de Reyon. La deuxième purge vient de commencer. C'est un enfant de huit ans qui l'a ouverte."),
          EFFETS({ colonie: 2, drapeaux: { clovisEspion: true } })
        ] },
        { t: "« Plus tard, Clovis. Quand la guerre sera finie. »", tag: "Plus tard", effets: { rel: { duchesse: -1 }, traits: { discipline: 1 } }, suite: [
          A("neutre", "Plus tard, Clovis. Quand la guerre sera finie."),
          D("clovis", "triste", "…Tout le monde dit plus tard."),
          N("Il se rassied sur la marche. Le chat lui lèche la main. Il ne pleure pas. Il a huit ans, il a appris.")
        ] }
      ]),
      SORT("clovis")
    ]),
    SI(licht, [ALLER("c6_lili")], [ALLER("c6_lettre_lili")])
  ]);

  LC.scene("c6_lili", { acte: 26, lieu: "baraque-garnison", nomLieu: "La baraque de la garnison, tard le soir", tenue: "colonie", nuit: true, garde: "faible", presents: ["licht:neutre"] }, [
    N("Le soir, elle descend à la garnison sans prévenir. Licht est seul dans la baraque, il graisse une pièce de culasse sur la table, sous la lampe. Il se lève si vite qu'il renverse la burette."),
    D("licht", "joie", "Adelheid ! Tu viens dîner ? Il n'y a plus de ragoût. Il y a du pain. Et de la confiture de Trières, j'en ai caché un pot."),
    N("Ils mangent le pain et la confiture, à deux, comme à la maison, quand Père rentrait tard. Licht parle de son équipage, du chef de char qui ronfle, du radio qui écrit à trois filles en même temps."),
    N("Puis il se tait. Il tourne la cuillère dans le pot vide."),
    D("licht", "inquiet", "Adelheid. À Trières. Le hangar."),
    D("licht", "neutre", "Je dors bien. Je devrais mal dormir, non ? Le Gouverneur a dit que c'était un traître et un assassin. Je le crois. Mais je devrais sentir quelque chose. Les autres cadets, ils disent qu'ils ont rêvé de leur premier, pendant des semaines. Moi, rien."),
    SI(e => d(e).lichtRefus, [D("licht", "triste", "Enfin. Ce n'est pas moi qui ai tiré. C'est Schmidt. J'étais au cachot. Mais j'ai entendu le coup. Et je dors bien quand même.")]),
    SI(e => d(e).adelTireTank, [D("licht", "triste", "Enfin. C'est toi qui as tiré. Moi j'ai regardé. Mais j'ai regardé jusqu'au bout. Et je dors bien.")]),
    D("licht", "inquiet", "Est-ce que je suis quelqu'un de mauvais ?"),
    P("Ses yeux. Les miens, en plus pâles. On ne voit rien dedans, quand il ne sourit pas. On voit tout dans le reste de son visage. Il ne sait pas ça de lui."),
    CHOIX([
      { t: "« Non. Tu es un bon soldat. Ce n'est pas la même chose, mais ce n'est pas le contraire. »", tag: "Soldat", effets: { famille: 2, colonie: 1 }, suite: [
        A("neutre", "Non. Tu es un bon soldat, Lili. Ce n'est pas la même chose qu'une bonne personne. Mais ce n'est pas le contraire."),
        D("licht", "neutre", "…D'accord. Si tu le dis."),
        N("Il le croit. Il croit toujours ce qu'elle dit. Il se remet à tourner la cuillère, plus calme."),
        P("Si je le dis. Il fera tout, si je le dis. C'est le cadeau du Gouverneur : un frère qui tire quand je hoche la tête, et qui dort bien.")
      ] },
      { t: "« Je dors bien aussi. Ce n'est pas une preuve, ni dans un sens ni dans l'autre. »", tag: "Même chose", effets: { famille: 3, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Je dors bien aussi, Lili. Après le conseil, j'ai dormi six heures. Ce n'est pas une preuve. Ni dans un sens, ni dans l'autre."),
        D("licht", "surprise", "Toi aussi ?"),
        A("neutre", "C'est de famille. Père aussi dormait bien. Il se réveillait la nuit pour d'autres raisons. Pour la jambe."),
        D("licht", "neutre", "…Alors c'est la jambe qui pense pour nous. Ha."),
        P("Une blague nulle. Il fait toujours une blague nulle quand il a eu peur. Je le sais depuis qu'il a six ans.")
      ] },
      { t: "« Le jour où tu sentiras quelque chose, viens me le dire. Ce jour-là, n'aie pas honte. »", tag: "Préparer", effets: { famille: 2, traits: { empathie: 1 }, drapeaux: { lichtPorteOuverte: true } }, suite: [
        A("neutre", "Ça viendra peut-être, Lili. Un jour, pour une autre raison. Ce jour-là, viens me le dire. Et n'aie pas honte."),
        D("licht", "neutre", "Et si ça ne vient jamais ?"),
        A("neutre", "Alors tu seras un très bon officier. Et je t'aimerai quand même."),
        N("Il rougit. Il regarde le pot de confiture vide avec une attention extrême."),
        D("licht", "joie", "…Tu ne dis jamais ça, toi. Jamais. Père disait que tu l'avais perdu en route, le « je t'aime », entre Hambourg et l'université.")
      ] }
    ]),
    SI(e => (d(e).romLicht || 0) >= 1, [
      D("licht", "neutre", "Adelheid… La duchesse. Mademoiselle Alexandra. Elle part demain, avec son père ?"),
      A("neutre", "Elle part."),
      D("licht", "inquiet", "Tu la protégeras ? Elle pose des questions sur le char, et elle écoute les réponses. Personne ne fait ça. Je voudrais qu'elle revienne pour en poser d'autres."),
      CHOIX([
        { t: "« Je la protégerai. Tu pourras le lui dire toi-même, à son retour. »", tag: "Encourager", effets: { fn: rom("romLicht", 1) }, suite: [A("neutre", "Je la protégerai. Et tu le lui diras toi-même, à son retour. Qu'elle revienne poser des questions."), D("licht", "joie", "D'accord ! Je préparerai les réponses. J'en ai déjà trois.")] },
        { t: "« Lili. C'est une duchesse, et c'est une mission. N'oublie jamais ça. »", tag: "Freiner", effets: { fn: rom("romLicht", -1), colonie: 1 }, suite: [A("neutre", "Lili. C'est une duchesse. Et c'est ma mission. Ne l'oublie jamais. Le Gouverneur ne l'oubliera pas, lui."), D("licht", "triste", "…Oui. Pardon. Je sais."), P("Il sait. Il obéit. Il obéit toujours. Il continuera de préparer les réponses, en secret. Il obéit aussi comme ça.")] }
      ])
    ]),
    EFFETS({ traits: { empathie: 0.5 } }),
    N("Il la raccompagne jusqu'à la route, la lampe à la main. Il lui serre la main, comme un officier. Puis il la serre dans ses bras, comme un petit frère, très vite, avant que quelqu'un voie."),
    SORT("licht"),
    ALLER("c6_duc_nuit")
  ]);

  LC.scene("c6_lettre_lili", { acte: 26, lieu: "chambre", nomLieu: "Chambre de la préceptrice, une lettre de Trières", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Une lettre de Trières, arrivée avec le dernier convoi. L'écriture de Licht, ronde, appliquée, avec des fautes qu'il corrige en repassant dessus."),
    EFFET("lettre"),
    N("Ma chère sœur,"),
    N("On parle de toi à la caserne. On dit qu'il y a eu une guerre, chez toi, et que tu l'as commencée avec une lettre. Les autres cadets trouvent ça formidable. Moi aussi. Un peu."),
    SI(e => d(e).lichtRefus, [N("Je suis sorti du cachot. Trois jours, ce n'est rien. Le Gouverneur m'a serré la main à la sortie, il a dit : « La famille, c'est très allemand, cadet. Mais l'ordre aussi. » Je n'ai pas tout compris. Je crois que c'était gentil.")]),
    SI(e => d(e).lichtTire, [N("Je dors bien. Je devrais peut-être mal dormir, après le hangar. Les autres disent qu'ils ont rêvé de leur premier. Moi, rien. Est-ce que c'est grave ? Tu me diras. Tu sais ces choses-là.")]),
    N("Dis bonjour à mademoiselle la duchesse. Dis-lui que le Panzer va bien. Elle avait demandé ce qui le cassait ; j'ai trouvé deux réponses de plus, je les garde pour elle."),
    N("Le Leader s'est déguisé en femme au carnaval de Cologne. Tu as vu ? Tout le monde a ri. Père aussi, je pense, s'il a eu le journal."),
    N("Ton petit frère, Licht. (Lili, si tu veux. Seulement toi.)"),
    EFFET("lettre-fin"),
    EFFETS({ famille: 2 }),
    P("« Seulement toi. » Il le souligne deux fois. Il a dix-sept ans, il pointe un canon de soixante-quinze, et il souligne deux fois."),
    CHOIX([
      { t: "Lui répondre ce soir. Longuement.", tag: "Répondre", effets: { famille: 3, traits: {} }, suite: [
        N("Elle écrit jusqu'à minuit. Sur le hangar, elle écrit : « Ce n'est pas grave. Ce n'est pas une preuve. Viens me le dire le jour où ça changera. » Sur la duchesse : « Garde tes réponses. Elle reviendra les chercher. »"),
        EFFETS({ fn: rom("romLicht", 0.5) })
      ] },
      { t: "Répondre trois lignes. La guerre commence demain.", tag: "Bref", effets: { traits: { discipline: 1 } }, suite: [
        N("« Lili. Tout va bien. La guerre commence demain. Je t'écrirai après. Ta sœur. » Elle relit. Elle ajoute « qui t'aime » au-dessus de « Ta sœur », très petit. Elle le rature. Elle le réécrit.")
      ] }
    ]),
    ALLER("c6_duc_nuit")
  ]);

  Object.keys(LC.scenes).filter(id => id.startsWith('c6_')).forEach(id => { LC.scenes[id].age = 14; });
})();
