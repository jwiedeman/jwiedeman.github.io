---
title: Install the universal pixel
summary: Put The Trade Desk's two-script universal pixel in the shared header or footer of every page, keep at least one URL mapping, and check the requests to adsrvr.org in the browser.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsOverview
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsStatic
  - https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
  - https://github.com/thetradedesk/conversion-events-sdk-for-googletagmanager
order: 1
---

The universal pixel is one tag for the whole site. The platform decides which page counts as which conversion from the page address, using URL mappings you set in the platform. You add the code once and change the mappings later without touching the site.

## Tags you may meet

| Tag | Use it when |
|---|---|
| **Universal pixel** | Almost always. Recommended for new sites |
| Event tracking tag | You are a merchant with a product catalog and want named events with items. Needs a merchant ID |
| Static tracking tag | An image pixel for one page. Older; the universal pixel does everything it does |

## 1. Get the code

Your advertiser ID and universal pixel ID come from the platform, or from your account manager. The code is the same for every advertiser apart from those two values.

## 2. Add it to every page

Put it in the shared header or footer so every page has it.

```html
<script async src="https://js.adsrvr.org/up_loader.3.0.0.js"></script>
<script>
  window.ttdConversionEventsLayer = window.ttdConversionEventsLayer || [];
  function ttdConversionEvents() { window.ttdConversionEventsLayer.push(arguments); }
  ttdConversionEvents("init",  { advertiserId: "ADVERTISER_ID", pixelIds: ["UPIXEL_ID"] });
  ttdConversionEvents("event", { advertiserId: "ADVERTISER_ID", pixelIds: ["UPIXEL_ID"] });
</script>
```

This is The Trade Desk's published version 3 code with placeholders. Not run by us. Walmart DSP advertisers load the same file from `azjs.adsrvr.org/thetradedesk-ads/` instead.

Version 3 of the loader is needed for single-page apps. If your site still loads `up_loader.1.1.0.js`, upgrade it; that older code calls `ttd_dom_ready`, and a "ttd_dom_ready not defined" error means its two scripts ran in the wrong order.

Use one universal pixel per site. Several different pixels on one site can end up logged under just one of them.

## 3. Map URLs to conversions

In the platform, give the pixel URL mappings. Each mapping becomes a tracking tag you can use for conversions and audiences.

- **Exact** mappings match one address. **Wildcard** mappings use `*`, such as `*example.com/thank-you*`. Leave out `http://` or `https://` in wildcards.
- You can have unlimited exact mappings and up to 100 wildcard mappings.
- A new pixel has a catch-all `*` mapping. Without any mapping, every event is dropped.

## 4. Allow it in your Content Security Policy

| Domain | Directive |
|---|---|
| `js.adsrvr.org` | `script-src` (with `'unsafe-inline'` for the inline script), and `script-src-elem` if you set it separately |
| `insight.adsrvr.org` | `frame-src`, `img-src`, and `connect-src` for real-time conversions |
| `match.adsrvr.org` | `frame-src`, `img-src` |

UID2 needs `cdn.prod.uidapi.com` and `*.prod.uidapi.com` as well.

## 5. Check it

1. Open the browser's Network tab and filter for `adsrvr`.
2. You should see `up_loader.3.0.0.js`, a `cei` request that sets the cookie, and `realtimeconversion` requests carrying the event.
3. Add `upjs_debug=1` to the page URL, or `enableDebug: true` to the init call, for console logging.

The Trade Desk also publishes a Chrome extension, **TTD Conversion Events Inspector**, that lists pixel requests, data and cookies.

## Google Tag Manager

The Trade Desk publishes a template in the Community Template Gallery, **The Trade Desk Conversion Events JS SDK**. It loads the same loader and can read a GA4 ecommerce data layer, with a lookup table to rename GA4 events to The Trade Desk's names (`page_view` to `sitevisit`, `add_to_cart` to `addtocart`). The universal pixel can also be pasted into a Custom HTML tag; it can sit inside a tag manager but cannot act as a container for other tags.

Next, add [order values and events](doc:the-trade-desk/setup/track-events).
