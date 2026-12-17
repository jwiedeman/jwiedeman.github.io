---
title: The Trade Desk
summary: An independent demand-side platform for buying programmatic display, video, connected TV and audio ads, measured with a universal pixel on your site and a server-side conversion API.
status: reviewed
checked: 2026-12-16
sources:
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsOverview
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/TrackingTagsUniversalPixel
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/data/doc/DataConversionEventsApi
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/ApiPlatformGetStarted
  - https://open.thetradedesk.com/advertiser/docsApp/GuidesAdvertiser/api/doc/EntityRelationships
  - https://unifiedid.com/docs/intro
---

The Trade Desk (TTD) is a demand-side platform: software that bids in real time for ad space sold by publishers and exchanges. It does not own websites or apps. Agencies and large advertisers use it to buy display, video, connected TV, audio and other formats from many sources in one place. Its current interface is called Kokai.

## Who it suits

- Agencies and brands with programmatic budgets and someone who can run a trading platform day to day.
- Advertisers who want connected TV and open-web reach outside the walled gardens of Google, Meta and Amazon.
- Teams that want raw log-level data: the REDS feeds deliver impressions, clicks and conversions.

## When to use something else

- **You have no agency or trading team.** Accounts are opened through The Trade Desk's sales and account managers, and the platform expects daily hands-on buying. The Trade Desk does not publish its fees.
- **You want to buy search, social or retail media inside those platforms.** Use those platforms' own ad tools.
- **Small budgets.** Programmatic reach is wide and shallow; a small spend gets little signal for the bidder to learn from.

## How measurement works

| Method | Runs | Use it for |
|---|---|---|
| [Universal pixel](doc:the-trade-desk/setup/install) | In the browser, on every page | Site visits, retargeting audiences, conversions by URL |
| Event tracking tag | In the browser | Named events with product items, for merchants with a product catalog |
| [Real-Time Conversion Events API](doc:the-trade-desk/setup/server-side) | From your server | The same conversions without a browser, or with your own IDs |
| Offline conversions | File or API | In-store and CRM sales |

Identity comes from The Trade Desk's own cookie ID (TDID), device advertising IDs, and Unified ID 2.0 (UID2), an open-source identity framework built from email addresses. See [identity and consent](doc:the-trade-desk/setup/consent).

## What surprises people

- The universal pixel records nothing until it has at least one URL mapping. New pixels come with a catch-all mapping; deleting it drops every unmatched visit.
- The pixel loads after the page finishes loading. Visitors who leave sooner are not counted.
- The main identifier is a third-party cookie on `adsrvr.org`, so visitors whose browsers block third-party cookies are hard to measure unless you add UID2 or copy the ID into a first-party cookie for server-side events.
- Most documentation sits in two places: the public OpenTTD developer site and a Knowledge Portal that needs a platform login. We could not find attribution windows in the public docs.

Start with [account structure](doc:the-trade-desk/admin/account-structure), then [install the universal pixel](doc:the-trade-desk/setup/install).
