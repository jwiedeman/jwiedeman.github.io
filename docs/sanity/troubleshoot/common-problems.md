---
title: Common problems
summary: Stale content, empty query results, blocked projects, CORS errors, request spikes and missed webhooks, with the cause of each.
status: proven
checked: 2026-12-22
sources:
  - url: https://www.sanity.io/docs/nextjs/caching-and-revalidation-in-nextjs
    quotes:
      - "there are two independent caching layers to reason about"
      - "A page can show stale content because of either cache, or both."
      - "This logs every fetch call with the full URL, whether the response was a cache HIT or MISS"
      - "The cache lives indefinitely until you call revalidateTag() from a webhook handler."
      - "Check that your webhook is firing and that tags match."
  - url: https://www.sanity.io/docs/nextjs/validating-sanity-webhooks-nextjs
    quotes:
      - "By default, parseBody waits 3 seconds before returning so the Content Lake has time to reach eventual consistency"
  - url: https://github.com/sanity-io/next-sanity/blob/main/packages/next-sanity/MIGRATE-v12-to-v13.md
    quotes:
      - "content changes are no longer guaranteed to be seen by all visitors within a few seconds"
  - url: https://www.sanity.io/docs/platform-management/plans-and-payments
    quotes:
      - "While a quota block is active, requests to the API and API CDN fail with HTTP 402 Payment Required."
      - "Sanity content will fail to load in your production application or website"
      - "The Sanity Studio will remain functional"
      - "we automatically send email alerts to all organization and project administrators when usage reaches 80% (warning) and 100% (blocked)"
      - "Usage quotas reset automatically at 00:00 UTC on the first day of the next calendar month."
      - "Upgrading enables overages, which unlocks your API requests immediately."
  - url: https://www.sanity.io/docs/content-lake/datasets
    quotes:
      - "Unauthenticated requests to a private dataset return an HTTP 200 with an empty response in the requested shape, not a 401."
  - url: https://www.sanity.io/docs/content-lake/perspectives
    quotes:
      - "With the release of API version 2025-02-19, the default perspective changed from raw to published."
      - "The raw perspective returns all drafts, versions, and published content side by side for authenticated requests."
  - url: https://www.sanity.io/docs/content-lake/how-queries-work
    quotes:
      - "with the former returning a single null value"
  - url: https://www.sanity.io/docs/content-lake/cors
    quotes:
      - "your project only allows requests from localhost:3333"
      - "its origin is allowed automatically"
      - "Otherwise, select not to allow credentials."
      - "If this origin hosts a studio or otherwise needs to make authenticated requests, allow credentials."
      - "Never add a platform-wide wildcard with credentials."
  - url: https://www.sanity.io/docs/content-lake/browser-security-and-cors
    quotes:
      - "select API › CORS origins in the sidebar"
      - "CORS is only about browser security, and does not apply when requesting from e.g. Node.js or curl."
  - url: https://www.sanity.io/docs/platform-management/diagnose-api-request-spikes
    quotes:
      - "sends a live API request for every query on every page view"
      - "In Manage, select your project and open the Usage tab."
      - "If you don't set useCdn, the client treats it as true and logs a console warning."
  - url: https://www.sanity.io/docs/help/nextjs-16-sanitylive-status
    quotes:
      - "In production we've seen an average 4x increase in request load from the same app after upgrading."
      - "If you're on Next.js 16, upgrade to next-sanity v13"
  - url: https://www.sanity.io/docs/platform-management/request-logs
    quotes:
      - "select Usage › Request logs in the sidebar. This is available on every plan."
  - url: https://www.sanity.io/docs/content-lake/webhooks
    quotes:
      - "By default, your webhooks will not trigger on draft or version events."
      - "Unpublishing a document fires the delete trigger."
      - "We will retry sending a webhook request twice, with a 30-second interval between each attempt."
      - "400-range will be treated as undeliverable"
      - "500-range will be retried according to the retry policy outlined above"
      - "429 will be retried according to the retry policy outlined above"
      - "A webhook request will time out after 30 seconds."
      - "You can find the attempts log if you click the three-dot menu for a given webhook."
      - "our system has at-least-once delivery"
      - "Webhooks are limited to one concurrent request."
  - url: https://www.sanity.io/docs/content-lake/webhook-best-practices
    quotes:
      - "roughly one minute of tolerance, not hours"
      - "Relying solely on webhooks isn't recommended in any application"
      - "Parsing the body before verifying will produce mismatches."
---

## Edits do not show on the site

First make sure the document is published. After that there are two separate caches: Sanity's API CDN and your framework's own. Either can hold the old version.[^1]

In Next.js, set `logging: { fetches: { fullUrl: true } }` in the config. The server log then shows whether each request was a cache hit.[^1]

| What you see | Likely cause |
|---|---|
| Always a hit | The answer is stored with `revalidate: false`, and nothing clears it. Check that the webhook runs and that its tags match those on the query[^1] |
| Cleared, but the old text is stored again | The page was rebuilt before Sanity had spread the change. `parseBody` from `next-sanity/webhook` waits 3 seconds to avoid this.[^2] Keep that default |
| Updates appear only after a reload or a click to another page | You use `<SanityLive>` from `next-sanity` 13, which no longer promises every visitor an update within seconds[^3] |

## Content disappears from the whole site

If the Studio works but the site has no content, look at the status of the API requests. `402` means that a Free or trial project has used up its monthly requests or bandwidth. Administrators get an email at 80% and at 100%.[^4]

Upgrading restores service at once. Otherwise it returns at 00:00 UTC on the first of the next month.[^4] You cannot reduce what has been used, so look for a [request spike](#api-requests-jump) to stop it from happening again.

## A query returns nothing

There may be no error to see:

- **Private dataset, no token.** Sanity answers with status 200 and an empty result, not 401.[^5] Check that the token is set where the site is built and hosted, not only on your own computer.
- **Drafts missing.** From API version `2025-02-19` queries return published content unless you ask for another perspective. With an older version and a token, the default returns drafts and published copies side by side,[^6] which shows up as duplicates.
- **A list of references is null.** Write `producers[]->`, not `producers->`.[^7]

## The browser reports a CORS error

Only `localhost:3333` and Studios deployed with `sanity deploy` are allowed from the start.[^8] Add other addresses under **API → CORS origins** in Manage.[^9] Include the protocol, and a port if it is unusual.

Allow credentials only for an address that hosts a Studio or signs people in. For a public site that reads published content, leave it off. Never combine credentials with a wildcard such as `https://*.vercel.app`, because any site on that service would qualify.[^8]

The rule applies only to browsers.[^9] If a request from your server fails, the cause is something else.

## API requests jump

Open the **Usage** tab in Manage and compare API requests with API CDN requests.[^10]

- **API requests rise with traffic.** A client with `useCdn: false` that fetches each time the server renders a page sends every query to the live API on every view.[^10] Use the [CDN for visitor traffic](doc:sanity/troubleshoot/slow-loading#use-the-api-cdn-in-the-right-place).
- **The jump came with Next.js 16.** With `next-sanity` 12 and `<SanityLive>`, Sanity saw four times the requests on average. Upgrade to `next-sanity` 13.[^11]
- **Neither fits.** Download the logs from **Usage → Request logs**, which every plan has,[^12] and group them by user agent.

## A webhook does not arrive, or arrives twice

Open the webhook's three-dot menu to find the attempts log.[^13]

- **Nothing was sent.** Webhooks ignore drafts by default. Unpublishing counts as a delete, so a hook for updates misses it.[^13]
- **It failed and was not repeated.** Sanity retries twice, 30 seconds apart, and only after a 429 or a 500-range answer. Any other 400-range answer is final.[^13]
- **It arrives twice.** Delivery is at least once. Remember the `idempotency-key` header and skip repeats.[^13]
- **Deliveries fall behind.** Requests go out one at a time and time out after 30 seconds.[^13] Store the message, answer, and do the work afterward.
- **The signature never matches.** Verify the raw request body before parsing it.[^14]

A receiver that is down for more than about a minute loses messages. Sanity itself advises against relying on webhooks alone.[^14] Compare with the API on a schedule, using `_updatedAt`.
