/**
 * Google Sheets = where RSVPs are stored.
 * Apps Script   = the small server that receives the website's request and writes the row.
 */
const SHEET_NAME = 'RSVP';
const HEADERS = ['Timestamp','Invitation ID','Bride','Groom','Guest Full Name','Attendance','Attendees','Additional Guest Names','Invited By','Message'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const d = JSON.parse(e.postData.contents);

    // Basic validation (never trust the browser)
    const name = String(d.fullName || '').trim().slice(0, 80);
    const attendance = d.attendance === 'yes' ? 'Ուրախությամբ կմասնակցի' : d.attendance === 'no' ? 'Չի կարողանա' : '';
    if (!name || !attendance) return out({ ok: false, error: 'invalid' });
    const guests = attendance === 'Չի կարողանա' ? 0 : Math.min(Math.max(parseInt(d.guests, 10) || 1, 1), 20);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) sh.appendRow(HEADERS);

    sh.appendRow([
      new Date(), clean(d.invitationId), clean(d.bride), clean(d.groom), name, attendance, guests,
      clean(d.extraNames), clean(d.invitedBy), clean(d.message)
    ]);
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Opening the Web App URL in a browser should just show this text (handy for testing).
function doGet() { return out({ ok: true, info: 'RSVP endpoint is running' }); }

// Prefix risky values with ' so a guest cannot inject spreadsheet formulas.
function clean(v) {
  const s = String(v || '').trim().slice(0, 500);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
