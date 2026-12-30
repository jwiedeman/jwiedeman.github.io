---
title: Events, conversion types and attributes
summary: The twelve conversion types an Amazon Ad Tag or Events API event can map to, the attributes each should carry, and the naming limits that make Amazon reject an event.
status: proven
checked: 2026-12-30
sources:
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/set-up-the-tag.md
    quotes:
      - "There are 12 conversion types. No attribute is required for any of them; each has recommended attributes."
      - "| OFF_AMAZON_PURCHASES | value (float), currency (string), unitsSold (int), orderId, productId |"
      - "| LEAD | lead_type, form_name |"
      - "OTHER covers customer actions that do not fit any of the other types."
      - "Missing recommended attributes lowers your Data Quality Score and limits the optimization options available to your campaigns."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/events-and-attributes.md
    quotes:
      - "you can send up to 13 optional attributes along with your events via AAT"
      - "Event names, attribute keys and attribute values must all be 256 characters or fewer"
      - "Underscores are allowed."
      - "| 10,000 unique values per attribute key | Attribute values. In effect from 3 November 2025."
      - "| 100 events in total | The tag as a whole |"
      - "Must be a valid ISO-4217 currency code"
      - "a default of 0 (for OFF_AMAZON_PURCHASES) or 1 (for other types) will be applied"
      - "Must be a multiple of 0.01"
      - "The slot name carries no meaning to Amazon Ads"
      - "If not provided, the currencyCode setting on the conversion definition will be used."
      - "Numeric values that need arithmetic belong in value or unitsSold, not in an attr slot."
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/amazon-ad-tag/validate-and-share.md
    quotes:
      - "Up to 300 events shown, sorted by last activity"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/data-sources/events-api.md
    quotes:
      - "Named custom-attributes are currently only available to be reported on through Amazon Marketing Cloud (AMC)."
      - "please continue to use 'attr1' to 'attr10' as the name for the custom attribute"
      - "To use names of your own beyond AMC, or to send more than 13 custom attributes in an event, your account must be allowlisted."
      - "Allowlisted accounts can send up to 50 custom attributes in an event."
      - "Name of the custom attribute. Only letters, numbers and the underscore character are allowed."
      - "are also available in Amazon DSP reporting"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/knowledge-hub/hands-on-workshops/events-api-workshop/08-api-reference.md
    quotes:
      - "always a JSON string, including for INTEGER"
  - url: https://d3a0d0y2hgofx6.cloudfront.net/en-us/guides/ads-data-manager/faq.md
    quotes:
      - "Six standard attribute field names are recognised"
      - "attr1 through attr10 carry anything the standard names do not cover"
order: 1
---

## Conversion types

Every measured event maps to one of these twelve types.[^1] Reports and bidding understand the type. Your event name is only a label.

| Type | Recommended attributes[^1] |
|---|---|
| `ADD_TO_SHOPPING_CART` | `value`, `currency`, `productId`, `quantity` |
| `APPLICATION` | Varies |
| `CHECKOUT` | `value`, `currency`, `itemCount` |
| `CONTACT` | Varies |
| `LEAD` | `lead_type`, `form_name` |
| `MOBILE_APP_FIRST_START` | Varies |
| `OFF_AMAZON_PURCHASES` | `value`, `currency`, `unitsSold`, `orderId`, `productId` |
| `OTHER` | For actions that fit nothing else |
| `PAGE_VIEW` | `page_title`, `page_url`, `page_category` |
| `SEARCH` | `search_term`, `results_count` |
| `SIGN_UP` | Varies |
| `SUBSCRIBE` | Varies |

None is required, but leaving them out lowers the dataset's Data Quality Score and limits campaign optimization.[^1]

Do not copy those names into tag code unchecked. The tag recognizes only the standard names in the next table and `attr1` to `attr10`.[^6] So send `currencyCode`, not `currency`, and put things like `quantity`, `orderId` or `search_term` in an `attr` slot.

## Standard attributes

The tag accepts these, and they can be reported on in Amazon Marketing Cloud.[^2]

| Attribute | Type | Rules[^2] |
|---|---|---|
| `value` | number | 0 or more, two decimals. Money for purchases, your own scale otherwise. If missing: 0 for purchases, 1 for other types |
| `currencyCode` | string | ISO 4217, purchases only. If missing, the conversion definition's currency is used |
| `unitsSold` | integer | Purchases only. If missing, 1 |
| `brand`, `category`, `productId` | string | 1 to 256 characters |
| `attr1` to `attr10` | string | Ten free slots with no meaning to Amazon |

A purchase sent without `value` therefore counts as a sale worth nothing.

Give each `attr` slot one meaning on every page and write it down, because nothing in Amazon records it. Numbers you want to add up belong in `value` or `unitsSold`.[^2]

Two more keys do something else: `clientDedupeId` for [deduplication](doc:amazon-ads/setup/deduplication) and `match_id` for [Match ID](doc:amazon-ads/setup/track-events#match-id).

## Limits

| Limit | Value |
|---|---|
| Event name, attribute key, attribute value | 256 characters[^2] |
| Characters not allowed | `! @ # $ % ^ & * \| + = ( ) { } [ ] < > ? \ / ~ ;`[^2] |
| Events per tag | [[fact:amazon-ads#tag_event_limit]][^2] |
| Different values per attribute key | 10,000, counted from 3 November 2025[^2] |
| Events listed on the tag's events tab | 300, latest first[^3] |

The forbidden characters rule out page addresses as attribute values, since `/` and `?` are on the list. Send a page name instead. The 10,000 limit rules out order numbers and timestamps.

## Events API differences

The [Events API](doc:amazon-ads/setup/server-side) has the same twelve types and names the fields differently. The type goes in `eventDescription.conversionType`, and extra attributes go in a `customData` list of name, type and value. Every value is a JSON string, even for an integer.[^5]

You can name custom attributes yourself there, with letters, numbers and underscores, but unless Amazon has allowlisted your account, those names reach only Amazon Marketing Cloud. For use in campaigns, call them `attr1` to `attr10`. `brand`, `category` and `productId` also reach the standard display, video and audio reports. Sending more than 13, up to 50, needs the same allowlisting.[^4]
