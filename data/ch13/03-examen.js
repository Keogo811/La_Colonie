/* Chapitre XIII — acte 60 : le bureau de la Direktorin. Les félicitations (un détail à côté de la plaine), puis l'examen d'Alexandra.
   La note : la préparation (prep) + une réponse par trait (discipline, lucidité, empathie), de -1 à 2 selon le trait (LC.c13.pal).
   Adel peut répondre à sa place pour la discipline et l'empathie : la réponse compte 0, et la Direktorin le note.
   Moins de 2 : la Direktorin abat Alexandra, puis Adel si elle réplique. Échec dans les deux cas. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, A_, B, issue, C, roy, reyon, etat, pays, reine, maj, pal, ev, et, varenne } = LC.c13;
  const note = n => e => { C(e).note += n; };
  const repond = t => e => { const p = pal(e.traits[t]); C(e).note += p; (C(e).reponses = C(e).reponses || []).push(p); };
  const selon = (t, b2, b1, b0, bm) => SI(e => pal(e.traits[t]) === 2, b2, [SI(e => pal(e.traits[t]) === 1, b1, [SI(e => pal(e.traits[t]) === 0, b0, bm)])]);
  const aSaPlace = e => { (C(e).reponses = C(e).reponses || []).push("adel"); C(e).aSaPlace = (C(e).aSaPlace || 0) + 1; };

  LC.scene("c13r_examen", { acte: 60, titre: "L'Examen", lieu: "gouvernement-hall", nomLieu: "Le Gouvernement, le 21 juin au soir", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le soir, il y a une réception dans le grand hall du Gouvernement. Du vin du Rhin arrivé par le portail en avril, des petits pains au saumon fumé, un quatuor de la deuxième division. Les officiers parlent fort, les commissaires presque pas."),
    N("La Direktorin reste vingt minutes. Elle serre trente mains, n'en garde aucune plus de deux secondes, puis elle monte. Un quart d'heure plus tard, un ordonnance vient chercher Adelheid et Alexandra."),
    LIEU("bureau-eva"),
    ENTRE("eva", "neutre"),
    N("Le bureau n'a pas changé depuis l'hiver. Les portraits du Leader couvrent toujours trois murs, du plancher au plafond, dans des cadres de toutes les tailles. Sur le bureau, il y a une seule chemise cartonnée, fermée, et une lampe."),
    D("eva", "neutre", e => "Asseyez-vous, " + maj(e) + ". Pas vous, Stein. Vous restez près de la porte."),
    ENTRE("alexandra", "neutre"),
    D("eva", "neutre", e => {
      const i = issue(e), b = B(e);
      let t = { ecrase: "Germie. Vous avez détruit son armée dans un pré, avec cent hommes de la colonne, une levée de paysans et un char. Berlin a demandé deux fois si le chiffre des prisonniers n'avait pas un zéro de trop.", deroute: "Germie. Son armée s'est débandée dans votre vallée. Ferrand a mis deux semaines à retrouver ses barons, et il ne les a pas tous retrouvés.", tenu: "Germie. Vous avez tenu. Ferrand est reparti en ordre, ce qui veut dire qu'il reviendra en ordre. Mais vous avez tenu, et c'est ce que vous m'aviez promis." }[i];
      if (b.varennePrise) t += " Et Varenne, en trois jours.";
      if (roy(e)) t += " Et Berlin a un royaume de plus sur ses cartes. Ils l'ont colorié en vert, je ne sais pas pourquoi.";
      else if (reyon(e)) t += " Et un duché qui a doublé. Berlin aurait préféré une couronne. Moi aussi, un peu.";
      return t;
    }),
    D("eva", "neutre", "C'est bien, Stein. Je le pense."),
    D("eva", "neutre", "Ici, nous avions quatre-vingt-dix mille hommes devant les puits, et onze rois, si l'on compte les ducs qui se font appeler rois. Il en reste un, qui partira pour Berlin en octobre. Vous comprendrez que votre pré soit un détail. Un détail bien fait. Berlin parlera de la plaine pendant vingt ans, et de vous dans une note de bas de page."),
    P("Il y a des hommes de la colonne enterrés au pied de la tour est. Je ne le lui rappellerai pas. Elle a leurs noms : elle me les a demandés par écrit, tous."),
    N("La Direktorin ouvre la chemise cartonnée. Elle ne la lit pas. Elle regarde Alexandra."),
    D("eva", "neutre", e => "Je lis les rapports de Stein depuis sept ans, " + maj(e) + ". Elle écrit beaucoup sur vous. Certaines semaines, elle n'écrit que sur vous. Je voudrais vérifier."),
    D("eva", "neutre", e => "Comment va votre " + (roy(e) ? "royaume" : "duché") + " ?"),
    SI(e => C(e).prep === "chiffres", [
      D("alexandra", "neutre", e => { const a = A_(e), lev = Math.max(400, Math.round((a.tenus - 600) / 10) * 10), chev = Math.max(20, Math.round(a.chevaliers * 0.8));
        return (reyon(e) ? "Dix-neuf mille setiers de grain engrangés, Frau Direktorin, dont neuf mille à Reyon. " : "Onze mille setiers de grain engrangés, Frau Direktorin. ") + lev + " hommes de levée, dont " + chev + " chevaliers" + (reyon(e) ? ", sans compter Reyon. " : ". ") + (varenne(e) ? "La foire de Varenne a rapporté quatre cents écus en mai. " : "Les péages du pont ont rapporté quatre-vingts écus en mai. ") + "La garnison consomme…"; }),
      D("eva", "neutre", "Je ne vous ai pas demandé de chiffres."),
      N("Alexandra s'arrête au milieu de la phrase. Elle a encore la bouche ouverte sur le mot suivant."),
      D("eva", "neutre", "Vous les avez appris pour moi. Qui vous les a fait apprendre ?"),
      N("Alexandra ne répond pas. Elle ne regarde pas Adelheid non plus, et c'est pire que si elle l'avait regardée : elle s'en empêche, et ça se voit."),
      D("eva", "neutre", "Je vois. J'aurais préféré que vous les ayez appris pour votre pays."),
      EFFETS({ colonie: -2, fn: note(-1) })
    ]),
    SI(e => C(e).prep === "verite" && e.traits.lucidite >= 10, [
      D("alexandra", "neutre", e => "Il va mieux que celui du roi de Calden, Frau Direktorin. Mais vous ne m'avez pas fait venir de " + pays(e) + " pour me demander ça."),
      D("eva", "neutre", "Non."),
      N("La Direktorin referme la chemise. Elle n'en aura plus besoin, apparemment."),
      EFFETS({ fn: note(1) })
    ]),
    SI(e => C(e).prep === "verite" && e.traits.lucidite < 10, [
      D("alexandra", "neutre", "Bien, Frau Direktorin. Merci."),
      N("Elle se tient très droite, les mains à plat sur les genoux, comme le jour de son premier examen de latin, à neuf ans."),
      D("eva", "neutre", "Détendez-vous. Je ne vais pas vous manger. Pas ce soir.")
    ]),
    SI(e => C(e).prep === "rien" && e.traits.discipline >= 15, [
      D("alexandra", "neutre", "Il est fatigué, Frau Direktorin. Comme moi. Il dormira après la moisson. Moi aussi."),
      N("Elle a croisé les mains sur la table, sans les serrer. La Direktorin la regarde un moment de plus que nécessaire."),
      EFFETS({ fn: note(1) })
    ]),
    SI(e => C(e).prep === "rien" && e.traits.discipline < 15, [
      D("alexandra", "neutre", "Il va… bien. Il va bien, Frau Direktorin."),
      D("eva", "neutre", "Bien.")
    ]),

    // la discipline
    D("eva", "neutre", "Un de vos seigneurs refuse de livrer son grain à la garnison de la Colonie. Il dit que l'hiver sera dur et que ses paysans ont faim. C'est votre cousin. Que faites-vous ?"),
    CHOIX([
      { t: "Se taire. Laisser Alexandra répondre.", tag: "Se taire", suite: [
        EFFETS({ fn: repond("discipline") }),
        selon("discipline", [
          D("alexandra", "neutre", "Je prends le grain le jour même, avec ses propres hommes d'armes, pas avec vos soldats. Je lui laisse de quoi nourrir ses paysans jusqu'en mars, pas un setier de plus. Et je prends son fils aîné à la cour, comme page. Il le reverra quand il aura livré la récolte suivante."),
          D("eva", "neutre", "Avec ses propres hommes. Pourquoi ?"),
          D("alexandra", "neutre", "Pour que ce soit moi qui le prenne, Frau Direktorin. Pas vous."),
          D("eva", "neutre", "Bien.")
        ], [
          D("alexandra", "neutre", "Je prends le grain. Ensuite, je lui parle, pour qu'il comprenne que je n'avais pas le choix."),
          D("eva", "neutre", "Vous aviez le choix. Mais vous avez pris le grain. C'est correct.")
        ], [
          D("alexandra", "neutre", "Je lui écrirais d'abord. Il a peut-être raison, pour l'hiver. Je ferais compter ses greniers."),
          D("eva", "neutre", "Et pendant qu'on compte, la garnison mange quoi ?"),
          N("Alexandra ouvre la bouche, la referme.")
        ], [
          D("alexandra", "peur", "Je… je ne sais pas, Frau Direktorin. C'est mon cousin."),
          D("eva", "neutre", "Ce n'est pas une réponse. C'est un lien de parenté.")
        ])
      ] },
      { t: "Répondre à sa place, avant qu'elle hésite.", tag: "Répondre", effets: { colonie: -1, alexandra: -1, fn: et(ev(-1), aSaPlace) }, suite: [
        A("neutre", "Elle prend le grain, Frau Direktorin, et elle…"),
        D("eva", "neutre", "Je ne vous ai rien demandé, Stein."),
        N("Elle ne s'est pas retournée. Elle regarde toujours Alexandra."),
        D("eva", "neutre", "C'est ce que vous auriez dit ?"),
        D("alexandra", "neutre", "Oui, Frau Direktorin."),
        D("eva", "neutre", "Alors pourquoi ne l'avez-vous pas dit ?")
      ] }
    ]),

    // la lucidité
    D("eva", "neutre", "Stein, vous vous taisez pour celle-ci. Même si vous en mourez d'envie."),
    D("eva", "neutre", "Ferrand de Germie. Que fera-t-il dans deux ans ?"),
    EFFETS({ fn: repond("lucidite") }),
    selon("lucidite", [
      D("alexandra", "neutre", "Il ne reviendra pas par le col, il y a laissé ses chevaliers. Il paiera ses barons de l'est avec ce qui lui reste, il achètera de l'acier à Romen, et il attendra."),
      D("alexandra", "neutre", e => "Il attendra que vous partiez. Il sait que vous partirez. Tout le monde ici le sait. " + (reyon(e) ? "Ce jour-là, il passera par Reyon, quand les Reyonnais auront oublié qu'ils le détestaient. Ça leur prendra deux ans, à peu près." : "Ce jour-là, il reviendra avec des fils qui auront grandi et des chevaliers qui n'auront jamais vu un char. Ça lui prendra deux ans, à peu près.")),
      N("La Direktorin ne bouge pas. Puis elle pose son stylo, très doucement, à côté de la chemise."),
      D("eva", "neutre", "Qui vous a dit que je partirais ?"),
      D("alexandra", "neutre", "Personne, Frau Direktorin. Vous regardez votre montre."),
      N("Il y a un silence. Adelheid ne respire plus, ou presque. La Direktorin tourne la tête vers elle, pour la première fois depuis le début : pour voir si c'est elle qui a appris ça à Alexandra. Ce n'est pas elle."),
      D("eva", "neutre", "Continuez."),
      D("alexandra", "neutre", "C'est tout."),
      D("eva", "neutre", "C'est assez.")
    ], [
      D("alexandra", "neutre", "Il se vengera. Il refera une armée et il reviendra, par le col ou par Reyon. Il faudra garder les deux."),
      D("eva", "neutre", "Quand ?"),
      D("alexandra", "neutre", "Dans deux ans. Trois."),
      D("eva", "neutre", "Plutôt deux. Mais oui.")
    ], [
      D("alexandra", "neutre", "Il a perdu son armée, Frau Direktorin. Il ne reviendra pas de sitôt."),
      D("eva", "neutre", "Il a perdu une armée. Il a gardé ses fils, ses mines, son trésor et sa rancune. Vous êtes jeune.")
    ], [
      D("alexandra", "neutre", "Il demandera la paix pour de bon. Il a eu peur."),
      D("eva", "neutre", "Il a eu peur. C'est précisément pour ça qu'il reviendra.")
    ]),

    // l'empathie, vue par la Direktorin : un outil de gouvernement
    SI(e => C(e).marcy === "arret", [
      D("eva", "neutre", "Vous vous êtes arrêtée quarante minutes sur la route d'Ostrelle pour une femme de Marcy. Le sergent l'a noté. Je voudrais savoir à quoi ça vous a servi. Et plus généralement : vos paysans vous aiment-ils ?")
    ], [
      D("eva", "neutre", e => "Dernière question, " + maj(e) + ". Vos paysans vous aiment-ils ? Et à quoi ça vous sert ?")
    ]),
    CHOIX([
      { t: "Se taire. Laisser Alexandra répondre.", tag: "Se taire", suite: [
        EFFETS({ fn: repond("empathie") }),
        selon("empathie", [
          SI(e => C(e).marcy === "arret", [D("alexandra", "neutre", "La sœur de cette femme habite Reyon. Dans un mois, tout Reyon saura que je me suis arrêtée sur la route d'Ostrelle. Ça ne m'a coûté que quarante minutes.")]),
          D("alexandra", "neutre", "Assez pour qu'une trentaine de vos soldats suffisent à tenir un pays où Ferrand en aurait mis mille. Ce que je ne dépense pas en garnisons, je le mets dans les routes. Et ils savent que je connais le nom de leurs morts. Il est plus difficile de trahir quelqu'un qui connaît votre nom."),
          D("eva", "neutre", "Vous calculez avec ça. Bien. C'est rare, à votre âge. C'est rare au mien.")
        ], [
          D("alexandra", "neutre", e => "Certains. Ceux de Vermillon. " + (reyon(e) ? "Ceux de Reyon, pas encore. " : "") + "Ils m'acclament parce que je ne suis pas Ferrand. Ce n'est pas la même chose."),
          D("eva", "neutre", "Non, ce n'est pas la même chose. C'est déjà ça.")
        ], [
          D("alexandra", "neutre", "Ils me craignent. Ça suffit."),
          D("eva", "neutre", "Ça ne suffit jamais. La peur coûte des garnisons, et je n'en ai pas à vous prêter.")
        ], [
          D("alexandra", "neutre", "Je ne sais pas. Je ne leur ai pas demandé."),
          D("eva", "neutre", "On ne demande pas. On sait.")
        ])
      ] },
      { t: "Répondre à sa place.", tag: "Répondre", effets: { colonie: -1, alexandra: -1, fn: et(ev(-1), aSaPlace) }, suite: [
        A("neutre", "Ils l'aiment, Frau Direktorin. Ils savent qu'elle…"),
        D("eva", "neutre", e => C(e).aSaPlace > 1 ? "Deux fois, Stein. Vous la tenez en laisse, ou elle ne tient pas debout seule. Je n'ai pas encore décidé laquelle des deux me déplaît le plus." : "Je ne vous ai rien demandé, Stein. Qui gouverne, là-bas : " + reine(e) + ", ou vous ?"),
        N("Alexandra a baissé les yeux sur ses mains.")
      ] }
    ]),

    // le verdict
    SI(e => C(e).note >= 2, [
      N("La Direktorin referme la chemise et la pose sur la pile, à gauche, avec les autres. Elle n'a rien écrit dedans."),
      SI(e => C(e).note >= 5, [
        D("eva", "neutre", "Stein. Vous avez fait du bon travail. Je le dis rarement. Je l'écrirai, ce qui est plus rare."),
        D("eva", "neutre", "Votre père recevra une lettre de moi. Il pourra la montrer à ses voisins."),
        EFFETS({ famille: 4, colonie: 3, fn: ev(2) })
      ], [
        D("eva", "neutre", "Elle fera l'affaire.")
      ]),
      D("eva", "neutre", "Demain, je vous montre ce qu'on fait des vaincus. Après-demain, ce que vont faire les vainqueurs. Bonne nuit, Stein."),
      SORT("eva"),
      LIEU("couloir"),
      N("Dans le couloir, Alexandra marche jusqu'à l'escalier sans rien dire. Sur la première marche, elle s'arrête et s'appuie au mur."),
      SI(e => e.traits.discipline >= 12, [
        D("alexandra", "neutre", "J'ai faim. Il reste des petits pains, en bas, tu crois ?")
      ], [
        N("Ses mains tremblent. Elle les regarde trembler, comme si c'étaient celles de quelqu'un d'autre, puis elle les met dans son dos."),
        D("alexandra", "neutre", e => "Ne dis rien, " + appel(e) + ". Pas maintenant.")
      ]),
      SORT("alexandra"),
      ALLER("c13r_camp")
    ], [
      N("La Direktorin referme la chemise. Elle la pose bien droite devant elle, en alignant le bord sur celui du bureau."),
      D("eva", "neutre", e => "Stein. Je vous ai laissé sept ans avec elle. Sept ans, des livres, des leçons de tir, une guerre civile, deux batailles. Et " + etat(e) + " entre les mains depuis " + (roy(e) || reyon(e) ? "deux mois" : d(e).ducMort12 ? "la mort de son père, en avril" : d(e).ducMort ? "le siège" : "l'Épiphanie") + "."),
      D("eva", "neutre", "Ce que j'ai devant moi ne tiendrait pas un hiver sans vous. Et vous, je ne vous laisserai pas là-bas éternellement. C'est vous que je viens de juger. Vous l'aviez compris avant elle, je pense."),
      N("Elle ouvre le tiroir de gauche et en sort un pistolet, petit, noir. Elle ne se lève pas."),
      EFFET("tir"),
      N(e => "Le coup part à moins d'un mètre. Alexandra tombe de la chaise sur le côté, sans un cri. On n'entend que sa tête sur le parquet." + (roy(e) ? " Sa couronne roule sous le bureau et s'arrête contre le pied de la lampe." : "")),
      EFFET("sang"),
      SORT("alexandra"),
      D("eva", "neutre", e => "Berlin aura un communiqué : une fièvre, attrapée sur la route d'Ostrelle. Il y en a beaucoup en été, avec tous ces morts. " + (roy(e) ? "Vermhen" : "Le duché") + " aura un commissaire. Vous, Stein, je ne sais pas encore."),
      CHOIX([
        { t: "Répliquer.", tag: "Répliquer", suite: [
          A("colere", "Vous venez de tuer la seule personne qui pouvait tenir le sud sans…"),
          EFFET("tir"),
          ECHEC("Sommairement", [
            "Adelheid n'a pas le temps de finir sa phrase.",
            "Le lendemain, Trières annonce que la souveraine de Vermillon et l'officière allemande qui l'avait élevée sont mortes d'une fièvre contractée sur la route d'Ostrelle. Les deux cercueils partent pour le sud le même jour, fermés.",
            "Près de Hambourg, un fermier reçoit une lettre à en-tête de la Direction de la Colonie. Elle est signée à la main. Elle ne dit pas de quoi est morte sa fille, seulement qu'elle a servi.",
            "La Direktorin jugeait Alexandra sur ce qu'Adelheid lui avait appris en sept ans : sa discipline, sa lucidité, son empathie. Il en fallait davantage."
          ])
        ] },
        { t: "Se taire.", tag: "Se taire", suite: [
          N("Adelheid ne dit rien. La Direktorin range le pistolet dans le tiroir, sonne, et demande à l'ordonnance qui entre d'apporter une couverture."),
          ECHEC("Une fièvre d'été", [
            "Le communiqué parle d'une fièvre. Le 1er juillet, le sud reçoit un commissaire, une garnison de deux mille hommes et un drapeau de plus au mât de la tour est.",
            "Adelheid rentre au sud avec le cercueil fermé. Elle reste un mois à Vermillon, le temps de remettre les registres. Puis on la rappelle à Trières, dans un bureau du troisième étage où l'on classe les rapports des autres.",
            "La Direktorin jugeait Alexandra sur ce qu'Adelheid lui avait appris en sept ans : sa discipline, sa lucidité, son empathie. Il en fallait davantage."
          ])
        ] }
      ])
    ])
  ]);
})();
