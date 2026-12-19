/* Chapitre X — bilan, âge d'Alexandra (16 ans) pour toutes les scènes du chapitre. */
(function () {
  const LC = window.LA_COLONIE;
  Object.keys(LC.scenes).filter(id => /^c10/.test(id)).forEach(id => { LC.scenes[id].age = 16; });

  LC.bilans[10] = function (e) {
    const l = [], d = e.drapeaux;
    if (d.fin10 === "eva") {
      l.push("La Direktorin Achenhaus a repris Trières. Quatre-vingt-trois réformateurs fusillés contre le bunker, les autres au bataillon de travail.");
      l.push({ eva: "La Direktorin a exécuté Vahl elle-même.", adel: "Tu as exécuté Vahl. Il t'a demandé de bien viser.", alexandra: "Alexandra a exécuté Vahl. Vermillon n'a plus rien à prouver." }[d.vahlTireur] || "");
      l.push("Il n'y a plus de Gouverneur : Berlin commande Trières directement, par la Direktorin. Le caporal Heller a tenté de passer chez les médiévaux ; elle l'a interrogé, puis exécuté elle-même.");
      l.push("Tu es Oberleutnant, au même grade que Karl. Vous écrivez vos rapports séparément.");
      l.push({ trois: "Kröger, Pfeiffer et Dorn ont été fusillés au fossé est.", "dorn-ecrit": "Tu as épargné Dorn, et tu l'as écrit. La Direktorin a accepté tes raisons.", "dorn-cache": "Tu as caché Dorn. La Direktorin l'a retrouvé à Varenne." }[d.sectionSort] || "");
      l.push({ brulee: "Tu as brûlé la lettre de Vogel sans la lire.", remise: "Tu as remis la lettre de Vogel à la Direktorin, sans l'ouvrir.", lue: "Tu as lu la lettre de Vogel, puis tu l'as brûlée." }[d.lettreVogel] || "");
      l.push("Konrad Vogel, le verrier, est mort dans son atelier.");
      l.push({ tuee: "Fräulein Haller est morte.", signalee: "Fräulein Haller enseigne toujours. La Direktorin a décidé.", omise: "Tu as retiré le nom de Fräulein Haller. La Direktorin l'avait déjà." }[d.hallerSort] || "");
      l.push(d.rapportEva === "tout" ? "Ton rapport disait tout. La Direktorin veut que ça continue." : "Ton rapport disait la mission. La Direktorin savait le reste.");
    } else if (d.fin10 === "vahl") {
      l.push("Vahl gouverne Trières. Le procès de la rue des Tanneurs : trois condamnés à mort, trois aux travaux.");
      l.push({ vahl: "Tu as montré à Vahl la lettre de Berlin. La Direktorin en avait une copie.", gardee: "Tu as gardé pour toi la lettre de Berlin. La Direktorin en a une copie.", alexandra: "Alexandra a lu la lettre de Berlin. La Direktorin en a une copie." }[d.lettreIo] || "");
      l.push("Vogel était le correspondant de Vahl à Vermillon. Il t'a évaluée pendant quatre ans.");
      l.push({ reddition: "Hüttner s'est rendu au moulin. Six procès au printemps.", assaut: "Assaut au moulin : deux morts, quatre prisonniers.", alexandra: "Alexandra a fait sortir Hüttner du moulin sans un coup de feu." }[d.moulin] || "");
      l.push("Au printemps, la Direktorin Achenhaus inspectera la Colonie.");
    } else {
      l.push("L'hiver au duché, sans nouvelles. Puis Dorn, le déserteur, avec les nouvelles de Trières.");
      l.push(d.dornCache ? "Tu as caché Dorn dans les écuries." : "Tu as envoyé Dorn à Varenne, chez Germie.");
      l.push("La Direktorin Achenhaus te convoque au portail, seule, le premier du mois.");
    }
    if (d.fin10 !== "medieval" && d.fin10 !== "independance") l.push(d.lichtMort ? "Licht repose dans la plaine de Trières." : "Licht est vivant. Alexandra et lui se parlent plus souvent.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("À suivre.");
    return l.filter(Boolean);
  };
})();
