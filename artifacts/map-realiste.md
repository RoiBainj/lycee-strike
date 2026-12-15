# Map réaliste (branche map-realiste)

## Départ (commit bab98f8), mesuré le 14/12/2026
Banc : 5 vues fixes (couloir, salle F11, escalier A, gymnase = zone du boss, cour) avec 5 ennemis identiques.
ms/image = 8 rendus complets puis glFinish (coût réel CPU+GPU). Mémoire : 430 géométries, 121 textures, 44 programmes, 23 Mo de tas JS.

| Vue | PC haute ms / appels / triangles | PC basse ms / appels | Tél. haute ms / appels | Tél. basse ms / appels |
|---|---|---|---|---|
| couloir | 1.66 / 238 / 117 032 | 1.70 / 237 | 1.52 / 239 | 1.57 / 238 |
| salle | 1.64 / 237 / 117 090 | 1.58 / 236 | 1.62 / 237 | 1.53 / 236 |
| escalier | 1.43 / 196 / 114 406 | 1.38 / 195 | 1.31 / 196 | 1.36 / 195 |
| gymnase | 1.54 / 199 / 109 388 | 1.41 / 198 | 1.37 / 199 | 1.37 / 198 |
| cour | 1.39 / 186 / 107 930 | 1.28 / 185 | 1.25 / 186 | 1.31 / 185 |

Captures : apercu/map/avant_* (vues) et avant_perso_* + avant_masque_* (gros plans des 12 persos).

## Principe pour garder les personnages identiques
Le rendu global (sortie linéaire, pas de tone mapping du renderer, passe finale) ne change pas. Le réalisme
(PBR, environnement, courbe filmique, brume) est appliqué dans les matériaux du DÉCOR uniquement.

## Étape 1 : bases PBR (commit suivant)
- Décor en MeshStandardMaterial, textures procédurales (carrelage, lino, parquet, béton, peinture) avec rugosité et relief,
  environnement PMREM (pièce virtuelle avec néons et fenêtres), courbe ACES + brume appliquées au décor seulement.
- Qualité basse : décor sans relief, ni rugosité, ni environnement (décorQ) pour ne pas ralentir.
- Comparaison directe (moyenne des 5 vues, mêmes conditions, 4 répétitions) :
  qualité basse vue téléphone 1.44 → 1.51 ms (+5 %) ; qualité haute PC 1.57 → 1.71 ms (+8 %). Mémoire : 349 géométries, 124 textures.
- Gros plans des persos : écart moyen ≈ 3/255 sur les profs (= grain animé de la passe finale), donc identiques.
- Inclut aussi le travail d'une autre session (renommage Tiago, effets de la grenade craie).

## Étape 2 : lumière
- Occlusion ambiante précalculée dans la carte de lumière : pieds de murs, coins et dessous des meubles (liste des obstacles).
- Soleil : même direction qu'avant (personnages inchangés), ombres douces PCFSoft 1024 cadrées sur la cour (±15 m),
  bias -0.0004 / normalBias 0.035. Portées par une géométrie simplifiée de la cour (calque 1, invisible à l'écran),
  carte calculée une fois en arrivant au niveau 0, seulement en qualité haute. Les ennemis gardent leur ombre douce au sol.
- Coût mesuré dans la même série : cour 1.57 → 1.70 ms (+8 %), autres vues inchangées ; qualité basse inchangée.

## Étape 3 : matières
- Nouvelles textures procédurales : bois verni des bureaux et chaises, dalles de la cour, portes de classe (hublot, poignée, plaque),
  façades Art déco de la cour (béton ocre, bandeau d'étage, grandes baies à meneaux, deux étages, d'après les ailes du lycée Jules Haag).
- Filtrage anisotrope sur les textures du décor, seulement en qualité haute (rechargé au changement de qualité).
- Qualité basse, même série, minimum de 4 mesures : départ 1.66 ms, maintenant 1.66 ms. Appels de dessin inchangés.

## Étape 4a : détails muraux
- Plinthes, radiateurs à ailettes sous les fenêtres, horloges dans les salles, affiches (bac blanc, CDI, foyer, orientation)
  dans les couloirs et les salles. Plaqués contre les murs (≤ 7 cm), aucune collision ajoutée.
- Tout est dans un seul atlas 512×256 et un seul matériau : +1 appel de dessin par niveau (premier essai à 7 matériaux : +7 appels, abandonné).
- Gros plans : un écart passager sur Bertrand et Mme David venait d'une particule de poussière passée devant eux ; à la nouvelle capture, ils sont à ~3,4 comme les autres.

## Étape 4b : cour
- Caisses de chantier (cases « b ») remplacées par des jardinières en béton surmontées d'une haie taillée (texture feuillage + relief).
  Même emprise (S×0,3) et même hauteur (1,1 m) : couvert et collisions identiques ; la géométrie d'ombre est inchangée.

## Étape 4c : impacts
- Impacts de balles sur le décor : plâtre arraché au bord irrégulier, cratère, trou noir, fissures (128 px, 24 cm au lieu de 17).
  Impacts sur les personnages inchangés (autre code). Même nombre de décalques max (80), aucun coût par image en plus.
- Poussière dans la lumière et voile lointain des couloirs : déjà en place depuis la passe premium et l'étape 1 (voile côté décor).

## Étape 5 : post-traitement (vérifié, rien changé)
- Retouche des couleurs réaliste : déjà côté décor (courbe ACES + voile, étape 1). La passe finale commune n'est pas touchée,
  sinon les personnages changeraient. Halo des néons : passe de luminosité existante (seuil 1,4). Anticrénelage : MSAA en qualité haute.
- Grain et aberration : seulement en qualité haute ; la qualité basse n'a pas de passe finale.

## Étape 6 : téléphone
- Qualité basse automatique sur tout appareil tactile (avant : seulement ≤ 6 cœurs ou ≤ 4 Go). Le choix manuel du joueur reste prioritaire.
- Portrait : message « tourne ton téléphone ». Paysage 740×360 : partie en mode performance, HUD et commandes lisibles,
  aucune erreur (capture apercu/map/apres_tel_paysage.jpg).
