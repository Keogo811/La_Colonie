/* La Colonie — exporter et importer la progression.
   La partie et l'arbre des choix vivent dans le stockage du navigateur. Ce stockage est lié à l'adresse
   du fichier : un fichier téléchargé à un autre endroit, renommé, ou ouvert dans un autre navigateur
   repart de zéro. Cette fenêtre permet d'emporter sa progression d'un fichier à l'autre :
   - un fichier .json à télécharger, puis à recharger ;
   - un code texte à copier, puis à coller (pratique sur téléphone).
   En mode auteur (code Keogo811), on peut aussi composer une partie sur mesure : un chapitre et des stats. */
(function () {
  const LC = window.LA_COLONIE, R = LC.vn;
  const $ = id => document.getElementById(id);
  // vn : emplacement 1 (l'ancienne clé, pour lire les sauvegardes d'avant la v14) ; vn2, vn3 : les deux autres
  const CLES = { vn: 'la-colonie-vn-v2', vn2: 'la-colonie-vn-v2-2', vn3: 'la-colonie-vn-v2-3', emplacement: 'la-colonie-emplacement', arbre: 'la-colonie-arbre-v1', vitesse: 'la-colonie-vitesse' };
  const PARTIES = ['vn', 'vn2', 'vn3'];
  const FORMAT = 'la-colonie-sauvegarde';

  /* ---------- lire / écrire le paquet ---------- */
  function paquet() {
    const p = { format: FORMAT, version: 1, date: new Date().toISOString(), donnees: {} };
    Object.entries(CLES).forEach(([k, cle]) => { try { const v = localStorage.getItem(cle); if (v != null) p.donnees[k] = v; } catch (e) { } });
    return p;
  }
  function resumeUne(texte) {
    try {
      const e = JSON.parse(texte || 'null');
      if (!e) return null;
      const s = LC.scenes[e.scene];
      const j = e.jauges, t = e.traits, f = Math.floor;
      return `chapitre ${e.chapitre}${s && s.acte ? ', acte ' + s.acte : ''} · Colonie ${f(j.colonie)}, Alexandra ${f(j.alexandra)}, soupçons ${f(j.soupcons)} · discipline ${f(t.discipline)}, lucidité ${f(t.lucidite)}, empathie ${f(t.empathie)}`;
    } catch (e) { return 'partie illisible'; }
  }
  function resume(p) {
    const l = PARTIES.map((k, i) => { const r = resumeUne(p.donnees[k]); return r ? 'partie ' + (i + 1) + ' : ' + r : null; }).filter(Boolean);
    return l.length ? l.join(' ; ') : 'aucune partie en cours (arbre seulement)';
  }
  function valider(p) {
    if (!p || p.format !== FORMAT || !p.donnees) throw new Error('Ce n\'est pas une sauvegarde de La Colonie.');
    PARTIES.forEach(k => {
      if (!p.donnees[k]) return;
      const e = JSON.parse(p.donnees[k]);
      if (!e || !e.jauges || !e.traits) throw new Error('Une partie contenue dans la sauvegarde est abîmée.');
      if (!LC.scenes[e.scene]) throw new Error('La sauvegarde vient d\'une version du jeu qui n\'a pas cette scène : ' + e.scene + '.');
    });
    if (p.donnees.arbre) JSON.parse(p.donnees.arbre);
    return p;
  }
  function appliquer(p) {
    Object.entries(CLES).forEach(([k, cle]) => { if (p.donnees[k] != null) localStorage.setItem(cle, p.donnees[k]); });
    location.reload();       // l'arbre est relu au démarrage : on recharge la page pour tout reprendre proprement
  }

  /* ---------- le code texte : JSON compressé (si possible), en base64 ---------- */
  const enB64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
  const deB64 = b => Uint8Array.from(atob(b), c => c.charCodeAt(0));
  async function versCode(p) {
    const brut = new TextEncoder().encode(JSON.stringify(p));
    if (window.CompressionStream) {
      try { const z = new Uint8Array(await new Response(new Blob([brut]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()); return 'LCZ-' + enB64(z); } catch (e) { }
    }
    return 'LC1-' + enB64(brut);
  }
  async function depuisCode(code) {
    code = code.trim();
    if (code.startsWith('{')) return JSON.parse(code);          // un paquet JSON collé tel quel (fichier ouvert, ou console d'une ancienne version)
    code = code.replace(/\s+/g, '');
    let u8;
    if (code.startsWith('LCZ-')) {
      if (!window.DecompressionStream) throw new Error('Ce navigateur ne sait pas lire ce code. Utilise le fichier .json.');
      u8 = new Uint8Array(await new Response(new Blob([deB64(code.slice(4))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    } else if (code.startsWith('LC1-')) u8 = deB64(code.slice(4));
    else throw new Error('Ce code ne ressemble pas à un code de sauvegarde (il commence par LCZ- ou LC1-).');
    return JSON.parse(new TextDecoder().decode(u8));
  }

  /* ---------- la fenêtre ---------- */
  const info = (t, erreur) => { $('sv-retour').textContent = t; $('sv-retour').classList.toggle('erreur', !!erreur); };
  function ouvrirSauvegardes() {
    document.querySelectorAll('.voile:not(.plein)').forEach(v => v.hidden = true);
    const p = paquet();
    $('sv-etat').textContent = PARTIES.some(k => p.donnees[k]) || p.donnees.arbre ? 'Dans ce navigateur : ' + resume(p) + '.' : 'Aucune progression dans ce navigateur pour ce fichier.';
    $('sv-code').value = '';
    $('sv-auteur').hidden = !(LC.arbre && LC.arbre.estDebloque());
    info('');
    $('sauvegardes').hidden = false;
  }
  LC.ouvrirSauvegardes = ouvrirSauvegardes;

  $('sv-telecharger').onclick = () => {
    const p = paquet();
    if (!PARTIES.some(k => p.donnees[k]) && !p.donnees.arbre) return info('Rien à exporter : aucune progression dans ce navigateur.', true);
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(p)], { type: 'application/json' }));
    a.download = 'la-colonie-sauvegarde-' + p.date.slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    info('Fichier téléchargé. Garde-le : avec « Charger un fichier », tu retrouveras ta partie dans n\'importe quelle version du jeu.');
  };
  $('sv-copier').onclick = async () => {
    const p = paquet();
    if (!PARTIES.some(k => p.donnees[k]) && !p.donnees.arbre) return info('Rien à exporter : aucune progression dans ce navigateur.', true);
    const code = await versCode(p);
    $('sv-code').value = code; $('sv-code').select();
    try { await navigator.clipboard.writeText(code); info('Code copié (' + Math.round(code.length / 1024) + ' Ko de texte). Colle-le dans une note pour le garder.'); }
    catch (e) { info('Le code est dans la case ci-dessous : sélectionne-le et copie-le à la main.'); }
  };
  $('sv-fichier').onchange = async ev => {
    const f = ev.target.files[0]; ev.target.value = '';
    if (!f) return;
    try { const p = valider(JSON.parse(await f.text())); if (confirm('Remplacer la progression actuelle par celle du fichier ?\n\n' + resume(p))) appliquer(p); }
    catch (e) { info(e.message || 'Fichier illisible.', true); }
  };
  $('sv-charger-code').onclick = async () => {
    try { const p = valider(await depuisCode($('sv-code').value)); if (confirm('Remplacer la progression actuelle par celle du code ?\n\n' + resume(p))) appliquer(p); }
    catch (e) { info(e.message || 'Code illisible.', true); }
  };

  /* ---------- mode auteur : une partie sur mesure ---------- */
  const debutChapitre = n => Object.values(LC.scenes).find(s => s.debutChapitre === n);
  (function remplirChapitres() {
    const sel = $('sv-chapitre');
    for (let n = 1; n <= 20; n++) { const s = debutChapitre(n); if (s) { const o = document.createElement('option'); o.value = n; o.textContent = 'Chapitre ' + n + (s.acte ? ' (acte ' + s.acte + ')' : ''); sel.appendChild(o); } }
  })();
  $('sv-remplir').onclick = () => {
    const e = LC.lireSauvegarde() || LC.etatInitial();
    ['colonie', 'alexandra', 'soupcons'].forEach(k => $('sv-j-' + k).value = Math.round(e.jauges[k]));
    ['discipline', 'lucidite', 'empathie'].forEach(k => $('sv-t-' + k).value = Math.round(e.traits[k] * 10) / 10);
    $('sv-licht').checked = !!e.drapeaux.lichtVient;
    $('sv-romlicht').value = e.drapeaux.romLicht || 0; $('sv-romgermie').value = e.drapeaux.romGermie || 0;
    if (e.chapitre) $('sv-chapitre').value = e.chapitre;
  };
  $('sv-lancer').onclick = () => {
    const n = +$('sv-chapitre').value, s = debutChapitre(n);
    if (!s) return info('Chapitre introuvable.', true);
    const base = LC.lireSauvegarde();
    const e = LC.etatInitial();
    if (base && $('sv-garder').checked) e.drapeaux = JSON.parse(JSON.stringify(base.drapeaux || {}));     // garder les choix déjà faits
    const borne = (v, a, b) => Math.max(a, Math.min(b, isNaN(v) ? a : v));
    ['colonie', 'alexandra', 'soupcons'].forEach(k => e.jauges[k] = borne(+$('sv-j-' + k).value, 0, 100));
    ['discipline', 'lucidite', 'empathie'].forEach(k => e.traits[k] = borne(+$('sv-t-' + k).value, 0, 20));
    e.drapeaux.lichtVient = $('sv-licht').checked;
    e.drapeaux.romLicht = +$('sv-romlicht').value || 0; e.drapeaux.romGermie = +$('sv-romgermie').value || 0;
    if (!confirm('Commencer le chapitre ' + n + ' avec ces valeurs ? La partie en cours sera remplacée (exporte-la d\'abord si tu veux la garder).')) return;
    LC.etat = e;
    document.querySelectorAll('.voile').forEach(v => v.hidden = true);
    R.entrer(s.id);
  };

  /* ---------- les trois emplacements : nouvelle partie, charger, effacer ---------- */
  const ROMAINS = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX'];
  const MOIS = ['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const echapper = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function decrire(e) {
    // le titre du chapitre vient de la scène qui l'a ouvert (il dépend de la route : « Sueur et sang » ou « Le Contrat »)
    const debut = LC.scenes[(e.repriseChapitre && e.repriseChapitre.scene) || (e.reprise && e.reprise.scene)] || {};
    const scene = LC.scenes[e.scene] || {};
    let titre = 'Chapitre ' + (ROMAINS[e.chapitre] || e.chapitre);
    if (debut.carte && debut.debutChapitre === e.chapitre) titre += ' · ' + debut.carte[1];
    let lieu = '';
    const ancien = LC.etat; LC.etat = e;
    try { lieu = typeof scene.nomLieu === 'function' ? scene.nomLieu(e) : (scene.nomLieu || scene.titre || ''); } catch (x) { lieu = ''; }
    LC.etat = ancien;
    let quand = '';
    if (e.sauveLe) { const d = new Date(e.sauveLe); quand = `le ${d.getDate()} ${MOIS[d.getMonth()]} à ${d.getHours()} h ${String(d.getMinutes()).padStart(2, '0')}`; }
    return { titre, lieu, quand };
  }
  let modeEmplacements = 'nouvelle';
  function ouvrirEmplacements(mode) {
    modeEmplacements = mode || modeEmplacements;
    const nouvelle = modeEmplacements === 'nouvelle';
    $('emp-titre').textContent = nouvelle ? 'Nouvelle partie' : 'Charger une partie';
    $('emp-note').textContent = nouvelle ? 'Choisis où ranger la nouvelle partie. Les deux autres emplacements ne sont pas touchés.' : 'Trois parties peuvent avancer en parallèle, chacune avec ses propres choix. L\'arbre des choix est commun aux trois.';
    let html = '';
    for (let n = 1; n <= LC.EMPLACEMENTS; n++) {
      const e = LC.lireEmplacement(n), d = e && decrire(e);
      html += `<div class="emp${e ? '' : ' vide'}${n === LC.emplacement && e ? ' courant' : ''}"><div class="emp-info"><b>Partie ${n}</b>`;
      html += e ? `<span>${echapper(d.titre)}</span><span class="emp-lieu">${echapper([d.lieu, d.quand].filter(Boolean).join(' · '))}</span>` : '<span class="emp-lieu">Emplacement libre</span>';
      html += '</div><div class="emp-actions">';
      if (nouvelle) html += `<button data-n="${n}" data-a="nouvelle">${e ? 'Remplacer' : 'Commencer ici'}</button>`;
      else if (e) html += `<button data-n="${n}" data-a="charger">Charger</button><button data-n="${n}" data-a="effacer" class="discret">Effacer</button>`;
      html += '</div></div>';
    }
    $('emp-liste').innerHTML = html;
    document.querySelectorAll('.voile:not(.plein)').forEach(v => v.hidden = true);
    $('emplacements').hidden = false;
  }
  LC.ouvrirEmplacements = ouvrirEmplacements;
  $('emp-liste').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    const n = +b.dataset.n, a = b.dataset.a, e = LC.lireEmplacement(n);
    if (a === 'nouvelle') {
      if (e && !confirm('La partie ' + n + ' (' + decrire(e).titre + ') sera effacée. Commencer une nouvelle partie à sa place ?')) return;
      $('emplacements').hidden = true; LC.ui.viderHistorique(); R.nouvellePartie(n);
    } else if (a === 'charger') {
      $('emplacements').hidden = true; LC.ui.viderHistorique(); R.continuer(n);
    } else if (a === 'effacer') {
      if (!confirm('Effacer la partie ' + n + ' (' + decrire(e).titre + ') ? L\'arbre des choix est gardé.')) return;
      LC.effacerEmplacement(n);
      LC.ui.montrerTitre();
      if ([1, 2, 3].some(k => LC.lireEmplacement(k))) ouvrirEmplacements('charger');
    }
  });

  /* ---------- les boutons qui ouvrent la fenêtre ---------- */
  ['b-sauvegardes', 'm-sauvegardes', 'fin-sauvegardes'].forEach(id => { const b = $(id); if (b) b.onclick = e => { e.stopPropagation(); ouvrirSauvegardes(); }; });
})();
