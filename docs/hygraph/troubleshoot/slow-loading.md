---
title: Slow loading
summary: Use Hygraph's fast endpoint, write queries that stay cached after a publish, and ask for resized images in a modern format.
status: proven
checked: 2026-12-22
sources:
  - url: https://hygraph.com/docs/api-reference/basics/caching
    quotes:
      - "any mutation will invalidate the cache for your project"
      - "we only invalidate the models that were changed"
      - "the cached response for the query is only invalidated if there are mutations sent that affect this specific entry"
      - "This will only work for non-localized unique fields."
      - "changes or creation of any Recipe"
      - "The default stale-while-revalidate for our shared clusters is 0."
      - "By default, we will set a TTL of 900s, you can set a minimum TTL of 60s."
      - "it marks the entire response as not cacheable"
      - "Hygraph Studio does not display this legacy endpoint."
      - "we will fall back for at least 24h to the latest cached content on our edge servers"
  - url: https://hygraph.com/docs/api-reference/basics/authorization
    quotes:
      - "https://[region].cdn.hygraph.com/content/[projectId]/[environment]"
      - "https://[region].hygraph.com/v2/[projectId]/[environment]"
      - "The URL that Studio labels Content API endpoint, in Project Settings > Access > Endpoints, is the high performance endpoint."
  - url: https://hygraph.com/docs/api-reference/content-api/headers
    quotes:
      - "send a request to the high-performance endpoint and check the response headers called gcms-origin-cache-control"
      - "hyg-stale-while-revalidate"
      - "You can use this header to enable complexity debugging, so the complexity tree is returned."
  - url: https://hygraph.com/docs/api-reference/content-api/query-complexity
    quotes:
      - "Nested objects multiply the estimated complexity by the pagination size default 10 (max 100)."
      - "This is the preferred solution, as it offers significantly better performance."
      - "using the Entity type and entities query entrypoint"
      - "The authors field within comments is estimated to fetch 1000 documents"
      - "you need to add the \"x-inspect-complexity\": true header to the playground"
  - url: https://hygraph.com/docs/api-reference/assets/transformations.md
    quotes:
      - "document: {output: {format: autoImage}}"
      - "We either send back a `webp` or an `avif`, depending on the **Accept** request header."
      - "each one triggers a new transformation"
      - "Request each new variant once, before a campaign, migration, or bulk import goes live."
      - "100 megapixels"
      - "40 RPS shared / 80 RPS dedicated"
      - "Uncached transformations, per environment"
      - "The unmodified asset URL has no resolution cap."
      - "will not scale the image if the image is smaller than the output size"
order: 5
---

In Hygraph, check the API address, how your queries are cached, how deeply they nest, and the size of your images. The server and scripts of your front end matter as much, and are covered in [server response time](doc:concepts/web-performance/ttfb) and [largest contentful paint](doc:concepts/web-performance/lcp).

## Use the fast endpoint

Hygraph has two addresses for the same content:[^2]

| Endpoint | Address |
|---|---|
| High performance | `https://[region].cdn.hygraph.com/content/[projectId]/[environment]` |
| Regular (legacy) | `https://[region].hygraph.com/v2/[projectId]/[environment]` |

On the regular one, any change to any entry clears the cache for the whole project. The fast one clears only the models that changed.[^1] Studio no longer shows the regular address,[^1] but older sites may still use it. Look in your environment variables for a Hygraph address without `.cdn.`, and copy the new one from **Project Settings → Access → Endpoints**.[^2]

The fast endpoint also protects you in an outage: it keeps serving the last cached answer for at least 24 hours.[^1]

## Keep answers in the cache

What a publish clears depends on how the query is written:[^1]

| Query | Cleared by |
|---|---|
| One entry by `id`, or by a unique field such as `slug` | A change to that entry |
| The same, but the unique field is localized | A change to any entry of that model |
| A list | A change to any entry of that model, or a new one |

A page that fetches its article and a "latest posts" list in one query loses both whenever anyone publishes a post. Split them in two.

After an answer is cleared, the next visitor waits for a fresh one, because by default nothing old is served in the meantime.[^1] To serve the old answer while Hygraph fetches the new one, send this header, in seconds:[^3]

```
hyg-stale-while-revalidate: 60
```

To see what is in force, read the `gcms-origin-cache-control` response header.[^3]

## Remote fields can switch caching off

An answer that includes a remote field is kept for 15 minutes by default. If the outside service replies with `no-store`, the entire answer becomes uncacheable, including your own content.[^1] Have that service send a `Cache-Control` time of at least 60 seconds, the minimum Hygraph accepts, or fetch the outside value in a separate query.

## Make heavy queries lighter

Each level of nesting multiplies the cost by the page size, which is 10 by default and 100 at most.[^4] Posts, their comments and the comments' authors make an estimated 1,000 authors. Set a small `first` on every nested list.

Pages built from many block types are the other heavy case. Hygraph's advice is two steps: ask for only the `id` and type of each block, then fetch those blocks through the `entities` query.[^4] To see where the cost is, add the header `x-inspect-complexity: true` in the API Playground.[^4] Hygraph's page on headers calls it `x-debug-complexity`,[^3] so try that if the first does nothing.

## Images

The plain `url` of an image is the original upload.[^5] Ask for a size and let Hygraph choose the format:

```graphql
coverImage {
  url(
    transformation: {
      image: { resize: { width: 1200, fit: max } }
      document: { output: { format: autoImage } }
    }
  )
  width
  height
}
```

`autoImage` sends WebP or AVIF according to the browser, and `fit: max` never enlarges a small picture.[^5] This query was put together from Hygraph's reference and not run against a live project.

- **Use a few fixed widths.** If the width comes from the visitor's screen, nearly every visitor triggers a new conversion.[^5]
- **Open new pages once before a launch.** The first request for each size has to create it. On shared hosting, each environment can create 40 new versions a second. Beyond that, requests fail with error 429.[^5]
- **Very large originals fail.** Above 100 megapixels, resizing returns an error, although the original still loads.[^5]

Do not lazy-load the main image. Hygraph's React renderer for Rich Text [lazy-loads all of them](doc:hygraph/troubleshoot/layout-shift#images-inside-rich-text), so keep the main image in its own field.
