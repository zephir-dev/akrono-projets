#!/usr/bin/env python3
"""Assemble le script Google (Code.gs) : contrôles de etat.js + lecture propre à Google.

Usage : python3 google/construire.py          ->  google/dist/Code.gs, à coller dans l'éditeur Apps Script
        python3 google/construire.py --essai  ->  google/dist/Essai.gs, version d'essai (comparaison des deux lectures)
Le manifeste à coller avec le code est google/appsscript.json.
"""
import datetime
import hashlib
import pathlib
import sys

racine = pathlib.Path(__file__).resolve().parent
essai = '--essai' in sys.argv
etat = (racine.parent / 'plugins/projets/skills/etat-des-lieux/etat.js').read_text()
debut, fin = etat.index('const JOUR = 864e5;'), etat.index('function lire() {')
corps = ('// ---- Contrôles, repris de plugins/projets/skills/etat-des-lieux/etat.js ----\n'
         + etat[debut:fin].rstrip() + '\n\n// ---- Lecture par Google ----\n' + (racine / 'lecture-google.js').read_text())
if essai:
    corps += '\n// ---- Essai : comparaison avec l\'ancienne lecture ----\n' + (racine / 'essai.js').read_text()
# Empreinte du code, renvoyée dans chaque réponse : dit quel code a répondu.
version = datetime.date.today().isoformat() + ' ' + hashlib.sha256(corps.encode()).hexdigest()[:8] + (' essai' if essai else '')
sortie = racine / 'dist' / ('Essai.gs' if essai else 'Code.gs')
sortie.parent.mkdir(exist_ok=True)
sortie.write_text('// Fichier assemblé par google/construire.py : ne pas modifier à la main.\n'
                  f"const VERSION_CODE = '{version}';\n\n" + corps)
print(sortie, len(sortie.read_text()), 'caractères ;', version)
