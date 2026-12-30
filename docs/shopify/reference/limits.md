---
title: Limits
summary: Limits on products, themes, staff accounts and the Admin API.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/changelog/posts/the-product-variant-limit-is-now-2048-for-all-merchants
    quotes:
      - "create products with up to 2,048 variants in Shopify, exceeding our historical variant limit of 100"
      - "October 15, 2025"
      - "may have a downgraded or broken experience when creating or viewing products with more than 100 variants"
  - url: https://shopify.dev/docs/api/usage/limits
    quotes:
      - "Once a store has 500,000 product variants, no more than 10,000 new variants can be created per day, on any API"
      - "doesn't apply to stores on the Shopify Plus plan"
      - "Input arguments that accept an array have a maximum size of 250"
      - "Pagination of arrays of objects caps at 25,000 objects"
  - url: https://www.shopify.com/pricing
    quotes:
      - "Up to 5 staff accounts"
      - "Up to 15 staff accounts"
      - "Unlimited staff accounts"
      - "Inventory locations 10 10 10 200"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/limits
    quotes:
      - "Sections per JSON template 25"
      - "Blocks per section 50"
      - "Blocks per JSON template or section group 1,250"
      - "JSON templates per theme 1,000"
      - "JSON template file 512 KB"
      - "settings_data.json 1.5 MB"
      - "Other Liquid files (sections, snippets, layouts) 256 KB"
      - "Content in a single liquid setting 50 KB"
      - "Uploaded theme package (compressed) 50 MB"
      - "Attempting to exceed a limit results in an error"
  - url: https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits
    quotes:
      - "Standard 100 points/second 2,000 points"
      - "Advanced 200 points/second 4,000 points"
      - "Shopify Plus 1,000 points/second 20,000 points"
      - "Calls from one app don't affect the rate limits of another app, even on the same store"
      - "A single query may not exceed a cost of 1,000 points, regardless of plan limits"
      - "The response includes information about the cost of the request and the state of the throttle"
      - "they don't have the max cost limits or rate limits that single queries have"
  - url: https://shopify.dev/docs/api/admin-rest/usage/rate-limits
    quotes:
      - "The REST Admin API is a legacy API as of October 1, 2024"
      - "REST Admin API rate limits are based on the combination of the app and store"
      - "Standard limit: 2 requests/second"
      - "Advanced limit: 4 requests/second"
      - "Shopify Plus limit: 20 requests/second"
      - "All requests that are made after rate limits have been exceeded are throttled and an HTTP 429 Too Many Requests error is returned"
order: 2
---

## Products

| Limit | Value |
|---|---|
| Variants per product | 2,048 on all plans. It was 100 until October 15, 2025[^1] |
| New variants per day, once a store has 500,000 | 10,000. Does not apply to Plus[^2] |
| Inventory locations | 10, or 200 on Plus[^3] |

Shopify warns that apps not yet using its current GraphQL product API can break on products with more than 100 variants.[^1] Test yours before you go past it.

## Staff accounts

Grow includes [[fact:shopify#users_grow]], Advanced [[fact:shopify#users_advanced]], and Plus has no limit.[^3] The pricing page lists none for Basic. [Plans](doc:shopify/admin/plans) covers who counts.

## Themes

Going over one of these gives an error in the theme editor, or when the theme is saved or uploaded.[^4]

| Limit | Value |
|---|---|
| Sections per JSON template | 25 |
| Blocks per section | 50 |
| Blocks per template | 1,250 |
| JSON templates | 1,000 |
| One Liquid file | 256 KB |
| One JSON template | 512 KB |
| `settings_data.json` | 1.5 MB |
| Code pasted in one Liquid setting | 50 KB |
| Uploaded theme, compressed | 50 MB |

## Admin API

Limits apply to each app on each store, so one app cannot use up another's.[^5][^6]

| Plan | GraphQL refill[^5] | GraphQL bucket[^5] | REST[^6] |
|---|---|---|---|
| Standard | 100 points a second | 2,000 points | 2 requests a second |
| Advanced | 200 | 4,000 | 4 |
| Plus | 1,000 | 20,000 | 20 |

- One GraphQL query can cost at most 1,000 points on any plan. For large exports, use bulk operations. The cost and rate limits on single queries do not apply to them.[^5]
- A list sent to the API can hold 250 items, and paging through results stops at 25,000.[^2]
- REST has been a legacy API since October 1, 2024.[^6] Build on GraphQL.

Over the limit, REST answers with `429`.[^6] GraphQL reports what is left in `extensions.cost.throttleStatus` with the response.[^5]

### Should the importer wait or split the query?

Suppose a standard store has 300 points available and the next query needs 500. At 100 points per second, the missing 200 points would take about two seconds to refill if nothing else consumes points. Check the returned throttle status before estimating the next wait.[^5]

A single 1,200-point query has a different problem. Even a full bucket cannot make it fit the 1,000-point query limit. Request fewer fields or smaller pages, or consider a bulk operation for an export.[^5]
