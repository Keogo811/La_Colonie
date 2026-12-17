/* Chapitre XIV — acte 70 : le canal de Brécy, en février. La suite dépend de ce qu'il est devenu au chapitre XIII :
   retourné (il écrit sous dictée), jugé (décapité à la foire), livré à Trières, ou enfui à Romen.
   drapeaux.c14.canal note ce qu'Adel en fait. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, et, lie, cour } = LC.c13;
  const { K, k } = LC.c14;
  const sort = e => C(e).brecySort || (C(e).brecyFui ? "fui" : "fui");
  const grille = e => C(e).legat === "surveiller";        // Romen sait depuis l'automne que le canal est pris

  LC.scene("c14r_canal", { acte: 70, titre: "Le Canal", lieu: "grande-salle", nomLieu: "Vermillon, février", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Février est le mois où l'on compte ce qui reste dans les greniers. Le château compte aussi ses barons."),
    SI(e => sort(e) === "retourne", [
      N("Le sire de Brécy vit chez lui, sous la garde de deux hommes de la garnison qui dorment dans sa cuisine. Toutes les deux semaines, Adelheid monte au manoir avec une lettre écrite d'avance. Il la recopie de sa main, à sa table, en mettant ses lunettes. Il ne discute jamais un mot."),
      LIEU("salle-conseil"),
      ENTRE("brecy", "neutre"),
      D("brecy", "neutre", "Vous savez pourquoi j'écrivais à Romen, Oberleutnant ? Pas pour l'or. On ne m'a presque rien donné. Je voulais que mes petits-fils soient chevaliers. Pas baillis. Pas greffiers. Chevaliers, comme on l'a été chez nous depuis cinq cents ans, avec un cheval, une épée et une terre."),
      D("brecy", "neutre", "Votre monde n'a plus besoin de chevaliers. Il a besoin de gens qui savent lire un cadran. Mon petit-fils saura lire un cadran. Je ne le lui reproche pas. Je ne serai simplement plus là pour le voir, et ça m'arrange."),
      SI(grille, [
        P("Romen sait que le canal est pris depuis le sac de sel de septembre. Ses réponses le montrent : polies, vides, des questions sur la santé de Brécy. Ils nous écrivent pour nous faire perdre notre temps. On le perd."),
        CHOIX([
          { t: "Fermer le canal. Brécy part pour Trières, avec son dossier.", tag: "Fermer", effets: { fn: et(k("eva", 1), e => { K(e).canal = "ferme"; }) }, suite: [
            N("Brécy part le 9 février dans le camion du courrier. Il a préparé une valise depuis septembre, sous son lit. Il demande seulement qu'on dise à son fils qu'il est parti de lui-même. On le lui dit. Le fils ne le croit pas.")
          ] },
          { t: "Le laisser écrire quand même. Tant que Romen répond, quelqu'un à Romen passe son temps à nous répondre.", tag: "Continuer", effets: { fn: e => { K(e).canal = "vide"; } }, suite: [
            N("Les lettres continuent. Celles de Romen aussi : le prix du blé, la santé de l'empereur, le mariage d'une nièce. Personne ne croit personne. Au moins, tout le monde écrit.")
          ] }
        ])
      ], [
        N("Le 6 février, la Direktorin envoie par radio le texte de la prochaine lettre. Elle veut que Brécy écrive à Romen que la levée de Vermhen s'est mutinée à Trières, qu'Alexandra hésite, et qu'il suffirait d'une promesse pour qu'elle ferme sa route au printemps."),
        P("Elle veut que Romen compte sur Alexandra. Pour savoir ce qu'ils lui proposeront. Et pour qu'ils aient l'air de l'avoir achetée, le jour où ça servira."),
        CHOIX([
          { t: "Faire écrire la lettre telle quelle. C'est un ordre, et c'est un bon piège.", tag: "Telle quelle", effets: { fn: et(k("eva", 2), k("romen", -2), e => { K(e).canal = "piege"; }) }, suite: [
            N("Brécy recopie. Il relève la tête à la phrase sur Alexandra, une seconde, puis il recopie aussi. La lettre part le 8. Le 2 mars, Romen répond par le même marchand : deux pages pleines de questions précises sur la route et le pont, et une phrase sur « l'amitié que l'empereur porte à la jeune reine »."),
            SI(e => K(e).lettre === "reponse", [
              P("Une lettre de Brécy qui dit qu'elle hésite, et une lettre d'elle qui dit qu'elle y pensera au printemps. À Romen, les deux s'accordent très bien. À Trières aussi, le jour où quelqu'un les mettra côte à côte.")
            ])
          ] },
          { t: "Retirer la phrase sur Alexandra. La mutinerie, oui ; la reine qui hésite, non.", tag: "Sans elle", effets: { alexandra: 1, fn: et(k("romen", -1), e => { K(e).canal = "sansElle"; }) }, suite: [
            N("Brécy recopie la lettre sans la phrase. La Direktorin s'en aperçoit à la copie, deux jours plus tard. Elle ne dit rien par radio. Elle met un trait au crayon dans la marge, et elle range la copie."),
            EFFETS({ fn: k("eva", -1) })
          ] }
        ])
      ]),
      SORT("brecy")
    ]),
    SI(e => sort(e) === "juge", [
      ENTRE("dameBrecy", "neutre"),
      N("La veuve de Brécy vient au château le 4 février, en noir, avec un notaire de Varenne. Elle ne pleure pas. Elle a les actes de propriété dans un étui de cuir et elle les pose sur la table, devant Alexandra, un par un."),
      D("dameBrecy", "neutre", e => "Mon mari a trahi " + reine(e) + ". Il a payé. Mon fils n'a rien trahi : il avait quatorze ans. Les terres de Brécy sont à lui depuis le 29 septembre, par la coutume. Je viens demander qu'on le reconnaisse. Rien d'autre."),
      ENTRE("alexandra", "neutre"),
      D("alexandra", "neutre", e => "Votre fils a eu sa grâce, Madame. Sur l'estrade. Ce n'était pas une promesse de terres."),
      D("dameBrecy", "neutre", "Non. C'était une promesse de vie. Je sais ce qu'elle vaut, aujourd'hui. Je demande quand même."),
      CHOIX([
        { t: "Les terres reviennent au fils, sous la tutelle d'un bailli jusqu'à sa majorité.", tag: "Au fils", effets: { alexandra: 1, fn: et(k("pays", 2), k("eva", -1), e => { K(e).canal = "fils"; }) }, suite: [
          N(e => "Les terres de Brécy restent à Brécy. Un bailli les gère jusqu'aux vingt et un ans du garçon. La veuve remercie " + reine(e) + " en s'inclinant exactement autant qu'il faut, pas un pouce de plus. Elle repart avec ses actes."),
          N("Le soir, trois barons qui n'avaient rien dit depuis la foire viennent dîner au château. Ils n'en parlent pas. Ils sont venus.")
        ] },
        { t: e => "Les terres vont au domaine " + (roy(e) ? "de la couronne" : "du duché") + ". Le fils sera page, et il aura une pension.", tag: "Au domaine", effets: { fn: et(k("eva", 1), e => { K(e).canal = "domaine"; }) }, suite: [
          N("Les terres de Brécy vont au domaine. Le fils reçoit une pension de quarante écus par an, payable à sa majorité. La veuve range les actes dans l'étui, un par un, dans l'ordre où elle les avait sortis."),
          D("dameBrecy", "neutre", "Quarante écus. Mon mari en dépensait quarante en chandelles."),
          N("Elle part pour Varenne, chez sa sœur. Le fils reste au château. Il ne demande jamais à voir sa mère, et elle ne demande jamais à le voir.")
        ] },
        { t: "Les terres sont partagées entre les veuves et les orphelins de la levée, en tenures.", tag: "Aux veuves", effets: { alexandra: 1, fn: et(k("pays", 3), k("eva", -1), e => { K(e).canal = "veuves"; }) }, suite: [
          N("On divise les terres de Brécy en trente-deux tenures. Les veuves du pré et de la vallée tirent au sort, à la sortie de la messe, comme pour la levée. Marthe Viel, la veuve à la vache, a la sixième. Elle ne sait pas quoi en faire. Ses voisins l'aideront."),
          D("dameBrecy", "neutre", "C'est très beau. Mon fils s'en souviendra."),
          P("Elle l'a dit comme une menace. C'en est une. Elle a dix ans pour la tenir. Lui aussi.")
        ] }
      ]),
      SORT("dameBrecy"), SORT("alexandra")
    ]),
    SI(e => sort(e) === "trieres", [
      N("Le 3 février, le camion du courrier apporte une lettre de la Direction, tapée à la machine. Le sire de Brécy est mort le 19 janvier dans la prison de la caserne Nord, d'une pneumonie. Son corps ne sera pas rendu. Son interrogatoire a livré deux noms : les sires de Varonne et de Cuzac, deux barons de l'est du pays, qui auraient reçu de l'or de Romen à l'automne."),
      N("La Direktorin demande qu'ils soient arrêtés et envoyés à Trières avant le 15."),
      ENTRE("alexandra", "neutre"),
      D("alexandra", "neutre", e => "Varonne a perdu deux fils au pré, " + appel(e) + ". Cuzac doit de l'argent à tout le monde, et il en devait à Brécy. Un homme qu'on interroge un mois donne les noms qu'il connaît, et ceux qu'on lui souffle."),
      CHOIX([
        { t: "Les arrêter tous les deux, et les envoyer. Ce n'est pas à nous de refaire l'interrogatoire de la Direktorin.", tag: "Les deux", effets: { alexandra: -2, fn: et(k("eva", 2), k("pays", -2), e => { K(e).canal = "deux"; }) }, suite: [
          N("Les deux barons sont arrêtés le 11, chez eux, à l'aube. Varonne ne dit rien. Cuzac crie qu'il n'a rien fait, puis qu'il paiera, puis il se tait. Ils partent le 12. Le 13, dans l'est, deux autres barons envoient leurs fils aînés à l'école du château, sans qu'on le leur demande.")
        ] },
        { t: "Qu'Alexandra les interroge elle-même, séparément, avant de décider.", tag: "Les entendre", effets: { fn: e => { K(e).canal = "entendre"; } }, suite: [
          SI(e => e.traits.lucidite >= 12, [
            N("Alexandra les reçoit un par un dans l'étude, avec le chapelain qui écrit. Elle pose à chacun les mêmes questions, dans le même ordre : quand, combien, en quelle monnaie, qui portait. Varonne ne sait rien. Cuzac sait tout, sauf la monnaie : il dit des écus de Germie. Romen paie en sous d'or."),
            N("Cuzac part pour Trières le 14. Varonne rentre chez lui. La Direktorin répond par radio : « Un sur deux. C'est une proportion que je connais. Je la note. »"),
            EFFETS({ alexandra: 1, fn: et(k("pays", 2), k("eva", 1)) })
          ], [
            N("Alexandra les reçoit un par un dans l'étude. Ils pleurent tous les deux, ils jurent tous les deux, ils ont tous les deux de bonnes raisons. Au bout de trois jours, elle ne sait pas. Elle dit qu'elle ne sait pas."),
            N("Le 15, la Direktorin envoie un camion et un commissaire, qui emmènent les deux. Le commissaire remercie Alexandra pour son aide. Il le dit devant tout le monde."),
            EFFETS({ alexandra: -1, fn: et(k("pays", -1), k("eva", -1)) })
          ])
        ] },
        { t: "Refuser : il n'y a pas de preuve, seulement les mots d'un mort. Que la Direktorin envoie ses preuves.", tag: "Refuser", effets: { alexandra: 2, fn: et(k("eva", -3), k("pays", 2), e => { K(e).canal = "refus"; }) }, suite: [
          A("neutre", "Pas sans preuve. Les mots d'un homme mort d'une pneumonie dans une cave, ça fait une liste de noms. Je veux des reçus, des témoins, une date."),
          N("Le message part le soir. La réponse arrive le lendemain : « Bien. » Le 20 février, le sire de Cuzac est retrouvé dans son puits. On dit qu'il a bu. Il buvait. Varonne vient à la messe du château le dimanche suivant et s'assoit au premier rang, tout près d'Alexandra, comme pour qu'on le voie bien.")
        ] }
      ]),
      SORT("alexandra")
    ]),
    SI(e => sort(e) === "fui", [
      N("Le sire de Brécy est à Romen depuis l'automne. On dit qu'il a un appartement au palais, deux pièces, et une pension. On dit qu'il reçoit, le jeudi, les seigneurs du sud qui ont passé la frontière, et qu'il parle de « la reine prisonnière des Allemands »."),
      N("Le 5 février, le baron de Fresnes vient au château avec une lettre. Elle lui est arrivée par un colporteur de Varenne. Elle est de Brécy. Elle lui propose une place au conseil de « Vermhen libre », quand l'empereur sera descendu, et ses terres doublées."),
      ENTRE("baron", "neutre"),
      D("baron", "neutre", e => "Je l'apporte à " + reine(e) + ". Je ne sais pas combien d'autres en ont reçu une. Je sais que je ne suis pas le seul. Brécy écrit à tout le monde. Il écrivait déjà à tout le monde avant."),
      ENTRE("alexandra", "neutre"),
      CHOIX([
        { t: "Faire lire la lettre de Brécy dans toutes les églises, avec le nom du baron qui l'a apportée.", tag: "La lire partout", effets: { fn: et(k("pays", 1), k("romen", -1), e => { K(e).canal = "lue"; }) }, suite: [
          N("Le dimanche 9, dans quarante églises, les curés lisent la lettre de Brécy, puis le nom du baron de Fresnes, qui l'a apportée. Le dimanche 16, quatre autres barons ont apporté la leur. Le dimanche 23, il en manque encore trois. On sait lesquels, maintenant.")
        ] },
        { t: "Récompenser le baron en secret, et faire surveiller ceux qui n'apportent rien.", tag: "Surveiller", effets: { fn: et(k("eva", 1), e => { K(e).canal = "surveille"; }) }, suite: [
          N("Le baron de Fresnes repart avec une exemption de taille pour deux ans et l'ordre de n'en parler à personne. Dans les semaines qui suivent, les greffiers notent qui reçoit des colporteurs de Varenne. Ils en notent beaucoup. Les colporteurs vendent surtout des aiguilles."),
          P("On ne sait pas qui a reçu une lettre. On sait qui a reçu un colporteur. Ce n'est pas la même chose. Dans un mois, ce sera la même chose pour tout le monde.")
        ] },
        { t: "Faire répondre à Brécy, par le même colporteur, au nom du baron : une fausse acceptation, pour savoir qui d'autre est dans son « conseil ».", tag: "Répondre", effets: { traits: { lucidite: 0.5 }, fn: et(k("romen", -1), k("eva", 1), e => { K(e).canal = "repondu"; }) }, suite: [
          N("Le baron de Fresnes écrit la réponse sous la dictée d'Adelheid. Il accepte, avec des conditions, comme un homme qui accepte vraiment. Le 3 mars, Brécy répond, ravi, avec la liste de ceux qui siégeront avec lui. Il y a six noms. Deux sont morts au pré. Brécy ne le sait pas."),
          P("Il écrit depuis une écurie de palais à des morts. Romen le paie pour ça.")
        ] }
      ]),
      SORT("baron"), SORT("alexandra")
    ]),
    ALLER("c14r_nord")
  ]);
})();
