---
title: Events not firing
summary: "Why tags stay silent, fire twice or miss sales on Duda: unpublished changes, consent apps, code written for page loading Duda dropped in 2021, and custom order pages."
status: proven
checked: 2026-12-30
order: 2
sources:
  - url: https://developer.duda.co/docs/site-wide-code
    quotes:
      - "the updated code won't be available on the runtime site (the public site) until the user republishes the site."
  - url: https://www.duda.co/product-updates/lighthouse-tips-improvements
    quotes:
      - "The optimization process is an offline process that occurs once you publish or republish your site."
      - "This process can take up to two minutes"
  - url: https://developer.duda.co/docs/best-practices
    quotes:
      - "Duda no longer changes pages via AJAX or similar methods."
      - "As of Fall 2021, this recommendation is old and out of date."
  - url: https://developer.duda.co/docs/javascript-functions
    quotes:
      - "By default, Duda websites use AJAX/Animated navigation to change pages."
      - "When a Duda contact form is submitted on the website"
      - "Once a successful purchase happens within an eCommerce store"
      - "Click to call button is clicked"
      - "Click to email button is clicked"
      - "Click to map button is clicked"
      - "you might want to not run some analytics javascript inside of the editor, but only on the live website"
      - "Object with form data in key-value form"
  - url: https://developer.duda.co/docs/javascript-api
    quotes:
      - "This JS API is available with every website and loads asynchronously."
      - "It is strongly recommended to place any code using Duda's JS api in the body-end.html file."
  - url: https://developer.duda.co/docs/cart-js-sdk
    quotes:
      - "Cart was completed (order placed)."
      - "is only defined when the cart is installed on the site"
      - "Used in Duda's native ecommerce, paid booking, membership, and more."
      - "Subscribes to cart lifecycle events via the DM API event bus. This is the supported way to listen for ecom events."
  - url: https://www.duda.co/product-updates/usercentrics
    quotes:
      - "By default, tracking scripts and third-party embedded code will not load for site visitors, unless the technology has been categorized as essential."
      - "May 18, 2020"
  - url: https://www.duda.co/product-updates/duda-s-monthly-wrap-up-june-2026
    quotes:
      - "you can choose to redirect them to any external URL after checkout"
  - url: https://www.duda.co/product-updates/duda-s-monthly-wrap-up-november-2026
    quotes:
      - "Order Confirmation page is now a fully customizable site page"
  - url: https://www.duda.co/product-updates/updated-google-analytics
    quotes:
      - "conversion events such as form submissions, eCommerce purchases, click-to-call, and more will be sent directly to it"
      - "December 8, 2020"
  - url: https://developer.duda.co/reference/sites-update-site
    quotes:
      - "accepts a maximum of 10 IDs"
  - url: https://support.uplisting.io/en/article/privacy-seo-settings-1dtjxm0/
    quotes:
      - "This disables platform analytics, including Google Analytics and the default platform analytics"
      - "click the Enable cookie tracking on this site toggle (by default, this setting is on)"
      - "as well as any tracking code you have added (for example, Facebook tracking pixels)"
  - url: https://converly.io/gtm-recipes/duda
    quotes:
      - "neither one submits the form in the standard way Google Tag Manager's built-in trigger expects"
      - "because Duda reports submissions from both in the same way"
  - url: https://developer.duda.co/docs/store-js-api.md
    quotes:
      - "To access the product catalog, pass `catalog_product` as the collection name."
      - "The Store JS API is initialized in the same manner as the Collections JS API"
---

Check these in order. The first two explain most cases. For testing methods that work on any site, see [events not firing](doc:concepts/tracking/events-not-firing).

## The change is not live

New code runs in the editor at once and on the public site only after you republish.[^1] After publishing, Duda also runs an optimization step that it once put at up to two minutes.[^2] Republish, wait, open the public address in a private window, and search the page source for your ID.

If the ID is not there, look at [where the code was placed](doc:duda/setup/add-scripts).

## Consent settings are holding it back

Consent apps from Duda's App Store can block every tracking script until the visitor agrees. Usercentrics did so by default when Duda introduced it in 2020.[^7] Accept the banner and test again. If events arrive after that, nothing is broken.

Also check **Enable cookie tracking on this site** in Duda's Privacy Settings. It is on by default. When it is off, Duda's Analytics connection and any tracking code you added stop for everyone.[^12]

## The code waits for a page change that no longer happens

Duda used to swap pages without a full load, so tracking code had to hook into `dmAPI.runOnReady` or `runBeforeAjaxNavigation`. That ended in autumn 2021.[^3] Duda's own function reference still describes the old behavior as the default,[^4] so do not take it as a guide here.

Today each page is an ordinary page load. A tag that sends a page view on load is enough. Remove anything that also sends one on navigation, such as a history-change trigger in Tag Manager, unless a test shows it is needed.

## The code runs before Duda's own script

`dmAPI` loads asynchronously, and Duda strongly recommends putting any code that uses it at the end of the body.[^5] In the head, the same code can fail with `dmAPI is not defined`.

## Sales are missing

Two settings added in 2026 can break a purchase tag that fires on a thank-you page:

- The store can send buyers to any outside address after checkout.[^8] Your page is then never opened.
- The order confirmation page can now be redesigned as a normal site page.[^9] A tag that reads the total from the old layout may find nothing.

Do not tie the purchase to a page. The store sends purchases to [Google Analytics](doc:duda/with/google-analytics) and [Meta](doc:duda/with/meta-ads) itself. For any other tool, listen for the event `event-ecomm-cartCompleted`.[^6] The same cart serves paid bookings and paid memberships, so on a site that sells those the event is not only about products.[^6]

To read product data, use the documented route: `dmAPI.loadCollectionsAPI()`, then `storeData('catalog_product')`.[^14] Cart functions are under `dmAPI.ecomm`, which exists only on sites with a cart.[^6] We did not find `dmAPI.getProductInfo()`, which older code may use, in either reference.

## Events arrive twice

Duda's Google field sends form submissions, purchases and phone clicks without any tags from you, according to its 2020 announcement.[^10] Adding your own tag for the same action counts it twice. The field also takes up to ten IDs,[^11] so look for a container there that loads the same Analytics ID again.

## Send an action to another tool

`dmAPI.subscribeEvent` reports actions on the page.[^4] The useful ones for tracking:

| Event | When |
|---|---|
| `FORM_SUBMISSION` | A Duda form is sent. An outside test found it covers both form widgets, which Tag Manager's own form trigger misses[^13] |
| `CLICK_TO_CALL`, `EMAIL_BUTTON_CLICK`, `MAP_BUTTON_CLICK` | The matching button is clicked |
| `STORE_ORDER` | A purchase succeeds. It carries no order details |

This passes form submissions to a Tag Manager container. Put it in Body End HTML. It follows Duda's documentation and was not run on a live site.

```html
<script>
dmAPI.subscribeEvent(dmAPI.EVENTS.FORM_SUBMISSION, function () {
  if (dmAPI.getCurrentEnvironment() !== 'live') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'duda_form_submission' });
});
</script>
```

The check for `live` keeps your own work in the editor out of the reports. The callback also receives everything the visitor typed.[^4] Do not push that into the data layer, where every tag in the container could read names and email addresses.
