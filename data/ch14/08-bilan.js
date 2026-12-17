/* Chapitre XIV — bilan, âge d'Alexandra (16 ans jusqu'en janvier, 17 ensuite) et sa tenue. */
(function () {
  const LC = window.LA_COLONIE;
  const tenue = e => e.drapeaux.vermhen ? 'reine' : 'duchesse';
  const apres = /^c14r_(anniversaire|lettre|canal|nord|aumont|degel|remparts|radio_fin)/;
  Object.keys(LC.scenes).filter(id => /^c14/.test(id)).forEach(id => {
    LC.scenes[id].age = apres.test(id) ? 17 : 16;
    if (LC.scenes[id].tenueAlex == null) LC.scenes[id].tenueAlex = tenue;
  });

  LC.bilans[14] = function (e) {
    const d = e.drapeaux, c = d.c14, l = [];
    if (!c) return ["À suivre."];
    const pays = d.vermhen ? "Vermhen" : "le duché";
    l.push({ obeir: "Tu as accepté la levée telle que la Direktorin la demandait.", deux: c.enDeuxFois ? "Tu as obtenu que la levée parte en deux fois." : "Tu as demandé que la levée parte en deux fois. Refusé.", fusils: c.fusils ? "Tu as obtenu cent cinquante fusils en échange de la levée." : "Tu as demandé des fusils en échange de la levée. Refusé." }[c.radio] || "");
    l.push({ volontaires: `${c.levee} hommes levés, volontaires d'abord.`, sort: `${c.levee} hommes levés, tirés au sort.`, suspects: `${c.levee} hommes levés, en commençant par les suspects.` }[c.leveeMode] || "");
    l.push({ reste: "Clovis est resté au château.", avec: "Clovis t'a accompagnée au col." }[c.clovis] || "");
    l.push({ alexandra: c.veuveRachat ? "Pour la vache de Marthe Viel, Alexandra a fait racheter les bêtes des veuves par le trésor." : "Alexandra a jugé seule l'affaire de la vache de Marthe Viel.", adel: "Tu as soufflé à Alexandra le jugement de la vache de Marthe Viel." }[c.veuve] || "");
    l.push({ grain: "Le budget de l'hiver est allé aux greniers.", dispensaire: "Le budget de l'hiver est allé au dispensaire.", route: "Le budget de l'hiver est allé à la route." }[c.budget] || "");
    l.push({ ferme: "Au col, tu as posé un ultimatum à Severan.", echange: "Au col, tu as échangé la tour contre le péage du sel.", commission: "Au col, tu as obtenu une commission d'arpenteurs pour avril.", menti: "Au col, tu as menti dans ton rapport." }[c.col] || "");
    l.push({ non: "Tu as dit à Alexandra que tu ne regrettais pas.", parfois: "Tu as dit à Alexandra que tu regrettais certains jours.", souvenir: "Tu as rappelé à Alexandra le premier soir, au banquet." }[c.regret] || "");
    const vu = c.montree === true ? "Alexandra t'a montré la lettre de l'empereur." : c.montree === "tard" ? "Alexandra t'a montré la lettre de l'empereur quand tu la lui as demandée." : c.cachee === "tiroir" ? "Tu as lu la lettre de l'empereur dans le tiroir d'Alexandra." : "";
    l.push(vu);
    l.push({ direktorin: "La lettre de l'empereur est partie chez la Direktorin.", brulee: "La lettre de l'empereur a été brûlée.", reponse: "Alexandra a répondu à l'empereur, en latin.", ignoree: "La lettre de l'empereur est restée sans réponse." }[c.lettre] || "");
    if (c.menti) l.push("Alexandra t'a menti sur la lettre.");
    l.push({ ferme: "Le canal du sel est fermé.", vide: "Le canal du sel ne porte plus rien.", piege: "Le canal du sel sert de piège à Romen.", sansElle: "Le canal du sel sert à Alexandra, sans la Direktorin.", fils: "Le fils de Brécy garde le domaine.", domaine: "Le domaine de Brécy est allé à la couronne.", veuves: "Les terres de Brécy ont été partagées entre les veuves.", deux: "Les barons de Varonne et de Cuzac ont été livrés tous les deux.", entendre: "Tu as fait entendre les barons de Varonne et de Cuzac.", refus: "Tu as refusé de livrer les barons de Varonne et de Cuzac.", lue: "La lettre de Brécy a été lue en conseil.", surveille: "La lettre de Brécy a été suivie jusqu'au bout.", repondu: "Tu as répondu à la lettre de Brécy." }[c.canal] || "");
    l.push({ accueillis: `Les gens du nord ont été accueillis à ${pays}.`, trieres: "Les gens du nord sont partis travailler à Trières.", renvoyes: "Les gens du nord ont été renvoyés chez eux." }[c.refugies] || "");
    l.push({ promesse: "Tu as fait une promesse au duc d'Aumont.", direktorin: "Tu as envoyé le secrétaire d'Aumont à la Direktorin.", arrete: "Le secrétaire d'Aumont a été arrêté." }[c.aumont] || "");
    l.push({ solide: `La Direktorin juge que ${pays} tient.`, tendu: `La Direktorin juge que ${pays} tient comme une corde trop tirée. Un commissaire viendra en avril.`, fissure: `La Direktorin envoie un commissaire et une section à Vermillon en avril.` }[d.fin14] || "");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("À suivre.");
    return l.filter(Boolean);
  };
})();
