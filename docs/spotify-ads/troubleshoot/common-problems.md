---
title: Common problems
summary: 'Why the Spotify Pixel shows no events, too many or too few, why revenue is empty, and why Spotify''s conversion counts differ from your analytics.'
status: proven
checked: 2026-12-22
sources:
  - url: https://help.adanalytics.spotify.com/testing-pixel-events-1
    quotes:
      - 'It can take up to 20 minutes for results to be reflected.'
  - url: https://help.adanalytics.spotify.com/troubleshooting-your-spotify-pixel-implementation
    quotes:
      - 'Compare the implemented script with the script directly in your Spotify Ad Analytics dashboard.'
      - 'ensure that you have your pixel either installed within the tag manager or directly onto the site, not both'
      - 'note that this will not work if installed via a tag manager'
  - url: https://pixel.byspotify.com/ping.min.js
    quotes:
      - 'fetch("https://pixels.spotify.com/v1/ingest"'
      - '"Consent is still pending and "'
      - '"spdt_opt_out"===t[0]'
      - 'Unsupported event type: '''
      - '"[Pixel SDK Warning] "'
      - 't.on("purchase",r),t.on("PURCHASE",r)'
      - 'l&&(h("pushState"),h("replaceState"))'
      - '?"__pdst":"__spdt"'
      - 'Pixel SDK loaded more than once; ignoring the duplicate.'
  - url: https://help.adanalytics.spotify.com/verify-the-spotify-pixel
    quotes:
      - 'If the Event Log displays unusually low fires in comparison to your website traffic, your site Content Security Policy may be blocking the pixel.'
      - 'all website activity – not just attributed activity'
  - url: https://developer.spotify.com/documentation/ads-api/guides
    quotes:
      - 'Data sources must be passing revenue tracking events, like purchases or leads, with value and currency parameters'
      - 'The number of purchase events attributed to your ads within a 30-day window'
  - url: https://help.adanalytics.spotify.com/reporting-in-ads-manager
    quotes:
      - 'A conversion is defined as an event counted when a listener is exposed to your ad on Spotify'
  - url: https://help.adanalytics.spotify.com/ads-manager-frequently-asked-questions
    quotes:
      - 'It cannot measure campaigns that have ended or are currently in-flight.'
      - 'pixels from Ad Analytics can only be added to one unique Ads Manager ad account'
  - url: https://developer.spotify.com/documentation/ads-api
    quotes:
      - 'conversion metrics are broken down by insight dimension only for campaigns created, and ad sets started, on or after 2026-08-01'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/updateAdSet
    quotes:
      - 'Partially update an ad set information based on payload.'
      - 'The unique identifier for a dataset attached to an adset.'
order: 1
---

Open the browser's network panel first. If the page sends requests to `pixels.spotify.com/v1/ingest`, the pixel works and the problem is timing, setup or reporting. If it does not, look in the console for "[Pixel SDK Warning]".[^3]

## No events at all

| Cause | Fix |
|---|---|
| Too soon | Wait 20 minutes[^1] |
| The code on the site differs from the generated code | Copy it again, key included[^2] |
| A Content Security Policy blocks the script or its requests[^4] | Allow the [pixel's domains](doc:spotify-ads/setup/install#content-security-policy). An old Spotify page gives the wrong one for `connect-src` |
| Consent left at `pending` | Have your banner call `spdt('consent', 'granted')` on [every page](doc:spotify-ads/setup/consent) |
| Your own browser opted out | Delete the `__spdt_opt_out` cookie. One visit to an address with `spdt_opt_out` in it sets this[^3] |
| Not installed on this page | Search the page source for `spdt`. This does not find a pixel loaded by a tag manager[^2] |

## The pixel loads but one event never appears

Either the event code is missing where the action happens or its trigger never fires. Walk through the action yourself with the console open. "Unsupported event type" means a misspelled name, such as `add_to_cart` for `addtocart`. Mixed capitals, such as `Purchase`, fail with no message at all.[^3]

## Counts are too high or too low

Compare a day's events with your own analytics.

- **Too low:** the base code is missing from some templates, visitors refused consent, or a security policy blocks part of the site.[^4]
- **Page views too high on a single-page app:** the pixel already sends a view when the address changes.[^3] Remove your own [router call](doc:spotify-ads/setup/install#single-page-apps).
- **Everything too high:** the pixel is installed both in a tag manager and on the page.[^2]
- **Purchases too high:** the confirmation page is reloaded, or the server sends the same order without a matching [`event_id`](doc:spotify-ads/setup/server-side#deduplication-with-the-pixel).

## Revenue, order value or ROAS are empty

`value` and `currency` must both be sent on the purchase or lead event.[^5]

## Events arrive but the campaign shows no conversions

The events view counts all activity on the site, not only what ads caused.[^4] Spotify's FAQ says the pixel can only be enabled on new campaigns; running and finished ones cannot be measured.[^7] The Ads API's update call does accept a `dataset_id` for an existing ad set.[^9] We have not tested whether that starts measurement on a running one.

Audience breakdowns of conversions exist only for campaigns created, and ad sets started, on or after August 1, 2026.[^8]

## Spotify reports more conversions than analytics

Spotify credits conversions to people who were exposed to an ad[^6] within the last 30 days,[^5] clicked or not. Analytics sees only visits that arrive with a click or a tagged link. See [attribution](doc:spotify-ads/use/attribution).

## Old Podsights or Ad Analytics code

Code that calls `pdst` still works with the current script, with a cookie named `__pdst`.[^3] Connect that pixel to Ads Manager rather than adding a second one. A pixel from Ad Analytics can be added to only one ad account.[^7]
