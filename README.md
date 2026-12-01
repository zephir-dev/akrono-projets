# akrono-projets

Méthode commune de conduite des projets clients Akrono, distribuée comme plugin Claude Code, et état des lieux des projets lu dans les MASTER V2.

**Statut : POC du 01/12/2026, présenté au Point MASTER du 07/12/2026.**

## Ce que contient le plugin `projets`

| Élément | Rôle |
|---|---|
| `regles/` | Les règles : copie datée de GABARIT et PRATIQUES (le Drive reste la référence), règles communes proposées, contrôles de l'état des lieux. |
| Skill `methode` | Se charge seule dès qu'on travaille sur un projet client et indique quelle règle lire. |
| Skill `etat-des-lieux` | `/projets:etat-des-lieux` : lit chaque MASTER V2 dans Chrome, applique les contrôles, publie une page HTML. Lecture seule. |
| `google/` (hors plugin) | Test de la lecture des MASTER par Google (Apps Script), mêmes contrôles. Ce que fait Google, avec quels droits et ce qui sort : [google/README.md](google/README.md). |

## Installer (une fois par poste)

1. Avoir Claude Code, l'extension Claude in Chrome, et un accès en lecture à `zephir-dev/akrono-projets`.
2. Donner à git l'accès à GitHub : `gh auth login`, puis `gh auth setup-git`.
3. Dans Claude Code : `/plugin marketplace add zephir-dev/akrono-projets`, puis `/plugin install projets@akrono-projets`.
4. Dans `/plugin`, onglet des catalogues : activer la mise à jour automatique d'`akrono-projets` (elle est coupée par défaut pour un catalogue privé). Sans elle : `/plugin marketplace update akrono-projets`.
5. Créer `~/.config/akrono/projets-pilotage.json` (voir la skill `etat-des-lieux`), ou laisser Claude le créer au premier lancement.

## Faire évoluer une règle

Une règle se propose au Point MASTER du lundi. Après validation, elle entre dans `regles/` par une PR qui dit d'où vient la règle et quand elle a été décidée. Pendant le POC, une seule personne fusionne.

## Ce qui n'entre jamais dans ce dépôt

Aucun nom de client, aucune donnée de projet, aucun secret. La liste des projets reste sur le poste (`~/.config/akrono/`) ; les données restent dans le Drive.
