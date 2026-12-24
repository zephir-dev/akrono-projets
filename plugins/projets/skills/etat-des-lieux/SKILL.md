---
name: etat-des-lieux
description: État des lieux des projets clients Akrono lu dans les MASTER V2 - actions en retard, comptes rendus manquants, échéances de module dépassées, phase de chaque module - publié en page HTML. À lancer à la demande, par exemple avant le Point MASTER.
disable-model-invocation: true
---

# État des lieux des projets

Rien n'est écrit dans les MASTER ni dans le Drive. Seule écriture : les alertes sur les fiches du site de suivi, après accord (étape 5). Les règles appliquées sont dans `${CLAUDE_PLUGIN_ROOT}/regles/controles.md`.

## Prérequis

- Claude in Chrome connecté, et un compte Google qui a accès au Drive partagé AKRONO PROJETS.
- La liste des projets dans `~/.config/akrono/projets-pilotage.json`, **hors du dépôt** (elle contient des noms de clients) :

```json
{ "auteur": "Prénom NOM", "page": "", "google_exec": "", "projets": [ { "client": "NOM COURT", "master": "<identifiant du Google Doc du MASTER V2>" } ] }
```

Si le fichier manque, demander au consultant les clients et les liens de leurs MASTER V2, puis le créer. `page` reçoit l'adresse de la page publiée au premier passage. `google_exec` est facultatif : l'adresse `/exec` du programme Google de lecture (voir `google/README.md` du dépôt) ; vide, la lecture se fait par Chrome.

## Déroulé

1. Lire la liste des projets et le script `${CLAUDE_PLUGIN_ROOT}/skills/etat-des-lieux/etat.js`. Créer un dossier de travail daté (dossier temporaire de la session) avec un sous-dossier `lectures`.
2. Pour chaque projet, dans un onglet Chrome du groupe de la session, lire le MASTER par Google si `google_exec` est renseigné, sinon par Chrome.

   **Par Google** (un MASTER par appel, 10 à 35 secondes chacun) :
   - ouvrir `<google_exec>?id=<master>` ;
   - Google répond en redirigeant vers `script.googleusercontent.com` : attendre que l'onglet y soit arrivé avant de lire la page, sinon l'outil refuse la lecture (« Security check failed ») ; attendre et relire l'état de l'onglet, sans relancer l'appel ;
   - lire la page entière (`get_page_text`) : c'est le résumé en JSON ; vérifier qu'il n'a pas de champ `erreur` ; noter `version_code` (il dit quel code a répondu) ;
   - écrire ce JSON dans `lectures/<client>.json`, en ajoutant `"client"` et `"master"` comme ci-dessous ;
   - si l'onglet ne se stabilise pas (redirections en boucle, lecture refusée à chaque essai) : ouvrir `https://script.google.com/home` dans l'onglet, puis appeler l'adresse depuis la page avec `javascript_tool` : `window.__r = await fetch('<google_exec>?id=<master>', {credentials: 'same-origin'}).then(r => r.text())`, et lire `window.__r` par tranches de 900 caractères comme pour la lecture par Chrome ;
   - premier appel d'un consultant : Google affiche un écran d'autorisation. Le consultant l'accepte lui-même, Claude ne clique jamais dessus. Après l'autorisation, Google perd le `?id=` et répond « paramètre id manquant » : rouvrir l'adresse avec l'identifiant.

   **Par Chrome** :
   - ouvrir `https://docs.google.com/document/u/0/d/<master>/mobilebasic` (tout le MASTER sur une seule page) ;
   - passer à `javascript_tool` le contenu **complet** de `etat.js`, sans le modifier ; il renvoie la longueur du résumé ;
   - lire le résumé par tranches qui ne se recouvrent pas : `window.__etat.slice(0, 900)`, `window.__etat.slice(900, 1800)`, et ainsi de suite (l'outil coupe les réponses longues) ;
   - écrire le JSON recomposé dans `lectures/<client>.json`, en ajoutant `"client"` et `"master": "https://docs.google.com/document/d/<master>/edit"` ; vérifier qu'il se relit (`python3 -c "import json,sys;json.load(open(sys.argv[1]))" <fichier>`).
   Une page Google Docs refuse l'analyse d'un autre document : lire les MASTER un par un, ne pas chercher à contourner cette protection.
3. Assembler la page : `python3 ${CLAUDE_PLUGIN_ROOT}/skills/etat-des-lieux/rendre.py <travail>/lectures <travail>/etat-des-lieux.html "<auteur>" "<version des règles>"`. Version des règles : la date de copie notée en tête de `regles/gabarit-master-v2.md`.
4. Publier la page avec l'outil Artifact. Si `page` est renseigné, publier sur cette adresse (la lire d'abord avec `action: "read"` dans une nouvelle conversation) ; sinon publier, puis inscrire l'adresse dans `page`.
5. Reporter les alertes sur le site de suivi, selon `${CLAUDE_PLUGIN_ROOT}/regles/site-de-suivi.md`. Sans fichier d'accès au site, passer cette étape et le dire.
   - Lire les projets du site et retrouver la fiche de chaque MASTER lu : celle dont le champ `master` contient l'identifiant du MASTER. Un MASTER sans fiche, ou une fiche sans lien de MASTER : le signaler, ne rien créer.
   - Préparer pour chaque fiche le champ `alertes` : une ligne par famille d'alerte, avec son nombre et l'élément le plus ancien, par exemple « 2 actions en retard, la plus ancienne au 08/12 » ; 600 caractères au plus ; aucun nom de collaborateur du client. Un MASTER lu sans alerte donne un champ vide, ce qui date le contrôle. Un MASTER non lu ou en lecture partielle : ne rien envoyer pour cette fiche.
   - Montrer le tableau des fiches et de ce qui va y être écrit, attendre l'accord du consultant, envoyer `alertes` seul, puis relire.
6. Rendre compte en quelques lignes : le lien, le nombre d'alertes par famille, les projets en lecture partielle (champ `manquants`), et rappeler qu'une alerte fausse se corrige dans le MASTER, pas dans la page.

## Si quelque chose bloque

- Un MASTER ne s'ouvre pas : droits Drive du compte, ou identifiant faux ; le projet est signalé « non lu », jamais retiré en silence.
- `manquants` non vide : la partie du MASTER n'a pas été trouvée (titre d'onglet ou de section différent du modèle V2) ; le dire, sans déduire d'alerte de cette partie.
- Tester les contrôles sans navigateur : `node ${CLAUDE_PLUGIN_ROOT}/skills/etat-des-lieux/etat.test.js`.
