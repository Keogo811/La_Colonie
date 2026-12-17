/* Chapitre XV — bilan, âge d'Alexandra (17 ans toute l'année) et sa tenue : en campagne, la tenue de guerre ;
   à Trières et à Vermillon, celle de son rang. */
(function () {
  const LC = window.LA_COLONIE;
  const rang = e => e.drapeaux.vermhen ? 'reine' : 'duchesse';
  Object.keys(LC.scenes).filter(id => /^c15/.test(id)).forEach(id => {
    const s = LC.scenes[id];
    s.age = 17;
    if (s.tenueAlex == null) s.tenueAlex = s.masque ? 'duchesse' : rang;
  });

  LC.bilans[15] = function (e) {
    const d = e.drapeaux, c = d.c15, l = [];
    if (!c) return ["Fin de la route radicale."];
    const nb = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    l.push({ fusille: "Le régent d'Ostrelle a été fusillé dans la cour du Gouvernement.", alexandra: "Le régent d'Ostrelle a marché derrière Alexandra." }[c.margrave] || "");
    l.push({ fusille: "Le sergent Mercœur a été fusillé au pont.", premierRang: "Le sergent Mercœur a marché au premier rang.", grace: "Le sergent Mercœur a été gracié." }[c.deserteur] || "");
    l.push({ otages: "Les bergers targaiens ont montré les sources, leurs familles en otage.", payes: "Les bergers targaiens ont été payés en sel.", camions: "L'eau est montée par camions." }[c.bergers] || "");
    l.push({ mitrailleuses: "Aux pots à feu, tu as fait vider le ravin à la mitrailleuse.", foncer: "Aux pots à feu, tu as foncé dans la fumée.", fosse: "Aux pots à feu, tu t'es jetée dans le fossé." }[c.embuscade] || "");
    if (d.capitaineMort15) l.push("Le capitaine est mort sur la route du Loup, entre Alexandra et un pot à feu.");
    l.push({ neve: "Le défilé du Loup a été pris par le névé.", chars: "Le défilé du Loup a été pris par les Caldenais, après le refus des chars.", hilfs: "Le défilé du Loup a été pris par les Caldenais." }[c.loup] || "");
    l.push({ auxiliaires: "Les masques de réserve sont allés aux auxiliaires.", reserve: "Les masques de réserve sont restés aux Allemands.", partage: "Les masques ont été partagés." }[c.masques] || "");
    l.push({ cavaliers: "Six mille cavaliers targaiens ont marché sous Alexandra.", copie: "L'empereur des Targaiens recopie le registre.", pendu: "L'empereur des Targaiens a été pendu au sommet de la rampe.", eva: "Les Targaiens ont été remis à la Direktorin." }[c.targ] || "");
    l.push({ pendu: "Le colporteur de la chanson a été pendu à Malbec.", elle: c.chienneEtendard ? "Il y a une chienne noire sur l'étendard d'Alexandra." : "Alexandra a rangé la chanson dans le registre.", radio: "Trières a répondu à la chanson par une affiche." }[c.pamphlet] || "");
    l.push({ ostrellois: "Le Zahlmeister Heyn a été fusillé devant les Ostrellois.", allemands: "Le Zahlmeister Heyn a été fusillé entre Allemands.", trieres: "Le Zahlmeister Heyn a été fusillé à Trières." }[c.heyn] || "");
    l.push({ entrer: "Tu es entrée dans Valcourt par la porte d'eau.", caldenais: "Les Caldenais sont entrés dans Valcourt par la porte d'eau.", refus: "Valcourt a tenu dix-neuf jours de plus." }[c.porteEau] || "");
    l.push({ trieres: "Ferrand de Germie a été envoyé à Trières.", tutelle: "Alexandra est tutrice du petit-fils de Ferrand.", execute: "Ferrand de Germie a été décapité sur la place du couronnement." }[c.ferrand] || "");
    if (d.ludovicMort15) l.push("Ludovic est mort à Saint-Rémi-des-Bornes. Il n'a jamais vu son fils.");
    l.push({ centre: "Aux Bornes, l'armée du nord tenait le centre.", aile: "Aux Bornes, l'armée du nord a fait le tour par les collines.", reserve: "Aux Bornes, l'armée du nord était en réserve." }[c.bornes] || "");
    l.push({ eva: "Quand la cavalerie est sortie du lit de la rivière, tu es allée au poste de la Direktorin.", alex: "Quand la cavalerie est sortie du lit de la rivière, tu es allée vers Alexandra." }[c.choixBornes] || "");
    l.push({ coupes: "Les trois aqueducs de Romen ont été coupés.", un: "Un aqueduc de Romen sur trois a été coupé.", gardes: "Les aqueducs de Romen ont été épargnés." }[c.aqueducs] || "");
    l.push({ accepte: "Tu as accepté l'offre de Severan sans le dire.", rapporte: "Tu as accepté l'offre de Severan et tout rapporté.", refuse: "Tu as refusé l'offre de Severan. Il a été pendu à la porte d'Ostie." }[c.severan] || "");
    l.push(`Pertes allemandes : ${nb(c.pertes)}. Pertes des troupes d'Argoos : ${nb(c.pertesA)}. L'armée du nord compte ${nb(c.collabos)} hommes.`);
    l.push({ gouverneure: "Tu es Gouverneure de la Colonie.", karl: "Karl est Gouverneur de la Colonie. Tu gardes le sud." }[c.fin] || "");
    l.push("La Direktorin est repartie par le portail le 2 décembre.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    l.push("Fin de la route radicale.");
    return l.filter(Boolean);
  };
})();
