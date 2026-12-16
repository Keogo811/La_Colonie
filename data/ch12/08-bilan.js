/* Chapitre XII — bilan, âge d'Alexandra (16 ans) et sa tenue de guerre pour toutes les scènes du chapitre. */
(function () {
  const LC = window.LA_COLONIE;
  Object.keys(LC.scenes).filter(id => /^c12/.test(id)).forEach(id => { LC.scenes[id].age = 16; if (LC.scenes[id].tenueAlex == null) LC.scenes[id].tenueAlex = 'duchesse'; });

  LC.bilans[12] = function (e) {
    const l = [], d = e.drapeaux, b = d.b12;
    if (!b) return ["À suivre."];
    const issue = LC.c12.issue(e);
    l.push({ tenir: "Tu avais promis à la Direktorin de tenir.", battre: "Tu avais promis à la Direktorin de battre Ferrand.", conquerir: "Tu avais promis à la Direktorin Varenne et l'est de Germie." }[b.ambition]);
    l.push({ tenu: "Germie est repartie en ordre par le col.", deroute: "L'armée de Germie s'est débandée.", ecrase: "L'armée de Germie a été détruite : plus de trois mille prisonniers." }[issue]);
    if (b.baionnette) l.push("Les munitions ont manqué le troisième jour. La colonne s'est battue à la baïonnette.");
    l.push({ vises: "Les tonneaux de pétrole de Germie ont sauté chez eux.", attendus: "Un tonneau a atteint la casemate nord.", sortie: "Kröger est allé chercher les tonneaux dans le fossé." }[b.tonneaux] || "");
    if (b.galva) l.push({ colonie: "La colonne a mené la poursuite, sous le drapeau de la Colonie.", duche: "Alexandra a mené la poursuite.", deux: "Les deux drapeaux ont mené la poursuite côte à côte." }[b.galva]);
    if (b.envahir) l.push(b.varennePrise ? "Saint-Lié et Varenne ont été prises." : "Saint-Lié a été prise. Varenne a tenu.");
    if (b.collabo === "maire") l.push("Le meunier de Saint-Lié porte le brassard de la Colonie.");
    if (b.anselme === "prevot") l.push("Anselme est prévôt de Varenne.");
    l.push({ treve: "Trêve d'un an avec Ferrand.", rien: "Pas de paix avec Ferrand.", indemnite: "Ferrand paie trente mille écus et livre Sorel.", vallee: "Ferrand cède la vallée haute de la Sorne.", rachat: "Ferrand a racheté Varenne cinquante mille écus.", varenne: "Varenne reste à la Colonie, sans traité.", reyon: "Ferrand a cédé Reyon pour récupérer Varenne." }[b.paix] || "");
    if (b.paix === "reyon") l.push(d.vermhen ? "Le royaume de Vermhen est proclamé. Alexandra est reine, tu es sa première conseillère." : "Alexandra est duchesse de Vermillon et de Reyon.");
    l.push(b.morts.length ? "Morts : " + b.morts.join(", ") + "." : "Aucun de ceux que tu connaissais n'est mort.");
    if (d.lichtMort12) l.push("Licht est mort dans son char, au milieu du pré.");
    else if (!d.lichtMort) l.push("Licht est vivant.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("À suivre.");
    return l.filter(Boolean);
  };
})();
