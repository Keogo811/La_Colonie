#!/usr/bin/env python3
"""Extrait ou remplace les répliques (D, A, V, P) d'un chapitre.
  python3 outils/repliques.py extraire data/ch9 > repliques.txt
  python3 outils/repliques.py remplacer data/ch9 remplacements.json
Le fichier de remplacements associe un identifiant (fichier:numéro) au nouveau texte ; "" supprime la réplique."""
import re, sys, glob, json, os
MOTIF = re.compile(r'\b(D|V)\("([^"]*)", (?:"([^"]*)", )?"((?:[^"\\]|\\.)*)"\)|\bA\("([^"]*)", "((?:[^"\\]|\\.)*)"\)|\bP\("((?:[^"\\]|\\.)*)"\)')
def items(s):
    for m in MOTIF.finditer(s):
        if m.group(1): yield m, m.group(2), m.start(4), m.end(4)
        elif m.group(5) is not None: yield m, 'ADEL', m.start(6), m.end(6)
        else: yield m, 'PENSEE', m.start(7), m.end(7)
mode, dossier = sys.argv[1], sys.argv[2]
fichiers = sorted(glob.glob(dossier + '/*.js'))
if mode == 'extraire':
    for f in fichiers:
        s = open(f).read(); b = os.path.basename(f)[:2]
        for k, (m, qui, a, z) in enumerate(items(s)):
            print(f'{b}:{k} {qui}: {s[a:z]}')
else:
    rep = json.load(open(sys.argv[3]))
    for f in fichiers:
        s = open(f).read(); b = os.path.basename(f)[:2]
        L = list(items(s)); n = 0
        for k in reversed(range(len(L))):
            cle = f'{b}:{k}'
            if cle not in rep: continue
            m, qui, a, z = L[k]; t = rep[cle].replace('"', '\\"')
            if t == '': s = s[:m.start()] + 'null' + s[m.end():]
            else: s = s[:a] + t + s[z:]
            n += 1
        open(f, 'w').write(s); print(f, n)
