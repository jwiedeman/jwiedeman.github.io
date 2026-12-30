---
title: Add scripts and tags
summary: The ways to get a third-party script onto a Shopify store, which pages each one reaches, and how to check that it works.
status: proven
checked: 2026-12-22
sources:
  - url: https://shopify.dev/docs/apps/build/marketing/pixels
    quotes:
      - "Pixels are JavaScript code snippets that run on the online store"
      - "Securely access all surfaces, like storefront, checkout and post-purchase pages"
      - "We strongly recommend that developers create apps and encourage users to install their apps instead of creating Custom Pixels"
      - "Custom pixels are loaded in a lax sandbox environment. The lax sandbox is an iframe element"
      - "App developers create web pixel app extensions which are loaded in a `strict` sandbox environment using [web workers]"
      - "Traditional JavaScript pixels that use browser APIs such as window.document won't work in this environment"
      - "any features that rely on scraping the DOM for information or attempting to write to the DOM"
      - "cannot access the top frame"
      - "window.href returns the sandbox URL instead of the top frame URL"
      - "All previously-registered events are then replayed, to capture any events that already occurred on the page"
  - url: https://shopify.dev/docs/storefronts/themes/tools/code-editor
    quotes:
      - "From your Shopify admin, go to Online Store > Themes"
      - "click ... > Edit code"
      - "Click Save in the upper-right corner to save your changes"
  - url: https://shopify.dev/docs/storefronts/themes/architecture/layouts
    quotes:
      - "Every theme must include the default `theme.liquid` layout file."
      - "You can specify which layout to use, or whether to use a layout at all, at the template level"
      - "Checkout pages don't use theme layouts"
      - "If references to these objects aren't included, then you can't save or update the file"
      - "It dynamically loads all scripts required by Shopify into the document head"
  - url: https://shopify.dev/docs/api/liquid/objects/request
    quotes:
      - "Returns true if the request is being made from within the theme editor"
      - "you can prevent session data from being tracked by tracking scripts in the theme editor"
      - "The type of page being requested"
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/storefront
    quotes:
      - "editing theme code takes the theme off its automatic upgrade path"
      - "An app embed block is only active on the theme it was enabled on"
      - "Since October 1, 2026, apps built by partners can't create or update script tags. Existing script tags keep running"
      - "On March 1, 2027, script tags stop loading on storefronts"
      - "Shopify will stop injecting script tags into storefront pages"
      - "Track analytics, conversions, or customer behavior A web pixel"
      - "can double-count analytics events"
  - url: https://shopify.dev/docs/apps/build/online-store/theme-app-extensions/configuration
    quotes:
      - "By default, app embed blocks are deactivated after an app is installed"
      - "from Theme Settings > App embeds"
      - "App blocks and app embed blocks can't be rendered on checkout step pages"
  - url: https://plausible.io/docs/shopify-integration
    quotes:
      - "In your Shopify admin, go to Settings → Customer events"
      - "Click Add custom pixel and name it"
      - "Click Save, then Connect"
      - "By default, Shopify requires Marketing and Analytics permission for new pixels"
      - "Shopify has switched off Additional scripts and checkout.liquid customizations on the Thank you and Order status pages: on 28 August 2025 for Shopify Plus stores and on 26 August 2026 for all other plans"
      - "Place a test order. Shopify's test payments work"
      - "check that the pixel is Connected and review its Customer privacy settings"
      - "Shopify won't load the pixel if you decline the cookie banner"
      - "Your storefront pageviews from the theme snippet aren't affected"
      - "paste your Plausible snippet just before the closing </head> tag"
  - url: https://shopify.dev/docs/api/web-pixels-api/standard-api/browser
    quotes:
      - "This object replaces the native document.cookie API"
      - "Provides access to specific browser methods that asynchronously execute in the top frame (cookie, localStorage, sessionStorage)"
  - url: https://changelog.shopify.com/posts/new-default-setting-for-pixel-data-sharing
    quotes:
      - "When we see zero signals coming from a pixel over days or weeks, we will pause data sharing until we see new signals"
      - "You'll see the setting enabled immediately for all active marketing pixels"
      - "adjust pixel settings in Settings > Customer events, and set pixels to 'always on'"
  - url: https://shopify.dev/docs/api/web-pixels-api/pixel-privacy
    quotes:
      - "you can define the customer privacy settings that your pixel requires within your shopify.extension.toml file"
  - url: https://shopify.dev/docs/apps/build/checkout/technologies
    quotes:
      - "Add custom UI or content to the checkout process and Order status page Shopify Plus"
      - "Thank you and Order status extensions are available to all plans except Shopify Starter"
      - "Web pixel extensions Track customer behavior All plans except Shopify Starter"
  - url: https://changelog.shopify.com/posts/web-pixels-load-on-customer-accounts-and-order-status-page
    quotes:
      - "page_viewed events and the Advanced DOM API are supported"
      - "Shops must be using custom domain (ex. accounts.your-store.com) for customer accounts"
  - url: https://changelog.shopify.com/posts/the-checkout-liquid-theme-file-is-being-deprecated
    quotes:
      - "checkout.liquid customizations will no longer work for in-checkout pages starting August 13, 2024"
  - url: https://posthog.com/docs/libraries/shopify
    quotes:
      - "Shopify's checkout flow doesn't allow arbitrary JavaScript to be run"
  - url: https://shopify.dev/docs/api/customer-privacy
    quotes:
      - "This API is used to apply consent decisions to Shopify-managed surfaces, like pixels, audiences, and checkout"
      - "To use the Customer Privacy API, you must load it using loadFeatures"
      - "The Customer Privacy API publishes the document event visitorConsentCollected when consent changes"
  - url: https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status
    quotes:
      - "Script tags on the Order status page were sunset for Plus stores on August 28, 2025, and for all other stores on August 26, 2026"
  - url: https://changelog.shopify.com/posts/central-and-secure-customer-behavior-analysis-with-pixels
    quotes:
      - "to install app pixels or add custom pixels on your online store or checkout"
order: 1
---

Choose by what the script has to do:

| The script... | Use | Runs on |
|---|---|---|
| Has an app made by the vendor | The app. It installs an **app pixel**, an **app embed**, or both | Depends on which it installs |
| Shows something or reads the page (chat, reviews, A/B tests, heatmaps) | **Theme code** | Storefront only |
| Measures purchases or checkout steps | **Custom pixel** | Storefront, checkout and the pages after it[^1] |

Prefer the vendor's app if there is one. Shopify recommends apps over custom pixels too,[^1] and nobody updates pasted code for you.

Add each script **one way only**. The same tool in the theme and in a pixel counts everything twice.

## Theme code

1. Go to **[[fact:shopify#edit_code_path]]**.[^2] Work on a [duplicate of the theme](doc:shopify/use/themes) if you want a copy to fall back on.
2. Open `layout/theme.liquid`, the default layout. A storefront template can use another layout or skip layouts altogether. Checkout pages do not use theme layouts.[^3] Check the template for the page where the script needs to run.
3. Paste the script just above `</head>`, below the line `{{ content_for_header }}`. Keep that line: it loads Shopify's own scripts, and the file cannot be saved without it.[^3]
4. Click **Save**.[^2]

```liquid
{% unless request.design_mode %}
  <script async src="https://cdn.example.com/widget.js" data-site="SITE-ID"></script>
{% endunless %}
```

`request.design_mode` is true inside the theme editor, so this keeps your own editing out of the data.[^4] `async` stops the script from holding up the page.

Three things catch people out:

- The code belongs to **this theme**. Publish another theme and the script is gone.
- Editing the code takes the theme off its automatic upgrade path.[^5]
- It is **not** held back by the cookie banner. See [consent](#consent).

To load a script on one kind of page, wrap it in a condition such as `{% if request.page_type == 'product' %}`.[^4]

## App embed

Some apps add their script through a switch in the theme editor instead of editing your code.

1. Install the app.
2. Open **[[fact:shopify#app_embeds_path]]**.[^6]
3. Turn the app on and save.

Embeds are off after installation,[^6] and they are switched on per theme.[^5] Check them again after you publish a new theme. They cannot run in checkout.[^6]

## Custom pixel

A custom pixel is JavaScript that listens for Shopify's [customer events](doc:shopify/reference/events) and sends them on. These steps are the ones Plausible documents for its own pixel:[^7]

1. Go to **[[fact:shopify#customer_events_path]]** and click **Add custom pixel**. Give it a name.
2. In the **Customer privacy** section, set the permission to match what the tool does. New pixels require both Marketing and Analytics.[^7] [What each setting does](doc:shopify/setup/consent#what-each-pixel-waits-for).
3. Paste JavaScript into the code box. A pixel is JavaScript only,[^1] so leave out `<script>` tags, `<noscript>` blocks and any other HTML.
4. Click **Save**, then **Connect**. Saving alone does not start the pixel.

```js
// Load the vendor's library (the replacement for <script src>)
const s = document.createElement('script');
s.src = 'https://cdn.example.com/tracker.js';
s.async = true;
document.head.appendChild(s);

// Send events yourself. Nothing is sent automatically.
function send(name, event, data) {
  fetch('https://collect.example.com/event', {
    method: 'POST',
    mode: 'no-cors',
    keepalive: true,
    body: JSON.stringify({
      name,
      url: event.context.document.location.href,
      visitor: event.clientId,
      ...data,
    }),
  });
}

analytics.subscribe('page_viewed', (event) => send('page', event, {}));

analytics.subscribe('checkout_completed', (event) => {
  const c = event.data.checkout;
  send('purchase', event, {
    order: c.order?.id,
    total: c.totalPrice?.amount,
    currency: c.currencyCode,
  });
});
```

Most vendors need either the library or the `fetch` call, not both. The sample was not run on a live store.

## What the sandbox breaks

Pixels do not run in your page. A custom pixel runs in a sandboxed iframe, which Shopify calls *lax*. An app pixel runs in a web worker, called *strict*, where `window.document` does not work.[^1]

| In a normal page | In a custom pixel |
|---|---|
| `window.location` is the page address | It is the sandbox's address.[^1] Use `event.context.document.location.href` |
| `document.cookie` reads the store's cookies | Use `await browser.cookie.get('name')` and `browser.cookie.set(...)`. `browser.localStorage` and `browser.sessionStorage` reach the store's storage in the same way[^8] |
| The tool finds clicks, forms and scrolling by itself | It cannot read the store's page.[^1] [Publish your own events](doc:shopify/setup/data-layer) or use Shopify's DOM events |
| The tool can draw on the page | It cannot.[^1] Chat, banners, pop-ups and A/B tests do not work |
| Variables and functions from the theme are available | They are not, and the theme cannot see the pixel's |

## App pixels

App pixels arrive with an app and are listed on the same **Customer events** page.[^17] The app's developer writes the privacy requirements into the app,[^10] so ask them if a pixel waits for a permission you did not expect.

If an advertising pixel goes quiet, look at its data sharing first. Under a default announced in January 2026, Shopify stops sharing data with a marketing pixel that has brought no traffic or sales for days or weeks, until it sees some again. To opt out, set the pixel to **Always on** under **[[fact:shopify#customer_events_path]]**.[^9]

## Checkout and order status, by plan

| Page | Basic, Grow, Advanced | Plus |
|---|---|---|
| Contact, shipping, payment | Pixels | Pixels, plus app extensions for visible content |
| Thank you | Pixels, plus app extensions | The same |
| Order status and customer accounts | Pixels, but only `page_viewed` of the standard events, and only if accounts use your own domain.[^12] App extensions on order status | The same |

What each plan gets is from Shopify's list of checkout technologies.[^11] The Starter plan has neither pixels nor extensions.[^11]

Plus adds app extensions, not a place to paste a script into the checkout page. PostHog's setup guide says checkout does not run arbitrary JavaScript and uses a pixel instead.[^14] The old ways around that are gone:

- `checkout.liquid` stopped working for the contact, shipping and payment steps on August 13, 2024.[^13]
- On the thank you and order status pages, `checkout.liquid` and the **Additional scripts** box[^7] stopped on [[fact:shopify#order_status_scripts_end_plus]] for Plus and on [[fact:shopify#order_status_scripts_end_other]] for everyone else. Script tags from apps stopped on the order status page on the same dates.[^16]

Guides that say to paste a purchase script into the checkout settings are out of date. Use a pixel.

## Consent

Pixels follow the store's [privacy settings](doc:shopify/setup/consent). Where consent is required, an app pixel waits until the visitor agrees, then receives the events it missed on that page.[^1] A custom pixel does what you chose in its **Customer privacy** section.[^7]

Theme code is not covered. Shopify applies consent to what it manages, such as pixels and checkout,[^15] so a theme script has to ask, or a [consent app has to block it](doc:shopify/setup/consent). This loads a script only once analytics is allowed. It uses Shopify's Customer Privacy API[^15] and should sit below `{{ content_for_header }}`, which loads Shopify's scripts. It was not run on a live store.

```html
<script>
  (function () {
    var loaded = false;
    function load() {
      if (loaded || !window.Shopify.customerPrivacy.analyticsProcessingAllowed()) return;
      loaded = true;
      var s = document.createElement('script');
      s.src = 'https://cdn.example.com/widget.js';
      s.async = true;
      document.head.appendChild(s);
    }
    window.Shopify.loadFeatures(
      [{ name: 'consent-tracking-api', version: '1.0' }],
      function (error) {
        if (error) return;
        load();
        document.addEventListener('visitorConsentCollected', load);
      }
    );
  })();
</script>
```

Use `marketingAllowed()` for advertising tools.

## Check that it is live

**Theme code and embeds.** Open the store in a private window, view the page source and search for the script's address. Then look for its request in the browser's Network tab.

**Pixels.** The page source does not show whether a pixel ran. Instead:

1. Open **[[fact:shopify#customer_events_path]]** and confirm that the pixel is **Connected**.[^7]
2. In a private window, accept the cookie banner if one appears. If you decline or ignore it, a pixel that requires permission does not load.[^7]
3. Open the browser's Network tab and filter by the vendor's address. View a product, add it to the cart and start checkout.
4. Place a test order. Shopify's test payments work for this.[^7]
5. Check the vendor's own live view. A request in the Network tab proves that your code ran, not that the vendor accepted the data.

If nothing arrives, go through [events not firing](doc:shopify/troubleshoot/events-not-firing).

## Old script tags from apps

Many older apps injected their code with Shopify's `ScriptTag` API. Apps built by partners have not been able to create these since October 1, 2026, and Shopify stops loading the remaining ones on [[fact:shopify#script_tags_end]].[^5] If an app you rely on still works this way, ask its developer about the replacement before then. You will not find its code in your theme, because Shopify adds it when the page is served.

If the developer moves tracking to a pixel, make sure the old script tag is removed. Until the cutoff both can run, and everything is counted twice.[^5]
