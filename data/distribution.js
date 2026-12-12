/* La Colonie — distribution : qui est qui à l'écran.
   clé utilisée dans les scènes → { perso: entrée de LC.PERSONNAGES, variante, nom affiché }. */
(function () {
  const LC = window.LA_COLONIE;
  LC.DISTRIBUTION = {
    alexandra:  { perso: 'alexandra-enfant', nom: 'Alexandra' },
    duc:        { perso: 'duc', variante: 0, nom: 'Le Duc' },
    duchesse:   { perso: 'duchesse', nom: 'La Duchesse' },
    clovis:     { perso: 'clovis', variante: 0, nom: 'Clovis' },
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
    lothar:     { perso: 'chevalier', variante: 1, nom: e => e.drapeaux.nomLothar ? 'Lothar' : 'Le jeune garde' },
    brigand:    { perso: 'paysan', variante: 3, nom: 'Le brigand' },
    hache:      { perso: 'paysan', variante: 1, nom: 'L\'homme à la hache' },
    brigand2:   { perso: 'chevalier', variante: 2, nom: 'Le brigand en cuirasse' },
    survivante: { perso: 'paysan', variante: 2, nom: 'La survivante' },
    chevalier:  { perso: 'chevalier', variante: 0, nom: 'Un chevalier' }
  };
})();
