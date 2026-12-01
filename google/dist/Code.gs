// Fichier assemblé par google/construire.py : ne pas modifier à la main.

// ---- Contrôles, repris de plugins/projets/skills/etat-des-lieux/etat.js ----
const JOUR = 864e5;
const FINI = /^\s*(fait|abandonn|termin|livr|sans objet)/i;

// Jour (nombre de jours depuis 1970) d'une date valide, sinon null.
function jour(y, m, d) {
  const t = new Date(Date.UTC(y, m - 1, d));
  return t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? t.getTime() / JOUR : null;
}
const fmt = n => new Date(n * JOUR).toISOString().slice(0, 10).split('-').reverse().join('/');

// Dates d'un texte, dans l'ordre ; une date sans année prend celle de la date suivante (« du 05/10 au 12/10/2026 »).
function datesDe(s) {
  const f = [...String(s || '').matchAll(/(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?/g)].map(m => [+m[1], +m[2], m[3] ? +m[3] : null]);
  let y = null;
  for (let i = f.length - 1; i >= 0; i--) { if (f[i][2]) y = f[i][2]; else f[i][2] = y; }
  return f.filter(x => x[2]).map(([d, m, yy]) => jour(yy, m, d)).filter(x => x !== null);
}
// « Décembre 2026 », « fin décembre 2026 » : dernier jour du mois, pour ne jamais signaler un retard trop tôt.
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
function moisDe(s) {
  return [...String(s || '').toLowerCase().matchAll(/(janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre)\s+(\d{4})/g)]
    .map(m => { const i = MOIS.findIndex(x => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '') === m[1].normalize('NFD').replace(/[\u0300-\u036f]/g, '')); return Date.UTC(+m[2], i + 1, 0) / JOUR; }); // jour 0 du mois suivant = dernier jour du mois
}
// Plusieurs dates : la plus tardive fait foi.
const echeance = s => { const d = [...datesDe(s), ...moisDe(s)]; return d.length ? Math.max(...d) : null; };
// Période « du ... au ... » ; une seule date donne une période d'un jour.
function periode(s) {
  const d = datesDe(s);
  if (!d.length) return null;
  let a = d[0];
  const b = d[d.length - 1];
  if (a > b) a -= 365; // shortcut: année empruntée à tort sur une période à cheval sur deux ans, à un jour près les années bissextiles
  return [a, b];
}
const court = h => h.replace(/^Réalisation\s+/i, '').replace(/\s+client$/i, '').trim();

function controler(lec, today) {
  const alertes = [], avenir = [];
  let sansDate = 0;
  const ouvertes = {};
  for (const a of lec.actions || []) {
    if (FINI.test(a.etat)) continue;
    ouvertes[a.cote] = (ouvertes[a.cote] || 0) + 1;
    const e = echeance(a.echeance);
    if (e === null) { sansDate++; continue; }
    if (e < today) alertes.push({ famille: 'Action en retard', texte: a.action, cote: a.cote, date: fmt(e), retard: today - e });
    else if (e - today <= 7) avenir.push({ texte: a.action, cote: a.cote, date: fmt(e), dans: e - today });
  }
  const per = lec.perimetre || [];
  for (const p of per) {
    const e = echeance(p.mise_en_service);
    if (e !== null && e < today && !FINI.test(p.avancement))
      alertes.push({ famille: 'Mise en service dépassée', texte: `${p.module} : prévue le ${fmt(e)} ; avancement : ${p.avancement || 'non renseigné'}`, cote: 'Kéméo', date: fmt(e), retard: today - e });
  }
  const mep = echeance(lec.mep);
  if (mep !== null && mep < today && !(per.length && per.every(p => FINI.test(p.avancement))))
    alertes.push({ famille: 'Mise en production dépassée', texte: `Mise en production visée : ${lec.mep}`, cote: 'Kéméo', date: fmt(mep), retard: today - mep });

  // Réunion annoncée dans le dernier compte rendu, passée depuis plus de deux jours, sans compte rendu à sa date.
  const reunion = datesDe(lec.prochaine)[0];
  const dernier = echeance((lec.crs || [])[0]);
  if (reunion !== undefined && reunion < today - 2 && (dernier === null || dernier < reunion))
    alertes.push({ famille: 'Compte rendu manquant', texte: `Réunion du ${fmt(reunion)} sans compte rendu dans le MASTER`, cote: 'Kéméo', date: fmt(reunion), retard: today - reunion });

  const [head = [], ...rs] = lec.jalons || [];
  const modules = rs.filter(r => r[0] && !/^module$/i.test(r[0])).map(r => {
    const cols = head.slice(1).map((h, j) => ({ h: court(h), p: periode(r[j + 1]) }));
    const dated = cols.filter(c => c.p);
    const encours = dated.filter(c => c.p[0] <= today && today <= c.p[1]).map(c => c.h);
    const passees = dated.filter(c => c.p[1] < today);
    const phase = encours.length ? encours.join(' et ')
      : !dated.length ? 'Non daté'
      : passees.length === dated.length ? 'Toutes les étapes passées'
      : passees.length ? 'Après ' + passees[passees.length - 1].h : 'Pas commencé';
    // une lettre par colonne de jalon : p passée, e en cours, a à venir, - non datée
    return { module: r[0], phase, etapes: cols.map(c => (!c.p ? '-' : c.p[1] < today ? 'p' : c.p[0] <= today ? 'e' : 'a')).join('') };
  });
  const anoOuvertes = (lec.anomalies || []).filter(a => !FINI.test(a.etat));
  return {
    alertes: alertes.sort((x, y) => y.retard - x.retard),
    avenir: avenir.sort((x, y) => x.dans - y.dans),
    sans_date: sansDate, ouvertes, colonnes: head.slice(1).map(court), modules,
    anomalies: { ouvertes: anoOuvertes.length, bloquantes: anoOuvertes.filter(a => /bloquant|urgent/i.test(a.priorite)).length }
  };
}

// Classe un responsable côté client ou côté Kéméo et masque les noms connus dans un texte, en un seul passage
// (un nom déjà remplacé n'est jamais relu). Un mot présent des deux côtés (prénom commun) devient « [nom] ».
function anonymiseur(nomsClient, nomsKemeo) {
  const esc = m => m.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const bas = s => s.toLowerCase();
  const formes = new Map();
  const ajoute = (forme, rep) => { const k = bas(forme); formes.set(k, formes.has(k) && formes.get(k) !== rep ? '[nom]' : rep); };
  for (const [liste, rep] of [[nomsClient, '[client]'], [nomsKemeo, '[Kéméo]']])
    for (const n of liste) { ajoute(n, rep); n.split(/\s+/).filter(m => m.length >= 3).forEach(m => ajoute(m, rep)); }
  const cles = [...formes.keys()].sort((a, b) => b.length - a.length);
  const re = cles.length ? new RegExp('(^|[^\\p{L}])(' + cles.map(esc).join('|') + ')(?=$|[^\\p{L}])', 'giu') : null;
  const masque = s => (re ? s.replace(re, (_, avant, nom) => avant + formes.get(bas(nom))) : s)
    .replace(/(\[(client|Kéméo|nom)\])(\s*\[(client|Kéméo|nom)\])+/g, '$1');
  const cote = resp => {
    const vus = new Set(re ? [...resp.matchAll(re)].map(m => formes.get(bas(m[2]))) : []);
    const c = vus.has('[client]') || /\bclient/i.test(resp), k = vus.has('[Kéméo]') || /k[ée]m[ée]o/i.test(resp);
    return c && k ? 'Client et Kéméo' : c ? 'Client' : k ? 'Kéméo' : 'Non identifié';
  };
  return { masque, cote };
}

// ---- Lecture par Google ----
// Option C, test : Google lit un MASTER V2, sans Claude ni Chrome.
// Application web exécutée avec le compte de la personne qui l'ouvre, réservée au domaine.
// Appel : <adresse de l'application>/exec?id=<identifiant du Google Doc du MASTER>
// Lecture seule : rien n'est écrit, ni dans le MASTER ni ailleurs.
// Les contrôles (jour, datesDe, echeance, periode, controler...) sont ajoutés au-dessus de ce fichier par
// construire.py, depuis plugins/projets/skills/etat-des-lieux/etat.js : un seul code pour Chrome et pour Google.

function doGet(e) {
  const id = e && e.parameter && e.parameter.id;
  const t0 = Date.now();
  let res;
  try {
    if (!id) throw new Error("paramètre id manquant : ajouter ?id=<identifiant du MASTER> à l'adresse");
    const modifie = DriveApp.getFileById(id).getLastUpdated();
    const t1 = Date.now();
    const doc = DocumentApp.openById(id);
    const onglets = tousLesOnglets(doc);
    const t2 = Date.now();
    const today = aujourdhui();
    res = resumerOnglets(onglets, today);
    res.titre = doc.getName();
    res.modifie_le = Utilities.formatDate(modifie, 'Europe/Paris', 'dd/MM/yyyy HH:mm');
    res.duree_ms = { date_drive: t1 - t0, lecture_onglets: t2 - t1, total: Date.now() - t0 };
    res.titres_onglets = onglets.map(o => o.titre);
  } catch (err) {
    res = { erreur: String((err && err.message) || err), duree_ms: { total: Date.now() - t0 } };
  }
  return ContentService.createTextOutput(JSON.stringify(res, null, 1)).setMimeType(ContentService.MimeType.JSON);
}

// Tous les onglets, sous-onglets compris (Document.getTabs ne rend que le premier niveau).
function tousLesOnglets(doc) {
  const out = [];
  const visiter = tab => {
    out.push({ titre: tab.getTitle(), elements: elementsDe(tab.asDocumentTab().getBody()) });
    tab.getChildTabs().forEach(visiter);
  };
  doc.getTabs().forEach(visiter);
  return out;
}

// Corps d'un onglet en objets simples : titres (niveau 1 à 6), paragraphes et tableaux.
function elementsDe(body) {
  const T = DocumentApp.ElementType, H = DocumentApp.ParagraphHeading;
  const niveaux = [H.HEADING1, H.HEADING2, H.HEADING3, H.HEADING4, H.HEADING5, H.HEADING6];
  const out = [];
  for (let i = 0; i < body.getNumChildren(); i++) {
    const el = body.getChild(i), type = el.getType();
    if (type === T.TABLE) {
      const t = el.asTable(), lignes = [];
      for (let r = 0; r < t.getNumRows(); r++) {
        const row = t.getRow(r), cells = [];
        for (let c = 0; c < row.getNumCells(); c++) cells.push(propre(row.getCell(c).getText()));
        lignes.push(cells);
      }
      out.push({ type: 'TABLE', niveau: 99, lignes, texte: lignes.map(l => l.join(' ')).join(' ') });
    } else if (type === T.PARAGRAPH || type === T.LIST_ITEM) {
      const p = type === T.PARAGRAPH ? el.asParagraph() : el.asListItem();
      const n = niveaux.indexOf(p.getHeading()) + 1;
      out.push({ type: n ? 'H' + n : 'P', niveau: n || 99, texte: propre(p.getText()) });
    }
  }
  return out;
}

function aujourdhui() {
  const [y, m, d] = Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd').split('-').map(Number);
  return jour(y, m, d);
}

const propre = s => String(s || '').replace(/\s+/g, ' ').trim();

// Même lecture que lire() de etat.js, sur les onglets donnés par Google au lieu de la page Chrome.
function lireOnglets(onglets) {
  const onglet = re => onglets.find(o => re.test(o.titre));
  const apres = (els, i) => { const out = [], L = els[i].niveau; for (let j = i + 1; j < els.length && els[j].niveau > L; j++) out.push(els[j]); return out; };
  const sous = (re, dans) => {
    for (const els of dans ? [dans] : onglets.map(o => o.elements)) {
      const i = els.findIndex(e => e.niveau <= 2 && re.test(e.texte));
      if (i >= 0) return apres(els, i);
    }
    return null;
  };
  const premiereTable = els => (els || []).find(e => e.type === 'TABLE') || null;
  const tableSous = re => premiereTable(sous(re));
  const manquants = [];
  const besoin = (nom, v) => { if (!v || (Array.isArray(v) && !v.length)) manquants.push(nom); return v; };
  const col = (h, re) => h.findIndex(x => re.test(x));
  const noms = re => { const t = tableSous(re); return t ? t.lignes.slice(1).map(r => r[0]).filter(n => n && !/^(nom|prénom nom)$/i.test(n)) : []; };
  const { masque, cote } = anonymiseur(noms(/^Côté client$/), noms(/^Côté Kéméo$/));

  const bandeau = {};
  const plan = besoin('Planning du projet', onglet(/PLANNING DU PROJET/));
  if (plan) for (const e of plan.elements) {
    if (e.type === 'TABLE' || e.niveau <= 2) break;
    const m = e.texte.match(/^([^:]{3,60}?)\s*:\s*(.+)$/);
    if (m) bandeau[m[1]] = m[2];
  }
  const cle = re => (Object.entries(bandeau).find(([k]) => re.test(k)) || [])[1] || '';

  const tJal = besoin('Jalons par module', tableSous(/^Jalons par module$/));
  const tPer = besoin('Périmètre par module', tableSous(/^Périmètre par module$/));
  let perimetre = [];
  if (tPer) {
    const [h, ...rs] = tPer.lignes;
    const i = { m: col(h, /^Module/i), s: col(h, /Mise en service/i), a: col(h, /Avancement/i) };
    perimetre = rs.filter(r => r[i.m]).map(r => ({ module: r[i.m], mise_en_service: r[i.s] || '', avancement: masque(r[i.a] || '').slice(0, 160) }));
  }

  let actions = [];
  const oAct = onglet(/ACTIONS ET ENGAGEMENTS/);
  const tAct = besoin('Actions et engagements', oAct && premiereTable(oAct.elements));
  if (tAct) {
    const [h, ...rs] = tAct.lignes;
    const i = { a: col(h, /^Action/i), r: col(h, /Responsable/i), e: col(h, /[ÉE]ch[ée]ance/i), s: col(h, /[ÉE]tat/i) };
    actions = rs.filter(r => r[i.a] && !/^action$/i.test(r[i.a])).map(r => ({ action: masque(r[i.a]).slice(0, 180), cote: cote(r[i.r] || ''), echeance: r[i.e] || '', etat: r[i.s] || '' }));
  }

  const crs = onglets.filter(o => /CR DU \d/i.test(o.titre))
    .map(o => ({ o, d: (o.titre.match(/\d{2}\/\d{2}\/\d{4}/) || [''])[0] }))
    .sort((a, b) => b.d.split('/').reverse().join('').localeCompare(a.d.split('/').reverse().join('')));
  besoin('Comptes rendus', crs);
  let prochaine = '';
  if (crs[0]) {
    const s = sous(/Prochaine réunion/i, crs[0].o.elements);
    if (s) prochaine = masque(s.map(e => e.texte).filter(Boolean).join(' | ')).slice(0, 300);
  }

  let anomalies = [];
  const ano = onglet(/ANOMALIES/);
  if (ano) {
    const t = ano.elements.filter(e => e.type === 'TABLE').find(t => { const h = t.lignes[0] || []; return col(h, /[ÉE]tat/i) >= 0 && col(h, /Priorit/i) >= 0; });
    if (t) {
      const [h, ...rs] = t.lignes;
      const i = { t: col(h, /^Titre/i), p: col(h, /Priorit/i), s: col(h, /[ÉE]tat/i) };
      anomalies = rs.filter(r => r[i.t] && !/^titre$/i.test(r[i.t])).map(r => ({ priorite: r[i.p] || '', etat: r[i.s] || '' }));
    }
  }
  return {
    onglets: onglets.length,
    consultant: cle(/Responsable du projet chez K/i), mep: cle(/Mise en production/i), maj: cle(/Derni[èe]re mise à jour/i),
    jalons: tJal ? tJal.lignes : [], perimetre, actions, crs: crs.map(c => c.d), prochaine, anomalies, manquants
  };
}

// Résumé au même format que celui de la page Chrome (champs de etat.js resumer()).
function resumerOnglets(onglets, today) {
  const lec = lireOnglets(onglets);
  const { jalons, perimetre, actions, anomalies, crs, ...entete } = lec;
  return Object.assign({}, entete, { lu_le: fmt(today), dernier_cr: crs[0] || '', nb_cr: crs.length, nb_actions: actions.length }, controler(lec, today));
}
