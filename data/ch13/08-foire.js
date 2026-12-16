/* Chapitre XIII — acte 65 : la foire de la Saint-Michel. Ce que l'été a donné (attrait, ordre, production, fuites), le sort du sire de Brécy,
   puis le verdict de la Direktorin à la radio. drapeaux.fin13 : 'vitrine', 'correct' ou 'fragile'. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, ev, va, et, lichtLa, lie } = LC.c13;
  const total = e => { const c = C(e); return c.attrait + c.ordre + c.prod + c.eva - c.fuite; };
  const bilanFin = e => total(e) >= 12 ? "vitrine" : total(e) >= 6 ? "correct" : "fragile";
  LC.c13.total = total;

  LC.scene("c13v_foire", { acte: 65, titre: "La Saint-Michel", lieu: "pre-levee", nomLieu: "La foire de la Saint-Michel, le 29 septembre", tenue: "colonie", garde: "faible", presents: [] }, [
    // Brécy, avant la foire
    SI(e => !C(e).brecyPris && C(e).brecy, [
      N("Le 27, deux jours avant la foire, Adelheid fait arrêter le sire de Brécy chez lui, au lit, et le marchand de sel de Varenne à l'auberge du pont, où il dort avant la foire. On trouve les lettres dans la doublure de trois sacs. Brécy avoue avant midi. Il pleure en avouant, ce qu'on ne lui demandait pas."),
      EFFETS({ fn: et(va("ordre", 1), e => { C(e).brecyPris = true; }) })
    ]),
    SI(e => !C(e).brecyPris && !C(e).brecy, [
      N(e => "Le 27, le sire de Brécy ne vient pas au conseil. Le 28, on apprend qu'il est parti vers le nord avec deux mulets, son fils cadet et le coffre de sa chapelle." + (C(e).ecole === "pages" ? " Son fils aîné est resté au château, parmi les pages. Il ne savait rien. Il pleure toute la nuit, et le lendemain il récite sa leçon d'allemand sans une faute." : "")),
      P("Il emporte ce qu'il a vu au conseil depuis juillet. Je ne sais pas ce qu'il a vu. Je n'ai rien vu, moi."),
      EFFETS({ fn: et(va("fuite", 1), e => { C(e).brecyFui = true; }) })
    ]),
    SI(e => C(e).brecyPris, [
      ENTRE("alexandra", "neutre"),
      D("alexandra", "neutre", e => "Brécy. Qu'est-ce qu'on en fait, " + appel(e) + " ? Trières le réclamera."),
      CHOIX([
        { t: "Le livrer à Trières, avec ses lettres. La Direktorin saura lui faire tout dire.", tag: "Trières", effets: { colonie: 2, fn: et(ev(1), va("ordre", 1), e => { C(e).brecySort = "trieres"; }) }, suite: [
          N("Brécy part le 28 dans le camion du courrier, menotté au banc. Il demande à dire au revoir à son fils. On le lui accorde, cinq minutes, dans la cour. Le fils ne dit rien. Brécy non plus."),
          N("Trières accuse réception le 3 octobre. Il n'y aura pas d'autre nouvelle de lui.")
        ] },
        { t: e => "Qu'Alexandra le juge, ici, le jour de la foire, devant tout le monde.", tag: "La foire", effets: { alexandra: 1, fn: et(va("ordre", 2), va("attrait", 1), e => { C(e).brecySort = "juge"; }) }, suite: [
          N(e => "Le 29 à midi, sur l'estrade de la foire, devant trois mille personnes, " + reine(e) + " lit l'acte d'accusation elle-même : le plan de la garnison, la liste des barons mécontents, les lettres à Romen. Brécy ne nie rien. Il demande la grâce pour son fils. Elle la lui accorde."),
          N("Elle ne lui accorde rien d'autre. Le bourreau de Vermillon lui tranche la tête à la deuxième tentative. La foule, qui avait crié pendant la lecture, se tait au premier coup et ne recommence pas au second."),
          SI(e => e.traits.discipline >= 12, [
            N("Alexandra reste debout sur l'estrade jusqu'à ce qu'on ait emporté le corps. Puis elle déclare la foire ouverte. Les marchands mettent un quart d'heure à rouvrir leurs étals.")
          ], [
            N("Alexandra reste debout sur l'estrade, très pâle. Elle oublie d'ouvrir la foire. C'est le bailli de Vermillon qui le fait à sa place, au bout d'un moment.")
          ])
        ] },
        { t: "Le retourner. Qu'il continue d'écrire à Romen, sous notre dictée.", tag: "Le retourner", effets: { fn: e => { C(e).brecySort = "retourne"; } }, suite: [
          A("neutre", "On le garde. Il continue d'écrire à Romen, par le même marchand, avec la même doublure. C'est nous qui dictons. Romen recevra ce qu'on veut qu'il reçoive."),
          SI(e => C(e).legat === "surveiller", [
            N("Les lettres partent toutes les deux semaines. Brécy les recopie de sa main, docilement."),
            N("Mais à Romen, on sait qu'un sac de sel a disparu d'un mulet de l'ambassade, entre Vermillon et la frontière. On lit les lettres de Brécy avec intérêt, et on n'en croit plus un mot. Ni les vraies, ni les fausses."),
            P("J'aurais dû y penser le jour du sac de sel. On ne retourne pas un homme qu'on a pris la main dans le sac devant ceux à qui il écrivait.")
          ], [
          SI(e => e.traits.lucidite >= 12 || C(e).brecy, [
            N(e => "Les lettres partent toutes les deux semaines. " + (C(e).brecy ? "La Direktorin, qui lit ce canal depuis mai, en connaît la forme par cœur : elle fait corriger la première, deux mots qu'il glissait toujours en fin de lettre et qu'il avait oubliés exprès." : "C'est Alexandra qui relit chaque lettre avant le départ. À la première, elle trouve deux mots en fin de lettre qui n'étaient pas dans les précédentes. On les enlève.")),
            N("Le Légat Severan reçoit, pendant l'automne, des chiffres faux sur la garnison et des nouvelles fausses sur le pont. Il les transmet."),
            EFFETS({ colonie: 3, fn: et(va("fuite", -2), ev(1)) })
          ], [
            N("Les lettres partent toutes les deux semaines. Brécy les recopie de sa main, docilement. À la fin de chacune, il ajoute deux mots, toujours les mêmes, comme une formule de politesse. Personne ne relève."),
            N("À Romen, on comprend parfaitement ce que veulent dire les deux mots."),
            EFFETS({ fn: va("fuite", 1) })
          ])
          ])
        ] }
      ]),
      SORT("alexandra")
    ]),
    // la foire
    N(e => "La foire de la Saint-Michel est la première de " + (roy(e) ? "Vermhen" : "la duchesse") + ". On l'a mise dans le pré sous le château, là où la levée campait en mars. On voit encore dans l'herbe les cercles noirs des feux de camp. On a dressé les étals dessus."),
    SI(e => C(e).attrait >= 6, [
      N("Il vient du monde de partout. Des marchands de Varenne, de Germie, de Reyon, et deux de Romen, qui vendent de la girofle et achètent tout ce qui est en fer."),
      N(e => "Le matin, trois villages " + (B(e) && (B(e).paix === "vallee" || B(e).paix === "rachat") ? "de Germie, au-delà de la vallée haute," : "de la vallée haute, de l'autre côté de la borne,") + " envoient leurs anciens. Ils demandent à payer leur taille à " + reine(e) + ". Leur seigneur est mort au pré en avril, et son fils est parti à Romen. Ils disent qu'ils ont entendu parler des baillis, de la route, des deux sous. Ils disent qu'ils préfèrent ça."),
      SI(e => C(e).ostrelle === "installes", [N("Les gens d'Ostrelle installés sur les terres de Sorel apportent leur première récolte et en vendent la moitié. Ils ont fait une bannière avec des draps de lit, et ils ont brodé dessus le nom de leur village brûlé.")]),
      SI(e => C(e).fideles === "baillis", [N("Deux barons de l'est de Germie ont envoyé leurs intendants. Ils ne demandent rien. Ils posent des questions sur le traitement des baillis, et ils prennent des notes.")]),
      SI(e => C(e).ecole === "concours", [N(e => "Des familles de Varenne demandent la date du concours de l'année prochaine. Un drapier demande si on accepte les enfants de Germie. Le curé dit qu'il faudra demander à " + reine(e) + ".")])
    ]),
    SI(e => C(e).attrait >= 2 && C(e).attrait < 6, [
      N("La foire est bonne. Les marchands de Varenne sont venus, ceux de Reyon aussi, ceux de Germie moins nombreux. On vend, on achète, on boit. Personne ne demande à rester.")
    ]),
    SI(e => C(e).attrait < 2, [
      N(e => "La foire est à moitié vide. Les marchands de Germie ne sont pas venus. À Varenne, on dit que " + pays(e) + " est l'antichambre de Hohlstein, et ceux qui le disent ont l'air de le penser. Ceux qui sont venus repartent avant la nuit.")
    ]),
    SI(e => C(e).ordre <= 0, [
      N(e => "Au milieu de l'après-midi, un homme sort de la foule devant l'estrade, un couteau de boucher à la main. " + (C(e).fosses === "pendus" || C(e).fosses === "pierre" ? "C'est un homme des Fosses : son frère est au chêne de la place depuis août." : C(e).ostrelle === "livres" ? "C'est un homme d'Ostrelle : sa femme est à Hohlstein." : "Personne ne le connaît.") + " Il arrive à trois pas d'Alexandra."),
      EFFET("tir"),
      N("Un soldat de la garnison le tue d'une balle dans le dos. Il tombe sur les marches de l'estrade. Alexandra a du sang sur la joue, qui n'est pas le sien. Elle l'essuie avec son gant, et elle reste assise."),
      EFFETS({ alexandra: 1, fn: e => { C(e).attentat = true; } })
    ]),
    N(e => {
      const c = C(e);
      const route = c.prod >= 4 ? "La route est empierrée jusqu'au pont du moulin, et le pont tient : le demi-chenillé l'a passé le 20, trois fois, pour voir." : c.prod >= 2 ? "La route est empierrée jusqu'à " + lie(e) + ". Le pont du moulin n'a encore que ses piles et ses cintres." : "La route s'arrête à six kilomètres de Vermillon, dans un champ de piquets rouges.";
      const usine = c.usine === "trieres" ? " Le salpêtre est parti pour Trières." : c.atelier === "garde" ? " L'atelier de toluène a repris après l'explosion, avec quinze jours de retard." : c.atelier === "allemands" ? " Le premier fût de toluène est parti pour Trières le 27, plombé." : " Le toluène part chaque semaine pour Trières, en fûts plombés.";
      return route + usine;
    }),
    ALLER("c13v_radio")
  ]);

  LC.scene("c13v_radio", { acte: 65, lieu: "station-radio", nomLieu: "La tour est, le 1er octobre", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    EFFETS({ fn: e => { d(e).fin13 = bilanFin(e); } }),
    N("Le 1er octobre, à onze heures moins dix, l'indicatif change. L'opérateur tend le casque sans rien dire. Il a appris."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", e => "Stein. Je ne viendrai pas. J'ai lu les rapports : le vôtre, celui de Karl, " + (C(e).atelier ? "celui du contremaître, " : "") + "ceux des autres, que vous n'avez pas lus."),
    SI(e => C(e).ostrelle === "installes", [
      V("La Direktorin Achenhaus", e => C(e).attrait >= 6 ? "Les deux mille trois cents d'Ostrelle, je les avais comptés. Vous les avez installés. Trois villages de Germie demandent maintenant à payer leur taille chez vous. Je vous les pardonne, cette fois. Ça valait deux mille trois cents bras." : "Les deux mille trois cents d'Ostrelle, je les avais comptés. Vous les avez installés. Je ne vois pas encore ce qu'ils vous ont rapporté. Moi, ils m'ont coûté deux mille trois cents bras.")
    ]),
    SI(e => C(e).ostrelle === "livres", [V("La Direktorin Achenhaus", "Les deux mille trois cents d'Ostrelle sont arrivés à Hohlstein. Merci. Ce n'était pas ce que je vous avais demandé de faire pour vous, mais c'était ce que je vous avais demandé de faire pour moi.")]),
    SI(e => C(e).ecole === "trieres", [V("La Direktorin Achenhaus", "Onze garçons sont arrivés à l'école. Il en manque trois. J'ai les noms des familles. Vous aussi, j'imagine.")]),
    SI(e => C(e).ecole === "concours", [V("La Direktorin Achenhaus", "Un concours. Avec des filles de meunier. C'est très moderne, ou très dangereux. Je n'ai pas encore décidé lequel. Quand j'aurai décidé, Berlin le pensera aussi.")]),
    SI(e => C(e).legat === "montrer", [V("La Direktorin Achenhaus", "Le Légat Severan a fait à l'empereur un rapport de quarante pages sur votre route et votre gisement. J'en ai une copie. Il est excellent. C'est bien le problème.")]),
    SI(e => C(e).brecySort === "juge", [V("La Direktorin Achenhaus", "Vous avez fait couper la tête de Brécy devant une foire. Je l'aurais fait parler un mois. Mais trois mille personnes ont vu ce qui arrive à ceux qui écrivent à Romen. C'est un autre genre d'interrogatoire.")]),
    SI(e => C(e).brecyFui, [V("La Direktorin Achenhaus", "Brécy a passé la frontière du nord avant-hier. Il sera à Romen dans une semaine. Je vous avais laissé tout l'été pour le trouver.")]),
    SI(e => C(e).atelier === "garde", [V("La Direktorin Achenhaus", "Deux de mes ouvriers sont morts dans votre atelier, à côté de gens que vous aviez mis là. Je n'ai pas besoin de vous dire ce que j'en pense. Le contremaître l'a fait.")]),
    SI(e => d(e).fin13 === "vitrine", [
      V("La Direktorin Achenhaus", e => "C'est ce que je voulais. Une vitrine. Quand Romen aura fini de rassembler ses mécontents, il y aura de l'autre côté de chaque frontière quelqu'un qui aura entendu parler de " + pays(e) + ". C'est la meilleure arme que vous pouviez me fabriquer cet été."),
      EFFETS({ colonie: 5, famille: 2 })
    ]),
    SI(e => d(e).fin13 === "correct", [
      V("La Direktorin Achenhaus", e => "C'est correct. " + Etat(e) + " tient, il produit, il ne fait envie à personne. Ce sera suffisant pour cet hiver. Ce ne le sera pas pour la guerre."),
      EFFETS({ colonie: 1 })
    ]),
    SI(e => d(e).fin13 === "fragile", [
      V("La Direktorin Achenhaus", e => "Vous avez fait " + (roy(e) ? "un royaume" : "un duché") + " de plus, Stein. J'avais demandé une vitrine. Le jour où Romen viendra, vos voisins ne vous envieront pas : ils lui ouvriront les portes, et peut-être vos barons avec eux."),
      EFFETS({ colonie: -4 })
    ]),
    V("La Direktorin Achenhaus", "J'avais mis trois semaines de congé au printemps sur mon agenda. Je les ai rayées, comme les deux dernières fois. Personne ne me les refuse. Il n'y a personne à qui les demander. Fin."),
    N("Le casque se tait. L'opérateur coupe. Dehors, on entend encore la foire, qui continue sans elle : un violon, des cris, un âne."),
    N("Le lendemain, un marchand de sel de Varenne raconte au marché de Vermillon ce qu'on dit chez lui : le 20 septembre, à Romen, l'empereur a reçu à sa cour le fils du roi de Calden, deux princes de Valdris, et un envoyé de Ferrand de Germie. Ils ont dîné ensemble. Ils sont restés tard."),
    P(e => e.traits.lucidite >= 10 ? "Deux ans, a dit Alexandra. Peut-être moins." : "Un an ou deux, a dit la Direktorin. Peut-être moins."),
    FIN()
  ]);
})();
