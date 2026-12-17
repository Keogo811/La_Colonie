/* La Colonie — arbre des choix.
   Garde, d'une partie à l'autre, les scènes vues, les choix rencontrés et les options prises.
   Un chapitre terminé est montré en entier ; un chapitre en cours ne montre que ce qui a été vu.
   On peut reprendre la partie à n'importe quel choix déjà atteint : le moteur rejoue la scène
   sans l'afficher, avec les mêmes options, jusqu'à ce choix. */
(function () {
  const LC = window.LA_COLONIE, R = LC.vn;
  const CLE = 'la-colonie-arbre-v1';
  const copie = o => JSON.parse(JSON.stringify(o));
  const chapitreDe = id => +((/^c(\d+)[a-z]*_/.exec(id) || [])[1] || 0);

  /* ---------- index des choix : un identifiant stable par CHOIX écrit ---------- */
  const ordreScenes = [], choixParScene = {};
  function indexer() {
    Object.values(LC.scenes).forEach(s => {
      ordreScenes.push(s.id);
      let k = 0; const liste = choixParScene[s.id] = [];
      const visiter = lignes => (lignes || []).forEach(L => {
        if (L.type === 'si') { visiter(L.alors); visiter(L.sinon); }
        if (L.type === 'choix') { L.id = s.id + '#' + (k++); L.scene = s.id; liste.push(L); L.options.forEach(o => visiter(o.suite)); }
      });
      visiter(s.lignes);
    });
  }

  /* ---------- mémoire ---------- */
  let A;
  function lire() {
    try { A = JSON.parse(localStorage.getItem(CLE)) || null; } catch (e) { A = null; }
    A = A || {};
    A.scenes = A.scenes || {}; A.points = A.points || {}; A.reprises = A.reprises || {}; A.finis = A.finis || [];
  }
  let minuteur = null;
  function ecrire() {
    clearTimeout(minuteur);
    minuteur = setTimeout(() => { try { localStorage.setItem(CLE, JSON.stringify(A)); } catch (e) { console.warn('Arbre trop gros pour être gardé', e); } }, 300);
  }
  const instantane = () => { const e = copie(LC.etat); delete e.reprise; delete e.repriseChapitre; e.journal = e.journal.slice(-20); return e; };

  let entree = null;   // état au début de la scène en cours, pour les points de choix
  LC.arbre = {
    entreeScene(s, depuisSauvegarde) {
      if (R.rejeu) return;
      entree = instantane();
      A.scenes[s.id] = entree;
      const ch = chapitreDe(s.id);
      if (s.debutChapitre && LC.etat.reprise) A.reprises[ch] = copie(LC.etat.reprise);
      ecrire();
    },
    pointDeChoix(L, options) {
      if (!entree) return;
      const p = A.points[L.id] = A.points[L.id] || { pris: [] };
      p.snap = entree; p.chemin = copie(R.chemin);
      p.vus = Array.from(new Set([...(p.vus || []), ...options.map(x => L.options.indexOf(x.o))]));
      ecrire();
    },
    optionPrise(L, n) {
      const p = A.points[L.id]; if (!p) return;
      if (!p.pris.includes(n)) p.pris.push(n);
      ecrire();
    },
    finChapitre(ch) { if (!A.finis.includes(ch)) A.finis.push(ch); ecrire(); },
    allerAuChoix(id) {
      const p = A.points[id]; if (!p) return;
      const scene = id.split('#')[0], ch = chapitreDe(scene);
      LC.etat = copie(p.snap);
      LC.etat.reprise = A.reprises[ch] ? copie(A.reprises[ch]) : null;
      LC.etat.repriseChapitre = LC.etat.reprise ? copie(LC.etat.reprise) : null;
      entree = copie(p.snap);
      R.rejeu = { cible: id, chemin: copie(p.chemin), k: 0, derniere: null };
      R.entrer(scene, true);
    },
    allerALaScene(id) {
      const ch = chapitreDe(id);
      let snap = A.scenes[id];
      if (!snap) {
        if (!A.debloque) return;
        // mode auteur : scène jamais vue, on part de l'état de la scène vue la plus proche avant elle
        const avant = ordreScenes.slice(0, ordreScenes.indexOf(id)).reverse().find(x => A.scenes[x]);
        snap = avant ? copie(A.scenes[avant]) : LC.etatInitial();
        snap.chapitre = ch; snap.scene = id;
      }
      LC.etat = copie(snap);
      LC.etat.reprise = A.reprises[ch] ? copie(A.reprises[ch]) : (A.debloque ? copie(snap) : null);
      LC.etat.repriseChapitre = LC.etat.reprise ? copie(LC.etat.reprise) : null;
      R.rejeu = null;
      R.entrer(id, true);
    },
    // l'état du début d'un chapitre, pour recommencer le chapitre quand un point de reprise ne mène plus nulle part
    repriseDuChapitre: ch => A.reprises[ch] ? copie(A.reprises[ch]) : null,
    debloquer() { A.debloque = true; ecrire(); },
    estDebloque: () => !!A.debloque,
    oublier() { A = {}; lire(); try { localStorage.removeItem(CLE); } catch (e) { } }
  };

  /* ---------- l'écran de l'arbre ---------- */
  const $ = id => document.getElementById(id);
  const echapper = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const TITRES = { 1: 'La préceptrice étrangère', 2: 'Feu sur Vermillon', 3: 'Les fruits de l\'éducation', 4: 'L\'automne du Duc', 5: 'Les trois piliers', 6: 'La guerre d\'indépendance', 7: 'Le Trophée', 8: 'La Tutelle', 9: 'La Fracture', 10: 'Les Comptes', 11: 'Tenir', 12: 'Sueur et sang · Le Contrat', 13: 'Le Triomphe', 14: 'La Frontière', 15: 'Le Nouveau Monde' };
  const ROMAINS = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV'];
  function texteOption(o) {
    let t; try { t = typeof o.t === 'function' ? o.t(LC.etat) : o.t; } catch (e) { t = '…'; }
    t = String(t).replace(/^«\s*|\s*»$/g, '');
    return t.length > 90 ? t.slice(0, 88) + '…' : t;
  }
  function nomScene(id) { const s = LC.scenes[id]; let n = s.nomLieu; if (typeof n === 'function') { try { n = n(LC.etat); } catch (e) { n = null; } } return (n || id) + (s.adel === false ? ' (sans Adelheid)' : ''); }

  let selection = null;
  LC.arbre.ouvrir = function () {
    const chapitres = Array.from(new Set(ordreScenes.map(chapitreDe))).filter(Boolean).sort((a, b) => a - b);
    let html = '';
    chapitres.forEach(ch => {
      const fini = A.finis.includes(ch) || !!A.debloque, libre = !!A.debloque;
      const scenes = ordreScenes.filter(id => chapitreDe(id) === ch && LC.scenes[id].lignes.length > 2);
      const vues = scenes.filter(id => A.scenes[id]);
      if (!vues.length && !fini) { html += `<section class="a-chap verrou"><h3>Chapitre ${ROMAINS[ch]} <small>${echapper(TITRES[ch] || '')}</small></h3><p class="note">Pas encore atteint.</p></section>`; return; }
      const nChoix = scenes.reduce((n, id) => n + choixParScene[id].length, 0);
      const nPris = scenes.reduce((n, id) => n + choixParScene[id].reduce((m, L) => m + ((A.points[L.id] || {}).pris || []).length, 0), 0);
      const nOpts = scenes.reduce((n, id) => n + choixParScene[id].reduce((m, L) => m + L.options.length, 0), 0);
      html += `<section class="a-chap"><h3>Chapitre ${ROMAINS[ch]} <small>${echapper(TITRES[ch] || '')}${fini ? ' · terminé' : ' · en cours'} · ${nPris}/${nOpts} options explorées</small></h3>`;
      let acte = null;
      scenes.forEach(id => {
        const s = LC.scenes[id], vue = !!A.scenes[id];
        if (!vue && !fini) return;
        if (s.acte && s.acte !== acte) { acte = s.acte; html += `<div class="a-acte">Acte ${acte}</div>`; }
        const ouverte = vue || libre;
        html += `<div class="a-scene${vue ? '' : ' jamais'}"><button class="a-nom" data-scene="${ouverte ? id : ''}" ${ouverte ? '' : 'disabled'}>${echapper(nomScene(id))}</button>`;
        choixParScene[id].forEach(L => {
          const p = A.points[L.id];
          if (!p && !fini) return;
          html += `<div class="a-choix${p ? '' : ' jamais'}">`;
          if (p) html += `<button class="a-point" data-point="${L.id}" title="Reprendre à ce choix">◆</button>`;
          else if (libre) html += `<button class="a-point" data-scene="${id}" title="Choix jamais atteint : reprendre au début de la scène">◇</button>`;
          else html += `<button class="a-point" disabled title="Choix jamais atteint">◆</button>`;
          L.options.forEach((o, n) => {
            const pris = p && p.pris.includes(n), vu = p && (p.vus || []).includes(n);
            html += `<span class="a-opt${pris ? ' pris' : vu ? ' vu' : ' cache'}${o.si ? ' cond' : ''}">${echapper(texteOption(o))}</span>`;
          });
          html += '</div>';
        });
        html += '</div>';
      });
      html += '</section>';
    });
    if (A.debloque) html = '<p class="note">Arbre débloqué (code auteur). Une scène jamais jouée part de l\'état de la dernière scène jouée avant elle.</p>' + html;
    $('arbre-contenu').innerHTML = html;
    selection = null; majPied();
    $('arbre').hidden = false;
  };
  function majPied() {
    $('arbre-pied').innerHTML = selection
      ? `<span>${selection.point ? 'Reprendre à ce choix' : 'Reprendre au début de cette scène'} : <b>${echapper(nomScene(selection.scene))}</b>. La partie en cours sera remplacée.</span> <button id="arbre-go">Reprendre ici</button>`
      : '<span class="note">◆ : reprendre à ce choix. Nom de scène : reprendre au début de la scène. Plein : déjà pris. Contour : vu mais jamais pris. Pâle : jamais vu.</span>';
    const go = $('arbre-go');
    if (go) go.onclick = () => {
      const sel = selection; $('arbre').hidden = true;
      ['titre', 'fin', 'echec', 'menu'].forEach(v => $(v).hidden = true);
      if (sel.point) LC.arbre.allerAuChoix(sel.point); else LC.arbre.allerALaScene(sel.scene);
    };
  }
  $('arbre-contenu').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    document.querySelectorAll('#arbre-contenu .choisi').forEach(x => x.classList.remove('choisi'));
    b.classList.add('choisi');
    selection = b.dataset.point ? { point: b.dataset.point, scene: b.dataset.point.split('#')[0] } : { scene: b.dataset.scene };
    majPied();
  });
  $('arbre').querySelector('.fermer').onclick = () => { $('arbre').hidden = true; };

  lire();
  indexer();
})();
