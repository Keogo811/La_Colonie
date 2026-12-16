/* Chapitre XI — route radicale, acte 49 : ce qu'Alexandra prépare de son côté pour le duché.
   Le joueur n'y touche pas : tout dépend des traits qu'il lui a donnés depuis le chapitre I (discipline, lucidité, empathie).
   Adelheid regarde. Les scènes intermédiaires (Licht, la famille ducale, Clovis) gardent quelques choix, sans effet sur la levée. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant, chef, Chef, prepAlex } = LC.c11;
  const A_ = e => d(e).prepAlex || prepAlex(e);

  LC.scene("c11r_soiree", { acte: 49, titre: "La Duchesse", lieu: "cour-hiver", nomLieu: "La cour, au crépuscule", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    EFFETS({ fn: e => { e.drapeaux.prepAlex = prepAlex(e); } }),
    N("Le 6 mars au soir, toutes les fenêtres de l'aile du conseil sont éclairées. Dans la cour, une dizaine de chevaux qu'Adelheid ne connaît pas sont attachés aux anneaux du mur, avec des selles à blason."),
    P(e => "Depuis la radio, on ne s'est presque pas parlé, elle et moi. " + (ducMort(e) ? "C'est elle qui lève les hommes du duché." : "Le Duc lui a laissé le duché à l'Épiphanie, et la levée avec.") + " Je ne sais pas encore ce qu'elle a demandé aux barons."),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      N("Licht est assis sur le marchepied du char, sa gamelle sur les genoux. Elle refroidit. Il regarde les fenêtres du conseil."),
      D("licht", "neutre", "Elle m'a demandé combien de temps il faut pour apprendre à un paysan à tenir une pique face à un cheval. Je lui ai dit que je conduisais un char, que je n'en savais rien. Elle m'a dit de trouver quelqu'un qui savait. Je lui ai envoyé le capitaine."),
      D("licht", "neutre", "Elle ne demande plus si elle peut faire les choses. Elle demande comment on les fait, et qui sait les faire. Depuis Trières."),
      CHOIX([
        { t: "« C'est ce que je lui ai appris. »", tag: "Fierté", effets: { traits: { discipline: 0 } }, suite: [
          A("neutre", "C'est ce que je lui ai appris, Lili. À aller chercher l'information au lieu d'attendre qu'on la lui donne."),
          D("licht", "neutre", "Oui, je l'ai remarqué. Elle a même ta façon de tapoter la table avec un crayon quand quelqu'un parle trop longtemps.")
        ] },
        { t: "« Tu la regardes beaucoup, ces temps-ci. »", tag: "Taquiner", effets: { fn: rom("romLicht", 0.4) }, suite: [
          A("joie", "Tu la regardes beaucoup, ces temps-ci."),
          N("Licht devient rouge jusqu'aux oreilles. Avec le froid, ça se voit tout de suite."),
          D("licht", "moue", "Je regarde s'il y a encore de la lumière. Pour savoir quand je pourrai aller dormir."),
          A("neutre", "Ah.")
        ] },
        { t: "« Ne t'attache pas, Lili. Pas maintenant. »", tag: "Prévenir", effets: { fn: rom("romLicht", -0.4), traits: { discipline: 0 } }, suite: [
          A("neutre", "Fais attention, Lili. Dans six semaines, tu seras dans un char et elle sur un mur. Si tu dois choisir entre ton poste et elle, il faudra choisir ton poste."),
          D("licht", "triste", "Tu crois que je ne le sais pas ?"),
          A("neutre", "Je crois que tu le sais. Je voulais l'entendre de toi."),
          N("Il repose la cuillère dans la gamelle et ne répond pas.")
        ] }
      ]),
      SORT("licht")
    ]),
    SI(e => !ducMort(e), [
      ENTRE("duc", "fatigue"),
      N("Le Duc sort de l'aile du conseil pour prendre l'air. Depuis le siège, il a maigri. Son manteau bleu flotte sur lui, et il a raté une boutonnière."),
      D("duc", "neutre", "Elle a convoqué les neuf barons, Oberleutnant. Les neuf. Je n'ai jamais réussi à en avoir plus de six dans une salle sans qu'il y en ait deux qui sortent l'épée."),
      D("duc", "neutre", "Je lui ai laissé le bout de la table. Je me suis assis sur le côté, comme depuis l'Épiphanie, mais c'était la première fois devant les neuf. Ils m'ont regardé pour savoir si c'était sérieux. Je me suis servi du vin."),
      A("neutre", "C'était bien de le faire devant eux, Excellence."),
      D("duc", "neutre", "C'était surtout raisonnable. Elle sait ce que vos machines peuvent faire et ce qu'elles ne peuvent pas. Moi, je ne le saurai jamais. Ils s'en sont rendu compte avant moi."),
      SORT("duc")
    ], [
      ENTRE("duchesse", "inquiet"),
      N("La duchesse mère attend dans le couloir de l'aile du conseil, le voile relevé. Elle n'entre plus aux séances depuis que sa fille les préside, mais elle ne s'en éloigne pas."),
      D("duchesse", "neutre", "Les neuf barons. Elle les a placés selon l'ancienneté de leur fief, pas selon leur fortune. Le baron de Lusse est arrivé le dernier, il s'est retrouvé en bout de table. Il ne savait pas s'il devait être vexé."),
      D("duchesse", "neutre", "Je ne vous ai jamais aimée, mademoiselle Stein, vous le savez. Ce soir, je suis contente qu'elle sache faire ça. Je ne sais pas d'où elle le tient."),
      A("neutre", "Pas seulement de moi, madame."),
      D("duchesse", "mepris", "Je n'ai pas dit que c'était de vous."),
      SORT("duchesse")
    ]),
    ENTRE("clovis", "neutre"),
    N("Clovis traverse la cour avec une épée d'entraînement trop longue pour lui. Il a quatorze ans et a pris une demi-tête depuis l'automne. Il s'arrête devant Adelheid."),
    D("clovis", "neutre", "Ma sœur ne veut pas que je me batte. Elle dit que si elle meurt, il faut un héritier. Mais si elle meurt, Germie aura pris le château, et il n'y aura plus rien dont hériter."),
    CHOIX([
      { t: "« Elle a raison. Un duché sans héritier, c'est un duché à prendre. »", tag: "Raisonner", effets: { traits: { lucidite: 0 } }, suite: [
        A("neutre", "Ce n'est pas si simple, Clovis. Si Ferrand prend le château et que vous êtes morts tous les deux, il met qui il veut à la place. Si tu es vivant, même prisonnier, il doit compter avec toi. Les barons aussi."),
        D("clovis", "moue", "Donc je sers à quelque chose en restant enfermé."),
        A("neutre", "Oui. Ce n'est pas glorieux, mais c'est vrai.")
      ] },
      { t: "Lui corriger sa garde. Lui montrer comment tenir cette épée.", tag: "La garde", effets: { traits: { empathie: 0 } }, suite: [
        N("Adelheid lui prend le poignet et le remonte de trois doigts, puis lui fait reculer le pied gauche. La pointe cesse de pendre vers le sol."),
        A("neutre", "Comme ça. Tu ne te battras pas cette année. Mais au moins, si tu dois le faire un jour, tu ne la tiendras plus comme un balai."),
        D("clovis", "surprise", "…Merci, mademoiselle Stein."),
        N("Il refait le geste trois fois, pour lui-même, avant de repartir.")
      ] }
    ]),
    SORT("clovis"),
    ALLER("c11r_conseil")
  ]);

  LC.scene("c11r_conseil", { acte: 49, lieu: "salle-conseil", nomLieu: "L'aile du conseil, les neuf barons", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le lendemain, Alexandra fait demander l'Oberleutnant Stein au conseil, en précisant qu'elle n'aura pas à prendre la parole. On lui a mis une chaise contre le mur, derrière les barons, à la place habituelle du greffier."),
    ENTRE("alexandra", "neutre"), ENTRE("conseiller2", "neutre"), ENTRE("baron", "neutre"),
    N("Alexandra est debout au bout de la table, une feuille devant elle qu'elle ne regarde pas. Elle parle sans élever la voix. Il faut que les barons se taisent pour l'entendre, et ils se taisent."),
    D("alexandra", "neutre", "Messires. Ferrand rassemble ses troupes à Varenne. Ce n'est pas pour aller dans la plaine de Trières : il ne s'est jamais mêlé des affaires du nord. Il viendra ici. J'ai besoin, avant le premier avril, de vos hommes, de votre grain et de vos chevaux. Le capitaine a les chiffres pour chaque fief."),
    SI(e => A_(e).E === 2, [
      N("Elle fait le tour de la table et s'arrête près de chacun. Au baron de Lusse, elle parle du pont que son père a fait construire sur la Sorne ; au vieux Thibault, de son fils mort au siège, qu'elle nomme par son prénom ; à un troisième, du grain qu'il a partagé l'an dernier avec un village qui n'était pas le sien."),
      N("Elle ne fait de compliment à personne. Elle montre seulement qu'elle sait. Au bout de la table, les barons se sont redressés."),
      P("Je lui ai appris à observer les gens et à retenir ce qu'elle voit. L'idée de le leur montrer de cette façon, en conseil, je ne la lui ai jamais donnée.")
    ]),
    SI(e => A_(e).E === 1, [
      N("Elle fait le tour de la table en rappelant à chacun ce que son fief doit au duché, en hommes et en grain, avec les arriérés. Ses chiffres sont justes. Certains baissent les yeux ; deux ou trois serrent les mâchoires."),
      P("Ils obéiront. Mais elle les a mis dans leur tort devant les autres, et ils s'en souviendront.")
    ]),
    SI(e => A_(e).E === 0, [
      N("Elle lit les chiffres de chaque fief à voix haute, l'un après l'autre, sans rien ajouter. Le baron de Sorel change de position sur sa chaise. Un autre regarde par la fenêtre."),
      P("Pour elle, ce sont des lignes dans un registre. Je lui ai appris à compter. Je ne lui ai pas dit que ceux qu'on compte se vexent.")
    ]),
    D("conseiller2", "neutre", "Votre Grâce, sauf votre respect… Germie a toujours été un ami de Vermillon. Ce que veut Ferrand, c'est le pétrole de la Colonie. Si la Colonie quittait le duché, il n'aurait plus de raison de venir."),
    SI(e => A_(e).L === 2, [
      D("alexandra", "froide", "Et il vous laisserait les deux moulins de Hautbois que vous lui avez demandés par lettre le 12 février, messire de Sorel ? Il vous les a promis contre la route de l'est, je crois."),
      N("Sorel ouvre la bouche, puis la referme. Personne autour de la table ne le regarde."),
      D("alexandra", "neutre", "Vos lettres partent par le gué. Depuis janvier, je fais noter tous les cavaliers qui le passent, à quelle heure et dans quel sens. Capitaine."),
      ENTRE("capitaine", "neutre"),
      N("Le capitaine entre avec deux gardes. Sorel se lève de lui-même. Il demande seulement qu'on ne prévienne pas sa femme avant le soir."),
      SORT("capitaine"), SORT("conseiller2"),
      P("Depuis janvier. Elle ne m'en a pas parlé. Je ne savais rien des lettres de Sorel.")
    ]),
    SI(e => A_(e).L === 1, [
      D("alexandra", "neutre", "C'est possible, messire de Sorel. Pour en avoir le cœur net, vous resterez au château jusqu'à la fin de la guerre, avec votre famille, comme mon invité. Vos hommes partiront avec le capitaine."),
      N("Sorel s'incline. Il a compris qu'elle se méfie, pas qu'elle sait. La semaine suivante, ses deux fils quittent son fief de nuit avec quarante lances et prennent la route de Varenne."),
      SORT("conseiller2"),
      P("Elle tient le père. Les fils lui ont échappé. C'est mieux que rien, mais quarante lances, ce n'est pas rien non plus.")
    ]),
    SI(e => A_(e).L === 0, [
      D("alexandra", "neutre", "La Colonie ne partira pas, messire. Il faudra faire avec elle. Vos hommes, s'il vous plaît."),
      D("conseiller2", "neutre", "Naturellement, Votre Grâce."),
      N("Trois jours plus tard, Sorel quitte son fief de nuit avec toute sa maison et cent vingt lances. Il ouvre aux gens de Ferrand la route de l'est, par Hautbois."),
      SORT("conseiller2"),
      P("Elle surveillait Ferrand. Moi aussi. Ni l'une ni l'autre n'avons pensé à surveiller les barons.")
    ]),
    SI(e => A_(e).barons > 0 && A_(e).E < 2, [
      N(e => A_(e).barons > 1 ? "Avant la fin du mois, " + A_(e).barons + " barons de l'est envoient des lettres d'excuses à la place de leurs hommes. Leurs terres touchent Germie." : "Avant la fin du mois, un baron de l'est envoie une lettre d'excuses à la place de ses hommes. Ses terres touchent Germie.")
    ]),
    SORT("baron"), SORT("alexandra"),
    ALLER("c11r_levee")
  ]);

  LC.scene("c11r_levee", { acte: 49, titre: "La Levée", lieu: "pre-levee", nomLieu: "Le pré sous le château, la levée", tenue: "colonie", garde: "forte", presents: [] }, [
    N(e => "Le 20 mars, la levée se rassemble dans le pré sous le château. " + A_(e).levee + " hommes ont été appelés : des fermes, des moulins, des forges, des quatre villages du col et du reste du duché."),
    ENTRE("capitaine", "neutre"), ENTRE("alexandra", "neutre"),
    SI(e => A_(e).D === 2, [
      N("Ils sont rangés par fief, puis par centaines, puis par groupes de dix avec un chef de dizaine qui sait au moins écrire son nom. Chacun a un numéro cousu sur la manche. La distribution des piques se fait sans bousculade."),
      N("Depuis une semaine, chaque matin, ils font les mêmes exercices : se mettre en ligne, avancer de vingt pas, s'arrêter, baisser les piques, les relever. Ils trouvent ça ridicule. Ils le font de mieux en mieux."),
      D("capitaine", "neutre", "Les dizaines, c'est elle qui les a voulues. Je lui ai dit que ça ne s'était jamais fait ici. Elle m'a répondu que ça se faisait ailleurs, et que ça marchait."),
      P("Ailleurs, c'est dans les manuels de la Colonie. Je lui en faisais lire des passages quand elle avait onze ans, pour qu'elle apprenne l'allemand.")
    ]),
    SI(e => A_(e).D === 1, [
      N("Ils sont rangés par fief, à peu près. On se dispute pour savoir quel village marche devant. Le capitaine crie, ça se calme une heure, puis ça recommence."),
      D("capitaine", "colereCri", "En ligne ! Je veux une ligne ! Une pique, on la tient droite, ce n'est pas une fourche !"),
      N("Alexandra passe à cheval le long des rangs. Ceux qu'elle longe se redressent, et se relâchent dès qu'elle est passée.")
    ]),
    SI(e => A_(e).D === 0, [
      N("C'est une foule. Ils sont venus avec leurs propres outils, leurs chiens, et leurs disputes de voisinage. Les gardes du château essaient de les compter et doivent s'y reprendre trois fois."),
      D("capitaine", "fatigue", "Des hommes, on en aura, Votre Grâce. Une armée, je ne suis pas sûr."),
      N("Alexandra hoche la tête. Elle regarde le pré pendant un long moment sans rien ordonner.")
    ]),
    N(e => A_(e).desertes > 0 ? "Dans la semaine, " + A_(e).desertes + " hommes rentrent chez eux pendant la nuit, en passant par les haies. Il en reste " + A_(e).tenus + "." : "Personne ne part. Le dernier soir, ils sont " + A_(e).tenus + ", plus une dizaine de garçons trop jeunes, renvoyés trois fois, revenus trois fois."),
    SI(e => d(e).prepArmes === "quarante", [
      N("À l'écart, au bout du pré, quarante hommes apprennent à se coucher dans l'herbe et à tirer au fusil. Licht et le Feldwebel de la colonne passent derrière eux. Les détonations s'entendent dans toute la vallée, et les autres s'arrêtent pour regarder.")
    ]),
    SI(e => d(e).prepCivils === "requisition", [
      N("Les hommes des villages du col se tiennent un peu à part. On leur a pris leurs chevaux il y a dix jours contre des bons de la Colonie. Ils sont venus quand même, et ne lèvent pas les yeux quand un uniforme passe.")
    ]),
    SI(e => d(e).prepCivils === "evacues", [
      N("Les hommes des villages du col sont rangés les premiers. Leurs familles dorment dans les granges du château et leur grain est dans les caves.")
    ]),
    SORT("capitaine"),
    ALLER("c11r_defenses")
  ]);

  LC.scene("c11r_defenses", { acte: 49, lieu: "remparts-hiver", nomLieu: "Les remparts, puis le gué de la Sorne", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le 25, Alexandra fait à cheval le tour des défenses avec le capitaine, et demande à Adelheid de les accompagner. Elle ne lui demande pas son avis en chemin."),
    ENTRE("alexandra", "neutre"),
    SI(e => A_(e).L === 2, [
      N("Au gué, des pieux plantés en biais sous l'eau, invisibles quand le courant est fort. Sur les trois crêtes autour de la vallée, des bûchers prêts, et un homme avec un briquet à côté de chacun. Un feu : Germie passe le col. Deux : il passe par l'est. Trois : il est dans la vallée."),
      N("Le grain n'est pas tout au château. Il est réparti dans quatre caves de fermes, dont une seule est connue des barons. Les puits du bourg sont gardés jour et nuit."),
      SI(e => d(e).prepGenie === "gue", [N("Au gué, les pionniers ont posé leurs mines la semaine précédente. Alexandra a fait déplacer ses pieux de dix mètres pour ne pas les gêner, après avoir demandé le plan des mines au lieutenant. Il le lui a donné sans en parler à Karl.")]),
      D("alexandra", "neutre", e => "Si les murs tombent, " + appel(e) + ", on se replie par la forêt jusqu'au gisement. J'ai fait dégager le chemin. Vous tiendrez les puits jusqu'au bout, c'est votre ordre. Nous irons là où vous tenez."),
      P("Un plan de repli. Au conseil, personne n'en a parlé. Elle l'a préparé sans en parler à personne, pour que les barons ne se disent pas qu'elle s'attend à perdre.")
    ]),
    SI(e => A_(e).L === 1, [
      N("Au gué, un fossé fraîchement creusé et des charrettes renversées en travers du chemin. Le grain est dans les caves du château : deux mois en rationnant."),
      D("alexandra", "neutre", e => "Ce n'est pas assez, " + appel(e) + ". Il manque quelque chose, je le sens, mais je ne vois pas quoi. Si tu as une idée, c'est le moment."),
      A("neutre", "Tes réserves sont toutes au même endroit. S'il y a un incendie dans les caves, tu n'as plus rien."),
      D("alexandra", "neutre", "…D'accord. On en déplacera une partie demain.")
    ]),
    SI(e => A_(e).L === 0, [
      N("Au gué, rien. Elle compte sur les murs, qui ont tenu contre Reyon. Elle leur fait confiance, comme son père."),
      D("alexandra", "neutre", "Les murs ont trois siècles. Le capitaine dit que Germie n'a pas de quoi les ouvrir."),
      N("Le capitaine regarde ses mains sur les rênes. Il sait que Ferrand a des ingénieurs de siège."),
      P("Il ne le lui dira pas. Elle a l'air trop sûre d'elle, et il ne veut pas la contredire devant moi. Je pourrais le lui dire. Je voulais voir si elle le trouverait seule.")
    ]),
    SI(e => d(e).prepChar === "chateau", [N("Derrière la porte principale, le char est sous une bâche, le canon dans l'axe de la voûte. Les gardes en passant posent la main sur le blindage, pour la chance.")]),
    SORT("alexandra"),
    ALLER("c11r_feux")
  ]);

  LC.scene("c11r_feux", { acte: 49, lieu: "muraille-nuit", nomLieu: "Le chemin de ronde, la dernière nuit de mars", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("La dernière nuit de mars, le pré sous le château est couvert de feux de camp. La levée dort dehors. On entend des chansons jusque sur le chemin de ronde."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra monte seule, sans garde. Elle s'accoude au parapet à côté d'Adelheid. Pendant un moment, elles regardent les feux sans parler."),
    SI(e => A_(e).E === 2, [
      N("En bas, on chante « Rouge est la pierre de Vermillon », la chanson du gué d'il y a sept ans. Puis une autre, que personne ne connaissait la semaine dernière, sur une duchesse aux yeux verts qui sait le nom de chaque baron."),
      D("alexandra", "neutre", e => "Tu as entendu la deuxième ? C'est le fils du forgeron de Sainte-Aube qui l'a faite. Elle est mauvaise. Ils la chantent quand même, " + appel(e) + "."),
      D("alexandra", "neutre", "Ils ne vont pas se battre pour la Colonie. Ils vont se battre pour les gens qui sont autour du même feu. Je préfère ça. On ne déserte pas devant ses voisins.")
    ]),
    SI(e => A_(e).E === 1, [
      N("On chante un peu, puis plus du tout. Vers minuit, les feux baissent et on parle bas : de Varenne, des chevaliers de Ferrand, de ceux qui sont morts au siège."),
      D("alexandra", "neutre", e => "Ils ont peur, " + appel(e) + ". Moi aussi. Je ne sais pas quoi leur dire."),
      A("neutre", "Il n'y a rien à dire qui fasse passer la peur. Ce qui aide, c'est d'avoir quelque chose à faire avec ses mains. Donne-leur des tâches le matin."),
      D("alexandra", "neutre", "Et toi, tu as peur ?"),
      A("neutre", "Oui.")
    ]),
    SI(e => A_(e).E === 0, [
      N("On ne chante pas. Chaque village a son propre feu, à distance des autres. Vers onze heures, une bagarre éclate entre ceux de la vallée et ceux de l'est ; les gardes les séparent avec le manche de leurs piques."),
      D("alexandra", "froide", "Ils ne s'aiment pas entre eux, et ils ne m'aiment pas beaucoup non plus. Ça ne fait rien. Ils ont plus peur de Ferrand que de moi, et pour une bataille, ça suffira."),
      P("J'aurais pu le dire moi-même. Mot pour mot, il y a deux ans. Je ne sais pas si je dois en être fière.")
    ]),
    D("alexandra", "neutre", "Je sais ce que tu as fait de ton côté. Les casemates, le char, les mines. Le lieutenant me l'a dit. Toi, tu ne m'as rien dit."),
    D("alexandra", "neutre", "Moi non plus, je ne t'ai rien dit. On a préparé la même guerre chacune de notre côté, sans se parler. Je ne sais pas si c'est une bonne chose."),
    CHOIX([
      { t: "« Tu l'es. Depuis Trières, au moins. »", tag: "Égale", effets: { alexandra: 3 }, suite: [
        A("neutre", "Je ne t'ai rien dit parce que tu n'avais pas besoin de moi pour ça. Depuis Trières, au moins. Je m'en suis rendu compte tard."),
        D("alexandra", "neutre", "Tard comment ?"),
        A("neutre", "Au conseil, quand tu as fait appeler le capitaine.")
      ] },
      { t: "« Pas encore. Mais tu as fait ce que j'aurais fait. »", tag: "Pas encore", effets: { traits: { discipline: 0 }, alexandra: -1 }, suite: [
        A("neutre", "Je voulais voir ce que tu ferais sans moi. Tu as fait à peu près ce que j'aurais fait."),
        D("alexandra", "neutre", "À peu près ?"),
        A("neutre", "On en reparlera quand ce sera fini."),
        N("Alexandra hoche la tête. Elle ne pose pas d'autre question.")
      ] },
      { t: "Ne rien dire. Lui poser la main sur l'épaule.", tag: "Silence", effets: { alexandra: 2, traits: { empathie: 0 } }, suite: [
        N("Adelheid pose la main sur son épaule. Alexandra ne bouge pas, puis incline la tête jusqu'à toucher le gant avec sa joue. Elles restent comme ça jusqu'à ce que les feux d'en bas commencent à s'éteindre.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c11r_veille")
  ]);
})();
