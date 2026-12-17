/* Chapitre XV — acte 78 : l'été. Trois semaines à Vermillon, entre Haut-Targ et Germie.
   Le château devenu hôpital, le pamphlet de la « chienne de Trières », la lettre du père, les ralliements. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, C, roy, pays, etat, Etat, reine, Reine, maj, et, lichtLa } = LC.c13;
  const { ducLa, capLa, ludoLa, hallerLa } = LC.c14;
  const { rd, K, k, m, r, col, perte, perteA, nb, dis, luc, emp, mort, clovisVa, lichtSud, lichtEva, chienne } = LC.c15;
  const c14 = e => e.drapeaux.c14 || {};
  const { targOk } = LC.c15;

  LC.scene("c15r_ete", { acte: 78, titre: "L'Été", lieu: "cour", nomLieu: "Vermillon, le 6 juillet", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le groupement Sud rentre à Vermillon le 6 juillet, à quatre heures de l'après-midi, sous une chaleur d'orage. Dix-neuf camions sur vingt et un. Le char, s'il est là, en dernier, avec un bruit de chaîne qui frotte. Dans la cour du château, quelqu'un a étendu du linge à sécher entre deux fenêtres. Il y a des draps, et des bandes de gaze, des centaines, qui pendent comme des banderoles."),
    N(e => "L'école de " + (hallerLa(e) ? "Haller" : "la ville") + " est devenue un hôpital en juin. Les blessés de " + pays(e) + " ont été rapatriés par la route de Haut-Targ dans des chariots à foin, quatre jours de voyage, avec un barbier de Malbec et deux des filles que Brenner avait formées au dispensaire. Il en est mort un sur six en chemin. Les autres sont là, sur des paillasses alignées entre les pupitres, sous les cartes de géographie."),
    SI(hallerLa, [
      ENTRE("haller", "neutre"),
      D("haller", "neutre", "Les pupitres sont trop bas pour faire des tables d'opération. On a mis des tréteaux. J'ai appris à faire un garrot, Fräulein Stein, ou Hauptmann, je ne sais plus. Ce n'est pas plus difficile qu'une conjugaison. On se trompe moins souvent."),
      D("haller", "neutre", "Les élèves viennent après la classe, puisqu'il n'y a plus de classe. Ils lisent aux blessés. En allemand. Les blessés ne comprennent pas un mot. Ils demandent quand même qu'on revienne demain."),
      SORT("haller")
    ]),
    ENTRE("duchesse", "neutre"),
    N("La duchesse mère est dans la lingerie, les manches retroussées, avec six femmes de la ville. Elle compte les draps. Elle n'a jamais compté de draps de sa vie. Elle compte comme on compte une dot : vite, à voix haute, et en se méfiant."),
    D("duchesse", "neutre", e => "Quatre cent douze draps. Il nous en faut six cents. J'ai fait découper ceux du grand lit de l'aile est, celui où un roi de Reyon a dormi du temps de mon beau-père. Personne ne dormira plus dedans, il est infesté de punaises depuis vingt ans. Ma fille est vivante, mademoiselle Stein ?"),
    A("neutre", "Elle arrive. Dans une heure. Elle s'est arrêtée à l'hôpital."),
    D("duchesse", "neutre", e => K(e).blessure === "joue" ? "On m'a écrit pour la joue. Une lettre de trois lignes, de sa main. « Ce n'est rien, onze points, ça ne se verra presque pas. » À dix-sept ans, une cicatrice qui ne se voit presque pas, ça se voit toute la vie. Je le sais, j'ai été jeune et coquette avant elle." : "On m'a écrit qu'elle n'avait rien. Une lettre de trois lignes. C'est tout ce que j'ai eu en trois mois : trois lignes. Son père, à la guerre, m'en écrivait douze."),
    SI(ducLa, [
      ENTRE("duc", "fatigue"),
      D("duc", "fatigue", "Haut-Targ. Haut-Targ, en moins de deux mois. Mon père y a perdu deux fils et n'a jamais vu les murs. J'aurais voulu qu'il voie ça, une fois. Et j'aurais voulu ne jamais voir ce qu'on a dû faire pour ça."),
      N("Il ne précise pas ce qu'il veut dire. Il a lu les rapports. Il sait ce qu'est un obusier qui tire sur les toits pendant dix-neuf jours."),
      SORT("duc")
    ]),
    SORT("duchesse"),
    SI(clovisVa, [
      ENTRE("clovis", "neutre"),
      SI(e => K(e).clovisBras, [
        N("Clovis a le bras droit dans une attelle de bois que lui a faite le menuisier de la Kampfgruppe. Il apprend à écrire de la main gauche, pour pouvoir continuer à porter des messages. Il écrit comme une poule. Il le sait. Il recommence."),
        D("clovis", "neutre", "Le docteur dit six semaines. Je serai prêt pour Germie. Je peux monter avec une seule main. J'ai essayé.")
      ], [
        N("Clovis a grandi de quatre centimètres en trois mois, et la veste de cuir que la duchesse mère lui avait fait faire ne ferme plus. Il a la peau tannée, les mains abîmées par les rênes. Il raconte le Loup aux pages qui sont restés au château. Il ne raconte pas ce qu'il a vu au pied de l'éperon."),
        D("clovis", "neutre", e => K(e).clovisFait ? "L'officier allemand a écrit mon nom dans son rapport. Il me l'a montré. « Estafette Clovis, sang-froid remarquable. » Il a mal écrit mon nom. Je n'ai rien dit." : "J'ai porté quatorze messages. Un seul est arrivé en retard. Pas à cause de moi : à cause d'un pont.")
      ]),
      SORT("clovis")
    ]),
    ALLER("c15r_pamphlet")
  ]);

  LC.scene("c15r_pamphlet", { acte: 78, lieu: "salle-conseil", nomLieu: "La salle du conseil, le 9 juillet", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le 9 juillet, le bailli de Malbec envoie un paquet au château, par un garde à cheval. Dans le paquet, il y a trente feuilles imprimées, toutes pareilles, saisies sur un colporteur à la foire de la Saint-Martial. Le colporteur est dans la prison de Malbec. Il dit qu'il les a achetées à un marchand de draps de la frontière, qui les tient de Romen."),
    ENTRE("alexandra", "neutre"),
    N("C'est une gravure sur bois, mal encrée, de la taille d'une main. Une chienne maigre, avec une couronne sur la tête, tenue en laisse par une main gantée de gris qui sort d'un nuage. La chienne a des mamelles pendantes. Sous ses pattes, des corps. En dessous, en lettres gothiques : « LA CHIENNE DE TRIÈRES ». Et au dos, une chanson, onze couplets."),
    N("Alexandra lit les onze couplets à voix haute, sans s'arrêter, sans changer de ton. Au septième, il est question de ce qu'elle fait la nuit avec les officiers allemands. Au neuvième, de ce qu'elle a fait avec sa préceptrice. Elle lit le neuvième comme les autres."),
    D("alexandra", "neutre", e => "On la chante à Malbec. Le bailli dit qu'on la chantait dans trois tavernes avant qu'il fasse arrêter le colporteur. Maintenant, on la chante dans six. Parce qu'elle est interdite, " + appel(e) + ". C'est le meilleur moyen de faire apprendre une chanson à des gens qui ne savent pas lire."),
    SI(e => K(e).crachat === "ignore" && e.traits.lucidite >= 13, [D("alexandra", "neutre", "Le margrave de la Haute-Valdris l'a chantée hier soir, à Trières, à un dîner. Il est dans mon carnet noir. Il n'y a que lui sur la page de juillet.")]),
    CHOIX([
      { t: "Faire pendre le colporteur à Malbec, un jour de foire. Interdire la chanson sous peine du fouet.", tag: "Pendre", effets: { traits: { discipline: 0.5 }, fn: et(m(1), r(-1), e => { K(e).pamphlet = "pendu"; }) }, suite: [
        A("neutre", "On pend le colporteur à Malbec. Un jour de foire. Avec la chanson clouée sur sa poitrine. Ceux qui la chantent après ça, le fouet, dix coups, sur la place."),
        D("alexandra", "neutre", "Il vendait des feuilles à un sou. Il ne savait probablement pas lire non plus."),
        A("neutre", "Non. Mais les autres colporteurs savent compter."),
        N("On le pend le 14 juillet. La chanson disparaît des tavernes de Malbec en une semaine. Elle continue dans les campagnes, où il n'y a pas de bailli, et en Germie, où l'on n'en a jamais eu besoin."),
        EFFETS({ fn: e => { K(e).morts.push("Le colporteur de Malbec"); } })
      ] },
      { t: "Ne rien interdire. Laisser Alexandra répondre comme elle l'entend.", tag: "Sa réponse", effets: { fn: e => { K(e).pamphlet = "elle"; } }, suite: [
        A("neutre", "C'est à toi. C'est ton nom qu'ils salissent, pas le mien."),
        SI(e => e.traits.lucidite >= 13 || K(e).crachat === "reponse", [
          N("Alexandra garde la feuille. Le lendemain, elle fait venir la brodeuse du château, et elle lui montre la chienne de la gravure."),
          D("alexandra", "neutre", "Celle-là. Sans la couronne, sans la laisse, sans les mamelles. Noire, debout, la gueule ouverte. Sur un fond rouge. Pour mon étendard."),
          N(e => "La brodeuse fait le signe de croix. Elle brode quand même. En quatre jours, il y a une chienne noire sur l'étendard de " + pays(e) + ". Quand l'armée repart, les Caldenais la regardent passer et rient. Puis ils arrêtent de rire." + (targOk(e) ? " Fin juillet, les Targaiens de l'armée du nord ont cousu une chienne noire sur leurs selles, sans que personne ne le leur demande." : " Fin juillet, la garde de Malbec en a peint une sur ses boucliers, sans que personne ne le lui demande.")),
          EFFETS({ fn: et(r(3), e => { K(e).chienneEtendard = true; }), alexandra: 2 })
        ], [
          N("Alexandra garde la feuille. Elle ne fait rien. Elle la plie en quatre et la range dans le registre des Targaiens, entre deux pages. Le soir, Adelheid entend chanter dans la cour, sous les fenêtres : deux palefreniers ivres, le septième couplet. Alexandra l'entend aussi. Elle ferme la fenêtre."),
          EFFETS({ fn: r(-1), alexandra: -1 })
        ])
      ] },
      { t: e => rd(e, "Faire répondre par Radio Trières et par les affiches. Contre-propagande : la reine qui a pris Haut-Targ."), tag: "La radio", effets: { fn: et(m(1), r(1), e => { K(e).pamphlet = "radio"; }) }, suite: [
        A("neutre", "Trières a une radio et une imprimerie. Romen a un graveur sur bois. On va faire une affiche. Toi, à cheval, devant Haut-Targ, avec le registre à la main. « Quarante pages de villages brûlés. Elle les a vengés. »"),
        D("alexandra", "neutre", "Une affiche. Avec mon visage. Collée à côté de la famille allemande et de ses blés."),
        A("neutre", "Plus haut, si tu veux. On mettra la langue d'ici au-dessus."),
        N("L'affiche est tirée à six mille exemplaires par l'imprimerie de la Colonie. On la colle sur les églises de toutes les villes collaboratrices. Dans certaines, on la décolle la nuit. Dans d'autres, non. À Malbec, quelqu'un a écrit dessous, au charbon, « la chienne », et quelqu'un d'autre a rayé le mot, et quelqu'un d'autre l'a réécrit. À la fin de l'été, l'affiche est illisible. Mais tout le monde la connaît.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c15r_lettre_pere")
  ]);

  LC.scene("c15r_lettre_pere", { acte: 78, lieu: "chambre", nomLieu: "Chambre de la préceptrice, une lettre de Hambourg", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Le courrier du convoi de juin arrive à Vermillon le 18 juillet, après des semaines dans les sacs de Trières, comme toujours. Il y a une seule lettre pour Adelheid. L'enveloppe est mince. L'écriture de Père, grande, appuyée. Plus tremblée qu'avant."),
    EFFET("lettre"),
    N("Ma fille,"),
    N("Ce matin, à huit heures, il y avait du soleil sur l'Elbe. Pas la lumière jaune des dernières années, celle qui passait à travers la poussière et qui laissait tout de la même couleur. Du vrai soleil, blanc, qui fait des ombres. Les gens sont sortis sur le quai pour le regarder. Moi aussi, avec ma jambe. Une femme pleurait à côté de moi. Je ne lui ai rien dit. Je ne savais pas quoi lui dire."),
    N("La radio dit que l'hiver est presque fini. Les savants du Reich avaient annoncé dix ans. Ils avaient raison, à un an près. Il faut leur rendre ça. On s'est moqués d'eux, au bureau, quand ils disaient de planter des pommes de terre sous des lampes. Les pommes de terre sous les lampes nous ont nourris quatre hivers. Ce sont eux qu'il faut remercier d'abord. Je l'ai dit au chef de cellule. Il a dit que j'avais raison et qu'il fallait remercier le Leader. J'ai dit oui aussi."),
    N("Après eux, je veux te remercier, toi. Je sais ce que la Colonie envoie. Le blé de Trières est arrivé à Hambourg l'automne dernier, avec le tampon de la Colonie sur les sacs. On a fait la queue trois heures pour avoir du pain blanc. Je me suis dit que ma fille avait peut-être vu ce blé pousser. Je ne sais pas ce que tu fais là-bas, exactement. Je ne te le demande pas. Je vois le pain."),
    SI(e => lichtLa(e), [
      N(e => "Et Licht. Il m'écrit qu'il est " + (lichtEva(e) ? "Leutnant maintenant, avec trois chars à lui. Trois. Ton frère, qui ne savait pas faire ses lacets à sept ans." : "toujours dans son char, au sud, avec toi, et qu'il ne veut rien d'autre. Il n'est pas allé à l'école d'officiers. Il ne m'a pas dit pourquoi. Je pense que c'est à cause de toi, ou de la petite duchesse.") + " Il écrit encore le nom de la petite duchesse trois fois par lettre. Elle n'est plus petite, je suppose. Remercie-le pour moi. Il ne lit pas mes lettres jusqu'au bout, toi si.")
    ], [
      N("Et Licht. Je relis ses lettres le dimanche. Je les ai mises dans l'ordre, dans une boîte à cigares. Il y en a cent douze. Je le remercie, lui aussi, même s'il ne peut plus le lire. Il nous a nourris aussi, à sa façon. Tu le lui diras, là où tu peux le lui dire. Moi, je ne sais pas où c'est.")
    ]),
    N("Les Hoffmann du troisième ont reçu leur papier. Ils partent à la fin de l'année, par le premier convoi de colons. Ils ont demandé si tu pourrais les accueillir. Je leur ai dit que tu étais très occupée et très haut placée. La femme a dit que ce n'était pas grave, qu'ils voulaient seulement savoir s'il y avait du soleil là-bas. J'ai dit oui. Il y en a, n'est-ce pas ?"),
    N("Ton père."),
    N("P.-S. — J'ai ouvert la fenêtre de la cuisine ce matin pour la première fois depuis huit ans. Elle était coincée. Il a fallu un tournevis."),
    EFFET("lettre-fin"),
    P("Du soleil sur l'Elbe. Huit ans de lumière jaune. Je suis partie dans cette lumière-là. Je ne l'ai jamais vue s'en aller."),
    P("Les Hoffmann partent à la fin de l'année. Le premier convoi de colons. Il faudra des terres pour eux. Il faudra que la guerre soit finie, pour ça."),
    CHOIX([
      { t: "Lui répondre le soir même, longuement. Lui raconter Haut-Targ, en enlevant ce qui ne s'écrit pas.", tag: "Répondre", effets: { traits: { empathie: 0.5 } }, suite: [
        N(e => rd(e, "Elle écrit quatre pages. Elle raconte le plateau, le dragon de fer, la reine qui porte un masque. Elle raconte la peste sans dire le mot. Elle ne raconte pas les toits de Haut-Targ. À la fin, elle écrit : « Il y a du soleil, oui. Dis-le aux Hoffmann. Dis-leur aussi de prendre des chaussures solides. » Elle relit la lettre. Elle la cachette. Elle ne l'enverra qu'en septembre, avec le portail."))
      ] },
      { t: "Lui répondre en trois lignes. Il y a Germie dans dix jours.", tag: "Trois lignes", effets: { traits: { discipline: 0.5 } }, suite: [
        N(e => "Trois lignes. « Je vais bien. Il y a du soleil. " + (lichtLa(e) ? "Licht aussi va bien, ou je l'aurais su. »" : "Je pense à Licht tous les jours. »") + " Elle signe. Elle pense à la duchesse mère et à ses trois lignes. Elle ajoute une quatrième : « J'ai lu le post-scriptum deux fois. » Puis elle cachette.")
      ] },
      { t: "Garder la lettre dans sa poche, et la relire avant chaque bataille.", tag: "La garder", effets: { traits: { lucidite: 0.5 }, fn: e => { K(e).lettreGardee = true; } }, suite: [
        N("Elle ne répond pas tout de suite. Elle plie la lettre en quatre et la met dans la poche de poitrine de sa vareuse, à gauche. Elle la relira à Valcourt, la veille de l'assaut. Et devant Romen. Elle ne le sait pas encore.")
      ] }
    ]),
    ALLER("c15r_ralliements")
  ]);

  LC.scene("c15r_ralliements", { acte: 78, lieu: "bureau-eva", nomLieu: "Le bureau de la Direktorin, Trières, le 24 juillet", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le 24 juillet, la Direktorin convoque Adelheid et Alexandra à Trières pour le plan de Germie. Sur la grande carte, le cube gris de Germie a été posé sur Valcourt. Ferrand y a rassemblé ses trente-cinq mille hommes. Le cube jaune de Romen est toujours à sa frontière. Il n'a pas bougé depuis mai."),
    ENTRE("eva", "neutre"),
    ENTRE("alexandra", "neutre"),
    D("eva", "neutre", "Romen n'est pas pressé. L'empereur Aurèle compte sur les coalisés pour faire le travail, et les coalisés comptent sur Romen. Pendant qu'ils se comptent, nous comptons pour eux. Voici ce que le Leutnant Brauer a vu cette semaine."),
    N("Elle étale des photos sur la table. Brauer a reçu un appareil photographique par le convoi de juin : un Rb 20/30 de reconnaissance, fixé sous le fuselage. Les tirages sont nets. On voit des camps. Des lignes de tentes. Des parcs de chariots. Des hommes à l'exercice, en carrés. Et, au bord d'un champ, des hommes qui tirent avec quelque chose qui fait de la fumée."),
    D("eva", "neutre", "Des arquebuses. Romen fait fabriquer des tubes à la forge impériale depuis l'hiver. Ils ont dû récupérer des fusils sur nos morts de l'an dernier, ou sur ceux de Reyon. Ils ont essayé de copier. Ils n'y arrivent pas : leur métal éclate. Mais ils essaient. Ils fabriquent de la poudre aussi, de la bonne."),
    SI(e => C(e).legat === "montrer", [D("eva", "neutre", "Le Légat Severan a été vu à Romen, dans les ateliers. C'est lui qui leur a décrit nos fusils. Il en a vu de près, chez vous, l'été dernier.")]),
    // Aumont
    SI(e => c14(e).aumont === "promesse", [
      D("eva", "neutre", e => "Une autre nouvelle. Le duc d'Aumont m'a écrit. Pas à moi : à " + reine(e) + ". Il dit qu'il se souvient de la parole qu'on lui a donnée en février, à l'auberge de la borne. Il propose de passer avec quatre mille hommes quand nous serons devant Romen. Pas avant. Il veut voir."),
      D("alexandra", "neutre", "Il passera. Il a besoin que je gagne, et il l'a compris avant les autres."),
      D("eva", "neutre", "Il passera s'il pense que vous allez gagner. Faites en sorte qu'il le pense. Je n'ai pas promis Aumont. Vous si. C'est votre parole qu'il achète, pas la mienne. Gardez-la propre."),
      EFFETS({ fn: e => { K(e).aumontVient = true; } })
    ]),
    SI(e => c14(e).aumont === "direktorin", [
      D("eva", "neutre", "Le duc d'Aumont m'a répondu. Il passera avec quatre mille hommes quand nous serons devant Romen, contre l'assurance de garder ses terres. Je la lui ai donnée. Je la tiendrai, s'il tient la sienne."),
      EFFETS({ fn: e => { K(e).aumontVient = true; } })
    ]),
    SI(e => c14(e).aumont === "arrete", [
      D("eva", "neutre", "Le duc d'Aumont a envoyé six mille hommes à Romen. Il n'a pas pardonné qu'on arrête son secrétaire. Je le note. Il sera sur la liste des terres à redistribuer.")
    ]),
    SI(e => C(e).brecyFui || C(e).brecySort === "fui", [
      D("eva", "neutre", "Brécy est à Romen. Il conseille l'empereur sur les routes du sud. Il connaît les vôtres. Il connaît vos ponts, vos gués. Si vous voyez une embuscade trop bien placée, pensez à lui.")
    ]),
    D("eva", "neutre", "Germie, maintenant. Ferrand a trente-cinq mille hommes à Valcourt. Je ne viendrai pas : ma Kampfgruppe va à la frontière de Romen, pour qu'Aurèle reste chez lui. Germie sera pour vous deux. L'armée du nord, le groupement Sud et ses deux batteries. Pas un obus de plus que ce que vous avez dans vos camions."),
    D("alexandra", "neutre", e => "Sans la Colonie. Seuls."),
    D("eva", "neutre", e => "Avec la Colonie, " + (roy(e) ? "Majesté" : "Votre Grâce") + ". Le Hauptmann Stein est la Colonie. Mais avec les vôtres devant. Ferrand pense qu'il a perdu sa dernière guerre contre la Colonie, pas contre vous. Il pensera que vous êtes la plus faible des deux. C'est une erreur que je veux qu'il fasse."),
    N(e => "En sortant, dans le couloir, Alexandra s'arrête devant la fenêtre. En bas, dans la cour du Gouvernement, des ouvriers repeignent la façade du cinéma. Une nouvelle affiche. On ne voit pas encore ce qu'il y a dessus. Seulement le haut d'un ciel bleu."),
    D("alexandra", "neutre", e => "Elle nous laisse Germie. À nous deux. " + Appel(e) + ", si on gagne seules, ils ne pourront plus dire que c'est la Colonie qui a gagné pour moi."),
    A("neutre", "Ils le diront quand même."),
    D("alexandra", "neutre", "Oui. Mais moi, je le saurai."),
    SORT("alexandra"), SORT("eva"),
    ALLER("c15r_germie")
  ]);
})();
