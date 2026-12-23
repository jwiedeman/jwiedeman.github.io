---
title: Common problems
summary: The TikTok pixel and Events API faults people meet most, from a missing pixel to doubled purchases, with the cause and the fix for each.
status: proven
checked: 2026-12-22
sources:
  - url: https://analytics.tiktok.com/i18n/pixel/static/main.MWRmN2RiOGY1MA.js
    quotes:
      - 'o="[TikTok Pixel] - "+n.title'
      - 'r.console.warn(o)'
      - 'title:"Invalid pixel ID",desc:"The pixel ID is invalid. This could prevent your pixel from receiving data."'
      - 'title:"Missing pixel ID"'
      - 'title:"Duplicate Pixel ID"'
      - 'title:"Invalid value parameter"'
      - 'title:"Invalid currency code"'
      - 'title:''Missing "currency" parameter'''
      - 'title:"Invalid content type"'
      - 'title:"Incorrect phone number format"'
      - 'title:"Invalid email information"'
      - 'title:"Invalid Event Name Format"'
      - 'title:"Missing value for content ID"'
      - 'Avoid spaces, "undefined", or other hardcoded values.'
      - 'ez="https://analytics.tiktok.com/api/v2"'
      - 'https://analytics-ipv6.tiktokw.us/ipv6/enrich_ipv6'
  - url: https://ads.tiktok.com/help/article/get-started-pixel
    quotes:
      - 'Download TikTok Pixel Helper in the Chrome Store and check for any errors.'
      - 'Test pixel events with the Test Events feature in Events manager.'
  - url: https://ads.tiktok.com/help/article/how-to-set-up-events-and-parameters
    quotes:
      - 'CSP restrictions blocking the pixel.'
      - 'Pixel base code missing or placed incorrectly.'
  - url: https://github.com/tiktok/gtm-template-pixel/blob/main/template.js
    quotes:
      - 'errors.push("ttq not found");'
      - 'var currency = "USD"; // default value'
  - url: https://ads.tiktok.com/help/article/event-deduplication
    quotes:
      - 'You must share Event ID (event_id) as a parameter through both Pixel and Events API to ensure deduplication takes place.'
  - url: https://www.rudderstack.com/docs/destinations/streaming-destinations/tiktok-ads/cloud-mode/
    quotes:
      - 'I see a 40002 response code with ''No permission to operate pixel code'' error message'
      - 'This error code is related to the authentication of your TikTok account.'
      - 'Renamed by TikTok. TikTok still accepts it and converts it to Purchase.'
      - 'Renamed by TikTok. TikTok still accepts it and converts it to Lead.'
  - url: https://ads.tiktok.com/help/article/attribution-settings-at-the-ad-group-level
    quotes:
      - 'You''ll have to create a new ad group to use a new Attribution window and Event count.'
  - url: https://docs.tealium.com/client-side-tags/tiktok-pixel-tag/
    quotes:
      - 'This prevents TikTok''s library from firing duplicate Pageview events on browser history changes.'
  - url: https://ads.tiktok.com/help/article/web-diagnostics
    quotes:
      - 'The diagnostic card provides a summary that includes the issue, severity, affected dataset, and impacted ads.'
order: 1
---

Open the browser console first. The pixel prints its own warnings there, starting with `[TikTok Pixel]`, each with the issue and a suggestion.[^1] Then use the **Pixel Helper** extension for Chrome and **Test events** in Events Manager.[^2] For faults that only some visitors hit, look at the **Diagnostics** tab, which shows how serious each issue is and which ads it affects.[^9]

## The pixel does not load

| Cause | Fix |
|---|---|
| Ad blocker or tracking protection | Test in a clean browser profile. Visitors with blockers stay lost to the pixel, and the [Events API](doc:tiktok-ads/setup/server-side) can cover some of them |
| Consent tool holds or blocks it | Accept the banner and test again. See [consent](doc:tiktok-ads/setup/consent) |
| Base code missing or misplaced[^3] | Put it in the `<head>` of every page |
| Content Security Policy[^3] | Allow `analytics.tiktok.com` for scripts and connections. The script also calls `analytics-ipv6.tiktokw.us`.[^1] TikTok may add other hosts, so check the console for blocked requests |
| Google Tag Manager template without base code | TikTok's template stops when it finds no `ttq`.[^4] [Add the base code tag](doc:tiktok-ads/setup/install#b-google-tag-manager) and make it fire first |

## What the console warnings mean

These are titles from the pixel's script.[^1]

| Warning | Usual cause |
|---|---|
| Invalid pixel ID, Missing pixel ID | A typo, a space or an empty variable in `ttq.load()`. Copy the ID from Events Manager |
| Duplicate Pixel ID | The pixel is installed twice, for example by a platform app and by hand. Remove one |
| Invalid value parameter | `value` holds a currency symbol, a comma or text. Send a plain number |
| Missing "currency" parameter, Invalid currency code | Send a supported currency code such as `USD` with every `value` |
| Missing value for content ID | Needed for Video Shopping Ads. Send the ID from your catalog |
| Invalid content type | For shops, use `product` or `product_group` |
| Incorrect phone number format | Use the international form, such as `+15551234567` |
| Invalid email information | The field holds `undefined` or a filler value. Leave it empty instead |
| Invalid Event Name Format | A custom name with characters TikTok [does not allow](doc:tiktok-ads/reference/events#custom-events) |

## Purchases are counted twice

1. **The pixel and the Events API both send the event without a shared ID.** Send the same event name and `event_id` from both.[^5]
2. **The pixel is installed twice.** Look for the duplicate warning in the console.
3. **The confirmation page reloads.** Fire `Purchase` once per order.

If page views are doubled on a single-page app, your router and the pixel's own history tracking are both sending them.[^8] See [single-page apps](doc:tiktok-ads/setup/install#single-page-apps).

## Revenue is in the wrong currency

Look at the Google Tag Manager template first. It falls back to `USD` when the data layer has no currency.[^4]

## The Events API answers "No permission to operate pixel code"

This is error 40002, and RudderStack traces it to authentication.[^6] Check that the access token was made for this pixel by an account that can manage it.

## Old events vanished from reports

TikTok turns `CompletePayment` into `Purchase` and `SubmitForm` into `Lead`.[^6] Look under the new names.

## Conversions are low or zero in Ads Manager

- The ad group optimizes for a different event from the one that fires. Compare it with Events Manager.
- The landing page redirects and drops `ttclid`. Open the ad's link with `?ttclid=test` added and check that it is still in the address bar on arrival.
- You are comparing with a tool that counts differently. See [why TikTok reports more](doc:tiktok-ads/use/attribution#why-tiktok-reports-more-than-your-analytics).

## You need a different attribution window

A published ad group cannot change it. Create a new ad group with the new setting.[^7]
