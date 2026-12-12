/* La Colonie — langage d'écriture des scènes.
   Chaque scène est une liste de lignes ; le joueur clique pour passer à la suivante.

   N('…')                    narration neutre (troisième personne)
   P('…', 'expr')            pensée d'Adelheid (première personne, en italique) ; l'expression est facultative
   A('expr', '…')            Adelheid parle
   D('qui', 'expr', '…')     un personnage parle (qui = clé de la distribution, voir LC.DISTRIBUTION)
   V('Nom', '…')             une voix hors champ
   ENTRE('qui', 'expr')      un personnage entre en scène        SORT('qui')
   EXPR('qui', 'expr')       un personnage change d'expression    EXPR('adel', 'expr') pour Adelheid
   LIEU('lieu')              change de décor                      ADEL(true|false, 'tenue')
   LIEU('souvenir:lieu')     souvenir d'Adelheid : décor teinté, les autres personnages s'effacent ; LIEU('lieu') pour revenir
   EFFET('nom')              animation spéciale : secousse, flash, coup, alarme, chat, encre, lettre, lettre-fin, tir, eclair, sang
   EFFETS({ … })             applique des effets (jauges, traits, relations, drapeaux)
   SI(e => …, [lignes], [lignes sinon])
   CHOIX([ { t: '…', si, verrou, raison, effets, suite: [lignes], aller: 'scène' } ], { minuteur: 8 })
   ALLER('scène')            FIN()            ECHEC('titre', ['…'])  échec écrit (retour au début du chapitre)
*/
(function () {
  const LC = window.LA_COLONIE;
  const g = window;
  g.N = t => ({ type: 'n', t });
  g.P = (t, a) => ({ type: 'p', t, a });
  g.A = (a, t) => ({ type: 'a', a, t });
  g.D = (qui, e, t) => ({ type: 'd', qui, e, t });
  g.V = (nom, t) => ({ type: 'voix', nom, t });
  g.ENTRE = (qui, e) => ({ type: 'entre', qui, e });
  g.SORT = qui => ({ type: 'sort', qui });
  g.EXPR = (qui, e) => ({ type: 'expr', qui, e });
  g.LIEU = lieu => ({ type: 'lieu', lieu });
  g.ADEL = (visible, look) => ({ type: 'adel', visible, look });
  g.EFFETS = fx => ({ type: 'effets', fx });
  g.SI = (test, alors, sinon) => ({ type: 'si', test, alors: alors || [], sinon: sinon || [] });
  g.CHOIX = (options, o) => ({ type: 'choix', options, minuteur: o && o.minuteur });
  g.ALLER = id => ({ type: 'aller', id });
  g.FIN = suite => ({ type: 'fin', suite });
  g.ECHEC = (titre, texte) => ({ type: 'echec', titre, texte });
  g.EFFET = nom => ({ type: 'effet', nom });

  // scène : options = { lieu, presents: ['duc', 'duchesse:mepris'], adel: true, tenue: 'infiltree', acte, titre, debutChapitre, garde }
  LC.scene = function (id, options, lignes) {
    LC.scenes = LC.scenes || {};
    if (LC.scenes[id]) console.warn('Scène en double :', id);
    LC.scenes[id] = Object.assign({ id, lignes }, options);
  };
})();
