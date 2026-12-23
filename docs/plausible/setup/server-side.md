---
title: Server-side, apps and the APIs
summary: POST page views and events to /api/event with the visitor's real User-Agent and IP, or bot filtering drops them behind a 202 response; read stats with the Stats API v2 (Business plan); proxy the script through your domain to get past ad blockers.
status: proven
checked: 2026-12-22
sources:
  - url: https://plausible.io/docs/events-api
    quotes:
      - "This is the domain name you used when you added your site to your Plausible account"
      - "The maximum size of the URL, excluding the domain and the query string, is 2,000 characters."
      - "If you include more than 30 items in the props object, the exceeding items will be discarded."
      - "Must be either application/json or text/plain."
      - "Plausible's bot filtering will drop the event. The API still returns HTTP 202 with no obvious error"
      - "Plausible uses that address instead of X-Forwarded-For"
      - "the first valid IP address from the list is used"
      - "It arrives within 30 minutes of that visitor's last event"
      - "Don't pass the request's Referer header as referrer for purchase events"
      - "Not suitable: payment provider webhooks, scheduled jobs and retries."
      - "Inspect the response headers for x-plausible-dropped: 1."
      - "The API will return HTTP 200 with the IP address it will use for unique visitor counting."
      - "Requests sent with this header are not recorded in your stats"
      - "you can use your app's name"
      - "In the case of an invalid currency or amount, the event is still recorded"
      - "Set the User-Agent header to one that describes the device"
  - url: https://plausible.io/docs/stats-api
    quotes:
      - "Stats API is a Business plan feature."
      - "API keys are scoped to one team."
      - "Click New API Key, choose Stats API and save the key because it will only be shown once."
      - "It counts the requests made in the current clock hour (UTC) and starts again at the top of each hour"
      - "A request over the limit gets a 429 Too Many Requests response."
      - "Looking for legacy stats API v1 docs?"
      - "--url 'https://plausible.io/api/v2/query'"
      - "date_range REQUIRED"
  - url: https://plausible.io/docs/sites-api
    quotes:
      - "Sites API is an Enterprise plan feature."
      - "also work with a Stats API key on any plan that includes the Stats API"
      - "If the key owner leaves or is removed from the team, the key can no longer access that team's sites."
  - url: https://plausible.io/docs/proxy/introduction
    quotes:
      - "typically between 5% and 25% depending on your audience"
      - "The official WordPress plugin includes a built-in proxy you can enable with a single toggle"
      - "Requires developer access but is free and gives you full control."
      - "You set up a CNAME record pointing to our infrastructure"
      - "the real visitor IP must be passed in the X-Forwarded-For header"
      - "If your proxy runs on Cloudflare, also set the CF-Connecting-IP header to the visitor's IP address"
      - "Also forward the visitor's User-Agent, Accept, Accept-Language, Origin, Referer, Sec-CH-UA*, Sec-Fetch-*, Pragma and Cache-Control headers."
      - "Make sure your proxy doesn't forward Cookie, Authorization or any other headers that carry credentials."
      - "you only need to proxy the event endpoint and set endpoint in init"
  - url: https://plausible.io/docs/subscription-plans
    quotes:
      - "SSO, the Sites API and a managed proxy can each be added to a Business plan on their own."
      - "Starter and Growth include 300 requests per hour and Business includes 600."
order: 5
---

## Events API

`POST https://plausible.io/api/event` (or your Community Edition host) records a page view or custom event, with no key. The body is JSON, sent as `application/json` or `text/plain`:[^1]

| Field | Required | Notes |
|---|---|---|
| `domain` | Yes | The site as named in Plausible |
| `name` | Yes | `pageview` or your event name |
| `url` | Yes | Full URL; path up to 2,000 characters |
| `referrer` | No | Used for the source when the event starts a visit |
| `props` | No | Up to 30 properties; extra ones are dropped |
| `revenue` | No | `{"currency": "USD", "amount": "49.90"}`. An invalid value is dropped and the event kept |
| `interactive` | No | `false` keeps the event out of bounce rate |

Two headers decide who the visitor is: `User-Agent` (required) and `X-Forwarded-For` with the visitor's IP. From a server you must pass the visitor's own values. If you send your server's IP, bot filtering drops the event. A `CF-Connecting-IP` header wins over `X-Forwarded-For`, which catches out Cloudflare Workers, so set both.[^1]

```bash
curl -i -X POST https://plausible.io/api/event \
  -H 'User-Agent: VISITOR_USER_AGENT' \
  -H 'X-Forwarded-For: VISITOR_IP' \
  -H 'Content-Type: application/json' \
  --data '{"name":"Signup","url":"https://example.com/welcome","domain":"example.com"}'
```

We have not run this sample against a live site.

### Debug a dropped event

The API answers `202 Accepted` whether or not it keeps the event. Two headers tell you more:[^1]

- **`x-plausible-dropped: 1` in the response** means bot filtering rejected it.
- **`X-Debug-Request: true` in your request** makes the API answer with the IP address it would use. Those requests are not recorded, so send them separately, from the same server that sends the real ones.

### When a server event joins a visit

Only if it carries the visitor's own user agent and IP, its URL is on the same site, and it arrives within 30 minutes of their last event. Otherwise it starts a new visit, credited to the `referrer` and UTM tags you send, or to Direct.[^1]

So send a purchase from the request that renders your thank-you page. Payment webhooks and background jobs have no visitor headers: their events are either dropped or added as new Direct visitors. Do not pass that request's `Referer` on, or the payment provider can become the source.[^1]

### Mobile apps

Add the app as a site; the "domain" can be the app's name. Send a `pageview` per screen with a URL such as `app://localhost/settings`, from the device itself, and set a `User-Agent` that describes the device. App visits are Direct unless you send a referrer or campaign tags.[^1]

## Stats API

The Stats API v2 is a single read-only endpoint, `POST /api/v2/query`. It needs the Business plan. Create the key in your settings under **API keys → New API Key → Stats API**, with the right team selected, and save it: it is shown once.[^2]

```bash
curl --request POST --url 'https://plausible.io/api/v2/query' \
  --header 'Authorization: Bearer YOUR_KEY' \
  --header 'Content-Type: application/json' \
  --data '{"site_id":"example.com","metrics":["visitors","pageviews"],"date_range":"7d"}'
```

A key reaches only the team it was made in,[^2] and stops working when its owner leaves that team.[^3] The allowance is [[fact:plausible#api_rate_limit]].[^5] It resets on the clock hour, and going over returns `429`.[^2] The older v1 API is still documented, marked as legacy.[^2]

The **Sites API**, for creating sites and goals by code, is Enterprise or an add-on to Business.[^5] Its read-only calls also work with a Stats API key.[^3]

## Proxy the script

Some ad blockers block `plausible.io`. Plausible estimates that 5 to 25 percent of visitors are missed, depending on audience. A proxy serves the script and the event endpoint from your own domain:[^4]

| Option | For |
|---|---|
| WordPress plugin toggle | WordPress sites; no server configuration |
| Your own proxy (Cloudflare Worker, Vercel or Netlify rewrite, Nginx, Apache, Caddy) | Developers; free |
| Managed proxy, set up with a CNAME record | Enterprise, or an add-on to Business[^5] |

Set `endpoint` in `plausible.init()` to your proxied event URL. With the npm package that is all you proxy, since the tracker is already in your bundle.[^4]

The proxy must pass the visitor's IP in `X-Forwarded-For`, or events are silently dropped. On Cloudflare, set `CF-Connecting-IP` to it as well. Forward the browser's `User-Agent`, `Accept`, `Accept-Language`, `Origin`, `Referer`, `Sec-CH-UA*`, `Sec-Fetch-*`, `Pragma` and `Cache-Control` headers too, because the bot filter reads them. Strip `Cookie` and `Authorization`, which would otherwise hand your users' credentials to a third party.[^4]
