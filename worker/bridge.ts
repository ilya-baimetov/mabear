// Storybook's password gate, director, speech and protected assets.
import { handleDirect } from "./direct";
import { directLimiter, rateLimitResponse, speechLimiter } from "./rateLimit";
import { getSessionCookie, isAuthenticated } from './auth';
import { createHandler, type Env as AppEnv } from './index';
import {handleSpeech,type SpeechEnv} from './speech';
export {MashaSpeech} from './speech';

type Env = AppEnv & SpeechEnv;
const handleAuth = createHandler();

function secured(response: Response): Response {
  const res = new Response(response.body, response);
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Referrer-Policy", "same-origin");
  res.headers.set("X-Content-Type-Options", "nosniff");
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/health") {
      return secured(Response.json({ ok: true, service: "mabear-storybook", edition: "codex" }));
    }
    if (url.pathname === "/robots.txt") {
      return secured(new Response("User-agent: *\nDisallow: /\n"));
    }
    try {
      if (url.pathname === '/login') {
        const res = secured(await handleAuth(request, env));
        const secureAttr = url.protocol === 'https:' ? '; Secure' : '';
        // The password handler returns to /. Remember the voice audition as a
        // fixed destination without accepting arbitrary redirect URLs.
        if (request.method === 'GET' && url.searchParams.get('next') === 'voice') {
          res.headers.append('Set-Cookie', `mb_audition_return=1; Path=/; Max-Age=600; HttpOnly${secureAttr}; SameSite=Lax`);
        }
        if (request.method === 'POST' && res.status === 303 && res.headers.get('Location') === '/' && /(?:^|;\s*)mb_audition_return=1(?:;|$)/.test(request.headers.get('cookie') ?? '')) {
          res.headers.set('Location', '/voice/');
          res.headers.append('Set-Cookie', `mb_audition_return=; Path=/; Max-Age=0; HttpOnly${secureAttr}; SameSite=Lax`);
        }
        return res;
      }
      if (url.pathname === "/logout") {
        return secured(await handleAuth(request, env));
      }
      if (!(await isAuthenticated(request, env))) {
        if (url.pathname.startsWith("/api/")) return secured(Response.json({ error: "unauthorized", login: "/login" }, { status: 401 }));
        return secured(new Response(null, { status: 302, headers: { location: url.pathname === '/voice/' || url.pathname === '/voice' ? '/login?next=voice' : url.searchParams.get("pitch") === "1" ? "/login?pitch=1" : "/login" } }));
      }
      if (url.pathname === '/api/speech' || url.pathname.startsWith('/api/speech/')) {
        const origin = request.headers.get('origin');
        if (origin && origin !== url.origin) return secured(Response.json({ error: 'origin_not_allowed' }, { status: 403 }));
        if (request.method === 'POST' && url.pathname === '/api/speech') {
          const decision = speechLimiter.check(getSessionCookie(request) ?? request.headers.get("cf-connecting-ip") ?? "anonymous");
          if (!decision.ok) return secured(rateLimitResponse(decision));
        }
        return secured(await handleSpeech(request, env));
      }
      if (url.pathname === "/api/direct") {
        if (request.method !== "POST") return secured(Response.json({ error: "method_not_allowed" }, { status: 405, headers: { allow: "POST" } }));
        const origin=request.headers.get('origin');
        if(origin && origin!==url.origin) return secured(Response.json({error:'origin_not_allowed'},{status:403}));
        const decision = directLimiter.check(getSessionCookie(request) ?? request.headers.get("cf-connecting-ip") ?? "anonymous");
        if (!decision.ok) return secured(rateLimitResponse(decision));
        return secured(await handleDirect(request, env));
      }
      if (url.pathname.startsWith("/api/")) {
        return secured(Response.json({ error: "not_found" }, { status: 404 }));
      }
      return secured(await env.ASSETS.fetch(request));
    } catch {
      if (url.pathname.startsWith("/api/")) return secured(Response.json({ error: "service_unavailable" }, { status: 503 }));
      return secured(new Response("The story playground is resting. Please try again shortly.", { status: 503 }));
    }
  },
};
