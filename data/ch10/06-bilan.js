/* Chapitre X — bilan, âge d'Alexandra (16 ans) pour toutes les scènes du chapitre. */
(function () {
  const LC = window.LA_COLONIE;
  Object.keys(LC.scenes).filter(id => /^c10/.test(id)).forEach(id => { LC.scenes[id].age = 16; });

  LC.bilans[10] = function (e) {
    const l = [], d = e.drapeaux;
    if (d.fin10 === "eva") {
      l.push("Eva Achenhaus a repris Trières. Quatre-vingt-trois réformateurs fusillés contre le bunker, les autres au bataillon de travail.");
      l.push({ eva: "Eva a exécuté Vahl elle-même.", adel: "Tu as exécuté Vahl. Il t'a demandé de bien viser.", alexandra: "Alexandra a exécuté Vahl. Vermillon n'a plus rien à prouver." }[d.vahlTireur] || "");
      l.push("Tu es Oberleutnant, au même grade que Karl. Vous écrivez vos rapports séparément.");
      l.push({ trois: "Kröger, Pfeiffer et Dorn ont été fusillés au fossé est.", "dorn-ecrit": "Tu as épargné Dorn, et tu l'as écrit. Eva a accepté tes raisons.", "dorn-cache": "Tu as caché Dorn. Eva l'a retrouvé à Varenne." }[d.sectionSort] || "");
      l.push({ brulee: "Tu as brûlé la lettre de Vogel sans la lire.", remise: "Tu as remis la lettre de Vogel à Eva, sans l'ouvrir.", lue: "Tu as lu la lettre de Vogel, puis tu l'as brûlée." }[d.lettreVogel] || "");
      l.push("Konrad Vogel, le verrier, est mort dans son atelier.");
      l.push({ tuee: "Fräulein Haller est morte.", signalee: "Fräulein Haller enseigne toujours. Eva a décidé.", omise: "Tu as retiré le nom de Fräulein Haller. Eva l'avait déjà." }[d.hallerSort] || "");
      l.push(d.rapportEva === "tout" ? "Ton rapport disait tout. Eva veut que ça continue." : "Ton rapport disait la mission. Eva savait le reste.");
    } else if (d.fin10 === "vahl") {
      l.push("Vahl gouverne Trières. Le procès de la rue des Tanneurs : trois condamnés à mort, trois aux travaux.");
      l.push({ vahl: "Tu as montré à Vahl la lettre du Leader. Eva en avait une copie.", gardee: "Tu as gardé pour toi la lettre du Leader. Eva en a une copie.", alexandra: "Alexandra a lu la lettre du Leader. Eva en a une copie." }[d.lettreIo] || "");
      l.push("Vogel était le correspondant de Vahl à Vermillon. Il t'a évaluée pendant quatre ans.");
      l.push({ reddition: "Hüttner s'est rendu au moulin. Six procès au printemps.", assaut: "Assaut au moulin : deux morts, quatre prisonniers.", alexandra: "Alexandra a fait sortir Hüttner du moulin sans un coup de feu." }[d.moulin] || "");
      l.push("Au printemps, Eva Achenhaus inspectera la Colonie.");
    } else {
      l.push("L'hiver au duché, sans nouvelles. Puis Dorn, le déserteur, avec les nouvelles de Trières.");
      l.push(d.dornCache ? "Tu as caché Dorn dans les écuries." : "Tu as envoyé Dorn à Varenne, chez Germie.");
      l.push("Eva Achenhaus te convoque au portail, seule, le premier du mois.");
    }
    if (d.fin10 !== "medieval") l.push(d.lichtMort ? "Licht repose dans la plaine de Trières." : "Licht est vivant. Alexandra et lui se parlent plus souvent.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("À suivre.");
    return l.filter(Boolean);
  };
})();
