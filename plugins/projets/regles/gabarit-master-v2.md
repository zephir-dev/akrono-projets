# Gabarit du MASTER Client AKRONO V2 (copie)

Copie du 01/12/2026 du fichier GABARIT.md, version du 20/11/2026, rangé dans le Drive partagé AKRONO PROJETS, dossier `_METHODE (A lire)/claude`. **Le Drive reste la référence** jusqu'à la décision de l'équipe en Point MASTER ; en cas d'écart, le Drive fait foi.

Différences avec l'original, lu dans l'aperçu du Drive : mise en forme Markdown et numérotation des sections retirée ; noms de clients retirés ; chemin local du code remplacé par « le code d'Akrono Labs » ; deux passages coupés par l'aperçu (texte entre chevrons) complétés et marqués **[complété]**. Relire l'original avant toute décision.

## Le document

Document : Google Doc « MASTER Client AKRONO V2 » (`1TIunz3MuHl83BLF94HteGLygmnPXirc0BF53t9Sx4Os`). C'est un MODÈLE : aucun contenu d'un client (noms de personnes, de sociétés, de logiciels, dates réelles). Il sert, une fois copié pour un client, de cahier des charges, de document de suivi et de cadrage ; le client le lit. Forme très soignée, moderne.

## Règles d'écriture

- Français, pas d'anglicisme, pas de tiret long, pas d'écriture inclusive. Vocabulaire Akrono : « Collaborateur » (pas salarié), « Responsable » (pas manager).
- Aucune liste à puces : des tableaux et des paragraphes courts.
- Zone à remplir : texte gris italique #9CA3AF (ex. « date », « du … au … », « nom », « à compléter »).
- Consigne pour le consultant (à effacer dans le document du client) : paragraphe italique #6B7280 sur fond #F9FAFB, qui commence par « Consigne : ».

## Onglets

- Premier niveau, dans l'ordre : PLANNING DU PROJET, PROJET, REUNIONS, ANOMALIES ET ÉVOLUTIONS, puis un onglet par module, puis MODULES HORS PÉRIMÈTRE, puis CE QU'IL FAUT FAIRE.
- Pas d'onglets d'univers (Temps, Talent, Pulse, Finance, Transverse) : les modules sont à la racine ; l'univers reste en colonne dans le Périmètre.
- Sous PROJET : PÉRIMÈTRE (modules retenus), HORS PÉRIMÈTRE (modules non retenus et autres sujets écartés), ACTIONS ET ENGAGEMENTS, INTERVENANTS.
- MODULES HORS PÉRIMÈTRE reçoit, dans le master du client, les onglets des modules non retenus, et rien d'autre. Un sujet qui ne concerne pas le client : on supprime son onglet.
- Tous les titres d'onglets sont en MAJUSCULES et chaque onglet a une icône.
- Limites de Google Docs : titres d'onglets uniques, trois niveaux d'onglets au plus.

## Charte

- Document « sans pages ».
- Texte normal : Inter 400, 10.5 pt, #374151, interligne 140, espace après 6.
- Titre 1 : HEADING_1, Plus Jakarta Sans 800, 22 pt, #1E1B4B, espace avant 6, après 10, bordure basse 1 pt #E0E7FF (padding 6).
- Titre 2 : HEADING_2, Plus Jakarta Sans 700, 15 pt, #4F39F6, espace avant 18, après 6, bordure gauche 3 pt #4F39F6 (padding 8).
- Tableaux : en-tête fond #F5F0D6, texte #5D4714 gras Inter 10 pt ; corps Inter 10 pt #374151 ; première colonne en gras ; bordures 0.5 pt #E5E7EB ; padding 5 pt ; contenu centré verticalement ; dans les cellules espace après 0 et interligne 120 ; largeur totale 680 pt, colonnes réglées pour éviter les retours à la ligne inutiles.
- Largeurs de référence (680 pt) : Règles de gestion 189, 302, 189 ; Points à confirmer 282, 282, 116 ; Décisions 131, 418, 131 ; Existant dans le logiciel actuel 140, 300, 240.
- Pastilles (texte gras avec fond de texte) : À définir, Non pris, Retiré : fond #F3F4F6 texte #6B7280 ; À faire #E0E7FF / #3730A3 ; En cours #FEF3C7 / #92400E ; Fait, Acheté, Offert, Inclus #DCFCE7 / #166534. Une action sans suite prend l'état « Abandonné » (gris). Pas d'état « Inconnu » : une action sans nouvelle reste « À faire ».
- Application mobile : toujours « Inclus » ; ses fonctions suivent les modules achetés.

## Technique

- Outils : ToolSearch "select:mcp__claude_ai_Google_Docs__read_doc,mcp__claude_ai_Google_Docs__update_doc".
- read_doc échoue sur le modèle entier (trop gros). Pour lire les positions : copier le document dans son propre Drive, supprimer dans la copie une partie des onglets (deleteTab), lire la copie (les identifiants d'onglets et les positions sont ceux du modèle), puis mettre la copie à la corbeille. Pour lire le texte seul : Drive read_file_content.
- La lecture renvoie un JSON énorme : le sauvegarder en fichier dans son propre dossier de travail, travailler en python, ne jamais l'afficher ; vérifier le documentId.
- Plusieurs agents peuvent modifier en même temps des onglets DIFFÉRENTS : ne jamais utiliser requiredRevisionId, mettre tabId sur chaque requête, ne toucher qu'à ses propres onglets. Dans un onglet, écrire de la fin vers le début pour que les positions lues restent justes.
- Toute écriture nouvelle est d'abord essayée sur une copie, relue, puis envoyée à l'identique dans le modèle.
- Onglets : addDocumentTab (title, parentTabId, index, iconEmoji) ; updateDocumentTabProperties pour renommer, changer l'icône ou déplacer (pour remonter un onglet à la racine : fields "parentTabId,index" sans donner parentTabId) ; deleteTab supprime aussi les sous-onglets, donc déplacer d'abord et contrôler.
- Tableaux : insertTable, puis remplir de la dernière cellule à la première. insertTable ajoute un paragraphe vide : le supprimer s'il gêne.
- Onglets de module : le titre 1 commence par une image (icône) : NE JAMAIS supprimer ni réécrire ce paragraphe.
- Vérifier par relecture : texte des cellules, nombre de tableaux, absence de puces, absence de tout mot propre à un client (nom du client, de ses sociétés, de ses logiciels, de ses interlocuteurs, de sa ville, des consultants).

## Gabarit d'un onglet de MODULE

- Titre 1 existant (icône + « Module X ») : inchangé.
- Carte « Ce que fait ce module » : tableau 1 x 1, largeur 680 pt, padding 12 pt, fond = teinte 50 du module, bordure gauche 3 pt = teinte 600, autres bordures 0.5 pt = teinte 100 (ou la teinte 50). Contenu : « Ce que fait ce module » (Plus Jakarta Sans 700, 11 pt, teinte 700, espace après 4) ; une phrase de présentation (Inter 10.5 pt #1E1B4B, espace après 8) ; une à trois lignes « Au quotidien : … », « Gestion : … », « Paramétrage : … » (Inter 10 pt #374151, interligne 130, espace après 3, libellé en gras teinte 700). Source des textes : le code d'Akrono Labs en LECTURE SEULE (lib/admin/app-modules.ts pour le nom et la description, dossier app/module/ **[complété : suite coupée par l'aperçu]**).
- Titre 2 « Périmètre du module », consigne « ajouter une ligne par prestation du contrat rattachée à ce module (connexion, synchronisation, reprise) », puis tableau : Fonction | Dans le projet | Remarque. Une ligne par fonction du module ; « Dans le projet » = pastille « À définir ».
- Titre 2 « Existant chez le client » + tableau 2 colonnes sans en-tête : Logiciel actuel | à compléter ; Données à reprendre | à compléter ; Populations concernées | à compléter.
- Titre 2 « Règles de gestion » + tableau : Règle | Détail | Source (accord, usage, loi) ; 3 lignes vides.
- Titre 2 « Points à confirmer » + tableau : Question | Réponse du client | Répondu le ; 3 lignes ; les questions types à poser à chaque client y sont déjà écrites, réponse vide.
- Titre 2 « Décisions » + tableau : Date | Décision | Prise par ; 3 lignes vides.

## Gabarit d'un SOUS-ONGLET de module (ex. Congés payés, Mutuelle)

Titre 1 = nom du sujet en clair (ex. « Congés payés »), ligne italique grise d'une phrase disant ce que l'onglet décrit, puis les sections Règles de gestion, Points à confirmer et Décisions ci-dessus (sections 5, 6 et 7 de l'original), puis : section 8, Titre 2 « Existant dans le logiciel actuel » + tableau : Point | Dans le logiciel actuel | Retenu pour Akrono ; 3 lignes vides. On y écrit, sujet par sujet, ce que fait le logiciel repris et ce qui est retenu. Pas de carte. Lignes déjà écrites dans « Règles de gestion » : « Effet sur les compteurs » pour une absence (compte pour l'acquisition des congés payés ? réduit les RTT ?) ; « Reprise » pour un compteur (soldes repris de …, arrêtés au …).

## Couleurs des modules (Tailwind 50 / 100 / 600 / 700) et dossier dans le code

violet #F5F3FF #EDE9FE #7C3AED #6D28D9 ; orange #FFF7ED #FFEDD5 #EA580C #C2410C ; red #FEF2F2 #FEE2E2 #DC2626 #B91C1C ; cyan #ECFEFF #CFFAFE #0891B2 #0E7490 ; amber #FFFBEB #FEF3C7 #D97706 #B45309 ; emerald #ECFDF5 #D1FAE5 #059669 #047857 ; sky #F0F9FF #E0F2FE #0284C7 #0369A1 ; teal #F0FDFA #CCFBF1 #0D9488 #0F766E ; indigo #EEF2FF #E0E7FF #4F46E5 #4338CA ; fuchsia #FDF4FF #FAE8FF #C026D3 #A21CAF ; rose #FFF1F2 #FFE4E6 #E11D48 #BE123C.

Plannings violet (plannings) ; Calendrier orange (calendrier) ; Astreintes red (astreintes) ; Espaces cyan (workspace) ; Véhicules amber (vehicles) ; Pointage emerald (pointage) ; Activité sky (activite) ; Notes de frais orange (notes-de-frais) ; Immobilisations orange (immobilisations) ; Préfacturation orange (prefacturation) ; Entretiens teal (entretiens) ; Objectifs amber (objectifs) ; Compétences amber (competence) ; Formation indigo (formation) ; E-learning teal (elearning) ; Pulse fuchsia (pulse) ; Communication indigo (communication) ; Collaborateurs emerald (salaries) ; Organisation rose (organisation) ; Paie teal (paie) ; Intégrations indigo (integrations) ; Application mobile sky (mobile) ; Intelligence artificielle fuchsia (ia).
