#!/usr/bin/env bash
# Reconstruit site/g/p0..p6 à partir de Lycee_Strike.html (jeu compressé en 7 morceaux).
# Les fins de ligne Windows (CRLF) sont retirées : le lanceur site/index.html cherche du texte précis dans le jeu.
set -e
cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"
tr -d '\r' < Lycee_Strike.html > "$tmp/game.html"
gzip -9 -n -c "$tmp/game.html" > "$tmp/game.gz"
rm -f site/g/p?
split -n 7 -d -a 1 "$tmp/game.gz" site/g/p
cat site/g/p? | gunzip | cmp - "$tmp/game.html"
grep -q 'applyHero();hud();showLevels();' "$tmp/game.html" || { echo "ERREUR : point d'accès des commandes tactiles introuvable"; exit 1; }
rm -rf "$tmp"
echo "OK : site/g reconstruit"
