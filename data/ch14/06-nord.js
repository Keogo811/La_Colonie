/* Chapitre XIV — acte 71 : les gens du nord. Romen lève sur ses vassaux du nord-ouest une dîme de guerre, des chevaux et des hommes ;
   des familles descendent vers le sud. Parmi elles, l'envoyé d'un duc vassal de Romen, qui veut savoir ce que vaut la parole de la reine.
   drapeaux.c14.refugies : 'accueillis', 'trieres' ou 'renvoyes' ; drapeaux.c14.aumont : 'promesse', 'direktorin' ou 'arrete'. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, et, lie, varenne, cour } = LC.c13;
  const { K, k, capLa } = LC.c14;
  const borne = e => varenne(e) ? "la borne de Varenne" : "la borne du nord";

  LC.scene("c14r_nord", { acte: 71, titre: "Les Gens du nord", lieu: "camp-refugies", nomLieu: "La frontière du nord, le 24 février", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N(e => "Le 22 février, un bailli fait savoir qu'il y a du monde à " + borne(e) + ". Le 24, ils sont six cent quarante : des familles entières, des charrettes à bras, quelques vaches maigres, un âne. Ils campent dans le pré communal, autour de feux de genêts, et ils attendent qu'on leur dise s'ils peuvent passer."),
    N("Ils viennent du nord-ouest, des duchés de la côte que Romen tient en vassaux : Aumont, Lisle, Courtenay. Trois semaines de marche, à travers les principautés libres, en évitant les terres annexées par la Colonie. Ils savent où elles sont. Tout le monde le sait, maintenant."),
    ENTRE("alexandra", "neutre"),
    ENTRE("refugieNord", "neutre"),
    D("refugieNord", "neutre", "L'empereur a mis la dîme de guerre à la Saint-Martin. Le dixième du grain, et un cheval sur trois. À Noël, il a demandé un homme par feu, pour l'été. Notre duc a dit oui à tout. Il n'a pas le choix, il est vassal. Nous, on a eu le choix. On est partis."),
    D("refugieNord", "neutre", e => "On a entendu parler de chez vous. La route, les baillis payés, l'école où les filles vont. On a entendu parler du reste aussi. Les camps. La levée. On sait que vous envoyez vos hommes aux Allemands. Là-bas, ils les envoient à l'empereur. On a choisi celui qui a du grain."),
    SI(e => K(e).budget === "grain", [
      N("Les greniers des bailliages sont pleins depuis la fin janvier. Le trésorier a fait le compte dans la voiture, en venant : six cent quarante bouches jusqu'à la moisson, c'est un grenier et demi sur douze. Il l'a dit sans qu'on le lui demande, et il avait l'air presque content d'avoir la réponse.")
    ], [
      N("Le trésorier a fait le compte dans la voiture, en venant : six cent quarante bouches jusqu'à la moisson, c'est ce qu'il faudrait acheter à Varenne, au prix de mars, avec des bons que Varenne prend à soixante-dix pour cent. Il n'a rien dit d'autre.")
    ]),
    CHOIX([
      { t: "Les faire passer, et les mettre au travail jusqu'à la moisson : la route, les greniers, les tenures vides.", tag: "Les accueillir", effets: { alexandra: 1, fn: et(k("pays", 1), k("romen", -2), k("eva", -1), e => { K(e).refugies = "accueillis"; }) }, suite: [
        A("neutre", "Ils passent. On les recense, on les épouille, on les répartit dans les bailliages. Ils travaillent jusqu'à la moisson, nourris. Après, on verra."),
        N(e => "Le recensement prend deux jours. Le greffier de Malbec note les noms, les âges, les métiers : quarante-deux tisserands, onze forgerons, un maître d'école d'Aumont qui parle trois langues et pas l'allemand. " + (C(e).ostrelle === "installes" ? "Les gens d'Ostrelle viennent les aider à monter les abris. Ils savent comment on fait." : "Ils montent leurs abris eux-mêmes, en une journée."))
      ] },
      { t: "Les envoyer à Trières, au service du travail de la Colonie. La Direction a besoin de bras, et le pays n'a pas de grain à donner.", tag: "Trières", effets: { alexandra: -2, fn: et(k("eva", 2), k("pays", -1), k("romen", 1), e => { K(e).refugies = "trieres"; }) }, suite: [
        A("neutre", "La Direction a besoin de bras à Trières, et elle a du pain. Ils iront là-bas, en camion. Ils seront nourris. Ils ne seront pas libres."),
        N("Les camions viennent le 1er mars. Il y a des cris quand on sépare les hommes des femmes, au moment de monter : ils ne partent pas pour le même endroit. L'homme qui avait parlé ne crie pas. Il monte le dernier."),
        N(e => "À la cour de Romen, un mois plus tard, Brécy ou un autre racontera l'histoire de six cent quarante réfugiés qui avaient cru à " + pays(e) + ". On n'aura pas besoin de l'inventer.")
      ] },
      { t: "Les renvoyer chez eux, avec du pain pour la route et une lettre pour leur duc.", tag: "Les renvoyer", effets: { fn: et(k("romen", 1), e => { K(e).refugies = "renvoyes"; }) }, suite: [
        A("neutre", e => "On ne peut pas. Pas cette année. Ils auront du pain pour trois semaines, et une lettre de " + reine(e) + " pour leur duc, qui demande qu'on ne les punisse pas d'être partis."),
        D("refugieNord", "neutre", "Une lettre. Notre duc ne sait pas lire. Son chapelain lui lira. Il rira."),
        N("Ils repartent le 27, par le chemin d'où ils sont venus. Une quarantaine ne repartent pas : ils disparaissent dans la nuit, vers l'est, vers Germie ou ailleurs. Personne ne les cherche.")
      ] }
    ]),
    SORT("refugieNord"),
    ALLER("c14r_aumont")
  ]);

  LC.scene("c14r_aumont", { acte: 71, lieu: "auberge", nomLieu: "L'auberge de la borne, la nuit du 25 février", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("La nuit du 25, un des gens du nord demande à voir Adelheid, seule. Il a les mains d'un homme qui n'a pas poussé de charrette pendant trois semaines, et une bague qu'il a tournée vers l'intérieur de la paume."),
    ENTRE("envoyeNord", "neutre"),
    D("envoyeNord", "neutre", "Je suis le secrétaire du duc d'Aumont. Mon duc est vassal de Romen depuis la mort de son père. Il le sera tant que Romen gagnera. Il voudrait savoir ce qui arrivera à ses terres et à son titre, si Romen ne gagne pas."),
    D("envoyeNord", "neutre", e => "Calden, on sait. Le roi est à Berlin, les terres sont à vous, les gens sont dans des camps. " + Etat(e) + " de " + pays(e) + ", on sait aussi : " + reine(e) + " a gardé sa couronne, ses barons gardent leurs terres, et ils ont des greffiers. Mon duc préférerait un greffier. Il voudrait une promesse."),
    P("Il est venu dans une charrette à bras, au milieu de six cents réfugiés, pour poser une question. C'est la question que la Direktorin attendait qu'on pose. La vitrine. Quelqu'un l'a regardée, et il vient demander le prix."),
    ENTRE("alexandra", "neutre"),
    CHOIX([
      { t: e => "Qu'Alexandra lui promette ce qu'elle peut tenir : la parole de " + reine(e) + ", ses baillis, sa route. Pas celle de la Colonie.", tag: "Sa parole", effets: { alexandra: 2, fn: et(k("romen", -2), k("pays", 1), e => { K(e).aumont = "promesse"; }) }, suite: [
        D("alexandra", "neutre", "Je ne peux pas vous promettre ce que fera la Colonie. Personne ne peut, sauf une personne, et elle ne promet rien. Je peux vous promettre ce que je ferai : si votre duc ferme ses portes à Romen quand il le faudra, je demanderai pour lui ce que j'ai eu pour moi. Je le demanderai par écrit, et je signerai."),
        D("envoyeNord", "neutre", "Demander. Pas obtenir."),
        D("alexandra", "neutre", "Je suis honnête avec vous. C'est déjà plus que ce que l'empereur fait avec votre duc."),
        N("Il repart avant l'aube, avec une feuille pliée dans sa doublure, signée d'Alexandra. Une de plus. Les doublures, cet hiver, sont pleines de lettres.")
      ] },
      { t: "L'envoyer à la Direktorin. C'est elle qui décide de ce que deviendra Aumont, pas nous.", tag: "Trières", effets: { fn: et(k("eva", 2), e => { K(e).aumont = "direktorin"; }) }, suite: [
        A("neutre", "Ce n'est pas à nous de vous répondre. La Direktorin Achenhaus vous recevra à Trières. Je vous donne un laissez-passer et une escorte."),
        D("envoyeNord", "neutre", "À Trières. Où sont les caves dont on parle."),
        A("neutre", "Où sont les caves dont on parle. Et la seule personne qui peut promettre quelque chose."),
        SI(e => e.traits.lucidite >= 12 || K(e).eva >= 6, [
          N("Il hésite toute une nuit. Le matin, il prend le laissez-passer. Le 8 mars, la Direktorin envoie un message d'une ligne : « Aumont : reçu. Utile. » Personne ne revoit le secrétaire."),
          EFFETS({ fn: k("romen", -1) })
        ], [
          N("Il prend le laissez-passer. Il ne va pas à Trières. On le retrouve trois jours plus tard à l'auberge de Varenne, en train de payer une place sur un convoi de sel vers le nord. Il rentre dire à son duc qu'il n'y a personne à qui parler, de ce côté.")
        ])
      ] },
      { t: "Le faire arrêter, et l'envoyer à Trières avec son nom et celui de son duc.", tag: "L'arrêter", effets: { alexandra: -1, fn: et(k("eva", 1), k("romen", 1), e => { K(e).aumont = "arrete"; }) }, suite: [
        A("neutre", "Gardes."),
        N("On l'arrête dans la salle de l'auberge, devant l'aubergiste qui essuie un verre. Il ne résiste pas. Il demande qu'on prévienne son duc qu'il ne reviendra pas. Personne ne le fait."),
        N("Au printemps, à Aumont, on saura qu'on ne va pas demander de promesses à la reine du sud. On n'ira plus. Le duc d'Aumont fournira son homme par feu à l'empereur, sans discuter.")
      ] }
    ]),
    SORT("envoyeNord"), SORT("alexandra"),
    ALLER("c14r_degel")
  ]);
})();
