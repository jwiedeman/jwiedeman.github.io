---
title: The Trade Desk
summary: An independent demand-side platform for buying programmatic display, video, connected TV and audio ads, measured with a universal pixel on your site and a server-side conversion API.
status: proven
checked: 2026-12-22
recheck: 2027-02-02
sources:
  - url: https://www.sec.gov/Archives/edgar/data/1671933/000167193326000014/ttd-20251231.htm
    quotes:
      - 'We Focus on the Buy Side with Independence and Objectivity.'
      - 'including CTV and other video, display, audio, and native'
      - 'Our clients are advertising agencies, advertisers and other service providers for agencies or advertisers'
      - 'a platform fee generally based on a percentage of our clients'' total platform spend'
      - 'our release of Kokai, our most recent and major upgrade to our platform'
      - 'they will move to a fully self-service model and request support as needed'
      - 'block third-party cookies by default'
      - 'transforming email addresses or phone numbers into an advertising identifier'
  - url: https://open.thetradedesk.com/advertiser/docsApp/AdvertiserNews/news/doc/UpgradeSupport
    quotes:
      - 'On that date, all legacy Solimar API features will be retired.'
      - 'Solimar retires in the platform UI first, with the Q1 release on February 2, 2027.'
      - 'Effective March 19, 2027, Kokai will be the only supported way to use The Trade Desk APIs.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/ApiPlatformGetStarted
    quotes:
      - 'Sign all the contract and other required paperwork and receive your API credentials.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/REDSGeneralInfo
    quotes:
      - 'REDS collects raw, log-level bidding events from won auctions and pixels on an hourly basis.'
      - 'Impressions Clicks Video Conversions'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsEventsUniversalPixelAdvertiser
    quotes:
      - 'Tracks all page visits; powers URL-based site-visit attribution and segments'
      - 'Tracks specific user actions (purchase, add to cart, sign-up, and so on).'
      - 'you will not have conversion event measurement for specific user actions'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/DataUploadOffline
    quotes:
      - 'Offline conversions are late, batched conversion data, such as in-store sales, place visits, or custom events.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
    quotes:
      - 'If no mappings are in place, we cannot match conversions and all conversion events will be dropped.'
      - 'If a user leaves the page before it is loaded ("bounces away"), the user will not be tracked.'
  - url: https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/reds/doc/OpenMeasurement
    quotes:
      - 'Scheduled reports and API reports stay on last touch.'
      - 'in the platform UI use multi-touch attribution by default'
  - url: https://www.thetradedesk.com/us/privacy
    quotes:
      - 'Our cookie domain is adsrvr.org.'
      - 'The Trade Desk ID (TDID) is used to recognize web-browser profiles over time across sites.'
---

The Trade Desk (TTD) is a demand-side platform: software that bids for ad space on behalf of buyers. It works for the buy side only, and sells access to agencies, advertisers and their service providers. One account buys connected TV and other video, display, audio and native ads.[^1]

The current version is called **Kokai**.[^1] Its predecessor, **Solimar**, leaves the interface on February 2, 2027, and its API features stop working on [[fact:the-trade-desk#solimar_api_end]].[^2] If you have scripts that manage Solimar campaigns, move them before then.

## Who it suits

- Agencies and brands with someone who runs campaigns every day. New clients get help at first and are then expected to operate the platform themselves.[^1]
- Advertisers who want connected TV and open-web reach in one place, outside the ad tools of Google, Meta and Amazon.
- Teams that want raw data. The REDS feeds deliver log-level impressions, clicks, video events and conversions every hour.[^4]

Choose something else if you have no trading team, or if you mainly want search and social ads. Access comes with contracts and an account manager, not a sign-up form.[^3] The price is a platform fee, generally a percentage of what you spend;[^1] we found no published rate or minimum.

## How conversions get in

| Method | Use it for |
|---|---|
| [Universal pixel](doc:the-trade-desk/setup/install) | Every page visit. Conversions and audiences by URL |
| [Real-time conversion events](doc:the-trade-desk/setup/track-events) | Named actions such as `purchase`, from the browser or [from your server](doc:the-trade-desk/setup/server-side) |
| Offline conversions | In-store sales and other late, batched data[^6] |

The first two work together. A universal pixel alone gives you URL-based attribution, not measurement of specific actions.[^5]

## What surprises people

- The universal pixel needs at least one URL mapping. Without one, every event is dropped.[^7]
- The pixel waits for the page to finish loading, so visitors who leave sooner are never counted.[^7]
- The main web identifier, the TDID, is a cookie on `adsrvr.org`.[^9] The company's own annual report lists Safari, Firefox and Edge as blocking third-party cookies by default.[^1] The alternative is UID2, an ID made from an email address or phone number.[^1] See [identity and consent](doc:the-trade-desk/setup/consent).
- Since December 2026 the interface shows multi-touch results by default, while scheduled and API reports stay on last touch.[^8] The two will not agree. See [attribution](doc:the-trade-desk/use/attribution).
- The developer documentation is public, but it often sends you to a Knowledge Portal that needs a platform login.
