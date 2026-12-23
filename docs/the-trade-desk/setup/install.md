---
title: Install the universal pixel
summary: Put The Trade Desk's version 3 universal pixel in the shared header or footer of every page, keep at least one URL mapping, allow three adsrvr.org hosts in your CSP, and check the requests.
status: proven
checked: 2026-12-22
sources:
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
    quotes:
      - 'The pixel code is the same for all advertisers, except for the advertiser ID and the universal pixel ID.'
      - 'allows management of multiple processes with just one pixel added to an entire website'
      - 'the two scripts in the pixel can be executed in any order'
      - '<script async src="https://js.adsrvr.org/up_loader.3.0.0.js"></script>'
      - 'https://azjs.adsrvr.org/thetradedesk-ads/up_loader.3.0.0.js'
      - 'The universal pixel supports single-page applications (SPAs), provided you use version 3.0.0 of the loader script.'
      - 'The universal pixel must be placed into the shared code of a webpage, such as a footer, a header, a persistent navigation menu'
      - 'Placing multiple universal pixels can cause tracking conflicts, with all activity logged under just one pixel.'
      - 'without any additional universal pixel code changes on the website'
      - 'You can create unlimited exact-match mappings or 100 wildcard mappings.'
      - 'all newly created universal pixels have a default URL mapping applied that consists of a "catch-all" wildcard'
      - 'At least one universal pixel mapping must be configured for The Trade Desk to capture any events sent to us.'
      - 'it''s best to omit the schema'
      - 'will archive any tracking tags that become unmapped'
      - 'script-src also requires the ''unsafe-inline'' keyword.'
      - 'insight.adsrvr.org frame-src connect-src (real-time conversions)'
      - 'match.adsrvr.org frame-src'
      - 'Include only if your policy specifies script-src-elem separately from script-src.'
      - 'The Trade Desk still collects your conversions'
      - 'You cannot use universal pixels as container tags, but you can host them inside container tags'
      - 'Add upjs_debug=1 to the page URL.'
      - 'In the initialization call, set enableDebug to true'
      - 'use the TTD Conversion Events Inspector extension'
      - 'Each match is defined as a separate tracking tag'
  - url: https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
    quotes:
      - 'cei**—The initialization request that sets the TDID cookie.'
      - 'realtimeconversion—Event data sent to the Real-time conversion events API from The Trade Desk.'
      - 'type adsrvr in the Filter text box'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsEventsQsGTMclientAdvertiser
    quotes:
      - 'gallery installations receive automatic updates when new versions are published'
      - 'no separate upixel tag is needed'
      - 'Under Tag Templates, click Search Gallery.'
      - 'Include a page_view trigger if you want the upixel to fire on every page load'
      - 'the Trade Desk template can read from the same data layer pushes with no changes to your site code'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixelUidSupport
    quotes:
      - 'Add only the domains for the collection method you''ve configured.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsEvents
    quotes:
      - 'called The Trade Desk Conversion Events JS SDK'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsStatic
    quotes:
      - 'you must ensure the following domains are in the img-src CSP directive'
  - url: https://js.adsrvr.org/up_loader.3.0.0.js
    quotes:
      - 'e.referrer_url=U(n.enableDebug)'
order: 1
---

The universal pixel is one piece of code for the whole site.[^1] The Trade Desk compares each page address with URL mappings you set in the platform, and every match becomes its own tracking tag. You can change the mappings later without touching the site.[^1]

## 1. Get the code

The code is the same for every advertiser apart from two values: your advertiser ID and your universal pixel ID.[^1] Copy both from the platform or ask your account manager.

## 2. Add it to every page

Put it in a shared header or footer.[^1]

```html
<script async src="https://js.adsrvr.org/up_loader.3.0.0.js"></script>
<script>
  window.ttdConversionEventsLayer = window.ttdConversionEventsLayer || [];
  function ttdConversionEvents() { window.ttdConversionEventsLayer.push(arguments); }
  ttdConversionEvents("init",  { advertiserId: "ADVERTISER_ID", pixelIds: ["UPIXEL_ID"] });
  ttdConversionEvents("event", { advertiserId: "ADVERTISER_ID", pixelIds: ["UPIXEL_ID"] });
</script>
```

This is The Trade Desk's published version 3 code.[^1] We have not run it against a live account.

- The two scripts can run in any order.[^1] Calls wait in the array until the loader arrives.
- Walmart DSP advertisers load the file from `azjs.adsrvr.org/thetradedesk-ads/` instead.[^1]
- Single-page apps need version 3.0.0 of the loader.[^1] The loader does not watch for route changes, so repeat the `event` call after each one. It reads the page address again each time.[^7] We read this in the loader's code on December 22, 2026.
- Use one universal pixel per site. With several, all activity can end up logged under just one of them.[^1]

## 3. Map URLs to conversions

- An **exact** mapping matches one address. A **wildcard** mapping uses `*`, as in `*example.com/thank-you*`. Leave out `https://` in wildcards.[^1]
- The limit is [[fact:the-trade-desk#wildcard_mappings]].[^1]
- A new pixel starts with a catch-all `*` mapping. If you delete it, visits that match nothing else are discarded. With no mappings at all, nothing is captured.[^1]
- Changing mappings through the API archives any tracking tag that is no longer mapped.[^1] Check that no campaign reports on it first.

## 4. Allow it in your Content Security Policy

| Domain | Directive[^1] |
|---|---|
| `js.adsrvr.org` | `script-src`, which also needs `'unsafe-inline'` for the inline part. Add `script-src-elem` if your policy sets it separately |
| `insight.adsrvr.org` | `frame-src` and `connect-src` |
| `match.adsrvr.org` | `frame-src` |

If only `connect-src` is missing, the pixel falls back to its older method and conversions are still collected,[^1] so the console error does not mean lost data. Static image tags need `img-src` entries as well.[^6] UID2 needs more domains, which depend on how it collects email addresses.[^4]

## 5. Check it

1. Open the browser's Network tab and filter for `adsrvr`.[^2]
2. Look for `up_loader.3.0.0.js`, a `cei` request that sets the cookie, and a `realtimeconversion` request that carries the event.[^2]
3. For more detail, add `upjs_debug=1` to the page address or `enableDebug: true` to the `init` call.[^1]

The Trade Desk's Chrome extension, **TTD Conversion Events Inspector**, lists the requests, data and cookies on a page.[^1]

## Google Tag Manager

In a web container, open **Templates → Tag Templates → Search Gallery**[^3] and add **The Trade Desk Conversion Events JS SDK**.[^5] Gallery templates update themselves.[^3] One tag can carry both the universal pixel ID and an event tracker ID, so you do not need a separate pixel tag. Give it a page view trigger, or the pixel will only see your other events. It reads the data layer you already use for GA4.[^3]

You can also paste the code above into a tag. The pixel can sit inside a tag manager but cannot act as a container for other tags.[^1]

Next, add [order values and named events](doc:the-trade-desk/setup/track-events).
