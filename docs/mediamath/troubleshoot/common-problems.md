---
title: Common problems
summary: MediaMath faults by symptom, with cause and fix, from pixels left over from before the 2023 shutdown to missing conversions, repeats, unmatched server events and API errors.
status: proven
checked: 2026-12-22
sources:
  - url: https://apidocs.mediamath.com/_bundle/apis/campaigns-api/openapi.yaml
    quotes:
      - 'Each `pixel_id` must reference an event pixel that belongs to the campaign''s advertiser.'
      - 'at least one of pc_window_minutes or pv_window_minutes must be greater than 0.'
      - 'conversion_variable_minutes: type: integer default: 1'
      - 'To attribute all merit events without a deduplication window, use conversion_type: every'
      - 'url: https://support.infillion.com/'
  - url: https://apidocs.mediamath.com/guides/audience-onboarding
    quotes:
      - 'a random UUID will be generated internally. This generated ID will not be used for retargeting and attribution.'
      - 'Do not include a currency symbol when passing revenue'
  - url: https://apidocs.mediamath.com/guides/authentication
    quotes:
      - '"expires_in": 86400'
      - 'MediaMath is in the process of migrating all APIs to OAuth2, but some APIs are not fully migrated.'
      - 'copy the adama_session cookie header from the response'
      - 'make a request to https://api.mediamath.com/api/v2.0/session'
  - url: https://apidocs.mediamath.com/guides/postman-collections
    quotes:
      - 'If you start receiving 401 Unauthorized responses, re-run the login request to get a fresh token.'
  - url: https://apidocs.mediamath.com/guides/api-rate-limiting
    quotes:
      - 'Per-User Rate Limit 40 req/s 50 req/s'
      - 'Error responses show per-pod enforcement values (Per-User: 10 req/s, Burst: 50, Concurrent: 30'
      - 'If you have multiple applications or scripts using the same API credentials, they share the same rate limit bucket.'
      - 'On 429 or 503, wait for Retry-After header value'
      - 'Concurrent Write Limit 120 requests 150 requests'
  - url: https://www.adexchanger.com/platforms/mediamath-files-for-bankruptcy/
    quotes:
      - 'As of June 30, access to the platform will no longer be available.'
  - url: https://www.adexchanger.com/platforms/infillion-is-gearing-up-to-relaunch-mediamath-next-year/
    quotes:
      - 'Infillion announced it has officially closed its acquisition of MediaMath'
  - url: https://apidocs.mediamath.com/guides/mcp/tool-reference
    quotes:
      - 'Queries pixel load and unique user metrics for data and event pixels with referrer breakout and daily granularity.'
  - url: https://apidocs.mediamath.com/apis/log-level-data-service/overview
    quotes:
      - 'MediaMath systems and services will not recalculate the past data with the new window.'
      - 'Attributed events - every day the past 30 days are being rewritten'
---

## Old MathTags on a site you no longer use MediaMath for

Customers lost access to the platform on June 30, 2023,[^6] but losing access does not remove a tag from a page. MediaMath has since been bought by Infillion,[^7] and `pixel.mathtag.com` still answered when we checked on December 22, 2026. An old tag therefore sends your visitors' data to a company you may have no contract with.

Search your templates, tag manager and apps for `mathtag.com`, and remove what you find. If the tag came through another vendor's container, ask that vendor.

## Conversions stay at zero

First look at the Pixel Loads report.[^8] It splits the problem in two.

**No loads.** The tag is not firing. Check that the consent tool releases it, that your Content Security Policy allows it, and that `mt_id` and `mt_adid` match the pixel.

**Loads, but no conversions.** The pixel works and the campaign ignores it. Check the campaign:

| Cause | Fix |
|---|---|
| The pixel is not a merit pixel on this campaign | [Add it](doc:mediamath/setup/track-events) |
| The pixel belongs to another advertiser, or is not an event pixel[^1] | Create an event pixel under the campaign's advertiser |
| Only a click window is set, and people see the ad without clicking | Set a view window as well |
| The merit pixel or window was changed late | Wait. Earlier data is not recalculated[^9] |

## Conversions counted twice

The default deduplication window is one minute, and with `conversion_type: every` there is none.[^1] [Raise the window](doc:mediamath/setup/track-events#raise-the-deduplication-window), and stop the page from firing twice. If you also send events from a server, check that the same order does not arrive both ways.

## Yesterday's conversions changed

This is normal. Attributed conversions in the logs are rewritten daily for the past 30 days.[^9] If you copy the data into a warehouse, reload 30 days each time and not only the last one.

## Revenue is missing or wrong

Look for a currency symbol in the value, which MediaMath tells you to leave out.[^2] Then check that the pixel's revenue setting points at the parameter you send. The guides disagree about which one holds currency, as explained under [pass values](doc:mediamath/setup/install#pass-values).

## Server events arrive but match nobody

The events have only an IP address. MediaMath gives them a random ID that it leaves out of retargeting and attribution.[^2] Send a [real `mt_uuid`](doc:mediamath/setup/server-side#the-id-decides-whether-it-is-worth-doing).

## The API returns 401

- **The token is old.** It lasts 24 hours.[^3] Sign in again for a new one.[^4]
- **The token is new, but one API still refuses it.** Some of MediaMath's APIs have not fully moved to OAuth2. Call `https://api.mediamath.com/api/v2.0/session` with the token, then send the `adama_session` cookie it returns along with the token on later requests.[^3]
- **Your client ID dates from before the 2023 shutdown.** We could not find out whether those still work. Ask support at [[fact:mediamath#support_url]].[^1]

## The API returns 429 and says the limit is 10 or 30

The message shows the limit of one server, not yours: 10 requests per second, or 30 writes at once. The safe rate across all of them is 40 requests per second for each user, with up to 120 writes at the same time. All scripts that use the same login share that allowance.[^5] Wait for the time in the `Retry-After` header before you try again.[^5]
