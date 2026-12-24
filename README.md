# akrono-projets

Méthode commune de conduite des projets clients Akrono, distribuée comme plugin Claude Code, et état des lieux des projets lu dans les MASTER V2.

**Statut : POC du 01/12/2026, présenté au Point MASTER du 07/12/2026.**

## À quoi sert l'outil

Aujourd'hui, un projet client vit à plusieurs endroits : le MASTER, l'onglet Projet du tableau de bord, d'anciens suivis, les notes de chaque consultant et les mails. Chacun le mène à sa façon. L'outil répond à trois besoins.

| Besoin | Ce que fait l'outil |
|---|---|
| Mener tous les projets de la même façon | Les règles communes sont dans ce dépôt. Une fois le plugin installé, le Claude de chaque consultant les lit seul dès qu'on travaille sur un projet : MASTER, compte rendu, rangement d'un document, mail au client. Une règle change au Point MASTER, pour tout le monde en même temps. |
| Une seule source par projet | Le MASTER V2 du client : tout ce qui est décidé ou promis y finit, rien n'est recopié ailleurs. |
| Voir où en sont les projets | L'état des lieux lit les MASTER sans rien y écrire et publie une page : actions en retard, comptes rendus manquants, mises en service dépassées, phase de chaque module, actions de la semaine, actions ouvertes côté client et côté Kéméo. On le lance avant le Point MASTER. |

**Pour lancer et suivre un projet, étape par étape : [lancer-et-suivre.md](plugins/projets/regles/lancer-et-suivre.md).**

### Ce qui est prouvé au 07/12/2026

- La lecture des MASTER par Google donne le même résultat que la lecture par Chrome sur cinq MASTER V2, sans les modifier (date de modification inchangée), en 12 à 31 secondes par MASTER.
- Les contrôles de l'état des lieux ont leurs tests (`etat.test.js`).
- Un projet a été lancé de bout en bout le 01/12/2026 : son MASTER a été relu sans partie manquante ni alerte. Les étapes de `lancer-et-suivre.md` sont tirées de ce lancement.

### Ce qui ne l'est pas encore

- Aucun autre consultant n'a installé le plugin.
- La skill `etat-des-lieux` n'a pas tourné telle qu'installée : les lectures du POC ont été faites avec le même script, collé à la main.
- Le lancement s'est fait avec Claude dans Chrome, étape par étape ; aucune skill ne l'automatise.

## Ce que contient le plugin `projets`

| Élément | Rôle |
|---|---|
| `regles/` | Les règles : copie datée de GABARIT et PRATIQUES (le Drive reste la référence), règles communes proposées, étapes pour lancer et suivre un projet, contrôles de l'état des lieux. |
| Skill `methode` | Se charge seule dès qu'on travaille sur un projet client et indique quelle règle lire. |
| Skill `etat-des-lieux` | `/projets:etat-des-lieux` : lit chaque MASTER V2 par Google ou, à défaut, par Chrome, applique les contrôles, publie une page HTML, puis reporte les alertes sur les fiches du site de suivi après accord. Rien n'est écrit dans les MASTER. |
| Skill `developpements` | `/projets:developpements` : relève l'avancement des développements demandés par les clients depuis les tickets (GitHub par `gh`, ClickUp par Chrome), propose la mise à jour des fiches du site de suivi, inscrit une demande après accord. Rien n'est écrit dans les tickets. |
| Skill `nouveau-client` | `/projets:nouveau-client` : protocole de lancement d'un projet, pour un nouveau client ou un client déjà suivi (aperçu, accord du consultant, dossier, documents, MASTER, fiche du site, vérification). On le lance depuis le site de suivi, bouton « Nouveau projet », avec le lien du dossier Drive du client. Brouillon à valider. |
| Skill `initialiser-mes-projets` | `/projets:initialiser-mes-projets` : premier lancement. Range le jeton d'accès de Claude, reprend les projets en cours du consultant depuis l'onglet Projet du tableau de bord et crée leurs fiches sur le site, après son accord. |
| Skill `mes-projets` | `/projets:mes-projets` : où en sont ses projets sur le site, et mise à jour d'une fiche après une action. |
| Site de suivi | https://projets.kammi.io : une fiche par projet (phase, météo, point d'avancement, étapes, historique), « Mes projets », « Tous les projets » en tableau et « Point du lundi ». Accès et champs : [site-de-suivi.md](plugins/projets/regles/site-de-suivi.md). Le code du site n'est pas dans ce dépôt. |
| `google/` (hors plugin) | Lecture des MASTER par Google (Apps Script, droits en lecture seule), mêmes contrôles ; version 2 publiée le 01/12/2026. Ce que fait Google, avec quels droits et ce qui sort : [google/README.md](google/README.md). |

## Installer (une fois par poste)

1. Avoir Claude Code et l'extension Claude in Chrome. Le dépôt est public : aucun compte GitHub n'est nécessaire.
2. Dans Claude Code : `/plugin marketplace add zephir-dev/akrono-projets`, puis `/plugin install projets@akrono-projets`.
3. Dans `/plugin`, onglet des catalogues : activer la mise à jour automatique d'`akrono-projets`. Sans elle : `/plugin marketplace update akrono-projets`.
4. Demander à l'administrateur du site son accès (lien pour choisir son mot de passe) et le jeton de son Claude, puis lancer `/projets:initialiser-mes-projets`.
5. Créer `~/.config/akrono/projets-pilotage.json` (voir la skill `etat-des-lieux`), ou laisser Claude le créer au premier lancement.

## Faire évoluer une règle

Une règle se propose au Point MASTER du lundi. Après validation, elle entre dans `regles/` par une PR qui dit d'où vient la règle et quand elle a été décidée. Pendant le POC, une seule personne fusionne.

## Ce qui n'entre jamais dans ce dépôt

Aucun nom de client, aucune donnée de projet, aucun secret. La liste des projets reste sur le poste (`~/.config/akrono/`) ; les données restent dans le Drive.
