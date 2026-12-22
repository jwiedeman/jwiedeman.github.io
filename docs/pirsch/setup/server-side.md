---
title: Server-side integration
summary: "Create an access key in the site's settings, then POST each page view to /api/v1/hit with the visitor's URL, IP address and user agent. Pirsch recommends this because browsers cannot block it."
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.pirsch.io/get-started/backend-integration
    quotes:
      - "The server-side integration is the recommended way to integrate Pirsch into your website as it cannot be blocked by the browser."
      - "Under the Integration section and Clients, click Add Client"
      - "Select Access Key, enter a description and click Create Client"
      - "every time you receive a HTTP status code 401"
      - "POST https://api.pirsch.io/api/v1/hit"
      - "Although only the IP, URL and User-Agent are required"
      - "We recommend creating a middleware added to your router"
  - url: https://docs.pirsch.io/api-sdks/api-guide-v1
    quotes:
      - "there is no way to retrieve the secret"
      - "can only be used to send data (page views, events, and keep-alive sessions)"
      - "currently have no rate limit"
  - url: https://docs.pirsch.io/api-sdks/api-v1
    quotes:
      - "POST https://api.pirsch.io/api/v1/hit/batch"
      - "\"screen_width\": 1920,"
      - "\"sec_ch_viewport_width\": \"Sec-CH-Viewport-Width header (optional)\""
      - "you can disable the bot filters. However, we do not recommend this."
      - "a few fields can no longer be calculated correctly if you do. This includes the session duration and the time on page!"
  - url: https://docs.pirsch.io/api-sdks/sdks
    quotes:
      - "The JavaScript SDK can be found on GitHub."
      - "The Go SDK can be found on GitHub."
      - "The PHP SDK can be found on GitHub."
      - "The .NET SDK can be found on GitHub"
      - "The Ruby SDK can be found on GitHub"
  - url: https://docs.pirsch.io/get-started/troubleshooting
    quotes:
      - "The tracking endpoints always return a status code of 200"
      - "may be dropped if we think"
      - "otherwise we'll get your server's IP address instead of the visitor's IP address"
  - url: https://docs.pirsch.io/faq
    quotes:
      - "the server IP address instead"
      - "can be corrupted (IP spoofing)"
      - "host a proxy yourself or use a Cloudflare worker (free)"
  - url: https://docs.pirsch.io/advanced/proxy
    quotes:
      - "Page views will be sent to your own domain"
      - "The PHP proxy can be easily installed on any PHP server"
      - "The Go server is suitable for any VPS"
      - "you can set up a custom domain with a Pirsch Plus subscription"
  - url: https://docs.pirsch.io/advanced/custom-domains
    quotes:
      - "Create four new records for your domain."
  - url: https://docs.pirsch.io/advanced/cf-workers
    quotes:
      - "They are free for up to 100,000 requests a day."
      - "shouldn't contain any keywords blocked by ad blockers, like tracker, event, or hit"
  - url: https://docs.pirsch.io/advanced/sessions
    quotes:
      - "POST https://api.pirsch.io/api/v1/session"
      - "The data must be identical to the data used to send a regular page view."
      - "A single session extension is counted as 10% of a page view"
  - url: https://docs.pirsch.io/get-started/client-hints
    quotes:
      - "set the following response headers on all sites"
order: 2
---

Your backend reports each page view to Pirsch's API. No Pirsch code runs in the browser, so nothing there can block it.[^1] For the general trade-offs, see [server-side tracking](doc:concepts/tracking/server-side-tracking).

## 1. Create an access key

Open the site's **Settings** page, find **Clients** under **Integration** and click **Add Client**. Select **Access Key**, enter a description and click **Create Client**.[^1] Save the secret now, because it cannot be shown again.[^2]

An access key goes straight into the `Authorization` header and can only send data, never read it.[^2] The other type, a client ID and secret, first needs a call to `/api/v1/token` and a new token after each 401 response.[^1] Choose it only if you also want to read statistics.

## 2. Send each page view

```http
POST https://api.pirsch.io/api/v1/hit
Authorization: Bearer YOUR_ACCESS_KEY
Content-Type: application/json

{
  "url": "https://example.com/full/url?with=parameters",
  "ip": "VISITOR_IP",
  "user_agent": "VISITOR_USER_AGENT",
  "accept_language": "VISITOR_ACCEPT_LANGUAGE",
  "referrer": "VISITOR_REFERER"
}
```

Only `url`, `ip` and `user_agent` are required. Send the rest too, or the reports on language and referrers stay empty.[^1] This follows Pirsch's documented format; we did not run it, and the `Content-Type` header is our addition.

Put the call in a middleware so that it covers every page,[^1] and skip assets, health checks and API routes, which would otherwise count as page views. Do not make the visitor wait for the response. There are official SDKs for JavaScript, Go and PHP, and community ones for .NET and Ruby.[^4]

A busy server can collect hits and send them together to `/api/v1/hit/batch`, each with its own `time`. Keep the batches in order: hits that arrive late spoil session duration and time on page.[^3] The API guide lists no rate limit for sending data at present.[^2]

## Things that go wrong

- **200, but no data.** The API answers 200 even when it later drops a hit as a bot.[^5] The [troubleshooting page](doc:pirsch/troubleshoot/common-problems#server-side-hits-return-200-but-nothing-appears) has the checks.
- **Every visitor has the same IP address.** Behind a load balancer or CDN, your application sees the proxy's address. Take the visitor's from the header your own proxy sets, or Pirsch gets your server's.[^5]
- **No screen sizes.** A normal request does not tell your server the screen size. The API accepts `screen_width` and `screen_height`, and the width [client hints](doc:pirsch/setup/install#better-browser-and-system-names),[^3] but browsers send those hints only after your site asks for them with response headers.[^11]

The API has a `disable_bot_filter` field, which Pirsch advises against.[^3] It suits a closed application where you know all the users.

## Proxy the script instead

A proxy keeps the browser's data and still makes every request first-party.[^7] A rewrite rule at Vercel or a similar host does not work: Pirsch receives the host's IP address, and it refuses to trust forwarded-address headers because they can be forged.[^6] These do work:

| Option | Needs |
|---|---|
| Pirsch's PHP or Go proxy | A server you run[^7] |
| Cloudflare Worker | A free account, up to 100,000 requests a day[^9] |
| Custom domain | The Plus plan[^7] and four DNS records[^8] |

With the Worker, choose paths without words such as `tracker`, `event` or `hit`, which blockers look for.[^9]

## Long-lived pages

If people stay on one screen for a long time, call `/api/v1/session` with the same visitor data as the page view to keep the session open. Each call costs a tenth of a page view.[^10]
