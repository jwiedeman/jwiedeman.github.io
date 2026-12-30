---
title: Attribution windows and conversion credit
summary: Spotify Ads Manager credits the last qualifying exposure within 30 days. Streaming reports use a separate 14-day window.
status: reviewed
checked: 2026-12-29
sources:
  - url: https://developer.spotify.com/documentation/ads-api/guides
    quotes:
      - 'The number of purchase events attributed to your ads within a 30-day window'
      - 'We''ve updated our attribution methodology with improved data resolution, which helps us provide a deterministic understanding of the customers who take action after seeing or hearing an ad on Spotify'
      - 'The following information is applicable to campaigns with a start date of Dec 3, 2024 or earlier'
      - 'streamed at least 30 seconds of the promoted content within 14 days of seeing or hearing your ad'
      - 'had not streamed your content in the 28 days before seeing or hearing your ad'
      - 'The number of attributed purchase events by modeled (not IP-matched) households'
      - 'All legacy metrics will be removed from future major versions'
      - 'based on the value of purchase or lead events'
      - 'dividing campaign spend by the number of purchases or leads'
  - url: https://help.adanalytics.spotify.com/reporting-in-ads-manager
    quotes:
      - 'A conversion is defined as an event counted when a listener is exposed to your ad on Spotify (i.e. views a video ad or clicks on a display ad)'
  - url: https://help.adanalytics.spotify.com/about-attribution
    quotes:
      - 'assigns recognition evenly along the path to conversion, which is also known as a linear or partial attribution model'
      - 'Cell-Tower IPs: 2 hours'
      - 'Household IPs: 30-days'
      - 'Brands are able to adjust the attribution lookback window in their campaign dashboard.'
  - url: https://help.adanalytics.spotify.com/verify-the-spotify-pixel
    quotes:
      - 'all website activity – not just attributed activity'
  - url: https://developer.spotify.com/documentation/ads-api/reference/v3.0/createAdSet
    quotes:
      - 'The window of time after an impression during which a conversion will be counted'
      - 'For streaming conversion metrics.'
      - 'input 121000000000 as the window_duration_ms'
      - 'Range: 28800000 - 2147483647'
  - url: https://help.adanalytics.spotify.com/ads-manager-frequently-asked-questions
    quotes:
      - 'Pixel attribution is calculated using the same methodology across Ad Analytics and Ads Manager.'
      - 'conversion reporting for Ads Manager campaigns will only be available in Ads Manager'
  - url: https://adshelp.spotify.com/s/article/Attribution-Methodology-US
order: 1
---

Spotify Ads Manager gives the most recent qualifying ad exposure all the credit for a conversion. The standard lookback window is 30 days, and only one Spotify campaign gets credit.[^7] A video view can qualify without a click. A display ad counts when someone clicks it.[^2]

For example, someone watches an ad on Monday, hears another qualifying ad on Thursday and buys on Friday. Thursday gets the purchase. A report based only on tagged visits could miss both exposures. Compare [attribution windows](doc:concepts/tracking/attribution-windows) before trying to reconcile the totals.

## Which window applies

The Ads API defines different thresholds for website and streaming metrics.[^1]

| Metric | What counts |
|---|---|
| Page views, product views, leads, sign-ups, carts, checkouts, purchases and custom events | Attributed events within 30 days |
| Listeners | Unique users who streamed at least 30 seconds of the promoted content within 14 days of the ad |
| Streams | Each qualifying play of at least 30 seconds within 14 days |
| New listeners | Listeners who had not streamed the content in the 28 days before the ad |

The 28 days measure prior listening history. They do not extend the conversion window. When reading an API report, check the ad set's streaming window as well.[^5]

## Can one listener generate two streams and no new listeners?

Yes. Suppose someone played the artist ten days before hearing the ad. They play the promoted track for 45 seconds the next day and again for a minute on day five. Under the standard streaming definitions, those plays contribute two streams, one listener and zero new listeners.[^1] The earlier play matters only for the new-listener test in this example.

If the same person buys on day 20, evaluate that purchase separately. It falls inside the standard purchase window even though a play on day 20 would fall outside the standard streaming window.[^1] Timing alone cannot establish which campaign earned the purchase.

## Convert the streaming window to milliseconds

For 14 days, use `14 × 24 × 60 × 60 × 1000 = 1209600000` milliseconds. Spotify's create-ad-set example gives `121000000000` for that duration, which exceeds the documented maximum of `2147483647` for `window_duration_ms`.[^5]

## Campaigns from before December 2024

Spotify replaced its attribution method and gives December 3, 2024 as the dividing date. The legacy metrics separate conversions from "modeled" households, which were not matched by IP address, from IP-matched ones, and will be removed from future major versions of the API.[^1] Do not compare campaigns from the two sides of that date, and keep the original metric names in old exports.

## Ad Analytics counts differently

The Ad Analytics guide describes linear credit across exposures. Its default windows include 30 days for household IPs and two hours for cell-tower IPs. Brands can adjust the window.[^3]

Spotify's FAQ says the products share a pixel methodology,[^6] but the Ads Manager guide specifies last touch.[^7] Use the guide for the report you are reading. Conversion reports for campaigns run in Ads Manager are available only there.[^6]

## Attributed and unattributed events

The pixel verification tools in Ad Analytics include activity that earned no ad credit.[^4] A purchase in verification tells you the event arrived. To check whether a campaign earned credit, look in Ads Manager and compare the purchase time with the last qualifying exposure.[^7]

Return on ad spend counts the value of leads as well as purchases.[^1] If both carry a value, reconcile them separately before comparing the result with sales revenue.
