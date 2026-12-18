/**
 * Serverless Contact Endpoint (Vercel / Node-compatible).
 * Supports Project Enquiry submissions and Tea Talk messages.
 *
 * Configure at least one server-side delivery channel:
 * 1) GOOGLE_SCRIPT_WEBHOOK_URL — appends to Google Sheet + sends email via Apps Script
 * 2) RESEND_API_KEY (+ optional CONTACT_TO_EMAIL) — sends email via Resend
 *
 * Set VITE_CONTACT_ENDPOINT=/api/contact in frontend env to route through this handler.
 */
interface ContactPayload {
  kind?: 'project_enquiry' | 'tea_talk';
  name?: string;
  organization?: string;
  email?: string;
  phone?: string;
  businessCategory?: string;
  serviceRequired?: string;
  solutionType?: string;
  problemDescription?: string;
  budget?: string;
  timeline?: string;
  consent?: boolean;
  contact?: string;
  profileUrl?: string;
  topic?: string;
  message?: string;
}

async function sendViaResend(
  apiKey: string,
  toEmail: string,
  subject: string,
  textBody: string,
  replyTo?: string
): Promise<boolean> {
  const upstream = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Portfolio Enquiry <onboarding@resend.dev>',
      to: [toEmail],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      text: textBody,
    }),
  });
  return upstream.ok;
}

async function sendViaGoogleSheet(webhookUrl: string, payload: ContactPayload): Promise<boolean> {
  const upstream = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  if (!upstream.ok) return false;
  const raw = await upstream.text();
  if (!raw) return true;
  try {
    const parsed = JSON.parse(raw) as { ok?: boolean };
    return parsed.ok !== false;
  } catch {
    return true;
  }
}

export default async function handler(
  req: { method?: string; body?: ContactPayload },
  res: { status: (code: number) => { json: (body: unknown) => void } }
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = req.body ?? {};
  const googleWebhookUrl = process.env.GOOGLE_SCRIPT_WEBHOOK_URL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'adarshshahpur60@gmail.com';

  if (!googleWebhookUrl && !resendApiKey) {
    return res.status(503).json({
      error: 'No server-side delivery channel configured (GOOGLE_SCRIPT_WEBHOOK_URL or RESEND_API_KEY).',
    });
  }

  if (body.kind === 'tea_talk') {
    const name = (body.name ?? '').trim();
    const contact = (body.contact ?? '').trim();
    const message = (body.message ?? '').trim();

    if (!name || !contact || message.length < 10) {
      return res.status(400).json({ error: 'Incomplete Tea Talk message fields.' });
    }

    const sheetOk = googleWebhookUrl ? await sendViaGoogleSheet(googleWebhookUrl, body) : false;

    let resendOk = false;
    if (resendApiKey) {
      const textBody = [
        'New Tea Talk Conversation Request',
        '-----------------------------------',
        `Name: ${name}`,
        `Contact: ${contact}`,
        `LinkedIn / GitHub: ${body.profileUrl || 'Not provided'}`,
        `Topic: ${body.topic || 'General / Ideas'}`,
        '',
        'Message:',
        message,
      ].join('\n');
      resendOk = await sendViaResend(
        resendApiKey,
        toEmail,
        `[Tea Talk] ${body.topic || 'Hello'} — ${name}`,
        textBody,
        contact.includes('@') ? contact : undefined
      );
    }

    if (!sheetOk && !resendOk) {
      return res.status(502).json({ error: 'Delivery failed across configured channels.' });
    }
    return res.status(200).json({ ok: true, sheetSaved: sheetOk });
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();
  const phone = (body.phone ?? '').trim();
  const problemDescription = (body.problemDescription ?? '').trim();

  const validEmail =
    !email.includes('..') &&
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]{2,})+$/.test(email);

  let validPhone = true;
  if (phone) {
    if (/[^0-9+\-\s()]/.test(phone)) {
      validPhone = false;
    } else {
      const digits = phone.replace(/\D/g, '');
      if (phone.startsWith('+') && !phone.startsWith('+91')) {
        validPhone = digits.length >= 10 && digits.length <= 15;
      } else {
        const local =
          phone.startsWith('+91') || (digits.length > 10 && digits.startsWith('91'))
            ? digits.slice(2)
            : phone.startsWith('0') && digits.length === 11
              ? digits.slice(1)
              : digits;
        validPhone = local.length === 10;
      }
    }
  }

  if (!name || !validEmail || !validPhone || problemDescription.length < 20 || !body.consent) {
    return res.status(400).json({ error: 'Invalid or incomplete enquiry fields.' });
  }

  const sheetOk = googleWebhookUrl ? await sendViaGoogleSheet(googleWebhookUrl, body) : false;

  let resendOk = false;
  if (resendApiKey) {
    const serviceLabel = body.serviceRequired || body.solutionType || 'Not specified';
    const textBody = [
      'New Project Enquiry',
      '-------------------',
      `Name: ${name}`,
      `Business / Organisation: ${body.organization || 'Not specified'}`,
      `Email: ${email}`,
      `Phone: ${body.phone || 'Not provided'}`,
      `Business Category: ${body.businessCategory || 'Not specified'}`,
      `Service Required: ${serviceLabel}`,
      `Approximate Budget: ${body.budget || 'Need consultation'}`,
      `Expected Timeline: ${body.timeline || 'Flexible'}`,
      '',
      'Problem / Requirement:',
      problemDescription,
    ].join('\n');
    resendOk = await sendViaResend(
      resendApiKey,
      toEmail,
      `[Project Enquiry] ${serviceLabel} — ${name}`,
      textBody,
      email
    );
  }

  if (!sheetOk && !resendOk) {
    return res.status(502).json({ error: 'Delivery failed across configured channels.' });
  }

  return res.status(200).json({ ok: true, sheetSaved: sheetOk });
}
