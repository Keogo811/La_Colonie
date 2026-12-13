/* Chapitre V — Acte 23, rencontre nocturne : la muraille, la rivière, la vérité. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel } = LC.c5;
  const voie = e => d(e).voie || "complice";

  LC.scene("c5_nuit", { acte: 23, titre: "Rencontre nocturne", lieu: "muraille-nuit", nomLieu: "La muraille, en pleine nuit", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    SI(e => voie(e) !== "ignorance", [
      N("La même nuit, elle remet son uniforme. Sa détermination nouvelle donne de la fermeté à chacun de ses gestes."),
      N("Elle sort de sa chambre au milieu de la nuit, vers celle d'Alexandra. Dans les couloirs, quelques torches jettent des ombres sur la pierre."),
      N("Deux gardes du Duc devant la porte de l'héritière. Sans hésiter, elle se glisse dans une chambre voisine inoccupée et ouvre la fenêtre."),
      N("Elle s'agrippe à la terrasse, aux aspérités du mur, et progresse jusqu'au balcon d'Alexandra avec l'agilité de son entraînement. La porte-fenêtre n'a pas de serrure."),
      P("Quel manque de sécurité."),
      LIEU("appartements"),
      N("Alexandra dort, ses cheveux bruns étalés sur l'oreiller. Adelheid s'assied au bord du lit, pose une main sur son front, garde l'autre prête à lui couvrir la bouche."),
      A("neutre", "Réveillez-vous, Alexandra. J'ai des choses importantes à vous dire."),
      ENTRE("alexandra", "fatigue"),
      D("alexandra", "surprise", e => Appel(e) + " ? Qu'est-ce que tu fais là ? Il fait encore nuit…"),
      A("neutre", "Nous devons parler dans un endroit plus isolé."),
      D("alexandra", "fatigue", "Où ça ? Il y a des gardes devant ma porte."),
      A("neutre", "Hors du château. Par la fenêtre. Je vais vous préparer une corde pour descendre la muraille."),
      D("alexandra", "peur", "Descendre la muraille ? Et si je tombe ?"),
      A("neutre", "Faites-moi confiance. Je vous guiderai."),
      D("alexandra", "inquiet", "Pourquoi on ne peut pas parler ici ?"),
      A("neutre", "Parce que ce que j'ai à vous dire ne doit être entendu par personne d'autre. Jamais.")
    ], [
      N("Cette nuit-là, elle ne dort pas. Vers trois heures, on gratte à sa fenêtre. Pas à sa porte : à sa fenêtre, au deuxième étage."),
      N("Elle ouvre. Alexandra est accrochée au rebord, en chemise de nuit, les pieds nus sur une corniche large comme la main. Elle est passée par le balcon de la chambre voisine."),
      ENTRE("alexandra", "determination"),
      D("alexandra", "determination", "Tu ne voulais pas me parler. Alors je suis venue. Comme tu aurais fait, toi."),
      D("alexandra", "colere", "Au gisement, tu as transpiré. Tu ne transpires jamais. Karl t'a menacée. Il a parlé de ta famille. Je veux savoir. Tout."),
      P("Je voulais la garder dans l'ignorance. Elle vient de grimper deux étages pour en sortir."),
      CHOIX([
        { t: "La renvoyer dans sa chambre. « Vous ne savez pas ce que vous demandez. »", tag: "Renvoyer", effets: { alexandra: -3 }, suite: [
          A("neutre", "Retournez dans votre chambre. Vous ne savez pas ce que vous demandez."),
          D("alexandra", "froide", "Alors je demanderai à Karl. Demain. Devant père."),
          P("Elle le ferait. Et Karl répondrait. Avec plaisir. Avec tout."),
          A("neutre", "…Non. Pas Karl. Venez. Pas ici.")
        ] },
        { t: "Céder. « Pas ici. Dehors. Personne ne doit entendre. »", tag: "Céder", effets: { alexandra: 2, traits: { empathie: 1 } }, suite: [
          A("neutre", "Pas ici. Dehors. Ce que vous voulez savoir, personne d'autre ne doit l'entendre. Jamais.")
        ] }
      ]),
      EFFETS({ drapeaux: { voie: "verite", alexVenue: true } })
    ]),
    LIEU("muraille-nuit"),
    N("Elles procèdent ainsi. Alexandra, effrayée par la hauteur quand elle voit le vide sous ses pieds, prend son courage à deux mains. La corde est solide. Adelheid la guide d'en bas, d'une voix calme."),
    D("alexandra", "peur", "Je vois rien…"),
    A("neutre", "Vous n'avez pas besoin de voir. Les pieds contre le mur. Une main, puis l'autre. Je suis en dessous."),
    N("Une fois au sol, elles traversent les camps des réfugiés du sud. Les feux se sont éteints. Seuls quelques ronflements brisent le silence."),
    SORT("alexandra"),
    ALLER("c5_riviere")
  ]);

  LC.scene("c5_riviere", { acte: 23, lieu: "riviere-nuit", nomLieu: "La rivière, dans la forêt", tenue: "colonie", nuit: true, garde: "aucune", presents: ["alexandra:inquiet"] }, [
    N("Elles marchent jusqu'à la forêt, où une rivière coule paisiblement. L'eau murmure dans l'obscurité et couvre les voix."),
    N("Adelheid vérifie les alentours, tend l'oreille au moindre bruit. Satisfaite, elle s'assied sur un rocher près de la berge et fait signe à Alexandra de l'imiter."),
    A("neutre", "Ici, nous pouvons parler sans être surveillées."),
    N("Alexandra s'installe près d'elle et serre sa chemise de nuit sur ses épaules."),
    D("alexandra", "peur", e => Appel(e) + ", tu me fais peur. Que se passe-t-il ? Pourquoi tout ce mystère ?"),
    N("Adelheid regarde couler l'eau sombre. Quand elle parle enfin, sa voix a une gravité nouvelle."),
    A("neutre", "Ce que je vais vous dire va changer votre vie, et votre vision du monde. Mais vous devez l'entendre : votre survie en dépend. Tout doit rester secret. Secret du duché, de vos amis, de vos parents. De la Colonie."),
    A("neutre", "Tout ce que vous croyez savoir est faux, ou incomplet. Écoutez. Juste écoutez."),
    P("Combien ? Tout ? Une moitié ? Une moitié, c'est un mensonge avec des preuves autour."),
    CHOIX([
      { t: "Tout. Le Reich, le portail, les cent millions, Romen, les plans pour le sud.", tag: "Tout", effets: { alexandra: 4, soupcons: 3, colonie: -3, traits: { lucidite: 1 }, drapeaux: { revele: "tout" } }, suite: [
        A("neutre", "Ma patrie, celle que vous appelez la Colonie, n'est qu'une tête de pont. L'avant-poste d'un empire bien plus vaste. Plus puissant. Plus effrayant. Le Reich."),
        N("Le mot tombe dans la nuit, lourd, étranger. Presque fier, sur ses lèvres."),
        A("neutre", "Nous venons d'un monde ravagé par des guerres si destructrices que vous ne pouvez pas les imaginer. Un monde où le soleil peine à percer les cendres de nos erreurs. Mon peuple, plus de cent millions d'âmes, survit. Mais il étouffe. Il lui faut de l'espace, de l'air, des ressources. Il l'a trouvé dans ce monde. Le vôtre."),
        A("neutre", "Chaque fois que le portail entre nos mondes s'ouvre, c'est un peu plus de notre force qui arrive ici. Discrètement, d'abord. Mais la patience de mes camarades a ses limites. La conquête s'accélère."),
        D("alexandra", "peur", "Pourquoi tu me dis ça ?"),
        A("neutre", "Parce que vous êtes au centre d'un conflit immense, sans le savoir. L'Empire de Romen, au nord, est notre principal rival. Sans lui, ce continent tomberait vite. Pour le vaincre, il faut une guerre de haute intensité, et une industrie monstrueuse."),
        A("neutre", "C'est pour ça que nous prenons les ressources où nous les trouvons. Votre pétrole n'est qu'une goutte. Nous avons d'autres avant-postes, d'autres zones d'extraction. D'autres peuples… soumis."),
        N("Le mot glace Alexandra."),
        A("neutre", "Le plan pour le sud était simple. Profiter de la guerre entre Reyon et Germie. Les affaiblir l'un par l'autre. Annexer l'est de Reyon, pris en tenaille. Votre duché devait en faire partie. Un pion silencieux."),
        D("alexandra", "larmes", "Mon père…"),
        A("neutre", "Votre père est un pion usé. Il ne le sait pas encore, mais son règne touche à sa fin. Sans même la Colonie, son entourage fourmille d'agents de Reyon qui ne rêvent que de livrer votre terre à leur roi. Votre ancien sénéchal n'était que le plus visible."),
        A("neutre", "Nos renseignements voient tout. Les lettres, les messagers, les serments secrets. Reyon veut votre duché. La Colonie aussi. La différence, c'est que nous allons le prendre.")
      ] },
      { t: "La Colonie seulement. Pas le Reich, pas le portail : ce qui la concerne.", tag: "Moitié", effets: { alexandra: 1, soupcons: 1, drapeaux: { revele: "moitie" } }, suite: [
        A("neutre", "La Colonie n'est pas venue vous aider. Elle est venue prendre. Votre pétrole d'abord. Votre duché ensuite. L'est de Reyon, si la guerre avec Germie les affaiblit assez."),
        A("neutre", "Votre père ne s'en sortira pas. Sans même nous, son entourage est plein d'agents de Reyon. Votre ancien sénéchal n'était que le plus visible."),
        D("alexandra", "larmes", "Et d'où vous venez ? Vraiment ? Les machines, le film, la ville en cendres ?"),
        A("neutre", "De loin. Plus loin que vous ne pouvez l'imaginer. Ça, ce sera pour une autre nuit."),
        P("Une moitié. Elle sentira le trou. Elle sent toujours les trous. Mais un trou, ça se remplit plus tard. Une vérité entière, ça ne se reprend pas.")
      ] }
    ]),
    D("alexandra", "larmes", "Et moi ? Pourquoi je suis la clé ?"),
    A("neutre", "Parce que vous n'êtes pas votre père. Vous êtes jeune, intelligente. Je vous ai éduquée pour comprendre nos méthodes. Vous pouvez incarner l'avenir que nous proposons : un ordre nouveau, une stabilité sous notre protection. La figure de transition qui évitera un bain de sang inutile à votre peuple."),
    A("neutre", "Ou vous serez balayée avec les restes de l'ancien monde. Il n'y a pas de troisième option."),
    SI(e => voie(e) === "complice", [A("neutre", "Romen ne nous arrêtera pas, il nous retardera. Les Targaiens seront soumis ou écrasés. Germie et Reyon seront démembrés. C'est une certitude logistique, pas une prédiction.")]),
    N("Elle se lève, domine Alexandra."),
    A("neutre", "Mon rôle n'était pas seulement de vous éduquer. C'était de vous préparer à ça. De vous donner une chance d'exister proprement dans mon monde."),
    D("alexandra", "colere", "Tu veux que je trahisse ma famille ? Mon père ?"),
    CHOIX([
      { t: "« Je veux que vous le sauviez de lui-même ! »", tag: "Urgence", effets: { colonie: 1, alexandra: 1 }, suite: [
        A("colere", "Je veux que vous le sauviez de lui-même !"),
        N("La voix d'Adelheid craque, d'une urgence féroce."),
        A("neutre", "Sa résistance aveugle le mène droit à la mort. Collaborer est son unique chance, et il ne le fera jamais complètement. Votre père est perdu d'avance. Mais vous, vous pouvez encore choisir comment votre héritage sera préservé. En obéissant. En survivant. En régnant sous notre protection.")
      ] },
      { t: "« Je veux que tu vives. Pour ton père, je ne peux rien promettre. »", tag: "Honnêteté", effets: { alexandra: 3, traits: { empathie: 1, lucidite: 1 }, colonie: -1 }, suite: [
        A("neutre", "Je veux que tu vives. Pour ton père, je ne peux rien te promettre. Je ne te mentirai pas là-dessus."),
        N("Le tutoiement lui a échappé. Alexandra l'a entendu."),
        D("alexandra", "larmes", "…Rien du tout ?"),
        A("neutre", "S'il obéit, peut-être. Il n'obéira pas. Tu le connais mieux que moi.")
      ] },
      { t: "« Oui. Si c'est le prix. »", tag: "Dureté", effets: { colonie: 3, alexandra: -4, traits: { discipline: 1 } }, suite: [
        A("neutre", "Oui. Si c'est le prix de ta survie et de celle de ton peuple. Oui."),
        N("Alexandra recule sur son rocher comme si on l'avait giflée."),
        P("C'est ce qu'il fallait dire. Je le sais. Je l'ai dit. Ça ne m'a rien coûté. C'est ça, le pire.")
      ] }
    ]),
    N("Elle tend la main. Pas un geste de tendresse : une offre, un ultimatum."),
    A("neutre", "La suite dépend de vous. J'ai beaucoup risqué pour vous. J'ai besoin que l'élève que vous devenez justifie la clémence de la Colonie. Si vous refusez, nous disparaîtrons. Toutes les deux."),
    N("Le bruissement de la rivière semble s'amplifier. Alexandra lève un visage bouleversé où se mêlent la terreur et l'incompréhension."),
    D("alexandra", "larmes", e => Appel(e) + "… tu m'expliques tout ça si soudainement. Tout paraît si inconcevable. Mais je veux savoir une chose. Pourquoi ? Pourquoi tu fais tout ça ?"),
    N("Le silence s'installe, plus lourd que tous les autres. Adelheid ferme les yeux un instant."),
    CHOIX([
      { t: "« Pour ma famille. Pour ma patrie. Et maintenant… pour toi. »", tag: "Aveu", effets: { alexandra: 8, famille: 1, colonie: -2, traits: { empathie: 2 }, drapeaux: { aveu: true } }, suite: [
        A("neutre", "Pour ma famille. Mon père. Mon petit frère. Leur sécurité dépend de mon succès ici."),
        A("neutre", "Pour ma patrie. Je crois en sa nécessité."),
        N("Puis, plus bas encore :"),
        A("triste", "Et maintenant… pour toi, Alexandra."),
        N("L'aveu tombe dans la nuit. Plus révolutionnaire que tout ce qu'elle a dit sur le Reich ou la conquête."),
        N("Alexandra, l'esprit saturé d'horreurs qui la dépassent, s'accroche à la seule chose qu'elle peut comprendre : un lien humain. Elle se lève d'un mouvement hésitant et se jette contre sa préceptrice, les bras autour de sa taille."),
        D("alexandra", "larmes", e => "Je t'ai toujours vue comme une grande sœur, " + appel(e) + "…"),
        N("Adelheid se raidit. La chaleur à travers le tissu de l'uniforme. Sa main se lève, hésite, se pose enfin sur les cheveux bruns."),
        A("neutre", "Eh bien. Crois en ta sœur, Sophie. Crois en moi."),
        N("Elle serre très brièvement l'enfant contre elle.")
      ] },
      { t: "« Pour ma famille. Pour ma patrie. » Rien de plus.", tag: "Retenue", effets: { alexandra: 2, colonie: 1, drapeaux: { aveu: false } }, suite: [
        A("neutre", "Pour ma famille. Mon père, mon petit frère. Leur sécurité dépend de mon succès ici."),
        A("neutre", "Pour ma patrie. Je crois en sa nécessité."),
        N("Alexandra attend la suite. Il n'y a pas de suite."),
        D("alexandra", "triste", "Et moi ? Je suis seulement… le travail ?"),
        A("neutre", "Vous êtes ce qui fait que ma famille vivra. Ce n'est pas rien."),
        N("Alexandra hoche la tête. Elle ne pleure plus. Elle se lève seule."),
        P("Je n'ai pas pu le dire. Elle l'a entendu quand même, dans ce que je n'ai pas dit. Elle lit les trous.")
      ] },
      { t: "Ne pas répondre. La prendre contre soi.", tag: "Geste", effets: { alexandra: 6, traits: { empathie: 1 }, drapeaux: { aveu: "geste" } }, suite: [
        N("Adelheid ne répond pas. Elle ouvre les bras. Alexandra hésite une seconde, puis vient s'y jeter, de tout son poids."),
        D("alexandra", "larmes", e => "Je t'ai toujours vue comme une grande sœur, " + appel(e) + "…"),
        N("Adelheid pose la main sur ses cheveux. Elle ne dit rien. Elle la garde contre elle longtemps, jusqu'à ce que le tremblement s'arrête."),
        P("Je n'ai pas les mots. On ne me les a pas appris. Mes bras, si, apparemment.")
      ] }
    ]),
    EFFETS({ drapeaux: { revelation: true } }),
    A("neutre", "Maintenant, rentrons, Alexandra. Tu dois dormir."),
    D("alexandra", "colere", "Eh ! Continue de m'appeler Sophie ! Et en plus, tu te remets à me vouvoyer… tu te remets à me tutoyer… je sais plus !"),
    N("Adelheid fait mine de ne pas entendre."),
    CHOIX([
      { t: "« Puisque votre chambre est surveillée, pourquoi ne pas dormir dans la mienne, petite duchesse ? »", tag: "Provocation", effets: { alexandra: 3, soupcons: 2, drapeaux: { nuitChambre: true } }, suite: [
        A("neutre", "Puisque votre chambre est surveillée, pourquoi ne pas dormir dans la mienne, petite duchesse ?"),
        D("alexandra", "joie", e => "Ça va de pire en pire, " + appel(e) + " ! …Mais oui. Je veux bien dormir avec toi."),
        N("Alexandra, souriante, et sa préceptrice retournent à la chambre de la tutrice, en toute discrétion. À l'aube, une servante trouve l'héritière endormie dans le fauteuil, sous un manteau noir, et ne dit rien à personne. Pas encore.")
      ] },
      { t: "La raccompagner jusqu'à son balcon. Par la corde, comme à l'aller.", tag: "Prudence", effets: { soupcons: -1, traits: { discipline: 1 } }, suite: [
        N("Elle la raccompagne. La corde, le mur, le balcon. Alexandra remonte mieux qu'elle n'est descendue. En haut, elle se retourne, se penche par-dessus la balustrade."),
        D("alexandra", "neutre", e => "Bonne nuit, " + appel(e) + "."),
        N("Adelheid défait la corde, l'enroule, et regagne sa chambre par le chemin le plus long.")
      ] }
    ]),
    ALLER("c5_convocation")
  ]);
})();
