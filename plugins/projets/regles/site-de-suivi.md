# Le site de suivi des projets

**Statut : proposé le 23/12/2026, complété le 24/12/2026 (phase, météo, point d'avancement, dossier, alertes, historique), à valider au Point MASTER.**

Le site https://projets.kammi.io porte une fiche par projet : client, produit, consultant principal, phase, météo, point d'avancement, prochaine étape côté Kéméo et côté client avec leurs dates, cible de mise en production, liens du MASTER et du dossier Drive. Il remplace le classeur « PILOTAGE PROJETS AKRONO » et l'ancienne page « Mes projets ». Le MASTER du client reste la référence du détail.

Aucune donnée de collaborateur d'un client sur le site.

## Qui fait quoi

| Qui | Accès | Ce qu'il fait |
|---|---|---|
| Le consultant | Son prénom et son mot de passe | Voit ses projets (« Mes projets »), ceux de l'équipe en tableau (« Tous les projets ») et le « Point du lundi » ; modifie phase, météo, point d'avancement, statut, étapes et dates, clôt ou rouvre un projet, lance une action par un bouton qui copie un texte à coller dans Claude. |
| Claude | Le jeton du consultant | Lit tous les projets, crée une fiche, modifie tous les champs d'une fiche, préremplit les formulaires d'action. |

## L'accès de Claude

Le fichier `~/.config/akrono/suivi-projets.env` (droits 600) contient deux lignes : `SUIVI_URL=https://projets.kammi.io` et `SUIVI_JETON=<jeton>`. L'administrateur du site remet le jeton au consultant, une seule fois.

- S'il manque : donner au consultant une commande à lancer lui-même dans son terminal, adaptée à son système, qui lui demande le jeton sans l'afficher et écrit le fichier avec des droits réservés à son compte. Lui dire de la lancer dans un terminal ordinaire, pas dans Claude Code, et attendre qu'il confirme. Le jeton ne passe ainsi pas par la conversation. Si le consultant l'a déjà collé dans la conversation, écrire le fichier avec, sans le répéter. Vérifier ensuite par une lecture.
- Ne jamais afficher ni répéter le jeton, ni dans le chat ni dans une commande visible : le lire depuis le fichier (`set -a; . ~/.config/akrono/suivi-projets.env; set +a`).
- Une réponse 401 : le jeton est faux ou a été renouvelé ; en demander un nouveau à l'administrateur.

Chaque appel porte l'en-tête `Authorization: Bearer $SUIVI_JETON` ; les envois sont en JSON.

| Appel | Effet |
|---|---|
| `GET $SUIVI_URL/api/projets` | `moi` (le prénom du compte) et `projets` : tous les projets de l'équipe, clos compris. |
| `POST $SUIVI_URL/api/projets` | Crée une fiche ; renvoie son `id`. `client`, `produit` et `principal` obligatoires. |
| `POST $SUIVI_URL/api/projets/<id>` | Modifie les champs envoyés, et eux seuls. |

## Les champs d'une fiche

| Champ | Contenu |
|---|---|
| `client` | Nom court du client. |
| `produit` | `Kammi`, `Labs` ou `Expert`, rien d'autre. |
| `projet` | Objet du projet en quelques mots. |
| `principal`, `renfort` | Prénoms. `principal` doit être écrit comme l'identifiant du consultant sur le site, sinon le projet n'apparaît pas dans ses projets. |
| `phase` | `Démarrage`, `Ateliers`, `Paramétrage`, `Recette`, `Production` ou `Suivi`, ou vide. C'est elle qui sert aux filtres. |
| `meteo` | `En bonne voie`, `À surveiller` ou `Bloqué`, ou vide. |
| `point` | Point d'avancement : une phrase pour l'équipe. Le site note tout seul sa date et son auteur (`point_date`, `point_par`, en lecture). |
| `statut` | Texte libre, deux ou trois mots, pour préciser la phase. |
| `cible` | Mise en production visée, texte libre. |
| `etape_kemeo`, `etape_kemeo_date` | Ce que Kéméo doit faire ensuite, et pour quand. |
| `etape_client`, `etape_client_date` | Ce qu'on attend du client, et pour quand. |
| `client_dabord` | Vrai quand l'action du client doit précéder celle de Kéméo. |
| `reprise`, `commentaire` | État de la reprise des données ; une phrase au plus pour un collègue. |
| `master` | Lien du MASTER, commençant par `https://docs.google.com/`, ou vide. |
| `dossier` | Lien du dossier Drive du client, commençant par `https://drive.google.com/`, ou vide. Claude seulement. |
| `alertes` | Alertes relevées dans le MASTER par l'état des lieux, une par ligne, ou vide quand il n'y en a pas. Claude seulement. Chaque envoi, même vide, date le contrôle (`alertes_date`, en lecture). |
| `clos` | Vrai quand le projet est terminé : il sort des listes et reste dans la vue « Clos » de « Tous les projets », d'où il peut être rouvert. |
| `preparation` | Préremplissage des formulaires d'action, en modification seulement : `{"<nom de l'action>": {"<titre de la question>": "<réponse>"}}`, avec les noms et les titres tels que la fiche les affiche (par exemple « Préparer la réunion »). L'envoi remplace tout le préremplissage de la fiche. |

Les dates sont au format `JJ/MM/AAAA`, ou vides. Un texte fait 600 caractères au plus. Une erreur 400 nomme le champ refusé.

## Règles

- Avant de créer une fiche, lire les projets et vérifier que ce projet de ce client n'y est pas déjà, sans tenir compte de la casse, des accents ni d'un article. Un client peut avoir plusieurs fiches, une par projet.
- Ne pas modifier la fiche d'un projet dont un autre consultant est principal, sauf demande du consultant.
- Après une action qui change l'état d'un projet (réunion, compte rendu, jalon), proposer la mise à jour de sa fiche : statut, prochaines étapes et dates.
- Ne pas déduire la phase ni la météo du statut d'une fiche existante : les proposer au consultant, qui tranche.
- Chaque changement est gardé dans l'historique de la fiche, avec son auteur : un envoi fait par Claude y apparaît sous « Prénom (Claude) ».
- Relire la fiche après chaque écriture.
