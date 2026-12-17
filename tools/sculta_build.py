# Convertit les modèles Sculta (OBJ multi-objets, Z en haut) en géométries compactes pour le jeu.
# Sortie : tools/sculta_models.js -> const SCM={nom:{c:[couleurs],d:'base64'}}
# Format d (par sommet, triangles non indexés) : Int16 x,y,z (1/2000 m), Int8 nx,ny,nz, Uint8 indice couleur = 10 octets.
# Repère : Sculta (x,y,z) -> three.js (x, z, -y) ; l'objet regarde vers +z (le mur est derrière, côté -z).
import sys, os, math, struct, base64
D = os.path.join(os.path.dirname(__file__), 'sculta')
# modèle -> (fichier obj, {pièce: couleur}) ; les pièces absentes de la table sont ignorées
MODELS = {
 'ext': ('ext.obj', {'body':'#c8160f','label':'#efe9d6','neck':'#2c2c30','head':'#1f1f22','lever':'#1a1a1a','gauge':'#f2f2ea','hose':'#111111','nozzle':'#151515','bracket':'#3a3a3e','ring':'#3a3a3e'}),
 'bin': ('bin.obj', {'bin':'#3f7d4e','rim':'#2f5f3a','bag':'#222326','pedal':'#2a2a2c'}),
 'cone': ('cone.obj', {'base':'#1c1c1c','cone1':'#ff5a14','band1':'#f4f4f4','band2':'#f4f4f4'}),
 'duck': ('duck.obj', {'dbody':'#ffd21f','dhead':'#ffd21f','tail':'#ffc400','beak':'#ff7a12','eyeL':'#111111','eyeR':'#111111'}),
 'plant': ('plant.obj', {'pot':'#b8643a','soil':'#3a2a1c','stem':'#4b6b2a','leaves':'#3f8a3a','crown':'#4fa043'}),
 'router': ('rc.obj', {'rbody':'#f2f2f2','ants':'#1c1c1c','ledbar':'#27e05a'}),
 'cam': ('rc.obj', {'cbase':'#e8e8e8','carm':'#cfcfcf','chouse':'#f0f0f0','clens':'#1a1a1a','cglass':'#203a5a','cled':'#ff2020'}),
}
CREASE = math.cos(math.radians(40))

def read_obj(path):
    parts, cur, V = {}, None, []
    for ln in open(path):
        t = ln.split()
        if not t: continue
        if t[0] == 'o': cur = t[1]; parts.setdefault(cur, [])
        elif t[0] == 'v': V.append(tuple(map(float, t[1:4])))
        elif t[0] == 'f':
            idx = [int(s.split('/')[0]) - 1 for s in t[1:]]
            for i in range(1, len(idx) - 1): parts[cur].append((idx[0], idx[i], idx[i + 1]))
    return V, parts

def sub(a, b): return (a[0]-b[0], a[1]-b[1], a[2]-b[2])
def cross(a, b): return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])
def norm(a):
    l = math.sqrt(a[0]**2 + a[1]**2 + a[2]**2) or 1
    return (a[0]/l, a[1]/l, a[2]/l)

def build(name, fn, cols):
    V, parts = read_obj(os.path.join(D, fn))
    P = [(x, z, -y) for (x, y, z) in V]
    pal = list(dict.fromkeys(cols.values()))
    out = bytearray(); ntri = 0
    for pn, tris in parts.items():
        if pn not in cols: continue
        ci = pal.index(cols[pn])
        fn_ = [norm(cross(sub(P[b], P[a]), sub(P[c], P[a]))) for a, b, c in tris]
        inc = {}
        for ti, tr in enumerate(tris):
            for v in tr: inc.setdefault(v, []).append(ti)
        for ti, tr in enumerate(tris):
            n0 = fn_[ti]
            for v in tr:
                s = [0, 0, 0]
                for tj in inc[v]:
                    m = fn_[tj]
                    if m[0]*n0[0] + m[1]*n0[1] + m[2]*n0[2] >= CREASE:
                        s[0] += m[0]; s[1] += m[1]; s[2] += m[2]
                n = norm(s)
                p = P[v]
                out += struct.pack('<hhhbbbB', *(max(-32767, min(32767, round(c * 2000))) for c in p), *(round(c * 127) for c in n), ci)
            ntri += 1
    return pal, base64.b64encode(bytes(out)).decode(), ntri

js = ['// généré par tools/sculta_build.py à partir des modèles Sculta de tools/sculta (ne pas modifier à la main)', 'const SCM={']
tot = 0
for name, (fn, cols) in MODELS.items():
    pal, b64, n = build(name, fn, cols)
    tot += len(b64)
    js.append(f" {name}:{{c:{pal!r},d:'{b64}'}},".replace("'#", "'#"))
    print(f'{name}: {n} triangles, {len(b64)} car.')
js.append('};')
open(os.path.join(os.path.dirname(__file__), 'sculta_models.js'), 'w', encoding='utf-8').write('\n'.join(js) + '\n')
print('total', tot)
