---
title: Slow pages
summary: Find out whether a slow commercetools storefront is waiting on the API, on your own API Extensions or on the front end, and fix the causes specific to commercetools.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.commercetools.com/api/projects/api-extensions
    quotes:
      - 'the API HTTP response includes the Server-Timing header that represents the milliseconds duration of the API Extension call'
      - 'If it fails or takes a second longer to return a result, the whole API call fails or takes a second longer.'
      - 'The timeframe in which an API Extension must return a result is 2 seconds by default'
      - 'An API Extension is applied to API calls from all clients'
      - 'make sure that the network latency between the Region your Project is running on and your extension is as low as possible'
      - 'Use Subscriptions instead of API Extensions when you can react to events asynchronously.'
  - url: https://docs.commercetools.com/api/performance-tips
    quotes:
      - 'Avoid sequential API requests wherever you can.'
      - 'We recommended using Reference Expansion instead of parallel or sequential requests'
      - 'Aim for your API Extension to respond within 50 ms.'
      - 'For user-facing applications retrieving product data, always use the Product Projections API.'
      - 'The API responses will be only half as large'
      - 'use the localeProjection parameter to limit the number of locales'
      - 'Deactivate the field total when you are not interested in the total number of results'
      - 'subsequent requests become slower the deeper you try to fetch results'
      - 'it makes sense to cache the menu as a final menu object across users'
      - 'metadata like product types and channels'
      - 'We recommend doing this until you encounter serious and specific performance problems.'
      - 'The platform applies rate limiting to non-production Projects.'
  - url: https://docs.commercetools.com/api/authorization
    quotes:
      - 'By default, access tokens issued through the client credentials flow expire after 48 hours.'
  - url: https://docs.commercetools.com/dev-tooling/build-with-ai-stack-and-architecture
    quotes:
      - 'Build it per request and you''ll exhaust OAuth tokens and leak memory'
  - url: https://docs.commercetools.com/api/general-concepts
    quotes:
      - 'These Regions are completely isolated from each other, and no data is transferred between them.'
      - 'Australia (Google Cloud, Sydney)'
      - 'Do not request the total field by passing withTotal=false.'
      - 'filtering for IDs greater than the last ID retrieved from the previous step'
  - url: https://docs.commercetools.com/api/projects/products
    quotes:
      - 'the system converts the original image to several sizes that are available on the builtin Content Delivery Network (CDN)'
      - 'If you already have an image stored on an external service, you can save the URL'
      - 'Images in specific sizes are obtained by adding a size suffix before the filename extension:'
      - '-medium (400x400)'
      - '-zoom (1400x1400)'
      - 'the original size of the uploaded image is provided without a suffix'
      - 'Supported image formats are JPEG, PNG, and GIF.'
  - url: https://docs.commercetools.com/api/projects/product-search
    quotes:
      - 'To boost performance, we recommend to add a caching layer to persist frequently visualized product data between sessions.'
  - url: https://docs.commercetools.com/api/errors
    quotes:
      - 'Support removes the rate limit of the non-production Project for the duration of the test.'
order: 3
---

The commercetools APIs send data, and your storefront turns it into pages. If the [time to first byte](doc:concepts/web-performance/ttfb) is high, look at the API calls your server makes. If the first byte is fast and the page is still slow, the cause is usually in your front end and the [LCP](doc:concepts/web-performance/lcp) page applies.

## Find the slow call

Log the duration of every commercetools request during one page load. Two patterns explain most cases: many calls that wait for each other, or one cart call that is far slower than the rest.

For a slow cart or order call, read the `Server-Timing` response header. It gives the milliseconds spent in each API Extension.[^1] That tells you whether to look at commercetools or at your own code.

## Fix slow API Extensions

An API Extension is your code, running inside the API request. If one is attached to carts, the cart update waits for it, for up to 2 seconds by default, and fails if it fails.[^1] commercetools advises a response within 50 ms.[^2]

- Move work the shopper does not wait for, such as emails or stock system updates, to a Subscription.[^1]
- Host the extension close to your Project's region.[^1]
- Remember that it also runs for changes made in the Merchant Center and by imports, since it applies to calls from every client.[^1]

## Fix slow product and listing pages

- **Run requests in parallel.** Product, category and content calls rarely depend on each other. Where one does, reference expansion can return both in one response.[^2]
- **Use Product Projections, not Products.** The Products API returns the published and draft versions together, so responses are about twice the size.[^2]
- **Ask for one language.** `localeProjection` drops the other translations.[^2]
- **Skip the total.** Add `withTotal=false` when you do not show a result count.[^5]
- **Do not page deep with `offset`.** Each later page is slower than the last.[^2] For exports and sitemaps, sort by ID and ask for items after the last one you received.[^5]
- **Reuse the token.** It lasts 48 hours by default.[^3] Create the SDK client once for the whole server, not per request, or every page view starts with a login.[^4]

## Decide what to cache

commercetools recommends passing requests through uncached until you have a specific problem, because stale data is hard to debug. The main exceptions it names are the category menu, which can be built once and shared by all visitors, and settings data such as product types and channels.[^2] It also suggests caching product data fetched for search results.[^7]

Do not cache carts or customer-specific prices in a shared cache. One shopper would see another's data.

## Check the region

A Project lives in one region, in North America, Europe or Australia, and regions share no data.[^5] Run the storefront server near it. A server on another continent adds the full distance to every call, which is worst when calls run one after another.

## Use the resized images

Images uploaded to commercetools are stored in several sizes. Images you only link to from another host are not. Add a suffix before the file extension: `-thumb` (50 px), `-small` (150), `-medium` (400), `-large` (700) or `-zoom` (1400). Without a suffix you get the original file, however large.[^6]

Uploads are JPEG, PNG or GIF.[^6] For WebP or AVIF, use your framework's [image tool](doc:concepts/web-performance/image-optimization) or an external image service.

## Do not judge speed on a test Project

Projects that are not marked as in production are rate-limited.[^2] A load test there measures the limit, not the platform, unless you schedule it with commercetools support, which can lift the limit for the test.[^8] See [429 errors](doc:commercetools/troubleshoot/common-problems#429-too-many-requests).
