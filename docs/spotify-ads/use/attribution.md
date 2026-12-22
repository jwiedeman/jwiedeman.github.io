---
title: Attribution
summary: 'Spotify Ads Manager gives each conversion to the last ad exposure in the previous 30 days, no click needed; streaming results for music and podcasts use 14 days, and the separate Ad Analytics product splits credit evenly.'
status: reviewed
checked: 2026-12-22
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
  - url: https://help.adanalytics.spotify.com/ads-manager-frequently-asked-questions
    quotes:
      - 'Pixel attribution is calculated using the same methodology across Ad Analytics and Ads Manager.'
      - 'conversion reporting for Ads Manager campaigns will only be available in Ads Manager'
  - url: https://adshelp.spotify.com/s/article/Attribution-Methodology-US
order: 1
---

Ads Manager counts a website conversion when it happens within **30 days** of someone being exposed to your ad.[^1] Exposure means hearing the ad, viewing the video or clicking a display ad.[^2] No click is needed. The model is last touch: if someone was exposed several times, the most recent exposure gets all the credit, and a conversion is never counted for two Spotify campaigns.[^7]

That is why Ads Manager shows far more conversions than your analytics tool. Analytics credits Spotify only for visits that arrive with a click or a tagged link. Use tagged links and a discount code or a "how did you hear about us" question as a second opinion, and see [attribution windows](doc:concepts/tracking/attribution-windows) for how window length changes any platform's numbers.

## Which window applies

| What is counted | Window |
|---|---|
| Page views, product views, leads, sign-ups, carts, checkouts, purchases, custom events | 30 days[^1] |
| Streams and listeners, for ads that promote music or a podcast | 14 days in the standard reports[^1] |

A "new listener" in the streaming figures is someone who had not played your content in the 28 days before the ad.[^1] Through the Ads API, the streaming window can be set for each ad set.[^5] We found no setting in the API for the website window.

## Campaigns from before December 2024

Spotify replaced its method with one it calls deterministic. The older one also estimated conversions for households it could not match by IP address, and reported them as "modeled". Those metrics are now marked as legacy and will be removed from a future version of the API.[^1]

The developer guide gives December 3, 2024 as the dividing date, but its wording puts the new description on campaigns that started then "or earlier",[^1] which looks like a slip for "or later". Either way, do not compare campaigns from the two sides of that date.

## Ad Analytics counts differently

Spotify Ad Analytics is a separate product that can share the same pixel. Campaigns run in Ads Manager report their conversions only there.[^6] Ad Analytics splits the credit evenly between exposures instead of giving it to the last one. Its window depends on the type of IP address, from 30 days for a household down to 2 hours for a mobile network, and brands can change it.[^3] An older Spotify FAQ says both products use the same method,[^6] but the current help pages for the two describe different ones. Do not expect totals to match.

## Attributed and unattributed events

The events view shows everything your site sends, attributed or not.[^4] Campaign reports show only attributed conversions. Compare the first with your analytics to check the installation, and use the second to judge the campaign.

Return on ad spend and customer acquisition cost are built from purchases and leads together.[^1] If your leads carry a `value`, they raise the reported return, so send one only when it is real money.
