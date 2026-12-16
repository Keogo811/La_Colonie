/* Chapitre XIII — acte 60 : le camp de la carrière de Hohlstein. La ration calculée, la récompense, l'évasion, « j'ai fait pire au Reich ». */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, C, roy, reyon, pays, reine, Reine, maj, ev, et } = LC.c13;

  LC.scene("c13r_camp", { acte: 60, titre: "Hohlstein", lieu: "camp-travail", nomLieu: "La carrière de Hohlstein, le 22 juin", tenue: "colonie", garde: "faible", presents: [] }, [
    N("La carrière de Hohlstein est à quatorze kilomètres au sud-ouest de Trières. Avant mars, elle avait un autre nom, celui d'un village qui n'existe plus. Les pionniers l'ont rebaptisée en avril, avec la clôture."),
    N("La Direktorin conduit elle-même. Adelheid est à côté d'elle, Alexandra derrière. La voiture d'escorte suit à cinquante mètres, pour la poussière."),
    ENTRE("eva", "neutre"), ENTRE("alexandra", "neutre"),
    ENTRE("commandant", "neutre"),
    N("Le commandant du camp les attend à la porte. Il a un brassard rouge, un registre sous le bras et les ongles noirs de quelqu'un qui écrit au crayon gras toute la journée."),
    D("commandant", "neutre", "Six mille quatre cent dix détenus ce matin, Frau Direktorin. Les hommes à la carrière, les femmes au tri et aux champs du plateau, les enfants de plus de dix ans au tri. Les petits restent avec leurs mères."),
    D("commandant", "neutre", "Soupe matin et soir, trois cents grammes de pain. Ration pleine pour les équipes de tête, demi-ration pour les dernières. Quatorze morts par jour en moyenne depuis l'ouverture. Trente et un le jour de la grêle."),
    N(e => "Il dit les chiffres comme on dit l'heure. Il ne cherche pas à savoir ce qu'en pense " + reine(e) + " qui se tient à côté."),
    D("eva", "neutre", e => "Vous trouvez ça dur, " + maj(e) + "."),
    N("Ce n'est pas une question. Alexandra ne répond pas."),
    D("eva", "neutre", "C'est dur exprès. Un camp où l'on vit bien, on s'y installe. On y fait des enfants, on y attend que ça passe. Celui-ci, on veut en sortir. Et il y a une sortie, une seule."),
    D("eva", "neutre", "En septembre, les cent meilleures équipes partiront pour les fermes collectives du plateau, avec leurs familles : une maison, un lopin, un salaire en bons. Tout le camp le sait. Ils se surveillent entre eux pour y aller. Je n'ai besoin que d'un garde pour cinquante."),
    N("À l'intérieur, la boue monte au-dessus des chevilles malgré le soleil : l'eau de la carrière ne s'écoule nulle part. Les femmes trient la pierre sur de longues tables à tréteaux, par taille, à mains nues. Les enfants portent des seaux d'eau entre les tables. Personne ne lève la tête quand la voiture passe."),
    N("Derrière la baraque quatre, les morts de la nuit attendent la charrette de cinq heures, sous une bâche trop courte. On voit les pieds. Il y en a neuf paires."),
    D("commandant", "neutre", "La pierre part pour la route du portail, Frau Direktorin. Quatre-vingts kilomètres d'ici l'hiver, comme prévu. Et pour celle d'Ostrelle, à partir d'août."),

    // la récompense
    N("Sur la place d'appel, une équipe attend en rang, une quarantaine de femmes. Devant elles, une seule, plus grande que les autres, quarante ans peut-être, les avant-bras couverts de poussière blanche jusqu'aux coudes."),
    ENTRE("berthe", "neutre"),
    D("commandant", "neutre", "Berthe, de Calden. Femme de boulanger. Chef d'équipe. Meilleure équipe du tri trois semaines de suite. Et c'est elle qui nous a signalé l'évasion de cette nuit."),
    D("eva", "neutre", e => maj(e) + ", vous lui remettrez sa récompense. Le brassard blanc, la carte de ration double, la plaque. C'est plus utile venant de vous que de moi. Elle verra qu'une souveraine d'ici sert la Colonie, et ça se saura dans les baraques avant ce soir."),
    N("Le commandant tend à Alexandra un brassard de toile blanche, une carte imprimée et une petite plaque de fer-blanc estampée d'un numéro. Alexandra les prend. Elle regarde Adelheid."),
    CHOIX([
      { t: "« Fais-le, et fais-le bien. Tout le camp regarde. »", tag: "Le faire bien", effets: { colonie: 2, traits: { discipline: 0.5 }, fn: et(ev(1), e => { C(e).berthe = "bien"; }) }, suite: [
        A("neutre", "Fais-le, et fais-le bien. Tout le camp regarde."),
        N("Alexandra s'avance. Elle passe le brassard au bras de Berthe, épingle la plaque, lui remet la carte, et dit la formule que le commandant lui a soufflée : « Au nom de la Colonie, pour le travail bien fait. » Elle a une voix nette. Elle ne sourit pas."),
        D("berthe", "neutre", "Merci, Madame."),
        N("Berthe retourne dans le rang. Les femmes de son équipe ne la regardent pas. Celles des autres équipes, si."),
        D("eva", "neutre", "Bien. Vous avez eu l'air de le penser. C'est tout ce qu'on vous demandait.")
      ] },
      { t: "La laisser faire comme elle l'entend.", tag: "À sa façon", effets: { alexandra: 1, fn: e => { C(e).berthe = "libre"; } }, suite: [
        A("neutre", "Fais comme tu veux."),
        SI(e => e.traits.empathie >= 12, [
          N("Alexandra s'avance, remet le brassard, la plaque et la carte. Puis elle demande à Berthe combien elle a d'enfants. Trois. Leurs noms. Leur âge. Où ils sont. Deux au tri, le petit à la baraque six, avec une voisine."),
          D("berthe", "neutre", "Madame est du sud ? Mon frère est charretier sur la route du sel. Il passe par Vermillon deux fois l'an. Il ne sait pas où je suis."),
          D("alexandra", "neutre", "Alors je le ferai chercher au péage du pont. Je lui dirai que vous êtes vivante."),
          N("Berthe regarde la Direktorin avant de répondre, et ne répond pas."),
          D("eva", "neutre", "Elle lui a demandé les noms de ses enfants, Stein. C'est inutile ici. Chez vous, ça ne l'est peut-être pas. Je note.")
        ], [
          N("Alexandra remet le brassard, la plaque et la carte, sans un mot. Elle ne trouve pas la formule. Le commandant la dit à sa place, assez fort pour la place d'appel, comme si c'était voulu."),
          D("eva", "neutre", "Il faudra qu'elle apprenne la formule, Stein. Les formules, c'est ce qui reste quand on ne sait plus quoi dire.")
        ])
      ] },
      { t: "Le faire à sa place.", tag: "À sa place", effets: { alexandra: 1, colonie: -1, fn: et(ev(-1), e => { C(e).berthe = "adel"; }) }, suite: [
        A("neutre", "Je m'en charge."),
        N("Adelheid prend le brassard des mains d'Alexandra et le passe au bras de Berthe. La plaque, la carte, la formule. Ça prend vingt secondes."),
        D("eva", "neutre", e => "Vous la protégez de quoi, Stein ? D'une boulangère ? " + Reine(e) + " a donné l'ordre de tirer sur des chevaliers en avril. Elle peut remettre un brassard en juin.")
      ] }
    ]),
    SORT("berthe"),

    // l'évasion
    N("L'évasion de cette nuit, ce sont trois garçons d'Ostrelle, de quatorze, quinze et seize ans. Ils avaient creusé sous la baraque neuf avec des cuillères pendant onze nuits. Berthe a entendu gratter. On les a pris dans le trou, le plus jeune encore à moitié dedans."),
    N("Ils sont assis par terre contre le mur du poste de garde, les mains attachées dans le dos. Le plus âgé a le nez cassé. Le plus jeune regarde ses pieds."),
    D("commandant", "neutre", "Le règlement prévoit la pendaison à l'appel du soir, devant tout le camp, Frau Direktorin. J'attends votre confirmation, puisque vous êtes là."),
    D("eva", "neutre", "Stein. Votre avis."),
    CHOIX([
      { t: "« Le règlement. À l'appel du soir, devant tout le camp. »", tag: "Le règlement", effets: { colonie: 2, alexandra: -1, traits: { discipline: 0.5 }, fn: et(ev(1), e => { C(e).evasion = "regle"; }) }, suite: [
        A("neutre", "Le règlement, Frau Direktorin. S'il ne s'applique pas le jour où vous êtes là, il ne s'appliquera plus."),
        D("eva", "neutre", "Oui."),
        N("Ils restent pour l'appel du soir. Six mille personnes en rangs dans la boue, face à une potence de chantier, trois poutres et des cordes de la carrière. On fait monter les garçons sur des caisses à munitions vides. On retire les caisses."),
        N("Les deux grands meurent vite. Le plus jeune est trop léger. Il met plusieurs minutes. Un garde finit par lui tirer sur les jambes, à deux mains, comme on tire une cloche. Personne dans les rangs ne fait un bruit."),
        SI(e => e.traits.discipline >= 12, [
          N("Alexandra regarde jusqu'au bout. Elle ne cligne presque pas des yeux.")
        ], [
          N("Alexandra regarde jusqu'à ce que le garde tire sur les jambes. Après, elle regarde la carrière, au-dessus, la falaise blanche, et elle n'en détourne plus les yeux.")
        ])
      ] },
      { t: "« Donnez-les-moi. Avec d'autres. J'ai une route à construire, et ils savent porter des pierres. »", tag: "Des bras", effets: { alexandra: 1, traits: { empathie: 0.5 }, fn: e => { C(e).evasion = "vermhen"; C(e).prisonniers = 600; } }, suite: [
        A("neutre", e => "Donnez-les-moi, Frau Direktorin. Avec d'autres. J'ai une route à faire de Vermillon " + (reyon(e) ? "jusqu'à Reyon" : "jusqu'à la route de Trières") + ", et ils savent porter des pierres."),
        D("eva", "neutre", "Vous me demandez des bras. C'est le seul argument que j'écoute, et vous le savez. Combien ?"),
        A("neutre", "Cinq cents."),
        D("eva", "neutre", "Six cents. Avec les familles : vous les nourrirez. Ces trois-là en font partie."),
        D("eva", "neutre", e => "S'il en manque un seul à l'appel de la Saint-Michel sans un certificat de décès signé par votre médecin, c'est " + reine(e) + " qui en répondra. Pas vous. Elle."),
        N("Le commandant raye trois numéros dans son registre, puis il demande combien de wagons. Il n'y a pas de wagons. Il note : à pied."),
        P("Six cents bouches de plus jusqu'à la moisson, et une route. Je viens de faire un marché, et elle vient d'en faire un meilleur.")
      ] },
      { t: e => "« Laissez décider " + reine(e) + ". C'est elle qui aura des camps à tenir, un jour. »", tag: "Elle décide", effets: { fn: e => { C(e).evasion = "alexandra"; } }, suite: [
        A("neutre", e => "Laissez décider " + reine(e) + ", Frau Direktorin. C'est elle qui aura des camps à tenir, un jour."),
        D("eva", "neutre", e => "Tiens. " + maj(e) + " ?"),
        SI(e => e.traits.discipline >= 15 && e.traits.empathie < 15, [
          D("alexandra", "neutre", "Le règlement."),
          N("Elle l'a dit sans regarder Adelheid d'abord. La Direktorin l'a remarqué : elle hoche la tête, une seule fois."),
          N("Le soir, à l'appel, les trois garçons sont pendus sur une potence de chantier. Le plus jeune met plusieurs minutes à mourir. Alexandra reste jusqu'au bout, debout à côté de la Direktorin, les mains dans le dos."),
          EFFETS({ colonie: 3, alexandra: -1, traits: { discipline: 0.5 }, fn: ev(2) })
        ], [
          SI(e => e.traits.empathie >= 15, [
            D("alexandra", "neutre", "Le plus jeune a quatorze ans. Donnez-le-moi. Les deux autres, faites ce que dit le règlement."),
            D("eva", "neutre", "Pourquoi le plus jeune ?"),
            D("alexandra", "neutre", e => "Parce qu'il a suivi les autres. Et parce qu'à " + (reyon(e) ? "Reyon" : "Vermillon") + " on saura que je l'ai demandé à la Direktorin Achenhaus, et que je l'ai obtenu."),
            D("eva", "neutre", "Vous l'avez obtenu. Prenez-le."),
            N("Le soir, à l'appel, il n'y a que deux cordes. Le plus jeune regarde depuis le marchepied de la voiture, une couverture sur les épaules, parce que la Direktorin a exigé qu'il regarde."),
            EFFETS({ alexandra: 2, traits: { empathie: 0.5 }, fn: et(ev(1), e => { C(e).garcon = true; }) })
          ], [
            N("Alexandra ouvre la bouche. Elle regarde les trois garçons, le commandant, Adelheid, la Direktorin. Les secondes passent."),
            D("eva", "neutre", e => "Le règlement, commandant. Merci, " + maj(e) + ". Vous avez réfléchi, c'est déjà quelque chose."),
            N("Le soir, les trois garçons sont pendus à l'appel. Alexandra n'a pas eu à le décider. Elle y assiste quand même."),
            EFFETS({ alexandra: -1, fn: ev(-1) })
          ])
        ])
      ] }
    ]),
    SORT("commandant"),

    LIEU("route-controle"),
    N("Sur la route du retour, il fait presque nuit. La Direktorin conduit vite et bien, avec une main. Pendant dix kilomètres, personne ne parle."),
    SI(e => e.traits.empathie >= 10, [
      D("alexandra", "neutre", "Les enfants aussi, Frau Direktorin ?")
    ], [
      A("neutre", "Les enfants, Frau Direktorin. Ils resteront là aussi ?")
    ]),
    D("eva", "neutre", "Les enfants aussi. Dans dix ans, les enfants de Calden auront vingt ans, et ils se souviendront de qui a brûlé leur village. À Hohlstein, ils apprennent à tailler la pierre et à obéir. Dans les fermes, ils apprendront l'allemand. Leurs enfants à eux seront des nôtres. C'est ce qu'on peut faire de mieux pour eux, et pour nous."),
    D("eva", "neutre", "Vous trouvez ça dur. J'ai fait pire, au Reich. On ne m'a pas confié la Gestapo pour ma douceur."),
    N("Elle le dit sans se retourner, sur le ton qu'on prend pour parler d'un ancien poste, d'une ville où l'on a habité. Puis elle allume les phares."),
    SORT("eva"), SORT("alexandra"),
    ALLER("c13r_usine")
  ]);
})();
