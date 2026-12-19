/* Chapitre IX — bilan, âge d'Alexandra (15 ans) pour toutes les scènes du chapitre. */
(function () {
  const LC = window.LA_COLONIE;
  Object.keys(LC.scenes).filter(id => /^c9/.test(id)).forEach(id => { LC.scenes[id].age = 15; });

  LC.bilans[9] = function (e) {
    const l = [], d = e.drapeaux;
    if (d.route9 === "medieval") {
      const m = d.md9 || {};
      l.push(d.vassal === "germie" ? "Route médiévale : Ferrand, ton suzerain, et Vermillon ont chassé la Colonie du duché." : "Route médiévale : Vermillon et Germie ont chassé la Colonie du duché.");
      l.push("Alexandra t'a demandé pardon, et de rester. " + ({ patrie: "Tu lui as répondu que tu ne choisissais pas ton pays.", pardon: "Tu lui as refusé le pardon.", bottes: "Tu as lacé tes bottes sans répondre." }[m.refus] || "Tu as refusé."));
      l.push({ crosse: "Dans l'escalier de la tour, tu as assommé Guérin.", tir: "Dans l'escalier de la tour, tu as tué Guérin. Il venait t'ouvrir.", parole: "Guérin t'a ouvert la poterne du chemin de ronde." }[m.poterne] || "");
      l.push(m.blesses ? "Tu es retournée chercher Ostermann sous le feu. Il a vécu." : "Tu as laissé le blessé contre le mur de la baraque.");
      if (d.lichtVient) l.push(m.lichtChar === "adel" ? "Tu as couru jusqu'au char de Licht. Il t'a traitée de folle." : "Tu as fait tirer le mortier sur le char de Licht. Le blindage a tenu.");
      l.push("Le gisement est abandonné intact, sur ordre." + (m.magnetos ? " Ses six magnétos sont dans ton sac." : ""));
      l.push(((m.gue ? 288 : 280) - (m.pertes || 0)) + " Allemands sur 340 sont rentrés à Trières.");
      l.push(m.ludovic === "famille" ? "Ludovic a rejoint sa famille au camp de Hohlweg." : "Ludovic est parti vers les camps du nord. Tu n'as rien dit.");
      l.push("Le Gouverneur est revenu de Berlin avec la guerre ouverte, 1 800 hommes, six chars, huit obusiers et Brauer.");
      l.push("La Colonie sera une forteresse sur forteresse. Tu pars avec le premier groupe d'escarmouche, au rang.");
      l.push("Les jauges Alexandra et Soupçons se sont retirées. Il ne reste que la Colonie.");
    } else if (d.route9 === "independance" || d.fin9 === "independance" || d.fin9 === "medieval") {
      l.push(d.vassal === "germie" ? "Route de l'indépendance (en attente) : le duché sous Germie, la cour de Varenne." : "Route de l'indépendance (en attente) : le duché seul, Germie pour voisin.");
      l.push("Alexandra a quinze ans. Elle a ta taille, désormais.");
      l.push("La radio s'est tue après le dernier message du Gouverneur. La garnison est partie. Les canons se sont tus au quatrième jour.");
      l.push(d.resteDuche ? "Tu as refusé de suivre Karl à Trières. Ta mission est finie ; tu es restée quand même." : "Karl est parti seul à Trières, avec tes salutations au Gouverneur.");
      l.push({ germie: "Tu as conseillé d'accepter la garnison verte de Germie.", attendre: "Tu as conseillé d'attendre de savoir qui a gagné à Trières.", alexandra: "Alexandra a répondu seule au messager de Germie." }[d.fin9m] || "");
    } else {
      l.push("Alexandra a quinze ans. Elle a ta taille, désormais.");
      l.push({ guerre: "À Karl : la guerre ouverte est la bonne logique.", prudence: "À Karl : trois divisions, c'est un incendie.", obeir: "À Karl : je dirai ce que le Gouverneur demandera." }[d.avis9] || "");
      l.push({ libre: "À la conférence, Alexandra a cité le Gouverneur contre lui-même.", adel: "À la conférence, tu as répondu à la place d'Alexandra.", souffle: "À la conférence, Alexandra a dit qu'elle signerait ce que son peuple signerait." }[d.alexDiscours] || "");
      l.push({ garde: "Tu as gardé le secret de Vahl jusqu'à l'aube.", trahi: "Tu as couru prévenir le Gouverneur. Trop tard : l'heure avait été avancée.", brassard: "Tu as pris un brassard blanc, sans le mettre." }[d.secretVahl] || "");
      l.push(d.camp === "radicaux" ? "Tu as choisi les radicaux. Tu as défendu le Gouvernement." : "Tu as choisi les réformateurs. Tu as mis le brassard blanc.");
      l.push("Le Gouverneur est mort à la radio, le premier jour, à sept heures quatorze. « Heil Io. »");
      if (d.lichtMort) l.push({ entrepot: "Licht est mort dans l'entrepôt de l'intendance, en courant pour vous.", egouts: "Licht est mort dans la galerie 9, en retenant le lance-flammes.", char: "Licht est mort dans son char, la trappe fermée, comme il l'avait promis." }[d.lichtMortOu] || "Licht est mort.");
      else l.push("Licht est vivant.");
      if (d.camp === "reformateurs") {
        l.push({ seul: "Karl est mort seul, à son heure.", adel: "Tu as tué Karl. Bien tiré, comme à l'école.", alexandra: "Alexandra a laissé Karl mourir à son heure. Son cadeau d'adieu." }[d.karlFin] || "Karl est mort au parc des blindés.");
        l.push("Vahl est Gouverneur de Trières. Berlin a dit oui. « Méritez-la. »");
        l.push("Une enveloppe de Berlin t'attend, scellée.");
      } else {
        if (d.renduePortail) l.push("Au portail, tu t'es rendue avec Alexandra.");
        l.push("Le portail s'est ouvert de lui-même, dix-neuf jours trop tôt. La Direktorin Achenhaus en est sortie.");
      }
    }
    const rl = d.romLicht || 0, rg = d.romGermie || 0;
    if (!d.lichtMort && rl >= 3) l.push("Alexandra et Licht : une danse de la Saint-Jean promise, en sept étapes.");
    if (rg >= 2.5) l.push("Le cadet d'Aubrecourt écrit toujours. Mal orthographié.");
    const t = e.traits, f = Math.floor; if (!d.rupture) l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    return l.filter(Boolean);
  };
})();
