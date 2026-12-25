# Restore ebaqdesign.com GA4 (December 25, 2026)

## Evidence

- Current publicly served home, blog index, article, and work pages contain only `G-PP6620RJY1`. Both apex and www serve/redirect to the same production host. HTTP response has no CSP blocking Google. There was no GA consent implementation in the inspected HTML.
- The saved original Webflow page at `ebaqdesign_com_webflow/The Best Adobe Creative Cloud Discounts in 2025.html` was saved from www.ebaqdesign.com/blog/best-adobe-discounts and has the original `G-XHZN8PV43B`. The user's GA dashboard confirms this same measurement ID in property 330383311 and a no-data-received warning.
- Commit ff3ce3ed on March 3 added `G-PP6620RJY1` explicitly titled “Add GA4 analytics (G-PP6620RJY1) to ebaq.design”. The August 17 redesign commit dce86901 carried that tag. This explains why the old property could stop receiving visits around the migration; exact deployment timestamps and the extent of any actual SEO loss must be confirmed separately. New property ownership/traffic totals require dashboard visibility, not inferred from the ID.
- Commit ea0a85c3 on October 16 changed the previous async tag to delay until window load + 2s, causing avoidable risk of brief visits being missed. This is later than the August break, not the explanation for its date.
- The `/api/track` first-party lead attribution hook is separate from GA4 and is not changed.

## Change

Use the original .com GA4 stream, immediately request the standard async gtag script on production .com hosts only, respect Global Privacy Control/Do Not Track opt-out, configure one default initial pageview, sanitize initial page location/referrer, add no explicit page_view event and no second property tag. Existing former stream/property/history are not deleted.

Confirm old stream's Enhanced Measurement > Page views > advanced history changes when restoring. Official [GA4 SPA guidance](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications) and [pageview guidance](https://developers.google.com/analytics/devguides/collection/ga4/views) note that manually sent pageviews and automatic history changes can duplicate. This patch does not add manual events. Main navigation uses normal links/full page loads; the default stream history tracking is not known until dashboard inspection.

Initial page_location contains protocol/host/path only; initial referrer is origin only. Full guarantee of query-free tracking for automatic SPA history navigation or other enhanced measurement events requires separately configuring Google Analytics automatic history/form/click collection and redaction or implementing manual sanitized pageviews while disabling automatic history pageviews. The branch does not silently modify those stream settings, existing first-party lead attribution, or legal/CMP behavior. Evaluate sensitive form/brief and private/noindex routes before enabling additional tracking. No GA user identifiers or explicit query/event payloads are introduced.

## Verification

`node --test tests/ga4-tag.test.mjs` checks exactly one correct async tag/config command, sanitized initial URL/referrer, no local/preview host or privacy opt-out initialization.

Isolated headless browser (fresh temporary profile, no user browser session) used request interception for **all** requests, including stubbed Google tag request and aborted others. Current served HTML requested old G-PP6620RJY1 at ~2031ms, patched HTML requested correct G-XHZN8PV43B at ~30ms, with no query/hash in the config. No live analytics event or synthetic real traffic was sent. Actual GA reporting can only be verified once owner approves and deploys the patch, via genuine visits to the site; compare realtime/debug status and historical data in the two properties. Data collected in the other property is retained and historical gaps cannot be retroactively moved by changing the tag.
