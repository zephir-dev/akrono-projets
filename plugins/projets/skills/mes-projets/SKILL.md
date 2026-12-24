---
name: mes-projets
description: Où en sont les projets du consultant sur le site de suivi - ses projets en cours, la prochaine étape côté Kéméo et côté client avec leurs dates, les étapes dépassées ou sans date - et mise à jour d'une fiche après une action. À lancer à la demande (« où en sont mes projets », « mets à jour la fiche »), et à la fin de toute action qui change l'état d'un projet.
---

# Mes projets

Lire d'abord `${CLAUDE_PLUGIN_ROOT}/regles/site-de-suivi.md` : accès, champs et règles du site. Sans fichier d'accès, proposer `/projets:initialiser-mes-projets`.

## Faire le point

1. Lire les projets du site. Garder ceux dont `principal` est `moi` et qui ne sont pas clos ; à la demande, ceux où le consultant est en renfort ou ceux de toute l'équipe.
2. Rendre compte en un tableau : client, produit, phase, météo, prochaine étape de chaque côté avec sa date, cible. Mettre en tête les projets bloqués et les étapes dépassées, puis les étapes sans date, puis les cibles dépassées. Signaler les fiches sans phase ni météo, celles qui portent des alertes du MASTER, et celles que personne n'a modifiées depuis plus de 21 jours.
3. Finir par le lien du site : le détail et les boutons d'action y sont.

## Mettre à jour une fiche

Après une réunion, un compte rendu ou un jalon :

1. Montrer ce qui change, champ par champ, ancienne et nouvelle valeur : phase, météo, point d'avancement (une phrase qui dit où en est le projet), statut, étapes, dates, cible. Après une réunion, proposer toujours un nouveau point d'avancement.
2. Attendre l'accord du consultant, puis envoyer ces champs seulement.
3. Relire la fiche.

Un projet terminé se clôt par `clos`, sur demande du consultant seulement.
