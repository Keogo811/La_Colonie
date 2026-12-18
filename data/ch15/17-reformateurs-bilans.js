/* Route réformatrice, chapitres XIII à XV : bilans, âge d'Alexandra (16 ans jusqu'au 23 janvier, 17 ensuite) et sa tenue de guerre.
   Les bilans 13 à 15 de la route radicale restent : on choisit selon drapeaux.rf. Ce fichier est chargé après eux. */
(function () {
  const LC = window.LA_COLONIE;
  const { F, nb } = LC.cR;
  Object.keys(LC.scenes).filter(id => /^c1[345]fe?_/.test(id)).forEach(id => {
    const s = LC.scenes[id];
    s.age = /^c13f_(debut|portail|conseil|pre|legat|noel)$/.test(id) ? 16 : 17;
    s.tenueAlex = 'duchesse';
  });
  const commun = (e, l) => {
    const d = e.drapeaux;
    if (d.lichtMort) l.push(d.lichtMort14 ? "Licht est mort au gisement, la nuit du 26 avril." : d.lichtMort15 ? "Licht est mort devant Trières, la nuit du 16 juin." : "Licht est mort.");
    else l.push("Licht est vivant.");
    const t = e.traits, f = Math.floor; l.push(`Discipline ${f(t.discipline)}/20 · lucidité ${f(t.lucidite)}/20 · empathie ${f(t.empathie)}/20.`);
    l.push(`Tentatives : ${e.tentatives || 1}.`);
    return l.filter(Boolean);
  };
  const B13 = e => {
    const r = F(e), l = [];
    l.push(r.base === "vermillon" ? "Le Leutnant Brauer et son 109 ont passé l'hiver au pré de Vermillon." : "Le Leutnant Brauer et son 109 ont passé l'hiver à Trières.");
    l.push({ liberes: "Les radicaux détenus ont été libérés pour servir.", prison: "Les radicaux détenus attendent la cour martiale en prison.", vahl: "Vahl a libéré les plus jeunes des radicaux, et gardé les autres." }[r.radicaux] || "");
    l.push({ brut: "Tu as transmis à Trières les observations de Brauer sur le col.", note: "Tu as annoncé à Trières une guerre pour le printemps.", compte: "Brauer a compté le camp du col. Vahl a épinglé les photos au mur." }[r.alerte] || "");
    l.push({ net: "Alexandra a refusé la couronne de l'empereur Aurèle.", doute: "Alexandra a gardé la lettre de l'empereur. Tu ne sais pas ce qu'elle a répondu.", adel: "Tu as répondu au Légat à la place d'Alexandra." }[r.alexRefus] || "");
    if (r.offre === "arrete") l.push("Tu as fait arrêter le Légat de Romen. Vahl l'a fait relâcher.");
    l.push({ ecole: "Les soldats de Vermillon ont continué de faire l'école.", exercice: "L'école a été suspendue pour l'exercice.", levee: "Les soldats de Vermillon ont appris le tir à la levée d'Alexandra." }[r.hiver] || "");
    l.push({ negocier: "Vahl a négocié. La coalition n'a bougé que le 14 mars.", frapper: "Brauer a brûlé le camp du col avant la guerre. Vahl t'a infligé un blâme.", ceder: "La Colonie a proposé le col à Romen." }[r.ultimatum] || "");
    l.push(`Sorties du 109 qui restent : ${r.vols}. Munitions : ${r.mun} semaines de combat.`);
    l.push("À suivre.");
    return commun(e, l);
  };
  const B14 = e => {
    const r = F(e), l = [];
    l.push({ obeir: "Tu as obéi au plan de Kessler. Alexandra est partie seule défendre la Ligue.", ligue: "Tu as gardé ta garnison à Vermillon pour défendre la Ligue.", partage: (LC.cR.R12(e).intervention === "ligue" && LC.cR.R12(e).reyonSauvee === false ? "Tu as envoyé soixante hommes à Trières." : "Tu as envoyé le char et soixante hommes à Trières.") }[r.plan] || "");
    l.push(r.gueTenu ? "La Ligue a tenu le gué de la Sorne contre Ferrand." : "Ferrand a passé le gué de la Sorne. Le doyen a signé avec lui.");
    l.push({ parle: "Tu as convaincu la garnison de rester.", menace: "Tu as menacé la garnison de la cour martiale. Elle est restée.", partis: "Trente-deux soldats sont partis vers Trières. Six sont revenus.", laisses: "Tu as laissé partir trente-deux soldats. Six sont revenus." }[r.garnison] || "");
    l.push("Le 9 avril, le portail ne s'est pas ouvert.");
    l.push({ verite: "Tu as dit la vérité à la garnison.", mensonge: "Tu as dit à la garnison que la Direktorin arrivait.", silence: "Tu n'as rien dit à la garnison." }[r.verite] || "");
    l.push({ tenu: "Le gisement a tenu.", brule: "Les puits un à trois ont sauté. Le gisement brûle.", perdu: "Ferrand tient le gisement." }[r.gisement] || "");
    l.push({ blesse: "Brauer a été abattu au nord de Malbec. Il est vivant.", prisonnier: "Brauer a été abattu au nord de Malbec. Ferrand le garde." }[r.brauer] || "");
    if (r.avion === "repare") l.push("Le 109 a été ramené par des bœufs, et réparé.");
    else if (r.brauer !== "prisonnier") l.push("Le 109 a brûlé dans un champ.");
    l.push("Trières est assiégée depuis le 20 avril.");
    l.push("À suivre.");
    return commun(e, l);
  };
  const B15 = e => {
    const r = F(e), l = [];
    l.push(r.alexVient ? "Alexandra a mené la levée de la Ligue jusqu'à Trières." : "Alexandra est restée à Vermillon.");
    l.push({ canal: "La colonne a forcé l'écluse de Saint-Gall.", collines: "La colonne est montée par les collines.", bergers: "La colonne est passée par le chemin des bergers." }[r.route] || "");
    l.push({ mine: "La nuit du 16 juin : la mine de Romen.", marcian: "La nuit du 16 juin : le camp de Marcian.", ferrand: "La nuit du 16 juin : le camp de Ferrand." }[r.cible] || "");
    l.push(e.drapeaux.fin15f === "echec" ? "La ville basse est tombée. La tour du portail a tenu." : "Romen a levé le siège.");
    l.push(`Morts allemands de la colonne et de la garnison du sud : ${nb(r.pertes)}. Morts de la Ligue : ${nb(r.pertesL)}.`);
    return commun(e, l);
  };
  [[13, B13], [14, B14], [15, B15]].forEach(([n, B]) => {
    const radical = LC.bilans[n];
    LC.bilans[n] = e => e.drapeaux.rf ? B(e) : radical ? radical(e) : ["À suivre."];
  });
})();
