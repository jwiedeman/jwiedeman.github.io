---
title: Common problems
summary: "Why Umami shows no data, counts a whole office as one visitor, drops server-side events, or reports more visits than other tools, with the fix for each."
status: proven
checked: 2026-12-22
sources:
  - url: https://umami.is/docs/collect-data
    quotes:
      - "Open your browser developer tools (F12) and check the Network tab for requests to your Umami instance."
      - "Ad blockers may prevent the tracking script from loading."
  - url: https://umami.is/docs/tracker-configuration
    quotes:
      - "Each value matches against window.location.hostname, so you should double-check if your website uses www or not."
      - "Visitors on a shared network (an office, school, or VPN) can have the same IP address and browser, and Umami does not use cookies to tell them apart."
      - "Identifying them from the first pageview keeps each user's activity in their own session."
  - url: https://umami.is/docs/exclude-my-own-visits
    quotes:
      - "localStorage.removeItem('umami.disabled');"
  - url: https://umami.is/docs/cloud/subscription
    quotes:
      - "If estimated cost exceeds the budget, Umami stops recording events until the next billing period"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/app/api/send/route.ts
    quotes:
      - "if (!process.env.DISABLE_BOT_CHECK && isbot(userAgent)) { return json({ beep: 'boop' }); }"
      - "return badRequest({ message: 'Website not found.' });"
      - "if (await hasBlockedIp(ip)) { return forbidden(); }"
      - "return json({ cache: token, sessionId, visitId });"
  - url: https://umami.is/docs/updates
    quotes:
      - "Umami no longer falls back to DATABASE_URL when APP_SECRET is missing, and will not start without it."
  - url: https://umami.is/docs/environment-variables
    quotes:
      - "Rotates at the start of each month (UTC). This is the default."
      - "Set this when requests pass through more than one proxy and Umami records an internal address"
  - url: https://github.com/umami-software/umami/blob/v3.5.1/src/tracker/index.ts
    quotes:
      - "(domain && !domains.includes(hostname)) ||"
      - "if (trackingDisabled()) return;"
  - url: https://umami.is/docs/enable-cloudflare-headers
    quotes:
      - "Enable the Add visitor location headers setting."
      - "when Cloudflare sends only the country but adding the visitor location headers is not possible, you can set the SKIP_LOCATION_HEADERS runtime variable to 1"
order: 1
---

When Umami shows no data, the usual causes are a missing or blocked script, a hostname that `data-domains` does not list, and a wrong website ID.[^1][^2][^5] The browser's Network tab tells you which.

## No data

Open your site with the Network tab showing.[^1]

| You see | Cause and fix |
|---|---|
| No `script.js` | The tag is missing, a consent banner holds it back, or an [ad blocker](doc:umami/setup/install#ad-blockers) stops it[^1] |
| `script.js` loads, but nothing is sent | The tracker switched itself off. Usually `data-domains` does not list this exact hostname, including `www`,[^2][^8] or you excluded yourself: run `localStorage.removeItem('umami.disabled')`[^3] |
| A request that returns `{"beep":"boop"}` | Umami took the browser for a bot, which happens with automated tests.[^5] Self-hosters can set `DISABLE_BOT_CHECK=1` |
| A request that returns 400 `Website not found.` | `data-website-id` is wrong, or belongs to another Umami server[^5] |
| A request that returns 403 | Your address is in `IGNORE_IP` or a blocked network[^5] |
| A normal reply with a `sessionId` | Umami accepted it.[^5] Check the date range, the filters and which website you are viewing |

If data stopped on Cloud, the Hobby plan may have reached its [monthly limit](doc:umami/admin/plans#overage-and-budgets). On a paid plan, look at **Settings → Billing**: Umami stops recording when a spending budget runs out.[^4] If a self-hosted server does not start after an update, `APP_SECRET` is probably missing. It has been required since v3.5.0.[^6]

## A whole office is one visitor

People who share an IP address and browser version share a session. Umami cannot tell them apart without help. If they are logged in, set `data-distinct-id` on the script tag, so that they are separate from the first page view.[^2] For anonymous visitors there is no fix.

## All visitors come from one place

Umami is reading your proxy's address instead of the visitor's.[^7] Fix the headers as described under [self-hosting](doc:umami/setup/self-host#make-sure-umami-sees-the-visitors-address).

If the country is right but regions and cities are missing behind Cloudflare, turn on **Add visitor location headers** in Cloudflare and pass them on, or set `SKIP_LOCATION_HEADERS=1` to use Umami's own database.[^9]

## Visitors jump at the start of the month

By default the salt changes on the first of the month at 00:00 UTC,[^7] and every browser gets a new session ID. A month's visitors are counted within the month. For a quarter, someone who came in all three months counts three times. Compare whole calendar months, and do not read a retention chart across the boundary.

## More visits than another tool

Visits are cut at the clock hour on sites with full page loads. See [how Umami counts visits](doc:umami#how-it-counts-visits).

## Server-side events are missing or merged

Nearly always the user agent or the IP address: see [server-side](doc:umami/setup/server-side#pass-on-the-visitor-not-your-server).
