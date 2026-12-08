import { beforeEach, describe, expect, it, vi } from 'vitest';
import worker from '../../worker/bridge';
import { signSession } from '../../worker/auth';
import { handleDirect } from '../../worker/direct';
import { resetRateLimits } from '../../worker/rateLimit';

vi.mock('../../worker/direct', () => ({
  handleDirect: vi.fn(async () => Response.json({ source: 'llm', beatScript: { beats: [{ actor: 'lady_bear', verb: 'wave' }] } })),
}));

const env = () => ({ DEMO_PASSWORD: 'test-only', SESSION_SECRET: 'test-only-key', ANTHROPIC_API_KEY: 'unit-test-only', ASSETS: { fetch: vi.fn() } });
const req = (headers: Record<string, string> = {}) => new Request('https://storybook.example/api/direct', {
  method: 'POST',
  headers: { 'content-type': 'application/json', ...headers },
  body: '{}',
});

beforeEach(() => {
  vi.clearAllMocks();
  resetRateLimits();
});

describe('expanded director routing', () => {
  it('authenticates a signed session and directs with the current cast', async () => {
    const e = env();
    const cookie = 'mb_session=' + await signSession(e);
    const response = await worker.fetch(req({ cookie }), e);
    expect(response.status).toBe(200);
    expect(handleDirect).toHaveBeenCalledWith(expect.any(Request), e);
    expect((await response.json()).beatScript.beats[0].actor).toBe('lady_bear');
  });

  it('enforces the session limit even when unrelated cookies change', async () => {
    const e = env();
    const session = 'mb_session=' + await signSession(e);
    for (let i = 0; i < 30; i++) {
      expect((await worker.fetch(req({ cookie: `${session}; unrelated=${i}` }), e)).status).toBe(200);
    }
    expect((await worker.fetch(req({ cookie: `${session}; unrelated=again` }), e)).status).toBe(429);
    expect(handleDirect).toHaveBeenCalledTimes(30);
  });

  it('rejects cross-origin and unauthenticated paid requests', async () => {
    const e = env();
    const cookie = 'mb_session=' + await signSession(e);
    expect((await worker.fetch(req({ cookie, origin: 'https://elsewhere.example' }), e)).status).toBe(403);
    expect((await worker.fetch(req(), e)).status).toBe(401);
    expect(handleDirect).not.toHaveBeenCalled();
  });
});
