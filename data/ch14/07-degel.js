/* Chapitre XIV — acte 72 : le dégel, en mars. Les lettres de la levée, ce que chacun pense de ce que le pays est devenu,
   l'état du royaume au sortir de l'hiver, puis la Direktorin à la radio. Pas de bataille : le chapitre finit à plat.
   drapeaux.fin14 : 'solide', 'tendu' ou 'fissure', selon eva + pays − romen (et la lettre de l'empereur, si elle la connaît). */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, et, lichtLa, lie, varenne, cour } = LC.c13;
  const { K, k, ducLa, capLa, lichtIci, lichtEcole, ludoLa, clerc, Clerc, levee, evaSait } = LC.c14;
  const lettreCachee = e => evaSait(e) && K(e).lettre !== "direktorin";
  const total = e => K(e).eva + K(e).pays - K(e).romen - (lettreCachee(e) ? 4 : 0);
  const fin = e => total(e) >= 6 ? "solide" : total(e) >= 1 ? "tendu" : "fissure";
  LC.c14.total = total;

  LC.scene("c14r_degel", { acte: 72, titre: "Le Dégel", lieu: "salle-a-manger", nomLieu: "Vermillon, le 9 mars", tenue: "colonie", garde: "faible", presents: [], pointReprise: true }, [
    N("Le dégel commence le 6 mars, d'un coup, avec un vent du sud qui sent la terre. En trois jours, la route neuve est un ruisseau et l'ancien chemin un marécage. Les fossés débordent. On entend l'eau partout, la nuit, dans les gouttières du château."),
    N("Le 9, le camion du courrier apporte les premières lettres de la levée. Quatre-vingt-sept lettres pour " + "les familles" + ". La plupart des hommes ne savent pas écrire : ce sont les sergents de la Colonie qui ont écrit pour eux, en allemand, et les greffiers qui traduisent."),
    SI(e => !!lie(e), [
      ENTRE("cure", "neutre"),
      N(e => clerc(e)[0].toUpperCase() + clerc(e).slice(1) + " lit les lettres à voix haute, à la sortie de la messe, à ceux qui ne savent pas lire. Il saute les passages en allemand que personne n'a traduits. Il y en a beaucoup."),
      V("Une lettre de la levée", "« Mère, on mange de la viande deux fois par semaine et du pain blanc. On a des bottes. Le sergent tape, mais moins que le père. On nous appelle les Hilfswilligen, ça veut dire ceux qui aident de bon cœur. On s'entraîne au fusil. Je tire mieux que les gars de Germie. Ne vends pas la vache. »"),
      V("Une lettre de la levée", "« On est quatre cents dans une caserne qui en tenait deux cents. Il y a eu la fièvre en février. Gautier de Malbec est mort, et le petit Rousseau. On les a enterrés au cimetière allemand, avec une croix en fer. Dites-le à leurs mères, moi je ne peux pas. »"),
      N("Le curé replie la deuxième lettre. Il ne la lit pas une deuxième fois, même quand on le lui demande. Il va voir les deux mères lui-même, l'après-midi, à pied, dans la boue."),
      SORT("cure")
    ]),
    SI(e => K(e).enDeuxFois, [
      N(e => "Le 15, la deuxième moitié de la levée part pour Trières : " + Math.round(levee(e) / 2) + " hommes. Les semailles de printemps sont faites aux trois quarts. Cette fois, les familles savent ce qu'il y a au bout : de la viande deux fois par semaine, la fièvre, et une croix en fer. Elles apportent quand même de la soupe à la grille.")
    ]),
    SI(lichtEcole, [
      N("Licht écrit de Trières qu'il sera Leutnant en septembre, qu'il a appris à lire une carte d'état-major et que les officiers de Romen, d'après ses instructeurs, chargent encore en ligne. « Ils ont des chevaux magnifiques. Ça me fait de la peine pour les chevaux. »")
    ]),
    SI(lichtIci, [
      N("Licht passe le dégel au gisement, à faire tourner le moteur du char tous les matins pour qu'il ne gèle pas. Il descend au château le dimanche. Il joue aux échecs avec le vieux Duc, quand le vieux Duc est là, et il perd exprès une fois sur trois, ce que le vieux Duc a remarqué et qu'il ne lui dit pas.")
    ]),
    ALLER("c14r_remparts")
  ]);

  LC.scene("c14r_remparts", { acte: 72, lieu: "remparts-degel", nomLieu: "Le chemin de ronde, le 18 mars", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le 18 mars, Adelheid fait le tour du chemin de ronde avec Karl, comme ils le font une fois par mois, pour compter ce qui a bougé. Le vent a séché la moitié des flaques. En bas, dans la cour, les recrues qui restent font l'exercice avec des bâtons."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Vous voulez savoir ce que je pense de ce continent, Stein ? Personne ne me le demande, alors je le dis quand même. Dans dix ans, plus personne ici ne saura charger à cheval. Les chevaliers de Romen chargent encore. Ils seront les derniers. On les filmera, peut-être, pour les actualités."),
    D("karl", "neutre", e => "Et votre pays à vous, là, " + pays(e) + ". Il est mieux tenu que le village de mon grand-père. Il y a moins de gens qui meurent de faim, plus de gens qui meurent d'autre chose, et tout le monde a un papier. C'est ce qu'on appelle la civilisation. Je ne me plains pas. J'ai un papier aussi."),
    SI(ludoLa, [
      D("karl", "neutre", "Ludovic écrit à sa femme tous les dimanches. Il lui raconte le pays, la neige, la soupe. Elle lui répond que, dans le camp, on leur lit à voix haute la gazette de Trières, et qu'un journal d'Allemagne arrivé par le portail parle de nous, une demi-colonne, entre le prix du charbon et un match de football. Le surveillant leur a traduit. Nous sommes « un modèle d'administration indirecte ». Ludovic m'a montré la coupure. Il était content. Moi, j'ai pensé que je n'avais jamais été un modèle de rien.")
    ], [
      D("karl", "neutre", e => d(e).paroleLudovic ? "La femme de Ludovic vous a répondu, à vous aussi ? À moi, elle a écrit en janvier. Elle remercie la Colonie. J'ai brûlé la lettre. Je ne sais pas pourquoi je vous le dis." : "La femme de Ludovic a écrit en janvier. Elle remercie la Colonie. J'ai brûlé la lettre. Je ne sais pas pourquoi je vous le dis.")
    ]),
    SORT("karl"),
    SI(capLa, [
      ENTRE("capitaine", "neutre"),
      D("capitaine", "neutre", e => "Il me reste cent dix hommes en âge, mademoiselle, et quarante qui n'ont pas l'âge mais qui viennent quand même. Je leur apprends à tenir un fusil avec des bâtons. Ils rient. Les vieux ne rient pas, ils se souviennent de l'arbalète."),
      D("capitaine", "neutre", e => "Votre élève, elle a changé. À dix ans, elle me demandait pourquoi on faisait les choses. Maintenant, elle me demande combien elles coûtent. Je ne sais pas si c'est mieux. Son père ne demandait ni l'un ni l'autre, et ça ne l'a pas sauvé non plus."),
      SORT("capitaine")
    ]),
    N(e => {
      const b = K(e).budget, l = [];
      if (b === "grain") l.push("Les greniers des bailliages ont tenu tout l'hiver ; il en reste huit pleins sur douze, et la semence est achetée.");
      if (b === "dispensaire") l.push("Le dispensaire de la maison du sénéchal a vu mille deux cents malades depuis décembre. Les six filles d'ici font maintenant les pansements seules, le reste de la semaine.");
      if (b === "route") l.push(C(e).prod >= 4 ? "Les terrassiers ont gagné quatorze kilomètres vers la route de Trières pendant l'hiver ; le dégel en a emporté deux." : "Le pont du moulin a ses arches. On le finira en avril, si le dégel laisse les cintres debout.");
      if (K(e).veuveRachat) l.push("Le trésor a racheté quarante et une bêtes aux seigneurs pour les rendre aux veuves.");
      if (K(e).refugies === "accueillis") l.push("Les gens du nord ont fini de monter leurs abris ; le maître d'école d'Aumont fait la classe à leurs enfants dans une grange.");
      if (K(e).fusils) l.push("Les cent cinquante Mauser sont arrivés à la garnison en février, graissés, avec leurs cartouches.");
      return "Ce que l'hiver a laissé. " + (l.join(" ") || "Pas grand-chose de neuf : le pays a tenu, et c'est déjà ça.");
    }),
    ENTRE("alexandra", "neutre"),
    N("Alexandra monte les rejoindre vers cinq heures, avec un châle sur l'uniforme et le cahier bleu sous le bras. Elle le pose sur un créneau et l'ouvre à la carte d'Argoos. Elle a ajouté, au crayon, ce que la petite fille ne savait pas : les terres annexées, Calden, la ligne de la Colonie. Elle n'a pas effacé les chevaux."),
    D("alexandra", "neutre", e => K(e).lettre === "direktorin"
      ? "L'empereur n'a pas eu de réponse, " + appel(e) + ". Il a eu un marchand de sel en moins. Il comprendra. Il viendra quand même."
      : K(e).lettre === "reponse"
        ? "L'empereur a ma réponse depuis un mois. Il pense que j'y pense. J'y pense. Je pense aussi à autre chose."
        : "Le porteur est reparti à la fin de l'hiver, comme il l'avait dit. Sans rien. Il viendra quand même, l'empereur. Avec ou sans ma réponse."),
    D("alexandra", "neutre", "Quand j'avais neuf ans, je croyais que la guerre, c'était des chevaux. Puis j'ai cru que c'était des fleuves, parce que tu le disais. Maintenant je crois que c'est des greniers, des routes et des lettres dans des doublures. Dans dix ans, je croirai autre chose. Tu seras là pour me dire que j'ai tort ?"),
    CHOIX([
      { t: "« Oui. »", tag: "Oui", effets: { alexandra: 1, fn: e => { K(e).promesse = "oui"; } }, suite: [
        A("neutre", "Oui."),
        D("alexandra", "neutre", "Encore un mot. Tu ne changeras jamais."),
        N("Elle referme le cahier.")
      ] },
      { t: "« Je ne sais pas où je serai dans dix ans. Personne de la Colonie ne le sait. »", tag: "La vérité", effets: { traits: { lucidite: 0.5 }, fn: e => { K(e).promesse = "verite"; } }, suite: [
        A("neutre", "Je ne sais pas où je serai dans dix ans. Personne de la Colonie ne le sait. Ce n'est pas nous qui décidons où nous serons."),
        D("alexandra", "neutre", "Je sais qui décide. Elle a des yeux gris et elle ne prend pas de congé."),
        N("Elle referme le cahier.")
      ] }
    ]),
    SORT("alexandra"),
    ALLER("c14r_radio_fin")
  ]);

  LC.scene("c14r_radio_fin", { acte: 72, lieu: "station-radio", nomLieu: "La tour est, le 21 mars", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    EFFETS({ fn: e => { d(e).fin14 = fin(e); } }),
    N("Le 21 mars, jour de l'équinoxe, à onze heures moins dix, l'indicatif change. L'opérateur a remis la caisse des batteries par terre : il n'y a plus de flaque."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", "Stein. Les quatre bataillons d'Argoos sont prêts. Les vôtres tirent mieux que ceux de Calden et moins bien que ceux de Valdris. Les sergents disent qu'ils chantent beaucoup. Je n'ai pas demandé quoi."),
    SI(lettreCachee, [
      V("La Direktorin Achenhaus", e => "Le 13 janvier, un marchand de sel de Varenne a porté à " + reine(e) + " une lettre de l'empereur Aurèle. " + (C(e).brecy ? "Je lis ce canal depuis mai dernier. Vous le savez, je vous l'ai dit sous un ballon." : "Vous faites écrire Brécy sur ce canal sous votre dictée. Vous pensiez être seule à le lire ?") + " Je l'ai lue avant elle."),
      V("La Direktorin Achenhaus", e => K(e).lettre === "reponse" ? "Elle a répondu. Six lignes, en latin. « Au printemps. » Le printemps commence aujourd'hui, Stein." : "Je n'ai pas reçu de copie. J'ai attendu tout l'hiver. Je n'aime pas attendre, et je n'ai pas l'habitude."),
      V("La Direktorin Achenhaus", "Je ne vous demande pas pourquoi. Je note que vous avez choisi. Moi aussi, je choisirai, quand le moment viendra.")
    ]),
    SI(e => K(e).lettre === "direktorin", [
      V("La Direktorin Achenhaus", e => "La lettre de l'empereur est dans mon coffre. Le petit-fils bégaie, d'après mes gens. Il lit beaucoup. Je le garderai en tête, au cas où il faudrait un jour à " + reine(e) + " un mari qui ne la gêne pas.")
    ]),
    SI(e => K(e).col === "menti", [
      V("La Direktorin Achenhaus", "Le lieutenant du poste du col a compté quarante et un troncs de notre côté de la borne. Son carnet m'est arrivé en février. Votre rapport disait autre chose. Je ne vous demande pas non plus pourquoi."),
      EFFETS({ fn: e => { d(e).fin14 = d(e).fin14 === "solide" ? "tendu" : "fissure"; } })
    ]),
    SI(e => d(e).fin14 === "solide", [
      V("La Direktorin Achenhaus", e => pays(e) + " a passé l'hiver sans s'ouvrir à personne. Il a donné ses hommes et il a gardé ses greniers. C'est ce qu'on appelle tenir. Je compte sur lui pour l'été, et sur vous.")
    ]),
    SI(e => d(e).fin14 === "tendu", [
      V("La Direktorin Achenhaus", e => pays(e) + " tient. Il tient comme une corde qu'on a trop tirée : on ne voit rien tant qu'elle ne casse pas. Je ferai venir un commissaire à Vermillon en avril, pour regarder la corde.")
    ]),
    SI(e => d(e).fin14 === "fissure", [
      V("La Direktorin Achenhaus", e => "J'ai demandé une vitrine, et j'ai un pays où l'on reçoit des lettres de Romen la nuit. Il y aura un commissaire à Vermillon en avril, avec une section. Il ne sera pas là pour regarder.")
    ]),
    V("La Direktorin Achenhaus", "Romen a convoqué ses vassaux pour le 1er mai. Nous, nous n'avons pas besoin de convoquer personne. Fin."),
    N("Le casque se tait. L'opérateur coupe, et il note l'heure dans son cahier."),
    N("Le lendemain, les premiers mulets de sel passent la borne du nord, couverts de boue jusqu'au ventre. Au marché de Vermillon, le sel est à onze sous la livre. Les femmes disent que c'est cher. Elles en achètent quand même, parce qu'on ne sait pas ce qu'il coûtera en été."),
    FIN("c15_debut")
  ]);
})();
