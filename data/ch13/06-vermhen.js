/* Chapitre XIII — seconde partie, actes 62 et 63 : le conseil de juillet (les réfugiés d'Ostrelle, la récompense des fidèles),
   puis la route et le pont du moulin (qui fait le travail, et ce que ça coûte). */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, ev, va, et, lichtLa, lieANous, lie, cour } = LC.c13;
  const capitaine = e => !d(e).capitaineMort;

  LC.scene("c13v_conseil", { acte: 62, titre: "La Vitrine", lieu: "salle-conseil", nomLieu: "Vermillon, la salle du conseil, le 6 juillet", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N(e => "Ils sont de retour le 26 juin. La moisson a commencé sans eux dans la vallée. Le 6 juillet, Alexandra réunit le conseil. C'est la première fois qu'elle le réunit depuis " + (roy(e) ? "le couronnement" : "la paix") + ", et la première fois qu'elle s'assoit au bout de la table sans qu'on le lui dise."),
    ENTRE("alexandra", "neutre"),
    N(e => "Autour de la table : Adelheid, à sa droite ; Karl, pour la garnison ; " + (capitaine(e) ? "le capitaine, pour la levée ; " : "") + "le trésorier ; " + (reyon(e) ? "deux seigneurs de Reyon, dont le sire de Brécy, qui a fait le voyage avec un manteau neuf ; " : "trois barons, dont le sire de Brécy, qui a un manteau neuf ; ") + "et, au bout, " + (lieANous(e) ? "le curé de Saint-Lié" : "le chapelain du château") + ", qui tient la plume parce qu'il est le seul à écrire assez vite."),
    ENTRE("karl", "neutre"),
    D("alexandra", "neutre", e => e.traits.lucidite >= 12
      ? "La Direktorin nous laisse jusqu'à la Saint-Michel. Elle veut que " + pays(e) + " soit le pays où l'on veut vivre quand on a perdu une guerre contre la Colonie. Qu'on y vienne de Germie, d'Ostrelle, d'ailleurs. Parce que dans deux ans, il faudra choisir entre Romen et nous, et qu'elle veut que ce soit vite choisi."
      : "La Direktorin nous laisse jusqu'à la Saint-Michel. Elle veut des routes, du grain, de l'ordre et des écoles. Elle veut qu'on nous envie. Je ne sais pas encore comment on fait pour être envié. On va le trouver."),
    ENTRE("tresorier", "neutre"),
    D("tresorier", "neutre", e => {
      const p = B(e).paix;
      const argent = { indemnite: "Les trente mille écus de Germie sont arrivés à moitié, la moitié en grain. ", vallee: "Les trente mille écus de Germie sont arrivés à moitié, la moitié en grain, et les six villages de la vallée haute ont payé leur taille. ", rachat: "Les cinquante mille écus du rachat de Varenne sont au château, dans la tour, comptés deux fois. ", varenne: "La foire de Varenne a rapporté huit cents écus en juin. ", reyon: "Reyon a payé sa première taille au château, en retard et en grognant. " }[p] || "";
      return argent + "Trières nous paie le pétrole en bons de la Colonie, quatre mille par mois. Les bons, on peut les dépenser à Trières, et nulle part ailleurs. Il faudra choisir ce qu'on achète.";
    }),
    N("Le premier point, c'est Ostrelle."),
    D("karl", "neutre", e => "Depuis la fin de juin, ils passent la frontière par les bois. Ceux que les chars n'ont pas pris en mai. Deux mille trois cents, d'après mes patrouilles, peut-être plus. Ils campent " + (reyon(e) ? "dans la forêt au nord de Reyon" : "dans la forêt de la Sorne") + ". Ils mangent ce qu'ils trouvent, et ils commencent à trouver les poules des villages."),
    D("karl", "neutre", "L'ordre de la Direction est clair, Stein. Les sujets de la Coalition vont à Hohlstein. Femmes et enfants compris. J'ai les camions."),
    SI(e => e.traits.empathie >= 12, [
      N("Alexandra a posé son crayon. Elle regarde Karl, puis Adelheid. Elle ne dit pas ce qu'elle veut. Elle attend de voir si Adelheid le sait.")
    ], [
      N("Alexandra prend des notes. Elle a écrit 2 300 et l'a souligné deux fois.")
    ]),
    CHOIX([
      { t: "« Les livrer à la Colonie, comme l'ordre le demande. »", tag: "Hohlstein", effets: { colonie: 3, alexandra: -2, fn: et(ev(2), va("attrait", -2), va("ordre", 1), e => { C(e).ostrelle = "livres"; }) }, suite: [
        A("neutre", "L'ordre est clair. Karl, prenez les camions. Pas de violence inutile : qu'ils montent, c'est tout."),
        D("karl", "neutre", "Ils montent toujours, à la fin."),
        N("Les camions partent le 9. Il en revient onze le 14, vides. La forêt de la Sorne est calme. À la foire de Varenne, la semaine suivante, on ne parle que de ça, et à voix basse."),
        SI(e => e.traits.empathie >= 12, [
          D("alexandra", "neutre", e => "Une femme d'Ostrelle m'a demandé de dire qu'on n'avait rien fait, sur la route. Je n'ai rien dit. Maintenant, c'est " + pays(e) + " qui ne dit rien."),
          N("Elle ne le dit qu'une fois, et pas devant le conseil.")
        ])
      ] },
      { t: e => "« Les installer sur les terres des traîtres, comme tenanciers " + (roy(e) ? "de la couronne" : "du domaine") + ". »", tag: "Les installer", effets: { colonie: -3, alexandra: 2, traits: { empathie: 0.5 }, fn: et(ev(-2), va("attrait", 3), va("prod", 1), e => { C(e).ostrelle = "installes"; }) }, suite: [
        A("neutre", e => "Il y a les terres de Sorel, " + (reyon(e) ? "celles des trois seigneurs de Reyon qui ont suivi Ferrand, " : "") + "et des fermes vides partout depuis avril. On les installe dessus, comme tenanciers " + (roy(e) ? "de la couronne" : "du domaine") + ". Ils paieront la dîme à " + reine(e) + ", et pas à un baron."),
        D("karl", "colereFroide", "Vous volez deux mille trois cents bras à la Direktorin, Stein. Elle les a déjà comptés. Je les ai comptés pour elle."),
        A("neutre", "Elle m'a demandé une vitrine. Deux mille trois cents personnes qui fuient la Coalition et qu'on installe au lieu de les mettre derrière des barbelés, ça se voit de loin."),
        D("karl", "neutre", "Ça se verra de Trières aussi. Je l'écrirai dans mon rapport, puisque vous ne le ferez pas."),
        N("Le sire de Brécy fait remarquer que les terres de Sorel étaient promises à son neveu. Personne ne lui répond.")
      ] },
      { t: "« Les mettre au travail sur la route, avec une terre promise dans deux ans. »", tag: "La route", effets: { fn: et(va("attrait", 1), va("prod", 2), e => { C(e).ostrelle = "route"; }) }, suite: [
        A("neutre", "On les garde. Ils travaillent à la route, nourris, sous la garde de la levée. Dans deux ans, ceux qui auront travaillé auront une terre. Ceux qui se seront enfuis, Hohlstein."),
        D("karl", "neutre", "Hohlstein avec un délai. La Direktorin aimera la formule. Elle aimera moins le délai."),
        D("alexandra", "neutre", "Deux ans, c'est le temps qu'elle nous donne avant Romen. C'est voulu."),
        N(e => (lieANous(e) ? "Le curé" : "Le chapelain") + " écrit. Il écrit « deux ans » en toutes lettres, et il souligne.")
      ] }
    ]),
    N("Le deuxième point, ce sont les fidèles : les barons et les seigneurs qui ont tenu en avril, ceux qui ont envoyé leurs hommes au pré, les bourgeois qui ont prêté de l'argent. Ils attendent quelque chose. Certains l'ont écrit."),
    CHOIX([
      { t: e => "« Les nommer baillis " + (roy(e) ? "de la couronne" : "du duché") + ", payés en argent, avec un greffier de la Colonie à côté de chacun. »", tag: "Les baillis", effets: { colonie: 2, traits: { lucidite: 0.5 }, fn: et(ev(1), va("attrait", 2), va("ordre", 1), e => { C(e).fideles = "baillis"; }) }, suite: [
        A("neutre", e => "Douze bailliages. Chacun avec un bailli d'ici, payé en argent par " + reine(e) + ", tous les trimestres, et un greffier de la Colonie qui tient les registres en deux langues. Le bailli juge, lève la taille et répond des routes. Le greffier compte."),
        D("tresorier", "neutre", "Payés. En argent. Tous les trimestres. Pour faire ce qu'ils faisaient déjà pour rien ?"),
        A("neutre", e => "Ils le faisaient pour eux. Maintenant, ils le feront pour " + cour(e) + ", et ils sauront que " + cour(e) + " paie à l'heure. En Germie, un baron se paie sur ses paysans. Ici, il sera payé par " + reine(e) + ". Les barons de Germie l'apprendront avant Noël."),
        D("karl", "rireMoqueur", "Des fonctionnaires. Vous fabriquez des fonctionnaires médiévaux, Stein. À Berlin, ils vont adorer.")
      ] },
      { t: "« Leur donner des terres et des titres, comme on l'a toujours fait. »", tag: "Terres et titres", effets: { fn: et(va("attrait", 1), va("ordre", 1), e => { C(e).fideles = "terres"; }) }, suite: [
        A("neutre", "Des terres, des titres, des droits de chasse. Ce qu'ils comprennent. Ce que leurs pères auraient voulu."),
        N("Le conseil approuve. Le sire de Brécy approuve le plus fort. On passe trois séances à répartir les terres, et deux barons ne se parlent plus à la fin de la troisième."),
        D("alexandra", "neutre", "C'est ce qu'aurait fait mon père. C'est ce qu'aurait fait Ferrand aussi.")
      ] },
      { t: "« Rien de plus que ce qu'ils ont. Ils ont fait leur devoir. »", tag: "Leur devoir", effets: { colonie: 1, fn: et(va("attrait", -2), e => { C(e).fideles = "rien"; }) }, suite: [
        A("neutre", "Ils ont gardé leurs terres, leurs têtes et leurs fils. C'est déjà plus que Calden. Ils ont fait leur devoir. On ne paie pas le devoir."),
        N("Le conseil ne dit rien. Le sire de Brécy, qui avait déjà ouvert la bouche, la referme, et il sourit, un peu."),
        SI(e => e.traits.lucidite >= 12, [
          D("alexandra", "neutre", e => "À Trières, la Direktorin a donné trois villages au comte de Lessé, " + appel(e) + ". Devant six mille personnes. Elle ne l'a pas fait parce qu'elle l'aimait.")
        ])
      ] }
    ]),
    SI(e => C(e).brecy, [
      P("Brécy. Il a voté, il a souri, il a pris des notes. Je sais à qui elles iront. Lui ne sait pas que je le sais.")
    ]),
    SORT("tresorier"), SORT("karl"), SORT("alexandra"),
    ALLER("c13v_route")
  ]);

  LC.scene("c13v_route", { acte: 63, titre: "Le Pont du Moulin", lieu: "chantier-route", nomLieu: "La vallée de la Sorne, juillet", tenue: "colonie", garde: "faible", presents: [] }, [
    N(e => "La route doit aller de Vermillon " + (reyon(e) ? "à Reyon par Saint-Lié" : "à la route de Trières par " + lie(e)) + ", trente-huit kilomètres, et passer la Sorne au moulin, " + (d(e).prepGenie === "gue" ? "là où les pionniers ont fait sauter le pont à la fin de mars" : "où le vieux pont de bois ne porte pas plus qu'une charrette de foin") + ". Une chaussée empierrée de cinq mètres de large, qui tienne en hiver et qui porte un char."),
    N("L'ingénieur de la Colonie au gisement a fait le tracé en trois jours. Il a mis des piquets rouges tous les cinquante mètres. Les paysans les arrachent la nuit pour faire des tuteurs à leurs haricots. On les remet le matin."),
    SI(e => C(e).ostrelle === "route", [
      N("Les gens d'Ostrelle sont déjà sur le chantier depuis le 12. Ils travaillent bien, et vite. Ils ont compris le marché.")
    ]),
    N("Pour le reste, il faut des bras."),
    CHOIX([
      { t: "Les six cents de Hohlstein, que la Direktorin a donnés.", tag: "Les prisonniers", si: e => C(e).prisonniers > 0, effets: { colonie: 1, fn: et(va("prod", 2), va("attrait", -1), e => { C(e).main = "prisonniers"; }) }, suite: [
        N(e => "Les six cents sont arrivés le 6, à pied, avec leurs enfants. On les loge dans une grange de " + lie(e) + " et sous des toiles. Ils taillent la pierre de la colline du moulin, la portent, la cassent. Ils savent faire : ils l'ont appris à Hohlstein."),
        N(e => "Le chantier avance d'un kilomètre tous les quatre jours. L'ingénieur dit qu'il n'a jamais vu ça, même en Allemagne. Les gens de " + lie(e) + " viennent regarder les prisonniers travailler, le dimanche, après la messe.")
      ] },
      { t: "Des ouvriers payés, deux sous la journée, nourris le midi.", tag: "Payés", effets: { alexandra: 1, fn: et(va("prod", 1), va("attrait", 2), e => { C(e).main = "payes"; }) }, suite: [
        N("On affiche les conditions à la porte des églises : deux sous la journée, la soupe à midi, payé le samedi. Il se présente quatre cents hommes la première semaine. Le samedi, le trésorier paie lui-même, à une table posée sur des tréteaux, devant tout le monde."),
        N("Le chantier avance moins vite qu'avec des prisonniers. Il avance quand même, et personne ne s'enfuit, puisque personne n'est obligé de rester.")
      ] },
      { t: e => "La corvée : douze jours par feu, " + (d(e).ducMort ? "comme au temps du Duc." : "comme quand le vieux Duc gouvernait."), tag: "La corvée", effets: { fn: et(va("prod", 1), va("attrait", -1), e => { C(e).main = "corvee"; }) }, suite: [
        A("neutre", "La corvée. Douze jours par feu, entre la moisson et les vendanges. C'est la coutume, personne ne pourra dire qu'on invente quelque chose."),
        N("Les baillis font les listes. Les hommes viennent, à leur tour, avec leurs outils et leurs propres repas. Ils travaillent ce qu'il faut pour ne pas être punis, pas davantage.")
      ] }
    ]),
    // ce que ça coûte
    SI(e => C(e).main === "prisonniers", [
      N("Le 9 août, le premier prisonnier meurt de fièvre. Le 11, ils sont six. Le 14, quarante. Le médecin de la garnison soulève une chemise et montre les poux, et les taches rouges sur le ventre."),
      ENTRE("karl", "neutre"),
      D("karl", "neutre", e => "Typhus. Il y en a deux cas à " + lie(e) + " depuis hier, chez des gens qui leur vendaient des œufs. Si ça passe au village, ça passe à Vermillon dans quinze jours."),
      CHOIX([
        { t: "Brûler la grange et les toiles, raser tout le monde, quarantaine stricte. Ceux qui sortent, on tire.", tag: "Brûler", effets: { colonie: 2, alexandra: -1, fn: et(va("ordre", 1), va("attrait", -1), e => { C(e).typhus = "brule"; C(e).mortsTyphus = 71; }) }, suite: [
          N("On brûle la grange le 15. On rase les têtes, on fait bouillir les vêtements dans des cuves à lessive, on enferme le camp dans un cordon de la levée avec ordre de tirer. Deux hommes essaient de passer, la nuit du 17. On ne les rate pas."),
          N(e => "L'épidémie s'arrête à la fin du mois. Soixante et onze morts chez les prisonniers, trois à " + lie(e) + ". Le médecin signe soixante et onze certificats, un par un, pour l'appel de la Saint-Michel.")
        ] },
        { t: "Demander le médecin et la poudre à poux du dispensaire de Trières, et arrêter le chantier deux semaines.", tag: "Le dispensaire", effets: { alexandra: 1, colonie: -1, fn: et(va("attrait", 1), va("prod", -1), ev(-1), e => { C(e).typhus = "medecin"; C(e).mortsTyphus = 29; }) }, suite: [
          A("neutre", "Karl, envoyez un message à Trières. Le médecin du dispensaire, et toute la poudre à poux qu'ils ont."),
          D("karl", "neutre", "Elle vous l'enverra. Et elle comptera chaque heure de son médecin passée sur vos prisonniers à elle."),
          N(e => "Le médecin arrive le 19 avec deux infirmières et une caisse de poudre blanche qui sent la naphtaline. Le chantier s'arrête. On épouille tout le monde, prisonniers, gardes, et les gens de " + lie(e) + " qui veulent bien. Ils veulent tous."),
          N("Vingt-neuf morts chez les prisonniers, aucun au village. Le chantier reprend le 2 septembre. Il aura trois semaines de retard à la Saint-Michel.")
        ] }
      ]),
      SORT("karl")
    ]),
    SI(e => C(e).main === "payes", [
      N("À la mi-août, il se présente au chantier des hommes qu'on ne connaît pas. Ils viennent de Germie, de l'autre côté de la borne, à trois jours de marche. Trois cents. Ils ont entendu parler des deux sous et de la soupe."),
      ENTRE("emissaireGermie", "neutre"),
      N("Le bailli de Ferrand, de l'autre côté de la borne, envoie une lettre de protestation. Elle est portée par un messager de Germie qui la lit sans y croire, à voix haute, devant le chantier."),
      D("emissaireGermie", "neutre", "Sa Majesté de Germie fait observer que ces hommes lui doivent la corvée de l'été, et qu'on les détourne. Elle demande qu'on les renvoie."),
      CHOIX([
        { t: "Les embaucher. Ferrand n'a qu'à les payer, s'il veut les garder.", tag: "Les garder", effets: { colonie: 1, fn: et(va("attrait", 2), va("prod", 1), va("fuite", 1), e => { C(e).germie = "gardes"; }) }, suite: [
          A("neutre", "Dites à votre roi qu'ils sont libres de rentrer chez lui quand ils veulent. Ils sont payés le samedi. Lui, il paie quand ?"),
          N("Le messager replie la lettre. Il a l'air presque content. Les trois cents restent. À la fin d'août, ils sont quatre cent cinquante. Parmi eux, il y en a sûrement qui ne sont pas venus seulement pour les deux sous. C'est le prix.")
        ] },
        { t: "Les renvoyer. On ne donne pas à Ferrand une raison de rouvrir la guerre pour trois cents terrassiers.", tag: "Les renvoyer", effets: { fn: et(va("ordre", 1), e => { C(e).germie = "renvoyes"; }) }, suite: [
          A("neutre", "On les renverra, avec leur paie de la semaine. Dites à votre roi que nous respectons ses coutumes."),
          N("Les trois cents repartent avec leur paie. Ils racontent la paie, chez eux. Ça ne coûte rien à personne, et ça se raconte quand même.")
        ] }
      ]),
      SORT("emissaireGermie")
    ]),
    SI(e => C(e).main === "corvee", [
      N(e => "Au village des Fosses, " + (reyon(e) ? "dans la vallée de Reyon" : "dans les collines au-dessus de " + lie(e)) + ", les hommes refusent de venir à leur tour. Ils disent qu'ils ont fait la corvée du Duc, puis celle de la guerre, et qu'ils ont perdu onze des leurs au pré. Ils ont barricadé le chemin avec deux charrettes et une herse."),
      CHOIX([
        { t: "Envoyer la garnison. Pendre les meneurs au chêne de la place.", tag: "Pendre", effets: { colonie: 2, alexandra: -1, fn: et(va("ordre", 2), va("attrait", -2), e => { C(e).fosses = "pendus"; }) }, suite: [
          N("Karl y va avec trente hommes et le demi-chenillé. Il n'y a pas de combat. On pend quatre hommes au chêne de la place, devant leurs familles. Les autres viennent à la corvée le lendemain, avec leurs outils."),
          N("Le chantier avance. Aux Fosses, on ne parle plus aux gens de la garnison, et les gens de la garnison n'y passent plus qu'à quatre.")
        ] },
        { t: "Qu'Alexandra y aille elle-même, sans escorte, et leur parle.", tag: "Y aller", effets: { fn: e => { C(e).fosses = "alexandra"; } }, suite: [
          SI(e => e.traits.empathie >= 12, [
            N("Alexandra monte aux Fosses à cheval, avec deux gardes qu'elle fait attendre au bas du chemin. Elle passe la barricade à pied. Elle demande les noms des onze morts du pré. Elle les connaît déjà, presque tous."),
            N(e => "Elle reste jusqu'au soir. Elle leur accorde six jours au lieu de douze, à condition qu'ils les fassent tout de suite, et un moulin banal neuf pour le village, payé par " + cour(e) + ". Ils viennent le lendemain. Ils travaillent mieux que les autres."),
            EFFETS({ alexandra: 2, fn: et(va("attrait", 2), va("ordre", 1)) })
          ], [
            N("Alexandra monte aux Fosses avec deux gardes. Elle passe la barricade. Elle leur dit qu'elle est leur souveraine, qu'ils doivent la corvée, qu'elle comprend leur peine. Ils la laissent parler. Puis quelqu'un, derrière, lance une pierre."),
            N("La pierre manque Alexandra. La deuxième touche un des gardes à la tempe. Il meurt le soir même. Le lendemain, Karl monte aux Fosses avec trente hommes, et on pend quatre hommes au chêne de la place."),
            EFFETS({ alexandra: -1, fn: et(va("attrait", -2), va("ordre", 1), e => { C(e).fosses = "pierre"; }) })
          ])
        ] },
        { t: "Les payer, finalement, comme des ouvriers.", tag: "Payer", effets: { fn: et(va("attrait", 1), va("ordre", -1), va("prod", -1), e => { C(e).fosses = "payes"; }) }, suite: [
          A("neutre", "Payez-les. Deux sous la journée, comme on aurait dû le faire dès le début."),
          N("Les Fosses viennent travailler le lundi suivant. Le mardi, trois autres villages font savoir qu'ils voudraient être payés aussi. Le trésorier fait ses comptes, et ses comptes ne lui plaisent pas.")
        ] }
      ])
    ]),
    ALLER("c13v_usine")
  ]);
})();
