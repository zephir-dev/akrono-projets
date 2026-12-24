---
name: developpements
description: Suivi des développements demandés par les clients sur le site de suivi - relever l'avancement depuis les tickets des développeurs (ClickUp, GitHub) et proposer la mise à jour des fiches, inscrire une demande ou rattacher un client à un développement déjà suivi. À lancer à la demande (« où en sont les développements », « relève les développements », « note cette demande de développement »), par exemple avant le point du lundi.
---

# Développements

Lire d'abord `${CLAUDE_PLUGIN_ROOT}/regles/site-de-suivi.md`, partie « Les développements » : accès, champs et règles. Sans fichier d'accès, proposer `/projets:initialiser-mes-projets`.

Le site ne remplace pas l'outil des développeurs : la fiche dit à un consultant où en est ce que son client attend, et renvoie au ticket pour le détail.

## Relever l'avancement

1. Lire les développements du site. Garder ceux qui ne sont ni « Livré » ni « Écarté » ; à la demande, seulement ceux des clients du consultant.
2. Pour chacun qui porte un lien de ticket, lire le ticket :
   - GitHub : par `gh`. Une issue : `gh issue view <lien> --json state,title,assignees,milestone,closedAt`. Une pull request : `gh pr view <lien> --json state,title,assignees,milestone,mergedAt,isDraft`. Sans `gh` ou sans accès au dépôt, par le Chrome du consultant.
   - ClickUp : par le Chrome du consultant, connecté à son compte. Ouvrir le lien, attendre l'affichage, relever le statut, la personne assignée et l'échéance. ClickUp peut afficher les dates au format mois/jour/année : vérifier avant de recopier. L'échéance d'une tâche n'est pas forcément la date de livraison au client : la proposer, sans l'écrire d'office.
   - Ticket illisible (pas d'accès, page vide) : le dire dans le compte rendu et ne rien proposer pour cette fiche.
3. Proposer, fiche par fiche, ce qui change : état, développeur, livraison prévue, version, et un dernier point d'une phrase. Montrer l'ancienne et la nouvelle valeur, et le statut lu dans le ticket tel qu'il est écrit.
4. Attendre l'accord du consultant, puis envoyer les seuls champs retenus. Relire les fiches.
5. Rendre compte : fiches mises à jour, fiches inchangées, tickets illisibles, fiches sans ticket.

### Du statut du ticket à l'état de la fiche

Les statuts d'un ticket sont ceux de l'outil et changent d'une équipe à l'autre : ne pas les traduire d'office. Proposer l'état le plus proche et laisser le consultant trancher.

- Un ticket fermé ou une pull request fusionnée ne veut pas dire « Livré » : « Livré » se dit quand le client peut s'en servir en production. Sans preuve de la mise en production (version publiée, mot du développeur), proposer « En recette ».
- Un ticket en attente du client reste « En cours » ou « En recette », avec l'attente écrite dans le dernier point.
- Ne jamais proposer « Retenu » ni « Écarté » à partir d'un ticket : c'est un arbitrage, pas un avancement.

## Inscrire une demande

Une demande de client notée sur le site entre « À arbitrer » : elle est notée, rien n'est promis au client.

1. Ne jamais inscrire de soi-même ce qu'un client demande dans une réunion, un mail ou un MASTER. Lister les demandes relevées et demander au consultant, une par une, s'il veut les inscrire.
2. Avant de créer une fiche, lire les développements et chercher le même besoin sur le même produit, sans tenir compte de la casse ni des accents. S'il existe, proposer d'y rattacher le client plutôt que de créer un doublon.
3. Montrer ce qui sera écrit : titre, produit, besoin en quelques phrases, client demandeur, importance. Attendre l'accord, envoyer, relire.
4. Dans tout écrit au client, ne rien annoncer sur un développement « À arbitrer ».
