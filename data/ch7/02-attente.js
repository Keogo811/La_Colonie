/* Chapitre VII — Acte 28, l'attente : le retour acclamé, le butin, le carnet, les mois, le marchand de Germie. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht } = LC.c7;

  LC.scene("c7_retour", { acte: 28, titre: "L'Attente", lieu: "village", nomLieu: "Le bourg principal du duché", tenue: "colonie", garde: "aucune", presents: ["alexandra:neutre"] }, [
    N("Le retour est bruyant. Pas par intention : personne n'a rien organisé. Mais la nouvelle a couru devant eux, portée par on ne sait qui. Quand la colonne entre dans le bourg principal du duché, des gens sont déjà là, au bord de la route. Silencieux d'abord. Puis de plus en plus nombreux."),
    N("Ce sont les chevaux de Reyon qui les font réagir. Des bêtes de qualité, bien nourries, avec leurs caparaçons aux couleurs royales encore attachés. Les paysans reconnaissent ces couleurs : ils les ont vues sur les collecteurs d'impôts, sur les sergents qui venaient prendre leurs fils."),
    N("Une frayeur, d'abord : les chevaliers de Reyon attaquent. Puis on voit qui tient les rênes. Quelqu'un crie quelque chose. Un autre répond. Et soudain la rue s'anime."),
    N("Les hommes de la colonne lèvent leurs prises : épées, casques, sacs de provisions. Les acclamations montent toutes seules. Le capitaine brandit le blason de Vermillon, le sourire aux lèvres. Le Duc salue. Les anciens réfugiés crient leurs cris de victoire."),
    N("Alexandra regarde les visages. Des vieux, des femmes, des enfants qui se haussent sur la pointe des pieds. Des hommes du sud qui ont esquivé la mobilisation, qui vivent depuis des semaines de la charité du château, et qui regardent les armures dépouillées avec un mélange de jalousie et de regret."),
    N("Un gamin court jusqu'à un cheval capturé. Il touche son encolure du bout des doigts, les yeux grands."),
    V("Le gamin", "C'est à nous, maintenant ?"),
    D("alexandra", "joie", "Au duché et à ses serviteurs. Le butin est partagé entre ceux qui ont participé à l'assaut."),
    P("Elle a répondu avant son père. Personne ne l'a remarqué, sauf moi. Et le Duc."),
    ALLER("c7_butin")
  ]);

  LC.scene("c7_butin", { acte: 28, lieu: "cour", nomLieu: "La grande cour, le dépouillement du butin", tenue: "colonie", garde: "faible", presents: ["capitaine:neutre"] }, [
    N("Le dépouillement se fait dans la grande cour, sous la supervision du capitaine."),
    N("Les armures d'abord : triées, inventoriées. Certaines iront aux hommes de Vermillon ; les autres, trop endommagées ou trop petites, seront fondues. Les armes ensuite : épées longues, haches, plusieurs arbalètes intactes."),
    N("Puis les affaires personnelles des officiers tués. Des bagues, une chaîne d'argent, une bourse de pièces au sceau de Reyon. Et un carnet de correspondance, que le capitaine met directement de côté sans l'ouvrir."),
    P("Un carnet de correspondance d'un officier de poste avancé. Les noms de ceux à qui il écrit. Les noms de ceux qui lui écrivent. Ceux qui, au château, lui écrivent."),
    CHOIX([
      { t: "Le prendre quand le capitaine aura le dos tourné. Le lire cette nuit.", tag: "Voler", effets: { colonie: 2, soupcons: 2, traits: {}, drapeaux: { carnetLu: true } }, suite: [
        N("Le capitaine se retourne pour engueuler un écuyer qui laisse tomber une cuirasse. Le carnet passe dans la poche intérieure de la vareuse noire. Personne ne voit. Sauf un chat roux, sur un tonneau."),
        N("La nuit, à la bougie, elle le lit. Des lettres banales : solde, ravitaillement, une femme à Varenne. Et trois feuillets, en fin de carnet, d'une autre écriture. Des rapports. Le château vu de l'intérieur : les rondes, les postes, la muraille basse sur le ravin."),
        N("Pas de signature. Un détail, seulement : l'auteur sert à table. Il décrit les plats. Il décrit qui mange à côté de qui."),
        P("Un serveur. Il y en a douze. J'en connais trois de vue. Il sait que la muraille du ravin est fragile ; elle l'était, il y a deux mois. Le capitaine l'a fait renforcer depuis, sur une remarque d'Alexandra. Sur une remarque de moi.")
      ] },
      { t: "Demander au capitaine de le lire ensemble.", tag: "Ensemble", effets: { rel: { capitaine: 2 }, soupcons: -2, drapeaux: { carnetLu: true, carnetPartage: true } }, suite: [
        A("neutre", "Capitaine. Ce carnet. Lisons-le ensemble, ce soir. Un officier de poste avancé correspond avec quelqu'un, et ce quelqu'un est peut-être ici."),
        D("capitaine", "neutre", "…Vous pensez qu'on a encore des traîtres ? Après le conseil ?"),
        A("neutre", "Je pense qu'on en a toujours. On en a juste moins."),
        N("Le soir, à la table du capitaine, ils trouvent les trois feuillets. Un serveur, qui décrit les plats et les places. Le capitaine fait venir les douze serveurs un par un. Aucun ne se trahit. Il les garde à l'œil, et il garde le carnet.")
      ] },
      { t: "Le laisser. Ce sont les affaires du duché.", tag: "Laisser", effets: { rel: { capitaine: 1 }, traits: { discipline: 1 } }, suite: [
        P("Les affaires du duché. Je ne suis pas du duché. Pas officiellement. Laissons le capitaine faire son métier : il le fait bien.")
      ] }
    ]),
    N("Les provisions sont distribuées autrement. Aux cuisines du château d'abord. Puis une part annoncée publiquement aux familles de réfugiés qui ont combattu. C'est le Duc lui-même qui en donne l'ordre, debout dans la cour, encore en armure, l'entaille séchée sur la joue."),
    N("Ce geste-là fait plus que les acclamations de la route."),
    N("Alexandra le voit dans les regards des servantes qui portent les sacs, dans la façon dont les hommes enrôlés de force se tiennent un peu autrement que le matin. Pas de la fierté. Quelque chose de plus fragile : l'impression d'avoir eu raison de rester. Que l'indépendance de Vermillon a une chance."),
    SI(e => d(e).paroleLudovic, [
      ENTRE("ludovic", "neutre"),
      N("Ludovic passe derrière elle, une caisse de munitions sur l'épaule. Il ralentit."),
      D("ludovic", "neutre", "Vous n'aurez pas à écrire à ma femme, cette fois."),
      A("neutre", "Cette fois."),
      D("ludovic", "joie", "C'est déjà ça."),
      SORT("ludovic")
    ]),
    SORT("capitaine"),
    ALLER("c7_semaines")
  ]);

  LC.scene("c7_semaines", { acte: 28, lieu: "jardin-automne", nomLieu: "Le château, les semaines qui suivent", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Les semaines qui suivent sont tendues d'une façon particulière. Pas la tension du danger : celle de l'attente."),
    N("Chaque matin, le capitaine envoie des éclaireurs sur les routes de l'est et du nord. Chaque soir, ils reviennent avec les mêmes nouvelles. Rien. Pas de mouvement de troupes, pas de messager royal, pas de colonne à l'horizon."),
    N("Le château se prépare quand même. Les murailles nord sont renforcées, comme le Duc l'avait prévu. On creuse des tranchées aux approches, on stocke des projectiles sur les remparts, on dresse des plans d'évacuation pour les civils."),
    N("Après la réussite de l'assaut, les volontaires ont afflué dans les casernes. Le capitaine les fait manœuvrer chaque matin dans la cour. Ils apprennent lentement, maladroitement. Mais ils apprennent."),
    ENTRE("alexandra", "determination"),
    N("Alexandra participe aux réunions de planification. Son père ne l'en exclut plus. Personne ne l'a annoncé ; c'est simplement devenu normal. Elle est, clairement et légitimement, l'héritière."),
    N("Elle étudie les cartes avec le capitaine. Elle pose des questions sur les angles d'attaque, les points faibles des murailles, les délais de mobilisation. Il répond sérieusement. Parfois il la corrige. Parfois il lui demande son avis."),
    N("Elle demande de moins en moins conseil à sa préceptrice. Elle réfléchit pour elle-même. Pas pour la Colonie."),
    P("Mes interventions ont souvent servi la Colonie, au détriment du duché. Elle s'en est rendu compte. Elle me le fait savoir à sa manière : en ne me demandant plus rien."),
    CHOIX([
      { t: "La laisser faire. C'est ce qu'on attend d'une héritière.", tag: "Lâcher", effets: { alexandra: 2, colonie: -2, traits: { lucidite: 1 } }, suite: [
        P("Une élève qui n'a plus besoin de moi. C'est la seule réussite d'un précepteur. C'est aussi un échec de la mission. Les deux à la fois, comme d'habitude.")
      ] },
      { t: "Revenir dans ses réunions par la petite porte : une remarque juste, au bon moment, devant le capitaine.", tag: "S'imposer", effets: { colonie: 3, alexandra: -1, soupcons: 2, traits: { discipline: 1 } }, suite: [
        N("À la réunion suivante, elle laisse le capitaine et Alexandra se tromper ensemble sur le délai de mobilisation de Reyon. Puis elle donne le bon chiffre, d'une voix neutre, sans regarder personne. Le capitaine le note. Alexandra, non."),
        D("alexandra", "colere", "Tu aurais pu me le dire avant."),
        A("neutre", "Tu ne me l'as pas demandé.")
      ] }
    ]),
    N("Un soir, Alexandra frappe à la porte de l'étude, son cahier sous le bras."),
    D("alexandra", "neutre", e => Appel(e) + ", tu m'aurais conseillé pareil, si j'avais eu tort, sur Reyon ?"),
    CHOIX([
      { t: "« Je t'aurais conseillé le chemin où tu avais le plus de chances de survivre. L'indépendance du duché m'est plus que secondaire. »", tag: "Le livre", effets: { alexandra: 1, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Je t'aurais conseillé le chemin qui te donnait la plus grande chance de survie, Sophie. L'indépendance du duché, comme ton père, m'est plus que secondaire."),
        D("alexandra", "neutre", "Tu es bien honnête. Tu ne me diras donc jamais de mensonges, quand ça comptera ?"),
        A("neutre", "Peut-être, Sophie. Les promesses deviennent plus souvent des chaînes que des assurances."),
        EFFETS({ drapeaux: { pasDePromesse: true } })
      ] },
      { t: "« Je t'aurais conseillé ce que voulait la Colonie. Tu le sais. Tu veux juste l'entendre. »", tag: "Aveu", effets: { alexandra: -1, colonie: 1, traits: { lucidite: 2 } }, suite: [
        A("neutre", "Je t'aurais conseillé ce que voulait la Colonie. Tu le sais déjà. Tu veux juste l'entendre de ma bouche."),
        D("alexandra", "triste", "…Oui. Je voulais l'entendre."),
        A("neutre", "Maintenant tu l'as entendu. Retiens-le. La prochaine fois que je te conseillerai, pose-toi la question avant de me croire."),
        D("alexandra", "neutre", "Et si la Colonie et moi, on veut la même chose ?"),
        A("neutre", "Alors tu auras de la chance. Profites-en, ça ne dure pas.")
      ] },
      { t: "« Je t'aurais dit que tu avais tort. Même si la Colonie voulait que tu aies tort. »", tag: "Promettre", effets: { alexandra: 3, colonie: -2, traits: { empathie: 1 }, drapeaux: { promesseVerite: true } }, suite: [
        A("neutre", "Je t'aurais dit que tu avais tort. Même si la Colonie voulait que tu te trompes."),
        D("alexandra", "surprise", "Tu me le promets ?"),
        P("Une promesse. Une chaîne. Je sais exactement ce que ça coûte, une chaîne, au moment où on la tire."),
        A("neutre", "Je te le promets."),
        D("alexandra", "joie", "Alors je te croirai. Même quand tu seras logique.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c7_karl_trieres")
  ]);

  LC.scene("c7_karl_trieres", { acte: 28, lieu: "couloir", nomLieu: "Un mois passe. Puis deux.", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Un mois passe. Puis deux. L'hiver approche ; les nuits rallongent ; le froid durcit la boue des routes. Les éclaireurs reviennent toujours avec rien."),
    N("Au conseil, on commence à chuchoter. Reyon a peut-être d'autres priorités. Le front de l'ouest est plus lourd que prévu. L'attaque du bourg a peut-être été lue comme un signal trop coûteux à punir, dans les circonstances. L'idée plaît. La tension se relâche."),
    N("Le Duc écoute sans se prononcer."),
    N("Karl, lui, s'ennuie visiblement. Il assiste aux réunions avec une ponctualité parfaite et une attention décroissante. Il a commencé à faire des allers-retours aux installations de Trières, rentrant parfois après plusieurs jours, sans explication. Ce qu'il en ramène, il le garde pour lui."),
    ENTRE("karl", "neutre"),
    N("Un soir de retour, elle le croise dans le couloir, la capote encore poudrée de givre."),
    CHOIX([
      { t: "« Qu'est-ce qui se passe à Trières, Oberleutnant ? »", tag: "Demander", effets: { colonie: 1, drapeaux: { vahlNom: true } }, suite: [
        A("neutre", "Qu'est-ce qui se passe à Trières, Oberleutnant ?"),
        D("karl", "neutre", "Des réunions, Stein. Beaucoup de réunions. Les tièdes se réunissent dans les bureaux de l'Administration civile, autour d'une théière. Je me demande où ils ont trouvé du thé."),
        D("karl", "mepris", "Ils ont un chef, maintenant. L'Oberst Vahl. Un homme à lunettes qui parle la langue d'Argoos sans accent, et qui lit leurs chroniques le soir pour s'endormir. Il appelle les indigènes « nos futurs administrés ». Le Gouverneur l'appelle « ma nourrice »."),
        D("karl", "neutre", "Rien de grave. Le Gouverneur tient tout. Tant que le passage est ouvert, Berlin tient le Gouverneur, et le Gouverneur tient tout. Si un jour le passage se ferme…"),
        N("Il ne finit pas. Il secoue le givre de ses épaules et s'en va."),
        P("Si un jour le passage se ferme. Il a dit ça comme on dit « s'il pleut demain ». Il a peur de la pluie.")
      ] },
      { t: "Ne rien demander. Il ne dirait rien.", tag: "Se taire", effets: { traits: { discipline: 1 } }, suite: [
        N("Elle s'écarte pour le laisser passer. Il touche sa casquette du bout des doigts. Ça sent le pétrole et le tabac de Trières."),
        P("Il ne dirait rien. Et s'il disait quelque chose, ce serait pour voir ce que j'en fais.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c7_marchand")
  ]);

  LC.scene("c7_marchand", { acte: 28, lieu: "salle-conseil", nomLieu: "La salle du conseil, un matin de novembre", tenue: "colonie", garde: "moyenne", presents: ["duc:neutre", "capitaine:neutre"] }, [
    N("La nouvelle arrive un matin de novembre, par un marchand de Germie qui a contourné le territoire de Reyon. Un homme sec aux yeux fatigués, qui demande audience au Duc en échange de sa sécurité et d'un repas chaud."),
    ENTRE("marchandGermie", "neutre"),
    N("Il parle pendant une heure, entre deux bouchées."),
    D("marchandGermie", "neutre", "Les armées de Reyon ont subi une défaite majeure à Varenne, au début de l'automne. Pas une retraite : une déroute. Les lignes ont cédé sur toute la longueur du front."),
    D("marchandGermie", "neutre", "Depuis, Germie avance. Ce n'est plus une conquête de frontière, monseigneur. C'est l'absorption de tout le domaine royal. Ville après ville, les garnisons capitulent ou sont écrasées."),
    D("marchandGermie", "neutre", "Le général Aldric de Montclair est mort à Varenne. Sous une charge de cavalerie, à ce qu'on dit."),
    P("Montclair. La barbe rousse, à Malvau, devant les villages brûlés. Il regardait les tentes du Duc comme on regarde un cheval qu'on n'achètera pas. Mort sous des sabots. Il aurait trouvé ça vulgaire."),
    D("duc", "neutre", "Et le roi ?"),
    D("marchandGermie", "neutre", "En fuite vers l'est, avec ce qui lui reste de cour. Les grandes maisons du royaume font leur paix avec Germie, les unes après les autres."),
    D("capitaine", "surprise", "Germie annexe véritablement tout le royaume de Reyon ?"),
    D("marchandGermie", "neutre", "Oui."),
    SI(e => (d(e).romGermie || 0) >= 1, [
      D("marchandGermie", "neutre", "Et… pardonnez-moi, monseigneur. J'ai une lettre. Pour la jeune duchesse. D'un cadet de la maison d'Aubrecourt, qui sert dans l'avant-garde. Il m'a payé d'avance, et très cher, pour que je la remette en main propre."),
      N("Le Duc fronce les sourcils. Alexandra, au bout de la table, devient très rouge et prend la lettre sans un mot."),
      EFFETS({ fn: rom("romGermie", 0.5), drapeaux: { lettreGermie2: true } })
    ]),
    SORT("marchandGermie"),
    N("Le soulagement est presque physique, dans la pièce. Un conseiller ferme les yeux une seconde. Un autre lâche un long souffle. Le capitaine pose les deux mains à plat sur la table, comme un homme qui vient de poser un poids."),
    D("duc", "neutre", "Nous n'aurons pas à nous battre contre eux."),
    N("Ce n'est pas une question. Juste la vérification que les mots correspondent à la réalité."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra regarde la carte. Reyon, les positions marquées, les pions de bois qui représentaient les menaces des derniers mois. Elle cherche une faille, une surprise, un détail manqué. Elle n'en trouve pas."),
    N("Elle ne ressent pas le soulagement des autres, sans savoir pourquoi. C'est une bonne nouvelle, claire et nette. Et pourtant. Son conditionnement avec Adelheid semble l'avoir détraquée."),
    ENTRE("karl", "neutre"),
    N("Karl est assis dans son coin habituel. Il n'a pas bougé depuis l'arrivée du marchand. Quand le conseil commence à parler de célébrations et de réduction des mesures défensives, il lève les yeux, las, et regarde les participants un par un."),
    N("Le Duc, le capitaine, et leurs suivants, qui célèbrent leur guerre d'indépendance finie. Quelques regards discrets, incertains : probablement des espions de Reyon encore cachés. Nulle utilité à les signaler, pense Karl. Et la jeune duchesse et Stein, qui bavardent en retrait, dans leur petit monde. Quel enfantillage."),
    SI(e => d(e).carnetLu, [P("Un des serveurs, près de la porte, regarde la carte trop longtemps. Je le regarde, lui. Il a des mains de quelqu'un qui n'a jamais porté de plat de sa vie.")]),
    D("alexandra", "neutre", "Il n'est pas content."),
    A("neutre", "Nein."),
    D("alexandra", "neutre", "Pourquoi ? La menace s'éloigne. C'est bon pour tout le monde."),
    N("Adelheid redresse le col de son uniforme."),
    CHOIX([
      { t: "« Nein. Pas pour nous. Et dans « nous », je t'inclus, Sophie. »", tag: "Le livre", effets: { colonie: 2, alexandra: 1 }, suite: [
        A("neutre", "Nein. Pas pour nous. Et dans « nous », je t'inclus, Sophie."),
        D("alexandra", "surprise", "…Moi ?"),
        A("neutre", "Un duché sans ennemi n'a plus besoin de Colonie. Et une héritière qui a appris à penser comme nous n'a plus de place dans un duché sans ennemi.")
      ] },
      { t: "« Parce que Germie va être un voisin bien plus grand que Reyon. Et que personne ici n'y pense. »", tag: "Germie", effets: { traits: { lucidite: 2 }, alexandra: 1 }, suite: [
        A("neutre", "Parce que Germie va devenir un voisin bien plus grand que Reyon. Et qu'il ne restera plus personne entre Germie et vous. Personne ici n'y pense. Karl y pense."),
        D("alexandra", "determination", "Moi aussi, maintenant.")
      ] },
      { t: "« Il s'ennuie. Les hommes comme lui s'ennuient en temps de paix. »", tag: "Esquiver", effets: { soupcons: 1, alexandra: -1 }, suite: [
        A("neutre", "Il s'ennuie. Les hommes comme lui s'ennuient en temps de paix."),
        D("alexandra", "neutre", "Ce n'est pas vrai. Je le vois dans ta façon de redresser ton col.")
      ] }
    ]),
    SORT("karl"), SORT("alexandra"), SORT("duc"), SORT("capitaine"),
    ALLER("c7_hiver")
  ]);
})();
