---
title: "The data layer"
group: "Start here"
order: 2
terms: ["data layer"]
summary: "A place on the page where your site publishes facts for tags to read. How the common formats differ, and how to design one that outlives a tool."
status: proven
checked: 2026-12-22
sources:
  - url: https://developers.google.com/tag-platform/tag-manager/datalayer
    quotes:
      - "rather than by parsing variables, transaction information, page categories, and other signals scattered throughout your page"
      - "Each variable declared within the data layer object will persist only as long as the visitor remains on the current page."
      - "you should use a consistent naming convention"
      - "on a first-in, first-out basis"
      - "If the message is an event, any tags with trigger conditions that have been met will fire"
      - "Google Tag Manager uses the event key within the data layer to trigger tags"
  - url: https://github.com/google/data-layer-helper/blob/master/README.md
    quotes:
      - "Array | Array | Recursively merge"
      - "Plain Object | Plain Object | Recursively merge"
      - "Other | Other | Overwrite existing value"
  - url: https://github.com/adobe/adobe-client-data-layer/wiki
    quotes:
      - "it will overwrite the data of the inner array"
      - "Register data that is to be merged into the data layer state."
      - "event and eventInfo are neither persisted in the data layer array nor in its state"
  - url: https://docs.tealium.com/platforms/javascript/universal-data-object/
    quotes:
      - "UDO variables set after loading utag.js are ignored."
      - "The properties in this object use plain, vendor neutral names that are tailored to your business."
  - url: https://docs.tealium.com/platforms/javascript/track/
    quotes:
      - "The utag.link() function tracks events such as non-page views, page interactions, and other dynamic page events."
  - url: https://developer.matomo.org/guides/tagmanager/datalayer
    quotes:
      - "Simply specify a property named event as part of the parameters"
      - "Ensure the casing for the variable is correct as the data layer is case-sensitive."
  - url: https://www.w3.org/2013/12/ceddl-201312.pdf
    quotes:
      - "It is not a W3C Standard nor is it on the W3C Standards Track."
      - "The root JavaScript Object (JSO) MUST be digitalData"
  - url: https://www.w3.org/community/custexpdata/
    quotes:
      - "This group was closed on 2023-04-07"
  - url: https://shopify.dev/docs/api/web-pixels-api
    quotes:
      - "gives you access to a set of controlled APIs for accessing browser APIs and subscribing to customer events"
  - url: https://raw.githubusercontent.com/matomo-org/tag-manager/5.x-dev/javascripts/tagmanager.js
    quotes:
      - "this.set = function (key, value) { this.values[key] = value; };"
---

A data layer is a JavaScript object in which your site publishes facts about the page and what the visitor does: page type, product, price, order number. Tags read those facts from one agreed place instead of picking them out of the page's text and markup.[^1]

The gain is that two teams stop breaking each other's work. A tag that reads the price from `.product-price` fails when a designer renames the class. A tag that reads `price` from the data layer does not notice the redesign. The cost is developer time and a document that somebody keeps current. A brochure site with one analytics tool does not need one.

## The formats behave differently

There is no common standard, so code written for one does not carry over to another.

| | Global name | A later push with the same key | How it signals an event |
|---|---|---|---|
| Google Tag Manager, Google tag | `dataLayer`, an array | Plain values are replaced. Google's open-source helper library merges objects and arrays[^2] | An `event` key[^1] |
| Adobe Client Data Layer | `adobeDataLayer`, an array | Objects are merged, arrays are replaced[^3] | An `event` key, not kept in the state[^3] |
| Tealium | `utag_data`, an object | Values set after `utag.js` has loaded are ignored[^4] | A separate call, `utag.link()`[^5] |
| Matomo Tag Manager | `_mtm`, an array | The new value replaces the old one, objects and arrays included. We read this in Matomo's source code; its guide does not say[^10] | An `event` key[^6] |

The array rule matters most. Push a cart of three items and then a cart of one, and Adobe's layer holds one. Merged by Google's rules, it still holds the second and third, which is why Google ecommerce code [clears the object first](doc:google-tag-manager/setup/data-layer).

Older sites may have a `digitalData` object. It follows a 2013 specification from a W3C community group[^7] that closed in 2023.[^8] Its own text says it is not a W3C standard.[^7] It still works if your tags read it, but expect no updates.

## Design it for the business, not the tool

- **Use your own vocabulary.** `order_total` still makes sense after you change analytics vendors; `eVar12` does not. Tealium gives the same advice.[^4] The tag manager translates your names into each vendor's. If Google Analytics is the only reader, its ecommerce names save that step.
- **Use one name for one thing everywhere.** If the category is `pageCategory` on the signup page, it must be that on the checkout page.[^1] In Matomo, as elsewhere in JavaScript, names are case-sensitive.[^6]
- **Send values, not display text.** A number for the price and a separate currency code, never `"$1,299.00"`.
- **Put an event's data in the event's own push.** Google Tag Manager processes the queue in order,[^1] so data that arrives in the next push is too late.
- **Repeat what every page needs.** Nothing survives a page load.[^1]
- **Report results, not clicks.** Push `signup` when the server accepts the form, not when someone presses the button.
- **Leave out what tags must not have.** Every script on the page can read it, so a customer's email address there is available to all your vendors. See [personal data in analytics](doc:concepts/consent-and-privacy/pii-exposure).

## Write it down

Keep a table that developers and analysts both use, and change it before the code changes:

| Key | Type | Example | Present on | Filled by |
|---|---|---|---|---|
| `page_type` | string | `product` | Every page, before tags load | Page template |
| `order_id` | string | `T-10045` | `purchase` event | Server, once per order |
| `order_total` | number | `109.97` | `purchase` event | Server |
| `currency` | string | `USD` | `purchase` event | Server |

Fill values from the server or your application's own data. Reading them back out of the finished page brings back the fragility you were paying to remove.

## Set it up

Follow the platform's own page: [Google Tag Manager](doc:google-tag-manager/setup/data-layer), [Adobe Analytics](doc:adobe-analytics/setup/data-layer) or [Matomo](doc:matomo/setup/data-layer). Check what your site builder provides before writing any code, because some use another mechanism: [Shopify](doc:shopify/setup/data-layer) has customer events that its pixels subscribe to.[^9] When a value is missing or stale, go to [data layer problems](doc:concepts/tracking/data-layer-issues).
