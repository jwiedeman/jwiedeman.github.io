---
title: Display & Video 360
summary: Google's demand-side platform for agencies and large advertisers. It buys display, video, YouTube and connected TV ads across exchanges, and measures results with Floodlight tags.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/displayvideo/answer/9059464
  - https://support.google.com/displayvideo/answer/7622449
  - https://support.google.com/displayvideo/answer/14985229
  - https://support.google.com/displayvideo/answer/6002740
  - https://blog.google/technology/ads/new-advertising-brands/
  - https://developers.google.com/display-video/api/guides/concepts/campaign-resources/resource-hierarchy
---

Display & Video 360 (DV360) is the buying tool in Google Marketing Platform. Where Google Ads sells Google's own ad space by auction, DV360 bids for space on many ad exchanges and publishers, including Google's, and handles negotiated deals, YouTube, audio, digital out-of-home and connected TV. It replaced DoubleClick Bid Manager in 2018.

## What it costs and how you get it

DV360 is not self-serve. Google's help says to contact its sales team; in practice many advertisers reach it through an agency or a Google sales partner. You pay for media plus a platform fee, which Google describes as a percentage of media spend set in your contract. Google does not publish the rate or a minimum spend. Figures quoted on third-party sites vary widely, so get both in writing.

## How it fits together

| Level | Is |
|---|---|
| Partner | An agency, trading desk or large advertiser. Holds users, billing and default settings |
| Advertiser | One brand. Holds creatives, Floodlight tags, audiences and brand safety |
| Campaign | Groups insertion orders around a goal |
| Insertion order | Budget and flight dates for a set of line items |
| Line item | Where bids, targeting and the Floodlight activities to count are set |

Details on the [account structure](doc:display-video-360/admin/account-structure) page.

## How measurement works

1. An ad click adds a `dclid` (or, for YouTube, a `gclid`) to the landing page URL. See [click IDs](doc:display-video-360/reference/click-ids).
2. The Google tag on your site, configured with a Floodlight `DC-` ID, stores it in a first-party cookie.
3. **Floodlight activities** fire on the pages or actions you count, and DV360 credits them to line items within the windows you set. See [track conversions](doc:display-video-360/setup/track-events).

Floodlight is shared with Campaign Manager 360 and Search Ads 360. If the advertiser uses Campaign Manager 360, Floodlight is managed there, not in DV360.

## Who it suits

- Agencies running many brands, who need one seat with shared audiences, deals and reporting.
- Advertisers buying video, YouTube, connected TV and premium deals at scale.
- Teams already on Campaign Manager 360 and Google Analytics 360.

## When to use something else

- **Search ads.** DV360 does not buy Google Search; use Google Ads or Search Ads 360.
- **Small budgets.** The contract, fee and staffing make it a poor fit for a small advertiser. Google Ads' Display, Video and Demand Gen campaigns reach much of the same Google inventory without a contract.
- **Independent of Google.** Other DSPs, such as The Trade Desk, buy the open web without Google owning both the buying tool and many of the exchanges.

Start with [install](doc:display-video-360/setup/install).
