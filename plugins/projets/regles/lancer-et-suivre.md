# Lancer et suivre un projet client : les étapes

**Statut : proposition du 07/12/2026, à valider au Point MASTER du 07/12/2026.** Ce fichier met dans l'ordre ce que disent déjà `pratiques.md`, `gabarit-master-v2.md` et `conduite-projet.md`. Il ne les remplace pas : chaque étape renvoie à la règle qui la fonde, et en cas d'écart c'est la règle qui fait foi.

Origine de chaque étape, comme dans `conduite-projet.md` :
- **Pratique** : déjà appliquée sur les projets en cours ;
- **Nouvelle** : tirée du premier lancement fait avec ce dépôt (01/12/2026), à discuter.

Qui fait quoi : le consultant décide, valide et envoie les mails ; Claude prépare, écrit dans le MASTER après avoir montré ce qui change, range les documents et lit les MASTER.

## 1. Lancer le projet

Quand : à la signature du premier devis, ou juste après la réunion de lancement. Il faut sous la main les devis en PDF, les notes ou l'enregistrement de la réunion de lancement, et le nom du référent chez le client.

| # | Étape | Où | Origine | Règle |
|---|---|---|---|---|
| 1 | Créer le dossier « CLIENT AKRONO » avec 97_COMPTABILITE, 98_TRANSCRIPTIONS et 99_DOCUMENTS CLIENTS. Nom du client tel que sur le devis ; si l'espace Akrono porte un autre nom (ancien nom de la société), l'ajouter entre parenthèses pour retrouver le dossier. | Drive partagé AKRONO PROJETS | Pratique ; Nouvelle pour le second nom | `conduite-projet.md`, Le dossier du client |
| 2 | Ranger chaque devis dans 99_DOCUMENTS CLIENTS, un fichier par devis : `CLIENT_PROPOSITION OBJET_AAAAMMJJ.pdf`, avec « SIGNEE » dans l'intitulé quand le PDF porte la signature. | 99_DOCUMENTS CLIENTS | Pratique pour le nommage ; Nouvelle pour un fichier par devis et « SIGNEE » | `conduite-projet.md`, Le dossier du client |
| 3 | Ranger les notes et la transcription de la réunion dans 98_TRANSCRIPTIONS, sous leur nom d'origine. Les relire avant de s'en servir : la prise de notes automatique déforme les noms (« Chrono » pour Akrono, « Camille » pour Kammi) et se contredit parfois entre le détail et les décisions. | 98_TRANSCRIPTIONS | Pratique ; Nouvelle pour la relecture | `conduite-projet.md` ; `pratiques.md`, Pendant la réunion |
| 4 | Copier le dernier modèle « MASTER Client AKRONO V2 » dans le dossier, sous le nom « MASTER CLIENT AKRONO V2 ». Vérifier qu'il s'agit du modèle du mois. | Dossier du client | Pratique | `pratiques.md`, Le MASTER |
| 5 | Remplir le bandeau du Planning du projet : client, responsable chez Kéméo, référent du client, mise en production visée, date de dernière mise à jour. | Planning du projet | Pratique | `conduite-projet.md`, Le MASTER, seule source |
| 6 | Écrire le périmètre d'après les devis : les modules achetés, numérotés par ordre d'importance, chacun avec son devis. Les modules non retenus passent dans Hors périmètre et leur onglet sous Modules hors périmètre. L'onglet d'un sujet sans objet chez le client est supprimé. | Projet > Périmètre | Pratique | `pratiques.md`, Le MASTER ; `gabarit-master-v2.md`, Onglets |
| 7 | Remplir les intervenants : chaque personne qui porte une action, rangée côté client ou côté Kéméo. | Projet > Intervenants | Nouvelle | L'état des lieux s'en sert pour compter les actions de chaque côté (`controles.md`). |
| 8 | Écrire le compte rendu de la réunion de lancement : dupliquer « CR MODÈLE » en « CR DU JJ/MM/AAAA » sous Réunions, et le finir par « Prochaine réunion ». | Réunions | Pratique | `pratiques.md`, Après la réunion |
| 9 | Écrire les actions et engagements : une ligne par action, avec son responsable et son échéance au format JJ/MM/AAAA. N'écrire que ce qui a été dit : un sujet à examiner s'écrit « Étudier … », jamais comme une promesse au client. | Projet > Actions et engagements | Pratique ; Nouvelle pour « Étudier » | `conduite-projet.md`, Le MASTER, seule source |
| 10 | Noter les corrections et les demandes du client. | Anomalies et évolutions | Pratique | `pratiques.md`, Après la réunion |
| 11 | Poser les jalons déjà connus (C, P, R, Recette client, M) ; les autres restent en zone à remplir. | Planning du projet > Rétroplanning | Pratique | `conduite-projet.md`, Jalons |
| 12 | Ajouter le projet à la liste de l'état des lieux (`~/.config/akrono/projets-pilotage.json`), puis lire le nouveau MASTER. Attendu : aucune partie manquante et aucune alerte. | Poste du consultant | Nouvelle | Skill `etat-des-lieux` |
| 13 | Ajouter le client à l'onglet Projet du tableau de bord Kéméo, avec le lien du MASTER. | KEMEO Tableau de bords | Pratique, tant que l'équipe garde cet onglet (voir les questions ouvertes) | |

Les étapes 5 à 11 sont préparées puis montrées au consultant ; elles ne sont écrites dans le MASTER qu'après son accord.

## 2. À chaque réunion

Le détail est dans `pratiques.md` (Avant, Pendant et Après la réunion).

| Moment | À faire | Origine |
|---|---|---|
| Avant | Relire le MASTER, les actions ouvertes et les mails reçus depuis la dernière réunion ; préparer l'ordre du jour et les questions. Invitation titrée « Client x Akrono ». | Pratique |
| Pendant | Enregistrer. Commencer par les engagements de la réunion précédente. Reformuler chaque règle donnée par le client. Dire et noter toute demande hors périmètre. Mettre les questions complexes sur une page de questions. | Pratique |
| Après, dans les deux jours | Écrire le compte rendu sous Réunions, fini par « Prochaine réunion » avec sa date. | Pratique pour la rubrique ; Nouvelle pour le délai |
| Après | Mettre à jour les onglets des modules (règles, points à confirmer, décisions), les actions et engagements (état, nouvelles actions, échéances) et les anomalies. | Pratique |
| Après | Commencer l'avancement de chaque module par son état : « Fait », « En cours » ou « À faire ». Mettre à jour la date du bandeau. | Nouvelle pour l'état en premier mot |
| Après | Ranger l'enregistrement et la transcription dans 98_TRANSCRIPTIONS, et les documents reçus, renommés, dans 99_DOCUMENTS CLIENTS. | Pratique |
| Après | Préparer le mail de compte rendu ou de relance ; le consultant l'envoie lui-même. Relancer le client trois jours après un engagement non tenu. | Pratique |

## 3. Chaque lundi, avant le Point MASTER

| À faire | Origine |
|---|---|
| Lancer `/projets:etat-des-lieux` et ouvrir la page publiée. | Nouvelle |
| Corriger chaque alerte dans le MASTER (action faite mais pas cochée, échéance à revoir, compte rendu à écrire), jamais dans la page. | Nouvelle |
| Porter au Point MASTER ce qui ne se règle pas seul : client qui ne répond pas, date de mise en production à revoir. | Nouvelle |

## Questions ouvertes pour le Point MASTER

- **Clore un projet** : aucune règle aujourd'hui. Qu'est-ce qui le marque ? Le dernier compte rendu, l'état « Fait » de tous les modules, un MASTER archivé, la sortie de la liste de l'état des lieux ?
- **Prochaine réunion pas encore fixée** : que mettre dans la rubrique du compte rendu ? Sans date, l'état des lieux ne peut pas signaler un compte rendu manquant.
- **Onglet Projet du tableau de bord** : le garder à côté de l'état des lieux, ou le remplacer comme proposé le 01/12/2026 ?
