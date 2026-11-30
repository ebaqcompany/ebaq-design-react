// AI crawler detection, AI chatbot referral attribution, and lightweight Upstash Redis
// tracking shared by Vercel Edge Middleware (middleware.js) and /api/ai-traffic.
// Uses pure Web Fetch API so it runs identically on Vercel Edge and Node runtimes.

const PREFIX = 'ebaq:ai:v1:';
const RETENTION_SECONDS = 90 * 86400;

// Explicit AI assistant/crawler UAs that should receive clean Markdown twins.
// IMPORTANT: Never include Googlebot, Bingbot, or social preview bots here so
// search engines and link previews always receive full prerendered HTML.
const AI_MARKDOWN_BOTS = [
  { name: 'ClaudeBot', re: /ClaudeBot/i },
  { name: 'Claude-User', re: /Claude-User/i },
  { name: 'Claude-SearchBot', re: /Claude-SearchBot/i },
  { name: 'Anthropic-AI', re: /anthropic-ai/i },
  { name: 'OAI-SearchBot', re: /OAI-SearchBot/i },
  { name: 'ChatGPT-User', re: /ChatGPT-User/i },
  { name: 'GPTBot', re: /GPTBot/i },
  { name: 'PerplexityBot', re: /PerplexityBot/i },
  { name: 'Perplexity-User', re: /Perplexity-User/i },
  { name: 'DuckAssistBot', re: /DuckAssistBot/i },
  { name: 'MistralAI-User', re: /MistralAI-User/i },
  { name: 'Cohere-AI', re: /cohere-ai/i },
  { name: 'Meta-ExternalAgent', re: /meta-externalagent|meta-externalfetcher/i },
  { name: 'YouBot', re: /YouBot/i },
  { name: 'Bytespider', re: /Bytespider/i },
  { name: 'CCBot', re: /CCBot/i },
  { name: 'Diffbot', re: /Diffbot/i },
];

// Logged for analytics ONLY (never rewritten to Markdown to stay 100% search-safe).
const MONITOR_ONLY_AI_BOTS = [
  { name: 'Google-Extended', re: /Google-Extended/i },
  { name: 'Applebot-Extended', re: /Applebot-Extended/i },
  { name: 'Amazonbot', re: /Amazonbot/i },
];

// Human visitors arriving from AI chatbots (detected via Referer or utm_source).
const AI_REFERRERS = [
  { name: 'ChatGPT', hosts: ['chatgpt.com', 'chat.openai.com'], utm: /^(chatgpt|openai)/i },
  { name: 'Claude', hosts: ['claude.ai'], utm: /^(claude|anthropic)/i },
  { name: 'Perplexity', hosts: ['perplexity.ai'], utm: /^perplexity/i },
  { name: 'Gemini', hosts: ['gemini.google.com', 'bard.google.com'], utm: /^gemini/i },
  { name: 'Copilot', hosts: ['copilot.microsoft.com'], utm: /^copilot/i },
  { name: 'Grok', hosts: ['grok.com', 'x.ai'], utm: /^grok/i },
  { name: 'DeepSeek', hosts: ['chat.deepseek.com', 'deepseek.com'], utm: /^deepseek/i },
  { name: 'Poe', hosts: ['poe.com'], utm: /^poe$/i },
  { name: 'You.com', hosts: ['you.com'], utm: /^you(\.com)?$/i },
  { name: 'Phind', hosts: ['phind.com'], utm: /^phind/i },
  { name: 'Kagi', hosts: ['kagi.com'], utm: /^kagi/i },
];

export function classifyAiBot(userAgent = '') {
  const ua = String(userAgent || '');
  if (!ua) return null;

  // Never intercept Googlebot/Bingbot/social crawlers for Markdown rewrite.
  for (const bot of AI_MARKDOWN_BOTS) {
    if (bot.re.test(ua)) return { name: bot.name, rewriteToMarkdown: true };
  }
  for (const bot of MONITOR_ONLY_AI_BOTS) {
    if (bot.re.test(ua)) return { name: bot.name, rewriteToMarkdown: false };
  }

  // Flag legacy Chrome fingerprints (e.g., Chrome/40–79) often used by stealth AI scrapers
  // like DeepSeek — strictly monitor-only, never rewritten to Markdown.
  const chromeMatch = ua.match(/\bChrome\/(\d+)\./i);
  if (chromeMatch) {
    const major = Number(chromeMatch[1]);
    if (major >= 35 && major <= 79 && !/Googlebot|Bingbot|HeadlessChrome/i.test(ua)) {
      return { name: `Stealth-Chrome${major}`, rewriteToMarkdown: false };
    }
  }

  return null;
}

export function acceptsMarkdown(acceptHeader = '') {
  return /(?:^|,)\s*text\/markdown\b/i.test(String(acceptHeader || ''));
}

export function classifyAiReferral(referer = '', utmSource = '') {
  const utm = String(utmSource || '').trim();
  if (utm) {
    for (const ref of AI_REFERRERS) {
      if (ref.utm.test(utm)) return ref.name;
    }
  }
  const raw = String(referer || '').trim();
  if (!raw) return null;
  try {
    const host = new URL(raw).hostname.toLowerCase().replace(/^www\./, '');
    for (const ref of AI_REFERRERS) {
      if (ref.hosts.some((h) => host === h || host.endsWith(`.${h}`))) return ref.name;
    }
  } catch {
    return null;
  }
  return null;
}

export function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
  return url.startsWith('https://') && token ? { url: url.replace(/\/$/, ''), token } : null;
}

async function redisPipeline(commands) {
  const cfg = getRedisConfig();
  if (!cfg || !commands.length) return null;
  const response = await fetch(`${cfg.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
    signal: AbortSignal.timeout(3500),
  });
  if (!response.ok) throw new Error(`Redis pipeline failed (${response.status})`);
  return response.json();
}

export async function recordAiVisit({ kind, source, path, format, directMd = false, now = Date.now() }) {
  const day = new Date(now).toISOString().slice(0, 10);
  const cleanPath = String(path || '/').slice(0, 200);
  const cleanSource = String(source || 'Unknown').slice(0, 60);
  const cleanFormat = format === 'md' ? 'md' : 'html';

  const event = {
    at: new Date(now).toISOString(),
    kind, // 'bot' | 'referral'
    source: cleanSource,
    path: cleanPath,
    format: cleanFormat,
    ...(directMd ? { directMd: true } : {}),
  };

  // Always emit structured log line for Vercel Runtime Logs visibility.
  console.log('AI_TRAFFIC', JSON.stringify(event));

  const cfg = getRedisConfig();
  if (!cfg) return { stored: false };

  const ttl = String(RETENTION_SECONDS);
  const dayKey = (suffix) => `${PREFIX}day:${day}:${suffix}`;
  const commands = [];

  if (kind === 'bot') {
    commands.push(['HINCRBY', dayKey('bots'), cleanSource, '1']);
    commands.push(['EXPIRE', dayKey('bots'), ttl]);
    commands.push(['HINCRBY', dayKey('pages'), cleanPath, '1']);
    commands.push(['EXPIRE', dayKey('pages'), ttl]);
    commands.push(['HINCRBY', dayKey('bot_pages'), `${cleanSource}|${cleanPath}`, '1']);
    commands.push(['EXPIRE', dayKey('bot_pages'), ttl]);
    commands.push(['HINCRBY', dayKey('formats'), cleanFormat, '1']);
    commands.push(['EXPIRE', dayKey('formats'), ttl]);
  } else if (kind === 'referral') {
    commands.push(['HINCRBY', dayKey('referrals'), cleanSource, '1']);
    commands.push(['EXPIRE', dayKey('referrals'), ttl]);
    commands.push(['HINCRBY', dayKey('ref_pages'), `${cleanSource}|${cleanPath}`, '1']);
    commands.push(['EXPIRE', dayKey('ref_pages'), ttl]);
  }

  commands.push(['LPUSH', `${PREFIX}recent`, JSON.stringify(event)]);
  commands.push(['LTRIM', `${PREFIX}recent`, '0', '99']);
  commands.push(['EXPIRE', `${PREFIX}recent`, ttl]);

  await redisPipeline(commands);
  return { stored: true };
}

function parseHashResult(raw) {
  const out = {};
  if (Array.isArray(raw)) {
    for (let i = 0; i < raw.length; i += 2) {
      out[raw[i]] = Number(raw[i + 1]) || 0;
    }
  } else if (raw && typeof raw === 'object') {
    for (const [k, v] of Object.entries(raw)) out[k] = Number(v) || 0;
  }
  return out;
}

export async function getAiTrafficReport(days = 14) {
  const cfg = getRedisConfig();
  if (!cfg) return { configured: false };

  const clampedDays = Math.min(90, Math.max(1, Number(days) || 14));
  const dateKeys = [];
  const today = new Date();
  for (let i = 0; i < clampedDays; i++) {
    const d = new Date(today.getTime() - i * 86400000);
    dateKeys.push(d.toISOString().slice(0, 10));
  }

  const commands = [];
  for (const day of dateKeys) {
    commands.push(['HGETALL', `${PREFIX}day:${day}:bots`]);
    commands.push(['HGETALL', `${PREFIX}day:${day}:pages`]);
    commands.push(['HGETALL', `${PREFIX}day:${day}:bot_pages`]);
    commands.push(['HGETALL', `${PREFIX}day:${day}:formats`]);
    commands.push(['HGETALL', `${PREFIX}day:${day}:referrals`]);
    commands.push(['HGETALL', `${PREFIX}day:${day}:ref_pages`]);
  }
  commands.push(['LRANGE', `${PREFIX}recent`, '0', '49']);

  const results = await redisPipeline(commands);

  const bots = {};
  const pages = {};
  const pageBots = {};
  const formats = { md: 0, html: 0 };
  const referrals = {};
  const referralPages = {};
  const daily = [];

  for (let i = 0; i < dateKeys.length; i++) {
    const base = i * 6;
    const dayBots = parseHashResult(results[base]?.result);
    const dayPages = parseHashResult(results[base + 1]?.result);
    const dayBotPages = parseHashResult(results[base + 2]?.result);
    const dayFormats = parseHashResult(results[base + 3]?.result);
    const dayReferrals = parseHashResult(results[base + 4]?.result);
    const dayRefPages = parseHashResult(results[base + 5]?.result);

    let dayBotTotal = 0;
    let dayRefTotal = 0;

    for (const [k, v] of Object.entries(dayBots)) {
      bots[k] = (bots[k] || 0) + v;
      dayBotTotal += v;
    }
    for (const [k, v] of Object.entries(dayPages)) {
      pages[k] = (pages[k] || 0) + v;
    }
    for (const [k, v] of Object.entries(dayBotPages)) {
      const [bot, page] = k.split('|');
      if (!page) continue;
      pageBots[page] ??= {};
      pageBots[page][bot] = (pageBots[page][bot] || 0) + v;
    }
    formats.md += dayFormats.md || 0;
    formats.html += dayFormats.html || 0;

    for (const [k, v] of Object.entries(dayReferrals)) {
      referrals[k] = (referrals[k] || 0) + v;
      dayRefTotal += v;
    }
    for (const [k, v] of Object.entries(dayRefPages)) {
      referralPages[k] = (referralPages[k] || 0) + v;
    }

    daily.push({ day: dateKeys[i], botVisits: dayBotTotal, mdServed: dayFormats.md || 0, referrals: dayRefTotal });
  }

  const recentRaw = results[results.length - 1]?.result || [];
  const recent = recentRaw
    .map((item) => {
      try {
        return JSON.parse(item);
      } catch {
        return null;
      }
    })
    .filter(Boolean);

  const sortEntries = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1]);

  const topPages = sortEntries(pages).slice(0, 50).map(([path, count]) => ({
    path,
    count,
    bots: sortEntries(pageBots[path] || {}).map(([name, c]) => `${name} (${c})`).join(', '),
  }));

  const topReferralPages = sortEntries(referralPages).slice(0, 30).map(([key, count]) => {
    const [source, path] = key.split('|');
    return { source, path, count };
  });

  const totalBotVisits = Object.values(bots).reduce((a, b) => a + b, 0);
  const totalReferrals = Object.values(referrals).reduce((a, b) => a + b, 0);

  return {
    configured: true,
    days: clampedDays,
    totals: {
      botVisits: totalBotVisits,
      mdServed: formats.md,
      htmlServedToBots: formats.html,
      humanReferrals: totalReferrals,
    },
    bots: sortEntries(bots).map(([name, count]) => ({ name, count })),
    referrals: sortEntries(referrals).map(([name, count]) => ({ name, count })),
    topPages,
    topReferralPages,
    daily: daily.reverse(),
    recent,
  };
}
