/**
 * TPW Grooming Report log
 * Standalone Apps Script project, deployed as a web app. Writes to the sheet below.
 * Each "Create report" on the form adds one row to the "Reports" tab.
 * If the groomer goes back, edits and creates again, the same row is updated (matched by Report ID).
 * No photos are sent: only the form's text and choices.
 */
const SPREADSHEET_ID = '1cdSO8GJithGWcLrCHucQiuBdciDsIVD8U4vgJqHDOWo'; // TPW Grooming Report Log
const SHEET_NAME = 'Reports';
const LOG_KEY = 'tpw-report-log-7Qx2'; // must match LOG_KEY in index.html

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.key !== LOG_KEY || !Array.isArray(data.fields)) return out('ignored');

    // Stop anything typed into the form from being treated as a spreadsheet formula
    const clean = v => {
      const s = String(v == null ? '' : v);
      return /^[=+\-@]/.test(s) ? "'" + s : s;
    };
    const pairs = data.fields.map(p => [String(p[0]), clean(p[1])]);

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    // Header row: keep existing columns, add any new ones on the right
    const headers = sh.getLastColumn() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0] : [];
    pairs.forEach(([k]) => { if (headers.indexOf(k) === -1) headers.push(k); });
    sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sh.setFrozenRows(1);

    const map = {};
    pairs.forEach(([k, v]) => { map[k] = v; });
    const row = headers.map(h => (h in map ? map[h] : ''));

    // Same Report ID already logged? Update that row instead of adding a new one
    const idCol = headers.indexOf('Report ID') + 1;
    let target = 0;
    if (idCol && sh.getLastRow() > 1) {
      const ids = sh.getRange(2, idCol, sh.getLastRow() - 1, 1).getValues().map(r => r[0]);
      const i = ids.indexOf(map['Report ID']);
      if (i > -1) target = i + 2;
    }
    if (target) sh.getRange(target, 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);

    return out('ok');
  } catch (err) {
    return out('error');
  } finally {
    lock.releaseLock();
  }
}

function out(t) {
  return ContentService.createTextOutput(t);
}
