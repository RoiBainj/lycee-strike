# Lycée Strike : identité sonore

- Jeu : FPS cartoon dans un lycée (bâtiment F, lycée Jules Haag, Besançon), web (three.js), PC et mobile.
- Style : armes réalistes (vrais enregistrements CC0) mais monde cartoon ; bruitages concrets (Kenney) ; armes farfelues (burgers, ballons) en synthèse cartoon.
- Format : WAV mono 16 bits 32 kHz dans `site/s/`, chargés par `sbLoad()` ; variantes `nom_1..n` (échantillons) ou `nom_01..` (synthèse), jamais deux fois la même d'affilée.
- Volumes : réglés dans le jeu (`GVOL` pour les armes, `SFXV` pour le reste), sous le volume général `SET.vol`.

## Décisions
- 2026-12-16 : remplacement des sons de bruit filtré par des banques CC0 ; en attente d'écoute par l'utilisateur.
- 2026-12-16 : sons du menu refaits en version premium, tous en ré majeur avec la même petite salle : survol (3 variantes), clic (2), onglet, ouverture/fermeture du choix de mode, mode choisi, choix du prof, invitation, JOUER. En attente d'écoute.
