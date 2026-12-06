/**
 * Google Apps Script — Portfolio Contact Form Handler (Email + Google Sheets)
 * ---------------------------------------------------------------------------
 * Project: Harjit Narayan Personal Portfolio
 *
 * Setup:
 * 1. Paste this entire file into your Apps Script project (`Code.gs`).
 * 2. Optional: If you want to use an existing Google Sheet, paste its ID into
 *    SPREADSHEET_ID below. If left blank, this script automatically creates and
 *    reuses a Google Sheet named "Harjit Portfolio — Contact Messages" in your Drive.
 * 3. In the Apps Script editor, run `setupSheet` once (to authorize Sheets + see
 *    your spreadsheet URL in the Execution Log), OR deploy directly:
 *    Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
 */

const RECIPIENT_EMAIL = 'harjitnarayan2007@gmail.com';
// Optional: paste an existing Google Sheet ID (from docs.google.com/spreadsheets/d/<ID>/edit).
// Leave empty ('') to auto-create & save a dedicated spreadsheet in your Google Drive.
const SPREADSHEET_ID = '';
const SHEET_NAME = 'Messages';
const SHEET_TITLE = 'Harjit Portfolio — Contact Messages';
const PROP_KEY_SHEET_ID = 'PORTFOLIO_SHEET_ID';

function doPost(e) {
  try {
    const raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim();
    const subject = String(data.subject || 'New Portfolio Inquiry').trim();
    const message = String(data.message || '').trim();

    if (!name || !email || !message) {
      return jsonResponse({ ok: false, error: 'Missing required fields.' });
    }

    // 1. Log submission to Google Sheet (auto-creates spreadsheet if none configured)
    const sheetUrl = logToSheet({
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      name: name,
      email: email,
      subject: subject,
      message: message,
    });

    // 2. Send email notification to Harjit with direct link to the spreadsheet
    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: '[Portfolio Contact] ' + subject + ' — ' + name,
      body:
        'New message from your portfolio website:\n\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Subject: ' + subject + '\n\n' +
        'Message:\n' + message + '\n\n' +
        '---\n' +
        'Logged in Google Sheet: ' + sheetUrl + '\n',
    });

    return jsonResponse({ ok: true, message: 'Message saved to sheet and emailed.' });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: 'Harjit Narayan Portfolio Contact API' });
}

/**
 * Optional helper: Run this once in the Apps Script editor to authorize
 * Google Sheets access and print the spreadsheet URL in the Execution Log.
 */
function setupSheet() {
  const ss = getOrCreateSpreadsheet();
  ensureMessagesSheet(ss);
  Logger.log('Spreadsheet ready: ' + ss.getUrl());
  return ss.getUrl();
}

function getOrCreateSpreadsheet() {
  if (SPREADSHEET_ID) {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }

  try {
    const active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) return active;
  } catch (_) {
    // Standalone script has no active spreadsheet
  }

  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty(PROP_KEY_SHEET_ID);
  if (savedId) {
    try {
      return SpreadsheetApp.openById(savedId);
    } catch (_) {
      // Saved sheet was deleted or inaccessible; create a new one below
    }
  }

  const created = SpreadsheetApp.create(SHEET_TITLE);
  props.setProperty(PROP_KEY_SHEET_ID, created.getId());
  return created;
}

function ensureMessagesSheet(ss) {
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    const firstSheet = ss.getSheets()[0];
    if (firstSheet && firstSheet.getLastRow() === 0 && firstSheet.getName() === 'Sheet1') {
      firstSheet.setName(SHEET_NAME);
      sheet = firstSheet;
    } else {
      sheet = ss.insertSheet(SHEET_NAME);
    }
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Timestamp', 'Name', 'Email', 'Subject', 'Message']);
    sheet.getRange(1, 1, 1, 5).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function logToSheet(entry) {
  const ss = getOrCreateSpreadsheet();
  const sheet = ensureMessagesSheet(ss);
  sheet.appendRow([
    entry.timestamp,
    entry.name,
    entry.email,
    entry.subject,
    entry.message,
  ]);
  return ss.getUrl();
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
