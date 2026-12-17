# Bugs d'affichage des menus : trouvés et corrigés (2026-12-17)

Testé en local (site/ servi sur localhost) à 375x812, 390x844, 812x375 (téléphone, commandes tactiles), 1366x768, 1920x1080 et 700x760 (fenêtre étroite).
Captures `avant_*` et `apres_*` dans ce dossier.

| # | Écran | Taille | Bug | Correction |
|---|-------|--------|-----|------------|
| 1 | Lobby, pause, fin | toutes | Bouton « Tutoriel » plus haut que la barre du bas (45 px dans 36 px) : coupé en bas de l'écran | Bouton compact dans la barre |
| 2 | Pause, fin | toutes | Dans la barre du bas, le texte passait avant « Lycée » | Ordre rétabli |
| 3 | Fin de partie | téléphone | Message de fin (« … tombé·e au round 1. Score … ») coupé par « … » | 2 lignes autorisées sur l'écran de fin |
| 4 | Fin de partie | toutes | Stats de la partie tout en bas du panneau, cachées sous les défis (il fallait défiler) | Stats affichées en premier |
| 5 | Lobby (panneau gauche) | paysage tél. | Barre de défilement horizontale parasite, « +150 XP » qui débordait | Plus de défilement horizontal, étiquettes sur une ligne |
| 6 | Lobby | portrait tél. | Onglets « Défis / Options » cachés hors de la barre, panneau niveau/défis écrasé (36 % de large, « NIVEAU 1 » coupé), bouton « + » par-dessus | Logo masqué sous 480 px, onglets compacts, panneau niveau pleine largeur (défis du jour dans l'onglet Défis), mode + Jouer en pleine largeur |
| 7 | Casier | portrait tél. | Deux panneaux côte à côte illisibles (mots coupés lettre par lettre), panneau casier hors de l'écran à droite | Panneaux empilés dans une colonne qui défile |
| 8 | Casier | paysage tél. | Panneaux couvrant tout l'écran, perso et son étiquette cachés | Panneaux plus étroits, étiquette masquée |
| 9 | Casier | fenêtre étroite / tél. | Nom de la couleur coupé (« STANDA… ») | Taille de texte adaptée |
| 10 | Choix du mode | téléphone | Une carte de 110 px par ligne (7 modes = beaucoup de défilement) ; bouton « Retour » pas à sa place (en haut à droite prévu) | 2 colonnes, cartes plus basses, « Retour » en haut à droite |
| 11 | Options | téléphone | Liste des touches clavier affichée sur téléphone ; bouton « Graphismes » collé au titre suivant | Liste clavier masquée en tactile (l'aide tactile reste), marge ajoutée |
| 12 | Classement (onglet Défis) | portrait | Scores coupés sur 2 lignes (« 4300 / pts ») | Score sur une ligne |
| 13 | HUD en jeu | paysage tél. | Mini-carte recouverte par les boutons « Craie » et « Rech. » | Mini-carte en haut, à gauche des munitions (gaucher : sous les munitions) |
| 14 | Tutoriel en jeu | paysage tél. | Panneau du tutoriel par-dessus le bouton « Pouvoir » : toucher « Pouvoir » passait le tutoriel | Panneau plus petit et plus haut |
| 15 | HUD multijoueur | paysage tél. | Tableau des scores par-dessus le panneau de santé | Tableau descendu sous la santé |

Rien de changé à la logique de jeu, au multijoueur, à la map ni aux persos : uniquement du CSS (bloc « Corrections d'affichage » du lobby dans `Lycee_Strike.html`, styles tactiles dans `site/m.js`).
Non testé sur un vrai téléphone (émulation du navigateur intégré).
