---
name: etat-des-lieux
description: État des lieux des projets clients Akrono lu dans les MASTER V2 - actions en retard, comptes rendus manquants, échéances de module dépassées, phase de chaque module - publié en page HTML. À lancer à la demande, par exemple avant le Point MASTER.
disable-model-invocation: true
---

# État des lieux des projets

Lecture seule : rien n'est écrit dans les MASTER ni dans le Drive. Les règles appliquées sont dans `${CLAUDE_PLUGIN_ROOT}/regles/controles.md`.

## Prérequis

- Claude in Chrome connecté, et un compte Google qui a accès au Drive partagé AKRONO PROJETS.
- La liste des projets dans `~/.config/akrono/projets-pilotage.json`, **hors du dépôt** (elle contient des noms de clients) :

```json
{ "auteur": "Prénom NOM", "page": "", "projets": [ { "client": "NOM COURT", "master": "<identifiant du Google Doc du MASTER V2>" } ] }
```

Si le fichier manque, demander au consultant les clients et les liens de leurs MASTER V2, puis le créer. `page` reçoit l'adresse de la page publiée au premier passage.

## Déroulé

1. Lire la liste des projets et le script `${CLAUDE_PLUGIN_ROOT}/skills/etat-des-lieux/etat.js`. Créer un dossier de travail daté (dossier temporaire de la session) avec un sous-dossier `lectures`.
2. Pour chaque projet, dans un onglet Chrome du groupe de la session :
   - ouvrir `https://docs.google.com/document/u/0/d/<master>/mobilebasic` (tout le MASTER sur une seule page) ;
   - passer à `javascript_tool` le contenu **complet** de `etat.js`, sans le modifier ; il renvoie la longueur du résumé ;
   - lire le résumé par tranches qui ne se recouvrent pas : `window.__etat.slice(0, 900)`, `window.__etat.slice(900, 1800)`, et ainsi de suite (l'outil coupe les réponses longues) ;
   - écrire le JSON recomposé dans `lectures/<client>.json`, en ajoutant `"client"` et `"master": "https://docs.google.com/document/d/<master>/edit"` ; vérifier qu'il se relit (`python3 -c "import json,sys;json.load(open(sys.argv[1]))" <fichier>`).
   Une page Google Docs refuse l'analyse d'un autre document : lire les MASTER un par un, ne pas chercher à contourner cette protection.
3. Assembler la page : `python3 ${CLAUDE_PLUGIN_ROOT}/skills/etat-des-lieux/rendre.py <travail>/lectures <travail>/etat-des-lieux.html "<auteur>" "<version des règles>"`. Version des règles : la date de copie notée en tête de `regles/gabarit-master-v2.md`.
4. Publier la page avec l'outil Artifact. Si `page` est renseigné, publier sur cette adresse (la lire d'abord avec `action: "read"` dans une nouvelle conversation) ; sinon publier, puis inscrire l'adresse dans `page`.
5. Rendre compte en quelques lignes : le lien, le nombre d'alertes par famille, les projets en lecture partielle (champ `manquants`), et rappeler qu'une alerte fausse se corrige dans le MASTER, pas dans la page.

## Si quelque chose bloque

- Un MASTER ne s'ouvre pas : droits Drive du compte, ou identifiant faux ; le projet est signalé « non lu », jamais retiré en silence.
- `manquants` non vide : la partie du MASTER n'a pas été trouvée (titre d'onglet ou de section différent du modèle V2) ; le dire, sans déduire d'alerte de cette partie.
- Tester les contrôles sans navigateur : `node ${CLAUDE_PLUGIN_ROOT}/skills/etat-des-lieux/etat.test.js`.
