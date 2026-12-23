---
title: Common problems
summary: Drafts on the live site, lists that stop at 10, permission errors, blocked requests, changes that do not appear, and dead image addresses.
status: proven
checked: 2026-12-22
sources:
  - url: https://hygraph.com/docs/api-reference/basics/authorization
    quotes:
      - "If no stage parameter is set on the GraphQL query, or via an HTTP header, the content from the default set content stage will be served."
      - "The default public stage is set to PUBLISHED for all new projects."
  - url: https://hygraph.com/docs/api-reference/content-api/content-stages
    quotes:
      - "By default all content is served from the DRAFT stage, unless configured otherwise"
      - "will only update the DRAFT version"
  - url: https://hygraph.com/docs/api-reference/content-api/headers
    quotes:
      - "You can pass the gcms-stage header to specify the stage of your content."
  - url: https://hygraph.com/docs/api-reference/content-api/pagination
    quotes:
      - "The default result size of results returned by queries fetching multiple entries is 10. You can provide a maximum of 100"
      - "Projects created before that date have a limit of 100/1000."
      - "with any nested relations"
      - "The limit of 10/100 applies to projects created after 14-06-2022."
      - "pageInfo to check whether there are more pages using hasNextPage"
  - url: https://hygraph.com/docs/api-reference/basics/errors
    quotes:
      - "Missing permissions on a public or authenticated request return 403, not 401."
      - "Returned when a Permanent Auth Token (or other JWT) is present but verification fails"
      - "Project or environment not found, or invalid endpoint"
      - "Retrying with backoff clears a 429. It does not clear a plan-limit 402 or entry-limit 403."
      - "A self-serve project (Hobby or Growth) that has reached its content entry limit also returns 403, and only on creates"
      - "Retrying the same request returns 413 again."
      - "An expired trial also returns 402"
      - "exceeding the API operations included in the billing period blocks the Content API"
  - url: https://hygraph.com/docs/developer-guides/api-access/content-permissions
    quotes:
      - "If you are working with multiple environments, you must configure permissions separately for each one."
      - "It can't read related models such as Author, Asset, or SEO."
  - url: https://hygraph.com/docs/api-reference/limits/technical-limits
    quotes:
      - "Hobby 5 req/sec Growth 25 req/sec"
      - "Cached responses from the CDN aren't checked."
      - "The number of uncached Content API requests one environment can start in one second."
      - "a request with five queries counts as five concurrent queries"
      - "Hobby Queries: 10 KB Mutations: 30 KB Growth Queries: 15 KB"
      - "Hobby Queries: 10 Mutations: 5 Growth Queries: 30 Mutations: 10"
      - "When the request is rejected, hyg-tech-safeguards-violation is set to rps-limit-exceeded."
  - url: https://hygraph.com/docs/api-reference/limits/handle-rate-limiting
    quotes:
      - "In Next.js, limit build threads, throttle getStaticProps, and retry with backoff."
  - url: https://hygraph.com/docs/developer-guides/webhooks/trigger-builds-with-webhooks
    quotes:
      - "Without one, publishing content in Hygraph does not update your deployed site"
      - "Navigate to Project Settings > Automation > Webhooks in your Hygraph project."
      - "select Published so that a build only starts when content is published"
  - url: https://hygraph.com/docs/api-reference/basics/webhooks
    quotes:
      - "It could be several minutes before a webhook is triggered"
      - "Webhook requests time out after 3000 ms (3 seconds)."
      - "The current retry policy is 4 retries on top of the initial request"
      - "Webhooks are environment specific."
  - url: https://hygraph.com/docs/developer-guides/remote-data/troubleshooting
    quotes:
      - "the query to Hygraph will return successfully but with a null value for the Remote Field"
      - "the whole query to Hygraph will return an error if the Remote Field does not provide a successful response"
  - url: https://hygraph.com/docs/api-reference/content-api/localization
    quotes:
      - "queried content will always return the default locale, unless told otherwise"
      - "you can fetch all localizations of that entry"
      - "Locales will be returned in the order they are requested, from left to right."
      - "Pass includeCurrent: true inside the localizations query arguments to include the default en locale."
  - url: https://hygraph.com/docs/api-reference/assets/asset-migration
    quotes:
      - "We will sunset the old asset domain after the end of June, 2025."
      - "Instead of the media.graphassets.com URL that the Legacy Asset System uses, the new URL uses a regional subdomain"
      - "we go through every single Markdown and Rich Text field, and replace the old asset URL with the new one"
      - "Single Line, Multiple Line, and JSON field, but we don't automatically migrate them"
      - "hostname: '**.graphassets.com'"
  - url: https://hygraph.com/docs/developer-guides/api-access/permanent-auth-tokens
    quotes:
      - "The default stage is the stage a token reads when a query doesn't set one."
  - url: https://hygraph.com/docs/api-reference/content-api/query-complexity
    quotes:
      - "Nested objects multiply the estimated complexity by the pagination size default 10 (max 100)."
order: 1
---

Run the failing query in Hygraph's API Playground first. If it works there, the fault is in your site's token, address or cache. The queries on this page follow Hygraph's reference and were not run against a live project.

## Drafts on the live site, or missing changes

A query that does not name a stage gets a default one. The default is set on the token[^14] or, for requests without a token, on the project.[^1] Hygraph's own pages disagree about what it is: one says new projects serve `PUBLISHED`,[^1] another says everything is served from `DRAFT` unless you change it.[^2] So name the stage in the query:

```graphql
{
  posts(stage: PUBLISHED) {
    title
  }
}
```

The `gcms-stage` header does the same for a whole request.[^3]

If a change is missing, check that the entry was published. Saving updates only the draft.[^2]

## A list stops at 10 entries

A list returns 10 entries unless you ask for more, and 100 at most.[^4] The rest are left out, so sitemaps and archive pages end early. Related entries inside a query, such as the comments on a post, also come 10 at a time by default.[^15]

```graphql
{
  postsConnection(first: 100, after: "LAST_ID") {
    edges { node { id title } }
    pageInfo { hasNextPage endCursor }
  }
}
```

Leave out `after` on the first request, then repeat with `endCursor` until `hasNextPage` is false. Projects created before June 14, 2022 return 100 by default and 1,000 at most,[^4] so code that worked in an old project can lose entries in a new one.

## Errors 401, 403 and 404

| Code | Meaning |
|---|---|
| 401 | A token was sent, but it is wrong or expired |
| 403 | No permission for that content. On Hobby and Growth, also a full project, but only when creating entries |
| 404 | The project or environment in the address does not exist |

These meanings are from Hygraph's error list.[^5] If a 403 appears after you add an environment or a model, check the permissions. Content permissions are set separately in each environment, and permission for one model does not cover the models it links to, images included.[^6]

## Errors 429, 402 and 413

A **429** means too many requests at once. Waiting and trying again works. A **402** means the plan's allowance or trial has run out, and a **413** means the query is too large. Trying those again does not help.[^5]

| Limit | Hobby | Growth |
|---|---|---|
| New requests a second | 5 | 25 |
| Queries running at once | 10 | 30 |
| Query size | 10 KB | 15 KB |

The first two are counted for each environment. Only requests that miss Hygraph's cache count. Five queries in one request count as five running queries.[^7] The `hyg-tech-safeguards-violation` response header names the limit you hit.[^7]

A static site can cause this during a build, when it asks for hundreds of pages together. Limit the number of build workers and space out the requests. Hygraph has examples for Next.js, Gatsby and Nuxt.[^8]

## A published change does not appear

A static site shows the content from its last build. It needs a webhook that starts a new one.[^9] Look under **Project Settings → Automation → Webhooks**.

- Set the stage to **Published**, or every saved draft starts a build.[^9]
- A webhook can take several minutes to fire. Your address must answer within 3 seconds, and Hygraph tries five times in all.[^10] Answer first and do slow work afterward.
- Webhooks belong to one environment.[^10] Check them after you switch to a new one.

If the site fetches content live, look at [caching](doc:hygraph/troubleshoot/slow-loading#keep-answers-in-the-cache).

## A price or other outside value is empty

When a remote source fails, the query still succeeds. The field is `null`, and the reason is in the `errors` part of the answer.[^11] Log `errors` even when there is data. Marking the field as required makes the whole query fail instead,[^11] so one slow shop system could take down the page.

## Only one language comes back

A query returns the default language unless you ask for another. `locales: [de, en]` returns German and falls back to English. To get every version of an entry, query `localizations(includeCurrent: true)`. Without that argument, the language you are already reading is left out of the list.[^12]

## Old images stopped loading

Addresses on `media.graphassets.com` come from the old asset system. Hygraph announced that it would shut that domain down after June 2025. New addresses start with a region, such as `eu-central-1-shared-euc1-02.graphassets.com`.[^13]

The move updated addresses in Rich Text and Markdown fields, but not in single-line, multi-line or JSON fields.[^13] Search those, your code and your email templates for the old domain. In Next.js, allow `**.graphassets.com` as an image host.
