---
title: Add scripts and tags
summary: "On an Instant Site, use the code fields in the admin; on your own site, add scripts to that site and listen to the store through its JavaScript API."
status: proven
checked: 2026-12-22
sources:
  - url: https://retail-support.lightspeedhq.com/hc/en-us/articles/41689480936091-Adding-custom-code-to-your-eCom-E-Series-site
    quotes:
      - "scroll down to the SEO settings section and click Add Code under Header meta tags and site verification"
      - "scroll down to the Advanced website settings section and click Add Code under Custom JavaScript code"
      - "enter your code (4000 characters max)"
      - "You can add as many codes to the body section as needed."
      - "the content will appear at the bottom of the <body> section of the site"
      - "In the Embed & Custom Code block, click Add Custom Code Section."
      - "click the Publish button in the top right corner of the editor"
      - "implementing JavaScript to the site body is recommended"
  - url: https://help.elfsight.com/article/897-how-to-add-elfsight-widget-to-ecwid-website
    quotes:
      - "Go to the Website tab, scroll down to the Custom JavaScript code section and click Add Code"
      - "In order to use the Custom JavaScript code section, you need to have a paid Ecwid account."
  - url: https://docs.ecwid.com/storefronts/track-storefront-events/page-is-loaded-events
    quotes:
      - "a moment when both DOM and product browser are loaded and ready for customization"
      - "This method doesn't wait for the Ecwid product browser and its contents to fully load"
      - "First page of the checkout where customers can enter their email."
      - "Checkout page where customers choose the shipping/pickup option."
      - "Checkout page customers see after placing an order."
  - url: https://docs.ecwid.com/api-reference/rest-api/storefront-widget-details/optimize-custom-website-seo-with-better-urls.md
    quotes:
      - "allowing customers to browse products without needing to reload the page"
  - url: https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy
    quotes:
      - "When two documents do not have the same origin, these references provide very limited access to Window and Location objects"
  - url: https://docs.ecwid.com/storefronts/get-started/quickstart-customize-storefront-with-ecwid-js-api.md
    quotes:
      - "your script file automatically loads and runs on the storefront"
      - "you'll need to set up a self-hosted JS file running on your server all the time"
      - "request an app update from the API Support team"
  - url: https://docs.ecwid.com/storefronts/manage-customers-on-the-storefront/manage-customers-cookie-consent.md
    quotes:
      - "allows you to catch any changes to the consent value"
      - "receives the customer's answer to the cookie consent banner"
      - "dynamically set cookie consent for the Ecwid store, when users set it on your website"
  - url: https://docs.ecwid.com/get-started/add-more-features-to-your-custom-app.md
    quotes:
      - "You can add new scopes and URLs to your app through Ecwid Admin"
      - "Add all required URLs to their fields"
order: 1
---

Ecwid can be an Instant Site that it hosts, or a store embedded in a site you run. Code goes in a different place for each.

## Instant Site

Open **Website** in the Ecwid admin.[^2] There are three places for code:[^1]

| Where it runs | How to add it |
|---|---|
| Head, every page | **SEO settings** → **Header meta tags and site verification** → **Add Code** |
| End of the body, every page | **Advanced website settings** → **Custom JavaScript code** → **Add Code**. Up to 4,000 characters per entry, and as many entries as you like |
| One page | In the site editor, choose the page, then **Add Section** → **Advanced Solutions** → **Embed & Custom Code** → **Add Custom Code Section**, then **Publish** |

```html
<script async src="https://example.com/tag.js"></script>
```

Lightspeed recommends the body for JavaScript because it slows the page less. Use the head for site verification and for tags whose vendor insists on it.[^1]

You need a paid account for the JavaScript field, according to Elfsight, a widget vendor whose customers use it.[^2] We could not confirm whether the cheapest plan, Starter, counts.

## Store embedded in your own site

Add the script to the host site with that platform's own method. A store embedded with the normal code runs in the same page, so your script can reach it. A store inside an iframe from another domain is different: the browser keeps the two documents apart,[^5] so a script in one sees nothing of the other.

A developer can also attach a script to the store itself, through a custom app. It then runs wherever the store is embedded. It has to be a file on your own server. Ecwid's quickstart tells you to have its API support team connect it,[^6] but another page says that you can add URLs to an app yourself, under **Manage App** in `#develop-apps`.[^8] Try that first.

## Views change without a page load

Moving between products does not reload the page,[^4] so a script that acts on page load runs once. Ask the store to tell you:

```html
<script>
  (function wait() {
    if (!window.Ecwid || !Ecwid.OnAPILoaded) return setTimeout(wait, 200);
    Ecwid.OnAPILoaded.add(function () {
      Ecwid.OnPageLoaded.add(function (page) {
        console.log(page.type, page.name);
      });
    });
  })();
</script>
```

The first lines wait until the store's script has arrived, so it does not matter which one loads first. We wrote this from the documentation and have not run it on a live store.

Use `OnPageLoaded`, not `OnPageLoad`. The second fires earlier and carries no details about the page.[^3]

There is no page type called `CHECKOUT`. Each step has its own:[^3]

| `page.type` | What the shopper sees |
|---|---|
| `CATEGORY`, `PRODUCT`, `SEARCH` | The catalog |
| `CART` | The first checkout page, where the email address is entered |
| `CHECKOUT_ADDRESS`, `CHECKOUT_DELIVERY`, `CHECKOUT_PAYMENT_DETAILS` | Address, shipping, payment |
| `ORDER_CONFIRMATION` | The thank-you page |
| `ORDER_FAILURE` | A failed payment |

## Consent

The store has its own cookie banner setting, and your scripts have to respect it themselves. Read the answer with `Ecwid.getTrackingConsent()` and watch for changes with `Ecwid.OnConsentChanged`. If your website already has a banner, pass its answer to the store with `Ecwid.setTrackingConsent()`.[^7]

## Check that it is live

Open the public page and look for the request in the browser's network panel. Then open a product and the cart, to confirm that the script notices both.
