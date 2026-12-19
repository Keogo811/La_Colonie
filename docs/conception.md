# La Colonie : document de conception

Version 1, 11 décembre 2026. Ce document fixe les règles du jeu. Il change à chaque fois que Keogo tranche une question d'univers.

Les points marqués **[À VALIDER]** sont des propositions que Keogo doit valider ou corriger.

---

## 1. Principe

On joue **Adelheid Stein**, agente de la Colonie infiltrée comme préceptrice au duché de Vermillon.

Le jeu suit le livre du banquet (acte 1) au siège et au roi captif (acte 30). Il ne va pas plus loin que le livre.

Le thème du livre est que l'éducation est une arme. Le gameplay suit cette idée : **le joueur forme Alexandra, puis Alexandra agit selon ce qu'il lui a appris.** Les choix ne sont pas binaires : chaque décision propose 2 à 4 options, certaines n'apparaissent que si on remplit des conditions, et leurs effets s'accumulent sur plusieurs chapitres.

L'histoire peut s'écarter du livre, tant que c'est réaliste et cohérent avec son univers.

---

## 2. Ce que le joueur voit

### Les trois jauges (0 à 100)

La jauge **Famille** (sécurité du père et du petit frère) a été retirée en version 13.5 : on ne s'en servait pas. La famille reste dans l'histoire (lettres, Licht), sans jauge.

| Jauge | Sens | Départ | Échec |
|---|---|---|---|
| **Colonie** | Confiance du QG en Adelheid | 50 | À 0 : rappel |
| **Alexandra** | Le lien entre Adelheid et Alexandra | 20 | À 0, **avant les révélations** : échec |
| **Soupçons** | Méfiance de la cour | 35 | À 100 : Adelheid est démasquée |

- Survoler un choix montre **quelles** jauges il touche, pas dans quel sens. C'est le principe de Reigns.
- Les gains de Colonie et Alexandra sont ralentis (`LC.ECHELLE_GAINS` : ×0,45, ×0,6) pour qu'elles montent sur plusieurs chapitres. Les baisses et les soupçons ne sont pas ralentis.

### Paliers de la jauge Colonie (validés par Keogo)

| Colonie | Effet |
|---|---|
| 0 | Un assassin est envoyé (échec) |
| moins de 25 | Méfiance des agents, plus de soutien, informations coupées |
| 25 à 39 | Pénalités, malus, perte de confiance graduelle (la famille paie) |
| 40 à 49 | Rien de particulier |
| 50 à 59 | Petits avantages : informations minimes venues de l'arrière |
| 60 à 69 | Objets envoyés |
| 70 à 79 | Petit renfort (pas forcément des soldats) |
| 80 à 89 | Renfort léger |
| 90 à 98 | Renfort massif |
| 99-100 | Fin spéciale (préparée par Keogo), avec des avantages pour l'avenir lointain |

Dans le code : `LC.palierColonie(valeur)`.

### La fiche d'Alexandra

On peut l'ouvrir à tout moment. Elle montre les trois traits que le joueur façonne, sur une échelle de 0 à 20 (validé par Keogo). Les gains sont comptés de moitié (`LC.ECHELLE_TRAITS`) pour que les traits progressent sur les sept chapitres. Les traits peuvent aussi baisser selon les événements et les choix :

| Trait | Départ | Ce qui le monte | À quoi il sert plus tard |
|---|---|---|---|
| **Discipline** | 2 | Corrections, exigence, récompenses différées | Obéir sous pression, tenir son rang, tirer au siège |
| **Lucidité** | 2 | Vérité crue, logique, observation | Voir les manipulations (de Reyon, de Karl, d'Adelheid) |
| **Empathie** | 10 | Réconfort, contes, laisser parler le Duc | Supplier, épargner, devenir figure de résistance |

Ces traits débloquent ou verrouillent des options pour Alexandra elle-même : au gisement, au conseil, au siège. Un choix verrouillé reste visible, avec la raison du verrou. Le joueur comprend ainsi que d'autres routes existent.

---

## 3. Ce que le joueur ne voit pas

- **Relations** (de −5 à +5) : le Duc, la Duchesse, le sénéchal, le capitaine, puis Karl et Ludovic.
- **Drapeaux** (des faits vrais ou faux), par exemple :
  - ce qu'Adelheid sait : la fraude du sénéchal, les horaires des paysans, les points d'entrée du château ;
  - ce qu'elle possède : la lettre de Reyon, des munitions ;
  - ce qu'elle a fait : le garde épargné, un mensonge sur son origine, son âge révélé ;
  - ce qu'elle a envoyé à la Colonie.
- Le **journal** de tous les choix. Il sert pour le bilan de chapitre et pour les rappels plus tard (« Tu m'avais dit… »).

---

## 4. Les échecs et le retour en arrière

Un échec affiche un texte qui dépend du contexte, puis le chapitre **reprend à son début** avec l'état sauvegardé au début du chapitre.

### Adelheid démasquée (Soupçons à 100)

Le texte dépend de la garde présente au moment où ça arrive :

| Situation | Ce qui se passe |
|---|---|
| Gardes faibles ou absents | Elle se bat et fuit le duché |
| Gardes forts | Elle est tuée, ou jetée en geôle |
| Elle tente de s'en sortir par la force | Elle reste une agente compétente : elle tue plusieurs hommes avant de tomber ou de s'échapper |

Chaque scène déclare le niveau de garde du lieu. Par défaut, c'est celui du chapitre.

### Les autres échecs

| Échec | Cause | Fin |
|---|---|---|
| **Rappel** | Colonie à 0 | Rappelée par le QG. La mission est confiée à un autre, la famille paie. |
| **Alexandra perdue** | Lien à 0, avant les révélations (acte 23) | Alexandra la rejette, le Duc la congédie. |
| **Mort** | Adelheid ou Alexandra meurt dans une scène d'action | Échec. |

### Ce qui n'est pas un échec

- **Après les révélations** (acte 23 et suivants), si Alexandra la rejette, elle devient **une figure de résistance des médiévaux contre la Colonie**. Le jeu continue sur cette route jusqu'à l'acte 30. C'est une route complète, pas une fin.
- La mort de personnages secondaires : le Duc, la Duchesse, Clovis, le capitaine, Karl, Ludovic…

---

## 5. Les règles de l'univers (validées par Keogo)

1. **Les lettres du petit frère :** c'est vraiment lui qui écrit, mais sous la supervision de la Colonie. Le QG lit chaque lettre d'abord, dans les deux sens, et ne la remet au frère qu'après inspection. Un rapport codé maladroit est donc vu par le QG.
2. **Démasquée :** les conséquences dépendent du moment et de la garde présente (voir section 4). Adelheid sait se battre.
3. **Renforts de la Colonie :** selon les paliers ci-dessus, ou si Adelheid possède un excellent prétexte, un objet ou une information de valeur. Par exemple : le pétrole, la lettre de Reyon, les plans du château. Sinon, la Colonie refuse.
4. **Si Karl meurt :** un autre officier le remplace, mais la Colonie perd une force. La famille d'Adelheid n'est en danger que si sa mort est liée à une faute d'Adelheid.
5. **Alexandra qui trahit Adelheid :** voir section 4. Avant les révélations, c'est un échec. Après, c'est la route de la résistance.
6. **Noms :** les titres servent de noms. La Duchesse, le capitaine, le sénéchal.
7. **Eva Achenhaus et le haut commandement** peuvent apparaître directement : lettres, visites, ordres.

---

## 6. Les chapitres

| # | Titre | Actes | Ce qui se joue | Garde par défaut |
|---|---|---|---|---|
| 1 | La Préceptrice | 1 à 6 | Entrer au château, premières leçons, registres, premier rapport | forte |
| 2 | Feu sur Vermillon | 7 à 10 | Expédition, guet-apens du sénéchal, garde survivant, lettre de Reyon | faible (forêt) |
| 3 | Les Fruits de l'éducation | 11 à 14 | Convalescence, projecteur, examen, la faveur | forte |
| 4 | L'Automne du Duc | 15 à 19 | Ruine, arrivée de Karl, déportation, pétrole | variable |
| 5 | Les Trois Piliers | 20 à 23 | Victoire du capitaine, gisement, crise d'Adelheid, la rivière (révélations) | variable |
| 6 | Le Conseil | 24 à 26 | La lettre de Reyon révélée, massacre du conseil, coercition | forte (salle fermée) |
| 7 | Le Siège | 27 à 30 | Assaut, attente, siège, le roi captif | variable |

Chaque chapitre se termine par :
1. **Le rapport codé** : on choisit ce qu'on transmet, ce qu'on garde, ce qu'on falsifie.
2. **Un intermède du point de vue d'Alexandra** : les conséquences vues de l'autre côté.
3. **Un bilan**, puis un nouveau point de reprise.

---

## 7. Exemples d'embranchements prévus

| Choix | Où | Ce que ça change plus tard |
|---|---|---|
| Mentir sur son origine | Ch. 1 | Le Duc a vu la délégation de Trières : si c'est découvert, gros gain de Soupçons au ch. 2 |
| Laisser Alexandra trouver la fraude du sénéchal | Ch. 1 | Le sénéchal devient hostile, le guet-apens du ch. 2 est plus violent. Ne rien dire garde un levier contre lui. |
| Révéler son vrai âge | Ch. 1 | Plus de lien avec Alexandra, la Duchesse plus hostile |
| Épargner le garde survivant (Lothar) | Ch. 2 | Validé : s'il jure le silence et lui doit quelque chose, il se tait et devient un allié ; s'il a vu le « tonnerre » et qu'on lui ment ou qu'on ne dit rien, il en parle (soupçons) |
| Montrer la lettre de Reyon dès le ch. 2 | Ch. 2 | Validé : possible, mais le Duc reste prudent. Il sait, il se tait, il ne rompt pas avec Reyon. |
| Au gisement : protéger le Duc, la fille, ou personne | Ch. 5 | La Colonie annexe directement, ou Alexandra devient la figure de transition |
| Le petit Luger confié ou non à Alexandra | Ch. 7 | Le Duc survit ou meurt pendant le siège |

---

## 8. Technique

- HTML, CSS et JavaScript simples, sans framework ni compilation. Ouvrir `index.html` suffit, même hors ligne.
- Les scènes sont des données (`data/chapitreN.js`). Le moteur (`js/moteur.js`) ne contient aucune histoire.
- Sauvegarde automatique dans le navigateur, plus un point de reprise au début de chaque chapitre.
- Les portraits sont en pixel art dessiné en code (`js/portraits.js`), en 80 × 80 pixels agrandis.
- Publication sur GitHub Pages.

### Format d'une scène

```js
{
  id: 'c1_carte',            // identifiant unique
  acte: 2,
  lieu: 'etude',             // décor du portrait
  portrait: 'adelheid',      // qui est affiché
  nom: 'Adelheid Stein',
  pov: 'adelheid',           // ou 'alexandra' pour les intermèdes
  garde: 'forte',            // facultatif, sinon celle du chapitre
  texte: [ '…', '…' ],       // ou une fonction (etat) => [ … ]
  choix: [
    {
      texte: '…',
      si: e => …,            // facultatif : n'apparaît que si la condition est vraie
      verrou: e => …,        // facultatif : visible mais grisé si la condition est fausse
      raison: '…',           // pourquoi c'est verrouillé
      effets: { colonie: +5, soupcons: -3, traits: { discipline: 1 }, rel: { duc: 1 }, drapeaux: { x: true } },
      apres: '…',            // texte de conséquence, facultatif
      suite: 'c1_suivante'
    }
  ],
  suite: '…'                 // si la scène n'a pas de choix
}
```

## Consignes de Keogo pour la suite (12 décembre 2026)

Retour sur le chapitre 1 en visual novel : l'écriture et les scènes ajoutées sont validées. On peut encore l'améliorer, mais sans créer de bugs.

### À faire quand un chapitre est fini
- **Arbre des actes et des chapitres** : un écran qui montre les scènes et les choix déjà rencontrés, d'où l'on peut repartir d'un choix précis pour découvrir une autre route.

### Plus tard
- **Musique** : Keogo a déjà composé plusieurs morceaux liés au livre. Prévoir de quoi associer un morceau à une scène ou à un souvenir.

### Images et animations
- Décors animés détaillés, mouvement en arrière-plan, animations spéciales aux moments forts. Des détails pour l'immersion.
- Souvenirs d'Adelheid : Hambourg en ruine après la guerre nucléaire, puis en reconstruction, avec les signes de la Colonie. Réaliste : ni monde parfait, ni dystopie cliché.
- **Emblème** : la croix gammée historique, mais cachée intelligemment dans les premiers chapitres (plis des drapeaux, cadrage, ombre). Elle deviendra visible après un chapitre que Keogo choisira, pour surprendre ou confirmer les soupçons du joueur. Dans le code : `LC.EMBLEME_VISIBLE` (js/decors.js), faux pour l'instant.
- On peut cliquer sur un personnage pour lancer une animation au hasard.

### Les choix (à partir du chapitre 2 ; le chapitre 1 reste tel quel)
- Plus de variété de tons : pas seulement froide et lucide, ou le silence. Par exemple : manipulation douce, provocation calculée, humour, orgueil, moquerie, abandon, relâchement, etc. Adelheid ne doit pas sembler n'avoir que deux personnalités possibles.
- Un choix peut échouer, même un choix « lucide » : ce n'est pas la réponse gagnante à tous les coups. Mais l'échec doit être logique, expliqué par une information que le joueur n'avait pas encore.
- Les informations aident à décider : donner au joueur de quoi raisonner.
- Il n'y a pas de bon ou de mauvais choix, seulement des routes différentes. Les jauges (Colonie, famille, etc.) peuvent baisser.

### Interface
- Historique facile à lire, sans en faire trop.
- Téléphone en paysage : lecture plus confortable.

### Réponses de Keogo pour le chapitre 2
- Les pillages des villages : Reyon et le sénéchal, sans la Colonie.
- Le garde survivant et la lettre de Reyon : voir la section 7.

### Ajouts du chapitre 3
- **Arbre des choix** (bouton « Arbre », touche T, écran titre, fin de chapitre) : chapitres terminés montrés en entier, chapitre en cours seulement ce qui a été vu. On reprend à n'importe quel choix déjà atteint, ou au début d'une scène déjà vue. La partie n'est plus effacée après la dernière scène écrite.
- **L'agent de la Colonie** : Konrad Vogel, verrier, épingle en oiseau (le code « oiseau » des lettres). Son rôle dépend de la jauge Colonie au début du chapitre 3 : allié (palier renfort), évaluateur (40 à 69), inquisiteur (moins de 40).
- **Signes distinctifs** à choisir : `tests-de-style/10-lothar-agent.html`, puis `LC.VARIANTE_LOTHAR` et `LC.VARIANTE_AGENT` dans `data/distribution.js`. Lothar porte la médaille de bois au chapitre 2, le signe choisi à partir du chapitre 3.

### Ajouts du chapitre 4
- **Les quatre années** entre le chapitre 3 et l'acte 15 se jouent en vignettes (Alexandra a 10, 11, 12, 13 ans) : la première levée de Reyon, le verrier et l'ordre « n'empêchez rien », Braise, le moulin de Pierremont, le premier « Adel » (tutoiement à 12 ans ; le joueur choisit le prénom), la lettre de Trières, le premier raid targaien. Portrait d'adolescente à partir de 13 ans (`drapeaux.ageAlex`, et l'option `age` des scènes pour les reprises).
- **Le Gouverneur** (portrait `gouverneur`, `tests-de-style/11-gouverneur.html`) : grand, jeune, beau, svelte, sans cicatrice, sourire confiant sans malice, sarcastique, mégalomane pour son pays et ses figures (Achenhaus), pour la guerre ouverte après préparation mais fidèle à la décision du Reich (« quand le passage rouvrira »). Scène longue à Trières (acte 17) : il envoie Karl. Puis un appel radio à la fin de l'acte 19.
- **Déportation** : elle a lieu dans tous les cas (le délai targaien). Le joueur choisit la manière : frapper, maîtriser, parler (Karl tire), refuser (Karl tire), sauver un berceau, faire monter les vieux à cheval, retourner chercher les blessés. Tuer les cavaliers targaiens rompt le traité (échec).
- **Morts gore** : `EFFET('mort')`, `EFFET('decoupe')` (coup de lame), `EFFET('mort-balle')`, avec `:qui` pour viser le personnage (ex. `EFFET('decoupe:senechal')`). Le sang reste sur la bande du haut jusqu'à la scène suivante. Appliqué aux morts du chapitre 2.
- **Code auteur** : `Keogo811` dans « Code » (titre ou menu) débloque tout l'arbre, y compris les scènes jamais jouées (elles partent de l'état de la dernière scène jouée avant elles).
- **Équilibrage** : le chapitre 4 étant long, ses gains sont ralentis (`LC.ECHELLE_CHAPITRE` dans `js/vn.js` : traits × 0,45, Colonie × 0,6, Alexandra × 0,8).

### Ajouts du chapitre 5 (et consignes de Keogo, 13 décembre 2026)
- **Uniforme** : Adelheid porte l'uniforme de la Colonie dans la plupart des scènes à partir du retour de la déportation (option `tenue` des scènes). Alexandra a une variante en uniforme (`alexandra-ado`, variante 1) ; option de scène `tenueAlex` (`'colonie'` ou fonction de l'état).
- **Le Gouverneur** porte désormais la casquette. Caractère à garder, comme Karl : fidèles sans cœur, ils comprennent la logique.
- **Licht Stein, « Lili »** (surnom donné par sa sœur), 17 ans, cadet pointeur de chars à Trières. Fier de son pays, de sa sœur et de son père, gentil, modeste, un peu innocent, capable d'obéir à des ordres durs quand sa sœur le soutient. Portrait `licht` (variante 1 : calot), `tests-de-style/12-licht-uniformes.html`.
- **Visite à Trières avec Alexandra** (après l'acte 23) : le Panzer IV, « le Reich garde ses derniers modèles pour la Patrie ; sur Argoos, les modèles obsolètes suffisent largement ». Licht rejoint la garnison du gisement si Colonie ≥ 68 au moment de la visite (`LC.LICHT_SEUILS` ; avant la v13.5 : Colonie ≥ 60 et Famille ≥ 65).
- **Acte 20** : le joueur choisit de rester au château (scène courte du point de vue d'Alexandra) ou de suivre la bataille en secret, au fusil.
- **Contexte** : le Leader (Führer) est Io. Eva Achenhaus est sa subordonnée directe et sa pupille, cheffe de la Gestapo ; son visuel viendra de Keogo.
- **Plus tard (vers l'arc 40)** : rébellion entre radicaux (le Gouverneur, ligne dure) et réformateurs (un peu plus conciliants avec les médiévaux, pas des gentils non plus). Le Gouverneur sera tué. Adelheid choisira qui soutenir. Le drapeau `doutePatrie` (acte 22) prépare ce choix.

## Chapitre VI et consignes de Keogo (13 décembre 2026)

**Licht.** Yeux plus froids (« glacier », pâles et sans reflet marqué) ; l'innocence reste dans le reste du visage : sourcils hauts, rougeurs, plis du sourire. Dans le char, il porte le vrai équipement : casque d'écoute à deux écouteurs et laryngophone (deux capsules sur le cou, qui captent la voix par les vibrations de la gorge). Ailleurs : calot ou tête nue.

**Romance d'Alexandra : trois voies, préparées par des variables.**
- Avec le cadet de Germie : seulement si Alexandra trahit la Colonie. Variable `drapeaux.romGermie`.
- Avec Licht : seulement si Alexandra reste avec la Colonie. Variable `drapeaux.romLicht`.
- Sans romance, dans les trois chemins.
- Adel a une petite influence sur ces deux variables. Licht influence un peu les traits d'Alexandra (surtout l'empathie).
- Au chapitre VI, rien n'est encore décidé : on ne fait que remplir les deux variables.

**Lore ajouté au chapitre VI.**
- Le Leader Io s'est travesti au carnaval de Cologne. Les journaux l'ont montré, sans polémique.
- Io est plus qu'un culte : un sauveur qui a sauvé le Reich par ses sacrifices. Il a pleuré ses pupilles mortes sans se cacher, et cela a redoublé sa détermination.
- Son slogan, *Verdienst, Familie, Reich* (Mérite, Famille, Reich), a remplacé peu à peu « Ein Volk, ein Reich, ein Führer ».
- Loi du Mérite : le mariage entre femmes est autorisé si la contribution est efficace et s'il y a adoption d'enfants. D'où la blague sur Adel et Alexandra, racontée par Licht ou par Karl.
- Réflexion d'Adel : sa patrie, bien que totalitaire, n'est pas un monstre. Elle aime son peuple s'il le mérite, « et nous le méritons ». Mais seulement son peuple : les autres devront prouver leur valeur (par exemple les Finlandais, peuple du froid comme les Targaïens, mais plus civilisés).
- Karl évoque déjà les « tièdes », les réformateurs internes à la Colonie (pas à Berlin), et demande à Adel de quel côté elle sera. Variable `drapeaux.penchant` (`radicaux` ou `elle`), qui prépare la rébellion de l'arc 40.

**Déroulé du chapitre VI.**
- Acte 24 : réveil ; conseil (le discours, la lettre, Karl).
- Acte 25 : le massacre ; les appartements de la duchesse ; la conscription ; la radio du Gouverneur ; compter les morts ; le capitaine ; le dîner (Io et la blague) ; la lettre de Germie ; les leçons de tir ; la duchesse et Clovis ; l'otage.
- Acte 26 : la table de guerre ; le char (si Licht est là) ; la reconnaissance avec Karl ; Clovis ; la soirée avec Lili, ou sa lettre s'il n'est pas venu ; l'ordre du Duc ivre ; la veille de l'assaut.

**Équilibrage.** Au chapitre VI, les soupçons montent deux fois moins vite, puisque tout le monde sait désormais qu'elle est de la Colonie. Les traits sont presque au maximum : il faudra réduire encore leurs gains au chapitre VII.

## Consignes de Keogo (13 décembre 2026, suite) et chapitre VII

**Les réformateurs sont internes à la Colonie**, pas à Berlin. Ils profiteront de la fermeture du portail pour purger les radicaux et changer de stratégie (arc 40).

**Les deux issues de la rébellion (arc 40).** Le Gouverneur meurt dans les deux cas.
- **Si les réformateurs gagnent**, il est remplacé par l'**Oberst Matthias Vahl** (proposé par Claude, validé en principe). Chef de l'Administration civile à Trières, la quarantaine, mince, lunettes rondes à monture d'acier, cheveux bruns grisonnants aux tempes. Il parle la langue d'Argoos sans accent et lit leurs chroniques. Pas gentil : plus doux. Il veut administrer plutôt que terroriser (ports, pétrole, écoles allemandes), parce qu'« une colonie qu'on tient par la peur, on la tient tant qu'on a des balles ». Le Gouverneur l'appelle « ma nourrice », Karl « le tiède ». Il apparaît pour la première fois à l'acte 30.
- **Si les radicaux rétablissent le contrôle**, le Gouverneur meurt quand même, de façon marquante et fidèle à sa personnalité, en emportant plusieurs traîtres avec lui. Sa remplaçante vient du Reich : **Eva Achenhaus, directrice générale de la Gestapo**.

**Eva Achenhaus.**
- Caractère : froide, impassible, sans humour, sans zèle ; le pragmatisme incarné. Elle ne crie pas, parle calmement, n'a aucun scrupule. Extrêmement intelligente, maîtresse de la manipulation et de la terreur.
- Apparence : regard blanc-gris totalement vide, sans pupilles ni reflet. Longs cheveux gris clair lâchés, avec une tresse qui tombe à sa gauche. Casquette du plus haut rang. Extrêmement belle, elle paraît vingt ans, grâce à des cachets qui ont arrêté sa croissance et allongé son espérance de vie.
- Sa seule faille : un amour inconditionnel, conscient et obsessionnel pour son père Io. Son bureau est couvert de photos de lui.
- Io (pas de visuel) : cheveux blancs mi-longs qui tombent, petite cicatrice au menton, très beau.
- Le portrait d'Eva est dans la galerie (`tests-de-style/13-eva-vahl.html`), d'après les croquis de Keogo. Elle n'apparaît pas encore dans le jeu.

**Chapitre VII (actes 27 à 30), choix et branches.**
- Acte 27 : l'assaut du bourg. Adel tire au fusil à lunette, guidée par Karl : suivre ses ordres, choisir les officiers (moins de pertes), ou tirer lentement. Si Adel avait promis de rester, Karl la fait venir quand même.
- Acte 28 : le carnet de l'officier de Reyon (volé, lu avec le capitaine, ou laissé). Il révèle un serveur espion. Alexandra demande « tu m'aurais conseillé pareil si j'avais eu tort ? » : la réponse du livre, l'aveu, ou une promesse. Karl parle des réunions de Vahl à Trières.
- Acte 29, le moment du Duc. Selon ce qu'Adel a donné à Alexandra (son Luger de réserve, un couteau, ou rien) :
  - Adel ne bouge pas, et Alexandra sauve son père (comme dans le livre) ;
  - Adel tire elle-même à travers la mêlée. Si sa main gauche est hors d'usage : échec ;
  - Adel laisse faire, si Alexandra n'a rien dans les mains : **le Duc meurt et Alexandra devient duchesse à quatorze ans**. Ce n'est pas un échec. L'acte 30 s'adapte : la veillée, le capitaine qui s'agenouille, Alexandra qui décide seule du sort du roi et lit la lettre de Germie.
- Acte 30, le sort du roi :
  - le cortège (comme dans le livre) ;
  - l'offrir à Germie, ce qui donne une lettre « entre amis » et un traité au printemps ;
  - lui laisser sa chambre, ce qui provoque la colère du peuple.
- Acte 30, la suite : Vahl arrive en voiture (conduite par Licht s'il est venu). Le cadet d'Aubrecourt vient avec l'ambassade de Germie si sa romance est assez haute. Le jeu se termine sur « Intéressant. », puis « À suivre ».
- Nouveaux décors : bourg-reyon, cour-hiver, remparts-hiver, geole, rue-hiver.

## Chapitre VIII (actes 31 à 35) : La Tutelle

Les actes 31 à 35 vont au-delà du livre, à la demande de Keogo. L'ancienne règle « jamais au-delà de l'acte 30 » est levée.

**Consignes de Keogo.**
- Germie arrive : son roi en personne, avec son armée au pied du château. Il félicite, rappelle qu'il a rendu la victoire possible, et demande la vassalité en promettant d'être un bon seigneur lige.
- Si le joueur est trop du côté de la Colonie (jauge Colonie ≥ 70), l'option « accepter » est verrouillée. Les prétextes pour refuser :
  - la protection de la Colonie (les Panzer sur la crête) ;
  - le roi de Reyon offert en cadeau (s'il est encore dans la cave) ;
  - un mariage arrangé d'Alexandra (avec Licht si sa romance est lancée, sinon avec un officier imaginaire) ;
  - le traité d'hiver « entre amis » (si le roi a été offert à Germie au chapitre VII).
- Accepter est une vraie branche :
  - Vermillon devient vassal de Germie ;
  - le roi Ferrand interdit les soldats étrangers armés dans le château ;
  - le Gouverneur sanctionne Adel, la jauge Colonie chute et il n'y a pas de vacances ;
  - Karl propose de cacher la garnison en palefreniers.
- La tutelle de la Colonie, plan rédigé par Vahl : cadastre, recensement, route pavée, radio, dispensaire, école allemande, Feldgendarmerie.
- **Invitation à Trières si la jauge Colonie est ≥ 80**, pour Adel, Alexandra et Licht (Alexandra y va même si elle est duchesse) : la pâtisserie, le cinéma, la caserne de Licht, les cocktails, la bibliothèque de Vahl, le ski, le dîner où le Gouverneur parle de tout et de rien (Io en marquise, Eva Achenhaus, son tailleur, les Finlandais), le défilé de la fête du Mérite. Alexandra trouve que Vahl semble mieux que le Gouverneur ; Adel donne un avis, pas un camp (Vahl, Gouverneur ou neutre).
- **Sous 80 :** rapport seule et froid au bureau du Gouverneur, thé chez Vahl, visite à Licht au parc des blindés.
- **Romen (rencontre diplomatique, méfiance polie).** Romen est un empire ancien au-delà des montagnes du sud-est. Il a une ville blanche, un empereur, huit siècles de routes et de lois, et un acier meilleur que celui de Germie.
  - Le Légat **Octave Severan** (barbe grise, laurier d'or, cape blanche) et douze chevaliers en armure rouge laquée, sans soudure, avec un heaume en goutte et une visière en T.
  - Le Gouverneur fanfaronne, Vahl négocie.
  - L'épreuve de la cuirasse : Luger (la cuirasse résiste), Mauser (elle est traversée) ou refus.
  - Au crépuscule, Marcus, un jeune chevalier sans heaume, vient voir le fusil.
  - À minuit, le Gouverneur confie à Adel que si le passage se ferme, il sera « roi, ou mort ». Il a peur d'Eva Achenhaus.
- **Retour au duché :**
  - Postes de contrôle de la Feldgendarmerie sur les routes.
  - Karl demande vingt soldats dans la tour est, une radio et une mitrailleuse au-dessus de la porte. Adel peut tout accorder, tout refuser, ou proposer un compromis.
  - La barrière du moulin est brûlée (« Ni Reyon, ni vous »). Adel peut appliquer les dix otages, trouver les coupables par le recensement, ou laisser Alexandra juger.
  - La Saint-Jean.

**Inventions de Claude (à valider).**
- Le roi **Ferrand II** de Germie : la cinquantaine, barbe auburn, couronne à pierres vertes, hermine, cerf d'or.
- Son cartographe **Anselme**, qui était le « marchand de Germie » de l'acte 28.
- Le Stabsarzt Brenner et Fräulein Haller, l'institutrice.
- Les noms complets tirés du livre : Duc Claude von Bergmann, Alexandra Sophie von Bergmann.
- Une lettre du père d'Adel (une jambe blessée, une médaille du Mérite).

**Nouveaux visuels.**
- Portraits : roi de Germie ; chevaliers de Romen (heaume, tête nue, Légat).
- Décors : camp-germie, trieres-ville, salon-gouverneur (avec le portrait d'Io), montagne-ski, frontiere-romen, route-controle.

## Chapitre IX (actes 36 à 40) : La Fracture

**Consignes de Keogo.**
- Le chapitre a cinq actes et **au moins 600 lignes sur la route Colonie** (obligatoire). La route médiévale peut être plus courte.
- Alexandra grandit en une demi-année et prend l'apparence d'une adulte. La progression est lente, sans ellipse : d'abord adolescente, puis adulte (`drapeaux.alexAdulte`, posé devant le miroir). Pas de nouveau portrait, le texte justifie le changement.
- **Route Colonie** si : jauge Colonie > 60, le duché n'est pas vassal de Germie, Adel a fait la révélation complète à Alexandra sur la rivière, et Alexandra ≥ 50.
- **Route médiévale** sinon : le duché sous Germie s'il est vassal, sinon le duché seul avec Germie pour voisin. On n'y voit pas les réformateurs ; on entend seulement le message du Gouverneur à la radio, puis les canons au loin.
- Sur la route Colonie, Alexandra, Adel et Licht sont invités à Trières. Conférence sur l'avenir de la Colonie : le Gouverneur va plaider pour la guerre ouverte à la prochaine ouverture du portail.
- L'insurrection des réformateurs : ils somment le Gouverneur de se rendre. Il résiste, tue plusieurs traîtres, et meurt après son message à la radio (texte de Keogo, « Heil Io. »).
- La guerre civile dure plusieurs jours. **Choisir un camp est obligatoire** (pas de neutralité).
- **Échecs :** si Adel ou Alexandra meurent, c'est un échec et on revient au dernier point de reprise du chapitre. Licht peut mourir sans échec. Difficulté : un peu difficile.
- Combats et esquives : chars, MG42, lance-flammes, grenades, fumigènes ; choix de couloirs, de bâtiments et de rues.
- **Karl reste radical jusqu'au bout.**
- **Fin réformateurs :** Vahl devient gouverneur avec l'approbation de Berlin.
- **Fin radicaux :** le portail s'ouvre de lui-même et Eva Achenhaus sort avec de nouveaux soldats. Le chapitre s'arrête à son apparition.

**Moteur.**
- Les scènes peuvent porter `pointReprise: true`. Un échec ramène alors au dernier point de reprise, plus au début du chapitre. Le chapitre IX en a un au matin de l'insurrection et un à chaque nouveau jour de combat.
- Les fumigènes et les grenades sont comptés (`drapeaux.ch9.fumi`, `drapeaux.ch9.gren`). Certains choix demandent d'en avoir encore.

**Déroulé, route Colonie.**
- Tronc commun : l'été et la robe trop courte, la lettre du père, Fiedler, la querelle, l'automne, les vendanges, les conseils d'Alexandra, le plan de Karl, le miroir (Alexandra adulte), la route de Trières, la visite du portail, le mess, la conférence, le mess des officiers, Kessler et son brassard, la veille.
- L'aube de l'insurrection et le choix du camp, le hall, la radio, le message du Gouverneur, l'après-midi, l'arrière-boutique du tailleur (les deux radios), la première nuit, le tour de garde.
- **Radicaux :**
  - Jour 2 : la rue, l'entrepôt (Licht peut mourir), l'hôpital, l'arsenal (MG42 ou grenades), la veillée.
  - Jour 3 : le char (Licht peut mourir), le duel du clocher, la troisième nuit, le conseil de guerre, les lettres.
  - Jour 4 : l'aube et le discours de Karl, l'assaut du portail, Eva.
- **Réformateurs :**
  - Jour 2 : la cave, les égouts (galeries 7, 8, 9), le lance-flammes (Licht peut mourir), l'usine, l'hôpital de Fräulein Haller.
  - Jour 3 : le pont du canal, les toits (Licht peut mourir), les prisonniers, la troisième nuit.
  - Jour 4 : le discours de Vahl, le parc des blindés, la reddition du major Brandt, la mort de Karl, Vahl Gouverneur.
- Longueur mesurée (parcours sans échec, tests automatiques) : de 612 à 650 lignes ; environ 90 lignes sur la route médiévale.

**Inventions de Claude (à valider).**
- Officiers et personnages :
  - **Fiedler**, officier réformateur.
  - La **Leutnant Kessler** (brassard blanc).
  - Le **major Brandt**, radical, ancien comptable.
  - Le sergent **Hartmann**, chef de char de Licht.
  - Le Stabsarzt Brenner et Fräulein Haller, déjà rencontrés au chapitre VIII.
  - La famille **Hoffmann** de Hambourg.
- Karl : œil perdu en Espagne, une femme à Munich.
- Le passé d'Alexandra : le moulin de la Varenne, le carnet noir.
- Lieux : les galeries 7, 8, 9 sous Trières ; le pont du canal ; l'école allemande de Trières.
- Brassards : blanc pour les réformateurs, rouge pour les radicaux (peints à la chaux sur les chars).

**Nouveaux visuels.**
- Soldats (10 variantes) : homme, femme, brassard blanc ×2, brassard rouge ×2, MG42 (blanc, rouge), lance-flammes (blanc, rouge).
- Officiers (6 variantes).
- Décors : trieres-guerre, gouvernement-hall, station-radio, cave-abri, entrepot, egouts, toits, portail (le miroir brisé).

## Chapitre X (actes 41 à 45) : Les Comptes

**Consignes de Keogo.**
- Réalisme : des personnages intelligents, chacun à sa manière, pas de répliques clichées ni de caricatures. Les répliques du chapitre IX ont été réécrites dans ce sens (`outils/repliques.py`).
- Licht protège Alexandra pendant la guerre civile, et ils se rapprochent un peu (scènes ajoutées au chapitre IX, `romLicht` augmente).
- Alexandra adulte a maintenant une variante en uniforme, avec un lien noir à la place du ruban rose.
- Plus de minimum de 600 lignes.

**Route radicale (fin de Keogo).**
- Eva Achenhaus traque les réformateurs. Elle ne peut pas être tuée : la viser est un échec.
- Sa doctrine : avoir des idées différentes n'est pas un problème ; tuer ses frères d'armes est une ignominie, et ceux qui l'ont fait doivent être exécutés. L'histoire (dix-huit) ne leur a rien appris.
- Elle reprend la Colonie en main personnellement. Elle accepte des compromis pragmatiques : elle garde les ingénieurs de Vahl, les écoles et le dispensaire. Elle garde aussi un penchant sadique et cruel. Il est difficile de lire ce qu'elle pense.
- Les funérailles du Gouverneur, avec l'hommage d'Eva. Alexandra y porte l'uniforme.
- L'état de la Colonie : au moins un an pour se relever, et « quelle honte ».
- Vahl est exécuté par Eva, Adel ou Alexandra, au choix du joueur.
- Adel est promue Oberleutnant, au même grade que Karl. Ils écrivent leurs rapports séparément.
- La scène comique : Adel surprend Eva dans son bureau tapissé de portraits d'Io.
- La mission : trouver et tuer les réformateurs de Vermillon, même ceux qui ont retourné leur veste. Eva exige des rapports complets, « même l'insignifiant ».
- À Vermillon, le verrier Vogel est l'un d'eux.

**Inventions de Claude (à valider).**
- Kriminalrat Lenz, l'adjoint d'Eva.
- Le capitaine Rehberg, dans la tour du portail.
- Le registre de Vahl, qui sert de liste à Eva.
- Le portail s'ouvre plus tôt quand on y fait passer moins de matériel : c'est ce que Vahl ignorait.
- La section de Fiedler à Vermillon : Kröger, Pfeiffer et Dorn.
- L'évaluation d'Adel écrite par Vogel.
- Mathis, l'apprenti de Vogel.
- Fräulein Haller, signataire de la pétition pour les écoles.
- La réponse d'Eva au rapport : elle sait toujours un détail de plus.

**Route réformatrice (paix fragile, choisie par Keogo).**
- Le procès du lance-flammes de la rue des Tanneurs : le sergent Marquardt.
- Le marché de Vermillon, où la garnison est divisée. Licht s'interpose sans rendre les coups.
- L'enveloppe du Leader, signée Io, avec « copie pour information : E. Achenhaus ».
- Vahl veut les fidèles de Karl vivants, pour les juger. Vogel était son correspondant.
- Le moulin de Pierremont et le sergent Hüttner.
- Eva inspectera la Colonie au printemps.

**Route médiévale (courte).**
- L'hiver au duché, puis Dorn, le déserteur, qui raconte Trières.
- Une convocation d'Eva : se présenter au portail, seule.

**Nouveaux visuels.**
- Alexandra adulte en uniforme.
- Décors : bureau-eva (les portraits d'Io), atelier-verrier.

## Consignes de Keogo (16 décembre 2026) et chapitre XI (actes 46 à 50) : Tenir

**Corrections et règles générales.**
- Personne n'appelle Eva « Eva » dans le jeu. On dit « la Direktorin », ou « la Direktorin Achenhaus ». Le nom affiché est « La Direktorin Achenhaus ».
- Elle n'a pas d'adjoint. Lenz est supprimé. La hiérarchie est verticale à son niveau et horizontale en dessous d'elle : quatre commissaires égaux, qui rendent compte à elle seule.
- Le Leader (Io) n'intervient nulle part. Les lettres et les décisions viennent de « Berlin », ou de la Chancellerie. Les portraits et les slogans d'Io restent.
- Romen est la première puissance du continent. Elle est au nord, pas au sud-est.
- Le bilan de la guerre civile (route radicale) : 1420 morts, dont 312 civils allemands, et un peu plus de 7000 blessés.
- Le portrait de la Direktorin porte l'ombre de la visière de sa casquette.
- Ajout au chapitre X, route radicale : le caporal Heller, réformateur, fuit vers les médiévaux. Il est pris, torturé, puis exécuté par la Direktorin (« Honte. Traître. Pourriture. »).
- Route radicale : il n'y a plus de Gouverneur. Berlin dirige directement, au nom de la Direktorin. C'est la route la plus avantageuse pour la Colonie à long terme, et la Colonie doit gagner à la fin du jeu.
- Route réformatrice : la fin peut être une victoire de la Colonie ou une défaite face aux médiévaux. Elle reste toujours du côté de la Colonie.
- Les routes médiévales sont mises de côté. Elles seront reprises quand les routes de la Colonie seront finies. La route médiévale s'arrête toujours au chapitre X.

**Route médiévale : le fil voulu par Keogo (19 décembre 2026, pour la suite ; aucun chapitre écrit).**
- Les quatre routes, selon les jauges à l'entrée du chapitre IX :
  - **Colonie** (radicale ou réformatrice) : Alexandra haute et Colonie haute.
  - **Médiévale** : Alexandra basse, Colonie suffisamment haute. Adel reste du côté de la Colonie, Alexandra se retourne contre elle.
  - **Indépendance** : Alexandra haute, Colonie basse. Adel trahit la Colonie pour rester avec Alexandra.
- Sur la route médiévale :
  - la confrontation entre l'élève et sa tutrice : Alexandra devient une ennemie d'Adel et de la Colonie, puis une figure de la Coalition qui fait face à la Colonie ;
  - la mission d'Adel a échoué : elle ne commande plus. C'est une route de combat de près pour elle, pas de commandement ;
  - le Gouverneur ne meurt pas. Il n'y a pas de guerre civile. Les réformateurs n'ont plus de poids, puisque la méthode de Vermillon n'a pas marché ;
  - le Gouverneur choisit la guerre ouverte ; Berlin approuve et envoie son soutien ;
  - un chapitre plus tard, une révolution monte peu à peu : Alexandra rassemble ses troupes et ses fidèles et, avec le soutien de Germie, veut chasser la Colonie de ses terres par la force ;
  - le ton : nostalgie, trahison, fracture avec Alexandra, tout du long.
- **Fait en v15.13** (voir la section « Chapitre IX, route médiévale » en fin de document) : la bascule à quatre issues, la rupture des jauges, le chapitre IX médiéval, la fin rapide de la disgrâce. L'ancienne route médiévale est gardée comme amorce de la route d'indépendance.
- Pas de nouveaux personnages importants. On en est à environ 65 % du jeu sur les routes de la Colonie.

**Route radicale.**
- La coalition (environ 90 000 hommes) attaque la Colonie. La Direktorin la défend et ne peut pas aider Vermillon. Par radio, elle donne à Adel l'autonomie et toutes les troupes de la région : « Tenez ou conquérez. »
- Germie rassemble des troupes : 12 000 à 13 000 hommes.
- **Les choix du joueur** (drapeaux) :
  - le rôle de Karl (`karlRole`) ;
  - les pionniers (`prepGenie`, `prepSentiers`) ;
  - le Panzer IV (`prepChar`) ;
  - les soldats (`prepSoldats`) ;
  - le lance-flammes (`prepLF`) ;
  - l'action contre Germie (`prepAction` : raid sur les greniers, Anselme, lettre à Ferrand, rien) ;
  - les civils (`prepCivils`) ;
  - les armes données aux médiévaux (`prepArmes`) ;
  - le rapport (`rapport11`).
- **Ce que prépare Alexandra seule.** Le joueur n'a aucune influence : tout est calculé par `LC.c11.prepAlex` à partir des traits, et le résultat est enregistré dans `drapeaux.prepAlex`.
  - Hommes levés : 900, plus discipline × 40, empathie × 35 et lucidité × 10. On ajoute 150 si le duc est vivant.
  - Désertions : 14 %, 6 % ou 2 %, selon le palier de discipline.
  - Barons qui passent à Germie : 3, 1 ou 0, selon le palier d'empathie.
  - Si la lucidité est à 15 ou plus, elle voit venir la trahison du baron de Sorel.
  - Les défenses dépendent de la lucidité, et le moral de l'empathie.
- Le chapitre s'arrête à l'aube, quand tout est prêt. Il n'y a pas encore de bataille (`fin11: "radical"`).

**Route réformatrice.**
- De janvier à mars, Vahl gouverne et Adel prend les décisions pour le sud. Chaque décision compte dans `drapeaux.ref11` (pétrole, ordre, armée, influence, et `embelli` si le rapport est arrangé). Les décisions portent sur :
  - le gisement ;
  - le procès de Hüttner (`huttner`) ;
  - les voisins (ambassade d'Alexandra, commerce avec Germie, écoles) ;
  - la garnison ;
  - les chiffres du rapport.
- Au printemps, la Direktorin vient : c'est sa seule apparition sur cette route. Elle méprise Vahl ouvertement et promet une cour martiale après la mission, « Vahl en première tête ». Elle juge sur les chiffres. Il faut au moins un peu de pétrole et un score (pétrole × 2 + ordre + armée + influence / 2 − 3 si le rapport est arrangé) d'au moins 5.
  - Si les résultats sont mauvais, c'est un échec : elle fusille Vahl, les réformateurs et Adel.
  - S'ils sont bons, elle maintient le gouvernement réformateur. Elle promet une justice sévère, mais clémente si la conquête d'Argoos réussit. Elle repart et laisse les rênes à Vahl (`fin11: "reformateurs"`).

**Inventions de Claude (à valider).**
- Le caporal Heller, le village de Malbec et le col de la Sarre (chapitre X).
- Le lieutenant des pionniers, sans nom, et le soldat Brückner.
- La trahison du baron de Sorel.
- Le printemps du 9 avril au portail. Le contrôle des registres de la pompe par la Direktorin.

## Consignes de Keogo (16 décembre 2026, suite) : écriture, visuels, son

**Écriture.**
- Pas de dialogues clichés ni de tournures « propres », typiques d'une IA.
- Pas de pensées en aphorismes répétées et sûres d'elles : « Ce n'est pas X. C'est Y. », « Elle a raison. », « Elle sait toujours. », chute en formule à la fin de chaque échange.
- Les personnages réfléchissent. Ils parlent de choses concrètes (chiffres, terrain, délais) et ne concluent pas chaque réplique par un bon mot.
- Une scène peut finir à plat.
- Le chapitre XI et la scène de Heller (chapitre X) ont été réécrits dans ce sens.

**Visuels.**
- Clovis prend son visuel adolescent à partir du chapitre VIII.
- Alexandra ne sourit plus au repos, passé l'enfance : son expression neutre a la bouche droite, et l'animation de sourire est retirée.
- Nouvelle tenue d'Alexandra à partir du chapitre XI, sa tenue de guerre de duchesse (`alexTenue: 'duchesse'`, variante 2). C'est un gambison matelassé gris-noir coupé comme une vareuse de la Colonie, avec :
  - un col montant à pattes vermillon liserées d'or ;
  - un hausse-col d'acier ;
  - une écharpe vermillon en travers ;
  - des rivets de brigandine ;
  - une demi-cape sur l'épaule gauche.
  Voir `tests-de-style/16-duchesse-clovis.html`.
- Nouveaux décors : `pre-levee` (la levée sous le château), `greniers-varenne` (de nuit, au bord de la rivière), `auberge` (l'auberge du bourg).

**Son (`js/son.js`).** Tout est synthétisé dans le navigateur (Web Audio), sans fichier audio ni licence.
- **Musique générée selon le lieu :**
  - médiévale : vielle sur bourdon de quinte, tambour sur cadre ;
  - folk : luth en arpèges, flûte, tambourin ;
  - oppressante : bourdon grave en seconde mineure, battement de cœur ;
  - guerre : tambours en ostinato ;
  - Colonie : nappes de cordes graves, caisse claire ;
  - deuil : glas ;
  - nuit : harpe ;
  - écran titre.
  Quand la Direktorin entre, la musique passe à l'oppressante.
- **Fonds d'ambiance :** vent, feu, foule, radio, machines, pluie, eau, nuit.
- **Bruitages :** tous les `EFFET()` (tir, mort, mort-balle, découpe, secousse, éclair, flash, coup, sang, alarme, lettre…). S'y ajoute une liste prudente de mots de la narration : coups de feu, porte, cloche, glas, chevaux, moteur, radio, verre, lames, chiens, pas, etc.
- **Bruitages de combat lus dans la narration :**
  - tirs, rafales, explosions, coups d'épée ou de hache, morts et chutes ;
  - une ligne peut en jouer deux à la suite, par exemple un tir puis une chute ;
  - pas de doublon : si un `EFFET()` du script suit la ligne ou vient d'être joué, la narration ne rejoue pas le même son.
- **Choix d'une scène :** une scène peut imposer `musique: 'deuil'` ou `ambiance: 'vent'` (ou `null`).
- **Réglages :**
  - bouton « Son » (touche M) ;
  - menu : son activé/coupé et volume de la musique ;
  - réglage gardé dans le navigateur.

## Chapitre XII (actes 51 à 57) : Sueur et sang (route radicale)


**Les jauges.** Pendant tout le chapitre, Colonie reste à 100 et Soupçons disparaît (`drapeaux.colonieFigee`). La bulle de gauche continue d'afficher les variations de Colonie, sans qu'elles changent la jauge.

**La bataille.** Elle se joue sur `drapeaux.b12` :
- `s` : le score. Il part des préparatifs du chapitre XI et des traits d'Alexandra (`LC.c12.scoreInitial`), puis chaque décision le modifie.
- `mun` : les munitions, de 3 à 0. À 1 ou moins au troisième jour, Karl crie « Baïonnette au canon ! ».
- Issue :
  - moins de 8 au dernier assaut : échec, le gisement tombe ;
  - moins de 21 : Germie repart en ordre ;
  - de 21 à 29 : déroute ;
  - 30 et plus : l'armée de Germie est détruite.
- Si Adel ne fait pas sortir les troupes au moment décisif, Ferrand repart en ordre quoi qu'il arrive.
- `ambition` : ce qu'Adel a annoncé à la Direktorin (`tenir`, `battre`, `conquerir`). La Direktorin le lui rappelle au soir de la bataille.

**Déroulé.**
1. Les feux sur les crêtes.
2. Les prétextes du héraut : « libérer le duché de ses occupants », le raid de Varenne, les morts des mines, Sorel.
3. Radio Trières : chants patriotiques, la Direktorin calme sous les canons, « la dernière guerre a été pire ».
4. Le discours d'Adel aux 107 hommes : « sueur et sang », le métier, ou la patrie.
5. Jour 1 : la discipline de tir, les prisonniers, et la route de Hautbois si Sorel l'a ouverte. Le Duc peut mourir.
6. Jour 2 : les pavois et les tonneaux de pétrole (« visez les tonneaux en priorité »), l'escalade du château (traits d'Alexandra), le haut-parleur, les lettres de Ferrand aux barons.
7. Jour 3 :
   - la fumée, puis les chevaliers à pied ;
   - la poterne : le capitaine peut mourir ;
   - la baïonnette : Ludovic ou le chef de char peuvent mourir (Kröger est déjà mort, abattu au chapitre X) ;
   - le char : Licht peut mourir (`lichtMort12`) ;
   - le moment de sortir.
8. Après la bataille :
   - si Germie est en déroute ou écrasée, la poursuite, qui galvanise la Colonie, le duché ou les deux ;
   - si Adel passe la frontière, l'est de Germie :
     - Saint-Lié : l'arbalétrier, le meunier collaborateur, la guérilla ;
     - Varenne : le bourgmestre, Anselme prévôt, la résistance.
9. La paix avec Ferrand. S'il cède Reyon pour récupérer Varenne (armée écrasée, Varenne prise, conquête ≥ 4), Adel peut proposer le royaume de Vermhen : Vermillon germanisé plus Reyon, Alexandra reine, Adel première conseillère, reconnu par Berlin. Sinon, ou par choix, le duché est renforcé.

## Chapitre XII (actes 51 à 57) : Le Contrat (route réformatrice)

Consignes de Keogo : la route suit son propre fil, avec des liens logiques vers la route radicale. Les choix sont des intentions, pas des cases à cocher. Certaines réponses sont des pièges, et les réussites doivent être méritées. Les soupçons sont ceux de la Direction : la variable est volontairement beaucoup plus dure, et on ne peut gagner qu'au-dessus de 70.

**Le principe.** Berlin veut, pour le 1er septembre, la région du sud tenue : le gisement au volume fixé, les duchés de l'est liés par traité, la route du col sûre. La conquête d'Argoos, c'est pour plus tard. Vahl veut y arriver par des traités.

**Le commissaire** est l'un des quatre commissaires de la Direktorin, laissé à Trières. C'est un radical : il réagit avec mépris à chaque action (« Des armes. À ces sous-hommes barbares ? »). Il n'intervient jamais. Il suit ses ordres : il note chaque action, puis son résultat, dans son carnet (`ref12.carnet`). À la fin d'août, il relit tout à Adel, qui peut joindre une observation : rien, ses résultats chiffrés (ça aide seulement s'ils sont bons), une contestation (c'est un piège), ou la lettre de Vahl. Il n'y a pas de coalition comme sur la route radicale : sans la terreur des radicaux, les royaumes médiévaux se divisent au lieu de s'unir.

**L'état** (`drapeaux.ref12`) :
- `ligue` : ce que valent les promesses de la Colonie ;
- `force` : ce qui se bat vraiment pour elle ;
- `petrole` : ce qui part par le portail ;
- `prix` : les concessions ;
- `sang` : les morts.

Au début du chapitre, les soupçons sont ramenés entre 40 et 55. À 100, le commissaire fait arrêter Adel : c'est un échec.

**Déroulé.**
1. La directive de Berlin : le mot choisi pour la Ligue, puis le chiffre de pétrole promis.
2. Reyon se soulève contre la double taxe de guerre de Ferrand. Adel peut :
   - donner 200 fusils comptés chaque soir, avec des instructeurs ;
   - donner 500 fusils sans contrôle. C'est un piège : Ferrand en rachète plus de cent et en renvoie un à Vahl avec son numéro de série.
   - envoyer Alexandra négocier. Ça ne marche que si Adel a la lucidité de menacer Ferrand avec l'huile et si le commerce avec Germie a été ouvert au chapitre XI (`voisins11`). Sinon, Ferrand s'éclaire à l'huile de baleine de Romen.
   - refuser.
3. Le Légat Severan, de Romen : la parole d'Adel (la Sarre contre les clous de Ferrand), le renvoi vers Trières, ou le bluff des dix mille hommes. Le bluff est un piège : Romen a compté la colonne de la Direktorin.
4. La Diète de Vermillon et le coup de Sorel. Retirer la garde comme il le demande est un piège. Le piège tendu par Licht demande de la lucidité. Les promesses possibles :
   - le marché, qui n'est tenu que s'il y a du pétrole ;
   - la protection, qui n'est tenue que s'il y a de la force ;
   - la Ligue d'Alexandra, avec sa propre levée.
5. Juin, devant Reyon : intervenir sous la bannière de la Ligue (il faut de la force, sinon Licht meurt), ne pas bouger, ou demander à Berlin, qui répond trop tard.
6. Le rapport : le commissaire relit son carnet, et Adel joint une observation, ou rien.
7. Le 1er septembre, trois issues :
   - **Victoire** : Ligue ≥ 7, force ≥ 2, pétrole ≥ 2, pas de coup de Sorel. Les soupçons sont forcés à 72 au moins, et Adel est convoquée seule au portail en octobre.
   - **Résultat partiel** : la cour martiale se réunira en avril.
   - **Effondrement** : échec, Vahl et Adel sont fusillés.

## Chapitres XIII à XV et épilogue : la guerre de défense (route réformatrice, v15.9)

Consigne de Keogo : une route à part, plus difficile, qui met le pilote en avant. Adel ne devient pas gouverneure et Alexandra ne devient pas reine. Une guerre vient quand même, mais c'est une guerre pour défendre la Colonie, pas pour conquérir le continent. La Direktorin n'est pas là, et la Colonie tourne beaucoup moins bien sans elle. Il y a deux fins : un échec, où l'on devine que la Direktorin arrive pour purger et réparer, ou une réussite partielle suivie des réformes des réformateurs.

**Pourquoi la Direktorin n'est pas là.** Berlin la garde pendant l'hiver. Vahl a fait passer par le portail d'octobre le convoi le plus lourd de l'histoire de la Colonie : 212 tonnes, avec des livres, des tracteurs, et un avion au lieu d'une compagnie de chars. Le capitaine Rehberg tient le registre de la tour. Il avait noté que le portail s'ouvre plus tôt quand on y fait passer moins de choses, et donc plus tard quand on en fait passer plus. Le 9 avril, le miroir reste éteint. Il ne s'ouvre que le 19 juillet.

**Pourquoi la Colonie fonctionne moins bien.**
- Les décisions se prennent en comité.
- Des soldats désertent : 32 hommes veulent rentrer.
- Les radicaux libérés se mutinent au dépôt nord.
- Vahl est blessé et commande depuis un lit.
- La jauge Colonie est cachée et figée (`drapeaux.colonieCachee`). Ce qui compte se trouve dans `drapeaux.rf` :
  - `def` : ce qui tient vraiment ;
  - `ligue` : la Ligue de l'Est et la levée d'Alexandra ;
  - `moral` : le moral des soldats allemands ;
  - `vols` : les sorties du 109, 14 au départ, l'essence d'aviation ne se fabrique pas ici ;
  - `mun` : les semaines de munitions ;
  - `ennemi` : la coalition.
- La coalition grossit d'elle-même : +3 quand elle entre en Argoos (chapitre XIV), +5 quand les légions de Marcian sont devant Trières (chapitre XV).

**Brauer, le pilote, est au centre de la route.**
- Il arrive avec le convoi d'octobre. C'est Vahl qui l'a choisi, à la place des chars.
- Ses observations passent par son carnet de vol, en chiffres : il compte les tentes, les fours et les chevaux. Une copie va à Vermillon, une autre à Trières.
- Il fait un tonneau au-dessus du château pour les dix-sept ans d'Alexandra, et joue du Schubert à Noël.
- Il est abattu le 3 mai. On peut aller le chercher avec des bœufs et l'aide d'une fermière. Alexandra peut envoyer ses cavaliers. Ou on le laisse, et il finit prisonnier de Ferrand, dans une cage.
- Son dernier vol, la nuit du 16 juin, consiste à lâcher des bombes sur la cible ou à survoler la ville. Il peut en mourir.
- L'épilogue finit sur lui : au lac de la Sorne, l'avion de Brauer passe au-dessus d'Adel et d'Alexandra. S'il est mort, c'est un avion de bois, que le fils du meunier fait voler.

**Les chapitres.**
- **XIII, La Saison morte (actes 58 à 63)** :
  - le convoi d'octobre et la lettre de la Direktorin ;
  - la base du 109, et le sort des 312 radicaux détenus ;
  - le premier vol ;
  - le Légat Romen offre une couronne à Alexandra, et elle refuse si elle te fait confiance ;
  - Noël ;
  - l'ultimatum de Castel-Aure : partir avant le 1er mars.
- **XIV, Le Portail éteint (actes 65 à 71)** :
  - le plan de Kessler ;
  - le gué de la Sorne avec la Ligue ;
  - la garnison qui veut partir ;
  - le 9 avril, le portail ne s'ouvre pas. Vahl dit à la radio que c'est sa faute, et Adel choisit de dire la vérité aux hommes ou de mentir ;
  - le siège du gisement, avec les puits minés ou défendus. Licht sort son char ;
  - Brauer est abattu ;
  - l'appel de Vahl.
- **XV, Les Murs de Trières (actes 73 à 79)** :
  - la colonne de secours, et la route par le canal, les collines ou les bergers ;
  - la cible de la nuit du 16 juin : la mine de Romen, Marcian, ou le camp de Ferrand, où Brauer est en cage ;
  - le flanc gauche, avec un choix minuté ;
  - juillet ;
  - le portail.

**Le compte.** `score = def + moral + ligue/2 − ennemi + bonus`, plus le modificateur de la cible et des munitions. Le seuil est 7.
- Licht meurt sous `SEUIL − 3`.
- Si Brauer a lâché ses bombes, il meurt sous `SEUIL − 1`.
- Au chapitre XIV, le gisement tient si le score de siège atteint 5.
- Sur 500 parties au hasard :
  - environ 57 % de réussites partielles ;
  - le gisement tient deux fois sur trois ;
  - Licht meurt dans une partie sur quatre ;
  - Brauer meurt dans 3 % des parties.

**Les deux fins.**
- **Réussite partielle** :
  - le traité de Trières : le col, la Ligue, ou l'huile ;
  - une commission de Berlin ;
  - deux réformes à choisir parmi les auxiliaires, les écoles, les terres, le conseil et l'amnistie ;
  - l'avenir d'Adel : le sud, l'inspection des écoles (elle rend l'uniforme et n'apparaît plus en portrait), ou Hambourg ;
  - l'épilogue « À l'essai » : la Direktorin passe trois jours en octobre et laisse une lettre. La dernière phrase de l'épilogue : « Elle a dit : dans un an. Ça fait un an. Elle n'est pas revenue. »
- **Échec** :
  - la mine saute et la ville basse tombe ;
  - le 19 juillet, le portail s'ouvre sur des chars, et une silhouette en casquette demande : « Qui commande ici ? » On ne la nomme pas ;
  - Vahl est fusillé le 21 juillet, assis sur une chaise ;
  - le dernier tableau : on frappe à cinq heures du matin, et Adel met sa casquette.
  - le bilan finit par : « La Colonie est sauvée. Ce n'est pas vous qui l'avez sauvée. »

**Parallèles avec la route radicale.**
- Romen offre une couronne à Alexandra, qui la refuse.
- Le père retrouve Adel au portail.
- Le carnet du commissaire.
- La coalition se forme ici parce que la Colonie est faible, et non parce qu'elle terrorise.

**Le reste.**
- Neuf décors animés neufs :
  - `pre-vermillon`, `ciel-vol`, `portail-eteint`, `vermillon-siege`, `champ-avion` ;
  - `trieres-siege`, `portail-purge`, `trieres-paix`, `lac-avion`.
- Le carnet :
  - une fiche Brauer ;
  - Vahl, Licht et Brauer au mémorial ;
  - les pertes de la guerre de défense ;
  - quatre entrées de lexique réservées à la route réformatrice ;
  - les entrées radicales des chapitres XIV et XV masquées.
- La chronologie et la carte suivent la route.
- Les nouveaux lieux ont leur musique et leur ambiance sonore.

## Chapitre XIII (actes 58 à 65) : Le Triomphe (route radicale)

Demande de Keogo : un chapitre en deux grandes phases. D'abord les célébrations et la nouvelle Colonie, avec une Direktorin très dure. Ensuite la modernisation du royaume d'Alexandra. Alexandra porte une couronne si elle est reine (tenue `reine`, variante 3 du portrait), sinon sa tenue de guerre de duchesse.

**Les jauges.** Colonie reste figée à 100, comme au chapitre XII. L'opinion de la Direktorin est comptée à part, dans `drapeaux.c13.eva`. La deuxième phase se joue sur quatre compteurs de `drapeaux.c13` :
- `attrait` : ce que le royaume donne envie aux voisins ;
- `ordre` : la tenue du pays et de ses barons ;
- `prod` : la route, le pont, le toluène, le salpêtre ;
- `fuite` : ce que Romen apprend.

Le cas du duché (sans Vermhen) est traité partout : « le royaume » ou « le duché », « Majesté » ou « Votre Grâce ».

**Phase 1 : le Triomphe.**
1. Le 14 juin, la radio annonce la fin de la poche de Trières. La Direktorin veut voir Alexandra. Adel la prépare :
   - à dire la vérité ;
   - à réciter des chiffres, ce qui est un piège ;
   - ou pas du tout.
2. La route de Trières. Marcy est rasée, et une colonne de déportés passe, femmes et enfants compris. Jeanne Aubry appelle Alexandra par son nom.
3. Trières en fête : discours radicaux, chant « Ach-en-haus ». Le major Brandt (le comptable du parc des blindés, chapitre IX) raconte la bataille :
   - la brèche du puits sept, les 4 000 mines, les 26 000 hommes enfermés dans la ville basse ;
   - les tireurs sur le château d'eau, les lance-flammes, douze secondes par soupirail ;
   - les seize chars sur le camp de Plaine-Haute, puis Calden, Ostrelle et Valdris ;
   - cinq semaines de poche et 8 700 redditions.

   La cave du puits sept est optionnelle.
4. Le défilé du 21 juin. Les trophées :
   - le roi de Calden part pour Berlin ;
   - le prince de Valdris part pour Ferrand ;
   - douze chevaliers partent pour l'empereur de Romen.

   38 collaborateurs sont récompensés. La Direktorin parle quatre phrases et regarde sa montre.
5. **L'examen.** Dans son bureau, la Direktorin félicite Adel, puis glisse un détail. Elle pose une question par trait. Chaque trait donne des points selon sa tranche : 15 et plus = 2, 10 à 14 = 1, 6 à 9 = 0, moins de 6 = −1.
   - Adel peut répondre à la place d'Alexandra (discipline, empathie). Ça ne rapporte rien et déplaît à la Direktorin.
   - La préparation peut ajouter ou retirer un point.
   - En dessous de 2 points, la Direktorin abat Alexandra, puis Adel si elle réplique : c'est un échec.
   - Avec 5 points ou plus, la famille reçoit une lettre.
6. La carrière de Hohlstein (6 410 détenus, 14 morts par jour), « dur exprès ». La récompense de Berthe, de Calden. L'évasion de trois garçons d'Ostrelle :
   - le règlement ;
   - 600 prisonniers donnés au royaume ;
   - ou la décision d'Alexandra, selon ses traits.

   Dans la voiture, « J'ai fait pire, au Reich ».
7. La poudrerie : 11 millions de cartouches tirées, plus de stock. Elle peut aller à Trières, à Vermillon (refusée si la Direktorin n'est pas convaincue) ou être partagée. Le ballon d'observation :
   - monter avec Alexandra : la vue sur la terre brûlée, puis « Elle aurait tiré ? » ;
   - ou rester avec la Direktorin : la lettre du père, l'école d'officiers pour Licht, le renseignement sur Brécy, la montre à la photo de cheveux blancs.
8. Les ordres sur le capot :
   - « Je prépare la prochaine guerre. Lisez un livre d'histoire. » ;
   - faire de Vermhen une vitrine contre la future coalition de Romen ;
   - « J'aimerais en finir vite avec ce continent ».

**Phase 2 : le royaume.**
1. Le conseil de juillet :
   - l'argent du trésor dépend de la paix du chapitre XII ;
   - les 2 300 réfugiés d'Ostrelle : livrés à Hohlstein, installés, ou mis sur la route ;
   - les seigneurs fidèles : baillis payés, terres et titres, ou rien, ce qui est un piège.
2. Le pont du moulin. La main-d'œuvre et l'événement qui suit :
   - les prisonniers, puis le typhus ;
   - les ouvriers payés, puis 300 terrassiers de Germie et la protestation de Ferrand ;
   - la corvée, puis la révolte des Fosses (Alexandra seule ne réussit qu'avec de l'empathie).
3. L'atelier de toluène, dont la garde par des prisonniers est un piège (explosion, 9 morts), ou le quota de salpêtre. L'école du château : pages, envoi à Trières, ou concours ouvert aux filles.
4. Le Légat Severan, le 4 septembre. Adel peut :
   - tout lui montrer ;
   - le faire surveiller (Brécy est pris si on le savait déjà, ou si la lucidité est de 15 ou plus) ;
   - le renvoyer ;
   - lui vendre de l'huile.
5. La foire de la Saint-Michel :
   - Brécy est arrêté ou s'enfuit. S'il est pris : livré à Trières, jugé à la foire, ou retourné. Le retourner est un piège si le sac a été repris à l'ambassade.
   - L'affluence dépend de l'attrait.
   - Si l'ordre est à 0 ou moins, un homme tente de tuer Alexandra.
6. Le verdict à la radio, sur T = attrait + ordre + prod + eva − fuite :
   - 12 et plus : **vitrine** ;
   - 6 à 11 : **correct** ;
   - moins de 6 : **fragile** (`drapeaux.fin13`).

   L'empereur de Romen reçoit à dîner l'héritier de Calden, les princes de Valdris et l'envoyé de Ferrand.

**Inventions (à valider par Keogo).** Ce chapitre ajoute :
- des lieux : Calden, Ostrelle, Valdris (royaumes de la coalition), Marcy, la carrière de Hohlstein, le camp de Plaine-Haute, Les Fosses ;
- des personnages : Berthe, le sire de Brécy, Jeanne Aubry, le commandant du camp, l'observatrice du ballon, le contremaître ;
- des faits : les chiffres de Brandt, le toluène tiré du pétrole de Vermillon, les 38 collaborateurs.

## Chapitre XIV (actes 66 à 72) : La Frontière (route radicale)

Demande de Keogo (sujets adoptés) : la levée pour la prochaine guerre, le col de la frontière, l'offre de Romen à Alexandra, le canal de Brécy, les vassaux de Romen. Plus d'échanges avec les gens du duché, au sens social. Les avis des personnages vivants sur ce que sont devenus le continent, le pays et Alexandra, sans forcer. La nostalgie d'Alexandra avec sa tutrice. L'avancement du royaume. Pas d'incident en mars : le chapitre finit à plat. Licht ne vient pas à Argoos comme officier.

De novembre à mars. Alexandra a 17 ans en janvier (âge 16 jusqu'à `c14r_diner`, 17 ensuite). La jauge Colonie reste figée à 100. Trois compteurs dans `drapeaux.c14` :
- `eva` (repris de `c13.eva`) ;
- `pays` (+2 vitrine, 0 correct, −2 fragile au départ) ;
- `romen` (+1 si `c13.fuite > 2`).

**Les scènes.**
1. `c14r_radio`, 3 novembre. La Direktorin demande 500 hommes, 800 si Vermhen, +300 si Reyon est tenu, pour le 1er décembre. Réponses : obéir, en deux fois (si `eva ≥ 3`), ou contre 150 fusils.
2. `c14r_conseil`. Le capitaine, le trésorier, Karl et le vieux Duc donnent leur avis. Choix du mode : volontaires, tirage au sort, ou les suspects d'abord.
3. `c14r_depart`, 24 novembre. Les familles à la grille. Clovis, quinze ans, veut partir.
4. La tournée de décembre :
   - la route ;
   - le bailli de Malbec et la vache de Marthe Viel (le meilleur catel) ;
   - l'école ;
   - l'auberge, avec les avis du marchand et du vieillard, et le budget de l'hiver : greniers, dispensaire ou route ;
   - le dîner avec la duchesse mère sur le mariage, puis la cuisine avec la nourrice.
5. `c14r_col`, janvier. Une tour de Romen à trois kilomètres en deçà de la borne. Severan. Quatre réponses : ultimatum, échange contre le péage du sel, commission d'arpenteurs, ou mensonge dans le rapport.
6. `c14r_anniversaire`, 23 janvier. Les cadeaux, le cahier bleu de ses neuf ans, la leçon de géographie au tableau, les souvenirs. La lettre de l'empereur arrive par le canal du sel. Alexandra la montre si sa confiance est d'au moins 50 (jauge Alexandra, +8 si elle appelle Adel par son nom, +5 pour le ballon sans mensonge, −3 si Adel a soufflé le jugement de la vache). Sinon, la nourrice en parle, et Adel peut demander, forcer le tiroir ou prévenir Trières. Destin de la lettre : la Direktorin, brûlée, réponse en latin, ou ignorée.
7. `c14r_canal`, février. La suite de Brécy selon `c13.brecySort` :
   - retourné : piège ou canal pour Alexandra seule ;
   - jugé : la veuve, et le partage des terres ;
   - livré : il meurt le 19 janvier, et Varonne et Cuzac sont dénoncés ;
   - enfui : le conseil « Vermhen libre » à Romen.
8. `c14r_nord` et `c14r_aumont`, 24 et 25 février. 640 réfugiés des duchés vassaux de Romen fuient la dîme de guerre. Le secrétaire du duc d'Aumont demande une promesse.
9. `c14r_degel`, `c14r_remparts` et `c14r_radio_fin`, mars. Les lettres de la levée, la deuxième moitié qui part le 15 (si en deux fois), Karl et le capitaine sur le chemin de ronde, le bilan de l'hiver, Alexandra et le cahier bleu. Verdict : T = eva + pays − romen, −4 si la Direktorin lisait le canal (`evaSait`) et n'a pas eu la lettre. `fin14` vaut `solide` (≥ 6), `tendu` (1 à 5) ou `fissure` (≤ 0). Le mensonge au col baisse le verdict d'un cran.

**Décors nouveaux.** `col-hiver` (la frontière de Romen sous la neige, avec la tour de rondins) et `remparts-degel` (le chemin de ronde en mars), tous deux animés.

**Inventions à valider :**
- la Haute-Marche (principauté du col annexée il y a quatre ans) ;
- Morvaux / Morwald ;
- l'empereur Aurèle et son petit-fils Marcian ;
- les duchés d'Aumont, de Lisle et de Courtenay ;
- les barons de Varonne et de Cuzac ;
- le seigneur de Fresnes ;
- Marthe Viel ;
- le chien Bismarck du lieutenant du col.

## Chapitre XV (actes 73 à 84) : Le Nouveau Monde (route radicale)

Demande de Keogo : le dernier chapitre radical, très long. La conquête complète du continent : les Targaiens, puis la Germie, puis Romen. Effectifs de départ : 200 000 Romen, 60 000 Targaiens, 35 000 Germie et 150 000 coalisés, contre 22 000 coloniaux, 10 000 Vermhen et 30 000 collaborateurs (le nombre monte avec les victoires). Les ordres de la Direktorin : soldats professionnels seulement, agents de la Colonie sur les terres, familles en otage, récompenses dans le nouveau monde. Les ruses de la coalition :
- arquebuses improvisées ;
- charges explosives ;
- guérilla ;
- téléphériques hydrauliques ;
- faux uniformes coloniaux ;
- cavalerie explosive ;
- terre brûlée ;
- peste volontaire ;
- aqueducs détruits.

Le chapitre comprend aussi un Bf 109, l'artillerie dans les villes et des traîtres des deux côtés. Les masques à gaz sont portés par tous pendant la période de peste, Alexandra comprise. La lettre du père arrive : le soleil revient sur Hambourg. Les répliques exactes de la Direktorin sont reprises. La fin : Adel Gouverneure ou Karl Strategger, puis la Direktorin repart.

D'avril à décembre. Alexandra a 17 ans tout le chapitre. Adel est promue Hauptmann à la convocation. La jauge Colonie reste figée à 100. Les compteurs sont dans `drapeaux.c15` (`LC.c15.K`) :
- `merite`, le compteur de fin (`SEUIL = 17`). La simulation donne environ 45 % de fins « Gouverneure » sur des parties au hasard. Le mérite monte avec l'efficacité froide et la loyauté envers la ligne de la Direktorin (otages, mortiers, rapporter Severan, raser le village). Il baisse avec les ménagements coûteux ou les retards ;
- `renom`, la réputation d'Alexandra au commandement. Ses traits (discipline, lucidité, empathie) ouvrent ou ferment des options et décident des pertes ;
- `collabos`, l'armée d'Alexandra. Elle part de 30 000, monte avec les ralliements (+2 500 au Loup, +6 000 aux Targaiens, +11 000 aux Bornes…) et baisse avec chaque mort des troupes d'Argoos (`perteA` retire aussi de l'effectif) ;
- `pertes` (coloniaux, environ 500 en fin de chapitre) et `pertesA` (auxiliaires) ;
- `morts`, la liste du mémorial du carnet. Elle peut compter le capitaine ou Fournier, le lieutenant du col, Ludovic ou un caporal, Heyn, Ferrand, Severan, etc. Les clés sont propres au chapitre (`capitaineMort15`, `ludovicMort15`) pour ne pas réécrire les morts antérieures.

**Les scènes.**
1. `c15_debut`, `c15r_convocation`, `c15r_bureau`, `c15r_retour`. Le conseil de guerre à Trières. La Direktorin dirige la stratégie, et l'ordre de conquête est fixé. Adel est nommée Hauptmann et commande le groupement Sud. Alexandra prend les collaborateurs qui ne sont pas affectés à la Colonie.
2. `c15r_foyers`, `c15r_clovis`, `c15r_pont`, `c15r_armee`. Le registre des foyers (les otages), Clovis, le pont, la revue de l'armée du nord.
3. `c15r_plateau`, `c15r_cavaliers`, `c15r_soir_loup`. Le plateau en terre brûlée (bergers : otages, paye ou camions). L'embuscade des cavaliers aux pots à feu, avec un choix minuté. Le capitaine meurt s'il était encore en vie, sinon le sergent Fournier. Alexandra est blessée à la joue (onze points).
4. `c15r_avion`, `c15r_kampfgruppe`, `c15r_neve` ou `c15r_murs`, `c15r_apres_loup`. Le 109 arrive. Le défilé du Loup est pris par les chars, par le névé avec Alexandra, ou par les Hilfswillige. L'épée est donnée ou reprise.
5. `c15r_hauttarg`, `c15r_peste`, `c15r_peste2`, `c15r_reddition`, `c15r_carte_targ`. Haut-Targ sous l'artillerie, la peste volontaire, puis les masques (pour les auxiliaires, en réserve, ou partagés). La reddition de l'empereur targaien et le registre des villages.
6. `c15r_ete`, `c15r_pamphlet`, `c15r_lettre_pere`, `c15r_ralliements`. Vermillon en été (l'école devient hôpital). La gravure de « la chienne de la Colonie ». La lettre du père. Les ralliements (Aumont, Brécy, Severan).
7. `c15r_germie`, `c15r_etang`, `c15r_faux_gris`, `c15r_heyn`. La guérilla en forêt. Les faux Gris massacrent 340 Ostrellois. La nuit des faux uniformes, avec un choix minuté. L'or du Zahlmeister Heyn.
8. `c15r_valcourt`, `c15r_moreuil`, `c15r_arche` (ou `c15r_siege_long`), `c15r_rues`, `c15r_ferrand`. Le porteur d'eau, la herse, les arquebuses dans les rues, le sort du roi Ferrand.
9. `c15r_conseil_romen`, `c15r_telepherique`, `c15r_marche_brulee`. La désinformation par Moreuil. Le téléphérique du col et le chien Bismarck. Le village à raser.
10. `c15r_veille_bornes`, `c15r_bornes`, `c15r_bornes_eva` ou `c15r_bornes_alex`, `c15r_bornes_fin`. La plaine des Bornes : chars, cataphractes, le char de Licht miné. Adel choisit de rejoindre la Direktorin ou Alexandra. Aumont fait défection s'il a été rallié.
11. `c15r_ville_blanche`, `c15r_severan`, `c15r_assaut`, `c15r_palais`. Les aqueducs de Romen, le légat Severan, l'assaut (la Direktorin marche sous le feu ; l'option « Seule » mène à un échec), le palais, Aurèle et Marcian.
12. `c15r_nouveau_monde`, `c15r_terres`, `c15r_nomination`, `c15r_alexandra_fin`, `c15r_portail`. Le discours du 11 novembre, le partage des terres, les répliques de la Direktorin. La nomination : Adel Gouverneure si `merite ≥ 17`, sinon Karl. Le premier convoi de colons arrive le 2 décembre, puis la Direktorin repart. Le chapitre s'arrête là.

**Décors nouveaux (animés).** `plateau-targaien`, `defile-loup`, `piste-avion`, `haut-targ`, `camp-peste`, `foret-germie`, `valcourt`, `telepherique`, `marche-brulee`, `plaine-bataille`, `poste-commandement`, `ville-blanche`, `palais-romen`. Ils viennent avec un bruitage d'avion et de nouveaux sons de lieu.

**Masques à gaz.** L'option de scène `masque` (booléen ou fonction) pose `LC.masqueScene`. Les portraits masquables (Alexandra, la Direktorin, Karl, Licht…) et Adel en tenue coloniale sont alors dessinés avec un masque.

**Carte et carnet.** À partir du chapitre XV sur la route radicale :
- la carte passe le Targaien, la Germie, Romen et ses vassaux à la Colonie. Une part revient au domaine d'Alexandra selon les terres reçues. Valcourt et les Bornes sont marqués ;
- le carnet ajoute le mémorial des morts du chapitre, un lexique (Zahlmeister, Meldebeutel, le 109, le registre des foyers…) et le gouverneur.

**Inventions à valider :**
- Dorsch ;
- Gautier Mercœur ;
- le sergent Fournier ;
- le Leutnant Brauer, pilote du 109 ;
- le Zahlmeister Heyn ;
- Gaspard de Moreuil ;
- le comte de Lys ;
- le régent d'Ostrelle ;
- le margrave de Haute-Valdris ;
- l'empereur Aurèle et Marcian (repris du XIV) ;
- les lieux : Haut-Targ, le défilé du Loup, Valcourt, la plaine des Bornes, Saint-Rémi-des-Bornes, Castel-Aure, la porte d'Ostie ;
- les villages : Varlon, Pierrelaine, Hautecombe, Saint-Aulde (le registre reprend aussi Fougerolles et Saint-Aubin, du chapitre IV) ;
- le convoi des Hoffmann, le 2 décembre.

**Relecture de cohérence (v15.1).**
- **Dates et comptes :**
  - Haut-Targ : 19 jours d'obus, du 8 au 27 juin ;
  - Valcourt : 18 jours de siège de plus ;
  - la craie de Licht compte depuis le pré du 9 avril : 376 jours le 20 avril, 540 et 541 aux Bornes.
- **Âges et effectifs :**
  - Clovis a 15 ans en avril ;
  - le fils aîné du régent d'Ostrelle a 22 ans ;
  - Ostrelle : 900 lances, soit 4 500 hommes ;
  - le groupement Sud garde ses huit obusiers à Valcourt.
- **Pertes :**
  - celles des troupes d'Argoos baissent l'effectif de l'armée du nord ;
  - celles des Bornes correspondent au texte (412 Allemands, 6 800 ou 9 600 dans l'armée du nord, 2 000 au centre) ;
  - les doubles comptes de l'embuscade sont retirés.
- **Choix antérieurs respectés :**
  - le registre des Targaiens (`registreTargaien`, chapitre IV) : si Adel ne l'a pas conseillé, Alexandra l'a tenu seule ;
  - les cavaliers targaiens n'apparaissent que s'ils marchent avec l'armée du nord ;
  - le capitaine n'est cité que s'il vit ;
  - Aumont parle de la parole d'Alexandra ou de celle de la Direktorin ;
  - l'épée d'Adel n'est prêtée que si Alexandra a perdu la sienne sur le névé.
- **Détails :**
  - la main blessée d'Alexandra à Valcourt est la droite ;
  - le comte de Lys de la convocation est celui que Moreuil veut dépouiller ;
  - les Hoffmann sont reconnus sans photo ;
  - les cabines sont des téléphériques.

**Pilote, texte qui défile, bruitages longs (v15.2).**
- **Le Leutnant Brauer a son portrait** (`pilote`), au lieu d'un officier de la Colonie :
  - casque de vol en cuir brun, avec coutures, écouteurs ronds et jugulaire défaite ;
  - lunettes relevées sur le front ;
  - le haut des pommettes brûlé par le vent ;
  - combinaison couleur sable ouverte sur la chemise bleu-gris ;
  - pattes de col jaunes et insigne de grade des tenues de vol (une aile, une barre) ;
  - laryngophone desserré et cordon de l'écouteur ;
  - variante tête nue, cheveux aplatis, avec la marque du casque sur le front ;
  - il porte le masque à gaz dans les scènes masquées.
- **Le texte trop long défile** :
  - pendant la frappe, la bande glisse ligne par ligne ;
  - une fois le texte écrit, un clic fait d'abord glisser la suite, puis passe à la ligne suivante ;
  - la molette et les flèches haut/bas font défiler à la main ; tout en haut, la molette ouvre l'historique comme avant ;
  - un fondu et « suite du texte ▼ » signalent ce qui reste à lire.
- **Les bruitages durent le temps de ce qu'ils racontent** :
  - le 109 s'entend venir, passe avec l'effet Doppler, vire et s'éloigne (13 s) ;
  - `avion:pique` : il pique, tire avec ses deux mitrailleuses de capot, revient et repasse (16 s) ;
  - `avion:bombe` : il lâche sa bombe au passage ; l'explosion, puis l'éboulement (14 s) ;
  - `avion:loin` : un bourdonnement lointain (9 s) ;
  - plus longs aussi : les chevaux au galop (5 s), les moteurs (6 s), les tirs lointains (7 s), le feu qui prend (5 s), l'alarme, le tonnerre, les pas ;
  - l'explosion et l'obus ont un écho et des retombées ;
  - « on entend le moteur » ne joue plus un bruit de camion quand c'est l'avion qui arrive.

**Décors du chapitre XV en guerre totale (v15.3).** Les treize décors animés du chapitre XV radical ont été redessinés, plus denses, en gardant la taille de 256 × 80 px.
- **Des aides partagées** en tête du bloc :
  - fixes : bancs de fumée, panaches, cratères (certains pleins d'eau), barbelés, soldats debout et tombés, chevaux et cavaliers, camions, souches, caisses ;
  - animées : explosions avec débris, obus qui tombent par cycles, éclairs d'artillerie à l'horizon, flammes, fumée lourde poussée par le vent, nappes de gaz, traçantes, coups de canon, flèches, colonnes en marche, escadrilles, fusées éclairantes.
- **Les lueurs d'incendie** sont des taches ovales qui s'éteignent vers les bords, jamais des rectangles.
- **Les feux sont fixés dans le décor** (`g.anims.feux`), pour que flammes et fumée partent toujours des mêmes maisons.
- **Repères visuels :**
  - le névé du défilé suit la falaise, avec la trace des bêtes ;
  - Haut-Targ est une citadelle crevée sur son rocher, avec des sapes en zigzag ;
  - au palais de Romen, la cinquième colonne est tombée en tambours devant son moignon.
- **Coût :** au plus environ 3 500 `fillRect` par image (Ville Blanche), sans tâche longue à 8 images par seconde.

**Les deux empereurs, zone de lecture plus haute (v15.4).**
- **L'empereur des Targaiens** (`emp-targ`), d'après la reddition de Haut-Targ :
  - quarante ans, visage large et tanné, le nez cassé autrefois ;
  - barbe teinte au henné, longue et carrée, avec un anneau d'argent ; la racine grise se voit le long des joues ;
  - cheveux noirs tirés en arrière, deux tresses aux tempes avec des anneaux d'argent et un fil rouge au bout ;
  - manteau de feutre rouge croisé, bordé de cornes de bélier brodées ;
  - peau de loup sur les épaules, avec le museau sur l'épaule droite ;
  - le bras gauche en écharpe, dans un lin sale taché de sang sec ; deux bagues à la main qui dépasse.
- **L'empereur Aurèle** (`aurele`), grand-père de Marcian :
  - plus de soixante-dix ans, maigre, rasé, la peau pâle de quelqu'un qui ne sort pas ;
  - nez busqué, yeux pâles cernés, plis amers aux coins de la bouche, bajoues, taches de vieillesse ;
  - cheveux blancs rares, peignés en frange courte ;
  - couronne de laurier d'or aux feuilles par paires, nouée sur le front ;
  - toge blanche à large bande pourpre filetée d'or, agrafée sur l'épaule par le soleil de Romen ; tunique rouge laque dessous.
- **La bande de texte descend** :
  - écran normal : 181 px au lieu de 165 ;
  - écran compact : 168 px au lieu de 150.
- **La bande des choix est plus serrée** (marges et interlignes réduits). Elle garde la même place utile.

**Marcian, et la raison du masque pendant la conquête de Romen (v15.5).**
- **Le général Marcian** (`marcian`) a son portrait, au lieu d'un chevalier de Romen :
  - trente-deux ans, un visage jeune que six mois de campagne ont creusé ;
  - cuirasse de fer cabossée, râpée, sans or ni plumet ; le soleil de Romen gravé dessus est à moitié effacé ;
  - lanières de cuir noircies par la sueur, écharpe de commandement délavée ;
  - cheveux noirs coupés court au couteau, quatre jours de barbe, une entaille fraîche à la tempe ;
  - de la poussière de plâtre prise dans la sueur, sur la joue : il sort de la brèche.
- **Le masque a une raison qui se voit** dans les actes 81 et 83, au lieu d'être un décor hérité de Haut-Targ :
  - au conseil de la frontière, Brenner explique que la peste pulmonaire de juin a suivi les réfugiés jusque dans la Marche, et que l'armée avance dedans ;
  - les chiffres sont donnés : du sulfonamide pour 160 hommes, 410 masques en réserve, des filtres de quatre mois donnés pour cent heures ;
  - sur la route, les réfugiés morts dans les fossés qu'on n'enterre pas, les puits comblés, la section qui boit à un ruisseau et perd onze hommes sur vingt-deux ;
  - devant Romen, Brenner compte entre 800 et 1 200 morts par jour dans la ville, puis les charrettes qui n'atteignent plus les carrières ;
  - le 6 octobre, Romen fait sortir trois ou quatre cents malades par une poterne et referme derrière eux.

**Portraits dans le carnet (v15.12).** Chaque fiche du carnet porte le portrait que la scène montrerait au même moment : même entrée de `LC.DISTRIBUTION`, même variante (l'âge et la tenue d'Alexandra, Clovis enfant ou adolescent…). Les morts sont en gris. Le père et la mère d'Adel, qui n'ont pas de portrait, ont une silhouette. Les personnages sans portrait propre (Fiedler, Kessler, Haller, Brenner, Brandt, Haas, Anselme…) ont celui qu'on voit en scène. Code : `portrait` dans les fiches de `js/carnet-textes.js`, `LC.portraitCarnet`.

**Décors réformateurs, lettre finale, écran titre (v15.11).**
- Les neuf décors de la route réformatrice reçoivent une couche de plus (fonction `enrichir` dans `js/decors.js`), sans toucher à leur dessin de base :
  - le pré : le bourg et son clocher sous le château, les vaches, les meules, le camion des fûts, le pilote, le T de la piste, un chien ;
  - le vol : la chaîne du nord, le soleil, des villages et des bois dans le paysage qui défile, des villages qui brûlent, l'ombre de l'avion ;
  - le portail éteint : l'échafaudage contre le miroir, les câbles, les feux de Romen sur les collines, la table de Rehberg ;
  - Vermillon assiégé : six tours de forage (comme les six puits), le bourg et une maison qui brûle, les sacs et les barbelés de la Colonie, les bombardes et les chevaux de Germie ;
  - le champ de Malbec : peupliers, haie, meules, puits, la fermière à sa porte, les feux de Germie et une patrouille à torches ;
  - Trières assiégée : la citadelle, les clochers, le glacis (une bande noire en moins), les camions de la colonne, des cavaliers de Romen ;
  - la purge : ruines qui fument, fusils plantés sur les tombes, le fanion de la voiture ;
  - Trières en paix : arbres d'automne, marché devant l'école, guirlande, réverbères, cheval de la charrette ;
  - le lac : le village de l'autre rive et son moulin, roseaux, fleurs, le cheval d'Alexandra, le pêcheur, des canards.
- Fin « réussite partielle » : au soir de la scène du lac, une lettre de la Direktorin arrive par le portail du 2 juin. Elle fait les comptes (morts, ce qu'on a cédé à Romen, pas un arpent gagné) et conclut : « J'espère que ces réformes en valaient vraiment le coup. Je ne pense pas. »
- Écran titre : les quatre routes principales (médiévale, indépendance, Colonie réformatrice, Colonie radicale, « la préférée de l'auteur ») et « des dizaines de déviations ». Le crédit annonce les chapitres I à XV et les épilogues.

**Relecture de cohérence de la route réformatrice (v15.10).** Faits fixés :
- la garnison de Vermillon : 15 hommes à la fin du chapitre XII ; Vahl en envoie 120 au sud en novembre, avec le Feldwebel Haas (d'où les 140 de Noël) ;
- le gisement a six puits (chapitre XII) ; les puits un à trois sautent dans le cas « brûlé » ;
- Valdris n'est plus une principauté depuis le chapitre IV : c'est son prince en exil qui signe l'ultimatum ;
- Calden ne s'est jamais battu contre la Colonie sur cette route : il veut la Haute-Marche, qui était à son cousin ;
- le portail ne s'ouvre ni en décembre ni le 9 avril ; Berlin ne reçoit rien entre le convoi d'octobre et le 19 juillet (courrier de neuf mois) ; la lettre de la Direktorin ne peut donc pas connaître l'issue du siège ;
- Kessler situe le dernier passage de la Direktorin en avril (pas en mars) ; dans l'épilogue, « un an à l'essai » compte depuis sa visite d'octobre : la scène du lac, en juin, est à quatre mois de l'échéance ;
- numérotation du carnet de vol de Brauer : vol 6 (anniversaire), 19 (3 mai), 21 (dernier vol) ;
- base « Trières » : Brauer descend au pré de Vermillon fin février ;
- au gué, Ferrand coupe son armée : le connétable prend l'est, Ferrand remonte vers Trières ;
- le char de Licht n'existe plus si Reyon a été perdu au chapitre XII ;
- la mine de Romen ne saute (brèche du rempart est) que si la sortie a visé Ferrand ;
- le major Brandt peut avoir été fusillé au chapitre IX : ses répliques sont conditionnelles ;
- les prisonniers de Romen attendent l'échange du traité ; le monument porte 900 noms plus les pertes du siège.

**La route réformatrice jusqu'au bout (v15.9).** Les chapitres XIII à XV et l'épilogue de la route réformatrice, décrits plus haut dans « Chapitres XIII à XV et épilogue : la guerre de défense ». Le chapitre XII réformateur mène maintenant à `c13f_debut` au lieu de finir le jeu.

**Ludovic est un homme du pays (v15.8).** C'est un conscrit de Valdris, une principauté rasée, devenu l'ordonnance de Karl : un collabo. Sa femme et ses enfants sont gardés dans un camp de relogement de la Colonie « tant qu'il sert fidèlement » (chapitre IV). Ce qui le contredisait est corrigé :
- chapitre VIII : son fils n'est plus « à Brême », il est au camp ;
- chapitre XIV : sa femme apprend ce que disent les journaux d'Allemagne par la gazette qu'on lit au camp ;
- chapitre XII et carnet : il meurt à trente et un ans, et non vingt-deux, puisqu'il avait un fils de sept ans au chapitre IV ;
- épilogue : s'il vit, sa famille sort du camp en décembre. Il reçoit vingt hectares, la moitié de la part d'un soldat allemand ; ses voisins le saluent et ne l'invitent pas. S'il est mort, Adel rapporte la photographie à sa veuve, qui touche une demi-pension.

**Relecture de l'épilogue, et le dessin des retrouvailles (v15.7).**
- **Cohérence avec les chapitres précédents** :
  - Fräulein Haller est une femme. Elle enseigne aux enfants du bourg et à ceux des officiers de la garnison, puisqu'il n'y a pas de colons à Vermhen ;
  - Alexandra a eu dix-sept ans le 23 janvier : elle en a dix-huit aux noces, et vingt et un au dernier tableau ;
  - Licht porte l'uniforme gris de la Colonie, pas un uniforme noir. La danse de la Saint-Jean vient du livre de Vahl, décrite dans une lettre en sept étapes ;
  - Ludovic est un homme du pays, un collabo de Valdris conscrit comme aide de Karl (chapitre IV). Sa femme et ses enfants sortent du camp de relogement en décembre (v15.8) ;
  - l'article de Vermhen est signé le 12 novembre, le lendemain du partage, et non « la veille du départ » de la Direktorin ;
  - les maisons de colons ne sont plus sur les plateaux, qu'Alexandra peut gouverner ;
  - le petit-fils de Ferrand est roi de Germie. Il a neuf ans au chapitre XV, donc dix ans, puis onze ;
  - Clovis a dix-sept ans, puis dix-huit. L'âge du capitaine n'est plus donné ;
  - la nourrice coud une robe de baptême, et non une robe de mariée.
- **Fins ajoutées** : Licht vivant et pas marié ; le père, qui loue deux pièces à Vermillon et joue aux échecs avec le duc.
- **Adel porte les cheveux au carré et l'uniforme sombre de la Colonie**, comme sur son portrait, dans les retrouvailles et dans le dernier tableau.
- **Les retrouvailles redessinées** :
  - le père est de face, les yeux fermés, la moustache grise, une larme ;
  - Adel et Licht sont de trois quarts dos, la joue contre ses épaules, un bras passé par-dessus ;
  - les mains du père sont posées dans leurs dos ;
  - Adel tient sa casquette, Licht a ses gants de coton ;
  - la canne et le chapeau sont tombés dans l'herbe.

**La joie d'Alexandra, et l'épilogue de la route radicale (v15.6).**
- **Alexandra apprend qu'Adel est Gouverneure** (`c15r_alexandra_fin`). Si la jauge d'Alexandra est à 65 ou plus, elle saute de la voiture, se jette dans ses bras et pleure en riant :
  - pour elle, c'est fini : les pendus à l'aube, les villages rasés, la Direktorin ;
  - elle ose enfin penser à l'après : des écoles, des routes ;
  - elle a confiance.
  En dessous de 65, la scène reste la version réservée d'avant.
- **Après le bilan du chapitre XV**, un bouton « Épilogue » ouvre une suite d'actes (acte 85). Ce sont presque uniquement des tableaux et de la narration, sans Adel à l'écran :
  - **les noces** (`c15e_noces`) : seulement si Licht est vivant et que la romance l'a permis (`romLicht` ≥ 2,5, ou fiancés et ≥ 1,5). Le soir, la danse de la Saint-Jean en sept pas. On parle de la maison Stein-Bergmann, coloniale et médiévale ;
  - **les terres** : les hectares des morts, partagés entre les vainqueurs et les colons. Fermes collectives, maisons familiales en série. Les enfants allemands courent dans le blé ; les enfants du pays travaillent sur le bord, ceux qui n'ont pas eu de place à l'école ;
  - **les routes** : l'autoroute de 410 km, le barrage de la Sorne, l'eau courante et l'électricité, les districts colons servis d'abord ;
  - **la ville** : Trières la nuit, un havre pour les arrivants. Le barrage de contrôle et les papiers de quatre couleurs. Avec Adel, moins de répression, mais la main posée et le bâton pas loin ; avec Karl, les pendaisons du premier lundi ;
  - **Vermhen** : l'exception. Une reine (ou duchesse) sage, une école sur examen, un essor qui rivalise avec l'ancienne Romen ;
  - **le père** : il arrive par le portail en mai et embrasse ses enfants, sans dialogue. Si Licht est mort, il ne retrouve qu'Adel, et la boîte à cigares va dans la chapelle ;
  - **ce que deviennent les autres** : chaque personnage vivant a une fin courte, ouverte ou non, selon l'état du jeu ;
  - **le dernier tableau** : Adel et Alexandra de dos, sur le chemin de ronde de Vermillon, au coucher du soleil :
    - Adel en Gouverneure (col de fourrure, pattes d'épaule dorées) ou en commandante du sud (capote de campagne, sacoche) ;
    - Alexandra reine (cape vermillon, hermine, couronne) ou duchesse (cape verte, galon d'or, couronne fine) ;
    - main dans la main si elle lui fait confiance, un pas d'écart sinon.
- **Moteur.** Une scène peut porter son propre écran de fin : `finTitre`, `bilan`, et `finSuite` pour le libellé du bouton (js/ecran.js). Le bilan du chapitre XV ne dit plus « Fin de la route radicale » ; c'est le bilan de l'épilogue qui le dit.
- **Huit décors animés neufs** : `noces-vermillon`, `fermes-colons`, `autobahn`, `ville-colonie`, `vermhen-essor`, `retrouvailles`, `retrouvailles-seule`, `final-gouverneure` / `final-commandante`.

## Relecture de cohérence des chapitres XI à XIII (v13.1)

Keogo a signalé des incohérences majeures dans les trois derniers chapitres. Décisions de canon prises pendant la relecture (à valider) :
- **Le titre de duchesse.** Si le Duc est vivant, il remet le duché à Alexandra le 6 janvier, jour des Rois, devant quatre barons. C'est raconté au début du chapitre XI, sur les deux routes. Il garde sa chambre et une chaise au conseil. On l'appelle « le vieux Duc ». Sa femme devient « la duchesse mère » : c'est son nom à l'écran à partir du chapitre XI. Les chapitres IX et X disent déjà « la duchesse » pour Alexandra, comme un surnom (le Gouverneur, les marchands de Romen).
- **Saint-Lié** est un village de Germie. Au chapitre XIII, il ne fait partie du pays que si la colonne l'a pris et que la paix l'a laissé : Reyon, Varenne gardée, vallée haute (paix `reyon`, `varenne`, `vallee`, `rachat`). Sinon, le village du duché qui sert à sa place est Malbec, et c'est le chapelain du château qui tient la plume au conseil.
- **Varenne** n'est au pays que si elle est gardée en protectorat (`paix === "varenne"`). Sinon, Alexandra cite les péages du pont, pas la foire de Varenne.
- **Les chiffres du sud** suivent l'inventaire du chapitre XI : deux MG42 (2 000 cartouches par pièce), 32 soldats et 68 pionniers. Si la casemate nord brûle, il ne reste qu'une mitrailleuse au troisième jour. La levée et les chevaliers récités à la Direktorin viennent de ce qu'Alexandra a levé, moins les pertes.
- **Les dates.** Ferrand a pris Reyon il y a deux ans. Au chapitre XIII, le retour de Trières a lieu le 26 juin, et les 600 prisonniers arrivent le 6 juillet.
- **Le pont du moulin** n'a sauté que si les pionniers ont miné le gué. Sinon, la route neuve remplace un vieux pont de bois.
- **Le Légat Severan.** Adel l'a vu une fois, au col de la frontière, au chapitre VIII. Sa visite du printemps au sud n'existe que sur la route réformatrice.
- **Radio Trières**, sur la route radicale, lit un message de la Chancellerie du Reich. Il n'y a plus de Reichskommissar.

## La Direktorin et Berlin (v13.2)

La Direktorin Achenhaus n'obéit pas à Berlin : elle en fait partie. Ce qu'elle veut, Berlin le veut. Elle ne demande pas d'autorisation, elle n'attend pas de réponse, elle ne se plaint pas d'un refus. Quand elle parle de Berlin, c'est de l'appareil qu'elle dirige (« je déciderai, et Berlin signera »). Les autres personnages, eux, peuvent attendre Berlin ou le craindre.

## Pertes de la colonne au chapitre XII radical (v13.2)

La colonne part à 107 hommes. Les pertes (morts, blessés) sont comptées dans `b12.pertes` et `b12.blesses` à chaque combat : jour 1 (2 à 3 morts, 9 à 11 blessés), tonneaux, matinée ou mêlée du jour 3 (4 à 19 morts), char, sortie finale, Saint-Lié, l'embuscade, Varenne (6 ou 11 morts). Le soir du 9 avril, les fusils de Karl devant Varenne et le bilan affichent les chiffres calculés. Sur les parties simulées : de 6 à 29 morts au soir du 9, une quarantaine au pire après un assaut raté sur Varenne.

## Points de reprise sans issue (v13.4)

Un point de reprise en milieu de chapitre (`pointReprise`) peut enregistrer un état déjà perdu. Exemple trouvé au chapitre XII réformateur : en juin, avec une Ligue à 1 ou 3 et sans force, aucune suite de choix ne mène à septembre. La reprise ramenait toujours en juin. Deux corrections :
- l'écran d'échec propose aussi « Recommencer le chapitre » quand la reprise est en milieu de chapitre (`R.recommencerDebutChapitre`, état de début de chapitre gardé par l'arbre) ;
- en juin, les hausses de soupçons imposées par les événements (fusils revendus, Reyon tombée) ne peuvent pas à elles seules dépasser 97 : ce sont les choix qui démasquent.

## Le carnet d'Adelheid et la carte d'Argoos (v14)

Bouton **Carnet** dans la barre du haut (touche C), et sur l'écran de fin de chapitre. Cinq onglets. Rien dans le carnet ne modifie la partie : tout est calculé à partir du chapitre, de la route et des drapeaux.

**Carte** (`js/carte-argoos.js`, `js/carnet.js`). Le continent d'après la carte de Keogo, redessiné en pixel art : grille de 134 × 250 cases (une case = 6 pixels du dessin d'origine), 2 pixels d'écran par case. Les flèches ◀ ▶ montrent la carte à chaque chapitre déjà joué. Le survol donne le nom des régions et des lieux.
- Chapitres I à V : Vermillon vassal de Reyon (hachures). Le gisement à partir du V.
- Chapitre VIII et suivants : Reyon, la Sorne et Varenne passent à Germie. Vermillon vassal de Germie (`vassal === 'germie'`), sinon sous la tutelle de la Colonie (sauf route médiévale).
- Dès le chapitre I (v14.2, demande de Keogo) : la Colonie a annexé les trois principautés qui la touchent (`p1` au nord, avec le col de la frontière de Romen ; `p3` et `p7` à l'ouest). Calden reste à part, puisque c'est un royaume de la Coalition. Romen tient en vassaux les trois duchés du nord-ouest, entre l'Empire et la mer (`p2`, `p4`, `p5`), hachurés de son rouge. Le choix de ces six régions est à valider.
- Route radicale : la Coalition (Calden, Ostrelle, Valdris) aux chapitres XI et XII ; au XII, Saint-Lié, Varenne et la paix (`b12.paix`) changent les frontières, Vermhen si `drapeaux.vermhen` ; au XIII, Calden, Ostrelle et le nord de Valdris passent à la Colonie, avec Hohlstein, la Plaine-Haute et Marcy.
- Route réformatrice : Reyon soulevée contre Ferrand au chapitre XII.

**Emplacements inventés, à valider par Keogo** (le dessin ne les nomme pas) :
- Calden : la petite région au sud de la Colonie ; Ostrelle : à l'est de Vermillon ; Valdris : la grande terre du sud-est, coupée en deux par le trait du dessin (la moitié nord prise au chapitre XIII).
- Dans le vert de Reyon : la vallée haute de la Sorne (bande le long de la frontière ouest de Vermillon), Varenne (bande nord), Reyon (le reste, avec la capitale).
- Hohlstein (au sud-ouest de Trières, comme dans le texte), la Plaine-Haute, Marcy, Saint-Lié, Hautbois et le col de la frontière : placés d'après le texte, à vue.

**Personnages** (`js/carnet-textes.js`). Quatre groupes : Vermillon, la Colonie, les tiens, Argoos. Une fiche apparaît au chapitre de la première rencontre (et selon la route) ; les morts sont barrés, avec la façon dont ils sont morts. Seul ce que l'héroïne sait est écrit.

**Lexique**. Les mots allemands (grades, formules, armes) et les institutions (la Colonie, le portail, le QG, l'Administration civile, la Direction, la Coalition, la Ligue…), à mesure qu'ils apparaissent.

**Chronologie**. Pour chaque chapitre : une ligne fixe (saison, événement principal, selon la route), puis les lignes du bilan de fin de chapitre, gardées dans `etat.bilansChapitres[n]` (nouveau champ, rempli par `ui.finChapitre`). Pour une partie sauvegardée avant la v14, le carnet recalcule les lignes du bilan qui ne dépendent ni des jauges ni des traits.

**Mémorial**. Les morts que l'héroïne connaissait, chapitre par chapitre, et les morts comptés (massacre du conseil, les 83 réformateurs, les pertes de la colonne, le siège de Trières, le typhus, le toluène, Hohlstein…).

**Correction de cohérence (v14)**. Au chapitre XIII radical, la visite de la ville basse était guidée par un « Leutnant Kessler » masculin et radical ; or Marga Kessler est une réformatrice, prisonnière de la Direktorin au chapitre X. Le guide est désormais le **major Brandt**, l'officier radical (comptable avant la guerre) du parc des blindés au chapitre IX, vivant sur cette route. Attention : un autre Brandt, simple soldat (le voleur de cuivre des chapitres IV et V), est mort au chapitre V.

**Décors animés du chapitre XIII radical (v14.1)**. Cinq décors de ce chapitre n'avaient pas d'animation et sont désormais animés : le pré de la levée (bannières qui ondulent, éclats sur les piques, herbe au vent, fumée de la tour), le défilé de Trières (bras aux fenêtres, chapeaux levés, pétales et papiers qui tombent, chaîne des prisonniers qui bouge, échappement du blindé), le camp de travail (fumée des baraques, files de détenus sur les gradins de la carrière, sentinelle dans le mirador, bruine, rides dans les flaques), le ballon (nuages, oiseaux, torchères des derricks, nacelle qui se balance) et le chantier de la route (miroitement de la rivière, poussière des casseurs de pierre, charge de la grue qui oscille, poussière derrière la charrette).

## Chapitre IX, route médiévale (v15.13, consignes de Keogo du 19 décembre 2026)

**La bascule** (`route9` dans `data/ch9/01-grandir.js`, à la première scène du chapitre) :
- Colonie > 60, Alexandra ≥ 50 et pas vassal de Germie : route Colonie (radicale ou réformatrice, comme avant).
  - La condition « tout avoué à la rivière » est retirée.
  - Si Adelheid n'avait pas tout dit, elle finit de le dire à Alexandra en juillet, sur le banc des tilleuls (`reveleEte`).
- Colonie > 60 seulement, ou vassal de Germie : route médiévale (`data/ch9/11-medieval.js`, scènes `c9md_*`).
- Alexandra ≥ 50 seulement : route de l'indépendance, en attente.
  - Elle reprend l'ancienne route médiévale (`c9m_*`, `c10m_*`).
  - Ses drapeaux sont devenus `route9`, `fin9` et `fin10` « independance ». Les vieilles sauvegardes en « medieval » sont reconnues.
- Les deux basses : fin rapide `c9dg_*`.
  - Adelheid est convoquée, dégradée devant une compagnie de la garnison et affectée au registre des sacs de farine.
  - Écran de fin « Dégradée ».

**La rupture des jauges** (drapeau `rupture`, `js/vn.js` et `js/ecran.js`) :
- À la fin de la nuit de la cloche, quand Adelheid refuse, les jauges Alexandra et Soupçons disparaissent du HUD.
- Elles ne bougent plus et ne font plus échouer la partie.
- Les traits (qui sont ceux d'Alexandra) ne bougent plus non plus.
- Il ne reste que la Colonie.

**Le chapitre** (actes 36 à 40) :
- L'été : le cadastre, les puits numérotés, les quatorze camions-citernes par jour. Les trois « plumes » : Anselme, le tour de garde, la chasse sans chiens. Le choix de doubler la barrière du gué (`md9.gue`).
- L'entrevue de Roncel, la nuit du 25 juillet.
  - Adelheid est absente : elle en lira la transcription à Trières en octobre.
  - Ferrand vient en personne. Anselme compte 340 Allemands : 46 à la baraque, 22 gendarmes, 190 au gisement avec deux chars, 82 ingénieurs et chauffeurs.
  - Germie a 9 000 hommes à trois jours, Vermillon 2 400, plus 300 fusils de Varenne copiés sur un fusil allemand.
  - Alexandra pose deux conditions : on ne touche pas sa préceptrice, et ceux qui se rendent vivront.
- La nuit du 9 au 10 août.
  - Alexandra vient à 2 h 30. Elle demande pardon (pour le silence, pas pour l'assaut) et demande à Adelheid de rester. Adelheid refuse (`md9.refus` : patrie, pardon, bottes).
  - La poterne (Guérin : crosse, tir, parole).
  - Le verger (Bastien, l'élève de l'école de la cour).
  - La baraque en feu : les fusils de Varenne à un coup, le blessé Ostermann (`md9.blesses`), Ludovic au volant.
- Le gisement, du 10 au 13 août.
  - 280 ou 288 Allemands, face à 4 000, puis 7 000, puis 14 000 hommes.
  - La tranchée en corps à corps (`md9.tranchee`) et le char de Licht (`md9.lichtChar`).
  - L'ordre de Trières : abandonner intact. Les six magnétos (`md9.magnetos`).
- Le repli. Le gué de la Brise et les cavaliers de Germie (`md9.gueFin`). Les arrivants sont calculés : 280 ou 288, moins `md9.pertes`.
- Trières, le 14 août.
  - Le rapport et le discours du Gouverneur : « La main douce est finie », le fusil de Varenne, « Ne leur laissons pas le temps ».
  - L'ordre n° 1 : il n'y aura pas de collaborateurs. Ludovic est désarmé (`md9.ludovic`).
- Le portail.
  - Le Gouverneur passe seul le 21 août, par une ouverture précoce (le portail s'ouvre plus tôt quand on y fait passer presque rien).
  - Il revient le 30 octobre avec le oui de Berlin : 1 800 hommes, six Panzer IV, huit obusiers de 10,5 cm, 400 tonnes de carburant, et Brauer avec son 109 en caisses.
- L'état-major, le 2 novembre.
  - Colonie : 31 800 personnes, 13 200 combattants. En face : environ 70 000 au printemps.
  - Le gisement fournissait 82 % du carburant. Les réserves durent onze mois.
  - Le plan du Gouverneur :
    - une zone de guerre de 12 km, en trois lignes ;
    - chaque ferme est un fortin, Trières la forteresse des forteresses ;
    - les chars restent en réserve, Brauer vole pour voir ;
    - des groupes d'escarmouche de vingt hommes derrière les lignes ;
    - on attaque une fois, quand l'ennemi a saigné.
  - Adelheid ira dans le premier groupe, au rang.
- La première ligne, le 11 novembre : 6 000 mines, les souches de pommiers, la photo du gisement prise par Brauer. Fin (`fin9: "forteresse"`), qui mène au chapitre X (`c10md_debut`).

**Nouveaux décors** : `pavillon-chasse`, `chateau-assaut`, `gisement-siege`, `route-repli`, `trieres-ligne`, et le petit char vu de loin `charLoin`.

**Inventions de Claude (à valider)** :
- Guérin, Bastien et le Gefreiter Ostermann (des figurants) ;
- le Hauptmann Rössler, qui commande le gisement ;
- le camp de Hohlweg, où vit la famille de Ludovic ;
- l'ordre n° 1 ;
- le poinçon de Varenne (une tour et trois épis).

## Chapitre X, route médiévale « Les Lignes » (v15.14, consignes de Keogo du 19 décembre 2026)

Fichier `data/ch10/07-medieval.js`, actes 41 à 45. Les drapeaux sont dans `drapeaux.md10`. Fin : `fin10: "lignes"`, sans chapitre suivant pour l'instant.

**Les lignes** (novembre et décembre) :
- Le départ du groupe d'escarmouche est repoussé ; Adelheid passe aux pionniers, secteur Sud-3, sous Rössler.
- Trois lignes de tranchées avec traverses. Karl : « on ne meurt pas pour une tranchée. On la loue. Cher. »
- Les mines S, les entonnoirs dans les barbelés qui poussent l'assaillant vers les feux croisés, le registre des mines (`plan`), un sapeur blessé.
- Le béton coulé en hiver sur des angles de tir partagés. Vahl s'étonne d'un plan qui économise les vies allemandes ; le Gouverneur : « Je suis un militaire, Vahl. Le sang, c'est mon métier. Le leur, de préférence. Vous, vous êtes l'administrateur civil. […] Alors construisez bien. » (`vahl`).
- Le travail des internés ; Ludovic, matricule 87 (`ludovic`).
- Le quadrillage : les photos de Brauer, des carrés de 200 m, Q-47 = le gué (`noms`). Noël avec Licht s'il vit (`licht`), qui donne ses gants.
- L'exercice de défense élastique : fusées vertes (on recule), rouges (contre-attaque à la grenade, au lance-flammes, à la pelle). Ostermann s'il a été sauvé (`ostermann`).

**L'éclairage** (janvier) :
- Le commando de Rössler : vingt hommes, Adelheid et Haas. Le fort de Germie sur la Brise, le cerf blanc de Calden.
- Le 17 janvier, Alexandra vue à 600 m. Haas veut tirer, Rössler l'interdit (`nommee`).
- Roncel de nuit (`chemin`, `sentinelle` avec minuteur), l'enlèvement de Gaspard de Moreuil, commandant du secteur de Germie, et de son page Mathieu (`page`).
- La Brise gelée (`glace`) : couvrir coûte le Gefreiter Pohl, ou on appelle l'artillerie sur le carré Q-44 (le confluent du ru du Moine, où le commando a passé la rivière).
- L'interrogatoire à Trières (`methode`) : la Diète de Varenne à la Saint-Martin, Calden, Ostrelle, Aumont, le prince de Valdris en exil, Romen absent ; 70 000 hommes ; quarante fusils par semaine. Le mot « Coalition » vient d'Alexandra, sur la marche du trône ; elle commande les troupes de Vermillon, et Ferrand lui a donné deux bannières de Germie ; un bal le 23 janvier ; elle a demandé des nouvelles d'Adelheid.
- Fin : les épingles sur la carte, la casemate 7 le 23 janvier, la lettre au père.

**Nouveaux décors** : `chantier-lignes`, `brise-hiver`, `roncel-nuit`.

**Inventions de Claude (à valider)** :
- le commando de Rössler, avec Haas repris comme figurant et le Gefreiter Pohl ;
- Moreuil en commandant du secteur de Germie, et son page Mathieu ;
- la Diète de Varenne et la date du bal (l'anniversaire d'Alexandra) ;
- le cerf blanc de Calden ;
- le secteur Sud-3, la casemate 7, les carrés Q-44 et Q-47.
