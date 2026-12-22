---
title: OneTag events and parameters
summary: Criteo OneTag's page, store and identity events, with the rules for emails, phone numbers, dates and product IDs.
status: proven
checked: 2026-12-22
sources:
  - url: https://help.criteo.com/kb/guide/en/all-criteo-onetag-events-and-parameters-vZbzbEeY86.md
    quotes:
      - "This guide outlines all the available OneTag events and parameters you can use on a website."
      - "this **does NOT mean** you should fire this tag on a product page with a \"recommended products\" section"
      - "1 if the product is in stock and 0 if the product is out of stock"
      - "The number of infant passengers"
      - "{ event: \"viewItem\", item: \"##Product Id##\" }"
      - "An event that doesn’t fall into one of the other event types. Always use the label “Other”."
      - "User clicks and redirects to an external site"
      - "Please put \"none\" for plaintext emails and \"sha256\" for sha265 hashed emails."
      - "Doesn't need to be included for plain text<br>emails"
      - "format including the country code, without the leading \"+\" sign and SHA256\\-hashed."
      - "Value is hashed before storing in our database."
      - "The result that is passed to the tag must not be sent in plain value, it needs to be encrypted (MD5 or SHA256)"
      - "This value should match<br>the category values that<br>are sent in your product<br>catalog"
  - url: https://help.criteo.com/kb/guide/en/criteo-onetag-advanced-settings-M2TiX6m90K.md
    quotes:
      - "If more than three product IDs are passed, Criteo will only take the first three supplied IDs into account."
      - "dynamically send the dates in the following format: _yyyy-MM-dd_"
      - "hash_method: \"sha256_md5\""
      - "please share either legacy formats (MD5 or SHA256MD5) alongside the new SHA256 format"
      - "In the event that you are unable to pass either an unhashed or hashed email address, please simply pass us an empty string"
      - "is **rejected** because of a leading 0 indicating that it is a national phone number"
      - "currency : \"JPY\""
      - "event: 'setIdentity'"
      - "You will need to add the **manualFlush** event to the event, and **flushEvents** to each additional website purchased from."
  - url: https://help.criteo.com/kb/guide/en/capture-online-store-intent-with-criteo-onetag-qRtjqWgKzF.md
    quotes:
      - "event: \"setStore\", store_id: \"STORE ID\""
      - "event: \"viewStore\", user_segment: 18"
      - "event: \"reserveInStore\""
      - "The 'delivery' parameter should be set to 'store'."
      - "the IDs of the result of the search in the 'store_ids' parameter"
      - "event: \"checkAvailability\", item: {id: \"PRODUCT ID\"}, zipcode: \"STORE ZIPCODE\", store_id: [\"FIRST STORE ID\""
      - "The 'checkAvailability' event should be specified in the Criteo OneTag each time a user uses the 'check availability in store' functionality on your site."
  - url: https://help.criteo.com/kb/guide/en/how-to-troubleshoot-criteo-onetag-errors-JA9r8CLYjC.md
    quotes:
      - "Product ID parameter has a max. ID length of 240 characters."
      - "Product quantity must be passed as a positive integer."
      - "must exactly match the product price"
order: 1
---

How to use these on a site is covered in [track page events and sales](doc:criteo/setup/track-events).

## Page events

| Event | Fire on | Parameters |
|---|---|---|
| `viewHome` | Home page | — |
| `viewList` | Category, search and other multi-product pages, but not product pages with a "recommended" block | `item` (array of product IDs), `category`, `keywords`, `page_number`, `filters` |
| `viewItem` | Product page | `item` (one ID), `price`, `availability` (1 or 0) |
| `addToCart` | After an item is added | `item`: array of `{id, price, quantity}` |
| `viewBasket` | Basket page | `item`: array of `{id, price, quantity}` |
| `trackTransaction` | Order confirmation | `id` (order), `item`: array of `{id, price, quantity}`, `new_customer`, `deduplication` |
| `lead` | Lead confirmation | `type`, `value` |
| `viewSearch` | Travel search results | `checkin_date`, `checkout_date`, `nbra`, `nbrc`, `nbri`, `nbrr` (adults, children, infants, rooms) |
| `viewPage` | Every page with no other event | — |

The table follows Criteo's own list. Its travel sample sends `viewItem` with a product ID straight after `viewSearch`, and marks that ID as required.[^1]

The advanced guide adds:[^2]

- `viewList` uses only the first three product IDs.
- `viewSearch` dates are `yyyy-MM-dd`.
- `viewBasket` and `trackTransaction` accept `currency`, a three-letter code in capitals, for shops that sell in several currencies.

`category` should be written as it is in your product catalog.[^1] Product IDs can be up to 240 characters, quantities must be positive whole numbers, and prices must match the feed.[^4]

## Lead types

`Signup`, `Subscribe`, `SubmitForm`, `Contact`, `StartTrial`, `Schedule`, `ClickOut` and `Other`. For anything else use `Other` itself rather than inventing a name.[^1]

## Store events

These are for retailers with physical stores:[^3]

| Event | Fire on | Parameters |
|---|---|---|
| `setStore` | Every page, once you know the visitor's favorite or recommended store | `store_id` |
| `viewStore` | Store locator and store pages | `store_id` and `zipcode`, except on a locator's main page |
| `reserveInStore` | A product reserved without payment | `item`: array of `{id, price, quantity}`, `store_id`, `zipcode` |
| `checkAvailability` | A stock check for a store | `item` (`{id}`), `store_id` (one or a list), `zipcode` |
| `trackTransaction` | A click-and-collect order | The usual fields plus `delivery: "store"`, `store_id`, `zipcode` |

Except for `setStore`, Criteo's samples add `user_segment: 18` to every one of these. For `checkAvailability`, the guide's text calls the list `store_ids` but its sample uses `store_id`; confirm the name with Criteo.[^3]

## User identifiers

Send these with every page event. Criteo's samples put them before it in the queue.

| Event | Value | Notes |
|---|---|---|
| `setAccount` | `account` | Your partner ID. Required[^1] |
| `setSiteType` | `type` | `d`, `m` or `t` for desktop, mobile, tablet[^2] |
| `setEmail` | `email`, `hash_method` | Trim and lowercase before hashing. The method is `sha256`, `md5` or `sha256_md5`[^2] |
| `setSha256HashedPhoneNumber` | `phone_number` | Country code and number, without the `+`, then SHA-256[^1] |
| `setPhoneNumber` | `phone_number` | Plain, with the `+`. A national number that starts with 0 is rejected[^2] |
| `setCustomerId` | `id` | Your CRM ID, hashed with MD5 or SHA-256, never plain[^1] |
| `setRetailerVisitorId` | `id` | A lasting ID for logged-out visitors, such as a first-party cookie value[^1] |
| `setZipcode` | `zipcode` | Shipping zip code. Criteo hashes it before storing[^1] |
| `setIdentity` | `identity` | Carries a netID, a European login ID[^2] |

Criteo marks the email as required, but accepts an empty string when you have none.[^2] While it moves from MD5 to SHA-256, it asks for two `setEmail` events, one in each format; if you can send only one, send SHA-256.[^2] For plain-text email, its guide disagrees with itself: some tables say `hash_method` is not needed, while others say to send `none`.[^1] Hashing the email yourself avoids the question.

## Queue control

| Event | Use |
|---|---|
| `manualFlush` | Hold events instead of sending them straight away |
| `flushEvents` | Send what is held |

Criteo documents them for one case: a basket page shared by several sites with different partner IDs.[^2]
