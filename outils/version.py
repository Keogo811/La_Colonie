#!/usr/bin/env python3
"""Tamponne une version dans index.html : ?v=... sur chaque script et feuille de style (pour que les navigateurs
ne gardent pas d'anciens fichiers en cache), et le numéro affiché sur l'écran titre.
Usage : python3 outils/version.py 8.2"""
import re, sys, pathlib
v = sys.argv[1]
p = pathlib.Path(__file__).resolve().parent.parent / 'index.html'
s = p.read_text(encoding='utf-8')
s = re.sub(r'((?:src|href)="(?:js|data|css)/[^"?]+)(\?v=[^"]*)?"', lambda m: f'{m.group(1)}?v={v}"', s)
s = re.sub(r'<span id="version">[^<]*</span>', f'<span id="version">version {v}</span>', s)
p.write_text(s, encoding='utf-8')
print('index.html : version', v)
