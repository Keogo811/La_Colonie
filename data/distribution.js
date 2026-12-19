/* La Colonie — distribution : qui est qui à l'écran.
   clé utilisée dans les scènes → { perso: entrée de LC.PERSONNAGES, variante, nom affiché }. */
(function () {
  const LC = window.LA_COLONIE;
  // signes distinctifs choisis par Keogo (voir tests-de-style/10-lothar-agent.html)
  LC.VARIANTE_LOTHAR = 0;
  LC.VARIANTE_AGENT = 0;
  LC.DISTRIBUTION = {
    // Alexandra grandit au chapitre IV : le portrait d'adolescente à partir de treize ans
    alexandra:  { perso: e => e.drapeaux.alexAdulte ? 'alexandra-adulte' : (e.chapitre || 1) >= 4 && (e.drapeaux.ageAlex || 0) >= 13 ? 'alexandra-ado' : 'alexandra-enfant', variante: e => ({ colonie: 1, duchesse: 2, reine: 3 })[e.drapeaux.alexTenue] || 0, nom: 'Alexandra' },
    duc:        { perso: 'duc', variante: 0, nom: 'Le Duc' },
    duchesse:   { perso: 'duchesse', nom: e => (e.chapitre || 1) >= 11 ? 'La duchesse mère' : 'La Duchesse' },   // à partir du chapitre XI, Alexandra est la duchesse
    clovis:     { perso: 'clovis', variante: e => (e.chapitre || 1) >= 8 ? 1 : 0, nom: 'Clovis' },
    senechal:   { perso: 'senechal', nom: 'Le sénéchal' },
    capitaine:  { perso: 'capitaine', nom: 'Le capitaine' },
    nourrice:   { perso: 'nourrice', nom: 'La nourrice' },

    lieutenant: { perso: 'officier-colonie', variante: 0, nom: 'Le lieutenant' },
    soldat:     { perso: 'soldat-colonie', variante: 0, nom: 'Le soldat' },

    erudit:     { perso: 'noble-homme', variante: 0, nom: e => e.drapeaux.nomErudit ? 'Maître Aubrac' : 'L\'érudit de Reyon' },
    baron:      { perso: 'noble-homme', variante: 1, nom: 'Le baron' },
    marchand:   { perso: 'noble-homme', variante: 3, nom: 'Le marchand' },
    comtesse:   { perso: 'noble-femme', variante: 2, nom: 'La comtesse' },
    servante:   { perso: 'noble-femme', variante: 3, nom: 'La servante' },
    heraut:     { perso: 'chevalier', variante: 0, nom: 'Le héraut' },
    garde:      { perso: 'chevalier', variante: 3, nom: 'Le garde' },
    garde2:     { perso: 'chevalier', variante: 1, nom: 'Le garde' },
    sergent:    { perso: 'chevalier', variante: 2, nom: 'Le sergent' },
    paysan:     { perso: 'paysan', variante: 0, nom: 'Le paysan' },
    vieillard:  { perso: 'paysan', variante: 1, nom: 'Le vieillard' },
    paysanne:   { perso: 'paysan', variante: 2, nom: 'La paysanne' },
    cocher:     { perso: 'paysan', variante: 3, nom: 'Le cocher' },

    // chapitre II
    duc_armure: { perso: 'duc', variante: 1, nom: 'Le Duc' },
    general:    { perso: 'general', nom: e => e.drapeaux.nomGeneral ? 'Le général de Montclair' : 'Le général de Reyon' },
    lieutReyon: { perso: 'chevalier', variante: 2, nom: 'Le lieutenant de Reyon' },
    messager:   { perso: 'chevalier', variante: 0, nom: 'Le messager' },
    garde_a:    { perso: 'chevalier', variante: 3, nom: 'Le vieux garde' },
    // Lothar : médaille de bois au chapitre II ; au chapitre III, le signe choisi par Keogo (LC.VARIANTE_LOTHAR)
    lothar:     { perso: 'lothar', variante: e => (e.chapitre || 1) >= 3 ? (LC.VARIANTE_LOTHAR ?? 0) : 2, nom: e => e.drapeaux.nomLothar ? 'Lothar' : 'Le jeune garde' },
    brigand:    { perso: 'paysan', variante: 3, nom: 'Le brigand' },
    hache:      { perso: 'paysan', variante: 1, nom: 'L\'homme à la hache' },
    brigand2:   { perso: 'chevalier', variante: 2, nom: 'Le brigand en cuirasse' },
    survivante: { perso: 'paysan', variante: 2, nom: 'La survivante' },
    chevalier:  { perso: 'chevalier', variante: 0, nom: 'Un chevalier' },

    // chapitre III
    agent:      { perso: 'agent', variante: () => LC.VARIANTE_AGENT ?? 0, nom: e => e.drapeaux.agentNomme ? 'Konrad Vogel' : 'Le verrier' },
    lettre1:    { perso: 'noble-homme', variante: 2, nom: 'Le premier lettré' },
    lettre2:    { perso: 'noble-homme', variante: 0, nom: 'Le second lettré' },
    envoyeReyon:{ perso: 'noble-homme', variante: 1, nom: 'L\'envoyé de Reyon' },
    garcon:     { perso: 'clovis', variante: 2, nom: 'Le garçon de Germie' },
    officier:   { perso: 'officier-colonie', variante: 0, nom: 'Le lieutenant' },
    officiere:  { perso: 'officier-colonie', variante: 1, nom: 'L\'officière' },

    // chapitre IV
    gouverneur: { perso: 'gouverneur', nom: 'Le Gouverneur' },
    eva:        { perso: 'eva', nom: 'La Direktorin Achenhaus' },
    fiedler:    { perso: 'officier-colonie', variante: 2, nom: 'Hauptmann Fiedler' },
    kessler:    { perso: 'officier-colonie', variante: 3, nom: 'Leutnant Kessler' },
    'officier-rad': { perso: 'officier-colonie', variante: 4, nom: 'Un officier radical' },
    brandt:     { perso: 'officier-colonie', variante: 4, nom: 'Major Brandt' },
    // pas d'adjoint pour la Direktorin : sous elle, des commissaires égaux entre eux, chacun pour son dossier
    commissaire: { perso: 'officier-colonie', variante: 1, nom: 'Un commissaire de la colonne' },
    commissaire2: { perso: 'officier-colonie', variante: 0, nom: 'Un autre commissaire' },
    kroger:     { perso: 'soldat-colonie', variante: 0, nom: 'Feldwebel Kröger' },
    'prisonnier-ref': { perso: 'soldat-colonie', variante: 2, nom: 'Un prisonnier' },
    'prisonniere-ref': { perso: 'soldat-colonie', variante: 3, nom: 'Une prisonnière' },
    'soldat-eva': { perso: 'soldat-colonie', variante: 0, nom: 'Un soldat de la colonne' },
    'soldat-ref': { perso: 'soldat-colonie', variante: 2, nom: 'Un réformateur' },
    'soldat-rad': { perso: 'soldat-colonie', variante: 4, nom: 'Un radical' },
    'mg-ref':   { perso: 'soldat-colonie', variante: 6, nom: 'Le mitrailleur' },
    'mg-rad':   { perso: 'soldat-colonie', variante: 7, nom: 'Le mitrailleur' },
    'lf-ref':   { perso: 'soldat-colonie', variante: 8, nom: 'Le sapeur' },
    'lf-rad':   { perso: 'soldat-colonie', variante: 9, nom: 'Le sapeur' },
    'char-ref': { perso: 'soldat-colonie', variante: 2, nom: 'Le chef de char' },
    'soldat-colonie': { perso: 'soldat-colonie', variante: 0, nom: 'Un soldat de la Colonie' },
    'roi-germie': { perso: 'roi-germie', nom: 'Ferrand II de Germie' },
    romen:      { perso: 'romen', variante: 0, nom: 'Les chevaliers de Romen' },
    legat:      { perso: 'romen', variante: 2, nom: 'Le Légat Severan' },
    romenJeune: { perso: 'romen', variante: 1, nom: 'Un chevalier de Romen' },
    roi:        { perso: 'noble-homme', variante: 2, nom: 'Le roi de Reyon' },
    marchandGermie: { perso: 'paysan', variante: 1, nom: 'Le marchand de Germie' },
    emissaireGermie: { perso: 'noble-homme', variante: 1, nom: 'Le messager de Germie' },
    defenseur:  { perso: 'chevalier', variante: 1, nom: 'Un défenseur' },
    assassin:   { perso: 'paysan', variante: 2, nom: 'Le serveur' },
    assassin2:  { perso: 'paysan', variante: 3, nom: 'Un traître' },
    tueur:      { perso: 'chevalier', variante: 3, nom: 'L\'assassin' },
    vahl:       { perso: 'vahl', nom: 'Oberst Vahl' },
    aide:       { perso: 'officier-colonie', variante: 0, nom: 'L\'aide de camp' },
    prisonnier: { perso: 'paysan', variante: 1, nom: 'Le prisonnier' },
    karl:       { perso: 'karl', nom: 'Karl Strategger' },
    ludovic:    { perso: 'ludovic', nom: e => e.drapeaux.nomLudovic ? 'Ludovic' : 'L\'aide de Karl' },
    intendant:  { perso: 'noble-homme', variante: 1, nom: 'L\'intendant' },
    tresorier:  { perso: 'noble-homme', variante: 3, nom: 'Le trésorier' },
    conseiller: { perso: 'noble-homme', variante: 2, nom: 'Le vieux conseiller' },
    conseiller2:{ perso: 'noble-homme', variante: 0, nom: 'Le baron de Sorel' },
    maire:      { perso: 'paysan', variante: 1, nom: 'Le maire de Roncel' },
    collecteur: { perso: 'noble-homme', variante: 3, nom: 'Le collecteur' },
    emissaire:  { perso: 'chevalier', variante: 2, nom: 'L\'émissaire' },
    frondeur:   { perso: 'paysan', variante: 3, nom: 'L\'homme à la pierre' },
    villageoise:{ perso: 'paysan', variante: 2, nom: 'La vieille femme' },
    blesse:     { perso: 'paysan', variante: 0, nom: 'Le blessé' },

    // chapitre V
    licht:      { perso: 'licht', variante: e => e.drapeaux.lichtCasque ? 2 : e.drapeaux.lichtCalot ? 1 : 0, nom: 'Licht' },
    malvern:    { perso: 'noble-homme', variante: 2, nom: 'Le comte de Malvern' },
    ingenieur:  { perso: 'officier-colonie', variante: 0, nom: 'L\'ingénieur en chef' },
    deserteur:  { perso: 'paysan', variante: 3, nom: 'Le déserteur' },
    eclaireur:  { perso: 'chevalier', variante: 1, nom: 'L\'éclaireur' },

    // chapitre VI
    courtier:   { perso: 'paysan', variante: 1, nom: 'Le courtier' },
    traitre:    { perso: 'chevalier', variante: 0, nom: 'Un traître' },
    traitre2:   { perso: 'noble-homme', variante: 3, nom: 'Un conseiller' },
    recrue:     { perso: 'paysan', variante: 0, nom: 'Le garçon de quinze ans' },

    // chapitre XII (figurants : pas de nouveau personnage important)
    bourgmestre:{ perso: 'noble-homme', variante: 3, nom: 'Le bourgmestre de Varenne' },
    cure:       { perso: 'paysan', variante: 1, nom: 'Le curé de Saint-Lié' },
    arbaletrier:{ perso: 'paysan', variante: 3, nom: 'L\'arbalétrier' },
    meunier:    { perso: 'paysan', variante: 2, nom: 'Thibaut Gros, meunier' },
    haas:       { perso: 'soldat-colonie', variante: 4, nom: 'Feldwebel Haas' },
    doyen:      { perso: 'noble-homme', variante: 2, nom: 'Le doyen des ducs de l\'est' },
    chevalierGermie: { perso: 'chevalier', variante: 1, nom: 'Un chevalier de Germie' },

    // chapitre XIII (figurants)
    commandant: { perso: 'officier-colonie', variante: 4, nom: 'Le commandant du camp' },
    observatrice: { perso: 'soldat-colonie', variante: 1, nom: 'L\'observatrice du ballon' },
    berthe:     { perso: 'paysan', variante: 2, nom: 'Berthe, de Calden' },
    roiCalden:  { perso: 'noble-homme', variante: 2, nom: 'Le roi de Calden' },
    brecy:      { perso: 'noble-homme', variante: 1, nom: 'Le sire de Brécy' },
    refugie:    { perso: 'paysan', variante: 1, nom: 'Un homme d\'Ostrelle' },
    contremaitre: { perso: 'soldat-colonie', variante: 0, nom: 'Le contremaître' },

    // chapitre XIV (figurants)
    haller:     { perso: 'officier-colonie', variante: 1, nom: 'Fräulein Haller' },
    greffier:   { perso: 'officier-colonie', variante: 0, nom: 'Le greffier' },
    bailli:     { perso: 'noble-homme', variante: 0, nom: 'Le bailli de Malbec' },
    dameBrecy:  { perso: 'noble-femme', variante: 3, nom: 'La dame de Brécy' },
    envoyeNord: { perso: 'noble-homme', variante: 2, nom: 'Le secrétaire du duc d\'Aumont' },
    refugieNord: { perso: 'paysan', variante: 1, nom: 'Un homme d\'Aumont' },

    // chapitre XV (figurants)
    margrave:   { perso: 'noble-homme', variante: 1, nom: 'Le régent d\'Ostrelle' },
    pilote:     { perso: 'pilote', variante: 0, nom: 'Leutnant Brauer' },
    brenner:    { perso: 'officier-colonie', variante: 0, nom: 'Le Stabsarzt Brenner' },
    zahlmeister:{ perso: 'officier-colonie', variante: 4, nom: 'Zahlmeister Heyn' },
    empTarg:    { perso: 'emp-targ', variante: 0, nom: 'L\'empereur des Targaiens' },
    baronGermie:{ perso: 'noble-homme', variante: 3, nom: 'Gaspard de Moreuil' },
    ducAumont:  { perso: 'noble-homme', variante: 2, nom: 'Le duc d\'Aumont' },
    aurele:     { perso: 'aurele', variante: 0, nom: 'L\'empereur Aurèle' },
    marcian:    { perso: 'marcian', variante: 0, nom: 'Marcian' },

    // route médiévale (figurants)
    rossler:    { perso: 'officier-colonie', variante: 4, nom: 'Hauptmann Rössler' },
    ostermann:  { perso: 'soldat-colonie', variante: 2, nom: 'Gefreiter Ostermann' }
  };
})();
