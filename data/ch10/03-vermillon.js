/* Chapitre X — route radicale, actes 44 et 45 : retour à Vermillon, la section de Fiedler, Fräulein Haller,
   le verrier, le rapport à Eva et sa réponse. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, rom, ducMort, vivant } = LC.c10;

  LC.scene("c10r_retour", { acte: 44, titre: "Vermillon", lieu: "route", nomLieu: "La route de Vermillon", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Ils rentrent par la route du col, dans une voiture d'état-major prêtée par la colonne. Un chauffeur, la duchesse, l'Oberleutnant Stein."), N("Derrière, un camion avec douze soldats de la colonne de la Direktorin, détachés à Vermillon « pour la durée de la mission »."),
    SI(vivant, [
      N("Licht suit dans le camion. La Direktorin l'a affecté à la garnison du duché, avec son char, qui arrivera par la route la semaine suivante. Elle n'a pas expliqué pourquoi. Elle n'explique pas ses affectations."),
      P("Elle sait qu'il est mon frère, et que la duchesse l'écoute. Elle met près de nous quelqu'un à qui nous parlerons. Elle n'a même pas besoin qu'il lui rapporte quoi que ce soit : elle saura qui il voit.")
    ]),
    ENTRE("alexandra", "neutre"),
    N("Alexandra a remis sa robe bleu nuit. L'uniforme est plié dans sa malle. Elle regarde défiler les montagnes sans parler pendant deux heures."),
    D("alexandra", "neutre", e => "Qu'est-ce qu'elle t'a demandé, " + appel(e) + " ? Hier matin. Tu es sortie de son bureau avec une feuille, et tu ne l'as pas montrée à Karl."),
    CHOIX([
      { t: "Lui dire la vérité : trouver les réformateurs de Vermillon, et les tuer.", tag: "La vérité", effets: { alexandra: 3, traits: { empathie: 0.5 }, drapeaux: { alexSaitMission: true } }, suite: [
        A("neutre", "Trouver les réformateurs de Vermillon. Les tuer. Même ceux qui ont changé de camp."),
        D("alexandra", "neutre", "Dans mon duché."),
        A("neutre", "Ce sont des Allemands, Sophie. Ce n'est pas ta justice qui s'applique."),
        D("alexandra", "neutre", "C'est mon duché qui enterrera les corps. Et mes gens qui verront creuser. Je veux savoir qui, avant que ce soit fait. Pas après."),
        P("Elle ne demande pas à empêcher. Elle demande à savoir. Elle a compris ce qu'elle peut obtenir et ce qu'elle ne peut pas.")
      ] },
      { t: "« Des affaires internes à la Colonie. Je te dirai ce que je peux. »", tag: "Taire", effets: { alexandra: -2, traits: { discipline: 1 } }, suite: [
        A("neutre", "Des affaires internes à la Colonie. Je te dirai ce que je pourrai, quand je le pourrai."),
        D("alexandra", "neutre", "Elle t'a demandé de tout lui dire, et tu ne me dis rien. C'est elle qui a gagné, alors."),
        N("Elle se retourne vers la vitre. Elle ne reparle plus jusqu'au col.")
      ] }
    ]),
    N("Au col, la voiture s'arrête pour laisser refroidir le moteur. Les soldats descendent du camion pour fumer."),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      N("Licht descend aussi. Il vient à la portière d'Alexandra et lui tend une pomme, sans rien dire. Elle la prend."), N("Ils restent là, de chaque côté de la portière ouverte, à regarder la vallée de Vermillon en bas, dans la brume."),
      D("licht", "neutre", "C'est plus petit que dans mon souvenir. Le château."),
      D("alexandra", "neutre", "Non. C'est toi qui as vu Trières."),
      D("licht", "neutre", "…Oui. C'est ça."),
      N("Elle lui rend la moitié de la pomme. Il la mange. Adelheid regarde ailleurs, vers le camion, vers les soldats de la colonne, qui eux ne regardent pas ailleurs."),
      EFFETS({ fn: rom("romLicht", 0.5) }),
      SORT("licht")
    ]),
    N("Vermillon. La barrière de la Feldgendarmerie au pont du moulin. Les gardes ont des brassards rouges, maintenant, cousus sur la manche gauche."), N("On a peint en rouge, au-dessus de la porte du château, l'aigle de la Colonie, par-dessus l'ancien blason. Ce n'était pas là il y a deux semaines."),
    SI(ducMort, [
      ENTRE("duchesse", "neutre"),
      N("La Duchesse attend dans la cour. Elle embrasse sa fille, longtemps. Puis elle regarde la préceptrice, avec les nouvelles épaulettes."),
      D("duchesse", "neutre", "On nous a dit qu'il n'y avait plus de Gouverneur à Trières. Que Berlin commandait directement, par une femme de sa police. Et qu'elle avait fusillé l'homme qui voulait nous construire des écoles."),
      A("neutre", "C'est exact, madame. Les écoles restent ouvertes."),
      D("duchesse", "neutre", "Alors on garde les écoles, et on enterre celui qui les voulait. C'est votre façon de faire, chez vous."),
      SORT("duchesse")
    ], [
      ENTRE("duc", "neutre"),
      N("Le Duc attend dans la cour. Il embrasse sa fille, puis lui tient les épaules à bout de bras, longtemps, comme pour vérifier qu'il ne manque rien."),
      D("duc", "neutre", "On nous a dit qu'il n'y avait plus de Gouverneur à Trières. Que Berlin commandait directement, par une femme de sa police. Qu'elle avait fusillé quatre-vingts hommes à la mitrailleuse, le premier jour. Est-ce que mon duché doit s'inquiéter, Oberleutnant ?"),
      A("neutre", "Votre duché a assisté aux funérailles du Gouverneur, Excellence. En uniforme. C'est ce qui pouvait le protéger le mieux."),
      D("duc", "neutre", "En uniforme. Ma fille."),
      N("Il regarde Alexandra. Elle soutient son regard. Il n'ajoute rien."),
      SORT("duc")
    ]),
    SORT("alexandra"),
    ALLER("c10r_section")
  ]);

  LC.scene("c10r_section", { acte: 44, lieu: "baraque-garnison", nomLieu: "La baraque de la garnison, tour est", tenue: "colonie", garde: "forte", presents: [] }, [
    N("Les trois hommes de la liste sont dans la tour est, avec le reste de la garnison. Ils n'ont pas été désarmés."), N("Karl, revenu la veille, ne l'a pas jugé utile : « Ils ne s'enfuiront pas. Il n'y a nulle part où aller. »"),
    N("Adelheid fait venir Kröger seul, dans la petite salle du corps de garde. Un Feldwebel de quarante ans, solide, une alliance au doigt, le visage d'un homme qui n'a pas dormi depuis quinze jours."),
    ENTRE("kroger", "neutre"),
    D("kroger", "neutre", "Frau Oberleutnant. Je sais pourquoi je suis ici. Je voudrais vous faire gagner du temps, et peut-être en gagner un peu pour deux de mes hommes."),
    A("neutre", "Je vous écoute, Feldwebel."),
    D("kroger", "neutre", "J'ai suivi le Hauptmann Fiedler parce qu'il avait raison sur la route et sur l'école. Pas sur le reste."), D("kroger", "neutre", "Je n'ai pas tiré sur un seul homme de l'état-major. Nous étions ici, à Vermillon. On ne nous a jamais demandé de tirer."),
    D("kroger", "neutre", "Quand on a appris la mort du Gouverneur, puis l'arrivée de la Direktorin, j'ai demandé la réintégration pour la section."), D("kroger", "neutre", "Je l'ai fait parce que c'était la seule chose raisonnable à faire. Je le referais."),
    A("neutre", "C'est précisément ce qu'on vous reproche, Feldwebel. Changer de camp parce que c'est raisonnable."),
    N("Kröger met un moment à répondre."),
    D("kroger", "neutre", "Alors il n'y a rien à dire. Sauf ceci. Pfeiffer a signé avec moi. Dorn n'a rien signé du tout : il a dix-neuf ans, il a suivi parce que je le lui ai dit."), D("kroger", "neutre", "Il n'est même pas sur la liste de Vahl. Il est sur la vôtre parce qu'il dort dans ma chambrée."),
    D("kroger", "neutre", "Et je peux vous donner autre chose. Les lettres de Fiedler pour Vahl ne passaient pas par la poste militaire."), D("kroger", "neutre", "Elles partaient avec les livraisons du verrier, dans les caisses de vitres, pour Trières. C'est lui qui avait le contact. Pas nous."),
    P("Le verrier. Vogel. Les caisses de vitres. L'oiseau de la liste."),
    CHOIX([
      { t: "Appliquer l'ordre : les trois, ce soir.", tag: "Les trois", effets: { colonie: 3, alexandra: -2, traits: { discipline: 1, empathie: -1 }, drapeaux: { sectionSort: "trois" } }, suite: [
        A("neutre", "L'ordre ne fait pas de différence entre la signature et la chambrée, Feldwebel. Ce soir. Tous les trois."),
        D("kroger", "neutre", "Je comprends. Je voudrais écrire à ma femme."),
        A("neutre", "Vous avez jusqu'au coucher du soleil."),
        N("Ils sont fusillés au fond du fossé est, à la nuit tombante, par six soldats de la colonne de la Direktorin."), N("Kröger a demandé à être le dernier, pour que les deux autres n'aient pas à le voir. Dorn appelle sa mère, au moment où les fusils se lèvent."),
        EFFET("mort"),
        P("Dorn n'était pas sur la liste de Vahl. Il était sur celle de la Direktorin. C'est elle qui juge ce qui est insignifiant.")
      ] },
      { t: "Kröger et Pfeiffer. Épargner Dorn, et l'écrire dans le rapport.", tag: "Épargner Dorn", effets: { alexandra: 1, soupcons: 4, traits: { empathie: 1, lucidite: 0.5 }, drapeaux: { sectionSort: "dorn-ecrit" } }, suite: [
        A("neutre", "Kröger et Pfeiffer, ce soir. Dorn sera muté au bataillon de travail de Trières. Je l'écrirai, avec vos raisons."),
        D("kroger", "neutre", "Merci, Frau Oberleutnant. Vous prenez un risque."),
        A("neutre", "Je prends une décision, Feldwebel. Je la justifie. C'est différent."),
        N("Kröger et Pfeiffer sont fusillés au fond du fossé est, à la nuit tombante. Dorn part le lendemain pour Trières, à l'arrière du camion de ravitaillement, sans comprendre pourquoi lui."),
        EFFET("mort")
      ] },
      { t: "Kröger et Pfeiffer. Épargner Dorn, sans l'écrire : le porter mort dans le rapport.", tag: "Cacher Dorn", effets: { alexandra: 2, traits: { empathie: 1 }, drapeaux: { sectionSort: "dorn-cache" } }, suite: [
        A("neutre", "Kröger et Pfeiffer, ce soir. Dorn part cette nuit. Il passe le col à pied, il va chez Ferrand, il change de nom, et il ne remet jamais les pieds en territoire de la Colonie."),
        D("kroger", "neutre", "…Vous allez écrire qu'il est mort."),
        A("neutre", "J'écrirai trois noms. Personne ne comptera les tombes."),
        N("Kröger et Pfeiffer sont fusillés au fond du fossé est. Dorn quitte le château à deux heures du matin, par la poterne du verger, avec une miche de pain et une lettre pour un aubergiste de Varenne."),
        EFFET("mort"),
        P("La Direktorin comptera les tombes. Elle compte tout. Je viens de faire exactement ce qu'elle m'a dit qu'elle verrait.")
      ] }
    ]),
    SORT("kroger"),
    ALLER("c10r_verrier")
  ]);

  LC.scene("c10r_verrier", { acte: 45, titre: "Le Verrier", lieu: "atelier-verrier", nomLieu: "L'atelier du verrier, au bourg", tenue: "colonie", nuit: true, garde: "aucune", presents: [], pointReprise: true }, [
    N("L'atelier du verrier, au bas du bourg, près de la rivière. Il est onze heures du soir. Le four est encore allumé."), N("Par la vitre de la porte, Adelheid le voit travailler, en manches de chemise, une canne à la main, une boule de verre orange au bout."),
    P("Quatre ans. C'est lui qui m'a transmis les ordres de Trières, la première année. « N'empêchez rien. » Il m'évaluait. Je ne savais pas pour qui."),
    N("Elle entre sans frapper. Il ne se retourne pas tout de suite. Il finit de tourner la canne, pose la boule sur le marbre, et l'aplatit d'un geste."),
    ENTRE("agent", "neutre"),
    EFFETS({ drapeaux: { agentNomme: true } }),
    D("agent", "neutre", "Bonsoir, Stein. Oberleutnant, pardon. On me l'a dit au marché. Asseyez-vous, si vous voulez. Je n'ai qu'une chaise, mais je travaille debout."),
    A("neutre", "Vous savez pourquoi je suis là, Herr Vogel."),
    D("agent", "neutre", "Je le sais depuis qu'on a annoncé à la radio qu'une femme aux cheveux gris était sortie du miroir. J'ai eu quinze jours pour m'y préparer. C'est plus que la plupart des gens."),
    D("agent", "neutre", "Je ne vais pas me défendre. J'ai transmis le courrier de Fiedler. J'ai écrit à Vahl, pendant deux ans."), D("agent", "neutre", "Je lui ai dit que sa méthode était la seule qui tiendrait plus d'une génération ici. Je le pense encore."),
    A("neutre", "Vous étiez l'agent du Gouverneur."),
    D("agent", "neutre", "J'étais l'agent de la Colonie. Le Gouverneur était une manière de la diriger. Vahl en était une autre."), D("agent", "neutre", "J'ai observé les deux pendant quatre ans, depuis ce bourg, en posant des vitres. J'ai choisi celle qui avait l'air de comprendre où elle était."),
    N("Il pose ses lunettes sur l'établi, à côté d'une caisse de bois. Dans la caisse, des papiers, classés, attachés par des ficelles."),
    D("agent", "neutre", "Je vais vous proposer un échange. Vous n'êtes pas obligée d'accepter. Vous allez me tuer de toute façon ; je voudrais seulement choisir ce que je laisse derrière moi."),
    D("agent", "neutre", "Dans cette caisse, il y a tout : mes correspondants, à Vermillon et au-delà. Une institutrice qui a signé la pétition de Vahl pour les écoles."), D("agent", "neutre", "Un marchand de Germie qui m'achetait des informations sur vos garnisons et me vendait celles de Ferrand. Tout ce que la Direktorin veut. Je vous le donne."),
    D("agent", "neutre", "En échange, deux choses. Mon apprenti, Mathis, quatorze ans, un garçon d'ici. Il ne sait rien. Il ne doit pas être inquiété. Et une lettre."),
    N("Il sort de la caisse une enveloppe, une seule, sans adresse. Il la pose sur le marbre, entre eux."),
    D("agent", "neutre", "Mon évaluation de vous, Oberleutnant. Envoyée à Vahl, il y a un an. J'y écris que vous êtes devenue plus d'ici que de là-bas."), D("agent", "neutre", "Que vous protégez la duchesse au-delà de vos ordres. Que vous seriez, le jour venu, une réformatrice qui ne le sait pas encore."),
    D("agent", "neutre", "Vahl ne s'en est jamais servi. La Direktorin s'en servirait. Je vous propose de la brûler ici, dans le four, devant vous."), D("agent", "neutre", "Elle n'existe nulle part ailleurs. Je n'ai jamais fait de copie de ce que j'écrivais sur les gens que j'estimais."),
    P("Il a tout calculé. Il n'a plus rien à négocier pour lui. Il négocie pour l'apprenti et pour moi, et il sait que je ne peux pas refuser la deuxième partie sans danger."),
    CHOIX([
      { t: "Brûler la lettre. Accepter l'échange.", tag: "Brûler", effets: { soupcons: -3, traits: { lucidite: 1 }, drapeaux: { lettreVogel: "brulee" } }, suite: [
        N("Elle prend l'enveloppe et la jette dans la gueule du four. Le papier noircit, se tord, flambe en une seconde. Vogel le regarde brûler jusqu'au bout."),
        D("agent", "neutre", "Bien. Maintenant, il n'y a plus que vous et moi qui savons qu'elle a existé. Et dans dix minutes, plus que vous."),
        P("La Direktorin m'a dit : je sais quand il manque une phrase. Il en manquera une. Je l'ai brûlée moi-même.")
      ] },
      { t: "Garder la lettre. La remettre à la Direktorin avec le reste.", tag: "La remettre", effets: { soupcons: 6, colonie: 3, traits: { discipline: 1 }, drapeaux: { lettreVogel: "remise" } }, suite: [
        N("Elle prend l'enveloppe et la glisse dans la caisse, avec les autres papiers, sans l'ouvrir."),
        D("agent", "neutre", "Vous allez la lui donner."),
        A("neutre", "Elle m'a demandé tout, Herr Vogel. Ce qu'elle trouvera dedans, elle le sait sans doute déjà. Si elle apprend que je l'ai brûlée, c'est pire que ce qu'il y a dedans."),
        D("agent", "neutre", "C'est un calcul juste. Je ne l'aurais pas fait. C'est pour ça que c'est vous qui avez la caisse, et moi le four.")
      ] },
      { t: "Ouvrir la lettre et la lire, d'abord.", tag: "La lire", effets: { traits: { lucidite: 1, empathie: 0.5 }, drapeaux: { lettreVogel: "lue" } }, suite: [
        N("Elle ouvre l'enveloppe. Deux pages, d'une écriture fine et serrée. Elle lit debout, à la lumière du four."),
        N("Il y a des choses qu'elle sait. Il y a des choses qu'elle ne savait pas qu'on avait vues : la façon dont elle regarde la duchesse quand celle-ci parle au conseil ; une nuit d'hiver où elle est restée deux heures devant les tombes du siège ; une phrase qu'elle a dite à Licht dans la cour, et dont elle ne se souvient pas."),
        P("Il m'a regardée vivre pendant quatre ans. Il a tout écrit, et il a tout compris. Mieux que moi, peut-être."),
        N("Elle replie les deux pages. Puis, après un moment, elle les jette dans le four."),
        D("agent", "neutre", "Vous l'avez lue avant de la brûler. C'est ce que j'aurais fait.")
      ] }
    ]),
    D("agent", "neutre", "Une dernière chose, et je ne vous retiens plus. Laissez-moi finir cette vitre. Elle est pour la salle d'étude de la duchesse. La fenêtre de gauche a une fêlure depuis l'hiver. Vingt minutes."),
    CHOIX([
      { t: "Le laisser finir sa vitre. Attendre.", tag: "Attendre", effets: { traits: { empathie: 1 }, alexandra: 1 }, suite: [
        N("Elle s'assoit sur l'unique chaise. Il travaille. Il étire le verre, le coupe, le pose sur le marbre pour qu'il refroidisse. Il ne parle plus. Elle non plus. Vingt minutes exactement."),
        N("Quand il a fini, il pose sa canne, essuie ses mains sur son tablier, et se retourne vers elle. Il ne ferme pas les yeux."),
        D("agent", "neutre", "Merci, Oberleutnant. Elle sera prête demain matin. Mathis la posera."),
        EFFET("tir"), EFFET("mort:agent")
      ] },
      { t: "Non. Maintenant.", tag: "Maintenant", effets: { traits: { discipline: 1 } }, suite: [
        A("neutre", "Non, Herr Vogel. Maintenant."),
        D("agent", "neutre", "Je comprends. Vous ne voulez pas avoir le temps de changer d'avis. C'est sage."),
        N("Il pose sa canne. La boule de verre, encore orange, s'affaisse lentement sur le marbre."),
        EFFET("tir"), EFFET("mort:agent")
      ] }
    ]),
    SORT("agent"),
    N("Elle emporte la caisse. En sortant, elle croise un garçon maigre en tablier de cuir qui revient du puits avec deux seaux."), N("Mathis. Il la salue, poliment, parce qu'elle porte un uniforme. Il ne sait pas encore."),
    ALLER("c10r_haller")
  ]);

  LC.scene("c10r_haller", { acte: 45, lieu: "salle-a-manger", nomLieu: "L'école allemande du bourg, le matin", tenue: "colonie", garde: "faible", presents: [] }, [
    N("La caisse de Vogel contient vingt-deux noms. La plupart sont à Trières, déjà sur la liste de la Direktorin, déjà morts ou au bataillon de travail."), N("Un marchand de Germie, Anselme, que Vogel appelait « le cartographe ». Et à Vermillon, un seul nom de plus : Fräulein Haller, l'institutrice."),
    P("Elle a signé la pétition de Vahl pour les écoles, il y a un an. Avec quarante instituteurs de la Colonie. Elle n'a jamais porté d'arme."),
    N("Le lendemain matin, Adelheid passe devant l'école. La porte est ouverte."), N("Fräulein Haller fait réciter les verbes forts à quinze enfants du bourg, debout devant le tableau noir. Clovis est au premier rang. Il lève la main pour répondre."),
    V("Fräulein Haller", "Schreiben, schrieb, geschrieben. Très bien, Clovis. Et maintenant, une phrase avec le verbe."),
    V("Clovis", "« Ich habe meiner Mutter einen Brief geschrieben. »"),
    V("Fräulein Haller", "Parfait. Vous voyez, il n'y a rien de difficile, quand on a une mère à qui écrire."),
    N("Elle aperçoit l'uniforme dans l'encadrement de la porte. Elle s'interrompt une seconde. Elle sourit, d'un sourire un peu inquiet, et reprend la leçon."),
    CHOIX([
      { t: "Appliquer l'ordre. Elle a signé ; ça suffit, pour la Direktorin.", tag: "L'ordre", effets: { colonie: 3, alexandra: -4, traits: { discipline: 1, empathie: -1 }, drapeaux: { hallerSort: "tuee" } }, suite: [
        N("Adelheid attend la fin de la leçon. Elle demande à Fräulein Haller de la suivre jusqu'à la tour est, pour une formalité."), N("Haller prend son manteau. Elle demande aux enfants de recopier la phrase de Clovis dix fois."),
        N("Elle comprend en voyant les soldats de la colonne dans la cour de la tour. Elle ne dit rien. Elle demande seulement qu'on prévienne quelqu'un pour les enfants, à midi."),
        EFFET("mort"),
        P("Elle avait signé pour des écoles. La Direktorin garde les écoles. Je viens de tuer l'institutrice.")
      ] },
      { t: "La signaler à la Direktorin, sans la toucher. Que la Direktorin décide.", tag: "Signaler", effets: { soupcons: -2, alexandra: -1, traits: { lucidite: 1 }, drapeaux: { hallerSort: "signalee" } }, suite: [
        P("Je l'écrirai. Son nom, la pétition, la date, et le fait qu'elle n'a jamais porté d'arme. La Direktorin décidera. Elle aime décider. Et elle a gardé les écoles."),
        N("Adelheid repart sans entrer. Haller la suit des yeux jusqu'au coin de la rue, puis se retourne vers le tableau.")
      ] },
      { t: "Ne pas l'écrire. Ce nom ne quittera pas la caisse.", tag: "L'omettre", effets: { alexandra: 2, traits: { empathie: 1 }, drapeaux: { hallerSort: "omise" } }, suite: [
        N("Le soir, Adelheid retire la feuille de la pétition de la caisse de Vogel. Elle la brûle dans la cheminée de sa chambre. Quarante noms d'instituteurs. Celui de Haller est le vingt-septième."),
        P("La Direktorin m'a dit : je sais quand il manque une phrase. Il manque une feuille. Elle verra peut-être le trou dans la numérotation.")
      ] }
    ]),
    ALLER("c10r_rapport")
  ]);

  LC.scene("c10r_rapport", { acte: 45, lieu: "etude", nomLieu: "La chambre de la préceptrice, la nuit", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Elle écrit le rapport la nuit, dans sa chambre, à la lumière d'une lampe. Six pages. Les noms, les dates, les corps. La caisse de Vogel, inventoriée pièce par pièce."),
    N("Puis elle s'arrête. Il reste ce que la Direktorin a appelé l'insignifiant. Ce qui n'a rien à voir avec la mission."),
    SI(vivant, [P("Licht et Alexandra, au col, avec une pomme. Le couloir, à Trières, la nuit de l'exécution.")]),
    P("Ce que le Duc a dit dans la cour. « En uniforme. Ma fille. » Ce que la duchesse a dit dans la voiture. Ce que j'ai répondu."),
    CHOIX([
      { t: "Tout écrire. Même ce qui ne concerne qu'Alexandra, Licht et le Duc.", tag: "Tout", effets: { colonie: 3, soupcons: -4, alexandra: -3, traits: { discipline: 1 }, drapeaux: { rapportEva: "tout" } }, suite: [
        N("Elle ajoute deux pages. Le col, la pomme, le couloir. Le Duc dans la cour. La duchesse dans la voiture. Elle écrit sans adjectifs, comme on décrit un terrain."),
        P("J'ai écrit Alexandra comme j'aurais écrit une rivière. La Direktorin en fera ce qu'elle voudra. Au moins, elle ne le trouvera pas ailleurs.")
      ] },
      { t: "Écrire la mission, complètement. Garder pour soi ce qui ne concerne qu'eux.", tag: "La mission", effets: { alexandra: 2, soupcons: 3, drapeaux: { rapportEva: "mission" } }, suite: [
        N("Elle relit les six pages. Tout ce qui concerne la mission y est. Rien de ce qui concerne Alexandra, Licht ou le Duc."),
        P("Elle a dit qu'elle décidait de ce qui est insignifiant. Je viens de décider à sa place. Pour eux.")
      ] }
    ]),
    N("Le rapport part le lendemain à l'aube, par motocycliste, dans une sacoche scellée."),
    ALLER("c10r_reponse")
  ]);

  LC.scene("c10r_reponse", { acte: 45, lieu: "etude", nomLieu: "L'étude, trois jours plus tard", tenue: "colonie", garde: "faible", presents: [] }, [
    N("La réponse arrive trois jours plus tard. Une enveloppe grise, une seule feuille dactylographiée, signée à l'encre violette. Pas de formule d'introduction."),
    N(e => "« Oberleutnant Stein. Rapport reçu. Mission accomplie. " + ({ trois: "Trois exécutions à la garnison, conformes.", "dorn-ecrit": "Deux exécutions à la garnison. Le soldat Dorn est arrivé au bataillon de travail ; vos raisons sont acceptables. Ne recommencez pas sans m'en avoir parlé.", "dorn-cache": "Trois noms à la garnison, deux tombes au fossé est. Le soldat Dorn a été arrêté hier à l'auberge du Cerf, à Varenne, par un de mes correspondants. Il a été rendu à la Colonie et fusillé ce matin. Ne recommencez pas." }[d(e).sectionSort] || "") + " »"),
    N(e => "« " + ({ brulee: "Le verrier Vogel tenait une copie de chacune de ses lettres, sauf d'une. Le registre de ses envois la mentionne, à la date du 14 octobre de l'an dernier, destinataire Vahl. Elle ne figure pas dans la caisse. Je suppose qu'elle vous concernait.", remise: "J'ai lu l'évaluation du verrier. Elle est juste. Je la garde. Merci de me l'avoir remise sans l'ouvrir ; la colle n'avait pas été touchée.", lue: "Le verrier Vogel tenait une copie de chacune de ses lettres, sauf d'une. Le registre de ses envois la mentionne, à la date du 14 octobre de l'an dernier. Elle ne figure pas dans la caisse. Je suppose que vous l'avez lue avant de décider qu'elle n'existait pas." }[d(e).lettreVogel] || "") + " »"),
    N(e => "« " + ({ tuee: "L'institutrice Haller : je n'en demandais pas tant. Elle avait signé une pétition, pas pris les armes. Vous avez appliqué mon ordre à la lettre. Je le note, dans les deux sens.", signalee: "L'institutrice Haller restera en poste. Elle a signé pour des écoles, et je garde les écoles. Vous avez eu raison de me laisser décider.", omise: "La pétition des instituteurs comptait quarante signatures dans les archives de Trières. La copie de Vermillon en compte trente-neuf. Je ne vous demande pas le nom manquant. Je l'ai." }[d(e).hallerSort] || "") + " »"),
    SI(e => d(e).rapportEva === "tout", [
      N("« Vos deux dernières pages sont les plus utiles du rapport. Continuez ainsi. »")
    ], [
      N(e => "« Vous n'avez pas mentionné " + (!d(e).lichtMort ? "que le Fähnrich Stein et la duchesse ont partagé une pomme au col, ni qu'ils se sont parlé à travers une porte, la nuit de l'exécution, jusqu'à minuit" : "ce que le Duc vous a dit dans la cour à votre arrivée") + ". Je l'ai su par d'autres. Je préfère le savoir par vous. »")
    ]),
    N("« Prochain rapport dans quinze jours. Tout. — E. A. »"),
    P("Elle savait avant que j'écrive. Elle voulait voir ce que j'écrirais."),
    N("Par la fenêtre de l'étude, de l'autre côté de la cour, la salle d'étude de la duchesse."), N("La fenêtre de gauche a une vitre neuve. Mathis l'a posée hier matin, en sifflant, sans savoir pour qui il travaillait."),
    EFFETS({ drapeaux: { fin10: "eva" } }),
    FIN("c11_debut")
  ]);
})();
