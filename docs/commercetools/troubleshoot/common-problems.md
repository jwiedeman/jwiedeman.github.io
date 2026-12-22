---
title: Common problems
summary: API errors, missing products, failed carts and stopped trials on commercetools, with the cause and fix for each.
status: proven
checked: 2026-12-22
sources:
  - url: https://docs.commercetools.com/api/errors
    quotes:
      - 'This error occurs when your API Client does not have the OAuth scope required for the endpoint.'
      - 'Requests to the Change History API have their own rate limits independent of the production status of the Project.'
      - 'Typically, the request attempts to modify a resource that is out of date'
      - 'The REST APIs reject requests to non-production Projects with HTTP status code 429 when the API Client sends too many requests in a short time.'
      - 'Since the response has no Retry-After header, wait for the number of seconds in RateLimit-Reset before you retry the request.'
      - 'Returned when the Product Variant does not have a Price according to the Product priceMode value for a selected currency, country, Customer Group, or Channel.'
      - 'Returned when the Tax Category of at least one of the lineItems, customLineItems, or shippingInfo in the Cart is missing the TaxRate matching country and state given in the shippingAddress of that Cart.'
      - 'Returned when the Price or Tax Rate of some Line Items or Shipping Rate of some Shipping Methods changed since they were last added to the Cart.'
      - 'Returned when the API Extension does not respond within the time limit, or could not be reached.'
  - url: https://docs.commercetools.com/api/projects/api-clients
    quotes:
      - 'Scopes cannot be changed after an API Client is created.'
      - 'The secret is visible only in the response when creating the API Client.'
  - url: https://docs.commercetools.com/api/error-handling
    quotes:
      - 'check the newest state of the resource and retry only if the resource update is still required'
      - 'It automatically retries requests that return a 409 status code using an exponential backoff strategy.'
      - 'The Java SDK as well as the TypeScript SDK provide built-in handling for this scenario through the ConcurrentModificationMiddleware.'
  - url: https://docs.commercetools.com/merchant-center/organizations-teams-projects
    quotes:
      - 'If a Project is not activated at the end of the 60-day trial, it is marked with a Trial expired flag.'
      - 'you can neither obtain API tokens for the Project nor make API calls'
      - 'To activate a Project, contact the commercetools support team'
      - 'By default, this flag is deactivated for all Projects that are created.'
      - 'To mark a Project as in production, contact the commercetools support team'
  - url: https://docs.commercetools.com/api/storefront-search-apis-overview
    quotes:
      - 'The Product Search API is not active for the Project by default.'
      - 'The Product Search API is automatically deactivated for a Project if there have been no calls to the Search Products endpoint for 30 consecutive days.'
      - 'On average, an incremental index update is performed within a few minutes.'
      - 'Once deactivated, the Product Search API rejects all search requests with an ObjectNotFound error.'
  - url: https://docs.commercetools.com/api/storefront-search-overview
    quotes:
      - 'Only published Products are indexed.'
      - 'Search doesn''t update the index when a Price reaches the start or the end of its validity period.'
  - url: https://docs.commercetools.com/api/projects/product-projection-search
    quotes:
      - 'Product Projection Search is deprecated. For Projects created after 31 August 2026, this feature cannot be activated.'
  - url: https://docs.commercetools.com/api/carts-orders-overview
    quotes:
      - 'By default, a Cart is deleted 90 days after its last change.'
      - 'A business can change this period in the Project settings and for individual Carts.'
      - 'Changing the setting in the Project doesn''t change existing Carts.'
      - 'Carts that were created from a Quote or a Recurring Order aren''t deleted automatically.'
      - 'when no Tax Rate covers the state of the shipping address, a country-only Tax Rate is used instead'
      - 'It also doesn''t apply when only one of them has a state, or when both have a state and the states differ.'
  - url: https://docs.commercetools.com/api/projects/api-extensions
    quotes:
      - 'The header contains one entry per failing API Extension, identified by its key if set, and by its id otherwise.'
      - 'the API HTTP response includes the ct-upstream-status-code header that indicates the HTTP status code returned by an API Extension that caused the error response'
  - url: https://docs.commercetools.com/api/projects/carts
    quotes:
      - 'To ensure the Cart is up-to-date with current values (such as Prices and Discounts), use the Recalculate update action.'
order: 1
---

Start with the `code` in the API's error response. It names the cause more exactly than the HTTP status. For missing analytics data see [Events not firing](doc:commercetools/troubleshoot/events-not-firing), and for speed see [Slow pages](doc:commercetools/troubleshoot/slow-loading).

## 403 insufficient_scope

The API Client lacks a scope that the endpoint needs.[^1] Scopes cannot be added later, and the secret cannot be shown again.[^2] Create a new client in **[[fact:commercetools#developer_settings_path]]** with the right scopes, deploy it, then delete the old one.

## 409 ConcurrentModification

Something else changed the cart or order after you read it, so your version number is out of date.[^1] Two quick clicks on "add to cart" are enough. Read the resource again and repeat the change only if it is still needed. The TypeScript and Java SDKs have a middleware that retries for you, but it does not judge whether the change still makes sense.[^3]

## 429 Too Many Requests

The REST APIs limit only Projects that are not in production. The Change History API has its own limits for every Project. Wait for the number of seconds in the `RateLimit-Reset` header, then try again.[^1]

If this happens on a live shop, the Project was probably never marked as in production. That flag is off by default, and only commercetools support can set it.[^4] Ask for it before launch.

## Every request fails after two months

A trial lasts 60 days. If the Project was not activated, the data is still visible in the Merchant Center, but no tokens are issued and no API calls work. Support has to activate the Project.[^4]

## A product does not appear in search

- **It was just published.** The search index takes a few minutes on average to catch up.[^5] Fetch the product directly to confirm that it is live.
- **It is not published.** Only published products are indexed.[^6]
- **All searches fail with `ObjectNotFound`.** Product Search is off in a new Project, and it switches itself off after 30 days without a search. That catches test Projects and shops before launch. Switch it on and wait for the index.[^5]
- **The price in search is old.** The index does not update when a price with a start or end date begins or expires. Take the displayed price from the product itself. commercetools asks shops that rely on dated prices to contact support.[^6]

Code that calls Product Projection Search uses a deprecated API. It cannot be activated on Projects created after 31 August 2026, so older sample code fails there. Use Product Search.[^7]

## Items cannot be added, or the order fails

| Error code | Cause [^1] | Fix |
|---|---|---|
| `MatchingPriceNotFound` | The variant has no price for the cart's currency, country, customer group or channel | Add that price, or do not offer the item in that market |
| `MissingTaxRateForCountry` | The tax category has no rate for the shipping country and state | Add the rate |
| `PriceChanged` | A price, tax rate or shipping rate changed after the item was added | Send the `recalculate` update action, show the new total and ask the shopper to confirm [^10] |
| `ExtensionNoResponse` | Your own API Extension was too slow or could not be reached | Check the extension |

The tax error often comes from the state field. A rate for a country without a state does not match an address that has one, unless the Project's country tax rate fallback is switched on.[^8]

When an extension answers with an error, the `ct-upstream-status-code` response header names the extension and the status it returned.[^9]

## Old carts disappear

A cart is deleted 90 days after its last change by default. You can change the period in the Project settings, but only new carts follow it. Existing carts have to be changed one by one. Carts made from a quote or a recurring order are not deleted automatically.[^8] If you report on abandoned carts, copy the data out before then.
