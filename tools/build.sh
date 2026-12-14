#!/usr/bin/env bash
# Reconstruit site/g/p0..p6 à partir de Lycee_Strike.html (jeu compressé en 7 morceaux).
set -e
cd "$(dirname "$0")/.."
gzip -9 -n -c Lycee_Strike.html > /tmp/ls_game.gz
rm -f site/g/p?
split -n 7 -d -a 1 /tmp/ls_game.gz site/g/p
cat site/g/p? | gunzip | cmp - Lycee_Strike.html && echo "OK : site/g reconstruit"
