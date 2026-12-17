---
title: Consent and cookies
summary: Hold the pixel with ttq.holdConsent until the visitor decides, then call grantConsent or revokeConsent; the cookies it sets last 13 months.
status: reviewed
checked: 2026-12-16
sources:
  - https://ads.tiktok.com/help/article/about-tiktok-pixel-consent-mode
  - https://ads.tiktok.com/help/article/using-cookies-with-tiktok-pixel
  - https://ads.tiktok.com/help/article/how-to-use-cookies-with-tiktok-pixel
  - https://ads.tiktok.com/help/article/advanced-matching-web
  - https://cdn.jsdelivr.net/npm/@c15t/integrations@3.3.0/dist/vendors/ads-and-pixels/tiktok-pixel.js
order: 4
---

TikTok's **Pixel Consent Mode** has three states. While consent is held, the pixel queues events instead of sending them. Granting sends the queue and resumes normal collection. Revoking stops collection for that visitor, and since November 2026 TikTok also deletes the website data it holds from that visitor's earlier consented visits. That deletion happens on TikTok's side; no code change is needed for it.

## Code

TikTok's developer guide for consent mode is rendered by script and we could not read it. The method names below come from the current base code's method list and from consent tools that integrate with it. This sample was not run.

```js
// in the base code, before ttq.load(...)
ttq.holdConsent();

// when your banner reports a choice
ttq.grantConsent();   // visitor accepted marketing cookies
ttq.revokeConsent();  // visitor refused or withdrew
```

Call `holdConsent` on every page load until you know the choice, and call `grantConsent` again on each page for visitors who already accepted. If you would rather not load the pixel at all before consent, block the whole base code in your consent tool instead; then nothing is queued, and events before the choice are lost.

The [Events API](doc:tiktok-ads/setup/server-side) has no consent switch. Your server must decide whether to send an event for a visitor who refused.

## Cookies the pixel sets

All last [[fact:tiktok-ads#cookie_lifetime]] from when they were set or last used.

| Cookie | Party | Holds |
|---|---|---|
| `_ttp` | First (your domain) and third (`.tiktok.com`) | TikTok's browser ID |
| `ttclid` | First | The click ID from the ad's landing URL |
| `ttcsid`, `ttcsid_<pixel ID>` | First | Session identifiers |
| `_pangle` | Third (`analytics.pangle-ads.com`) | Used where TikTok's Pangle ad network runs |

To stop first-party cookies, open the pixel's settings in Events Manager and turn first-party cookie use off. TikTok warns this weakens matching and attribution.

## Sensitive sectors

TikTok suggests health and finance advertisers use manual [advanced matching](doc:tiktok-ads/setup/advanced-matching) rather than the automatic kind, which reads form fields on its own.
