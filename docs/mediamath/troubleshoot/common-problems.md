---
title: Common problems
summary: MediaMath faults by symptom, with cause and fix, including old MathTags still firing after the 2023 shutdown, conversions that never count, duplicates, and server events that do not match.
status: reviewed
checked: 2026-12-16
sources:
  - https://apidocs.mediamath.com/apis/campaigns-api/openapi
  - https://apidocs.mediamath.com/guides/audience-onboarding
  - https://apidocs.mediamath.com/guides/authentication
  - https://marketingdive.com/news/mediamath-files-bankruptcy-dsp-programmatic/686006
---

## Old MathTags on a site you no longer use MediaMath for

Sites that used MediaMath before June 2023 may still load `mathtag.com` pixels placed back then. If you have no contract with Infillion's MediaMath, they send visitor data to a vendor you have no agreement with. Search your templates and tag manager for `mathtag.com` and remove them.

## Conversions stay at zero

| Cause | Fix |
|---|---|
| The pixel is not set as a merit pixel on the campaign | Add it to `merit_pixels` |
| Merit pixel belongs to another advertiser | Merit pixels must be event pixels of the campaign's advertiser |
| Both windows set to 0 or null | Set at least one post-click or post-view window |
| Pixel held back by a consent tool | Check it fires after consent is given |
| Wrong `mt_adid` | The advertiser ID in the tag must match |

## Conversions counted twice

`conversion_type` is `every`, or `variable` with a window shorter than the gap between repeat fires. Lengthen `conversion_variable_minutes` or stop the page firing twice.

## Server events arrive but match nothing

`mt_uuid` is missing or not a MediaMath-recognized ID, so only an IP address was sent; the generated ID is ignored for retargeting and attribution. Send a device ID or a cookie-synced MediaMath ID.

## Batch API refuses requests

More than 10 per second, more than 5 at once, more than 50,000 a day per key, more than 100 events in one request, or `version` not 4.0.

## API returns 401

The access token expired; tokens last 24 hours. If a fresh token is also refused, check with Infillion support ([[fact:mediamath#support_url]]) that your client ID is still registered. We could not confirm whether credentials from before the 2023 shutdown still work.
