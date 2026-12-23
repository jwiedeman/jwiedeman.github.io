---
title: Common problems
summary: X Pixel and Conversion API faults, from events that never fire to conversions counted twice, with cause and fix.
status: proven
checked: 2026-12-22
sources:
  - url: https://static.ads-twitter.com/uwt.js
    quotes:
      - 't.logError=function(e){}'
      - '`https://t.co/${e}/adsct`'
      - '"analytics.x.com":"analytics.twitter.com"'
      - '"gtm_"+e.trim().toLowerCase()'
      - 'TWCLID_COOKIE_TTL,secure:!0,samesite:"Strict"'
  - url: https://github.com/xdevplatform/x-pixel-samples/blob/main/nextjs/README.md
    quotes:
      - "sends a page view each time the pathname changes, so the first page is not counted twice"
  - url: https://docs.x.com/x-ads-api/measurement/gtm-server-side
    quotes:
      - "Using the same Event ID on both the Pixel and the Conversion API is required for deduplication."
      - "Event ID that does not belong to that Pixel"
      - "No usable identifier (no twclid, email, or phone)"
      - "If you leave the X tag’s Event ID empty, the template sends event_name as gtm_ plus the incoming name"
      - "Load a URL that includes ?twclid=... and use a first-party server domain."
  - url: https://docs.x.com/x-ads-api/measurement/web-conversions
    quotes:
      - "Any user tokens used with the Conversion API must be for users with AD_MANAGER or ACCOUNT_ADMIN access level"
  - url: https://docs.x.com/x-ads-api/fundamentals/making-authenticated-requests
    quotes:
      - "OAuth 1.0a is disabled for newly created apps and is scheduled to be retired on March 31, 2027."
  - url: https://docs.x.com/x-ads-api/getting-started/step-by-step-guide
    quotes:
      - "After your app is approved for Ads API access, you will need to regenerate any user access tokens to make properly authenticated Ads API requests."
order: 1
---

## Events do not fire

Do not wait for a console error. The pixel swallows its own errors, so a bad call looks the same as no call.[^1] Open the browser's network panel, filter for `adsct`, and trigger the event.

| What you see | Cause | Fix |
|---|---|---|
| `twq is not defined` in the console | Event code ran before the base code | Put the [base code](doc:x-ads/setup/install#add-the-base-code) in the head, above it |
| `uwt.js` does not load | Ad blocker, consent tool or content security policy | Test in a clean profile. For real visitors, add the [Conversion API](doc:x-ads/setup/server-side) |
| `uwt.js` loads, no `adsct` request | The event call never ran | Check the tag manager trigger or the button's code |
| `adsct` request is sent, event stays empty | Most likely a wrong event ID | Copy the `tw-` ID again from Events Manager |

A strict content security policy must allow `static.ads-twitter.com` for the script, and `t.co` and `analytics.twitter.com` for the hits it sends.[^1]

## Conversions are counted twice

If the pixel and your server both report the sale, both must send the same event ID and the same conversion ID.[^3] A missing or different one on either side makes two conversions. Compare the two requests for one test order. The rule is explained under [deduplication](doc:x-ads/setup/server-side#deduplication).

If only the pixel is involved, look for a thank-you page that fires again when it is [reloaded](doc:x-ads/setup/track-events#do-not-count-a-reload-as-a-sale).

## Page views are missing or doubled in a single-page app

The base code counts only the page the app loads on. Later routes need another `config` call, and that call must skip the first page or it counts twice.[^2]

## Events named `gtm_purchase` appear

There are two sources:

- **X's server tag** has an empty event ID, so it sent the incoming name with `gtm_` in front.[^3] Enter the event ID from Events Manager, with one tag per event.
- **The pixel** picked the event up from your `dataLayer` by itself.[^1] See [what the pixel collects](doc:x-ads/setup/install#what-the-pixel-collects-by-itself) for the switch.

## The Conversion API rejects or ignores events

| Cause | Fix |
|---|---|
| Event ID belongs to a different pixel[^3] | Use an event from the pixel in the request URL |
| Only an IP address or user agent was sent[^3] | Add the click ID, email or phone |
| Token's owner is not an Account administrator or Ad manager[^4] | Issue the token from a handle with that [level](doc:x-ads/admin/roles) |
| Token is older than the Ads API approval[^6] | Regenerate it |
| New app signs requests with OAuth 1.0a[^5] | Use [OAuth 2.0](doc:x-ads/setup/server-side#oauth-10a-ends-on-march-31-2027) |

## The click ID is missing

Open a landing page with `?twclid=test` on the end and follow it to the conversion.[^3] If the parameter disappears on the way, a redirect is dropping it. If it reaches the page and `_twclid` is not set, check that the page is on HTTPS.[^1] See [the click ID](doc:x-ads/use/attribution#the-click-id).

## Numbers differ from your analytics

Check first that you are comparing `url_clicks`, not `clicks`, with sessions. The causes are under [why X reports differently](doc:x-ads/use/attribution#why-x-reports-differently-from-your-analytics).
