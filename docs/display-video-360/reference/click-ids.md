---
title: Click IDs and cookies
summary: DV360 adds a dclid to landing page URLs (gclid for YouTube), and the Google tag stores it in the _gcl_dc cookie for 90 days. Enhanced attribution must be on.
status: reviewed
checked: 2026-12-16
sources:
  - https://support.google.com/displayvideo/answer/9188083
  - https://support.google.com/displayvideo/answer/15323539
  - https://business.safety.google/adscookies/
  - https://support.google.com/displayvideo/answer/7562276
  - https://support.google.com/campaignmanager/answer/16742554
order: 2
---

## URL parameters

| Parameter | Added to | When |
|---|---|---|
| `dclid` | Clicks on non-YouTube ads | Enhanced attribution is on. Google turned it on for most advertisers from September 30, 2024 |
| `gclid` | Clicks on YouTube ads | YouTube auto-tagging is on |

There is no `dclid` when the app or exchange does not allow it, or when the publisher signals that the visitor did not consent and limited ads are served (`ltd=1`). Landing pages and redirects must keep unknown parameters.

Enhanced attribution is set in the Floodlight configuration: in DV360, or in Campaign Manager 360 (**Floodlight → Configuration**) if Floodlight is managed there. A click tag can also add the ID itself with the `dclid=%edclid!` macro.

## Cookies on your domain

The Google tag on the landing page writes the click into a first-party cookie, unless `ad_storage` is denied or `conversion_linker` is set to `false`. Each lasts [[fact:display-video-360#cookie_lifetime]].

| Cookie | Used by |
|---|---|
| `_gcl_dc` | Campaign Manager 360, DV360, Search Ads 360 clicks |
| `_gcl_au` | Shared first-party identifier for Google's ad products, including DV360 |
| `_gcl_aw` | Listed by Google for Google Ads only; YouTube clicks from DV360 carry a `gclid`, so we expect them here, but Google does not say so |
| `FPGCLDC` | The `_gcl_dc` equivalent set by a server-side tagging container |

On Google's own domains, `IDE` on `doubleclick.net` holds the third-party ad cookie: 13 months in the EEA and UK, 24 months elsewhere. Many browsers block it, which is why view-through and cross-site measurement are weaker than click measurement. Google does not describe the contents of each cookie; the "Used by" column comes from its cookie list.

## Across domains

If the conversion happens on a different domain from the landing page, the Google tag on both needs that domain in its cross-domain settings, so the click is carried across in the link. This is the same setting described for [Google Ads click IDs](doc:google-ads/reference/click-ids#across-domains).

## Other platforms' click IDs

Campaign Manager 360 can pass third-party click IDs such as `fbclid` and `ttclid` through its click redirects when that setting is on. That is a Campaign Manager 360 setting, not DV360's.
