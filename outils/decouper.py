#!/usr/bin/env python3
"""Découpe les répliques trop longues (plus de LIMITE caractères) en deux ou trois cases de texte, à une fin de phrase,
pour garder des cases de la taille de celles des premiers chapitres (environ 100 à 120 caractères).
Ne touche ni aux textes calculés (fonctions), ni aux coupures qui casseraient des guillemets « ».
Usage : python3 outils/decouper.py data/ch9/*.js"""
import re, sys
LIMITE = 200

def coupes(t):
    pts = [m.end() for m in re.finditer(r'(?<=[.!?…»])\s+(?=[A-ZÀÂÉÈÊÎÔÙÛÇ«—])', t)]
    ok = []
    for p in pts:
        a = t[:p]
        if a.count('«') != a.count('»'): continue
        if p < 60 or len(t) - p < 50: continue
        ok.append(p)
    return ok

def decoupe(t):
    if len(t) <= LIMITE: return [t]
    pts = coupes(t)
    if not pts: return [t]
    n = 3 if len(t) > 380 else 2
    res, debut = [], 0
    for k in range(1, n):
        cible = len(t) * k / n
        cands = [p for p in pts if p > debut + 50]
        if not cands: break
        p = min(cands, key=lambda p: abs(p - cible))
        res.append(t[debut:p].strip()); debut = p
    res.append(t[debut:].strip())
    return [r for r in res if r]

STR = r'"((?:[^"\\]|\\.)*)"'
def traite(s):
    n = 0
    def rep(m, prefixe, texte, suffixe=')'):
        nonlocal n
        parts = decoupe(texte)
        if len(parts) == 1: return m.group(0)
        n += len(parts) - 1
        return ', '.join(f'{prefixe}"{p}"{suffixe}' for p in parts)
    s = re.sub(r'\b(N|P)\(' + STR + r'\)', lambda m: rep(m, m.group(1) + '(', m.group(2)), s)
    s = re.sub(r'\b(D|V)\(("[^"]*", )("[^"]*", )?' + STR + r'\)', lambda m: rep(m, m.group(1) + '(' + m.group(2) + (m.group(3) or ''), m.group(4)), s)
    s = re.sub(r'\bA\(("[^"]*", )' + STR + r'\)', lambda m: rep(m, 'A(' + m.group(1), m.group(2)), s)
    return s, n

for f in sys.argv[1:]:
    s = open(f, encoding='utf-8').read()
    s2, n = traite(s)
    open(f, 'w', encoding='utf-8').write(s2)
    print(f, '+', n, 'cases')
