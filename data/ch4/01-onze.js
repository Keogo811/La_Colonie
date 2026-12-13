/* Chapitre IV — L'automne du Duc. Les années : Alexandra a dix ans, puis onze.
   Le lendemain du bal, la première levée de Reyon, le verrier, les onze ans. */
(function () {
  const LC = window.LA_COLONIE;
  const d = e => e.drapeaux;
  const role = e => d(e).agentRole;
  const blessee = e => d(e).blessure === 'mutilee' || d(e).blessure === 'grave';
  // Lothar est-il encore au château ?
  const lotharLa = e => !!(d(e).lotharAllie || d(e).lotharVivant) && !d(e).lotharMort && !d(e).lotharEloigne && !d(e).lotharParti;
  // comment Alexandra appelle sa préceptrice
  const appel = e => d(e).appelleAdel ? "Adel" : d(e).appelleAdelheid ? "Adelheid" : "mademoiselle Stein";
  const Appel = e => { const a = appel(e); return a[0].toUpperCase() + a.slice(1); };
  const agentLa = e => role(e) === "allie" || role(e) === "inquisiteur";
  LC.c4 = { d, role, blessee, lotharLa, appel, Appel, agentLa };

  LC.scene("c4_ouverture", { debutChapitre: 4, acte: 15, titre: "L'automne du Duc", carte: ["Chapitre IV", "L'automne du Duc"], lieu: "chambre", nomLieu: "Chambre de la préceptrice, le lendemain du bal", garde: "faible", presents: [] }, [
    // un hiver a passé sur les rumeurs ; on garde la vigilance, pas la panique
    EFFETS({ soupcons: -10, drapeaux: { ageAlex: 10 } }),
    N("Le lendemain du bal, le château dort tard. Même les cuisines."),
    N("Elle, non. Elle est assise sur le bord du lit, les pieds sur la pierre froide, et elle regarde ses mains."),
    SI(blessee, [P("La gauche tremble un peu, le matin. Elle ne tremblera plus vers midi. Elle a appris à attendre midi.")]),
    P("Un an. On m'en avait promis cinq pour les fondations. Le Gouverneur va vouloir savoir ce que je compte faire des quatre autres."),
    N("On gratte à la porte. Pas un coup : un grattement, comme un chat."),
    ENTRE("alexandra", "joie"),
    N("Alexandra entre sans attendre de réponse. Elle porte encore un ruban de la veille, défait, qui pend dans ses cheveux."),
    SI(e => d(e).danseGermie, [
      D("alexandra", "joie", "Il m'a écrit. Le garçon de Germie. Enfin, son précepteur a écrit, et lui il a signé. Il a fait une tache d'encre sur son nom."),
      P("Une lettre d'un prince de Germie à l'héritière de Vermillon. Elle croit que c'est une histoire de bal. Le Duc, lui, va lire la tache d'encre comme un traité.")
    ], [
      D("alexandra", "joie", "Maman dit que j'ai dansé comme une dame. Papa dit que j'ai dansé comme un soldat. Clovis dit que j'ai marché sur le pied du baron."),
      A("neutre", "C'est Clovis qui a raison."),
      D("alexandra", "rire", "Le baron aussi a dit ça.")
    ]),
    D("alexandra", "neutre", e => "On fait quoi, aujourd'hui, " + appel(e) + " ? Il n'y a personne de réveillé."),
    CHOIX([
      { t: "« Rien. Dormez. Vous avez dix ans et vous avez dansé jusqu'à minuit. »", tag: "Repos", effets: { alexandra: 2, traits: { empathie: 1 } }, suite: [
        A("neutre", "Rien. Retournez dormir. Une duchesse qui dort mal gouverne mal."),
        D("alexandra", "moue", "Je ne suis pas fatiguée."),
        N("Elle bâille au milieu de la phrase. Elle s'en rend compte. Elle rit."),
        N("Elle ne retourne pas dans sa chambre. Elle s'endort dans le fauteuil de la préceptrice, un livre ouvert sur les genoux, le ruban toujours dans les cheveux.")
      ] },
      { t: "« Un bilan. Qu'avez-vous appris, hier soir ? Sur chacun d'eux ? »", tag: "Méthode", effets: { traits: { lucidite: 1 }, alexandra: 1 }, suite: [
        A("neutre", "Un bilan. Asseyez-vous. Qu'avez-vous appris, hier soir, sur les gens qui étaient là ?"),
        D("alexandra", "surprise", "…Sur les gens ?"),
        A("neutre", "Qui parlait à qui. Qui évitait qui. Qui a regardé votre père quand l'envoyé de Reyon a levé son verre."),
        N("Alexandra réfléchit. Puis elle commence, lentement, et elle n'arrête plus. Le baron et la comtesse ne se sont pas adressé la parole. Le marchand a compté les chandelles. Le lieutenant de la Colonie a regardé les fenêtres, pas les gens."),
        P("Le lieutenant a regardé les fenêtres. Elle l'a vu. Je ne lui ai jamais appris à regarder ce que regardent les autres. Elle a trouvé seule."),
        EFFETS({ drapeaux: { bilanBal: true } })
      ] },
      { t: "« Les échecs. On reprend la partie d'avant-hier. »", tag: "Routine", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "La partie d'avant-hier. Vous aviez les noirs. Vous perdiez."),
        D("alexandra", "determination", "Je ne perdais pas. J'attendais."),
        N("Elles jouent jusqu'à ce que les cloches sonnent la messe. Alexandra perd quand même. Mais deux coups plus tard que prévu.")
      ] }
    ]),
    SORT("alexandra"),
    N("Vers midi, un cor sonne à la porte du bas. Pas le cor du château : un cor plus aigu, plus long, que personne ici ne sait imiter."),
    P("Reyon."),
    ALLER("c4_levee")
  ]);

  LC.scene("c4_levee", { acte: 15, lieu: "cour", nomLieu: "Cour d'honneur, la première levée", garde: "forte", presents: ["duc:inquiet", "heraut:neutre", "capitaine:severe"] }, [
    N("Un héraut aux couleurs de Reyon, rouge et or, lit un parchemin dans la cour. Le Duc l'écoute debout, sans manteau, comme on écoute une sentence."),
    D("heraut", "neutre", "Par ordre de Sa Majesté, pour la défense du royaume et la juste querelle contre Germie, chaque fief fournira un homme d'armes sur cinq, équipé et nourri pour une campagne."),
    D("heraut", "neutre", "Les hommes rejoindront les camps de l'ouest avant la Saint-Michel. La liste est jointe. Elle a été dressée sur le dernier recensement."),
    N("Le capitaine prend la liste. Il la lit. Sa mâchoire travaille."),
    D("capitaine", "colere", "Quarante hommes, monseigneur. Les meilleurs. Ils ont choisi les meilleurs."),
    D("duc", "inquiet", "Ils ont choisi ceux qui savent se battre. C'est ce qu'on choisit, pour une guerre."),
    P("Un sur cinq. Les meilleurs. Et la guerre contre Germie n'a pas encore commencé. Reyon vide ses vassaux avant d'en avoir besoin."),
    P("Ou il vide celui-ci en particulier. Le roi n'a pas oublié le sénéchal."),
    SI(e => d(e).complotConfirme || d(e).lettreDuc, [P("Le Duc le sait aussi. Il a la lettre. Il ne peut rien en faire, sinon la relire la nuit.")]),
    SI(lotharLa, [
      N("Le capitaine lit les noms à voix haute. Au vingt-troisième, il s'arrête une demi-seconde."),
      D("capitaine", "neutre", "Lothar, fils de Berthe, de Rondepierre."),
      N("Au bout du rang, un jeune garde pâlit. Il ne bouge pas. Il regarde droit devant lui, comme on le lui a appris."),
      P("Lothar. Il sait ce que j'ai fait dans la forêt. Dans un camp de Reyon, avec du vin et des soldats qui parlent, il le saura encore."),
      CHOIX([
        { t: "Demander au Duc de le garder : « C'est le garde de l'étude. L'héritière tient à lui. »", tag: "Protection", verrou: e => e.rel.duc >= 2, raison: "Le Duc ne te doit pas assez pour ça.", effets: { soupcons: 2, rel: { duc: -1 }, drapeaux: { lotharGarde: true } }, suite: [
          A("neutre", "Monseigneur. Un mot."),
          N("Elle parle bas. Le garde de l'étude. L'enfant qui s'est attachée à lui. Un garçon qui a déjà saigné pour Vermillon, pas pour Reyon."),
          D("duc", "fatigue", "Je dois quarante noms au roi, mademoiselle. Si je retire celui-ci, j'en ajoute un autre."),
          A("neutre", "Ajoutez-en un autre."),
          N("Le Duc la regarde longtemps. Puis il prend la liste des mains du capitaine, barre une ligne, en écrit une autre en dessous."),
          D("capitaine", "mefiance", "…Le fils du meunier, monseigneur ? Il a seize ans."),
          D("duc", "neutre", "Il en aura dix-sept à la Saint-Michel."),
          P("Un garçon de seize ans à la place de Lothar. Je ne connais pas son nom. C'est pour ça que c'était facile."),
          EFFETS({ traits: {}, fn: e => { e.drapeaux.meunierParti = true; } })
        ] },
        { t: "Le laisser partir. Il se taira, ou il mourra avant de parler.", tag: "Calcul", effets: { colonie: 2, drapeaux: { lotharParti: true } }, suite: [
          N("Elle ne dit rien. Lothar non plus."),
          N("Le soir, il vient la trouver au pied de l'escalier de l'étude. Il tient son casque contre sa poitrine."),
          ENTRE("lothar", "triste"),
          D("lothar", "triste", "Je voulais vous dire au revoir, mademoiselle. Et… je ne dirai rien. Là-bas. Jamais."),
          SI(e => d(e).lotharRecrute, [P("Il ne dira rien aux soldats de Reyon. Il dira tout à l'homme au col d'oiseau, s'il le croise. Il ne sait pas qu'il travaille pour nous.")]),
          A("neutre", "Revenez vivant, Lothar."),
          D("lothar", "neutre", "Oui, mademoiselle."),
          N("Il salue, le poing sur le cœur. Il s'en va."),
          SORT("lothar"),
          P("Un témoin dans l'armée de Reyon. Si la guerre le tue, c'est réglé. Si elle ne le tue pas, il aura vu pire que moi."),
          EFFETS({ soupcons: 2 })
        ] },
        { t: "Suggérer au capitaine d'échanger Lothar contre un homme plus âgé, plus utile à Reyon.", tag: "Ruse", effets: e => e.rel.capitaine >= 2 ? { rel: { capitaine: 1 }, drapeaux: { lotharGarde: true } } : { soupcons: 4, rel: { capitaine: -1 }, drapeaux: { lotharParti: true } }, suite: [
          A("neutre", "Capitaine. Reyon veut des soldats, pas des enfants. Le roi sera plus content d'un vétéran que d'un garçon qui tremble."),
          SI(e => e.rel.capitaine >= 3, [
            D("capitaine", "neutre", "…Vous voulez garder le petit. Je l'ai vu."),
            D("capitaine", "neutre", "Moi aussi, je veux le garder. Je mettrai Gaspard à sa place. Gaspard boit et il a quarante ans. Le roi ne verra pas la différence avant la première bataille."),
            P("Le capitaine et moi, d'accord sur quelque chose. Ça n'arrivera peut-être plus jamais.")
          ], [
            D("capitaine", "mefiance", "Depuis quand une préceptrice s'occupe des listes de levée ?"),
            A("neutre", "Depuis que l'héritière me demande pourquoi on lui prend son garde."),
            D("capitaine", "severe", "La liste vient du roi, mademoiselle. Je ne change pas les listes du roi pour faire plaisir à une enfant. Ni à vous."),
            N("Lothar part à la Saint-Michel avec les autres. Le capitaine a noté qui avait voulu le garder."),
            EFFETS({ fn: e => { e.drapeaux.capitaineDoute = true; } })
          ])
        ] }
      ])
    ]),
    SI(e => !lotharLa(e), [
      N("Le capitaine lit les noms à voix haute. Quarante. Les gardes appelés sortent du rang un à un et restent debout au soleil, comme des bêtes qu'on a marquées."),
      P("Je les connais presque tous. Celui qui siffle dans l'escalier. Celui qui a une fille à Herrel. Celui qui m'a ouvert la porte la première nuit.")
    ]),
    SORT("heraut"), SORT("capitaine"),
    N("Alexandra est descendue sans qu'on l'appelle. Elle s'est glissée près de son père. Elle tire sur sa manche."),
    ENTRE("alexandra", "inquiet"),
    D("alexandra", "inquiet", "Papa, pourquoi tu les laisses les prendre ? Ce sont nos gardes."),
    D("duc", "fatigue", "Parce que je suis le vassal du roi, ma chérie. Le roi me donne la terre. Je lui donne des hommes."),
    D("alexandra", "neutre", "Et si tu ne les donnes pas ?"),
    D("duc", "triste", "Alors le roi reprend la terre."),
    N("L'enfant se tourne vers sa préceptrice. Elle attend la vraie réponse. Elle sait désormais qu'il y en a toujours une deuxième."),
    CHOIX([
      { t: "« Votre père a raison. C'est un contrat. On le respecte, même quand il est injuste. »", tag: "Loyauté", effets: { rel: { duc: 2 }, traits: { discipline: 1 } }, suite: [
        A("neutre", "Votre père a raison. C'est un contrat. Un seigneur qui ne tient pas sa parole n'a plus de parole à donner."),
        D("duc", "neutre", "…Merci, mademoiselle."),
        P("Je viens de défendre le roi de Reyon devant son vassal. La Colonie rirait. Mais le Duc s'en souviendra le jour où je lui proposerai un autre contrat.")
      ] },
      { t: "« Un contrat qu'un seul côté peut changer n'est pas un contrat. C'est une laisse. »", tag: "Vérité", effets: { alexandra: 2, traits: { lucidite: 2 }, rel: { duc: -1 }, colonie: 2 }, suite: [
        A("neutre", "Un contrat que seul un des deux peut changer, ce n'est plus un contrat, jeune duchesse. C'est une laisse."),
        N("Le Duc se raidit. Il ne la reprend pas. Il ne dit rien du tout, et c'est pire."),
        D("alexandra", "determination", "Alors il faut couper la laisse."),
        D("duc", "colere", "Alexandra. Ça suffit."),
        P("La graine est plantée. Dans la fille et dans le père. Le Gouverneur appelle ça « préparer le terrain ».")
      ] },
      { t: "« Je vous expliquerai ce soir. Pas devant les gardes. »", tag: "Prudence", effets: { soupcons: -1, traits: { discipline: 1 } }, suite: [
        A("neutre", "Ce soir. Dans l'étude. Pas devant les hommes qui partent."),
        N("Alexandra regarde les quarante gardes au soleil. Elle comprend pourquoi. Elle se tait."),
        P("Elle a appris qu'il y a des choses qu'on ne dit pas devant ceux qu'elles concernent. C'est une leçon de cour. Elle me servira, ou elle servira contre moi.")
      ] }
    ]),
    N("À la Saint-Michel, quarante hommes partent vers l'ouest. Le château semble soudain trop grand. On entend les pas dans les couloirs, maintenant."),
    ALLER("c4_verrier")
  ]);

  LC.scene("c4_verrier", { acte: 15, lieu: "village", nomLieu: e => role(e) === "evaluateur" ? "Chambre de la préceptrice, une lettre" : "L'atelier du verrier, au bourg", garde: "faible", presents: [] }, [
    SI(agentLa, [
      N("Le verrier a pris une maison au bourg, sous le château. Une enseigne neuve : un oiseau de fer découpé, au-dessus de la porte. Les enfants du village croient que c'est un merle."),
      N("Elle vient chercher un carreau pour la fenêtre de l'étude, fêlé par le gel. C'est vrai. Le carreau est prêt depuis trois jours."),
      ENTRE("agent", "neutre"),
      D("agent", "neutre", "Stein. Asseyez-vous. Le Gouverneur a lu votre rapport sur le bal. Il a ri à deux endroits. Je ne vous dirai pas lesquels."),
      D("agent", "neutre", "Ensuite il a lu le rapport de nos météorologues. Et il n'a plus ri."),
      A("neutre", "Les météorologues."),
      D("agent", "froide", "Trois ans de relevés dans les plaines de Trières. Les pluies baissent. Elles vont continuer de baisser. Deux étés, trois peut-être, et ce pays connaîtra une sécheresse comme il n'en a pas vu depuis un siècle."),
      D("agent", "neutre", "Ajoutez Reyon qui lève des hommes. Ajoutez les Targaiens qui montent du sud chaque hiver un peu plus loin. Le duché de Vermillon va s'effondrer, Stein. Tout seul. Sans nous."),
      D("agent", "neutre", "Les ordres sont simples : n'empêchez rien."),
      P("N'empêchez rien. Regarder le duché pourrir, et être là, propre, utile, le jour où le Duc n'aura plus personne d'autre."),
      SI(e => ["objets", "renfort-petit", "renfort-leger", "renfort-massif", "fin-speciale"].includes(LC.palierColonie(e.jauges.colonie)), [
        D("agent", "neutre", "Le Gouverneur vous envoie aussi ceci. Pour quand le moment viendra."),
        N("Une boîte en fer, plate. Dedans : des comprimés blancs dans des tubes de verre, un thermomètre, une seringue, une liste écrite à la machine."),
        P("De la pharmacie. Le genre de cadeau qu'on fait à quelqu'un qu'on veut voir sauver des vies au bon moment, devant les bonnes personnes."),
        EFFETS({ drapeaux: { pharmacie: true } })
      ]),
      SI(e => LC.palierColonie(e.jauges.colonie) === "malus" || LC.palierColonie(e.jauges.colonie) === "abandon", [
        D("agent", "froide", "Le Gouverneur vous fait dire autre chose. Il a été patient. Il trouve que la patience lui va mal au teint."),
        P("Une menace avec une plaisanterie autour. C'est sa façon de signer.")
      ]),
      CHOIX([
        { t: "« Compris. Je n'empêcherai rien. »", tag: "Obéissance", effets: { colonie: 4, traits: {} }, suite: [
          A("neutre", "Compris."),
          D("agent", "neutre", "Bien. Votre carreau. Ne le faites pas tomber dans l'escalier, c'est le dernier de cette taille."),
          P("Je remonte au château avec un carreau de verre sous le bras et l'ordre de laisser mourir un pays. Le carreau pèse plus lourd.")
        ] },
        { t: "« Et l'enfant ? Si le duché s'effondre, elle tombe avec. »", tag: "Inquiétude", effets: { colonie: -2, traits: { empathie: 1 } }, suite: [
          A("neutre", "L'héritière. Si le duché s'effondre trop vite, elle tombe avec. Cinq ans de travail."),
          D("agent", "mefiance", "Le Gouverneur y a pensé. Une enfant qui voit son pays tomber et qui voit qui le relève, Stein, apprend mieux que dans un livre."),
          D("agent", "neutre", "C'est même pour ça qu'il vous a choisie, vous, et pas un homme. On ne se méfie pas d'une femme qui console."),
          P("Il a raison. C'est ce qui est le plus difficile à supporter : il a raison.")
        ] },
        { t: "« Je peux faire mieux que n'empêcher rien. Je peux choisir le moment où il nous appelle. »", tag: "Ambition", verrou: e => e.traits.lucidite >= 4 || d(e).bilanBal, raison: "Il faudrait une idée plus précise de ce qui se passe au château.", effets: { colonie: 5, soupcons: 1, drapeaux: { planAppel: true } }, suite: [
          A("neutre", "N'empêcher rien, c'est attendre. Je peux faire mieux. Je peux choisir le jour où il nous appellera. Le jour où il n'aura plus d'autre nom à prononcer que le mien."),
          D("agent", "neutre", "…Vous voulez qu'il vous le demande. Pas qu'on le lui propose."),
          A("neutre", "Un homme défend ce qu'il a demandé. Il se méfie de ce qu'on lui offre."),
          D("agent", "joie", "Je transmettrai ça mot pour mot. Le Gouverneur adore qu'on lui vole ses propres idées."),
          P("Il sourit. C'est la première fois. Ce n'est pas plus rassurant.")
        ] }
      ]),
      SORT("agent")
    ], [
      N("Le verrier est reparti avant l'hiver. Son rapport aussi. La réponse arrive au printemps, dans une lettre de son père, entre deux nouvelles de la ferme."),
      EFFET("lettre"),
      N("Les pluies ont été maigres cette année. On dit qu'elles le seront encore. Les anciens disent qu'ils ont déjà vu ça, il y a longtemps, et que ça a duré trois ans."),
      EFFET("lettre-fin"),
      P("Dans la marge, un nuage barré. Une tige sèche. Et un cercle vide : « n'intervenez pas »."),
      P("Une sécheresse qui vient. Trois ans. Et l'ordre de regarder."),
      CHOIX([
        { t: "Obéir. Regarder.", tag: "Obéissance", effets: { colonie: 3 }, suite: [P("Je regarderai. C'est ce que je fais de mieux.")] },
        { t: "Répondre dans les marges : « Demande de consignes pour l'héritière en cas d'effondrement. »", tag: "Inquiétude", effets: { colonie: -1, traits: { empathie: 1 } }, suite: [
          N("La réponse met quatre mois à venir. Une seule ligne dans la marge d'une lettre de son frère : un oiseau qui couve."),
          P("« Protégez le nid. » C'est tout. Ils ne disent pas contre qui.")
        ] }
      ])
    ]),
    ALLER("c4_onze")
  ]);

  LC.scene("c4_onze", { acte: 15, lieu: "cour", nomLieu: "Les écuries, les onze ans", garde: "forte", presents: ["alexandra:joie"] }, [
    EFFETS({ drapeaux: { ageAlex: 11 } }),
    N("Les onze ans d'Alexandra ne ressemblent pas aux dix. Pas de bal, pas de délégation. Un repas en famille, un gâteau aux noix, et le Duc qui s'excuse deux fois de ne pas pouvoir faire mieux."),
    N("Mais le lendemain, dans la cour des écuries, il y a une jument baie qui n'y était pas la veille. Une vraie, pas un poney. Haute, nerveuse, une étoile blanche sur le front."),
    D("alexandra", "joie", "Elle est à moi. Papa a dit qu'elle est à moi. Elle s'appelle Braise."),
    P("Une jument de guerre de réforme. Le Duc a vendu deux chevaux de son écurie pour en garder un pour sa fille. Je le sais : j'ai vu les registres."),
    D("alexandra", "determination", e => "Personne ne veut m'apprendre. Le maître d'écurie dit qu'elle est trop vive pour moi. Toi… Vous, " + appel(e) + ", vous savez monter ?"),
    P("Elle a failli me tutoyer. Elle s'est reprise. Elle a onze ans, et elle commence à essayer des choses."),
    CHOIX([
      { t: "Lui apprendre à monter. Pour de vrai : à cru, au trot, jusqu'à ce qu'elle tombe.", tag: "Exigence", effets: { alexandra: 3, traits: { discipline: 2 }, soupcons: 1, drapeaux: { equitation: "dure" } }, suite: [
        A("neutre", "Je sais monter. Mais je n'enseigne pas à moitié. Pas de selle, la première semaine."),
        D("alexandra", "surprise", "Pas de selle ?"),
        A("neutre", "Si vous apprenez avec une selle, c'est la selle qui tient. Sans, c'est vous."),
        N("Alexandra tombe quatre fois le premier jour. Neuf le deuxième. Le troisième, une seule, et elle remonte avant que quiconque ait pu l'aider."),
        N("Le maître d'écurie regarde la préceptrice étrangère d'un drôle d'air. On ne monte pas à cru, dans les familles nobles de Vermillon. On ne fait pas monter à cru une héritière."),
        P("On fait comme ça au centre. On faisait comme ça. Je l'ai fait sans réfléchir.")
      ] },
      { t: "Lui apprendre à soigner la jument d'abord. La monter ensuite.", tag: "Patience", effets: { alexandra: 2, traits: { empathie: 2 }, drapeaux: { equitation: "douce" } }, suite: [
        A("neutre", "D'abord vous la brossez. Vous la nourrissez. Vous curez ses sabots. Une semaine. Ensuite elle vous portera."),
        D("alexandra", "moue", "Une semaine ?"),
        A("neutre", "Un cheval qui vous connaît ne vous jette pas par terre. Un cheval qui ne vous connaît pas vous tue un jour de pluie."),
        N("Alexandra brosse Braise tous les matins avant la leçon. Elle a de la paille dans les cheveux pendant la grammaire. Elle s'en moque."),
        N("Le huitième jour, la jument vient d'elle-même poser le nez sur son épaule.")
      ] },
      { t: "Refuser. « Ce n'est pas mon rôle. Demandez au capitaine. »", tag: "Distance", effets: { alexandra: -2, soupcons: -2, rel: { capitaine: 1 } }, suite: [
        A("neutre", "Je suis votre préceptrice, pas votre maître d'armes. Demandez au capitaine."),
        D("alexandra", "moue", "Le capitaine n'a plus le temps. Il n'a plus d'hommes."),
        A("neutre", "Alors il aura le temps."),
        N("Le capitaine apprend à l'héritière à monter. Mal, avec impatience, entre deux rondes. Alexandra revient chaque fois avec les genoux écorchés et un nouveau mot de caserne."),
        P("Une préceptrice qui ne monte pas, c'est une préceptrice normale. Le capitaine aura pu le constater.")
      ] }
    ]),
    SI(e => d(e).alexandraArc, [
      N("Le soir, elle tire à l'arc dans le verger, comme chaque soir depuis le printemps. Elle touche le tronc quatre fois sur cinq, maintenant."),
      D("alexandra", "determination", "L'an prochain, je tirerai à cheval.")
    ]),
    N("Clovis, sept ans, assiste à tout depuis la barrière, assis sur le poteau. Il demande s'il pourra monter Braise. On lui dit qu'il est trop petit."),
    ENTRE("clovis", "moue"),
    D("clovis", "moue", "Je suis pas trop petit. Je suis le duc d'après."),
    SI(e => d(e).clovisEleve, [
      N("Il le dit sans méchanceté. Il répète une phrase qu'il a entendue."),
      P("Le duc d'après. Quelqu'un lui a appris ça. Pas moi. Ma leçon d'une heure, l'an dernier, il en a gardé une chose : il sait qu'on se compte.")
    ]),
    SI(e => d(e).clovisRancune, [
      D("clovis", "colere", "Elle, elle apprend tout parce que vous êtes là. Moi j'apprends rien."),
      P("Il a sept ans et il sait exactement à qui il doit en vouloir. Il n'a pas tort.")
    ]),
    D("alexandra", "neutre", "Tu monteras quand tu seras grand, Clovis."),
    SORT("clovis"),
    ALLER("c4_hiver_douze")
  ]);
})();
