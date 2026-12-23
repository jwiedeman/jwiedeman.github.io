---
title: Attribution and click IDs
summary: X credits conversions to views and to any engagement with an ad, not only link clicks, and uses the twclid parameter to tie a visit to the click. Compare url_clicks, not clicks, with your analytics.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.tealium.com/client-side-tags/x-pixel-tag/
    quotes:
      - "X conversion tracking lets you attribute conversions beyond last link clicked, to include actions driven by all types of ad engagements, such as link clicks, posts, likes, and impressions."
  - url: https://www.sprinklr.com/help/articles/twitter-pixel/x-pixels/6405edff32d12b63c5f56f9a
    quotes:
      - "Select the time window for crediting X with conversions that happen after a person engages with your ads."
      - "Post-view attribution window"
  - url: https://docs.x.com/x-ads-api/measurement/app-conversions
    quotes:
      - "with a 14-day post-engagement window and a 1-day post-view window. You can change these windows later."
  - url: https://docs.x.com/x-ads-api/analytics
    quotes:
      - "Total number of clicks, including favorites and other engagements"
      - "Total clicks on the link or Website Card in an ad, including earned."
      - "conversion_custom + conversion_site_visits + conversion_sign_ups + conversion_downloads + conversion_purchases"
      - "Number of conversions of type ADD TO CART"
  - url: https://docs.x.com/x-ads-api/measurement/gtm-server-side
    quotes:
      - "Website click-throughs from X ads append twclid to the landing-page URL."
      - "the server tag stores that value in _twclid (about 390 days) so later conversions on the same domain can still send it"
  - url: https://static.ads-twitter.com/uwt.js
    quotes:
      - 'let e=t.getTwclidFromHref();return e?{twclid:e,source:o.Href}:(e=t.getTwclidFromReferrer()'
      - 'const i=t.getTwclidFromCookie();return i?{twclid:i,source:o.Cookie}:void 0'
      - 'TWCLID_COOKIE_TTL,secure:!0,samesite:"Strict"'
      - 'COOKIE_TTL=33696e3'
  - url: https://docs.x.com/x-ads-api/measurement/web-conversions
    quotes:
      - "Store the data alongside relevant form fields or conversion event information."
order: 1
---

## What X takes credit for

X attributes conversions to every kind of ad engagement, including likes, and to views, not only to link clicks, according to Tealium's guide to the pixel.[^1] Someone who likes an ad on Monday and buys through a search on Thursday can be an X conversion.

Sprinklr's setup screen for X conversion events has two windows: **post-engagement** for people who interacted with the ad, and **post-view** for people who only saw it.[^2] We could not read X's help page on the default lengths, so look at the setting on each event in Events Manager. Do not assume it matches your app events: X creates an app's Install event with 14 days after engagement and 1 day after a view.[^3]

[Attribution windows](doc:concepts/tracking/attribution-windows) explains why totals from several ad platforms cannot be added together.

## Why X reports differently from your analytics

**"Clicks" are not visits.** In X's reporting API, `clicks` includes likes and other engagements. `url_clicks` counts clicks on the link or website card, and is the number to hold against sessions.[^4] Even `url_clicks` includes "earned" clicks, so it can exceed the clicks you paid for.

**Views and likes leave no trace on your site.** Your analytics cannot see them, so it files the sale under whatever brought the visitor in.

**"Total conversions" leaves types out.** X's formula adds custom, site visit, sign-up, download and purchase conversions.[^4] It includes site visits, which can swamp sales, and omits add to cart and checkout. Compare one conversion type at a time with your order system.

For the order in which to check a gap, see [conversion counts that differ](doc:concepts/tracking/data-discrepancies#conversion-counts-that-differ).

## The click ID

X adds `twclid` to the landing page URL when someone clicks through from an ad.[^5] The pixel looks for it in three places, in this order: the page URL, the referrer, then its own `_twclid` cookie.[^6] X's server-side tag writes the same cookie.[^5]

The cookie is set to last 390 days, but only on your own domain and its subdomains, and only over HTTPS.[^6] Browsers may delete it sooner; see [the browser may forget first](doc:concepts/tracking/attribution-windows#the-browser-may-forget-first).

You lose the click when:

- a redirect drops the query string before the pixel runs;
- the sale happens on another domain, such as a hosted checkout;
- the sale happens later in a CRM or by phone.

For the last two, save `twclid` in a hidden form field and keep it with the lead or order. X recommends storing it that way.[^7] Then send it through the [Conversion API](doc:x-ads/setup/server-side).
