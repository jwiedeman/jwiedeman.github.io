---
title: OneTag events and parameters
summary: Every Criteo OneTag event, the user-identity events that go with it, and the rules for emails, phone numbers and product IDs.
status: reviewed
checked: 2026-12-16
sources:
  - https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
  - https://help.criteo.com/kb/guide/en/criteo-onetag-advanced-settings-M2TiX6m90K.md
  - https://help.criteo.com/kb/guide/en/overview-of-conversion-events-CdSmb32hgX.md
  - https://github.com/criteo/gtm-criteo-onetag
order: 1
---

## Page events

| Event | Fire on | Parameters |
|---|---|---|
| `viewHome` | Home page | — |
| `viewList` | Category, search and other multi-product pages (not product pages with "recommended" blocks) | `item` (array of product IDs, usually the first three), `category`, `keywords`, `page_number`, `filters` |
| `viewItem` | Product page | `item` (one ID), `price`, `availability` |
| `addToCart` | After an add-to-cart action | `item`: array of `{id, price, quantity}` |
| `viewBasket` | Basket page | `item`: array of `{id, price, quantity}`; `currency` |
| `trackTransaction` | Order confirmation | `id` (order), `item`: array of `{id, price, quantity}`; `currency`, `new_customer`, `deduplication` |
| `lead` | Lead confirmation | `type`, `value` |
| `viewSearch` | Travel search results | `checkin_date`, `checkout_date`, `nbra`, `nbrc`, `nbri`, `nbrr` (adults, children, infants, rooms) |
| `viewPage` | Every page with no other event | — |
| `viewStore`, `setStore`, `reserveInStore`, `checkAvailability` | Store locator and click-and-collect pages | `store_id`, `zipcode` |

Lead `type` values: `Signup`, `Subscribe`, `SubmitForm`, `Contact`, `StartTrial`, `Schedule`, `ClickOut`, `Other`. Use `Other` itself rather than inventing new names.

## Events sent with every page event

| Event | Value | Notes |
|---|---|---|
| `setAccount` | `account`: partner ID | Required |
| `setSiteType` | `type`: `d`, `m` or `t` | Desktop, mobile, tablet |
| `setEmail` | `email`, `hash_method` | Lowercase and trimmed before hashing. `hash_method` is `sha256`, `md5` or omitted for plain text |
| `setSha256HashedPhoneNumber` | `phone_number` | E.164 without the `+`, then SHA-256 |
| `setPhoneNumber` | `phone_number` | Plain E.164 with the `+`, such as `+33140402290` |
| `setCustomerId` | `id` | Your CRM ID, hashed with MD5 or SHA-256, never plain |
| `setRetailerVisitorId` | `id` | A first-party cookie ID for logged-out visitors |
| `setZipcode` | `zipcode` | Shipping zip code |

Criteo accepts plain-text email only where your local law allows it. During its move from MD5 to SHA-256, Criteo asks for both a SHA-256 and a legacy MD5 or SHA-256-of-MD5 email where you can; if you can send only one, send SHA-256.

## Queue control

| Event | Use |
|---|---|
| `manualFlush` | Hold events instead of sending them straight away |
| `flushEvents` | Send what is held. Used when one page reports to several partner IDs |

## Product IDs

IDs in tags must match the catalog's `id` column exactly. Criteo reports the share that match as tag and feed quality; it recommends keeping it above 80% and says performance suffers below 60%.
