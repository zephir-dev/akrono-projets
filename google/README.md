# Lecture des MASTER par Google (option C)

Ce dossier contient le programme Google (Apps Script) qui lit un MASTER V2 et en tire l'état des lieux, sans Claude ni Chrome pendant la lecture. Ce document dit exactement ce que fait Google, avec quels droits, et ce qui sort.

**Statut : test du 01/12/2026 réussi** sur 4 MASTER V2 (64 à 75 onglets), un MASTER par appel, en lecture seule. Pour trois d'entre eux, le résultat est identique, champ par champ, à celui de la lecture par Chrome avec le même code. Pour le quatrième, seul le nombre d'actions sans échéance diffère d'une lecture par Chrome plus ancienne, faite avant que les échéances écrites en mois (« Décembre 2026 ») soient comprises. Rien n'est encore branché sur le classeur de l'équipe.

**Version 2, publiée le 01/12/2026 à 18 h 38 à la même adresse :** lecture par l'API Google Docs au lieu de `DocumentApp`, avec des droits en lecture seule (vérifiés dans la vue d'ensemble du projet après autorisation). Avant publication, elle a été comparée à la version 1 dans une même exécution, élément par élément, sur 5 MASTER V2 (64 à 75 onglets) : aucune différence.

## En une phrase

Quand quelqu'un ouvre l'adresse du programme, Google ouvre le MASTER demandé avec le compte de cette personne. Il lit ses onglets, applique les mêmes contrôles que la page d'état des lieux, et renvoie un résumé en texte à ce navigateur. Il n'écrit rien, ne garde rien et n'envoie rien ailleurs.

## Qui fait quoi

| Acteur | Rôle |
|---|---|
| La personne qui ouvre l'adresse | Déclenche la lecture. Le programme s'exécute avec **son** compte Google : il ne peut ouvrir que les MASTER auxquels elle a accès. |
| Les serveurs de Google | Exécutent le programme, dans le compte Google Workspace de Kéméo. Le MASTER ne quitte pas Google. |
| Le navigateur de la personne | Reçoit le résumé (un texte JSON) et l'affiche. |
| Claude, s'il est utilisé | Ouvre l'adresse dans Chrome à la place de la personne (par exemple à la fin de /tdb) et lit le résumé affiché. Seul ce résumé passe par Anthropic, jamais le MASTER. |

## Ce qui se passe, étape par étape

Un appel ressemble à `https://script.google.com/a/macros/<domaine>/s/<identifiant>/exec?id=<identifiant du MASTER>`. Google exécute alors la fonction `doGet` :

1. **Date de modification.** `DriveApp.getFileById(id).getLastUpdated()` : Google donne la date de dernière modification du fichier. Elle servira plus tard à ne relire que les MASTER modifiés.
2. **Lecture.** `Docs.Documents.get(id, { includeTabsContent: true, fields })` (service avancé « Google Docs API ») renvoie le document, côté Google. Le filtre `fields` ne demande que le titre des onglets, le texte, le style de titre des paragraphes et la structure des tableaux : sans lui, Google renvoie toute la mise en forme et la lecture est deux à trois fois plus lente. Le programme n'appelle aucune fonction de modification. Vérifié le 01/12/2026 (version 1) : un MASTER relu deux fois garde la même date de modification.
3. **Parcours des onglets.** Les onglets de premier niveau, puis leurs sous-onglets (`childTabs`), sur trois niveaux. Pour chaque onglet, le programme prend son titre et son contenu.
4. **Mise à plat du contenu.** Pour chaque élément du contenu, le programme garde seulement :
   - les titres, avec leur niveau (Titre 1 à Titre 6) ;
   - le texte des paragraphes et des listes ;
   - le texte de chaque case des tableaux.
   
   Une puce intelligente donne le texte qu'elle affiche (nom d'une personne, titre d'un lien, date). Le programme ignore les images, la mise en forme, les commentaires et les suggestions.
5. **Recherche des parties utiles**, par leur nom, comme dans le modèle V2 :

| Partie du MASTER | Ce qui est lu | Ce qui est gardé |
|---|---|---|
| Onglet PLANNING DU PROJET, lignes « clé : valeur » en tête | Tout le bandeau | Responsable du projet chez Kéméo, mise en production visée, date de dernière mise à jour. Le référent du client n'est pas gardé. |
| Titre « Jalons par module » (Rétroplanning) | Le tableau | Les périodes de chaque module (C, P, R, Recette, G, M). |
| Titre « Périmètre par module » | Le tableau | Module, date de mise en service, avancement (160 caractères au plus). |
| Titres « Côté client » et « Côté Kéméo » (Intervenants) | Première colonne : les noms | Rien. Les noms servent seulement, en mémoire, à classer chaque responsable côté client ou côté Kéméo, et à masquer ces noms dans les textes. |
| Onglet ACTIONS ET ENGAGEMENTS | Le premier tableau | Texte de l'action (180 caractères au plus, noms masqués), côté du responsable, échéance, état. Le nom du responsable n'est pas gardé. |
| Onglets « CR DU JJ/MM/AAAA » | Leurs titres | Les dates. Dans le plus récent, la rubrique « Prochaine réunion » (300 caractères au plus, noms masqués). |
| Onglet ANOMALIES ET ÉVOLUTIONS | Le tableau qui a les colonnes Priorité et État | Priorité et état de chaque ligne. Les titres des anomalies ne sont pas gardés. |

Les autres onglets (modules, règles de gestion, points à confirmer, décisions…) sont parcourus à l'étape 3 mais rien n'en est gardé.

6. **Contrôles.** Exactement ceux de la page d'état des lieux, avec le même code (voir `regles/controles.md`) :
   - action en retard ;
   - compte rendu manquant ;
   - mise en service dépassée ;
   - mise en production dépassée.
   
   S'y ajoutent les actions à échéance dans les sept jours, les actions ouvertes par côté, les actions sans échéance lisible, la phase de chaque module et le nombre d'anomalies ouvertes.
7. **Réponse.** Le programme renvoie un texte JSON au navigateur, puis s'arrête. La mémoire est libérée : rien n'est conservé d'un appel à l'autre.

## Ce que contient la réponse

Nom du document, date de modification, nombre d'onglets lus (leurs titres seulement avec `&titres=1` dans l'adresse), version du code (`version_code`, qui dit quel code a répondu), responsable chez Kéméo, mise en production visée, date de mise à jour du bandeau, prochaine réunion, parties introuvables, date de lecture, dernier compte rendu, nombres de comptes rendus et d'actions, alertes (type, constat, côté, date, retard), actions à venir, actions ouvertes par côté, actions sans échéance, phases des modules, anomalies ouvertes et bloquantes, durées de lecture.

Aucun nom de personne du côté du client n'en sort : ils sont remplacés par « [client] », ceux de l'équipe par « [Kéméo] », et un prénom présent des deux côtés par « [nom] ». Seul le nom du responsable chez Kéméo, pris dans le bandeau, est rendu.

## Ce que le programme ne fait jamais

Vérifiable dans `dist/Code.gs` : les seuls services Google appelés sont `DriveApp.getFileById().getLastUpdated()`, `Docs.Documents.get()` (lecture), `Utilities.formatDate()` (dates) et `ContentService.createTextOutput()` (la réponse). Le programme :
- n'écrit dans aucun document, aucun classeur, aucun fichier ;
- n'envoie aucun mail et n'appelle aucune adresse extérieure ;
- ne stocke rien (pas de mémoire entre deux appels, pas de cache) ;
- n'écrit aucun journal du contenu lu ;
- ne tourne jamais tout seul : pas de déclencheur, seulement quand quelqu'un ouvre l'adresse.

## Droits demandés par Google

Chaque personne valide les droits une fois, au premier appel. Depuis la version 2, ils sont déclarés dans le manifeste du projet (`appsscript.json`, copie dans ce dossier) au lieu d'être déduits du code :
- **Google Docs en lecture seule** (`auth/documents.readonly`) : lire les MASTER.
- **Google Drive en lecture seule** (`auth/drive.readonly`) : lire la date de modification du fichier.

Version 1, pour mémoire : `DocumentApp.openById` n'existe pas en lecture seule, et Google demandait « voir, modifier, créer et supprimer tous vos documents Google Docs ».

## Traces chez Google

- La page « Exécutions » du projet Apps Script garde, pour son propriétaire, la date, la durée et le résultat (réussi ou en erreur) de chaque appel. Pas le contenu.
- Les ouvertures de MASTER se font au nom de la personne qui appelle : elles peuvent apparaître dans l'historique d'activité du Drive comme ses propres consultations.

## Limites

- **Durée :** Google arrête une exécution au bout de 6 minutes (compte Workspace). Mesuré le 01/12/2026 sur 5 MASTER de 64 à 75 onglets : 12 à 31 secondes par la version 2, contre 16 à 49 secondes par la version 1 dans les mêmes exécutions (28 à 63 secondes par l'API sans filtre de champs). Les durées varient beaucoup d'un appel à l'autre. Un appel par MASTER tient sans peine. Lire tous les MASTER en une seule exécution ne tiendrait pas : 31 projets demanderaient 10 à 20 minutes. L'option C complète devra ne relire que les MASTER modifiés, ne parcourir que les onglets utiles, ou découper la lecture en plusieurs exécutions.
- **Noms des parties :** si le modèle du MASTER change le titre d'un onglet ou d'une section lue (tableau ci-dessus), la partie est signalée dans `manquants` et aucun contrôle n'en est tiré.
- **Format des données :** les dates et l'avancement doivent suivre `regles/conduite-projet.md` pour être compris.

## Installer, mettre à jour, retirer

- **Assembler le code :** `python3 google/construire.py` écrit `google/dist/Code.gs`. Il recopie les contrôles de `plugins/projets/skills/etat-des-lieux/etat.js` et ajoute `google/lecture-google.js`. Un seul code pour la lecture par Chrome et la lecture par Google. Ne jamais modifier `dist/Code.gs` à la main.
- **Tester sans compte Google :** `node google/lecture-google.test.js` lit un MASTER d'exemple décrit comme Google le rend et vérifie le résultat. Les noms des personnes ne doivent pas en sortir.
- **Comparer avec l'ancienne lecture :** `python3 google/construire.py --essai` écrit `dist/Essai.gs` (ajoute `essai.js`). Collé dans le projet sans le publier, il répond sur l'adresse de test (`/dev`) : `&diag=1` compte les sortes d'éléments du MASTER, `&comparer=1` lit le MASTER par les deux voies et renvoie les différences. Jamais publié sur l'adresse `/exec`.
- **Installer :** nouveau projet sur script.google.com, dans le compte Kéméo, coller `dist/Code.gs` ; ajouter le service « Google Docs API » (Services, +, identifiant `Docs` : ce bouton vaut acceptation des conditions des API Google, à faire par la personne) ; afficher le manifeste (Paramètres du projet) et y reprendre `appsscript.json` ; puis Déployer, « Application Web », exécution par l'utilisateur qui accède, accès réservé au domaine Kéméo. Au premier appel, chaque personne autorise les droits ci-dessus ; Google perd alors le `?id=` de l'adresse et répond « paramètre id manquant » : il suffit de rouvrir l'adresse avec l'identifiant.
- **Mettre à jour :** coller le nouveau code, puis Déployer, Gérer les déploiements, modifier le déploiement existant et choisir une nouvelle version. L'adresse ne change pas.
- **Retirer :** archiver le déploiement ou supprimer le projet. Chaque personne peut aussi retirer l'accès dans les autorisations de son compte Google.

## Ce qui n'est pas encore écrit (option C complète)

Décisions attendues au Point MASTER avant d'aller plus loin :
- lire la liste des projets dans l'onglet Projet du classeur ;
- écrire les résultats dans deux onglets (État des lieux, Alertes) ;
- ne relire que les MASTER modifiés depuis la dernière lecture ;
- ajouter un menu « Pilotage » dans le classeur.
