/**
 * Google Apps Script — Portfolio Contact Form Handler
 * ---------------------------------------------------
 * Project: Harjit Narayan Personal Portfolio
 * Paste this into your Apps Script project (Code.gs) and deploy as a Web App:
 *   Deploy > New deployment > Type: Web app
 *   Execute as: Me (harjitnarayan2007@gmail.com)
 *   Who has access: Anyone
 * Then copy the Web App URL (https://script.google.com/macros/s/.../exec)
 * into `contact.formEndpoint` inside `src/data/portfolioData.ts`.
 */

const RECIPIENT_EMAIL = 'harjitnarayan2007@gmail.com';
// Optional: paste a Google Sheet ID below to also log every submission to a spreadsheet.
const SPREADSHEET_ID = '';
const SHEET_NAME = 'Messages';

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);

    const name = String(data.name || '').trim();
    const email = String(data.email || '').trim();
    const subject = String(data.subject || 'New Portfolio Inquiry').trim();
    const message = String(data.message || '').trim();

    if (!name || !email || !message) {
      return jsonResponse({ ok: false, error: 'Missing required fields.' });
    }

    // 1. Optional Google Sheets logging (runs if SPREADSHEET_ID is configured or script is Sheet-bound)
    logToSheet({
      timestamp: new Date().toISOString(),
      name: name,
      email: email,
      subject: subject,
      message: message,
    });

    // 2. Email notification to Harjit
    MailApp.sendEmail({
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: '[Portfolio Contact] ' + subject + ' — ' + name,
      body:
        'New message from your portfolio website:\n\n' +
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Subject: ' + subject + '\n\n' +
        'Message:\n' + message + '\n',
    });

    return jsonResponse({ ok: true, message: 'Message received.' });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doGet() {
  return jsonResponse({ ok: true, service: 'Harjit Narayan Portfolio Contact API' });
}

function logToSheet(entry) {
  let ss = null;
  if (SPREADSHEET_ID) {
    ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  } else {
    try {
      ss = SpreadsheetApp.getActiveSpreadsheet();
    } catch (_) {
      ss = null;
    }
  }
  if (!ss) return;

  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(['Timestamp', 'Name', 'Email', 'Subject', 'Message']);
  }
  sheet.appendRow([
    entry.timestamp,
    entry.name,
    entry.email,
    entry.subject,
    entry.message,
  ]);
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
