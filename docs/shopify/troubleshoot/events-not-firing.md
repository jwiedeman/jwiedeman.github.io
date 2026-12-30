---
title: Events not firing
summary: Find out why a tag or pixel on Shopify sends nothing, starting with which kind of installation it is.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "In regions where customers must consent to tracking, app extension callbacks are executed only after consent is given"
      - "All previously-registered events are then replayed, to capture any events that already occurred on the page"
      - "Traditional Javascript pixels that are placed in the lax sandbox cannot access the top frame"
      - "window.href returns the sandbox URL instead of the top frame URL"
  - url: https://shopify.dev/docs/apps/build/marketing/build-web-pixels
    quotes:
      - "The name of your app should appear in the App pixels list with the Connected status"
  - url: https://shopify.dev/docs/api/customer-privacy
    quotes:
      - "This API is used to apply consent decisions to Shopify-managed surfaces, like pixels, audiences, and checkout"
      - "When the Shopify cookie banner is enabled, it displays in the configured regions and automatically passes consent to this API"
  - url: https://changelog.shopify.com/posts/new-default-setting-for-pixel-data-sharing
    quotes:
      - "When we see zero signals coming from a pixel over days or weeks, we will pause data sharing"
      - "adjust pixel settings in Settings > Customer events, and set pixels to 'always on'"
  - url: https://changelog.shopify.com/posts/view-data-access-changes-with-the-new-app-pixel-activity-log
    quotes:
      - "The activity log records every data access change from June 3, 2026 onward"
      - "right from its detail page"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-api/browser
    quotes:
      - "This object replaces the native document.cookie API"
      - "An asynchronous method to get a specific cookie by name"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed
    quotes:
      - "It's triggered once for each checkout, typically on the Thank you page"
      - "If the page where the event is supposed to be triggered fails to load, then the checkout_completed event isn't triggered at all"
      - "Once a shipping rate is selected by the customer it is transitioned to a"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/layouts
    quotes:
      - "Checkout pages don't use theme layouts"
  - url: https://changelog.shopify.com/posts/the-checkout-liquid-theme-file-is-being-deprecated
    quotes:
      - "checkout.liquid customizations will no longer work for in-checkout pages starting August 13, 2024"
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status
    quotes:
      - "Script tags on the Order status page were sunset for Plus stores on August 28, 2025, and for all other stores on August 26, 2026"
  - url: https://changelog.shopify.com/posts/web-pixels-load-on-customer-accounts-and-order-status-page
    quotes:
      - "Shops must be using custom domain (ex. accounts.your-store.com) for customer accounts"
  - url: https://shopify.dev/docs/apps/build/online-store/theme-app-extensions/configuration
    quotes:
      - "By default, app embed blocks are deactivated after an app is installed"
  - url: https://shopify.dev/docs/api/ajax/reference/cart
    quotes:
      - "/{locale}/cart/add.js"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_started
    quotes:
      - "For Checkout Extensibility, this event is triggered every time a customer enters checkout."
      - "For non-checkout extensible shops, this event is only triggered the first time a customer enters checkout."
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront
    quotes:
      - "a script tag and its replacement running at the same time will load your script twice, which can double-count analytics events"
      - "On March 1, 2027, script tags stop loading on storefronts"
  - url: https://plausible.io/docs/shopify-integration
    quotes:
      - "Shopify has switched off Additional scripts and checkout.liquid customizations on the Thank you and Order status pages: on 28 August 2025 for Shopify Plus stores and on 26 August 2026 for all other plans"
order: 2
---

First find out how the tool is installed, because the causes are different.

- Listed in **[[fact:shopify#customer_events_path]]**: it is a pixel.
- Its address is in the page source of the store: it is in the theme or comes from an app.
- Both: you may have two copies. Remove one before you go on.

## A pixel sends nothing

Work down the list. The [test steps](doc:shopify/setup/add-scripts#check-that-it-is-live) show what each pixel receives.

1. **Is it connected?** A working pixel has the status **Connected**.[^2] Saving the code is not the same thing.
2. **Is it waiting for consent?** Where consent is required, an app pixel's code runs only after the visitor agrees.[^1] A custom pixel follows [the permission you set](doc:shopify/setup/consent#what-each-pixel-waits-for). Accept cookies and look again.
3. **Did the cookie banner tell Shopify?** Pixels follow Shopify's Customer Privacy API, and Shopify's own banner reports to it.[^3] If another company's banner does not, a pixel that needs consent keeps waiting. Ask that company. See [consent](doc:shopify/setup/consent#using-another-companys-banner).
4. **Is it an app pixel for marketing that used to work?** Since January 2026 Shopify pauses pixels that it thinks bring no traffic or sales. Open the pixel under **[[fact:shopify#customer_events_path]]** and set it to **Always on**.[^4] The activity log on the same page shows when access changed, back to June 3, 2026.[^5]
5. **Does the event arrive at all?** In a custom pixel, add `analytics.subscribe('all_standard_events', (e) => console.log(e.name));` for a few minutes and watch the browser console. If the event is missing, check the spelling against [customer events](doc:shopify/reference/events).
6. **Does the event arrive but nothing show in the tool?** Your code ran and the tool did not accept the data. Check the account ID, then look in the Network tab for a request to the vendor.

### Errors in custom pixel code

A custom pixel runs in a sandboxed frame that cannot reach the store's page.[^1] Most errors come from that.

| Error or symptom | Cause |
|---|---|
| `Unexpected token '<'` | HTML was pasted in. Remove `<script>` and `<noscript>` |
| `gtag`, `fbq` or `dataLayer` is not defined | It exists in the theme, not here. Load it in the pixel |
| `Cannot read properties of null` | Some fields can be empty, such as `shippingLine` before a rate is chosen.[^7] Write `c.shippingLine?.price?.amount` |
| Cookies are always empty | The sandbox has a replacement for `document.cookie`. Use `await browser.cookie.get('name')`[^6] |
| Page address looks wrong | It is the sandbox's.[^1] Use `event.context.document.location.href` |

## Only the purchase is missing

- **Nothing has ever arrived from checkout:** the tag is in the theme, which checkout does not use.[^8] Use [a pixel](doc:shopify/setup/add-scripts#checkout-and-order-status-by-plan).
- **It stopped:** it was in `checkout.liquid`, which ended for the checkout steps on August 13, 2024,[^9] or in the **Additional scripts** box[^16] or an app's script tag.[^10] Those two ended on the order status page on [[fact:shopify#order_status_scripts_end_plus]] for Plus and [[fact:shopify#order_status_scripts_end_other]] for everyone else.
- **You are testing by reloading the thank you page:** the event is sent once per checkout.[^7] Place a new test order.
- **Some are missing:** the visitor refused consent or blocks trackers, or the page that sends the event did not load. Shopify does not send it later.[^7]
- **The order status page does nothing:** pixels load there only if customer accounts use your own domain.[^11]

## A theme script sends nothing

1. View the page source and search for the script. If it is missing, you edited a theme that is not live, or the app embed is off. Embeds are off until somebody turns them on.[^12]
2. Look in the Network tab. A blocked request usually means an ad blocker. Try a clean browser profile.
3. Read the console for errors. One script's error can stop the code after it in the same block.
4. If only add to cart is missing, the theme probably adds items in the background through Shopify's `/cart/add.js`,[^13] so there is no form submission or new page to wait for. The `product_added_to_cart` event in a pixel is the simpler trigger.
5. If it waits for events in `window.dataLayer`, remember that [Shopify does not send any](doc:shopify/setup/data-layer).
6. If it came from an older app, ask the developer whether it uses script tags. Those stop loading on [[fact:shopify#script_tags_end]].[^15]

## It fires too often

Compare the [Shopify event](doc:shopify/reference/events#what-surprises-people) with what each destination received before removing an installation.

- **Two checkout starts.** With Checkout Extensibility, going back to the cart and re-entering checkout can produce a second `checkout_started`. Without it, only the first entry triggers that event.[^14]
- **One Shopify event and two destination hits.** Check whether an app's old script and its new pixel both send the same action.[^15] Compare destination IDs as well as names.
- **Only one storefront template is affected.** Compare its layout and app embeds with those of a working template. Check for a [manual installation](doc:shopify/setup/add-scripts#theme-code) left behind during migration.
