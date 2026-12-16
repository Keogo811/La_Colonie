# La Colonie

Visual novel tiré du roman *La Colonie* de Keogo.

On joue Adelheid Stein, agente de la Colonie infiltrée comme préceptrice au duché de Vermillon. Les choix s'accumulent et façonnent Alexandra, le duché et la mission. L'histoire peut s'écarter du livre, tant qu'elle reste cohérente avec son univers. Le jeu s'arrête là où le livre s'arrête (acte 30).

## Jouer

Ouvrir `index.html` dans un navigateur, de préférence en plein écran et à l'horizontale. Il n'y a rien à installer, et le jeu marche hors ligne.

- Clic, Espace ou Entrée : ligne suivante. Les touches 1 à 9 choisissent une option.
- Clic sur un personnage : il bouge (animation au hasard).
- Son : musique, ambiances et bruitages, générés dans le navigateur. Bouton « Son » ou touche M pour couper ; volume de la musique dans le menu.
- T : arbre des choix (reprendre à n'importe quel choix déjà atteint). Le bouton « Code » (écran titre ou menu) avec `Keogo811` débloque tout l'arbre.
- H : historique (ou molette vers le haut). F : fiche d'Alexandra. A : lecture automatique. S : avance rapide jusqu'au prochain choix. Échap : menu.
- La partie est sauvegardée au début de chaque scène. Un échec ramène au début du chapitre.

L'écran est fait de trois bandes horizontales : en haut le décor et les personnages présents (Adelheid toujours à droite, absente seulement des scènes où elle n'est pas), au milieu le texte, en bas les choix.

## État

| Semaine | Contenu | État |
|---|---|---|
| 1 | Conception, moteur, chapitre 1 (actes 1 à 6) | ✅ jouable, refait en visual novel (environ 40 minutes par route) |
| 2 | Chapitre 2 (actes 7 à 10) : Feu sur Vermillon | ✅ jouable |
| 3 | Chapitre 3 (actes 11 à 14) : Les fruits de l'éducation | ✅ jouable |
| 4 | Chapitre 4 (actes 15 à 19) : L'automne du Duc | ✅ jouable |
| 5 | Chapitre 5 (actes 20 à 23) : Les trois piliers | ✅ jouable |
| 6 | Chapitre 6 (actes 24 à 26) : La guerre d'indépendance | ✅ jouable |
| 7 | Chapitre 7 (actes 27 à 30) : Le Trophée | ✅ jouable |
| 8 | Chapitre 8 (actes 31 à 35) : La Tutelle | ✅ jouable |
| 9 | Chapitre 9 (actes 36 à 40) : La Fracture | ✅ jouable |
| 10 | Chapitre 10 (actes 41 à 45) : Les Comptes | ✅ jouable (fin de la route médiévale pour l'instant) |
| 11 | Chapitre 11 (actes 46 à 50) : Tenir | ✅ jouable, fin de la version actuelle (« À suivre ») |
| 5 | Portraits de tous les personnages, équilibrage, version 1.0 | à venir |

Les décors larges sont provisoires : la bande du haut aura plus tard ses propres illustrations. Sur téléphone, tourner l'écran à l'horizontale et utiliser le bouton « Plein écran ».

## Organisation

| Dossier | Contenu |
|---|---|
| `docs/conception.md` | Règles du jeu, règles de l'univers, chapitres, embranchements prévus |
| `data/ch1/` à `data/ch10/` | Les chapitres, scène par scène. Une ligne = un clic. On peut corriger un texte sans toucher au code. `outils/repliques.py` extrait toutes les répliques d'un chapitre et applique des corrections en lot. |
| `data/distribution.js` | Qui est qui à l'écran : clé utilisée dans les scènes → portrait et nom affiché |
| `js/son.js` | Le son, synthétisé (Web Audio) : musique générée par ambiance de lieu, fonds sonores, bruitages des `EFFET()` et de quelques mots de la narration |
| `js/script.js` | Le petit langage des scènes : `N` narration, `P` pensée d'Adelheid, `A` Adelheid parle, `D` un personnage parle, `CHOIX`, `SI`, `ENTRE`, `SORT`… (mode d'emploi en tête du fichier) |
| `js/arbre.js` | Arbre des choix : mémoire des choix d'une partie à l'autre, reprise à un choix précis |
| `js/vn.js` | Moteur : lecture ligne par ligne, jauges, traits, drapeaux, échecs, sauvegarde, retour au début du chapitre |
| `js/ecran.js` | Affichage : les trois bandes, le texte qui s'écrit, les choix, l'historique, la fiche, le menu |
| `js/portraits-*.js` | Portraits animés en pixel art, dessinés en code (fond transparent dans le jeu) |
| `js/decors.js` | Décors larges animés (256 × 80 pixels) : flammes, bannières, nuages, cendres, fumées ; souvenirs de Hambourg. `LC.EMBLEME_VISIBLE` montre ou cache l'emblème de la Colonie. |
| `css/style.css` | Styles |
| `tests-de-style/` | Essais graphiques (`13-eva-vahl.html` : Eva Achenhaus et l'Oberst Vahl ; `14-germie-romen.html` : Ferrand II et les chevaliers de Romen ; `15-guerre-civile.html` : soldats à brassard blanc ou rouge, MG42, lance-flammes, décors du chapitre IX) ; `04-adelheid-reference.html` est la référence validée |

## Police

Le jeu utilise la police pixel **VT323** si le fichier `fonts/VT323-Regular.woff2` existe. Sinon, il prend la police à chasse fixe du système. La police est gratuite (licence OFL) sur Google Fonts.

## Sauvegardes

La progression (partie en cours et arbre des choix) est gardée dans le stockage du navigateur. Ce stockage est lié au fichier ouvert : une nouvelle version, un fichier renommé ou déplacé, ou un autre navigateur repartent de zéro. Firefox, Safari et les aperçus intégrés isolent même chaque fichier.

Le bouton **Sauvegardes** (écran titre, menu, fin de chapitre) permet :
- d'exporter la progression en fichier `.json`, ou en code texte (`LCZ-…`) à coller ailleurs ;
- de l'importer dans n'importe quelle version du jeu.

En mode auteur (code `Keogo811`), on peut aussi composer une **partie sur mesure** : choisir un chapitre et ses jauges, ses traits et ses romances.

## Version affichée et mises à jour

L'écran titre affiche la version (par exemple « version 9.0 »). Chaque fichier du jeu est appelé avec `?v=9.0` : à chaque nouvelle version, le navigateur recharge tout au lieu de mélanger d'anciens et de nouveaux fichiers. Pour changer de version : `python3 outils/version.py 9.1`.

Si un fichier ne se charge pas, un bandeau rouge « Erreur de chargement » s'affiche en haut de l'écran, avec le nom du fichier en cause.

Si le jeu s'arrête à un ancien chapitre en ligne, forcer le rechargement (Ctrl + Maj + R, ou vider les données du site).
