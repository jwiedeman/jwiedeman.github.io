---
title: Consent mode and cookies
summary: Call spdt('consent', 'pending') before the pixel's conf line, then 'granted' or 'denied' from your consent banner on every page; until granted, the pixel sends and stores nothing.
status: reviewed
checked: 2026-12-16
sources:
  - https://adshelp.spotify.com/s/article/Spotify-Pixel-Consent-Mode-US?language=en_US
  - https://adshelp.spotify.com/s/article/Spotify-Pixel-FAQs-US?language=en_US
order: 3
---

## Consent mode

```javascript
spdt('consent', 'pending');          // first, before spdt('conf', ...)
spdt('conf', { key: 'YOUR_PIXEL_KEY' });
spdt('view');
// later, from your consent banner's callback:
spdt('consent', 'granted');          // or 'denied'
```

Not run. Follows Spotify's consent mode article.

| State | Pixel does |
|---|---|
| Never set | Runs normally. This is the default |
| `pending` | Sends nothing, stores nothing, holds up to 100 calls in memory |
| `granted` | Sends the held calls in order, then works normally |
| `denied` | Drops held calls and ignores later ones |

Things to know:

- The state is not remembered between pages. Your banner's code must set it on every page load.
- The consent call must come first. Calls made before it run straight away.
- Held events are timestamped when released, and lost if the visitor leaves before answering.
- `denied` does not delete data stored during an earlier `granted`.
- A visitor who opted out of the Spotify Pixel is never tracked, whatever the consent state.

Spotify's article gives recipes for OneTrust (grant when the Targeting group C0004 is active), Cookiebot (`Cookiebot.consent.marketing`), Google consent mode (mirror `ad_storage`) and GTM (a pending call in the pixel tag plus a second tag for the decision, or require `ad_storage` in GTM's consent settings). The Spotify Shopify app follows Shopify's customer privacy settings.

The article does not mention IAB TCF or GPP strings; consent reaches the pixel only through this call.

## What the pixel stores

| Name | Where | Holds | Lasts |
|---|---|---|---|
| `_spdt` | First-party cookie | Anonymous visitor ID | 365 days by default |
| `__spdt` | Session storage | Session ID | The session |
| `click_id` | Session storage | Spotify click ID | The session |
| `spdt-*` | Local storage | Queued events, removed once sent; alias and hashed IDs | Until sent or cleared |
| `__spdt_opt_out` | Cookie | Opt-out flag | 10 years |

Spotify's FAQ names the cookie `__spdt`, or `pdst` for legacy pixels, with a 12-month life; the consent mode article names it `_spdt`. Search for both when auditing cookies.

The FAQ also says first-party cookies can be turned off for a pixel: events are still sent, but no cookie is stored or read.
