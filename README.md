# La Colonie

Visual novel en pixel art tiré du roman *La Colonie* de Keogo.

![Écran titre : Adelheid en uniforme de la Colonie attend dans l'ombre](docs/captures/titre.png)

**Jouer en ligne :** https://keogo811.github.io/La_Colonie/

> « L'éducation est la plus redoutable des armes de conquête. »

## L'histoire

On joue **Adelheid Stein**, agente de la Colonie. Elle est infiltrée comme préceptrice au duché de Vermillon, un petit État médiéval coincé entre la Colonie et Romen, la grande puissance du nord. Sa mission est d'éduquer Alexandra, l'héritière du duché.

Ce qu'Adelheid lui apprend, Alexandra le refera plus tard, à sa façon, avec les conséquences que ça aura. Le jeu suit d'abord le livre (actes 1 à 30). Il continue ensuite au-delà, à travers la guerre civile de la Colonie, la tutelle du duché et ses routes séparées.

| | |
|---|---|
| ![Dialogue sur la route de Vermillon](docs/captures/dialogue.png) | ![Un choix, avec un trait d'Alexandra](docs/captures/choix.png) |
| *La route de Vermillon, chapitre I* | *Les choix : certains demandent un trait d'Alexandra (Lucidité, Discipline, Empathie)* |
| ![Fiche d'Alexandra](docs/captures/fiche.png) | ![L'auberge du bourg, chapitre XI](docs/captures/chapitre11.png) |
| *La fiche d'Alexandra : ce que tu lui enseignes décidera de ce qu'elle fera* | *Chapitre XI : l'auberge du pont du moulin* |

![La levée, chapitre XI : Alexandra en tenue de duchesse](docs/captures/levee.png)
*Chapitre XI, la levée : Alexandra porte sa tenue de guerre de duchesse.*

## Ce qui fait le jeu

- **Trois jauges : Colonie, Alexandra, Soupçons.** Survoler un choix montre lesquelles il touche, mais pas dans quel sens. Une jauge à zéro (ou les soupçons à cent) mène à un échec, et on reprend au début du chapitre.
- **Trois traits chez Alexandra : Discipline, Lucidité, Empathie.** Ils s'accumulent au fil des leçons. Ils ouvrent ou ferment des choix, et décident de ce qu'elle fera seule plus tard.
- **Des choix qui ne sont pas binaires.** Ils ont des tons différents, et une réponse « lucide » peut échouer. Certains choix sont minutés.
- **Plusieurs routes à partir du chapitre IX** :
  - **radicale** : Berlin dirige les opérations ;
  - **réformatrice** : avec l'Oberst Vahl, sous l'œil de la Direktorin ;
  - **médiévale** : prévue, mise en attente.
- **Des morts.** Le jeu est violent quand le livre l'est, et les morts peuvent être sanglantes.
- **Arbre des choix.** Le jeu retient d'une partie à l'autre tous les choix déjà vus, et on peut reprendre à n'importe lequel.
- **Carnet.** La carte d'Argoos, qui change avec la partie, chapitre par chapitre ; les personnages rencontrés ; un lexique des mots allemands et des institutions ; la chronologie de la partie ; le mémorial des morts.

## Contenu actuel

| Chapitre | Actes | Titre | État |
|---|---|---|---|
| I | 1 à 6 | La préceptrice étrangère | ✅ |
| II | 7 à 10 | Feu sur Vermillon | ✅ |
| III | 11 à 14 | Les fruits de l'éducation | ✅ |
| IV | 15 à 19 | L'automne du Duc | ✅ |
| V | 20 à 23 | Les trois piliers | ✅ |
| VI | 24 à 26 | La guerre d'indépendance | ✅ |
| VII | 27 à 30 | Le Trophée (fin du livre) | ✅ |
| VIII | 31 à 35 | La Tutelle | ✅ |
| IX | 36 à 40 | La Fracture | ✅ |
| X | 41 à 45 | Les Comptes | ✅ |
| XI | 46 à 50 | Tenir | ✅ |
| XII | 51 à 57 | Sueur et sang (radicale) · Le Contrat (réformatrice) | ✅ |
| XIII | 58 à 65 | Le Triomphe (radicale) | ✅ |
| XIV | 66 à 72 | La Frontière (radicale) | ✅ |
| XV | 73 à 84 | Le Nouveau Monde (radicale) | ✅ |
| | | Chapitres suivants, routes médiévales, portraits définitifs | à venir |

Une route complète fait environ 40 minutes par chapitre.

## Jouer

Le jeu se joue en ligne (lien plus haut) ou en local, en ouvrant `index.html` dans un navigateur. Il n'y a rien à installer, et il marche hors ligne. Le mieux est en plein écran et à l'horizontale. Sur téléphone, tournez l'écran et utilisez le bouton « Plein écran ».

| Touche | Action |
|---|---|
| Clic, Espace, Entrée | Ligne suivante |
| 1 à 9 | Choisir une option |
| H (ou molette vers le haut) | Historique |
| F | Fiche d'Alexandra |
| T | Arbre des choix |
| C | Carnet (carte, personnages, lexique, chronologie, mémorial) |
| A | Lecture automatique |
| S | Avance rapide jusqu'au prochain choix |
| M | Couper ou remettre le son |
| Échap | Menu |

Un clic sur un personnage le fait bouger (animation au hasard). Le bouton **Code** de l'écran titre, avec `Keogo811`, débloque tout l'arbre et la partie sur mesure (mode auteur).

## L'écran

L'écran est fait de trois bandes horizontales :

- **en haut** : le décor et les personnages présents (Adelheid est toujours à droite) ;
- **au milieu** : le texte ;
- **en bas** : les choix.

Tout est dessiné en code, sans aucun fichier image :

- **portraits** : en 96 × 96, avec plusieurs tenues, expressions et animations (clignements, regards, souffle) ;
- **décors** : 256 × 80, animés (flammes, neige, bannières, fumées).

Sur l'écran titre, Adelheid (son portrait du jeu, le visage de face et le corps de trois quarts) attend en uniforme, fusil à l'épaule. Une bande d'ombre en biais couvre son visage et descend sur son épaule : seuls ses yeux en sortent, et son regard se déplace.

## Le son

Tout le son est synthétisé dans le navigateur (Web Audio), sans aucun fichier audio.

- **Musique générée selon le lieu** : médiévale, folk, oppressante, guerre, Colonie, deuil, nuit. Elle est faite de cordes pincées, de vielle, de flûte, de nappes et de tambours.
- **Ambiances** : vent, feu, foule, pluie, eau, radio, machines, nuit.
- **Bruitages** :
  - ceux que le script demande ;
  - ceux de la narration, lus dans le texte : coups de feu, rafales, explosions, coups d'épée, chutes et morts, portes, chevaux, cloches…
  - aucun bruit n'est joué deux fois de suite.

Le bouton « Son » (ou la touche M) coupe tout. Le volume de la musique se règle dans le menu.

## Sauvegardes

- Trois emplacements de partie : « Nouvelle partie » et « Charger une partie » demandent lequel utiliser.
- La partie est sauvegardée au début de chaque scène.
- Un échec ramène au début du chapitre.
- La progression est gardée dans le stockage du navigateur. Ce stockage est lié au fichier ouvert : une nouvelle adresse, un fichier déplacé ou un autre navigateur repartent de zéro.

Le bouton **Sauvegardes** (écran titre, menu, fin de chapitre) permet d'exporter la progression :

- en fichier `.json` ;
- ou en code texte (`LCZ-…`) à coller ailleurs.

On peut ensuite l'importer dans n'importe quelle version du jeu.

En mode auteur, on peut aussi composer une **partie sur mesure** : choisir un chapitre, des jauges, des traits et des romances.

## Organisation du code

Le jeu est en HTML, CSS et JavaScript, sans dépendance ni étape de compilation.

| Fichier ou dossier | Contenu |
|---|---|
| `index.html` | La page du jeu et l'ordre de chargement des scripts |
| `docs/conception.md` | Règles du jeu, règles de l'univers, chapitres, embranchements, règles d'écriture et de son |
| `data/ch1/` à `data/ch13/` | Les chapitres, scène par scène. Une ligne = un clic. On peut corriger un texte sans toucher au code. |
| `data/distribution.js` | Qui est qui à l'écran : clé de scène → portrait, tenue et nom affiché |
| `js/script.js` | Le petit langage des scènes (mode d'emploi en tête du fichier) |
| `js/vn.js` | Moteur : lecture ligne par ligne, jauges, traits, drapeaux, échecs, sauvegarde |
| `js/ecran.js` | Affichage : les trois bandes, le texte qui s'écrit, les choix, l'historique, la fiche, le menu |
| `js/arbre.js` | Arbre des choix : mémoire d'une partie à l'autre, reprise à un choix précis |
| `js/carte-argoos.js` | La carte du continent, en grille de cases (d'après la carte dessinée par Keogo) |
| `js/carnet.js` | Le carnet : fenêtre, onglets, dessin de la carte selon le chapitre et la route |
| `js/carnet-textes.js` | Les textes du carnet : personnages, lexique, chronologie, mémorial |
| `js/sauvegarde.js` | Export et import des sauvegardes, partie sur mesure |
| `js/son.js` | Musique, ambiances et bruitages synthétisés |
| `js/portraits-*.js` | Portraits animés en pixel art |
| `js/titre-adel.js` | Adelheid en plan rapproché sur l'écran titre |
| `js/decors.js` | Décors larges animés. `LC.EMBLEME_VISIBLE` montre ou cache l'emblème de la Colonie. |
| `css/style.css` | Styles |
| `tests-de-style/` | Essais graphiques (personnages, tenues, expressions). `04-adelheid-reference.html` est la référence validée. |
| `outils/` | `version.py` (numéro de version), `repliques.py` (extraire et corriger les répliques d'un chapitre en lot), `decouper.py` |
| `docs/captures/` | Les captures de ce README |

### Écrire une scène

Les scènes s'écrivent dans un petit langage :

```js
LC.scene("c1_route", { acte: 1, lieu: "route", nomLieu: "Route de Vermillon", tenue: "colonie" }, [
  N("La voiture descend vers la vallée."),             // narration
  ENTRE("lieutenant", "neutre"),
  D("lieutenant", "neutre", "Impressionnant, hein ?"),  // un personnage parle
  P("On s'attendait à des huttes."),                    // pensée d'Adelheid
  CHOIX([
    { t: "« L'aqueduc. Combien de temps pour le couper ? »", tag: "Lucidité", effets: { colonie: 3 }, suite: [ /* … */ ] },
    { t: "Regarder la vallée sans répondre.", suite: [ /* … */ ] }
  ])
]);
```

Les autres instructions sont décrites en tête de `js/script.js` :

- `A` : Adelheid parle ;
- `CHOIX([…], { minuteur: 8 })` : un choix minuté ;
- `SI` : une condition ;
- `ALLER` : passer à une autre scène ;
- `EFFET` : un effet visuel et sonore ;
- `ECHEC`, `FIN`, `SORT`, `LIEU`…

### Version affichée

L'écran titre affiche la version. Chaque fichier est appelé avec `?v=X`, pour que le navigateur recharge tout à chaque nouvelle version. Pour changer de version :

```bash
python3 outils/version.py 11.3
```

Si un fichier ne se charge pas, un bandeau rouge « Erreur de chargement » apparaît avec son nom. Si la version en ligne semble ancienne, forcez le rechargement (Ctrl + Maj + R).

### Police

L'interface (jauges, boutons, onglets du carnet) utilise la police pixel **VT323**, fournie dans `fonts/VT323-Regular.woff2`. Elle est sous licence SIL Open Font License 1.1 (`fonts/VT323-OFL.txt`), qui permet de la distribuer avec le jeu, y compris dans une version vendue.

## Crédits

D'après le roman *La Colonie* de Keogo. Écriture, adaptation et direction : Keogo. Graphismes, musique et sons générés en code.
