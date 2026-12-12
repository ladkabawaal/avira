import dotenv from 'dotenv';
import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

dotenv.config();

interface RateRecord {
  count: number;
  resetTime: number;
}

interface ApiRequest extends IncomingMessage {
  body?: unknown;
}

interface ApiResponse extends ServerResponse {
  status?: (code: number) => ApiResponse;
  json?: (data: unknown) => void;
}

const ipRateLimitMap = new Map<string, RateRecord>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MAX_RATE_ENTRIES = 2000;
const MAX_BODY_BYTES = 50 * 1024;

const ALLOWED_EXACT_ORIGINS = new Set([
  'https://aviraworld.co.in',
  'https://www.aviraworld.co.in',
  'https://tech.aviraworld.co.in',
  'https://aviraworld.com',
  'https://www.aviraworld.com',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://localhost:3000',
]);

function isAllowedOrigin(
  origin: string | undefined,
  hosts: string[],
  secFetchSite: string | undefined
): boolean {
  if (!origin) return true;
  if (secFetchSite === 'same-origin') return true;
  if (ALLOWED_EXACT_ORIGINS.has(origin)) return true;

  try {
    const parsed = new URL(origin);
    const originHost = parsed.host.toLowerCase();
    const originHostname = parsed.hostname.toLowerCase();

    if (
      parsed.protocol === 'https:' &&
      hosts.some((h) => h === originHost || h.split(':')[0] === originHostname)
    ) {
      return true;
    }

    if (
      parsed.protocol === 'https:' &&
      (originHostname === 'aviraworld.co.in' ||
        originHostname.endsWith('.aviraworld.co.in') ||
        originHostname === 'aviraworld.com' ||
        originHostname.endsWith('.aviraworld.com') ||
        originHostname === 'aviraworld.in' ||
        originHostname.endsWith('.aviraworld.in') ||
        originHostname.endsWith('.vercel.app'))
    ) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

function sanitizeSingleLine(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  // Strip CR, LF, NUL, and angle brackets to block email header/SMTP injection
  return value.replace(/[\r\n\0<>]/g, ' ').trim().slice(0, maxLen);
}

function sendJson(res: ApiResponse, statusCode: number, data: Record<string, unknown>) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (typeof res.status === 'function') {
    res.status(statusCode);
  } else {
    res.statusCode = statusCode;
  }

  if (typeof res.json === 'function') {
    res.json(data);
  } else {
    res.end(JSON.stringify(data));
  }
}

async function parseJsonBody(
  req: ApiRequest
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; status: number; error: string }> {
  if (req.body && typeof req.body === 'object' && !Array.isArray(req.body)) {
    return { ok: true, data: req.body as Record<string, unknown> };
  }

  if (typeof req.body === 'string') {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
      return { ok: false, status: 413, error: 'Payload too large.' };
    }
    try {
      const parsed = JSON.parse(req.body || '{}');
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return { ok: true, data: parsed as Record<string, unknown> };
      }
      return { ok: false, status: 400, error: 'Invalid JSON object.' };
    } catch {
      return { ok: false, status: 400, error: 'Malformed JSON body.' };
    }
  }

  return new Promise((resolve) => {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    let settled = false;

    req.on('data', (chunk: Buffer | string) => {
      if (settled) return;
      const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      totalBytes += buf.length;
      if (totalBytes > MAX_BODY_BYTES) {
        settled = true;
        resolve({ ok: false, status: 413, error: 'Payload too large.' });
        return;
      }
      chunks.push(buf);
    });

    req.on('end', () => {
      if (settled) return;
      settled = true;
      try {
        const raw = Buffer.concat(chunks).toString('utf8').trim();
        const parsed = JSON.parse(raw || '{}');
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          resolve({ ok: true, data: parsed as Record<string, unknown> });
        } else {
          resolve({ ok: false, status: 400, error: 'Invalid JSON object.' });
        }
      } catch {
        resolve({ ok: false, status: 400, error: 'Malformed JSON body.' });
      }
    });

    req.on('error', () => {
      if (settled) return;
      settled = true;
      resolve({ ok: false, status: 400, error: 'Request stream error.' });
    });
  });
}

function checkRateLimit(clientIp: string): boolean {
  const now = Date.now();
  if (ipRateLimitMap.size >= MAX_RATE_ENTRIES) {
    for (const [key, entry] of ipRateLimitMap.entries()) {
      if (now >= entry.resetTime) {
        ipRateLimitMap.delete(key);
      }
    }
    if (ipRateLimitMap.size >= MAX_RATE_ENTRIES) {
      const oldestKey = ipRateLimitMap.keys().next().value;
      if (oldestKey) ipRateLimitMap.delete(oldestKey);
    }
  }

  const record = ipRateLimitMap.get(clientIp);
  if (record && now < record.resetTime) {
    if (record.count >= RATE_LIMIT_MAX) {
      return false;
    }
    record.count += 1;
    return true;
  }

  ipRateLimitMap.set(clientIp, { count: 1, resetTime: now + RATE_WINDOW_MS });
  return true;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  const originHeader = typeof req.headers.origin === 'string' ? req.headers.origin : undefined;
  const rawForwardedHost =
    typeof req.headers['x-forwarded-host'] === 'string' ? req.headers['x-forwarded-host'] : '';
  const rawHost = typeof req.headers.host === 'string' ? req.headers.host : '';
  const candidateHosts = [...rawForwardedHost.split(','), ...rawHost.split(',')]
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  const secFetchSite =
    typeof req.headers['sec-fetch-site'] === 'string' ? req.headers['sec-fetch-site'] : undefined;

  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Vary', 'Origin');

  if (!isAllowedOrigin(originHeader, candidateHosts, secFetchSite)) {
    return sendJson(res, 403, { error: 'Forbidden origin.' });
  }

  if (originHeader) {
    res.setHeader('Access-Control-Allow-Origin', originHeader);
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed.' });
  }

  const contentType = typeof req.headers['content-type'] === 'string' ? req.headers['content-type'] : '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return sendJson(res, 415, { error: 'Content-Type must be application/json.' });
  }

  const forwardedFor =
    typeof req.headers['x-forwarded-for'] === 'string'
      ? req.headers['x-forwarded-for'].split(',')[0]?.trim()
      : '';
  const realIp = typeof req.headers['x-real-ip'] === 'string' ? req.headers['x-real-ip'].trim() : '';
  const clientIp = realIp || forwardedFor || req.socket?.remoteAddress || 'unknown';

  if (!checkRateLimit(clientIp)) {
    return sendJson(res, 429, {
      error: 'Too many submission attempts. Please wait 15 minutes before trying again.',
    });
  }

  try {
    const parsedBody = await parseJsonBody(req);
    if (!parsedBody.ok) {
      return sendJson(res, parsedBody.status, { error: parsedBody.error });
    }

    const body = parsedBody.data;

    // Honeypot & automated bot timing checks
    const honeypot = sanitizeSingleLine(body.website, 200);
    if (honeypot.length > 0) {
      return sendJson(res, 200, { success: true, message: 'Message received.' });
    }

    if (typeof body._startedAt === 'number' && Number.isFinite(body._startedAt)) {
      const elapsed = Date.now() - body._startedAt;
      if (elapsed >= 0 && elapsed < 1000) {
        return sendJson(res, 400, { error: 'Please wait a moment before submitting.' });
      }
    }

    const name = sanitizeSingleLine(body.name, 100);
    const email = sanitizeSingleLine(body.email, 120).toLowerCase();
    const phone = sanitizeSingleLine(body.phone, 25);
    const company = sanitizeSingleLine(body.company, 120);
    const stage = sanitizeSingleLine(body.stage, 80);
    const servicesList = Array.isArray(body.services)
      ? body.services
          .filter((item): item is string => typeof item === 'string')
          .slice(0, 12)
          .map((item) => sanitizeSingleLine(item, 60))
          .filter(Boolean)
      : [];
    const message = typeof body.message === 'string' ? body.message.replace(/\0/g, '').trim() : '';

    if (!name || !email || !phone || !message) {
      return sendJson(res, 400, {
        error: 'Please fill in your name, email address, phone number, and project details.',
      });
    }

    const emailRegex = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/;
    if (!emailRegex.test(email) || email.length > 120) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' });
    }

    const phoneRegex = /^[+\d\s\-()]{7,25}$/;
    if (!phoneRegex.test(phone)) {
      return sendJson(res, 400, { error: 'Please enter a valid phone number.' });
    }

    if (message.length > 5000) {
      return sendJson(res, 400, { error: 'Message length must not exceed 5000 characters.' });
    }

    const rawEmail =
      process.env.ZOHO_EMAIL ||
      process.env.SMTP_USER ||
      process.env.SMTP_EMAIL ||
      'team@aviraworld.co.in';
    const zohoEmail = rawEmail.trim().replace(/^["']|["']$/g, '') || 'team@aviraworld.co.in';

    const rawPassword =
      process.env.ZOHO_APP_PASSWORD ||
      process.env.ZOHO_PASSWORD ||
      process.env.SMTP_PASSWORD ||
      process.env.SMTP_PASS;
    const zohoPassword = rawPassword ? rawPassword.trim().replace(/^["']|["']$/g, '') : '';

    const rawHost = process.env.ZOHO_SMTP_HOST || process.env.SMTP_HOST || 'smtp.zoho.in';
    const host = rawHost.trim().replace(/^["']|["']$/g, '') || 'smtp.zoho.in';
    const port = Number(process.env.ZOHO_SMTP_PORT || process.env.SMTP_PORT) || 465;

    if (!zohoPassword) {
      console.error('Zoho SMTP credential variable (ZOHO_APP_PASSWORD) is not configured.');
      return sendJson(res, 500, {
        error: 'Contact email service is not configured yet. Please reach us directly at team@aviraworld.co.in.',
      });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user: zohoEmail,
        pass: zohoPassword,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone);
    const safeCompany = escapeHtml(company);
    const safeStage = escapeHtml(stage);
    const safeServices = escapeHtml(servicesList.join(', '));
    const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px; color: #0B1220; max-width: 600px; border: 1px solid #E3E8F0; border-radius: 6px;">
        <h2 style="color: #123BFF; border-bottom: 2px solid #E3E8F0; padding-bottom: 10px; margin-top: 0;">
          New Website Inquiry &mdash; AVIRA WORLD
        </h2>
        <p style="margin: 8px 0;"><strong>Visitor Name:</strong> ${safeName}</p>
        <p style="margin: 8px 0;"><strong>Email Address:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
        <p style="margin: 8px 0;"><strong>Phone Number:</strong> <a href="tel:${safePhone}">${safePhone}</a></p>
        ${safeCompany ? `<p style="margin: 8px 0;"><strong>Brand / Company:</strong> ${safeCompany}</p>` : ''}
        ${safeServices ? `<p style="margin: 8px 0;"><strong>Services:</strong> ${safeServices}</p>` : ''}
        ${safeStage ? `<p style="margin: 8px 0;"><strong>Stage:</strong> ${safeStage}</p>` : ''}
        <p style="margin: 16px 0 8px 0;"><strong>Project Details / Message:</strong></p>
        <div style="background-color: #F7F9FC; padding: 15px; border-left: 4px solid #123BFF; border-radius: 4px; font-size: 14px; line-height: 1.6;">
          ${safeMessage}
        </div>
        <hr style="border: none; border-top: 1px solid #E3E8F0; margin-top: 24px;" />
        <p style="font-size: 12px; color: #53627A; margin-bottom: 0;">
          Sent automatically from the AVIRA WORLD Website Contact Form. Reply directly to contact the visitor.
        </p>
      </div>
    `;

    await transporter.sendMail({
      from: `"AVIRA WORLD Contact Form" <${zohoEmail}>`,
      to: zohoEmail,
      replyTo: email,
      subject: `New Inquiry from ${name} - AVIRA WORLD`,
      html: htmlContent,
    });

    return sendJson(res, 200, {
      success: true,
      message: 'Message delivered successfully to team@aviraworld.co.in',
    });
  } catch (err: unknown) {
    const errMsg = err instanceof Error ? err.message : 'Unknown error';
    console.error('Contact API Server Error:', errMsg);
    return sendJson(res, 500, {
      error: 'Failed to send message via Zoho SMTP. Please try again.',
    });
  }
}
