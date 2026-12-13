/* Chapitre VII — Acte 29, les derniers chevaliers de Reyon : l'hiver, l'armée en déroute, le messager, le siège, la trahison intérieure. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht, mutilee } = LC.c7;

  LC.scene("c7_hiver", { acte: 29, titre: "Les Derniers Chevaliers de Reyon", lieu: "cour-hiver", nomLieu: "Le château, l'hiver", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le froid arrive en trois jours, comme il arrive parfois. Un matin, la boue des routes est gelée, et elle ne dégèlera plus avant la saison prochaine. L'hiver s'installe sur le duché."),
    N("Les exercices continuent malgré le froid : les hommes soufflent de la buée blanche, les mains gourdes sur les manches des piques. Les éclaireurs rentrent avec du givre dans les cheveux et les mêmes nouvelles vides."),
    N("Au conseil, on ne parle plus de Reyon comme d'une menace. On parle de réserves de bois, de provisions, de la grange d'un village de l'ouest effondrée sous la neige. Du départ des guerriers targaiens vers le sud, comme convenu."),
    N("Le duché a retrouvé sa stabilité, sa sécurité, ses revenus. Et surtout son indépendance."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra a repris les leçons. Pas les mêmes qu'à neuf ans : plus de craie ni d'ardoise. Des textes de stratégie, des cas pratiques tirés d'une histoire qu'elle ne connaît pas, des discussions qui ressemblent moins à des cours qu'à deux personnes qui réfléchissent à voix haute."),
    D("alexandra", "neutre", "Ce général, Schlieffen. Il prévoyait tout. Il a prévu que la Belgique se laisserait traverser. Elle ne s'est pas laissée traverser."),
    A("neutre", "Personne ne se laisse jamais traverser. C'est la seule loi de l'histoire que je connaisse."),
    D("alexandra", "neutre", "Et votre Leader ? Il se laisse traverser, lui ?"),
    A("neutre", "Lui, il traverse."),
    N("Elle dort moins bien qu'avant. Elle ne sait pas pourquoi. Alors elle rattrape son sommeil l'après-midi, dans la chambre de sa préceptrice, pendant des siestes qu'aucune des deux ne nomme."),
    CHOIX([
      { t: "La laisser dormir. Lire à côté, dans le fauteuil.", tag: "Veiller", effets: { alexandra: 2, traits: { empathie: 0.5 } }, suite: [
        N("Alexandra s'endort en dix minutes, le cahier ouvert sur la poitrine. Adelheid lit dans le fauteuil. Elle ne tourne pas les pages."),
        P("Elle dort bien, ici. Elle ne dort pas bien chez elle. Le Gouverneur trouverait ça très utile. Moi aussi. C'est pour ça que je ne l'écris dans aucun rapport.")
      ] },
      { t: "La réveiller au bout d'une heure. Une héritière ne fait pas la sieste chez sa préceptrice.", tag: "Règle", effets: { alexandra: -1, soupcons: -2, traits: { discipline: 1 } }, suite: [
        A("neutre", "Debout. Une heure, c'est assez. Si les servantes parlent, c'est toi qui paieras, pas moi."),
        D("alexandra", "neutre", "Les servantes parlent déjà. Elles disent que je vais t'épouser. À cause de ta loi du Mérite."),
        A("neutre", "Les servantes sont mal informées. Il faut aussi adopter des enfants."),
        D("alexandra", "rire", "J'ai Clovis.")
      ] }
    ]),
    SI(e => (d(e).romLicht || 0) >= 1.5 && licht(e), [
      N("Sur la table de nuit, une lettre de Trières, ouverte. Pas adressée à Adelheid. L'écriture ronde, appliquée, de Licht."),
      D("alexandra", "neutre", "Il m'a écrit. Il a trouvé deux nouvelles réponses. Sur ce qui casse les chars en hiver : l'huile qui gèle, et les chenilles qui collent à la boue la nuit. Il dit qu'on les fait tourner toutes les deux heures. Même la nuit."),
      CHOIX([
        { t: "« Réponds-lui. Pose-lui une question difficile. »", tag: "Encourager", effets: { fn: rom("romLicht", 0.5) }, suite: [A("neutre", "Réponds-lui. Pose-lui une question difficile. Il aime ça."), D("alexandra", "joie", "Je lui demanderai pourquoi il n'a jamais froid.")] },
        { t: "Ne rien dire. Ce n'est pas ton affaire.", tag: "Neutre", effets: {}, suite: [P("Ce n'est pas mon affaire. C'est mon frère. C'est ma mission. Ça fait deux affaires, et aucune n'est à moi.")] }
      ])
    ]),
    SORT("alexandra"),
    N("Mais la paix ne dure pas. Un matin de la deuxième semaine de décembre, un éclaireur rentre au galop, son cheval à bout."),
    ALLER("c7_armee")
  ]);

  LC.scene("c7_armee", { acte: 29, lieu: "remparts-hiver", nomLieu: "Les remparts nord", tenue: "colonie", garde: "moyenne", presents: ["capitaine:inquiet", "duc_armure:neutre"] }, [
    D("capitaine", "inquiet", "Il y en a beaucoup, monseigneur."),
    N("C'est la première chose qu'il dit au Duc, les lèvres serrées, après le rapport. Extrêmement nombreux."),
    N("On les voit depuis les remparts nord, avec les jumelles d'Adelheid. Des colonnes qui progressent lentement sur la route gelée. Les étendards royaux de Reyon qui claquent dans le vent d'est. Pas une troupe en ordre de marche : une masse en mouvement, une fourmilière en migration, qui avance vers l'est parce qu'elle n'a nulle part ailleurs où aller."),
    D("duc_armure", "neutre", "Combien ?"),
    D("capitaine", "neutre", "Difficile à compter. Un millier. Peut-être un peu plus. Beaucoup de civils de la cour, mêlés aux soldats. Mais ces soldats sont bien armés et bien équipés."),
    D("duc_armure", "neutre", "Une armée en déroute, qui fuit Germie."),
    D("capitaine", "neutre", "Oui. Et nous sommes sur son chemin de retraite. Je ne pense pas qu'on pourra refuser l'affrontement."),
    N("Le Duc reste immobile un long moment. Il baisse les jumelles et regarde l'horizon sans elles. Comme s'il voulait voir par lui-même, sans aide."),
    ENTRE("alexandra", "neutre"),
    D("alexandra", "neutre", "Ils vont demander le passage."),
    ENTRE("karl", "rireMoqueur"),
    D("karl", "rireMoqueur", "Ce ne sont pas des oiseaux, voyons. Ils ne vont pas gentiment migrer."),
    SORT("karl"),
    N("Le messager de Reyon arrive deux heures plus tard, seul, sous bannière blanche."),
    ALLER("c7_messager")
  ]);

  LC.scene("c7_messager", { acte: 29, lieu: "grande-salle", nomLieu: "La grande salle", tenue: "colonie", garde: "moyenne", presents: ["duc_armure:neutre", "capitaine:neutre", "alexandra:neutre"] }, [
    ENTRE("messager", "neutre"),
    N("Un homme d'une cinquantaine d'années, épuisé. Il a encore dans le maintien quelque chose de la cour royale : le dos droit, le ton posé. Mais ses bottes sont crottées, et son œil droit est cerné de rouge."),
    N("Il transmet le message debout, devant le Duc et son conseil, d'une voix égale, comme récité, les yeux quelque part au-dessus de la tête du Duc."),
    D("messager", "neutre", "Sa Majesté le roi de Reyon, par la grâce de ses ancêtres et la légitimité de sa lignée, exige l'ouverture immédiate des portes du château, et la soumission complète de la garnison et de la population du duché."),
    D("messager", "neutre", "En échange, les habitants seront épargnés, et les crimes de trahison du duché partiellement pardonnés. Les officiers du duché seront jugés selon la loi royale."),
    D("messager", "neutre", "En cas de refus, aucun prisonnier ne sera fait."),
    N("Le silence dure assez longtemps pour devenir inconfortable."),
    D("duc_armure", "neutre", "Vous pouvez rentrer. Ma réponse vous parviendra par le même chemin."),
    N("Le messager incline la tête et sort."),
    SORT("messager"),
    D("alexandra", "determination", "Ils nous menacent sans avoir les moyens de tenir leurs propos. Ils sont en déroute. Ils ne gagneront pas. Ils vont rebrousser chemin pour contourner notre château."),
    D("capitaine", "neutre", "Cette armée peut toujours faire beaucoup de mal, jeune duchesse. Désorganisée, mais c'est l'armée principale de Reyon. La garde royale, leurs troupes les plus entraînées et les plus fidèles."),
    D("alexandra", "triste", "Ah… Je vois. Pardon de mon propos."),
    D("capitaine", "neutre", "Mais je reste d'avis de leur refuser l'accès. Ils n'auront aucune pitié dès qu'ils seront dans nos murs. N'ayons aucune confiance en eux."),
    N("Le Duc regarde sa fille, puis le capitaine, puis la carte sur la table. Puis, une seconde, la préceptrice en noir au bout de la salle."),
    CHOIX([
      { t: "Se taire. Le Duc décidera seul.", tag: "Silence", effets: { rel: { duc: 1 } }, suite: [
        N("Adelheid soutient son regard, sans rien dire. Il détourne les yeux le premier.")
      ] },
      { t: "« Le roi est avec eux, monseigneur. Une armée en fuite ne traîne pas sa cour sans son roi. »", tag: "Le roi", effets: { colonie: 2, traits: { lucidite: 1 }, drapeaux: { roiDevine: true } }, suite: [
        A("neutre", "Le roi est avec eux, monseigneur. Une armée en fuite ne traîne pas sa cour derrière elle sans son roi. Et un roi en fuite n'a qu'une envie : un toit et des murs. Les vôtres."),
        D("duc_armure", "surprise", "…Le roi lui-même."),
        D("capitaine", "neutre", "Alors il ne contournera pas. Il ne peut pas. Il a besoin de nous prendre, ou de mourir de froid dans les champs.")
      ] }
    ]),
    D("duc_armure", "determination", "Fermez les portes à double clos. Appelez tout le monde sur les murailles. Préparons-nous à un siège."),
    SORT("capitaine"), SORT("duc_armure"),
    ALLER("c7_luger")
  ]);

  LC.scene("c7_luger", { acte: 29, lieu: "remparts-hiver", nomLieu: "Les remparts, avant l'attaque", tenue: "colonie", garde: "moyenne", presents: ["alexandra:neutre"] }, [
    N("La préparation est rapide, parce qu'elle a été faite des mois plus tôt et que rien n'a été démonté, par précaution."),
    N("Les tranchées creusées à l'automne sont gelées, mais intactes. Les provisions sur les remparts, les projectiles dans les tours, les postes de tir assignés : tout est en place. Les hommes prennent position avec moins d'affolement qu'Alexandra ne l'aurait cru. L'attente a servi à quelque chose."),
    N("Adelheid arrive à ses côtés sans qu'elle l'entende venir. Comme toujours."),
    A("neutre", "Reste près de ton père, aujourd'hui."),
    D("alexandra", "neutre", e => "Je sais, " + appel(e) + "."),
    A("neutre", "Non. Écoute-moi."),
    N("Alexandra se tourne vers elle."),
    A("neutre", "Si quelque chose arrive, sois prête. Je ne parle pas du danger à l'extérieur. Tu ne dois pas le quitter des yeux."),
    SI(e => d(e).carnetLu, [A("neutre", "Les serveurs. Celui qui a des mains trop propres. Celui qui regardait la carte au conseil, en novembre. Ne le quitte pas des yeux non plus."), EFFETS({ drapeaux: { alexPrevenue: true } })]),
    SI(e => d(e).clovisEspion, [P("Les deux gardes que Clovis a entendus parler de Reyon, au pied de la tour nord. Le capitaine en a muté un aux écuries. L'autre est sur la muraille, à vingt mètres d'ici.")]),
    D("alexandra", "neutre", "Tu es bizarre, aujourd'hui. Mais d'accord. Et toi, tu seras où ?"),
    A("neutre", "Près de toi."),
    D("alexandra", "neutre", "Ça veut dire que tu seras aussi avec Père, non ?"),
    A("neutre", "Oui."),
    N("Elle regarde les remparts. Elle fixe quelques gardes, l'un après l'autre."),
    A("neutre", "Je te protégerai. C'est ma mission."),
    N("Sous son manteau, il y a le Luger de réserve. Plus petit que le sien."),
    CHOIX([
      { t: "Lui donner le Luger. « Une balle suffit souvent. Ne tire que si tu dois. »", tag: "Le Luger", effets: { alexandra: 2, soupcons: 1, drapeaux: { alexLuger: true } }, suite: [
        N("Elle le pose dans la main d'Alexandra, sans cérémonie."),
        A("neutre", "Une balle dans le chargeur suffit souvent. Ne tire que si tu dois. Je ne te donnerai pas de seconde chance."),
        SI(e => d(e).alexTire, [
          N("Alexandra le prend comme on lui a appris, dans la cour du gisement : l'index le long du pontet, le canon vers le sol. Elle vérifie le chargeur sans qu'on le lui dise."),
          D("alexandra", "determination", "Je sais m'en servir. Tu m'as appris.")
        ], [
          N("Alexandra sent le poids dans sa paume. Le métal froid, la forme compacte. Elle l'a vu des dizaines de fois dans la main de sa préceptrice. Elle ne l'a jamais manié. Lourd. Étranger.")
        ]),
        N("Elle le glisse dans sa ceinture, sous son manteau.")
      ] },
      { t: "Garder le Luger. « Reste derrière moi. C'est tout ce que je te demande. »", tag: "Garder", effets: { traits: { discipline: 1 }, colonie: 1 }, suite: [
        A("neutre", "Reste derrière moi. C'est tout ce que je te demande. Les armes, c'est mon métier."),
        D("alexandra", "neutre", "Et si tu n'es pas là ?"),
        A("neutre", "Je serai là."),
        P("Une promesse. Encore une.")
      ] },
      { t: "Lui donner le couteau de botte. Plus discret, plus sûr dans une mêlée.", tag: "Le couteau", si: e => !!d(e).alexDesarme, raison: "Il faudrait lui avoir appris à se battre de près.", effets: { alexandra: 2, drapeaux: { alexCouteau: true } }, suite: [
        A("neutre", "Le couteau. Pas le pistolet. Dans une mêlée, un pistolet tire sur tout le monde. Un couteau ne va que là où tu le mets. Tu te souviens de la leçon ?"),
        D("alexandra", "determination", "Le poignet, puis le coude. Jamais le ventre en premier."),
        A("neutre", "Bien.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c7_attaque")
  ]);

  LC.scene("c7_attaque", { acte: 29, lieu: "remparts-hiver", nomLieu: "Le siège, en début d'après-midi", tenue: "colonie", garde: "forte", presents: ["capitaine:neutre"] }, [
    N("L'attaque commence en début d'après-midi. Une manœuvre précipitée : les chevaliers de Reyon ne sont pas en état de charger."),
    N("D'abord des volées de flèches en cloche, tirées derrière un repli de terrain. Elles tombent dans la cour intérieure et sur les remparts, sans grande précision, mais en quantité. Un défenseur crie. Un autre se met à l'abri derrière un merlon pendant que les projectiles frappent la pierre."),
    EFFET("secousse"),
    N("Puis les premiers explosifs : des barils d'huile noire roulés vers la porte principale, enflammés. Une déflagration sourde arrache des éclats de bois à la porte, sans la faire céder. La fumée monte dans le vent froid."),
    P("Du pétrole. Notre pétrole, ou celui de Germie. Les médiévaux apprennent vite, quand c'est pour brûler."),
    N("Le capitaine donne ses ordres calmement depuis le chemin de ronde. Les arbalétriers de Vermillon répondent, visant en priorité les servants des machines de jet."),
    ENTRE("defenseur", "neutre"),
    N("Sur un chariot des assaillants, un scorpion. Le carreau massif traverse deux défenseurs du rempart est et s'enfonce dans la pierre derrière eux."),
    EFFET("mort:defenseur"),
    N("Le bruit est horrible. Ni la muraille, ni l'armure, ni la chair n'ont suffi à arrêter le coup. Les deux hommes restent debout une seconde, embrochés ensemble sur la même tige, comme une brochette d'enfant. Puis ils glissent. Les hommes autour reculent d'un pas avant de se reprendre."),
    SORT("defenseur"),
    N("Adelheid tire depuis une meurtrière de la tour nord. Chaque détonation fait sursauter les soldats de Vermillon les moins aguerris. Ils ne s'y habituent pas."),
    CHOIX([
      { t: "Tirer méthodiquement, sans se presser. Pas trop bien. Ce n'est pas ta guerre.", tag: "Le livre", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [
        N("Elle tire méthodiquement, sans se presser. Comme quelqu'un qui ne veut pas vraiment aider les défenseurs. Un tir par minute. Chacun touche quelque chose."),
        P("Si ce château tombe, la mission tombe. Mais s'il tient trop bien, le Duc croira encore qu'il n'a besoin de personne.")
      ] },
      { t: "Viser le scorpion. Ses servants, un par un.", tag: "Le scorpion", effets: { rel: { capitaine: 2 }, colonie: -1, drapeaux: { scorpionTu: true } }, suite: [
        EFFET("tir"),
        N("Le servant qui tourne la manivelle. Celui qui charge le carreau suivant. Celui qui ramasse la manivelle. Au quatrième, plus personne ne s'approche du chariot. Le scorpion reste pointé sur le rempart est, armé, inutile."),
        D("capitaine", "neutre", "Bien ! Bien, mademoiselle !"),
        P("Il a dit « mademoiselle ». Pas « l'étrangère », pas « la conseillère ». Les hommes qu'on sauve sont toujours un peu injustes dans l'autre sens.")
      ] },
      { t: "Chercher les ingénieurs du mur ouest. C'est là que le château tombera.", tag: "Le mur ouest", effets: { traits: { lucidite: 2 }, colonie: 1, drapeaux: { murOuestVu: true } }, suite: [
        N("Elle quitte la meurtrière nord et court le long du chemin de ronde jusqu'au mur ouest. Personne ne regarde là : le bruit est à la porte."),
        N("Au pied de la muraille, des cabanes mobiles couvertes de peaux fraîches, poussées contre la pierre. Dessous, on entend les pioches."),
        A("neutre", "Le mur ouest ! Ils minent le mur ouest !"),
        N("Elle le crie deux fois avant que quelqu'un l'entende. Puis tout le monde l'entend.")
      ] }
    ]),
    SI(e => !d(e).murOuestVu, [V("Une voix sur les remparts", "Des ingénieurs ! Ils minent le mur ouest, avec des pioches, et peut-être des explosifs !")]),
    V("Le Duc", "Du pétrole sur le mur ouest ! Et des torches !"),
    SORT("capitaine"),
    ALLER("c7_trahison")
  ]);

  LC.scene("c7_trahison", { acte: 29, lieu: "cour-hiver", nomLieu: "La cour intérieure, entre la tour et le puits", tenue: "colonie", garde: "forte", presents: ["duc_armure:determination", "alexandra:neutre"] }, [
    N("Alexandra reste avec son père dans la cour intérieure, à l'abri du tir direct, entre la tour principale et le puits. Le Duc supervise les rotations, envoie des renforts là où le capitaine les demande."),
    N("Il travaille vite, sans hésitation. Elle comprend en le regardant que c'est un autre homme que celui du conseil. En armure, dans le bruit, il est quelqu'un qui a déjà fait ça."),
    N("Adelheid est descendue de la tour. Elle se tient à cinq mètres, le Luger à la main, dos à la tour."),
    N("C'est au milieu de tout ça que ça arrive. Pas depuis l'extérieur. Depuis l'intérieur."),
    N("Un cri d'abord, dans les rangs, près de la porte secondaire. Puis le son du métal contre le métal, trop proche, trop personnel pour un combat de remparts."),
    N("Des hommes se battent dans leurs propres rangs. Trois, quatre silhouettes qui ont attendu ce moment, et qui frappent par-derrière les défenseurs les plus proches. Ils veulent dégager le chemin des mécanismes de la porte. Les manivelles."),
    P("Si la porte s'ouvre, mille hommes entrent. Et le roi de Reyon ne fera pas de prisonniers. Il l'a fait dire."),
    N("Le Duc fait un pas vers la mêlée, d'instinct. Alexandra fait pareil, sans réfléchir."),
    ENTRE("assassin", "neutre"), ENTRE("assassin2", "neutre"),
    N("Deux hommes se détachent du groupe et viennent vers eux. Pas vers le Duc : vers elle. Elle a le temps de voir leurs visages. D'en reconnaître un, vaguement : quelqu'un qui sert les repas depuis des semaines."),
    SI(e => d(e).alexPrevenue, [N("Celui aux mains trop propres. Alexandra l'a reconnu la première. Elle a crié son nom, et une seconde a été gagnée.")]),
    ENTRE("karl", "colereFroide"),
    N("Karl surgit de quelque part sur sa gauche. Elle ne l'a pas vu approcher. La rapière de parade sort d'un mouvement net, et entre dans la visière du casque du premier homme. Une coulée de sang en sort, comme d'un tonneau mis en perce."),
    EFFET("decoupe:assassin"),
    EFFET("tir"),
    N("Le second prend la balle d'Adelheid au cou. Il fait encore deux pas, la main sur la gorge, le sang entre les doigts. Il tombe avant d'atteindre sa distance."),
    EFFET("mort-balle:assassin2"),
    SORT("assassin"), SORT("assassin2"),
    N("Alexandra ne les voit presque pas tomber. Elle regarde déjà ailleurs. Son père."),
    ENTRE("tueur", "neutre"),
    N("Un homme le tient par le col de son armure. Il cherche la jointure sous la gorge, avec une dague. Le garde du Duc est à terre. Un autre recule, touché."),
    N("Adelheid est à cinq mètres. Elle a vu. Le Luger est dans sa main. L'homme est de trois quarts, à moitié caché par l'épaule du Duc. La dague cherche encore la jointure. Une seconde. Peut-être deux."),
    P(e => d(e).alexLuger ? "Alexandra a mon Luger dans sa ceinture. Elle a vu, elle aussi. Si je ne bouge pas, c'est elle qui tire. Ou c'est lui qui meurt." : d(e).alexCouteau ? "Alexandra a mon couteau. Elle est à trois mètres de son père. Si je ne bouge pas, c'est elle qui y va. Ou c'est lui qui meurt." : "Alexandra n'a rien dans les mains. Si je ne bouge pas, il meurt. Elle devient duchesse ce soir, à quatorze ans. Le Gouverneur appellerait ça une opportunité."),
    CHOIX([
      { t: "Ne pas bouger. Ce moment est à elle.", tag: "Le livre", si: e => !!(d(e).alexLuger || d(e).alexCouteau), raison: "Elle n'a rien pour le faire.", effets: { traits: { discipline: 1, lucidite: 1 }, colonie: 2, drapeaux: { alexSauveDuc: true } }, suite: [
        N("Adelheid ne bouge pas. Alexandra met une demi-seconde à le réaliser. Puis elle n'a plus le temps de comprendre quoi que ce soit."),
        SI(e => d(e).alexLuger, [
          N("Elle sort le Luger. Sa main tremble. Elle vise comme elle a vu Adelheid viser : pas un point précis, la cible entière. Elle tire."),
          EFFET("tir"),
          SI(e => d(e).alexTire, [
            N("Elle n'a pas oublié la cour du gisement. Les deux mains, les coudes souples, le souffle bloqué. La balle entre sous l'aisselle de l'homme, là où il n'y a pas d'armure. Il lâche son père. Il lâche tout."),
            EFFET("mort-balle:tueur"),
            N("Le recul lui remonte dans les bras jusqu'aux épaules. Elle ne lâche pas l'arme.")
          ], [
            N("La détonation lui explose dans la paume et lui remonte dans tout le bras. Elle n'avait pas prévu la force. L'arme lui échappe et rebondit sur les pavés, dans un bruit métallique."),
            N("L'homme lâche son père. Touché à l'épaule. Pas mort, mais il lâche. Le Duc se retourne, et finit le travail lui-même, avec la dague de l'homme."),
            EFFET("mort:tueur")
          ])
        ], [
          N("Elle sort le couteau. Trois pas. L'homme ne la voit pas venir : personne ne regarde une fille de quatorze ans dans une bataille. Le poignet. Puis le coude."),
          EFFET("decoupe:tueur"),
          N("La dague tombe. L'homme hurle. Le Duc se retourne et lui écrase la gorge sous son gantelet, longtemps, jusqu'à ce que le hurlement s'arrête.")
        ]),
        SORT("tueur"),
        N("Alexandra regarde ses mains. Ses oreilles sifflent."),
        D("karl", "rireMoqueur", e => d(e).alexLuger ? "La fillette a un pistolet." : "La fillette a un couteau."),
        N("Ça ne ressemble pas à de la surprise. Il a déjà reporté son attention ailleurs."),
        N("Le Duc se retourne vers sa fille. Son visage est blanc sous le casque. Il ouvre la bouche. Il ne dit rien."),
        N("Alexandra cherche sa préceptrice des yeux. Elle est là, à cinq mètres, exactement là où elle était avant. Mais elle regarde ailleurs."),
        D("alexandra", "neutre", "Merci."),
        P("Merci. Pour ne pas avoir bougé. Elle a compris. Elle a quatorze ans, et elle a compris pourquoi je n'ai pas bougé. Il n'y a plus de leçon à lui donner sur ce sujet-là.")
      ] },
      { t: "Tirer. Maintenant. À travers la mêlée, à cinq mètres.", tag: "Tirer", effets: { rel: { duc: 3 }, alexandra: 2, colonie: -1, drapeaux: { adelSauveDuc: true } }, suite: [
        SI(mutilee, [
          N("Elle lève le Luger. La main droite seule : la gauche ne sert plus à rien depuis la forêt. Le Duc bouge au dernier moment, il se débat, son épaule passe devant."),
          EFFET("tir"),
          ECHEC("La main gauche", [
            "La balle entre dans l'épaule du Duc, à la jointure de la spalière, là où l'assassin cherchait.",
            "La dague trouve le reste. Le Duc de Vermillon meurt dans sa cour, entre la tour et le puits, de deux blessures dont une est allemande.",
            "Alexandra a tout vu. Elle ne pose aucune question. Elle n'en posera plus jamais à sa préceptrice.",
            "Le soir même, le capitaine fait enfermer l'étrangère. Karl ne vient pas la chercher. La mission s'arrête dans une cellule humide, à côté de celle qu'on préparait pour un roi."
          ])
        ]),
        N("Elle lève le Luger. Les deux mains, les coudes souples. L'homme est de trois quarts ; elle ne voit que sa tempe, au-dessus de l'épaulière du Duc. Un rectangle de peau de quatre centimètres."),
        EFFET("tir"),
        EFFET("mort-balle:tueur"),
        N("La tempe de l'homme s'ouvre. Le sang éclabousse la joue du Duc, la même joue que l'entaille du bourg. La dague tombe sur les pavés. L'homme tombe sur la dague."),
        SORT("tueur"),
        N("Le Duc se retourne lentement. Il regarde le corps, puis l'étrangère en noir, le pistolet encore levé. Il porte deux doigts à sa joue, regarde le sang, ce n'est pas le sien."),
        D("duc_armure", "neutre", "…Je vous dois la vie, mademoiselle Stein."),
        A("neutre", "Vous ne me devez rien, monseigneur. Vous la devez à la Colonie."),
        SI(e => d(e).alexLuger, [N("Alexandra a la main sur la crosse du petit Luger, dans sa ceinture. Elle ne l'a pas sorti. Elle n'a pas eu le temps. Elle regarde sa préceptrice avec quelque chose qui ressemble à du reproche, puis à de la honte d'avoir ce reproche.")]),
        D("karl", "neutre", "Joli. Inutile, mais joli. Le Gouverneur aurait préféré une duchesse. Je dis ça, je ne dis rien."),
        P("Il le dit. Il le dira aussi à Trières.")
      ] },
      { t: "Ne pas bouger. Et regarder.", tag: "Laisser faire", si: e => !d(e).alexLuger && !d(e).alexCouteau, raison: "Alexandra a une arme : elle agira.", effets: { colonie: 6, alexandra: -4, famille: 2, traits: { discipline: 2 }, drapeaux: { ducMort: true, adelLaisse: true } }, suite: [
        N("Adelheid ne bouge pas. Le Luger reste le long de sa cuisse."),
        N("Alexandra hurle. Elle court. Elle n'a rien dans les mains. Elle arrive au moment où la dague trouve la jointure."),
        EFFET("mort:duc_armure"),
        N("Le sang du Duc de Vermillon sort de sous son gorgerin par saccades, sur l'acier, sur le col de l'assassin, sur les mains de sa fille qui le tient. Il essaie de dire quelque chose. Il n'y a pas de place, dans sa gorge, pour un mot."),
        EFFET("tir"),
        EFFET("mort-balle:tueur"),
        N("Alors seulement Adelheid tire. L'assassin s'affaisse sur le Duc. Ils tombent ensemble, et Alexandra avec eux."),
        SORT("tueur"),
        D("karl", "neutre", "…Tiens."),
        N("C'est tout ce qu'il dit. Il regarde Adelheid, une longue seconde. Il a compris. Il ne dira rien. Il le dira au Gouverneur, qui sera content."),
        P("J'ai compté les secondes. Deux. J'aurais pu tirer pendant les deux. Je ne l'ai pas fait. Une enfant de quatorze ans tient la tête de son père dans la neige sale, et c'est moi qui l'ai voulue duchesse."),
        D("alexandra", "larmes", "Père. Père. Père…"),
        SI(e => (d(e).soupcons || 0) > 0, [N("Elle ne regarde pas sa préceptrice. Pas encore.")])
      ] }
    ]),
    N("Le combat continue sur les remparts. Des ordres criés, des impacts, la fumée de la poudre qui dérive dans la cour. Quelqu'un appelle le capitaine. Quelqu'un d'autre crie que le mur ouest tient encore."),
    SI(e => !d(e).ducMort, [
      SI(e => d(e).alexLuger, [N("Alexandra ramasse le Luger sur les pavés. Elle le glisse dans sa ceinture. Ses mains tremblent toujours.")]),
      SORT("duc_armure")
    ], [
      N("On emporte le corps du Duc dans la grande salle, sous une cape rouge. Alexandra marche à côté de la civière. Elle tient la main gantée de son père, et on n'arrive pas à lui faire lâcher."),
      SORT("duc_armure")
    ]),
    SORT("karl"),
    SI(e => d(e).ducMort, [ALLER("c7_veillee")], [ALLER("c7_nuit")])
  ]);

  // la branche où le Duc est mort : la veillée, avant la fin de la nuit
  LC.scene("c7_veillee", { acte: 29, lieu: "grande-salle", nomLieu: "La grande salle, le corps du Duc", tenue: "colonie", nuit: true, garde: "forte", presents: ["alexandra:larmes"] }, [
    N("Le corps du Duc est sur la grande table du conseil, celle des cartes. On a poussé les pions de bois sur le côté. Quelqu'un a fermé ses yeux. Quelqu'un d'autre a nettoyé son visage, mal ; il reste du sang séché dans la barbe."),
    ENTRE("duchesse", "triste"),
    N("La Duchesse est venue. Elle ne pleure pas. Elle se tient au pied de la table, droite, et elle regarde son mari comme on regarde une lettre qu'on ne veut pas lire."),
    SI(e => d(e).clovisParti === "aubin", [N("Clovis est à Saint-Aubin. Il ne sait pas. Quelqu'un devra aller le lui dire, sur un chemin gelé, avec un chat roux qui ne comprendra pas non plus.")], [
      ENTRE("clovis", "larmes"),
      N("Clovis est là. Il a huit ans. Il tient la main de sa mère, et il ne regarde pas la table."),
      SORT("clovis")
    ]),
    D("duchesse", "neutre", "Vous étiez là, mademoiselle Stein."),
    A("neutre", "J'étais là, madame."),
    D("duchesse", "neutre", "À cinq mètres, m'a dit un garde."),
    P("À cinq mètres. Les gardes comptent bien, eux aussi."),
    CHOIX([
      { t: "« J'ai tiré trop tard. Je ne me le pardonnerai pas. »", tag: "Mentir", effets: { soupcons: 6, rel: { duchesse: 1 } }, suite: [
        A("triste", "J'ai tiré trop tard, madame. Je ne me le pardonnerai pas."),
        D("duchesse", "neutre", "Non. Je ne pense pas que vous vous le pardonnerez. Je pense que vous n'aurez pas besoin de le faire.")
      ] },
      { t: "« J'étais là pour votre fille, madame. Pas pour lui. »", tag: "Vérité", effets: { soupcons: 10, alexandra: -2, rel: { duchesse: -3 }, traits: { lucidite: 1 } }, suite: [
        A("neutre", "J'étais là pour votre fille, madame. Pas pour lui."),
        N("La Duchesse la regarde longtemps. Alexandra, à genoux près de la table, n'a pas levé la tête. Elle a entendu."),
        D("duchesse", "colere", "Au moins, vous ne mentez pas. C'est ce qu'il y a de plus terrible chez vous.")
      ] },
      { t: "Ne rien répondre. S'agenouiller près d'Alexandra.", tag: "Se taire", effets: { soupcons: 4, alexandra: 2 }, suite: [
        N("Adelheid ne répond pas. Elle s'agenouille près d'Alexandra et pose une main sur son épaule. Alexandra ne la repousse pas. Elle ne se tourne pas vers elle non plus."),
        D("alexandra", "larmes", "Il n'a rien dit. Il a essayé. Il n'y avait pas de place.")
      ] }
    ]),
    SORT("duchesse"),
    N("Le capitaine entre, la torche à la main. Il s'arrête devant Alexandra. Puis, lentement, devant toute la salle, il pose un genou à terre."),
    V("Le capitaine", "Madame la duchesse. Le mur ouest tient. Quels sont vos ordres ?"),
    N("Alexandra lève la tête. Elle a quatorze ans. Elle a du sang de son père jusqu'aux coudes. Elle regarde la salle, les pions de bois, le corps. Puis sa préceptrice."),
    D("alexandra", "determination", "Doublez les rondes. Personne ne dort avant l'aube. Et faites porter de l'huile sur le mur ouest. Toute l'huile."),
    EFFETS({ drapeaux: { alexDuchesse: true } }),
    P("Elle n'a pas demandé conseil. Elle ne m'a pas regardée pour savoir. Elle m'a regardée pour que je voie."),
    ALLER("c7_nuit")
  ]);
})();
