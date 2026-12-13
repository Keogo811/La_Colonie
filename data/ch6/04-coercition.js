/* Chapitre VI — Acte 26, coercition : la table de guerre, l'offre de Karl, « nous attaquons seuls ». La veille du départ. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, blessee, rom } = LC.c6;
  const licht = e => !!d(e).lichtVient;

  LC.scene("c6_table", { acte: 26, titre: "Coercition", lieu: "salle-conseil", nomLieu: "La table de guerre", tenue: "colonie", garde: "forte", presents: ["duc:neutre", "capitaine:severe", "karl:neutre", "alexandra:neutre"] }, [
    N("La table de guerre sent la cire froide et le sang mal lavé."),
    N("Trois jours après le massacre, il en reste quelque chose dans l'air. Pas l'odeur : les servantes ont récuré. Autre chose. Une façon qu'ont les hommes d'éviter de regarder certaines chaises vides. Qui d'autre était complice ?"),
    SI(e => d(e).malvernMort, [N("La chaise du comte de Malvern est la plus évitée de toutes. On y voit encore, dans le bois, une marque plus sombre que les autres.")]),
    N("Le capitaine a dressé une carte sur la grande table. Des pions de bois marquent les positions connues. Le Duc se tient debout, les mains à plat sur le bord. Il regarde la carte comme on regarde quelque chose dont on ne saisit pas encore toute l'ampleur."),
    N("Alexandra est assise à l'écart. Une main sur la table, l'autre sur la manche noire d'Adelheid, debout à côté d'elle. Le regard sur la carte."),
    SI(e => d(e).alexBlessee, [N("Son avant-bras est bandé sous la manche. Elle ne s'en sert pas. Elle tient la manche de sa préceptrice de l'autre main.")]),
    D("duc", "neutre", "Nous devons fortifier. Les murailles nord sont les plus exposées. Les représailles de Reyon viendront par ce flanc. Si Reyon envoie une colonne par la route de Pierremont…"),
    D("alexandra", "neutre", "Ils n'enverront pas de colonne par la route de Pierremont. Je pense."),
    N("Tout le monde se tourne vers elle."),
    D("alexandra", "neutre", "Pas maintenant. Pas avant plusieurs semaines au moins."),
    D("capitaine", "neutre", "Tu ne peux pas savoir ça."),
    N("Il l'a dit sans méchanceté."),
    D("alexandra", "determination", "Germie. Ils sont en guerre contre Germie depuis le printemps. Leur armée principale est à l'ouest, sur le front de Varenne. Si Aldric de Montclair veut rappeler des troupes pour nous punir, il faut qu'il le demande au roi, que le roi arbitre, que les régiments se mettent en marche depuis l'ouest. Ça leur prendra du temps."),
    SI(e => d(e).lettreGermie === "donnee" || d(e).lettreGermie === "lue", [P("La lettre verte. Elle y a appris où était le front. Le cadet de Germie lui a donné une carte sans le savoir. Ou en le sachant.")]),
    D("duc", "neutre", "Combien ?"),
    D("alexandra", "neutre", "Je ne sais pas précisément. Les conseillers peuvent calculer."),
    D("karl", "joie", "Deux semaines. Une au pire, d'après les renseignements de ma patrie."),
    N("Le Duc se redresse légèrement. Il réfléchit."),
    D("duc", "neutre", "Alors tu proposes de profiter de ce délai pour nous fortifier…"),
    D("alexandra", "determination", "Non. Je propose plutôt d'attaquer."),
    N("Cette fois, la stupéfaction prend la salle. Le capitaine ouvre la bouche. La referme."),
    D("conseiller2", "inquiet", "Jeune duchesse, vos conseils se sont souvent révélés justes. Mais ne laissez pas votre témérité prendre le dessus."),
    D("duc", "neutre", "Attaquer…"),
    N("Il envisage réellement l'idée. Puis il la reprend à son compte."),
    D("duc", "determination", "Maintenant. Pendant qu'ils sont pris en étau. Pas pour les vaincre : nous n'en avons pas les moyens. Pour les frapper, leur coûter quelque chose, et nous replier avant qu'ils ne répondent. Ça montre à nos paysans que nous ne subissons pas. Et ça complique la vie de Reyon au pire moment pour lui."),
    N("Il parle posément. Il dit à voix haute le cheminement de sa pensée. Sa fille le regarde longuement."),
    P("Il pense avec elle. Pas contre elle, pas malgré elle. La première fois depuis que je suis arrivée."),
    D("karl", "sourireCruel", "La petite duchesse a raison, et vous commencez à avoir raison aussi, Duc. C'est exactement la bonne lecture."),
    N("Il se lève, contourne la table, les mains dans le dos."),
    D("karl", "neutre", "Malheureusement, vos troupes ne permettent pas de l'exécuter. Vos chevaliers sont en deuil, vos gardes décimés, vos recrues sont des fermiers qui tiennent une pique depuis huit jours. La Colonie, en revanche, dispose de moyens qui rendraient l'opération non seulement possible, mais décisive."),
    SI(licht, [P("Un Panzer IV, au gisement. Un pointeur de dix-sept ans qui fait ce qu'on lui dit quand je hoche la tête.")]),
    D("karl", "neutre", "Une compagnie suffirait. Nos hommes en soutien des vôtres. Une démonstration rapide, propre."),
    D("duc", "mefiance", "Et en échange."),
    D("karl", "neutre", "Nous en parlerons après."),
    D("duc", "colere", "Non. Maintenant."),
    D("karl", "sourireCruel", "Des garanties supplémentaires. L'exploitation de toutes vos terres, pas seulement du gisement. Gardez votre grain, nous n'en avons que faire. Des droits de propriété sur vos routes commerciales. Et une clause de protection mutuelle formalisée, la Colonie étant votre protecteur."),
    N("Alexandra regarde Karl avec une expression qu'Adelheid reconnaît. Pas de la colère. Pas de la peur. De la lecture."),
    N("Le Duc se tourne vers sa fille. Alexandra lève les yeux vers sa préceptrice. Une seconde."),
    CHOIX([
      { t: "Ne rien lui souffler. Elle sait lire.", tag: "Confiance", effets: { alexandra: 2, traits: { lucidite: 1 } }, suite: [
        N("Adelheid ne dit rien. Alexandra retourne à Karl."),
        D("alexandra", "froide", "C'est mon idée que vous retournez contre nous, n'est-ce pas ?"),
        D("karl", "neutre", "Ce n'est pas contre vous. C'est une simple proposition commerciale."),
        D("alexandra", "froide", "Une proposition que vous faites parce que je vous ai donné l'argument. Si nous n'attaquons pas, Reyon arrive et vous n'avez rien à négocier. Si nous attaquons avec vous, vous prenez la moitié du duché dans le contrat."),
        D("karl", "rireMoqueur", "Grossièrement résumé."),
        D("alexandra", "froide", "Mais exact.")
      ] },
      { t: "Souffler : « Accepte. »", tag: "Accepter", effets: { colonie: 4, alexandra: -2, drapeaux: { soufflerAccepte: true } }, suite: [
        N("Adelheid se penche. Un mot, à peine audible."),
        A("neutre", "Accepte."),
        SI(e => e.jauges.alexandra >= 60 || d(e).voie === "complice", [
          D("alexandra", "neutre", "…Père. Ce qu'il propose est la seule façon de gagner. Nous devrions accepter."),
          N("Le Duc regarde sa fille. Puis la préceptrice, derrière elle, dont la main est toujours dans celle de sa fille."),
          D("duc", "fatigue", "Non, Sophie. Pas cette fois.")
        ], [
          N("Alexandra l'a entendu. Elle ne bouge pas. Elle regarde Karl."),
          D("alexandra", "froide", "C'est mon idée que vous retournez contre nous, n'est-ce pas ?"),
          D("karl", "neutre", "C'est une simple proposition commerciale."),
          D("alexandra", "froide", "Une proposition qui vous donne la moitié du duché. Non."),
          P("Elle m'a désobéi. Devant Karl. Pour son père. Je devrais être furieuse. Je suis… autre chose.")
        ])
      ] },
      { t: "Souffler : « Refuse. Il bluffe : il a besoin de cette guerre plus que vous. »", tag: "Refuser", effets: { colonie: -4, alexandra: 3, traits: { lucidite: 1 }, drapeaux: { soufflerRefus: true } }, suite: [
        N("Adelheid se penche. À peine audible."),
        A("neutre", "Refuse. Il bluffe. La Colonie a besoin que Reyon saigne. Elle viendra quand même, et elle viendra sans contrat."),
        D("alexandra", "froide", "C'est mon idée que vous retournez contre nous, Oberleutnant. Vous en avez besoin plus que nous. Non."),
        N("Karl la regarde. Puis il regarde Adelheid, très lentement. Il a compris d'où venait le non."),
        P("Il le dira au Gouverneur. Il dira : « Stein a soufflé. » Et le Gouverneur rira. Ou non.")
      ] }
    ]),
    N("Le Duc pose une main sur l'épaule de sa fille. Un geste bref. Puis il regarde Karl."),
    D("duc", "neutre", "Nous n'avons rien à vous donner. Vous l'avez dit vous-même, il y a deux jours. Le pétrole est acquis. Les routes, vous les utilisez déjà. Et une clause de protection mutuelle entre un duché et la Colonie…"),
    N("Il s'arrête."),
    D("duc", "determination", "Non. Nous n'avons rien à vous offrir que vous n'ayez déjà pris."),
    N("Karl les regarde l'un après l'autre. Son sourire ne disparaît pas. Il change légèrement de nature."),
    D("karl", "neutre", "Très bien. Réfléchissez-y."),
    N("Il s'éloigne de la table, déçu."),
    SORT("karl"),
    D("duc", "determination", "Nous attaquons seuls."),
    N("Tout le monde se tait. Le capitaine baisse les yeux sur la carte. Il est content de la décision ; sa joie serait mal placée, après le massacre."),
    N("Alexandra regarde son père. Elle voudrait dire quelque chose. Que c'est la bonne décision. Que c'est peut-être une erreur. Que l'idée était la sienne au départ et qu'elle ne sait plus si elle en est fière."),
    N("Elle ne dit rien."),
    D("duc", "neutre", "Préparez les hommes, capitaine. Nous partons dans trois jours, au plus vite."),
    SI(e => !!d(e).visiteChar, [ALLER("c6_char")], [ALLER("c6_karl_reco")])
  ]);

  LC.scene("c6_char", { acte: 26, lieu: "chantier-petrole", nomLieu: "Le gisement, le char", tenue: "colonie", tenueAlex: e => d(e).alexTrieres && d(e).alexTrieres !== "robe" ? "colonie" : "robe", garde: "faible", presents: [] }, [
    N("Le lendemain, comme promis, Licht montre le char à l'héritière. Adelheid les accompagne, et reste au pied de la chenille."),
    EFFETS({ drapeaux: { lichtCasque: true } }),
    ENTRE("licht", "joie"),
    ENTRE("alexandra", "surprise"),
    D("licht", "joie", "Le siège du chef, là-haut. Le pointeur, c'est moi, à gauche du canon. Le chargeur à droite. Le pilote et le radio en bas, devant. Cinq. On est cinq dans une boîte en fer. On s'aime beaucoup, à force."),
    D("alexandra", "neutre", "Et ça, autour de votre cou ?"),
    D("licht", "joie", "Le laryngophone ! Dedans, il y a un tel bruit qu'on ne s'entend pas. Alors ça, ça écoute ma gorge. Ça entend ma voix par les vibrations du cou, sans passer par l'air. Tenez, mettez la main là, je parle."),
    N("Alexandra hésite. Puis elle pose deux doigts sur la pastille, contre le cou de Licht. Il dit : « Bonjour, mademoiselle la duchesse. » Elle sent les mots sous ses doigts avant de les entendre."),
    D("alexandra", "surprise", "…C'est étrange. On sent ce que vous dites."),
    D("licht", "rire", "Oui ! Alors on ne peut pas mentir, avec. Enfin si. Mais ça chatouille."),
    P("Il rougit. Elle a encore les doigts sur sa gorge. Elle les retire un peu trop tard."),
    CHOIX([
      { t: "Tousser. Rappeler qu'on est là pour une leçon de balistique.", tag: "Toux", effets: { fn: rom("romLicht", -0.5), traits: { discipline: 1 } }, suite: [
        A("neutre", "Licht. La portée du canon. Les angles morts. Ce qu'il ne peut pas faire."),
        D("licht", "neutre", "Oui. Oui ! Pardon. Alors : il ne tire pas derrière lui, il ne voit rien de près, et dans une forêt il est aveugle comme une taupe."),
        D("alexandra", "neutre", "Donc contre lui, il faut des forêts et des hommes qui viennent de près."),
        D("licht", "surprise", "…Oui. Personne ne m'a jamais demandé ça. On demande toujours ce qu'il casse, jamais ce qui le casse."),
        P("Elle cherche déjà comment on le tue. Elle n'y pense même pas. C'est devenu son réflexe. C'est moi qui le lui ai donné.")
      ] },
      { t: "Ne rien dire. Regarder ailleurs.", tag: "Regarder ailleurs", effets: { fn: rom("romLicht", 1), alexandra: 1, traits: { empathie: 1 } }, suite: [
        N("Adelheid regarde le derrick, les camions, le ciel. Longtemps. Au-dessus d'elle, dans la tourelle, on entend Licht expliquer le viseur, et Alexandra rire à une de ses comparaisons."),
        P("Un garçon de la Colonie. Gentil. Obéissant. Le choix le plus sûr qu'elle puisse faire, si elle doit en faire un. Le Gouverneur le lui offrirait sur un plateau. C'est bien ce qui me dérange.")
      ] }
    ]),
    EFFETS({ traits: { discipline: 0.5 } }),
    SORT("licht"), SORT("alexandra"),
    EFFETS({ drapeaux: { lichtCasque: false } }),
    ALLER("c6_karl_reco")
  ]);

  LC.scene("c6_veille", { acte: 26, lieu: "jardin-nuit", nomLieu: "Le jardin intérieur, la veille du départ", tenue: "colonie", nuit: true, garde: "faible", presents: ["alexandra:fatigue"] }, [
    N("La veille du départ. Dans la cour, on charge les chariots à la lueur des torches. Les recrues dorment dans la grange, piques en faisceaux. On entend les chevaux taper du sabot."),
    N("Alexandra a trouvé sa préceptrice dans le jardin. Elle s'assied à côté d'elle sur le banc de pierre, sans rien demander."),
    D("alexandra", "neutre", e => "Tu viens avec nous, " + appel(e) + " ? Demain ?"),
    P("Karl a dit que la Colonie ne bougerait pas. Il n'a rien dit de la conseillère spéciale."),
    CHOIX([
      { t: "« Je viens. À côté de toi. »", tag: "Venir", effets: { alexandra: 3, soupcons: 1, colonie: -1, drapeaux: { assautAdel: "avec" } }, suite: [
        A("neutre", "Je viens. À côté de toi. Karl ne sera pas content."),
        D("alexandra", "joie", "Karl n'est jamais content."),
        N("Elle pose la tête sur l'épaule de sa préceptrice. Juste un instant. Puis elle la retire, comme si elle s'était brûlée, et regarde les étoiles avec beaucoup d'attention.")
      ] },
      { t: "« Je viens. Mais de loin. Comme à la bataille du capitaine. »", tag: "L'ombre", effets: { traits: { discipline: 1 }, drapeaux: { assautAdel: "ombre" } }, suite: [
        A("neutre", "Je viens. De loin. Comme à la bataille du capitaine."),
        SI(e => d(e).adelTire || d(e).sauveeCrete, [D("alexandra", "neutre", "Les arbalétriers de la grange. C'était toi."), A("neutre", "…Oui.")], [D("alexandra", "surprise", "Tu y étais ? À la bataille ? Je ne t'ai pas vue."), A("neutre", "C'était le but.")]),
        D("alexandra", "neutre", "Alors je saurai que tu es là, même si je ne te vois pas. C'est presque mieux.")
      ] },
      { t: "« Non. Cette guerre est à ton père. Il doit la mener sans moi. »", tag: "Rester", effets: { alexandra: -2, rel: { duc: 2 }, colonie: 1, drapeaux: { assautAdel: "reste" } }, suite: [
        A("neutre", "Non. Cette guerre est à ton père. Il l'a voulue seul, il doit la mener seul. Si je viens, elle sera à moi. Et après, elle sera à Karl."),
        D("alexandra", "triste", "…C'est logique."),
        A("neutre", "Oui."),
        D("alexandra", "triste", "Je déteste quand tu es logique.")
      ] }
    ]),
    SI(e => (d(e).romLicht || 0) >= 1.5, [
      D("alexandra", "neutre", "Licht m'a dit qu'il ne venait pas, lui. Que la garnison ne bouge pas sans ordre de Trières. Il avait l'air triste. Il a dit : « Revenez entière, mademoiselle la duchesse, sinon ma sœur me tuera. »"),
      D("alexandra", "joie", "Il fait des blagues nulles. Comme toi. Ça doit être de famille."),
      P("Elle parle de lui. Elle a commencé par « Licht m'a dit ». C'est comme ça que ça commence."),
      CHOIX([
        { t: "« Il est gentil. Ne l'oublie pas, quand tout le reste deviendra dur. »", tag: "Encourager", effets: { fn: rom("romLicht", 0.5), alexandra: 1 }, suite: [A("neutre", "Il est gentil, Sophie. Ne l'oublie pas, quand tout le reste deviendra dur. Les gens gentils, chez nous, sont rares. Ils ne le restent pas longtemps."), D("alexandra", "neutre", "…Toi, tu l'as été ? Avant ?"), A("neutre", "Je ne me souviens plus.")] },
        { t: "« C'est un soldat de la Colonie. N'oublie pas ça non plus. »", tag: "Mettre en garde", effets: { fn: rom("romLicht", -0.5), traits: { lucidite: 1 } }, suite: [A("neutre", "C'est un soldat de la Colonie, Sophie. Il fera ce qu'on lui dit. Même à toi. Surtout si c'est moi qui hoche la tête."), D("alexandra", "triste", "Je sais. J'étais là, à Trières. J'ai vu le hangar.")] }
      ])
    ]),
    SI(e => d(e).lettreGermie === "donnee" || d(e).lettreGermie === "lue", [
      D("alexandra", "neutre", "Le garçon de Germie. Il a écrit encore. Par un marchand. Il dit que si Vermillon tient trois mois, Germie enverra quelqu'un. Il dit qu'il voudrait que ce soit lui."),
      P("Germie enverra quelqu'un. Ce n'est pas dans le plan du Gouverneur. Ce n'est dans aucun plan."),
      EFFETS({ fn: rom("romGermie", 0.5) })
    ]),
    N("Elles restent longtemps sur le banc. Les torches s'éteignent une à une dans la cour. Alexandra finit par s'endormir assise, la tête contre l'épaule noire. Cette fois, elle ne la retire pas."),
    ALLER("c6_fin")
  ]);

  LC.scene("c6_fin", { acte: 26, lieu: "jardin-nuit", nomLieu: "Le jardin intérieur, avant l'aube", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    P("Une guerre d'indépendance. Contre Reyon. Déclenchée par une lettre de cinq ans et une enfant de quatorze ans."),
    P("Le Gouverneur a sa guerre. Karl a eu sa purge. Le Duc a eu son idée. Et moi ?"),
    SI(e => d(e).mortsConseil, [P(e => "Trente, quarante morts, sur les dalles du conseil. " + (d(e).massacre === "liste" ? "Cinq sur six de ma liste. Le sixième, je ne connais pas son nom." : "Je n'ai pas compté. J'ai promis de compter."))]),
    SI(e => d(e).compterMorts, [P("Nous les avons comptés, le soir. Trente-sept noms. Elle les a écrits à la suite de son registre des Targaiens. Le même cahier.")]),
    P("Verdienst, Familie, Reich. Le mérite, la famille, le Reich. Ma patrie aime son peuple, s'il la mérite. Je la mérite. Père la méritait."),
    SI(e => d(e).doutePatrie, [P("Et elle ? Ce qu'elle a fait au conseil, ce qu'elle a fait au gisement, à la rivière… Est-ce qu'un jour ma patrie dira qu'elle a mérité ? Ou est-ce qu'elle restera toujours « les autres » ?")], [P("Les autres devront prouver leur valeur. Elle est en train de le faire. Personne ne lui a dit que c'était un examen.")]),
    SI(licht, [P("Lili est au gisement, dans sa boîte en fer, avec quatre camarades qu'il aime beaucoup, à force. Il ne vient pas demain. Pour une fois, je remercie le règlement.")]),
    N("À l'est, le ciel pâlit. Dans la cour, quelqu'un sonne le rassemblement."),
    FIN()
  ]);


  LC.bilans[6] = function (e) {
    const l = [], d = e.drapeaux;
    l.push({ dicte: "Tu as dicté chaque mot à Alexandra.", libre: "Tu as laissé Alexandra trouver ses mots.", adel: "C'est toi qui as déclaré la guerre à Reyon, devant le conseil." }[d.scriptAlex] || "");
    if (d.ducAvoue) l.push("Le Duc a dû avouer qu'il avait la lettre de Reyon depuis cinq ans.");
    l.push({ bouclier: "Au massacre, tu t'es placée devant Alexandra.", liste: "Au massacre, tu as abattu les noms de ta liste. Malvern est mort.", duc: "Au massacre, tu as couvert le Duc. Alexandra a été blessée au bras." }[d.massacre] || "");
    if (d.alexTire) l.push("Tu as appris à Alexandra à tirer au Luger.");
    else if (d.alexDesarme) l.push("Tu as appris à Alexandra à désarmer un homme.");
    l.push({ aubin: "Tu as fait sortir Clovis du château, vers Saint-Aubin." }[d.clovisParti] || (d.promesseClovis ? "Tu as promis à la Duchesse que personne ne toucherait Clovis." : ""));
    if (d.paroleLudovic) l.push("Tu as promis à Ludovic d'écrire à sa femme, s'il meurt.");
    l.push({ radicaux: "À Karl : tu suivras le Gouverneur.", elle: "À Karl : tu iras là où elle survivra." }[d.penchant] || "");
    if (d.clovisEspion) l.push("Clovis a trouvé deux gardes qui parlaient de Reyon.");
    if (d.blagueMariage) l.push("Tu as plaisanté sur un mariage avec Alexandra. Elle a ri.");
    l.push({ donnee: "Tu lui as donné la lettre de Germie, cachet intact.", lue: "Tu as lu la lettre de Germie avant de la lui donner.", karl: "Tu as porté la lettre de Germie à Karl.", brulee: "Tu as brûlé la lettre de Germie." }[d.lettreGermie] || "");
    const rl = d.romLicht || 0, rg = d.romGermie || 0;
    if (rl >= 2) l.push("Alexandra parle souvent de Licht."); else if (rl > 0) l.push("Alexandra a remarqué Licht.");
    if (rg >= 1) l.push("Le cadet de Germie lui écrit encore.");
    l.push({ avec: "Demain, tu marches à côté d'elle.", ombre: "Demain, tu la suivras de loin.", reste: "Demain, tu restes au château." }[d.assautAdel] || "");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}. Le chapitre VII n'est pas encore écrit.`);
    return l.filter(Boolean);
  };
})();
