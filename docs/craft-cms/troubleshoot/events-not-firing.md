---
title: Events not firing
summary: "Find out whether Craft left the tag out of the page, printed the wrong values from a cache, or lost the event to a form redirect."
status: proven
checked: 2026-12-22
sources:
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/web/twig/nodevisitors/EventTagAdder.php
    quotes:
      - "EventTagAdder adds missing head(), beginBody(), and endBody() event tags to templates as they’re being compiled."
      - "Ignore if we're not rendering a page template"
      - "stripos($data, '</head>')"
  - url: https://craftcms.com/docs/5.x/reference/twig/tags.html
    quotes:
      - "If a duplicate URL or JavaScript block is registered, Craft will only output it once."
      - "Blocks are registered with a key derived from the md5 hash of its contents"
      - "By default, cached output will be kept by URL without regard for the query string."
      - "The {% cache %} tag captures code and styles registered with {% js %}, {% script %} and {% css %} tags."
  - url: https://craftcms.com/knowledge-base/cloud-static-caching
    quotes:
      - "Common tracking params (like gclid"
      - "they will always be available to client-side scripts, and forwarded to your application for uncached requests"
      - "Reading the currentUser variable does not implicitly start a session, and may result in the logged-out state of a page being cached."
      - "A HIT value in the cf-cache-status header indicates that we were able to serve a statically-cached version of the page"
  - url: https://craftcms.com/docs/commerce/5.x/development/checkout.html
    quotes:
      - "after checkout, the cart is removed from the user’s session, so we need to be able to look up the completed order"
  - url: https://craftcms.com/docs/commerce/5.x/system/orders-carts.html
    quotes:
      - "It exists even before the cart is saved in the database, and remains the same for the entire life of the order."
      - "{% set myOrderQuery = craft.orders()"
      - "->isCompleted()"
  - url: https://craftcms.com/docs/commerce/5.x/development/cart.html
    quotes:
      - "Cart contents are typically updated via HTML forms, but Commerce also supports JSON payloads over Ajax"
      - "commerce/cart/update-cart"
  - url: https://craftcms.com/docs/5.x/development/forms.html
    quotes:
      - "Successful POST requests will often culminate in a flash being set (under the notice key) and a 300-level redirection."
  - url: https://github.com/craftcms/cms/blob/5.12.7/src/web/Application.php
    quotes:
      - "if ($isCpRequest) { $headers->add('Content-Security-Policy', \"frame-ancestors 'self'\");"
  - url: https://craftcms.com/docs/5.x/development/twig.html
    quotes:
      - "print statements will automatically HTML-encode the content before actually outputting it (called auto-escaping)"
      - "When you explicitly mark the content as safe using a raw (opens new window) filter."
order: 2
---

View the source of the live page and search for the tag. That one check tells you which half of this page to read. For faults that are not particular to Craft, such as ad blockers and consent, see [events not firing](doc:concepts/tracking/events-not-firing).

## The tag is not in the page source

- **The environment check does not match.** Many templates print tags only when `CRAFT_ENVIRONMENT` equals one exact word. Compare the word in the template with the one in the live `.env` file. A site that says `live` fails a test for `production`.
- **You are looking at a preview.** A well-built layout [leaves tags out of previews](doc:craft-cms/setup/add-scripts). Test the public address.
- **The page uses another layout.** Landing pages, error pages and checkout often extend their own.
- **The page is an old copy.** Clear the full-page cache or CDN after changing the layout.
- **The page has no closing tags to hook on to.** Code added with `{% js %}` or `{% html %}` appears where Craft finds `</head>` or `</body>` in a full page template. A fragment fetched by JavaScript is often not a full page, and code registered there is lost if nothing prints it.[^1] Put the tag in the parent page, or write a plain `<script>` in the fragment and have your own code run it.

## The tag is there but an event is missing

**Two identical blocks become one.** If the same `{% js %}` block is registered twice on a page, Craft prints it once.[^2] That is helpful for libraries and wrong for events. Two product cards that push exactly the same text count as one. Include something unique, such as the entry ID.

**A quotation mark broke the script.** Twig HTML-encodes printed values unless they pass through `raw`.[^9] With `raw`, a title with an apostrophe ends a hand-written JavaScript string early, and only on the pages that have one. Without it, the script runs but the tag receives `&#039;` in place of the apostrophe. Print values with [`json_encode`](doc:craft-cms/setup/add-scripts#page-details-for-a-data-layer), which avoids both.

**A security policy blocks it.** The browser console says so. Craft sets such a header only on the control panel,[^8] so look at the server, the CDN and the plugins.

## The values are wrong or belong to someone else

The `{% cache %}` tag stores one copy for each URL, ignores the query string, and keeps the scripts registered inside it.[^2] If a data layer inside the block prints a campaign parameter or the visitor's sign-in state, everyone gets the first visitor's values until the cache clears. Move it outside the block.

Full-page caches do the same to the whole page. On Craft Cloud, reading `currentUser` alone does not stop a page from being cached, so a signed-in visitor can be reported as a guest. Cloud also ignores common tracking parameters such as `gclid` when it looks for a stored copy. Scripts in the browser still see them, but a template that reads `gclid` on the server may not run at all.[^3] Read campaign parameters in the browser.

To see whether a page came from Cloud's cache, look for `cf-cache-status: HIT` in the response headers.[^3]

## Craft Commerce purchases

**No purchase event.** Checkout removes the cart from the session, so a confirmation template that reads `craft.commerce.carts.cart` finds an empty one. Look up the completed order by the number in the address.[^4]

```twig
{% set number = craft.app.request.getQueryParam('number') %}
{% set order = number ? craft.orders().number(number).isCompleted().one() : null %}
{% if order %}
  {# print the purchase event here #}
{% endif %}
```

This assumes the address ends in `?number=…`. If yours carries the number in the path, use the variable that the route defines. The number exists while the order is still a cart, which is why `isCompleted()` matters.[^5] We have not run this against a live store.

**Too many purchase events.** The confirmation address keeps working, so a reload or a click in the receipt email prints the event again. Send the order number as the transaction ID, and [remove duplicates](doc:concepts/tracking/duplicate-events) by it.

**Add to cart is unreliable.** The usual cart form is an ordinary HTML form,[^6] and a successful submission ends in a redirect.[^7] The browser may leave before a tag that listens for the click has finished. Send the form by Ajax and push the event after a successful reply, which also stops you from counting rejected items.
