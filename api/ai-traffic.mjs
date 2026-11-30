import { reportAuthorized } from '../lib/conversions/core.mjs';
import { getAiTrafficReport } from '../lib/ai/tracker.mjs';

const esc = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'");

  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET' });
    return res.end();
  }

  if (!reportAuthorized(req.headers.authorization, process.env.CONVERSION_REPORT_TOKEN)) {
    res.writeHead(401, { 'WWW-Authenticate': 'Basic realm="Ebaq AI traffic report"' });
    return res.end('Authentication required');
  }

  try {
    const params = new URL(req.url, 'https://www.ebaqdesign.com').searchParams;
    const days = Math.min(90, Math.max(1, Number(params.get('days')) || 14));
    const report = await getAiTrafficReport(days);

    if (params.get('format') === 'json') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify(report, null, 2));
    }

    if (!report.configured) {
      res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('AI traffic store is not configured (set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN).');
    }

    const botRows = report.bots.length
      ? report.bots.map((b) => `<tr><td><strong>${esc(b.name)}</strong></td><td>${b.count}</td></tr>`).join('')
      : '<tr><td colspan="2">No AI bot visits recorded yet in this period.</td></tr>';

    const refRows = report.referrals.length
      ? report.referrals.map((r) => `<tr><td><strong>${esc(r.name)}</strong></td><td>${r.count}</td></tr>`).join('')
      : '<tr><td colspan="2">No human referrals from AI chatbots recorded yet in this period.</td></tr>';

    const pageRows = report.topPages.length
      ? report.topPages
          .map(
            (p) =>
              `<tr><td><code>${esc(p.path)}</code></td><td><strong>${p.count}</strong></td><td>${esc(p.bots)}</td></tr>`
          )
          .join('')
      : '<tr><td colspan="3">No crawled pages recorded yet.</td></tr>';

    const refPageRows = report.topReferralPages.length
      ? report.topReferralPages
          .map((r) => `<tr><td><strong>${esc(r.source)}</strong></td><td><code>${esc(r.path)}</code></td><td>${r.count}</td></tr>`)
          .join('')
      : '<tr><td colspan="3">No AI referral landing pages recorded yet.</td></tr>';

    const recentRows = report.recent.length
      ? report.recent
          .map(
            (ev) =>
              `<tr><td>${esc(ev.at.replace('T', ' ').slice(0, 19))} UTC</td><td><span class="pill ${ev.kind === 'referral' ? 'pill--ref' : 'pill--bot'}">${esc(ev.kind)}</span></td><td>${esc(ev.source)}</td><td><code>${esc(ev.path)}</code></td><td><code>${esc(ev.format)}</code></td></tr>`
          )
          .join('')
      : '<tr><td colspan="5">No recent events yet.</td></tr>';

    const dayLinks = [7, 14, 30, 90]
      .map((d) => `<a href="?days=${d}" class="${d === days ? 'active' : ''}">${d}d</a>`)
      .join(' ');

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AI Traffic & Markdown Report | Ebaq Design</title>
<style>
  body { font: 15px/1.5 -apple-system, BlinkMacSystemFont, system-ui, sans-serif; margin: 32px auto; max-width: 1280px; padding: 0 20px; color: #111; }
  h1 { font-size: 30px; margin: 0 0 6px; }
  h2 { font-size: 20px; margin: 32px 0 12px; }
  .sub { color: #555; margin: 0 0 20px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
  .sub a { color: #111; text-decoration: none; border: 1px solid #ccc; padding: 4px 10px; border-radius: 99px; font-size: 13px; }
  .sub a.active { background: #111; color: #fff; border-color: #111; }
  .kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin: 20px 0 28px; }
  .kpi { border: 1px solid #ddd; border-radius: 12px; padding: 16px 18px; background: #fafafa; }
  .kpi strong { display: block; font-size: 28px; line-height: 1.1; margin-bottom: 4px; }
  .kpi span { color: #555; font-size: 13px; }
  .grid2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(340px, 1fr)); gap: 24px; }
  table { border-collapse: collapse; width: 100%; font-size: 14px; }
  th, td { text-align: left; padding: 10px 12px; border-bottom: 1px solid #e5e5e5; vertical-align: top; }
  th { background: #e6f7ff; font-weight: 600; }
  code { background: #f2f2f2; padding: 2px 6px; border-radius: 4px; font-size: 13px; }
  .pill { display: inline-block; padding: 2px 8px; border-radius: 99px; font-size: 12px; font-weight: 600; text-transform: uppercase; }
  .pill--bot { background: #e6f7ff; color: #005b82; }
  .pill--ref { background: #fef3c7; color: #854d0e; }
  .scroll { overflow-x: auto; }
  small { display: block; margin-top: 28px; color: #666; }
</style>
</head>
<body>
  <h1>AI Traffic &amp; Markdown Report</h1>
  <div class="sub">
    <span>Last ${days} days</span>
    ${dayLinks}
    <a href="?days=${days}&format=json">JSON</a>
    <a href="/api/conversion-report?days=${days}">Booking sources &rarr;</a>
  </div>

  <div class="kpis">
    <div class="kpi"><strong>${report.totals.botVisits}</strong><span>AI bot crawls</span></div>
    <div class="kpi"><strong>${report.totals.mdServed}</strong><span>Markdown (.md) responses served</span></div>
    <div class="kpi"><strong>${report.totals.humanReferrals}</strong><span>Human visitors from AI chatbots</span></div>
    <div class="kpi"><strong>${report.topPages.length}</strong><span>Unique pages crawled by AI</span></div>
  </div>

  <div class="grid2">
    <div>
      <h2>Visits by AI Bot</h2>
      <div class="scroll"><table><thead><tr><th>Bot / Agent</th><th>Visits</th></tr></thead><tbody>${botRows}</tbody></table></div>
    </div>
    <div>
      <h2>Human Visitors From AI Chatbots</h2>
      <div class="scroll"><table><thead><tr><th>AI Platform</th><th>Visits</th></tr></thead><tbody>${refRows}</tbody></table></div>
    </div>
  </div>

  <h2>Top Pages AI Bots Crawl Most</h2>
  <div class="scroll"><table><thead><tr><th>Page</th><th>Total Crawls</th><th>Breakdown by Bot</th></tr></thead><tbody>${pageRows}</tbody></table></div>

  <h2>Landing Pages From AI Chatbot Referrals</h2>
  <div class="scroll"><table><thead><tr><th>AI Platform</th><th>Landing Page</th><th>Visits</th></tr></thead><tbody>${refPageRows}</tbody></table></div>

  <h2>Recent Activity (Last 50 Events)</h2>
  <div class="scroll"><table><thead><tr><th>Time</th><th>Type</th><th>Source</th><th>Path</th><th>Format</th></tr></thead><tbody>${recentRows}</tbody></table></div>

  <small>Data retention: 90 days in Upstash Redis. No IP addresses, cookies, or personal user data are stored. Protected by CONVERSION_REPORT_TOKEN.</small>
</body>
</html>`);
  } catch (error) {
    console.error('AI traffic report failed:', error?.message || error);
    res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('AI traffic report unavailable: check Redis configuration');
  }
}
