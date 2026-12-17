---
title: Common problems
summary: Why The Trade Desk's universal pixel records nothing or too little, why API events are rejected, and what to check first.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
  - https://open.thetradedesk.com/provider/docsApp/GuidesProvider/retail/doc/TrackingTagsEvents
order: 1
---

Start with the **TTD Conversion Events Inspector** Chrome extension or the Network tab filtered for `adsrvr`, and add `upjs_debug=1` to the page URL for console output.

## The pixel never fires

| Cause | Fix |
|---|---|
| Placeholders still in the code | Replace `ADVERTISER_ID` and `UPIXEL_ID` with your values |
| The two scripts are in the wrong order, or the loader is missing | Loader first. "ttd_dom_ready not defined" means the old 1.1.0 execution code ran before its loader |
| Content Security Policy blocks it | Allow `js.adsrvr.org`, `insight.adsrvr.org` and `match.adsrvr.org`. See [install](doc:the-trade-desk/setup/install#4-allow-it-in-your-content-security-policy) |
| Ad blocker | Test in a clean profile |

## It fires but no conversions appear

| Cause | Fix |
|---|---|
| No URL mapping, or the catch-all was deleted | Add a mapping. Without one, every event is dropped |
| Wildcard includes `http://` | Leave the scheme out of wildcard patterns |
| Visitor left before the page finished loading | Expected. The pixel waits for page load |
| No consent in the TCF or GPP signal | Identifiers are not logged; check your CMP |
| Several universal pixels on one site | Visits may all be logged under one pixel. Use one pixel with mappings, or name the pixel ID in each event call |

## Single-page app counts only the first page

Use loader version 3.0.0 (`up_loader.3.0.0.js`). The Trade Desk says only that version supports single-page apps; the older 1.1.0 loader does not.

## API events are rejected

| Cause | Fix |
|---|---|
| Missing `Content-Type: application/json` | Add it |
| `adid` empty and no `adid_type` | Send a user ID, or the request may be rejected |
| `referrer_url` missing with a universal pixel ID | Required in that case |
| Purchase without `value` | Required for purchases |
| Both `merchant_id` and `adv`, or both an event tracker and a universal pixel in the server-side GTM tag | Send one of each pair |

Read `EventResponses` in the reply: the request can succeed while single events fail.

## Revenue looks wrong

`value` needs a dot as the decimal separator. Reports convert to the advertiser's currency whatever `currency` you send. For item events, revenue is quantity times price, so a missing `qty` or `price` loses it.
