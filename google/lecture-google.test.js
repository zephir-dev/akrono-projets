// node google/lecture-google.test.js : la lecture Google donne le même résultat que la lecture Chrome,
// sur un MASTER d'exemple décrit comme Google le rend (onglets, titres, tableaux). Sans compte Google.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const code = fs.readFileSync(path.join(__dirname, 'dist', 'Code.gs'), 'utf8');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(code + '\nthis.resumerOnglets = resumerOnglets; this.jour = jour;', ctx);

const P = texte => ({ type: 'P', niveau: 99, texte });
const H = (n, texte) => ({ type: 'H' + n, niveau: n, texte });
const T = lignes => ({ type: 'TABLE', niveau: 99, lignes, texte: lignes.map(l => l.join(' ')).join(' ') });
const onglets = [
  { titre: 'PLANNING DU PROJET', elements: [P('AKRONO · PROJET CLIENT'), P('CLIENT A'), P('Mise en production visée : 01/12/2026'), P('Responsable du projet chez Kéméo : Prénom KEMEO'), P('Référent du client : Prénom CLIENT'), P('Dernière mise à jour : 24/11/2026')] },
  { titre: 'RÉTROPLANNING', elements: [H(1, 'Rétroplanning'), H(2, 'Jalons par module'), T([['Module', 'C', 'Réalisation P', 'Réalisation R', 'Recette client', 'G', 'M'], ['Calendrier', 'du 05/10 au 19/10/2026', 'du 08/10 au 20/12/2026', 'du 08/10 au 05/12/2026', 'du 07/12 au 20/12/2026', 'date', '01/01/2027']])] },
  { titre: 'PROJET', elements: [] },
  { titre: 'PÉRIMÈTRE', elements: [H(1, 'Périmètre'), H(2, 'Périmètre par module'), T([['Univers', 'Module', 'Périmètre', 'Lot', 'Mise en service', 'Logiciel actuel', 'Avancement'], ['Temps', '02 Calendrier', 'Acheté', 'Premier lot', '28/11/2026', 'Kammi', 'En cours avec Prénom CLIENT']])] },
  { titre: 'ACTIONS ET ENGAGEMENTS', elements: [H(1, 'Actions et engagements'), P('Une ligne par action.'), T([['Action', 'Responsable', 'Échéance', 'Venue de (réunion du)', 'État'], ['Envoyer le fichier à Prénom KEMEO', 'Prénom CLIENT', '20/11/2026', '18/11/2026', 'À faire'], ['Paramétrer', 'Prénom KEMEO', '03/12/2026', '18/11/2026', 'En cours'], ['Fait', 'Prénom KEMEO', '01/11/2026', '', 'Fait'], ['Sans date', 'Prénom CLIENT', 'à fixer', '', 'À faire']])] },
  { titre: 'INTERVENANTS', elements: [H(2, 'Côté client'), T([['Prénom NOM', 'Fonction'], ['Prénom CLIENT', 'RH']]), H(2, 'Côté Kéméo'), T([['Prénom NOM', 'Fonction'], ['Prénom KEMEO', 'Consultant']])] },
  { titre: 'REUNIONS', elements: [] },
  { titre: 'CR MODÈLE', elements: [] },
  { titre: 'CR DU 18/11/2026', elements: [H(1, 'Compte rendu du 18/11/2026'), H(2, '6. Prochaine réunion'), T([['Date', '25/11/2026 à 10 h'], ['Ordre du jour', 'Revue avec Prénom CLIENT']])] },
  { titre: 'ANOMALIES ET ÉVOLUTIONS', elements: [T([['Priorité', 'Sens']]), T([['N°', 'Date', 'Module', 'Type', 'Priorité', 'Titre', 'État'], ['1', '20/11/2026', 'Calendrier', 'Anomalie', 'Bloquant', 'Solde faux', 'À faire']])] }
];
// aller-retour JSON : les tableaux créés dans le contexte vm ne se comparent pas directement
const r = JSON.parse(JSON.stringify(ctx.resumerOnglets(onglets, ctx.jour(2026, 12, 1))));
assert.deepEqual(r.manquants, []);
assert.equal(r.consultant, 'Prénom KEMEO');
assert.equal(r.nb_actions, 4);
assert.equal(r.dernier_cr, '18/11/2026');
assert.deepEqual(r.alertes.map(a => a.famille), ['Action en retard', 'Compte rendu manquant', 'Mise en service dépassée']);
assert.equal(r.alertes[0].texte, 'Envoyer le fichier à [Kéméo]'); // nom masqué
assert.equal(r.alertes[0].cote, 'Client');
assert.equal(r.alertes[2].texte.includes('[client]'), true); // nom masqué dans l'avancement
assert.ok(!JSON.stringify(r).includes('Prénom CLIENT'), 'aucun nom du client ne sort');
assert.equal(r.sans_date, 1);
assert.deepEqual(r.ouvertes, { Client: 2, 'Kéméo': 1 });
assert.equal(r.modules[0].phase, 'P et R');
assert.deepEqual(r.anomalies, { ouvertes: 1, bloquantes: 1 });
console.log('lecture-google.test.js : tout est bon');
