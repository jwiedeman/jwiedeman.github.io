---
title: Add scripts and tags
summary: "On an Instant Site, use the code fields in the admin; on your own site, add scripts to that site."
status: reviewed
checked: 2026-12-16
sources:
  - https://support.ecwid.com/hc/en-us/articles/8359349900828-Adding-custom-code-to-Instant-Site
  - https://support.ecwid.com/hc/en-us/articles/8922278664860-Adding-Google-Tag-Manager-to-your-Ecwid-site-and-store
  - https://docs.ecwid.com/storefronts/track-storefront-events/page-is-loaded-events
order: 1
---

Ecwid can be an Instant Site that it hosts, or a store embedded in a site you run. Code goes in a different place for each.

## Instant Site

Custom code needs the Venture, Business or Unlimited plan. All three places are reached from **Website** in the Ecwid admin:

| Where it runs | How to add it |
|---|---|
| Head, every page | **SEO settings** > **Header meta tags and site verification** > **Add Code** |
| End of the body, every page | **Advanced website settings** > **Custom JavaScript code** > **Add Code**. Limit: 4,000 characters per entry |
| One page | **Edit Site** > choose the page > **Add Section** > **Advanced Solutions** > **Embed & Custom Code**, then **Publish** |

```html
<script async src="https://example.com/tag.js"></script>
```

Sections with custom code are not available on the legacy version of Instant Site.

## Store embedded in your own site

Add the script to the host site with that platform's own method. The store normally runs in the same page, so the script can see it. The exception is a store embedded through an iframe: scripts on the host page cannot see inside, and scripts inside cannot see the host page.

## Views change without a page load

Moving between products, cart and checkout does not reload the page, so a script that acts only on page load runs once. Ask the store to tell you:

```html
<script>
  Ecwid.OnAPILoaded.add(function () {
    Ecwid.OnPageLoaded.add(function (page) {
      console.log(page.type); // CATEGORY, PRODUCT, CART, CHECKOUT_DELIVERY, ORDER_CONFIRMATION ...
    });
  });
</script>
```

Place this after the store's own script, or `Ecwid` will not exist yet. There is no page type called `CHECKOUT`; each checkout step has its own.

## Check that it is live

Refresh the public page and look for the request in the browser's network panel. Then open a product and the cart, to confirm that the script notices both.
