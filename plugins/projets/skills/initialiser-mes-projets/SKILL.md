---
name: initialiser-mes-projets
description: Premier lancement sur le site de suivi des projets - range le jeton d'accès de Claude, puis reprend les projets en cours du consultant depuis l'onglet Projet du tableau de bord Kéméo et crée leurs fiches sur le site, après son accord. À lancer une fois par consultant, quand son compte et son jeton sont prêts ; sans risque si on le relance.
---

# Initialiser mes projets

Lire d'abord `${CLAUDE_PLUGIN_ROOT}/regles/site-de-suivi.md` : accès, champs et règles du site.

Le tableau de bord Kéméo n'est que lu. Rien n'est créé sur le site avant l'accord du consultant sur l'aperçu (étape 4).

## 1. L'accès

Si `~/.config/akrono/suivi-projets.env` manque, faire enregistrer par le consultant le jeton que l'administrateur lui a remis, comme le décrit la règle (une commande qu'il lance dans son terminal), puis attendre sa confirmation. Lire ensuite les projets du site : la réponse donne `moi`, le prénom du compte, et tous les projets déjà présents.

## 2. Lire le tableau de bord

Le classeur « KEMEO Tableau de bords » du Drive partagé AKRONO PROJETS, onglet Projet, en entier. Le connecteur Google Drive n'en rend souvent qu'un extrait : dans ce cas, l'ouvrir dans un onglet Chrome créé pour cela et lire l'export CSV de l'onglet par un `fetch` de `/spreadsheets/d/<id du classeur>/export?format=csv&gid=<gid de l'onglet>` lancé dans la page, puis fermer l'onglet.

Garder les lignes dont « Consultant Principal » est `moi` (sans tenir compte de la casse ni des accents) et dont « Clos » est vide. Dire aussi combien de lignes le citent en renfort, sans les reprendre.

## 3. Préparer les fiches

| Colonne du tableau de bord | Champ du site |
|---|---|
| Client | `client`, tel qu'il est écrit |
| Solution | `produit`, toujours l'un des trois noms entiers `Labs`, `Expert` ou `Kammi` : Ak donne `Labs`, Ex donne `Expert`, Ka donne `Kammi` (deux premières lettres, sans tenir compte de la casse : « AK », « Exp » comptent). Vide ou autre : poser la question, en proposant les trois noms. |
| Projets | `projet` |
| Consultant Principal, Consultant renfort | `principal` = `moi`, `renfort` |
| Statut | `statut`, tel quel. `phase` seulement si le statut la nomme sans doute possible (« Recette », « En production ») ; sinon la laisser vide et la proposer dans l'aperçu. |
| Cible MEP | `cible` |
| Next Step | `etape_client` si la phrase attend quelque chose du client, sinon `etape_kemeo` ; en cas de doute, poser la question |
| Next Step Kéméo | `etape_kemeo` |
| Reprise, Commentaire | `reprise`, `commentaire` (sans le mot « Suivi » final) |

Une date n'est reprise que si elle est écrite en entier dans l'étape ; sinon le champ de date reste vide et le projet sort dans « à dater ». Le lien « Suivi » du commentaire n'est pas un MASTER : chercher le MASTER dans le dossier Drive du client et proposer son lien, ou laisser vide. Renseigner `dossier` avec le lien de ce dossier quand il est trouvé. La météo et le point d'avancement ne viennent pas du tableau de bord : les laisser vides, le consultant les remplit sur le site.

Comparer chaque ligne aux fiches du site, closes ou non, quel que soit leur consultant, sans tenir compte de la casse, des accents ni d'un article. Même client et même projet : déjà présent, à écarter ; le signaler s'il est sous un autre consultant principal. Même client avec un autre projet : le montrer dans l'aperçu et demander s'il faut une seconde fiche.

## 4. Montrer l'aperçu et attendre l'accord

Un tableau, une ligne par projet à créer, avec tous les champs, le produit écrit en toutes lettres (`Labs`, `Expert` ou `Kammi`, jamais le code du tableau de bord ni une abréviation), puis : les projets déjà présents, les questions (produit, côté d'une étape), ce qui manque (date, MASTER). Dès deux questions, les poser dans une page avec un bouton qui copie les réponses. Attendre un accord clair.

## 5. Créer et relire

Créer une fiche par projet, puis relire les projets du site et comparer à l'aperçu.

## 6. Rendre compte

Le nombre de fiches créées, les projets laissés de côté et pourquoi, les étapes sans date. Rappeler que la suite se passe sur le site : « Mes projets » pour dater les étapes, le bouton « Nouveau projet » pour un projet qui démarre.
