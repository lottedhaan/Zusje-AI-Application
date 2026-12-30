// Online storage for the busyness planner website.
// Paste this into Extensions > Apps Script of an empty Google Sheet, then Deploy > New deployment > Web app
// (Execute as: Me, Who has access: Anyone). Copy the web app URL into the planner.

const TABS = { feedback: 'feedback', weather: 'weather', snapshot: 'snapshots' };

function tab_(name) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    const head = name === 'feedback'
      ? ['id', 'json', 'saved_at', 'service', 'date', 'actual', 'guests', 'note']
      : ['id', 'json', 'saved_at'];
    sh.appendRow(head);
  }
  return sh;
}

function read_(name) {
  const rows = tab_(name).getDataRange().getValues().slice(1);
  return rows.filter(r => r[0] !== '').map(r => ({ id: String(r[0]), data: JSON.parse(r[1] || 'null') }));
}

function doGet() {
  const out = { feedback: read_('feedback'), weather: read_('weather'), snapshots: read_('snapshots') };
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  const name = TABS[body.type];
  if (!name || !body.id) return ContentService.createTextOutput('{"ok":false}');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = tab_(name);
    const ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(r => String(r[0]));
    const i = ids.indexOf(String(body.id));
    if (body.data === null) {
      if (i > 0) sh.deleteRow(i + 1);
    } else {
      const d = body.data;
      const row = [String(body.id), JSON.stringify(d), new Date()];
      if (name === 'feedback') row.push(d.svc || '', d.date || '', d.a || '', d.g ?? '', d.note || '');
      if (i > 0) sh.getRange(i + 1, 1, 1, row.length).setValues([row]);
      else sh.appendRow(row);
    }
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
}
