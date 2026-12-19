/* Le carnet d'Adelheid : personnages, lexique, chronologie, mémorial.
   Tout est calculé à partir de l'état de la partie (chapitre, route, drapeaux) : rien ici ne le modifie.
   Une fiche n'apparaît qu'une fois le personnage rencontré ; un sort n'est écrit qu'une fois connu. */
(function () {
  const LC = window.LA_COLONIE;
  const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
  const dr = e => e.drapeaux || {};
  const chap = e => e.chapitre || 1;
  const b12 = e => (chap(e) >= 12 && dr(e).b12) || null;
  const c13 = e => (chap(e) >= 13 && dr(e).c13) || null;
  const phrases = l => l.filter(Boolean).join(' ');
  // routes sans guerre civile à Trières : la médiévale (v15.13) et l'indépendance (ancienne médiévale, en attente)
  const horsColonie = e => ['medieval', 'independance'].includes(LC.carnet.route(e));
  const md9 = e => (dr(e).route9 === 'medieval' && dr(e).md9) || null;
  const md10 = e => (dr(e).fin9 === 'forteresse' && chap(e) >= 10 && dr(e).md10) || null;

  /* ---------- personnages ---------- */
  // g : groupe · des : chapitre de la première rencontre · si : condition de plus · nom, role, texte : chaînes ou fonctions (e, rt)
  // mort : texte du sort si le personnage est mort (et que tu le sais), sinon rien
  const GROUPES = [['vermillon', 'Vermillon'], ['colonie', 'La Colonie'], ['tiens', 'Les tiens'], ['argoos', 'Argoos']];

  const PERSOS = [
    /* --- Vermillon --- */
    { g: 'vermillon', des: 1, portrait: 'alexandra', nom: 'Alexandra Sophie von Bergmann',
      role: e => dr(e).vermhen && chap(e) >= 12 ? 'reine de Vermhen' : dr(e).ducMort ? 'duchesse de Vermillon' : 'héritière de Vermillon',
      texte: e => { const d = dr(e), a = d.ageAlex || ({ 1: 9, 2: 9, 3: 10, 4: 10, 9: 15 }[chap(e)] || (chap(e) >= 10 ? 16 : 14));
        return phrases([
          `Ton élève. ${a} ans.`,
          d.appelleAdel ? 'Elle t\'appelle Adel.' : d.distanceStein ? 'Elle t\'appelle mademoiselle Stein.' : d.appelleAdelheid ? 'Elle t\'appelle Adelheid.' : '',
          d.appelleSophie ? 'Tu l\'appelles Sophie.' : '',
          d.revele === 'tout' ? 'Elle sait tout : le Reich, le portail.' : d.revele ? 'Elle sait la moitié de ce que tu es.' : '',
          d.adelLaisse ? 'Duchesse à quatorze ans, depuis le siège.' : '',
          d.alexBlessee ? 'Une cicatrice au bras, depuis le massacre du conseil.' : '',
          chap(e) >= 12 && d.vermhen ? 'Proclamée reine de Vermhen le 1er mai.' : chap(e) >= 12 && b12(e) && b12(e).paix === 'reyon' ? 'Duchesse de Vermillon et de Reyon.' : '',
          d.c15 ? 'Elle commande l\'armée du nord : les troupes de métier de tous les pays alliés de la Colonie. Les coalisés l\'appellent la chienne de Trières.' : '',
          d.c15 && d.c15.blessure === 'joue' ? 'Onze points sur la joue gauche, depuis la route du Loup.' : '',
          d.c15 && d.c15.choixBornes ? 'Ceux qui l\'ont suivie aux Bornes l\'appellent la borne.' : '',
          d.alexRupture ? 'La nuit du 9 août, elle t\'a demandé pardon, et de rester. Tu as refusé. Elle est de l\'autre côté.' : '',
          d.fin10 === 'lignes' ? 'À la diète de Varenne, elle a parlé debout sur la marche du trône. Le mot « Coalition » vient d\'elle. Elle commande les troupes de Vermillon, et deux bannières de Germie.' : '',
          md10(e) ? 'Tu l\'as vue à la jumelle, à six cents mètres, le 17 janvier, au bord de la Brise. Elle a regardé les saules.' : ''
        ]); } },
    { g: 'vermillon', des: 1, portrait: 'duc', nom: 'Claude von Bergmann', role: 'duc de Vermillon',
      texte: e => { const d = dr(e);
        return phrases([
          'Le père d\'Alexandra. Il joue aux échecs, comme son père avant lui.',
          d.revirement ? 'Il te doit la vie depuis la nuit du sénéchal.' : '',
          d.adelSauveDuc ? 'Tu l\'as sauvé pendant le siège, en tirant à travers la mêlée.' : d.alexSauveDuc ? 'Alexandra l\'a sauvé pendant le siège.' : '',
          d.ducAvoue ? 'Il a gardé cinq ans la lettre de Reyon sans rien dire.' : ''
        ]); },
      mort: e => dr(e).ducMort12 ? 'Mort au pont de Hautbois, le 7 avril, pendant la guerre contre Germie.' : dr(e).adelLaisse ? 'Mort pendant le siège. Tu n\'as pas bougé.' : dr(e).ducMort ? 'Mort.' : '' },
    { g: 'vermillon', des: 1, portrait: 'duchesse', nom: 'La Duchesse', role: e => chap(e) >= 11 ? 'la duchesse mère' : 'épouse du Duc',
      texte: e => { const d = dr(e);
        return phrases([
          'La mère d\'Alexandra et de Clovis. Elle trouve qu\'on forme sa fille comme un garçon.',
          d.duchesseEnnemie || d.duchesseDenoncee ? 'Elle est devenue ton ennemie' + (d.duchesseDenoncee ? ', et la Colonie connaît son nom.' : '.') : d.confidenceDuchesse2 ? 'Elle te croit à moitié.' : '',
          d.promesseClovis ? 'Tu lui as promis que personne ne toucherait Clovis.' : ''
        ]); } },
    { g: 'vermillon', des: 1, portrait: 'clovis', nom: 'Clovis', role: 'le petit frère d\'Alexandra',
      texte: e => phrases([
        dr(e).clovisEspion ? 'Il a trouvé pour toi deux gardes qui parlaient de Reyon.' : '',
        dr(e).clovisParti === 'aubin' ? 'Tu l\'as fait sortir du château, vers Saint-Aubin, pendant la guerre contre Reyon.' : '',
        dr(e).c14 && dr(e).c14.clovis === 'avec' ? 'À quinze ans, il voulait partir avec la levée. Tu l\'as emmené au col à la place.' : dr(e).c14 && dr(e).c14.clovis === 'reste' ? 'À quinze ans, il voulait partir avec la levée. Il est resté au château.' : ''
      ]) },
    { g: 'vermillon', des: 1, portrait: 'senechal', nom: 'Le sénéchal', role: 'premier officier du Duc',
      texte: 'Il tenait les comptes du duché, et la taille à six setiers. Il préparait la chute du Duc avec le roi de Reyon.',
      mort: e => { const d = dr(e); if (!d.senechalMort && chap(e) < 3) return '';
        return d.revirement ? 'Mort la nuit où tu as tout avoué au Duc.' : d.refusSenechal ? 'Tué par le capitaine, après ton refus.' : d.fuite ? 'Mort dans la clairière. Tu avais fui.' : 'Tué de ta main, dans la forêt de l\'est.'; } },
    { g: 'vermillon', des: 1, portrait: 'capitaine', nom: 'Le capitaine', role: 'le vieux capitaine',
      texte: e => phrases([
        'Il a fait le travail du sénéchal pendant quatre ans, sans le titre.',
        dr(e).sabotageCapitaine ? 'Tu as vendu sa route aux déserteurs.' : ''
      ]),
      mort: e => dr(e).capitaineMort15 ? 'Mort sur la route du Loup, entre Alexandra et un pot à feu. Il avait soixante et un ans.' : dr(e).capitaineMort12 ? 'Mort dans l\'escalier de la tour, pendant le coup de Sorel.' : dr(e).capitaineMort ? 'Mort pendant la guerre contre Germie, l\'épée à la main.' : '' },
    { g: 'vermillon', des: 2, portrait: 'lothar', nom: e => dr(e).nomLothar || chap(e) >= 3 ? 'Lothar de Malvau' : 'Le jeune homme d\'armes', role: 'homme d\'armes du Duc',
      texte: e => { const d = dr(e);
        return phrases([
          'Né à Malvau, où vit encore sa mère.',
          d.lotharAllie ? 'Il te doit la vie, et il se tait.' : d.lotharFoudre || d.lotharParle ? 'Il a vu le tonnerre dans ta main.' : '',
          d.lotharEloigne ? 'Tu l\'as envoyé à Rondepierre, près de sa mère.' : d.lotharRecrute ? 'Il renseigne la Colonie sans le savoir.' : d.lotharProtege ? 'Tu l\'as protégé contre le Parti.' : '',
          d.lotharParti ? 'Parti avec la levée de Reyon.' : d.lotharGarde ? 'Tu l\'as gardé au château ; un autre est parti à sa place.' : ''
        ]); },
      mort: e => { const d = dr(e);
        return d.lotharTueAgent ? 'Le verrier s\'en est occupé. Tu l\'as laissé faire.' : d.lotharTue ? 'Tué de ta main, parce qu\'il avait trop vu.' : d.lotharMort ? 'Mort dans la forêt de l\'est.' : ''; } },
    { g: 'vermillon', des: 1, portrait: 'erudit', nom: e => dr(e).nomErudit ? 'Maître Aubrac' : 'L\'érudit de Reyon', role: 'savant de Reyon',
      texte: e => phrases(['Un des savants du duché, en robe bleue. Il parle longtemps des devoirs du suzerain.', dr(e).eruditEnnemi || dr(e).eruditMenace ? 'Il est ton ennemi.' : '']) },
    { g: 'vermillon', des: 6, si: e => dr(e).massacre, portrait: 'malvern', nom: 'Le comte de Malvern', role: 'membre du conseil',
      texte: 'Un des seigneurs du conseil. Il était sur ta liste.',
      mort: e => dr(e).malvernMort ? 'Tué de ta main au massacre du conseil, une balle sous l\'œil.' : '' },
    { g: 'vermillon', des: 6, si: e => dr(e).massacre || chap(e) >= 11, portrait: 'conseiller2', nom: 'Le baron de Sorel', role: 'membre du conseil',
      texte: e => { const d = dr(e), p = d.prepAlex, b = b12(e), r = d.ref12;
        return phrases([
          dr(e).massacre === 'liste' ? 'Il était sur ta liste. Au massacre du conseil, il s\'est jeté sous la table.' : 'Un des seigneurs du conseil.',
          p && p.baronPris ? 'Alexandra a vu venir sa trahison et l\'a fait arrêter avant la guerre.' : p && p.barons ? 'Il est passé à Germie avant la guerre.' : '',
          b && b.paix === 'indemnite' ? 'Ferrand l\'a livré avec la paix.' : '',
          r && r.sorel === 'pris' ? 'Pris pendant la Diète.' : r && r.sorel === 'fui' ? 'Enfui en Germie.' : r && r.sorel === 'coup' ? 'Son coup, pendant la Diète, a failli réussir.' : '',
          c13(e) && c13(e).ostrelle === 'installes' ? 'Ses terres ont été données aux réfugiés d\'Ostrelle.' : ''
        ]); } },
    { g: 'vermillon', des: 13, si: e => c13(e) && (c13(e).brecySort || c13(e).brecyFui), portrait: 'brecy', nom: 'Le sire de Brécy', role: 'seigneur du duché',
      texte: e => { const c = c13(e); return phrases(['Il écrivait à Romen, par un marchand de sel de Varenne.', c.brecySort === 'trieres' ? 'Livré à Trières.' + (dr(e).c14 ? ' Mort en prison, le 19 janvier.' : '') : c.brecySort === 'retourne' ? 'Il écrit maintenant à Romen sous ta dictée.' : c.brecyFui ? 'Enfui à Romen.' : '']); },
      mort: e => c13(e) && c13(e).brecySort === 'juge' ? 'Décapité à la foire.' : c13(e) && c13(e).brecySort === 'trieres' && dr(e).c14 ? 'Une « pneumonie », dans la prison de la caserne Nord.' : '' },

    /* --- La Colonie --- */
    { g: 'colonie', des: 4, portrait: 'gouverneur', nom: 'Le Gouverneur', role: 'gouverneur de la Colonie, à Trières',
      texte: e => phrases([
        'Pyjama de soie, cognac, et sa tasse de thé levée vers le portrait d\'Io.',
        dr(e).gouvDefie ? 'Tu lui as refusé un doigt. Il s\'en est souvenu.' : dr(e).guideSauve ? 'Tu as sauvé un voleur de cuivre devant lui, pour un doigt.' : '',
        dr(e).garantieSignee ? 'Il a signé la garantie pour Alexandra.' : '',
        dr(e).confidence === 'eva' ? 'Il a peur de la Direktorin Achenhaus. Il te l\'a dit sous les étoiles.' : '',
        md9(e) && md9(e).rapport ? '« La main douce est finie. » Il est passé seul par le portail le 21 août, et revenu le 30 octobre avec la guerre ouverte.' : '',
        dr(e).fin9 === 'forteresse' ? 'Son plan : une zone de guerre de douze kilomètres, trois lignes, forteresse sur forteresse.' : '',
        md10(e) ? '« Je suis un militaire, Vahl. Le sang, c\'est mon métier. Le leur, de préférence. Construisez bien. »' : '',
        dr(e).route9 === 'disgrace' ? 'Il t\'a fait dégrader devant une compagnie. « Je ne fusille pas les incapables. »' : ''
      ]),
      mort: e => (chap(e) >= 10 || dr(e).fin9) && !horsColonie(e) && dr(e).route9 !== 'disgrace' ? 'Mort à la radio, le premier jour de l\'insurrection, à sept heures quatorze. « Heil Io. »' : '' },
    { g: 'colonie', des: 4, portrait: 'karl', nom: 'Karl Strategger', role: e => chap(e) >= 10 && LC.carnet.route(e) === 'radical' ? 'Oberleutnant, ton égal en grade' : 'Oberleutnant, sénéchal de Vermillon pour la Colonie',
      texte: e => { const d = dr(e);
        return phrases([
          'Soixante ans, un œil de verre, aucune patience. Le Gouverneur l\'a choisi pour Vermillon.',
          d.bagarre === 'parole' || d.bagarre === 'refus' || d.bagarre === 'brutale' ? 'Au village des déportations, c\'est lui qui a tiré.' : '',
          LC.carnet.route(e) === 'independance' && chap(e) >= 9 && d.fin9 ? 'Parti seul à Trières pendant l\'insurrection.' + (d.resteDuche ? ' Tu as refusé de le suivre.' : '') : '',
          md9(e) ? 'La nuit de la cloche, il a tenu la baraque en chemise, puis ramené ses hommes au gisement et à Trières.' : '',
          { troupes: 'Il commande les troupes ; tu décides où elles vont.', 'etat-major': 'Ton chef d\'état-major.', gisement: 'Il tient le gisement, à part.' }[d.karlRole] || '',
          d.c15 && d.c15.fin === 'karl' ? 'Major, Gouverneur de la Colonie depuis le 2 décembre.' : d.c15 && d.c15.fin === 'gouverneure' ? 'Ton adjoint pour les affaires militaires. Il l\'a demandé avant de savoir que ce serait toi.' : ''
        ]); },
      mort: e => { const d = dr(e); if (d.camp !== 'reformateurs' || (chap(e) < 10 && !d.karlFin && !d.fin9)) return '';
        return { seul: 'Mort seul, à son heure, au parc des blindés.', adel: 'Tué par toi, au parc des blindés. Bien tiré, comme à l\'école.', alexandra: 'Alexandra l\'a laissé mourir à son heure, au parc des blindés.' }[d.karlFin] || 'Mort au parc des blindés.'; } },
    { g: 'colonie', des: 4, portrait: 'ludovic', nom: e => dr(e).nomLudovic ? 'Ludovic' : 'L\'aide de Karl', role: 'ordonnance de Karl, conscrit de Valdris',
      texte: e => phrases(['Il est toujours à deux pas derrière Karl.', dr(e).paroleLudovic ? 'Tu lui as promis d\'écrire à sa femme, s\'il mourait.' : '',
        md9(e) ? 'Il a conduit le camion sous les carreaux, la nuit de la cloche.' : '',
        md10(e) && md10(e).ludovic ? ({ pain: 'Numéro quatre-vingt-sept derrière la corde du secteur Sud-3. Tu lui as donné ton pain.', creuse: 'Numéro quatre-vingt-sept derrière la corde du secteur Sud-3. Il creuse.', hohlweg: 'Il creuse les coffrages du camp de Hohlweg, à deux kilomètres de sa femme.' }[md10(e).ludovic]) : '',
        md9(e) && md9(e).ludovic ? (md9(e).ludovic === 'famille' ? 'Désarmé par l\'ordre n° 1, il a rejoint sa famille au camp de Hohlweg. Tu l\'as demandé.' : 'Désarmé par l\'ordre n° 1, il est parti vers les camps du nord. Tu n\'as rien dit.') : '']),
      mort: e => dr(e).ludovicMort15 ? 'Une cave piégée de Saint-Rémi-des-Bornes, en criant aux trois autres de sortir. Il n\'a jamais vu son fils.' : dr(e).ludovicMort ? 'Un coup de hache, au corps à corps, à côté de Karl, pendant la guerre contre Germie. Il avait trente et un ans.' : '' },
    { g: 'colonie', des: 3, portrait: 'agent', nom: e => dr(e).agentNomme || chap(e) >= 10 ? 'Konrad Vogel' : 'Le verrier', role: 'agent du QG à Vermillon',
      texte: e => { const d = dr(e), rt = LC.carnet.route(e);
        return phrases([
          'Verrier de son état, et l\'homme du QG à Vermillon.',
          { allie: 'Il est venu en allié.', evaluateur: 'Il est venu t\'évaluer.', inquisiteur: 'Il est venu t\'inspecter. Il a commencé par ton père.' }[d.agentRole] || '',
          rt === 'reformateur' && chap(e) >= 10 ? 'Il était le correspondant de Vahl à Vermillon. Il t\'a évaluée pendant quatre ans.' : ''
        ]); },
      mort: e => dr(e).fin10 === 'eva' ? 'Mort dans son atelier, l\'hiver de la reprise de Trières.' + ({ brulee: ' Tu as brûlé sa lettre sans la lire.', remise: ' Tu as remis sa lettre à la Direktorin.', lue: ' Tu as lu sa lettre, puis tu l\'as brûlée.' }[dr(e).lettreVogel] || '') : '' },
    { g: 'colonie', des: 7, si: e => chap(e) >= 8 || dr(e).vahlNom || dr(e).penchantVahl, portrait: 'vahl', nom: 'Oberst Vahl', role: e => dr(e).camp === 'reformateurs' && chap(e) >= 10 ? 'gouverneur de Trières' : 'Administration civile',
      texte: e => { const d = dr(e);
        return phrases([
          'Le chef des réformateurs de Trières.',
          chap(e) >= 8 ? 'Le plan de tutelle de Vermillon, c\'est lui.' : '',
          d.sulfamides ? 'Il t\'a obtenu des sulfamides pour le dispensaire.' : '',
          md10(e) ? 'Il fournit le ciment des lignes et les travailleurs des camps. Il s\'attendait à des charges ; il a eu du béton, et il en a été surpris.' : '',
          { gouverneur: 'Tu lui as dit que tu servais le Gouverneur.', ecoute: 'Tu l\'as écouté.', denonce: 'Tu l\'as menacé de le dénoncer à Karl.' }[d.penchantVahl] || '',
          d.camp === 'reformateurs' && chap(e) >= 10 ? 'Gouverneur de Trières depuis l\'insurrection. Berlin a dit oui.' : '',
          d.fin11 === 'reformateurs' ? 'Une cour martiale suivra la conquête : il comparaîtra le premier.' : '',
          d.fin12f === 'victoire' ? 'La cour martiale est ajournée.' : d.fin12f === 'partiel' ? 'La cour martiale se réunira en avril.' : '',
          d.rf && chap(e) >= 14 ? 'Le portail ne s\'est pas ouvert le 9 avril. À la radio, il a dit que c\'était sa faute.' : '',
          d.rf && d.fin15f === 'partiel' ? 'Il a tenu Trières jusqu\'au 19 juillet, depuis un lit.' : ''
        ]); },
      mort: e => dr(e).vahlFusille15 ? 'Fusillé contre le mur du manège, le 21 juillet. On l\'a porté sur une chaise.' : dr(e).fin10 === 'eva' ? ({ eva: 'Exécuté par la Direktorin elle-même.', adel: 'Exécuté par toi. Il t\'a demandé de bien viser.', alexandra: 'Exécuté par Alexandra.' }[dr(e).vahlTireur] || 'Exécuté.') : '' },
    { g: 'colonie', des: 8, si: e => chap(e) >= 9 || dr(e).confidence === 'eva', portrait: 'eva', nom: 'La Direktorin Achenhaus', role: 'directrice générale de la Gestapo',
      texte: e => { const d = dr(e), rt = LC.carnet.route(e), c = c13(e);
        return phrases([
          'La pupille du Leader. Elle a vingt ans depuis vingt ans, dit-on. Des yeux blanc-gris, sans reflet.',
          'Ce qu\'elle décide, Berlin l\'a décidé.',
          rt === 'radical' && (chap(e) >= 10 || d.fin9) ? 'Sortie du portail à la fin de l\'insurrection, dix-neuf jours trop tôt. Il n\'y a plus de Gouverneur : elle commande Trières.' : '',
          rt === 'reformateur' && chap(e) >= 10 ? 'Elle a une copie de la lettre de Berlin.' + (chap(e) >= 11 ? ' Elle a inspecté la Colonie au printemps.' : ' Elle inspectera la Colonie au printemps.') : '',
          rt === 'independance' && chap(e) >= 10 ? 'Elle t\'a convoquée au portail, seule, le premier du mois.' : '',
          c && c.note != null ? `Son examen d'Alexandra : ${c.note} point${c.note > 1 ? 's' : ''}.` : '',
          d.c15 ? 'Elle a conduit la guerre contre la seconde Coalition, de la convocation d\'avril à la ville blanche.' : '',
          d.c15 && d.c15.fin ? 'Repartie par le portail le 2 décembre. D\'autres sujets l\'attendent au Reich.' : ''
        ]); } },
    { g: 'colonie', des: 9, si: e => !horsColonie(e) && dr(e).route9 !== 'disgrace', portrait: 'kessler', nom: 'Leutnant Marga Kessler', role: 'Administration civile',
      texte: e => { const rt = LC.carnet.route(e);
        return phrases([
          'Elle t\'a conduite chez Vahl, en civil, un soir de l\'été.',
          rt !== 'medieval' && rt !== 'independance' && (chap(e) >= 10 || dr(e).camp) ? 'Le premier matin de l\'insurrection, elle portait le brassard blanc des réformateurs.' : '',
          rt === 'radical' && chap(e) >= 10 ? 'Prisonnière après la reprise de Trières. Emmenée avec les autres. Tu ne l\'as pas revue.' : '',
          rt === 'reformateur' && dr(e).brandtFusille ? 'Elle a fait fusiller le major Brandt, sur ton silence.' : ''
        ]); } },
    { g: 'colonie', des: 9, si: e => !!(dr(e).rf || dr(e).c15 || dr(e).fin9 === 'forteresse'), portrait: 'pilote', nom: 'Leutnant Brauer', role: 'pilote du 109',
      texte: e => { const d = dr(e), r = d.rf;
        return phrases([
          'Vingt-quatre ans. Petit, sec, des mains de pianiste, les pommettes brûlées par le vent. Il parle peu, et en chiffres.',
          d.fin9 === 'forteresse' ? 'Sorti du portail le 30 octobre, à côté des six caisses de son avion. Il vole pour voir, pas pour bombarder.' : '',
          r ? 'Venu par le convoi d\'octobre, avec son avion en caisses. Vahl l\'a choisi à la place d\'une compagnie de chars.' : '',
          r && r.base ? (r.base === 'trieres' ? 'Basé à Trières, sur le terrain de manœuvre derrière la caserne, puis à Vermillon pendant le siège.' : 'Basé à Vermillon, sur le pré sous le château.') : '',
          r ? 'Il a fait un tonneau au-dessus du château pour les dix-sept ans d\'Alexandra. À Noël, il a joué du Schubert sur l\'épinette.' : '',
          r && r.brauer && r.brauer !== 'vivant' && r.brauer !== 'mort' ? 'Abattu le 3 mai au nord de Malbec.' : '',
          r && r.brauer === 'prisonnier' ? 'Prisonnier de Ferrand, exposé dans une cage devant sa tente.' + (d.fin15f === 'partiel' ? ' Rendu après le traité.' : '') : '',
          r && r.brauer === 'libere' ? 'Prisonnier de Ferrand, sorti de sa cage la nuit du 16 juin.' : '',
          r && r.brauer === 'blesse' && r.dernierVol === 'bombes' ? 'La nuit du 16 juin, il s\'est posé sur le ventre dans un champ de seigle, une jambe cassée. On l\'a retrouvé assis sur l\'aile, en train d\'écrire son carnet.' : '',
          r && r.avion !== 'perdu' && r.brauer !== 'mort' && r.brauer !== 'prisonnier' && r.vols != null ? `Essence restante : ${r.vols} sortie${r.vols > 1 ? 's' : ''}.` : ''
        ]); },
      mort: e => dr(e).brauerMort ? 'Tombé dans un bois au sud de Trières, la nuit du 16 juin. On a retrouvé l\'avion trois jours plus tard, à l\'envers. Son carnet était à jour.' : '' },
    { g: 'colonie', des: 9, si: e => !horsColonie(e) && dr(e).route9 !== 'disgrace', portrait: 'fiedler', nom: 'Hauptmann Reinhold Fiedler', role: 'Administration civile',
      texte: 'Trente-cinq ans, une alliance, des lunettes de lecture. Il est venu à Vermillon avec le plan des chantiers de la route. Sur la caisse qui lui sert de bureau, la photo d\'une femme et de deux enfants.',
      mort: e => dr(e).camp === 'reformateurs' ? 'Tué à la station radio, le premier matin, par les hommes du Gouverneur. Sa femme et ses enfants devaient passer le portail en décembre.' : '' },
    { g: 'colonie', des: 9, si: e => (!horsColonie(e) && dr(e).route9 !== 'disgrace') || dr(e).fin10 === 'medieval' || dr(e).fin10 === 'independance', portrait: 'kroger', nom: 'Kröger, Pfeiffer et Dorn', role: 'la section de Fiedler',
      texte: e => phrases([
        'Trois soldats de la Colonie à Vermillon.',
        dr(e).sectionSort === 'dorn-ecrit' ? 'Tu as épargné Dorn, et tu l\'as écrit dans ton rapport.' : dr(e).sectionSort === 'dorn-cache' ? 'Tu as caché Dorn. La Direktorin l\'a retrouvé à Varenne.' : '',
        dr(e).fin10 === 'medieval' || dr(e).fin10 === 'independance' ? (dr(e).dornCache ? 'Dorn a déserté. Tu l\'as caché dans les écuries.' : 'Dorn a déserté. Tu l\'as envoyé à Varenne.') : ''
      ]),
      mort: e => dr(e).sectionSort === 'trois' ? 'Fusillés tous les trois au fossé est.' : dr(e).sectionSort ? 'Kröger et Pfeiffer, fusillés au fossé est.' : '' },
    { g: 'colonie', des: 9, portrait: 'haller', nom: 'Fräulein Haller', role: 'institutrice allemande à Vermillon',
      texte: e => phrases(['Vingt-cinq ans. Elle apprend l\'allemand aux enfants du duché. Elle parle la langue d\'Argoos avec un accent si appliqué qu\'elle en devient presque compréhensible.', { signalee: 'La Direktorin l\'a laissée enseigner.', omise: 'Tu as retiré son nom de la liste. La Direktorin l\'avait déjà.' }[dr(e).hallerSort] || '']),
      mort: e => dr(e).hallerSort === 'tuee' ? 'Morte, l\'hiver de la reprise de Trières.' : '' },
    { g: 'colonie', des: 8, portrait: 'brenner', nom: 'Stabsarzt Brenner', role: 'médecin de la Colonie',
      texte: 'Il vient de Trières au dispensaire de Vermillon le mardi et le vendredi, avec une sacoche et une infirmière silencieuse.' },
    { g: 'colonie', des: 9, si: e => !horsColonie(e) && dr(e).route9 !== 'disgrace', portrait: 'brandt', nom: 'Major Brandt', role: 'troisième bataillon',
      texte: e => phrases(['Un major radical, blessé pendant l\'insurrection. Comptable avant la guerre ; il ne se trompe pas dans ses calculs.', c13(e) ? 'Il t\'a fait visiter la ville basse de Trières après le siège.' : '']),
      mort: e => dr(e).brandtFusille ? 'Fusillé contre les sacs de sable du parc des blindés, après sa reddition.' : '' },
    { g: 'colonie', des: 10, si: e => dr(e).fin10 === 'eva', portrait: 'soldat-colonie', nom: 'Caporal Heller', role: 'bataillon de travail',
      texte: 'Il n\'était pas sur la liste du mur.', mort: () => 'Il a tenté de passer chez les médiévaux. La Direktorin l\'a interrogé, puis exécuté elle-même.' },
    { g: 'colonie', des: 10, si: e => dr(e).fin10 === 'vahl', portrait: 'soldat-rad', nom: 'Hüttner', role: 'sergent de Karl',
      texte: e => phrases(['Il avait enterré des armes sous le plancher du moulin de Pierremont, pour parler à Berlin au prochain portail.', { reddition: 'Il s\'est rendu.', assaut: 'Pris dans l\'assaut du moulin.', alexandra: 'Alexandra l\'a fait sortir du moulin sans un coup de feu.' }[dr(e).moulin] || '', { bataillon: 'Il est au bataillon de travail.', direktorin: 'Tu l\'as remis à la Direktorin.' }[dr(e).huttner] || '']),
      mort: e => dr(e).huttner === 'fusille' ? 'Fusillé.' : '' },
    { g: 'colonie', des: 11, si: e => dr(e).prepAction === 'raid' && dr(e).raidResultat === 'complet', portrait: 'soldat-eva', nom: 'Brückner', role: 'soldat de la Colonie',
      texte: 'Il était du raid sur les greniers de Germie.', mort: () => 'Rattrapé par deux cavaliers, à dix mètres du camion.' },
    { g: 'colonie', des: 10, si: e => !!b12(e) || !!md10(e), portrait: 'haas', nom: 'Feldwebel Haas', role: e => md10(e) ? 'le commando de Rössler' : 'la colonne',
      texte: e => md10(e) ? 'Un Bavarois carré qui parle peu. Il tient l\'arrière du commando. À la Brise, il avait Alexandra dans sa lunette.' : b12(e).tonneaux === 'sortie' ? 'C\'est lui qui est allé chercher les tonneaux de Germie dans le fossé.' : 'Un sous-officier de la colonne.',
      mort: e => dr(e).haasMort ? 'Mort pendant la guerre contre Germie.' : '' },

    /* --- Les tiens --- */
    { g: 'tiens', des: 4, si: e => chap(e) >= 5 || dr(e).lichtVient, portrait: 'licht', nom: 'Licht Stein', role: 'ton petit frère, « Lili »',
      texte: e => { const d = dr(e);
        return phrases([
          'Tu l\'as élevé. Fähnrich dans les blindés, chargeur dans un Panzer IV. Il n\'a jamais su garder un secret.',
          d.lichtVient ? 'Ton ordonnance au gisement.' : '',
          (d.romLicht || 0) >= 2.5 && !d.lichtMort ? 'Alexandra lui écrit, et il garde toutes ses réponses.' : '',
          d.fiance === 'licht' ? 'Fiancé à Alexandra, pour gagner un an.' : '',
          c13(e) && c13(e).lichtEcole === true ? (dr(e).c15 ? 'Leutnant, trois chars à lui, dans la Kampfgruppe de la Direktorin.' : dr(e).c14 ? 'À l\'école d\'officiers de Trières. Leutnant en septembre.' : 'Il part à l\'école d\'officiers.') : c13(e) && c13(e).lichtEcole === false ? 'Il reste au sud.' : '',
          dr(e).c15 && dr(e).c15.lichtBrule ? 'Brûlé aux deux mains aux Bornes, quand son char a sauté sur un tonneau de poudre.' : ''
        ]); },
      mort: e => { const d = dr(e);
        if (d.lichtMort12) return LC.carnet.route(e) === 'reformateur' ? 'Mort devant Reyon, à côté de son char.' : 'Mort dans son char, au milieu du pré, pendant la guerre contre Germie.';
        if (d.lichtMort14) return 'Mort au gisement de Vermillon, la nuit du 26 avril, en sortant son char.';
        if (d.lichtMort15) return 'Mort devant Trières, la nuit du 16 juin.';
        if (d.lichtMort) return { entrepot: 'Mort dans l\'entrepôt de l\'intendance, en courant pour vous.', egouts: 'Mort dans la galerie 9, en retenant le lance-flammes.', char: 'Mort dans son char, la trappe fermée, comme il l\'avait promis.' }[d.lichtMortOu] || 'Mort pendant l\'insurrection.';
        return ''; } },
    { g: 'tiens', des: 5, portrait: 'sil:capitaine', nom: 'Ton père', role: 'de l\'autre côté du portail',
      texte: e => chap(e) >= 8 ? 'Resté au Reich. Une jambe qui lui fait mal quand il pleut, une petite médaille pour vingt ans de service, accrochée dans la cuisine. Licht lui écrit toutes les semaines ; toi, tous les six mois. Il comprend toujours, tard.' : 'Resté au Reich.' },
    { g: 'tiens', des: 2, portrait: 'sil:servante', nom: 'Ta mère', role: '',
      texte: 'Elle chantait une valse. C\'est tout ce qui te reste d\'elle.' },

    /* --- Argoos --- */
    { g: 'argoos', des: 1, portrait: 'roi', nom: 'Le roi de Reyon', role: e => chap(e) >= 7 ? 'roi déchu' : 'suzerain de Vermillon',
      texte: e => { const d = dr(e);
        return phrases([
          'Il voulait le duché par le sénéchal.',
          chap(e) >= 3 ? (d.lettreGardee ? 'Tu gardes sa lettre.' : d.lettreDuc ? 'Le Duc a sa lettre.' : '') : '',
          { cortege: 'Prisonnier, il a traversé le bourg sous les pierres.', germie: 'Prisonnier, tu l\'as fait offrir à Germie.', chambre: 'Prisonnier, il a eu sa chambre.' }[d.roiSort] || '',
          chap(e) >= 8 ? 'Germie a absorbé son royaume.' : ''
        ]); } },
    { g: 'argoos', des: 2, portrait: 'general', nom: e => dr(e).nomGeneral ? 'Aldric de Montclair' : 'Le général de Reyon', role: 'général de Reyon',
      texte: 'Il commandait les trois mille hommes de Reyon.' },
    { g: 'argoos', des: 3, portrait: 'garcon', nom: e => chap(e) >= 7 ? 'Le cadet d\'Aubrecourt' : 'Le garçon de Germie', role: 'fils d\'un seigneur de Germie',
      texte: e => { const rg = dr(e).romGermie || 0; return phrases(['« Mon père a trois châteaux et un ours. »', rg >= 1 ? 'Il écrit à Alexandra, des lettres à la cire verte.' : '', rg >= 2.5 && chap(e) >= 9 ? 'Mal orthographiées.' : '', dr(e).cadetVenu ? 'Il est venu avec l\'ambassade de Germie, après le siège.' : '']); } },
    { g: 'argoos', des: 8, portrait: 'roi-germie', nom: 'Ferrand II', role: 'roi de Germie',
      texte: e => { const d = dr(e), b = b12(e), r = d.ref12;
        return phrases([
          'Il a absorbé le royaume de Reyon.',
          d.vassal === 'germie' ? 'Vermillon lui a prêté hommage, sur ton conseil.' : '',
          d.fin9 === 'forteresse' ? 'Il est venu en personne à Roncel, une nuit de juillet, en manteau de laine, pour chasser la Colonie du duché.' : '',
          d.fin11 === 'radical' ? 'Il a marché sur le duché, à part de la coalition.' : '',
          b ? ({ tenu: 'Son armée est repartie en ordre par le col.', deroute: 'Son armée s\'est débandée.', ecrase: 'Son armée a été détruite.' }[LC.c12 && LC.c12.issue ? LC.c12.issue(e) : ''] || '') : '',
          b ? ({ treve: 'Trêve d\'un an.', indemnite: 'Il a payé trente mille écus.', vallee: 'Il a cédé la vallée haute de la Sorne.', rachat: 'Il a racheté Varenne.', reyon: 'Il a cédé Reyon pour récupérer Varenne.' }[b.paix] || '') : '',
          r ? (r.reyonSauvee ? 'Reyon lui a tenu tête.' : r.reyon === 'charte' ? 'Il a accordé une charte à Reyon.' : 'Il a repris Reyon.') : ''
        ]); } },
    { g: 'argoos', des: 8, portrait: 'marchandGermie', nom: 'Anselme', role: 'cartographe de Ferrand',
      texte: e => { const d = dr(e), b = b12(e);
        return phrases([
          'Il s\'est d\'abord présenté comme un marchand de Germie. Il renseignait Vogel.',
          d.carteGermie ? 'Il t\'a donné une carte de Varenne, fausse exprès.' : '',
          md9(e) ? 'Il a compté pour Ferrand les trois cent quarante Allemands du duché, et les fusils égarés.' : '',
          d.prepAction === 'anselme' ? 'Il a porté à Germie les mensonges que tu lui as dictés.' : '',
          b && b.anselme === 'prevot' ? (b.paix === 'rachat' || b.paix === 'reyon' ? 'Prévôt de Varenne jusqu\'à la paix.' : 'Prévôt de Varenne pour la Colonie.') : ''
        ]); } },
    { g: 'argoos', des: 8, portrait: 'legat', nom: 'Octave Severan', role: 'légat de Romen',
      texte: e => { const d = dr(e), r = d.ref12, c = c13(e);
        return phrases([
          'Légat de la Marche orientale, par la volonté de l\'Empereur. Il parle la langue d\'Argoos.',
          { luger: 'À la frontière, une cuirasse de Romen a arrêté ta balle de pistolet.', mauser: 'À la frontière, ta balle de fusil a traversé une cuirasse de Romen.', refus: 'À la frontière, tu as refusé de tirer.' }[d.romenTest] || '',
          r ? ({ parole: 'Tu lui as donné ta parole.', officiel: 'Tu l\'as renvoyé vers Trières.', bluff: 'Il n\'a pas cru à tes dix mille hommes.' }[r.romen] || '') : '',
          c ? ({ montrer: 'Tu lui as tout montré.', surveiller: 'Tu l\'as fait surveiller.', renvoyer: 'Tu l\'as renvoyé.', vendre: 'Tu lui as vendu de l\'huile.' }[c.legat] || '') : '',
          dr(e).c14 ? ({ ferme: 'Au col, en janvier, tu lui as posé un ultimatum pour la tour.', echange: 'Au col, en janvier, tu lui as échangé la tour contre le péage du sel.', commission: 'Au col, en janvier, vous avez convenu d\'une commission d\'arpenteurs.', menti: 'Au col, en janvier, vous avez parlé de la tour. Ton rapport a dit autre chose.' }[dr(e).c14.col] || '') : ''
        ]); } }
  ];

  const visible = (p, e) => chap(e) >= p.des && (!p.si || p.si(e));
  const val = (v, e) => typeof v === 'function' ? v(e) : v;

  function personnages(e, o) {
    const E = o.echapper;
    let html = '<p class="cn-intro">Ceux que tu as croisés, et ce que tu sais d\'eux. Les noms barrés sont ceux des morts.</p>';
    GROUPES.forEach(([g, titre]) => {
      const liste = PERSOS.filter(p => p.g === g && visible(p, e));
      if (!liste.length) return;
      html += `<h3 class="cn-groupe">${E(titre)}</h3>`;
      liste.forEach(p => {
        let mort = '';
        try { mort = p.mort ? p.mort(e) : ''; } catch (x) { mort = ''; }
        let texte = '';
        try { texte = val(p.texte, e) || ''; } catch (x) { texte = ''; }
        const role = val(p.role, e);
        const portrait = p.portrait ? `<canvas class="cn-portrait" width="80" height="80" data-portrait="${E(p.portrait)}" aria-hidden="true"></canvas>` : '';
        html += `<div class="cn-fiche${mort ? ' mort' : ''}${portrait ? ' avec-portrait' : ''}">${portrait}<div><b>${E(val(p.nom, e))}</b>${role ? `<span class="cn-role">${E(role)}</span>` : ''}<p>${E(texte)}${mort ? ' ' + E(mort) : ''}</p></div></div>`;
      });
    });
    return html;
  }

  // le portrait d'une fiche : celui que la scène montrerait aujourd'hui (même distribution, même variante), sans décor
  LC.portraitCarnet = function (canvas, cle, e) {
    try {
      if (cle.startsWith('sil:')) return LC.dessinerSilhouette(canvas, cle.slice(4), 'transparent');
      const d = LC.DISTRIBUTION[cle]; if (!d) return;
      const perso = typeof d.perso === 'function' ? d.perso(e) : d.perso;
      const variante = typeof d.variante === 'function' ? d.variante(e) : (d.variante || 0);
      const P = LC.PERSONNAGES[perso]; if (!P) return;
      P.dessiner(canvas, 'transparent', variante, 'neutre', { souffle: 0, cligne: 0, regard: 0 });
    } catch (x) { /* un portrait manqué ne doit pas vider le carnet */ }
  };

  /* ---------- lexique ---------- */
  // des : chapitre à partir duquel le mot a été entendu
  const LEXIQUE = [
    ['L\'allemand de la Colonie', [
      ['Direktorin', 9, 'Directrice. Le titre de la Direktorin Achenhaus. Personne ne l\'appelle autrement.'],
      ['Oberst', 7, 'Colonel. Vahl.'],
      ['Major', 9, 'Commandant de bataillon.'],
      ['Hauptmann', 9, 'Capitaine. Fiedler.'],
      ['Oberleutnant', 4, 'Lieutenant en premier. Karl ; toi, après la reprise de Trières, sur la route radicale.'],
      ['Leutnant', 1, 'Lieutenant. Ton grade.'],
      ['Fähnrich', 9, 'Aspirant officier. Le grade de Licht.'],
      ['Fahnenjunker', 8, 'Élève officier. Licht, sur l\'invitation du Gouverneur.'],
      ['Feldwebel', 9, 'Sergent-chef. Kröger, Haas.'],
      ['Unteroffizier', 11, 'Sous-officier, caporal-chef. Le chef de char.'],
      ['Gefreiter', 12, 'Caporal, le premier galon. Hahn.'],
      ['Stabsarzt', 8, 'Médecin militaire, capitaine. Brenner.'],
      ['Herr, Frau, Fräulein', 1, 'Monsieur, madame, mademoiselle. « Herr Gouverneur », « Frau Direktorin », « Fräulein Haller ».'],
      ['Hochfürst', 1, 'Haut prince. La façon dont tu t\'adresses au Duc, en allemand.'],
      ['Jawohl', 1, 'Oui, à vos ordres.'],
      ['Heil Io', 4, 'Le salut. Io est le Leader : un portrait à cheveux blancs, une petite cicatrice au menton, au mur de chaque bureau de Trières.'],
      ['Lili', 5, 'Le surnom de Licht.'],
      ['Panzer IV', 5, 'Le char de la Colonie. Licht y charge les obus.'],
      ['MG42, MP40', 9, 'Mitrailleuse, pistolet-mitrailleur.'],
      ['Luger, Mauser', 1, 'Ton pistolet, ton fusil.'],
      ['Kübelwagen', 7, 'La voiture tout-terrain de l\'armée.'],
      ['Panzerfaust', 9, 'Lance-roquette antichar, à un coup.'],
      ['Volksempfänger', 9, 'Le récepteur radio du peuple, tel qu\'on en vend au Reich.']
    ]],
    ['La Colonie', [
      ['Le Reich', 1, 'Ton pays, de l\'autre côté du portail. Berlin, le Leader, ta famille.'],
      ['La Colonie', 1, 'Le Reichskommissariat Argen, adossé au centre de l\'Himeron. Trières, ses puits, ses casernes et ses camps, et les principautés voisines, annexées.'],
      ['Le portail', 1, 'Le passage entre le Reich et Argoos. Il s\'ouvre à date fixe ; le courrier, les hommes et les ordres passent avec lui.'],
      ['Trières', 1, 'La capitale de la Colonie, au pied de l\'Himeron. Le Gouvernement, la raffinerie, le parc des blindés.'],
      ['Le QG', 1, 'Ceux qui t\'ont envoyée, et à qui tu écris. Ils lisent tout, y compris les lettres de ton frère.'],
      ['Le Gouvernement', 4, 'Le bâtiment du Gouverneur à Trières, et ce qu\'on y décide.'],
      ['Verdienst, Familie, Reich', 8, 'Le Mérite, la Famille, le Reich : le slogan du Leader. Fräulein Haller l\'écrit au tableau en lettres gothiques ; les enfants répètent sans comprendre.'],
      ['Le gisement', 4, 'Le pétrole de Vermillon. La raison pour laquelle Trières s\'intéresse au duché.'],
      ['L\'Administration civile', 7, 'Les bureaux de Vahl : recensement, cadastre, écoles, dispensaires.'],
      ['Radicaux et réformateurs', 9, 'Les deux camps de l\'insurrection. Les réformateurs portaient un brassard blanc.'],
      ['La Gestapo', 9, 'La police secrète du Reich. La Direktorin la dirige.'],
      ['La Direction de la Colonie', 10, 'Ce qui remplace le Gouverneur sur la route radicale : la Direktorin, et ceux qui écrivent sous sa dictée.'],
      ['Le bataillon de travail', 10, 'Là où vont les prisonniers qui ne sont pas sur la liste du mur.'],
      ['Feldgendarmerie', 8, 'La gendarmerie de campagne.'],
      ['Les bataillons d\'Argoos', 14, 'Les hommes levés dans les pays protégés, formés à Trières par des sergents allemands. Sur les papiers : Hilfswillige.'],
      ['Zahlmeister', 15, 'Payeur. Heyn, de Stettin, vendu à Romen pour trois cent douze sous d\'or.'],
      ['Meldebeutel', 15, 'Le sac lesté, à banderole, que le pilote lâche au-dessus d\'un camp pour y déposer un message.'],
      ['Le 109', 15, 'Le seul avion du continent. Un Messerschmitt, un pilote, le Leutnant Brauer, et de l\'essence pour une sortie par jour. Les Targaiens l\'appellent le dragon.'],
      ['Le 109 (Vermillon)', 13, 'Le seul avion du continent : un Messerschmitt, venu par le convoi d\'octobre à la place d\'une compagnie de chars, parce que Vahl l\'a demandé. Un pilote, le Leutnant Brauer. L\'essence d\'aviation ne se fabrique pas ici : chaque sortie est comptée.'],
      ['Le carnet de vol', 13, 'Le cahier de Brauer : la durée, la cible, ce qu\'il a vu, en chiffres. Il compte les tentes, les fours et les chevaux. Une copie va à Vermillon, une autre à Trières.'],
      ['La saison morte', 13, 'D\'octobre à avril, entre deux ouvertures du portail. Pas de renforts, pas de courrier, pas de Direktorin. Ce que la Colonie vaut seule.'],
      ['L\'ultimatum de Castel-Aure', 13, 'Les princes d\'Argoos, réunis sous l\'empereur Aurèle, donnent à la Colonie jusqu\'au 1er mars pour repasser le miroir, avec ses armes, ses biens et ses gens. Ils ne veulent pas conquérir la Colonie. Ils veulent qu\'elle parte.'],
      ['Le registre des foyers', 15, 'Les noms des soldats de métier des pays alliés, et ceux de leurs familles, tenus par les fonctionnaires de la Colonie pendant la guerre.'],
      ['Hohlstein', 13, 'Le camp, à quatorze kilomètres au sud-ouest de Trières. Les sujets de la Coalition y vont, femmes et enfants compris.']
    ]],
    ['Argoos', [
      ['Argoos', 1, 'Le continent, à l\'extrémité orientale de l\'océan Occidental.'],
      ['Vermillon', 1, 'Le duché d\'Alexandra, vassal de Reyon quand tu arrives.'],
      ['Reyon', 1, 'L\'autre royaume du centre, dont Vermillon était le vassal.'],
      ['Germie', 1, 'Un des deux royaumes du centre. Ferrand II.'],
      ['Romen', 1, 'L\'empire du nord, des collines jusqu\'à l\'Himeron. Des routes pavées depuis huit siècles, des aqueducs, des cuirasses, un empereur. Les duchés entre l\'Empire et la mer sont ses vassaux.'],
      ['Targaien', 1, 'Le royaume du sud.'],
      ['L\'Himeron', 1, 'La chaîne de montagnes. La Colonie est adossée à son centre.'],
      ['Le sénéchal', 1, 'Le premier officier d\'un duché : les comptes, la justice, la garde.'],
      ['La taille', 3, 'L\'impôt des paysans. Six setiers, à Vermillon.'],
      ['La levée', 4, 'Les hommes que le suzerain peut appeler à la guerre.'],
      ['La corvée', 13, 'Les jours de travail dus au seigneur, par feu.'],
      ['La Coalition', 11, 'Les rois qui ont marché sur Trières. Germie n\'en fait pas partie.'],
      ['Calden, Ostrelle, Valdris', 13, 'Trois royaumes de la Coalition. Les chars de la Colonie les ont traversés en trois semaines, pendant que leur armée mourait dans la ville basse de Trières.'],
      ['La Ligue', 12, 'Les duchés de l\'est réunis autour de Vermillon contre Ferrand, sur la route réformatrice. Ils délibèrent en Diète.'],
      ['Vermhen', 12, 'Le royaume de Vermillon et de Reyon, s\'il est proclamé.'],
      ['Le meilleur catel', 14, 'Quand un paysan meurt, le seigneur prend la meilleure bête de la maison. Souvent la seule.'],
      ['La Haute-Marche', 14, 'L\'ancienne principauté du col, annexée par la Colonie il y a quatre ans. On renomme ses villages en allemand.'],
      ['Aumont, Lisle, Courtenay', 14, 'Trois duchés de la côte, vassaux de Romen. L\'empereur Aurèle y lève la dîme de guerre.'],
      ['Haut-Targ', 15, 'La capitale des Targaiens, sur un rocher de trois cents mètres. Tombée le 27 juin, après dix-neuf jours d\'obus.'],
      ['Le défilé du Loup', 15, 'La seule route praticable vers les plateaux targaiens. Trois murs de pierre sèche, et un névé sur la gauche.'],
      ['Valcourt', 15, 'La capitale de Germie, dans une boucle de rivière. La porte d\'eau, les moulins, la place du couronnement.'],
      ['La plaine des Bornes', 15, 'La dernière plaine avant Romen, plantée de bornes de pierre par les légions. Le 2 octobre.'],
      ['La ville blanche', 15, 'Romen, la capitale. Onze kilomètres de remparts de calcaire, mille deux cents ans, quatre aqueducs.'],
      ['La chienne de Trières', 15, 'Le nom que les coalisés donnent à Alexandra. Une gravure sur bois et une chanson de onze couplets.']
    ]]
  ];

  function lexique(e, o) {
    const E = o.echapper, n = chap(e), rt = o.route(e);
    let html = '<p class="cn-intro">Les mots de la Colonie et d\'Argoos, à mesure que tu les rencontres.</p>';
    LEXIQUE.forEach(([titre, mots]) => {
      const vus = mots.filter(([m, des]) => {
        if (n < des) return false;
        if (m === 'La Direction de la Colonie' || m === 'Hohlstein' || m === 'La Coalition' || m === 'Calden, Ostrelle, Valdris') return rt === 'radical';
        if (m === 'La Ligue' || /^Le 109 \(|^La saison morte|^L'ultimatum de Castel-Aure|^Le carnet de vol/.test(m)) return rt === 'reformateur';
        if (['Les bataillons d\'Argoos', 'Zahlmeister', 'Le 109', 'Le registre des foyers', 'Haut-Targ', 'Le défilé du Loup', 'La plaine des Bornes'].includes(m)) return rt === 'radical';
        if (m === 'Vermhen') return !!dr(e).vermhen;
        return true;
      });
      if (!vus.length) return;
      html += `<h3 class="cn-groupe">${E(titre)}</h3><dl class="cn-chrono">`;
      vus.forEach(([m, , t]) => { html += `<dt>${E(m)}</dt><dd>${E(t)}</dd>`; });
      html += '</dl>';
    });
    return html;
  }

  /* ---------- chronologie ---------- */
  const SQUELETTE = {
    1: () => 'Tu arrives à Vermillon comme préceptrice. Alexandra a neuf ans.',
    2: () => 'Le soixante-troisième jour. Le complot du sénéchal, la forêt de l\'est.',
    3: () => 'Les dix ans d\'Alexandra. L\'examen devant le Duc. Le verrier arrive au château.',
    4: () => 'D\'une année à l\'autre, de dix à quatorze ans. Karl Strategger, les déportations, le pétrole.',
    5: () => 'La bataille contre les chevaliers de Reyon. Le gisement. Alexandra apprend ce que tu es.',
    6: () => 'La guerre d\'indépendance contre Reyon. Le massacre du conseil.',
    7: () => 'L\'hiver et le siège. Le roi de Reyon prisonnier. Germie absorbe Reyon.',
    8: () => 'D\'avril à la Saint-Jean. Le plan de tutelle de Vahl, l\'hommage à Germie, la frontière de Romen.',
    9: rt => rt === 'independance' ? 'L\'été et l\'automne au duché. Alexandra a quinze ans. Trières brûle pendant quatre jours ; la radio se tait.' : rt === 'medieval' ? 'L\'entrevue de Roncel, la nuit de la cloche, le gisement abandonné. Le Gouverneur revient de Berlin avec la guerre ouverte. Forteresse sur forteresse.' : 'L\'été et l\'automne. Alexandra a quinze ans. L\'insurrection de Trières : quatre jours.',
    10: rt => rt === 'medieval' ? 'L\'hiver sur les lignes : tranchées, mines, béton. Le commando de Rössler à la Brise et à Roncel. La Coalition de Varenne.' : rt === 'radical' ? 'L\'hiver. La Direktorin reprend Trières.' : rt === 'reformateur' ? 'L\'hiver. Vahl gouverne Trières.' : 'L\'hiver au duché, sans nouvelles.',
    11: rt => rt === 'radical' ? 'De janvier au 5 avril. La Coalition marche sur Trières ; le duché se prépare contre Germie.' : 'De janvier à avril. L\'inspection de la Direktorin.',
    12: (rt, e) => rt === 'radical' ? 'Du 6 au 15 avril, la guerre contre Germie. Puis la paix' + (dr(e).vermhen ? ', et le 1er mai, Vermhen.' : '.') : 'D\'avril au 1er septembre : le sud, Reyon, la Ligue, la Diète.',
    13: rt => rt === 'reformateur' ? 'D\'octobre à février. Le convoi d\'octobre, le Leutnant Brauer, l\'offre de Romen à Alexandra, l\'ultimatum de Castel-Aure. Alexandra a dix-sept ans.' : 'Du 14 juin au 1er octobre. Trières délivrée, l\'examen, Hohlstein, la foire.',
    14: rt => rt === 'reformateur' ? 'De mars à mai. La coalition entre en Argoos ; le portail ne s\'ouvre pas le 9 avril ; le siège du gisement ; Brauer abattu.' : 'Du 3 novembre au 21 mars. La levée, le col, la lettre de l\'empereur, le dégel. Alexandra a dix-sept ans.',
    15: rt => rt === 'reformateur' ? 'Juin et juillet. La colonne du sud monte à Trières. La nuit du 16 juin. Le portail du 19 juillet.' : 'Du 2 avril au 2 décembre. La guerre ouverte : les Targaiens, Germie, Romen. Puis le partage, et le départ de la Direktorin.'
  };
  const garder = l => typeof l === 'string' && l && !/^Tentatives|^Discipline \d|^À suivre|^Soupçons de la Direction/.test(l);

  // pour les parties sauvegardées avant le carnet : les lignes du bilan qui ne dépendent pas des jauges
  function bilanStable(e, n) {
    const f = LC.bilans && LC.bilans[n];
    if (!f) return [];
    const essai = (j, t) => {   // t : traits opposés d'un essai à l'autre, pour écarter les lignes qui en dépendent
      const c = JSON.parse(JSON.stringify(e));
      c.jauges = Object.assign({}, c.jauges, { colonie: j, alexandra: j, soupcons: j });
      c.traits = t;
      c.rel = new Proxy({}, { get: () => (j > 50 ? 5 : -5) });
      try { return f(c).filter(garder); } catch (x) { return null; }
    };
    const a = essai(10, { discipline: 19, lucidite: 1, empathie: 1 }), b = essai(90, { discipline: 1, lucidite: 1, empathie: 19 });
    if (!a || !b) return [];
    return a.filter(l => b.includes(l));
  }

  function chronologie(e, o) {
    const E = o.echapper, n = chap(e), bc = e.bilansChapitres || {};
    let html = '<p class="cn-intro">Ce qui s\'est passé, chapitre par chapitre, dans ta partie.</p><dl class="cn-chrono">';
    for (let i = 1; i <= Math.min(n, 15); i++) {
      const rt = o.route(e, i), sq = SQUELETTE[i] ? SQUELETTE[i](rt, e) : '';
      const fini = i < n || !!bc[i];
      let lignes = fini ? (bc[i] || bilanStable(e, i)).filter(garder) : [];
      html += `<dt>${E(o.titreChapitre(e, i))}</dt><dd><p>${E(sq)}${fini ? '' : ' <i>En cours.</i>'}</p>`;
      if (lignes.length) html += '<ul class="cn-notes">' + lignes.map(l => `<li>${E(l)}</li>`).join('') + '</ul>';
      html += '</dd>';
    }
    return html + '</dl>';
  }

  /* ---------- mémorial ---------- */
  function morts(e, o) {
    const d = dr(e), n = chap(e), rt = o.route(e), b = b12(e), c = c13(e), r = d.ref12;
    const M = []; // [chapitre, nom, comment]
    const add = (ch, nom, t) => { if (ch <= n) M.push([ch, nom, t]); };
    if (d.senechalMort || n >= 3) add(2, 'Le sénéchal', d.refusSenechal ? 'Tué par le capitaine.' : d.revirement ? 'La nuit de tes aveux au Duc.' : d.fuite ? 'La clairière.' : 'De ta main, dans la forêt de l\'est.');
    if (d.sergentMort) add(2, 'Le vieux sergent', 'Il a pris le coup qui t\'était destiné.');
    if (d.lotharTueAgent) add(3, 'Lothar de Malvau', 'Le verrier.');
    else if (d.lotharTue) add(2, 'Lothar de Malvau', 'De ta main.');
    else if (d.lotharMort) add(2, 'Lothar de Malvau', 'La forêt de l\'est.');
    if (d.frondeurMort) add(4, 'Un homme avec une pierre', 'Au village des déportations.');
    if (d.garconFourMort) add(4, 'Un enfant', 'Le four à pain.');
    if (d.garconMort) add(4, 'Un enfant', 'Laissé sans soins, pour ta couverture.');
    if (d.malvernMort) add(6, 'Le comte de Malvern', 'Le massacre du conseil.');
    if (d.adelLaisse) add(7, 'Claude von Bergmann, duc de Vermillon', 'Le siège.');
    if ((n >= 10 || d.fin9) && rt !== 'medieval' && rt !== 'independance') add(9, 'Le Gouverneur', 'À la radio, le premier jour, sept heures quatorze.');
    if (d.lichtMort && !d.lichtMort12 && !d.lichtMort14 && !d.lichtMort15) add(9, 'Licht Stein', { entrepot: 'L\'entrepôt de l\'intendance.', egouts: 'La galerie 9.', char: 'Dans son char, la trappe fermée.' }[d.lichtMortOu] || 'L\'insurrection.');
    if (d.camp === 'reformateurs' && (d.karlFin || n >= 10)) add(9, 'Karl Strategger', 'Le parc des blindés.');
    if (d.camp === 'reformateurs' && (n >= 10 || d.fin9)) add(9, 'Hauptmann Fiedler', 'La station radio, le premier matin.');
    if (d.brandtFusille) add(9, 'Le major Brandt', 'Contre les sacs de sable, après sa reddition.');
    if (d.fin10 === 'eva') {
      add(10, 'Oberst Vahl', { eva: 'Exécuté par la Direktorin.', adel: 'Exécuté par toi.', alexandra: 'Exécuté par Alexandra.' }[d.vahlTireur] || 'Exécuté.');
      add(10, 'Konrad Vogel', 'Son atelier.');
      add(10, 'Le caporal Heller', 'Exécuté par la Direktorin.');
      if (d.sectionSort === 'trois') add(10, 'Kröger, Pfeiffer et Dorn', 'Le fossé est.');
      else if (d.sectionSort) add(10, 'Kröger et Pfeiffer', 'Le fossé est.');
      if (d.hallerSort === 'tuee') add(10, 'Fräulein Haller', 'L\'hiver de la reprise.');
    }
    if (d.huttner === 'fusille') add(11, 'Hüttner', 'Fusillé.');
    if (d.prepAction === 'raid' && d.raidResultat === 'complet') add(11, 'Brückner', 'Le raid sur les greniers de Germie.');
    if (b) {
      if (d.ducMort12) add(12, 'Claude von Bergmann, duc de Vermillon', 'Le pont de Hautbois, le 7 avril.');
      if (d.capitaineMort) add(12, 'Le capitaine', 'La guerre contre Germie.');
      if (d.ludovicMort) add(12, 'Ludovic', 'Le corps à corps, à côté de Karl.');
    if (d.fin10 === 'lignes' && d.md10 && d.md10.glace === 'couvrir') add(10, 'Gefreiter Pohl', 'Sur la glace de la Brise, une flèche dans le cou. On n\'a pas pu le prendre.');
      if (d.haasMort) add(12, 'Le Feldwebel Haas', 'La guerre contre Germie.');
      if (d.chefCharMort) add(12, 'Le chef de char', 'Le pré.');
      if (d.lichtMort12) add(12, 'Licht Stein', 'Dans son char, au milieu du pré.');
      if (b.envahir) add(12, 'Le Gefreiter Hahn', 'Un carreau d\'arbalète, à Saint-Lié.');
    }
    if (r) {
      if (d.capitaineMort12) add(12, 'Le capitaine', 'L\'escalier de la tour, pendant le coup de Sorel.');
      if (d.lichtMort12) add(12, 'Licht Stein', 'Devant Reyon, à côté de son char.');
    }
    if (c && c.brecySort === 'juge') add(13, 'Le sire de Brécy', 'Décapité à la foire.');
    const k14 = d.c14;
    if (k14 && c && c.brecySort === 'trieres') add(14, 'Le sire de Brécy', 'Une « pneumonie », à Trières, le 19 janvier.');
    if (k14 && k14.canal === 'refus') add(14, 'Le baron de Cuzac', 'Retrouvé dans son puits.');
    const k15 = d.c15;
    if (k15) {
      const ou = { "Le régent d'Ostrelle": "Fusillé dans la cour du Gouvernement, le 2 avril.", "Gautier Mercœur, sergent de Malbec": "Fusillé au pont, à six heures.", "Le capitaine": "La route du Loup, entre Alexandra et un pot à feu.", "Fournier, sergent de la garde": "La route du Loup.", "L'empereur des Targaiens": "Pendu au sommet de la rampe de Haut-Targ.", "Le fils aîné du régent d'Ostrelle": "La peste, devant Haut-Targ.", "Le colporteur de Malbec": "Pendu un jour de foire.", "Le Zahlmeister Heyn": "Fusillé.", "Ferrand II de Germie": "Décapité sur la place du couronnement.", "Le lieutenant du poste du col": "Les cabines de bronze, la nuit du 19 septembre.", "Ludovic": "Une cave de Saint-Rémi-des-Bornes. Il n'a jamais vu son fils.", "Un caporal de la colonne, à Saint-Rémi": "Une trappe, dans une cave.", "Le Légat Severan": "Pour une porte et des archives." };
      (k15.morts || []).forEach(nom => add(15, nom, ou[nom] || 'La guerre contre la seconde Coalition.'));
    }

    const rf = d.rf;
    if (rf) {
      if (d.lichtMort14) add(14, 'Licht Stein', 'Le gisement, la nuit du 26 avril.');
      if (d.lichtMort15) add(15, 'Licht Stein', 'Devant Trières, la nuit du 16 juin.');
      if (d.brauerMort) add(15, 'Leutnant Brauer', 'Un bois au sud de Trières, l\'avion à l\'envers.');
      if (d.vahlFusille15) add(15, 'Oberst Vahl', 'Fusillé contre le mur du manège, le 21 juillet, assis sur une chaise.');
    }
    // les morts qu'on compte
    const C = []; // [chapitre, texte]
    const cpt = (ch, t) => { if (ch <= n) C.push([ch, t]); };
    if (d.mortsConseil) cpt(6, `Le massacre du conseil : ${d.mortsConseil === 28 ? 'vingt-huit' : 'quarante'} morts sur les dalles.`);
    if (d.fin10 === 'eva') cpt(10, 'Quatre-vingt-trois réformateurs fusillés contre le bunker.');
    if (d.moulin === 'assaut') cpt(10, 'Le moulin de Pierremont : deux morts.');
    if (b) cpt(12, `La colonne : ${b.pertes || 0} morts sur ${LC.c12 ? LC.c12.EFFECTIF : 107}, ${b.blesses || 0} blessés.`);
    if (r && r.reyon !== 'charte' && !r.reyonSauvee) cpt(12, 'Reyon : douze bourgeois pendus aux créneaux.');
    if (c) {
      cpt(13, 'Le siège de Trières : trois cent quatre-vingt-quatre morts de la Colonie depuis mars. Vingt-six mille hommes de la Coalition entrés dans la ville basse ; huit mille sept cents en sont sortis.');
      if (c.typhus === 'brule') cpt(13, 'Le camp du typhus brûlé : soixante et onze morts.');
      if (c.typhus === 'medecin') cpt(13, 'Le typhus, au dispensaire de Trières : vingt-neuf morts.');
      if (c.atelier === 'garde') cpt(13, 'L\'atelier de toluène : neuf morts.');
      if (c.evasion === 'regle' || (c.evasion === 'alexandra' && !c.garcon)) cpt(13, 'Trois garçons d\'Ostrelle pendus à l\'appel, à Hohlstein.');
      if (c.evasion === 'alexandra' && c.garcon) cpt(13, 'Deux garçons d\'Ostrelle pendus à l\'appel, à Hohlstein. Alexandra a obtenu le plus jeune.');
      cpt(13, 'Hohlstein : quatorze morts par jour, en moyenne.');
    }
    if (rf && n >= 14) { const f = x => String(Math.round(x || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); cpt(n >= 15 ? 15 : 14, `La guerre de défense : ${f(rf.pertes)} morts allemands, ${f(rf.pertesL)} morts de la Ligue.`); }
    if (d.c15) { const f = n => String(Math.round(n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); cpt(15, `La guerre contre la seconde Coalition : ${f(d.c15.pertes)} morts allemands, ${f(d.c15.pertesA)} morts dans les troupes d'Argoos.`); }
    return { M, C };
  }

  function memorial(e, o) {
    const E = o.echapper, { M, C } = morts(e, o);
    if (!M.length && !C.length) return '<p class="cn-intro">Personne encore. Ça viendra.</p>';
    let html = '<div class="cn-memorial"><p class="cn-intro">Les morts que tu connaissais, et ceux qu\'on a comptés.</p>';
    const chs = [...new Set([...M.map(m => m[0]), ...C.map(c => c[0])])].sort((a, b) => a - b);
    chs.forEach(ch => {
      html += `<h3 class="cn-groupe">Chapitre ${ROM[ch]}</h3>`;
      M.filter(m => m[0] === ch).forEach(([, nom, t]) => { html += `<div class="cn-fiche mort"><b>${E(nom)}</b><span class="cn-date">${E(t)}</span></div>`; });
      C.filter(c => c[0] === ch).forEach(([, t]) => { html += `<p class="cn-chiffres">${E(t)}</p>`; });
    });
    return html + '</div>';
  }

  LC.CARNET_TEXTES = {
    rendre(onglet, e, o) {
      try {
        if (onglet === 'personnages') return personnages(e, o);
        if (onglet === 'lexique') return lexique(e, o);
        if (onglet === 'chronologie') return chronologie(e, o);
        if (onglet === 'memorial') return memorial(e, o);
      } catch (x) { console.error(x); }
      return '<p class="note">Rien ici.</p>';
    },
    _morts: morts, _persos: PERSOS
  };
})();
