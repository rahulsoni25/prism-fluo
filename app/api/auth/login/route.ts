/**
 * POST /api/auth/login
 *
 * Email and password sign-in. A session is only ever issued after the
 * password matches the stored hash. Accounts without a password (created
 * through Google, for example) sign in with Google, or set a password
 * through the emailed reset link.
 *
 * Body:  { email: string, password?: string, name?: string }
 * Reply: 200 { id, email, name } + Set-Cookie
 *        401 on failure
 */

import { NextRequest, NextResponse } from 'next/server';
import { signSession, SESSION_COOKIE_NAME, SESSION_COOKIE_OPTIONS } from '@/lib/auth/session';
import { verifyPassword } from '@/lib/auth/password';
import { isAllowedEmail, WORK_EMAIL_ERROR } from '@/lib/auth/email-policy';
import { checkRateLimit, clientIp, rateLimitResponse } from '@/lib/auth/rate-limit';
import { db, getPool } from '@/lib/db/client';

export async function POST(req: NextRequest) {
  // Rate-limit by IP — 5 attempts per 5 minutes per IP. Generous enough for
  // legitimate fat-finger retries, tight enough to throttle a credential
  // stuffing attempt to ~1k/hour from one IP.
  const ip = clientIp(req);
  const rl = await checkRateLimit(`login:ip:${ip}`, { max: 5, windowMs: 5 * 60_000 });
  if (!rl.ok) return rateLimitResponse(rl.retryAfterSec, rl.message);

  let body: any;
  try { body = await req.json(); } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }

  const email:    string = (body?.email    ?? '').toLowerCase().trim();
  const password: string = (body?.password ?? '');

  if (!email || !email.includes('@')) {
    return NextResponse.json({ error: 'Valid email required' }, { status: 400 });
  }
  if (!isAllowedEmail(email)) {
    return NextResponse.json({ error: WORK_EMAIL_ERROR }, { status: 403 });
  }

  // Second rate-limit dimension: per-email so a distributed attempt against
  // one account from many IPs is also throttled. 10 / 15 min.
  const rlEmail = await checkRateLimit(`login:email:${email}`, { max: 10, windowMs: 15 * 60_000 });
  if (!rlEmail.ok) return rateLimitResponse(rlEmail.retryAfterSec, rlEmail.message);

  // Look up the user. If they signed up the normal way, they'll have a
  // password_hash and we MUST verify it before issuing a session.
  let existing: { id: string; email: string; name: string | null; image: string | null; password_hash: string | null } | null = null;
  try {
    const { rows } = await db.query(
      'SELECT id, email, name, image, password_hash FROM users WHERE email = $1',
      [email],
    );
    if (rows.length > 0) existing = rows[0];
    // db.query returns no rows when the database is down. Probe with a call
    // that throws, so an outage is not reported as a missing account.
    else await getPool().query('SELECT 1');
  } catch (err) {
    console.error('[login] user lookup failed:', err);
    return NextResponse.json(
      { error: 'Our database is temporarily unavailable. Please try signing in again in a minute.' },
      { status: 503 },
    );
  }

  if (existing?.password_hash) {
    if (!password) {
      return NextResponse.json({ error: 'Password required.' }, { status: 400 });
    }
    const ok = await verifyPassword(password, existing.password_hash);
    if (!ok) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }
    const token = await signSession({
      userId:   existing.id,
      email:    existing.email,
      name:     existing.name,
      image:    existing.image,
      provider: 'demo',
    });
    const res = NextResponse.json({ id: existing.id, email: existing.email, name: existing.name });
    res.cookies.set(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);
    return res;
  }

  // No account, or an account without a password. Never sign in on the email
  // alone. One message for both cases, so it does not reveal which it is.
  return NextResponse.json(
    { error: 'No password is set for this email. Continue with Google, use "Forgot password?" to set one, or sign up.' },
    { status: 401 },
  );
}
