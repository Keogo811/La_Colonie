/* Chapitre XI — route radicale, acte 50 : la veille. Les nouvelles de Varenne selon ce qu'Adel a tenté,
   Karl, le rapport préparé pour la Direktorin, la dernière nuit. Le chapitre s'arrête avant le premier coup de feu. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, ducMort, vivant, chef, Chef, prepAlex } = LC.c11;
  const A_ = e => d(e).prepAlex || prepAlex(e);

  LC.scene("c11r_veille", { acte: 50, titre: "La Veille", lieu: "station-radio", nomLieu: "La tour est, début avril", tenue: "colonie", garde: "forte", presents: [], pointReprise: true }, [
    N("Le 2 avril, le béton a séché. Les pionniers ont rangé leurs bétonnières et dorment douze heures d'affilée, pour la première fois depuis cinq semaines."),
    N("La radio de Trières n'émet plus que des indicatifs. Une fois, le 30 mars, une phrase passe en clair, à trois heures du matin, d'une voix d'homme épuisé : « Plaine nord tenue. Plaine nord tenue. » Puis plus rien pendant deux jours."),
    P("Plaine nord tenue. Ça ne dit pas pour combien de temps. Ça ne dit pas à quel prix. Elle ne m'enverra rien d'autre avant d'avoir fini, et elle n'a pas fini."),
    SI(e => d(e).prepAction === "raid", [
      N(e => "De Varenne, les éclaireurs du capitaine rapportent que Ferrand a fait venir du fourrage de tout le nord de Germie, par chariots. " + (d(e).raidResultat === "complet" ? "Les quatre greniers brûlés lui ont coûté trois semaines. Son armée n'a pas encore bougé." : "Trois greniers brûlés lui ont coûté deux semaines. Son armée n'a pas encore bougé.")),
      N("Il a aussi fait pendre deux sentinelles, devant le bourg, pour avoir laissé passer le camion. Et il a fait poser des chevaux de frise sur la route du moulin."),
      P("Il a perdu du temps, et il est en colère. La colère, ça se paie en temps, chez un roi prudent. Ou en imprudence.")
    ]),
    SI(e => d(e).prepAction === "anselme", [
      SI(e => d(e).anselmeDose === "carte", [
        N("De Varenne, les éclaireurs rapportent que Ferrand a envoyé une compagnie de cavaliers vers le nord, en direction de la plaine de Trières, « pour voir les chars ». Le reste de son armée n'a pas bougé."),
        N("Mais une semaine plus tard, Anselme repasse le pont du moulin. Il s'arrête devant le poste de la Feldgendarmerie. Il demande à parler à l'Oberleutnant Stein, poliment, en ôtant son chapeau."),
        ENTRE("marchandGermie", "neutre"),
        D("marchandGermie", "neutre", "Le roi vous remercie pour la carte, Frau Oberleutnant. Elle était très belle. Il l'a fait encadrer. Il vous fait dire que ses officiers ont compté les wagons : il n'y a pas de voie ferrée jusqu'au portail de ce côté-ci."),
        D("marchandGermie", "neutre", "Il n'est pas fâché. Il dit que c'était un bon essai. Il dit aussi qu'il ne faut plus lui envoyer de cartes."),
        SORT("marchandGermie"),
        P("J'en ai trop donné. Il a tout vérifié. Il a gagné du temps à son tour, celui que j'ai mis à préparer le mensonge.")
      ], [
        N("De Varenne, les éclaireurs rapportent que Ferrand a envoyé trois compagnies de cavaliers vers le nord, vers la plaine de Trières, et qu'il n'a pas encore bougé le reste. Il attend leur retour. Il veut savoir combien de chars il y a vraiment."),
        P("Deux semaines, au moins, pour aller voir. Deux semaines pour revenir. Une phrase dans une auberge, et un roi prudent attend un mois. Le Gouverneur aurait ri. La Direktorin le notera.")
      ])
    ]),
    SI(e => d(e).prepAction === "lettre", [
      N("Le 3 avril, un héraut de Germie se présente au pont du moulin, avec une escorte de six lances et un drapeau blanc. Il porte une lettre scellée de vert, pour l'Oberleutnant Stein et la duchesse ensemble."),
      N(e => "« Je me souviens de l'hiver. Je me souviens du roi de Reyon. " + (d(e).lettreSceau ? "Je me souviens aussi d'une jeune fille qui l'a regardé passer sans baisser les yeux. " : "") + "Je viendrai quand même, parce que le monde change et que je ne veux pas qu'il change sans moi. Mais je ne brûlerai pas Vermillon. Je ne veux pas de ruines : je veux un duché. — F. »"),
      P("Il vient. Il le dit d'avance, ce qu'aucun roi ne fait. Il veut que la vallée sache qu'il épargnera ceux qui ne se battront pas. C'est une lettre pour nous. C'est surtout une lettre pour les barons.")
    ]),
    SI(e => d(e).prepAction === "rien", [
      N("De Varenne, les éclaireurs rapportent que Ferrand a fini de rassembler son armée. Douze mille hommes, peut-être treize. Des chariots d'échelles et de béliers. Il attend que les routes sèchent. Elles sèchent."),
      P("Je n'ai rien tenté. Je n'ai rien perdu. Il arrivera à l'heure qu'il a choisie, avec tout ce qu'il a. C'est ce qu'on appelle tenir.")
    ]),
    ENTRE("karl", "neutre"),
    N("Karl entre dans la salle radio, un papier à la main : son propre rapport, prêt, plié en trois. Il le pose à côté de celui d'Adelheid, sans le lui montrer."),
    D("karl", "neutre", e => "J'ai fait le tour du gisement ce matin. " + ({ gisement: "Les casemates sont bonnes. Un chevalier ne passera pas. Mais si Ferrand vient avec des sapeurs et de la poudre, il faudra tenir les réservoirs, pas les casemates.", gue: "Le gisement est nu, mais il n'y a plus qu'une route pour y arriver, et elle passe sous nos fusils. Votre gué miné, c'est le meilleur investissement de la vallée. Pour cette année. Les enfants qui iront se baigner dans dix ans le paieront.", col: "Le gisement est nu. Le col est bon. Si la ligne tient, il ne verra pas le pétrole. Si elle cède, il le verra tout de suite." }[d(e).prepGenie] || "")),
    D("karl", "neutre", e => ({ troupes: "Vous m'avez laissé commander. Je l'ai écrit. Vous m'avez contredit deux fois. Je l'ai écrit aussi. Vous aviez raison une fois sur deux.", "etat-major": "Vous avez lu toutes mes notes. Je l'ai écrit. Je n'aurais pas cru.", gisement: "Vous m'avez mis aux puits. J'y suis resté. Je l'ai écrit. Ce que j'ai vu depuis les puits, je l'ai écrit aussi." }[d(e).karlRole] || "")),
    D("karl", "neutre", "Et je vais vous dire une chose que je n'ai pas écrite. La duchesse a fait du bon travail. Je ne l'ai pas compté, puisque je ne le commande pas. Mais je l'ai regardé."),
    CHOIX([
      { t: "« C'est elle qui l'a fait. Pas moi. »", tag: "Elle", effets: { rel: { karl: 1 } }, suite: [
        A("neutre", "C'est elle, Oberleutnant. Je ne lui ai rien dit."),
        D("karl", "rireMoqueur", "Vous lui avez tout dit pendant sept ans. Cette année, vous vous êtes tue. C'est la dernière leçon, et la meilleure. Je l'écrirai, ça aussi : la Direktorin aime savoir qui a fabriqué quoi.")
      ] },
      { t: "« Notez-le. La Direktorin voudra le savoir. »", tag: "Le noter", effets: { colonie: 1 }, suite: [
        A("neutre", "Écrivez-le, Oberleutnant. Elle voudra savoir ce que vaut le duché, pas seulement ce que vaut la garnison."),
        D("karl", "neutre", "Elle le sait déjà. Mais elle voudra savoir que nous l'avons vu.")
      ] },
      { t: "« Vous craignez qu'elle soit trop bonne. »", tag: "Le piquer", effets: { traits: { lucidite: 0.5 }, rel: { karl: -1 } }, suite: [
        A("neutre", "Vous craignez qu'elle soit trop bonne. Une duchesse qui sait lever une armée, un jour, saura contre qui la lever."),
        D("karl", "neutre", "Je ne crains rien, Stein. Je constate. Le jour où elle la lèvera contre nous, j'aimerais que ce soit vous qui deviez l'en empêcher. Ce sera plus intéressant à lire.")
      ] }
    ]),
    SORT("karl"),
    ALLER("c11r_rapport")
  ]);

  LC.scene("c11r_rapport", { acte: 50, lieu: "etude", nomLieu: "L'étude, le rapport préparé", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Elle écrit le rapport d'avance, la nuit du 4. Il partira quand la Direktorin le demandera, si elle le demande. Elle l'écrit comme si elle allait le lire ce soir."),
    N(e => "« Moyens de la Colonie au sud : trente-deux hommes, soixante-huit pionniers, un Panzer IV, deux MG42, un lance-flammes. " + ({ gisement: "Le gisement est bétonné : quatre casemates, les réservoirs enterrés.", gue: "Le gué de la Sorne est miné, le pont du moulin détruit : Germie ne peut plus passer que par le col.", col: "Le col de Sarre est fermé par une ligne de fossés et de barbelés." }[d(e).prepGenie] || "") + " »"),
    N(e => "« Le char est " + ({ gisement: "enterré au gisement", chateau: "derrière la porte du château", reserve: "caché dans la forêt de Malvau, en réserve", col: "au col, derrière la ligne" }[d(e).prepChar] || "en place") + ". Les hommes : " + ({ gisement: "tous au gisement", partage: "moitié au gisement, moitié au château", mobile: "vingt au gisement, douze en section mobile" }[d(e).prepSoldats] || "") + ". »"),
    N(e => "« Action préalable : " + ({ raid: "raid sur les greniers de Varenne. Retard estimé de l'ennemi : " + (d(e).raidResultat === "complet" ? "trois semaines. Une perte." : "deux semaines. Aucune perte."), anselme: "désinformation par le cartographe Anselme. " + (d(e).anselmeDose === "carte" ? "Découverte. Gain nul." : "Retard estimé : un mois."), lettre: "lettre au roi Ferrand. Réponse reçue : il viendra, il dit qu'il épargnera la vallée.", rien: "aucune. Toutes les forces conservées." }[d(e).prepAction] || "") + " »"),
    N(e => { const a = A_(e); return "« Forces du duché, levées par la duchesse sans intervention de ma part : " + a.tenus + " fantassins, environ " + a.chevaliers + " chevaliers. Entraînement " + a.entrainement + ". Moral " + a.moral + ". Défenses : " + a.defenses + ". »"; }),
    N(e => { const a = A_(e); return a.baronPris ? "« Le baron de Sorel, qui négociait avec Germie, a été démasqué par la duchesse et arrêté avant d'agir. »" : a.L === 1 ? "« Le baron de Sorel est retenu au château. Ses fils sont passés à Germie avec quarante lances. »" : "« Le baron de Sorel est passé à Germie avec cent vingt lances. Il a ouvert la route de l'est. »"; }),
    SI(e => d(e).prepArmes === "quarante", [N("« Quarante médiévaux armés de fusils de la Colonie, sous le commandement du capitaine. Liste nominative en annexe. »")]),
    SI(e => d(e).prepArmes === "garde", [N("« La garde de la duchesse, douze hommes, a reçu des fusils de la Colonie. Liste nominative en annexe. »")]),
    N("Elle s'arrête au bas de la page. Il reste ce que la Direktorin appelle l'insignifiant."),
    CHOIX([
      { t: "Écrire aussi la nuit sur le chemin de ronde. Ce qu'Alexandra a dit. Ce qu'elle-même a fait.", tag: "Tout", effets: { colonie: 2, alexandra: -1, drapeaux: { rapport11: "tout" } }, suite: [
        N("Elle l'écrit. « La duchesse s'estime désormais mon égale. Elle a raison sur le plan militaire. Je lui ai répondu… » Elle écrit aussi ce qu'elle a répondu. Ça prend trois lignes. Elle les relit quatre fois."),
        P("La Direktorin le saura de toute façon. Elle sait toujours. Je préfère qu'elle le lise de ma main.")
      ] },
      { t: "S'arrêter là. Le reste ne regarde personne.", tag: "S'arrêter", effets: { alexandra: 1, soupcons: 2, drapeaux: { rapport11: "mission" } }, suite: [
        P("Elle me dira que je ne lui ai pas tout dit. Je le sais. Il y a des nuits qui n'entrent pas dans un rapport, même avec une bonne écriture.")
      ] }
    ]),
    ALLER("c11r_aube")
  ]);

  LC.scene("c11r_aube", { acte: 50, lieu: "remparts-hiver", nomLieu: "Le chemin de ronde, l'aube du 5 avril", tenue: "colonie", garde: "forte", presents: [] }, [
    N("L'aube du 5 avril. Les routes ont séché la veille. Les bûchers des trois crêtes sont prêts. Les hommes qui les gardent ont froid et ne dorment pas."),
    N(e => "Au gisement, " + ({ gisement: "les casemates fument doucement : les hommes y font du café sur des réchauds.", gue: "les puits tournent toujours. On a donné l'ordre de ne pas les arrêter tant que personne n'est en vue.", col: "il n'y a presque personne. Tout est au col." }[d(e).prepGenie] || "") + " Les réservoirs sont pleins."),
    SI(vivant, [
      ENTRE("licht", "neutre"),
      EFFETS({ drapeaux: { lichtCasque: true, lichtCalot: false } }),
      N(e => "Licht monte sur le chemin de ronde avant de rejoindre " + ({ gisement: "son char, enterré au gisement", chateau: "son char, derrière la porte", reserve: "son char, dans la forêt", col: "son char, au col" }[d(e).prepChar] || "son char") + ". Il a déjà son casque d'écoute autour du cou, le laryngophone sur la gorge. Il dit bonjour à sa sœur. Puis il regarde vers l'aile du logis."),
      D("licht", "neutre", "Tu lui diras que je suis passé. Elle dort, je crois. C'est bien qu'elle dorme."),
      A("neutre", "Elle ne dort pas. Elle est à sa fenêtre, depuis une heure. Elle te regarde en ce moment."),
      N("Licht se retourne. Il lève la main vers la fenêtre éclairée. Il ne voit rien dans la vitre. Il garde la main levée quand même un moment."),
      EFFETS({ fn: rom("romLicht", 0.3) }),
      SORT("licht")
    ]),
    P(e => "Tout est en place. Le béton, les mines, les hommes, le grain, " + (A_(e).tenus) + " piques dans le pré. Tout ce que la Colonie m'a laissé, et tout ce que je lui ai appris. Il n'y a plus rien à préparer."),
    P("Je ne sais pas si ça suffira. Je sais que je ne pouvais pas faire autrement, ni elle. C'est peut-être ça, être prête."),
    N("Sur la crête de l'est, quelqu'un allume une pipe. Ce n'est pas un signal. De loin, ça y ressemble. Toute la vallée retient son souffle pendant trois secondes, puis recommence à respirer."),
    N("Les bûchers ne sont pas encore allumés."),
    EFFETS({ drapeaux: { fin11: "radical" } }),
    FIN()
  ]);
})();
