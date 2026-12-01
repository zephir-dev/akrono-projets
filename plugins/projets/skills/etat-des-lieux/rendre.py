#!/usr/bin/env python3
"""Assemble la page d'état des lieux à partir des lectures (une par MASTER).

Usage : rendre.py <dossier des lectures .json> <page.html> "<auteur>" "<version des règles>"
Chaque lecture est le JSON rendu par etat.js, complété des champs « client » et « master » (adresse du MASTER).
"""
import datetime
import json
import pathlib
import sys

src, out, auteur, regles = sys.argv[1:5]
projets = [json.loads(p.read_text()) for p in sorted(pathlib.Path(src).glob('*.json'))]
assert projets, f'aucune lecture dans {src}'
for p in projets:
    for champ in ('client', 'master', 'alertes', 'avenir', 'modules', 'anomalies', 'ouvertes'):
        assert champ in p, f"{p.get('client', '?')} : champ « {champ} » manquant"
donnees = {
    'genere_le': datetime.datetime.now().strftime('%d/%m/%Y à %H h %M'),
    'auteur': auteur,
    'regles': regles,
    'projets': projets,
}
modele = (pathlib.Path(__file__).parent / 'modele-page.html').read_text()
assert '/*__DATA__*/null' in modele
# « </ » échappé pour qu'un texte du MASTER ne ferme jamais la balise script
page = modele.replace('/*__DATA__*/null', json.dumps(donnees, ensure_ascii=False).replace('</', '<\\/'))
pathlib.Path(out).write_text(page)
print(f"{out} : {len(projets)} projets, {sum(len(p['alertes']) for p in projets)} alertes")
