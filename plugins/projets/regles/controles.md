# Contrôles de l'état des lieux

Ce que l'état des lieux vérifie dans chaque MASTER V2. Le code est dans `skills/etat-des-lieux/etat.js` et ses tests dans `etat.test.js` (`node etat.test.js`).

| Alerte | Règle | Lu dans le MASTER |
|---|---|---|
| Action en retard | Action qui n'est ni Fait ni Abandonné, dont l'échéance est passée. Plusieurs dates : la plus tardive fait foi. | Projet > Actions et engagements |
| Compte rendu manquant | Réunion annoncée dans la rubrique « Prochaine réunion » du dernier compte rendu, passée depuis plus de deux jours, sans compte rendu à sa date. | Réunions |
| Mise en service dépassée | Date de mise en service d'un module passée et avancement qui ne commence pas par « Fait ». | Projet > Périmètre > Périmètre par module |
| Mise en production dépassée | Date visée passée alors qu'un module n'est pas Fait. | Planning du projet, bandeau |

Informations affichées sans alerte : phase de chaque module à la date du jour (tableau « Jalons par module »), actions à échéance dans les sept jours, actions ouvertes côté client et côté Kéméo, actions sans échéance lisible, anomalies ouvertes et bloquantes, date de la dernière mise à jour du MASTER.

## Ce qui n'est pas contrôlé (après le POC)

- Dossier du client non conforme (sous-dossiers, noms des documents) : demande de lire le Drive, pas seulement le MASTER.
- Transcription absente pour un compte rendu.
- MASTER non modifié depuis longtemps.
- Critères de passage d'un jalon à Fait.

## Données

Rien n'est écrit dans les MASTER ; les alertes sont reportées sur les fiches du site de suivi, après accord du consultant. Les noms des intervenants servent, dans le navigateur, à classer chaque responsable côté client ou côté Kéméo ; ils ne sont jamais renvoyés et sont masqués dans les textes. Seul le nom du responsable chez Kéméo (bandeau) est repris.
