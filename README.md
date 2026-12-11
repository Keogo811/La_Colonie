# La Colonie

Jeu narratif tiré du roman *La Colonie* de Keogo.

On joue Adelheid Stein, agente de la Colonie infiltrée comme préceptrice au duché de Vermillon. Les choix s'accumulent et façonnent Alexandra, le duché et la mission. L'histoire peut s'écarter du livre, tant qu'elle reste cohérente avec son univers. Le jeu s'arrête là où le livre s'arrête (acte 30).

## Jouer

Ouvrir `index.html` dans un navigateur. Il n'y a rien à installer, et le jeu marche hors ligne. La partie est sauvegardée automatiquement dans le navigateur.

## État

| Semaine | Contenu | État |
|---|---|---|
| 1 | Conception, moteur, chapitre 1 (actes 1 à 6) | ✅ jouable |
| 2 | Chapitres 2 et 3 | à venir |
| 3 | Chapitres 4 et 5 | à venir |
| 4 | Chapitres 6 et 7, épilogues | à venir |
| 5 | Portraits de tous les personnages, équilibrage, version 1.0 | à venir |

Pour l'instant, le Duc, la Duchesse et les personnages secondaires sont des silhouettes en attendant leur portrait.

## Organisation

| Dossier | Contenu |
|---|---|
| `docs/conception.md` | Règles du jeu, règles de l'univers, chapitres, embranchements prévus |
| `data/` | L'histoire : une liste de scènes par chapitre. On peut corriger un texte sans toucher au code. |
| `js/moteur.js` | Jauges, traits, drapeaux, échecs, sauvegarde, retour au début du chapitre |
| `js/interface.js` | Affichage |
| `js/portraits-*.js` | Portraits et décors en pixel art, dessinés en code |
| `css/style.css` | Styles |
| `tests-de-style/` | Essais graphiques ; `04-adelheid-reference.html` est la référence validée |

## Police

Le jeu utilise la police pixel **VT323** si le fichier `fonts/VT323-Regular.woff2` existe. Sinon, il prend la police à chasse fixe du système. La police est gratuite (licence OFL) sur Google Fonts.
