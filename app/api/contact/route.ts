import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

/**
 * Contact form endpoint, with layered spam protection.
 *
 * Most form spam does not fill in the form - it POSTs straight at this route -
 * so the defences that matter are server side:
 *   1. same-origin check    - blocks naive scripted POSTs from elsewhere
 *   2. honeypot             - catches bots that DO scrape and fill the form
 *   3. rate limit per IP    - caps how much any one source can send
 *   4. content heuristics   - link spam, markup, URLs in the name field
 *
 * Anything judged spam gets a 200 with { ok: true } rather than an error, so a
 * bot has no signal to tune against. Real failures still return real errors.
 */

const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const RATE_MAX = 3; // submissions per IP per window
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  // keep the map from growing without bound on a long-lived instance
  if (hits.size > 2000) {
    for (const [k, v] of hits) {
      if (!v.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(k);
    }
  }
  return recent.length > RATE_MAX;
}

function looksLikeSpam(name: string, company: string, message: string): string | null {
  const linkish = (message.match(/https?:\/\/|www\./gi) || []).length;
  if (linkish >= 2) return 'links in message';
  if (/\[url[=\]]|\[\/url\]|<a\s+href/i.test(message)) return 'markup in message';
  if (/https?:\/\/|www\./i.test(name)) return 'url in name';
  if (/https?:\/\/|www\./i.test(company)) return 'url in company';
  if (message.length < 15 && linkish > 0) return 'link-only message';
  return null;
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { error: 'Contact form is not configured yet. Set RESEND_API_KEY and CONTACT_TO_EMAIL in your environment.' },
      { status: 500 }
    );
  }

  // 1. Same-origin only (localhost allowed for development).
  const origin = req.headers.get('origin') || '';
  if (origin) {
    let host = '';
    try {
      host = new URL(origin).hostname;
    } catch {
      return NextResponse.json({ ok: true });
    }
    const allowed =
      /(^|\.)designworldstudio\.com$/.test(host) || host === 'localhost' || host === '127.0.0.1';
    if (!allowed) return NextResponse.json({ ok: true });
  }

  let body: {
    name?: string;
    email?: string;
    company?: string;
    budget?: string;
    service?: string;
    message?: string;
    website?: string; // honeypot - real people never see this field
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  // 2. Honeypot: only a bot fills this in.
  if ((body.website || '').trim() !== '') {
    console.warn('Contact spam blocked: honeypot filled');
    return NextResponse.json({ ok: true });
  }

  const name = (body.name || '').trim().slice(0, 200);
  const email = (body.email || '').trim().slice(0, 200);
  const company = (body.company || '').trim().slice(0, 200);
  const budget = (body.budget || '').trim().slice(0, 100);
  const service = (body.service || '').trim().slice(0, 100);
  const message = (body.message || '').trim().slice(0, 5000);

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 });
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
  }

  // 3. Rate limit per IP.
  const ip =
    (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';
  if (rateLimited(ip)) {
    console.warn('Contact spam blocked: rate limit', ip);
    return NextResponse.json({ ok: true });
  }

  // 4. Content heuristics.
  const spamReason = looksLikeSpam(name, company, message);
  if (spamReason) {
    console.warn('Contact spam blocked:', spamReason, '|', email);
    return NextResponse.json({ ok: true });
  }

  const country = req.headers.get('x-vercel-ip-country') || '';
  const city = decodeURIComponent(req.headers.get('x-vercel-ip-city') || '');

  const html = `
    <h2>New project inquiry — Design World Studio</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    ${company ? `<p><strong>Company:</strong> ${escapeHtml(company)}</p>` : ''}
    ${service ? `<p><strong>Interested in:</strong> ${escapeHtml(service)}</p>` : ''}
    ${budget ? `<p><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ''}
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
    <hr>
    <p style="color:#888;font-size:12px;">Sent from ${escapeHtml([city, country].filter(Boolean).join(', ') || 'unknown location')}</p>
  `;

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: 'Design World Studio <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: email,
        subject: `New project inquiry from ${name}${country ? ` (${country})` : ''}`,
        html,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error('Resend API error:', resendRes.status, errText);
      return NextResponse.json(
        { error: 'Could not send your message right now. Please try again in a moment.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Contact route error:', err);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
