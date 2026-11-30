// Vercel Routing Middleware (Edge)
// 1. Serves clean pre-generated .md twins to AI assistants/crawlers and clients sending
//    Accept: text/markdown, with zero visual or functional change for human visitors or Googlebot.
// 2. Tracks both AI bot crawls and human referrals arriving from AI chatbots (ChatGPT, Claude,
//    Perplexity, Gemini, Copilot, Grok, DeepSeek) asynchronously via context.waitUntil.

import { MD_ROUTES } from './lib/ai/md-routes.mjs';
import { acceptsMarkdown, classifyAiBot, classifyAiReferral, recordAiVisit } from './lib/ai/tracker.mjs';

const STATIC_EXT_RE = /\.(?:js|mjs|cjs|css|map|png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|eot|mp4|webm|mov|mp3|wav|pdf|zip|xml|json|lottie|obj)$/i;

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

function mdPathFor(routePath) {
  return routePath === '/' ? '/index.md' : `${routePath}.md`;
}

export default function middleware(request, context) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }

  const url = new URL(request.url);
  const pathname = url.pathname;

  // Fast-path exit for API routes and static assets.
  if (pathname.startsWith('/api/') || pathname.startsWith('/assets/') || STATIC_EXT_RE.test(pathname)) {
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }

  const ua = request.headers.get('user-agent') || '';
  const accept = request.headers.get('accept') || '';
  const referer = request.headers.get('referer') || '';
  const utmSource = url.searchParams.get('utm_source') || '';

  const bot = classifyAiBot(ua);
  const wantsMarkdown = acceptsMarkdown(accept);
  const isDirectMd = pathname.endsWith('.md') || pathname === '/llms.txt' || pathname === '/llms-full.txt';

  const trackAsync = (payload) => {
    const p = recordAiVisit(payload).catch(() => {});
    if (context && typeof context.waitUntil === 'function') {
      context.waitUntil(p);
    }
  };

  // Direct requests to .md / llms.txt files: pass straight to static CDN and log if AI/agent.
  if (isDirectMd) {
    const source = bot?.name || (wantsMarkdown ? 'Markdown-Agent' : 'Direct-MD');
    trackAsync({ kind: 'bot', source, path: pathname, format: 'md', directMd: true });
    return new Response(null, {
      headers: {
        'x-middleware-next': '1',
        'Vary': 'Accept, User-Agent',
      },
    });
  }

  const normalized = normalizePath(pathname);
  const hasMdTwin = MD_ROUTES.has(normalized);

  // Rewrite to clean Markdown ONLY when:
  // - the route has a verified pre-built .md twin (never breaks 301 redirects or 404s)
  // - AND either the client explicitly requested Accept: text/markdown OR is a named AI assistant/crawler
  //   (Googlebot, Bingbot, social bots, stealth Chrome, and human browsers always receive normal HTML).
  if (hasMdTwin && (wantsMarkdown || bot?.rewriteToMarkdown)) {
    const targetUrl = new URL(mdPathFor(normalized), request.url);
    const source = bot?.name || 'Accept-Markdown-Agent';
    trackAsync({ kind: 'bot', source, path: normalized, format: 'md' });
    return new Response(null, {
      headers: {
        'x-middleware-rewrite': targetUrl.toString(),
        'Vary': 'Accept, User-Agent',
      },
    });
  }

  // Monitor-only AI bots (e.g., Google-Extended, Applebot-Extended, legacy Chrome scrapers).
  if (bot) {
    trackAsync({ kind: 'bot', source: bot.name, path: normalized, format: 'html' });
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }

  // Human visitors referred from AI chatbots (ChatGPT, Claude, Perplexity, Gemini, etc.).
  const aiReferral = classifyAiReferral(referer, utmSource);
  if (aiReferral) {
    trackAsync({ kind: 'referral', source: aiReferral, path: normalized, format: 'html' });
  }

  return new Response(null, { headers: { 'x-middleware-next': '1' } });
}

export const config = {
  matcher: [
    '/((?!api/|assets/|images/|case-study/|portfolio/|shop-assets/|client-logos/|testimonials/|textures/|fonts/|foxberman/|tools/article-graphics/|ai-tools/|services/.*\\.|favicon\\.ico).*)',
  ],
};
