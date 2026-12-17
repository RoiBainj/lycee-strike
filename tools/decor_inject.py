# Insère (ou remplace) le module tools/decor3d.js dans Lycee_Strike.html, avec les modèles Sculta de tools/sculta_models.js.
# À relancer après chaque modification de decor3d.js ou des modèles (python tools/sculta_build.py d'abord).
import os, re
R = os.path.join(os.path.dirname(__file__), '..')
html_p = os.path.join(R, 'Lycee_Strike.html')
html = open(html_p, encoding='utf-8', newline='').read()
mod = open(os.path.join(R, 'tools', 'decor3d.js'), encoding='utf-8').read()
scm = open(os.path.join(R, 'tools', 'sculta_models.js'), encoding='utf-8').read().strip()
mod = mod.replace('// <SCM>\n// </SCM>', '// <SCM>\n' + scm + '\n// </SCM>').strip() + '\n'
START = '// ===== Décor 3D « Bac Pro CIEL »'
END = 'catch(e){}\n'
if START in html:
    a = html.index(START); b = html.index(END, a) + len(END)
    html = html[:a] + html[b:]
# après les persos (HEROES) et les effets : juste avant le bloc des modes
anchor = '// ===== Survie ====='
assert html.count(anchor) == 1
html = html.replace(anchor, mod + anchor)
open(html_p, 'w', encoding='utf-8', newline='').write(html)
print('OK', len(html))
