/* Chapitre X — bilan, âge d'Alexandra (16 ans) pour toutes les scènes du chapitre. */
(function () {
  const LC = window.LA_COLONIE;
  Object.keys(LC.scenes).filter(id => /^c10/.test(id)).forEach(id => { LC.scenes[id].age = 16; });

  LC.bilans[10] = function (e) {
    const l = [], d = e.drapeaux;
    if (d.fin9 === "forteresse") {
      const m = d.md10 || {};
      l.push("Route médiévale : de novembre à janvier, le secteur Sud-3. Trois lignes, 1 140 mines S, quatorze casemates.");
      l.push(m.plan === "refait" ? "Tu as refait le registre des mines, à genoux, mine par mine." : "Un sous-officier a refait le registre des mines, en deux jours.");
      l.push({ appris: "À Vahl : la méthode a marché, ils ont appris contre nous.", beton: "À Vahl : le béton est plus honnête.", alexandra: "À Vahl : tu penses à une fille de quinze ans, pas à la méthode." }[m.vahl] || "");
      l.push({ pain: "Tu as donné ton pain à Ludovic par-dessus la corde.", creuse: "Tu as dit à Ludovic de creuser.", hohlweg: "Ludovic creuse à Hohlweg, à deux kilomètres de sa femme." }[m.ludovic] || "");
      l.push(m.noms ? "Les photos de Brauer portent les noms d'ici, de ta main." : "Tu as donné à Brauer les vingt noms principaux.");
      l.push(m.nommee ? "À la Brise, tu as nommé Alexandra. Elle a une épingle rouge sur la carte du Gouverneur." : "À la Brise, tu as dit « une dame de la cour ». Le Gouverneur l'a su.");
      l.push("À Roncel, le commando de Rössler a enlevé Gaspard de Moreuil." + (m.page === "emmene" ? " Et son page, Mathieu, douze ans." : ""));
      l.push(m.glace === "artillerie" ? "Sur la Brise, tu as appelé le Q-44. Tout le monde est rentré." : "Sur la Brise, tu as couvert le passage. Le Gefreiter Pohl est resté sur la glace.");
      l.push("La Coalition de Varenne : Germie, Calden, Ostrelle, Aumont. Soixante-dix mille hommes au printemps. Le mot vient d'Alexandra.");
      l.push("Alexandra a quinze ans le 23 janvier. Elle commande les troupes de Vermillon.");
    } else if (d.fin10 === "eva") {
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
    if (d.fin10 === "lignes") l.push("Licht compte ses traits à la craie sur sa tourelle : un par jour sans essence.");
    else if (d.fin10 !== "medieval" && d.fin10 !== "independance") l.push(d.lichtMort ? "Licht repose dans la plaine de Trières." : "Licht est vivant. Alexandra et lui se parlent plus souvent.");
    const t = e.traits, f = Math.floor; if (!d.rupture) l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("À suivre.");
    return l.filter(Boolean);
  };
})();
