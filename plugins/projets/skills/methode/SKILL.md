---
name: methode
description: Méthode commune de conduite des projets clients Akrono (mise en place, évolution, migration) - lancement d'un projet, MASTER V2, réunions et comptes rendus, dossier Drive du client, écriture au client, contrôles de l'état des lieux. À charger dès qu'on travaille sur un projet client Akrono - lancer un nouveau projet, créer ou mettre à jour un MASTER, écrire un compte rendu, préparer une réunion client, ranger un document du client, préparer un mail au client.
---

# Méthode commune des projets clients Akrono

Les règles sont dans le dossier `regles` du plugin. Lire celles qui concernent la tâche avant d'agir :

| Tâche | À lire |
|---|---|
| Lancer un projet, ou savoir quoi faire à chaque réunion et chaque lundi | `${CLAUDE_PLUGIN_ROOT}/regles/lancer-et-suivre.md`, puis la règle citée à chaque étape. Pour un nouveau client, proposer au consultant la commande `/projets:nouveau-client`. |
| Créer, compléter ou mettre en forme un MASTER | `${CLAUDE_PLUGIN_ROOT}/regles/gabarit-master-v2.md` puis `${CLAUDE_PLUGIN_ROOT}/regles/pratiques.md` |
| Préparer une réunion, écrire un compte rendu, relancer le client | `${CLAUDE_PLUGIN_ROOT}/regles/pratiques.md` puis `${CLAUDE_PLUGIN_ROOT}/regles/conduite-projet.md` |
| Ranger un document du client, passer un MASTER en V2 | `${CLAUDE_PLUGIN_ROOT}/regles/conduite-projet.md` |
| Écrire un mail ou une page pour le client | `${CLAUDE_PLUGIN_ROOT}/regles/conduite-projet.md` (rubrique « Écrire au client ») |
| Lire ou mettre à jour la fiche d'un projet sur le site de suivi | `${CLAUDE_PLUGIN_ROOT}/regles/site-de-suivi.md`. Premier lancement : `/projets:initialiser-mes-projets` ; faire le point : `/projets:mes-projets`. |
| Comprendre une alerte de l'état des lieux | `${CLAUDE_PLUGIN_ROOT}/regles/controles.md` |

## Ce qui vaut toujours

- Le MASTER du client est la seule source : ce qui est décidé ou promis y finit. Un autre fichier de suivi ne le remplace pas.
- Aucun mail ne part sans la validation du consultant ; aucune modification d'un MASTER sans lui montrer d'abord ce qui change.
- Français, sans anglicisme, sans tiret long, sans écriture inclusive ; « collaborateur », « responsable ».
- Une règle à changer ou à ajouter se propose au Point MASTER du lundi ; elle entre dans ce dépôt après validation.

`gabarit-master-v2.md` et `pratiques.md` sont des copies datées : le Drive (`_METHODE (A lire)/claude`) reste la référence tant que l'équipe n'a pas décidé du contraire. Si la date du Drive est plus récente, le signaler et suivre le Drive.
