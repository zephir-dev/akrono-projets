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
