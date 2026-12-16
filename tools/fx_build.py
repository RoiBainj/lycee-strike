# Textures d'effets (Kenney Particle Pack, CC0) -> blanc + transparence, réduites, en data URI JS.
# Usage : python tools/fx_build.py <dossier PNG Kenney> <sortie .js>
import sys, os, base64, io
from PIL import Image
P, OUT = sys.argv[1], sys.argv[2]
SEL = {'smoke': ('smoke_04', 128), 'smoke2': ('smoke_07', 128), 'flare': ('star_06', 64), 'burst': ('star_09', 64),
       'star': ('star_08', 64), 'slash': ('slash_02', 128), 'ring': ('circle_05', 128), 'dirt': ('dirt_02', 64),
       'scorch': ('scorch_01', 128), 'flame': ('muzzle_02', 64), 'spark': ('trace_02', 64)}
js = []; tot = 0
for k, (f, n) in SEL.items():
    im = Image.open(os.path.join(P, f + '.png')).convert('RGBA').resize((n, n), Image.LANCZOS)
    L = im.convert('L'); A = im.getchannel('A')
    a = Image.frombytes('L', (n, n), bytes(l * x // 255 for l, x in zip(L.tobytes(), A.tobytes())))
    out = Image.merge('LA', (Image.new('L', (n, n), 255), a))
    b = io.BytesIO(); out.save(b, 'PNG', optimize=True); tot += len(b.getvalue())
    js.append("%s:'data:image/png;base64,%s'" % (k, base64.b64encode(b.getvalue()).decode()))
open(OUT, 'w').write('const FXI={' + ',\n'.join(js) + '};\n')
print(len(SEL), 'textures,', tot // 1024, 'Ko')
