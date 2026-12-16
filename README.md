# Lycée Strike

Jeu de tir 3D à la première personne (three.js) dans le bâtiment F d'un lycée, en français.
Solo contre les copies d'examen et les pions, ou multijoueur en ligne (PC, Android, iPhone).
9 persos jouables : JP Mana, M. Mazouz, Mme Mittaine, Le Shérif, Nyls, M. Viennot, Tiago, M. Bertrand, Mme David.
Chaque perso a un pouvoir (touche X, bouton vert « Pouvoir » sur téléphone) avec un temps de recharge.

En ligne : https://lycee-strike.vercel.app

## Modes de jeu

| Mode | En bref |
|---|---|
| **Survie** (solo) | Vagues de copies de plus en plus coriaces, vague rapide tous les 3 rounds, le Grand Contrôle tous les 4 (deux à partir du round 12). Les ennemis lâchent du café (+35 PV), des craies ou des munitions. Record sauvegardé. |
| **Chrono de l'horloger** (solo) | 20 copies en carton cachées de la cour au 2e étage, toujours aux mêmes endroits. Détruis-les le plus vite possible. Record sauvegardé. |
| **Mêlée générale** (en ligne) | Chacun pour soi. Premier à 25 éliminations, sinon le meilleur au bout de 6 minutes. 2 s de protection à la réapparition. |
| **Sonnerie** (en ligne) | Deux équipes. Les attaquants posent le réveil de l'ancienne École d'horlogerie sur le site A (salle F12, 1er étage) ou B (labo F25, 2e étage), les défenseurs le désamorcent. 12 s d'achats, 1 min 45 de jeu, 40 s après la pose. Une vie par manche, argent entre les manches, mi-temps après 4 manches, première équipe à 5 manches. |
| **Roi du préau** (solo) | Une zone dorée dans la cour : 10 points par seconde tant qu'aucune copie n'y entre. La zone bouge toutes les 40 s, les copies arrivent de plus en plus nombreuses. Record sauvegardé. |
| **Roulette** (solo) | La Survie, mais l'arme change au hasard toutes les 20 s. Une seule vie. Record sauvegardé. |
| **Infection** (en ligne) | Un joueur commence infecté. Les infectés ne tirent pas mais contaminent au corps à corps (V), sont plus rapides et ont 150 PV. Chaque humain éliminé devient infecté. Les humains gagnent s'il en reste un au bout de 3 min. |

**Tutoriel** : lancé au premier « Jouer » (et bouton « Tutoriel » dans le menu), 9 étapes, Entrée pour passer.

**Événements** (modes solo, à partir du round 2) : coupure de courant (vue réduite à une lampe), alarme incendie
(tu cours plus vite, les copies moins vite), sonnerie de la récré (horde de 5 copies).

**Progression** : XP à chaque élimination et en fin de partie, niveaux et titres, réticules et couleurs d'arme à
débloquer (menu « Casier »), 3 défis du jour (+150 XP chacun). Écran de fin avec précision, tirs à la tête et XP.

**Classement en ligne** (Survie, Chrono, Roi du préau, Roulette) : table `ls_scores` du projet Supabase
« lycee-strike », lecture et ajout seulement (pas de modification ni de suppression depuis le jeu). Un score n'est
envoyé que si c'est un nouveau record personnel.

**Réglages** : graphismes Haut / Moyen / Bas, volume, axe vertical inversé, annonces vocales, taille des boutons
tactiles et mode gaucher. Mini-carte en haut à droite (sites de la Sonnerie, zone du Roi, objets, ennemis qui te voient).

En Sonnerie, un joueur en pause ou dont l'onglet est caché plus de 10 s est éliminé pour la manche (la manche ne
reste plus bloquée).

Sonnerie : F maintenu pour poser (3 s) ou désamorcer (5 s), touches 1 à 0 pendant les achats
(blouse renforcée = 50 de bouclier, craie, arme d'un autre prof). Sur téléphone, bouton jaune « Poser / Désamorcer »
et achats au doigt. Mort, on regarde un coéquipier (clic pour changer).

Multijoueur sans serveur de jeu : pour les modes à manches, le joueur au plus petit identifiant sert d'arbitre et
diffuse l'état du match ; s'il quitte, un autre reprend la partie en cours.

## Contenu

| Fichier | Rôle |
|---|---|
| `Lycee_Strike.html` | Le jeu complet en un seul fichier (source principale). |
| `site/index.html` | Lanceur servi par Vercel : charge le jeu et branche le multijoueur (serveur temps réel Supabase). |
| `site/m.js` | Commandes tactiles pour téléphone et tablette. |
| `site/g/p0` à `p6` | Le jeu compressé (gzip) en 7 morceaux, généré par `tools/build.sh`. |
| `tools/build.sh` | Regénère `site/g/` après une modification de `Lycee_Strike.html`. |
| `apercu/` | Captures d'écran. |

## Menu (lobby)

- Barre d'onglets en haut : **Jouer**, **Casier**, **Défis**, **Options**, avec ton niveau à droite.
- Ton prof en 3D dans le hall d'entrée du bâtiment F ; en ligne, les joueurs de ta salle apparaissent à côté de toi avec leur pseudo.
- **Jouer** : à gauche ton niveau et les défis du jour ; au centre ton prof sur un socle lumineux, avec des places « + » pour inviter des amis (copie le code de salle) ; en bas à droite l'encadré du mode (« Changer de mode » ouvre les 7 modes en grandes cartes) au-dessus du gros bouton JOUER ; une barre d'infos en bas.
- **Casier** : choix du prof (le modèle 3D se met à jour, glisser pour le faire tourner), réticule et couleur d'arme.
- **Défis** : niveau, défis du jour, classement en ligne, ennemis. **Options** : réglages et commandes.
- Sons d'interface originaux faits par synthèse (survol, onglet, choix du perso, bouton JOUER).

## Sons et effets visuels

- **Vrais tirs enregistrés** (Free Firearm Sound Library, CC0) : un son par famille d'arme (fusil d'assaut, pistolet-mitrailleur, pistolet, revolver, fusil de précision), plusieurs variantes jouées au hasard.
- **Bruitages Kenney (CC0)** : pas (joueur et ennemis, placés à gauche ou à droite), réception de saut, rechargement en deux temps, changement d'arme, pièces, coups reçus, coups de poing, explosions, sons d'interface.
- **Synthèse maison** (`sfx/patches`) pour le coup dans le vide, le lancer de craie, le canon à burgers, le lance-ballons et la craie qui rebondit.
- **Effets visuels Kenney Particle Pack (CC0)** : fumée, éclair de tir, éclat de poussière sur les murs, étoile sur les tirs dans la tête, éclat sur les kills, flash et fumée noire des explosions, arc du coup au corps à corps.
- Les sons sont dans `site/s/` (`python tools/sfx_build.py <packs> site/s`) ; si un fichier ne charge pas, le jeu garde ses anciens sons de synthèse. Sources : `sfx/CREDITS.md`.

## Modifier et republier

1. Modifier `Lycee_Strike.html`.
2. Lancer `tools/build.sh`.
3. Déployer le dossier `site/` sur Vercel (projet `lycee-strike`, sans framework).

## Commandes (PC)

ZQSD/WASD se déplacer · souris viser/tirer · R recharger · Espace sauter · Maj courir ·
V coup au corps à corps · C s'accroupir · A/E se pencher · G lancer une craie · X pouvoir du perso ·
1/2 ou molette changer d'arme.

Distributeur : F chargeur (30 pièces) · T craie (40) · B arme d'un autre prof (120, deuxième emplacement).
La craie rebondit, explose au bout de 1,5 s, fait jusqu'à 120 dégâts et assomme les ennemis (ils ralentissent et ne tirent plus).
En multijoueur, chaque élimination rapporte 50 pièces.
