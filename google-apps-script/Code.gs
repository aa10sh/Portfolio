/**
 * Google Apps Script — Portfolio Project Enquiries & Tea Talk Backend
 * Saves every submission to Google Sheets (offline-safe in Google Drive)
 * and sends an instant email notification.
 */

var NOTIFICATION_EMAIL = 'adarshshahpur60@gmail.com';

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, status: 'Portfolio webhook is active.' })
  ).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Optional helper: Select `testEmailPermission` in the Apps Script editor
 * and click "Run" once to authorize MailApp email sending permissions.
 */
function testEmailPermission() {
  MailApp.sendEmail({
    to: NOTIFICATION_EMAIL,
    subject: '[Portfolio Webhook] Email notifications enabled',
    body: 'Your Google Apps Script email notification permission is active.',
  });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Empty request body.' });
    }

    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (!ss) {
      return jsonResponse({
        ok: false,
        error: 'Script is not bound to a Google Sheet. Open the Sheet -> Extensions -> Apps Script.',
      });
    }

    var timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || 'Asia/Kolkata',
      'yyyy-MM-dd HH:mm:ss'
    );

    var emailResult =
      data.kind === 'tea_talk'
        ? handleTeaTalk(ss, timestamp, data)
        : handleProjectEnquiry(ss, timestamp, data);

    return jsonResponse({
      ok: true,
      sheetSaved: true,
      emailSent: emailResult.sent,
      emailError: emailResult.error || null,
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function handleProjectEnquiry(ss, timestamp, data) {
  var sheet = getOrCreateSheet(ss, 'Project Enquiries', [
    'Timestamp',
    'Full Name',
    'Business / Organisation',
    'Email',
    'Phone',
    'Business Category',
    'Service Required',
    'Approximate Budget',
    'Expected Timeline',
    'Problem / Requirement',
    'Consent Given',
  ]);

  var name = sanitizeCell(data.name);
  var org = sanitizeCell(data.organization) || 'Not specified';
  var email = sanitizeCell(data.email);
  var phone = sanitizeCell(data.phone) || 'Not provided';
  var businessCategory = sanitizeCell(data.businessCategory) || 'Not specified';
  var serviceRequired = sanitizeCell(data.serviceRequired || data.solutionType) || 'Not specified';
  var budget = sanitizeCell(data.budget) || 'Need consultation';
  var timeline = sanitizeCell(data.timeline) || 'Flexible';
  var problem = sanitizeCell(data.problemDescription);
  var consent = data.consent ? 'Yes' : 'No';

  if (!name || !email || !problem) {
    throw new Error('Missing required project enquiry fields.');
  }

  sheet.appendRow([
    timestamp,
    name,
    org,
    email,
    phone,
    businessCategory,
    serviceRequired,
    budget,
    timeline,
    problem,
    consent,
  ]);

  var subject = '[Project Enquiry] ' + serviceRequired + ' — ' + name;
  var body = [
    'New Project Enquiry Received',
    '============================',
    'Time: ' + timestamp,
    'Name: ' + name,
    'Business / Organisation: ' + org,
    'Email: ' + email,
    'Phone: ' + phone,
    'Business Category: ' + businessCategory,
    'Service Required: ' + serviceRequired,
    'Approximate Budget: ' + budget,
    'Expected Timeline: ' + timeline,
    '',
    'Problem / Requirement:',
    problem,
    '',
    'Saved to Google Sheet: ' + ss.getUrl(),
  ].join('\n');

  return trySendEmail({
    to: NOTIFICATION_EMAIL,
    replyTo: email,
    subject: subject,
    body: body,
  });
}

function handleTeaTalk(ss, timestamp, data) {
  var sheet = getOrCreateSheet(ss, 'Tea Talk', [
    'Timestamp',
    'Name',
    'Email / Contact',
    'LinkedIn / GitHub',
    'Topic',
    'Message',
  ]);

  var name = sanitizeCell(data.name);
  var contact = sanitizeCell(data.contact);
  var profileUrl = sanitizeCell(data.profileUrl) || 'Not provided';
  var topic = sanitizeCell(data.topic) || 'General';
  var message = sanitizeCell(data.message);

  if (!name || !contact || !message) {
    throw new Error('Missing required Tea Talk fields.');
  }

  sheet.appendRow([timestamp, name, contact, profileUrl, topic, message]);

  var emailOptions = {
    to: NOTIFICATION_EMAIL,
    subject: '[Tea Talk] ' + topic + ' — ' + name,
    body: [
      'New Tea Talk Note Received',
      '==========================',
      'Time: ' + timestamp,
      'Name: ' + name,
      'Email / Contact: ' + contact,
      'LinkedIn / GitHub: ' + profileUrl,
      'Topic: ' + topic,
      '',
      'Message:',
      message,
      '',
      'Saved to Google Sheet: ' + ss.getUrl(),
    ].join('\n'),
  };

  if (contact.indexOf('@') !== -1) {
    emailOptions.replyTo = contact;
  }

  return trySendEmail(emailOptions);
}

/**
 * Send email without failing the already-saved spreadsheet row if MailApp is unauthenticated or throttled.
 */
function trySendEmail(options) {
  try {
    MailApp.sendEmail(options);
    return { sent: true };
  } catch (err) {
    return { sent: false, error: String(err) };
  }
}

function getOrCreateSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * Prevent spreadsheet formula injection if a visitor starts text with =, +, -, or @
 */
function sanitizeCell(value) {
  var str = String(value || '').trim();
  if (!str) return '';
  var first = str.charAt(0);
  if (first === '=' || first === '+' || first === '-' || first === '@') {
    return "'" + str;
  }
  return str;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
