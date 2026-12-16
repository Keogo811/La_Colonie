/* Chapitre XIII — bilan, âge d'Alexandra (16 ans) et sa tenue : couronne si reine de Vermhen, tenue de guerre sinon. */
(function () {
  const LC = window.LA_COLONIE;
  const tenue = e => e.drapeaux.vermhen ? 'reine' : 'duchesse';
  Object.keys(LC.scenes).filter(id => /^c13/.test(id)).forEach(id => { LC.scenes[id].age = 16; if (LC.scenes[id].tenueAlex == null) LC.scenes[id].tenueAlex = tenue; });

  LC.bilans[13] = function (e) {
    const d = e.drapeaux, c = d.c13, l = [];
    if (!c) return ["À suivre."];
    const pays = d.vermhen ? "Vermhen" : "le duché";
    l.push({ verite: "Tu avais préparé Alexandra à dire la vérité à la Direktorin.", chiffres: "Tu avais fait apprendre des chiffres à Alexandra.", rien: "Tu n'avais pas préparé Alexandra." }[c.prep] || "");
    l.push({ avance: "À Marcy, la colonne de déportés a continué sa route.", arret: "À Marcy, tu as fait arrêter la colonne quarante minutes.", compte: "À Marcy, tu as fait compter la colonne." }[c.marcy] || "");
    l.push({ deux: "Vous êtes descendues toutes les deux dans la cave du puits sept.", seule: "Tu es descendue seule dans la cave du puits sept.", non: "Tu as refusé de descendre dans la cave du puits sept." }[c.cave] || "");
    l.push(`L'examen de la Direktorin : ${c.note} point${c.note > 1 ? "s" : ""}, il en fallait deux.` + (c.aSaPlace ? ` Tu as répondu ${c.aSaPlace > 1 ? "deux fois" : "une fois"} à la place d'Alexandra.` : ""));
    l.push({ bien: "Alexandra a récompensé Berthe devant tout le camp.", libre: "Alexandra a récompensé Berthe à sa façon.", adel: "Tu as récompensé Berthe à la place d'Alexandra." }[c.berthe] || "");
    l.push({ regle: "Les trois garçons d'Ostrelle ont été pendus.", vermhen: `Six cents prisonniers sont venus travailler à ${pays}, sous la responsabilité d'Alexandra.`, alexandra: c.garcon ? "Alexandra a sauvé le plus jeune des trois garçons d'Ostrelle." : "Alexandra a décidé du sort des trois garçons d'Ostrelle." }[c.evasion] || "");
    l.push({ trieres: "La poudrerie sera à Trières.", vermhen: `La poudrerie sera à ${pays}.`, partage: "La poudrerie est partagée entre Trières et Vermillon." }[c.usine] || "");
    l.push(c.ballon === "alex" ? "Tu es montée dans le ballon avec Alexandra." + (c.menti ? " Tu lui as menti, là-haut." : "") : c.ballon === "eva" ? "Tu es restée en bas avec la Direktorin." : "");
    if (c.lichtEcole === true) l.push("Licht part à l'école d'officiers.");
    else if (c.lichtEcole === false) l.push("Licht reste au sud.");
    l.push({ livres: "Les réfugiés d'Ostrelle ont été livrés à Hohlstein.", installes: "Les réfugiés d'Ostrelle ont été installés sur les terres de Sorel.", route: "Les réfugiés d'Ostrelle travaillent sur la route, avec une terre promise dans deux ans." }[c.ostrelle] || "");
    l.push({ baillis: "Les seigneurs fidèles sont devenus baillis, payés en argent, un greffier de la Colonie à côté.", terres: "Les seigneurs fidèles ont reçu des terres et des titres.", rien: "Les seigneurs fidèles n'ont rien reçu." }[c.fideles] || "");
    l.push({ prisonniers: "La route a été construite par les prisonniers de Hohlstein.", payes: "La route a été construite par des ouvriers payés.", corvee: "La route a été construite à la corvée." }[c.main] || "");
    l.push({ brule: "Le camp du typhus a été brûlé : soixante et onze morts.", medecin: "Le dispensaire de Trières a soigné le typhus : vingt-neuf morts." }[c.typhus] || "");
    l.push({ pendus: "Les meneurs des Fosses ont été pendus.", alexandra: "Alexandra est allée seule aux Fosses, et ils sont retournés au chantier.", pierre: "Aux Fosses, une pierre a tué un garde.", payes: "Les hommes des Fosses ont fini par être payés." }[c.fosses] || "");
    if (c.atelier === "garde") l.push("L'atelier de toluène a explosé : neuf morts.");
    l.push({ pages: "L'école du château forme les fils des seigneurs.", trieres: "Les fils des seigneurs sont partis à l'école de Trières.", concours: "L'école du château recrute au concours, filles comprises." }[c.ecole] || "");
    l.push({ montrer: "Tu as tout montré au Légat Severan.", surveiller: "Tu as fait surveiller le Légat Severan.", renvoyer: "Tu as renvoyé le Légat Severan.", vendre: "Tu as vendu de l'huile au Légat Severan." }[c.legat] || "");
    l.push(c.brecySort === "trieres" ? "Le sire de Brécy a été livré à Trières." : c.brecySort === "juge" ? "Le sire de Brécy a été décapité à la foire." : c.brecySort === "retourne" ? "Le sire de Brécy écrit à Romen sous ta dictée." : c.brecyFui ? "Le sire de Brécy s'est enfui à Romen." : "");
    if (c.attentat) l.push("Un homme a tenté de tuer Alexandra à la foire.");
    l.push({ vitrine: `La Direktorin a eu sa vitrine. ${d.vermhen ? "Vermhen" : "Le duché"} fait envie de l'autre côté des frontières.`, correct: "La Direktorin juge le travail correct. Pas suffisant pour la guerre.", fragile: `La Direktorin juge le travail fragile : ${d.vermhen ? "un royaume" : "un duché"} de plus.` }[d.fin13] || "");
    if (d.lichtMort12) l.push("Licht est mort au printemps.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("À suivre.");
    return l.filter(Boolean);
  };
})();
