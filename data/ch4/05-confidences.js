/* Chapitre IV — Acte 16, confidences dangereuses. La promenade d'inspection, jusqu'à l'offre faite au Duc. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, role, blessee, lotharLa, appel, Appel } = LC.c4;

  LC.scene("c4_chambre_nuit", { acte: 16, titre: "Confidences dangereuses", lieu: "chambre", nomLieu: "Chambre de la préceptrice", nuit: true, garde: "faible", presents: [] }, [
    N("Seule dans sa chambre austère, elle fixe le plafond de pierre."),
    N("Les rapports à envoyer à la Colonie s'entassent sur la table. Ses pensées dérivent ailleurs."),
    P("Quatre ans. Presque cinq. Quatre ans à observer, influencer, façonner une enfant qui n'en est plus vraiment une."),
    P("Le duché sombre. Exactement comme l'avaient prévu nos météorologues, nos stratèges, Vogel avec ses carreaux de verre. Les récoltes, les taxes de Reyon, les bandes armées. Tout converge vers l'effondrement qui ouvrira la voie."),
    P("Le Duc commence à montrer des signes de désespoir. Bientôt, il sera mûr pour accepter notre aide."),
    SI(e => d(e).planAppel, [P("Bientôt, il prononcera mon nom de lui-même. C'est ce que j'ai promis au Gouverneur.")]),
    P("Mais Alexandra…"),
    N("Elle se redresse sur sa couche, agacée par la pensée parasite."),
    P("Brillante, oui. Mais aussi… autre chose. Quelque chose que je n'ai pas mis dans le programme."),
    N("Le matin, comme chaque matin, des coups légers à la porte."),
    V("Alexandra", e => appel(e) === "mademoiselle Stein" ? "Mademoiselle Stein, on fait une promenade ?" : appel(e) + ", on fait une promenade ?"),
    N("Sa voix a changé, plus grave qu'autrefois. Elle a gardé cette spontanéité qui irrite et qui amuse."),
    N("Elle ouvre. Alexandra se tient là, droite et souriante, incarnation vivante de quatre années d'enseignement. Sa silhouette s'est étoffée, ses traits s'affinent. L'assurance se voit dans chacun de ses gestes, dans ce port de tête qu'elle a pris sans qu'on le lui apprenne."),
    ENTRE("alexandra", "joie"),
    P("Une réussite parfaite, du point de vue de la mission. Une créature de plus en plus dangereuse, du point de vue personnel."),
    A("neutre", "Très bien, jeune duchesse. Où souhaitez-vous aller ?"),
    D("alexandra", "moue", "Tu sais bien que je déteste les formules !"),
    N("Elle lève les yeux au ciel, avec cette exaspération feinte qui lui est devenue habituelle."),
    D("alexandra", "joie", "Allons au jardin. J'aime bien quand il n'y a personne."),
    ALLER("c4_promenade")
  ]);

  LC.scene("c4_promenade", { acte: 16, lieu: "jardin-automne", nomLieu: "Le jardin intérieur, à l'automne", garde: "faible", presents: ["alexandra:neutre"] }, [
    N("Elles marchent dans les couloirs silencieux, vidés de leurs gardes par les levées du roi. Dans le jardin, les feuilles des deux arbres sont tombées sur l'herbe jaune."),
    N("Alexandra aborde soudain un sujet inattendu, sans baisser la voix."),
    D("alexandra", "moue", "Cette nuit, j'ai encore été réveillée par mes parents. Ils faisaient du bruit, dans leur chambre. Tu vois de quoi je parle."),
    D("alexandra", "grimace", "Comment on peut avoir envie de faire… ça ? C'est répugnant."),
    P("Cette innocence-là, à côté de tout le reste. Elle lit les registres de l'intendant et elle ne sait pas ce que font ses parents la nuit. Un déséquilibre que je n'avais pas prévu."),
    CHOIX([
      { t: "« Une question d'hormones. Une réaction chimique. Je vous ferai un cours. »", tag: "Science", effets: { traits: { lucidite: 1 }, alexandra: 1 }, suite: [
        A("neutre", "C'est une question d'hormones, jeune duchesse. Surtout à l'adolescence. Une réaction chimique du cerveau, que je vous expliquerai dans un cours approprié."),
        D("alexandra", "surprise", "Des hor… quoi ?"),
        A("neutre", "Des messagers. Le corps envoie des messages au cerveau, et le cerveau obéit. Comme un vassal."),
        D("alexandra", "rire", "Comme papa avec le roi."),
        A("neutre", "…Je n'avais pas pensé à cette comparaison.")
      ] },
      { t: "« Demandez à votre mère. Ce n'est pas mon rôle. »", tag: "Retrait", effets: { soupcons: -1, alexandra: -1, rel: { duchesse: 1 } }, suite: [
        A("neutre", "Votre mère vous en parlera. C'est son rôle, pas le mien."),
        D("alexandra", "moue", "Maman devient toute rouge et elle parle des abeilles. J'ai treize ans… quatorze. Je connais les abeilles."),
        A("neutre", "Alors vous savez déjà l'essentiel.")
      ] },
      { t: "« C'est le corps qui veut des enfants. Le cœur n'est pas toujours d'accord. »", tag: "Franchise", effets: { alexandra: 2, traits: { empathie: 1, lucidite: 1 } }, suite: [
        A("neutre", "C'est le corps qui veut des enfants. Le cœur n'est pas toujours d'accord avec lui. Et la tête, presque jamais."),
        D("alexandra", "neutre", "Et quand les trois sont d'accord ?"),
        A("neutre", "On appelle ça un mariage heureux. On en voit peu."),
        D("alexandra", "neutre", "Papa et maman, alors. Ils sont d'accord, eux. On les entend bien.")
      ] }
    ]),
    D("alexandra", "neutre", e => "Mais toi, " + appel(e) + " ? Tu ressens ça aussi ?"),
    N("La question, directe. Dans ses yeux, la curiosité, et cette confiance absolue qui fait le fond de leur relation depuis longtemps."),
    A("neutre", "J'ai l'âge où ces hormones sont les plus actives. Oui."),
    A("neutre", "Mais ma patrie a mis au point des suppresseurs chimiques. Ils limitent ces pulsions. J'en prends."),
    N("Elle la fixe droit dans les yeux."),
    A("neutre", "Ne répétez pas cela. C'est un sujet intime."),
    N("Alexandra hoche la tête, sérieuse. Puis son visage s'illumine de cette malice qui la caractérise."),
    D("alexandra", "joie", "Tes pilules magiques, encore ! Ta Colonie a des solutions à tout."),
    D("alexandra", "neutre", "Mais dis-moi… pourquoi tu les prends ? Tu as peur de qui tu pourrais désirer ?"),
    P("Quatorze ans. Elle pose des questions qu'aucun adulte de ce château n'oserait formuler."),
    P("Dangereuse. Ou pire : indépendante."),
    CHOIX([
      { t: "« J'ai peur de perdre du temps. Ma mission ne m'en laisse pas. »", tag: "Demi-vérité", effets: { soupcons: 2, alexandra: 1 }, suite: [
        A("neutre", "J'ai peur de perdre du temps. Mon travail ne m'en laisse pas pour ça."),
        D("alexandra", "mefiance", "Ton travail. Moi, tu veux dire."),
        A("neutre", "Vous, entre autres."),
        D("alexandra", "neutre", "« Entre autres. » Tu fais exprès d'être mystérieuse. C'est agaçant. Et ça marche.")
      ] },
      { t: "« On me les a données avec mon uniforme. Je n'ai pas posé de question. »", tag: "Aveu", effets: { soupcons: 4, alexandra: 3, traits: { lucidite: 2 }, drapeaux: { uniformeDit: true } }, suite: [
        A("neutre", "On me les a données en même temps que mon uniforme. Je n'ai pas posé de question. On n'en pose pas, chez moi."),
        D("alexandra", "surprise", "Ton uniforme ? Quel uniforme ?"),
        P("…Elle a entendu le mot. Évidemment qu'elle a entendu le mot."),
        A("neutre", "Celui de l'école. Une robe grise. Très laide."),
        D("alexandra", "mefiance", "Tu fais la bouche."),
        P("Je fais la bouche.")
      ] },
      { t: "Ne pas répondre. Changer de sujet : « Votre exposé sur Germie. Récitez. »", tag: "Esquive", effets: { traits: { discipline: 1 }, alexandra: -1 }, suite: [
        A("neutre", "Votre exposé sur les provinces de Germie. Récitez. Depuis la frontière nord."),
        D("alexandra", "moue", "Tu changes de sujet."),
        A("neutre", "Depuis la frontière nord."),
        N("Alexandra récite. Parfaitement. En la regardant tout le temps, avec un petit sourire qui dit qu'elle a gagné quand même.")
      ] }
    ]),
    ALLER("c4_inspection")
  ]);

  LC.scene("c4_inspection", { acte: 16, lieu: "armurerie", nomLieu: "La salle d'armes, aile ouest", garde: "faible", presents: ["alexandra:neutre"] }, [
    N("Elles quittent le jardin pour l'aile ouest. Les tapisseries montrent des signes de négligence : fils tirés, couleurs ternies, taches d'humidité qui s'étendent par plaques."),
    N("Dans la salle d'armes, deux valets nettoient des épées dont l'acier montre déjà la rouille. Les râteliers bâillent à moitié vides. Les meilleures pièces sont parties avec les hommes du roi."),
    D("alexandra", "neutre", e => "Tu vois ça, " + appel(e) + " ? Papa ne l'admet pas, mais le château se vide petit à petit."),
    P("Observation juste. Elle comprend les implications sans qu'on les lui explique."),
    CHOIX([
      { t: "« Comptez. Combien d'hommes peut-on armer avec ce qui reste ? »", tag: "Exercice", effets: { traits: { lucidite: 2, discipline: 1 } }, suite: [
        A("neutre", "Comptez. Combien d'hommes peut-on armer avec ce qui reste ici ?"),
        N("Alexandra fait le tour des râteliers. Elle touche les hampes une à une, sort une épée, regarde le fil, la remet."),
        D("alexandra", "determination", "Soixante lances. Quarante épées, dont douze rouillées. Huit arbalètes, et pas assez de carreaux. Quatre-vingts hommes. Si on a quatre-vingts hommes."),
        A("neutre", "Et combien de villages ?"),
        D("alexandra", "neutre", "Quinze. Cinq hommes par village. Et plus personne au château."),
        N("Elle se tait. Elle vient de voir le fond du puits.")
      ] },
      { t: "« Votre père le sait. Il ne l'admet pas parce qu'il ne peut rien y faire. »", tag: "Compassion", effets: { alexandra: 2, traits: { empathie: 1 }, rel: { duc: 1 } }, suite: [
        A("neutre", "Il le sait. Il ne l'admet pas parce qu'il ne peut rien y faire, et qu'un seigneur qui avoue son impuissance la double."),
        D("alexandra", "triste", "Alors il fait semblant. Pour nous."),
        A("neutre", "Pour tout le monde. C'est aussi ça, gouverner.")
      ] },
      { t: "Se taire. La laisser aller au bout de sa pensée seule.", tag: "Silence", effets: { traits: { lucidite: 1 }, colonie: 1 }, suite: [
        N("Elle ne répond pas. Alexandra continue de regarder les râteliers vides, et on voit la pensée avancer derrière ses yeux, marche par marche."),
        D("alexandra", "neutre", "S'il n'y a plus de gardes, il faut d'autres gardes. Ou d'autres gens qui se battent pour nous. Mais qui se battrait pour nous, sans être payé ?"),
        P("Elle se pose la question que le Duc devrait se poser. Je n'ai pas besoin de la lui souffler. Elle la lui posera au dîner.")
      ] }
    ]),
    LIEU("couloir"),
    N("Dans le couloir qui mène aux cuisines, Clovis court après le chat roux. Il a huit ans. Ses boucles blondes rebondissent à chaque foulée."),
    N("En les voyant, il s'arrête net et se plante devant sa sœur."),
    ENTRE("clovis", "joie"),
    D("clovis", "joie", "Sophie ! Tu veux jouer avec moi ? S'il te plaît ?"),
    N("Sa voix porte cette note suppliante qu'on lui entend de plus en plus souvent."),
    D("alexandra", "neutre", "Plus tard, Clovis. Promis."),
    D("clovis", "larmes", "Tu dis toujours plus tard ! Tu joues jamais avec moi, maintenant !"),
    N("Alexandra regarde vers sa préceptrice. Elle cherche une solution."),
    CHOIX([
      { t: "Ne rien dire. Ce conflit ne relève pas de la mission.", tag: "Distance", effets: { traits: { discipline: 1 } }, suite: [
        N("Adelheid reste silencieuse. Finalement, Alexandra ébouriffe les cheveux de son frère."),
        D("alexandra", "neutre", e => "Ce soir, après le dîner. Là, j'inspecte le château avec " + (appel(e) === "mademoiselle Stein" ? "mademoiselle Stein" : "Adelheid") + "."),
        N("Le visage de Clovis s'illumine. Il repart en gambadant."),
        D("alexandra", "triste", "Parfois, j'ai l'impression qu'il vieillit moins vite que moi."),
        P("Il vieillit à la vitesse normale. C'est vous qui allez trop vite. C'est moi qui vous ai poussée.")
      ] },
      { t: "« Allez jouer. Un quart d'heure. L'inspection attendra. »", tag: "Générosité", effets: { alexandra: 2, traits: { empathie: 2 }, rel: { duchesse: 1 }, drapeaux: { clovisJeu: true } }, suite: [
        A("neutre", "Un quart d'heure, jeune duchesse. L'inspection attendra. Les râteliers ne vont pas se remplir pendant ce temps."),
        D("alexandra", "surprise", "…Vraiment ?"),
        N("Alexandra court après Clovis et le chat jusqu'au bout du couloir. On entend Clovis rire, un rire aigu qui rebondit sur la pierre. Puis Alexandra, plus bas."),
        N("Le quart d'heure dure une demi-heure. Adelheid attend, adossée au mur, les bras croisés."),
        P("Une demi-heure perdue pour la mission. Le seul bruit joyeux que j'ai entendu dans ce château depuis l'été.")
      ] },
      { t: "« Emmenons-le. Il apprendra plus en inspectant qu'en courant après un chat. »", tag: "Inclusion", effets: e => d(e).clovisRancune ? { alexandra: 1, rel: { duc: 1 }, drapeaux: { clovisSuit: true } } : { alexandra: 1, traits: { empathie: 1 }, rel: { duc: 1, duchesse: 1 }, drapeaux: { clovisSuit: true } }, suite: [
        A("neutre", "Clovis. Vous venez avec nous. Vous comptez les tapisseries abîmées. Toutes."),
        SI(e => d(e).clovisRancune, [
          D("clovis", "moue", "Avec vous ? J'aime pas vos leçons."),
          A("neutre", "Ce n'est pas une leçon. C'est une inspection. Les ducs inspectent."),
          N("Le mot « duc » fait son effet. Clovis suit, les mains dans le dos, comme il a vu faire son père. Il compte dix-sept tapisseries. Il en invente trois.")
        ], [
          D("clovis", "joie", "Toutes ? Même celle avec le cerf ?"),
          N("Clovis suit en comptant à voix haute. Il s'arrête devant chaque tapisserie, demande ce qu'elle raconte. Alexandra lui répond, patiemment, et par moments elle a la voix de sa préceptrice."),
          P("Elle lui apprend ce que je lui ai appris. Il retiendra une chose sur dix. C'est déjà une de plus que l'an dernier.")
        ])
      ] }
    ]),
    SORT("clovis"),
    ALLER("c4_reception")
  ]);

  LC.scene("c4_reception", { acte: 16, lieu: "grande-salle", nomLieu: "La salle de réception", garde: "forte", presents: ["duchesse:fatigue", "alexandra:neutre"] }, [
    N("Dans la salle de réception, la Duchesse surveille le rangement de quelques objets précieux. Des candélabres d'argent disparaissent dans des coffres. Pour être vendus, sans doute."),
    SI(e => d(e).duchesseEnnemie || d(e).duchesseDenoncee, [
      N("En les voyant entrer, elle se redresse. La fatigue n'a pas éteint la colère. Elle l'a seulement rendue plus lente."),
      D("duchesse", "mepris", "Mademoiselle Stein. Vous venez voir ce qui reste ? Comptez bien. Votre pays aime les inventaires."),
      SI(e => d(e).duchesseDenoncee, [P("Elle sait. Pas tout. Assez. Ses lettres à Reyon ne sont jamais arrivées, et un jour elle a compris pourquoi.")]),
      D("alexandra", "colere", "Maman."),
      D("duchesse", "triste", "Je sais, ma chérie. Je sais. Je ne dis plus rien. Personne n'écoute plus rien, de toute façon."),
      N("Elle caresse la joue de sa fille. Elle ne regarde plus la préceptrice."),
      D("duchesse", "fatigue", "Tu es devenue quelqu'un d'autre. Quelqu'un de plus fort que moi. Je voudrais savoir qui a décidé de ce que tu deviendrais."),
      CHOIX([
        { t: "« Elle. Chaque jour. Je n'ai fait que lui tendre des outils. »", tag: "Flatterie", effets: { alexandra: 2, rel: { duchesse: 1 }, soupcons: -1 }, suite: [
          A("neutre", "Elle, madame. Chaque jour. Je n'ai fait que lui tendre des outils."),
          D("duchesse", "neutre", "Des outils. Oui. On voit bien lesquels."),
          P("Elle ne me croit pas. Elle n'a jamais cru un mot de ce que je dis. C'est la seule personne honnête de ce château.")
        ] },
        { t: "Ne pas répondre. Elle a perdu ; inutile de le lui faire dire.", tag: "Mépris", effets: { colonie: 1, rel: { duchesse: -1 }, traits: { discipline: 1 } }, suite: [
          N("Adelheid ne répond pas. Elle incline la tête, poliment, et elle attend que la Duchesse détourne les yeux. C'est la Duchesse qui les détourne."),
          P("Je n'ai même plus besoin de gagner contre elle. Le temps l'a fait pour moi.")
        ] }
      ])
    ], [
      N("En les voyant arriver, elle lève la tête. Plus trace de l'hostilité d'autrefois. La lassitude a pris sa place."),
      D("duchesse", "fatigue", "Bonjour, mademoiselle Stein. Alexandra."),
      N("Elle regarde sa fille avec un mélange de fierté résignée et de mélancolie."),
      D("duchesse", "triste", "Tu grandis si vite, ma chérie. Parfois, j'ai l'impression de ne plus te reconnaître."),
      N("Alexandra s'approche et prend la main de sa mère."),
      D("alexandra", "neutre", "Je suis toujours ta fille, maman."),
      D("duchesse", "triste", "Oui. Mais tu es devenue quelqu'un d'autre aussi. Quelqu'un de… plus fort que moi, peut-être."),
      N("Elle se tourne vers la préceptrice. Pour la première fois depuis des années, son regard ne porte aucune accusation."),
      D("duchesse", "neutre", "Vous avez fait du bon travail, mademoiselle Stein. Je ne peux plus le nier. Quoi que l'avenir réserve à ce duché, Alexandra saura y faire face."),
      P("La capitulation me trouble plus que les hostilités d'autrefois. Elle a compris qu'elle a perdu sa fille. Elle l'accepte comme une nécessité."),
      CHOIX([
        { t: "L'accepter. Savourer. Elle l'a mérité, cet aveu, et toi aussi.", tag: "Arrogance", effets: { colonie: 2, traits: { discipline: 1 }, rel: { duchesse: -1 } }, suite: [
          A("neutre", "Merci, madame. Je n'ai fait que mon travail."),
          N("Un sentiment d'arrogance s'infuse en elle. Elle le laisse faire. Elle le laisse même se voir, une demi-seconde, au coin de la bouche."),
          N("La Duchesse le voit. Elle referme le coffre des candélabres un peu plus fort que nécessaire."),
          P("Quatre ans pour l'entendre. Je ne vais pas faire semblant de ne pas l'avoir entendu.")
        ] },
        { t: "« Elle est toujours votre fille, madame. Plus que vous ne croyez. »", tag: "Générosité", effets: { rel: { duchesse: 2 }, alexandra: 2, traits: { empathie: 1 } }, suite: [
          A("neutre", "Elle est toujours votre fille, madame. Plus que vous ne le croyez. Elle parle de vous quand vous n'êtes pas là."),
          D("alexandra", "surprise", "…Je parle pas de…"),
          N("Alexandra s'arrête. Elle rougit. La Duchesse la regarde, puis regarde la préceptrice, et quelque chose se défait un peu sur son visage."),
          D("duchesse", "neutre", "Merci, mademoiselle Stein."),
          P("C'est faux. Elle ne parle pas de sa mère. Mais elle rougit, et la Duchesse a besoin de la voir rougir.")
        ] },
        { t: "« Vendez plutôt les tapisseries de l'aile ouest. Elles pourrissent ; l'argent, non. »", tag: "Pragmatisme", effets: { rel: { duchesse: 1 }, traits: { lucidite: 1 } }, suite: [
          A("neutre", "Madame. Gardez l'argent. Vendez les tapisseries de l'aile ouest : l'humidité les mange, dans deux hivers elles ne vaudront plus rien. L'argent, lui, ne pourrit pas."),
          D("duchesse", "surprise", "…Vous avez raison. Je n'y avais pas pensé."),
          P("Je viens de l'aider. Je ne sais même pas pourquoi. Ça ne change rien au résultat ; ça change seulement l'ordre dans lequel on vend.")
        ] }
      ])
    ]),
    SORT("duchesse"),
    ALLER("c4_entrainement")
  ]);

  LC.scene("c4_entrainement", { acte: 16, lieu: "cour", nomLieu: "La cour d'entraînement", garde: "forte", presents: ["capitaine:severe", "alexandra:neutre"] }, [
    N("Dans la cour d'entraînement, une vingtaine d'hommes s'exercent sous les ordres du capitaine. Il aboie d'une voix rauque."),
    D("capitaine", "colereCri", "Plus vite ! L'ennemi ne vous attendra pas !"),
    N("Il les aperçoit. Il s'approche, s'incline."),
    SI(e => d(e).pacteCapitaine, [D("capitaine", "neutre", "Jeune duchesse. Mademoiselle Stein.")], [D("capitaine", "mefiance", "Jeune duchesse. Mademoiselle Stein.")]),
    D("alexandra", "neutre", "Comment se portent nos défenses, capitaine ?"),
    N("L'homme hésite. Il jette un coup d'œil vers la préceptrice."),
    D("capitaine", "neutre", "Nous… nous nous adaptons aux circonstances, jeune duchesse."),
    D("alexandra", "neutre", "Cela signifie qu'elles sont insuffisantes."),
    N("Un silence gêné. Le capitaine ne peut pas mentir à l'héritière. Il ne peut pas non plus étaler les faiblesses du château devant ses hommes."),
    D("capitaine", "fatigue", "Les hommes font de leur mieux."),
    P("Une leçon de retenue serait à ajouter au cursus. Elle a dit la vérité devant vingt soldats qui l'ont entendue."),
    CHOIX([
      { t: "La reprendre devant lui. « On ne dit pas ça devant les hommes, jeune duchesse. »", tag: "Retenue", effets: { rel: { capitaine: 2 }, alexandra: -1, traits: { discipline: 1, empathie: 1 } }, suite: [
        A("neutre", "Jeune duchesse. On ne commente pas les défenses devant ceux qui les tiennent. Le capitaine vous répondra en privé."),
        N("Alexandra rougit. Elle se tourne vers le capitaine."),
        D("alexandra", "neutre", "Pardon, capitaine. Vos hommes sont braves."),
        D("capitaine", "surprise", "…Merci, jeune duchesse."),
        N("Le capitaine regarde la préceptrice comme s'il ne savait plus très bien de quel côté elle se tient.")
      ] },
      { t: "La laisser avoir raison. La vérité, c'est la vérité.", tag: "Franchise", effets: { alexandra: 2, rel: { capitaine: -2 }, traits: { lucidite: 1 } }, suite: [
        N("Adelheid ne dit rien. Le silence de la préceptrice confirme ce que l'héritière a dit. Les soldats l'ont compris aussi."),
        D("capitaine", "colere", "Si la jeune duchesse a des hommes à me prêter, je les prendrai volontiers."),
        N("Il retourne à ses soldats. Il crie plus fort qu'avant."),
        P("Un homme humilié par une enfant de quatorze ans devant vingt soldats. Il s'en souviendra le jour où on lui demandera son avis sur moi.")
      ] },
      { t: "Prendre une épée de bois. Montrer à ses hommes une parade. Détourner l'attention.", tag: "Démonstration", effets: e => e.traits.discipline >= 6 ? { rel: { capitaine: 1 }, soupcons: 4, alexandra: 2 } : { soupcons: 5, rel: { capitaine: -1 } }, suite: [
        N("Elle ramasse une épée de bois sur le râtelier, s'approche du soldat le plus jeune, et d'un geste, lui fait sauter son arme des mains."),
        A("neutre", "Le poignet. Vous le cassez trop tôt. Regardez."),
        N("Elle recommence, plus lentement. Une fois. Deux fois. Les vingt hommes se sont arrêtés."),
        SI(blessee, [N("Elle tient l'épée de la main droite. La gauche reste le long du corps. Personne ne le remarque, sauf le capitaine.")]),
        D("capitaine", "mefiance", "Où une préceptrice apprend-elle ça ?"),
        A("neutre", "Chez moi, tout le monde apprend ça, capitaine. Même les préceptrices."),
        P("J'ai changé de sujet. J'en ai ouvert un pire.")
      ] }
    ]),
    SORT("capitaine"),
    ALLER("c4_offre")
  ]);

  LC.scene("c4_offre", { acte: 16, lieu: "bureau", nomLieu: "Cabinet du Duc", garde: "forte", presents: ["duc:fatigue", "alexandra:neutre"] }, [
    N("Elles trouvent enfin le Duc dans son cabinet, penché sur des cartes. Des plis de souci lui marquent le front. Ses cheveux ont encore grisonné depuis l'été."),
    D("duc", "joie", "Sophie, ma petite étoile. Et mademoiselle Stein."),
    D("alexandra", "inquiet", "Papa, tu as l'air fatigué."),
    N("Il la serre contre lui. L'étreinte porte le poids de ses préoccupations."),
    D("duc", "fatigue", "Les temps sont difficiles, ma fille. Ne t'en inquiète pas."),
    N("Alexandra se dégage doucement et regarde les cartes."),
    D("alexandra", "neutre", "C'est à cause des bandits ? Et des taxes du roi ?"),
    D("duc", "triste", "Entre autres choses, oui."),
    D("alexandra", "determination", "Et tu n'as pas assez d'hommes pour protéger tous les villages."),
    N("Le Duc acquiesce, résigné. Il ne peut plus protéger sa fille de ces réalités."),
    P("C'est le moment."),
    SI(e => d(e).coloniePrononcee, [P("Il y a deux ans, j'ai prononcé le nom de ma patrie trop tôt. Il s'en souvient. Il faut qu'il croie que l'idée vient de lui.")]),
    CHOIX([
      { t: "Toussoter. « Monseigneur, si je puis me permettre… » Ouvrir une porte, pas plus.", tag: "Subtilité", effets: e => ({ colonie: 4, soupcons: d(e).coloniePrononcee ? 3 : 1, rel: { duc: 1 }, drapeaux: { offre: "subtile" } }), suite: [
        A("neutre", "Monseigneur, si je puis me permettre…"),
        N("Il lève les yeux. Elle y lit une lueur d'espoir désespéré."),
        A("neutre", "Dans ma patrie, nous avons été confrontés à des défis semblables. L'expérience nous a appris que parfois, les solutions traditionnelles ne suffisent plus."),
        D("duc", "fatigue", "Que voulez-vous dire ?"),
        N("Il ne cherche même plus à garder la face."),
        A("neutre", "Il existe d'autres approches. Des méthodes plus… efficaces. Pour gérer les ressources, organiser les défenses, rétablir les revenus."),
        N("Alexandra la regarde avec intérêt. Elle comprend d'instinct que sa préceptrice franchit une étape."),
        N("Le Duc se redresse dans son fauteuil."),
        D("duc", "neutre", "Je vous écoute, mademoiselle Stein.")
      ] },
      { t: "Se taire. Laisser Alexandra poser la question à ta place.", tag: "Patience", verrou: e => e.traits.lucidite >= 6 || e.jauges.alexandra >= 55, raison: "Alexandra ne te suit pas encore assez pour ça.", effets: { colonie: 5, alexandra: 2, traits: { lucidite: 1 }, drapeaux: { offre: "alexandra" } }, suite: [
        N("Adelheid ne dit rien. Elle regarde Alexandra. Alexandra regarde les cartes, puis son père, puis sa préceptrice."),
        D("alexandra", "determination", e => "Papa. Chez " + (appel(e) === "mademoiselle Stein" ? "mademoiselle Stein" : appel(e)) + ", ils ont eu une guerre, et la famine, et ils ont tout reconstruit. Elle me l'a raconté. Peut-être qu'elle sait comment on fait."),
        N("Le Duc se tourne lentement vers la préceptrice. C'est sa fille qui lui a tendu la main. Il la prend."),
        D("duc", "neutre", "Est-ce vrai, mademoiselle Stein ? Vous savez comment on fait ?"),
        A("neutre", "Je sais comment on a fait chez moi, monseigneur. Ce n'est pas toujours beau."),
        D("duc", "fatigue", "Je n'ai plus les moyens de vouloir du beau. Je vous écoute."),
        P("Il n'a pas accepté une offre. Il a écouté sa fille. Il défendra cette décision comme la sienne."),
        SI(e => d(e).planAppel, [P("Le Gouverneur aura son appel. Et c'est l'enfant qui l'a passé.")])
      ] },
      { t: "Parler franchement : « Ma patrie peut vous aider. Des hommes, de l'argent, des méthodes. »", tag: "Franchise", effets: e => e.rel.duc >= 3 && !d(e).coloniePrononcee ? { colonie: 6, soupcons: 4, drapeaux: { offre: "directe" } } : { colonie: 3, soupcons: 8, rel: { duc: -1 }, drapeaux: { offre: "directe" } }, suite: [
        A("neutre", "Monseigneur. Je vais parler franchement. Ma patrie peut vous aider. Des hommes, de l'argent, des méthodes. Elle cherche des amis dans ces vallées, et vous cherchez des amis tout court."),
        D("duc", "mefiance", "Votre patrie. Qui vous a envoyée ici, il y a cinq ans, pour éduquer ma fille."),
        N("Il ne pose pas de question. Il fait le compte."),
        SI(e => e.rel.duc >= 3 && !d(e).coloniePrononcee, [
          D("duc", "fatigue", "…Je me suis souvent demandé ce que vous faisiez vraiment ici. Ce soir, je n'ai plus les moyens de me le demander. Je vous écoute."),
          P("Il sait qu'il y a un hameçon. Il ouvre la bouche quand même. C'est ça, la faim.")
        ], [
          D("duc", "colere", "Vous me l'avez déjà proposé. Ou vous y avez pensé chaque jour depuis votre arrivée, ce qui revient au même."),
          D("duc", "fatigue", "…Je vous écoute quand même. Voilà où j'en suis, mademoiselle. J'écoute même ceux dont je me méfie."),
          P("Je l'ai eu. Mais il a vu la main qui tenait la corde.")
        ])
      ] }
    ]),
    ALLER("c4_restructuration")
  ]);
})();
