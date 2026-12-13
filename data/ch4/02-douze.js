/* Chapitre IV — Les années : douze ans. Le moulin brûlé, « Adel », la deuxième lettre du roi. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, role, lotharLa, appel, Appel } = LC.c4;

  LC.scene("c4_hiver_douze", { acte: 15, lieu: "halle", nomLieu: "La halle aux grains, l'hiver", garde: "forte", presents: ["intendant:inquiet", "paysan:triste"] }, [
    N("L'hiver suivant, les premiers villageois viennent à la porte du château. Ils ne viennent pas pour la taille. Ils viennent pour le grain."),
    D("paysan", "triste", "Le moulin de Pierremont a brûlé, monseigneur l'intendant. Une bande, la nuit de la Saint-Nicolas. Ils ont pris la farine et ils ont mis le feu au reste."),
    D("paysan", "triste", "On a des semences pour le printemps. On n'a rien pour aller jusqu'au printemps."),
    D("intendant", "inquiet", "Les greniers du château nourrissent la garnison et la maison ducale. Je ne peux pas ouvrir les greniers à chaque village qui a eu un malheur."),
    P("Le nouvel intendant. Il écrit petit et propre. Il compte juste. Il a raison, et ça ne nourrit personne."),
    SI(e => d(e).meunierParti, [P("Le fils du meunier de Pierremont est parti à la Saint-Michel. À la place de Lothar. Il n'y avait plus personne au moulin pour le défendre.", "triste")]),
    N("Alexandra est là. Elle accompagne sa préceptrice pour la leçon d'arithmétique pratique : compter des sacs. Elle a entendu."),
    ENTRE("alexandra", "determination"),
    D("alexandra", "determination", "Combien il y a de sacs, dans la halle ?"),
    D("intendant", "neutre", "Trois cent douze, jeune dame."),
    D("alexandra", "neutre", "Et Pierremont, c'est combien de gens ?"),
    D("paysan", "surprise", "…Quatre-vingts, jeune dame. Avec les enfants."),
    N("Alexandra se tourne vers sa préceptrice. Elle a déjà fait le calcul. Elle veut savoir si elle a le droit de le dire."),
    CHOIX([
      { t: "« Faites votre calcul à voix haute. Ensuite allez le présenter à votre père. »", tag: "Responsabilité", effets: { alexandra: 4, traits: { empathie: 1, lucidite: 1 }, colonie: -2, drapeaux: { greniersOuverts: true } }, suite: [
        A("neutre", "Faites votre calcul à voix haute. Tout le monde ici a le droit de l'entendre."),
        D("alexandra", "determination", "Quatre-vingts personnes, une livre par jour, cent jours jusqu'aux semailles. Huit mille livres. Ça fait… quarante sacs. Il en reste deux cent soixante-douze."),
        D("intendant", "inquiet", "Et si un autre moulin brûle ? Et puis un autre ?"),
        D("alexandra", "neutre", "Alors on refera le calcul."),
        N("Le soir, l'héritière présente ses chiffres au Duc, sur une feuille propre. Le Duc les lit deux fois. Il signe."),
        P("Quarante sacs. Pierremont mangera cet hiver. Et le grenier du château a commencé à fondre, et c'est ma leçon qui l'a ouvert."),
        SI(e => LC.c4.agentLa(e), [P("Vogel le saura demain. « N'empêchez rien. » J'ai empêché quarante sacs.")])
      ] },
      { t: "« Calculez aussi ce qui se passe l'an prochain, si vous donnez cette année. »", tag: "Prévoyance", effets: { traits: { lucidite: 2 }, alexandra: 1, drapeaux: { greniersPret: true } }, suite: [
        A("neutre", "Calculez aussi l'hiver prochain. Et celui d'après. Ce que vous donnez aujourd'hui ne sera plus là demain."),
        N("Alexandra calcule. Longtemps. Ses lèvres bougent. Puis elle relève la tête, et ce n'est pas le visage d'une enfant qui obéit."),
        D("alexandra", "determination", "Alors on ne donne pas. On prête. Quarante sacs maintenant, et Pierremont rend quarante-quatre à la récolte. Comme ça le grenier ne fond pas."),
        D("intendant", "surprise", "…Un prêt en nature. Avec un intérêt d'un dixième. Monseigneur votre père n'a jamais fait ça."),
        D("alexandra", "neutre", "Monseigneur mon père n'avait pas de préceptrice."),
        P("Elle a inventé l'usure en une minute. Elle a nourri un village et protégé le grenier. Et elle a fait un débiteur de chaque famille de Pierremont.")
      ] },
      { t: "« Le grain contre du travail. Ils reconstruisent le moulin, on les nourrit pendant le chantier. »", tag: "Organisation", effets: { traits: { discipline: 1, lucidite: 1 }, colonie: 2, rel: { duc: 1 }, drapeaux: { corveeMoulin: true } }, suite: [
        A("neutre", "Personne ne mange sans travailler. Le moulin est à reconstruire. Le château fournit le bois et le grain, Pierremont fournit les bras."),
        D("paysan", "neutre", "…En hiver, mademoiselle ? Le sol est gelé."),
        A("neutre", "Le bois, lui, ne l'est pas."),
        N("On rebâtit le moulin de Pierremont dans la neige. Trois hommes se blessent. Un meurt d'un refroidissement. Au printemps, la roue tourne."),
        D("alexandra", "neutre", "Ils travaillaient pour manger. C'était juste, non ?"),
        P("C'était efficace. Elle ne fait pas encore la différence. C'est moi qui la lui ai effacée.")
      ] },
      { t: "Ne rien dire. Laisser l'intendant décider.", tag: "Retrait", effets: { colonie: 3, alexandra: -3, traits: { discipline: 1 } }, suite: [
        A("neutre", "Ce n'est pas notre décision, jeune duchesse. Nous comptons des sacs. L'intendant compte les hivers."),
        D("alexandra", "colere", "Mais ils vont avoir faim !"),
        D("intendant", "fatigue", "Je donnerai dix sacs. Dix. C'est tout ce que je peux."),
        N("Le paysan repart avec dix sacs et une charrette trop grande. Alexandra ne dit plus un mot de la leçon. Elle compte les sacs, comme demandé, en silence."),
        P("Elle a eu raison et elle a perdu. Elle se souviendra de qui était à côté d'elle quand elle a perdu. N'empêchez rien.")
      ] }
    ]),
    SORT("paysan"), SORT("intendant"),
    N("Ce même hiver, deux autres villages sont attaqués. Berin, puis les granges de Malvau. Les bandes s'enhardissent : elles savent que les meilleurs gardes sont partis."),
    SI(e => d(e).alexandraSaitMalvau, [D("alexandra", "triste", "Malvau. Encore. Ils n'ont pas eu le temps de reconstruire.")]),
    SORT("alexandra"),
    ALLER("c4_adel")
  ]);

  LC.scene("c4_adel", { acte: 15, lieu: "etude", nomLieu: "Salle d'étude, les douze ans", garde: "faible", presents: ["alexandra:joie"] }, [
    EFFETS({ drapeaux: { ageAlex: 12 } }),
    N("Douze ans. Au printemps, la couturière du château doit reprendre toutes les robes d'Alexandra : elle a pris une main depuis l'automne. Elle se cogne aux montants de portes qu'elle passait sans y penser."),
    N("Elle entre dans l'étude le matin de son anniversaire, s'assied, ouvre son cahier. Et elle dit, sans lever les yeux :"),
    D("alexandra", "neutre", "Bonjour, Adel. Tu as bien dormi ?"),
    P("Tu. Et un prénom coupé en deux."),
    N("Elle n'a pas levé les yeux. Mais sa plume ne bouge pas. Elle attend."),
    D("alexandra", "determination", "J'ai douze ans. Clovis dit tu à tout le monde, même au chapelain. Toi tu me dis vous et moi je te dis vous, et on se voit tous les jours depuis trois ans. C'est bête."),
    SI(e => d(e).appelleSophie, [P("Je l'appelle Sophie quand nous sommes seules. Elle a attendu deux ans pour me rendre la monnaie.")]),
    CHOIX([
      { t: "« …Bonjour, petite duchesse. J'ai bien dormi. »", tag: "Accepter", effets: { alexandra: 5, soupcons: 2, traits: { empathie: 1 }, drapeaux: { appelleAdel: true } }, suite: [
        A("neutre", "J'ai bien dormi. Merci."),
        N("Alexandra lève enfin la tête. Elle sourit, d'un sourire qui ne demande plus la permission."),
        D("alexandra", "joie", "Adel. Ça te va bien. C'est court. Comme toi quand tu es fâchée."),
        P("Je ne l'ai pas corrigée. Ça s'entendra dans les couloirs. Une servante, puis la Duchesse, puis le capitaine. « Adel. » Comme une sœur. Comme quelqu'un de la maison."),
        P("C'est exactement ce que le Gouverneur voulait. Je ne sais pas pourquoi ça me serre la gorge.")
      ] },
      { t: "« Adelheid. Pas Adel. Mais le tu, je vous l'accorde. »", tag: "Compromis", effets: { alexandra: 2, traits: { discipline: 1 }, drapeaux: { appelleAdelheid: true } }, suite: [
        A("neutre", "Le tu, je vous l'accorde. Adelheid, entier. Je ne suis pas un chien qu'on siffle."),
        D("alexandra", "moue", "Adel, c'est pas pour un chien. C'est pour quelqu'un qu'on aime bien."),
        A("neutre", "Adelheid."),
        D("alexandra", "neutre", "…D'accord, Adelheid. Tu as bien dormi, Adelheid ?"),
        P("Elle répète mon prénom trois fois par phrase, pour bien me montrer que c'est long. Elle a douze ans. Elle a de l'humour. Je n'avais pas prévu l'humour.")
      ] },
      { t: "« Mademoiselle Stein. Et vous me vouvoierez. Une héritière tient ses distances. »", tag: "Distance", effets: { alexandra: -5, soupcons: -3, traits: { discipline: 2 }, drapeaux: { appelleAdel: false, appelleAdelheid: false, distanceStein: true } }, suite: [
        A("neutre", "Mademoiselle Stein. Et vous me vouvoierez, comme hier. Une héritière tient ses distances avec ceux qui la servent."),
        N("Alexandra pose sa plume. Elle regarde sa préceptrice droit dans les yeux, longtemps, comme on lui a appris à le faire avec un adversaire."),
        D("alexandra", "froide", "Bien, mademoiselle Stein. Tu as raison, mademoiselle Stein."),
        P("Le vouvoiement a disparu quand même. Il ne reste que le « mademoiselle », pour me faire comprendre qu'elle obéit au mot et pas à l'idée."),
        P("Elle me désobéit avec mes propres armes. Je devrais être fière. Je le suis, à peu près.")
      ] }
    ]),
    N("La leçon reprend. Le cahier, les déclinaisons de la langue de Germie, la carte. Rien n'a changé. Tout a changé."),
    N("À midi, Clovis passe la tête par la porte. Il tient un chat roux sous le bras, le chat du château, celui qui n'appartient à personne."),
    ENTRE("clovis", "joie"),
    D("clovis", "joie", "Sophie ! J'ai attrapé le chat ! Tu viens jouer ? Il sait sauter dans le seau !"),
    D("alexandra", "neutre", "Plus tard, Clovis. On travaille."),
    D("clovis", "moue", "Tu dis toujours plus tard."),
    N("Il repart. Le chat s'échappe dans l'escalier. On l'entend courir derrière, puis plus rien."),
    P("Elle a pris mes horaires, mes distances, mon « plus tard ». Lui, il n'a personne pour lui apprendre à attendre."),
    SORT("clovis"),
    SORT("alexandra"),
    ALLER("c4_reyon_bureau")
  ]);

  LC.scene("c4_reyon_bureau", { acte: 15, lieu: "bureau", nomLieu: "Cabinet du Duc, un été sans pluie", garde: "forte", presents: ["duc:fatigue"] }, [
    N("L'été de ses douze ans, il ne pleut pas d'avril à la fin juillet. Les puits du bourg baissent d'un pied. Le blé monte court et jaunit trop tôt."),
    N("Un soir, le Duc fait appeler la préceptrice dans son cabinet. Il ne l'a pas fait depuis la nuit de l'hiver, celle où il parlait de loups."),
    D("duc", "fatigue", "Asseyez-vous, mademoiselle. Je ne vous demande pas un avis de préceptrice. Je vous demande un avis d'étrangère. Quelqu'un qui n'a pas d'oncle à la cour de Reyon."),
    N("Il pousse une lettre vers elle. Le sceau rouge, déjà brisé."),
    D("duc", "neutre", "Le roi augmente la taille royale d'un quart. Pour la guerre. Et il veut trente chevaux, avant l'automne. Il n'y a pas trente chevaux de guerre dans tout le duché. Il le sait."),
    P("Il le sait. Il veut que le Duc refuse. Un refus, c'est une rébellion, et une rébellion se punit par une confiscation."),
    SI(e => d(e).ducConseille, [D("duc", "neutre", "L'hiver dernier, vous m'avez parlé d'amis que le loup n'attend pas. Je n'en ai pas trouvé.")]),
    CHOIX([
      { t: "« Payez. Vendez de l'argenterie, envoyez des chevaux de trait. Gagnez du temps. »", tag: "Patience", effets: { colonie: 3, rel: { duc: 1 }, drapeaux: { conseilPayer: true } }, suite: [
        A("neutre", "Payez. Vendez l'argenterie de la grande salle. Envoyez trente chevaux, même de trait : le roi n'a pas écrit « de guerre ». Gagnez du temps."),
        D("duc", "triste", "Du temps pour quoi ?"),
        A("neutre", "Pour que la guerre contre Germie commence. Un roi en guerre a d'autres soucis que ses vassaux de l'est."),
        D("duc", "fatigue", "…L'argenterie de ma mère."),
        N("Trois semaines plus tard, trente chevaux partent vers l'ouest, et deux charrettes de chandeliers vers les orfèvres de la capitale."),
        P("Je l'ai conseillé loyalement. Et chaque chandelier vendu nous rapproche du jour où il n'aura plus rien à vendre.")
      ] },
      { t: "« Écrivez au roi de Germie. Discrètement. Un vassal qui a deux maîtres n'en a aucun. »", tag: "Audace", effets: e => e.rel.duc >= 3 ? { colonie: 3, rel: { duc: -1 }, soupcons: 2, drapeaux: { ideeGermie: true } } : { colonie: 2, rel: { duc: -3 }, soupcons: 5 }, suite: [
        A("neutre", "Écrivez à Germie. Pas pour trahir. Pour savoir ce qu'on vous offrirait, le jour où Reyon vous lâchera."),
        D("duc", "colere", "Vous me demandez de trahir mon roi. Dans ma propre maison."),
        SI(e => e.rel.duc >= 3, [
          D("duc", "fatigue", "…Et vous n'êtes pas la première à y penser. Je l'ai pensé, moi. Cette nuit. Et la nuit d'avant."),
          D("duc", "neutre", "Non. Pas encore. Mais n'en parlez à personne, mademoiselle. Pas même à ma fille."),
          P("Pas encore. Il a dit pas encore.")
        ], [
          D("duc", "colere", "Sortez. Et que je ne vous entende plus jamais prononcer le nom de Germie sous mon toit."),
          P("Trop tôt. Il fallait qu'il ait plus peur. Il ne m'oubliera pas, mais pour de mauvaises raisons.")
        ])
      ] },
      { t: "« D'autres que Reyon pourraient vous aider. Ma patrie, par exemple. »", tag: "Précipitation", effets: { soupcons: 6, colonie: 1, rel: { duc: -1 }, drapeaux: { coloniePrononcee: true } }, suite: [
        A("neutre", "Monseigneur, d'autres que Reyon ont des chevaux et de l'argent. Ma patrie, par exemple, cherche des amis dans ces vallées."),
        D("duc", "mefiance", "Votre patrie. Ces gens des montagnes qui ont rasé une forêt en une semaine."),
        D("duc", "neutre", "Je ne sais rien d'eux, mademoiselle. Sauf vous. Et vous ne m'avez jamais parlé d'eux en trois ans."),
        D("duc", "fatigue", "Je n'emprunte pas à des inconnus. Mon père disait que l'inconnu prête à la semaine et reprend à la génération."),
        P("Trop tôt. Beaucoup trop tôt. Il fallait que ce soit lui qui le demande. Et maintenant il sait que je l'ai proposé.")
      ] },
      { t: "Renvoyer la question : « Que dirait Alexandra ? Demandez-lui. »", tag: "Héritière", effets: { alexandra: 2, traits: { lucidite: 2 }, rel: { duc: 1 }, drapeaux: { ducDemandeFille: true } }, suite: [
        A("neutre", "Demandez à votre fille, monseigneur. Je l'ai formée pour ça. Si elle se trompe, je vous le dirai."),
        N("Le Duc hésite. Puis il fait appeler Alexandra. Elle arrive en chemise de nuit, un châle sur les épaules, les yeux encore lourds."),
        ENTRE("alexandra", "fatigue"),
        N("Il lui lit la lettre. Elle écoute. Elle demande deux fois le nombre de chevaux."),
        D("alexandra", "determination", "Il veut que tu dises non, papa. Alors tu dis oui. Tu envoies trente chevaux. Des chevaux de trait, il a pas dit lesquels. Et tu écris que tu es très honoré de servir."),
        D("duc", "surprise", "…Très honoré."),
        D("alexandra", "neutre", "Comme ça il peut rien te reprocher. Et il sait que tu sais."),
        N("Le Duc regarde sa fille comme on regarde quelqu'un qu'on n'a pas vu entrer."),
        P("Elle a trouvé la même réponse que moi. Plus vite. Et elle y a ajouté la politesse, qui est la forme la plus méchante de la soumission."),
        SORT("alexandra"),
        EFFETS({ drapeaux: { conseilPayer: true } })
      ] }
    ]),
    N("Il ne pleut toujours pas. Dans la cour, les dalles chauffent assez pour qu'on les sente à travers les semelles."),
    ALLER("c4_treize")
  ]);
})();
