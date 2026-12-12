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
    cocher:     { perso: 'paysan', variante: 3, nom: 'Le cocher' }
  };
})();
