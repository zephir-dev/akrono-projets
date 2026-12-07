// node etat.test.js : contrôles sur des données d'exemple, sans navigateur.
const assert = require('node:assert/strict');
const { echeance, periode, controler, jour, fmt, anonymiseur } = require('./etat.js');

const J = (s) => { const [d, m, y] = s.split('/').map(Number); return jour(y, m, d); };

assert.equal(fmt(echeance('01/12 et 10/12/2026')), '10/12/2026');
assert.equal(echeance('à définir'), null);
assert.equal(echeance('31/02/2026'), null);
assert.equal(fmt(echeance('Décembre 2026')), '31/12/2026');
assert.equal(fmt(echeance('fin decembre 2026')), '31/12/2026');
assert.equal(fmt(echeance('Février 2028')), '29/02/2028');
assert.equal(echeance('à fixer'), null);
assert.equal(fmt(echeance('Avant janvier 2027')), '31/12/2026'); // avant un mois : fin du mois précédent
assert.equal(fmt(echeance('avant mars 2028')), '29/02/2028');
assert.equal(fmt(echeance('Avant fin décembre 2026')), '31/12/2026'); // avant la fin du mois : fin de ce mois
assert.deepEqual(periode('du 05/10 au 12/10/2026').map(fmt), ['05/10/2026', '12/10/2026']);
assert.deepEqual(periode('du 20/12 au 10/01/2027').map(fmt), ['20/12/2026', '10/01/2027']);
assert.deepEqual(periode('01/01/2027').map(fmt), ['01/01/2027', '01/01/2027']);

const lec = {
  mep: '01/12/2026 (premier lot)',
  actions: [
    { action: 'Envoyer le fichier', cote: 'Client', echeance: '20/11/2026', etat: 'À faire' },
    { action: 'Paramétrer', cote: 'Kéméo', echeance: '03/12/2026', etat: 'En cours' },
    { action: 'Déjà fait', cote: 'Kéméo', echeance: '01/11/2026', etat: 'Fait' },
    { action: 'Abandonnée', cote: 'Client', echeance: '01/11/2026', etat: 'Abandonné' },
    { action: 'Sans date', cote: 'Client', echeance: 'à définir', etat: 'À faire' }
  ],
  perimetre: [
    { module: '01 Collaborateurs', mise_en_service: '25/11/2026', avancement: 'Fait ; deux contrats à corriger' },
    { module: '02 Calendrier', mise_en_service: '28/11/2026', avancement: 'En cours' }
  ],
  jalons: [
    ['Module', 'C', 'Réalisation P', 'Réalisation R', 'Recette client', 'G', 'M'],
    ['Collaborateurs', 'du 05/10 au 12/10/2026', 'du 07/10 au 19/10/2026', 'Sans objet', 'du 19/10 au 30/11/2026', 'date', '01/12/2026'],
    ['Calendrier', 'du 05/10 au 19/10/2026', 'du 08/10 au 20/12/2026', 'du 08/10 au 05/12/2026', 'du 07/12 au 20/12/2026', 'date', '01/01/2027']
  ],
  anomalies: [{ priorite: 'Bloquant', etat: 'À faire' }, { priorite: 'Normal', etat: 'Fait' }]
};
const r = controler(lec, J('01/12/2026'));
assert.deepEqual(r.alertes.map(a => a.famille), ['Action en retard', 'Mise en service dépassée']);
assert.equal(r.alertes[0].retard, 11);
assert.equal(r.avenir.length, 1);
assert.equal(r.sans_date, 1);
assert.deepEqual(r.ouvertes, { Client: 2, 'Kéméo': 1 });
assert.equal(r.modules[0].phase, 'M');
assert.equal(r.modules[1].phase, 'P et R');
assert.equal(r.modules[0].etapes, 'pp-p-e');
assert.deepEqual(r.colonnes, ['C', 'P', 'R', 'Recette', 'G', 'M']);
assert.deepEqual(r.anomalies, { ouvertes: 1, bloquantes: 1 });
// La mise en production du 01/12 n'est pas encore dépassée le 01/12 ; elle l'est le lendemain.
assert.ok(controler(lec, J('02/12/2026')).alertes.some(a => a.famille === 'Mise en production dépassée'));
// Compte rendu manquant : deux jours de délai après la réunion annoncée.
const lr = { prochaine: 'Date 30/11/2026 à 14 h ; reprise des engagements du 18/11/2026', crs: ['23/11/2026'] };
assert.equal(controler(lr, J('02/12/2026')).alertes.length, 0);
assert.equal(controler(lr, J('03/12/2026')).alertes[0].famille, 'Compte rendu manquant');
assert.equal(controler({ ...lr, crs: ['30/11/2026', '23/11/2026'] }, J('05/12/2026')).alertes.length, 0);
// Noms : prénom commun aux deux côtés, nom déjà remplacé jamais relu.
const an = anonymiseur(['Anne CLIENT', 'Paul DURAND'], ['Anne KEMEO']);
assert.equal(an.masque('Envoyer à Anne KEMEO et à Paul'), 'Envoyer à [Kéméo] et à [client]');
assert.equal(an.masque('Voir avec Anne'), 'Voir avec [nom]');
assert.equal(an.cote('Anne CLIENT'), 'Client');
assert.equal(an.cote('Anne KEMEO'), 'Kéméo');
assert.equal(an.cote('Anne'), 'Non identifié');
assert.equal(an.cote('Paul DURAND et Anne KEMEO'), 'Client et Kéméo');
assert.equal(anonymiseur([], []).masque('texte'), 'texte');
console.log('etat.test.js : tout est bon');
