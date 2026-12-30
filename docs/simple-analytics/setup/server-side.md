---
title: Server-side, API and custom domains
summary: Send page views and events as JSON to queue.simpleanalyticscdn.com/events, and set "unique" yourself or every page view counts as a visit. Read data through the Stats, Export and Admin APIs. Use a proxy or CNAME to get past ad blockers.
status: proven
checked: 2026-12-30
sources:
  - url: https://docs.simpleanalytics.com/events/server-side
    quotes:
      - "Developers can submit data to https://queue.simpleanalyticscdn.com/events using JSON format."
      - "We mark a data point as a bot when its user agent contains bot, spider, crawl, or agent"
      - "python-requests/..., curl/..., node-fetch/..., or axios/..."
      - "don’t send the same size for both on a landscape screen"
      - "We store event names exactly as you send them."
      - "unique defaults to true when you don’t send it."
      - "We derive the country from timezone."
      - "timestamp is optional and defaults to the time we receive the request."
      - "\"path\": \"/page-name\""
  - url: https://docs.simpleanalytics.com/api/authenticate
    quotes:
      - "Creating a key requires an active trial or a plan that includes API access"
      - "API keys belong to your user, not to a team."
      - "The Admin API also needs your user ID in a User-Id header. The Stats API and Export API only need the API key."
      - "If an API key fails authentication 20 times within 15 minutes, we reject all requests with that key for up to 15 minutes."
      - "In your account settings you can create this key."
  - url: https://docs.simpleanalytics.com/api/stats
    quotes:
      - "Without it, we fall back to version 1, which has an older response format"
      - "a limit for the fields (1-1000, defaults to 50)"
      - "the number of visits in the specified period"
      - "If your website is public, you can get the JSON data without credentials."
      - "start the start date with this format YYYY-MM-DD (defaults to 1 month ago)"
  - url: https://docs.simpleanalytics.com/api/export-data-points
    quotes:
      - "With this API you can export raw data points (without sampling)."
      - "For this API you’ll need to authenticate, unless your website is public."
  - url: https://docs.simpleanalytics.com/api/admin
    quotes:
      - "list all websites and add websites to your dashboard"
  - url: https://docs.simpleanalytics.com/api/tools
    quotes:
      - "It works with a token that you approve in your dashboard, on every plan, including Free."
  - url: https://docs.simpleanalytics.com/custom-domain
    quotes:
      - "if you want the best ad-blocker bypass, set up our proxy"
      - "You need a plan that includes a custom domain."
      - "Add a CNAME record to your DNS pointing to simpleanalyticsexternal.com and fill in your full domain in your website settings."
      - "tracking, analytics, collect, and similar keywords are usually blocked"
      - "If you are using Cloudflare, set the record to DNS only (the gray cloud)."
      - "https://custom.domain.com/latest.js"
  - url: https://docs.simpleanalytics.com/proxy
    quotes:
      - "with our proxy setup option using Caddy, NGINX, Netlify, or Vercel"
      - "/proxy.js https://simpleanalyticsexternal.com/proxy.js?hostname=example.com&path=/simple 200"
      - "/auto-events.js https://scripts.simpleanalyticscdn.com/auto-events.js 200"
      - "/simple/* https://queue.simpleanalyticscdn.com/:splat 200"
      - "Change example.com to the domain you run the proxy on."
      - "The simple.gif request (in your developer tools) should come back as a GIF with HTTP status code 202."
      - "The embed script should be changed into this"
      - "If you do, make sure to update it in both the destination URL and the path query parameter."
order: 4
---

## Send data from a server or app

Send a JSON body with `POST` to `https://queue.simpleanalyticscdn.com/events`:[^1]

```json
{
  "type": "pageview",
  "hostname": "example.com",
  "event": "pageview",
  "path": "/welcome",
  "unique": false,
  "timezone": "Europe/Amsterdam",
  "ua": "MyApp/1.0 (+https://www.example.com/)"
}
```

For an event, use `"type": "event"` and put its name in `"event"`. The sample follows the documentation; we did not send it.

These rules catch people out:[^1]

- **`unique` is `true` if you leave it out.** Every page view you send then counts as a visit. Send `true` only for the first page of a visit.
- **The user agent decides whether you are a bot.** Anything containing `bot`, `spider`, `crawl` or `agent` is marked as one. So are the defaults of common tools, such as curl, axios, node-fetch and python-requests. Pass on the visitor's own user agent or name your app.
- **Do not send the same screen and window size** for a landscape screen. That marks a bot too.
- **The country comes from `timezone`.** The server's location is not used, so without the field there is nothing to derive it from.
- **Event names are stored exactly as sent.** The browser script cleans them up; this endpoint does not.

You can send older data by adding a UTC `timestamp`.

## Read data

| API | Use | Needs |
|---|---|---|
| Stats API | Totals, as in the dashboard[^3] | API key, or none if the website is public[^3] |
| Export API | Raw page views and events, unsampled[^4] | API key, or none if the website is public,[^4] and a [plan that includes it](doc:simple-analytics/admin/plans#check-these-before-you-buy) |
| Admin API | List and add websites[^5] | API key and `User-Id` header[^2] |
| Tools API | The same tools as the MCP server, for scripts and AI agents | A token you approve in the dashboard. Works on every plan, also Free[^6] |

```bash
curl "https://simpleanalytics.com/example.com.json?version=6&fields=pageviews,visitors" \
  -H "Api-Key: sa_api_key_xxxxxxxx"
```

The `visitors` field holds the number of [visits](doc:simple-analytics#how-visits-are-counted), not of people. Always send `version`, because without it you get the old version 1 format. The period defaults to the last month, and lists stop at 50 rows unless you raise `limit`, to 1,000 at most.[^3]

You create keys in the account settings, in a trial or on a plan with API access. A key belongs to [the person who made it](doc:simple-analytics/admin/remove-users#move-integrations-first), and 20 failed attempts in 15 minutes block it for up to 15 minutes.[^2]

## Proxy or custom domain

Some ad blockers block the vendor's domain. Simple Analytics offers two ways round it and prefers the proxy.[^7]

**Proxy.** Your own server passes the script and the data on. The docs have configurations for NGINX, Caddy, Netlify and Vercel. This is the one for a Netlify `_redirects` file:[^8]

```
/proxy.js https://simpleanalyticsexternal.com/proxy.js?hostname=example.com&path=/simple 200
/auto-events.js https://scripts.simpleanalyticscdn.com/auto-events.js 200
/simple/* https://queue.simpleanalyticscdn.com/:splat 200
```

Replace `example.com` with the domain the proxy runs on, then load `https://example.com/proxy.js` in place of the normal script. The second line is only needed for [automated events](doc:simple-analytics/setup/track-events#without-code). If you rename `/simple`, change it in the first and the last line. It works if the `simple.gif` request returns status 202.[^8]

**Custom domain.** This needs a plan that includes it.[^7]

1. Add a CNAME record that points to `simpleanalyticsexternal.com`. Pick a dull name such as `api.example.com`; blockers look for words like "analytics" and "track".
2. In Cloudflare, set the record to **DNS only**, or the check cannot see it.
3. Enter the full domain in the website settings.
4. Change the script address to `https://api.example.com/latest.js`.
