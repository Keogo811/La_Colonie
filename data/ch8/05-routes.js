/* Chapitre VIII — Acte 35 : les routes. Les postes de contrôle, les demandes de Karl, la garnison au château, la nuit. */
(function () {
  const LC = window.LA_COLONIE;
  const { d, appel, Appel, rom, licht, ducMort, col } = LC.c8;
  const vac = e => !!d(e).vacances;
  const vassal = e => d(e).vassal === "germie";

  LC.scene("c8_routes", { acte: 35, titre: "Les Routes", lieu: "route-controle", nomLieu: "La route de Trières, à l'entrée du duché", tenue: "colonie", garde: "faible", presents: [] }, [
    N("Le retour au duché prend deux heures de plus qu'à l'aller. À cause des barrières."),
    N("Il y en a quatre sur la route de Trières. Une barrière peinte en rouge et blanc, des sacs de sable, une guérite, un panneau en deux langues : « Feldgendarmerie — Contrôle des personnes et des marchandises. » Deux soldats de la Colonie à chaque poste. Une plaque de métal en croissant sur la poitrine, au bout d'une chaîne. Ils contrôlent tout ce qui passe."),
    ENTRE("soldat-colonie", "neutre"),
    SI(vac, [ENTRE("alexandra", "neutre"), N("Alexandra regarde la première barrière par la vitre du Kübelwagen. Elle était partie il y a dix jours. Elle n'était pas là."), D("alexandra", "neutre", e => "Ils ont fait ça en dix jours, " + appel(e) + " ?")], [N("Elle était partie trois jours. À la première barrière, la peinture rouge est encore fraîche ; un soldat a des traces blanches sur les mains.")]),
    P("Le Gouverneur a signé les demandes de Karl pendant que nous regardions des chevaliers rouges. Ou avant. Ou il les avait signées depuis des mois, et il attendait que je sois loin pour qu'on les pose."),
    N("Au deuxième poste, une charrette de paysan attend devant la barrière. Un vieil homme, une jeune femme, des sacs de grain. Le soldat ouvre les sacs avec une baïonnette, un par un. Le grain coule sur la route. La jeune femme le ramasse à genoux, poignée par poignée."),
    V("Le vieil homme", "C'est pour le moulin de Saint-Ours, monsieur. C'est notre grain. On l'a toujours porté par cette route."),
    V("Le soldat", "Papiers."),
    V("Le vieil homme", "Des papiers ? Pour du grain ?"),
    CHOIX([
      { t: "Descendre de voiture. « Laissez passer. Je m'en porte garante. »", tag: "Intervenir", effets: { alexandra: 2, colonie: -1, soupcons: 2, traits: { empathie: 1 }, drapeaux: { grainPasse: true } }, suite: [
        A("neutre", "Laissez-les passer, Gefreiter. Je m'en porte garante. Leutnant Stein, de la mission de Vermillon."),
        V("Le soldat", "Jawohl, Frau Leutnant. Mais j'ai des ordres : pas de passage sans papiers."),
        A("neutre", "Vous avez maintenant un ordre de plus. Notez mon nom dans votre registre."),
        N("Il note. Il lève la barrière. Le vieil homme ne comprend pas ce qui s'est passé ; il remercie le soldat, pas la préceptrice."),
        P("Mon nom dans un registre de la Feldgendarmerie. Karl le lira demain. Le Gouverneur après-demain.")
      ] },
      { t: "Ne pas intervenir. Les règles sont neuves ; il faut qu'elles tiennent.", tag: "Les règles", effets: { colonie: 3, alexandra: -2, traits: { discipline: 1 } }, suite: [
        N("Adelheid reste dans la voiture. Le soldat renvoie la charrette. Le vieil homme fait demi-tour sur la route étroite, en trois manœuvres. La jeune femme a ramassé le grain qu'elle a pu. Il en reste sur la route, pour les oiseaux."),
        SI(vac, [D("alexandra", "colere", "Tu n'as rien fait."), A("neutre", "Les règles sont neuves, Sophie. Si je les casse le premier jour devant eux, elles ne tiendront jamais. Et ce sont des règles qui vont durer.")])
      ] },
      { t: "Expliquer au vieil homme comment obtenir les papiers. Au château, chez le greffier.", tag: "Expliquer", effets: { traits: { lucidite: 1 }, alexandra: 1, drapeaux: { papiersExpliques: true } }, suite: [
        A("neutre", "Grand-père. Les papiers se font au château, chez le greffier de la Colonie, à la salle du conseil. Le mardi et le jeudi. Ils sont gratuits. Dites que c'est Stein qui vous envoie."),
        V("Le vieil homme", "Gratuits ?"),
        A("neutre", "Gratuits. Pour l'instant."),
        N("Il hoche la tête, lentement. Ça, il comprend. On lui a toujours tout pris. Pour une fois, on lui explique comment on va le lui prendre.")
      ] }
    ]),
    SORT("soldat-colonie"), SI(vac, [SORT("alexandra")]),
    ALLER("c8_capitaine")
  ]);

  LC.scene("c8_garnison", { acte: 35, lieu: "salle-conseil", nomLieu: "La salle du conseil, les demandes de Karl", tenue: "colonie", garde: "moyenne", presents: ["karl:neutre", "capitaine:neutre"] }, [
    N("Karl a convoqué le conseil pour le lendemain de leur retour. Il a une serviette de cuir noir. La même que pour le plan. Plus mince."),
    SI(ducMort, [ENTRE("alexandra", "neutre"), ENTRE("duchesse", "neutre")], [ENTRE("duc", "neutre"), ENTRE("alexandra", "neutre")]),
    D("karl", "neutre", "Trois demandes. Elles viennent du Gouverneur. Elles sont signées. Je vous les lis pour la forme."),
    D("karl", "neutre", "Un : une section de vingt hommes de la Colonie cantonnée dans l'enceinte du château. La tour est suffira. Deux : un poste de radio permanent dans la tour est, avec deux opérateurs. Trois : un nid de mitrailleuse au-dessus de la porte principale. Pour la protection du duché, naturellement."),
    D("capitaine", "colere", "Une mitrailleuse au-dessus de notre porte. Tournée vers où, Oberleutnant ? Vers l'extérieur, ou vers la cour ?"),
    D("karl", "rireMoqueur", "Elle tourne, capitaine. C'est tout l'intérêt d'une mitrailleuse."),
    SI(vassal, [
      D("alexandra", "determination", "Le roi Ferrand a interdit les soldats étrangers armés dans ce château. C'est la condition de l'hommage."),
      D("karl", "neutre", "Le roi Ferrand est à Varenne. La tour est, elle, est ici. Et je ne vous demande pas de l'écrire à Varenne. Je vous demande de ne pas l'écrire du tout. Vingt hommes, ça s'habille en palefreniers. Une radio, ça tient dans une malle. Seule la mitrailleuse se voit, je vous l'accorde. On la mettra plus tard."),
      P("Il propose de mentir à Germie. Ce n'est pas une demande de la Colonie. C'est une demande de trahison, adressée à un vassal, par un étranger, dans la propre salle de son suzerain. Si Ferrand l'apprend, il reviendra. Avec ses cinq mille hommes et une bonne raison.")
    ]),
    SI(ducMort, [D("alexandra", "neutre", e => "Et toi, " + appel(e) + " ? Tu savais ?")], [D("duc", "fatigue", "Mademoiselle Stein. Encore une fois. Vous étiez à Trières. Vous saviez ?")]),
    CHOIX([
      { t: "« Accordez tout. Vingt hommes dans la tour, c'est vingt hommes de plus entre vous et Germie. »", tag: "Soutenir Karl", effets: { colonie: 6, alexandra: -3, rel: { karl: 2 }, drapeaux: { garnisonChateau: "tout" } }, suite: [
        A("neutre", "Je ne savais pas. Mais accordez tout. Vingt hommes dans la tour, c'est vingt hommes de plus entre vous et Germie. Et une radio, c'est Trières à une minute au lieu de quatre heures. La mitrailleuse, vous la détesterez. Vous la détesterez moins le jour où elle tirera dans le bon sens."),
        D("karl", "joie", "Stein. Deux fois en un mois. Je vais finir par le dire au Gouverneur en entier."),
        SI(ducMort, [D("alexandra", "triste", "D'accord. Mais c'est la dernière chose que je signe sans la lire deux fois.")], [D("duc", "triste", "…Faites. Et que ce soit la dernière.")]),
        P("Ce ne sera pas la dernière. Ils le savent. Moi aussi.")
      ] },
      { t: "« Refusez. La tour est le cœur du château. Un duché qui y laisse entrer vingt fusils n'a plus de cœur. »", tag: "Refuser", effets: { colonie: -6, alexandra: 3, soupcons: 5, rel: { karl: -3 }, drapeaux: { garnisonChateau: "refus" } }, suite: [
        A("neutre", "Je ne savais pas. Et je vous conseille de refuser. La tour est le cœur du château. Un duché qui y laisse entrer vingt fusils étrangers n'a plus de cœur. La Colonie a les routes. Ça suffit pour le protéger. Ça suffit pour le tenir, aussi."),
        D("karl", "colereFroide", "Fräulein Stein. Vous conseillez à un duché protégé de refuser une demande signée du Gouverneur."),
        A("neutre", "Je conseille à un duché protégé de rester un duché, Oberleutnant. Sinon, il n'y a plus rien à protéger. Seulement une caserne."),
        D("karl", "neutre", "…Je transmettrai. Je commence à avoir l'habitude de transmettre vos phrases."),
        SI(ducMort, [D("alexandra", "determination", "Refusé. Par la duchesse de Vermillon. Écrivez-le comme ça.")], [D("duc", "neutre", "Refusé. Avec nos remerciements au Gouverneur pour sa sollicitude.")]),
        P("Karl range la serviette. Il ne me regarde pas. Il me range, moi aussi, dans un dossier plus mince.")
      ] },
      { t: "« La radio, oui. Les hommes, dans la basse-cour, pas dans la tour. La mitrailleuse, jamais. »", tag: "Compromis", effets: { colonie: 2, alexandra: 1, traits: { lucidite: 1 }, drapeaux: { garnisonChateau: "compromis" } }, suite: [
        A("neutre", "Je ne savais pas. Mais je vous propose ceci. La radio, oui : elle vous sert autant qu'à eux. Les vingt hommes, oui, mais dans la basse-cour, près des écuries, pas dans la tour. Ils gardent les routes, pas votre chambre. La mitrailleuse, jamais. Pas au-dessus de votre porte."),
        D("karl", "neutre", "Le Gouverneur a signé trois demandes. Vous m'en rendez une et demie."),
        A("neutre", "Le Gouverneur aime les choses qui coûtent zéro balle, Oberleutnant. Une mitrailleuse au-dessus d'une porte, ça coûte une révolte, tôt ou tard. Dites-lui ça. Il comprendra."),
        D("karl", "exaspere", "…Il comprendra. C'est bien le problème avec lui : il comprend toujours."),
        SI(vassal, [D("capitaine", "neutre", "Et Germie ?"), A("neutre", "Germie verra des palefreniers très bien nourris. Il fera semblant de ne pas les voir. Il fait semblant depuis trente ans avec sa femme.")])
      ] }
    ]),
    SORT("karl"), SORT("capitaine"),
    SI(ducMort, [SORT("duchesse"), SORT("alexandra")], [SORT("duc"), SORT("alexandra")]),
    ALLER("c8_karl_prive")
  ]);

  LC.scene("c8_nuit", { acte: 35, lieu: "muraille-nuit", nomLieu: "Les remparts, une nuit d'été", tenue: "colonie", nuit: true, garde: "faible", presents: [] }, [
    N("Une nuit d'été. Il fait doux. Du chemin de ronde, on voit au loin, sur la route de Trières, la lueur blanche d'un projecteur au premier poste de contrôle. Une étoile de plus, posée par terre."),
    ENTRE("alexandra", "neutre"),
    N("Alexandra la rejoint. Elle ne demande pas la permission. Elle ne l'a jamais demandée, depuis l'hiver."),
    SI(e => d(e).garnisonChateau === "tout", [N("Au-dessus de la porte principale, il y a déjà des sacs de sable. Pas encore la mitrailleuse. Elle viendra mardi.")]),
    SI(e => d(e).garnisonChateau === "compromis", [N("En bas, dans la basse-cour, des soldats de la Colonie jouent aux cartes à la lumière d'une lampe à pétrole, près des écuries. Un cheval passe la tête par la porte de son box pour les regarder.")]),
    SI(e => d(e).garnisonChateau === "refus", [N("La tour est est vide. On y entend seulement le vent, et un hibou. C'est un luxe. Il coûtera quelque chose. On ne sait pas encore quoi.")]),
    D("alexandra", "neutre", e => "Il y a un an, " + appel(e) + ", il n'y avait pas une seule lumière sur cette route."),
    A("neutre", "Il y avait des lanternes. Celles des collecteurs de Reyon."),
    D("alexandra", "neutre", "C'est vrai. Je les avais oubliées."),
    SI(vac, [
      N("Elle sort de sa poche un petit parapluie en papier. Rose, un peu froissé. Elle le fait tourner entre ses doigts."),
      D("alexandra", "joie", "Trières était belle. Je ne pensais pas qu'elle serait belle. Je pensais qu'elle serait juste… forte."),
      A("neutre", "Elle est belle parce qu'elle est forte. Ça va ensemble, chez nous."),
      D("alexandra", "neutre", "Et chez nous ? Ici ?"),
      A("neutre", "Ici, ça ne va pas encore ensemble. C'est toi qui décideras si ça ira.")
    ], [
      D("alexandra", "neutre", "Tu es revenue."),
      A("neutre", "On me l'a dit."),
      D("alexandra", "joie", "Tant mieux. Je n'aime pas quand on ne te le dit pas.")
    ]),
    SI(e => (d(e).romLicht || 0) >= 2.5, [
      N("Elle a aussi une lettre, dans l'autre poche. L'écriture ronde et appliquée de Licht. Elle ne la montre pas. Elle pose juste la main dessus, à travers le tissu, quand elle parle de Trières."),
      P("Je connais cette lettre sans l'avoir lue. Elle contient une liste. Il y a toujours une liste.")
    ]),
    SI(e => (d(e).romGermie || 0) >= 2.5, [
      N("Elle regarde aussi, parfois, vers l'ouest. Vers Varenne. Elle croit que personne ne le remarque."),
      P("Le cadet d'Aubrecourt écrit encore. Mal orthographié, vrai. Germie a le titre, la Colonie a les routes, et un garçon de dix-sept ans a quelque chose que ni l'un ni l'autre n'ont.")
    ]),
    D("alexandra", "neutre", e => "Dis-moi la vérité, " + appel(e) + ". Pas un conseil. La vérité. Tout ça, les routes, l'école, la radio, Trières… ça finira comment ?"),
    CHOIX([
      { t: "« Je ne sais pas. »", tag: "Ne pas savoir", effets: { alexandra: 2, traits: { lucidite: 1 } }, suite: [
        A("neutre", "Je ne sais pas, Sophie."),
        D("alexandra", "surprise", "Tu sais toujours."),
        A("neutre", "Je savais. Avant Romen. Avant Vahl. Avant le gâteau. Maintenant il y a trop de gens qui comptent en même temps, et ils ne comptent pas tous la même chose.")
      ] },
      { t: "« Bien, si tu le mérites. Ma patrie aime ceux qui la méritent. »", tag: "Mériter", effets: { colonie: 2, traits: { discipline: 1 } }, suite: [
        A("neutre", "Bien, si tu le mérites. Ma patrie est dure, Sophie. Mais elle n'est pas un monstre : elle aime ceux qui la méritent. Mon père l'a méritée. Moi aussi. Toi, tu es en train."),
        D("alexandra", "neutre", "Et ceux qui ne la méritent pas ?"),
        A("neutre", "Ils apprennent. Ou ils restent sur le bord de la route, avec leur grain."),
        P("Je le crois. Ce soir, je le crois un peu moins qu'hier.")
      ] },
      { t: "« Ça finira par toi. C'est la seule chose dont je sois sûre. »", tag: "Toi", effets: { alexandra: 3, famille: 1, traits: { empathie: 1 } }, suite: [
        A("neutre", "Ça finira par toi. Le Gouverneur, Vahl, Germie, Romen : ils te regardent tous. Ils ont tous besoin que tu dises oui à quelque chose. Un jour, tu diras oui à l'un d'eux. Ou non à tous. Ce jour-là, ça finira."),
        D("alexandra", "neutre", "Et toi, tu seras où, ce jour-là ?"),
        A("neutre", "Près de toi. C'est ma mission."),
        D("alexandra", "joie", "Tu dis toujours ça."),
        A("neutre", "Ça reste vrai.")
      ] }
    ]),
    N("Elles restent sur le rempart jusqu'à ce que le projecteur, au loin, s'éteigne. Il s'éteint à minuit précis. Quelqu'un, à Trières, a appuyé sur un bouton."),
    SORT("alexandra"),
    FIN()
  ]);


  LC.bilans[8] = function (e) {
    const l = [], d = e.drapeaux;
    if (d.vassal === "germie") l.push("Sur ton conseil, Vermillon a prêté hommage à Ferrand de Germie.");
    l.push({ colonie: "Tu as fait refuser l'hommage au nom de la protection de la Colonie. Les Panzer sur la crête.", roi: "Tu as fait offrir le roi de Reyon à Ferrand. Un cadeau qui oblige.", mariage: d.fiance === "licht" ? "Tu as fiancé Alexandra à ton frère, pour gagner un an." : "Tu as fiancé Alexandra à un officier imaginaire, pour gagner un an.", traite: "Tu as retourné à Ferrand sa propre lettre : une alliance, pas un hommage." }[d.refus] || "");
    l.push({ ecole: "Priorité du plan : l'école et le dispensaire.", routes: "Priorité du plan : la route et la gendarmerie.", recensement: "Priorité du plan : le recensement et le cadastre." }[d.priorite] || "");
    if (d.alexDecideRecensement) l.push("Alexandra a exempté un garçon de seize ans, en disant la vérité.");
    else if (d.garconCouvert) l.push("Tu as fait écrire quatorze ans pour un garçon de seize.");
    l.push(d.vacances ? "Le Gouverneur t'a invitée dix jours à Trières, avec Alexandra et Licht." : "Trières : un rapport de trois jours, debout, onze minutes.");
    l.push({ vahl: "À Alexandra : Vahl pense à vous. Un avis, pas un camp.", gouverneur: "À Alexandra : le Gouverneur, au moins, on sait où il est.", neutre: "À Alexandra : ne choisis pas. Regarde." }[d.avisAdel] || "");
    l.push({ luger: "À la frontière de Romen, la cuirasse a arrêté ta balle de pistolet.", mauser: "À la frontière de Romen, ta balle de fusil a traversé la cuirasse.", refus: "À la frontière de Romen, tu as refusé de tirer." }[d.romenTest] || "");
    l.push({ tout: "Vingt soldats de la Colonie dans la tour est, une radio, une mitrailleuse.", refus: "Tu as fait refuser la garnison au château.", compromis: "La radio dans la tour, les soldats dans la basse-cour, pas de mitrailleuse." }[d.garnisonChateau] || "");
    l.push({ fidele: "Sous les étoiles, au Gouverneur : vous m'aurez.", eva: "Sous les étoiles, tu as parlé d'Eva Achenhaus au Gouverneur. Il a peur d'elle.", silence: "Sous les étoiles, tu n'as rien répondu au Gouverneur." }[d.confidence] || "");
    if (d.carteGermie) l.push("Anselme, le cartographe de Ferrand, t'a donné une carte de Varenne, fausse exprès.");
    if (d.sulfamides) l.push("Tu as obtenu des sulfamides pour le dispensaire. Vahl a dit : ne le dites pas au Gouverneur.");
    l.push(d.alexMoulin ? "La barrière du moulin : Alexandra a jugé les coupables elle-même." : d.enqueteMoulin ? "La barrière du moulin : tu as trouvé les coupables grâce au recensement, sans otages." : d.otagesMoulin ? "La barrière du moulin : dix otages, une semaine. Deux garçons au chantier pétrolier." : "");
    l.push({ gouverneur: "À Karl, avec un schnaps : du côté du Gouverneur.", elle: "À Karl, verre vide : du côté où elle survit.", question: "À Karl : « Et vous ? » Il prendra le thé, si la logique le prend." }[d.penchant8] || "");
    const rl = d.romLicht || 0, rg = d.romGermie || 0;
    if (rl >= 3) l.push("Alexandra garde une lettre de Licht dans sa poche.");
    else if (rl >= 1.5) l.push("Alexandra et Licht ont valsé, mal.");
    if (rg >= 2.5) l.push("Alexandra regarde parfois vers Varenne.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("À suivre.");
    return l.filter(Boolean);
  };
})();
