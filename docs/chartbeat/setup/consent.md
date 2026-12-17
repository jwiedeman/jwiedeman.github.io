---
title: Consent and privacy
summary: Chartbeat uses first-party cookies only and truncates IP addresses; set noCookies to true for visitors who have not consented, and point EU traffic at Chartbeat's EU proxy with pingServer.
status: reviewed
checked: 2026-12-16
sources:
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/alternative-integrations-web
  - https://docs.chartbeat.com/cbp/tracking/standard-websites/configuration-variables
  - https://help.chartbeat.com/hc/en-us/articles/360003889873-Chartbeat-the-GDPR
  - https://help.chartbeat.com/hc/en-us/articles/360044659014-Chartbeat-Cookies
  - https://docs.chartbeat.com/cbp/feature-integrations/conversion/adding-subscriptions.js-to-your-site
order: 4
---

Chartbeat acts as a data processor for you under the GDPR. It receives IP addresses and online identifiers, which count as personal data, but it does not collect names, emails or device IDs on the web, and sets no third-party cookies.

## Cookieless mode for visitors who have not consented

Chartbeat's recommendation is conditional, not all-or-nothing:

1. While a visitor has not accepted cookies, set `noCookies` before `chartbeat.js` loads:

   ```js
   _sf_async_config.noCookies = true;
   ```

2. Once they accept, stop setting it.
3. If they refuse, keep setting it on every page view until they change their choice.

Chartbeat then still counts pageviews and engaged time for everyone, while cookies, and the features that need them, apply only to people who agreed.

| Needs cookies | Works without |
|---|---|
| Unique visitors, visitor frequency (new, returning, loyal) | Pageviews, concurrents |
| Headline and image testing | Engaged time, scroll depth |
| Conversion tracking | Referrers, sections, authors |

Also hold back the headline-testing script, `chartbeat_mab.js`, for visitors without consent. Whether counting without cookies needs consent at all in your country is a legal question; Chartbeat's mode only removes the cookies, not the IP address in each request.

## IP addresses

Chartbeat says it replaces the last octet of each IP address with `000` before processing, uses the result only to find the city and country, never writes the full address to disk, and deletes the masked address within two hours.

For traffic from the EU, set `_sf_async_config.pingServer = 'pong.chartbeat.net';` so requests go through Chartbeat's proxy, which removes identifying IP data inside the EU before it leaves.

## Opt-out

Readers can opt out at `static.chartbeat.com/opt-out.html`, which sets the `_cb_optout` cookie. See [cookies](doc:chartbeat/reference/cookies).
