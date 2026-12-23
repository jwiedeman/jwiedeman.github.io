---
title: Display & Video 360
summary: Google's demand-side platform for agencies and large advertisers. It buys display, video, YouTube, audio and connected TV ads across exchanges, and measures results with Floodlight tags.
status: proven
checked: 2026-12-23
sources:
  - url: https://support.google.com/displayvideo/answer/9059464
    quotes:
      - "Your team can design creatives, organize audience data, purchase inventory, and optimize campaigns"
      - "Talk to our sales team to get started with a new Display & Video 360 account"
      - "exploring new opportunities in Marketplace and negotiating deals"
  - url: https://support.google.com/displayvideo/answer/7622449
    quotes:
      - "partners represent agencies, trading desks, or large individual advertisers"
      - "The Display & Video 360 fee describes the rates your business pays to use Display & Video 360, calculated as a percentage of media spend"
      - "Upper (exchange) rate: Open auction, preferred/private auction deals"
      - "Lower (non-exchange) rate: YouTube & partners, Demand Gen, and programmatic guaranteed deals"
  - url: https://support.google.com/displayvideo/answer/14985229
    quotes:
      - "your business negotiates and signs a contract with Google that determines your rates and payment terms"
  - url: https://blog.google/technology/ads/new-advertising-brands/
    quotes:
      - "Jun 27, 2018"
      - "Display & Video 360 brings together features from DoubleClick Bid Manager, Campaign Manager, Studio and Audience Center"
      - "bring together DoubleClick for Publishers and DoubleClick Ad Exchange in a complete and unified programmatic platform under a new name-Google Ad Manager"
  - url: https://developers.google.com/display-video/api/reference/rest/v5/advertisers.lineItems
    quotes:
      - "Image, HTML5, native, or rich media ads"
      - "RTB Audio ads sold for a variety of environments"
      - "Connected TV default YouTube video ads"
      - "Display ads served on digital-out-of-home inventory"
      - "Demand Gen ads."
  - url: https://developers.google.com/display-video/api/guides/concepts/campaign-resources/resource-hierarchy
    quotes:
      - "Partners own multiple advertisers"
      - "Advertisers own multiple advertising campaigns"
      - "They also own the creative objects"
      - "Their settings serve as a framing by which to measure the progress and success"
      - "They provide default values for absent line item settings"
      - "Campaigns contain multiple insertion orders"
      - "Insertion orders contain multiple line items"
      - "Line Items are resources that control which ads are served, when they are served, and to whom they are served"
  - url: https://support.google.com/displayvideo/answer/15323539
    quotes:
      - "Enhanced attribution appends a DCLID identifier to non-YouTube click events"
      - "YouTube auto-tagging appends a GCLID identifier"
  - url: https://support.google.com/displayvideo/answer/7562276
    quotes:
      - "the tag sets new cookies on your domain, which will store a unique identifier for a user or the ad click that brought the user to your site"
  - url: https://support.google.com/displayvideo/answer/2997485
    quotes:
      - "conversions are counted using Floodlight activities associated with individual line items"
  - url: https://support.google.com/campaignmanager/answer/2823400
    quotes:
      - "Campaign Manager 360, Display Video 360, or Search Ads 360 checks each Floodlight impression to determine whether the user saw or clicked on one of your ads within the specified conversion window"
  - url: https://support.google.com/displayvideo/answer/13681097
    quotes:
      - "If you use Display & Video 360 with Campaign Manager 360, Floodlight should be managed within Campaign Manager 360"
---

Display & Video 360 (DV360) is the ad-buying tool in Google Marketing Platform. Teams use it to plan campaigns, manage creatives and audiences, buy ad space and negotiate deals with publishers.[^1] It covers display, video, audio, digital out-of-home, connected TV, YouTube and Demand Gen ads.[^5] Google announced it in June 2018, combining features of DoubleClick Bid Manager with parts of three other products.[^4]

## What it costs and how you get it

Google's help sends new customers to its sales team.[^1] Rates and payment terms are negotiated in a contract.[^3] On top of the media, you pay a platform fee, calculated as a percentage of media spend. Two rates apply. Open auction and private auction deals are charged the higher one, and YouTube, Demand Gen and programmatic guaranteed deals the lower one.[^2] Those help pages give no figures and mention no minimum spend, so get both in writing.

## How it fits together

Each level contains the one below it:[^6]

| Level | Is |
|---|---|
| Partner | An agency, trading desk or large advertiser[^2] |
| Advertiser | Owns the campaigns and creatives |
| Campaign | Groups insertion orders around a goal |
| Insertion order | Groups line items and gives them defaults |
| Line item | Decides which ads are served, when and to whom |

What each level holds and passes down is on the [account structure](doc:display-video-360/admin/account-structure) page.

## How measurement works

1. A click adds a `dclid` to the landing page URL, or a `gclid` if the ad was on YouTube.[^7] See [click IDs](doc:display-video-360/reference/click-ids).
2. The Google tag on your site stores the click in a first-party cookie.[^8]
3. A **Floodlight activity** fires on each page or action you count. DV360 counts it for the line items it is attached to.[^9] See [track conversions](doc:display-video-360/setup/track-events).

Campaign Manager 360 and Search Ads 360 use the same Floodlight tags.[^10] If the advertiser has Campaign Manager 360, manage Floodlight there, not in DV360.[^11]

## Who it suits

- Agencies running many brands under one partner.
- Advertisers buying video, YouTube, connected TV and negotiated deals at scale.
- Teams already on Campaign Manager 360.

## When to use something else

- **Search ads.** None of DV360's line item types is for search ads.[^5] Use [Google Ads](doc:google-ads).
- **Small budgets.** A contract, a platform fee and a tool this size need enough spend and staff to be worth it. Start with Google Ads.
- **Independence from Google.** Google also runs an ad exchange, inside Google Ad Manager.[^4] If you do not want buyer and exchange to belong to the same company, compare [The Trade Desk](doc:the-trade-desk).

Start with [install](doc:display-video-360/setup/install).
