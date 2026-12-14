import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const send = vi.fn();
vi.mock('resend', () => ({ Resend: class { emails = { send }; } }));

const lead = { name: 'A', email: 'a@example.com', company: 'B', role: '', teamSize: '', message: '' };

describe('pilot request email', () => {
  beforeEach(() => {
    vi.resetModules();
    send.mockReset();
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubEnv('SMTP_USER', '');
    vi.stubEnv('SMTP_PASS', '');
  });
  afterEach(() => vi.unstubAllEnvs());

  it('reports failure when Resend rejects the send', async () => {
    send.mockResolvedValue({ data: null, error: { message: 'domain not verified' } });
    const { sendPilotRequestEmail } = await import('@/lib/email');
    expect(await sendPilotRequestEmail(lead)).toBe(false);
  });

  it('reports success when Resend accepts it', async () => {
    send.mockResolvedValue({ data: { id: '1' }, error: null });
    const { sendPilotRequestEmail } = await import('@/lib/email');
    expect(await sendPilotRequestEmail(lead)).toBe(true);
  });
});
