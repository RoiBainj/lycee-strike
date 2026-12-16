# Construit les sons du jeu (site/s/*.wav) à partir des packs CC0 téléchargés
# et des sons de synthèse (sfx/render, faits par game-sfx/sfx.py depuis sfx/patches).
# Usage : python tools/sfx_build.py <dossier des packs> <sortie site/s>
# Sources (toutes CC0) : voir sfx/CREDITS.md
import sys, os, glob, json
import numpy as np, soundfile as sf
from scipy.signal import resample_poly

PK, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
RENDER = os.path.join(HERE, '..', 'sfx', 'render')
os.makedirs(OUT, exist_ok=True)
for f in glob.glob(os.path.join(OUT, '*.wav')): os.remove(f)

G = 'guns/'
K = 'x_RPGsounds_Kenney/OGG/'
I = 'x_kenney_interfaceSounds/Audio/'
C = 'x_150gameeffectsounds/'
# nom de sortie, fichier source, début (s, None = tout), durée max (s), cible (dB : 'peak' = crête, sinon RMS du passage le plus fort)
T = [
 # vrais tirs (Free Firearm Sound Library) : coup isolé + écho naturel
 ('g_ar_1', G+'D_24P.wav', .55, .5, ('g', -16)), ('g_ar_2', G+'D_24P.wav', 3.91, .5, ('g', -16)),
 ('g_ar_3', G+'C_27P.wav', 1.17, .45, ('g', -16)), ('g_ar_4', G+'C_27P.wav', 6.72, .45, ('g', -16)),
 ('g_smg_1', G+'P_22P.wav', 1.74, .4, ('g', -16)),
 ('g_pis_1', G+'X_31P.wav', 1.08, .55, ('g', -17)), ('g_pis_2', G+'X_31P.wav', 5.24, .55, ('g', -17)),
 ('g_rev_1', G+'S_11P.wav', .59, .7, ('g', -16)), ('g_rev_2', G+'S_11P.wav', 4.91, .7, ('g', -16)),
 ('g_snp_1', G+'W_24P.wav', .75, 1.0, ('g', -14)), ('g_snp_2', G+'W_24P.wav', 5.37, 1.0, ('g', -14)),
 ('g_snp_3', G+'T_17P.wav', .86, 1.0, ('g', -14)), ('g_snp_4', G+'T_17P.wav', 4.25, 1.0, ('g', -14)),
 # pas, réception, coups
 ('step_1', K+'footstep00.ogg', None, .3, -20), ('step_2', K+'footstep01.ogg', None, .3, -20),
 ('step_3', K+'footstep03.ogg', None, .3, -20), ('step_4', K+'footstep06.ogg', None, .3, -20),
 ('step_5', K+'footstep07.ogg', None, .3, -20), ('step_6', K+'footstep08.ogg', None, .3, -20),
 ('land_1', K+'bookPlace1.ogg', None, .3, -16), ('land_2', K+'bookPlace3.ogg', None, .3, -16),
 ('hurt_1', C+'01_combat_melee/impact_punch_medium_000_48kHz_16bit_0.36s_bd322da3_s02.wav', None, .4, -14),
 ('hurt_2', C+'01_combat_melee/impact_punch_medium_001_48kHz_16bit_0.35s_bfeb7339_s02.wav', None, .4, -14),
 ('hurt_3', C+'01_combat_melee/impact_punch_medium_002_48kHz_16bit_0.42s_212c5895_s02.wav', None, .4, -14),
 ('hurt_4', C+'01_combat_melee/impact_punch_medium_003_48kHz_16bit_0.36s_a434f34d_s02.wav', None, .4, -14),
 ('punch_1', C+'01_combat_melee/impact_punch_heavy_000_48kHz_16bit_0.65s_8fb58ba7_s02.wav', None, .5, -13),
 ('punch_2', C+'01_combat_melee/impact_punch_heavy_002_48kHz_16bit_0.46s_565485a1_s02.wav', None, .5, -13),
 ('punch_3', C+'01_combat_melee/impact_punch_heavy_003_48kHz_16bit_0.47s_2546df80_s02.wav', None, .5, -13),
 # explosions
 ('boom_1', C+'03_explosions_destruction/explosion_crunch_000_48kHz_16bit_0.78s_e875be4e_s04.wav', None, 1.4, -11),
 ('boom_2', C+'03_explosions_destruction/explosion_crunch_001_48kHz_16bit_1.36s_5803a7f0_s04.wav', None, 1.4, -11),
 ('boom_3', C+'03_explosions_destruction/explosion_crunch_003_48kHz_16bit_1.55s_4b973e9c_s04.wav', None, 1.4, -11),
 ('rumble_1', C+'03_explosions_destruction/low_frequency_explosion_001_48kHz_16bit_1s_a63b8c61_s04.wav', None, 1.0, -13),
 # arme : rechargement, changement, chargeur vide
 ('rl_out', K+'metalLatch.ogg', None, .3, -19), ('rl_in', K+'metalClick.ogg', None, .45, -19),
 ('swap', K+'beltHandle1.ogg', None, .3, -21), ('empty', 'x_residue-sfx/residue-sfx/emptyclip.ogg', None, .1, -20),
 # interface et récompenses
 ('ui', I+'confirmation_002.ogg', None, .6, -19), ('kill', I+'glass_002.ogg', None, .2, -19),
 ('head', I+'glass_001.ogg', None, .3, -18), ('hit', I+'tick_004.ogg', None, .1, -24),
 ('click', I+'click_002.ogg', None, .05, -24), ('pick', I+'drop_002.ogg', None, .25, -18),
 ('coins', K+'handleCoins.ogg', None, .85, -20),
]

def mono(path):
    d, sr = sf.read(path, always_2d=True)
    x = d.mean(1)
    if sr == 96000: x, sr = resample_poly(x, 1, 2), 48000
    return x, sr

def onset(x, sr, t):
    # vrai début du coup : premier échantillon à -30 dB du maximum, dans les 40 ms autour de t
    a, b = max(0, int((t - .02) * sr)), int((t + .04) * sr)
    w = np.abs(x[a:b]); i = np.argmax(w > w.max() * .03)
    return max(0, a + i - int(.002 * sr))

def mom(x, sr):
    n = int(.4 * sr)
    if len(x) <= n: return np.sqrt((x ** 2).mean())
    c = np.convolve(x ** 2, np.ones(n) / n, 'valid')
    return np.sqrt(c.max())

CEIL = 10 ** (-1.5 / 20)
def finish(x, sr, target):
    x = x - x.mean()
    if isinstance(target, tuple):
        # tirs : niveau visé, au plus +7 dB au-dessus de la crête, crêtes arrondies (limiteur doux)
        g = min(10 ** (target[1] / 20) / (mom(x, sr) + 1e-12), CEIL / np.abs(x).max() * 10 ** (7 / 20))
        x = CEIL * np.tanh(x * g / CEIL)
    else:
        x = x * 10 ** (target / 20) / (mom(x, sr) + 1e-12)
        pk = np.abs(x).max()
        if pk > CEIL: x = x / pk * CEIL
    # coupe la queue sous -55 dB puis fondus anti-clic
    lvl = np.abs(x) > 10 ** (-55 / 20); last = len(x) - np.argmax(lvl[::-1]) if lvl.any() else len(x)
    x = x[:max(last, int(.02 * sr))]
    fi, fo = int(.001 * sr), min(len(x) // 3, int(.04 * sr))
    x[:fi] *= np.linspace(0, 1, fi); x[-fo:] *= np.linspace(1, 0, fo) ** 2
    return x

SR = 32000
def save(path, x, sr):
    from math import gcd
    g = gcd(SR, sr); y = resample_poly(x, SR // g, sr // g)
    pk = np.abs(y).max()
    if pk > CEIL: y = y / pk * CEIL
    sf.write(path, y, SR, subtype='PCM_16')

for name, src, t, L, target in T:
    x, sr = mono(os.path.join(PK, src))
    if t is None:
        a = np.abs(x); s = max(0, int(np.argmax(a > a.max() * .03)) - int(.002 * sr))
    else: s = onset(x, sr, t)
    x = finish(x[s:s + int(L * sr)].copy(), sr, target)
    save(os.path.join(OUT, name + '.wav'), x, sr)
for f in sorted(glob.glob(os.path.join(RENDER, '*.wav'))):
    x, sr = sf.read(f)
    save(os.path.join(OUT, os.path.basename(f)), x, sr)
names = sorted(os.path.splitext(os.path.basename(f))[0] for f in glob.glob(os.path.join(OUT, '*.wav')))
tot = sum(os.path.getsize(os.path.join(OUT, n + '.wav')) for n in names)
print(len(names), 'sons,', round(tot / 1024), 'Ko')
print(json.dumps(names))
