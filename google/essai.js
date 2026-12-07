// Version d'essai seulement (python3 google/construire.py --essai) : jamais déployée sur l'adresse /exec.
// Compare la lecture par l'API Google Docs à l'ancienne lecture par DocumentApp, sur un vrai MASTER.
//   /dev?id=<MASTER>&diag=1     : sortes d'éléments trouvées par l'API (puces, liens, styles de titre)
//   /dev?id=<MASTER>&comparer=1 : les deux lectures, onglet par onglet et élément par élément (&complet=1 : API sans filtre de champs)
// Cette fonction doGet remplace celle de lecture-google.js (en JavaScript, la dernière déclaration l'emporte).

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (!p.diag && !p.comparer) return lecture(e);
  const t0 = Date.now();
  let res;
  try {
    if (p.diag) res = diagnostic(Docs.Documents.get(p.id, { includeTabsContent: true }));
    else {
      const api = ongletsApi(Docs.Documents.get(p.id, p.complet ? { includeTabsContent: true } : { includeTabsContent: true, fields: CHAMPS_DOC }));
      const t1 = Date.now();
      const ancien = tousLesOnglets(DocumentApp.openById(p.id));
      res = comparer(ancien, api);
      res.duree_ms = { api: t1 - t0, documentapp: Date.now() - t1 };
    }
  } catch (err) {
    res = { erreur: String((err && err.message) || err) };
  }
  res.version_code = VERSION_CODE;
  return ContentService.createTextOutput(JSON.stringify(res, null, 1)).setMimeType(ContentService.MimeType.JSON);
}

// Compte les sortes d'éléments, dans tout le document et dans les tableaux.
function diagnostic(doc) {
  const compte = {};
  const plus = k => { compte[k] = (compte[k] || 0) + 1; };
  const parcourir = (content, ou) => {
    for (const el of content || []) {
      Object.keys(el).filter(k => !/Index$/.test(k)).forEach(k => plus(ou + 'bloc:' + k));
      if (el.paragraph) {
        plus(ou + 'style:' + ((el.paragraph.paragraphStyle || {}).namedStyleType || '?'));
        (el.paragraph.elements || []).forEach(x => Object.keys(x).filter(k => !/Index$/.test(k)).forEach(k => plus(ou + 'element:' + k)));
      }
      if (el.table) (el.table.tableRows || []).forEach(r => (r.tableCells || []).forEach(c => parcourir(c.content, 'tableau ')));
    }
  };
  const visiter = tab => { plus('onglets'); parcourir(((tab.documentTab || {}).body || {}).content, ''); (tab.childTabs || []).forEach(visiter); };
  (doc.tabs || []).forEach(visiter);
  return { compte };
}

// Première différence entre les deux lectures, et nombre total de différences.
function comparer(a, b) {
  const diffs = [];
  const note = (onglet, i, x, y) => diffs.push({ onglet, element: i, documentapp: JSON.stringify(x).slice(0, 300), api: JSON.stringify(y).slice(0, 300) });
  if (a.length !== b.length) note('(nombre d\'onglets)', -1, a.length, b.length);
  for (let t = 0; t < Math.min(a.length, b.length); t++) {
    if (a[t].titre !== b[t].titre) note(a[t].titre, -1, a[t].titre, b[t].titre);
    const ea = a[t].elements, eb = b[t].elements;
    if (ea.length !== eb.length) note(a[t].titre, -1, ea.length, eb.length);
    for (let i = 0; i < Math.min(ea.length, eb.length); i++)
      if (JSON.stringify(ea[i]) !== JSON.stringify(eb[i])) note(a[t].titre, i, ea[i], eb[i]);
  }
  return { egal: !diffs.length, onglets: [a.length, b.length], nb_differences: diffs.length, premieres: diffs.slice(0, 8) };
}

// Ancienne lecture, par DocumentApp (droit Google Docs complet).
function tousLesOnglets(doc) {
  const out = [];
  const visiter = tab => {
    out.push({ titre: tab.getTitle(), elements: elementsDe(tab.asDocumentTab().getBody()) });
    tab.getChildTabs().forEach(visiter);
  };
  doc.getTabs().forEach(visiter);
  return out;
}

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
