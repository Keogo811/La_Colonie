/* Chapitre XI — bilan, âge d'Alexandra (16 ans) pour toutes les scènes du chapitre. */
(function () {
  const LC = window.LA_COLONIE;
  Object.keys(LC.scenes).filter(id => /^c11/.test(id)).forEach(id => { LC.scenes[id].age = 16; if (LC.scenes[id].tenueAlex == null) LC.scenes[id].tenueAlex = 'duchesse'; });   // sa tenue de guerre, à partir de ce chapitre

  LC.bilans[11] = function (e) {
    const l = [], d = e.drapeaux;
    if (d.fin11 === "radical") {
      l.push("La coalition marche sur Trières. La Direktorin Achenhaus t'a confié le duché, le gisement et toutes les troupes de la Colonie dans la région.");
      l.push({ troupes: "Karl commande les troupes ; tu décides où elles vont.", "etat-major": "Karl est ton chef d'état-major. Tout passe par toi.", gisement: "Karl tient le gisement, à part." }[d.karlRole] || "");
      l.push({ gisement: "Les pionniers ont fortifié le gisement.", gue: "Les pionniers ont miné et barbelé le gué.", col: "Les pionniers ont fermé le col." }[d.prepGenie] || "");
      l.push({ gisement: "Le char garde le gisement.", chateau: "Le char est dans la cour du château.", reserve: "Le char reste en réserve, derrière la crête.", col: "Le char tient le col." }[d.prepChar] || "");
      l.push({ raid: d.raidResultat === "complet" ? "Raid sur les greniers de Germie : tout a brûlé. Brückner n'est pas revenu." : "Raid sur les greniers de Germie : les trois quarts ont brûlé.", anselme: "Anselme porte à Germie les mensonges que tu lui as dictés.", lettre: "Une lettre est partie pour Ferrand.", rien: "Tu n'as rien tenté contre Germie avant la guerre." }[d.prepAction] || "");
      l.push({ evacues: "Les civils de la vallée sont à l'abri derrière les murs.", requisition: "Les civils ont été réquisitionnés pour les travaux.", libres: "Les civils sont restés chez eux." }[d.prepCivils] || "");
      const p = d.prepAlex;
      if (p) {
        l.push(`Alexandra a levé ${p.levee} hommes. ${p.desertes} ont déserté avant la fin des préparatifs. Il en reste ${p.tenus}, avec ${p.chevaliers} chevaliers.`);
        l.push(`Entraînement ${p.entrainement}, moral ${p.moral}. Défenses : ${p.defenses}.`);
        l.push(p.baronPris ? "Elle a vu venir la trahison du baron de Sorel et l'a fait arrêter." : p.barons ? `${p.barons} baron${p.barons > 1 ? "s sont passés" : " est passé"} à Germie.` : "Aucun baron n'a trahi.");
      }
      l.push(d.rapport11 === "tout" ? "Ton rapport dit tout." : "Ton rapport dit la mission.");
    } else if (d.fin11 === "reformateurs") {
      const r = d.ref11 || {};
      l.push(["Le gisement est resté au ralenti.", "Le gisement tourne, quatre puits, des ouvriers payés.", "Le gisement tourne à plein régime, sous contrainte."][Math.max(0, Math.min(2, r.petrole || 0))]);
      l.push({ bataillon: "Hüttner et ses hommes sont au bataillon de travail.", fusille: "Hüttner a été fusillé. Ses hommes sont au bataillon de travail.", direktorin: "Tu as remis Hüttner et ses hommes à la Direktorin." }[d.huttner] || "");
      l.push(r.embelli ? "Tu as arrondi tes chiffres. Elle l'a vu." : "Tes chiffres étaient exacts.");
      l.push("La Direktorin Achenhaus a laissé le gouvernement de Vahl en place. Une cour martiale suivra la conquête d'Argoos : Vahl comparaîtra le premier.");
    }
    if (d.fin11) l.push(d.lichtMort ? "Licht repose dans la plaine de Trières." : "Licht est vivant.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("À suivre.");
    return l.filter(Boolean);
  };
})();
