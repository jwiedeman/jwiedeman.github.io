---
title: "Timeline"
summary: "Snap opened self-serve Ads Manager in 2017, unveiled the Snap Pixel that November, and announced version 3 of the Conversions API in March 2024."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.snap.com/api/marketing-api/Ads-API/changelog
    quotes:
      - "2017-05-03\nAdded documentation for Snap Pixel"
      - "2024-03-21\nAnnouncement for Conversions API v3 and links to new docs site"
      - "2026-07-01\nUpdated the Roles section with two new roles agency_admin and agency_member"
      - "it's now possible to retrieve pixel event metrics going 28 days back, an increase from the previous 7 days"
  - url: https://techcrunch.com/2017/05/04/snapchat-ad-manager
    quotes:
      - "Snapchat launches self-serve ad manager"
      - "9:33 AM PDT · May 4, 2017"
      - "These tools will roll out in June to everyone in the U.S., U.K., Canada, France, Germany, Australia and more."
  - url: https://martech.org/snapchat-rolls-conversion-tracking-snap-pixel-brands-tie-site-traffic-app-ads/
    quotes:
      - "Sometime in the coming weeks, Snapchat will make the tracking tag available to all advertisers"
      - "But for now, Snap Pixel remains in a testing phase"
  - url: https://martech.org/wp-json/wp/v2/posts?slug=snapchat-rolls-conversion-tracking-snap-pixel-brands-tie-site-traffic-app-ads&_fields=date,link,title
    quotes:
      - "\"date\":\"2017-11-01T15:05:03\""
  - url: https://developers.snap.com/api/marketing-api/Ads-API/measurement
    quotes:
      - "28_DAY view_attribution_window is deprecated, legacy data is available up until 1 March 2021"
      - "engaged_views are available from 10 February 2025 onwards"
      - "video_views_5s are available from 11 March 2025 onwards"
  - url: https://developers.snap.com/api/marketing-api/Ads-API/announcements
    quotes:
      - "As part of the changes made by Apple for their ATT (Apple Transparent Tracking) rollout, we will be making changes to our attribution."
      - "Rename of \"Snap Audience Match\" (or \"SAM\") to \"Customer List\""
      - "now have a date by which they will be released, the 23 September 2025"
      - "August 2026\nSnapchat Ads MCP Server launch"
  - url: https://developers.snap.com/api/marketing-api/Conversions-API/Introduction
    quotes:
      - "Conversions API V2 will be deprecated in early 2025."
order: 1
---

| Date | Event |
|---|---|
| May 3, 2017 | Snap Pixel first appears in the Ads API documentation[^1] |
| May 4, 2017 | Snap announces its self-serve Ad Manager and Business Manager, opening to everyone in the US, UK, Canada, France, Germany, Australia and other countries in June[^2] |
| November 1, 2017 | The Snap Pixel is unveiled to the public, still in testing, with access for all advertisers promised in the following weeks[^3][^4] |
| March 1, 2021 | Last data for the 28-day view attribution window, now deprecated[^5] |
| April 2021 | Snap announces changes to attribution and reporting for Apple's App Tracking Transparency[^6] |
| April 2022 | "Snap Audience Match" is renamed Customer List[^6] |
| March 21, 2024 | Conversions API version 3 is announced[^1] |
| Early 2025 | Date Snap set for deprecating Conversions API version 2[^7] |
| February 10 and March 11, 2025 | Reporting gains engaged views, then 5-second video views[^5] |
| September 23, 2025 | Date Snap set for checking a pixel's eligibility before an ad squad can use some conversion goals and windows[^6] |
| July 1, 2026 | The `agency_admin` and `agency_member` roles are documented[^1] |
| August 2026 | Snap launches an MCP server for its Ads API;[^6] pixel statistics in the API reach back 28 days instead of 7[^1] |
