---
name: nouveau-client
description: Protocole « Nouveau projet » - lancer un projet client de bout en bout, pour un nouveau client ou un client déjà suivi - lire le dossier Drive du client (devis, transcriptions des échanges commerciaux), montrer un aperçu, puis créer ou compléter le dossier et le MASTER V2, inscrire le projet au suivi et vérifier par l'état des lieux. À lancer par le consultant.
disable-model-invocation: true
---

# Nouveau projet : lancer un projet, chez un nouveau client ou un client déjà suivi

**Statut : brouillon du 07/12/2026, revu le 23/12/2026 (demande venue du site de suivi), à valider au Point MASTER.** Ce protocole déroule la partie « Lancer le projet » de `${CLAUDE_PLUGIN_ROOT}/regles/lancer-et-suivre.md`. Avant de commencer, lire ce fichier, puis `gabarit-master-v2.md`, `pratiques.md` et `conduite-projet.md` du même dossier.

Tout du long :
- Rien n'est créé dans le Drive ni écrit dans le MASTER avant l'accord du consultant sur l'aperçu (étape 3).
- Aucun mail ne part ; un mail au client se prépare, le consultant l'envoie.
- Les noms des collaborateurs du client cités en réunion ne sont pas repris ; seuls le référent et les intervenants du projet sont nommés.
- Les fichiers de travail (aperçu, contenu des onglets) restent dans le dossier temporaire de la session, jamais dans le dépôt.

## 1. Recueillir

La demande arrive du site de suivi des projets (bouton « Nouveau projet ») avec le lien du dossier Drive du client, parfois le projet concerné et des remarques. Tout est dans le Drive : lire le dossier et ses sous-dossiers, y repérer les devis et les transcriptions des échanges commerciaux, et les lire en entier. En tirer le client, l'objet et le produit du projet, les modules achetés, les intervenants, ce qui a été dit et promis avant la vente.

**Un nouveau projet n'est pas forcément un nouveau client.** Regarder d'abord ce que le dossier contient déjà :

| Le dossier contient | Cas | Ce qui change |
|---|---|---|
| Ni MASTER ni autre projet | Nouveau client | Suivre toutes les étapes, dans le dossier existant. |
| Déjà un MASTER, ou d'autres devis plus anciens | Nouveau projet d'un client suivi | Ne créer ni dossier ni MASTER : le projet s'ajoute au MASTER existant (périmètre, intervenants, actions, compte rendu). Ne toucher à rien de ce qui concerne les autres projets, et prévenir leur consultant s'il est différent. |

Si plusieurs devis peuvent correspondre au projet demandé, demander lequel avant d'aller plus loin. Demander ensuite au consultant, en une seule fois, seulement ce que les documents ne disent pas (responsable chez Kéméo, date de la réunion de lancement, mise en production visée).

Le dossier du client existe toujours avant la demande : c'est là que l'équipe dépose les documents du projet. Ne jamais créer un second dossier pour le même client. Sans lien de dossier, le demander. S'il ne contient ni devis ni transcription, s'arrêter et le dire.

## 2. Préparer l'aperçu

Lire les devis et les notes. Vérifier quel est le dernier modèle « MASTER Client AKRONO V2 » dans `_METHODE (A lire)`.

Publier une page d'aperçu qui montre tout ce qui sera créé ou écrit :
- le dossier, ses trois sous-dossiers, le nom de chaque fichier rangé, le nom du MASTER ;
- le bandeau du Planning du projet ;
- le périmètre par module d'après les devis (modules achetés numérotés, devis cité), et ce qui passe hors périmètre ;
- les intervenants, côté client et côté Kéméo ;
- le compte rendu de lancement : points abordés, décisions avec leur état, demandes hors périmètre, prochaine réunion ;
- les actions et engagements : responsable, échéance au format JJ/MM/AAAA, état. Une échéance que personne n'a donnée est une proposition, dite comme telle. Un sujet à examiner s'écrit « Étudier … », jamais comme une promesse ;
- les anomalies et demandes du client, les jalons connus ;
- les questions numérotées sur ce qui est incertain (devis signé ou non, décision actée ou à confirmer, date manquante), avec un bouton qui copie toutes les réponses.

Corriger les notes automatiques avant de s'en servir : elles déforment les noms (« Chrono » pour Akrono, « Camille » pour Kammi) et se contredisent parfois entre le détail et les décisions. Signaler chaque correction dans l'aperçu.

## 3. Attendre l'accord

Reporter les réponses et les corrections du consultant dans l'aperçu. Si elles changent beaucoup de choses, le montrer de nouveau. Ne passer à l'étape 4 qu'après un accord clair.

## 4. Créer dans le Drive

Si un MASTER existe déjà dans le dossier, passer le point 4 et le compléter, même s'il vient d'être créé par un collègue. Ne ranger que les documents qui ne le sont pas encore, et ne déplacer un document déposé par un collègue qu'avec l'accord du consultant.

1. Dans le dossier du client, les sous-dossiers 97_COMPTABILITE, 98_TRANSCRIPTIONS et 99_DOCUMENTS CLIENTS qui manquent. Le dossier lui-même garde son nom.
2. Chaque devis dans 99_DOCUMENTS CLIENTS : `CLIENT_PROPOSITION OBJET_AAAAMMJJ.pdf`, « SIGNEE » ajouté à l'objet si le PDF porte la signature, date du classement.
3. Une copie des notes de la réunion dans 98_TRANSCRIPTIONS, sous leur nom d'origine (sans « Copie de »).
4. Une copie du dernier modèle dans le dossier du client : « MASTER CLIENT AKRONO V2 ».

Utiliser le connecteur Google Drive s'il est disponible dans la session et qu'il a le droit de créer ; sinon Chrome, dans un onglet créé pour l'occasion : menu Nouveau, Dossier ; dans un Doc, Fichier, Créer une copie, avec le nom et le dossier de destination. Pour déposer un PDF par Chrome : ouvrir le dossier, ajouter par script un champ fichier à la page, y charger les fichiers avec l'outil de dépôt de fichier, puis envoyer `dragenter`, `dragover` et `drop` (avec ces fichiers) sur l'élément au centre de la liste. Un seul `drop` par lot. Relire le contenu du dossier après chaque dépôt.

## 5. Remplir le MASTER

Un onglet à la fois, dans l'ordre : bandeau, Rétroplanning, Périmètre, Hors périmètre, Actions et engagements, Intervenants, Anomalies et évolutions, puis le compte rendu.

- **Bandeau** : Rechercher et remplacer, portée « Onglet actif » (par défaut : tous les onglets), casse respectée ; retirer le gris italique des zones remplies.
- **Onglets** : écrire le contenu en HTML, à la charte de `gabarit-master-v2.md`. Le mettre dans le presse-papiers en `text/html` juste avant chaque collage (après un vrai clic dans la page), sélectionner de l'ancre jusqu'à la fin de l'onglet (Ctrl+Maj+Fin), coller. Relire le texte de l'onglet et le comparer à la source.
- **Compte rendu** : ouvrir l'onglet CR MODÈLE, le dupliquer par son menu, renommer la copie « CR DU JJ/MM/AAAA », icône 📝, la placer sous Réunions au-dessus des comptes rendus plus anciens, puis la remplir.
- **Modules** : montrer au consultant la liste des onglets de module à déplacer sous Modules hors périmètre ou à supprimer, et n'agir qu'après son accord. Ne jamais supprimer ni réécrire le premier paragraphe d'un titre de module (son image).

## 6. Vérifier

Créer la fiche du projet sur le site de suivi, selon `${CLAUDE_PLUGIN_ROOT}/regles/site-de-suivi.md` : client, produit (`Kammi`, `Labs` ou `Expert`, obligatoire ; s'il n'est pas sûr, le demander), projet, consultant principal, phase `Démarrage`, étapes datées, lien du MASTER et lien du dossier Drive du client. Si le client a déjà une fiche pour ce projet, la compléter. Préremplir le formulaire « Préparer la réunion » de la fiche (documents à lire avant, participants côté client). Ajouter le projet à `~/.config/akrono/projets-pilotage.json`, puis lire le MASTER comme l'étape 2 de la skill `etat-des-lieux` (par Google si `google_exec` est renseigné, sinon par Chrome). Attendu : `manquants` vide, un compte rendu à la date de la réunion, autant d'actions que dans l'aperçu, aucune sans échéance, aucune alerte. Tout écart se corrige dans le MASTER, puis se relit.

## 7. Rendre compte

Donner les liens du dossier et du MASTER, ce qui a été fait étape par étape, et ce qui reste : questions non tranchées, onglets de module à trier, ligne de l'onglet Projet du tableau de bord à ajouter (la proposer, ne l'écrire qu'avec l'accord du consultant). Prévenir que le presse-papiers contient le dernier onglet collé.
