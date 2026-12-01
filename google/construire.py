#!/usr/bin/env python3
"""Assemble le script Google (Code.gs) : contrôles de etat.js + lecture propre à Google.

Usage : python3 google/construire.py  ->  écrit google/dist/Code.gs, à coller dans l'éditeur Apps Script.
"""
import pathlib

racine = pathlib.Path(__file__).resolve().parent
etat = (racine.parent / 'plugins/projets/skills/etat-des-lieux/etat.js').read_text()
debut, fin = etat.index('const JOUR = 864e5;'), etat.index('function lire() {')
controles = etat[debut:fin].rstrip() + '\n'
google = (racine / 'lecture-google.js').read_text()
sortie = racine / 'dist' / 'Code.gs'
sortie.parent.mkdir(exist_ok=True)
sortie.write_text('// Fichier assemblé par google/construire.py : ne pas modifier à la main.\n\n'
                  '// ---- Contrôles, repris de plugins/projets/skills/etat-des-lieux/etat.js ----\n'
                  + controles + '\n// ---- Lecture par Google ----\n' + google)
print(sortie, len(sortie.read_text()), 'caractères')
