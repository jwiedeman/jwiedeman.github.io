---
title: Common problems
summary: Why The Trade Desk's universal pixel records nothing or too little, what the conversion API's error messages mean, and why revenue or conversion counts look wrong.
status: proven
checked: 2026-12-22
sources:
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
    quotes:
      - 'All placeholder variables have been replaced with the appropriate values.'
      - 'has been executed before the script for pixel loading was run'
      - 'JavaScript cannot resolve them and the script will fail before sending the pixel event'
      - 'Refused to connect because it violates the following Content Security directive.'
      - 'The Trade Desk still collects your conversions'
      - 'If no mappings are in place, we cannot match conversions and all conversion events will be dropped.'
      - 'it''s best to omit the schema'
      - 'If a user leaves the page before it is loaded ("bounces away"), the user will not be tracked.'
      - 'identifiers for the event will not be logged'
      - 'with all activity logged under just one pixel'
      - 'include the universal pixel ID in each event trigger so all pixels can capture site visit data'
      - 'provided you use version 3.0.0 of the loader script'
      - 'Some errors are returned directly in the payload.'
      - 'Add upjs_debug=1 to the page URL.'
      - 'Revenue is calculated based on the advertiser''s currency, not the code passed by the tag.'
      - 'install the TTD Conversion Events Inspector Chrome extension'
      - 'If you remove this mapping, any unmatched mappings will be discarded.'
      - 'the two scripts in the pixel can be executed in any order'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/post-track-realtimeconversion
    quotes:
      - 'The provided request could not be interpreted (no json data).'
      - 'The request is missing a merchant identifier (merchant_id).'
      - 'A deserialization error occurred.'
      - 'possibly because of invalid values in the Items array'
      - 'The request is missing or has an invalid adid_type property.'
      - 'The request is missing or has an invalid tracker_id property.'
      - 'The request contains multiple privacy settings for a single type.'
      - 'Request sent with an invalid or missing tracking tag ID. 200 OK'
      - 'the default value is used instead'
      - 'The revenue-tracking value with a period (not a comma) as a decimal point.'
      - 'The request has an invalid privacy setting.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsEventsQsGTMclientAdvertiser
    quotes:
      - 'Confirm your TTD Pixel IDs constant contains both IDs separated by a comma'
      - 'Confirm that the event names in your custom event triggers exactly match what your site pushes to the GTM data layer'
      - 'Include a page_view trigger if you want the upixel to fire on every page load'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/AdvertiserCreate
    quotes:
      - 'if conversion events occur on different pages (but with the same TDID and tracking tag ID) within the deduplication window, they are still counted as separate conversions'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/DataConversionEventsApi
    quotes:
      - 'we calculate the revenue by multiplying them together'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/OpenMeasurement
    quotes:
      - 'Check the attribution model before you compare reports.'
order: 1
---

Start with the **TTD Conversion Events Inspector** extension for Chrome.[^1] Or filter the Network tab for `adsrvr` and open the response of each request, because some errors appear only there.[^1] Adding `upjs_debug=1` to the page address prints more to the console.[^1]

## The pixel never fires

| Cause | Fix |
|---|---|
| Placeholders are still in the code[^1] | Put in your advertiser and pixel IDs |
| A field uses a JavaScript variable that is not defined[^1] | Define it before the `event` call. The error stops the whole script |
| "ttd_dom_ready not defined" | The inline code ran before its loader, or the loader is missing or blocked.[^1] `ttd_dom_ready` belongs to the old pixel; [version 3 code](doc:the-trade-desk/setup/install#2-add-it-to-every-page) can run in any order[^1] |
| A Content Security Policy blocks it | [Allow the domains](doc:the-trade-desk/setup/install#4-allow-it-in-your-content-security-policy). If only `connect-src` is blocked, conversions are still collected[^1] |
| An ad blocker | Test in a clean browser profile |

## It fires but nothing is recorded

| Cause | Fix |
|---|---|
| No URL mapping | Add one. Without any, all events are dropped[^1] |
| The catch-all mapping was deleted | Pages that match nothing else are discarded.[^1] Add it back or map those pages |
| A wildcard starts with `http://` | Leave the scheme out[^1] |
| Several universal pixels on one site | Activity can be logged under just one.[^1] Use one pixel, or name the pixel ID in every `event` call |
| No consent in the TCF or GPP signal | Identifiers are not logged.[^1] [Check the consent platform loads first](doc:the-trade-desk/setup/consent#consent-in-europe-and-the-uk) |
| Visitors leave before the page has loaded | Expected. They are not tracked[^1] |

**Only the first page of a single-page app is counted.** Use loader version 3.0.0; older ones do not support these apps.[^1] Then call `event` after each route change.

**In Google Tag Manager, only one of two pixel IDs gets data.** Put both in the same field, separated by a comma. If the tag never fires, compare your trigger's event names with the data layer letter by letter.[^3]

## The API returns an error

Two of these come back with `200 OK`, so a check on the status code alone misses them.

| Message | Status | Cause[^2] |
|---|---|---|
| "…could not be interpreted (no json data)" | 400 | Empty request body |
| "…missing a merchant identifier (merchant_id)" | 400 | No merchant ID. If you are not a merchant, check that `adv` is present |
| "A deserialization error occurred" | 400 | Often a bad value inside `items` |
| "…invalid privacy setting" | 400 | A malformed `privacy_settings` entry |
| "…multiple privacy settings for a single type" | 400 | Send one entry per type |
| "…invalid adid_type property" | **200** | Missing or unknown ID type |
| "…invalid tracker_id property" | **200** | Wrong or missing pixel ID. `tracker_id` is the old name for `pixel_id` |

An event can also succeed with a warning. For example, an invalid price or quantity is replaced with a default value,[^2] which changes your revenue without failing the event.

## Revenue or counts look wrong

- **Revenue is far too high or low.** Use a dot as the decimal separator.[^2] The amount is read in the advertiser's currency, whatever `currency` says.[^1]
- **Item revenue is missing.** It is quantity multiplied by price,[^5] so send both.
- **Orders are counted twice.** The same TDID and tag count again if the page address differs.[^4] See [deduplication](doc:the-trade-desk/use/attribution#deduplication).
- **Two reports disagree.** One may use multi-touch and the other last touch.[^6] See [attribution](doc:the-trade-desk/use/attribution).
