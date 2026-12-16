/* Chapitre XI — route radicale, acte 49 : ce qu'Alexandra prépare de son côté pour le duché.
   Le joueur n'y touche pas : tout dépend des traits qu'il lui a donnés depuis le chapitre I (discipline, lucidité, empathie).
   Adelheid regarde. Les scènes intermédiaires (Licht, la famille ducale, Clovis) gardent quelques choix, sans effet sur la levée. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant, chef, Chef, prepAlex } = LC.c11;
  const A_ = e => d(e).prepAlex || prepAlex(e);

  LC.scene("c11r_soiree", { acte: 49, titre: "La Duchesse", lieu: "cour-hiver", nomLieu: "La cour, au crépuscule", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    EFFETS({ fn: e => { e.drapeaux.prepAlex = prepAlex(e); } }),
    N("Le soir du 6 mars, en traversant la cour, Adelheid voit de la lumière à toutes les fenêtres de l'aile du conseil. Des chevaux qu'elle ne connaît pas sont attachés aux anneaux du mur. Des selles de barons."),
    P(e => "Je ne lui ai rien dit de ce que je fais. Elle ne m'a rien dit de ce qu'elle fait. " + (ducMort(e) ? "Elle est duchesse." : "Le Duc lui a donné la levée, devant moi, en disant : « Tu comptes mieux que moi. »") + " Je lui ai appris à compter. On va voir ce qu'elle compte."),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      N("Licht est assis sur le marchepied du char, sa gamelle sur les genoux. Il ne mange pas. Il regarde les fenêtres éclairées, lui aussi."),
      D("licht", "neutre", "Elle m'a demandé combien de temps il faut pour apprendre à un paysan à tenir une pique contre un cheval. J'ai dit que je ne savais pas, que je suis tankiste. Elle a dit : « Alors trouve-moi quelqu'un qui sait. » J'ai trouvé le capitaine."),
      D("licht", "neutre", "Elle est différente depuis Trières, Adel. Pas plus dure. Plus… rapide. Elle ne demande plus la permission. Elle demande l'information."),
      CHOIX([
        { t: "« C'est ce que je lui ai appris. »", tag: "Fierté", effets: { traits: { discipline: 0 } }, suite: [
          A("neutre", "C'est ce que je lui ai appris, Lili. Demander ce qui sert."),
          D("licht", "neutre", "Je sais. Elle parle comme toi, quelquefois. Ça me fait drôle. Comme si j'avais deux sœurs, dont une qui ne me ressemble pas.")
        ] },
        { t: "« Tu la regardes beaucoup, ces temps-ci. »", tag: "Taquiner", effets: { fn: rom("romLicht", 0.4) }, suite: [
          A("joie", "Tu la regardes beaucoup, ces temps-ci."),
          N("Licht rougit jusqu'aux oreilles, ce qui, au froid, se voit beaucoup."),
          D("licht", "moue", "Je regarde la fenêtre. Il y a de la lumière. C'est rare, la lumière, ici, en mars."),
          A("neutre", "Bien sûr.")
        ] },
        { t: "« Ne t'attache pas, Lili. Pas maintenant. »", tag: "Prévenir", effets: { fn: rom("romLicht", -0.4), traits: { discipline: 0 } }, suite: [
          A("neutre", "Ne t'attache pas. Pas cette année. Dans six semaines, l'un de vous deux sera peut-être obligé de choisir entre l'autre et autre chose."),
          D("licht", "triste", "Tu dis ça pour elle, ou pour moi ?"),
          A("neutre", "Pour les deux. Surtout pour moi."),
          N("Il hoche la tête. Il reprend sa gamelle. Il ne mange toujours pas.")
        ] }
      ]),
      SORT("licht")
    ]),
    SI(e => !ducMort(e), [
      ENTRE("duc", "fatigue"),
      N("Le Duc sort de l'aile du conseil, seul, pour respirer. Il a vieilli depuis le siège. Il porte encore son manteau bleu brodé d'or, mais il le boutonne mal."),
      D("duc", "neutre", "Elle a fait venir les neuf barons, Oberleutnant. Neuf. Moi, je n'en ai jamais réuni plus de six dans la même salle sans qu'il y ait un duel avant le dessert."),
      D("duc", "neutre", "Je lui ai laissé ma place au bout de la table. Je me suis assis sur le côté. Ils l'ont regardée, puis moi. J'ai fait semblant de m'intéresser au vin. Ils ont compris."),
      A("neutre", "C'était généreux, Excellence."),
      D("duc", "neutre", "Non. C'était lucide. Je compte mal, je dors mal, et je ne sais pas ce qu'est un char. Elle, si. Vous lui avez appris ça. Je ne sais pas encore si je dois vous en remercier."),
      SORT("duc")
    ], [
      ENTRE("duchesse", "inquiet"),
      N("La Duchesse sort de l'aile du conseil, son voile relevé. Elle n'assiste plus aux conseils depuis que sa fille les préside. Elle attend dans le couloir, comme une mère attend à la porte d'une salle d'examen."),
      D("duchesse", "neutre", "Neuf barons. Mon mari n'en a jamais réuni plus de six. Elle les a fait asseoir selon l'ancienneté de leur fief, pas selon leur fortune. Ils n'ont pas su s'ils devaient se vexer."),
      D("duchesse", "neutre", "Je vous déteste depuis le premier jour, mademoiselle Stein. Je vous détesterai sans doute jusqu'au dernier. Mais ce soir, je suis contente qu'elle sache faire ça."),
      A("neutre", "Elle le savait peut-être avant moi, madame."),
      D("duchesse", "mepris", "Ne soyez pas modeste. Vous n'en avez pas l'habitude, et ça ne vous va pas."),
      SORT("duchesse")
    ]),
    ENTRE("clovis", "neutre"),
    N("Clovis traverse la cour en courant, une épée d'entraînement à la main, trop grande pour lui. Il a quatorze ans, maintenant. Il s'arrête net devant l'uniforme."),
    D("clovis", "neutre", "Ma sœur ne veut pas que je me batte. Elle dit que je suis l'héritier si elle meurt. C'est idiot. Si elle meurt, il n'y aura plus rien à hériter."),
    CHOIX([
      { t: "« Elle a raison. Un duché sans héritier, c'est un duché à prendre. »", tag: "Raisonner", effets: { traits: { lucidite: 0 } }, suite: [
        A("neutre", "Elle a raison, Clovis. Ferrand ne veut pas seulement le pétrole. Il veut un duché sans héritier, pour y mettre un des siens. Tu es ce qui l'en empêche. Ça ne se voit pas, mais c'est un poste de combat."),
        D("clovis", "moue", "Un poste de combat où on ne se bat pas."),
        A("neutre", "Les meilleurs.")
      ] },
      { t: "Lui corriger sa garde. Lui montrer comment tenir cette épée.", tag: "La garde", effets: { traits: { empathie: 0 } }, suite: [
        N("Adelheid lui prend le poignet et le remonte de trois doigts. Elle lui écarte le pied gauche d'une demi-semelle. L'épée cesse de pencher."),
        A("neutre", "Comme ça. Tu ne te battras pas cette année. Mais si un jour tu dois le faire, tu ne la tiendras plus comme un balai."),
        D("clovis", "surprise", "…Merci, mademoiselle Stein."),
        P("Il m'a appelée mademoiselle. Pas Oberleutnant. Il ne sait pas encore lire les galons.")
      ] }
    ]),
    SORT("clovis"),
    ALLER("c11r_conseil")
  ]);

  LC.scene("c11r_conseil", { acte: 49, lieu: "salle-conseil", nomLieu: "L'aile du conseil, les neuf barons", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Le lendemain, Alexandra fait demander l'Oberleutnant Stein au conseil. Pas pour parler : pour écouter. On lui a gardé une chaise contre le mur, derrière les barons, à l'endroit où l'on met d'habitude le greffier."),
    ENTRE("alexandra", "neutre"), ENTRE("conseiller2", "neutre"), ENTRE("baron", "neutre"),
    P("Elle m'a mise derrière eux. Ils ne me voient pas. Elle, si. Elle peut me regarder sans qu'ils le sachent. Elle a pensé à ça."),
    N("Alexandra est debout au bout de la table. Elle a une feuille devant elle, qu'elle ne lit pas. Elle parle sans élever la voix, comme quelqu'un qu'elle a beaucoup observé."),
    D("alexandra", "neutre", "Messires. Germie rassemble à Varenne. Il ne vient pas pour la plaine de Trières. Il vient pour nous. Je ne vous demande pas votre avis sur cette nouvelle. Je vous demande des hommes, du grain et des chevaux, par fief, avant le premier avril."),
    SI(e => A_(e).E === 2, [
      N("Elle fait le tour de la table. À chacun, elle dit quelque chose qui ne concerne que lui : le pont que son père a fait bâtir, le fils qui est mort au siège, la récolte de l'an dernier qu'il a partagée avec le village voisin."),
      N("Elle ne flatte personne. Elle se souvient. Les barons se tiennent plus droits à mesure qu'elle avance."),
      P("Je ne lui ai jamais appris ça. Je lui ai appris à observer les gens. Elle a décidé toute seule de leur montrer qu'elle les avait vus.")
    ]),
    SI(e => A_(e).E === 1, [
      N("Elle fait le tour de la table et rappelle à chacun ce qu'il doit au duché. Elle a raison sur tout. Certains baissent les yeux ; d'autres serrent les mâchoires."),
      P("Elle a raison, et elle le leur fait sentir. Ils obéiront. Ils ne l'aimeront pas pour ça.")
    ]),
    SI(e => A_(e).E === 0, [
      N("Elle lit les chiffres de chaque fief, à voix haute, sans un mot de plus. Le baron de Sorel s'agite sur sa chaise. Un autre regarde la fenêtre."),
      P("Elle traite des hommes comme des colonnes de chiffres. C'est moi qui lui ai appris ça aussi. Je ne lui ai pas appris que les colonnes se vexent.")
    ]),
    D("conseiller2", "neutre", "Votre Grâce. Avec tout le respect que je vous dois… Germie a toujours été l'ami de Vermillon. C'est la Colonie qu'il vient chercher, pas nous. Si la Colonie partait…"),
    SI(e => A_(e).L === 2, [
      D("alexandra", "froide", "Si la Colonie partait, messire de Sorel, Ferrand vous rendrait sans doute les deux moulins de Hautbois que vous lui avez promis par lettre, le 12 février. Il les a déjà. C'est le cadeau qu'il vous fait pour la porte de l'est."),
      N("Le silence tombe sur la table comme une couverture. Sorel ouvre la bouche. Il la referme."),
      D("alexandra", "neutre", "Votre courrier passe par le gué. Mes gens comptent les cavaliers qui passent le gué. Je n'ai pas eu besoin de la Colonie pour ça. Capitaine."),
      ENTRE("capitaine", "neutre"),
      N("Le capitaine entre avec deux gardes. Sorel ne résiste pas. Il demande seulement qu'on ne prévienne pas sa femme avant le soir."),
      SORT("capitaine"), SORT("conseiller2"),
      P("Je n'ai rien su du courrier de Sorel. Elle a fait compter les cavaliers du gué sans me le dire. Elle me l'a montré aujourd'hui, devant moi, en me mettant derrière eux.")
    ]),
    SI(e => A_(e).L === 1, [
      D("alexandra", "neutre", "C'est possible, messire de Sorel. Et c'est pour cela que vous resterez au château jusqu'à la fin de la guerre, avec votre famille, comme mon invité. Vos hommes partiront avec le capitaine."),
      N("Sorel s'incline. Il a compris qu'on le soupçonne, pas qu'on sait. Il passera la nuit à se demander combien elle sait. Ses deux fils, eux, partiront à Varenne la semaine suivante, à cheval, avec quarante lances de son fief."),
      SORT("conseiller2"),
      P("Elle l'a soupçonné. Elle n'a pas su. Elle a gardé le baron et perdu ses fils. C'est un bon coup à moitié.")
    ]),
    SI(e => A_(e).L === 0, [
      D("alexandra", "neutre", "La Colonie ne partira pas, messire. Nous ferons avec. Vos hommes, je vous prie."),
      D("conseiller2", "neutre", "Naturellement, Votre Grâce."),
      N("Trois jours plus tard, Sorel quitte son fief de nuit avec toute sa maison et ses cent vingt lances. Il ouvre aux gens de Ferrand la route de l'est, par Hautbois."),
      SORT("conseiller2"),
      P("Elle ne l'a pas vu venir. Moi non plus, je ne l'ai pas cherché. On a regardé Ferrand ; on n'a pas regardé la table.")
    ]),
    SI(e => A_(e).barons > 0 && A_(e).E < 2, [
      N(e => A_(e).barons > 1 ? "Avant la fin du mois, " + (A_(e).barons) + " barons auront envoyé des excuses au lieu d'hommes. Leurs fiefs sont à l'est, du côté de Germie. On les reverra peut-être sous une autre bannière." : "Avant la fin du mois, un baron de l'est enverra des excuses au lieu d'hommes. On le reverra peut-être sous une autre bannière.")
    ]),
    SORT("baron"), SORT("alexandra"),
    ALLER("c11r_levee")
  ]);

  LC.scene("c11r_levee", { acte: 49, titre: "La Levée", lieu: "cour-recrues", nomLieu: "Le pré sous le château, la levée", tenue: "colonie", garde: "forte", presents: [] }, [
    N(e => "Le 20 mars, la levée se rassemble dans le pré sous le château. " + A_(e).levee + " hommes sont appelés. Ils viennent des fermes, des moulins, des forges, des quatre villages du col et de tous les autres."),
    ENTRE("capitaine", "neutre"), ENTRE("alexandra", "neutre"),
    SI(e => A_(e).D === 2, [
      N("Ils sont rangés par fief, puis par cent, puis par dix, avec un chef de dix qui sait lire au moins son propre nom. Ils ont des numéros cousus sur la manche. Il n'y a pas de bousculade à la distribution des piques."),
      N("Chaque matin depuis une semaine, ils font la même chose : se ranger, avancer de vingt pas, s'arrêter, baisser les piques, relever les piques. Ils trouvent ça idiot. Ils le font de mieux en mieux."),
      D("capitaine", "neutre", "C'est elle qui a voulu les dizaines. J'ai dit que ça ne s'était jamais fait. Elle a dit que ça s'était fait ailleurs, et que ça avait gagné. Je n'ai pas demandé où."),
      P("Dans les manuels de la Colonie. Dans le manuel de la Direktorin que je lui faisais lire, à onze ans, en lui disant que c'était un livre d'histoire.")
    ]),
    SI(e => A_(e).D === 1, [
      N("Ils sont rangés par fief, à peu près. Il y a des disputes pour savoir qui marche derrière qui. Le capitaine crie, et ça se calme pour une heure."),
      D("capitaine", "colereCri", "En ligne ! En ligne, j'ai dit ! Une pique, ça se tient droit, ce n'est pas une fourche à foin !"),
      N("Alexandra passe les rangs à cheval. Partout où elle passe, ils se redressent. Partout où elle est passée, ils se relâchent.")
    ]),
    SI(e => A_(e).D === 0, [
      N("C'est une foule. Une foule armée, bruyante, qui a apporté ses propres outils, ses propres chiens et ses propres querelles de voisinage. Les gardes du château essaient de les compter et recommencent trois fois."),
      D("capitaine", "fatigue", "On aura des hommes, Votre Grâce. Je ne sais pas encore si on aura une armée."),
      N("Alexandra hoche la tête. Elle sait ce qu'il veut dire. Elle ne sait pas comment le réparer.")
    ]),
    N(e => A_(e).desertes > 0 ? "Avant la fin de la semaine, " + A_(e).desertes + " hommes seront repartis chez eux, la nuit, par les haies. Il en restera " + A_(e).tenus + "." : "Personne ne repart. Le dernier soir, il en reste " + A_(e).tenus + ", et une dizaine de garçons trop jeunes qu'on a renvoyés trois fois et qui sont revenus trois fois."),
    SI(e => d(e).prepArmes === "quarante", [
      N("Dans un coin du pré, à l'écart, quarante hommes apprennent à se coucher dans l'herbe et à tirer au fusil. Licht et le Feldwebel de la colonne passent entre eux. Les coups claquent sur toute la vallée. Les autres les regardent avec envie.")
    ]),
    SI(e => d(e).prepCivils === "requisition", [
      N("Les hommes des quatre villages du col se tiennent un peu à part. On leur a pris leurs chevaux, il y a dix jours, contre des bons de la Colonie. Ils sont venus quand même. Ils ne regardent pas l'uniforme quand il passe.")
    ]),
    SI(e => d(e).prepCivils === "evacues", [
      N("Les hommes des quatre villages du col sont les premiers rangés. Leurs familles dorment dans les granges du château, leur grain est dans les caves. Ils savent pour qui ils se battent, et ils savent qui les a fait descendre.")
    ]),
    SORT("capitaine"),
    ALLER("c11r_defenses")
  ]);

  LC.scene("c11r_defenses", { acte: 49, lieu: "remparts-hiver", nomLieu: "Les remparts, puis le gué de la Sorne", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Alexandra fait le tour des défenses à cheval, le 25, avec le capitaine. Elle demande à Adelheid de venir. Elle ne lui demande pas son avis. Elle lui montre."),
    ENTRE("alexandra", "neutre"),
    SI(e => A_(e).L === 2, [
      N("Au gué, des pieux plantés en biais sous l'eau, qu'on ne voit pas quand le courant est fort. Sur les trois crêtes autour de la vallée, des bûchers prêts, avec un homme et un briquet à côté de chacun. Un feu : Germie passe le col. Deux : il passe par l'est. Trois : il est dans la vallée."),
      N("Le grain n'est pas au château : il est dans quatre caves de fermes différentes, dont une seule est connue des barons. Les puits du bourg sont gardés jour et nuit. Personne ne les empoisonnera."),
      SI(e => d(e).prepGenie === "gue", [N("Au gué, justement, les pionniers de la Colonie ont posé leurs mines la semaine dernière. Alexandra a fait déplacer ses pieux de dix mètres, pour ne pas gêner. Elle a demandé le plan des mines au lieutenant. Il le lui a donné. Il ne l'a pas dit à Karl.")]),
      D("alexandra", "neutre", e => "Et si les murs tombent, " + appel(e) + ", il y a une route de repli par la forêt, jusqu'au gisement. Je l'ai fait débroussailler. La Colonie tiendra les puits. Nous irons là où la Colonie tient."),
      P("Elle a prévu la défaite. Personne ne prévoit la défaite, au conseil. Elle l'a prévue sans l'annoncer, comme on range une valise sous un lit.")
    ]),
    SI(e => A_(e).L === 1, [
      N("Au gué, un fossé fraîchement creusé et des chariots renversés en travers du chemin. Le grain est dans les caves du château. Il y en a pour deux mois, si on rationne."),
      D("alexandra", "neutre", e => "Ce n'est pas assez, " + appel(e) + ". Je le sais. Je ne sais pas encore ce qui manque. Je le saurai quand il sera là, et ce sera trop tard pour le creuser."),
      P("Elle sait ce qu'elle ne sait pas. C'est déjà la moitié du travail.")
    ]),
    SI(e => A_(e).L === 0, [
      N("Au gué, rien. Elle compte sur les murs. Les murs ont tenu contre Reyon ; elle a la même confiance en eux que son père."),
      D("alexandra", "neutre", "Les murs ont tenu trois siècles. Le capitaine dit que Germie n'a pas de quoi les ouvrir."),
      P("Germie a des ingénieurs qui savent faire des sièges. Le capitaine le sait. Il ne l'a pas dit, parce qu'elle a l'air si sûre d'elle. Moi non plus, je ne l'ai pas dit. J'ai voulu voir ce qu'elle verrait seule.")
    ]),
    SI(e => d(e).prepChar === "chateau", [N("Derrière la porte principale, le char, sous une bâche, le canon pointé vers la voûte. Les gardes du château se sont habitués à passer à côté. Ils le touchent pour la chance.")]),
    SORT("alexandra"),
    ALLER("c11r_feux")
  ]);

  LC.scene("c11r_feux", { acte: 49, lieu: "muraille-nuit", nomLieu: "Le chemin de ronde, la dernière nuit de mars", tenue: "colonie", nuit: true, garde: "forte", presents: [] }, [
    N("La dernière nuit de mars, il y a des feux partout dans le pré sous le château. La levée campe. On entend les chansons depuis le chemin de ronde."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra est montée sans escorte. Elle s'accoude au parapet, à côté de sa préceptrice. Elles regardent les feux en bas."),
    SI(e => A_(e).E === 2, [
      N("On chante « Rouge est la pierre de Vermillon », la chanson des soldats du gué, celle d'il y a sept ans. Puis une autre, que personne ne connaît, qui parle d'une duchesse aux yeux verts qui a compté les barons. Quelqu'un l'a inventée cette semaine."),
      D("alexandra", "neutre", e => "Ils ne se battront pas pour la Colonie, " + appel(e) + ". Ils le savent. Ils se battront pour les gens qui sont autour du même feu. C'est plus solide. Je les ai regardés une semaine. Je le sais."),
      P("Elle a raison. Ils tiendront tant qu'elle sera là. Et si elle tombe, ils tiendront pour elle. C'est la seule chose que la Colonie ne sait pas fabriquer.")
    ]),
    SI(e => A_(e).E === 1, [
      N("On chante, mais pas longtemps. Vers minuit, les feux baissent. On parle plus bas. On parle de Varenne, des chevaliers de Ferrand, de ceux de Reyon qui sont morts au siège."),
      D("alexandra", "neutre", e => "Ils ont peur, " + appel(e) + ". Moi aussi. Je ne sais pas quoi leur dire pour que ça passe. Je ne sais pas si ça passe."),
      A("neutre", "Ça ne passe pas. On apprend à marcher avec."),
      D("alexandra", "neutre", "C'est ce que tu fais, toi ?"),
      A("neutre", "Tous les jours, depuis Hambourg.")
    ]),
    SI(e => A_(e).E === 0, [
      N("On ne chante pas. Les feux sont petits, chacun autour du sien, par village. Une bagarre éclate vers onze heures entre ceux de la vallée et ceux de l'est. Les gardes la séparent à coups de manche de pique."),
      D("alexandra", "froide", "Ils ne s'aiment pas entre eux. Ils ne m'aiment pas beaucoup non plus. Ça n'a pas d'importance. Ils ont peur de Ferrand plus que de moi. Ça suffira pour une bataille."),
      P(e => "Elle a pris mon ton. Elle a mis mes mots, presque. Je l'entends dire ce que j'aurais dit, et ça me glace, ce soir, plus que les feux de Varenne.")
    ]),
    D("alexandra", "neutre", e => "Je sais ce que tu as fait de ton côté. Les casemates, le char, les mines. On me l'a dit. Tu ne me l'as pas dit."),
    D("alexandra", "neutre", "Je ne t'ai pas dit ce que je faisais non plus. On a préparé la même guerre, chacune dans son coin. Ça me fait peur, et en même temps, c'est la première fois que je me sens ton égale."),
    CHOIX([
      { t: "« Tu l'es. Depuis Trières, au moins. »", tag: "Égale", effets: { alexandra: 3 }, suite: [
        A("neutre", "Tu l'es. Depuis Trières, au moins. Peut-être avant. Je ne l'ai pas vu tout de suite."),
        D("alexandra", "neutre", "Tu ne l'as pas vu, ou tu ne voulais pas le voir ?"),
        A("neutre", "Les deux.")
      ] },
      { t: "« Pas encore. Mais tu as fait ce que j'aurais fait. »", tag: "Pas encore", effets: { traits: { discipline: 0 }, alexandra: -1 }, suite: [
        A("neutre", "Pas encore. Mais tu as fait ce que j'aurais fait. Sans moi. C'était le but."),
        D("alexandra", "neutre", "Le but de qui ? De la Colonie, ou le tien ?"),
        P("Je n'ai pas répondu. Elle n'attendait pas de réponse. Elle voulait que je sache qu'elle avait posé la question.")
      ] },
      { t: "Ne rien dire. Lui poser la main sur l'épaule.", tag: "Silence", effets: { alexandra: 2, traits: { empathie: 0 } }, suite: [
        N("Adelheid pose la main sur son épaule. Alexandra ne bouge pas. Puis elle penche la tête, à peine, jusqu'à toucher les doigts gantés avec sa joue. Elles restent comme ça jusqu'à ce que les feux d'en bas commencent à s'éteindre.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c11r_veille")
  ]);
})();
