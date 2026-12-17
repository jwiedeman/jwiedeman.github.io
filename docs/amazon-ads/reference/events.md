---
title: Events, conversion types and attributes
summary: The twelve conversion types an Amazon Ad Tag or Events API event can map to, the attributes each should carry, and the naming limits that make Amazon reject an event.
status: reviewed
checked: 2026-12-16
sources:
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag
  - https://advertising.amazon.com/API/docs/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/events-and-attributes
  - https://advertising.amazon.com/API/docs/en-us/guides/events/events
order: 1
---

## Conversion types

Every measured event maps to one of these. The type is what reports and bidding understand; your event name is only a label.

| Type | Recommended attributes |
|---|---|
| `ADD_TO_SHOPPING_CART` | `value`, `currency`, `productId`, `quantity` |
| `APPLICATION` | Your choice |
| `CHECKOUT` | `value`, `currency`, `itemCount` |
| `CONTACT` | Your choice |
| `LEAD` | `lead_type`, `form_name` |
| `MOBILE_APP_FIRST_START` | Your choice |
| `OFF_AMAZON_PURCHASES` | `value`, `currency`, `unitsSold`, `orderId`, `productId` |
| `OTHER` | Your choice. For actions that fit nothing else |
| `PAGE_VIEW` | `page_title`, `page_url`, `page_category` |
| `SEARCH` | `search_term`, `results_count` |
| `SIGN_UP` | Your choice |
| `SUBSCRIBE` | Your choice |

No attribute is required. Leaving out the recommended ones lowers the dataset's Data Quality Score and limits optimization. Note that Amazon's attribute table for the tag itself uses `currencyCode`, not `currency`; send `currencyCode` from the tag.

## Standard attributes

The tag accepts 13 named attributes. They are available in reporting and in Amazon Marketing Cloud.

| Attribute | Type | Rules |
|---|---|---|
| `value` | number | 0 to 9,999,999,999,999, two decimals. Money for purchases; your own scale otherwise. Defaults to 0 for purchases and 1 for other types |
| `currencyCode` | string | ISO 4217. Purchases only; otherwise the definition's currency is used |
| `unitsSold` | integer | 1 or more. Purchases only; defaults to 1 |
| `brand`, `category`, `productId` | string | 1 to 256 characters |
| `attr1` to `attr10` | string | Free slots. Fix one meaning per slot across all pages and record it somewhere, because Amazon does not |

Two more keys are not attributes but are read by Amazon: `clientDedupeId` for [deduplication](doc:amazon-ads/setup/deduplication) and `match_id` for Match ID.

## Limits

| Limit | Value |
|---|---|
| Event name, attribute key, attribute value | 256 characters |
| Characters not allowed | `! @ # $ % ^ & * \| + = ( ) { } [ ] < > ? \ / ~ ;` |
| Event names per tag | [[fact:amazon-ads#tag_event_limit]] |
| Distinct values per attribute key | 10,000 (counted from 3 November 2025) |
| Events shown on the tag's events tab | 300, most recent first |

Underscores are allowed, and hyphens are not on the list, which is why `Off-AmazonPurchases` is valid.

## Events API differences

The [Events API](doc:amazon-ads/setup/server-side) uses the same twelve types but names the fields differently: the type goes in `eventDescription.conversionType`, and extra attributes go in a `customData` list of name, type and value. Named custom attributes beyond `brand`, `category` and `productId` reach only Amazon Marketing Cloud; for use in campaigns, name them `attr1` to `attr10`.
