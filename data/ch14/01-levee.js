/* Chapitre XIV — La Frontière. Route radicale seulement. D'octobre à mars : l'hiver d'avant la guerre contre Romen.
   Acte 66 : la levée pour la prochaine guerre (la radio, le conseil, le départ des hommes).

   La Colonie reste figée à 100, comme aux chapitres XII et XIII. Le chapitre se joue sur drapeaux.c14 :
     eva      ce que la Direktorin pense d'Adel (repart de c13.eva)
     pays     la tenue du pays : ce que les gens d'ici acceptent, et ce qu'ils en disent
     romen    ce que Romen gagne pendant l'hiver : renseignements, amis, prétextes
     levee    le nombre d'hommes envoyés à Trières ; leveeMode : 'volontaires', 'sort' ou 'suspects'
   Le reste (le col, la lettre de l'empereur, Brécy, les gens du nord) est noté dans drapeaux.c14 au fil des scènes. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, B, C, roy, reyon, etat, Etat, pays, reine, Reine, maj, et, lichtLa, lieANous, lie, varenne, cour } = LC.c13;
  const K = e => d(e).c14;
  const k = (cle, n) => e => { K(e)[cle] = (K(e)[cle] || 0) + n; };
  const ducLa = e => !d(e).ducMort && !d(e).ducMort12;
  const capLa = e => !d(e).capitaineMort && !d(e).capitaineMort12 && !d(e).capitaineMort15;
  const lichtIci = e => lichtLa(e) && C(e).lichtEcole !== true;
  const lichtEcole = e => lichtLa(e) && C(e).lichtEcole === true;
  const hallerLa = e => !!d(e).hallerSort && d(e).hallerSort !== "tuee";
  const ludoLa = e => !d(e).ludovicMort && !d(e).ludovicMort15;
  const clerc = e => lieANous(e) ? "le curé de Saint-Lié" : "le chapelain";
  const Clerc = e => lieANous(e) ? "Le curé de Saint-Lié" : "Le chapelain";
  const demande = e => (roy(e) ? 800 : 500) + (reyon(e) ? 300 : 0);
  const levee = e => K(e).levee || demande(e);
  const fin13 = e => d(e).fin13 || "correct";
  LC.c14 = { K, k, ducLa, capLa, lichtIci, lichtEcole, hallerLa, ludoLa, clerc, Clerc, demande, levee, fin13 };

  LC.scene("c14_debut", { debutChapitre: 14, acte: 66, titre: "La Frontière", carte: ["Chapitre XIV", "La Frontière"], lieu: "station-radio", nomLieu: "La tour est", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    EFFETS({ fn: e => {
      e.drapeaux.colonieFigee = true; e.jauges.colonie = 100; e.jauges.soupcons = 0;
      const c13 = e.drapeaux.c13 || {};
      e.drapeaux.c14 = { eva: c13.eva || 0, pays: { vitrine: 2, correct: 0, fragile: -2 }[e.drapeaux.fin13] || 0, romen: c13.fuite > 2 ? 1 : 0, levee: 0 };
    } }),
    ALLER("c14r_radio")
  ]);

  LC.scene("c14r_radio", { acte: 66, titre: "La Levée", lieu: "station-radio", nomLieu: "La tour est, le 3 novembre", tenue: "colonie", nuit: true, garde: "faible", presents: [], pointReprise: true }, [
    N("Le 3 novembre, il pleut depuis quatre jours. L'eau entre sous la porte de la tour est et fait une flaque au pied de l'émetteur. L'opérateur a mis des briques sous la caisse des batteries."),
    N("À onze heures moins dix, l'indicatif change. Il n'y a pas eu de message pendant tout octobre, pas même pour la Toussaint. L'opérateur tend le casque."),
    EFFET("radio"),
    V("La Direktorin Achenhaus", e => "Stein. La Direction forme cet hiver quatre bataillons d'Argoos, encadrés par nos sous-officiers. Fusils, uniformes, solde en bons. Ils seront prêts en avril. Je veux " + demande(e) + " hommes de " + pays(e) + ", de dix-huit à trente ans, à Trières le 1er décembre."),
    V("La Direktorin Achenhaus", e => C(e).usine === "trieres" ? "Le quota de salpêtre passe à douze tonnes pour l'hiver. Vous savez maintenant où sont les murs." : "Le toluène, je le veux toutes les semaines, même quand la route gèle. Le contremaître me dira si elle gèle."),
    V("La Direktorin Achenhaus", "Vous avez une question. Posez-la vite."),
    P(e => "Elle a les chiffres de Karl. Elle sait ce que la levée a laissé au pré et dans la vallée en avril, et combien d'hommes manquent encore aux moissons. Elle demande quand même. C'est pour ça qu'elle demande maintenant, avant les semailles."),
    CHOIX([
      { t: "« Ils y seront le 1er décembre, Frau Direktorin. »", tag: "Obéir", effets: { fn: et(k("eva", 2), k("pays", -1), e => { K(e).levee = demande(e); K(e).radio = "obeir"; }) }, suite: [
        V("La Direktorin Achenhaus", "Bien. Vous n'aviez pas de question, en fait. Fin."),
        N("Elle a coupé. L'opérateur raccroche le casque et note l'heure dans son cahier. Il écrit lentement, en tirant la langue, comme un enfant.")
      ] },
      { t: e => "« La moitié en décembre, la moitié en mars, après les labours de printemps. Sinon " + pays(e) + " ne sèmera pas. »", tag: "En deux fois", effets: { fn: e => { K(e).radio = "deux"; K(e).levee = demande(e); } }, suite: [
        SI(e => K(e).eva >= 3, [
          V("La Direktorin Achenhaus", "Vous avez raison, et ça m'agace. La moitié le 1er décembre. L'autre moitié le 15 mars. Si votre grain manque en juin, c'est mon armée qui aura faim. Fin."),
          EFFETS({ fn: et(k("pays", 1), e => { K(e).enDeuxFois = true; }) })
        ], [
          V("La Direktorin Achenhaus", "Vos paysans sèmeront avec les femmes et les vieux, comme partout ailleurs pendant une guerre. Tous le 1er décembre. Je note que vous avez demandé. Fin."),
          EFFETS({ fn: et(k("eva", -1), k("pays", -1)) })
        ])
      ] },
      { t: "« En échange, je veux deux cents fusils pour la garnison de Vermillon. Le pays aura moins d'hommes ; qu'il en ait au moins d'armés. »", tag: "Des fusils", effets: { fn: e => { K(e).radio = "fusils"; K(e).levee = demande(e); } }, suite: [
        SI(e => K(e).eva >= 2 || d(e).fin13 === "vitrine", [
          V("La Direktorin Achenhaus", e => "Cent cinquante. Des Mauser de la première guerre, avec deux cents cartouches chacun. Ils seront dans le camion qui ramènera les hommes de la levée en permission, s'il y en a. Ils restent à la garnison, pas chez les barons de " + reine(e) + ". Fin."),
          EFFETS({ fn: et(k("pays", 1), e => { K(e).fusils = 150; }) })
        ], [
          V("La Direktorin Achenhaus", "Non. Les fusils vont aux bataillons, pas aux duchés. Vous en avez trente-deux. Comptez-les mieux. Fin."),
          EFFETS({ fn: k("eva", -1) })
        ])
      ] }
    ]),
    ALLER("c14r_conseil")
  ]);

  LC.scene("c14r_conseil", { acte: 66, lieu: "salle-conseil", nomLieu: "Vermillon, la salle du conseil, le 5 novembre", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le conseil se réunit le 5, un matin de brouillard. On a allumé le feu à six heures et la salle n'est pas encore chaude. Les conseillers gardent leurs manteaux. Le chapelain souffle sur ses doigts avant d'écrire."),
    ENTRE("alexandra", "neutre"),
    N(e => "Autour de la table, il y a les mêmes qu'en juillet, moins " + (C(e).brecyPris || C(e).brecyFui ? "le sire de Brécy" : "personne") + ". " + (ducLa(e) ? "Le vieux Duc est venu aussi. Il a sa chaise près du feu, un peu en arrière, et une couverture sur les genoux. Il ne vote plus, mais il écoute tout." : "La chaise du vieux Duc est restée contre le mur, depuis Hautbois. Personne ne s'y assoit.")),
    D("alexandra", "neutre", e => levee(e) + (K(e).enDeuxFois ? " hommes, la moitié le 1er décembre, la moitié en mars." : " hommes, à Trières le 1er décembre.") + " De dix-huit à trente ans. Il faut savoir lesquels."),
    SI(capLa, [
      ENTRE("capitaine", "fatigue"),
      D("capitaine", "fatigue", e => "J'ai la liste de ceux qui sont revenus du pré, Votre " + (roy(e) ? "Majesté" : "Grâce") + ". Ils savent tirer, maintenant. Si on les envoie, il me restera des gamins et des barbes grises. Si on ne les envoie pas, la Colonie aura des gamins, et elle nous les renverra dans des caisses, parce qu'ils ne savent rien."),
      D("capitaine", "neutre", "Il y a quinze ans, il fallait un an pour faire un arbalétrier. Leurs fusils, il faut six semaines. C'est ce qui a changé. Le reste n'a pas changé : il faut toujours leur dire au revoir."),
      SORT("capitaine")
    ]),
    ENTRE("tresorier", "neutre"),
    D("tresorier", "neutre", e => "Un homme de vingt ans, Votre " + (roy(e) ? "Majesté" : "Grâce") + ", c'est huit setiers de grain par an qu'il ne récolte pas. " + levee(e) + " hommes, c'est " + (levee(e) * 8).toLocaleString("fr-FR") + " setiers. La solde en bons ne les rachètera pas : les bons ne valent rien à Varenne, sauf chez les marchands qui revendent à Trières, et ceux-là les prennent à soixante-dix pour cent."),
    ENTRE("karl", "neutre"),
    D("karl", "neutre", "Ils reviendront avec des bottes, un fusil qu'on leur reprendra, et l'habitude de se lever à cinq heures. J'en ai vu revenir de pires de la Reichswehr. Ils feront de bons baillis, dans dix ans. Ceux qui reviendront."),
    SI(ducLa, [
      D("duc", "neutre", "Mon grand-père a levé trois cents hommes pour Reyon contre les Targaiens. Il en est revenu cent quatre-vingts. On a donné leurs noms à une rue. La rue existe encore, derrière les tanneries. Plus personne ne sait pourquoi elle s'appelle comme ça."),
      N("Il dit ça sans se tourner vers personne, comme s'il pensait tout haut. Le chapelain l'écrit quand même.")
    ]),
    N("On parle une heure. Puis tout le monde regarde Adelheid, parce que c'est à elle que la Direktorin a parlé, et parce que c'est elle qui répondra si ça ne va pas."),
    CHOIX([
      { t: "Des volontaires d'abord, payés trois sous la journée par le trésor en plus de la solde, avec une terre au retour. Le tirage au sort pour compléter.", tag: "Volontaires", effets: { alexandra: 1, fn: et(k("pays", 2), e => { K(e).leveeMode = "volontaires"; }) }, suite: [
        A("neutre", e => "Trois sous par jour de service, payés à la famille, chaque samedi, par le trésor de " + pays(e) + ". Et une terre au retour, sur le domaine. Ceux qui viennent d'eux-mêmes partent les premiers."),
        D("tresorier", "neutre", e => "Trois sous, " + levee(e) + " hommes, cent vingt jours jusqu'en avril. Je vous ferai le calcul. Il ne vous plaira pas. Il ne me plaît déjà pas."),
        N(e => "Il se présente " + Math.round(levee(e) * 0.55) + " volontaires en dix jours. Des cadets sans terre, des journaliers, quelques gars de " + (C(e).ostrelle === "installes" || C(e).ostrelle === "route" ? "chez les gens d'Ostrelle, qui veulent une terre à eux et pas celle de Sorel, " : "la vallée haute, ") + "et deux fils de baillis qui veulent faire comme les Allemands. Pour le reste, on tire au sort, bailliage par bailliage, dans un chapeau.")
      ] },
      { t: "Le tirage au sort, bailliage par bailliage, devant tout le monde. Pas d'exemption, même pour les fils des seigneurs.", tag: "Le sort", effets: { fn: et(k("pays", 1), k("eva", 1), e => { K(e).leveeMode = "sort"; }) }, suite: [
        A("neutre", "Un tirage au sort dans chaque bailliage, le même dimanche, à la sortie de la messe. Les noms dans une urne, un enfant tire. Pas d'exemption, sauf les fils uniques des veuves. Les fils des seigneurs aussi."),
        N("Deux barons protestent. Un troisième fait remarquer qu'à Germie, Ferrand ne lève jamais les fils des barons, et qu'on a vu ce que ça a donné au pré. Le chapelain écrit tout, y compris ça."),
        N("Le 17, dans quarante églises, un enfant tire des noms d'une urne. Dans l'une d'elles, le premier nom tiré est celui du fils du bailli. Dans une autre, c'est celui d'un homme déjà mort à Hautbois, qu'on avait oublié de rayer. On recommence. Personne ne rit.")
      ] },
      { t: "Les familles suspectes d'abord : les Fosses, les hommes de Brécy, ceux qui ont crié à la foire. Le pays sera plus calme sans eux.", tag: "Les suspects", effets: { alexandra: -2, fn: et(k("eva", 2), k("pays", -2), k("romen", 1), e => { K(e).leveeMode = "suspects"; }) }, suite: [
        A("neutre", e => "On commence par ceux qui nous causeront des ennuis cet hiver. " + (C(e).fosses ? "Les Fosses. " : "") + "Les tenanciers de Brécy. Ceux que les baillis ont signalés. On complète au sort."),
        D("karl", "rireMoqueur", "La Direktorin appelle ça faire d'une pierre deux coups. Elle le fait à Trières depuis l'été."),
        SI(e => e.traits.empathie >= 12, [
          D("alexandra", "neutre", e => "Ils sauront pourquoi ils ont été pris, " + appel(e) + ". Et leurs familles aussi. Ils n'auront plus rien à perdre, ici.")
        ], [
          N("Alexandra écrit la décision sans rien dire. Elle la relit, la signe, et passe au point suivant.")
        ]),
        N("Les listes circulent avant même d'être affichées. Aux Fosses, trois familles partent vers le nord la semaine suivante, avec leurs bêtes, avant que les soldats de la levée arrivent.")
      ] }
    ]),
    SORT("tresorier"), SORT("karl"), SORT("alexandra"),
    ALLER("c14r_depart")
  ]);

  LC.scene("c14r_depart", { acte: 66, lieu: "cour-recrues", nomLieu: "La cour basse, le 24 novembre", tenue: "colonie", garde: "faible", presents: [] }, [
    N(e => "Les camions de Trières arrivent le 23 au soir, six camions et un fourgon de vivres, avec un sergent de la Colonie qui a les listes. Le 24 au matin, " + (K(e).enDeuxFois ? Math.round(levee(e) / 2) : levee(e)) + " hommes attendent dans la cour basse, par bailliage, avec un sac chacun. Il a gelé pendant la nuit. Ils tapent des pieds."),
    N("Les familles sont restées derrière la grille, sur ordre du sergent. Elles ne crient pas. Une femme a apporté une marmite de soupe et la passe à travers les barreaux, louche par louche, à qui en veut."),
    ENTRE("alexandra", "neutre"),
    SI(e => e.traits.empathie >= 12, [
      N("Alexandra descend dans la cour. Elle passe dans les rangs, bailliage par bailliage. Elle connaît un nom sur trois, et elle demande les autres. À un garçon de Malbec, elle demande s'il a fini de rentrer le bois de sa mère avant de partir. Il dit que non. Elle le fait noter, pour que le bailli s'en occupe."),
      EFFETS({ fn: k("pays", 1) })
    ], [
      N("Alexandra se tient sur les marches, en manteau, à côté du sergent. Elle ne bouge pas pendant l'appel, qui dure une heure et vingt minutes. À la fin, elle a les lèvres bleues. Les hommes l'ont vue rester.")
    ]),
    ENTRE("clovis", "neutre"),
    N("Clovis est dans la cour aussi. Il a quinze ans depuis l'été, il a la taille d'un homme et pas encore la figure. Il a mis le manteau de cuir de son père, trop large aux épaules."),
    D("clovis", "neutre", e => "Je pourrais partir avec eux, " + appel(e) + ". Le fils de Thomas le forgeron a mon âge, il a menti sur sa date de naissance, personne n'a rien dit. Il y a des Allemands de dix-sept ans dans les chars. Je les ai vus au défilé."),
    CHOIX([
      { t: "« Ta sœur a besoin d'un héritier vivant, pas d'un caporal. Tu restes. »", tag: "L'héritier", effets: { fn: e => { K(e).clovis = "reste"; } }, suite: [
        A("neutre", "Ta sœur n'a pas d'enfant, Clovis. Si elle meurt cet hiver d'une fièvre ou d'un couteau, tu es le seul qui empêche Ferrand ou l'empereur de mettre leur homme à sa place. C'est ça, ton service."),
        D("clovis", "moue", "Je sais. Elle me le dit tous les jours. Je voulais juste l'entendre dire par quelqu'un qui ne m'aime pas autant."),
        N("Il reste. Il aide le sergent à faire l'appel du bailliage de Malbec, parce qu'il lit plus vite que lui les noms d'ici.")
      ] },
      { t: "« Je te prends avec moi cet hiver. Tu verras ce que c'est, une frontière, sans fusil. »", tag: "Avec moi", effets: { alexandra: 1, fn: e => { K(e).clovis = "avec"; } }, suite: [
        A("neutre", "Pas avec eux. Avec moi. Je pars au nord en décembre. Tu porteras les cartes et tu fermeras ta bouche devant les officiers. Si tu tiens jusqu'au retour, on en reparlera."),
        D("clovis", "surprise", "Ma sœur sera d'accord ?"),
        A("neutre", "Non. Je m'en occupe."),
        N("Alexandra n'est pas d'accord. Elle le dit à Adelheid le soir même, dans l'étude, porte fermée. Puis elle dit oui, à condition qu'il prenne le manteau de laine et pas celui de cuir.")
      ] }
    ]),
    SORT("clovis"),
    SI(lichtIci, [
      ENTRE("licht", "neutre"),
      N("Licht est venu avec le demi-chenillé, pour l'escorte jusqu'à la borne d'Ostrelle. Il dit bonjour à tout le monde, au sergent, aux gardes, à la femme à la marmite. Il parle la langue d'ici avec un accent de Poméranie qui fait rire les gamins de la levée, et il les laisse rire."),
      D("licht", "neutre", "Il y en a un, au fond, qui m'a demandé si c'était vrai qu'en Allemagne il y a des maisons de vingt étages. Je lui ai dit oui. Il ne m'a pas cru. Je ne lui en veux pas, à son âge je ne croyais pas aux châteaux."),
      SORT("licht")
    ]),
    N("À neuf heures et demie, le sergent fait monter les hommes. Les camions démarrent l'un après l'autre. Derrière la grille, la femme à la marmite a fini sa soupe. Elle racle le fond avec la louche, longtemps, pour faire quelque chose."),
    SI(e => K(e).leveeMode === "suspects", [
      N("Sur le côté du troisième camion, quelqu'un a écrit à la craie, dans la langue d'ici : « Les Fosses ne reviennent pas. » Le sergent ne sait pas lire la langue d'ici. Le chauffeur non plus. Le camion part avec l'inscription.")
    ]),
    D("alexandra", "neutre", e => "Mon père disait qu'on ne compte pas les hommes qui partent, " + appel(e) + ". Qu'on compte ceux qui reviennent, et que c'est assez dur comme ça."),
    A("neutre", "Ici, on compte les deux. C'est la Colonie."),
    SORT("alexandra"),
    ALLER("c14r_tournee")
  ]);
})();
