---
title: Timeline
summary: 'Spotify''s self-serve ad tool opened as Ad Studio in 2017, gained measurement from the 2022 Podsights purchase, became Spotify Ads Manager in July 2024 and added pixel, dataset and Conversions API management to its API in 2025.'
status: proven
checked: 2026-12-22
sources:
  - url: https://ads.spotify.com/en-US/news-and-insights/introducing-spotify-ads-manager/
    quotes:
      - 'Since 2017, advertisers of all sizes have been able to set up and run their own campaigns via our self-serve advertising platform, Spotify Ad Studio'
      - 'At the time of writing, Pixel is in open beta and not yet generally available to Ads Manager users.'
      - 'You can also connect an existing pixel created in Spotify Ad Analytics to your Ads Manager account'
  - url: https://newsroom.spotify.com/2022-02-16/spotify-acquires-podsights-and-chartable-to-advance-podcast-measurement-for-advertisers-and-insights-for-publishers/
    quotes:
      - 'February 16, 2022'
      - 'our acquisitions of two podcast technology companies, Podsights and Chartable'
  - url: https://newsroom.spotify.com/tag/chartable
    quotes:
      - 'June 13, 2023'
      - 'launching Spotify Ad Analytics (SpAA), a global measurement service for brands and agencies of all sizes'
      - 'decided to offer Spotify Ad Analytics as a free service to all customers'
  - url: https://www.marketingdive.com/news/spotify-rebrands-self-serve-ad-platform-ads-manager/722343/
    quotes:
      - 'Published July 25, 2024'
      - 'formerly known as Spotify Ad Studio and now named Spotify Ads Manager'
  - url: https://developer.spotify.com/documentation/ads-api/guides
    quotes:
      - 'We''ve updated our attribution methodology with improved data resolution'
      - 'Dec 3, 2024 or earlier'
  - url: https://developer.spotify.com/documentation/ads-api
    quotes:
      - 'March 2019 - v1.0'
      - 'All of the following updates are included under a new major version (v3) released on January 21, 2025.'
      - 'v2 of the Ads API was sunset on August 5, 2025'
      - 'New endpoints to manage Conversion API (“CAPI”) integrations'
      - 'Introducing support for reserved buying (fCPM) via the Ads API.'
  - url: https://github.com/stape-io/spotify-tag/blob/main/README.md
    quotes:
      - 'As of September 2026, the Spotify Conversions API is in'
  - url: https://help.adanalytics.spotify.com/spotify-ad-analytics-faq
    quotes:
      - 'Podsights is now Spotify Ad Analytics'
      - 'you can continue to measure your audio ads with the same setup'
  - url: https://pixel.byspotify.com/ping.min.js
    quotes:
      - '?"__pdst":"__spdt"'
      - 'void 0!==window.pdst?'
order: 1
---

| Date | Event |
|---|---|
| 2017 | Spotify Ad Studio opens self-serve ad buying[^1] |
| March 2019 | Version 1.0 of the Ads API[^6] |
| February 16, 2022 | Spotify announces that it is buying Podsights (podcast ad measurement) and Chartable (podcast analytics)[^2] |
| June 13, 2023 | Podsights becomes Spotify Ad Analytics, a free measurement tool[^3][^8] |
| July 2024 | Ad Studio is renamed Spotify Ads Manager.[^4] The Spotify Pixel can be created there, in open beta[^1] |
| December 3, 2024 | The cut-off date Spotify gives for its updated [attribution method](doc:spotify-ads/use/attribution)[^5] |
| January 21, 2025 | Ads API v3, with business and ad account management[^6] |
| August 5, 2025 | Ads API v2 is shut down[^6] |
| September 2025 | Pixels, datasets and Conversions API connections can be managed through the Ads API[^6] |
| July 2026 | Reserved, fixed-price buying reaches the Ads API[^6] |

We found no launch date for the Conversions API. A tag vendor, Stape, still described it as beta in September 2026.[^7]

## Old names in code and guides

| You may find | It is |
|---|---|
| `pdst(...)` calls and a `__pdst` cookie | A pixel from the Podsights era. Today's script still answers to `pdst`, and keeps the old cookie name on pages that use it[^9] |
| Spotify Ad Analytics help center | Documentation for the separate Ad Analytics product. Its pixels can be connected to Ads Manager[^1] |
| "Ad Studio" | Today's Ads Manager |

Podsights customers did not have to reinstall anything when the name changed,[^8] which is why the old code is still on live sites.
