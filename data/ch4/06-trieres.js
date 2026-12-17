/* Chapitre IV — Acte 17, Karl le sénéchal. La lettre, Trières et le Gouverneur, l'arrivée de Karl, le premier conseil. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, role, blessee, lotharLa, appel, Appel, agentLa } = LC.c4;
  const palier = e => LC.palierColonie(e.jauges.colonie);
  const bienVue = e => ["objets", "renfort-petit", "renfort-leger", "renfort-massif", "fin-speciale"].includes(palier(e));
  const malVue = e => ["malus", "abandon"].includes(palier(e));

  LC.scene("c4_restructuration", { acte: 17, titre: "Karl le sénéchal", lieu: "bureau", nomLieu: "Cabinet du Duc", garde: "forte", presents: ["duc:neutre", "alexandra:neutre"] }, [
    N("Le silence qui suit est lourd. Le Duc scrute ses cartes, pèse des options qu'il n'a plus. Alexandra regarde tour à tour son père et sa préceptrice."),
    D("duc", "mefiance", "Quelles méthodes, exactement ?"),
    N("Adelheid s'approche de la table. Elle pose le doigt sur les villages marqués à l'encre."),
    A("neutre", "Monseigneur, vos problèmes se tiennent par la main. Le banditisme prospère parce que vos forces sont dispersées. Vos revenus s'effondrent parce que les routes sont coupées. Vos défenses s'affaiblissent parce que vous essayez de tout protéger à la fois."),
    D("alexandra", "determination", "C'est logique. On ne peut pas être fort partout si on n'a pas assez d'hommes."),
    N("Le Duc regarde sa fille avec surprise. Si elle avait été un garçon, il l'aurait mêlée à ses affaires militaires depuis longtemps. Clovis est trop jeune. Et trop… enfantin."),
    D("duc", "neutre", "Que proposez-vous, concrètement ?"),
    A("neutre", "Une réorganisation. Votre capitaine ne peut pas commander les troupes sur le terrain et préparer la guerre de tout le duché. Il a assez d'hommes. Il lui manque quelqu'un qui tienne les cartes et les registres pendant qu'il est à cheval."),
    D("alexandra", "surprise", "Tu veux dire que papa a besoin d'un nouveau sénéchal ? Quelqu'un qui coordonne tout, pendant que le capitaine dirige les soldats ?"),
    A("neutre", "Précisément, jeune duchesse."),
    D("duc", "fatigue", "Trouver un homme compétent, avec nos ressources… Le prix d'un vrai stratège dépasse de loin nos moyens."),
    A("neutre", "Dans ma patrie, j'ai connu un homme. Un ancien commandant. Une expérience considérable. Il sort tout juste de sa retraite et cherche… un nouveau défi. Un ami, en quelque sorte, qui pourrait rendre service."),
    N("Les yeux du Duc s'éclairent malgré lui."),
    D("duc", "neutre", "Ses exigences ?"),
    A("neutre", "Modestes. Le gîte, le couvert. Et la satisfaction de servir une noble cause."),
    D("duc", "mefiance", "Cela semble… providentiel."),
    A("neutre", "Puis-je lui écrire, monseigneur ?"),
    N("Un long silence. Puis le Duc acquiesce lentement."),
    D("duc", "fatigue", "Faites, mademoiselle Stein. Je n'ai rien de mieux à essayer."),
    SORT("duc"),
    SORT("alexandra"),
    SI(agentLa, [
      N("Le soir même, elle descend au bourg, chez le verrier. Elle n'a pas besoin d'expliquer. Vogel pose ses lunettes sur l'établi."),
      ENTRE("agent", "neutre"),
      D("agent", "neutre", "Le Gouverneur ne répond pas aux lettres de ce genre, Stein. Il reçoit. Vous partez demain. Un véhicule vous attendra au col, à la borne des trois pins."),
      D("agent", "neutre", "Ne vous changez pas. Il voudra voir la robe."),
      SORT("agent")
    ], [
      N("La réponse à sa lettre arrive en quatre jours, ce qui est impossible par la route. Une seule ligne, sans marge, tapée à la machine."),
      N("« Venez. Col de Trières, borne des trois pins, jeudi, midi. Ne vous changez pas. »")
    ]),
    N("Elle dit au Duc qu'elle va chercher son ami à la frontière, que le voyage prendra une semaine. Le Duc lui prête un cheval et ne pose pas de question."),
    N("Alexandra, si. Mais à la porte de l'écurie, pas dans le cabinet."),
    ENTRE("alexandra", "inquiet"),
    D("alexandra", "inquiet", "Tu reviens, hein ?"),
    CHOIX([
      { t: "« Je reviens. Avec quelqu'un qui va nous aider. »", tag: "Promesse", effets: { alexandra: 2 }, suite: [
        A("neutre", "Je reviens. Avec quelqu'un qui va nous aider."),
        D("alexandra", "neutre", "Il est gentil ?"),
        P("Karl. Ou quelqu'un comme lui. Ils n'envoient que des gens comme lui."),
        A("neutre", "Il est efficace.")
      ] },
      { t: "« Pendant mon absence, vous relirez le traité de Vauclerc. Trois fois. »", tag: "Discipline", effets: { traits: { discipline: 1 }, alexandra: -1 }, suite: [
        A("neutre", "Pendant mon absence, vous relirez le traité de Vauclerc. Trois fois. Et vous m'en ferez le résumé en dix lignes."),
        D("alexandra", "moue", "Tu réponds pas à la question."),
        A("neutre", "Je réponds à une meilleure question.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c4_poste")
  ]);

  LC.scene("c4_poste", { acte: 17, lieu: "poste-trieres", nomLieu: "Trières, le poste de la Colonie", garde: "aucune", presents: [] }, [
    N("Deux jours de route vers l'est, puis la montée du col. À la borne des trois pins, le char de métal l'attend, moteur tournant. Le chauffeur ne descend pas. Il ouvre la portière de l'intérieur."),
    N("Une heure plus tard, elle franchit le portail de Trières dans sa robe de préceptrice de Vermillon. Les sentinelles la regardent passer comme on regarde une indigène qui s'est trompée de chemin."),
    P("Le béton. L'odeur de l'huile de moteur. Les ordres en allemand. Cinq ans que je n'ai pas entendu crier dans ma langue."),
    P("Je devrais me sentir chez moi."),
    N("Dans la cour, une promotion de cadets fait l'exercice au pas cadencé. Des garçons de dix-sept, dix-huit ans, en gris, le crâne rasé sur les côtés."),
    SI(e => d(e).frereEloigne, [
      P("Mon frère n'est pas parmi eux. Je le cherche quand même. J'ai demandé qu'on l'éloigne. On m'a peut-être écoutée."),
    ], [
      P("Mon frère est peut-être là. Je cherche un menton, une démarche. Ils se ressemblent tous, avec ce crâne."),
      CHOIX([
        { t: "Demander à l'officier de garde où est le cadet Stein.", tag: "Famille", effets: { famille: 3, colonie: -1 }, suite: [
          ENTRE("aide", "neutre"),
          A("neutre", "Le cadet Stein. Deuxième année. Où est-il ?"),
          D("aide", "neutre", "En manœuvre au col nord, Frau Stein. Toute la section. Retour dans dix jours."),
          D("aide", "joie", "Le Gouverneur a pensé que vous demanderiez. Il a dit de vous donner ceci."),
          N("Un dessin, plié en quatre. Un château sur un rocher, des fenêtres, une petite silhouette à une des fenêtres. Fait au crayon, maladroitement, par quelqu'un qui a dix-sept ans et dessine comme à six."),
          P("Le Gouverneur a fait éloigner mon frère pour qu'on ne se voie pas. Et il a fait faire un dessin, pour que je sache qu'il l'a vu avant moi."),
          SORT("aide")
        ] },
        { t: "Ne rien demander. Elle est ici en service.", tag: "Discipline", effets: { colonie: 1, traits: {} }, suite: [
          N("Elle ne demande rien. Elle passe devant les cadets sans tourner la tête."),
          P("Si je le vois, je m'arrêterai. Si je m'arrête, on le notera. Mieux vaut ne pas le voir.")
        ] }
      ])
    ]),
    N("On la fait monter par un escalier de béton jusqu'au troisième étage. Un couloir propre, des portes numérotées. Derrière la dernière, de la musique : une marche militaire, sur un gramophone, trop fort."),
    ALLER("c4_gouverneur")
  ]);

  LC.scene("c4_gouverneur", { acte: 17, lieu: "bureau-gouverneur", nomLieu: "Trières, le bureau du Gouverneur", garde: "forte", presents: ["gouverneur:joie"],
    echecs: { rappel: { titre: "Relevée", texte: ["Le Gouverneur ne cesse pas de sourire. Il ne cesse jamais.", "« Vous êtes fatiguée, Stein. Cinq ans chez les barbares, c'est long. On va vous reposer. »", "On ne la ramène pas au col. On lui donne une chambre au troisième étage, avec une fenêtre qui ne s'ouvre pas.", "À Vermillon, une préceptrice ne revient pas. Une autre est envoyée, plus tard. Alexandra ne la tutoie jamais."] } } }, [
    N("Il est debout derrière son bureau, dos à la porte, et il dirige la marche militaire avec un crayon. Il est grand. Plus jeune qu'elle ne l'avait imaginé. Pas quarante ans. Les cheveux blond cendré coiffés en arrière, une raie nette comme un trait de règle."),
    N("Il se retourne. Il sourit. Il a un sourire facile, large, de ceux qu'on voit sur les affiches de recrutement."),
    D("gouverneur", "joie", "Stein ! L'institutrice des barbares, en personne. Entrez, entrez. Ne saluez pas, vous allez abîmer la robe."),
    N("Elle salue quand même. Le bras tendu, le talon qui claque, comme on le lui a appris."),
    A("neutre", "Heil Io, Herr Gouverneur."),
    D("gouverneur", "rire", "Heil Io, Heil Io. Asseyez-vous. On n'est pas à Berlin. À Berlin, on vous aurait déjà fait attendre deux heures pour vous apprendre la vie."),
    N("Il arrête le gramophone d'un doigt. Il s'assied sur le coin de son bureau, une jambe pendante, et la regarde de haut en bas."),
    D("gouverneur", "rireMoqueur", "La robe de l'ennemi. Ça vous va affreusement bien. On dirait une gravure de mode de 1700. Ils n'ont vraiment rien inventé depuis, hein ?"),
    SI(blessee, [D("gouverneur", "neutre", "Et la main. Montrez. …Oui. Ils vous ont bien arrangée, dans cette forêt. Vous avez gardé deux doigts pour la Colonie. Je les compte comme des médailles.")]),
    D("gouverneur", "neutre", "Alors. La petite. Racontez-moi la petite. Pas le rapport, je l'ai lu. Racontez."),
    CHOIX([
      { t: "Un rapport net. Les chiffres, les acquis, les failles. Comme au centre.", tag: "Rigueur", effets: { colonie: 3, traits: {} }, suite: [
        A("neutre", "Quatorze ans. Trois langues courantes, une quatrième en cours. Arithmétique, géométrie, comptabilité de domaine. Échecs : elle me bat une partie sur quatre. Rhétorique : supérieure à celle des conseillers de son père."),
        A("neutre", "Les failles : trop d'empathie pour les paysans. Une méfiance naissante envers moi. Un frère qui l'aime et qu'elle délaisse."),
        D("gouverneur", "joie", "« Trop d'empathie pour les paysans. » C'est magnifique. Vous parlez d'elle comme d'un char d'assaut qui aurait un défaut de chenille."),
        D("gouverneur", "neutre", "C'est exactement comme ça qu'il faut en parler. Continuez comme ça, Stein, et vous n'aurez jamais d'ennuis.")
      ] },
      { t: "Parler d'elle avec chaleur. Ce qu'elle est devenue. Ce qu'elle a trouvé seule.", tag: "Fierté", effets: { colonie: -1, traits: { empathie: 1 }, drapeaux: { gouvTaquine: true } }, suite: [
        A("neutre", "Elle trouve des choses seule, Herr Gouverneur. L'an dernier, elle a inventé un prêt à intérêt pour sauver un village. Elle a douze… quatorze ans. Elle a compris toute seule ce que les Targaiens voulaient vraiment."),
        A("neutre", "Elle lit mon visage. Elle sait quand je mens."),
        N("Le Gouverneur l'écoute avec un sourire de plus en plus large. Quand elle s'arrête, il applaudit. Trois fois, doucement."),
        D("gouverneur", "rireMoqueur", "Stein. Vous êtes amoureuse."),
        A("neutre", "…Herr Gouverneur ?"),
        D("gouverneur", "rire", "Pas comme ça, voyons. Comme une mère est amoureuse d'un enfant qui marche. C'est charmant. C'est très allemand, en fait. Achenhaus en parle, dans son livre. Le chapitre quatre. Vous l'avez lu, le chapitre quatre ?"),
        D("gouverneur", "neutre", "Elle les aimait, et elle s'en servait. Les deux. En même temps. C'est ce qui fait les grandes pédagogues.")
      ] },
      { t: "Minimiser. « Elle progresse. Il faudra encore du temps. »", tag: "Prudence", effets: { colonie: -2, soupcons: -2 }, suite: [
        A("neutre", "Elle progresse. Il faudra encore du temps avant qu'elle soit utile."),
        D("gouverneur", "mefiance", "Du temps. Tout le monde me demande du temps. Berlin me demande du temps. Les météorologues me demandent du temps. Ma propre mère, dans ses lettres, me demande du temps."),
        D("gouverneur", "joie", "Je n'aime pas le temps, Stein. Le temps, c'est ce qui arrive aux gens qui n'ont pas de plan. Votre rapport dit autre chose que votre bouche. Je préfère votre rapport.")
      ] }
    ]),
    N("On frappe. Un aide de camp entre, salue, pose un dossier sur le bureau. Derrière lui, dans le couloir, deux soldats tiennent un garçon de quinze ou seize ans. Les mains liées. Une pommette fendue. Il porte des vêtements de la vallée."),
    ENTRE("aide", "neutre"),
    ENTRE("prisonnier", "peur"),
    D("aide", "neutre", "Le voleur de cuivre, Herr Gouverneur. Pris cette nuit à la clôture sud. Quarante mètres de fil. Et le soldat Brandt, qui le lui avait vendu contre trois poules."),
    D("gouverneur", "rire", "Trois poules ! Trois poules pour quarante mètres de cuivre de la patrie. Brandt n'a aucun sens du commerce. C'est presque ça le plus grave."),
    D("gouverneur", "neutre", "Brandt : la carrière, six mois. Il cassera des cailloux en se demandant combien de poules vaut un caillou."),
    D("gouverneur", "joie", "Le garçon : pendu à la porte sud, ce soir. Avec le fil qu'il a volé. C'est économique, et c'est pédagogique. Vous voyez, Stein, je fais de la pédagogie, moi aussi."),
    N("Il dit ça avec le même sourire qu'avant. Pas de colère. Pas de plaisir non plus. Le sourire d'un homme qui commande un repas."),
    N("Le garçon ne comprend pas l'allemand. Il comprend le sourire. Il se met à trembler."),
    CHOIX([
      { t: "Ne rien dire. Regarder le garçon. Retenir son visage.", tag: "Silence", effets: { colonie: 1, traits: { discipline: 1 } }, suite: [
        N("Elle ne dit rien. Elle regarde le garçon. Il a des taches de rousseur et une dent de devant cassée."),
        P("Je retiens son visage. Ça ne sert à rien. Je le fais quand même."),
        SORT("prisonnier"), SORT("aide"),
        N("Le soir, en montant dans le véhicule, elle ne regardera pas vers la porte sud.")
      ] },
      { t: "« Il connaît les sentiers de la vallée. Pendu, il ne vaut rien. Vivant, c'est un guide. »", tag: "Calcul", verrou: e => e.traits.lucidite >= 5 || e.jauges.colonie >= 55, raison: "Le Gouverneur n'écoute pas les agents qu'il n'estime pas.", effets: { colonie: 2, traits: { lucidite: 1 }, drapeaux: { guideSauve: true } }, suite: [
        A("neutre", "Herr Gouverneur. Un voleur de cuivre de la vallée connaît tous les sentiers de la vallée. Pendu, il ne vaut que son poids de fil. Vivant, c'est un guide. Et il saura toute sa vie à qui il doit d'être vivant."),
        D("gouverneur", "surprise", "…Tiens."),
        N("Il la regarde. Il regarde le garçon. Il sourit encore plus."),
        D("gouverneur", "rire", "Vous êtes devenue économe, Stein ! Le pays déteint. Très bien. Il vivra. Il servira de guide aux équipes de relevé."),
        D("gouverneur", "joie", "Et pour qu'il se souvienne de la différence entre voler et servir, on lui coupera un doigt. Un seul. Je ne suis pas un monstre. Lequel, à votre avis ? Vous êtes la pédagogue."),
        P("Il me demande de choisir. C'est le prix. Il veut voir si je le paie."),
        CHOIX([
          { t: "« Le petit doigt de la main gauche. »", tag: "Payer", effets: { colonie: 2, traits: { discipline: 1, empathie: -1 } }, suite: [
            A("neutre", "Le petit doigt. Main gauche."),
            D("gouverneur", "joie", "Le plus inutile. Évidemment. Vous l'aimez bien, déjà."),
            SORT("prisonnier"), SORT("aide"),
            P("Un doigt pour une vie. C'est un bon prix. Je me le répéterai jusqu'à ce que j'y croie.")
          ] },
          { t: "« Aucun. Un guide qui a peur se trompe de chemin. »", tag: "Défi", effets: e => e.jauges.colonie >= 60 ? { colonie: -2, drapeaux: { gouvDefie: true } } : { colonie: -6, drapeaux: { gouvDefie: true } }, suite: [
            A("neutre", "Aucun. Un guide qui a peur se trompe de chemin. Exprès."),
            N("Un silence. Puis le Gouverneur rit, un vrai rire, la tête en arrière."),
            D("gouverneur", "rire", "Elle me refuse un doigt ! Une institutrice me refuse un doigt dans mon propre bureau !"),
            D("gouverneur", "neutre", "Accordé. Pour cette fois. Mais je m'en souviendrai, Stein. Je me souviens de tout ce qui m'amuse."),
            SORT("prisonnier"), SORT("aide")
          ] }
        ])
      ] },
      { t: "Approuver. « La clôture, c'est la frontière. Qui la franchit doit le payer. »", tag: "Fidélité", effets: { colonie: 4, traits: { empathie: -1 } }, suite: [
        A("neutre", "La clôture, c'est la frontière, Herr Gouverneur. Si la vallée apprend qu'on peut la voler pour trois poules, on la volera tous les soirs."),
        D("gouverneur", "joie", "Voilà ! Voilà une phrase que j'aurais pu dire. Vous avez entendu, Lindner ? Notez-la. Je la redirai en réunion comme si elle était de moi."),
        SORT("prisonnier"), SORT("aide"),
        P("Le garçon n'a pas compris un mot. Il a compris qu'une femme en robe de chez lui a parlé et que l'homme a ri.")
      ] }
    ]),
    N("Le Gouverneur se lève, va à la fenêtre. Dehors, la plaine de Trières, les casernes, l'usine à cartouches, la cheminée de l'hôpital. Plus loin, les montagnes. Il parle sans se retourner."),
    D("gouverneur", "neutre", "Vous savez combien nous sommes, Stein ? Trente mille. Trente mille Allemands au milieu d'un continent de barbares qui ont des châteaux plus beaux que les nôtres et rien dans la tête."),
    D("gouverneur", "joie", "Et vous savez qui devrait avoir peur ? Eux. Nous sommes le peuple qui a reconstruit Hambourg sur ses propres cendres. Le peuple d'Achenhaus. D'un Leader qui a élevé des orphelins pour en faire un État. Il n'y a rien sur ce continent qui nous arrive à la cheville."),
    D("gouverneur", "neutre", "Je vais vous dire un secret que tout Trières connaît. Je suis pour la guerre. Ouverte. Pas vos petites manœuvres de salon, ne le prenez pas mal. Une saison de préparation, une saison de marche, et ce continent est à nous."),
    D("gouverneur", "fatigue", "Mais le Reich n'a pas parlé. Quand le passage rouvrira, Berlin décidera. Et j'obéirai. La fidélité, Stein, c'est ce qui nous distingue d'eux. Ils trahissent leurs rois pour trois chevaux. Nous, nous attendons."),
    N("Il se retourne. Le sourire est revenu, comme si on l'avait rallumé."),
    D("gouverneur", "joie", "Qu'en pense l'institutrice ? La guerre, ou les petites manœuvres ?"),
    CHOIX([
      { t: "« La guerre. Quand l'ordre viendra, je veux être là. »", tag: "Ferveur", effets: { colonie: 4, traits: {} , drapeaux: { avisGuerre: "guerre" } }, suite: [
        A("neutre", "La guerre, Herr Gouverneur. Quand l'ordre viendra, je veux être là."),
        D("gouverneur", "joie", "Vous serez là. Vous serez même devant. Avec votre petite duchesse à côté de vous, si vous l'avez bien élevée."),
        P("Avec Alexandra à côté de moi. Dans une guerre contre son propre continent. Il l'a dit en souriant. Il le pense.")
      ] },
      { t: "« Les petites manœuvres. Un duché qui vous appelle vaut dix duchés conquis. »", tag: "Stratégie", effets: e => e.traits.lucidite >= 6 ? { colonie: 3, traits: { lucidite: 1 }, drapeaux: { avisGuerre: "manoeuvres" } } : { colonie: 1, drapeaux: { avisGuerre: "manoeuvres" } }, suite: [
        A("neutre", "Les manœuvres. Un duché conquis, il faut le tenir avec des soldats. Un duché qui vous a appelé, il se tient tout seul. Et il montre aux autres que la porte est ouverte."),
        D("gouverneur", "rireMoqueur", "Vous parlez comme Berlin. C'est un compliment. À moitié."),
        D("gouverneur", "neutre", "Mais vous avez raison sur un point : un pays qui appelle, ça se raconte. Ça fait de la propagande gratuite. Je déteste quand quelqu'un d'autre a raison, Stein. Ça me donne de l'appétit.")
      ] },
      { t: "« J'obéirai à l'ordre, quel qu'il soit. Je n'ai pas d'avis. »", tag: "Discipline", effets: { colonie: 2, soupcons: -1 }, suite: [
        A("neutre", "J'obéirai à l'ordre, quel qu'il soit. Je n'ai pas d'avis à donner, Herr Gouverneur."),
        D("gouverneur", "exaspere", "Oh, voilà, la réponse du manuel. Page douze. Vous avez un avis, Stein, tout le monde a un avis. Vous l'avez caché si bien que vous ne savez plus où."),
        D("gouverneur", "joie", "C'est très bien, remarquez. Les gens qui ne savent plus où est leur avis font d'excellents agents.")
      ] }
    ]),
    N("Il revient s'asseoir, cette fois derrière le bureau. Il ouvre le dossier de l'aide de camp, le referme, sourit."),
    D("gouverneur", "neutre", "Bon. Votre lettre. Vous voulez un stratège pour votre Duc. Un sénéchal qui n'en a pas le titre. Quelqu'un qui fera le sale travail pendant que vous restez la gentille étrangère qui console."),
    D("gouverneur", "joie", "J'ai l'homme qu'il vous faut. Karl. Karl Strategger. Oberleutnant. Soixante ans, un œil, aucune patience. Il s'ennuie à mourir ici, il m'insulte à chaque repas, il est parfait."),
    SI(e => bienVue(e), [
      D("gouverneur", "joie", "Il emmènera son aide de camp, un indigène de Valdris qui sait écrire. Et je vous donne une caisse de pharmacie, deux postes de radio, et mon estime. La dernière chose est la plus rare.")
    ]),
    SI(e => ["renfort-petit", "renfort-leger", "renfort-massif", "fin-speciale"].includes(palier(e)), [
      D("gouverneur", "neutre", "Et le jour où vous me trouverez une bonne excuse, je vous envoie une section du génie. Trouvez-moi une bonne excuse, Stein. Quelque chose qui vaille la peine qu'on creuse."),
      EFFETS({ drapeaux: { promesseGenie: true } })
    ]),
    SI(malVue, [
      D("gouverneur", "froide", "Et pendant qu'il y est, il me fera des rapports. Sur le duché. Sur le Duc. Sur vous. Vous serez sa subordonnée, Stein. Ne le prenez pas mal. Prenez-le comme un encouragement à me redonner envie de vous lire."),
      EFFETS({ drapeaux: { karlSurveille: true } })
    ]),
    CHOIX([
      { t: "« Merci, Herr Gouverneur. L'Oberleutnant sera le bienvenu. »", tag: "Accepter", effets: { colonie: 2 }, suite: [
        A("neutre", "Merci, Herr Gouverneur. L'Oberleutnant sera le bienvenu."),
        D("gouverneur", "rire", "Le bienvenu ! Personne n'a jamais dit ça de Karl. Il va être tellement vexé.")
      ] },
      { t: "« Quelqu'un de plus diplomate, peut-être ? Le Duc est fier. Ses conseillers aussi. »", tag: "Réserve", effets: { traits: { lucidite: 1 }, drapeaux: { karlPrevenue: true } }, suite: [
        A("neutre", "Quelqu'un de plus diplomate, peut-être ? Le Duc est fier. Ses conseillers le sont encore plus."),
        D("gouverneur", "rireMoqueur", "Un diplomate ? J'en ai un. Il est assis en face de moi, dans une robe de 1700."),
        D("gouverneur", "joie", "Karl, c'est le marteau. Vous, c'est la main qui le tient. On ne demande pas au marteau d'être poli. On demande à la main de viser."),
        P("Il veut que Karl soit odieux. Pour que je paraisse raisonnable à côté. Le méchant et la gentille. C'est un vieux tour. Il marche toujours.")
      ] },
      { t: "« Je n'ai besoin de personne. Karl ruinera en un mois ce que j'ai fait en cinq ans. »", tag: "Orgueil", effets: { colonie: -8 }, suite: [
        A("neutre", "Herr Gouverneur, avec respect : je n'ai besoin de personne. Un homme comme Karl ruinera en un mois cinq ans de confiance."),
        N("Le sourire ne bouge pas. Il ne bouge jamais."),
        D("gouverneur", "sourireCruel", "Cinq ans de confiance. Celle du Duc, ou la vôtre envers lui ?"),
        D("gouverneur", "neutre", "Karl part dans une semaine. Vous rentrez demain. Vous l'accueillerez dans la cour avec le salut. Sinon, vous restez ici, et c'est quelqu'un d'autre qui l'accueillera. Choisissez, Stein. Je vous laisse choisir. Je suis comme ça."),
        CHOIX([
          { t: "Céder. « Je l'accueillerai. »", tag: "Soumission", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [
            A("neutre", "Je l'accueillerai, Herr Gouverneur."),
            D("gouverneur", "joie", "Je savais que vous choisiriez bien. J'avais parié avec Lindner. Il me doit une bouteille.")
          ] },
          { t: "Insister. « Alors renvoyez-moi l'ordre par écrit. Je le contesterai à Berlin. »", tag: "Défi", effets: { colonie: -100 }, suite: [
            A("neutre", "Alors donnez-moi l'ordre par écrit. Quand le passage rouvrira, je le contesterai à Berlin."),
            D("gouverneur", "rire", "Berlin ! Elle veut écrire à Berlin !")
          ] }
        ])
      ] }
    ]),
    D("gouverneur", "neutre", "Une dernière chose. La petite."),
    D("gouverneur", "joie", "Un jour, je veux la rencontrer. Pas maintenant. Quand elle sera prête. Je veux voir ce qu'une Allemande a fait d'une barbare en dix ans. Achenhaus en aurait pleuré de jalousie."),
    SI(e => d(e).frereEloigne, [D("gouverneur", "neutre", "Ah, et votre frère. J'ai lu vos marges. Il part pour le poste du sud le mois prochain. Vous voyez ? Je lis les marges. Je lis tout. Même ce qu'on n'écrit pas.")]),
    SI(e => !d(e).frereEloigne, [D("gouverneur", "joie", "Votre frère, au fait. Un bon garçon. Il a votre menton. Je l'ai à l'œil.")]),
    N("Il remet le gramophone. La marche militaire reprend où elle s'était arrêtée. Il recommence à diriger avec son crayon, comme si elle était déjà partie."),
    SORT("gouverneur"),
    P("Charmant. Drôle. Il ne m'a pas menacée une seule fois. Il n'en a pas eu besoin."),
    P("Le soir, le véhicule la ramène au col. Elle ne regarde pas vers la porte sud."),
    SI(e => d(e).guideSauve, [P("Il y avait un garçon avec une main bandée, à l'arrière d'un camion, dans la cour. Il m'a regardée passer. Il ne sait pas mon nom. Il sait mon visage.")]),
    ALLER("c4_karl_arrivee")
  ]);

  LC.scene("c4_karl_arrivee", { acte: 17, lieu: "cour-auto", nomLieu: "Cour d'honneur, une semaine plus tard", garde: "forte", tenue: "infiltree", presents: ["duc:surprise", "alexandra:surprise"] }, [
    N("Une semaine plus tard, un char de métal sans cheval remonte l'allée du château dans un bruit de tonnerre enroué. Les servantes se signent. Un palefrenier lâche un seau."),
    SI(e => d(e).film === "fondateur" || d(e).film === "inconnue", [D("alexandra", "surprise", "Comme dans le film… Le chariot qui roulait tout seul.")]),
    N("Deux hommes en descendent. Le premier porte un uniforme noir d'une coupe que personne ici ne connaît, une casquette qui lui jette une ombre sur le visage. Le second, plus jeune, porte la même tenue en plus grossier."),
    N("Le char repart aussitôt. Il disparaît dans le paysage en laissant une odeur que personne au château ne sait nommer."),
    ENTRE("karl", "neutre"),
    N("La prestance frappe tous les témoins. Grand. Le dos droit malgré la soixantaine. Une balafre court du front à la joue gauche, et un bandeau noir ferme cet œil pour toujours. L'autre a une intensité qui gêne."),
    N("Adelheid descend les marches pour l'accueillir. Face à lui, elle redresse la nuque."),
    CHOIX([
      { t: "Le salut complet. Le bras tendu, la voix claire. Devant tout le château.", tag: "Protocole", effets: { colonie: 4, soupcons: 6, rel: { karl: 2 }, alexandra: -1, drapeaux: { salutPublic: true } }, suite: [
        N("Elle porte la main droite au ciel et déclare d'une voix claire :"),
        A("neutre", "Heil Io, Oberleutnant !"),
        D("karl", "neutre", "Heil Io, Adelheid Stein. J'ai reçu votre lettre et les rapports sur votre situation. Avez-vous besoin de mes services ?"),
        N("Dans la cour, le silence. Le capitaine, sur les marches, a vu le bras tendu. Toute la maison l'a vu."),
        P("Il fallait le faire. Le Gouverneur l'a demandé. Et maintenant, tout Vermillon sait que la préceptrice salue comme un soldat.")
      ] },
      { t: "Un salut bref, discret. La main au front, à peine. Pas devant le Duc.", tag: "Discrétion", effets: e => d(e).karlSurveille ? { colonie: -5, rel: { karl: -2 }, soupcons: 2 } : { colonie: -2, rel: { karl: -1 }, soupcons: 2 }, suite: [
        N("Elle s'incline légèrement, la main droite effleure sa tempe. Un geste qui pourrait passer pour une politesse étrangère."),
        N("L'œil unique de Karl se plisse."),
        D("karl", "colereFroide", "…Heil Io, Stein. On a perdu ses manières, chez les barbares ?"),
        N("Il l'a dit en allemand, assez bas. Mais il a fait exprès de le dire."),
        P("Il le notera. Dans son premier rapport. Je viens de lui donner sa première ligne.")
      ] }
    ]),
    N("Karl se tourne vers le Duc qui s'approche, accompagné d'Alexandra. Il s'incline brièvement."),
    D("karl", "neutre", "Je me présente, Duc. Karl Strategger. Oberleutnant de la Colonie."),
    D("duc", "surprise", "Soyez le bienvenu, Ober… lou… nant… Strategger. Votre réputation vous précède."),
    D("karl", "rireMoqueur", "Monseigneur me fait trop d'honneur. La lettre de la camarade Stein m'a expliqué les grandes lignes. Puis-je examiner la situation de plus près ?"),
    D("duc", "neutre", "Naturellement. Mademoiselle Stein vous fera visiter le château et vous exposera nos… difficultés, plus en détail."),
    SORT("duc"),
    N("Une fois les présentations faites, Alexandra s'approche de sa préceptrice. Sa voix porte une curiosité mêlée d'inquiétude."),
    D("alexandra", "inquiet", e => Appel(e) + ", pourquoi tu sembles si… écrasée, devant Karl ?"),
    P("Elle a vu. Le changement de ma posture, de ma voix. Elle a tout vu."),
    A("neutre", "Il est mon supérieur en grade. C'est la discipline de la hiérarchie militaire de ma patrie, petite duchesse."),
    D("alexandra", "surprise", "Tu m'en as un peu parlé dans tes leçons, mais si tu es gradée…"),
    N("Elle marque une pause. Ses yeux s'agrandissent."),
    D("alexandra", "surprise", "Ça veut dire que tu es une militaire ?"),
    SI(e => d(e).uniformeDit, [P("« Mon uniforme. » Je l'ai dit au jardin. Elle a rangé le mot quelque part et elle vient de le ressortir.")]),
    CHOIX([
      { t: "« C'est exact. Chez moi, tous les citoyens sont des combattants. »", tag: "Vérité", effets: { alexandra: 2, soupcons: 3, traits: { lucidite: 1 }, drapeaux: { soldateAvouee: true } }, suite: [
        A("neutre", "C'est exact. Dans ma patrie, tous les citoyens sont des combattants. Chacun a reçu un entraînement minimum à la guerre. Hommes ou femmes. Ou enfants."),
        D("alexandra", "neutre", "…Donc tu m'enseignes comme une future soldate ?"),
        A("neutre", "Je vous enseigne à survivre, jeune duchesse. Dans un monde incertain, c'est la plus précieuse des compétences."),
        P("Elle ne demande pas pourquoi un pays envoie une soldate éduquer une héritière. Pas aujourd'hui.")
      ] },
      { t: "Mentir : « Infirmière militaire. Il y a longtemps. Rien de plus. »", tag: "Mensonge", effets: e => d(e).salutPublic ? { soupcons: 6, alexandra: -4, drapeaux: { mensongeKarl: true } } : { soupcons: 2, alexandra: -2, drapeaux: { mensongeKarl: true } }, suite: [
        A("neutre", "Infirmière, dans l'armée. Il y a longtemps. C'est pour ça que je sais soigner. Rien de plus."),
        SI(e => d(e).salutPublic, [
          N("Derrière elle, Karl a entendu. Il ne se retourne pas. Il dit seulement, en passant, dans la langue du pays :"),
          D("karl", "rireMoqueur", "Infirmière. Elle soigne, c'est vrai. À la baïonnette."),
          N("Alexandra regarde Karl, puis sa préceptrice. Elle ne dit rien. Ce silence-là est nouveau."),
          P("Il l'a fait exprès. Il a fait exprès de me démentir devant elle.")
        ], [
          D("alexandra", "mefiance", "Tu fais la bouche."),
          P("…Toujours.")
        ])
      ] },
      { t: "Éluder : « Nous en parlerons ce soir. Pas devant lui. »", tag: "Esquive", effets: { alexandra: -1, soupcons: 1, drapeaux: { soldateAvouee: true } }, suite: [
        A("neutre", "Ce soir. Dans l'étude. Pas devant l'Oberleutnant."),
        N("Le soir, Alexandra vient. Elle attend. Adelheid lui dit la vérité, la même qu'elle aurait dite dans la cour : un pays où tout le monde est soldat."),
        D("alexandra", "neutre", "Pourquoi tu voulais pas le dire devant lui ?"),
        A("neutre", "Parce qu'il aurait dit autre chose. Et il l'aurait dit plus mal.")
      ] }
    ]),
    SORT("karl"),
    SORT("alexandra"),
    ALLER("c4_conseil_karl")
  ]);

  LC.scene("c4_conseil_karl", { acte: 17, lieu: "salle-conseil", nomLieu: "La salle du conseil", garde: "forte", presents: ["duc:neutre", "capitaine:mefiance", "karl:neutre", "conseiller:mefiance"] }, [
    N("La semaine qui suit, Karl Strategger prend ses fonctions et la mesure du territoire. Ses méthodes déconcertent. On lui résiste partout."),
    N("Dans la salle du conseil, le capitaine se tient droit face au nouveau sénéchal, la mâchoire serrée. Les conseillers du Duc observent cette première confrontation."),
    D("karl", "neutre", "Capitaine. Vos effectifs sont faibles. Deux cents hommes armés pour un château et une quinzaine de villages. Compétents, pour le standard médiéval d'ici. Je vous l'accorde."),
    N("Le capitaine fronce les sourcils. Il ne répond pas."),
    D("karl", "neutre", "Vos dangers : les déserteurs de Reyon à l'ouest. Les Targaiens au sud. Les bandits à l'est. Et un risque de révolte paysanne au milieu. Toutes les routes commerciales coupées, des pillages perpétuels, et les taxes de votre suzerain qui ne vous laissent pas un sou."),
    N("Il marque une pause. Son œil unique balaie l'assemblée."),
    D("karl", "mepris", "Votre situation fait peine à voir, Duc."),
    D("capitaine", "colere", "Attention à votre langage, étranger !"),
    D("duc", "colere", "Du calme, capitaine."),
    N("Le Duc est vexé. Humilié par l'analyse brutale. Mais il a dit : du calme."),
    CHOIX([
      { t: "S'approcher de Karl et murmurer : « Retenue. Nous aurons besoin de ces gens. »", tag: "Tempérer", effets: e => d(e).karlSurveille ? { rel: { karl: -1, duc: 1 }, soupcons: -1 } : { rel: { duc: 1 }, soupcons: -1, traits: {} }, suite: [
        N("Adelheid s'approche de son camarade et murmure, en allemand :"),
        A("neutre", "Faites preuve de retenue, Oberleutnant. Nous risquons de perdre nos futures relations avec cette province."),
        N("L'officier hoche imperceptiblement la tête."),
        D("karl", "neutre", "Je vous aurais bien proposé une route commerciale avec la Colonie. Mais aucun de vos produits ne nous intéresse, à part vos récoltes. Et vous n'en avez plus."),
        P("Voilà sa version de la retenue.")
      ] },
      { t: "Le laisser faire. Qu'il soit le méchant ; tu seras la raisonnable.", tag: "Calcul", effets: { colonie: 2, rel: { capitaine: -1 }, drapeaux: { karlMarteau: true } }, suite: [
        N("Adelheid ne bouge pas. Elle regarde la table, les mains jointes, l'air de quelqu'un qui désapprouve en silence."),
        P("Le marteau et la main. Le Gouverneur a raison : qu'il frappe. On viendra me demander de le retenir."),
        D("karl", "neutre", "Une route commerciale avec la Colonie ? Vous n'avez rien à vendre. À part vos récoltes, et vous n'en avez plus.")
      ] },
      { t: "Appuyer Karl. « L'Oberleutnant a raison. Et vous le savez tous. »", tag: "Fermeté", effets: { colonie: 3, rel: { karl: 1, capitaine: -2, duc: -1 }, soupcons: 3, drapeaux: { conseilHostile: true } }, suite: [
        A("neutre", "L'Oberleutnant a raison, messieurs. Et vous le savez tous. Vous le dites tout bas depuis trois automnes."),
        N("Le vieux conseiller se tourne vers elle, lentement."),
        D("conseiller", "colere", "Depuis quand une préceptrice parle-t-elle au conseil ?"),
        D("karl", "rireMoqueur", "Depuis qu'elle a plus de cervelle que le conseil."),
        P("Les voilà unis contre nous. C'est déjà quelque chose : ils étaient désunis contre tout le reste.")
      ] }
    ]),
    D("karl", "neutre", "Ludovic. Apporte-moi du papier et un crayon. Je vais vous proposer mes solutions. Je vous préviens : des sacrifices sont nécessaires."),
    ENTRE("ludovic", "neutre"),
    N("L'homme qui l'accompagne s'avance. Même tenue que Karl, en plus grossier. Visiblement un homme d'ici, qui a pris l'uniforme de cette « Colonie »."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra, qui assiste au conseil depuis la semaine dernière sur ordre de son père, s'approche de lui pendant qu'il cherche le papier."),
    D("alexandra", "neutre", "Comment vous appelez-vous ?"),
    N("L'homme jette un coup d'œil vers Karl. Puis il se penche vers elle."),
    D("ludovic", "mefiance", "Ludovic, jeune duchesse. Mais faites attention à ces gens. Ils sont sans scrupules."),
    EFFETS({ drapeaux: { nomLudovic: true } }),
    N("Il retourne auprès de son supérieur, pose le papier et le crayon devant lui."),
    P("Il l'a dit assez bas pour que Karl n'entende pas. Pas assez bas pour moi."),
    CHOIX([
      { t: "Faire semblant de ne pas avoir entendu.", tag: "Discrétion", effets: { drapeaux: { ludovicCouvert: true } }, suite: [P("Il a une famille quelque part, sûrement. On n'a pas d'aide de camp indigène sans une famille quelque part. Je garde ça pour plus tard.")] },
      { t: "Le regarder. Qu'il sache que tu as entendu.", tag: "Avertissement", effets: { colonie: 1, drapeaux: { ludovicAverti: true } }, suite: [
        N("Elle croise son regard. Une seconde. Il pâlit, imperceptiblement."),
        P("Il sait que je sais. Il ne recommencera pas. Ou il recommencera mieux.")
      ] }
    ]),
    N("Le nouveau sénéchal trace un schéma, rapidement. Puis il relève la tête."),
    D("karl", "neutre", "D'après le renseignement de ma patrie, les Targaiens du sud ont une culture du froid. Ils migrent vers le nord pendant l'hiver. Vous le subissez sous forme de raids."),
    D("karl", "neutre", "Mais ces peuples se considèrent comme un tout. Un empire. Cela offre un espoir de diplomatie."),
    N("Il désigne le sud du duché sur la carte."),
    D("karl", "neutre", "Je propose qu'on leur accorde les terres du sud pour la saison. Chaque année. En échange de leurs services. Par exemple…"),
    N("Il attend. Ni le Duc, ni le capitaine, ni les conseillers ne répondent. Adelheid connaît la réponse. Ce n'est pas son rôle."),
    D("alexandra", "determination", "Qu'ils se battent à nos côtés ?"),
    D("karl", "joie", "Exact, petite. Beau travail, Stein. L'éducation de cette fille est excellente. Elle a plus de cervelle que les autres ici présents."),
    N("Alexandra rayonne sous le compliment."),
    SI(e => d(e).ideeTargaiens, [P("Elle y avait pensé il y a un an, à la fenêtre, devant un pendu. Karl ne le sait pas. Elle, si.")]),
    ENTRE("conseiller2", "colere"),
    D("conseiller2", "colere", "Vous voulez vendre les terres du Duc aux barbares du sud ?!"),
    D("conseiller", "colere", "Quelle honte ! Où est l'honneur ?"),
    D("conseiller2", "colere", "Vous avez vu les finances du duché ? Nous ne pouvons pas nous permettre de perdre davantage !"),
    D("karl", "neutre", "C'est pour ça que j'ai dit « la saison »."),
    D("karl", "mepris", "Vous pouvez survivre un hiver sans quelques villages. Prenez ces gens, installez-les plus au nord. Ils reviendront au printemps."),
    N("Il parle de déplacer des villages entiers comme d'une évidence. Comme d'une norme."),
    D("karl", "rireMoqueur", "Et ce n'est pas comme si ces paysans payaient quoi que ce soit quand ils se font piller par les Targaiens."),
    D("conseiller", "colere", "Aussi faibles soient les recettes, elles restent vitales !"),
    D("karl", "neutre", "Vous avez mon point, Duc. On évite les raids du sud en donnant les terres pour l'hiver, chaque année, sans taxe. Sinon l'offre ne sera pas assez attractive."),
    D("karl", "neutre", "Leur service : nous débarrasser des bandits de l'est et des déserteurs de l'ouest. Ainsi nous ne perdons pas de troupes fidèles pour le vrai conflit."),
    D("duc", "surprise", "Le vrai conflit ?"),
    D("karl", "rireMoqueur", "Reyon, pardi !"),
    P("Imbécile."),
    CHOIX([
      { t: "Rattraper aussitôt : « L'Oberleutnant veut dire la guerre entre Reyon et Germie. »", tag: "Rattrapage", effets: { soupcons: -2, rel: { karl: 1 }, traits: {} }, suite: [
        A("neutre", "L'Oberleutnant veut dire le conflit à venir entre Reyon et Germie, monseigneur. Même à l'est du royaume, cette guerre nous atteindra. Garder des hommes fidèles vaut mieux que les perdre contre de vulgaires bandits."),
        D("karl", "neutre", "Stein a expliqué mon point. Pour le reste, l'économie, ce n'est pas mon domaine. Je préfère laisser ces affaires à Stein."),
        N("Il la désigne. Pas les conseillers. Elle.")
      ] },
      { t: "Laisser le mot dans l'air. Le Duc a peut-être besoin de l'entendre.", tag: "Semer", effets: { soupcons: 4, colonie: 3, rel: { duc: -1 }, drapeaux: { motReyon: true } }, suite: [
        N("Adelheid ne dit rien. Le mot reste suspendu au-dessus de la table. Reyon. Le vrai conflit."),
        N("Le Duc la regarde, puis regarde Karl. Il ne demande pas d'explication. Il range le mot quelque part, comme sa fille range les siens."),
        P("Le Gouverneur a dit : une saison de préparation. Karl vient de la commencer à voix haute.")
      ] }
    ]),
    A("neutre", "Quelle est votre réponse, Hochfürst ?"),
    N("Un long silence. Le Duc regarde la carte, ses conseillers indignés, sa fille qui observe la scène avec intérêt."),
    D("duc", "fatigue", "Je n'ai pas d'autre choix que d'accepter votre suggestion. Vous avez entendu. Appliquez la méthode du sénéchal Strategger au plus vite."),
    D("karl", "sourireCruel", "S'il vous plaît, Duc. Vous pouvez m'appeler Karl."),
    ALLER("c4_emissaire")
  ]);
})();
