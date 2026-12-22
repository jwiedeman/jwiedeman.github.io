---
title: Consent and cookies
summary: Hold the pixel with ttq.holdConsent until the visitor decides, then call grantConsent or revokeConsent. Holding stops events, but the script's cookie code does not check for it.
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.tiktok.com/help/article/about-tiktok-pixel-consent-mode
    quotes:
      - 'The Pixel will queue events but will not send them to TikTok until consent is explicitly granted.'
      - 'Once granted, any queued events will be sent, and the Pixel will collect data normally.'
      - 'When a user revokes their consent, TikTok will stop all future data collection for that user on your website.'
      - 'TikTok will automatically delete previously collected historical website data associated with that user’s consented interaction.'
      - 'You do not need to update your pixel code or undergo a new implementation process.'
  - url: https://analytics.tiktok.com/i18n/pixel/static/main.MWRmN2RiOGY1MA.js
    quotes:
      - 'ee=["holdConsent","revokeConsent","grantConsent"]'
      - '[].concat(ee,er).forEach(function(r){e.find(function(n,o)'
      - 'n,o=this.consentService.getConsentMode();return o===uo.REVOKE?'
      - 'o!==uo.HOLD||(this.consentService.cacheReportTask(t,e,r),!1)'
      - 'case uo.REVOKE:this.cleanQueue();break;case uo.GRANT:this.releaseQueue(),this.cleanQueue()'
      - 'var nH="tt_hold_events"'
      - 'window.sessionStorage.setItem(t,r)'
      - 'var t=eY(nH);Array.isArray(t)&&(e.queue=e.queue.concat(t),e.changeQueueWithConsent())'
      - 'i="_tt_enable_cookie",a="_ttp",c="tt_sessionId",u="tt_pixel_session_index",s="ttcsid"'
      - 'f={expires:390}'
      - 'return t&&t.cde?Object.assign({},f,{expires:t.cde}):f'
      - 'r.setConsentMode=function(t){this.consentMode=t,this.changeQueueWithConsent()}'
      - '"number"==typeof e.expires&&(e.expires=new Date(X()+864e5*e.expires))'
      - 'void 0===n&&(n=new Date(X()+864e5).toUTCString())'
      - 'eM(e8,o),this.ttclidCookieValue=o'
      - 'return t?e&&ra(e).clickId===t?e:t+"."+X():""'
      - 's+"_"+t:s,rn(o),ej(r)'
      - 'eT(i,"1",this.cookieExpireOption);var e=this.getAnonymousId();this.setAnonymousId(e||this.genCookieID())'
  - url: https://ads.tiktok.com/help/article/tiktok-pixel
    quotes:
      - 'First-party cookies are optional, but third-party cookies are on by default with the TikTok Pixel.'
  - url: https://ads.tiktok.com/help/article/web-diagnostics
    quotes:
      - 'if the issue is that your first-party cookie is not enabled for a pixel, you can click Enable first-party cookies'
  - url: https://docs.tealium.com/client-side-tags/tiktok-pixel-tag/
    quotes:
      - 'Limited Data Use: A feature to help facilitate advertiser''s compliance with the right to opt-out of sale and sharing of personal data under certain U.S. state privacy laws.'
order: 4
---

TikTok's **Pixel Consent Mode** has three commands.[^1]

| Command | Effect |
|---|---|
| `holdConsent` | The pixel queues events and does not send them |
| `grantConsent` | The queue is sent and the pixel works normally |
| `revokeConsent` | Collection stops for that visitor, and TikTok deletes the website data it collected earlier with their consent. The deletion happens on TikTok's side and needs no new code |

## Code

TikTok's developer guide is drawn by script and our checker cannot read it, so the details below come from the pixel's own script as served on December 22, 2026.[^2] The sample was not run.

```js
// in the base code, before ttq.page()
ttq.holdConsent();

// when your banner reports a choice
ttq.grantConsent();   // visitor accepted
ttq.revokeConsent();  // visitor refused or withdrew
```

Call `holdConsent` on every page load until you know the choice. The script does not remember it from page to page, so for a visitor who has already chosen, call `grantConsent` or `revokeConsent` on each page instead. It looks for waiting consent commands before it handles page views, so a hold in the base code takes effect in time.[^2]

Held events are kept in the browser tab's session storage, under `tt_hold_events`, and picked up again on the next page. A visitor who accepts on the third page therefore still sends the events from the first two. Revoking empties the queue.[^2]

## Holding does not stop cookies

In that script, the held state is checked at the moment an event would be sent.[^2] We found no such check in the code that writes cookies. TikTok's own description, too, speaks only of events.[^1] If your visitors must agree before you store anything on their device, as [European cookie rules](doc:concepts/consent-and-privacy/cookie-consent) demand, do not count on `holdConsent`. Have your consent tool block the whole base code until the visitor accepts. Then load your page in a clean browser profile and look at the cookies before you click anything.

The [Events API](doc:tiktok-ads/setup/server-side#consent) does not know about any of this. Your server needs its own check.

For US state laws that give people a right to opt out of the sale or sharing of their data, TikTok has a separate **Limited Data Use** setting.[^5]

## Cookies the pixel sets

These are the cookies on your own domain, with the default lifetimes written into the script. The settings TikTok delivers with a pixel can replace the 390 days.[^2]

| Cookie | Lifetime | Holds |
|---|---|---|
| `_ttp` | [[fact:tiktok-ads#cookie_lifetime]] | TikTok's browser ID |
| `ttcsid`, `ttcsid_<pixel ID>` | [[fact:tiktok-ads#cookie_lifetime]] | Session identifiers |
| `_tt_enable_cookie` | [[fact:tiktok-ads#cookie_lifetime]] | Whether cookies are switched on |
| `ttclid` | 1 day | The click ID from the ad's address, followed by a dot and the time it was seen |

The short life of `ttclid` is our reading of the code, not something TikTok states, so check it in your own browser. Safari can [shorten the others](doc:concepts/tracking/attribution-windows#the-browser-may-forget-first).

First-party cookies are optional and set per pixel. The pixel also uses third-party cookies, which are on by default.[^3] If they are off, the **Diagnostics** tab in Events Manager may show an **Enable first-party cookies** button.[^4] Turning them on is a privacy decision, so ask whoever owns your cookie policy before you click it.
