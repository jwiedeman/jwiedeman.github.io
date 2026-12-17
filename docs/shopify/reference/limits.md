---
title: Limits
summary: Limits on products, themes, APIs, users and tracking.
status: reviewed
checked: 2026-12-16
sources:
  - https://shopify.dev/docs/storefronts/themes/architecture/limits
  - https://shopify.dev/docs/api/usage/limits
  - https://shopify.dev/docs/apps/build/apis/graphql-admin/rate-limits
  - https://shopify.dev/docs/api/admin-rest/usage/rate-limits
  - https://shopify.dev/changelog/posts/the-product-variant-limit-is-now-2048-for-all-merchants
  - https://help.shopify.com/en/manual/your-account/users/users-plan-requirements
  - https://www.shopify.com/pricing
order: 2
---

## Products

| Limit | Value |
|---|---|
| Variants per product | 2,048 on all plans. It was 100 until October 15, 2025 |
| New variants per day, once a store has 500,000 | 10,000. Does not apply to Plus |
| Inventory locations | 10, or 200 on Plus |

Apps that still use the old REST product API can fail on products with more than 100 variants. Test yours before you go past it.

## Users

| Plan | Users besides the owner |
|---|---|
| Basic | [[fact:shopify#users_basic]] |
| Grow | [[fact:shopify#users_grow]] |
| Advanced | [[fact:shopify#users_advanced]] |
| Plus | [[fact:shopify#users_plus]] |

Collaborators and POS-only staff are not counted.

## Themes

| Limit | Value |
|---|---|
| Sections per template | 25 |
| Blocks per section | 50 |
| Blocks per template | 1,250 |
| JSON templates | 1,000 |
| One Liquid file | 256 KB |
| One JSON template | 512 KB |
| `settings_data.json` | 1.5 MB |
| Custom code pasted in one Liquid setting | 50 KB |
| Uploaded theme, compressed | 50 MB |

## Admin API

Limits apply to each app on each store, so one app cannot use up another's.

| Plan | GraphQL refill | GraphQL bucket | REST |
|---|---|---|---|
| Basic, Grow | 100 points a second | 2,000 points | 2 requests a second |
| Advanced | 200 | 4,000 | 4 |
| Plus | 1,000 | 20,000 | 20 |

- One GraphQL query can cost at most 1,000 points on any plan.
- A list sent to the API can hold 250 items.
- Paging through results stops at 25,000.
- REST has been a legacy API since October 1, 2024. Build on GraphQL.

Over the limit, REST answers with `429`. GraphQL reports how much is left in `extensions.cost.throttleStatus` with every response.

## Tracking

| Limit | Detail |
|---|---|
| Your own JavaScript in checkout | Not possible on any plan |
| Extra fields on standard events | Not possible. Publish a custom event |
| Pixels tested at once | 1 |
| App pixel activity log | 180 days |
