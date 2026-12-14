# Lycée Strike : passe visuelle « premium » (14 décembre 2026)

Statut : terminé et vérifié dans le navigateur. Rien n'est commité ni déployé (site/g est regénéré).

## Contraintes respectées
- three.js r128, WebGL, un seul fichier, aucune nouvelle bibliothèque, pas de bundler.
- Logique de jeu (dégâts, cadence, IA) et multijoueur non modifiés.
- Point d'accès « applyHero();hud();showLevels(); » intact (vérifié par tools/build.sh).
- Tout effet coûteux passe par QUAL.hi (reflets, bloom et étalonnage). La qualité basse ne gagne que des choses gratuites.

## Méthode de mesure
- 4 vues fixes (couloir niveau 1, salle F11, gymnase, cour) avec les 5 mêmes ennemis (3 copies, 1 pion, 1 boss).
- « ms/image » : test de charge (8 rendus complets d'affilée puis glFinish), donc le vrai coût CPU+GPU d'une image.
  L'écran de ce PC est à 180 Hz et la carte graphique très puissante : les i/s affichées plafonnent, d'où ce test.
  Bruit de mesure : ±15 % environ. 60 i/s = 16,7 ms : on reste à environ 10 fois sous ce budget sur ce PC.
- Téléphone simulé : 844×390 à densité 3 (tampon 1688×780 en haute, 675×312 en basse). Ce PC n'est pas un
  téléphone : les ms ne sont pas celles d'un mobile ; ce qui compte pour lui, ce sont les appels de dessin
  (coût processeur) et le nombre de pixels.
- Captures pleine résolution : apercu/rendu/avant_*.png, apres_*.png et planches comparaison_*.jpg.

## Performances avant / après

PC 1280×720

| Vue | Qualité | ms/image avant | ms/image après | appels avant | appels après | triangles avant | triangles après |
|---|---|---|---|---|---|---|---|
| couloir | haute | 2.01 | 1.76 | 294 | 238 | 115 856 | 117 032 |
| salle | haute | 2.39 | 1.77 | 293 | 237 | 115 914 | 117 090 |
| gymnase | haute | 2.02 | 1.70 | 255 | 199 | 108 212 | 109 388 |
| cour | haute | 1.68 | 1.61 | 242 | 186 | 106 754 | 107 930 |
| couloir | basse | 2.20 | 1.69 | 293 | 237 | 115 856 | 117 032 |
| salle | basse | 2.33 | 1.60 | 292 | 236 | 115 914 | 117 090 |
| gymnase | basse | 1.74 | 1.53 | 254 | 198 | 108 212 | 109 388 |
| cour | basse | 1.93 | 1.27 | 241 | 185 | 106 754 | 107 930 |

Téléphone simulé 844×390, densité 3

| Vue | Qualité | ms/image avant | ms/image après | appels avant | appels après |
|---|---|---|---|---|---|
| couloir | haute | 2.39 | 1.66 | 295 | 239 |
| salle | haute | 2.24 | 1.80 | 293 | 237 |
| gymnase | haute | 2.48 | 1.43 | 255 | 199 |
| cour | haute | 1.57 | 1.33 | 242 | 186 |
| couloir | basse | 1.99 | 1.62 | 294 | 238 |
| salle | basse | 2.05 | 1.62 | 292 | 236 |
| gymnase | basse | 1.79 | 1.71 | 254 | 198 |
| cour | basse | 1.66 | 1.29 | 241 | 185 |

Passes de post-traitement : 9 en haute (inchangé), 0 en basse (inchangé).
Triangles : +1 176 (l'aura du boss et l'encre un peu plus fine), négligeable.

## Changements
1. Performance : les pièces fixes de chaque ennemi, avatar et arme en main qui partagent un matériau sont fusionnées
   (géométrie mise en cache par type, rien n'est recréé à chaque apparition) : environ 56 appels de dessin en moins
   avec 5 ennemis à l'écran (−19 à −23 %).
2. Éclairage précalculé : une texture par niveau peinte au chargement (flaques chaudes sous chaque néon, lumière
   du jour froide près des fenêtres, cour plus claire), lue par tous les matériaux du décor. Les deux qualités en profitent.
3. Reflets des néons (qualité haute) : sur le carrelage, les casiers, le métal des armes et des robots surveillants.
   Le rayon réfléchi est prolongé jusqu'au plafond et le shader y retrouve le motif des panneaux lumineux :
   reflets justes en perspective, sans rendu supplémentaire.
4. Shaders sur mesure : encre des tirs ennemis (goutte qui ondule, liseré brillant capté par le bloom),
   aura rouge pulsante autour du boss (1 appel, insensible aux tirs).
5. Post-effets (même passe finale, rien en plus) : étalonnage en deux tons (ombres vert-bleu, hautes lumières crème),
   courbe de contraste plus « film », bloom un peu plus serré sur les néons et les tirs.
6. Particules : traçantes, fumées et éclats réutilisés depuis des réserves (avant : un matériau cloné à chaque tir) ;
   éclat lumineux bref à chaque impact (jaune pour un tir à la tête) ; anneau des pouvoirs sans géométrie recréée.
7. Interface : grappes du HUD sur verre sombre, chiffres à chasse fixe, barre de vie graduée, recharge du pouvoir
   en jauge, bandeau du haut unifié ; en pause ou en fin de partie, « Reprendre » / « Rejouer » passe juste sous
   le titre et la liste des ennemis est masquée ; réduction automatique du HUD sur les fenêtres très basses.
8. Téléphone : bouton pause déplacé sous le bloc de vie (il le chevauchait) ; boutons de 44 à 92 px, séparés,
   zones sûres respectées ; la qualité basse reste le réglage par défaut sur téléphone (lanceur).

## Défauts trouvés et corrigés pendant la passe
- Carré noir dans le couloir : NaN dans le shader de l'aura (pow d'un nombre très légèrement négatif) propagé
  par le flou du bloom. Corrigé (clamp) dans l'aura et dans l'encre.
- Sol du niveau 0 et gymnase trop lumineux après les premiers réglages : reflets et lumière des fenêtres baissés.

## Compromis
- Pas d'ombres portées en temps réel : un second rendu par lumière doublerait les appels de dessin (mauvais pour
  le téléphone). Les personnages gardent leur ombre douce au sol et le décor son occlusion ambiante par sommet.
- Les reflets sont ceux des néons du plafond seulement (pas des personnages) ; ils sont coupés en qualité basse.
- Le gain de fusion est limité par les articulations : chaque membre animé reste un appel de dessin.
- Les ms mesurées viennent d'un PC puissant ; le téléphone n'a été simulé qu'en taille d'écran et en tactile.
- La skill « effects » demandée concerne les vidéos Remotion et ne s'applique pas à three.js ; les particules ont
  été traitées avec les règles de la skill performance.

## Non vérifié
- Un vrai téléphone (fluidité réelle, chauffe, batterie).
- Une vraie partie multijoueur à plusieurs (les effets visuels des autres joueurs n'ont pas été touchés).
