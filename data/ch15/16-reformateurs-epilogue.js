/* Épilogue de la route réformatrice.
   Réussite partielle (fin15f = 'partiel') : l'automne et l'année d'après. La Direktorin passe en octobre, lit tout, et laisse faire, à l'essai.
   Les réformes choisies, Vermillon et la Ligue sans couronne, ce que devient Adel (le sud, les écoles, ou Hambourg et le retour avec le père),
   ce que deviennent les autres. L'image de fin : le lac de la Sorne, et l'avion de Brauer, s'il vit.
   Échec (fin15f = 'echec') : la purge, qu'on ne voit presque pas. */
(function () {
  const LC = window.LA_COLONIE;
  const { F, R12, lichtLa, capLa, ligueNom, d, appel, ducMort } = LC.cR;
  // si Adel a rendu l'uniforme (les écoles du sud), on ne la montre plus en uniforme : pas de portrait
  const S = (id, o, l) => LC.scene(id, Object.assign({ tenue: "colonie", adel: e => !(e.drapeaux.rf && e.drapeaux.rf.avenir === "ecoles") }, o), l);
  const ref = (e, k) => (F(e).reformes || []).includes(k);
  const brauerVit = e => F(e).brauer !== "mort";
  const gisement = e => F(e).gisement || "tenu";

  S("c15fe_debut", { acte: 80, titre: "L'Automne", carte: ["Épilogue", "À l'essai"], lieu: "trieres-paix", nomLieu: "Trières, octobre", garde: "faible", presents: [] }, [
    N("En août, on déblaie la ville basse. Ce sont les prisonniers de Romen qui déblaient, quatre cents légionnaires qui attendent l'échange prévu par le traité. L'échange traîne. On les paie, à la journée, au tarif des terrassiers de Trières. C'est une idée de Vahl. Il l'a eue dans son lit, en regardant les maisons par la fenêtre."),
    N(e => (F(e).cible === "ferrand" ? "La brèche du rempart est est refermée en septembre, avec les pierres des maisons qui n'ont pas pu être sauvées." : "Le rempart est, entamé par les bombardes, est réparé en septembre, avec les pierres des maisons qui n'ont pas pu être sauvées.") + " Sur la place de l'arsenal, il y a un monument de bois, en attendant la pierre. Il porte " + LC.cR.nb(900 + F(e).pertes) + " noms allemands, d'un côté, et de l'autre, ceux des hommes de la Ligue, que les ducs ont fait graver eux-mêmes, avec leur village."),
    N("La Direktorin Achenhaus passe le miroir le 14 octobre, avec une escorte de quarante hommes, deux voitures et pas de chars. Elle reste trois jours. Elle lit tout. Les rapports de Vahl, ceux du commissaire, le carnet de vol de Brauer, le registre de Rehberg. Elle visite l'école de la ville basse, où l'on fait classe dans un hangar, et y reste un quart d'heure, debout au fond."),
    N("Elle ne fusille personne. Elle reçoit Vahl dans son bureau, seule, une heure. Personne ne sait ce qu'ils se sont dit. En sortant, Vahl demande une chaise dans le couloir, et s'assied dix minutes avant de rentrer chez lui."),
    N("Le 17, elle repasse le miroir. Elle laisse une lettre au Gouverneur, de quatre lignes, que Vahl lit à son conseil, puis épingle au mur, à côté de la carte du siège."),
    V("La lettre de la Direktorin", "Vahl. Je garde votre Colonie un an, telle quelle, à l'essai. Je n'y crois pas. Berlin y croit à moitié. Si dans un an elle tient sans moi, j'aurai eu tort, et je l'écrirai. Si elle ne tient pas, vous savez ce que je ferai. Achenhaus."),
    N(e => "Les deux réformes passent en novembre, par décret du Gouverneur, contresigné par la commission. " + (F(e).reformes || []).map(k => ({ auxiliaires: "La solde et la pension des auxiliaires.", ecoles: "Les écoles de district.", terres: "La loi sur les terres.", conseil: "Le conseil d'Argoos.", amnistie: "L'amnistie des radicaux." }[k])).join(" ")),
    SI(e => ref(e, "auxiliaires"), [N("Les veuves de la levée de Vermillon touchent leur première pension en décembre, au bureau du cadastre de Vermillon, en marks de la Colonie. Le fonctionnaire qui la verse leur apprend à signer. Certaines signent d'une croix, d'autres de leur nom. L'année suivante, elles signent toutes de leur nom.")]),
    SI(e => ref(e, "ecoles"), [N("Il y a, au printemps, quarante et une écoles de district, en deux langues. Il en faudrait cent. Il manque des maîtres. On en forme à Trières, des gens d'ici, en six mois. Le premier diplômé est un ancien légionnaire de Romen, resté après le déblaiement.")]),
    SI(e => ref(e, "terres"), [N("Le premier convoi de colons arrive en mars, deux cents familles. On les installe sur les terres brûlées autour de Trières, que Romen a vidées l'été d'avant, et sur les terres qu'on a achetées. Trois familles d'ici refusent de vendre. On ne les force pas. Les colons de Hambourg ont des voisins qui ne leur parlent pas, et qui finissent par leur vendre du lait.")]),
    SI(e => ref(e, "conseil"), [N("Le conseil d'Argoos se réunit pour la première fois à Trières le 1er décembre. Il y a six ducs, quatre chefs de district, le Gouverneur, et une interprète. La première séance dure neuf heures. On y vote le prix du sel. Le doyen des ducs dit, en sortant, qu'il n'avait jamais vu autant de gens parler aussi longtemps pour aussi peu, et qu'il reviendra.")]),
    SI(e => ref(e, "amnistie"), [N(e => "Les radicaux détenus repassent le miroir en octobre, avec leur solde et une lettre de libération. " + (F(e).radicaux === "liberes" ? "Ceux qui avaient été libérés à l'automne d'avant, et qui ont combattu, ont le choix de rester. Quarante restent." : (e.drapeaux.brandtFusille ? "Ils partent sans saluer." : "Ils partent sans saluer. Le major Brandt serre la main de Vahl, la seule.")))]),
    ALLER("c15fe_vermillon")
  ]);

  S("c15fe_vermillon", { acte: 80, lieu: e => gisement(e) === "brule" ? "chantier-petrole" : "salle-conseil", nomLieu: "Vermillon, l'hiver", garde: "faible", presents: [] }, [
    N(e => ({ tenu: "Le gisement de Vermillon n'a jamais cessé de pomper, sauf trois jours, pendant le siège. En septembre, il envoie quarante-deux barils par jour au portail.", brule: "Les puits un à trois ont brûlé jusqu'au 22 juillet. On les a éteints avec de la terre et de la dynamite, une équipe venue de Berlin par le convoi de juillet. En décembre, deux ont été rebouchés, un est reparti. Le gisement envoie vingt barils par jour.", perdu: "Les quatre mille hommes que Ferrand avait laissés au gisement se sont rendus le 2 août, quand ils ont appris que Romen était reparti. Ils avaient cassé toutes les pompes, sans savoir à quoi elles servaient. En décembre, le gisement envoie douze barils par jour." }[gisement(e)])),
    SI(e => F(e).paix === "huile", [N("Un dixième part au nord, chaque mois, en fûts, jusqu'à la borne de la Sarre, où des chariots de Romen l'attendent. Le Légat Severan vient compter le premier convoi lui-même.")]),
    ENTRE("alexandra", "neutre"),
    N(e => "Alexandra a dix-sept ans, puis dix-huit, en janvier. Elle est duchesse de Vermillon et préside " + (F(e).ligue >= 3 ? "la Ligue de l'Est, que le traité de juillet a faite neutre, et qui compte sept duchés au printemps. Elle n'a pas de couronne. Elle a rendu au Légat Severan, à Noël, la lettre scellée de l'empereur, avec ses compliments." + (F(e).alexRefus === "doute" ? " Elle n'a jamais dit si elle l'avait ouverte. Le cachet est intact, ou recacheté." : " Toujours fermée.") : "ce qui reste de la Ligue : trois duchés, et le doyen, qui est revenu de chez Ferrand l'hiver d'après en demandant à être pardonné. Elle l'a pardonné. Elle n'a pas de couronne, et elle n'en veut pas.")),
    SI(e => F(e).alexBlessee, [N("Elle a gardé de la nuit du 16 juin une cicatrice au-dessus du coude gauche, qu'on voit quand elle relève ses manches pour écrire. Elle la montre aux enfants de l'école quand ils demandent.")]),
    SI(e => ducMort(e), [N("La duchesse mère tient les comptes du château. La nourrice tient la duchesse mère. Les deux se disputent tous les matins sur le prix du bois.")], [N("Le vieux Duc passe l'hiver près du feu. Il raconte la nuit du 16 juin à qui veut l'entendre, comme s'il y avait été. La duchesse mère le laisse faire.")]),
    N(e => F(e).clovis === "estafette" ? "Clovis a seize ans depuis août. Il porte à la ceinture, tous les jours, la sacoche d'estafette qu'on lui a donnée en juin. Il veut être officier. De quelle armée, il ne sait pas encore." : "Clovis a seize ans depuis août. Il en veut encore à l'Oberleutnant de l'avoir laissé garder la porte. Il apprend à piloter, sur le papier, avec un manuel allemand que Brauer lui a prêté."),
    SI(e => e.jauges.alexandra >= 60, [
      D("alexandra", "neutre", e => "Tu te souviens de ce que je t'ai demandé, à Noël, devant l'épinette ? Pourquoi on écrit des choses que personne n'entend. Tu n'as pas répondu, " + appel(e) + ". Lui, il a répondu. À Clovis, pas à moi : on écrit pour que quelqu'un les joue quand on n'est plus là. Ce n'est pas « plus tard ». C'est « sans nous »."),
      A("neutre", "C'est une bonne réponse."),
      D("alexandra", "neutre", "C'est la sienne. J'en cherche une à moi.")
    ], [
      D("alexandra", "neutre", "On a tenu. Je ne sais pas encore ce que ça vaut. Je le saurai dans un an. Elle aussi."),
    ]),
    SORT("alexandra"),
    ALLER("c15fe_adel")
  ]);

  S("c15fe_adel", { acte: 80, lieu: e => F(e).avenir === "hambourg" ? (lichtLa(e) ? "retrouvailles" : "retrouvailles-seule") : F(e).avenir === "ecoles" ? "examen" : "remparts-degel", nomLieu: e => F(e).avenir === "hambourg" ? "Trières, le portail, le 14 octobre" : F(e).avenir === "ecoles" ? "L'école de Malbec, février" : "Vermillon, le chemin de ronde, mars", garde: "faible", presents: [], adel: e => F(e).avenir !== "hambourg" }, [
    SI(e => F(e).avenir === "sud", [
      N("Le Hauptmann Stein commande le sud : Vermillon, le gisement, la frontière de Germie jusqu'à la Sorne. Elle a quatre cents hommes, dont la moitié d'ici, avec la solde allemande. Elle écrit ses rapports à Vahl le premier de chaque mois. Elle n'y arrange plus les chiffres. Personne ne le lui demande plus."),
      N("Ferrand est revenu à Valcourt, sans armée et sans poudre. Il lui a écrit en janvier, pour proposer une trêve de dix ans. Elle a répondu qu'elle transmettait à Trières, et qu'en attendant, le gué de Hautbois restait ouvert aux marchands."),
      P("Je fais ce que je faisais avant, au fond. Je regarde, je compte, et j'écris. Mais maintenant, j'écris ce que je vois.")
    ]),
    SI(e => F(e).avenir === "ecoles", [
      N("Adelheid Stein a rendu l'uniforme le 1er septembre. Elle porte une robe grise, un manteau de laine et des bottes de cheval, parce que les écoles du sud sont à vingt kilomètres les unes des autres, et que les routes sont ce qu'elles sont."),
      N("Elle inspecte dix-neuf écoles. Elle entre dans les classes sans prévenir, s'assied au fond, et écoute. Puis elle pose une question à un enfant, une seule, et elle note la réponse. À Malbec, l'enfant qui répond a neuf ans, et pose une question à son tour : pourquoi la dame parle allemand avec l'accent de Vermillon."),
      P("Le premier soir, au banquet, une autre enfant m'a demandé si je souriais pour de vrai. Je n'ai pas répondu. À celui-là, je réponds. C'est l'accent de la duchesse. Il sourit.")
    ]),
    SI(e => F(e).avenir === "hambourg", [
      N("Adelheid repasse le miroir le 30 juillet, dans un camion de blessés. Elle passe six semaines à Hambourg. On ne sait pas grand-chose de ces six semaines, sauf ce qu'elle en a écrit à Alexandra, sur des cartes postales qui arrivent toutes ensemble, par le convoi d'octobre."),
      N("Que son père va mieux qu'elle ne le pensait. Qu'il a gardé les cent douze lettres de Licht dans une boîte à cigares, et qu'il les relit dans l'ordre. Que la ville a changé. Que le port est plein. Qu'elle n'arrive pas à dormir dans un lit où il n'y a pas de fusil à côté."),
      N("Elle revient le 14 octobre, par le convoi de la Direktorin. Son père est avec elle. Il a voulu voir. Il marche avec une canne, et il porte une valise, et il a mis son chapeau pour passer le miroir."),
      SI(e => lichtLa(e), [
        N("Licht attend sur la plaine du portail, derrière la ligne blanche, en uniforme gris, avec un bouquet de fleurs du pré qu'il tient comme une grenade. Quand il voit son père, il lâche le bouquet."),
        N("Personne ne dit rien pendant longtemps. Le père les tient tous les deux contre lui, Licht d'un côté, Adelheid de l'autre, le chapeau et la canne dans l'herbe. Il pleure sans bruit. Il a les yeux fermés.")
      ], [
        N("Il n'y a personne pour les attendre sur la plaine du portail. Ils prennent la route de Vermillon le lendemain. Licht est enterré dans le petit cimetière allemand, sous le château, à côté du pré."),
        N("Le père reste devant la croix une heure, debout, appuyé sur sa canne. Puis il demande à sa fille de le tenir. Elle le tient. Il pleure sans bruit, les yeux fermés.")
      ])
    ]),
    ALLER("c15fe_destins")
  ]);

  S("c15fe_destins", { acte: 80, lieu: "trieres-paix", nomLieu: "L'année d'après", garde: "faible", presents: [] }, [
    N("L'Oberst Vahl remarche en février, avec une canne. Il reste Gouverneur. Il fume un cigare par mois, le premier, en lisant le rapport du sud. Il a écrit un livre, pendant sa convalescence, sur l'administration des territoires de l'autre côté du miroir. Berlin a refusé de le publier. Il en a fait taper six copies, et en a donné une à l'école de Trières."),
    N("La Leutnant Kessler est Hauptmann, et chef d'état-major. Elle a fait creuser autour de la tour du portail un fossé de six mètres, et elle a fait installer, sous le miroir, un registre de pesée. Rien ne passe sans être pesé. Rehberg tient le registre. Il a maintenant trois points de mesure, et une courbe."),
    N("Le commissaire est reparti avec la Direktorin en octobre. Avant de partir, il a donné à l'Hauptmann Stein une page de son carnet, détachée proprement. C'est la page du 16 juin. Il n'y a qu'une ligne : « Colonne du sud sur Trières, sans ordre. Résultat : la tour tient. » Rien d'autre. Pas de mépris. Elle ne sait pas quoi en penser."),
    SI(e => F(e).brauer === "mort", [N("Le Leutnant Brauer est enterré dans le cimetière allemand de Trières, sous son nom et ses dates. Son carnet de vol est dans le bureau de Vahl, dans un tiroir fermé à clé. Le mécanicien est rentré à Cassel en juillet. Il a emporté les partitions.")],
      [N(e => "Le Leutnant Brauer " + (F(e).brauer === "libere" ? "a mis deux mois à reprendre le poids qu'il avait perdu dans la cage de Ferrand." : (F(e).brauer === "blesse" && F(e).dernierVol === "bombes" ? "a gardé une raideur dans la jambe cassée au sud de Trières. Elle le prend quand il pleut." : "a gardé une raideur dans le côté. Elle le prend quand il pleut.")) + " Le convoi d'octobre lui a apporté un appareil neuf, un Fieseler à deux places, qui se pose sur cent mètres de pré, et quarante fûts d'essence. Il assure le courrier entre Trières, Vermillon et la Ligue, deux fois par semaine. Le mécanicien est resté.")]),
    SI(e => F(e).fermiere, [N("La fermière au toit rouge est restée à Vermillon avec ses deux enfants. Elle tient la cantine de la garnison. Elle refuse qu'on lui parle de la ferme. Les enfants vont à l'école allemande du bourg.")]),
    N("Le Feldwebel Haas est rentré à Hambourg avec la relève de novembre. Sa fille, qui va à l'école, lui demande où il était. Il dit : dans le sud. Fräulein Haller est restée. Le Stabsarzt Brenner aussi."),
    N("Ferrand de Germie règne à Valcourt sur un royaume qui a perdu deux armées en un an. L'empereur Aurèle a reçu le traité de Trières et l'a signé sans le lire jusqu'au bout. Marcian, son petit-fils, a écrit à Vahl une lettre en latin pour demander qui avait commandé la colonne du sud. Vahl a répondu. Marcian n'a pas répondu à la réponse."),
    SI(e => capLa(e), [N("Le capitaine de Vermillon a pris sa retraite à Noël. Il dit qu'il a vu trois guerres, et qu'il n'en a gagné aucune, et que celle-là, il ne sait pas.")]),
    ALLER("c15fe_final")
  ]);

  S("c15fe_final", { acte: 80, lieu: "lac-avion", nomLieu: "Le lac de la Sorne, l'été d'après", garde: "faible", presents: [], adel: false, finTitre: "Fin",
    bilan: e => {
      const r = F(e), l = [];
      l.push("La Colonie a tenu sans la Direktorin. Mal, en perdant beaucoup, sans rien conquérir.");
      l.push("Le portail s'est ouvert le 19 juillet, quatorze semaines et demie après la date du printemps.");
      l.push({ mine: "La nuit du 16 juin, la colonne du sud a détruit la mine de Romen.", marcian: "La nuit du 16 juin, la colonne du sud a frappé le camp de Marcian.", ferrand: "La nuit du 16 juin, la colonne du sud a brûlé le camp de Ferrand." }[r.cible] || "");
      l.push({ col: "Le traité de Trières donne le col et la Haute-Marche à Romen.", ligue: "Le traité de Trières fait la Ligue de l'Est neutre, sous la garantie des deux.", huile: "Le traité de Trières donne à Romen un dixième du pétrole de Vermillon." }[r.paix] || "");
      l.push("Réformes : " + (r.reformes || []).map(k => ({ auxiliaires: "la solde des auxiliaires", ecoles: "les écoles de district", terres: "la loi sur les terres", conseil: "le conseil d'Argoos", amnistie: "l'amnistie" }[k])).join(", ") + ".");
      l.push({ sud: "Tu commandes le sud.", ecoles: "Tu inspectes les écoles du sud.", hambourg: "Tu as revu ton père. Il est venu voir." }[r.avenir] || "");
      l.push("Alexandra est duchesse de Vermillon. Elle n'a pas de couronne.");
      l.push(F(e).brauer === "mort" ? "Le Leutnant Brauer est mort la nuit du 16 juin." : "Le Leutnant Brauer vole encore.");
      if (d(e).lichtMort) l.push("Licht est mort."); else l.push("Licht est vivant.");
      l.push("Morts allemands de la guerre, à Trières et au sud : environ " + LC.cR.nb(900 + r.pertes) + ". Morts de la Ligue : environ " + LC.cR.nb(r.pertesL + 400) + ".");
      l.push("Fin de la route réformatrice.");
      return l.filter(Boolean);
    } }, [
    N("Un an après la nuit du 16 juin, un dimanche, il fait beau sur la Sorne."),
    SI(e => brauerVit(e), [
      N("Le Fieseler de Brauer descend du nord, très lentement, comme il fait toujours au-dessus du lac, parce qu'une fois, en bas, un enfant lui a fait signe. Il bat des ailes au-dessus de la rive."),
      N(e => "Sur la rive, il y a deux femmes assises dans l'herbe, qui lèvent la tête. L'une porte une robe de duchesse, l'autre " + (F(e).avenir === "ecoles" ? "une robe grise" : "un uniforme sombre, la casquette à la main") + ". Elles se sont baignées. Elles ont mangé du pain et du fromage. Elles ont parlé de la Ligue, de l'école, de Schubert, et de rien."),
      N("Brauer fait un tour au-dessus d'elles. La plus jeune lui fait signe. Il a promis de l'emmener, un jour, voir la courbure de la terre. Il dit que d'en haut, Argoos ressemble à n'importe quel pays. Elle ne le croit pas.")
    ], [
      N("Il n'y a pas d'avion sur la Sorne. Il n'y en a plus. Sur la rive, il y a deux femmes assises dans l'herbe. Elles se sont baignées. Elles ont mangé du pain et du fromage."),
      N("Le fils du meunier de Hautbois a fait, l'hiver dernier, un avion en bois de deux mètres, avec une croix peinte sous chaque aile. Il le fait voler au bout d'une corde, au-dessus de l'eau, pour les enfants. Les deux femmes le regardent faire.")
    ]),
    N(e => "Le soir, à Vermillon, il y a du courrier. Le portail s'est ouvert le 2 juin, pour la deuxième fois de l'année, et " + (brauerVit(e) ? "Brauer a monté le sac de Trières dans l'après-midi" : "l'estafette a monté le sac de Trières dans l'après-midi") + ". Dedans, une enveloppe pour le Gouverneur, au cachet de la Chancellerie. Vahl l'a lue à son conseil. Il en a fait faire une copie pour Stein, où qu'elle soit. Cinq lignes."),
    V("La lettre de la Direktorin", e => "Vahl. J'ai lu vos comptes de l'hiver, et ceux du siège. Neuf mois sans nouvelles, " + LC.cR.nb(900 + F(e).pertes) + " morts allemands, et ceux d'ici, que vous comptez aussi, " + ({ huile: "un dixième du pétrole donné à Romen", col: "le col et la Haute-Marche laissés à Romen", ligue: "une Ligue neutre qui commerce avec Romen" }[F(e).paix] || "un traité signé sur un lit") + ", et pas un arpent de plus qu'à l'automne d'avant. Nous avons perdu du temps, et des hommes, pour des terres que nous n'avons toujours pas. Vos écoles coûtent ce que coûtait une division. J'espère que ces réformes en valaient vraiment le coup. Je ne pense pas. Achenhaus."),
    P("Elle a dit : dans un an. Il reste quatre mois. Personne ne compte. Tout le monde sait."),
    FIN()
  ]);

  /* ---------- l'échec : la purge, qu'on ne voit presque pas ---------- */
  S("c15fe_purge", { acte: 80, titre: "Après", carte: ["Épilogue", "Sie ist da"], lieu: "portail-purge", nomLieu: "Trières, juillet", garde: "forte", presents: [], finTitre: "Fin",
    bilan: e => {
      const r = F(e), l = [];
      l.push("La Colonie de Vahl n'a pas tenu sans la Direktorin.");
      l.push("Le 23 juin, la mine de Romen a ouvert le rempart est. La ville basse est tombée. La tour du portail a tenu jusqu'au 19 juillet.");
      l.push("Le 19 juillet, la Direktorin Achenhaus a passé le miroir avec ses chars.");
      l.push("L'Oberst Vahl a été fusillé le 21 juillet, contre le mur du manège.");
      l.push(r.brauer === "mort" ? "Le Leutnant Brauer est mort la nuit du 16 juin." : r.brauer === "prisonnier" ? "Le Leutnant Brauer a été retrouvé dans le camp de Ferrand, vivant." : "Le Leutnant Brauer a été affecté à la colonne de la Direktorin.");
      l.push("Alexandra est duchesse de Vermillon, sous la Direktorin.");
      if (d(e).lichtMort) l.push("Licht est mort."); else l.push("Licht est vivant.");
      l.push("Fin de la route réformatrice. La Colonie est sauvée. Ce n'est pas vous qui l'avez sauvée.");
      return l;
    } }, [
    N("Les chars entrent dans la ville basse à six heures. À midi, il n'y a plus un soldat de Romen dans Trières. Ceux qui se sont rendus sont alignés sur la place de l'arsenal. On ne sait pas ce qu'ils deviennent. On entend des coups de feu, l'après-midi, du côté de la carrière."),
    N("Le 20, l'armée de Romen remonte vers le col, sans attendre. Ferrand repart vers Valcourt. Les hommes en noir les suivent sur vingt kilomètres, en camion."),
    EFFETS({ fn: e => { e.drapeaux.vahlFusille15 = true; } }),
    N("Le 21 juillet, à sept heures du matin, l'Oberst Vahl est fusillé contre le mur du manège. On l'a porté sur une chaise. Il a demandé à rester assis. On le lui a accordé. Le commissaire a lu le dossier avant, à voix haute, avec toutes les dates."),
    N("La Leutnant Kessler est mise aux arrêts, puis relâchée, puis nommée à la tête du parc des blindés. Personne ne lui explique pourquoi. Elle ne demande pas."),
    SI(e => F(e).radicaux === "prison", [N(e => "Les trois cent douze radicaux sortis de prison le 12 juillet sont réintégrés dans leur grade. " + (e.drapeaux.brandtFusille ? "Leur plus ancien capitaine reçoit le commandement de la ville basse, à la place du major Brandt, qu'on ne nomme pas. Il fait refaire" : "Le major Brandt reçoit le commandement de la ville basse. Il fait refaire") + ", en septembre, toutes les enseignes des rues en allemand.")], [N(e => "Les radicaux libérés à l'automne sont réintégrés dans leur grade, et ceux qui étaient restés en prison aussi. " + (e.drapeaux.brandtFusille ? "Leur plus ancien capitaine reçoit le commandement de la ville basse." : "Le major Brandt reçoit le commandement de la ville basse."))]),
    N("Les écoles du sud ferment en août, sauf celles qui enseignent en allemand seulement. Le conseil de la Ligue n'est plus convoqué. Les déserteurs de Malbec sont retrouvés, tous, en trois semaines, avec l'aide des listes du cadastre de Vahl."),
    N("L'enveloppe de Vahl est restée dans la sacoche d'Adelheid. Elle ne l'a pas ouverte. Elle ne l'a pas donnée."),
    N("Le 22 juillet, à cinq heures du matin, on frappe à la porte de sa chambre, au mess. Deux coups. Puis un troisième, plus fort."),
    N("Elle se lève. Elle s'habille. Elle boutonne sa vareuse jusqu'en haut. Elle met sa casquette."),
    FIN()
  ]);
})();
