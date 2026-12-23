---
title: Attribution
summary: Quora credits conversions within a click-through window of 1 to 90 days and a view-through window of 1 to 30 days, 28 days and 1 day by default; the click ID that ties them together lives in a fragile first-party cookie.
status: proven
checked: 2026-12-22
sources:
  - url: https://martech.org/quora-adds-features-to-help-advertisers-measure-and-attribute-conversions-more-accurately
    quotes:
      - "Advertisers can indicate a 1-90 day click-through or a 1-30 day view-through"
      - "Quora's current defaults of a 28-day click-through, 1-day view-through will apply"
  - url: https://martech.org/quoras-ad-pixel-now-supports-multi-event-conversion-tracking
    quotes:
      - "Quora will now count and report it as a view-through conversion"
      - "Advertisers can choose to add the view-through attribution metric in campaign and summary reports"
      - "The list of metrics includes the new conversion events and view-through conversion sub-type"
  - url: https://business.quora.com/marketing-advertising-glossary
    quotes:
      - "A conversion by someone who saw an ad but did not click it. Real, and easy to over-credit"
  - url: https://business.quora.com/advertising/setup-guide
    quotes:
      - "Quora appends a qclid parameter to your landing page URL"
      - "Quora Ads Manager defaults to PST"
  - url: https://a.quora.com/qevents.js
    quotes:
      - 'v="qclid",g="quora_qclid",w=7776e3'
      - 'document.cookie=g+"="+t+"; max-age="+w+"; path=/; SameSite=Lax; Secure"'
      - 'var u=s();return u&&(c[v]=u)'
  - url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
    quotes:
      - "If omitted, the cookie is returned only to the host that sent it"
  - url: https://webkit.org/tracking-prevention/
    quotes:
      - "ITP detects such link decoration and caps the expiry of cookies created in JavaScript on the landing webpage to 24 hours"
      - "ITP deletes all cookies created in JavaScript and all other script-writeable storage after 7 days of no user interaction with the website"
order: 1
---

## Windows

The defaults are [[fact:quora-ads#default_windows]]. You can set the click window from 1 to 90 days and the view window from 1 to 30.[^1] These figures come from a trade press report on the [launch of the feature](doc:quora-ads/history/timeline) in 2020, so confirm them in your account before you rely on them.

If your analytics looks back 7 or 30 days, set Quora to the nearest match. Otherwise you compare two different questions. [Attribution windows](doc:concepts/tracking/attribution-windows) covers how to choose.

## Clicks and views are separate columns

Someone who saw an ad, did not click, and later converts counts as a view-through conversion. Ads Manager reports it as a separate metric, which you may have to add to your report.[^2] Quora's own glossary calls such conversions "easy to over-credit".[^3] Judge campaigns on click-through conversions, and use the view-through figure as context.

## The click ID

Quora adds `qclid` to your landing page URL when someone clicks an ad.[^4] The pixel copies it into a first-party cookie called `quora_qclid`, which lasts 90 days, and adds it to every later event.[^5] That chain breaks in four places:

- **Redirects** that drop the query string before the pixel loads. Keep `qclid` through every redirect.
- **A change of subdomain.** The cookie is set without a domain,[^5] so it stays with the exact host.[^6] A click that lands on `www.example.com` leaves no ID on `shop.example.com`. Carry `qclid` in the link between them; the pixel stores it again on arrival.
- **Safari**, which deletes cookies made by JavaScript after 7 days in which the visitor does not interact with your site. WebKit also describes a 24-hour cap on cookies made on a landing page when it detects tracking by click ID;[^7] we found nothing on whether it treats Quora this way. A 28-day click window is shorter there in practice.
- **Late consent.** See [privacy](doc:quora-ads/setup/consent#hold-the-script-not-the-event).

Storing `qclid` with the lead or account on your own server, then sending it through the [Conversion API](doc:quora-ads/setup/server-side), avoids the cookie altogether.

## Why Quora and your analytics disagree

- Quora can credit views and clicks from weeks ago. Reports based on the last click give that sale to whatever came last.
- The pixel is lost to blockers and refused consent, so Quora can also show **fewer** conversions than you had.
- Ads Manager uses Pacific Time unless you chose another zone,[^4] so conversions near midnight fall on different days.
