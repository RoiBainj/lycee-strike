# Lycée Strike

Jeu de tir 3D à la première personne (three.js) dans le bâtiment F d'un lycée, en français.
Solo contre les copies d'examen et les pions, ou multijoueur en ligne (PC, Android, iPhone).

En ligne : https://lycee-strike.vercel.app

## Contenu

| Fichier | Rôle |
|---|---|
| `Lycee_Strike.html` | Le jeu complet en un seul fichier (source principale). |
| `site/index.html` | Lanceur servi par Vercel : charge le jeu et branche le multijoueur (serveur temps réel Supabase). |
| `site/m.js` | Commandes tactiles pour téléphone et tablette. |
| `site/g/p0` à `p6` | Le jeu compressé (gzip) en 7 morceaux, généré par `tools/build.sh`. |
| `tools/build.sh` | Regénère `site/g/` après une modification de `Lycee_Strike.html`. |
| `apercu/` | Captures d'écran. |

## Modifier et republier

1. Modifier `Lycee_Strike.html`.
2. Lancer `tools/build.sh`.
3. Déployer le dossier `site/` sur Vercel (projet `lycee-strike`, sans framework).

## Commandes (PC)

ZQSD/WASD se déplacer · souris viser/tirer · R recharger · Espace sauter · Maj courir ·
V coup au corps à corps · C s'accroupir · A/E se pencher · F acheter au distributeur.
