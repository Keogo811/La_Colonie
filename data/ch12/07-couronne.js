/* Chapitre XII — acte 57 : la paix avec Ferrand, le royaume de Vermhen (ou le duché renforcé), la dernière radio.
   Vermhen : Vermillon germanisé, augmenté de Reyon que Ferrand cède pour récupérer Varenne. Alexandra reine, Adel première conseillère. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, ducMort, vivant, A_, B, et, issue } = LC.c12;
  const vermhenPossible = e => issue(e) === "ecrase" && B(e).envahir && B(e).varennePrise && B(e).conquete >= 4;
  LC.c12.vermhenPossible = vermhenPossible;

  LC.scene("c12r_paix", { acte: 57, titre: "Ferrand", lieu: "tente-duc", nomLieu: "La borne de la frontière", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N(e => issue(e) === "tenu" ? "Ferrand demande une trêve le 12. On se retrouve à la borne de la frontière le 14, sous une tente, sans tables : il n'a pas voulu qu'on s'assoie." : "Ferrand demande à négocier le 19. On monte une tente à la borne de la frontière, avec une table, deux bancs, et une cruche d'eau qu'on ne boit pas."),
    ENTRE("roi-germie", "mefiance"),
    N(e => "Ferrand II de Germie a la cinquantaine, une barbe auburn où le gris gagne depuis l'automne, et cette façon de regarder les choses comme un marchand regarde une marchandise. " + (issue(e) === "ecrase" ? "Il est venu avec douze cavaliers. Il n'en a plus beaucoup d'autres." : "Il est venu avec cent cavaliers et il les a laissés à cinq cents pas, pour qu'on les voie.")),
    SI(e => !ducMort(e), [ENTRE("duc", "neutre")]),
    ENTRE("alexandra", "neutre"),
    D("roi-germie", "neutre", e => "La duchesse de Vermillon et la demoiselle des étrangers. Je ne savais pas laquelle des deux saluer en premier. J'ai demandé à mon héraut. Il ne savait pas non plus." + (B(e).reponseHeraut === "garde" ? " Il est vrai que vous l'avez gardé une semaine dans une tour. Il n'a pas eu le temps d'y réfléchir." : "")),
    SI(e => issue(e) === "tenu", [
      D("roi-germie", "neutre", "Je repars. Vous le savez, puisque vous m'avez regardé partir. Je laisse dans votre vallée quatre mille hommes que je ne pourrai pas remplacer d'ici trois ans. Vous en avez perdu combien ? Six cents ? Et ceux-là, vous les remplacerez quand ?"),
      D("roi-germie", "sourireCruel", "Je vous propose une trêve d'un an. Je rends les prisonniers que j'ai, vous rendez les miens. Ensuite, on verra qui a le plus de fils."),
      CHOIX([
        { t: "Accepter la trêve d'un an. On a tenu, c'est ce qu'on voulait.", tag: "La trêve", effets: { colonie: 1, fn: e => { B(e).paix = "treve"; } }, suite: [
          A("neutre", "Un an. Les prisonniers contre les prisonniers. Et le baron de Sorel, s'il est chez vous, reste chez vous. On ne le veut plus."),
          D("roi-germie", "rire", "Ah, Sorel. Il est chez moi. Je ne sais pas non plus ce que je vais en faire."),
          N("On signe sur la table, à deux plumes. Ferrand signe comme un homme qui signe beaucoup de choses et qui en oublie la moitié.")
        ] },
        { t: "Refuser. Pas de trêve. Qu'il retourne chez lui en sachant que la Colonie ne signe pas avec ceux qui l'ont attaquée.", tag: "Refuser", effets: { colonie: 3, alexandra: -2, fn: e => { B(e).paix = "rien"; } }, suite: [
          A("neutre", "Pas de trêve. Vous êtes venu, vous êtes reparti. Si vous revenez, vous repartirez encore. Il n'y a rien à signer."),
          D("roi-germie", "colereFroide", "Alors je reviendrai."),
          D("alexandra", "neutre", "Revenez. Je ferai creuser le pré pour vos hommes, je ne voudrais pas manquer de terre."),
          N("Ferrand la regarde, puis se lève et sort. Ses cavaliers repartent au trot vers le col.")
        ] }
      ])
    ]),
    SI(e => issue(e) !== "tenu" && !B(e).varennePrise, [
      D("roi-germie", "neutre", "J'ai perdu mon armée dans votre pré. Je ne vais pas vous faire croire le contraire, vous l'avez comptée."),
      D("roi-germie", "neutre", e => B(e).envahir ? "Vous avez Saint-Lié et la route. Vous n'avez pas Varenne. Je vous offre ce qui se paie : trente mille écus, les prisonniers, et Sorel enchaîné. Vous rendez Saint-Lié." : "Vous êtes restée à la borne. C'est rare. Je vous offre ce qui se paie : trente mille écus, les prisonniers, et Sorel enchaîné."),
      CHOIX([
        { t: "Prendre l'argent, les prisonniers et Sorel. Une victoire qu'on peut compter.", tag: "L'indemnité", effets: { colonie: 2, alexandra: 2, fn: e => { B(e).paix = "indemnite"; } }, suite: [
          A("neutre", "Trente mille. La moitié en argent, la moitié en grain, livrée au château avant la moisson. Sorel, vivant. C'est la duchesse qui le jugera."),
          D("roi-germie", "neutre", "Vous savez négocier pour une femme qui fabrique des machines."),
          A("neutre", "Je ne fabrique rien."),
          N("Sorel arrive deux jours plus tard au château, enchaîné sur une charrette. Il a beaucoup maigri. Alexandra ne va pas le voir le premier jour.")
        ] },
        { t: "Exiger en plus la vallée haute de la Sorne. Qu'il perde de la terre, pas seulement de l'argent.", tag: "La terre", effets: { colonie: 3, fn: e => { B(e).paix = "vallee"; } }, suite: [
          A("neutre", "L'argent, les prisonniers, Sorel. Et la vallée haute de la Sorne, de la borne jusqu'au moulin de Saint-Lié. Ses villages paieront leurs taxes à Vermillon."),
          D("roi-germie", "colereFroide", "Six villages."),
          A("neutre", "Six villages, oui. Vous en aviez douze mille hommes la semaine dernière."),
          N("Il signe. Il prend son temps pour le faire, et il regarde Alexandra pendant tout ce temps, pas Adelheid. Il a compris de qui il aurait à se méfier dans dix ans.")
        ] }
      ])
    ]),
    SI(e => B(e).varennePrise, [
      D("roi-germie", "neutre", "Vous avez Varenne. Varenne, c'est la foire aux draps, c'est un tiers de ce qui rentre dans mon trésor. Sans elle, mes barons de l'est ne me paieront plus. Dans deux ans, je n'ai plus de royaume."),
      D("roi-germie", "neutre", "Je veux Varenne. Dites-moi ce que vous voulez à la place."),
      P("Il a dit « à la place ». Il est venu pour donner quelque chose. Il faut lui faire dire quoi."),
      A("neutre", "Reyon."),
      N("Le silence dans la tente dure assez longtemps pour qu'on entende les chevaux de l'escorte dehors."),
      D("roi-germie", "colereFroide", "Reyon m'a coûté deux ans de guerre et mon frère."),
      A("neutre", "Varenne vous rapporte plus que Reyon. Reyon vous coûte une garnison, et les Reyonnais vous détestent. Ils ont jeté leur pique à la Sorne dès qu'on leur a promis du pain. Vous le savez, vos sergents en ont pendu quatre à un chêne."),
      SI(vermhenPossible, [
        N("Ferrand regarde la carte qu'Anselme a dessinée et qui est posée sur la table, avec Varenne entourée à l'encre. Il regarde longtemps. Puis il pose l'index sur Reyon."),
        D("roi-germie", "neutre", "Reyon. Le comté, la ville, les deux vallées. Je ne garde que la forteresse de la Roche, à la frontière. Je garde aussi mon titre : roi de Germie et de Reyon. Vous ne m'enlèverez pas un mot de mes chartes."),
        A("neutre", "Gardez le mot. On prendra le reste."),
        EFFETS({ fn: e => { B(e).paix = "reyon"; } })
      ], [
        D("roi-germie", "neutre", "Non. Pas Reyon. Je n'ai plus d'armée, c'est vrai, mais vous non plus n'en avez pas assez pour tenir Varenne et Reyon à la fois. Votre levée rentre aux semailles. Dans un mois, vous serez deux cents dans une ville de trois mille qui égorge vos officiers dans les ruelles."),
        D("roi-germie", "neutre", "Je vous rachète Varenne. Cinquante mille écus, la vallée haute de la Sorne, et Sorel."),
        N("Les chiffres sont justes. Adelheid les a faits elle-même la veille, et il le voit à sa figure."),
        CHOIX([
          { t: "Accepter. Cinquante mille écus, six villages et Sorel, c'est plus que ce qu'on espérait en mars.", tag: "Vendre Varenne", effets: { colonie: 2, alexandra: 2, fn: e => { B(e).paix = "rachat"; } }, suite: [
            SI(e => B(e).anselme === "prevot", [
              A("neutre", "Cinquante mille. Varenne garde ses chartes et le prévôt que j'y ai mis. Vous ne le toucherez pas."),
              D("roi-germie", "rire", "Votre cartographe ? Gardez-le. Je ne veux pas d'un homme qui a déjà changé de maître une fois."),
              N("Anselme rentre à Vermillon avec la colonne. Il a été prévôt dix jours.")
            ], [
              A("neutre", "Cinquante mille. Varenne garde ses chartes, et vous ne pendrez personne pour nous avoir ouvert les portes."),
              D("roi-germie", "neutre", "Chez moi, je pends qui je veux. Je ne vais pas commencer par des drapiers qui me paient.")
            ]),
            N("On signe. Le soir, à la radio, Trières annonce « une paix victorieuse dans le sud ». La colonne évacue Varenne le 25. Les drapiers la regardent partir sans montrer s'ils sont tristes ou contents.")
          ] },
          { t: "Refuser. On garde Varenne, en protectorat. Il reviendra la chercher s'il ose.", tag: "Garder Varenne", effets: { colonie: 4, alexandra: -1, fn: e => { B(e).paix = "varenne"; } }, suite: [
            A("neutre", "Non. Varenne reste à nous, avec sa foire. Elle paiera ses taxes à Vermillon et ses draps passeront à Trières. Si vous voulez la reprendre, il vous faudra une armée, et vous n'en avez plus."),
            D("roi-germie", "sourireCruel", "Pas cette année."),
            N("Il sort sans signer. Il n'y a pas de paix, seulement une frontière qui a bougé et qu'il faudra tenir.")
          ] }
        ])
      ])
    ]),
    SORT("roi-germie"), SORT("alexandra"), SORT("duc"),
    SI(e => B(e).paix === "reyon", [ALLER("c12r_couronne")], [ALLER("c12r_retour")])
  ]);

  // le royaume, ou le duché
  LC.scene("c12r_couronne", { acte: 57, titre: "Vermhen", lieu: "grande-salle", nomLieu: "Vermillon, la grande salle, le 1er mai", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le 24 avril, les Reyonnais apprennent qu'ils ne sont plus à Ferrand. À Reyon, on sonne les cloches pendant une journée entière. Ce n'est pas pour Vermillon. C'est contre Ferrand. Ça revient au même, pour l'instant."),
    N("Le 26, la Direktorin Achenhaus appelle pour la première fois de jour."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", "Stein. Berlin a lu votre rapport. Berlin a lu aussi le traité de la borne, deux fois. On me demande ce que je compte faire d'un duché qui a doublé de taille en trois semaines et qui obéit à une enfant de seize ans."),
    V("La Direktorin Achenhaus", "Je n'ai pas encore répondu. Je vous demande votre avis. Ensuite, je déciderai, et Berlin signera. Comme toujours."),
    P("Un duché, Vermillon et Reyon. Ou autre chose, qui ne soit ni à Ferrand, ni au Conseil de la Coalition, ni à personne d'ici."),
    CHOIX([
      { t: "« Un royaume. Vermhen. Alexandra reine, sous la protection de la Colonie, et moi à côté d'elle. »", tag: "Vermhen", effets: { colonie: 6, alexandra: 4, fn: e => { d(e).vermhen = true; } }, suite: [
        A("neutre", "Un royaume, Frau Direktorin. Vermillon et Reyon. Il faut lui donner un nom que Berlin puisse écrire, et que les gens d'ici puissent prononcer. Vermhen."),
        A("neutre", "Alexandra reine. Moi, première conseillère. Une loi qui vient de Trières, une couronne d'ici. Les barons, les drapiers, les meuniers qui nous servent aujourd'hui ne servent pas des étrangers. Ils servent leur reine. Et leur reine sert la Colonie."),
        A("neutre", "Les autres royaumes de la Coalition ont un exemple : une souveraine d'ici qui a choisi notre côté et qui y a gagné. Tant qu'il n'y en avait pas, chacun d'eux n'avait que Trières à craindre. Maintenant, ils auront Vermhen à envier."),
        V("La Direktorin Achenhaus", "Vermhen. Ça sonne comme un nom de gare de marchandises. C'est bien, Berlin aimera."),
        V("La Direktorin Achenhaus", "Je transmets. Vous aurez la réponse dans trois jours. Préparez votre couronne en attendant, Stein, on ne sait jamais. Fin.")
      ] },
      { t: "« Un duché. Vermillon et Reyon, avec Alexandra duchesse. Un royaume, c'est un trône que Ferrand voudra reprendre. »", tag: "Le duché", effets: { colonie: 2, alexandra: 2, traits: { lucidite: 0.5 }, fn: e => { d(e).vermhen = false; } }, suite: [
        A("neutre", "Un duché, Frau Direktorin. Plus grand. Une couronne, ça attire les rois. Ferrand, la Coalition, Romen peut-être. Un duché qui a doublé, ça attire seulement des barons."),
        V("La Direktorin Achenhaus", "Prudent. Encore. J'aurais aimé un roi. Je dirai à Berlin que vous ne vouliez pas de couronne. Ça fera bon effet dans les journaux. Fin.")
      ] }
    ]),
    SI(e => d(e).vermhen, [
      N("Le 29, la réponse arrive. Berlin reconnaît « le royaume de Vermhen, allié et protégé du Reich ». Il y a un paragraphe sur les droits d'extraction du gisement, un autre sur la garnison, un autre sur la monnaie. Le mot « reine » n'apparaît qu'une seule fois, à la deuxième page."),
      N("Le 1er mai, dans la grande salle de Vermillon, on couronne Alexandra."),
      ENTRE("alexandra", "neutre"),
      N(e => "Il n'y a pas d'évêque : celui de Reyon a refusé de venir. " + (B(e).saintlie === "cure" ? "Le curé de Saint-Lié est là, parce qu'Alexandra l'a fait demander. C'est lui qui tient la couronne." : "C'est le chapelain du château qui tient la couronne. Il a les mains qui tremblent.") + " Il a fallu la fabriquer en quatre jours avec l'or de la chapelle et une partie de la vaisselle de Ferrand, laissée dans le pré."),
      N(e => "Dans la salle : les barons de Vermillon, " + (d(e).ducMort ? "" : "le vieux Duc, qui a refusé un siège, ") + "six seigneurs de Reyon qui ont fait trois jours de route, le bourgmestre de Varenne venu sans y être obligé, Anselme en habit neuf, " + (B(e).collabo ? "le meunier de Saint-Lié tout au fond, " : "") + "et, contre le mur, en uniforme, les soldats de la colonne et des pionniers. Karl est au premier rang de ceux-là."),
      SI(e => A_(e).E === 2, [
        N("Alexandra pose la couronne sur sa tête elle-même. Elle se tourne vers la salle. Elle ne dit pas qu'elle est reine. Elle lit la liste des morts du duché, du pré, de Hautbois, de la poterne, de Saint-Lié. Ça prend vingt minutes. Personne ne s'assoit."),
        N("À la fin, elle dit seulement : « Ils sont morts pour un duché. Ce royaume est à eux. »")
      ]),
      SI(e => A_(e).E < 2 && A_(e).D === 2, [
        N("Alexandra pose la couronne sur sa tête elle-même. Elle reçoit les serments un par un, debout. Elle fait répéter deux seigneurs de Reyon qui ont bafouillé. Elle ne sourit à personne. À la fin, la salle a compris qu'elle n'aurait pas à le refaire.")
      ]),
      SI(e => A_(e).E < 2 && A_(e).D < 2, [
        N("Alexandra pose la couronne sur sa tête elle-même. Elle est trop grande, il a fallu la garnir de feutre à l'intérieur. Elle reçoit les serments un par un. Sa voix tremble au premier, puis plus du tout.")
      ]),
      D("alexandra", "neutre", e => "Première conseillère du royaume de Vermhen. " + Appel(e) + " Stein. Approchez."),
      N("Adelheid s'approche. Alexandra lui passe au cou une chaîne d'argent avec un médaillon : un chêne coupé, et sur la souche, une tour. C'est la première fois qu'on voit ces armes. Elle les a dessinées elle-même."),
      SI(e => vivant(e) && d(e).romLicht >= 1, [
        N("Licht est au premier rang des soldats. Quand Alexandra passe devant lui pour sortir, elle ne s'arrête pas, mais elle ralentit.")
      ]),
      SI(e => d(e).lichtMort12, [
        N("Il manque quelqu'un au premier rang des soldats. Alexandra s'arrête à l'endroit où il aurait été, une seconde, puis elle continue.")
      ]),
      N("Dehors, la levée et la colonne crient ensemble « Vive la reine ! » et « Hoch ! », chacune dans sa langue. Pour la première fois, ça ne sonne pas comme deux cris différents."),
      P("Il faudra une loi pour les deux langues. Une monnaie, des poids et mesures. Les seigneurs de Reyon vont se plaindre dans un mois. Je commence demain à six heures."),
      SORT("alexandra")
    ], [
      N("Le 1er mai, dans la grande salle de Vermillon, les seigneurs de Reyon prêtent serment à la duchesse de Vermillon et de Reyon. Ça prend toute la matinée. Il n'y a pas de couronne, seulement la bague du duché, et un nouveau sceau qu'on a fait graver à Trières."),
      N("Dans la salle, les soldats de la colonne sont contre le mur, en uniforme. Le bourgmestre de Varenne n'est pas venu. Il a envoyé une lettre très polie."),
      P("Un duché deux fois plus grand, qui n'a pas de nom pour lui tout seul. Ça peut durer longtemps comme ça. Ou pas.")
    ]),
    ALLER("c12r_retour")
  ]);

  LC.scene("c12r_retour", { acte: 57, titre: "La Ligne des Puits", lieu: "station-radio", nomLieu: "La tour est, mai", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Au début du mois de mai, on remet le gisement en route. Le réservoir numéro un a une fissure qu'il faut souder. On comble le puits de Saint-Lié. Les pionniers recoulent le béton de la casemate nord, avec une plaque dans le mur, pour ceux qui y ont brûlé."),
    N(e => "Il reste dans le pré " + (issue(e) === "tenu" ? "des traces noires là où étaient les tonneaux" : "les carcasses des chariots de Ferrand") + ". Les paysans de la vallée labourent autour. L'année prochaine, ils laboureront dessus."),
    EFFET("radio"),
    V("Radio Trières", "…ici Trières. Le quarante et unième jour. La ligne des puits tient. Ce soir, le chœur de la deuxième division…"),
    N("« Heimat hinter dem Tor », encore. L'opérateur ne baisse plus le son. Personne ne vient plus dans l'escalier pour l'écouter. Tout le monde la connaît par cœur."),
    N("À onze heures moins dix, l'indicatif change."),
    V("La Direktorin Achenhaus", e => "Stein. Je n'ai que deux minutes. Ils ont attaqué six fois cette semaine. On en a encore pour un mois, au moins. " + (d(e).vermhen ? "Berlin parle de Vermhen dans ses discours. Ils ont trouvé une carte, ils mettent votre royaume en couleur sur les journaux. Ça m'amuse, je n'ai pas souvent l'occasion." : "Berlin a mis votre duché dans le communiqué. Trois lignes. C'est beaucoup.")),
    V("La Direktorin Achenhaus", "Vos morts, vous me les enverrez par écrit. Tous, les nôtres et les leurs, ceux de votre duchesse aussi. Je veux les compter moi-même. Fin."),
    N("Adelheid repose le casque. Elle prend une feuille, une plume, et commence la liste par le nom du pionnier Hauser, qui n'est pas mort. Elle le raye. Elle recommence."),
    FIN("c13_debut")
  ]);
})();
