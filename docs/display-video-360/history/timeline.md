---
title: Timeline
summary: From Invite Media's bidding platform, bought by Google in 2010, through DoubleClick Bid Manager to Display & Video 360 in 2018 and the API and measurement changes since.
status: proven
checked: 2026-12-23
sources:
  - url: https://doubleclick-advertisers.googleblog.com/2010/06/
    quotes:
      - "We're happy to announce that we've acquired Invite Media"
      - "improving Invite Media's technology and products as a separate platform"
  - url: https://techcrunch.com/2010/06/02/google-reportedly-acquiring-invite-media-for-approximately-70-million
    quotes:
      - "“universal buying platform” for display media, called Bid Manager"
      - "Google is buying advertising technology startup Invite Media in a “$70 million range” deal"
  - url: https://doubleclick-advertisers.googleblog.com/2012/09/constantly-innovating-doubleclick.html
    quotes:
      - "Wednesday, September 19, 2012"
      - "since then we have completely rebuilt the platform"
      - "we'll be making this new version available to all customers in October"
  - url: https://blog.google/technology/ads/new-advertising-brands/
    quotes:
      - "Jun 27, 2018"
      - "Display & Video 360 brings together features from DoubleClick Bid Manager, Campaign Manager, Studio and Audience Center"
      - "As part of Google Marketing Platform, we're announcing Display & Video 360"
  - url: https://developers.google.com/display-video/api/deprecations
    quotes:
      - "v1 March 9, 2020"
      - "On February 23, 2026, Display & Video 360 will sunset insertion order and campaign targeting"
      - "users assign targeting directly to line items"
      - "Starting October 1, 2026, you will no longer be able to exclude the majority of sensitive categories when assigning line item targeting"
  - url: https://ppc.land/google-to-roll-out-enhanced-attribution-across-marketing-platform-2/
    quotes:
      - "set to take effect on September 30, 2024"
      - "Advertisers who prefer not to have enhanced attribution enabled can submit a form by September 23, 2024"
      - "appending a DCLID (DoubleClick ID) identifier to non-YouTube click events"
      - "new advertisers joining the platform after September 30 will have enhanced attribution enabled by default"
  - url: https://developers.google.com/ads/blog/posts/2024/01/sunsetting-display-video-360-entity
    quotes:
      - "On October 31, 2024, Display & Video 360 Entity Read Files (ERFs) will sunset"
      - "Migrate to the Display & Video 360 API"
  - url: https://developers.google.com/ads/blog/posts/2025/02/update-to-customer-match-membership
    quotes:
      - "Starting on April 7, 2025, a new maximum membership duration of 540 days will gradually roll out for Customer Match lists in Google Ads and Display & Video 360 platforms"
  - url: https://developers.google.com/ads/blog/posts/2026/05/data-manager-api-now-supports-sending
    quotes:
      - "Thursday, May 28, 2026"
      - "to Google Marketing Platform products, including Campaign Manager 360, Search Ads 360, and Display & Video 360"
  - url: https://developers.google.com/ads/blog/posts/2026/12/promoting-display-video-360-api-v5
    quotes:
      - "Friday, December 11, 2026"
      - "promoting Display & Video 360 API v5 from beta to general availability"
      - "To manage Customer Match audiences, upgrade to the Data Manager API"
  - url: https://developers.google.com/bid-manager/reference/rest
    quotes:
      - "Service: doubleclickbidmanager.googleapis.com"
  - url: https://business.safety.google/adscookies/
    quotes:
      - "These may be set from a few different domains, including google.com, doubleclick.net"
  - url: https://www.adexchanger.com/online-advertising/google-mohan-invite-media/
    quotes:
      - "for a rumored $40-81 million depending on who you talk to"
  - url: https://techcrunch.com/2010/06/03/google-confirms-invite-media
    quotes:
      - "Google did not disclose the amount of the deal"
      - "one investor calls that amount “inaccurate,”"
order: 1
---

| Date | Change |
|---|---|
| Jun 3, 2010 | Google announces that it has bought Invite Media and will keep improving it as a separate platform.[^1] Its product for buying display ads across exchanges is already called Bid Manager[^2] |
| Sep 19, 2012 | Google says it has completely rebuilt the platform as DoubleClick Bid Manager, and will open the new version to all customers in October[^3] |
| Jun 27, 2018 | Google announces Display & Video 360, which combines features of DoubleClick Bid Manager, Campaign Manager, Studio and Audience Center, as part of the new Google Marketing Platform[^4] |
| Mar 9, 2020 | Version 1 of the Display & Video 360 API is released[^5] |
| Sep 30, 2024 | Date Google set for switching on enhanced attribution, which adds `dclid` to landing page URLs after clicks on non-YouTube ads, for existing advertisers that had not opted out. New advertisers get it by default. This is as the trade site PPC Land reported it[^6] |
| Oct 31, 2024 | Sunset date for Entity Read Files, the older way to export account settings. Google sends users to the API[^7] |
| Apr 7, 2025 | Customer Match memberships in Google Ads and DV360 start to be capped at 540 days[^8] |
| Feb 23, 2026 | Date set for ending targeting on campaigns and insertion orders. Google recommends setting it on line items instead[^5] |
| May 28, 2026 | Google announces that the Data Manager API accepts offline conversions for DV360, Campaign Manager 360 and Search Ads 360[^9] |
| Oct 1, 2026 | Date set for ending the exclusion of most sensitive categories in line item targeting[^5] |
| Dec 11, 2026 | Version 5 of the API becomes generally available. It drops the methods that manage Customer Match lists, which move to the Data Manager API[^10] |

API versions and their end dates are in [APIs and bulk files](doc:display-video-360/reference/apis).

## Where the DoubleClick name survives

The Bid Manager API still answers at `doubleclickbidmanager.googleapis.com`.[^11] Google's ad cookies can still be set from `doubleclick.net`,[^12] and `dclid` stands for DoubleClick ID.[^6]

## What Google paid for Invite Media

Google did not disclose the price.[^14] TechCrunch passed on a report of about $70 million,[^2] then added that an investor called the figure inaccurate.[^14] AdExchanger gave the rumored range as $40 million to $81 million.[^13]
