/**
 * POST /api/pilot — public "Book a pilot" form on the landing page.
 *
 * No auth (prospects have no account). Guards instead:
 *   - honeypot field `website` (bots fill it, humans never see it)
 *   - per-IP rate limit (5 / 10 min, in-memory: good enough for one
 *     serverless instance; a determined spammer still only reaches our inbox)
 *   - field length caps + email shape check
 *
 * Sends one email to NOTIFY_EMAIL with Reply-To set to the prospect.
 * Returns 503 if no email provider accepted it, so the form can say so
 * honestly instead of showing a fake success.
 */

import { NextRequest, NextResponse } from 'next/server';
import { sendPilotRequestEmail } from '@/lib/email';

export const dynamic = 'force-dynamic';

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(t => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const LIMITS = { name: 120, email: 200, company: 160, role: 120, teamSize: 40, message: 2000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests. Please try again in a few minutes.' }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }); }

  // Honeypot: pretend success so bots learn nothing.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true });
  }

  const field = (k: keyof typeof LIMITS) => String(body[k] ?? '').trim().slice(0, LIMITS[k]);
  const lead = {
    name: field('name'), email: field('email'), company: field('company'),
    role: field('role'), teamSize: field('teamSize'), message: field('message'),
  };

  const errors: Record<string, string> = {};
  if (!lead.name) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(lead.email)) errors.email = 'Please enter a valid work email.';
  if (!lead.company) errors.company = 'Please enter your agency or company.';
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  const sent = await sendPilotRequestEmail(lead);
  if (!sent) {
    console.error('[pilot] request not delivered — no email provider accepted it', { company: lead.company });
    return NextResponse.json({ error: 'We couldn’t send your request just now. Please try again shortly.' }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
