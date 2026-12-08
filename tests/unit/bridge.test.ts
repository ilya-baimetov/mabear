import { beforeEach, describe, expect, it, vi } from 'vitest';
import { signSession } from '../../worker/auth';
import worker from '../../worker/bridge';
import { resetRateLimits } from '../../worker/rateLimit';

const origin = 'https://mabear-storybook.ilya-baimetov.workers.dev';
const auth = { DEMO_PASSWORD: 'bridge-test-only', SESSION_SECRET: 'test-only-key' };
const request = (path = '/', cookie = '') => new Request(origin + path, { headers: { cookie } });
const loginRequest = (password = auth.DEMO_PASSWORD, cookie = '') => new Request(origin + '/login', {
  method: 'POST',
  headers: { cookie },
  body: new URLSearchParams({ password }),
});

beforeEach(resetRateLimits);

describe('Storybook authentication', () => {
  it('returns to the voice audition after sign-in with both cookies handled', async () => {
    const env = { ...auth, ASSETS: { fetch: vi.fn() } };
    const denied = await worker.fetch(request('/voice/'), env);
    expect(denied.headers.get('location')).toBe('/login?next=voice');
    const page = await worker.fetch(request('/login?next=voice'), env);
    expect(page.headers.get('set-cookie')).toContain('mb_audition_return=1');
    const signed = await worker.fetch(loginRequest(auth.DEMO_PASSWORD, 'mb_audition_return=1'), env);
    expect(signed.headers.get('location')).toBe('/voice/');
    expect(signed.headers.get('set-cookie')).toContain('mb_session=');
    expect(signed.headers.get('set-cookie')).toContain('Max-Age=0');
    const arbitrary = await worker.fetch(request('/login?next=https://elsewhere.example'), env);
    expect(arbitrary.headers.get('set-cookie')).toBeNull();
  });

  it('keeps assets and API routes private without a valid session', async () => {
    const assets = vi.fn();
    const env = { ...auth, ASSETS: { fetch: assets } };
    const asset = await worker.fetch(request('/assets/character.glb', 'mb_session=invalid'), env);
    expect(asset.status).toBe(302);
    expect(asset.headers.get('location')).toBe('/login');
    expect((await worker.fetch(request('/api/direct'), env)).status).toBe(401);
    expect((await worker.fetch(request('/api/unknown'), env)).status).toBe(401);
    expect(assets).not.toHaveBeenCalled();
  });

  it('rejects sign-in when the password is wrong or unavailable', async () => {
    const assets = vi.fn();
    const wrong = await worker.fetch(loginRequest('wrong-password'), { ...auth, ASSETS: { fetch: assets } });
    const unavailable = await worker.fetch(loginRequest(), { ASSETS: { fetch: assets } });
    for (const res of [wrong, unavailable]) {
      expect(res.headers.get('location')).toBe('/login?error=1');
      expect(res.headers.get('set-cookie')).toBeNull();
    }
    expect(assets).not.toHaveBeenCalled();
  });

  it('accepts a session issued with the previous auth settings', async () => {
    const assets = vi.fn(async () => new Response('storybook edition'));
    const cookie = 'mb_session=' + await signSession(auth);
    const env = { ...auth, ASSETS: { fetch: assets } };
    const res = await worker.fetch(request('/assets/app.js', cookie), env);
    expect(await res.text()).toBe('storybook edition');
    expect(res.headers.get('Cache-Control')).toBe('private, no-store');
    expect((await worker.fetch(request('/api/unknown', cookie), env)).status).toBe(404);
    expect(assets).toHaveBeenCalledOnce();
  });

  it('handles the full login, session and logout flow in Storybook', async () => {
    const assets = vi.fn(async () => new Response('storybook edition'));
    const env = { ...auth, ASSETS: { fetch: assets } };
    const login = await worker.fetch(new Request(origin + '/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ password: auth.DEMO_PASSWORD }),
    }), env);
    expect(login.status).toBe(200);
    expect(login.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');
    const header = login.headers.get('set-cookie')!;
    expect(header).toContain('HttpOnly');
    expect(header).toContain('Secure');
    expect(header).not.toContain('Domain=');
    const cookie = header.split(';')[0];
    expect(await (await worker.fetch(request('/', cookie), env)).text()).toBe('storybook edition');
    const logout = await worker.fetch(request('/logout', cookie), env);
    expect(logout.headers.get('location')).toBe('/login');
    expect(logout.headers.get('set-cookie')).toContain('Max-Age=0');
  });
});
