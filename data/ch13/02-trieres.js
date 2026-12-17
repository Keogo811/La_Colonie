/* Chapitre XIII — actes 58 et 59 : Trières en fête, la ville basse (la poche), le défilé du solstice, les trophées, les collaborateurs. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, B, C, roy, reine, Reine, maj, ev, et, lichtLa } = LC.c13;

  LC.scene("c13r_ville", { acte: 59, titre: "Trières", lieu: "trieres-ville", nomLieu: "Trières, le 20 juin au soir", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Ils entrent dans Trières le 20, vers sept heures du soir. Il y a des drapeaux à toutes les fenêtres, même à celles qui n'ont plus de vitres. Sur la façade de la poste, quelqu'un a peint en lettres d'un mètre : 90 000 — 0."),
    N("Les rues sont pleines. Des soldats en permission, des ouvriers de la raffinerie, des secrétaires du Gouvernement avec des fleurs de la plaine dans les cheveux, des bleuets et des coquelicots. Les brasseries ont sorti leurs tables jusqu'au milieu de la chaussée. On chante dans trois endroits à la fois, pas la même chanson."),
    ENTRE("alexandra", "neutre"),
    N("À la terrasse de la brasserie Zum Tor, un artilleur raconte, debout sur une chaise :"),
    V("Un artilleur", "Je les ai vus venir, moi, depuis le puits douze ! Des chevaux jusqu'à l'horizon, des bannières comme dans les livres d'images ! Et maintenant, des chevaux, il n'en reste pas un. Ils les ont mangés eux-mêmes, dans la ville basse. Ils nous ont épargné le travail !"),
    N("On rit. Quelqu'un lui tend une chope, il la boit d'un trait, la tend de nouveau."),
    V("Une infirmière", "La Direktorin est passée au dispensaire le troisième jour. Elle connaissait le nom de mon mari. Elle savait qu'il était au puits sept. Elle m'a dit qu'il reviendrait. Il est revenu."),
    N("Sur les marches du Gouvernement, un commissaire parle à quelques centaines de personnes, sans haut-parleur. Il a une voix faite pour ça."),
    D("commissaire", "neutre", "Ils nous appelaient les étrangers ! Ils disaient que la plaine leur appartenait parce que leurs ancêtres y faisaient paître des moutons ! La plaine appartient à ceux qui la tiennent. Nous l'avons tenue."),
    D("commissaire", "neutre", "Quatre-vingt-dix mille ! Avec des échelles et des catapultes ! Contre l'acier, contre la science, contre la discipline allemande ! Ce n'était pas une guerre, camarades. C'était une leçon. Et ceux qui ne l'ont pas apprise apprennent maintenant, à la carrière, à tailler la pierre de nos routes !"),
    D("commissaire", "neutre", "Le sang d'un seul des nôtres vaut tout le leur. Il y a trois cent quatre-vingt-quatre croix au cimetière du nord. Pour chacune d'elles, il y a deux cents des leurs dans la plaine. Ce compte-là, c'est la Direktorin qui l'a fait !"),
    N("La foule reprend le nom. D'abord quelques voix, puis toutes, en frappant des pieds sur les pavés à chaque syllabe."),
    V("La foule", "Ach-en-haus ! Ach-en-haus ! Ach-en-haus !"),
    N("Ça dure longtemps. Une fenêtre s'ouvre au troisième étage du Gouvernement, quelqu'un regarde, la referme. La foule crie plus fort, au cas où ce serait elle."),
    SI(e => e.traits.empathie >= 12, [
      N("Alexandra s'est arrêtée au mot « pierre ». Elle a la mâchoire serrée et elle regarde le commissaire comme on regarde un chien qui n'est pas attaché.")
    ], [
      N("Alexandra regarde la foule plus que le commissaire. Elle compte les rangs, peut-être, ou elle regarde comment on fait crier autant de gens en même temps.")
    ]),
    P("Trois cent quatre-vingt-quatre. À Vermillon, j'ai écrit les noms de mes morts un par un. Ici, on écrit le chiffre sur les murs."),
    ENTRE("brandt", "neutre"),
    N("Le major Brandt les attend au coin de la rue du Portail. Celui du parc des blindés, qui avait fait le calcul pour Karl, le dernier matin. Il a encore la main gauche raide, et une décoration de plus depuis l'hiver. Il salue Adelheid, puis Alexandra, plus bas, en claquant les talons."),
    D("brandt", "neutre", "Stein. La Direktorin veut que vous voyiez la ville basse avant demain. Elle a dit : « Avant qu'ils la nettoient pour les photographes. » J'ai une voiture."),
    LIEU("trieres-guerre"),
    N("La ville basse, c'était les entrepôts, la gare des citernes, les ateliers de la raffinerie et trois rues d'ouvriers. On l'a vidée en avril. Aujourd'hui, il n'en reste que les façades, et derrière les façades, rien."),
    N("Les pionniers ont déblayé la chaussée, pas le reste. On a passé de la chaux sur les murs noirs, par plaques. Ça ne cache rien, mais ça empêche l'odeur de sortir des caves. Pas tout à fait."),
    D("brandt", "neutre", "Le quarante-quatrième jour, la Direktorin a retiré deux compagnies du puits sept. En plein jour, en musique. Elle voulait qu'ils le voient."),
    D("brandt", "neutre", "La nuit d'avant, les pionniers avaient posé quatre mille mines de part et d'autre de la brèche. Ça faisait un couloir de trois cents mètres de large, qui ne menait qu'à un endroit : ici."),
    D("brandt", "neutre", "Ils sont entrés le quarante-cinquième jour au matin. Vingt-six mille en deux jours. Leurs rois sont restés au camp de la Plaine-Haute, avec le pain, les chevaux de rechange et leurs cuisiniers. Le quarante-septième jour, on a refermé le couloir derrière eux. Des mines, et les mitrailleuses du puits six et du puits huit."),
    D("brandt", "rire", "Ils ne comprenaient pas la ville, Stein. Ils cherchaient des remparts. Il n'y en avait pas. Ils prenaient une rue, elle donnait sur une autre rue. Ils ouvraient une porte, c'était une cave. Ils ont mis le feu à la gare des citernes pour s'éclairer, et ils ont brûlé avec."),
    D("brandt", "neutre", "Nos tireurs étaient sur le château d'eau, là, et dans les cheminées de la raffinerie. Ils tiraient d'abord sur ceux qui avaient des plumes et des chevaux. Au bout de trois jours, il n'y avait plus personne avec des plumes."),
    D("brandt", "neutre", "Les caves, on les a faites au lance-flammes. On ne descendait pas. On ouvrait le soupirail, et on envoyait. Douze secondes par soupirail, c'était la consigne."),
    D("brandt", "neutre", "Pendant ce temps, les chars sont sortis par le nord. Seize. Au camp de la Plaine-Haute, il n'y avait plus que des valets. Deux rois ont été pris dans leur lit, un troisième dans la rivière. Puis les chars ont continué. Calden, Ostrelle, la moitié de Valdris. Trois semaines. Leur armée était ici. Chez eux, il n'y avait plus personne pour défendre quoi que ce soit."),
    D("brandt", "neutre", "La poche a tenu cinq semaines. Ils ont mangé les chevaux, puis le cuir des selles. Ce qu'ils ont mangé la dernière semaine, on l'a trouvé dans les caves de la rue des Tonneliers, et on ne le met pas dans les communiqués."),
    D("brandt", "neutre", "Le 13, on a annoncé au haut-parleur, dans leur langue, que ceux qui sortiraient sans armes avant midi seraient nourris. Huit mille sept cents sont sortis. Ils ont été nourris. Les autres ont été nettoyés le 14 au matin."),
    SI(e => e.traits.lucidite >= 10, [
      D("alexandra", "neutre", "Si vous pouviez les tenir devant les puits, pourquoi les avoir laissés entrer ?"),
      D("brandt", "neutre", e => "Devant les puits, ils seraient repartis chez eux, " + maj(e) + ". Il fallait qu'ils ne repartent pas."),
      N("Alexandra ne pose pas d'autre question. Elle regarde la rue, puis le château d'eau, puis encore la rue, comme si elle refaisait le chemin dans sa tête.")
    ], [
      D("alexandra", "neutre", "Combien des vôtres ?"),
      D("brandt", "neutre", "Quarante-deux dans la ville basse. Trois cent quatre-vingt-quatre en tout, depuis mars.")
    ]),
    D("brandt", "neutre", "La Direktorin m'a demandé de vous montrer une chose en particulier. La cave du 9, rue des Tonneliers. On ne l'a pas encore vidée."),
    CHOIX([
      { t: "Descendre, toutes les deux. Si elle veut qu'on la voie, on la voit.", tag: "Descendre", effets: { colonie: 1, traits: { discipline: 0.5 }, fn: et(ev(1), e => { C(e).cave = "deux"; }) }, suite: [
        N("L'escalier fait onze marches. En bas, la lampe de Brandt éclaire une pièce basse où le feu est passé partout, jusqu'au plafond. Il y a une trentaine de corps, ou ce qui reste d'eux, recroquevillés comme le font les corps brûlés, les poings levés devant la figure."),
        N("Contre le mur du fond, il y a un tas plus petit, à part, qui n'a pas brûlé. Les os sont propres. Ils ont été coupés au couteau, et quelqu'un les a rangés."),
        SI(e => e.traits.discipline >= 12, [
          N("Alexandra regarde tout, du premier au dernier. Elle ne met pas sa main devant sa bouche. En remontant, elle compte les marches à voix basse.")
        ], [
          N("Alexandra se retourne vers l'escalier avant la fin. En haut, elle vomit contre le mur, longtemps, et s'essuie la bouche avec sa manche. Brandt regarde ailleurs, poliment.")
        ]),
        D("brandt", "neutre", "La Direktorin voulait que vous sachiez à quoi ils en étaient arrivés. Pour que personne, plus tard, ne vienne vous dire qu'on aurait pu les nourrir.")
      ] },
      { t: "Descendre seule. Alexandra reste en haut.", tag: "Seule", effets: { alexandra: 2, fn: et(ev(-1), e => { C(e).cave = "seule"; }) }, suite: [
        A("neutre", "Tu restes ici."),
        D("alexandra", "neutre", e => "Pourquoi ? J'ai vu le pré, " + appel(e) + ". J'ai vu la poterne."),
        A("neutre", "Tu restes ici."),
        N("En bas, il y a une trentaine de corps brûlés, recroquevillés, les poings devant la figure. Contre le mur du fond, il y a aussi des os propres, coupés au couteau et rangés en tas. Adelheid reste une minute, pour pouvoir dire qu'elle est restée une minute."),
        D("brandt", "neutre", e => "Je le dirai à la Direktorin, que " + reine(e) + " est restée en haut. Elle me le demandera."),
        A("neutre", "Dites-le-lui.")
      ] },
      { t: "Refuser. On a vu assez de caves à Vermillon.", tag: "Refuser", effets: { fn: et(ev(-1), e => { C(e).cave = "non"; }) }, suite: [
        A("neutre", "Non, Major. On a eu nos caves, à Vermillon. On sait ce qu'il y a dedans."),
        D("brandt", "neutre", "Comme vous voudrez. Elle m'a dit que vous diriez peut-être ça."),
        N("Il remonte dans la voiture sans attendre de réponse. Sur le chemin du retour, il siffle la marche de la deuxième division, juste, et entièrement.")
      ] }
    ]),
    SORT("brandt"), SORT("alexandra"),
    ALLER("c13r_defile")
  ]);

  LC.scene("c13r_defile", { acte: 59, titre: "Le Défilé", lieu: "trieres-defile", nomLieu: "La grande rue de Trières, le 21 juin", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le 21, à dix heures, la tribune est dressée devant le Gouvernement : des planches neuves, du drap rouge, trois rangs de chaises. La Direktorin est au premier rang, au milieu, debout. Elle ne s'est pas assise de la matinée. Les quatre commissaires sont à sa droite, les officiers derrière."),
    N(e => "Adelheid et Alexandra sont au deuxième rang, à gauche, derrière le commissaire au ravitaillement. " + (roy(e) ? "La couronne d'Alexandra est la seule de la tribune. On la regarde plus que le défilé, au début." : "Alexandra porte sa tenue de guerre et l'écharpe vermillon. On lui a donné une chaise. Elle ne s'en sert pas.")),
    ENTRE("eva", "neutre"),
    N("Les bataillons de la ligne des puits passent d'abord, au pas, en tenue de campagne, sans avoir lavé la boue des bandes molletières. C'est voulu. La foule leur lance des bleuets. Les hommes marchent dessus."),
    N("Puis viennent les chars. Seize, dans un bruit qui fait vibrer les vitres jusqu'au troisième étage. Sur la tourelle du premier, quelqu'un a peint un chiffre à la chaux : 90 000."),
    N(e => "La colonne du sud passe après les chars. Les pionniers, la section mobile, " + (lichtLa(e) ? "l'équipage du char de Vermillon, à pied, Licht au premier rang, raide comme un piquet, " : "l'équipage du char de Vermillon, à pied, ") + (d(e).haasMort ? "" : "le Feldwebel Haas en serre-file, ") + "et Karl devant, qui salue la tribune sans tourner la tête plus qu'il ne faut. Le speaker annonce : « La colonne de Vermillon, qui a battu Germie ! » On les applaudit autant que les autres. Peut-être un peu moins."),
    SI(lichtLa, [P("Il cherche la tribune des yeux, une seconde, et ce n'est pas moi qu'il cherche.")]),
    N("Ensuite, les trophées."),
    N("Le premier char de ce groupe tire une chaîne. Au bout, un homme d'une soixantaine d'années en chemise, pieds nus, avec une pancarte au cou : KALDEN. Sa couronne pend au canon du char par une ficelle. Elle se balance à chaque cahot."),
    ENTRE("roiCalden", "neutre"),
    N("Le roi de Calden marche droit. Un garçon d'une douzaine d'années, au bord du trottoir, lui lance un pavé arraché à la chaussée. Il le prend au-dessus de l'œil. Il saigne sur sa chemise, et il continue à marcher droit, ce qui rend la foule furieuse."),
    N("Derrière lui viennent le prince de Valdris, l'évêque d'Ostrelle sans sa mitre, quatre ducs, onze comtes, et deux cents chevaliers en chemise et en chausses, une pancarte au cou avec leur nom écrit en allemand, souvent mal. On leur crache dessus. On leur jette des épluchures, des cailloux, une chope vide."),
    V("Le speaker", "Le roi de Calden partira pour Berlin à l'ouverture d'octobre, où il défilera devant le Leader. Le prince de Valdris sera remis à Ferrand de Germie, en gage d'amitié. Douze chevaliers de Calden, avec leurs armures, seront offerts à l'empereur de Romen !"),
    N("La foule rit à « en gage d'amitié ». Elle ne rit pas à « l'empereur de Romen ». Elle applaudit, après un temps."),
    N(e => "Devant la tribune, le roi de Calden lève la tête. Il ne regarde pas la Direktorin. Il regarde " + (roy(e) ? "la seule autre personne de la tribune qui porte une couronne" : "la seule autre personne de la tribune qui soit née, comme lui, pour gouverner ceux d'ici") + ". Il ne dit rien. Il passe."),
    SORT("roiCalden"),
    N("La Direktorin se penche vers Adelheid, sans quitter la rue des yeux."),
    D("eva", "neutre", e => "Votre " + (roy(e) ? "reine" : "duchesse") + " regarde le roi de Calden, Stein. À quoi pense-t-elle ?"),
    CHOIX([
      { t: "« Qu'elle pourrait être à sa place. »", tag: "La vérité", effets: { colonie: 2, traits: { lucidite: 0.5 }, fn: ev(1) }, suite: [
        A("neutre", "Qu'elle pourrait être à sa place, Frau Direktorin. Avec une pancarte où l'on aurait mal écrit Vermillon."),
        D("eva", "neutre", "Bien. Elle le pense, et vous le savez. C'est la seule chose utile qu'un roi puisse penser en regardant un autre roi. Les autres pensées sont décoratives.")
      ] },
      { t: "« Qu'il a perdu, et qu'elle a gagné. »", tag: "La victoire", effets: { colonie: -1, fn: ev(-1) }, suite: [
        A("neutre", "Qu'il a perdu, Frau Direktorin. Et qu'elle a gagné."),
        D("eva", "neutre", "Non. Regardez ses mains, Stein."),
        N("Alexandra a les deux mains serrées l'une sur l'autre, si fort que ses jointures sont blanches."),
        D("eva", "neutre", "Elle ne pense pas qu'elle a gagné. Vous non plus, d'ailleurs. Vous m'avez répondu ce que vous auriez répondu à un journaliste.")
      ] },
      { t: "« Je ne lis pas dans ses pensées, Frau Direktorin. »", tag: "Esquiver", effets: { colonie: -1, fn: ev(-1) }, suite: [
        A("neutre", "Je ne lis pas dans ses pensées, Frau Direktorin."),
        D("eva", "neutre", "Si. C'est votre métier depuis sept ans. Ou alors on vous a payée sept ans pour rien. Je préfère la première hypothèse. Faites-moi le plaisir de ne pas me forcer à choisir.")
      ] }
    ]),
    N("Après les trophées, on fait monter sur les marches de la tribune ceux qu'on appelle, dans les journaux de Trières, les « amis de la Colonie ». Il y en a trente-huit : des baillis, des marchands, un comte de Lessé qui a ouvert son château aux chars, un braconnier qui les a guidés jusqu'au camp de la Plaine-Haute par les bois."),
    N("La Direktorin leur remet un par un un acte de propriété, une bourse et la médaille du Mérite colonial, en fer, sur un ruban rouge. Le comte de Lessé reçoit trois villages d'Ostrelle, avec leurs terres. Le braconnier reçoit une ferme, un fusil et un permis de chasse sur tout le plateau. Il pleure. On le photographie en train de pleurer."),
    SI(e => B(e).collabo === "maire" || B(e).collabo === true, [
      N("Le trente-huitième est Thibaut Gros, le meunier de Saint-Lié. Adelheid ne savait pas qu'il avait été invité. Il reçoit un moulin sur la rivière d'Ostrelle, en plus du sien. Il cherche Adelheid du regard, la trouve, et fait un petit signe de tête, comme entre associés."),
      P("Elle savait pour le meunier. Elle a fait venir quelqu'un de mon secteur sans me le dire, pour que je le voie monter les marches.")
    ]),
    P("Trente-huit. Les coalisés étaient quatre-vingt-dix mille. On peut se montrer généreux avec trente-huit personnes. Tout le monde, en bas, a vu ce que coûte l'autre choix, et ce que rapporte celui-là."),
    N("La Direktorin parle en dernier. Elle ne monte pas au pupitre. Elle s'avance au bord de la tribune et parle sans micro. On ne l'entend pas au-delà des dix premiers rangs. Le speaker répète ses phrases dans le haut-parleur, avec un temps de retard."),
    D("eva", "neutre", "Soldats. Je ne vous remercie pas. Vous avez fait votre devoir, et le Reich vous le rendra. Ceux qui sont au cimetière du nord aussi. Je connais leurs noms. Le Reich les connaîtra."),
    D("eva", "neutre", "Ce que vous avez tenu, personne ne le reprendra. Ce que vous avez pris, vous le garderez. Heil Io."),
    N("C'est tout. Elle recule d'un pas. La foule attend la suite, comprend qu'il n'y en a pas, et se met à crier son nom. Ça dure quatre minutes. Adelheid le sait parce que la Direktorin regarde sa montre au début, puis à la fin."),
    V("La foule", "Ach-en-haus ! Ach-en-haus ! Heil Io ! Ach-en-haus !"),
    SORT("eva"),
    ALLER("c13r_examen")
  ]);
})();
